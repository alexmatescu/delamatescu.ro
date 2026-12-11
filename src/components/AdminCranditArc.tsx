import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { initiale } from "@/data/crandit-recomandari";

type Copy = { code: string; copy_number: number };
type Response = {
  id: string;
  copy_code: string;
  reader_name: string;
  reader_email: string | null;
  feedback: string | null;
  recommendation: string | null;
  publish_consent: boolean;
  display_mode: string | null;
  display_role: string | null;
  status: string;
  created_at: string;
  updated_at: string;
};

const statusLabel: Record<string, string> = {
  nou: "nouă",
  aprobata: "aprobată",
  respinsa: "nepublicată",
};

/** Intrarea gata de lipit în src/data/crandit-recomandari.ts. */
const snippet = (r: Response) => {
  const autor =
    r.display_mode === "initiale" ? initiale(r.reader_name) : r.reader_name;
  const lines = [
    "  {",
    `    text: ${JSON.stringify(r.recommendation ?? "")},`,
    `    autor: ${JSON.stringify(autor)},`,
  ];
  if (r.display_mode === "nume_rol" && r.display_role)
    lines.push(`    rol: ${JSON.stringify(r.display_role)},`);
  lines.push(`    data: "${new Date().toISOString().slice(0, 10)}",`, "  },");
  return lines.join("\n");
};

const AdminCranditArc = () => {
  const [copies, setCopies] = useState<Copy[]>([]);
  const [responses, setResponses] = useState<Response[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    const [c, r] = await Promise.all([
      supabase
        .from("crandit_arc_copies")
        .select("code, copy_number")
        .order("copy_number"),
      supabase
        .from("crandit_arc_responses")
        .select("*")
        .order("updated_at", { ascending: false }),
    ]);
    setLoading(false);
    const error = c.error ?? r.error;
    if (error) {
      toast({
        title: "Eroare",
        description: error.message,
        variant: "destructive",
      });
      return;
    }
    setCopies((c.data as Copy[]) ?? []);
    setResponses((r.data as Response[]) ?? []);
  };

  useEffect(() => {
    load();
  }, []);

  const setStatus = async (id: string, status: string) => {
    const { error } = await supabase
      .from("crandit_arc_responses")
      .update({ status })
      .eq("id", id);
    if (error) {
      toast({
        title: "Eroare",
        description: error.message,
        variant: "destructive",
      });
      return;
    }
    setResponses((s) => s.map((x) => (x.id === id ? { ...x, status } : x)));
  };

  const copySnippet = async (r: Response) => {
    await navigator.clipboard.writeText(snippet(r));
    toast({
      title: "Copiat",
      description: "Lipește intrarea în src/data/crandit-recomandari.ts.",
    });
  };

  const answered = new Set(responses.map((r) => r.copy_code));
  const missing = copies.filter((c) => !answered.has(c.code));
  const number = (code: string) =>
    copies.find((c) => c.code === code)?.copy_number ?? "?";

  return (
    <section className="mt-20">
      <div className="flex items-end justify-between gap-4 mb-8 flex-wrap">
        <div>
          <p className="eyebrow mb-3">Ediția de prepublicare</p>
          <h2 className="font-serif text-2xl md:text-3xl">
            Feedback și recomandări ARC
          </h2>
          <p className="text-muted-foreground mt-2 text-sm">
            {copies.length} exemplare cu cod · {responses.length} răspunsuri ·{" "}
            {responses.filter((r) => r.publish_consent).length} cu acord de
            publicare ·{" "}
            {responses.filter((r) => r.status === "aprobata").length} aprobate
          </p>
          {copies.length > 0 && missing.length > 0 && (
            <p className="text-muted-foreground mt-1 text-xs">
              Fără răspuns: {missing.map((c) => c.copy_number).join(", ")}
            </p>
          )}
        </div>
        <button
          onClick={load}
          className="h-10 px-4 border border-foreground/20 text-sm hover:bg-foreground/5 transition-colors"
        >
          Reîncarcă
        </button>
      </div>

      {loading ? (
        <p className="text-muted-foreground">Se încarcă…</p>
      ) : responses.length === 0 ? (
        <p className="text-muted-foreground">Niciun răspuns încă.</p>
      ) : (
        <div className="space-y-6">
          {responses.map((r) => (
            <article
              key={r.id}
              className="border border-foreground/10 p-5 md:p-6"
            >
              <header className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
                <div>
                  <span className="font-mono text-xs text-muted-foreground mr-3">
                    #{number(r.copy_code)} · {r.copy_code}
                  </span>
                  <strong>{r.reader_name}</strong>
                  {r.reader_email && (
                    <span className="text-muted-foreground text-sm">
                      {" "}
                      · {r.reader_email}
                    </span>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">
                  {new Date(r.updated_at).toLocaleString("ro-RO")}
                </span>
              </header>

              {r.feedback && (
                <div className="mb-4">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
                    Feedback (privat)
                  </p>
                  <p className="text-sm whitespace-pre-line">{r.feedback}</p>
                </div>
              )}

              {r.recommendation && (
                <div className="mb-4">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
                    Recomandare ·{" "}
                    {r.publish_consent
                      ? `acord de publicare (${
                          r.display_mode === "nume_rol"
                            ? `nume și rol: ${r.display_role}`
                            : r.display_mode === "nume"
                              ? "doar nume"
                              : `inițiale: ${initiale(r.reader_name)}`
                        })`
                      : "FĂRĂ acord de publicare"}{" "}
                    · {statusLabel[r.status] ?? r.status}
                  </p>
                  <p className="text-sm whitespace-pre-line">
                    {r.recommendation}
                  </p>
                </div>
              )}

              {r.publish_consent && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {r.status !== "aprobata" && (
                    <button
                      onClick={() => setStatus(r.id, "aprobata")}
                      className="h-9 px-3 border border-foreground/20 text-xs hover:bg-foreground/5"
                    >
                      Aprobă
                    </button>
                  )}
                  {r.status !== "respinsa" && (
                    <button
                      onClick={() => setStatus(r.id, "respinsa")}
                      className="h-9 px-3 border border-foreground/20 text-xs hover:bg-foreground/5"
                    >
                      Nu public
                    </button>
                  )}
                  {r.status === "aprobata" && (
                    <button
                      onClick={() => copySnippet(r)}
                      className="h-9 px-3 border border-foreground/20 text-xs hover:bg-foreground/5"
                    >
                      Copiază pentru publicare
                    </button>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default AdminCranditArc;
