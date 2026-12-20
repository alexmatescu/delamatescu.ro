import { createFileRoute } from "@tanstack/react-router";
import CumFolosescAi from "@/pages/CumFolosescAi";
import { buildSeoHead } from "@/lib/seo-head";

const BASE = "https://delamatescu.ro";

export const Route = createFileRoute("/_site/despre_/cum-folosesc-ai")({
  component: CumFolosescAi,
  head: () =>
    buildSeoHead({
      title: "Cum folosesc inteligența artificială — Alex Matescu",
      description:
        "Ce face AI-ul și ce fac eu pe delamatescu.ro: cum folosesc ChatGPT, Codex, Claude, Claude Code și Dot la texte, cum sunt generate ilustrațiile și cine răspunde pentru ce se publică.",
      canonical: `${BASE}/despre/cum-folosesc-ai`,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${BASE}/despre/cum-folosesc-ai#webpage`,
        url: `${BASE}/despre/cum-folosesc-ai`,
        name: "Cum folosesc inteligența artificială",
        inLanguage: "ro-RO",
        dateModified: "2026-12-20",
        author: { "@id": `${BASE}/#alex-matescu` },
      },
    }),
});
