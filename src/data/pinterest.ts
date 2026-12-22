/**
 * Datele pentru Pinterest ale unui articol, pe calea fiecărei imagini
 * (`/images/…`, aceeași ca în `heroImage.src` / `image.url` / `<img src>`).
 * Citite numai de `scripts/sync-pinterest.mjs`; nu apar pe site.
 */
export type PinterestImagini = Record<
  string,
  {
    /**
     * Fraza de pe Pin: extrasă cuvânt cu cuvânt din articol. Scriptul verifică
     * asta și se oprește dacă nu o găsește.
     */
    fraza?: string;
    /** Fraza e o adaptare fidelă, nu un extras: sare peste verificarea textuală. */
    frazaAdaptata?: boolean;
    /** Imagine verticală 2:3 făcută special pentru Pinterest; înlocuiește șablonul. */
    verticala?: string;
    /** Imaginea nu se publică pe Pinterest (echivalent cu `data-pin-nopin`). */
    exclude?: boolean;
  }
>;
