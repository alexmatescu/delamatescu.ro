/**
 * Resursele gratuite de pe /resurse (PLAN-STANDARD-DOCUMENTE.md E5.4, D-14). Fișa e editată de Ichnometria și
 * publicată pe ambele site-uri: ichnometria.ro/resurse și delamatescu.ro/resurse. Copia de aici e identică
 * octet cu octet cu PDF-ul înregistrat în Ichnometria (src/content/resources-artifacts.json); hash-ul de mai jos
 * e verificat de resurse.test.ts. O versiune nouă a fișei primește un fișier nou, pe ambele site-uri.
 */
import { ichnometriaOrganization } from "@/lib/entities";

export type Resursa = {
  id: string;
  tip: string;
  titlu: string;
  descriere: string;
  intrebari: string[];
  versiune: string;
  format: string;
  fisier: string;
  sha256: string;
  octeti: number;
  /** Data publicării pe delamatescu.ro. */
  publicat: string;
  editor: typeof ichnometriaOrganization;
  /** Pagina de resurse a editorului. */
  sursa: string;
};

export const RESURSE: Resursa[] = [
  {
    id: "fisa-verifica-o-informatie-publica",
    tip: "Fișă de lucru",
    titlu: "Verifică o informație publică",
    descriere:
      "Alege o informație pe care un client ar folosi-o înainte să te contacteze. Compară două surse și stabilește ce ai de făcut dacă găsești o diferență.",
    intrebari: [
      "Ce informație verifici și pentru ce punct de lucru?",
      "Prima sursă și informația găsită",
      "A doua sursă și informația găsită",
      "Ce variantă ai confirmat și cu cine?",
      "Cine face modificarea și când verifici din nou?",
    ],
    versiune: "1.0",
    format: "PDF, A4, o pagină, de tipărit și completat de mână",
    fisier:
      "/files/resurse/ichnometria-fisa-de-lucru-verifica-o-informatie-publica-v1.0.pdf",
    sha256: "0ff3382630987c7289682c0eac2543cbd4d02da74da5c0c99e1d547e5df592cc",
    octeti: 58371,
    publicat: "2026-12-22",
    editor: ichnometriaOrganization,
    sursa: "https://ichnometria.ro/resurse",
  },
];
