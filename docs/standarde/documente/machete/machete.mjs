/**
 * Cele 8 pagini din SRC-02 (machetele din 20 decembrie 2026), ca date (E2.6).
 * Datele sunt fictive („Atelier Exemplu”, numere DEMO). Excepție: pagina AVL
 * își citește codul, versiunea, statutul și datele din manifestul public
 * (R-01), deci se schimbă singură când se schimbă frontmatter-ul documentului.
 *
 * Fiecare intrare e un dosar: o listă de documente randate într-un fișier.
 */

const LUNI = [
  "ianuarie",
  "februarie",
  "martie",
  "aprilie",
  "mai",
  "iunie",
  "iulie",
  "august",
  "septembrie",
  "octombrie",
  "noiembrie",
  "decembrie",
];
export function dataRo(iso) {
  if (!iso) return "";
  const [y, m, d] = String(iso).slice(0, 10).split("-").map(Number);
  return d ? `${d} ${LUNI[m - 1]} ${y}` : `${LUNI[m - 1]} ${y}`;
}
/** „la 14 septembrie 2026” sau, când sursa are doar luna, „în iulie 2026”. */
const laData = (iso) =>
  String(iso).length >= 10 ? `la ${dataRo(iso)}` : `în ${dataRo(iso)}`;

const ICH = { domain: "ichnometria.ro" };
const SEP = "  ·  ";

