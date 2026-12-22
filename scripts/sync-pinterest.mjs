#!/usr/bin/env node
/**
 * Generează feedurile RSS citite de Pinterest („Create Pins in bulk” →
 * „Auto-publish”): `public/pinterest-blog.xml` și `public/pinterest-lab.xml`.
 *
 * Un <item> = o imagine = un Pin. Pinterest ia titlul și descrierea Pinului din
 * <item>, deci fiecare imagine are itemul ei; toate itemurile unui articol
 * duc la același URL canonic.
 *
 * Ce intră: imaginea principală și imaginile din corpul articolelor de blog
 * noi (`src/data/blog-content/`) și ale articolelor Lab, publicate de la data
 * din `FEEDURI[].deLa` încolo.
 * Ce NU intră:
 *   - articolele fără imagini, arhiva Blogger, studiile de caz (capturi-dovadă);
 *   - imaginile cu `data-pin-nopin="true"` pe <img> (atributul standard
 *     Pinterest): capturi de ecran, fotografii ale altor persoane, imagini
 *     preluate de la terți;
 *   - SVG-urile și imaginile de pe alte domenii.
 *
 * Imagini: Pinterest nu documentează WebP pentru RSS, așa că fiecare WebP
 * primește o copie JPEG în `public/images/pinterest/` (conversie cu `sips`,
 * inclus în macOS). O copie existentă nu se regenerează: o ilustrație înlocuită
 * primește alt nume de fișier (Pinul deja creat oricum nu se schimbă).
 *
 * Utilizare:
 *   node scripts/sync-pinterest.mjs           # scrie feedurile și copiile JPEG
 *   node scripts/sync-pinterest.mjs --check   # doar raportează; exit 1 dacă e nevoie de sincronizare
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import * as esbuild from "esbuild";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const BASE = "https://delamatescu.ro";
const CHECK = process.argv.includes("--check");
const MAX_TITLU = 100;
const MAX_DESCRIERE = 500;

const FEEDURI = [
  {
    cheie: "blog",
    director: "src/data/blog-content",
    titlu: "Alex Matescu — Blog (imagini pentru Pinterest)",
    pagina: `${BASE}/blog`,
    deLa: "2026-12-22",
  },
  {
    cheie: "lab",
    director: "src/data/lab-content",
    titlu: "AI Visibility Lab — Articole (imagini pentru Pinterest)",
    pagina: `${BASE}/lab/articole`,
    deLa: "2026-12-07",
  },
];

const ENTITATI = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};
const decodeaza = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, n) =>
      String.fromCodePoint(parseInt(n, 16)),
    )
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITATI[n.toLowerCase()] ?? m);
const text = (html) =>
  decodeaza(html.replace(/<[^>]+>/g, ""))
    .replace(/\s+/g, " ")
    .trim();
const xml = (s) =>
  s.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const scurteaza = (s, max) =>
  s.length <= max ? s : `${s.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;

/** Încarcă exporturile tuturor fișierelor `.ts` dintr-un director. */
async function incarca(director) {
  const fisiere = fs
    .readdirSync(path.join(ROOT, director))
    .filter((f) => f.endsWith(".ts"));
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "pinterest-"));
  const tmp = path.join(tmpDir, "bundle.mjs");
  try {
    await esbuild.build({
      stdin: {
        contents: fisiere
          .map(
            (f, i) =>
              `export * as m${i} from ${JSON.stringify(`./${director}/${f}`)};`,
          )
          .join("\n"),
        resolveDir: ROOT,
        loader: "ts",
      },
      bundle: true,
      format: "esm",
      platform: "node",
      outfile: tmp,
      alias: { "@": path.join(ROOT, "src") },
      logLevel: "silent",
    });
    return Object.values(await import(`file://${tmp}`));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

/** Aduce articolele de blog și Lab la aceeași formă. */
function articole(cheie, module) {
  if (cheie === "blog")
    return module
      .flatMap((m) => Object.values(m))
      .filter((p) => p?.slug && p?.date)
      .map((p) => ({
        url: `${BASE}/blog/${p.slug}`,
        titlu: p.title,
        descriere: p.metaDescription ?? p.excerpt,
        data: p.date,
        hero: p.heroImage && { src: p.heroImage.src, alt: p.heroImage.alt },
        html: p.html ?? "",
      }));
  return module.flatMap((m) => {
    const meta = Object.values(m).find((v) =>
      v?.canonical?.startsWith(`${BASE}/lab/articole/`),
    );
    if (!meta) return [];
    return {
      url: meta.canonical,
      titlu: meta.title,
      descriere: meta.description,
      data: meta.datePublished,
      hero: meta.image && { src: meta.image.url, alt: meta.image.alt },
      html: Object.values(m)
        .filter((v) => typeof v === "string")
        .join("\n"),
    };
  });
}

/** Imaginile unui articol, în ordine, fără dubluri: hero, apoi corpul. */
function imagini(a) {
  const legende = new Map();
  for (const [fig] of a.html.matchAll(/<figure[\s\S]*?<\/figure>/g)) {
    const src = fig.match(/<img[^>]*\ssrc="([^"]+)"/)?.[1];
    const legenda = fig.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/)?.[1];
    if (src && legenda) legende.set(src, text(legenda));
  }
  const excluse = new Set();
  const lista = new Map();
  const cale = (src) => decodeaza(src).replace(BASE, "");
  if (a.hero) lista.set(cale(a.hero.src), { alt: a.hero.alt, hero: true });
  for (const [img] of a.html.matchAll(/<img\b[^>]*>/g)) {
    const src = img.match(/\ssrc="([^"]+)"/)?.[1];
    if (!src) continue;
    if (/\sdata-pin-nopin\b/.test(img)) excluse.add(cale(src));
    else if (!lista.has(cale(src)))
      lista.set(cale(src), {
        alt: text(img.match(/\salt="([^"]*)"/)?.[1] ?? ""),
        legenda: legende.get(src),
      });
  }
  return [...lista]
    .filter(([src]) => !excluse.has(src))
    .map(([src, info]) => ({ src, ...info }));
}

