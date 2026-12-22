/**
 * Șablonul vizual al Pinurilor: 1000 × 1500 px, JPEG.
 *
 * De sus în jos: titlul articolului, imaginea originală integrală pe toată
 * lățimea, fraza imaginii, domeniul. Culorile și fonturile sunt cele ale
 * site-ului (`src/styles.css`, tema deschisă). Randarea e deterministă: HTML
 * static + Chrome headless + `sips`, fără rețea și fără modele AI.
 *
 * Textul nu se scrie niciodată peste imagine sau peste alt text: fiecare Pin se
 * randează de la zero, din imaginea originală și din datele articolului, iar
 * pagina măsoară că titlul, imaginea, fraza și domeniul stau unul sub altul,
 * fără suprapunere. Altfel randarea eșuează.
 *
 * Titlul și fraza se micșorează în trepte fixe până încap; dacă nu încap nici
 * la treapta minimă, randarea eșuează în loc să taie textul.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawn } from "node:child_process";
import { pathToFileURL } from "node:url";

/** Se schimbă la orice modificare vizuală. Pinurile deja generate nu se refac. */
export const VERSIUNE_SABLON = "1.0.0";
export const LATIME = 1000;
export const INALTIME = 1500;

export const CULORI = {
  fundal: "hsl(38 30% 96%)", // --background
  titlu: "hsl(30 8% 12%)", // --foreground
  fraza: "hsl(155 24% 18%)", // --primary
  linie: "hsl(32 14% 84%)", // --border
};
const TREPTE_TITLU = [68, 64, 60, 56, 52, 48];
const TREPTE_FRAZA = [88, 84, 80, 76, 72, 68, 64, 60, 56, 52];
/** O imagine mai înaltă de atât se încadrează întreagă, cu margini laterale. */
const INALTIME_MAX_IMAGINE = 760;

const FONTURI = path.resolve(import.meta.dirname, "../assets/pinterest/fonts");
const LATIN =
  "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122";
const LATIN_EXT = "U+0100-0130, U+0132-0151, U+0154-02BA, U+1E00-1EFF";

const html = (s) =>
  s.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );

/** Text HTML în care cuvintele cu cratimă („să-l”) și „240 de” nu se rup între rânduri. */
const textLegat = (s) =>
  html(s)
    .replace(/(\d) de (?=\S)/g, "$1\u00a0de\u00a0")
    .replace(/\p{L}+(?:-\p{L}+)+/gu, '<span class="legat">$&</span>');

/** Chrome headless: PINTEREST_CHROME, apoi cache-ul Playwright, apoi Google Chrome. */
export function gasesteChrome() {
  const cache = path.join(os.homedir(), "Library/Caches/ms-playwright");
  const playwright = fs.existsSync(cache)
    ? fs
        .readdirSync(cache)
        .filter((d) => d.startsWith("chromium_headless_shell-"))
        .sort((a, b) => Number(b.split("-").pop()) - Number(a.split("-").pop()))
        .map((d) =>
          path.join(
            cache,
            d,
            `chrome-headless-shell-mac-${process.arch === "arm64" ? "arm64" : "x64"}`,
            "chrome-headless-shell",
          ),
        )
    : [];
  const gasit = [
    process.env.PINTEREST_CHROME,
    ...playwright,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].find((c) => c && fs.existsSync(c));
  if (!gasit)
    throw new Error(
      "Chrome nu a fost găsit; setează PINTEREST_CHROME cu calea executabilului",
    );
  return gasit;
}

