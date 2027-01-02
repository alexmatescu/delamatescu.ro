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
 * Imagini, toate în `public/images/pinterest/`, separat de cele ale site-ului:
 *   - articolele din FARA_SABLON (Pinuri create înainte de șablon) păstrează
 *     copia JPEG simplă, cu același URL, ca Pinterest să nu le dubleze;
 *   - celelalte primesc `<nume>-pin.jpg`, 1000 × 1500: varianta verticală
 *     dedicată (`pinterest[src].verticala`), dacă există, altfel șablonul din
 *     `scripts/lib/pinterest-template.mjs`, cu fraza din `pinterest[src].fraza`.
 * `scripts/pinterest-imagini.json` ține amprenta conținutului fiecărui Pin:
 * se regenerează doar când se schimbă titlul, fraza sau imaginea, nu și la o
 * versiune nouă a șablonului.
 *
 * Utilizare:
 *   node scripts/sync-pinterest.mjs           # scrie feedurile și copiile JPEG
 *   node scripts/sync-pinterest.mjs --check   # doar raportează; exit 1 dacă e nevoie de sincronizare
 *   node scripts/sync-pinterest.mjs --preview <dir> [--modul <articol.ts> --public <dir>]
 *       # scrie totul în <dir>, plus contact-sheet.jpg, fără să atingă public/;
 *       # --modul adaugă un articol de blog neintegrat, cu imaginile din --public
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import * as esbuild from "esbuild";
import {
  VERSIUNE_SABLON,
  contactSheet,
  inJpeg,
  pregatesteVerticala,
  randeazaPin,
} from "./lib/pinterest-template.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const BASE = "https://delamatescu.ro";
const CHECK = process.argv.includes("--check");
const argument = (nume) => {
  const i = process.argv.indexOf(nume);
  return i === -1 ? null : path.resolve(process.argv[i + 1]);
};
const PREVIEW = argument("--preview");
const MODUL = argument("--modul");
const PUBLIC_EXTRA = argument("--public");
if ((MODUL || PUBLIC_EXTRA) && !PREVIEW)
  throw new Error("--modul și --public merg doar împreună cu --preview");
/** Unde se scrie; `public/` rămâne neatins la --preview. */
const IESIRE = PREVIEW ?? PUBLIC;
const AMPRENTE = PREVIEW
  ? path.join(PREVIEW, "pinterest-imagini.json")
  : path.join(ROOT, "scripts/pinterest-imagini.json");

