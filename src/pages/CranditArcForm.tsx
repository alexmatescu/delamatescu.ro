import { useEffect, useState } from "react";
import { Link, useSearch } from "@tanstack/react-router";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import Seo from "@/components/Seo";
import { initiale } from "@/data/crandit-recomandari";

type DisplayMode = "nume_rol" | "nume" | "initiale";
type CodeState = "necunoscut" | "valid" | "trimis" | "invalid" | "blocat";

const CODE_RE = /^ARC-\d{2}-[A-Z0-9]{4}$/;

const normalizeCode = (c: string) => c.trim().toUpperCase();

const schema = z
  .object({
    code: z
      .string()
      .regex(CODE_RE, "Codul exemplarului nu are forma ARC-NN-XXXX."),
    name: z.string().trim().min(1, "Numele este obligatoriu.").max(120),
    email: z
      .string()
      .trim()
      .max(254)
      .refine((v) => v === "" || z.string().email().safeParse(v).success, {
        message: "Adresă de email invalidă.",
      }),
    feedback: z.string().trim().max(10000),
    recommendation: z
      .string()
      .trim()
      .max(1500, "Recomandarea are cel mult 1500 de caractere."),
    consent: z.boolean(),
    mode: z.enum(["nume_rol", "nume", "initiale"]),
    role: z.string().trim().max(160),
  })
  .refine((d) => d.feedback !== "" || d.recommendation !== "", {
    message: "Scrie fie feedbackul, fie recomandarea (sau amândouă).",
  })
  .refine((d) => !d.consent || d.recommendation !== "", {
    message: "Acordul de publicare se dă pentru o recomandare: completeaz-o.",
  })
  .refine((d) => !(d.consent && d.mode === "nume_rol") || d.role !== "", {
    message: "Completează rolul sau alege altă formă de afișare.",
  });

const field =
  "w-full px-4 py-3 bg-[#151515] border border-[#c9a86c]/20 text-[#f5f0e8] placeholder:text-[#f5f0e8]/35 focus:border-[#c9a86c]/50 outline-hidden text-sm transition-colors";
const label = "block text-sm text-[#c9a86c] mb-2";
const hint = "text-xs text-[#f5f0e8]/50 mt-2 leading-relaxed";

