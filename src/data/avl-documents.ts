/**
 * Metadatele curente ale documentelor AVL (versiune, statut, date), citite din
 * manifestul generat din frontmatter (STANDARD.md §5–§6, regula R-01).
 *
 * Paginile nu scriu de mână versiunea, statutul sau datele unui document AVL:
 * le iau de aici. Sursa e frontmatter-ul `.md` din `src/content/lab/AVL/`;
 * `avl-documents.json` e generat de `scripts/build-avl-manifest.mjs` (și la
 * fiecare build, de pluginul din `vite.config.ts`) și nu se editează.
 */
import manifest from "./avl-documents.json";

export type AvlDocumentId = keyof typeof manifest;

export interface AvlDocument {
  document_id: string;
  title: string;
  subtitle: string | null;
  level: string;
  version: string;
  status: string;
  date_created: string | null;
  date_published: string | null;
  date_modified: string | null;
  last_reviewed: string | null;
  canonical: string;
}

const LUNI = [
  "ianuarie",
  "februarie",
  "martie",
  "aprilie",
  "mai",
  "iunie",
  "iulie",
  "august",
  "septembrie",
  "octombrie",
  "noiembrie",
  "decembrie",
];

/**
 * „2026-10-02” sau „2026-10-02T16:29:00+03:00” → „2 octombrie 2026”;
 * „2026-07” (precizie lună) → „iulie 2026”. Se folosește data așa cum e scrisă
 * în frontmatter, fără conversie de fus orar.
 */
export function dataRo(iso: string | null): string {
  if (!iso) return "";
  const m = iso.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?/);
  if (!m) throw new Error(`Dată AVL invalidă: ${iso}`);
  const [, an, luna, zi] = m;
  const numeLuna = LUNI[Number(luna) - 1];
  if (!numeLuna) throw new Error(`Lună invalidă: ${iso}`);
  return zi ? `${Number(zi)} ${numeLuna} ${an}` : `${numeLuna} ${an}`;
}

export function avlDoc(id: AvlDocumentId): AvlDocument {
  return manifest[id];
}

/** Valorile afișate în cardul și în tabelul de control al unui document. */
export function avlMeta(id: AvlDocumentId) {
  const d = avlDoc(id);
  return {
    version: d.version,
    status: d.status,
    dataCrearii: dataRo(d.date_created),
    dataPublicarii: dataRo(d.date_published),
    ultimaActualizare: dataRo(d.date_modified),
    ultimaVerificare: dataRo(d.last_reviewed),
  };
}

/** Statutul și versiunea curente, în forma „<statut>, v<versiune>”. */
export function statutVersiune(id: AvlDocumentId): string {
  const d = avlDoc(id);
  return `${d.status}, v${d.version}`;
}

/** Rândul „Versiune <versiune> · <statut>” din listele de documente (AVL-202). */
export function versiuneSiStatut(id: AvlDocumentId): string {
  const d = avlDoc(id);
  return `Versiune ${d.version} · ${d.status}`;
}

/** Începutul descrierii unui document din indexul `/lab/metodologie`. */
export function statutSiVersiune(id: AvlDocumentId): string {
  return `${statutVersiune(id)}.`;
}
