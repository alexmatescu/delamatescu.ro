---
document_id: "PLAN-STD-DOC / E0.2"
title: "Inventarul versiunilor scrise de mână — clasificare R-01 / R-02 / R-03"
version: "0.1.0"
status: "Aprobat împreună cu STANDARD.md (E0.4)"
language: "ro-RO"
date_created: "2026-12-21"
date_modified: "2026-12-21"
plan: "PLAN-STANDARD-DOCUMENTE.md v0.2.0, pasul E0.2"
base_commits:
  delamatescu.ro: "ee81245"
  ichnometria.ro: "6150dfc"
---

# Inventarul versiunilor scrise de mână (E0.2)

Clasificarea, linie cu linie, a versiunilor AVL scrise în cod și în text, după regula din planul §4:

- **R-01, versiunea curentă:** trebuie citită din sursă. Este ținta etapelor E1, E3 și E4.
- **R-02, versiunea folosită:** rămâne înghețată și se marchează explicit.
- **R-03, versiunea implementată:** se verifică automat față de sursă.

Inventarul are două părți:

1. **Partea A** clasifică cele **310 potriviri** (o linie care conține două documente se numără de două ori) găsite de comanda B-1 în cele **56 de fișiere** din Anexa A a planului.
2. **Partea B** adaugă versiunile și statuturile curente pe care B-1 nu le poate găsi, pentru că valoarea e scrisă departe de identificatorul documentului (limita declarată în Anexa A).

## Rezultatul pe scurt

| | Fișiere | Linii | Ce urmează |
|---|---|---|---|
| **R-01 găsite de B-1** | 11 | 11 | citite din sursă (E1, E3) |
| **R-01 găsite în Partea B** | 27 noi (în total 38 de fișiere distincte cu R-01) | 50 noi | citite din sursă (E1, E3) |
| **R-03** | 9 (4 în fiecare copie a instrumentului AVL-203 + `technical-audit-orders.ts`) | 11 | verificate față de sursă (E1.7, E4.4) |
| **R-02** | 36 de fișiere numai cu R-02, plus liniile R-02 din fișierele mixte | circa 285 | marcate explicit (E1.5); nu se schimbă |

**Corectarea măsurii M-02 din plan.** Linia de bază „56 de fișiere” era lista brută de la B-1. După clasificare, ținta reală a M-02 este: **38 de fișiere cu versiuni sau statuturi curente scrise de mână → 0**. Celelalte rămân scrise, dar marcate ca R-02 sau R-03.

## Constatări noi

| ID | Constatare | Dovadă | Consecință |
|---|---|---|---|
| C-19 | Și **statutul** curent (Activ, Draft pentru revizuire) e scris de mână, în aceleași locuri ca versiunea. | `src/data/lab-content/avl-203.ts:3`, `avl-204.ts:3`, `avl-205.ts:3`, `avl-mkt-001.ts:3` (cardul „Document sursă · …”); `src/data/lab.ts:76`, `:81`, `:86`, `:91` („Draft pentru revizuire, v0.6.3.” etc.); `ichnometria.ro/src/content/docs.ts:22-30` | Regula R-01 se aplică și statutului, și datelor de publicare și modificare. STANDARD.md o spune explicit (E0.3). |
| C-20 | Antetul „șablon AVL-205 v0.3.0” din editorul și din exportul fișei nu e o versiune curentă: e versiunea după care a fost întocmită acea fișă. | `ichnometria.ro/src/components/portal/SheetEditor.tsx:322`; `src/lib/export-pdf.ts:157` | E o valoare **R-02 pe înregistrare**. Versiunea AVL-205 trebuie salvată pe fiecare versiune a fișei, la creare, și afișată de acolo. Se verifică în E3.2 dacă tabelul fișelor are deja un câmp pentru ea. |
| C-21 | Fișierele `.md` ale documentelor AVL au versiunea de două ori: în frontmatter și în tabelul de control din text. Paginile web (`lab-content/*.ts`) o au a treia oară. | Partea B, tabelele 1 și 2 | Frontmatter-ul e sursa. Tabelul din pagina web se generează (E1.3). Pentru tabelul din `.md` decid în E1 între două variante: (a) rândurile se scot și tabelul se generează la randare sau (b) rămân ca oglindă și scriptul E1.6 verifică egalitatea. Varianta (a) respectă D-04 strict. Punct deschis Q-06. |
| C-22 | Documentele de cercetare Agentic Accessibility au coloane numite „Versiune curentă”, care sunt de fapt instantanee la data verificării. | `docs/agentic-accessibility/research/framework.md:163` | Sunt R-02. La următoarea lor revizie, coloana se redenumește „Versiune la data verificării”. Nu le modific în acest plan. |
| C-23 | Textul de ajutor al CLI-ului AVL-203 dă ca exemplu versiunea curentă a grilei. | `.claude/skills/verificare-tehnica-avl203/scripts/avl203_cli.py:168` (`ex. 0.3.3`), în ambele copii | R-01 minor: exemplul devine generic sau citit din manifest (E4). |
| C-24 | La E1, scriptul `check-version-literals` a găsit locuri R-01 pe care nici B-1, nici căutarea complementară nu le prinseseră: „Versiunea curentă, **X**” în AVL-200, AVL-203, AVL-204 și AVL-MKT-001 (pe lângă AVL-205), atât în `.md`, cât și în pagini; statutul și versiunea altor documente în AVL-001 (familia `AVL-MKT-*`, de trei ori) și AVL-202 (arborele documentelor și harta, de șase ori), unde identificatorul e la peste 40 de caractere de versiune. | `src/data/lab-content/avl-200.ts:40`, `avl-203.ts:35`, `avl-204.ts:34`, `avl-mkt-001.ts:119`; `avl-001.ts`, `avl-202.ts` (tiparul „(<statut>, vX)”) | Rezolvate în E1.3–E1.4. B-1 rămâne doar linia de bază istorică; de acum, măsura M-02 o dă `check-version-literals`. |

