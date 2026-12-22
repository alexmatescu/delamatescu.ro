/**
 * Cadrul pdfmake (E2.5): același dosar ca în html.mjs → definiția pdfmake.
 * Valorile vizuale vin numai din tokens.json. Fiecare document din dosar e o
 * `section` pdfmake (0.3+), cu antet și subsol proprii; numerotarea paginilor
 * („2 / 3”) e a întregului dosar.
 *
 * Fonturile se înregistrează sub numele familiilor din tokens („Lora”,
 * „DM Sans”) cu fontMap(tokens); fișierele le dă apelantul (VFS în browser,
 * căi pe disc în Node). Distanțele verticale se calculează cu Rhythm.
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

/** Harta de fonturi pentru pdfMake.setFonts / addFonts. */
export function fontMap(tokens) {
  const out = {};
  for (const key of ["serif", "sans"]) {
    const f = tokens.fonts[key];
    out[f.family] = {
      normal: f.files.normal,
      bold: f.files.bold,
      italics: f.files.normal,
      bolditalics: f.files.bold,
    };
  }
  return out;
}

const fam = (tokens, f) => tokens.fonts[f].family;
const chunk = (items, n) =>
  Array.from({ length: Math.ceil(items.length / n) }, (_, i) =>
    items.slice(i * n, i * n + n),
  );
const contentWidth = (tokens) =>
  tokens.page.width - tokens.page.margin.left - tokens.page.margin.right;

/** Stilul pdfmake al unui stil tipografic, în culorile mărcii. */
function style(tokens, c, name) {
  const t = tokens.type[name];
  const m = textMetrics(tokens, name, "pdfmake");
  const s = {
    font: fam(tokens, t.font),
    fontSize: t.size,
    bold: t.weight === "bold",
    lineHeight: m.leading / m.natural,
  };
  if (t.color) s.color = c[t.color] ?? t.color;
  return s;
}
/**
 * Cuvintele foarte lungi (URL-uri, denumiri fără spații) se pot rupe oriunde, ca să nu iasă din coloană;
 * restul textului se rupe normal, între cuvinte (echivalentul `overflow-wrap: anywhere` din CSS).
 */
const LUNG = 28;
function wrapLong(text) {
  const s = String(text);
  if (!s.split(/\s+/).some((w) => w.length > LUNG)) return s;
  return s
    .split(/(\s+)/)
    .filter((p) => p !== "")
    .map((p) =>
      p.length > LUNG ? { text: p, wordBreak: "break-all" } : { text: p },
    );
}
const up = (s) => String(s).toLocaleUpperCase("ro-RO");
/** Un text simplu sau o listă de fragmente ({ text, bold }), cu cuvintele lungi rupte. */
function rich(text, upper) {
  if (!Array.isArray(text)) return wrapLong(upper ? up(text) : text);
  return runs(text).map((r) => {
    const extra = {
      ...(r.bold ? { bold: true } : {}),
      ...(r.link ? { link: r.link, decoration: "underline" } : {}),
    };
    const t = wrapLong(upper ? up(r.text) : r.text);
    // Un cuvânt lung (URL) se rupe în fragmente; linkul și îngroșarea trec pe fiecare fragment, altfel se pierd.
    return Array.isArray(t)
      ? { text: t.map((piece) => ({ ...piece, ...extra })) }
      : { text: t, ...extra };
  });
}
const txt = (tokens, c, name, text, extra = {}) => ({
  text: rich(text, tokens.type[name].upper),
  ...style(tokens, c, name),
  ...extra,
});
const line = (x1, x2, y, width, color) => ({
  type: "line",
  x1,
  y1: y,
  x2,
  y2: y,
  lineWidth: width,
  lineColor: color,
});
const rule = (tokens, c, mt = 0) => ({
  canvas: [line(0, contentWidth(tokens), 0, tokens.layout.ruleWidth, c.rule)],
  margin: [0, mt, 0, 0],
});

