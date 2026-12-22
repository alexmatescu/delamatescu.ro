/**
 * Cadrul HTML + CSS (E2.4): un dosar de documente → un fișier HTML care se
 * tipărește în PDF cu Chrome (`--print-to-pdf`). Toate valorile vizuale vin
 * din tokens.json; aici nu există culori, mărimi sau distanțe scrise de mână.
 *
 * Antetul și subsolul sunt casete de margine `@page` (CSS Paged Media), câte o
 * pagină numită pentru fiecare document din dosar, ca referința din subsol să
 * se schimbe la anexă, iar `counter(page) / counter(pages)` să numere tot
 * dosarul. Limita cunoscută: o casetă de margine are un singur stil, deci
 * distribuția și numărul paginii stau în aceeași casetă, cu același font.
 *
 * Distanțele verticale se calculează cu Rhythm (model.mjs) și ajung în HTML ca
 * margini de sus explicite.
 */
import {
  CONTINUATION_GAP,
  Rhythm,
  palette,
  runs,
  stamp,
  stepNumber,
  textMetrics,
  validateDocument,
} from "./model.mjs";

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Un text simplu sau o listă de fragmente ({ text, bold }). */
const inl = (text) =>
  Array.isArray(text)
    ? runs(text)
        .map((r) => {
          const t = r.bold ? `<strong>${esc(r.text)}</strong>` : esc(r.text);
          // Linkurile păstrează culoarea textului și se recunosc după subliniere, ca în pdfmake.
          return r.link
            ? `<a href="${esc(r.link)}" style="color: inherit; text-decoration: underline">${t}</a>`
            : t;
        })
        .join("")
    : esc(text);

/** Text pentru `content:` din CSS. */
const cssStr = (s) =>
  `"${String(s ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')}"`;
const pt = (n) => `${+n.toFixed(2)}pt`;
const family = (tokens, f) =>
  f === "serif"
    ? `"${tokens.fonts.serif.family}", serif`
    : `"${tokens.fonts.sans.family}", sans-serif`;

/** Declarațiile CSS ale unui stil tipografic din tokens.type, în culorile mărcii. */
function typeCss(tokens, c, name) {
  const t = tokens.type[name];
  const m = textMetrics(tokens, name, "css");
  return [
    `font-family: ${family(tokens, t.font)}`,
    `font-weight: ${t.weight === "bold" ? 700 : 400}`,
    `font-size: ${pt(t.size)}`,
    `line-height: ${pt(m.leading)}`,
    t.color ? `color: ${c[t.color] ?? t.color}` : "",
    t.upper ? "text-transform: uppercase" : "",
  ]
    .filter(Boolean)
    .join("; ");
}

function fontFaces(tokens, fontBase, fontUrls) {
  const faces = [];
  for (const key of ["serif", "sans"]) {
    const f = tokens.fonts[key];
    for (const [w, file] of Object.entries(f.files))
      faces.push(
        `@font-face { font-family: "${f.family}"; font-weight: ${w === "bold" ? 700 : 400}; src: url("${fontUrls?.[file] ?? `${fontBase}/${file}`}") format("truetype"); }`,
      );
  }
  return faces.join("\n");
}

