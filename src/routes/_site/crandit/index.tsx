import { createFileRoute } from "@tanstack/react-router";
import Crandit, { CRANDIT_UNIVERS_SEO as SEO } from "@/pages/Crandit";
import { alexMatescuPerson, alexMatescuWebSite } from "@/components/Seo";
import { cranditBook, cranditBrand } from "@/lib/entities";
import { buildSeoHead } from "@/lib/seo-head";

export const Route = createFileRoute("/_site/crandit/")({
  component: Crandit,
  head: () =>
    buildSeoHead({
      title: SEO.title,
      description: SEO.description,
      canonical: SEO.canonical,
      imageUrl: SEO.imageUrl,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          alexMatescuPerson,
          alexMatescuWebSite,
          {
            "@type": "WebPage",
            "@id": `${SEO.canonical}#webpage`,
            url: SEO.canonical,
            name: SEO.title,
            description: SEO.description,
            inLanguage: "ro-RO",
            isPartOf: { "@id": alexMatescuWebSite["@id"] },
            author: { "@id": alexMatescuPerson["@id"] },
            about: { "@id": cranditBrand["@id"] },
            mainEntity: { "@id": cranditBrand["@id"] },
            mentions: { "@id": cranditBook["@id"] },
          },
          cranditBrand,
          cranditBook,
        ],
      },
    }),
});