/** Prima linie de bază la `baseline` de la marginea de sus a foii → `y` pentru absolutePosition. */
function topOf(tokens, size, font, baseline) {
  return baseline - tokens.fonts[font].metrics.ascent * size;
}

function header(tokens, doc, assets) {
  const { page } = tokens;
  const b = tokens.brands[doc.brand];
  const c = palette(tokens, doc.brand);
  const m = page.margin;
  const wm = b.wordmark;
  const lbl = tokens.type.headerLabel;
  const items = [
    {
      canvas: [
        line(
          m.left,
          page.width - m.right,
          page.header.ruleFromTop,
          page.header.ruleWidth,
          c.primary,
        ),
      ],
      absolutePosition: { x: 0, y: 0 },
    },
  ];
  if (b.monogram && assets.monogram)
    items.push({
      image: assets.monogram,
      width: b.monogram.size,
      height: b.monogram.size,
      absolutePosition: { x: m.left + b.monogram.x, y: b.monogram.yFromTop },
    });
  items.push({
    text: wm.text,
    font: fam(tokens, wm.font),
    bold: wm.weight === "bold",
    fontSize: wm.size,
    lineHeight: 1,
    color: c.primary,
    absolutePosition: {
      x: m.left + wm.x,
      y: topOf(tokens, wm.size, wm.font, wm.baseline),
    },
  });
  items.push({
    columns: [
      {
        width: contentWidth(tokens),
        ...txt(tokens, c, "headerLabel", doc.headerLabel),
        lineHeight: 1,
        color: c.primary,
        alignment: "right",
      },
    ],
    absolutePosition: {
      x: m.left,
      y: topOf(tokens, lbl.size, lbl.font, page.header.labelBaseline),
    },
  });
  return () => items;
}

function footer(tokens, doc) {
  const { page } = tokens;
  const c = palette(tokens, doc.brand);
  const m = page.margin;
  const f = doc.footer;
  const ft = tokens.type.footer;
  const sans = fam(tokens, ft.font);
  // În subsolul unei secțiuni pdfmake 0.3, absolutePosition nu se afișează; pozițiile sunt relative la zona
  // subsolului, care începe la page.height − margin.bottom.
  const ruleY = m.bottom - page.footer.ruleFromBottom;
  const ruleH = ruleY + page.footer.ruleWidth / 2;
  const textTop =
    m.bottom -
    page.footer.baselineFromBottom -
    tokens.fonts[ft.font].metrics.ascent * ft.size -
    ruleH;
  const base = { font: sans, fontSize: ft.size, lineHeight: 1 };
  return (current, count) => ({
    stack: [
      {
        canvas: [
          line(
            m.left,
            page.width - m.right,
            ruleY,
            page.footer.ruleWidth,
            c.rule,
          ),
        ],
      },
      {
        columns: [
          {
            width: page.footer.referenceX,
            text: f.domain ?? "",
            ...base,
            bold: true,
            color: c.primary,
          },
          {
            width: "*",
            text: f.reference ?? "",
            ...base,
            color: c.textSecondary,
          },
          {
            width: "auto",
            text: f.distribution ?? "",
            ...base,
            color: c.textSecondary,
          },
          {
            width: page.footer.distributionRight,
            text: `${current} / ${count}`,
            ...base,
            bold: true,
            color: c.primary,
            alignment: "right",
          },
        ],
        columnGap: 0,
        margin: [m.left, textTop, m.right, 0],
      },
    ],
  });
}