/** Regulile @page pentru documentul cu indexul i. */
function pageRules(tokens, doc, i, assets) {
  const { page } = tokens;
  const brand = tokens.brands[doc.brand];
  const c = palette(tokens, doc.brand);
  const m = page.margin;
  const wm = brand.wordmark;
  const sans = family(tokens, "sans");
  // Caseta de sus se termină la marginea paginii (m.top); linia de bază e la `baseline` de la marginea foii.
  const metric = (size, font) => {
    const fm = tokens.fonts[font].metrics;
    const natural = (fm.ascent - fm.descent) * size;
    return { asc: fm.ascent * size, desc: natural - fm.ascent * size, natural };
  };
  const wmM = metric(wm.size, wm.font);
  const lbl = tokens.type.headerLabel;
  const lblM = metric(lbl.size, lbl.font);
  const ftM = metric(tokens.type.footer.size, tokens.type.footer.font);
  const mono = brand.monogram && assets.monogram;
  // Lățimile casetelor de margine se dau în pt: procentele s-ar raporta la toată foaia, iar casetele de sus s-ar suprapune
  // (linia antetului ar apărea dublă); din caseta din stânga se scade spațiul monogramei (padding-left). Caseta din mijloc e centrată pe pagină: ca referința să înceapă la referenceX,
  // are lățimea W − 2·referenceX.
  const W = page.width - m.left - m.right;
  const left = [
    `content: ${cssStr(wm.text)}`,
    `font-family: ${family(tokens, wm.font)}`,
    `font-weight: ${wm.weight === "bold" ? 700 : 400}`,
    `font-size: ${pt(wm.size)}`,
    `line-height: ${pt(wmM.natural)}`,
    `color: ${c.primary}`,
    "vertical-align: bottom",
    "white-space: pre",
    `padding-bottom: ${pt(m.top - wm.baseline - wmM.desc - page.header.ruleWidth)}`,
    `border-bottom: ${pt(page.header.ruleWidth)} solid ${c.primary}`,
    mono
      ? `padding-left: ${pt(wm.x)}; background: url("${assets.monogram}") no-repeat ${pt(brand.monogram.x)} ${pt(brand.monogram.yFromTop)} / ${pt(brand.monogram.size)} ${pt(brand.monogram.size)}`
      : "",
  ];
  const right = [
    `content: ${cssStr(doc.headerLabel)}`,
    `font: 700 ${pt(lbl.size)}/${pt(lblM.natural)} ${sans}`,
    "text-transform: uppercase",
    `color: ${c.primary}`,
    "text-align: right",
    "vertical-align: bottom",
    "white-space: pre",
    `padding-bottom: ${pt(m.top - page.header.labelBaseline - lblM.desc - page.header.ruleWidth)}`,
    `border-bottom: ${pt(page.header.ruleWidth)} solid ${c.primary}`,
  ];
  const foot = (content, extra) =>
    [
      `content: ${content}`,
      `font: ${pt(tokens.type.footer.size)}/${pt(ftM.natural)} ${sans}`,
      "vertical-align: top",
      "white-space: pre",
      `padding-top: ${pt(m.bottom - page.footer.baselineFromBottom - ftM.asc - page.footer.ruleWidth)}`,
      `border-top: ${pt(page.footer.ruleWidth)} solid ${c.rule}`,
      extra,
    ].join("; ");
  const f = doc.footer;

  return `@page d${i} {
  size: ${page.size};
  margin: ${pt(m.top + CONTINUATION_GAP)} ${pt(m.right)} ${pt(m.bottom)} ${pt(m.left)};
  @top-left { ${left.filter(Boolean).join("; ")}; margin-bottom: ${pt(CONTINUATION_GAP)}; width: ${pt(W * 0.6 - (mono ? wm.x : 0))} }
  @top-right { ${right.join("; ")}; margin-bottom: ${pt(CONTINUATION_GAP)}; width: ${pt(W * 0.4)} }
  @bottom-left { ${foot(cssStr(f.domain), `font-weight: 700; color: ${c.primary}; width: ${pt(page.footer.referenceX)}`)} }
  @bottom-center { ${foot(cssStr(f.reference), `color: ${c.textSecondary}; text-align: left; width: ${pt(W - 2 * page.footer.referenceX)}`)} }
  @bottom-right { ${foot(`${cssStr(`${f.distribution ?? ""}     `)} counter(page) " / " counter(pages)`, `font-weight: 700; color: ${c.primary}; text-align: right; width: ${pt(page.footer.referenceX)}`)} }
}`;
}

