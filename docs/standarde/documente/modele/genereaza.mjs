#!/usr/bin/env node
/**
 * Modelele editabile ale standardului (PLAN-STANDARD-DOCUMENTE.md E5.3, STANDARD.md §3): câte un model DOCX,
 * XLSX și PPTX pentru fiecare marcă (Ichnometria, AI Visibility Lab), cu toate valorile din tokens.json.
 *
 *   DOCX  stiluri de paragraf, antet și subsol cu câmpuri de paginare; un dosar de două secțiuni (documentul și
 *         anexa), cu antet și subsol proprii și numerotare continuă.
 *   XLSX  prima foaie explică scopul, versiunea, instrucțiunile și exemplul; foaia de date are filtre, primul
 *         rând înghețat și antetele de coloană; paginarea e în subsolul de imprimare. Fără date de client.
 *   PPTX  un model de diapozitiv pe marcă: titlu scurt, proiect sau referință, sursa datelor, număr de diapozitiv.
 *
 * Parantezele drepte marchează locurile de completat (aceeași convenție ca în textele Ichnometria); exportul
 * final al unui document emis nu le mai are (STANDARD.md §8).
 *
 * Utilizare: node genereaza.mjs [--out <dosar>]   (implicit: ./out)
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as D from "docx";
import ExcelJS from "exceljs";
import PptxGenJS from "pptxgenjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const PKG = resolve(HERE, "..");
const args = process.argv.slice(2);
const OUT = resolve(
  args.includes("--out") ? args[args.indexOf("--out") + 1] : join(HERE, "out"),
);
mkdirSync(OUT, { recursive: true });

const tokensRaw = readFileSync(join(PKG, "tokens.json"));
const T = JSON.parse(tokensRaw);
const FINGERPRINT = createHash("sha256")
  .update(tokensRaw)
  .digest("hex")
  .slice(0, 16);
/** Versiunea modelelor; crește la orice schimbare de structură sau de text a modelelor. */
const MODEL_VERSION = "1.0.0";
const STAMP = `${T.id} ${T.version} sha256:${FINGERPRINT} · modele ${MODEL_VERSION}`;

const SANS = T.fonts.sans.family;
const SERIF = T.fonts.serif.family;
const hex = (c) => c.replace("#", "").toUpperCase();
const colorsOf = (brand) => ({
  ...T.colors,
  primary: T.brands[brand].primary,
  accent: T.brands[brand].accent,
});

/** Textele care diferă între mărci. */
const BRANDS = {
  ichnometria: {
    slug: "ichnometria",
    meta: [
      ["Referința", "[ICH-…]"],
      ["Revizia", "[01]"],
      ["Data", "[zz.ll.aaaa]"],
    ],
    reference: "[ICH-…]",
    distribution: "[Pentru client]",
    headerLabel: "[Tipul documentului]",
  },
  avl: {
    slug: "avl",
    meta: [
      ["Document", "[AVL-…]"],
      ["Versiunea", "[x.y.z]"],
      ["Statut", "[Draft / Activ]"],
    ],
    reference: "[AVL-… vx.y.z]",
    distribution: "[Public]",
    headerLabel: "[Tipul documentului]",
  },
};

// ---------------------------------------------------------------- DOCX
const tw = (pt) => Math.round(pt * 20); // twips
const hp = (pt) => Math.round(pt * 2); // half-points
const eighths = (pt) => Math.max(2, Math.round(pt * 8)); // grosimea bordurilor
const emu = (pt) => Math.round(pt * 12700);
const px = (pt) => Math.round((pt * 96) / 72);
const GAP = 24; // CONTINUATION_GAP din cadru/model.mjs: textul nu se lipește de linia antetului