function blocks(tokens, doc) {
  const R = tokens.rhythm;
  const L = tokens.layout;
  const W = contentWidth(tokens);
  const c = palette(tokens, doc.brand);
  const r = new Rhythm(tokens, "pdfmake");
  const out = [];
  if (doc.eyebrow)
    out.push(
      txt(tokens, c, "eyebrow", doc.eyebrow, {
        margin: [
          0,
          r.text(R.ruleToEyebrow - CONTINUATION_GAP, "eyebrow"),
          0,
          0,
        ],
      }),
    );
  out.push(
    txt(tokens, c, "title", doc.title, {
      margin: [
        0,
        r.text(
          doc.eyebrow ? R.eyebrowToTitle : R.ruleToTitle - CONTINUATION_GAP,
          "title",
        ),
        0,
        0,
      ],
      headlineLevel: 1,
    }),
  );
  let afterLead = false;
  if (doc.lead) {
    out.push(
      txt(tokens, c, "lead", doc.lead, {
        margin: [0, r.text(R.titleToLead, "lead"), 0, 0],
      }),
    );
    afterLead = true;
  }
  const before = (type) => {
    const d = afterLead ? R.leadToBlock : r.before(type);
    afterLead = false;
    return d;
  };

  for (const b of doc.blocks ?? []) {
    switch (b.type) {
      case "meta": {
        const top = r.edge(before("meta"));
        const lm = r.text(R.meta.ruleToLabel, "metaLabel");
        const vm = r.text(R.meta.labelToValue, "metaValue");
        const bm = r.edge(R.meta.valueToRule);
        out.push({
          unbreakable: true,
          stack: [
            rule(tokens, c, top),
            // Câte L.metaColumns pe rând; un bloc cu mai multe câmpuri continuă pe rândurile următoare.
            ...chunk(b.items, L.metaColumns).map((rowItems) => ({
              columns: rowItems.map((it) => ({
                width: W / L.metaColumns,
                stack: [
                  txt(tokens, c, "metaLabel", it.label, {
                    margin: [0, lm, L.metaColumnGap, 0],
                  }),
                  txt(tokens, c, "metaValue", it.value, {
                    margin: [0, vm, L.metaColumnGap, 0],
                  }),
                ],
              })),
              columnGap: 0,
            })),
            rule(tokens, c, bm),
          ],
        });
        break;
      }
      case "section": {
        // Nivelul 2 (subtitlu) folosește stilul și ritmul paragrafului „strong”.
        const [rk, st] =
          b.level === 2 ? ["strong", "strong"] : ["section", "section"];
        out.push(
          txt(tokens, c, st, b.text, {
            margin: [0, r.text(before(rk), st), 0, 0],
            headlineLevel: 1,
          }),
        );
        break;
      }
      case "list": {
        // Fără coloane imbricate: pdfmake calculează greșit lățimea unei coloane „*” aflate în altă coloană „*”,
        // iar cuvintele lungi ar ieși din pagină. Fiecare punct și fiecare subpunct e un rând separat.
        const item = (marker, text, indent, D, bold) => {
          const top = r.text(D, "paragraph");
          return {
            columns: [
              txt(tokens, c, "paragraph", marker, {
                width: L.listIndent,
                bold,
                color: c.primary,
                margin: [0, top, 0, 0],
              }),
              txt(tokens, c, "paragraph", text, {
                width: "*",
                margin: [0, top, 0, 0],
              }),
            ],
            columnGap: 0,
            margin: [indent, 0, 0, 0],
          };
        };
        b.items.forEach((it, i) => {
          const marker = b.ordered ? `${(b.start ?? 1) + i}.` : "•";
          out.push(
            item(
              marker,
              it.text,
              0,
              i === 0 ? before("list") : R.list.itemGap,
              true,
            ),
          );
          for (const sub of it.items ?? [])
            out.push(item("–", sub, L.listIndent, R.list.itemGap, false));
        });
        break;
      }
      case "steps": {
        out.push(rule(tokens, c, r.edge(before("steps"))));
        const tm = r.metrics("stepTitle");
        const nm = r.metrics("stepNumber");
        b.items.forEach((it, i) => {
          const st = r.text(R.steps.ruleToTitle, "stepTitle");
          const body = it.text
            ? [
                txt(tokens, c, "body", it.text, {
                  margin: [0, r.text(R.steps.titleToBody, "body"), 0, 0],
                }),
              ]
            : [];
          const bm = r.edge(R.steps.bodyToRule);
          out.push({
            unbreakable: true,
            stack: [
              {
                columns: [
                  txt(tokens, c, "stepNumber", stepNumber(i), {
                    width: L.stepIndent,
                    margin: [
                      0,
                      st + tm.asc + R.steps.numberDrop - nm.asc,
                      0,
                      0,
                    ],
                  }),
                  {
                    width: "*",
                    stack: [
                      txt(tokens, c, "stepTitle", it.title, {
                        margin: [0, st, 0, 0],
                      }),
                      ...body,
                    ],
                  },
                ],
                columnGap: 0,
              },
              rule(tokens, c, bm),
            ],
          });
        });
        break;
      }
      case "callout": {
        const top = r.edge(before("callout"));
        const tt = r.text(R.callout.topToTitle, "calloutTitle");
        const bt = r.text(R.callout.titleToBody, "body");
        const pb = r.edge(R.callout.bodyToBottom);
        out.push({
          unbreakable: true,
          margin: [0, top, 0, 0],
          table: {
            widths: ["*"],
            body: [
              [
                {
                  stack: [
                    txt(tokens, c, "calloutTitle", b.title, {
                      margin: [0, tt, 0, 0],
                    }),
                    txt(tokens, c, "body", b.text, { margin: [0, bt, 0, pb] }),
                  ],
                  fillColor: c.surface,
                },
              ],
            ],
          },
          layout: {
            hLineWidth: () => 0,
            vLineWidth: (i) => (i === 0 ? L.calloutBar : 0),
            vLineColor: () => c.primary,
            paddingLeft: () => L.calloutInset - L.calloutBar,
            paddingRight: () => L.calloutInset,
            paddingTop: () => 0,
            paddingBottom: () => 0,
          },
        });
        break;
      }
      case "price": {
        const top = r.text(before("price"), "priceLabel");
        const lm = r.metrics("priceLabel");
        const am = r.metrics("amount");
        const note = b.note
          ? [
              txt(tokens, c, "priceNote", b.note, {
                margin: [0, r.text(R.price.toNote, "priceNote"), 0, 0],
              }),
            ]
          : [];
        out.push({
          unbreakable: true,
          stack: [
            {
              columns: [
                txt(tokens, c, "priceLabel", b.label, {
                  width: "*",
                  margin: [0, top, 0, 0],
                }),
                txt(tokens, c, "amount", b.amount, {
                  width: "auto",
                  margin: [0, top + lm.asc + 1 - am.asc, 0, 0],
                }),
              ],
            },
            ...note,
          ],
        });
        break;
      }
      case "table": {
        const top = r.edge(before("table"));
        const hm = r.metrics("tableHead");
        const cm = r.metrics("tableCell");
        const X = L.tableCellPaddingX;
        const head = b.columns.map((col) =>
          txt(tokens, c, "tableHead", col.label, {
            fillColor: c.surface,
            margin: [X, R.table.headBaseline - hm.asc, X, 0],
          }),
        );
        const rows = b.rows.map((row) =>
          row.map((v, j) =>
            txt(tokens, c, "tableCell", v, {
              bold: j === 0 && (!b.compact || b.head === false),
              margin: [
                X,
                R.table.rowBaseline - cm.asc,
                X,
                R.table.rowBottom - cm.desc,
              ],
            }),
          ),
        );
        r.reset("E");
        out.push({
          margin: [0, top, 0, 0],
          // keep: tabelul întreg pe o pagină (tabele scurte, de exemplu identificarea unui document).
          ...(b.keep ? { unbreakable: true } : {}),
          table: {
            headerRows: b.head === false ? 0 : 1,
            // Capul tabelului nu rămâne singur la capătul paginii.
            ...(b.head === false ? {} : { keepWithHeaderRows: 1 }),
            dontBreakRows: true,
            widths: b.columns.map((col) =>
              col.width
                ? (W * parseFloat(col.width)) / 100
                : W / b.columns.length,
            ),
            heights: (i) =>
              i === 0 && b.head !== false
                ? L.tableHeadHeight
                : b.compact
                  ? undefined
                  : L.tableRowMinHeight,
            body: b.head === false ? rows : [head, ...rows],
          },
          layout: {
            hLineWidth: (i) =>
              i <= (b.head === false ? 0 : 1) ? 0 : L.ruleWidth,
            vLineWidth: () => 0,
            hLineColor: () => c.rule,
            paddingLeft: () => 0,
            paddingRight: () => 0,
            paddingTop: () => 0,
            paddingBottom: () => 0,
          },
        });
        break;
      }
      case "bars": {
        // Bare segmentate: eticheta, bara (lățimea fiecărui segment = valoarea / total) și nota, apoi legenda.
        const top = r.edge(before("table"));
        const cm = r.metrics("tableCell");
        const X = L.tableCellPaddingX;
        const [wL, wN] = [W * 0.3, W * 0.2];
        const barW = W - wL - wN - 2 * X;
        const barH = cm.size;
        const mt = R.table.rowBaseline - cm.asc;
        const mb = R.table.rowBottom - cm.desc;
        const bar = (values) => {
          const total = values.reduce((a, v) => a + v, 0);
          if (!total)
            return [
              {
                type: "rect",
                x: 0,
                y: 0,
                w: barW,
                h: barH,
                lineColor: c.rule,
                lineWidth: L.ruleWidth,
              },
            ];
          let x = 0;
          return values.flatMap((v, i) => {
            const w = (v / total) * barW;
            const rect =
              w > 0
                ? [
                    {
                      type: "rect",
                      x,
                      y: 0,
                      w,
                      h: barH,
                      color: b.series[i]?.color ?? c.rule,
                    },
                  ]
                : [];
            x += w;
            return rect;
          });
        };
        const body = b.rows.map((row) => [
          {
            stack: [
              txt(tokens, c, "tableCell", row.label, { bold: true }),
              ...(row.sublabel ? [txt(tokens, c, "small", row.sublabel)] : []),
            ],
            margin: [X, mt, X, mb],
          },
          { canvas: bar(row.values), margin: [X, mt + cm.asc - barH, X, mb] },
          txt(tokens, c, "tableCell", row.note ?? "", {
            margin: [X, mt, X, mb],
          }),
        ]);
        const sw = cm.size * 0.8;
        r.reset("E");
        out.push({
          margin: [0, top, 0, 0],
          unbreakable: true,
          stack: [
            {
              table: {
                dontBreakRows: true,
                widths: [wL, W - wL - wN, wN],
                body,
              },
              layout: {
                hLineWidth: (i) => (i === 0 ? 0 : L.ruleWidth),
                vLineWidth: () => 0,
                hLineColor: () => c.rule,
                paddingLeft: () => 0,
                paddingRight: () => 0,
                paddingTop: () => 0,
                paddingBottom: () => 0,
              },
            },
            {
              margin: [X, cm.size, 0, 0],
              columnGap: cm.size,
              columns: b.series.map((sr) => ({
                width: "auto",
                // Coloanele interioare ar moșteni columnGap-ul legendei.
                columnGap: 0,
                columns: [
                  {
                    width: sw,
                    canvas: [
                      {
                        type: "rect",
                        x: 0,
                        y: 1,
                        w: sw,
                        h: sw,
                        color: sr.color,
                      },
                    ],
                  },
                  txt(tokens, c, "small", sr.label, {
                    width: "auto",
                    margin: [cm.size * 0.4, 0, 0, 0],
                  }),
                ],
              })),
            },
          ],
        });
        break;
      }
      case "paragraph": {
        const map = {
          body: ["paragraph", "paragraph"],
          small: ["small", "small"],
          strong: ["strong", "strong"],
          accent: ["accent", "accentNote"],
        };
        const [rk, st] = map[b.tone ?? "body"];
        out.push(
          txt(tokens, c, st, b.text, {
            margin: [0, r.text(before(rk), st), 0, 0],
          }),
        );
        break;
      }
      case "signatures": {
        const top = r.text(before("signatures"), "signatureLabel");
        const lm = r.edge(R.signatures.labelToLine);
        const colW = (W - L.signatureColumnGap) / b.parties.length;
        out.push({
          unbreakable: true,
          columns: b.parties.map((p) => ({
            width: colW,
            stack: [
              txt(tokens, c, "signatureLabel", p, { margin: [0, top, 0, 0] }),
              {
                canvas: [line(0, colW, 0, L.ruleWidth, c.rule)],
                margin: [0, lm, 0, 0],
              },
            ],
          })),
          columnGap: L.signatureColumnGap,
        });
        break;
      }
      case "fields": {
        const nm = r.metrics("fieldNumber");
        const tm = r.metrics("fieldTitle");
        b.items.forEach((t, i) => {
          const st = r.text(
            i === 0 ? before("fields") : R.fields.ruleToBaseline,
            "fieldTitle",
          );
          const bm = r.edge(R.fields.baselineToRule);
          out.push({
            unbreakable: true,
            stack: [
              {
                columns: [
                  txt(tokens, c, "fieldNumber", stepNumber(i), {
                    width: L.fieldIndent,
                    margin: [0, st + tm.asc - nm.asc, 0, 0],
                  }),
                  txt(tokens, c, "fieldTitle", t, {
                    width: "*",
                    margin: [0, st, 0, 0],
                  }),
                ],
                columnGap: 0,
              },
              rule(tokens, c, bm),
            ],
          });
        });
        break;
      }
      case "related":
        out.push({
          ...txt(tokens, c, "small", ""),
          text: [
            { text: `${b.label}    ` },
            { text: b.items.join("  ·  "), color: c.text },
          ],
          margin: [0, r.text(before("related"), "small"), 0, 0],
        });
        break;
      default:
        throw new Error(`Bloc necunoscut: ${b.type}`);
    }
  }
  return out;
}