function docCss(tokens, doc, i) {
  const c = palette(tokens, doc.brand);
  const L = tokens.layout;
  const s = `.d${i}`;
  const line = (pos) =>
    `linear-gradient(${c.rule}, ${c.rule}) ${pos} / 100% ${pt(L.ruleWidth)} no-repeat`;
  const styles = Object.keys(tokens.type).filter(
    (k) => !["footer"].includes(k),
  );
  return [
    `${s} { page: d${i}; break-before: page; display: flow-root }`,
    `${s}:first-of-type { break-before: auto }`,
    `${s} * { margin: 0; padding: 0; box-sizing: border-box }`,
    `${s} div, ${s} li, ${s} ol, ${s} aside, ${s} dl, ${s} section { display: flow-root }`,
    ...styles.map((k) => `${s} .t-${k} { ${typeCss(tokens, c, k)} }`),
    // Liniile sunt fundaluri de înălțimea liniei, ca să nu ocupe loc: pozițiile textelor rămân cele calculate de Rhythm.
    `${s} .rule { background: ${line("top")} }`,
    `${s} .rule-b { background: ${line("bottom")} }`,
    `${s} .rule.rule-b { background: ${line("top")}, ${line("bottom")} }`,
    `${s} .t-eyebrow { white-space: pre-wrap }`,
    `${s} ol { list-style: none }`,
    `${s} .row { display: flex; align-items: flex-start }`,
    `${s} .step-n { flex: 0 0 ${pt(L.stepIndent)} }`,
    `${s} .field-n { flex: 0 0 ${pt(L.fieldIndent)} }`,
    `${s} .li-n { flex: 0 0 ${pt(L.listIndent)}; color: ${c.primary} }`,
    `${s} strong { font-weight: 700 }`,
    `${s} table.compact td { height: auto }`,
    `${s} .grow { flex: 1 1 auto; min-width: 0 }`,
    `${s} .meta { display: grid; grid-template-columns: repeat(${L.metaColumns}, 1fr) }`,
    `${s} .meta > div { min-width: 0; padding-right: ${pt(L.metaColumnGap)} }`,
    `${s} .meta > div, ${s} td, ${s} .grow { overflow-wrap: anywhere }`,
    `${s} .callout { background: ${c.surface}; border-left: ${pt(L.calloutBar)} solid ${c.primary}; padding-left: ${pt(L.calloutInset - L.calloutBar)}; padding-right: ${pt(L.calloutInset)} }`,
    `${s} .price { display: flex; justify-content: space-between; align-items: baseline }`,
    `${s} table { width: 100%; border-collapse: collapse }`,
    `${s} thead { display: table-header-group }`,
    `${s} th { background: ${c.surface}; text-align: left; vertical-align: top; height: ${pt(L.tableHeadHeight)}; padding: 0 ${pt(L.tableCellPaddingX)} }`,
    `${s} td { vertical-align: top; height: ${pt(L.tableRowMinHeight)}; padding: 0 ${pt(L.tableCellPaddingX)}; background: ${line("bottom")} }`,
    `${s} tr, ${s} .keep { break-inside: avoid }`,
    `${s} .bar { display: flex; border: ${pt(L.ruleWidth)} solid ${c.rule} }`,
    `${s} .legend { display: flex; flex-wrap: wrap; gap: 0 ${pt(10)}; margin-top: ${pt(10)}; padding-left: ${pt(L.tableCellPaddingX)} }`,
    `${s} .legend i { display: inline-block; width: ${pt(8)}; height: ${pt(8)}; margin-right: ${pt(4)} }`,
    `${s} h2 { break-after: avoid }`,
    `${s} .sig { display: grid; grid-template-columns: 1fr 1fr; column-gap: ${pt(L.signatureColumnGap)} }`,
    `${s} .related b { font-weight: 400; color: ${c.text} }`,
  ].join("\n");
}

/** Corpul unui document: titlul și blocurile, cu marginile calculate de Rhythm. */
function docBody(tokens, doc) {
  const R = tokens.rhythm;
  const r = new Rhythm(tokens, "css");
  const mt = (n) => `style="margin-top:${pt(n)}"`;
  const out = [];
  if (doc.eyebrow)
    out.push(
      `<p class="t-eyebrow" ${mt(r.text(R.ruleToEyebrow - CONTINUATION_GAP, "eyebrow"))}>${esc(doc.eyebrow)}</p>`,
    );
  out.push(
    `<h1 class="t-title" ${mt(
      r.text(
        doc.eyebrow ? R.eyebrowToTitle : R.ruleToTitle - CONTINUATION_GAP,
        "title",
      ),
    )}>${esc(doc.title)}</h1>`,
  );
  let afterLead = false;
  if (doc.lead) {
    out.push(
      `<p class="t-lead" ${mt(r.text(R.titleToLead, "lead"))}>${esc(doc.lead)}</p>`,
    );
    afterLead = true;
  }
  const before = (type) => {
    const d = afterLead ? R.leadToBlock : r.before(type);
    afterLead = false;
    return d;
  };
  for (const b of doc.blocks ?? []) out.push(block(tokens, r, b, before, mt));
  return out.join("\n");
}

