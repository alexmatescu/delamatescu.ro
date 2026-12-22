#!/usr/bin/env node
/**
 * Verifică regula R-01 din STANDARD.md §5: versiunea, statutul și datele
 * curente ale unui document AVL nu se scriu de mână; se citesc din
 * frontmatter (prin `src/data/avl-documents.json`).
 *
 * Ce verifică:
 *   1. Manifestele AVL sunt la zi cu frontmatter-ul.
 *   2. Tabelele de control din `.md`-urile AVL nu mai au rândurile
 *      „Versiune” și „Statut” (decizia D-08).
 *      Rândurile cu date rămase acolo trebuie să coincidă cu frontmatter-ul.
 *   3. Paginile `src/data/lab-content/avl-*.ts` iau din manifest versiunea,
 *      statutul și datele din card și din tabelul de control.
 *   4. Nicio linie din domeniul verificat nu scrie un identificator AVL urmat
 *      de versiunea lui curentă, „Versiunea curentă, X”, „<statut>, vX” sau
 *      „Versiune X · <statut>”,
 *      în afara excepțiilor declarate în `scripts/version-literals.allow.json`
 *      (R-02: versiune folosită, înghețată; R-03: versiune implementată).
 *   5. R-03: versiunile implementate de instrumentul AVL-203 față de
 *      documentele AVL-203 și AVL-204. O diferență e avertisment: documentul a
 *      avansat, instrumentul trebuie adus la zi și până atunci refuză rularea.
 *
 * Domeniul: `src/`, `.claude/skills/`, `scripts/`, `public/llms.txt`.
 * `docs/` nu intră: acolo sunt planuri, jurnale și cercetare, adică
 * înregistrări datate (R-02 prin natura lor), care nu se publică pe site.
 *
 * Utilizare:  node scripts/check-version-literals.mjs     (exit 1 la orice abatere)
 */
import fs from "node:fs";
import path from "node:path";
import {
  ROOT,
  AVL_DIR,
  loadAvlDocuments,
  syncManifests,
} from "./lib/avl-documents.mjs";

const ALLOW_FILE = path.join(ROOT, "scripts", "version-literals.allow.json");
const DOMENIU = ["src", ".claude/skills", "scripts", "public/llms.txt"];
const EXCLUSE = [
  "src/data/avl-documents.json",
  "scripts/version-literals.allow.json",
];
const EXT = new Set([
  ".ts",
  ".tsx",
  ".md",
  ".mjs",
  ".js",
  ".py",
  ".sh",
  ".txt",
  ".json",
]);
const AVL203_INIT =
  ".claude/skills/verificare-tehnica-avl203/scripts/avl203/__init__.py";

const erori = [];
const avertismente = [];
const rel = (p) => path.relative(ROOT, p).split(path.sep).join("/");

// ── 1. sursa și manifestele ──
let docs;
try {
  docs = loadAvlDocuments();
} catch (e) {
  console.error(`Eroare în frontmatter: ${e.message}`);
  process.exit(1);
}
const curent = new Map(docs.map((d) => [d.document_id, d]));
const statusuri = [...new Set(docs.map((d) => d.status))];
for (const f of syncManifests({ check: true }))
  erori.push(
    `${f}: manifest în urma frontmatter-ului (node scripts/build-avl-manifest.mjs)`,
  );

// ── fișierele din domeniu ──
function walk(p, acc) {
  const abs = path.join(ROOT, p);
  if (!fs.existsSync(abs)) return acc;
  const st = fs.statSync(abs);
  if (st.isFile()) {
    if (EXT.has(path.extname(abs)) && !EXCLUSE.includes(rel(abs)))
      acc.push(abs);
    return acc;
  }
  for (const n of fs.readdirSync(abs)) {
    if (n === "node_modules" || n === "__pycache__" || n.startsWith("."))
      continue;
    walk(path.join(p, n), acc);
  }
  return acc;
}
const fisiere = DOMENIU.flatMap((d) => walk(d, []));