export function construiesteHtml({ titlu, fraza, imagine }) {
  const font = (familie, fisier, interval) =>
    `@font-face{font-family:"${familie}";font-weight:300 600;src:url("${pathToFileURL(path.join(FONTURI, fisier))}") format("woff2");unicode-range:${interval}}`;
  return `<!doctype html><html lang="ro"><head><meta charset="utf-8"><style>
${font("Fraunces", "Fraunces-latin.woff2", LATIN)}
${font("Fraunces", "Fraunces-latin-ext.woff2", LATIN_EXT)}
${font("Inter", "Inter-latin.woff2", LATIN)}
${font("Inter", "Inter-latin-ext.woff2", LATIN_EXT)}
*{box-sizing:border-box;margin:0}
html,body{width:${LATIME}px;height:${INALTIME}px;overflow:hidden;background:${CULORI.fundal}}
body{display:flex;flex-direction:column;-webkit-font-smoothing:antialiased;font-feature-settings:"ss01"}
.titlu,.fraza{font-family:Fraunces;font-weight:400;font-variation-settings:"opsz" 48;text-wrap:balance;letter-spacing:-.022em}
.titlu{padding:84px 80px 56px;color:${CULORI.titlu};line-height:1.1}
.legat{white-space:nowrap}
img{display:block;flex:none;margin:0 auto}
.zona{flex:1;min-height:0;display:flex;align-items:center;padding:64px 80px}
.fraza{color:${CULORI.fraza};line-height:1.14;white-space:pre-line}
.subsol{margin:0 80px;padding:30px 0 60px;border-top:2px solid ${CULORI.linie};font:500 42px/1.2 Inter;color:${CULORI.titlu}}
</style></head><body>
<h1 class="titlu">${textLegat(titlu)}</h1>
<img src="${pathToFileURL(imagine)}" alt="">
<div class="zona"><p class="fraza">${textLegat(fraza)}</p></div>
<p class="subsol">delamatescu.ro</p>
<script>
window.gata = (async () => {
  const $ = (s) => document.querySelector(s);
  const img = $("img"), titlu = $(".titlu"), zona = $(".zona"), fraza = $(".fraza");
  const raport = { erori: [] };
  try {
    await img.decode();
    await Promise.all([document.fonts.load("400 60px Fraunces", "aăâîșț"), document.fonts.load("500 34px Inter", "aăâîșț")]);
    const scala = Math.min(${LATIME} / img.naturalWidth, ${INALTIME_MAX_IMAGINE} / img.naturalHeight);
    img.width = Math.round(img.naturalWidth * scala);
    img.height = Math.round(img.naturalHeight * scala);
    const linii = (el) => Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight));
    const continut = (el) => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect(); };
    const incapeTitlu = () => continut(titlu).height <= parseFloat(getComputedStyle(titlu).lineHeight) * 3 + 2 && titlu.scrollWidth <= ${LATIME};
    const incapeFraza = () => fraza.offsetHeight <= zona.clientHeight - 128 && fraza.scrollWidth <= ${LATIME - 160};
    const potriveste = (el, trepte, incape) => trepte.find((px) => { el.style.fontSize = px + "px"; return incape(); });
    raport.titluPx = potriveste(titlu, ${JSON.stringify(TREPTE_TITLU)}, incapeTitlu);
    if (!raport.titluPx) raport.erori.push("titlul nu încape");
    raport.frazaPx = potriveste(fraza, ${JSON.stringify(TREPTE_FRAZA)}, incapeFraza);
    if (!raport.frazaPx) raport.erori.push("fraza nu încape");
    raport.frazaLinii = linii(fraza);
    const r = img.getBoundingClientRect();
    raport.imagine = { x: r.x, y: r.y, latime: r.width, inaltime: r.height, sursa: [img.naturalWidth, img.naturalHeight] };
    if (Math.abs(r.width / r.height - img.naturalWidth / img.naturalHeight) > 0.005) raport.erori.push("imagine deformată");
    if (r.x < 0 || r.y < 0 || r.right > ${LATIME} || r.bottom > ${INALTIME}) raport.erori.push("imagine tăiată");
    if ($(".subsol").getBoundingClientRect().bottom > ${INALTIME} + 0.5) raport.erori.push("subsolul iese din cadru");
    const zone = [["titlul", continut(titlu)], ["imaginea", r], ["fraza", continut(fraza)], ["domeniul", continut($(".subsol"))]];
    zone.slice(1).forEach(([nume, z], i) => {
      if (z.top < zone[i][1].bottom) raport.erori.push(zone[i][0] + " se suprapune cu " + nume);
    });
    if (![...document.fonts].some((f) => f.family.includes("Fraunces") && f.status === "loaded")) raport.erori.push("fontul Fraunces nu s-a încărcat");
  } catch (e) { raport.erori.push(String(e)); }
  return raport;
})();
</script></body></html>`;
}

/**
 * Deschide o pagină HTML în Chrome headless (protocolul DevTools), așteaptă
 * promisiunea `window.gata` și face captura aceleiași pagini, la scara 1:1.
 */