function block(tokens, r, b, before, mt) {
  const R = tokens.rhythm;
  switch (b.type) {
    case "meta": {
      const top = r.edge(before("meta"));
      const label = r.text(R.meta.ruleToLabel, "metaLabel");
      const value = r.text(R.meta.labelToValue, "metaValue");
      const bottom = r.edge(R.meta.valueToRule);
      const cols = b.items.map(
        (it) =>
          `<div><dt class="t-metaLabel" ${mt(label)}>${esc(it.label)}</dt><dd class="t-metaValue" ${mt(value)}>${inl(it.value)}</dd></div>`,
      );
      return `<dl class="meta rule rule-b keep" style="margin-top:${pt(top)}; padding-bottom:${pt(bottom)}">${cols.join("")}</dl>`;
    }
    case "section":
      // Nivelul 2 (subtitlu) folosește stilul și ritmul paragrafului „strong”.
      return b.level === 2
        ? `<h3 class="t-strong" ${mt(r.text(before("strong"), "strong"))}>${esc(b.text)}</h3>`
        : `<h2 class="t-section" ${mt(r.text(before("section"), "section"))}>${esc(b.text)}</h2>`;
    case "list": {
      const items = b.items.map((it, i) => {
        const top = r.text(
          i === 0 ? before("list") : R.list.itemGap,
          "paragraph",
        );
        const marker = b.ordered ? `${(b.start ?? 1) + i}.` : "•";
        const subs = (it.items ?? [])
          .map(
            (sub) =>
              `<li class="row" ${mt(r.text(R.list.itemGap, "paragraph"))}><span class="li-n t-paragraph">–</span><span class="grow t-paragraph">${inl(sub)}</span></li>`,
          )
          .join("");
        return `<li class="row" ${mt(top)}><span class="li-n t-paragraph"><b>${esc(marker)}</b></span><div class="grow"><p class="t-paragraph">${inl(it.text)}</p>${subs ? `<ol>${subs}</ol>` : ""}</div></li>`;
      });
      return `<ol>${items.join("")}</ol>`;
    }
    case "steps": {
      const top = r.edge(before("steps"));
      const items = b.items.map((it, i) => {
        const st = r.text(R.steps.ruleToTitle, "stepTitle");
        const tm = r.metrics("stepTitle");
        const nm = r.metrics("stepNumber");
        const numTop = st + tm.asc + R.steps.numberDrop - nm.asc;
        const body = it.text
          ? `<p class="t-body" ${mt(r.text(R.steps.titleToBody, "body"))}>${inl(it.text)}</p>`
          : "";
        const pb = r.edge(R.steps.bodyToRule);
        return `<li class="row rule-b keep" style="padding-bottom:${pt(pb)}"><span class="step-n t-stepNumber" ${mt(numTop)}>${stepNumber(i)}</span><div class="grow"><h3 class="t-stepTitle" ${mt(st)}>${esc(it.title)}</h3>${body}</div></li>`;
      });
      return `<ol class="rule" ${mt(top)}>${items.join("")}</ol>`;
    }
    case "callout": {
      const top = r.edge(before("callout"));
      const t = r.text(R.callout.topToTitle, "calloutTitle");
      const x = r.text(R.callout.titleToBody, "body");
      const pb = r.edge(R.callout.bodyToBottom);
      return `<aside class="callout keep" style="margin-top:${pt(top)}; padding-bottom:${pt(pb)}"><h3 class="t-calloutTitle" ${mt(t)}>${esc(b.title)}</h3><p class="t-body" ${mt(x)}>${inl(b.text)}</p></aside>`;
    }
    case "price": {
      // Rândul flex se aliniază la linia de bază: primul rând are înălțimea elementului mai înalt (suma, în serif).
      const top = r.text(before("price"), "amount");
      const note = b.note
        ? `<p class="t-priceNote" ${mt(r.text(R.price.toNote, "priceNote"))}>${esc(b.note)}</p>`
        : "";
      return `<div class="keep"><div class="price" ${mt(top)}><strong class="t-priceLabel">${esc(b.label)}</strong><span class="t-amount">${esc(b.amount)}</span></div>${note}</div>`;
    }
    case "table": {
      const top = r.edge(before("table"));
      const hm = r.metrics("tableHead");
      const cm = r.metrics("tableCell");
      const head = b.columns
        .map(
          (c) =>
            `<th class="t-tableHead" style="width:${c.width ?? `${100 / b.columns.length}%`}; padding-top:${pt(R.table.headBaseline - hm.asc)}">${esc(c.label)}</th>`,
        )
        .join("");
      const rows = b.rows
        .map(
          (row) =>
            `<tr>${row.map((v, j) => `<td class="t-tableCell" style="padding-top:${pt(R.table.rowBaseline - cm.asc)}; padding-bottom:${pt(R.table.rowBottom - cm.desc)}${j === 0 && (!b.compact || b.head === false) ? "; font-weight:700" : ""}">${inl(v)}</td>`).join("")}</tr>`,
        )
        .join("");
      r.reset("E");
      const thead = b.head === false ? "" : `<thead><tr>${head}</tr></thead>`;
      const widths =
        b.head === false
          ? `<colgroup>${b.columns.map((c) => `<col style="width:${c.width ?? `${100 / b.columns.length}%`}">`).join("")}</colgroup>`
          : "";
      const cls = [b.compact ? "compact" : "", b.keep ? "keep" : ""]
        .filter(Boolean)
        .join(" ");
      return `<table${cls ? ` class="${cls}"` : ""} ${mt(top)}>${widths}${thead}<tbody>${rows}</tbody></table>`;
    }
    case "bars": {
      // Bare segmentate: eticheta, bara (lățimea fiecărui segment = valoarea / total) și nota, apoi legenda.
      const top = r.edge(before("table"));
      const cm = r.metrics("tableCell");
      const pad = `padding-top:${pt(R.table.rowBaseline - cm.asc)}; padding-bottom:${pt(R.table.rowBottom - cm.desc)}`;
      const bar = (values) => {
        const total = values.reduce((a, v) => a + v, 0);
        const segs = total
          ? values
              .map((v, i) =>
                v > 0
                  ? `<span style="flex:${v}; background:${esc(b.series[i]?.color ?? "")}"></span>`
                  : "",
              )
              .join("")
          : "";
        return `<div class="bar" style="height:${pt(cm.size)}">${segs}</div>`;
      };
      const rows = b.rows
        .map(
          (row) =>
            `<tr><td class="t-tableCell" style="width:30%; ${pad}; font-weight:700">${esc(row.label)}${row.sublabel ? `<br><span class="t-small">${esc(row.sublabel)}</span>` : ""}</td><td style="${pad}">${bar(row.values)}</td><td class="t-tableCell" style="width:20%; ${pad}">${esc(row.note ?? "")}</td></tr>`,
        )
        .join("");
      const legend = b.series
        .map(
          (sr) =>
            `<span class="t-small"><i style="background:${esc(sr.color)}"></i>${esc(sr.label)}</span>`,
        )
        .join("");
      return `<div class="bars keep" ${mt(top)}><table class="compact"><tbody>${rows}</tbody></table><div class="legend">${legend}</div></div>`;
    }
    case "paragraph": {
      const tone = b.tone ?? "body";
      const map = {
        body: ["paragraph", "paragraph"],
        small: ["small", "small"],
        strong: ["strong", "strong"],
        accent: ["accent", "accentNote"],
      };
      const [rk, style] = map[tone];
      return `<p class="t-${style}" ${mt(r.text(before(rk), style))}>${inl(b.text)}</p>`;
    }
    case "signatures": {
      const top = r.text(before("signatures"), "signatureLabel");
      const line = r.edge(R.signatures.labelToLine);
      return `<div class="sig keep" ${mt(top)}>${b.parties.map((p) => `<div class="t-signatureLabel rule-b" style="padding-bottom:${pt(line)}">${esc(p)}</div>`).join("")}</div>`;
    }
    case "fields": {
      let first = true;
      const items = b.items.map((t, i) => {
        const st = r.text(
          first ? before("fields") : R.fields.ruleToBaseline,
          "fieldTitle",
        );
        first = false;
        const nm = r.metrics("fieldNumber");
        const tm = r.metrics("fieldTitle");
        const pb = r.edge(R.fields.baselineToRule);
        return `<li class="row rule-b keep" style="padding-bottom:${pt(pb)}"><span class="field-n t-fieldNumber" ${mt(st + tm.asc - nm.asc)}>${stepNumber(i)}</span><span class="grow t-fieldTitle" ${mt(st)}>${esc(t)}</span></li>`;
      });
      return `<ol>${items.join("")}</ol>`;
    }
    case "related":
      return `<p class="t-small related" ${mt(r.text(before("related"), "small"))}>${esc(b.label)}&nbsp;&nbsp;&nbsp;&nbsp;${b.items.map((x) => `<b>${esc(x)}</b>`).join("&nbsp;&nbsp;·&nbsp;&nbsp;")}</p>`;
    default:
      throw new Error(`Bloc necunoscut: ${b.type}`);
  }
}