**Corecție la Partea B, tabelul 1.** Rândurile „Versiune” din tabelele de control erau în 12 fișiere `.md`, nu în 13 (AVL-200 nu are rândul; versiunea lui era doar în frontmatter).

## Partea A — clasificarea celor 56 de fișiere (comanda B-1)

Coloana **Linii** dă numărul liniei și felul. Fișierele cu un singur fel sunt grupate.

### A.1 delamatescu.ro (38 de fișiere)

| Fișier | Linii și fel | De ce |
|---|---|---|
| `.claude/skills/evidence-release/SKILL.md` | 141 R-02 | pragul istoric „înainte de AVL-200 2.0.0” (versiunea care a introdus AVL200-REQ-041) |
| `.claude/skills/evidence-release/references/config-schema.md` | 36 R-02 | idem |
| `.claude/skills/evidence-release/references/naming-convention.md` | 20 R-02 | idem |
| `.claude/skills/evidence-release/references/release-policy.md` | 53, 72 R-02 | idem |
| `.claude/skills/mkt-evidence-package/SKILL.md` | 158, 333 R-02 | prag istoric; istoricul skill-ului |
| `.claude/skills/mkt-evidence-package/references/config-schema.md` | 37 R-02 | prag istoric |
| `.claude/skills/mkt-evidence-package/references/package-policy.md` | 10 R-02 | prag istoric |
| `.claude/skills/verificare-tehnica-avl203/CONFORMANCE.md` | 3 R-03; 7 R-02 | declarația de implementare; istoricul |
| `.claude/skills/verificare-tehnica-avl203/SKILL.md` | 14 R-03 | „implementare candidată pentru draftul AVL-203 v0.6.3 / AVL-204 v0.3.3” |
| `.claude/skills/verificare-tehnica-avl203/scripts/avl203/__init__.py` | 1, 18 R-03; 9 R-02 | `IMPLEMENTATION_STATUS` și docstring; istoricul patch-urilor |
| `.claude/skills/verificare-tehnica-avl203/scripts/avl203/diagnose.py` | 1 R-03 | grila implementată |
| `.claude/skills/verificare-tehnica-avl203/scripts/avl203_cli.py` | 168 **R-01** | exemplul din `--help` (C-23) |
| `docs/BACKLOG.md` | 18, 20 R-02 | versiunea fixată pentru instanța `MKT-RO-AIV-2026Q4` |
| `docs/PLAN-AVL-203-204-VERIFICARE-TEHNICA.md` | 270 R-02 | verificarea din 23 octombrie 2026 |
| `docs/agentic-accessibility/RAPORT.md` | 100 R-02 | decizie datată |
| `docs/agentic-accessibility/research/ecosystem-landscape.md` | 7 linii R-02 | dependențe consultate (C-22) |
| `docs/agentic-accessibility/research/framework.md` | 61 de linii R-02 | idem |
| `docs/agentic-accessibility/research/measurement-protocol.md` | 36 de linii R-02 | idem |
| `docs/agentic-accessibility/research/methodology-crosswalk.md` | 78 de linii R-02 | idem |
| `docs/experimente/avl-exp-001/access-and-tool-feasibility.md` | 9 R-02 | instantaneu al experimentului închis |
| `src/content/arhitectura/evidence-release-pipeline-audit.md` | 161 R-02 | prag istoric |
| `src/content/lab/AVL/AVL-001_AI_Visibility_Lab_Foundation_v1.0.1.md` | 915 **R-01**; 843, 1096 R-02 | „Cum citezi: AVL-001, versiunea 1.6.0”; instanța fixată; istoricul |
| `src/content/lab/AVL/AVL-202_Cadrul-metodologic-AI-Visibility-Lab.md` | 949 **R-01**; 702, 715, 962, 971, 972 R-02 | citarea proprie; diagrama de activare, istoricul |
| `src/content/lab/AVL/AVL-203_Protocol_minim_verificare_tehnica_site.md` | 655 R-02 | istoricul |
| `src/content/lab/AVL/AVL-204_Grila_interpretare_verificare_tehnica.md` | 446 R-02 | istoricul |
| `src/content/lab/AVL/AVL-205_Fisa_entitatii.md` | 72, 127, 697, 706, 707 R-02 | dependența fixată „AVL-201 (§6.4, §7, §10.1; v1.6.0)”; deciziile închise; istoricul |
| `src/content/lab/AVL/AVL-MKT-001_protocol-delimitare-piata-eligibilitate.md` | 495 R-02 | diagrama de activare („→ v1.0.0 / Activ”) |
| `src/content/lab/articles/26.cum-alegi-furnizorul-de-servicii-seo-geo-aeo.md` | 135, 142 R-02 | fapt datat (activarea din 9 noiembrie 2026); istoricul articolului |
| `src/data/lab-content/26. cum-alegi-furnizorul-de-servicii-seo-geo-aeo.ts` | 172, 179 R-02 | idem |
| `src/data/lab-content/audit-ai-visibility.ts` | 87 R-02 | fapt datat |
| `src/data/lab-content/avl-001.ts` | 573 **R-01**; 522, 740 R-02 | citarea proprie |
| `src/data/lab-content/avl-202.ts` | 907 **R-01**; 674, 686, 950, 1004, 1010 R-02 | citarea proprie |
| `src/data/lab-content/avl-203.ts` | 619 R-02 | istoricul |
| `src/data/lab-content/avl-204.ts` | 471 R-02 | istoricul |
| `src/data/lab-content/avl-205.ts` | 180, 856, 866, 867 R-02 | istoricul și deciziile închise |
| `src/data/lab-content/avl-mkt-001.ts` | 585 R-02 | diagrama de activare |
| `src/pages/MarketDiscovery.tsx` | 1671 **R-01**; 1905, 1915 R-02 | „AVL-MKT-001 v1.0.0 e activ din 9 noiembrie 2026” (afirmație la prezent); pilotări înainte de activare; instanța fixată |
| `src/pages/MarketVerification.tsx` | 447 R-02 | fapt datat |