function docxModel(brandKey) {
  const b = BRANDS[brandKey];
  const brand = T.brands[brandKey];
  const c = colorsOf(brandKey);
  const ty = T.type;
  const m = T.page.margin;
  const W = T.page.width - m.left - m.right;
  const run = (name, extra = {}) => ({
    font: T.fonts[ty[name].font].family,
    size: hp(ty[name].size),
    bold: ty[name].weight === "bold",
    color: hex(c[ty[name].color ?? "text"] ?? c.text),
    allCaps: !!ty[name].upper,
    ...extra,
  });
  const line = (name) =>
    ty[name].lineHeight
      ? { line: tw(ty[name].lineHeight), lineRule: D.LineRuleType.AT_LEAST }
      : {};
  const style = (id, name, base, extra = {}) => ({
    id,
    name: id,
    basedOn: "Normal",
    next: "Normal",
    quickFormat: true,
    run: run(base),
    paragraph: {
      spacing: { before: 0, after: 0, ...line(base), ...(extra.spacing ?? {}) },
      ...(extra.paragraph ?? {}),
    },
  });

  const mono = brand.monogram
    ? readFileSync(join(PKG, "assets", brand.monogram.file))
    : null;
  const wm = brand.wordmark;
  const header = (label) =>
    new D.Header({
      children: [
        new D.Paragraph({
          // Linia antetului pe toată lățimea; marca începe după monogramă (wordmark.x), printr-un tab.
          tabStops: [
            ...(mono ? [{ type: D.TabStopType.LEFT, position: tw(wm.x) }] : []),
            { type: D.TabStopType.RIGHT, position: tw(W) },
          ],
          border: {
            bottom: {
              style: D.BorderStyle.SINGLE,
              size: eighths(T.page.header.ruleWidth),
              color: hex(c.primary),
              space: 6,
            },
          },
          children: [
            ...(mono
              ? [
                  new D.ImageRun({
                    type: "png",
                    data: mono,
                    transformation: {
                      width: px(brand.monogram.size),
                      height: px(brand.monogram.size),
                    },
                    altText: {
                      name: "Monograma",
                      description: brand.name,
                      title: brand.name,
                    },
                    floating: {
                      horizontalPosition: {
                        relative: D.HorizontalPositionRelativeFrom.PAGE,
                        offset: emu(m.left + brand.monogram.x),
                      },
                      verticalPosition: {
                        relative: D.VerticalPositionRelativeFrom.PAGE,
                        offset: emu(brand.monogram.yFromTop),
                      },
                      wrap: { type: D.TextWrappingType.NONE },
                      behindDocument: false,
                    },
                  }),
                ]
              : []),
            new D.TextRun({
              children: [...(mono ? [new D.Tab()] : []), wm.text],
              font: T.fonts[wm.font].family,
              size: hp(wm.size),
              bold: wm.weight === "bold",
              color: hex(c.primary),
            }),
            new D.TextRun({
              ...run("headerLabel", { color: hex(c.primary) }),
              children: [new D.Tab(), label],
            }),
          ],
        }),
      ],
    });
  const footer = (reference) =>
    new D.Footer({
      children: [
        new D.Paragraph({
          border: {
            top: {
              style: D.BorderStyle.SINGLE,
              size: eighths(T.page.footer.ruleWidth),
              color: hex(c.rule),
              space: 8,
            },
          },
          tabStops: [
            {
              type: D.TabStopType.LEFT,
              position: tw(T.page.footer.referenceX),
            },
            {
              type: D.TabStopType.RIGHT,
              position: tw(W - T.page.footer.distributionRight),
            },
            { type: D.TabStopType.RIGHT, position: tw(W) },
          ],
          children: [
            new D.TextRun({
              text: brand.domain,
              font: SANS,
              size: hp(ty.footer.size),
              bold: true,
              color: hex(c.primary),
            }),
            new D.TextRun({
              children: [new D.Tab(), reference],
              font: SANS,
              size: hp(ty.footer.size),
              color: hex(c.textSecondary),
            }),
            new D.TextRun({
              children: [new D.Tab(), b.distribution],
              font: SANS,
              size: hp(ty.footer.size),
              color: hex(c.textSecondary),
            }),
            new D.TextRun({
              children: [
                new D.Tab(),
                D.PageNumber.CURRENT,
                " / ",
                D.PageNumber.TOTAL_PAGES,
              ],
              font: SANS,
              size: hp(ty.footer.size),
              bold: true,
              color: hex(c.primary),
            }),
          ],
        }),
      ],
    });

  const cellBorder = {
    style: D.BorderStyle.SINGLE,
    size: eighths(T.layout.ruleWidth),
    color: hex(c.rule),
  };
  const none = { style: D.BorderStyle.NONE, size: 0, color: "FFFFFF" };
  const X = tw(T.layout.tableCellPaddingX);
  const table = (head, rows, widthsPct) => {
    const widths = widthsPct.map((p) => Math.round((tw(W) * p) / 100));
    const cell = (text, isHead, i) =>
      new D.TableCell({
        width: { size: widths[i], type: D.WidthType.DXA },
        shading: isHead
          ? { type: D.ShadingType.CLEAR, color: "auto", fill: hex(c.surface) }
          : undefined,
        borders: {
          top: none,
          left: none,
          right: none,
          bottom: isHead ? none : cellBorder,
        },
        margins: { left: X, right: X, top: tw(6), bottom: tw(6) },
        children: [
          new D.Paragraph({
            style: isHead ? "TabelCap" : "TabelCelula",
            children: [new D.TextRun(text)],
          }),
        ],
      });
    return new D.Table({
      width: { size: tw(W), type: D.WidthType.DXA },
      columnWidths: widths,
      rows: [
        new D.TableRow({
          tableHeader: true,
          cantSplit: true,
          children: head.map((h, i) => cell(h, true, i)),
        }),
        ...rows.map(
          (r) =>
            new D.TableRow({
              cantSplit: true,
              children: r.map((v, i) => cell(v, false, i)),
            }),
        ),
      ],
    });
  };
  const metaTable = () => {
    const w = Math.round(tw(W) / 3);
    const ruleB = {
      style: D.BorderStyle.SINGLE,
      size: eighths(T.layout.ruleWidth),
      color: hex(c.rule),
    };
    return new D.Table({
      width: { size: w * 3, type: D.WidthType.DXA },
      columnWidths: [w, w, w],
      rows: [
        new D.TableRow({
          cantSplit: true,
          children: b.meta.map(
            ([label, value]) =>
              new D.TableCell({
                width: { size: w, type: D.WidthType.DXA },
                borders: { top: ruleB, bottom: ruleB, left: none, right: none },
                margins: {
                  left: 0,
                  right: tw(T.layout.metaColumnGap),
                  top: tw(10),
                  bottom: tw(10),
                },
                children: [
                  new D.Paragraph({
                    style: "Eticheta",
                    children: [new D.TextRun(label)],
                  }),
                  new D.Paragraph({
                    style: "Valoare",
                    children: [new D.TextRun(value)],
                  }),
                ],
              }),
          ),
        }),
      ],
    });
  };
  const P = (text, styleId = "Normal") =>
    new D.Paragraph({ style: styleId, children: [new D.TextRun(text)] });
  const bullet = (text, ref = "puncte") =>
    new D.Paragraph({
      style: "Normal",
      numbering: { reference: ref, level: 0 },
      children: [new D.TextRun(text)],
    });

  const instructions = [
    `Instalează fonturile ${SERIF} și ${SANS} (în pachetul standardului, dosarul fonts/), apoi deschide modelul. Fără ele, Word și Google Docs folosesc fonturi de rezervă.`,
    "Folosește stilurile din model: Titlu, Introducere, Titlu 1, Titlu 2, Normal, Etichetă, Valoare, Notă, Evidențiere. Nu schimba culorile sau mărimile direct în text.",
    "Completează antetul (tipul documentului) și subsolul (referința și distribuția) în fiecare secțiune. Paginarea se calculează singură, pe tot dosarul.",
    "Tot ce stă între paranteze drepte se completează sau se șterge. Un document emis nu mai are paranteze drepte, substituenți sau texte demonstrative.",
    "Exportă PDF-ul cu fonturile încorporate și verifică diacriticele (ĂÂÎȘȚ ăâîșț) prin căutare în PDF.",
  ];
  const example = table(
    ["Element", "Stare", "Observație"],
    [
      [
        "[Exemplu: pagina de contact]",
        "[Verificat]",
        "[Ce s-a observat, cu sursa și data.]",
      ],
      [
        "[Exemplu: profilul public]",
        "[De verificat]",
        "[Ce lipsește și cine completează.]",
      ],
    ],
    [34, 18, 48],
  );
  const callout = new D.Paragraph({
    style: "Evidentiere",
    border: {
      left: {
        style: D.BorderStyle.SINGLE,
        size: eighths(T.layout.calloutBar),
        color: hex(c.primary),
        space: T.layout.calloutInset - T.layout.calloutBar,
      },
    },
    shading: { type: D.ShadingType.CLEAR, color: "auto", fill: hex(c.surface) },
    children: [
      new D.TextRun({
        text: "[Titlul evidențierii] ",
        bold: true,
        color: hex(c.primary),
      }),
      new D.TextRun(
        "[Textul blocului evidențiat: o concluzie, o condiție sau pasul următor.]",
      ),
    ],
  });

  const props = {
    page: {
      size: {
        width: tw(T.page.width),
        height: tw(T.page.height),
        orientation: D.PageOrientation.PORTRAIT,
      },
      margin: {
        left: tw(m.left),
        right: tw(m.right),
        top: tw(m.top + GAP),
        bottom: tw(m.bottom),
        header: tw(30),
        footer: tw(28),
      },
    },
  };
  const doc = new D.Document({
    creator: brand.name,
    title: `Model de document · ${brand.name}`,
    description: STAMP,
    keywords: STAMP,
    numbering: {
      config: [
        {
          reference: "puncte",
          levels: [
            {
              level: 0,
              format: D.LevelFormat.BULLET,
              text: "•",
              alignment: D.AlignmentType.LEFT,
              style: {
                paragraph: {
                  indent: {
                    left: tw(T.layout.listIndent),
                    hanging: tw(T.layout.listIndent),
                  },
                },
              },
            },
          ],
        },
        {
          reference: "pasi",
          levels: [
            {
              level: 0,
              format: D.LevelFormat.DECIMAL,
              text: "%1.",
              alignment: D.AlignmentType.LEFT,
              style: {
                paragraph: {
                  indent: {
                    left: tw(T.layout.listIndent),
                    hanging: tw(T.layout.listIndent),
                  },
                },
              },
            },
          ],
        },
      ],
    },
    styles: {
      default: {
        document: {
          run: run("paragraph"),
          paragraph: { spacing: { after: 0, ...line("paragraph") } },
        },
        title: {
          run: run("title"),
          paragraph: {
            spacing: {
              before: tw(T.rhythm.ruleToTitle - GAP - 30),
              after: tw(8),
              ...line("title"),
            },
            keepNext: true,
          },
        },
        heading1: {
          run: run("section"),
          paragraph: {
            spacing: { before: tw(24), after: tw(6) },
            keepNext: true,
          },
        },
        heading2: {
          run: run("strong"),
          paragraph: {
            spacing: { before: tw(14), after: tw(4) },
            keepNext: true,
          },
        },
      },
      paragraphStyles: [
        {
          ...style("Normal", "Normal", "paragraph", {
            spacing: { after: tw(8) },
          }),
          basedOn: undefined,
        },
        style("Introducere", "Introducere", "lead", {
          spacing: { after: tw(20) },
        }),
        style("Supratitlu", "Supratitlu", "eyebrow", {
          spacing: { after: tw(10) },
        }),
        style("Eticheta", "Etichetă", "metaLabel", {
          spacing: { after: tw(4) },
        }),
        style("Valoare", "Valoare", "metaValue"),
        style("Nota", "Notă", "small", { spacing: { after: tw(8) } }),
        style("Evidentiere", "Evidențiere", "body", {
          spacing: { before: tw(14), after: tw(14) },
          paragraph: {
            indent: {
              left: tw(T.layout.calloutInset),
              right: tw(T.layout.calloutInset),
            },
          },
        }),
        style("TabelCap", "Tabel, cap", "tableHead"),
        style("TabelCelula", "Tabel, celulă", "tableCell"),
      ],
    },
    sections: [
      {
        properties: props,
        headers: { default: header(b.headerLabel) },
        footers: { default: footer(b.reference) },
        children: [
          P(`Model editabil · ${brand.name}`, "Supratitlu"),
          new D.Paragraph({
            heading: D.HeadingLevel.TITLE,
            children: [new D.TextRun("[Titlul documentului]")],
          }),
          P(
            "[O frază despre scopul documentului și destinatarul lui.]",
            "Introducere",
          ),
          metaTable(),
          new D.Paragraph({
            heading: D.HeadingLevel.HEADING_1,
            children: [new D.TextRun("Cum se folosește modelul")],
          }),
          ...instructions.map(
            (t) =>
              new D.Paragraph({
                style: "Normal",
                numbering: { reference: "pasi", level: 0 },
                children: [new D.TextRun(t)],
              }),
          ),
          new D.Paragraph({
            heading: D.HeadingLevel.HEADING_1,
            children: [new D.TextRun("[Titlul secțiunii]")],
          }),
          P(
            "[Text: o idee pe paragraf, propoziții scurte. Statutul unui element se spune și în cuvinte, nu numai prin culoare.]",
          ),
          new D.Paragraph({
            heading: D.HeadingLevel.HEADING_2,
            children: [new D.TextRun("[Subtitlu]")],
          }),
          bullet("[Primul punct.]"),
          bullet("[Al doilea punct.]"),
          P(
            "[Tabelul are capul pe fundal deschis și rânduri despărțite de linii subțiri; capul se repetă pe pagina următoare.]",
            "Nota",
          ),
          example,
          callout,
          P(`Generat din ${STAMP}.`, "Nota"),
        ],
      },
      {
        properties: { ...props, type: D.SectionType.NEXT_PAGE },
        headers: { default: header("Anexă") },
        footers: { default: footer(`${b.reference} · A1`) },
        children: [
          P("Anexa 1", "Supratitlu"),
          new D.Paragraph({
            heading: D.HeadingLevel.TITLE,
            children: [new D.TextRun("[Titlul anexei]")],
          }),
          P(
            "[Anexa are antetul și subsolul ei, cu referința proprie; paginarea continuă pe tot dosarul.]",
            "Introducere",
          ),
          P("[Conținutul anexei.]"),
        ],
      },
    ],
  });
  return D.Packer.toBuffer(doc);
}

