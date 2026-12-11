/**
 * Recomandările publicate pentru CRANDIT — Mitul succesului peste noapte.
 *
 * Sursa: cititorii ediției de prepublicare (ARC, 50 de exemplare), prin
 * formularul /carte/recomandari/trimite. Se adaugă aici DOAR după aprobarea din
 * /admin/crandit și DOAR cu acordul explicit de publicare al cititorului, în
 * forma de afișare aleasă de el (nume și rol / doar nume / inițiale).
 * Textul nu se modifică fără acordul cititorului. La retragerea acordului,
 * intrarea se șterge de aici.
 *
 * Fără stele, note sau marcaj Review/AggregateRating: recenziile despre
 * propria carte pe propriul site nu sunt eligibile și pot fi tratate ca
 * manipulare.
 */
export type CranditRecomandare = {
  /** Textul recomandării, exact cum a fost trimis. */
  text: string;
  /** Numele afișat (nume complet sau inițiale, după alegerea cititorului). */
  autor: string;
  /** Rolul, doar pentru forma „nume și rol”. */
  rol?: string;
  /** Data aprobării, YYYY-MM-DD. */
  data: string;
};

export const cranditRecomandari: CranditRecomandare[] = [];

/**
 * Pagina /carte/recomandari devine publică (indexată, legată din /carte, în
 * sitemap) abia de la acest număr de recomandări publicate. Până atunci rămâne
 * accesibilă doar din formular, cu noindex.
 */
export const PRAG_RECOMANDARI_PUBLICE = 3;

export const recomandariPublice = () =>
  cranditRecomandari.length >= PRAG_RECOMANDARI_PUBLICE;

/** Inițialele dintr-un nume: „Ana-Maria Popescu” → „A.-M. P.” */
export const initiale = (nume: string) =>
  nume
    .trim()
    .split(/\s+/)
    .map((cuv) =>
      cuv
        .split("-")
        .filter(Boolean)
        .map((p) => `${p.charAt(0).toLocaleUpperCase("ro-RO")}.`)
        .join("-"),
    )
    .join(" ");
