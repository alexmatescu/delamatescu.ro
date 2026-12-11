-- CRANDIT — ediția de prepublicare (ARC, 50 de exemplare): feedback privat și
-- recomandări opționale pentru publicare.
--
-- Principii:
--   * fiecare exemplar are un cod ARC-NN-XXXX (numărul exemplarului + un sufix
--     aleator), tipărit pe biletul din pachet și în QR. Codurile NU sunt în
--     acest repo (public): se inserează separat în crandit_arc_copies, din
--     fișierul privat generat local;
--   * vizitatorii anonimi nu pot citi nimic; trimit doar prin funcția
--     submit_crandit_arc_response, care validează codul;
--   * un singur răspuns per exemplar; poate fi retrimis cât timp recomandarea
--     nu a fost aprobată;
--   * nimic nu se publică automat: publicarea pe /carte/recomandari se face
--     din cod (src/data/crandit-recomandari.ts), după aprobarea din admin.

CREATE TABLE public.crandit_arc_copies (
  code text PRIMARY KEY CHECK (code ~ '^ARC-[0-9]{2}-[A-Z0-9]{4}$'),
  copy_number integer NOT NULL UNIQUE CHECK (copy_number BETWEEN 1 AND 50),
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, DELETE ON public.crandit_arc_copies TO authenticated;
GRANT ALL ON public.crandit_arc_copies TO service_role;
ALTER TABLE public.crandit_arc_copies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins manage ARC copies"
  ON public.crandit_arc_copies FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.crandit_arc_responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  copy_code text NOT NULL UNIQUE
    REFERENCES public.crandit_arc_copies(code) ON DELETE CASCADE,
  reader_name text NOT NULL CHECK (length(reader_name) BETWEEN 1 AND 120),
  reader_email text CHECK (
    reader_email IS NULL OR (
      length(reader_email) BETWEEN 5 AND 254
      AND reader_email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
    )
  ),
  feedback text CHECK (feedback IS NULL OR length(feedback) <= 10000),
  recommendation text CHECK (
    recommendation IS NULL OR length(recommendation) BETWEEN 1 AND 1500
  ),
  publish_consent boolean NOT NULL DEFAULT false,
  -- 'nume_rol' | 'nume' | 'initiale'; obligatoriu doar cu acord de publicare
  display_mode text CHECK (display_mode IN ('nume_rol', 'nume', 'initiale')),
  display_role text CHECK (display_role IS NULL OR length(display_role) <= 160),
  -- 'nou' | 'aprobata' | 'respinsa' — se referă doar la recomandarea publică
  status text NOT NULL DEFAULT 'nou'
    CHECK (status IN ('nou', 'aprobata', 'respinsa')),
  admin_note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (feedback IS NOT NULL OR recommendation IS NOT NULL),
  CHECK (
    NOT publish_consent
    OR (recommendation IS NOT NULL AND display_mode IS NOT NULL)
  ),
  CHECK (display_mode IS DISTINCT FROM 'nume_rol' OR display_role IS NOT NULL)
);

GRANT SELECT, UPDATE, DELETE ON public.crandit_arc_responses TO authenticated;
GRANT ALL ON public.crandit_arc_responses TO service_role;
ALTER TABLE public.crandit_arc_responses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins view ARC responses"
  ON public.crandit_arc_responses FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins update ARC responses"
  ON public.crandit_arc_responses FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins delete ARC responses"
  ON public.crandit_arc_responses FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Verifică un cod (pentru formular): 'valid' | 'invalid' | 'trimis' | 'blocat'
--   trimis  = există deja un răspuns, care poate fi înlocuit
--   blocat  = recomandarea a fost aprobată; modificările se cer prin contact
CREATE OR REPLACE FUNCTION public.check_crandit_arc_code(_code text)
RETURNS text
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  c text := upper(btrim(coalesce(_code, '')));
  s text;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM crandit_arc_copies WHERE code = c) THEN
    RETURN 'invalid';
  END IF;
  SELECT status INTO s FROM crandit_arc_responses WHERE copy_code = c;
  IF s IS NULL THEN RETURN 'valid'; END IF;
  IF s = 'aprobata' THEN RETURN 'blocat'; END IF;
  RETURN 'trimis';
END;
$$;

CREATE OR REPLACE FUNCTION public.submit_crandit_arc_response(
  _code text,
  _reader_name text,
  _reader_email text,
  _feedback text,
  _recommendation text,
  _publish_consent boolean,
  _display_mode text,
  _display_role text
)
RETURNS text
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  c text := upper(btrim(coalesce(_code, '')));
  verdict text := public.check_crandit_arc_code(c);
  consent boolean := coalesce(_publish_consent, false);
  rec text := nullif(btrim(coalesce(_recommendation, '')), '');
BEGIN
  IF verdict IN ('invalid', 'blocat') THEN
    RETURN verdict;
  END IF;

  INSERT INTO crandit_arc_responses AS r (
    copy_code, reader_name, reader_email, feedback, recommendation,
    publish_consent, display_mode, display_role
  ) VALUES (
    c,
    btrim(_reader_name),
    nullif(lower(btrim(coalesce(_reader_email, ''))), ''),
    nullif(btrim(coalesce(_feedback, '')), ''),
    rec,
    consent AND rec IS NOT NULL,
    CASE WHEN consent AND rec IS NOT NULL THEN _display_mode END,
    CASE WHEN consent AND rec IS NOT NULL AND _display_mode = 'nume_rol'
      THEN nullif(btrim(coalesce(_display_role, '')), '') END
  )
  ON CONFLICT (copy_code) DO UPDATE SET
    reader_name = EXCLUDED.reader_name,
    reader_email = EXCLUDED.reader_email,
    feedback = EXCLUDED.feedback,
    recommendation = EXCLUDED.recommendation,
    publish_consent = EXCLUDED.publish_consent,
    display_mode = EXCLUDED.display_mode,
    display_role = EXCLUDED.display_role,
    status = 'nou',
    updated_at = now()
  WHERE r.status <> 'aprobata';

  RETURN 'ok';
END;
$$;

REVOKE EXECUTE ON FUNCTION public.check_crandit_arc_code(text) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.submit_crandit_arc_response(
  text, text, text, text, text, boolean, text, text
) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.check_crandit_arc_code(text)
  TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_crandit_arc_response(
  text, text, text, text, text, boolean, text, text
) TO anon, authenticated;