// ---------------------------------------------------------------- XLSX
async function xlsxModel(brandKey) {
  const b = BRANDS[brandKey];
  const brand = T.brands[brandKey];
  const c = colorsOf(brandKey);
  const argb = (h) => `FF${hex(h)}`;
  const wb = new ExcelJS.Workbook();
  wb.creator = brand.name;
  wb.title = `Model de registru · ${brand.name}`;
  wb.description = STAMP;
  wb.keywords = STAMP;
  const mm = (v) => v / 25.4;
  const m = T.page.margin;
  const print = (ws, label) => {
    ws.pageSetup = {
      paperSize: 9, // A4
      orientation: "landscape",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
      margins: {
        left: mm(18),
        right: mm(18),
        top: (m.top + GAP + 6) / 72,
        bottom: m.bottom / 72,
        header: 0.45,
        footer: 0.35,
      },
    };
    const f = `&"${SANS},Bold"&9`;
    ws.headerFooter = {
      oddHeader: `&L&"${T.fonts[brand.wordmark.font].family},Bold"&13${brand.wordmark.text}&R${f}${label.toUpperCase()}`,
      oddFooter: `&L${f}${brand.domain}&"${SANS},Regular"   ${b.reference}   ${b.distribution}&R${f}&P / &N`,
    };
  };
  const font = (extra = {}) => ({
    name: SANS,
    size: T.type.body.size,
    color: { argb: argb(c.text) },
    ...extra,
  });

  const about = wb.addWorksheet("Despre", {
    properties: { tabColor: { argb: argb(c.primary) } },
  });
  about.columns = [{ width: 26 }, { width: 90 }];
  const rows = [
    ["Model editabil", `Registru de lucru · ${brand.name}`],
    ["Scopul", "[Ce se înregistrează în acest registru și cine îl folosește.]"],
    [
      "Versiunea",
      `[Versiunea registrului] · modelul ${MODEL_VERSION}, ${T.id} ${T.version}`,
    ],
    [
      "Instrucțiuni",
      "1. Completează foaia „Date”, câte un rând pe element. Nu schimba antetele coloanelor.",
    ],
    [
      "",
      "2. Folosește filtrele din primul rând; rândul de antet rămâne vizibil la derulare.",
    ],
    [
      "",
      "3. Tot ce stă între paranteze drepte se completează sau se șterge înainte de distribuire.",
    ],
    [
      "",
      "4. La tipărire, antetul și subsolul (cu paginarea) sunt deja setate pe A4.",
    ],
    ["", "5. Un șablon public se distribuie fără date de client."],
    [
      "Exemplu",
      "Primul rând din foaia „Date” e un exemplu fictiv; șterge-l înainte de folosire.",
    ],
    ["Referința", b.reference],
    ["Distribuția", b.distribution],
  ];
  about.addRow([`${brand.name}`, "[Titlul registrului]"]);
  about.getRow(1).font = {
    name: SERIF,
    size: 16,
    color: { argb: argb(c.primary) },
  };
  about.getRow(1).height = 26;
  about.addRow([]);
  for (const r of rows) {
    const row = about.addRow(r);
    row.getCell(1).font = font({
      bold: true,
      color: { argb: argb(c.primary) },
      size: 10,
    });
    row.getCell(2).font = font({ size: 10 });
    row.getCell(2).alignment = { wrapText: true, vertical: "top" };
    row.getCell(1).alignment = { vertical: "top" };
  }
  print(about, "Registru de lucru");

  const data = wb.addWorksheet("Date", {
    views: [{ state: "frozen", ySplit: 1 }],
  });
  data.columns = [
    { header: "ID", key: "id", width: 10 },
    { header: "Element", key: "element", width: 34 },
    { header: "Data", key: "data", width: 14 },
    { header: "Stare", key: "stare", width: 16 },
    { header: "Sursa", key: "sursa", width: 38 },
    { header: "Observații", key: "obs", width: 48 },
  ];
  data.addRow({
    id: "[E-01]",
    element: "[Exemplu: pagina de contact]",
    data: "[zz.ll.aaaa]",
    stare: "[Verificat]",
    sursa: "[https://exemplu.ro/contact]",
    obs: "[Exemplu fictiv; șterge rândul.]",
  });
  const head = data.getRow(1);
  head.height = 22;
  head.eachCell((cell) => {
    cell.font = font({
      bold: true,
      size: T.type.tableHead.size,
      color: { argb: argb(c.primary) },
    });
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: argb(c.surface) },
    };
    cell.alignment = { vertical: "middle" };
    cell.value = String(cell.value).toUpperCase();
  });
  data.getRow(2).eachCell((cell) => {
    cell.font = font({
      size: T.type.tableCell.size,
      italic: true,
      color: { argb: argb(c.textSecondary) },
    });
    cell.border = { bottom: { style: "thin", color: { argb: argb(c.rule) } } };
    cell.alignment = { wrapText: true, vertical: "top" };
  });
  data.autoFilter = { from: "A1", to: "F1" };
  data.dataValidations.add("D2:D1000", {
    type: "list",
    allowBlank: true,
    formulae: ['"Verificat,De verificat,Lipsește,Nu se aplică"'],
  });
  print(data, "Registru de lucru · date");
  data.pageSetup.printTitlesRow = "1:1";
  return wb.xlsx.writeBuffer();
}