const CranditArcForm = () => {
  const search = useSearch({ from: "/_site/carte/recomandari/trimite" });

  const [form, setForm] = useState({
    code: normalizeCode(search.cod ?? ""),
    name: "",
    email: "",
    feedback: "",
    recommendation: "",
    consent: false,
    mode: "nume_rol" as DisplayMode,
    role: "",
  });
  const [codeState, setCodeState] = useState<CodeState>("necunoscut");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  // Verifică codul când are forma completă (din QR sau tastat).
  useEffect(() => {
    const code = normalizeCode(form.code);
    if (!CODE_RE.test(code)) {
      setCodeState("necunoscut");
      return;
    }
    let activ = true;
    supabase.rpc("check_crandit_arc_code", { _code: code }).then(({ data }) => {
      if (activ && data) setCodeState(data as CodeState);
    });
    return () => {
      activ = false;
    };
  }, [form.code]);

  const previewAuthor =
    form.mode === "initiale"
      ? initiale(form.name || "Nume Prenume")
      : form.name || "Nume Prenume";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({
      ...form,
      code: normalizeCode(form.code),
    });
    if (!parsed.success) {
      toast({
        title: "Verifică formularul",
        description: parsed.error.issues[0]?.message ?? "Date invalide.",
        variant: "destructive",
      });
      return;
    }
    const d = parsed.data;
    setSubmitting(true);
    const { data, error } = await supabase.rpc("submit_crandit_arc_response", {
      _code: d.code,
      _reader_name: d.name,
      _reader_email: d.email || null,
      _feedback: d.feedback || null,
      _recommendation: d.recommendation || null,
      _publish_consent: d.consent,
      _display_mode: d.consent ? d.mode : null,
      _display_role: d.consent && d.mode === "nume_rol" ? d.role : null,
    });
    setSubmitting(false);
    if (error || data !== "ok") {
      toast({
        title: "Nu am putut trimite",
        description:
          data === "invalid"
            ? "Codul exemplarului nu e recunoscut. Verifică biletul din pachet."
            : data === "blocat"
              ? "Recomandarea pentru acest exemplar e deja publicată. Pentru modificări, scrie-mi din pagina de contact."
              : (error?.message ?? "Încearcă din nou în câteva momente."),
        variant: "destructive",
      });
      return;
    }
    setDone(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-[#151515] text-[#f5f0e8] min-h-screen">
      <Seo
        title="Feedback și recomandare — CRANDIT (ARC)"
        description="Formular pentru cititorii ediției de prepublicare CRANDIT."
        canonicalUrl="https://delamatescu.ro/carte/recomandari/trimite"
        noIndex
      />
      <div className="container-editorial max-w-2xl pt-20 md:pt-28 pb-24">
        <p className="text-xs uppercase tracking-[0.22em] text-[#c9a86c] mb-6">
          CRANDIT · Ediție de prepublicare (ARC)
        </p>
        <h1 className="font-trajan text-3xl md:text-4xl text-[#c9a86c] leading-tight mb-8 text-balance">
          Feedback și recomandare
        </h1>

        {done ? (
          <div className="space-y-5 leading-[1.8] text-[#f5f0e8]/85">
            <p>Mulțumesc. Răspunsul tău a ajuns la mine.</p>
            <p>
              {form.consent
                ? "Recomandarea nu apare automat pe site: o citesc și, dacă o public, apare exact în forma pe care ai ales-o. Îți poți retrage acordul oricând, scriindu-mi."
                : "Nu ai dat acord de publicare, așa că tot ce ai scris rămâne între noi."}
            </p>
            <p>
              Dacă vrei să schimbi ceva, poți retrimite formularul cu același
              cod: răspunsul nou îl înlocuiește pe cel vechi.
            </p>
            <p>
              <Link
                to="/carte"
                className="text-[#c9a86c] underline underline-offset-4"
              >
                Înapoi la pagina cărții
              </Link>
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-4 leading-[1.8] text-[#f5f0e8]/80 mb-12">
              <p>
                Ai primit unul dintre cele 50 de exemplare ale ediției de
                prepublicare. Îți mulțumesc că l-ai citit.
              </p>
              <p>
                Formularul are două părți.{" "}
                <strong className="text-[#c9a86c]">Feedbackul</strong> e doar
                pentru mine: ce a mers, ce nu, ce ai schimba. Nu se publică
                niciodată.{" "}
                <strong className="text-[#c9a86c]">Recomandarea</strong> e
                opțională. Dacă nu vrei să scrii una, e în regulă: feedbackul
                sincer îmi folosește la fel de mult.
              </p>
            </div>

            <form onSubmit={submit} className="space-y-10">
              <div>
                <label htmlFor="code" className={label}>
                  Codul exemplarului
                </label>
                <input
                  id="code"
                  required
                  value={form.code}
                  onChange={(e) => set("code", e.target.value.toUpperCase())}
                  placeholder="ARC-00-XXXX"
                  autoComplete="off"
                  className={`${field} font-mono tracking-wider`}
                />
                <p className={hint}>
                  {codeState === "valid" && "Cod recunoscut."}
                  {codeState === "trimis" &&
                    "Pentru acest exemplar există deja un răspuns. Dacă trimiți din nou, îl înlocuiești."}
                  {codeState === "invalid" &&
                    "Codul nu e recunoscut. Verifică biletul din pachet."}
                  {codeState === "blocat" &&
                    "Recomandarea pentru acest exemplar e deja publicată. Pentru modificări, scrie-mi din pagina de contact."}
                  {codeState === "necunoscut" &&
                    "Îl găsești pe biletul din pachet. Dacă ai scanat codul QR, e deja completat."}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className={label}>
                    Numele tău
                  </label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    autoComplete="name"
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={label}>
                    Email <span className="text-[#f5f0e8]/40">(opțional)</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    autoComplete="email"
                    className={field}
                  />
                  <p className={hint}>Doar dacă vrei să-ți răspund.</p>
                </div>
              </div>

              <fieldset className="border-t border-[#c9a86c]/15 pt-10">
                <legend className="font-trajan text-xl text-[#c9a86c] mb-2">
                  1. Feedback pentru autor
                </legend>
                <p className={`${hint} mt-0 mb-4`}>Privat. Nu se publică.</p>
                <textarea
                  id="feedback"
                  rows={8}
                  value={form.feedback}
                  onChange={(e) => set("feedback", e.target.value)}
                  placeholder="Ce ți-a rămas după lectură? Ce a fost clar, ce nu? Ce ai tăia sau ai adăuga?"
                  className={field}
                />
              </fieldset>

              <fieldset className="border-t border-[#c9a86c]/15 pt-10">
                <legend className="font-trajan text-xl text-[#c9a86c] mb-2">
                  2. Recomandare
                </legend>
                <p className={`${hint} mt-0 mb-4`}>
                  Opțional. Câteva rânduri despre carte, pentru alți cititori.
                </p>
                <textarea
                  id="recommendation"
                  rows={5}
                  maxLength={1500}
                  value={form.recommendation}
                  onChange={(e) => set("recommendation", e.target.value)}
                  className={field}
                />
                <p className={hint}>{form.recommendation.length} / 1500</p>

                <label className="flex gap-3 items-start mt-6 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => set("consent", e.target.checked)}
                    className="mt-1 accent-[#c9a86c]"
                  />
                  <span className="text-sm text-[#f5f0e8]/85 leading-relaxed">
                    Sunt de acord ca recomandarea mea să fie publicată pe
                    delamatescu.ro/carte/recomandari și în materialele despre
                    carte, în forma aleasă mai jos. Textul nu se modifică fără
                    acordul meu și îmi pot retrage acordul oricând.
                  </span>
                </label>

                {form.consent && (
                  <div className="mt-8 space-y-5">
                    <p className={label}>Cum vrei să apari</p>
                    {(
                      [
                        ["nume_rol", "Nume și rol"],
                        ["nume", "Doar nume"],
                        ["initiale", "Inițiale"],
                      ] as const
                    ).map(([v, t]) => (
                      <label
                        key={v}
                        className="flex gap-3 items-center cursor-pointer text-sm"
                      >
                        <input
                          type="radio"
                          name="mode"
                          checked={form.mode === v}
                          onChange={() => set("mode", v)}
                          className="accent-[#c9a86c]"
                        />
                        {t}
                      </label>
                    ))}
                    {form.mode === "nume_rol" && (
                      <div>
                        <label htmlFor="role" className={label}>
                          Rolul
                        </label>
                        <input
                          id="role"
                          value={form.role}
                          onChange={(e) => set("role", e.target.value)}
                          placeholder="ex. antreprenor, Sibiu · inginer software · profesoară"
                          className={field}
                        />
                      </div>
                    )}
                    <div className="border-l-2 border-[#c9a86c]/40 pl-4 text-sm text-[#f5f0e8]/70">
                      <span className="text-[#f5f0e8]/40">Va apărea așa: </span>
                      — {previewAuthor}
                      {form.mode === "nume_rol" && form.role
                        ? `, ${form.role}`
                        : ""}
                    </div>
                  </div>
                )}
              </fieldset>

              <div className="border-t border-[#c9a86c]/15 pt-8 space-y-6">
                <p className={hint}>
                  Datele din formular sunt folosite doar pentru feedbackul și
                  recomandările despre CRANDIT. Nu le transmit nimănui și nu te
                  adaug pe nicio listă de emailuri. Pentru ștergere sau
                  retragerea acordului, scrie-mi din{" "}
                  <Link to="/contact" className="underline underline-offset-4">
                    pagina de contact
                  </Link>
                  .
                </p>
                <button
                  type="submit"
                  disabled={
                    submitting ||
                    codeState === "invalid" ||
                    codeState === "blocat"
                  }
                  className="h-12 px-8 bg-[#c9a86c] text-[#151515] text-sm tracking-wide hover:bg-[#c9a86c]/90 transition-colors disabled:opacity-50"
                >
                  {submitting ? "Se trimite…" : "Trimite"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default CranditArcForm;
