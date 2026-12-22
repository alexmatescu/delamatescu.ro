#!/usr/bin/env node
/**
 * TC-08 (AVL-203 §8.1) pe tot site-ul: textele importante sunt în HTML-ul
 * livrat de server, fără JavaScript?
 *
 * Randează cu serverul din ultimul build (.output) fiecare URL din sitemap și cere:
 *   - răspuns 200;
 *   - numele site-ului (SITE_NAME) în corpul paginii;
 *   - un <h1> cu text;
 *   - titlul din registrul de conținut în corp, pentru articole și documente;
 *   - conținut propriu în <main>, peste pragul MIN_MAIN.
 *
 * Rulare, după `npx vite build`:
 *   node scripts/check-raw-html.mjs              toate paginile
 *   node scripts/check-raw-html.mjs /carte /lab  numai rutele date
 * Exit 1 la orice problemă sau dacă build-ul e mai vechi decât sursele.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://delamatescu.ro";
const MIN_MAIN = 300;
const citeste = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");

const ENTITATI = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};
const decodeaza = (s) =>
  s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (tot, e) => {
    if (e[0] !== "#") return ENTITATI[e.toLowerCase()] ?? tot;
    const hex = e[1].toLowerCase() === "x";
    return String.fromCodePoint(parseInt(e.slice(hex ? 2 : 1), hex ? 16 : 10));
  });
const normalizeaza = (s) =>
  s.normalize("NFC").replace(/\s+/g, " ").trim().toLowerCase();
const INLINE =
  /<\/?(?:a|abbr|b|bdi|cite|code|em|i|kbd|mark|q|s|small|span|strong|sub|sup|time|u|wbr)(?:\s[^>]*)?>/gi;

/** Textul din corp, fără scripturi, stiluri, comentarii, template și noscript. */
export const textVizibil = (html) =>
  normalizeaza(
    decodeaza(
      html
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/<(script|style|template|noscript)\b[\s\S]*?<\/\1>/gi, " ")
        .replace(INLINE, "")
        .replace(/<[^>]+>/g, " "),
    ),
  );

export function verifica(html, { nume, titlu }) {
  const corp = html.slice(Math.max(0, html.search(/<body[\s>]/i)));
  const text = textVizibil(corp);
  const main = textVizibil(corp.match(/<main[\s>][\s\S]*<\/main>/i)?.[0] ?? "");
  const h1 = textVizibil(corp.match(/<h1[\s>][\s\S]*?<\/h1>/i)?.[0] ?? "");
  const probleme = [];
  if (!text.includes(normalizeaza(nume)))
    probleme.push(`numele site-ului lipsește din corp: „${nume}”`);
  if (!h1) probleme.push("lipsește un <h1> cu text");
  if (titlu && !text.includes(normalizeaza(titlu)))
    probleme.push(`titlul lipsește din corp: „${titlu}”`);
  if (main.length < MIN_MAIN)
    probleme.push(`<main> are numai ${main.length} caractere de text`);
  return probleme;
}

function ceaMaiNoua(dir) {
  let max = 0;
  for (const f of fs.readdirSync(dir, { withFileTypes: true, recursive: true }))
    if (f.isFile())
      max = Math.max(max, fs.statSync(path.join(f.parentPath, f.name)).mtimeMs);
  return max;
}

async function main() {
  const server = path.join(ROOT, ".output/server/index.mjs");
  if (!fs.existsSync(server))
    throw new Error("Lipsește build-ul: npx vite build");
  if (ceaMaiNoua(path.join(ROOT, "src")) > fs.statSync(server).mtimeMs)
    throw new Error("Build-ul e mai vechi decât src/: rulează npx vite build");

  const nume = citeste("src/lib/site.ts").match(/SITE_NAME = "([^"]+)"/)[1];
  const titluri = new Map(
    JSON.parse(citeste("docs/registru-continut.json"))
      .intrari.filter((e) => e.status === "publicat" && e.ruta && e.titlu)
      .map((e) => [e.ruta, e.titlu]),
  );
  const cerute = process.argv.slice(2);
  const rute = cerute.length
    ? cerute
    : [...citeste("public/sitemap.xml").matchAll(/<loc>\s*([^<\s]+)/g)].map(
        (m) => new URL(m[1]).pathname,
      );
  if (!rute.length) throw new Error("Nicio rută de verificat");

  const { default: app } = await import(pathToFileURL(server).href);
  const env = {
    ASSETS: { fetch: async () => new Response("", { status: 404 }) },
  };
  const ctx = { waitUntil() {}, passThroughOnException() {} };
  let cuProbleme = 0;
  for (const ruta of rute) {
    const r = await app.fetch(new Request(SITE + ruta), env, ctx);
    const html = await r.text();
    const probleme =
      r.status === 200
        ? verifica(html, { nume, titlu: titluri.get(ruta) })
        : [`status ${r.status}`];
    if (!probleme.length) continue;
    cuProbleme++;
    console.log(`✗ ${ruta}\n    ${probleme.join("\n    ")}`);
  }
  console.log(
    `TC-08: ${rute.length} pagini verificate, ${cuProbleme} cu probleme (${rute.filter((r) => titluri.has(r)).length} cu titlu din registru).`,
  );
  return cuProbleme ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  main().then(
    (cod) => process.exit(cod),
    (e) => {
      console.error(e.message);
      process.exit(1);
    },
  );
