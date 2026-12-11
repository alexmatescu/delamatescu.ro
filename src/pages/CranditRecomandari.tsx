import { Link } from "@tanstack/react-router";
import Seo from "@/components/Seo";
import {
  cranditRecomandari,
  recomandariPublice,
} from "@/data/crandit-recomandari";

const CranditRecomandari = () => {
  const publice = recomandariPublice();

  return (
    <div className="bg-[#151515] text-[#f5f0e8] min-h-screen">
      <Seo
        title="Recomandări pentru CRANDIT | Alex Matescu"
        description="Recomandări pentru CRANDIT — Mitul succesului peste noapte, de la cititorii ediției de prepublicare care au acceptat publicarea."
        canonicalUrl="https://delamatescu.ro/carte/recomandari"
        noIndex={!publice}
      />
      <div className="container-editorial max-w-3xl pt-20 md:pt-28 pb-24">
        <p className="text-xs uppercase tracking-[0.22em] text-[#c9a86c] mb-6">
          <Link to="/carte" className="hover:underline underline-offset-4">
            CRANDIT
          </Link>{" "}
          · Recomandări
        </p>
        <h1 className="font-trajan text-3xl md:text-5xl text-[#c9a86c] leading-tight mb-8 text-balance">
          Recomandări pentru CRANDIT
        </h1>
        <div className="space-y-4 leading-[1.8] text-[#f5f0e8]/80 mb-16 md:text-[1.0625rem]">
          <p>
            Înainte de publicarea oficială,{" "}
            <em>CRANDIT — Mitul succesului peste noapte</em> are o ediție de
            prepublicare (Advance Reader Copy) de 50 de exemplare, destinată
            unor cititori pentru lectură, evaluare și recomandări.
          </p>
          <p className="text-sm text-[#f5f0e8]/55">
            Recomandările de aici vin de la cititorii ediției de prepublicare
            care au acceptat publicarea, în forma de afișare aleasă de fiecare.
            Textele sunt reproduse fără modificări.
          </p>
        </div>

        {cranditRecomandari.length === 0 ? (
          <p className="text-[#f5f0e8]/60 border-t border-[#c9a86c]/15 pt-10">
            Recomandările vor apărea aici pe măsură ce sunt primite.
          </p>
        ) : (
          <div className="space-y-14">
            {cranditRecomandari.map((r, i) => (
              <figure key={i} className="border-t border-[#c9a86c]/15 pt-10">
                <blockquote className="text-lg md:text-xl leading-[1.7] text-[#f5f0e8]/90 whitespace-pre-line">
                  „{r.text}”
                </blockquote>
                <figcaption className="mt-5 text-sm text-[#c9a86c]">
                  — {r.autor}
                  {r.rol && (
                    <span className="text-[#f5f0e8]/55">, {r.rol}</span>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className="border-t border-[#c9a86c]/15 mt-16 pt-10 text-sm text-[#f5f0e8]/60 leading-relaxed">
          <p>
            Ai primit un exemplar al ediției de prepublicare? Folosește codul QR
            de pe biletul din pachet sau{" "}
            <Link
              to="/carte/recomandari/trimite"
              className="text-[#c9a86c] underline underline-offset-4"
            >
              formularul de feedback și recomandare
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
};

export default CranditRecomandari;
