import { createFileRoute } from "@tanstack/react-router";
import Resurse, { RESURSE_DESCRIPTION, RESURSE_TITLE } from "@/pages/Resurse";
import { buildSeoHead } from "@/lib/seo-head";
import { RESURSE } from "@/lib/resurse";

const BASE = "https://delamatescu.ro";
const URL = `${BASE}/resurse`;

export const Route = createFileRoute("/_site/resurse")({
  component: Resurse,
  head: () =>
    buildSeoHead({
      title: RESURSE_TITLE,
      description: RESURSE_DESCRIPTION,
      canonical: URL,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": `${URL}#webpage`,
        url: URL,
        name: "Resurse gratuite",
        description: RESURSE_DESCRIPTION,
        inLanguage: "ro-RO",
        dateModified: RESURSE.map((r) => r.publicat)
          .sort()
          .at(-1),
        author: { "@id": `${BASE}/#alex-matescu` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: RESURSE.map((r, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "DigitalDocument",
              name: r.titlu,
              description: r.descriere,
              url: BASE + r.fisier,
              encodingFormat: "application/pdf",
              version: r.versiune,
              inLanguage: "ro-RO",
              isAccessibleForFree: true,
              datePublished: r.publicat,
              publisher: { "@id": r.editor["@id"] },
            },
          })),
        },
      },
    }),
});
