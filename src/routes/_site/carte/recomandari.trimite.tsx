import { createFileRoute } from "@tanstack/react-router";
import CranditArcForm from "@/pages/CranditArcForm";
import { buildSeoHead } from "@/lib/seo-head";

const BASE = "https://delamatescu.ro";

type Search = { cod?: string | undefined };

export const Route = createFileRoute("/_site/carte/recomandari/trimite")({
  component: CranditArcForm,
  validateSearch: (search: Record<string, unknown>): Search => ({
    cod: typeof search["cod"] === "string" ? search["cod"] : undefined,
  }),
  // Formular pentru cititorii ediției ARC (QR de pe biletul din pachet) —
  // nu se indexează.
  head: () =>
    buildSeoHead({
      title: "Feedback și recomandare — CRANDIT (ARC)",
      description:
        "Formular pentru cititorii ediției de prepublicare CRANDIT: feedback privat pentru autor și, opțional, o recomandare pentru publicare.",
      canonical: `${BASE}/carte/recomandari/trimite`,
      noIndex: true,
    }),
});