/**
 * Definiția pdfmake a unui dosar.
 * @param {object} tokens  conținutul tokens.json
 * @param {object[]} docs  documente în forma din model.mjs
 * @param {{monogram?: string}} assets  data-URL monogramă (PNG)
 */
export function pdfDefinition(tokens, docs, assets = {}) {
  docs.forEach((d) => validateDocument(tokens, d));
  const { page } = tokens;
  const m = page.margin;
  const margins = [m.left, m.top + CONTINUATION_GAP, m.right, m.bottom];
  const info = docs[0].info ?? {};
  return {
    info: {
      title: info.title ?? docs[0].title,
      author: info.author,
      subject: info.subject,
      keywords: info.keywords,
      creator: stamp(tokens),
      producer: `${stamp(tokens)} / pdfmake`,
    },
    language: "ro-RO",
    pageSize: page.size,
    pageMargins: margins,
    // Fără ligaturi: pdfkit scrie pentru „fi” o hartă ToUnicode greșită („Verifcă” la copiere și căutare), deci V2.2 ar pica.
    defaultStyle: {
      ...style(tokens, palette(tokens, docs[0].brand), "body"),
      fontFeatures: { liga: false, clig: false },
    },
    content: docs.map((d) => ({
      section: blocks(tokens, d),
      header: header(tokens, d, assets),
      footer: footer(tokens, d),
      pageSize: page.size,
      pageMargins: margins,
    })),
    // Un titlu nu rămâne singur la baza paginii (pdfmake 0.3: nodeInfo, { getFollowingNodesOnPage, … }).
    pageBreakBefore: (node, q) =>
      node.headlineLevel === 1 && q.getFollowingNodesOnPage().length === 0,
  };
}