const probleme = [];
const deConvertit = [];

/** Calea publică (sub /) a variantei pe care o citește Pinterest. */
function variantaPinterest(src, cheie) {
  if (!src.startsWith("/") || /\.svg$/i.test(src)) {
    console.log(`  omis (SVG sau domeniu extern): ${src}`);
    return null;
  }
  const sursa = path.join(PUBLIC, decodeURIComponent(src));
  if (!fs.existsSync(sursa)) {
    probleme.push(`imagine lipsă din public/: ${src}`);
    return null;
  }
  if (/\.(jpe?g|png)$/i.test(src)) return src;
  const relativ = src
    .replace(new RegExp(`^/images/${cheie}/`), "")
    .replace(/^\/+/, "")
    .replace(/\.[^.]+$/, ".jpg");
  const tinta = `/images/pinterest/${cheie}/${relativ}`;
  if (!fs.existsSync(path.join(PUBLIC, tinta)))
    deConvertit.push([sursa, path.join(PUBLIC, tinta)]);
  return tinta;
}

const planuri = [];
for (const f of FEEDURI) {
  const selectate = articole(f.cheie, await incarca(f.director))
    .filter((a) => a.data.slice(0, 10) >= f.deLa)
    .sort((a, b) => b.data.localeCompare(a.data) || a.url.localeCompare(b.url));
  const itemuri = selectate.flatMap((a) =>
    imagini(a).flatMap((img) => {
      const cale = variantaPinterest(img.src, f.cheie);
      if (!cale) return [];
      const titlu =
        !img.hero && img.legenda && img.legenda.length <= MAX_TITLU
          ? img.legenda
          : a.titlu;
      const descriere = img.hero
        ? a.descriere
        : `${img.alt} Din articolul „${a.titlu}”, de Alex Matescu.`.trim();
      return {
        titlu: scurteaza(titlu, MAX_TITLU),
        descriere: scurteaza(descriere, MAX_DESCRIERE),
        url: a.url,
        guid: `${a.url}#${path.basename(img.src)}`,
        // Blogul are doar ziua publicării; ora 12:00 e convenție de feed.
        data: new Date(
          a.data.length === 10 ? `${a.data}T10:00:00Z` : a.data,
        ).toUTCString(),
        cale,
      };
    }),
  );
  planuri.push({ f, itemuri });
}

if (probleme.length) {
  for (const p of probleme) console.error(`✗ ${p}`);
  process.exit(1);
}
if (!CHECK)
  for (const [sursa, tinta] of deConvertit) {
    fs.mkdirSync(path.dirname(tinta), { recursive: true });
    execFileSync(
      "sips",
      [
        "-s",
        "format",
        "jpeg",
        "-s",
        "formatOptions",
        "85",
        sursa,
        "--out",
        tinta,
      ],
      { stdio: "ignore" },
    );
    if (!fs.existsSync(tinta)) throw new Error(`conversie eșuată: ${sursa}`);
    console.log(`+ JPEG        ${path.relative(ROOT, tinta)}`);
  }

let modificari = deConvertit.length;
for (const { f, itemuri } of planuri) {
  const numeFisier = `pinterest-${f.cheie}.xml`;
  const corp = itemuri.map((i) => {
    const fisier = path.join(PUBLIC, decodeURIComponent(i.cale));
    // la --check, copia JPEG poate lipsi încă; e deja numărată mai sus
    const marime = fs.existsSync(fisier) ? fs.statSync(fisier).size : 0;
    const tip = /\.png$/i.test(i.cale) ? "image/png" : "image/jpeg";
    return `    <item>
      <title>${xml(i.titlu)}</title>
      <link>${xml(i.url)}</link>
      <guid isPermaLink="false">${xml(i.guid)}</guid>
      <pubDate>${i.data}</pubDate>
      <description>${xml(i.descriere)}</description>
      <enclosure url="${xml(BASE + encodeURI(decodeURIComponent(i.cale)))}" length="${marime}" type="${tip}" />
    </item>
`;
  });
  const continut = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Generat de scripts/sync-pinterest.mjs. Nu se editează de mână. -->
<rss version="2.0">
  <channel>
    <title>${xml(f.titlu)}</title>
    <link>${f.pagina}</link>
    <description>Imaginile articolelor publicate pe delamatescu.ro.</description>
    <language>ro-RO</language>
${corp.join("")}  </channel>
</rss>
`;
  const fisier = path.join(PUBLIC, numeFisier);
  const vechi = fs.existsSync(fisier) ? fs.readFileSync(fisier, "utf8") : null;
  console.log(
    `${numeFisier}: ${itemuri.length} imagini${vechi === continut ? ", sincronizat" : ", de actualizat"}`,
  );
  if (vechi === continut) continue;
  modificari += 1;
  if (!CHECK) fs.writeFileSync(fisier, continut);
}

if (CHECK && modificari) {
  console.log("pinterest: nesincronizat (rulează fără --check)");
  process.exit(1);
}
console.log(modificari ? "pinterest: scris" : "pinterest: sincronizat");
