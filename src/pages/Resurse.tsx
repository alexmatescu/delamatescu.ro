import { Link } from "@tanstack/react-router";
import Seo from "@/components/Seo";
import { RESURSE } from "@/lib/resurse";

export const RESURSE_TITLE = "Resurse gratuite — Alex Matescu";
export const RESURSE_DESCRIPTION =
  "Fișe de lucru gratuite, de descărcat și completat: verifici singur informațiile publice ale afacerii tale, cu sursa și data fiecărei verificări.";

const Resurse = () => (
  <>
    <Seo
      title={RESURSE_TITLE}
      description={RESURSE_DESCRIPTION}
      ogType="website"
    />
    <section className="container-editorial pt-20 md:pt-32 pb-12">
      <p className="eyebrow mb-8">Resurse</p>
      <h1 className="font-serif text-4xl md:text-6xl leading-[1.05] tracking-tight text-balance max-w-4xl">
        Resurse gratuite
      </h1>
      <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
        Fișe de lucru pe care le descarci, le tipărești și le completezi singur.
        Fiecare urmărește un singur lucru verificabil și îți cere să notezi
        sursa și data. Nu cer cont și nu trimit date nicăieri.
      </p>
    </section>

    <section className="container-editorial pb-24">
      <ul className="divide-y divide-border border-y border-border">
        {RESURSE.map((r) => (
          <li key={r.id} className="grid gap-8 py-12 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="eyebrow mb-4">
                {r.tip} · v{r.versiune}
              </p>
              <h2 className="font-serif text-3xl md:text-4xl leading-tight">
                {r.titlu}
              </h2>
              <p className="mt-5 text-muted-foreground">{r.descriere}</p>
              <p className="mt-8 text-sm font-medium">Ce completezi</p>
              <ol className="mt-3 space-y-2 text-muted-foreground">
                {r.intrebari.map((q, i) => (
                  <li key={q} className="flex gap-3">
                    <span className="tabular-nums text-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{q}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="md:col-span-4 md:self-end">
              <a
                href={r.fisier}
                download
                className="inline-flex min-h-11 items-center bg-foreground px-5 text-sm font-medium text-background hover:opacity-90"
              >
                Descarcă fișa (PDF, {Math.round(r.octeti / 1024)} KB)
              </a>
              <p className="mt-3 text-sm text-muted-foreground">{r.format}.</p>
              <p className="mt-3 text-sm text-muted-foreground">
                Editată de{" "}
                <a href={r.sursa} className="link-underline text-foreground">
                  {r.editor.name}
                </a>
                , aplicarea comercială a metodologiei din{" "}
                <Link to="/lab" className="link-underline text-foreground">
                  AI Visibility Lab
                </Link>
                .
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  </>
);

export default Resurse;