// ---------------------------------------------------------------- PPTX
async function pptxModel(brandKey) {
  const b = BRANDS[brandKey];
  const brand = T.brands[brandKey];
  const c = colorsOf(brandKey);
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE"; // 13,33 × 7,5 in
  pptx.author = brand.name;
  pptx.company = brand.name;
  pptx.title = `Model de prezentare · ${brand.name}`;
  pptx.subject = STAMP;
  pptx.theme = { headFontFace: SERIF, bodyFontFace: SANS };
  const W = 13.333;
  const H = 7.5;
  const L = 0.6;
  const mono = brand.monogram
    ? `data:image/png;base64,${readFileSync(join(PKG, "assets", brand.monogram.file)).toString("base64")}`
    : null;
  const wm = brand.wordmark;
  pptx.defineSlideMaster({
    title: "STANDARD",
    background: { color: hex(c.white) },
    objects: [
      ...(mono
        ? [{ image: { data: mono, x: L - 0.2, y: 0.15, w: 0.75, h: 0.75 } }]
        : []),
      {
        text: {
          text: wm.text,
          options: {
            x: mono ? L + 0.45 : L,
            y: 0.3,
            w: 6,
            h: 0.45,
            fontFace: T.fonts[wm.font].family,
            fontSize: wm.size,
            bold: wm.weight === "bold",
            color: hex(c.primary),
            margin: 0,
          },
        },
      },
      {
        line: {
          x: L,
          y: 0.95,
          w: W - 2 * L,
          h: 0,
          line: { color: hex(c.primary), width: T.page.header.ruleWidth },
        },
      },
      {
        line: {
          x: L,
          y: H - 0.6,
          w: W - 2 * L,
          h: 0,
          line: { color: hex(c.rule), width: T.page.footer.ruleWidth },
        },
      },
      {
        text: {
          text: brand.domain,
          options: {
            x: L,
            y: H - 0.52,
            w: 3,
            h: 0.3,
            fontFace: SANS,
            fontSize: 9,
            bold: true,
            color: hex(c.primary),
            margin: 0,
          },
        },
      },
      {
        text: {
          text: `${b.reference}   ${b.distribution}`,
          options: {
            x: L + 3,
            y: H - 0.52,
            w: 6,
            h: 0.3,
            fontFace: SANS,
            fontSize: 9,
            color: hex(c.textSecondary),
            margin: 0,
          },
        },
      },
    ],
    slideNumber: {
      x: W - L - 1,
      y: H - 0.52,
      w: 1,
      h: 0.3,
      fontFace: SANS,
      fontSize: 9,
      bold: true,
      color: hex(c.primary),
      align: "right",
    },
  });
  const title = (s, text, y = 1.25) =>
    s.addText(text, {
      x: L,
      y,
      w: W - 2 * L,
      h: 0.8,
      fontFace: SERIF,
      fontSize: 28,
      color: hex(c.primary),
      margin: 0,
    });
  const label = (s, text) =>
    s.addText(text.toUpperCase(), {
      x: L,
      y: 1.05,
      w: W - 2 * L,
      h: 0.25,
      fontFace: SANS,
      fontSize: 9,
      bold: true,
      color: hex(c.accent),
      margin: 0,
    });
  const body = {
    fontFace: SANS,
    fontSize: 16,
    color: hex(c.text),
    margin: 0,
    valign: "top",
    paraSpaceAfter: 8,
  };

  let s = pptx.addSlide({ masterName: "STANDARD" });
  s.addText(`Model editabil · ${brand.name}`.toUpperCase(), {
    x: L,
    y: 2.3,
    w: W - 2 * L,
    h: 0.3,
    fontFace: SANS,
    fontSize: 10,
    bold: true,
    color: hex(c.accent),
    margin: 0,
  });
  s.addText("[Titlul prezentării]", {
    x: L,
    y: 2.7,
    w: W - 2 * L,
    h: 1.1,
    fontFace: SERIF,
    fontSize: 40,
    color: hex(c.primary),
    margin: 0,
  });
  s.addText("[Proiectul sau referința] · [data]", {
    x: L,
    y: 3.9,
    w: W - 2 * L,
    h: 0.5,
    fontFace: SANS,
    fontSize: 18,
    color: hex(c.textSecondary),
    margin: 0,
  });

  s = pptx.addSlide({ masterName: "STANDARD" });
  label(s, "[Proiectul sau referința]");
  title(s, "[Titlu scurt: o idee pe diapozitiv]");
  s.addText(
    [
      { text: "[Primul punct, o propoziție.]", options: { bullet: true } },
      { text: "[Al doilea punct.]", options: { bullet: true } },
      { text: "[Al treilea punct.]", options: { bullet: true } },
    ],
    { x: L, y: 2.3, w: W - 2 * L, h: 3.8, ...body },
  );

  s = pptx.addSlide({ masterName: "STANDARD" });
  label(s, "[Proiectul sau referința]");
  title(s, "[Titlul datelor]");
  const headOpt = {
    bold: true,
    fontSize: 11,
    color: hex(c.primary),
    fill: { color: hex(c.surface) },
  };
  s.addTable(
    [
      ["ELEMENT", "STARE", "OBSERVAȚIE"].map((t) => ({
        text: t,
        options: headOpt,
      })),
      ["[Exemplu: pagina de contact]", "[Verificat]", "[Ce s-a observat.]"],
      ["[Exemplu: profilul public]", "[De verificat]", "[Ce lipsește.]"],
    ],
    {
      x: L,
      y: 2.3,
      w: W - 2 * L,
      colW: [4.2, 2.2, W - 2 * L - 6.4],
      fontFace: SANS,
      fontSize: 13,
      color: hex(c.text),
      // Numai linii orizontale sub rânduri, ca în cadru.
      border: [
        { type: "none" },
        { type: "none" },
        { type: "solid", pt: T.layout.ruleWidth, color: hex(c.rule) },
        { type: "none" },
      ],
      margin: 0.08,
    },
  );
  s.addText("Sursa: [sursa datelor, cu data]", {
    x: L,
    y: H - 1.05,
    w: W - 2 * L,
    h: 0.3,
    fontFace: SANS,
    fontSize: 10,
    color: hex(c.textSecondary),
    margin: 0,
  });

  s = pptx.addSlide({ masterName: "STANDARD" });
  label(s, "Model");
  title(s, "Cum se folosește modelul");
  s.addText(
    [
      {
        text: `Instalează fonturile ${SERIF} și ${SANS} (pachetul standardului, dosarul fonts/).`,
        options: { bullet: { type: "number" } },
      },
      {
        text: "Un titlu scurt pe diapozitiv, cu proiectul sau referința deasupra.",
        options: { bullet: { type: "number" } },
      },
      {
        text: "Datele au mereu sursa dedesubt; statutul se spune și în cuvinte.",
        options: { bullet: { type: "number" } },
      },
      {
        text: "Completează referința și distribuția din subsol (în modelul de diapozitiv).",
        options: { bullet: { type: "number" } },
      },
      {
        text: "Tot ce stă între paranteze drepte se completează sau se șterge.",
        options: { bullet: { type: "number" } },
      },
    ],
    { x: L, y: 2.3, w: W - 2 * L, h: 3.8, ...body, fontSize: 15 },
  );
  s.addText(`Generat din ${STAMP}.`, {
    x: L,
    y: H - 1.05,
    w: W - 2 * L,
    h: 0.3,
    fontFace: SANS,
    fontSize: 9,
    color: hex(c.textSecondary),
    margin: 0,
  });
  // Bulinele și numerele listelor în fontul textului: altfel unele programe le desenează cu un font de rezervă.
  const JSZip = (await import("jszip")).default;
  const zip = await JSZip.loadAsync(
    await pptx.write({ outputType: "nodebuffer" }),
  );
  for (const name of Object.keys(zip.files).filter((n) =>
    /^ppt\/slides\/slide\d+\.xml$/.test(n),
  )) {
    const xml = (await zip.file(name).async("string"))
      .replace(/<a:buFont typeface="[^"]*"[^>]*\/>/g, "")
      .replace(/<a:buChar /g, `<a:buFont typeface="${SANS}"/><a:buChar `)
      .replace(/<a:buAutoNum /g, `<a:buFont typeface="${SANS}"/><a:buAutoNum `);
    zip.file(name, xml);
  }
  return zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
}

// ---------------------------------------------------------------- ieșirea
/** Fără intrări de tip dosar în arhivă: Word a refuzat astfel de fișiere deschise prin coeditare în cloud. */
async function withoutFolderEntries(buffer) {
  const JSZip = (await import("jszip")).default;
  const zip = await JSZip.loadAsync(buffer);
  const out = new JSZip();
  for (const [name, entry] of Object.entries(zip.files))
    if (!entry.dir)
      out.file(name, await entry.async("nodebuffer"), { createFolders: false });
  return out.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
}

const files = [];
for (const brandKey of Object.keys(BRANDS)) {
  const slug = BRANDS[brandKey].slug;
  for (const [ext, make] of [
    ["docx", docxModel],
    ["xlsx", xlsxModel],
    ["pptx", pptxModel],
  ]) {
    const name = `model-${slug}.${ext}`;
    writeFileSync(
      join(OUT, name),
      await withoutFolderEntries(Buffer.from(await make(brandKey))),
    );
    files.push(name);
  }
}
console.log(
  JSON.stringify({
    tokens: { id: T.id, version: T.version, fingerprint: FINGERPRINT },
    modele: MODEL_VERSION,
    out: OUT,
    files,
  }),
);
