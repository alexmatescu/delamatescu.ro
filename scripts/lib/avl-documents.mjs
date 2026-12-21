/**
 * Sursa unică a metadatelor documentelor AVL: frontmatter-ul fișierelor
 * `.md` din `src/content/lab/AVL/` (STANDARD.md §6, decizia D-04).
 *
 * Modulul citește frontmatter-ul și întoarce lista documentelor, cu aceleași
 * câmpuri pentru toate. Îl folosesc:
 *   - `scripts/build-avl-manifest.mjs`, care scrie manifestul intern
 *     (`src/data/avl-documents.json`) și pe cel public
 *     (`public/lab/metodologie/documente.json`);
 *   - pluginul din `vite.config.ts`, care regenerează manifestele la build;
 *   - `scripts/check-version-literals.mjs`.
 *
 * Parserul acceptă doar subsetul YAML folosit în frontmatter-ul AVL: valori
 * scalare (cu sau fără ghilimele, continuate pe linii indentate), liste de
 * valori scalare și liste de obiecte cu chei scalare (`documents:` din
 * pachetul Nivelului B, care conține cinci documente într-un singur fișier).
 * Orice altă formă oprește generarea, ca o greșeală de sintaxă să nu treacă
 * nevăzută.
 */
import fs from "node:fs";
import path from "node:path";

export const ROOT = path.resolve(import.meta.dirname, "..", "..");
export const AVL_DIR = path.join(ROOT, "src", "content", "lab", "AVL");
export const MANIFEST_INTERNAL = path.join(
  ROOT,
  "src",
  "data",
  "avl-documents.json",
);
export const MANIFEST_PUBLIC = path.join(
  ROOT,
  "public",
  "lab",
  "metodologie",
  "documente.json",
);
export const MANIFEST_PUBLIC_URL =
  "https://delamatescu.ro/lab/metodologie/documente.json";

/** Câmpurile obligatorii ale fiecărui document din manifest. */
const OBLIGATORII = [
  "document_id",
  "title",
  "level",
  "version",
  "status",
  "canonical",
];
const SEMVER = /^\d+\.\d+\.\d+$/;
const DATA = /^\d{4}-\d{2}(-\d{2}(T[\d:]+([+-]\d{2}:\d{2}|Z)?)?)?$/;