### A.2 ichnometria.ro (18 fișiere)

| Fișier | Linii și fel | De ce |
|---|---|---|
| `.claude/skills/verificare-tehnica-avl203/CONFORMANCE.md` | 3 R-03; 7 R-02 | ca originalul |
| `.claude/skills/verificare-tehnica-avl203/SKILL.md` | 14 R-03 | ca originalul |
| `.claude/skills/verificare-tehnica-avl203/scripts/avl203/__init__.py` | 1, 18 R-03; 9 R-02 | ca originalul |
| `.claude/skills/verificare-tehnica-avl203/scripts/avl203/diagnose.py` | 1 R-03 | ca originalul |
| `.claude/skills/verificare-tehnica-avl203/scripts/avl203_cli.py` | 168 **R-01** | C-23 |
| `docs/avl/AVL-205-v0.3.0-modificari-propuse.md` | 6 linii R-02 | propunere închisă pe 25 noiembrie 2026 |
| `docs/avl/prompt-lab-AVL-205-v0.3.0.md` | 1, 3 R-02 | prompt istoric |
| `docs/legal/backlog.md` | 15 linii R-02 | jurnal de lucru datat |
| `roadmap.md` | 25 R-02 | stare datată (12 noiembrie 2026) |
| `src/components/portal/SheetEditor.tsx` | 322 **R-02 pe înregistrare** | C-20 |
| `src/content/docs.ts` | 29 **R-01** (și celelalte intrări, Partea B) | registrul `/metoda/documentatie` |
| `src/content/entity-sheet.ts` | 36, 460, 717 R-02 | „din AVL-205 v0.3.0…”: momentul unei schimbări |
| `src/content/fisa-mapping.test.ts` | 158 R-02 | numele testului descrie schimbarea din 0.3.0 |
| `src/content/fisa-mapping.ts` | 101 R-02 | comentariu despre schimbare |
| `src/content/questionnaire.ts` | 6 R-02 | istoricul chestionarului |
| `src/content/technical-audit-orders.ts` | 41 R-03 | `AUDIT_AGENT = { protocol: "AVL-203 0.6.3", grid: "AVL-204 0.3.3", … }` |
| `src/content/technical-audit.test.ts` | 20 **R-01** | testul copiază versiunea și statutul curent; trebuie să citească din sursă |
| `src/lib/export-pdf.ts` | 157 **R-02 pe înregistrare** | C-20 |

