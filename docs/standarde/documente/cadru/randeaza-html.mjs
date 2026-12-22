#!/usr/bin/env node
/**
 * Randează un dosar din JSON într-un HTML de sine stătător (fonturile și monograma încorporate), pentru
 * instrumentele care nu sunt scrise în JavaScript (raportul AVL-203, `client.py`; PLAN-STANDARD-DOCUMENTE.md E4.2).
 *
 *   node randeaza-html.mjs <dosar.json> <iesire.html>
 *
 * Intrarea: `{ "docs": [ <document în forma din model.mjs>, … ] }`. Tokens, fonturile și monograma se citesc
 * relativ la acest fișier (`../tokens.json`, `../fonts/`, `../assets/`), așa că scriptul merge la fel în
 * delamatescu.ro (`docs/standarde/documente/cadru/`) și în copia sincronizată din ichnometria.ro
 * (`src/generated/standard-documente/cadru/`). Iese cu cod 2 dacă documentul nu trece validarea cadrului.
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { renderHtml } from "./html.mjs";

const PKG = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error("Utilizare: node randeaza-html.mjs <dosar.json> <iesire.html>");
  process.exit(64);
}

const tokensRaw = readFileSync(join(PKG, "tokens.json"));
const tokens = JSON.parse(tokensRaw);
tokens.fingerprint = createHash("sha256")
  .update(tokensRaw)
  .digest("hex")
  .slice(0, 16);
const dataUrl = (file, type) =>
  `data:${type};base64,${readFileSync(file).toString("base64")}`;
const fontUrls = Object.fromEntries(
  Object.values(tokens.fonts)
    .flatMap((f) => Object.values(f.files))
    .map((f) => [f, dataUrl(join(PKG, "fonts", f), "font/ttf")]),
);
const monogram = dataUrl(
  join(PKG, "assets", tokens.brands.ichnometria.monogram.file),
  "image/png",
);

const { docs } = JSON.parse(readFileSync(input, "utf8"));
try {
  writeFileSync(output, renderHtml(tokens, docs, { fontUrls, monogram }));
} catch (e) {
  console.error(e.message);
  process.exit(2);
}
console.log(
  JSON.stringify({
    tokens: {
      id: tokens.id,
      version: tokens.version,
      fingerprint: tokens.fingerprint,
    },
  }),
);
