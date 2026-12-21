#!/usr/bin/env node
/**
 * Generează machetele (E2.6) cu ambele cadre, din tokens.json:
 *   <out>/<dosar>.html          — cadrul HTML (E2.4)
 *   <out>/<dosar>.chrome.pdf    — același HTML tipărit cu Chrome headless
 *   <out>/<dosar>.pdfmake.pdf   — cadrul pdfmake (E2.5)
 *   <out>/manifest.json         — versiunea tokens, amprentele fonturilor, fișierele generate
 *
 * Utilizare:
 *   node docs/standarde/documente/cadru/genereaza.mjs --out <dir> \
 *     [--pdfmake <directorul pachetului pdfmake ≥ 0.3>] [--chrome <executabil>] [--doar <dosar>]
 *
 * pdfmake nu e dependență a acestui repo; se dă calea unei instalări existente
 * (de exemplu node_modules din ichnometria.ro). Fără --pdfmake, pasul se sare.
 */
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { renderHtml } from "./html.mjs";
import { fontMap, pdfDefinition } from "./pdfmake.mjs";
import { machete, stres } from "../machete/machete.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const PKG = resolve(HERE, "..");
const ROOT = resolve(PKG, "../../..");

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const out = resolve(opt("out") ?? join(PKG, "machete", "out"));
const chrome =
  opt("chrome") ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const pdfmakePath = opt("pdfmake");
const only = opt("doar");

const sha = (buf) => createHash("sha256").update(buf).digest("hex");
const tokensRaw = readFileSync(join(PKG, "tokens.json"));
const tokens = JSON.parse(tokensRaw);
// Amprenta tokens (S2): ajunge în metadatele fiecărui fișier generat și în manifest.json.
tokens.fingerprint = sha(tokensRaw).slice(0, 16);
const manifest = JSON.parse(
  readFileSync(join(ROOT, "public/lab/metodologie/documente.json"), "utf8"),
);
const monoBuf = readFileSync(
  join(PKG, "assets", tokens.brands.ichnometria.monogram.file),
);
const monogram = `data:image/png;base64,${monoBuf.toString("base64")}`;

const fontFiles = Object.values(tokens.fonts).flatMap((f) =>
  Object.values(f.files),
);
const fonts = Object.fromEntries(
  fontFiles.map((f) => [f, readFileSync(join(PKG, "fonts", f))]),
);

mkdirSync(out, { recursive: true });
const dosare = Object.entries({ ...machete(manifest), ...stres() }).filter(
  ([k]) => !only || k === only,
);

let pdfMake = null;
if (pdfmakePath) {
  // Intrarea Node a pdfmake (js/index.js): fonturile se citesc de pe disc, numai din directorul fonts/.
  const req = createRequire(join(resolve(pdfmakePath), "package.json"));
  pdfMake = req(resolve(pdfmakePath));
  const fontDir = join(PKG, "fonts");
  pdfMake.setLocalAccessPolicy((p) => resolve(p).startsWith(fontDir));
  pdfMake.setUrlAccessPolicy(() => false);
  const map = fontMap(tokens);
  for (const f of Object.values(map))
    for (const k of Object.keys(f)) f[k] = join(fontDir, f[k]);
  pdfMake.setFonts(map);
}

const record = {
  tokens: { id: tokens.id, version: tokens.version, sha256: sha(tokensRaw) },
  fonts: {},
  files: [],
};
for (const [f, buf] of Object.entries(fonts)) record.fonts[f] = sha(buf);

for (const [name, docs] of dosare) {
  // HTML: fonturile se referă relativ la fișierul HTML, ca pagina să se deschidă și în browser.
  const htmlPath = join(out, `${name}.html`);
  const fontBase = pathToFileURL(join(PKG, "fonts")).href;
  writeFileSync(htmlPath, renderHtml(tokens, docs, { fontBase, monogram }));
  record.files.push(relative(out, htmlPath));

  if (existsSync(chrome)) {
    const pdf = join(out, `${name}.chrome.pdf`);
    execFileSync(
      chrome,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        "--allow-file-access-from-files",
        `--print-to-pdf=${pdf}`,
        pathToFileURL(htmlPath).href,
      ],
      {
        stdio: "ignore",
        timeout: 60000,
      },
    );
    record.files.push(relative(out, pdf));
  }

  if (pdfMake) {
    const pdf = join(out, `${name}.pdfmake.pdf`);
    const buf = await pdfMake
      .createPdf(pdfDefinition(tokens, docs, { monogram }))
      .getBuffer();
    writeFileSync(pdf, Buffer.from(buf));
    record.files.push(relative(out, pdf));
  }
  console.log(
    `✓ ${name} (${docs.length} ${docs.length === 1 ? "document" : "documente"})`,
  );
}

writeFileSync(
  join(out, "manifest.json"),
  JSON.stringify(record, null, 2) + "\n",
);
console.log(
  `tokens ${tokens.version} · ${record.files.length} fișiere în ${relative(process.cwd(), out) || "."}`,
);