/** @param {{documents: object[]}} manifest  public/lab/metodologie/documente.json */
export function machete(manifest) {
  const avl = (id) => {
    const d = manifest.documents.find((x) => x.document_id === id);
    if (!d) throw new Error(`${id} lipsește din manifest`);
    return d;
  };
  const a200 = avl("AVL-200");

  return {
    "01-ghid-utilizare": [
      {
        brand: "comun",
        headerLabel: "Standard pentru documente",
        eyebrow: "Ghid de utilizare",
        title: "Cum recunoști un document",
        lead: "Șapte machete pentru relația cu clientul și publicațiile laboratorului. Oferta, contractul și anexa formează un singur dosar.",
        footer: {
          domain: "Ghid de lucru",
          reference: `Propunere${SEP}v0.1`,
          distribution: "20 decembrie 2026",
        },
        info: {
          title: "Cum recunoști un document",
          author: "Ichnometria",
          subject: "Ghid de utilizare a machetelor",
        },
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Invitație și ghid de acces",
                text: "E-mailul conține linkul de acces. Ghidul explică ce pregătește clientul și ce urmează după completarea chestionarului.",
              },
              {
                title: "Ofertă comercială",
                text: "Oferta își păstrează numărul, inclusiv într-un PDF care conține și contractul. Valabilitatea și acțiunea așteptată apar pe prima pagină.",
              },
              {
                title: "Contract și anexă",
                text: "Contractul are un număr propriu. Anexa indică documentul de care aparține. Paginarea continuă în tot dosarul.",
              },
              {
                title: "Raport pentru client",
                text: "Ichnometria prezintă concluzia. Cititorul poate urmări separat ce s-a observat, ce s-a măsurat și ce permite metoda să afirmăm.",
              },
              {
                title: "Document metodologic",
                text: "AI Visibility Lab păstrează codul, versiunea și statutul sursei. Macheta arată o sinteză editorială, cu trimitere la textul integral.",
              },
              {
                title: "Fișă de lucru publică",
                text: "Instrucțiunile și un exemplu preced câmpurile libere. Fișa se poate tipări și folosi independent de portal.",
              },
            ],
          },
          {
            type: "paragraph",
            tone: "small",
            text: "A4   /   Margini laterale de 18 mm   /   Lora și DM Sans   /   Corp de text de 11 pt",
          },
        ],
      },
    ],

    "02-ghid-acces": [
      {
        brand: "ichnometria",
        headerLabel: "Ghid de acces",
        eyebrow: "Exemplu de invitație în portal",
        title: "Prima vizită în portal",
        lead: "Înainte de discuția noastră, te invităm să verifici informațiile despre afacerea ta. Răspunsurile ne ajută să pregătim întâlnirea.",
        footer: {
          ...ICH,
          reference: `Ghid portal${SEP}v1.0`,
          distribution: "Pentru client",
        },
        info: {
          title: "Prima vizită în portal",
          author: "Ichnometria",
          subject: "Ghid de acces în portal",
        },
        blocks: [
          {
            type: "callout",
            title: "Ce îți va fi util",
            text: "Adresa site-ului, profilurile publice ale afacerii și o listă scurtă cu serviciile pe care vrei să le găsească oamenii când caută în zona ta.",
          },
          {
            type: "steps",
            items: [
              {
                title: "Deschide invitația din e-mail",
                text: "Folosește butonul din mesajul primit de la Ichnometria. Urmează pașii de activare sau autentificare afișați în portal.",
              },
              {
                title: "Verifică proiectul și completează chestionarul",
                text: "Confirmă denumirea, localitatea și serviciile. Dacă o informație lipsește, spune-ne ce trebuie lămurit ca să evităm presupunerile.",
              },
              {
                title: "Pregătește o întrebare pentru întâlnire",
                text: "De exemplu, „Când cineva caută un antrenor personal în Sibiu, ce informații despre mine găsește și de unde le preia?”",
              },
            ],
          },
          { type: "section", text: "Ai nevoie de ajutor?" },
          {
            type: "paragraph",
            text: "Răspunde la invitația primită și descrie pasul la care te-ai oprit. Păstrează linkul în mesajul primit.",
          },
          { type: "paragraph", tone: "strong", text: "alex@ichnometria.ro" },
        ],
      },
    ],

    "03-dosar-oferta-contract-anexa": [
      {
        brand: "ichnometria",
        headerLabel: "Ofertă comercială",
        eyebrow: "Exemplu fictiv   /   Fără valoare comercială",
        title: "Analiza vizibilității în AI",
        lead: "Pregătită pentru Atelier Exemplu, Sibiu. Verificăm cum apare afacerea în răspunsurile primite de potențialii clienți.",
        footer: {
          ...ICH,
          reference: `ICH-OF-DEMO-001${SEP}rev. 01`,
          distribution: "Pentru client",
        },
        info: {
          title: "ICH-OF-DEMO-001 · Analiza vizibilității în AI",
          author: "Ichnometria",
          subject: "Ofertă comercială (exemplu fictiv)",
        },
        blocks: [
          {
            type: "meta",
            items: [
              { label: "Ofertă", value: "ICH-OF-DEMO-001" },
              { label: "Data emiterii", value: "20 decembrie 2026" },
              { label: "Valabilă până la", value: "30 decembrie 2026" },
            ],
          },
          { type: "section", text: "Ce primești" },
          {
            type: "steps",
            items: [
              {
                title: "Lista întrebărilor testate",
                text: "Stabilim împreună întrebările despre serviciile și zona în care activezi. Păstrăm lista pentru măsurători ulterioare.",
              },
              {
                title: "Raportul inițial",
                text: "Vezi în ce răspunsuri apare atelierul, ce surse sunt citate și care informații despre afacere trebuie verificate.",
              },
              {
                title: "Recomandări în ordinea priorității",
                text: "Pentru fiecare propunere explicăm problema observată, schimbarea pe care o recomandăm și cum poate fi verificată ulterior.",
              },
            ],
          },
          {
            type: "price",
            label: "Preț demonstrativ",
            amount: "200 EUR",
            note: "Termen ilustrativ de livrare de 10 zile lucrătoare de la confirmarea listei.",
          },
          {
            type: "callout",
            title: "Pasul următor",
            text: "Verifică serviciile și termenul, apoi transmite eventualele observații. În acest exemplu, contractul ocupă pagina 2, iar anexa apare la pagina 3.",
          },
        ],
      },
      {
        brand: "ichnometria",
        headerLabel: "Contract de colaborare",
        eyebrow: "Exemplu de structură   /   Fără valoare juridică",
        title: "Contract de colaborare",
        lead: "Această pagină arată cum se identifică acordul între ofertă și anexă. Folosește modelul contractual aprobat pentru textul care va fi semnat.",
        footer: {
          ...ICH,
          reference: `ICH-C-DEMO-001${SEP}rev. 01`,
          distribution: "Pentru client",
        },
        blocks: [
          {
            type: "meta",
            items: [
              { label: "Contract", value: "ICH-C-DEMO-001" },
              { label: "Data documentului", value: "20 decembrie 2026" },
              { label: "Ofertă asociată", value: "ICH-OF-DEMO-001" },
            ],
          },
          {
            type: "steps",
            items: [
              {
                title: "Părțile",
                text: "Blocul de identificare include datele verificate ale prestatorului și ale beneficiarului. Aceste informații apar integral în corpul documentului.",
              },
              {
                title: "Obiectul colaborării",
                text: "Textul aprobat descrie serviciul convenit. Referința la Anexa 1 indică exact documentul care detaliază livrabilele proiectului.",
              },
              {
                title: "Condițiile colaborării",
                text: "Numerotarea articolelor și trimiterile dintre clauze se preiau din modelul aprobat. Exemplul grafic nu reproduce clauzele comerciale sau juridice.",
              },
            ],
          },
          { type: "section", text: "Zona rezervată semnăturilor" },
          { type: "signatures", parties: ["Prestator", "Beneficiar"] },
          {
            type: "paragraph",
            tone: "accent",
            text: "Machetă demonstrativă. Nu se semnează.",
          },
        ],
      },
      {
        brand: "ichnometria",
        headerLabel: "Anexa 1   /   Livrabile",
        eyebrow: "Machetă de structură   /   Exemplu fictiv",
        title: "Livrabile și criterii de verificare",
        lead: "Anexa 1 la contractul ICH-C-DEMO-001 din 20 decembrie 2026. Exemplul ilustrează ultima pagină a unui dosar de trei pagini.",
        footer: {
          ...ICH,
          reference: `ICH-C-DEMO-001 · A1${SEP}rev. 01`,
          distribution: "Pentru client",
        },
        blocks: [
          {
            type: "meta",
            items: [
              { label: "Beneficiar", value: "Atelier Exemplu" },
              { label: "Proiect", value: "Sibiu · vizibilitate AI" },
              { label: "Ofertă asociată", value: "ICH-OF-DEMO-001" },
            ],
          },
          { type: "section", text: "1. Documentele proiectului" },
          {
            type: "table",
            columns: [
              { label: "Livrabil", width: "28%" },
              { label: "Format", width: "16%" },
              { label: "Ce verifică beneficiarul", width: "56%" },
            ],
            rows: [
              [
                "Lista întrebărilor",
                "XLSX",
                "Fiecare întrebare are un identificator și un text agreat.",
              ],
              [
                "Raportul inițial",
                "PDF",
                "Raportul precizează data, platformele testate și limitele măsurării.",
              ],
              [
                "Planul de acțiune",
                "XLSX",
                "Fiecare acțiune are o prioritate și un mod de verificare.",
              ],
            ],
          },
          { type: "section", text: "2. Legătura cu documentul principal" },
          {
            type: "paragraph",
            text: "În acest exemplu, oferta, contractul și anexa se livrează împreună. Dacă anexa se distribuie separat, numărul contractului și numărul anexei rămân vizibile.",
          },
          {
            type: "callout",
            title: "Exemplu pentru verificarea paginării",
            text: "Subsolul acestei pagini păstrează numărul contractului și adaugă indicativul A1. Numărul paginii se raportează la întregul dosar.",
          },
        ],
      },
    ],

    "04-raport-client": [
      {
        brand: "ichnometria",
        headerLabel: "Raport de vizibilitate",
        eyebrow: "Atelier Exemplu   /   Date simulate",
        title: "Cum apare atelierul în răspunsuri",
        lead: "La întrebările despre reparații în Sibiu, atelierul apare în 3 dintre cele 10 răspunsuri analizate. Într-unul dintre ele, programul afișat diferă de cel de pe site.",
        footer: {
          ...ICH,
          reference: `ICH-RAP-DEMO-001${SEP}rev. 01`,
          distribution: "Pentru client",
        },
        info: {
          title: "ICH-RAP-DEMO-001 · Cum apare atelierul în răspunsuri",
          author: "Ichnometria",
          subject: "Raport de vizibilitate (date simulate)",
        },
        blocks: [
          {
            type: "meta",
            items: [
              { label: "Punct de măsurare", value: "T0 · măsurare inițială" },
              { label: "Data simulată", value: "20 decembrie 2026" },
              { label: "Eșantion", value: "10 întrebări · 1 platformă" },
            ],
          },
          {
            type: "steps",
            items: [
              {
                title: "Ce am observat",
                text: "În răspunsul R07 apare programul de sâmbătă 09–14. Pe site-ul atelierului, aceeași zi figurează cu programul 09–12.",
              },
              {
                title: "Ce am măsurat",
                text: "3 din 10 răspunsuri menționează atelierul. Am numărat fiecare răspuns o singură dată, inclusiv atunci când numele apare de mai multe ori.",
              },
              {
                title: "Cum interpretăm rezultatul",
                text: "Diferența poate induce clienții în eroare. Din aceste date nu putem stabili de unde provine programul greșit sau cât de des îl văd alți utilizatori.",
              },
              {
                title: "Ce recomandăm",
                text: "Confirmă programul corect, apoi verifică-l pe site și în profilurile publice. La următoarea măsurare, repetă întrebarea asociată răspunsului R07.",
              },
            ],
          },
          {
            type: "callout",
            title: "Metodologie și limite",
            // Într-un raport real, versiunea e valoarea folosită, înghețată în plan (R-02).
            text: `AI Visibility Lab · AVL-200 v${a200.version}. Exemplul folosește date fictive. Într-un raport real, referința R07 trebuie să conducă la dovada păstrată în registrul proiectului.`,
          },
        ],
      },
    ],

    "05-document-metodologic": [
      {
        brand: "avl",
        headerLabel: "Metodologie   /   Nivel C",
        eyebrow: `Sinteză ilustrativă   /   Document sursă ${a200.status.toLocaleLowerCase("ro-RO")}`,
        title: a200.title,
        lead: `Autorul standardului este ${a200.author}. Documentul a fost publicat ${laData(a200.date_published)}. Ultima actualizare a versiunii consultate a fost ${laData(a200.date_modified)}.`,
        footer: {
          domain: "delamatescu.ro/lab",
          reference: `${a200.document_id}${SEP}v${a200.version}`,
          distribution: "Public · sinteză",
        },
        info: {
          title: `${a200.document_id} · ${a200.title} (sinteză)`,
          author: a200.author,
          subject: "Sinteză ilustrativă a unui document metodologic",
        },
        blocks: [
          {
            type: "meta",
            items: [
              { label: "Document sursă", value: a200.document_id },
              { label: "Versiune", value: a200.version },
              { label: "Statut", value: a200.status },
            ],
          },
          { type: "section", text: "De la răspunsul capturat la concluzie" },
          {
            type: "steps",
            items: [
              {
                title: "Dovada brută",
                text: "Păstrează captura sau răspunsul original în contextul execuției.",
              },
              {
                title: "Dovada indexată",
                text: "Alocă o referință prin care poți regăsi materialul și contextul.",
              },
              {
                title: "Observația",
                text: "Descrie ceea ce se vede în dovadă, fără să atribui o cauză.",
              },
              {
                title: "Măsurarea",
                text: "Aplică aceeași regulă de numărare întregului set eligibil.",
              },
              {
                title: "Interpretarea",
                text: "Precizează ce susțin rezultatele și ce rămâne necunoscut.",
              },
            ],
          },
          {
            type: "related",
            label: "Documente asociate",
            items: ["AVL-001", "AVL-104"],
          },
          {
            type: "paragraph",
            tone: "strong",
            text: "Consultă standardul integral și istoricul modificărilor pe delamatescu.ro/lab",
          },
        ],
      },
    ],

    "06-fisa-lucru": [
      {
        brand: "ichnometria",
        headerLabel: "Resursă gratuită   /   Fișă de lucru",
        eyebrow: "Exemplu de șablon   /   De completat",
        title: "Verifică o informație publică",
        lead: "Alege o informație pe care un client ar folosi-o înainte să te contacteze. Compară două surse și stabilește ce ai de făcut dacă găsești o diferență.",
        footer: {
          ...ICH,
          reference: `Fișă de lucru${SEP}v1.0`,
          distribution: "Public",
        },
        info: {
          title: "Verifică o informație publică",
          author: "Ichnometria",
          subject: "Fișă de lucru",
        },
        blocks: [
          {
            type: "callout",
            title: "Exemplu de completare",
            text: "Pe site, atelierul închide sâmbătă la ora 12. În profilul public apare ora 14. Verific programul cu echipa, corectez sursa greșită și revin peste o săptămână.",
          },
          {
            type: "fields",
            items: [
              "Ce informație verifici și pentru ce punct de lucru?",
              "Prima sursă și informația găsită",
              "A doua sursă și informația găsită",
              "Ce variantă ai confirmat și cu cine?",
              "Cine face modificarea și când verifici din nou?",
            ],
          },
          {
            type: "paragraph",
            tone: "small",
            text: "Completează câte o fișă pentru fiecare informație. Notează și data consultării surselor.",
          },
        ],
      },
    ],
  };
}

