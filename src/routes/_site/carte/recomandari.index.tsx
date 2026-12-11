import { createFileRoute } from "@tanstack/react-router";
import CranditRecomandari from "@/pages/CranditRecomandari";
import { alexMatescuPerson, alexMatescuWebSite } from "@/components/Seo";
import { cranditBook } from "@/lib/entities";
import { buildSeoHead } from "@/lib/seo-head";
import { recomandariPublice } from "@/data/crandit-recomandari";

const BASE = "https://delamatescu.ro";

export const Route = createFileRoute("/_site/carte/recomandari/")({
  component: CranditRecomandari,
  head: () =>
    buildSeoHead({
      title: "Recomandări pentru CRANDIT | Alex Matescu",
      description:
        "Recomandări pentru CRANDIT — Mitul succesului peste noapte, de la cititorii ediției de prepublicare care au acceptat publicarea.",
      canonical: `${BASE}/carte/recomandari`,
      // Până la pragul de recomandări publicate pagina nu se indexează
      // (vezi PRAG_RECOMANDARI_PUBLICE în @/data/crandit-recomandari).
      noIndex: !recomandariPublice(),
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          alexMatescuPerson,
          alexMatescuWebSite,
          {
            "@type": "WebPage",
            "@id": `${BASE}/carte/recomandari#webpage`,
            url: `${BASE}/carte/recomandari`,
            name: "Recomandări pentru CRANDIT — Mitul succesului peste noapte",
            inLanguage: "ro-RO",
            isPartOf: { "@id": alexMatescuWebSite["@id"] },
            about: { "@id": cranditBook["@id"] },
          },
          cranditBook,
        ],
      },
    }),
});
