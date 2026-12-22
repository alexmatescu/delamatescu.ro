/**
 * Modelul comun al documentelor (STANDARD.md §2, §4): același obiect se
 * randează și în HTML (Chrome), și în pdfmake. Modul pur, fără acces la disc,
 * ca să ruleze și în browser.
 *
 * Un document:
 *   {
 *     brand: "ichnometria" | "avl" | "comun",
 *     headerLabel: "OFERTĂ COMERCIALĂ",          // tipul documentului, în antet
 *     eyebrow: "EXEMPLU FICTIV / FĂRĂ VALOARE",   // deasupra titlului (opțional)
 *     title, lead,
 *     footer: { domain, reference, distribution },// subsolul repetat
 *     info: { title, author, subject, keywords }, // metadatele fișierului PDF
 *     blocks: [ ... ]                             // vezi BLOCK_TYPES
 *   }
 *
 * Textul unui bloc (paragraf, pas, celulă, element de listă, valoare din
 * blocul de identificare) e un șir sau o listă de fragmente:
 *   ["Prețul este ", { text: "1.000 lei", bold: true }, "."]
 * Un fragment poate avea și `link` (URL): se afișează subliniat, în culoarea textului.
 *
 * Un dosar e o listă de documente randate într-un singur fișier: paginarea e
 * continuă („2 / 3”), iar antetul și subsolul se schimbă la fiecare document.
 */

export const BLOCK_TYPES = [
  "meta", // { items: [{ label, value }] } — blocul de identificare, 3 coloane
  "section", // { text, level?: 1 | 2 } — titlu de secțiune; nivelul 2 e un subtitlu
  "steps", // { items: [{ title, text }] } — listă numerotată 01, 02…
  "callout", // { title, text } — bloc evidențiat
  "price", // { label, amount, note }
  "table", // { columns: [{ label, width? }], rows: [[...]], compact?, head?, keep? } — compact: rânduri cât textul; head: false — fără cap de tabel (perechi câmp–valoare, prima coloană îngroșată); keep: tot tabelul pe aceeași pagină
  "list", // { ordered?, start?, items: [{ text, items?: [text] }] } — listă, cu un nivel de subpuncte
  "paragraph", // { text, tone: "body" | "small" | "accent" | "strong" }
  "signatures", // { parties: ["Prestator", "Beneficiar"] }
  "fields", // { items: ["întrebare", ...] } — câmpuri de completat
  "related", // { label, items: ["AVL-001", ...] }
  "bars", // { series: [{ label, color }], rows: [{ label, sublabel?, values: [n, ...], note? }] } — bare segmentate (o valoare pe serie), cu legenda; culorile seriilor sunt ale documentului, nu ale mărcii; ritmul tabelului
];

/**
 * Spațiul dintre linia antetului și conținut pe paginile de continuare (pt). Marginea de sus din tokens se oprește
 * la linia antetului; motoarele o măresc cu atât, iar distanța primului reper (supratitlu sau titlu) scade cu
 * aceeași valoare, deci prima pagină a unui document rămâne neschimbată.
 */
export const CONTINUATION_GAP = 24;

/** Culorile efective ale unei mărci (primară, accent, text...). */
export function palette(tokens, brand) {
  const b = tokens.brands[brand];
  if (!b) throw new Error(`Marcă necunoscută: ${brand}`);
  return { ...tokens.colors, primary: b.primary, accent: b.accent };
}

/** Culoarea unui stil tipografic („primary”, „accent”, un cod hex…). */
export function colorOf(tokens, brand, name) {
  if (!name) return palette(tokens, brand).text;
  if (name.startsWith("#")) return name;
  const c = palette(tokens, brand)[name];
  if (!c) throw new Error(`Culoare necunoscută: ${name}`);
  return c;
}

/** Fragmentele unui text: un șir devine un singur fragment. */
export const runs = (text) =>
  Array.isArray(text)
    ? text.map((r) => (typeof r === "string" ? { text: r } : r))
    : [{ text: String(text ?? "") }];

