/** Tipurile modelului comun (model.mjs), pentru proiectele în TypeScript. */

/** Conținutul tokens.json; câmpurile se citesc prin funcțiile cadrului. */
export type Tokens = {
  id: string;
  version: string;
  fingerprint?: string;
  fonts: Record<"serif" | "sans", { family: string; files: { normal: string; bold: string } }>;
  brands: Record<string, { name: string; domain: string; monogram?: { file: string } }>;
  [key: string]: unknown;
};

export type Brand = "ichnometria" | "avl" | "comun";

/** Un text simplu sau o listă de fragmente. */
export type RichText = string | Array<string | { text: string; bold?: boolean; link?: string }>;

export type Block =
  | { type: "meta"; items: Array<{ label: string; value: RichText }> }
  | { type: "section"; text: string; level?: 1 | 2 }
  | { type: "steps"; items: Array<{ title: string; text?: RichText }> }
  | { type: "callout"; title: string; text: RichText }
  | { type: "price"; label: string; amount: string; note?: string }
  | { type: "table"; columns: Array<{ label: string; width?: string }>; rows: RichText[][]; compact?: boolean; head?: boolean; keep?: boolean }
  | { type: "list"; ordered?: boolean; start?: number; items: Array<{ text: RichText; items?: RichText[] }> }
  | { type: "paragraph"; text: RichText; tone?: "body" | "small" | "strong" | "accent" }
  | { type: "signatures"; parties: string[] }
  | { type: "fields"; items: string[] }
  | { type: "related"; label: string; items: string[] }
  | {
      type: "bars";
      /** Seriile, în ordinea segmentelor; culoarea e a documentului (de exemplu stările unui răspuns). */
      series: Array<{ label: string; color: string }>;
      rows: Array<{ label: string; sublabel?: string; values: number[]; note?: string }>;
    };

export type FrameDocument = {
  brand: Brand;
  headerLabel: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  footer: { domain?: string; reference?: string; distribution?: string };
  info?: { title?: string; author?: string; subject?: string; keywords?: string };
  blocks: Block[];
};

export const BLOCK_TYPES: readonly string[];
export function palette(tokens: Tokens, brand: Brand): Record<string, string>;
export function colorOf(tokens: Tokens, brand: Brand, name?: string): string;
export function runs(text: RichText): Array<{ text: string; bold?: boolean; link?: string }>;
export function stepNumber(i: number): string;
export function validateDocument(tokens: Tokens, doc: FrameDocument): FrameDocument;
export function stamp(tokens: Tokens): string;

/** Spațiul dintre linia antetului și conținut pe paginile de continuare (pt). */
export const CONTINUATION_GAP: number;