/**
 * Randează un dosar (listă de documente) în HTML.
 * @param {object} tokens  conținutul tokens.json
 * @param {object[]} docs  documente în forma din model.mjs
 * @param {{fontBase?: string, fontUrls?: Record<string, string>, monogram?: string}} assets  URL-ul directorului cu fonturi
 *   sau, pentru un HTML de sine stătător, URL-ul (data-URL) fiecărui fișier de font; URL/data-URL monogramă
 */
export function renderHtml(tokens, docs, assets) {
  docs.forEach((d) => validateDocument(tokens, d));
  const info = docs[0].info ?? {};
  const css = [
    fontFaces(tokens, assets.fontBase, assets.fontUrls),
    ...docs.map((d, i) => pageRules(tokens, d, i, assets)),
    // Fără ligaturi: Chrome ar scrie „ﬁ” (U+FB01) în stratul de text, iar căutarea după „fi” n-ar mai găsi cuvântul.
    "html { -webkit-print-color-adjust: exact; print-color-adjust: exact; font-variant-ligatures: none; font-feature-settings: 'liga' 0, 'clig' 0 } body { margin: 0 }",
    ...docs.map((d, i) => docCss(tokens, d, i)),
  ].join("\n");
  const body = docs
    .map((d, i) => `<article class="d${i}">\n${docBody(tokens, d)}\n</article>`)
    .join("\n");
  // Chrome încarcă un @font-face numai dacă îl folosește corpul paginii; casetele de margine (antetul) nu declanșează
  // încărcarea, așa că fiecare față se folosește o dată, invizibil (visibility: hidden nu ajunge în stratul de text al PDF-ului).
  const preload = Object.values(tokens.fonts)
    .flatMap((f) =>
      Object.keys(f.files).map(
        (w) =>
          `<span style="font-family:&quot;${f.family}&quot;;font-weight:${w === "bold" ? 700 : 400}">Aa</span>`,
      ),
    )
    .join("");
  return `<!doctype html>
<html lang="ro">
<head>
<meta charset="utf-8">
<title>${esc(info.title ?? docs[0].title)}</title>
${info.author ? `<meta name="author" content="${esc(info.author)}">` : ""}
${info.subject ? `<meta name="description" content="${esc(info.subject)}">` : ""}
<meta name="generator" content="${esc(stamp(tokens))}">
<style>
${css}
</style>
</head>
<body>
<div aria-hidden="true" style="visibility:hidden;position:absolute;height:0;overflow:hidden">${preload}</div>
${body}
</body>
</html>
`;
}