function scalar(raw) {
  const v = raw.trim();
  if (v === "" || v === "null" || v === "~") return null;
  if (
    (v.startsWith('"') && v.endsWith('"')) ||
    (v.startsWith("'") && v.endsWith("'"))
  )
    return v.slice(1, -1).replace(/\\"/g, '"');
  return v;
}

/** Frontmatter → obiect. Întoarce `null` dacă fișierul nu are frontmatter. */
export function parseFrontmatter(text, fisier = "") {
  if (!text.startsWith("---\n")) return null;
  const sfarsit = text.indexOf("\n---", 3);
  if (sfarsit === -1) throw new Error(`${fisier}: frontmatter neînchis`);
  const linii = text.slice(4, sfarsit).split("\n");
  const out = {};
  let cheie = null; // cheia de nivel 0 curentă
  let obiect = null; // obiectul curent dintr-o listă de obiecte
  let cheieObiect = null;
  const err = (i, m) => {
    throw new Error(`${fisier}: frontmatter, linia ${i + 2}: ${m}`);
  };
  linii.forEach((linie, i) => {
    if (!linie.trim() || /^\s*#/.test(linie)) return;
    let m;
    if ((m = linie.match(/^([A-Za-z_][\w]*):\s*(.*)$/))) {
      cheie = m[1];
      obiect = null;
      cheieObiect = null;
      out[cheie] = m[2].trim() === "" ? undefined : scalar(m[2]);
      return;
    }
    if (cheie === null) err(i, "linie în afara unei chei");
    if ((m = linie.match(/^ {2}- ([A-Za-z_][\w]*):\s*(.*)$/))) {
      if (out[cheie] === undefined) out[cheie] = [];
      if (!Array.isArray(out[cheie])) err(i, `${cheie} nu e listă`);
      obiect = { [m[1]]: scalar(m[2]) };
      cheieObiect = m[1];
      out[cheie].push(obiect);
      return;
    }
    if ((m = linie.match(/^ {2}- (.*)$/))) {
      if (out[cheie] === undefined) out[cheie] = [];
      if (!Array.isArray(out[cheie])) err(i, `${cheie} nu e listă`);
      obiect = null;
      out[cheie].push(scalar(m[1]));
      return;
    }
    if (obiect && (m = linie.match(/^ {4}([A-Za-z_][\w]*):\s*(.*)$/))) {
      obiect[m[1]] = scalar(m[2]);
      cheieObiect = m[1];
      return;
    }
    if (obiect && /^ {6,}\S/.test(linie) && cheieObiect) {
      obiect[cheieObiect] =
        `${obiect[cheieObiect] ?? ""} ${linie.trim()}`.trim();
      return;
    }
    if (/^\s+\S/.test(linie) && typeof out[cheie] === "string") {
      out[cheie] = `${out[cheie]} ${scalar(linie)}`;
      return;
    }
    err(i, `formă neacceptată: ${linie.trim()}`);
  });
  for (const k of Object.keys(out)) if (out[k] === undefined) out[k] = null;
  return out;
}

const CAMPURI_DOCUMENT = [
  "document_id",
  "title",
  "subtitle",
  "level",
  "version",
  "status",
  "author",
  "organization",
  "language",
  "date_created",
  "date_published",
  "date_modified",
  "last_reviewed",
  "canonical",
];

function normalizeaza(fm, sursa, mosteniri = {}) {
  const doc = {};
  for (const c of CAMPURI_DOCUMENT) doc[c] = fm[c] ?? mosteniri[c] ?? null;
  // AVL-202 folosește `document_level`; restul, `level`.
  if (!doc.level && fm.document_level) doc.level = fm.document_level;
  doc.source = sursa;
  return doc;
}

/** Toate documentele AVL, în ordinea identificatorului. Aruncă la orice abatere. */
export function loadAvlDocuments() {
  const docs = [];
  const fisiere = fs
    .readdirSync(AVL_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort();
  for (const f of fisiere) {
    const rel = path.posix.join("src/content/lab/AVL", f);
    const text = fs.readFileSync(path.join(AVL_DIR, f), "utf8");
    const fm = parseFrontmatter(text, rel);
    if (!fm) throw new Error(`${rel}: lipsește frontmatter-ul (E1.1)`);
    if (Array.isArray(fm.documents)) {
      const comune = { ...fm };
      delete comune.documents;
      for (const d of fm.documents) docs.push(normalizeaza(d, rel, comune));
    } else docs.push(normalizeaza(fm, rel));
  }
  const vazute = new Set();
  for (const d of docs) {
    for (const c of OBLIGATORII)
      if (!d[c])
        throw new Error(`${d.source}: ${d.document_id ?? "?"} fără ${c}`);
    if (!SEMVER.test(d.version))
      throw new Error(
        `${d.source}: ${d.document_id} versiune invalidă „${d.version}”`,
      );
    for (const c of [
      "date_created",
      "date_published",
      "date_modified",
      "last_reviewed",
    ])
      if (d[c] && !DATA.test(d[c]))
        throw new Error(
          `${d.source}: ${d.document_id} ${c} invalidă „${d[c]}”`,
        );
    if (vazute.has(d.document_id))
      throw new Error(`${d.document_id} apare de două ori`);
    vazute.add(d.document_id);
  }
  const cheie = (id) =>
    id
      .replace(/\d+/g, (n) => n.padStart(4, "0"))
      .replace("AVL-MKT", "AVL-ZMKT");
  return docs.sort((a, b) =>
    cheie(a.document_id).localeCompare(cheie(b.document_id)),
  );
}

/** Conținutul celor două manifeste, ca text (stabil, pentru comparație). */
export function buildManifests(docs = loadAvlDocuments()) {
  const intern = JSON.stringify(
    Object.fromEntries(docs.map((d) => [d.document_id, d])),
    null,
    2,
  );
  const public_ = JSON.stringify(
    {
      $comment:
        "Manifestul documentelor AI Visibility Lab. Generat la build din frontmatter-ul documentelor; nu se editează de mână.",
      publisher: "AI Visibility Lab",
      url: MANIFEST_PUBLIC_URL,
      documents: docs.map(({ source, ...d }) => d),
    },
    null,
    2,
  );
  return { intern: `${intern}\n`, public: `${public_}\n` };
}

/**
 * Scrie manifestele dacă diferă de cele de pe disc. Întoarce lista fișierelor
 * care au rămas în urmă (cu `check`, nu scrie nimic).
 */
export function syncManifests({ check = false } = {}) {
  const { intern, public: pub } = buildManifests();
  const inUrma = [];
  for (const [fisier, continut] of [
    [MANIFEST_INTERNAL, intern],
    [MANIFEST_PUBLIC, pub],
  ]) {
    const actual = fs.existsSync(fisier)
      ? fs.readFileSync(fisier, "utf8")
      : null;
    if (actual === continut) continue;
    inUrma.push(path.relative(ROOT, fisier));
    if (!check) {
      fs.mkdirSync(path.dirname(fisier), { recursive: true });
      fs.writeFileSync(fisier, continut);
    }
  }
  return inUrma;
}