`SheetEditor.tsx` și `export-pdf.ts` sunt numărate la R-01 în rezumat, pentru că azi afișează o valoare fixă care trebuie înlocuită. Ținta lor e însă R-02 pe înregistrare, nu citirea versiunii curente.

## Partea B — versiuni și statuturi curente pe care B-1 nu le găsește

### Tabelul 1. Tabelele de control din `.md` (C-21)

16 linii în 13 fișiere din `src/content/lab/AVL/`: `| Versiune | … |` în AVL-001, AVL-201, AVL-202, AVL-203, AVL-204, AVL-205, AVL-301, AVL-350, AVL-401, AVL-501, AVL-MKT-001 și de cinci ori în pachetul AVL-101–105 (liniile 48, 165, 295, 415, 555). Pentru AVL-001, AVL-201, AVL-501 și AVL-101–105 tabelul e azi **singura** sursă (C-09).

### Tabelul 2. Paginile web `src/data/lab-content/avl-*.ts`

| Ce | Unde | Linii |
|---|---|---|
| Versiunea în tabelul de control (`<th scope="row">Versiune</th><td>…</td>`) | 17 fișiere: `avl-001`, `avl-101`…`avl-105`, `avl-200`…`avl-205`, `avl-301`, `avl-350`, `avl-401`, `avl-501`, `avl-mkt-001` | 17 (linia 11; linia 13 în `avl-mkt-001.ts`) |
| Statutul în card („Document sursă · …”) | `avl-203.ts`, `avl-204.ts`, `avl-205.ts`, `avl-mkt-001.ts` | 4 (linia 3) |
| Versiunea curentă numită în text | `avl-205.ts:121` („Versiunea curentă, 0.3.0, este un draft pentru revizuire…”) | 1 |

### Tabelul 3. Indexuri și registre

| Ce | Unde | Linii |
|---|---|---|
| Indexul `/lab/metodologie` (statut + versiune în descriere) | `src/data/lab.ts:76`, `:81`, `:86`, `:91` | 4 |
| Registrul AVL al Ichnometria | `ichnometria.ro/src/content/docs.ts:22-30` (9 documente; versiune și statut pentru 6, lipsă pentru AVL-001, AVL-104, AVL-201, C-12) | 9 |

### Tabelul 4. Mențiuni din articole care trec drept R-02

`src/data/lab-content/22. tabula-rasa-f3-cand-internetul-incearca-sa-afle-cine-esti.ts`: citează AVL-200 v2.0.0 și AVL-201 v1.6.0 „la publicarea articolului”. Formularea e deja una R-02 corectă și servește drept model pentru marcarea explicită din E1.5.

## Cum s-a făcut clasificarea

1. Comanda B-1 din plan a dat lista celor 56 de fișiere.
2. Un script a extras din ele fiecare linie în care identificatorul AVL e urmat, la cel mult 40 de caractere, de versiunea curentă: **310 linii**.
3. Fiecare linie a fost citită și clasificată după context: o afirmație la prezent despre versiunea sau statutul de azi este R-01; un prag, o dependență fixată, un istoric, o decizie sau un instantaneu datat este R-02; o declarație a ceea ce implementează un instrument este R-03. Fișierele de cercetare (182 de linii) au fost verificate prin eșantionare: toate liniile citite sunt tabele de dependențe consultate sau instantanee datate.
4. Partea B: căutări după tiparul tabelului de control (`Versiune`), al cardului (`avl-doc-overline`), al indexului (`lead: "… v…"`) și al registrului (`version: "…"`), în ambele repo-uri.

Scripturile folosite sunt în jurnalul planului (§10); vor deveni baza scriptului `check-version-literals` din E1.6.