/** Articole cu Pinuri create înainte de șablon: imaginile lor din feed nu se schimbă. */
const FARA_SABLON = new Set([
  `${BASE}/blog/acum-ca-putem-ajunge-la-toata-lumea-mai-trebuie-sa-o-facem`,
  `${BASE}/lab/articole/poate-google-sa-stie-ca-ai-scris-cu-ai`,
]);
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
async function incarca(director, extra) {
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
          .concat(
            extra ? `export * as extra from ${JSON.stringify(extra)};` : [],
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
        subtitlu: p.subtitle,
        pinterest: p.pinterest ?? {},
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
      titluScurt: meta.seoTitle,
      pinterest: meta.pinterest ?? {},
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
  const excluse = new Set(
    Object.keys(a.pinterest).filter((src) => a.pinterest[src].exclude),
  );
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
/** Fișierele de generat: [calea publică, funcția care scrie la o cale dată]. */
const deGenerat = [];
const amprente = fs.existsSync(AMPRENTE)
  ? JSON.parse(fs.readFileSync(AMPRENTE, "utf8"))
  : {};
const amprenteNoi = {};
const pinuri = [];

/** Fișierul de pe disc al unei căi publice (întâi imaginile neintegrate, la preview). */
const peDisc = (cale) =>
  [PREVIEW, PUBLIC_EXTRA, PUBLIC]
    .filter(Boolean)
    .map((d) => path.join(d, decodeURIComponent(cale)))
    .find((f) => fs.existsSync(f));

const normalizeaza = (t) => t.replace(/\s+/g, " ").trim().toLowerCase();

/** Fraza de pe Pin: cea aleasă editorial, altfel legenda, altfel subtitlul (hero). */
function frazaPentru(a, img) {
  const { fraza, frazaAdaptata } = a.pinterest[img.src] ?? {};
  if (fraza) {
    if (
      !frazaAdaptata &&
      !normalizeaza(text(a.html.replace(/<\/(p|h\d|li)>/g, " "))).includes(
        normalizeaza(fraza),
      )
    )
      probleme.push(`fraza nu apare în articol: „${fraza}” (${img.src})`);
    return fraza;
  }
  const rezerva = img.legenda ?? (img.hero ? a.subtitlu : null);
  if (!rezerva)
    probleme.push(`lipsește pinterest["${img.src}"].fraza (${a.url})`);
  return rezerva;
}

/** Calea publică (sub /) a variantei pe care o citește Pinterest. */
function variantaPinterest(a, img, cheie) {
  const { src } = img;
  if (!src.startsWith("/") || /\.svg$/i.test(src)) {
    console.log(`  omis (SVG sau domeniu extern): ${src}`);
    return null;
  }
  const sursa = peDisc(src);
  if (!sursa) {
    probleme.push(`imagine lipsă din public/: ${src}`);
    return null;
  }
  const baza = src
    .replace(new RegExp(`^/images/${cheie}/`), "")
    .replace(/^\/+/, "")
    .replace(/\.[^.]+$/, "");

  if (FARA_SABLON.has(a.url)) {
    if (/\.(jpe?g|png)$/i.test(src)) return src;
    const tinta = `/images/pinterest/${cheie}/${baza}.jpg`;
    if (!peDisc(tinta)) deGenerat.push([tinta, (f) => inJpeg(sursa, f)]);
    return tinta;
  }

  const tinta = `/images/pinterest/${cheie}/${baza}-pin.jpg`;
  const verticala = a.pinterest[src]?.verticala;
  const sursaVerticala = verticala && peDisc(verticala);
  if (verticala && !sursaVerticala) {
    probleme.push(`varianta verticală lipsește din public/: ${verticala}`);
    return null;
  }
  const fraza = verticala ? null : frazaPentru(a, img);
  if (!verticala && !fraza) return null;
  const continut = createHash("sha256")
    .update(JSON.stringify(verticala ? ["verticala"] : [a.titlu, fraza]))
    .update(fs.readFileSync(sursaVerticala || sursa))
    .digest("hex")
    .slice(0, 16);
  const vechi = amprente[tinta];
  const actual = vechi?.continut === continut && peDisc(tinta);
  amprenteNoi[tinta] = actual
    ? vechi
    : { continut, sablon: verticala ? "verticala" : VERSIUNE_SABLON };
  if (!actual)
    deGenerat.push([
      tinta,
      async (f) => {
        if (verticala) return pregatesteVerticala(sursaVerticala, f);
        const randeaza = (titlu) =>
          randeazaPin({ titlu, fraza, imagine: sursa, tinta: f });
        // Titlul întreg; cel din `<title>` numai când primul nu încape pe Pin.
        const r = await randeaza(a.titlu).catch((e) => {
          if (a.titluScurt && e.message.includes("titlul nu încape"))
            return randeaza(a.titluScurt);
          throw e;
        });
        console.log(
          `  titlu ${r.titluPx}px, frază ${r.frazaPx}px pe ${r.frazaLinii} rânduri, imagine ${r.imagine.latime}×${r.imagine.inaltime} din ${r.imagine.sursa.join("×")}`,
        );
      },
    ]);
  pinuri.push(tinta);
  return tinta;
}

const planuri = [];
for (const f of FEEDURI) {
  const selectate = articole(
    f.cheie,
    await incarca(f.director, f.cheie === "blog" ? MODUL : null),
  )
    .filter((a) => a.data.slice(0, 10) >= f.deLa)
    .sort((a, b) => b.data.localeCompare(a.data) || a.url.localeCompare(b.url));
  const itemuri = selectate.flatMap((a) =>
    imagini(a).flatMap((img) => {
      const cale = variantaPinterest(a, img, f.cheie);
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
  for (const [tinta, scrie] of deGenerat) {
    await scrie(path.join(IESIRE, decodeURIComponent(tinta)));
    console.log(`+ JPEG        ${tinta}`);
  }

let modificari = deGenerat.length;
const jsonAmprente = `${JSON.stringify(amprenteNoi, null, 2)}\n`;
if (
  Object.keys(amprenteNoi).length &&
  jsonAmprente !== `${JSON.stringify(amprente, null, 2)}\n`
) {
  modificari += 1;
  if (!CHECK) fs.writeFileSync(AMPRENTE, jsonAmprente);
}
for (const { f, itemuri } of planuri) {
  const numeFisier = `pinterest-${f.cheie}.xml`;
  const corp = itemuri.map((i) => {
    const fisier = peDisc(i.cale);
    // la --check, copia JPEG poate lipsi încă; e deja numărată mai sus
    const marime = fisier ? fs.statSync(fisier).size : 0;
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
  const fisier = path.join(IESIRE, numeFisier);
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
if (PREVIEW && pinuri.length) {
  await contactSheet(
    pinuri.map((p) => peDisc(p)),
    path.join(PREVIEW, "contact-sheet.jpg"),
  );
  console.log(`contact sheet: ${path.join(PREVIEW, "contact-sheet.jpg")}`);
}