/** Numerotarea pașilor din machete: 01, 02… */
export const stepNumber = (i) => String(i + 1).padStart(2, "0");

/** Verifică forma unui document înainte de randare; aruncă la orice abatere. */
export function validateDocument(tokens, doc) {
  const err = (m) => {
    throw new Error(`Document „${doc?.title ?? "?"}”: ${m}`);
  };
  if (!tokens.brands[doc.brand]) err(`marcă necunoscută „${doc.brand}”`);
  for (const k of ["headerLabel", "title"]) if (!doc[k]) err(`lipsește ${k}`);
  if (!doc.footer?.reference && !doc.footer?.domain)
    err("subsol fără referință");
  for (const b of doc.blocks ?? [])
    if (!BLOCK_TYPES.includes(b.type)) err(`bloc necunoscut „${b.type}”`);
  // Substituenți rămași necompletați (STANDARD.md §8).
  const text = JSON.stringify(doc);
  const m = text.match(/\{\{[^}]*\}\}|<[^<>]*(?:de completat|TODO)[^<>]*>/i);
  if (m) err(`substituent necompletat: ${m[0]}`);
  return doc;
}

/**
 * Metricile verticale ale unui stil tipografic, pentru un motor de randare.
 *   natural = înălțimea firească a rândului (ascent − descent) × mărime
 *   leading = distanța dintre liniile de bază (lineHeight din tokens sau natural)
 *   asc     = de la marginea de sus a rândului la linia de bază
 *   desc    = de la linia de bază la marginea de jos a rândului
 * CSS împarte surplusul de leading egal sus și jos; pdfmake îl pune tot jos.
 */
export function textMetrics(tokens, styleName, engine) {
  const t = tokens.type[styleName];
  if (!t) throw new Error(`Stil necunoscut: ${styleName}`);
  const m = tokens.fonts[t.font].metrics;
  const natural = (m.ascent - m.descent) * t.size;
  const leading = t.lineHeight ?? natural;
  const asc =
    engine === "css"
      ? (leading - natural) / 2 + m.ascent * t.size
      : m.ascent * t.size;
  return { size: t.size, natural, leading, asc, desc: leading - asc };
}

/**
 * Ritmul vertical: transformă distanțele din tokens.rhythm (între linii de
 * bază și margini de bloc) în margini de sus, ținând minte ce a rămas sub
 * reperul anterior.
 */
export class Rhythm {
  constructor(tokens, engine) {
    this.tokens = tokens;
    this.engine = engine;
    this.prev = 0; // spațiul de sub ultimul reper, deja ocupat
    this.kind = "E"; // ultimul reper: E (margine) sau B (linie de bază)
  }
  metrics(style) {
    return textMetrics(this.tokens, style, this.engine);
  }
  /** Marginea de sus a unui text a cărui primă linie de bază e la D de reperul anterior. */
  text(D, style) {
    const x = this.metrics(style);
    const mt = D - this.prev - x.asc;
    this.prev = x.desc;
    this.kind = "B";
    return mt;
  }
  /** Marginea de sus a unei margini de bloc (linie, fundal) aflate la D de reperul anterior. */
  edge(D) {
    const mt = D - this.prev;
    this.prev = 0;
    this.kind = "E";
    return mt;
  }
  /** Distanța dinaintea unui bloc, după tipul reperului anterior. */
  before(block) {
    const b = this.tokens.rhythm.before[block];
    if (!b) throw new Error(`Ritm lipsă pentru blocul ${block}`);
    return b[this.kind];
  }
  /** Reperul curent devine o margine (de exemplu după marginea de jos a unui fundal). */
  reset(kind = "E") {
    this.prev = 0;
    this.kind = kind;
  }
}

/** Semnătura cadrului în metadatele fișierelor: id, versiune și amprenta tokens (dacă apelantul a calculat-o). */
export const stamp = (tokens) =>
  `${tokens.id} ${tokens.version}${tokens.fingerprint ? ` sha256:${tokens.fingerprint}` : ""}`;
