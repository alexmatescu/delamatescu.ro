/**
 * Stadiul cărții CRANDIT — singura sursă pentru formularea de pe site.
 * Orice pagină care spune în ce stadiu e cartea folosește una dintre aceste
 * două forme, fără reformulări. La schimbarea stadiului se modifică doar aici
 * (plus public/llms.txt, care e static și repetă textual aceleași forme).
 */

/** Forma completă: Date rapide, FAQ, pagina proiectului, /despre. */
export const CRANDIT_STATUS =
  "Manuscris finalizat și corectat. Ediție de prepublicare (ARC) în 50 de exemplare, în pregătire la tipografie din decembrie 2026, pentru recomandări înainte de publicarea oficială.";

/** Forma scurtă: etichete, paranteze, descrieri de un rând. */
export const CRANDIT_STATUS_SCURT =
  "Manuscris finalizat și corectat · Ediție de prepublicare (ARC) în pregătire";

/** Forma scurtă în interiorul unei fraze (paranteze, liste). */
export const CRANDIT_STATUS_SCURT_INLINE =
  "manuscris finalizat și corectat; ediție de prepublicare (ARC) în pregătire";