/**
 * V2.4 — testul de stres: un document de o pagină și un dosar de zece pagini,
 * cu titlu lung, denumire lungă, URL lung și un tabel care trece peste pagini.
 * Toate datele sunt fictive.
 */
export function stres() {
  const lungTitlu =
    "Analiza vizibilității în răspunsurile asistenților AI pentru serviciile de reparații, întreținere și consultanță tehnică din județele Sibiu, Brașov și Alba";
  const lungFirma =
    "Societatea Atelierul de Reparații și Întreținere Tehnică Exemplu Foarte Lung din Sibiu SRL";
  const lungUrl =
    "https://www.atelier-exemplu-foarte-lung-pentru-test.ro/servicii/reparatii-si-intretinere/sibiu/program-de-lucru-sambata?sursa=raport&versiune=01";
  const rows = Array.from({ length: 64 }, (_, i) => [
    `Întrebarea Î${String(i + 1).padStart(2, "0")}`,
    i % 5 === 0 ? "PDF" : "XLSX",
    i % 7 === 3
      ? `Sursa citată: ${lungUrl}`
      : i % 4 === 1
        ? "Răspunsul menționează atelierul și citează profilul public; programul afișat diferă de cel de pe site, iar diferența trebuie confirmată cu echipa înainte de corectură."
        : "Răspunsul nu menționează atelierul. Ștergem, actualizăm și verificăm: ĂÂÎȘȚ ăâîșț.",
  ]);
  const pas = (n) => ({
    title: `Pasul ${n}: verificarea informației publice „${lungFirma}”`,
    text: `Comparăm datele din profilul public cu cele de pe site (${lungUrl}) și notăm fiecare diferență, cu data consultării.`,
  });
  const clauza = (n) => [
    `${n}.1. Prestatorul livrează `,
    { text: "raportul de vizibilitate", bold: true },
    ` în termen de 30 de zile de la confirmarea ofertei; beneficiarul ${lungFirma} pune la dispoziție accesul la ${lungUrl}.`,
  ];
  return {
    "92-stres-contract": [
      {
        brand: "ichnometria",
        headerLabel: "Contract de colaborare",
        title: "Contractul de colaborare ICH-C-STRES-001",
        lead: "Text juridic lung, cu titluri pe două niveluri, liste numerotate cu subpuncte, text îngroșat în paragraf și un tabel simplu.",
        footer: {
          ...ICH,
          reference: `ICH-C-STRES-001${SEP}rev. 01`,
          distribution: "Pentru client",
        },
        info: {
          title: "Test de stres: contract",
          author: "Ichnometria",
          subject: "Test de stres al cadrului",
        },
        blocks: [
          {
            type: "meta",
            items: [
              { label: "Contract", value: "ICH-C-STRES-001" },
              { label: "Oferta", value: "ICH-OF-STRES-001" },
              { label: "Beneficiar", value: lungFirma },
              { label: "Serviciul", value: "Audit de vizibilitate" },
              { label: "Perioada", value: "30 de zile" },
              {
                label: "Prețul",
                value: ["1.000 lei, ", { text: "fără TVA", bold: true }],
              },
              { label: "Site", value: lungUrl },
            ],
          },
          ...Array.from({ length: 6 }, (_, i) => [
            {
              type: "section",
              text: `${i + 1}. Obiectul și obligațiile părților`,
            },
            { type: "paragraph", text: clauza(i + 1) },
            {
              type: "section",
              level: 2,
              text: `${i + 1}.2. Obligațiile prestatorului`,
            },
            {
              type: "list",
              ordered: true,
              items: [
                {
                  text: [
                    "Livrează documentele ",
                    { text: "în format PDF", bold: true },
                    ", semnate electronic.",
                  ],
                },
                {
                  text: "Păstrează confidențialitatea datelor primite.",
                  items: [
                    "datele de contact;",
                    `adresele verificate (${lungUrl});`,
                  ],
                },
                {
                  text: "Informează beneficiarul despre orice întârziere: ĂÂÎȘȚ ăâîșț.",
                },
              ],
            },
          ]).flat(),
          { type: "section", text: "7. Livrabilele" },
          {
            type: "table",
            compact: true,
            columns: [
              { label: "Livrabil" },
              { label: "Termen" },
              { label: "Format" },
            ],
            rows: [
              ["Raportul T0", "30 de zile", "PDF"],
              [
                ["Fișa entității, ", { text: "confirmată", bold: true }],
                "15 zile",
                "PDF",
              ],
              ["Anexa cu dovezi", "30 de zile", lungUrl],
            ],
          },
          {
            type: "list",
            items: [
              { text: "Un punct fără număr." },
              { text: "Al doilea punct." },
            ],
          },
          {
            type: "table",
            compact: true,
            head: false,
            columns: [
              { label: "Câmp", width: "30%" },
              { label: "Valoare", width: "70%" },
            ],
            rows: [
              ["Confirmat de", "client@exemplu.ro"],
              [
                "Amprenta pachetului (SHA-256)",
                "3f6c0a8e5b1d4c7a9e2f0b6d8c1a4e7f3b9d2c5a8e1f4b7d0c3a6e9f2b5d8c1a",
              ],
            ],
          },
          { type: "signatures", parties: ["Prestator", "Beneficiar"] },
        ],
      },
    ],
    "90-stres-o-pagina": [
      {
        brand: "ichnometria",
        headerLabel: "Ofertă comercială   /   test de stres",
        eyebrow: "Test V2.4   /   O pagină",
        title: lungTitlu,
        lead: `Pregătită pentru ${lungFirma}. Diacritice: ĂÂÎȘȚ ăâîșț; ghilimele „așa”; liniuță – și puncte de suspensie…`,
        footer: {
          ...ICH,
          reference: `ICH-OF-STRES-001${SEP}rev. 01`,
          distribution: "Pentru client",
        },
        info: {
          title: "Test de stres V2.4 (o pagină)",
          author: "Ichnometria",
          subject: "Test de stres al cadrului",
        },
        blocks: [
          {
            type: "meta",
            items: [
              { label: "Beneficiar", value: lungFirma },
              { label: "Site", value: lungUrl },
              { label: "Valabilă până la", value: "30 decembrie 2026" },
            ],
          },
          { type: "callout", title: "Adresa verificată", text: lungUrl },
        ],
      },
    ],
    "91-stres-zece-pagini": [
      {
        brand: "ichnometria",
        headerLabel: "Raport de vizibilitate",
        eyebrow: "Test V2.4   /   Dosar lung",
        title: lungTitlu,
        lead: `Beneficiar: ${lungFirma}. Tabelul de mai jos trece peste mai multe pagini; capul lui se repetă pe fiecare pagină.`,
        footer: {
          ...ICH,
          reference: `ICH-RAP-STRES-001${SEP}rev. 01`,
          distribution: "Pentru client",
        },
        info: {
          title: "Test de stres V2.4 (zece pagini)",
          author: "Ichnometria",
          subject: "Test de stres al cadrului",
        },
        blocks: [
          {
            type: "meta",
            items: [
              { label: "Beneficiar", value: lungFirma },
              { label: "Site", value: lungUrl },
              { label: "Eșantion", value: "64 de întrebări · 3 platforme" },
            ],
          },
          { type: "section", text: "1. Răspunsurile analizate" },
          {
            type: "table",
            columns: [
              { label: "Întrebare", width: "22%" },
              { label: "Format", width: "13%" },
              { label: "Observație", width: "65%" },
            ],
            rows,
          },
          { type: "section", text: "2. Pașii de verificare" },
          { type: "steps", items: [1, 2, 3, 4, 5, 6, 7, 8].map(pas) },
          {
            type: "callout",
            title: "Limitele măsurării",
            text: `Rezultatele descriu răspunsurile din ziua consultării. Dovezile sunt păstrate în registrul proiectului; sursa principală: ${lungUrl}.`,
          },
        ],
      },
      {
        brand: "ichnometria",
        headerLabel: "Anexa 1   /   Livrabile",
        eyebrow: "Test V2.4   /   Anexă",
        title: "Anexa 1: lista completă a livrabilelor",
        lead: "Anexa continuă paginarea dosarului; subsolul păstrează numărul raportului și adaugă indicativul A1.",
        footer: {
          ...ICH,
          reference: `ICH-RAP-STRES-001 · A1${SEP}rev. 01`,
          distribution: "Pentru client",
        },
        blocks: [
          {
            type: "fields",
            items: [
              "Ce livrabil verifici?",
              "Ce criteriu aplici?",
              "Cine confirmă și când?",
            ],
          },
        ],
      },
    ],
  };
}