async function captura(pagina, png, latime, inaltime) {
  const profil = fs.mkdtempSync(path.join(os.tmpdir(), "pin-chrome-"));
  const proces = spawn(
    gasesteChrome(),
    [
      "--headless",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-color-profile=srgb",
      "--allow-file-access-from-files",
      "--remote-debugging-port=0",
      `--user-data-dir=${profil}`,
      "about:blank",
    ],
    { stdio: ["ignore", "ignore", "pipe"] },
  );
  const inchis = new Promise((ok) => proces.once("close", ok));
  let ws;
  const limita = setTimeout(() => proces.kill("SIGKILL"), 60_000);
  try {
    const adresa = await new Promise((ok, esec) => {
      let jurnal = "";
      proces.stderr.on("data", (d) => {
        jurnal += d;
        const m = jurnal.match(/ws:\/\/\S+/);
        if (m) ok(m[0]);
      });
      proces.once("error", esec);
      proces.once("close", () =>
        esec(new Error(`Chrome s-a oprit: ${jurnal}`)),
      );
    });
    ws = new WebSocket(adresa);
    await new Promise((ok, esec) => {
      ws.onopen = ok;
      ws.onerror = () => esec(new Error("conexiune DevTools eșuată"));
    });
    let id = 0;
    const asteptari = new Map();
    let laIncarcare;
    const incarcata = new Promise((ok) => (laIncarcare = ok));
    ws.onmessage = ({ data }) => {
      const m = JSON.parse(data);
      if (m.method === "Page.loadEventFired") laIncarcare();
      if (!asteptari.has(m.id)) return;
      const [ok, esec] = asteptari.get(m.id);
      asteptari.delete(m.id);
      if (m.error) esec(new Error(m.error.message));
      else ok(m.result);
    };
    ws.onclose = () => {
      for (const [, esec] of asteptari.values())
        esec(new Error("Chrome s-a închis înainte de sfârșitul randării"));
      laIncarcare();
    };
    let sesiune;
    const trimite = (method, params = {}) =>
      new Promise((ok, esec) => {
        asteptari.set(++id, [ok, esec]);
        ws.send(JSON.stringify({ id, method, params, sessionId: sesiune }));
      });
    const { targetId } = await trimite("Target.createTarget", {
      url: "about:blank",
    });
    ({ sessionId: sesiune } = await trimite("Target.attachToTarget", {
      targetId,
      flatten: true,
    }));
    await trimite("Emulation.setDeviceMetricsOverride", {
      width: latime,
      height: inaltime,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await trimite("Page.enable");
    await trimite("Page.navigate", { url: pathToFileURL(pagina).href });
    await incarcata;
    const { result, exceptionDetails } = await trimite("Runtime.evaluate", {
      expression: "window.gata",
      awaitPromise: true,
      returnByValue: true,
    });
    if (exceptionDetails) throw new Error(exceptionDetails.text);
    const { data } = await trimite("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(png, Buffer.from(data, "base64"));
    return result.value;
  } finally {
    clearTimeout(limita);
    ws?.close();
    proces.kill();
    await inchis;
    fs.rmSync(profil, { recursive: true, force: true, maxRetries: 5 });
  }
}

export const dimensiuni = (fisier) =>
  execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", fisier], {
    encoding: "utf8",
  })
    .match(/pixel(?:Width|Height): (\d+)/g)
    .map((l) => Number(l.split(" ").pop()));

export function inJpeg(sursa, tinta) {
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
}

/** Randează un Pin și întoarce raportul măsurat în pagină. */
export async function randeazaPin({ titlu, fraza, imagine, tinta }) {
  if (/-pin\.jpg$/i.test(imagine))
    throw new Error(
      `sursa este deja un Pin, nu imaginea originală: ${imagine}`,
    );
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pin-"));
  try {
    const pagina = path.join(tmp, "pin.html");
    const png = path.join(tmp, "pin.png");
    fs.writeFileSync(pagina, construiesteHtml({ titlu, fraza, imagine }));
    const raport = await captura(pagina, png, LATIME, INALTIME);
    if (raport.erori.length)
      throw new Error(`${path.basename(tinta)}: ${raport.erori.join("; ")}`);
    inJpeg(png, tinta);
    const [l, i] = dimensiuni(tinta);
    if (l !== LATIME || i !== INALTIME)
      throw new Error(
        `${path.basename(tinta)}: ${l}×${i}, nu ${LATIME}×${INALTIME}`,
      );
    return raport;
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

/** Varianta verticală dedicată: trebuie să fie deja 2:3; se aduce la 1000 × 1500. */
export function pregatesteVerticala(sursa, tinta) {
  const [l, i] = dimensiuni(sursa);
  if (Math.abs(l / i - LATIME / INALTIME) > 0.002 || l < LATIME)
    throw new Error(
      `varianta verticală trebuie să fie 2:3 și de minimum ${LATIME} px lățime: ${sursa} (${l}×${i})`,
    );
  inJpeg(sursa, tinta);
  if (l !== LATIME)
    execFileSync("sips", ["-z", String(INALTIME), String(LATIME), tinta], {
      stdio: "ignore",
    });
}

/** Contact sheet: Pinurile alăturate și, dedesubt, la lățimea din fluxul de pe telefon. */
export async function contactSheet(fisiere, tinta) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pin-"));
  try {
    const pagina = path.join(tmp, "sheet.html");
    const png = path.join(tmp, "sheet.png");
    const img = (f, l) =>
      `<img src="${pathToFileURL(f)}" width="${l}" height="${l * 1.5}">`;
    const randuri = Math.ceil(fisiere.length / 4);
    const randuriMobil = Math.ceil(fisiere.length / 8);
    const inaltime = randuri * 630 + randuriMobil * 286 + 96;
    fs.writeFileSync(
      pagina,
      `<!doctype html><meta charset="utf-8"><style>body{margin:32px;background:#d8d6d2;font:16px sans-serif}div{display:flex;flex-wrap:wrap;gap:24px;margin-bottom:28px}p{margin:0 0 12px}</style><div>${fisiere.map((f) => img(f, 404)).join("")}</div><p>La lățimea din fluxul Pinterest pe telefon (180 px)</p><div style="gap:16px">${fisiere.map((f) => img(f, 180)).join("")}</div>`,
    );
    await captura(pagina, png, 1760, inaltime);
    inJpeg(png, tinta);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}