// ── excepțiile declarate ──
const allow = JSON.parse(fs.readFileSync(ALLOW_FILE, "utf8")).exceptions;
const folosite = new Set();
function permis(fisier, linie) {
  const i = allow.findIndex(
    (a) => a.file === fisier && linie.includes(a.contains),
  );
  if (i === -1) return false;
  folosite.add(i);
  return true;
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const idRe = /AVL-(?:MKT-)?\d+/g;
const statusRe = new RegExp(
  `(?:${statusuri.map(esc).join("|")}), v\\d+\\.\\d+\\.\\d+`,
);
const curentaRe = /Versiunea curentă, (?:\*\*|<strong>)\d+\.\d+\.\d+/;
// Rândul „Versiune X · <statut>” din listele de documente (M-01: AVL-202 avea patru, cu codul pe rândul de deasupra).
const versiuneStatutRe = new RegExp(
  `Versiune\\s+v?\\d+\\.\\d+\\.\\d+\\s*·\\s*(?:${statusuri.map(esc).join("|")})`,
);

const LUNI =
  "ianuarie februarie martie aprilie mai iunie iulie august septembrie octombrie noiembrie decembrie".split(
    " ",
  );
/** Ca `dataRo` din `src/data/avl-documents.ts`. */
function dataRo(iso) {
  if (!iso) return "";
  const [an, luna, zi] = iso.slice(0, 10).split("-");
  return `${zi ? `${Number(zi)} ` : ""}${LUNI[Number(luna) - 1]} ${an}`;
}
const RAND_DATA = {
  "Data creării": "date_created",
  "Data publicării": "date_published",
  "Ultima actualizare": "date_modified",
  "Ultima verificare": "last_reviewed",
};

for (const abs of fisiere) {
  const f = rel(abs);
  const linii = fs.readFileSync(abs, "utf8").split("\n");
  const avlMd = abs.startsWith(AVL_DIR) && f.endsWith(".md");
  const avlTs = /^src\/data\/lab-content\/avl-.*\.ts$/.test(f);
  let docMd = null; // documentul al cărui tabel de control îl citim
  linii.forEach((linie, i) => {
    const loc = `${f}:${i + 1}`;
    if (avlMd) {
      const r = linie.match(
        /^\| *(?:\*\*)?([^|*]+?)(?:\*\*)? *\| *([^|]+?) *\|\s*$/,
      );
      if (r && r[1] === "Document ID") docMd = curent.get(r[2]) ?? null;
      else if (r && docMd && RAND_DATA[r[1]]) {
        const asteptat = dataRo(docMd[RAND_DATA[r[1]]]);
        if (r[2] !== asteptat)
          erori.push(
            `${loc}: „${r[1]}” = „${r[2]}”, frontmatter-ul ${docMd.document_id} dă „${asteptat || "—"}”`,
          );
      }
    }
    // ── 2. D-08 ──
    if (
      avlMd &&
      /^\| *(\*\*)?(Versiune|Statut)(\*\*)? *\| *[^|]+\|\s*$/.test(linie)
    )
      erori.push(
        `${loc}: rând „Versiune”/„Statut” în tabelul de control (D-08)`,
      );
    // ── 3. cardul și tabelul de control ──
    if (avlTs) {
      for (const m of linie.matchAll(
        /<th scope="row">(Versiune|Statut|Data creării|Data publicării|Ultima actualizare|Ultima verificare)<\/th><td>(?!\$\{doc\.)/g,
      ))
        erori.push(`${loc}: „${m[1]}” scris de mână; folosește \${doc.…}`);
      if (/avl-doc-overline">Document sursă · (?!\$\{doc\.)/.test(linie))
        erori.push(
          `${loc}: statutul din card scris de mână; folosește \${doc.status}`,
        );
    }
    // ── 4. versiuni și statuturi curente ──
    const motive = [];
    for (const m of linie.matchAll(idRe)) {
      const d = curent.get(m[0]);
      if (!d) continue;
      const dupa = linie.slice(
        m.index + m[0].length,
        m.index + m[0].length + 40,
      );
      const re = new RegExp(`(^|[^\\d.])v?${esc(d.version)}(?![\\d])`);
      if (re.test(dupa)) motive.push(`${m[0]} ${d.version}`);
    }
    if (curentaRe.test(linie)) motive.push("„Versiunea curentă, X”");
    if (statusRe.test(linie)) motive.push("„<statut>, vX”");
    if (versiuneStatutRe.test(linie)) motive.push("„Versiune X · <statut>”");
    if (motive.length && !permis(f, linie))
      erori.push(
        `${loc}: versiune curentă scrisă de mână (${[...new Set(motive)].join("; ")})`,
      );
  });
}

// ── 5. R-03: instrumentul AVL-203 ──
{
  const init = fs.readFileSync(path.join(ROOT, AVL203_INIT), "utf8");
  const val = (k) => init.match(new RegExp(`^${k} = "([^"]+)"`, "m"))?.[1];
  for (const [k, id] of [
    ["PROTOCOL_VERSION", "AVL-203"],
    ["GRID_VERSION", "AVL-204"],
  ]) {
    const impl = val(k);
    const sursa = curent.get(id)?.version;
    if (!impl) erori.push(`${AVL203_INIT}: lipsește ${k}`);
    else if (impl !== sursa)
      avertismente.push(
        `R-03: instrumentul AVL-203 implementează ${id} ${impl}, documentul e la ${sursa}. Instrumentul refuză rularea până e adus la zi.`,
      );
  }
}

allow.forEach((a, i) => {
  if (!folosite.has(i))
    avertismente.push(
      `excepție nefolosită (versiunea s-a schimbat sau linia a dispărut): ${a.file} — „${a.contains}”`,
    );
});

for (const a of avertismente) console.warn(`avertisment: ${a}`);
if (erori.length) {
  for (const e of erori) console.error(`eroare: ${e}`);
  console.error(`\n${erori.length} abateri de la R-01 (STANDARD.md §5).`);
  process.exit(1);
}
console.log(
  `R-01 respectată: ${fisiere.length} fișiere verificate, ${docs.length} documente AVL, ${folosite.size} excepții R-02/R-03 declarate.`,
);
