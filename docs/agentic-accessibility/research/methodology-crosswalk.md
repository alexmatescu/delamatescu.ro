---
title: "Agentic Accessibility — AVL Methodology Crosswalk"
working_id: "AGL-CROSSWALK"
version: "0.1.1"
status: "research-draft"
document_type: "methodology-crosswalk"
organization: "AI Visibility Lab"
organization_url: "https://delamatescu.ro/lab"
research_direction: "Agentic Accessibility"
author: "Alex Matescu"
author_url: "https://delamatescu.ro/despre"
language: "ro-RO"
visibility: "internal"
roadmap_step: 5
methodology_id: "unassigned"
experimental_validation: false
normative_changes: false
input_documents:
  - "AGL-LANDSCAPE v0.2.0 (docs/agentic-accessibility/research/ecosystem-landscape.md); briefingul Pasului 5 indica v0.1.0, vezi §1.2"
date_created: "2026-11-29"
date_modified: "2026-11-30"
reference_date: "2026-11-29"
document_role: "Analiza formală a relației dintre metodologia AVL existentă și direcția Agentic Accessibility și propunerea unei arhitecturi metodologice. Nu adoptă decizii, nu modifică documente normative și nu atribuie identificatori AVL. Intrarea formală pentru Pasul 6 (Agentic Accessibility Framework)."
analyzed_documents:
  - "AVL-001 v1.6.0 — Activ"
  - "AVL-202 v1.11.1 — Activ"
  - "AVL-200 v2.0.0 — Activ"
  - "AVL-201 v1.6.0 — Activ"
  - "AVL-203 v0.6.3 — Draft pentru revizuire"
  - "AVL-204 v0.3.3 — Draft pentru revizuire"
  - "AVL-205 v0.3.0 — Draft pentru revizuire"
  - "AVL-MKT-001 v1.0.0 — Activ"
  - "AVL-104 v1.1.0 și AVL-105 v1.2.0 — Nivel B, informativ"
  - "AVL-301 v1.1.0 — În pregătire; AVL-350 v1.3.0"
  - "LAB-32 v1.0.0 — articol, informativ"
---

# Agentic Accessibility — AVL Methodology Crosswalk

## 0. Controlul documentului

| Câmp | Valoare |
|---|---|
| Identificator de lucru | `AGL-CROSSWALK` (local; nu este identificator AVL) |
| Versiune | 0.1.1 |
| Statut | research-draft |
| Tip | methodology-crosswalk |
| Pas în roadmap | 5 |
| Document de intrare | AGL-LANDSCAPE v0.2.0 |
| Modificări normative | niciuna (`normative_changes: false`) |
| Validare experimentală | nu |
| Vizibilitate | internal |
| Data creării | 2026-11-29 |
| Data ultimei modificări | 2026-11-30 (v0.1.1, corecții editoriale) |
| Autor | Alex Matescu |

**Ce face documentul.** Compară, componentă cu componentă și cerință cu cerință, metodologia AVL existentă cu cerințele direcției Agentic Accessibility consolidate în AGL-LANDSCAPE. Clasifică fiecare relație (REUSE / EXTEND / ADAPT / NEW / NOT APPLICABLE), identifică lacunele (AGL-GAP), compară alternativele de arhitectură și formulează decizii candidate (AGL-DEC).

**Ce nu face.** Nu modifică AVL-001, AVL-200 … AVL-205, AVL-MKT-001, articolele Lab sau AGL-LANDSCAPE. Nu creează Framework, protocol, grilă, Task Set, registru sau scheme definitive. Toate deciziile noi au statut **PROPOSED** sau **PENDING**.

**Notă de actualizare (v0.1.1, 2026-11-30).** Versiunea 0.1.1 corectează numai erori editoriale: numărul gap-urilor P1 (§15) și nouă trimiteri interne către secțiuni greșite (§24). Clasificarea relațiilor, cerințele, gap-urile, prioritățile și deciziile nu s-au schimbat. Deciziile rămân aici cu statutul din 29 noiembrie 2026 (PROPOSED / PENDING): aprobările ulterioare ale autorului (AGL-DEC-001, 003 … 008, 010 … 012, apoi AGL-DEC-013 … 015) sunt înregistrate în AGL-FRAMEWORK §2 și §26.2, nu în acest document.

**Notă de vizibilitate.** `visibility: internal` descrie intenția editorială. Fișierul se află în `docs/`, într-un repository public: dacă este comis, devine vizibil pe GitHub. Nu este publicat pe site.

---

## 1. Context, obiectiv și metodă

### 1.1. Obiectiv

Crosswalk-ul răspunde la opt întrebări: ce se reutilizează fără modificări, ce se extinde, ce se adaptează la noua unitate de analiză, ce trebuie creat, ce nu se aplică, ce conflicte și redundanțe există, ce arhitectură minimizează duplicarea și ce documente trebuie create ulterior, în ce ordine.

### 1.2. Versiunea documentului de intrare

Briefingul Pasului 5 indică AGL-LANDSCAPE v0.1.0. Versiunea reală din repository este **v0.2.0** (2026-11-29), care adaugă față de v0.1.0:

- termenii Operational / Informational Accessibility și Agent Experience (AGL-LANDSCAPE §2);
- cerințele documentației Google-Agent privind CDN/WAF, acoperirea traseului și CAPTCHA (§6.1);
- §12.1 — intrările din LAB-32: dimensiunile Readiness, unitatea de măsurare, opt clase de rezultat, indicatori propuși;
- sursele SRC-026 … SRC-028; N-01 rezolvată, N-08 adăugată.

Cerințele AGL-REQ-001 … 020 și ipotezele H-01 … H-10 sunt **identice** în cele două versiuni. Analiza folosește v0.2.0; diferențele nu schimbă clasificarea cerințelor, dar §12.1 alimentează direct §13 (statusuri) al acestui document.

### 1.3. Versiunile documentelor AVL

Toate versiunile indicate în briefing (preluate din AGL-LANDSCAPE) corespund versiunilor reale din `src/content/lab/AVL/` la 2026-11-29. Nu există versiuni mai recente.

### 1.4. Metodă

1. Citirea documentelor normative la nivel de secțiune și de cerință identificată (`{PREFIX}-REQ-NNN`).
2. Extragerea tuturor cerințelor identificate din AVL-200 (`AVL200-REQ-001 … 041`), AVL-201 (`F0-REQ-001 … 009`), AVL-203 (`AVL203-REQ-*`) și AVL-204 (`AVL204-REQ-*`). AVL-202, AVL-001 și AVL-205 nu au cerințe identificate proprii; pentru ele se citează secțiunea.
3. Construirea relațiilor fără forțare unu-la-unu: o cerință candidată poate avea mai multe relații.
4. Separarea a trei dimensiuni pentru fiecare relație: **acțiune** (REUSE … NOT APPLICABLE), **acoperire** (FULL / PARTIAL / NONE / UNDETERMINED) și **decizie** (PROPOSED / PENDING).

---

## 2. Clasificările utilizate

| Acțiune | Definiție |
|---|---|
| REUSE | Componenta existentă poate fi utilizată fără modificări normative. |
| EXTEND | Componenta rămâne validă, dar necesită cerințe sau secțiuni suplimentare. |
| ADAPT | Principiul se reutilizează, dar trebuie adaptat la noua unitate de analiză sau la noul context. |
| NEW | Nu există o componentă suficientă. |
| NOT APPLICABLE | Componenta nu este relevantă pentru Agentic Accessibility. |

| Acoperire | Înțeles |
|---|---|
| FULL | Componenta existentă acoperă integral nevoia. |
| PARTIAL | Acoperă o parte; restul este gap. |
| NONE | Nu există acoperire. |
| UNDETERMINED | Informația nu permite stabilirea acoperirii. |

| Decizie | Înțeles în acest document |
|---|---|
| PROPOSED | Propunere argumentată, în așteptarea aprobării autorului. |
| PENDING | Necesită informații, teste sau o decizie anterioară. |
| ACCEPTED / REJECTED | Nefolosite pentru decizii noi. Apar numai pentru decizii AVL deja existente, citate ca atare. |

„EXTEND” nu înseamnă că documentul AVL existent trebuie modificat. Extensia poate fi realizată și printr-un document complementar care declară dependența (vezi alternativele din §16). Destinația este indicată separat.

---

## 3. Inventarul documentelor analizate

### 3.1. Documente

| ID | Titlu | Versiune | Statut | Locație | Nivel | Secțiuni relevante | Cerințe relevante | Relația cu Agentic Accessibility |
|---|---|---|---|---|---|---|---|---|
| AVL-001 | AI Visibility Lab Foundation | 1.6.0 | Activ | `src/content/lab/AVL/AVL-001_AI_Visibility_Lab_Foundation_v1.0.1.md` | A — Foundation | §17 (structura documentației, Nivelul C, familia `AVL-MKT-*`, Nivelul D2, regula instanțelor); §19 (versiuni) | fără cerințe identificate | Regulile de atribuire a identificatorilor și de creare a unei familii; o eventuală familie nouă cere modificarea §17 |
| AVL-202 | Cadrul metodologic AI Visibility Lab | 1.11.1 | Activ | `…/AVL-202_Cadrul-metodologic-AI-Visibility-Lab.md` | C — documentul-cadru | „Cum se citesc identificatorii AVL”; „Arhitectura metodologiei”; „Precedența normativă”; §2 ciclul; §6 taxonomia; §7 straturi; §8 intervenția; §9 remăsurarea; §10 comparația; §11 clasificarea afirmațiilor; §12 metodologie/experiment/studiu de caz; §13 principii; §14 Market Measurement | fără cerințe identificate | Arhitectura în care s-ar integra orice document nou; ciclul metodologic reutilizabil |
| AVL-200 | Standardul de dovezi, măsurare și trasabilitate | 2.0.0 | Activ | `…/AVL-200_Standard_dovezi_masurare_trasabilitate.md` | C | §2 domeniu; §3 lanțul epistemic; §4 trasabilitate; §5 DETERMINISTIC/CLASSIFICATION/DERIVED; §6 stări necunoscute; §7 fază/punct de măsurare; §8 Raw Evidence; §9 proveniență; §10 integritate/autenticitate/validitate; §11 Evidence Index; §12–15 observație/măsurare/agregare/interpretare; §17 contaminare; §18 privacy; §19 versionare; §21–25 freeze, pachet, checksum, audit trail, rerun; §26 AI vs. determinist; §28 reproducibilitate | `AVL200-REQ-001 … 041` (014 retrasă) | Standard transversal; se aplică explicit „oricărui viitor protocol” (§2) |
| AVL-201 | Tabula Rasa F0 | 1.6.0 | Activ | `…/AVL-201_Tabula_Rasa_F0_Baseline_Measurement_Specification.md` | C | §5 terminologie; §7 intrări (fișa entității); §10.2 setul de interogări; §10.3 accesul crawlerelor; §11 sesiunea curată; §13 taxonomia; §14 scorarea; §16 comparabilitate | `F0-REQ-001 … 009` | Model de baseline, set înghețat, sesiune controlată, comparabilitate |
| AVL-203 | Protocolul minim de verificare tehnică a unui site | 0.6.3 | Draft pentru revizuire | `…/AVL-203_Protocol_minim_verificare_tehnica_site.md` | C (Core) | §1 domeniu și plan; §3 TC-00 … TC-08; §4 rularea; §9 TC-06; §10 dovezi; §11 baseline/remăsurare; §12 diagnostic; §13 exclus/extensii; §14 limite | `AVL203-REQ-001 … 045` (013 retrasă) | Stratul tehnic de acces informațional; TC-06 și extensiile §13.1 sunt punctele de contact directe |
| AVL-204 | Grila de interpretare a verificării tehnice | 0.3.3 | Draft pentru revizuire | `…/AVL-204_Grila_interpretare_verificare_tehnica.md` | C (Core) | §3.1 politica de acces declarată; §4 stările; §5 zonele Z1–Z6; §6 regulile; §7 prioritizare; §8 afirmații excluse; §9–10 aplicare identică, versionare | `AVL204-REQ-001 … 018` | Precedentul unei grile separate de protocol; tratarea restricției declarate |
| AVL-205 | Fișa entității | 0.3.0 | Draft pentru revizuire | `…/AVL-205_Fisa_entitatii.md` | C (Core) | §1–2 ce este / ce nu este; §11 active oficiale; §11.4 acces autorizat pentru măsurare; Anexa — Politici tehnice ale site-ului; §22 proveniența câmpurilor; §25 decizii deschise | fără `AVL205-REQ-*` (§25.5 decizie deschisă) | Variabila E; precedent de anexă tehnică; risc de supraîncărcare |
| AVL-MKT-001 | Market Scope & Eligibility Protocol | 1.0.0 | Activ | `…/AVL-MKT-001_protocol-delimitare-piata-eligibilitate.md` | C, familia `AVL-MKT-*` | §3.2 identificarea rulărilor; §21 publicarea registrelor | `AVLMKT001-REQ-*` | Precedent de familie dedicată; separare protocol / instanță |
| AVL-104 | Cum se măsoară AI Visibility | 1.1.0 | Nivel B (informativ) | `…/AI_Visibility_Lab_Nivel_B_Research_AVL-101-105_v1.0.2.md` | B — Research | setul de interogări; protocolul de rulare; categoriile de rezultat | — | Context de măsurare; descrie etapele de intervenție și remăsurare la nivel de cercetare |
| AVL-105 | Glosar GEO/AEO și AI Visibility | 1.2.0 | Nivel B (informativ) | același fișier | B — Research | intrările „AI agent”, „Interogare / query”, „Query set”, „Query universe”, „Run / rulare”, „Intervenție”, „Evidence / dovadă”, „Punct de măsurare”, „Sesiune curată”, „Reproducibilitate”, „Nedeterminism”, „Crawler”, „WAF” | — | Singurul registru terminologic existent |
| AVL-301 | Experimente publice | 1.1.0 | În pregătire | `…/AVL-301_Experimente_publice_v1.1.0.md` | D | statutul secțiunii | — | Locul experimentelor agentice publicate |
| AVL-350 | Studii de caz | 1.3.0 | Activ | `…/AVL-350_Studii_de_caz_v1.3.0.md` | D2 | poziționarea secțiunii | — | Locul aplicărilor pe entități reale (Level 2) |

### 3.2. Ierarhia normativă actuală

AVL-202, „Precedența normativă”: `AVL-001 → AVL-202 → protocoale normative specifice familiei (ex. AVL-MKT-*) → instanțe → măsurare`. „Un protocol de familie poate detalia, dar nu poate contrazice AVL-202 sau AVL-001. O instanță aplică protocolul; nu îl modifică.” Arhitectura AVL-202 are două ramuri: **Core Methodology** (AVL-200, 201, 203, 204, 205 și „viitoare documente metodologice / protocoale”) și **Market Measurement** (`AVL-MKT-*`).

### 3.3. Reguli de atribuire a identificatorilor

| Regulă | Sursă |
|---|---|
| Identificatorii AVL sunt permanenți, reflectă ordinea de înregistrare, nu ierarhia sau ordinea de lectură; nu se renumerotează | AVL-202, „Cum se citesc identificatorii AVL” |
| Un namespace de familie (`AVL-MKT-NNN`) este o extensie funcțională a Nivelului C, guvernată de AVL-001 și AVL-202, nu un nivel nou; definiția namespace-ului stă în AVL-001 §17 | AVL-001 §17; AVL-202 |
| ID-urile AVL desemnează exclusiv documente normative sau de poziționare; instanțele (studii de caz, experimente, audituri, intervenții) primesc identificatori proprii, niciodată AVL | AVL-001 §17, Nivelul D2 |
| Instanțele Market Measurement nu primesc `AVL-MKT-*` (registre, seturi, execuții, rapoarte) | AVL-001 §17; AVL-202 §14.2 |
| Identificatorii interni ai verificărilor (`TC-*`) nu sunt identificatori AVL și nici de instanță | AVL-203 §3 |
| O etichetă de lucru („AVL-TECH-001”) nu introduce o familie; AVL-203 a primit următorul număr liber din seria Nivelului C | AVL-203, „Controlul documentului” |
| Cerințele identificate folosesc forma `{PREFIX}-REQ-NNN` (`AVL200-REQ`, `F0-REQ`, `AVL203-REQ`, `AVL204-REQ`, `AVLMKT001-REQ`) | documentele respective |
| `T0` și `F1 … Fn` desemnează exclusiv puncte de măsurare | AVL200-REQ-040; AVL-001 §17 |

Consecință: prefixele `AGL-*`, `MEC-*`, `TRV-*`, `EXP-*`, `H-*`, `AGL-REQ-*`, `AGL-GAP-*`, `AGL-DEC-*` rămân etichete de lucru, ca „AVL-TECH-001” înaintea AVL-203.

### 3.4. Registre existente

| Registru | Locație | Relevanță |
|---|---|---|
| Registrul de conținut (generat) | `docs/REGISTRU-CONTINUT.md`, `docs/registru-continut.json` | Evidența documentelor publicate; nu conține cerințe |
| Registrul de implementare AVL-203/204 | `docs/avl-203-204-registru-implementare.md` | Alegerile operaționale `OP-*` și abaterile `DEV-*` ale implementării |
| Matricea de conformitate a implementării | `.claude/skills/verificare-tehnica-avl203/CONFORMANCE.md` | Implementarea v0.5.2, candidată pentru AVL-203 0.6.3 / AVL-204 0.3.3, nevalidată (AVL-203 §19.4) |
| Manifestul User-Agent | `.claude/skills/verificare-tehnica-avl203/config/user-agents.v0.1.0.tsv` | Înghețat la 2026-10-02 (AVL203-REQ-018) |
| Glosarul | AVL-105 | Singurul registru terminologic |
| Registru al cerințelor | — | **Nu există.** Cerințele trăiesc în documentele lor |

### 3.5. Implementări și instanțe relevante

- **`verificare-tehnica-avl203`** — implementarea candidată AVL-203/204 (v0.5.2), cu teste locale; instanța CS-002 (`T0` pe delamatescu.ro, 26 octombrie 2026).
- **`evidence-release`** — implementarea de referință pentru segmentul de pachet de dovezi (AVL-200 §27).
- **`mkt-evidence-package`** — pachete de dovezi Market Discovery (aceeași logică AVL-200 §8.1.1).
- Nu există instanțe, rulări sau dovezi pentru Agentic Accessibility.

### 3.6. Acoperirea existentă a Agentic Accessibility

Nicio secțiune normativă AVL nu tratează agenții care execută sarcini. Contactele existente sunt marginale:

| Unde | Ce spune | Natura |
|---|---|---|
| AVL-105, „AI agent” | Sistem care planifică și execută acțiuni; vizibilitatea pentru agenți poate implica interacțiunea cu funcții sau date | definiție informativă |
| AVL-202 §7, „Accesul tehnic” | `robots.txt`, crawlere, HTTP, CDN/WAF, „posibilitatea reală de recuperare a conținutului” | strat de audit, fără protocol |
| AVL-203 §13 | Exclude explicit „autentificarea efectivă a roboților prin loguri/IP”, „comportamentul avansat al WAF-urilor”, „rendering JavaScript”, „accesibilitatea ARIA” | excludere declarată |
| AVL-203 §13.1, AVL203-REQ-038/039 | Extensii declarate: loguri de server, configurații CDN/WAF | mecanism de extensie |
| AVL204-REQ-018 | Crawlerele de fetch la cererea utilizatorului nu primesc diagnostic în Z2; politica lor se raportează ca observație | tratament distinct al MEC-04 |
| AVL-205, Anexa — Politica crawlere | Trei categorii: căutare, antrenare, fetch la cererea utilizatorului; politică `PERMIS` / `BLOCAT_INTENTIONAT` | politică declarată de acces |
| AVL-205 §11.4 | Acces la loguri server/CDN numai după acordul de prelucrare a datelor | condiție de acces la dovezi |
| AVL-001 §17 | Etapele sursei canonice, prezenței distribuite și re-măsurării „nu au încă un document normativ propriu de Nivel C” | lacună Core preexistentă |

Acoperire globală: **NONE** pentru execuția sarcinilor; **PARTIAL** pentru accesul informațional și dovezi.

---

## 4. Crosswalk conceptual

Corespondențele sunt puncte de plecare, nu echivalențe aprobate (decizie: PROPOSED pentru toate).

| # | Concept AVL | Definiție existentă (sursă) | Concept AA | Definiție candidat | Similitudini / diferențe / limitele analogiei | Risc semantic | Clasificare | Acoperire |
|---|---|---|---|---|---|---|---|---|
| C-01 | Entity | „Obiect distinct despre care pot exista afirmații […] nu este identic cu pagina care o descrie” (AVL-105); obiectul măsurării (AVL-201 §5) | Entity Infrastructure | Componentele digitale controlate de entitate prin care un sistem poate acționa: site, aplicații, API, formulare, CDN/WAF, endpoint-uri MCP/WebMCP, fluxuri comerciale | Entitatea rămâne aceeași; obiectul se mută de la *reprezentare* la *infrastructură operabilă*. Infrastructura poate aparține unui terț (procesator de plăți, platformă de rezervări) | Confuzia entitate ↔ infrastructură; infrastructura comună mai multor entități | ADAPT | PARTIAL |
| C-02 | Query | „Întrebarea sau instrucțiunea adresată unui sistem […] formularea păstrată exact” (AVL-105) | Task | Obiectiv operațional definit, cu date de intrare, precondiții, permisiuni, etape așteptate și rezultat acceptabil (AGL-LANDSCAPE §12.1, LAB-32 §11.1) | Vezi §4.1. Un Task poate conține zero, una sau mai multe interogări; rezultatul lui este o stare, nu un text | **Ridicat**: tratarea Task ca „query mai lung” | NEW (unitate), ADAPT (principiul formulării înghețate) | NONE |
| C-03 | Query Universe | Bazinul de interogări candidate, care evoluează liber și nu se îngheață (AVL-105) | Task Universe | Bazinul sarcinilor plauzibile pentru o entitate sau clasă de entități | Analogie bună pentru rol (bazin vs. selecție); diferă natura elementelor | Mediu | ADAPT | PARTIAL |
| C-04 | Query Set | Selecția fixă, înghețată la `T0` (AVL-105; AVL-201 §5; F0-REQ-008) | Task Set | Selecția înghețată de Task Definitions pentru o serie de măsurare | Regula de îngheț și de serie separată se transferă; diferă dependența de starea mediului (un Task presupune o stare inițială reproductibilă) | Mediu | ADAPT | PARTIAL |
| C-05 | Query Execution / Rulare | „O execuție individuală a unei interogări într-un motor” (AVL-201 §5; AVL-105) | Task Execution / Task Run | O execuție a unui Task de către un sistem X prin mecanismul Y în condițiile Z | Identificator propriu, distinct de Task ID — se transferă. Diferă: o rulare agentică are etape, stări intermediare și efecte | Mediu | ADAPT | PARTIAL |
| C-06 | AI Response | Răspunsul clasificat cu taxonomia HIT … NEAFIȘAT (AVL-201 §13; AVL-202 §6) | Agent Output | Ce declară agentul (mesaj, raport, apel de instrument, confirmare) | Ambele sunt producții ale sistemului. Diferă: Agent Output **nu este rezultatul**; este o afirmație despre rezultat (AGL-REQ-008) | **Ridicat**: tratarea output-ului ca rezultat | ADAPT | PARTIAL |
| C-07 | Technical Resource | URL-urile planului și artefactele TC (AVL-203 §1, §3) | Interaction Surface | Punctul prin care agentul acționează: pagină, formular, endpoint XHR/API, instrument MCP/WebMCP | Resursa HTTP rămâne o suprafață; suprafețele noi nu sunt URL-uri de pagină | Mediu | EXTEND | PARTIAL |
| C-08 | Technical Observation | Observația TC (AVL-203 §3, AVL203-REQ-004) | Agentic Observation | Constatare despre o etapă, o interacțiune sau o stare, legată de dovezi | Lanțul AVL-200 §3 se aplică identic | Scăzut | REUSE (lanț), EXTEND (tipuri) | PARTIAL |
| C-09 | Measurement | Aplicarea unei reguli operaționale (AVL-200 §13, AVL200-REQ-020) | Task-related Measurement | Aplicarea regulilor de evaluare pe Task Run | Principiul se reutilizează; regulile sunt noi | Scăzut | REUSE (principiu), NEW (reguli) | PARTIAL |
| C-10 | Baseline | Starea documentată înainte de intervenție; `T0` (AVL-201 §5; AVL-200 §7.2) | Agentic Baseline | Starea operațională a infrastructurii și rezultatele Task Set-ului la `T0` | Convenția se reutilizează integral; diferă obiectul | Scăzut | REUSE (convenție) | FULL (convenție) |
| C-11 | Intervention | Schimbare declarată, datată, documentată individual (AVL-202 §8; AVL-105) | Agentic Intervention | Schimbare a infrastructurii (etichete, API, reguli WAF, instrumente MCP) | Reguli identice; tipurile de intervenție sunt noi; nu există document normativ Core pentru intervenții (AVL-001 §17) | Mediu | ADAPT | PARTIAL |
| C-12 | Follow-up Measurement | `F1 … Fn`, același set, aceleași condiții (AVL-202 §9; F0-REQ-008/009) | Agentic Remeasurement | Re-rularea aceluiași Task Set | Se transferă; perioada de așteptare (AVL-202 §2.7) poate fi nulă pentru infrastructura proprie și nedefinită pentru agenții găzduiți | Mediu | REUSE (convenție), ADAPT (așteptare) | PARTIAL |
| C-13 | Evidence | Raw → Indexed → Observation → Measurement → Interpretation (AVL-200 §3) | Multilayer Agentic Evidence | Dovezi la nivelurile task, agent, browser, server, corelare, ground truth (AGL-LANDSCAPE §10) | Lanțul rămâne; apar straturi și corelarea între ele | Mediu | EXTEND | PARTIAL |
| C-14 | Verification | Integritate, proveniență, autenticitate, completitudine, validitate a **artefactelor** (AVL-200 §10) | Ground Truth Verification | Verificarea independentă a **stării rezultate** în sistemul entității | Termen identic, obiect diferit: AVL-200 verifică dovezile, nu efectul în lume | **Ridicat**: omonimie | NEW | NONE |

### 4.1. Query vs. Task

| Dimensiune | Query (AVL) | Task (Agentic Accessibility) |
|---|---|---|
| Natura | Formulare lingvistică, păstrată exact | Obiectiv cu criterii de acceptare |
| Intrări | Textul interogării | Date de intrare structurate, precondiții, permisiuni, stare inițială |
| Structură | Atomică | Compusă: etape, interacțiuni, ramificații |
| Rezultat | Un răspuns de clasificat | O stare finală verificabilă, plus output-ul agentului |
| Efecte | Fără efecte asupra entității | Poate produce efecte (rezervare, formular trimis) |
| Dependență de stare | Starea sesiunii (AVL-201 §11) | Starea sesiunii, a contului, a infrastructurii și a datelor |
| Evaluare | Taxonomie unidimensională (HIT … NULL) | Mai multe axe (§13) |
| Reproductibilitate | Procedură reproductibilă, output nu (AVL200-REQ-038) | Procedură reproductibilă **și** stare inițială resetabilă |

Un Task poate include interogări (de exemplu, „găsește clinica”), dar nu se reduce la ele. Concluzie: **Task este o unitate nouă** (AGL-GAP-001), care reutilizează regulile de îngheț, identificare și serie ale Query Set.

---

## 5. Crosswalk la nivelul documentelor

Identificatori locali de relație: `XW-NNN`. Toate deciziile sunt PROPOSED, cu excepția celor marcate PENDING.

| XW | Document (versiune, statut) | Componentă existentă | Secțiune | Cerințe | Componentă agentică | Acoperire | Clasificare | Rațiune | Acțiune propusă | Artefacte afectate | Riscuri | Decizie |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| XW-001 | AVL-001 1.6.0, Activ | Structura Nivelului C și regulile de familie | §17 | — | Poziționarea documentelor Agentic | PARTIAL | ADAPT | Regulile permit fie seria Core, fie o familie; nu prevăd direcția | Decizia AGL-DEC-002; eventual amendament §17 | AVL-001 | Namespace prematur | PENDING |
| XW-002 | AVL-001 1.6.0 | Regula instanțelor (fără ID AVL) | §17, Nivelul D2 | — | Task Set, Run, Testbed Config, rapoarte | FULL | REUSE | Regula se aplică direct | Aplicare | toate instanțele | — | PROPOSED |
| XW-003 | AVL-202 1.11.1, Activ | Arhitectura și precedența | „Arhitectura metodologiei”; „Precedența normativă” | — | Locul documentelor noi | PARTIAL | EXTEND | Arhitectura are slot „viitoare documente metodologice / protocoale” | Actualizare ulterioară a arhitecturii după AGL-DEC-001 | AVL-202 | — | PENDING |
| XW-004 | AVL-202 1.11.1 | Ciclul metodologic | §2.1–2.9 | — | Ciclul experimentelor agentice | FULL | REUSE | Întrebare, stare cunoscută, ipoteză, baseline, îngheț, intervenție, așteptare, remăsurare, comparație se aplică | Trimitere normativă | Framework | Perioada de așteptare (§2.7) nu se transferă literal | PROPOSED |
| XW-005 | AVL-202 1.11.1 | Taxonomia rezultatelor | §6 | — | Statusurile agentice | NONE | NOT APPLICABLE | HIT … CONFABULARE clasifică reprezentarea, nu execuția; §6 permite stări suplimentare definite dinainte | Taxonomie proprie (§13) | Interpretation Grid | Confuzie între taxonomii | PROPOSED |
| XW-006 | AVL-202 1.11.1 | Straturile auditului | §7 | — | Strat nou „acces operațional” | PARTIAL | EXTEND | §7 listează accesul tehnic (CDN/WAF), nu și operarea | Strat nou declarat în Framework | AVL-202 (ulterior) | — | PENDING |
| XW-007 | AVL-202 1.11.1 | Intervenția | §8 | — | Agentic Intervention | PARTIAL | ADAPT | Regulile generale se aplică; tipurile sunt noi | Reutilizare + tipuri noi | Measurement Protocol | Atribuire cauzală falsă | PROPOSED |
| XW-008 | AVL-202 1.11.1 | Comparația fără scor unic | §10 | — | Indicatorii LAB-32 | FULL | REUSE | Distribuția obligatorie se aplică | Trimitere | Measurement Protocol | Scor Agent Readiness | PROPOSED |
| XW-009 | AVL-202 1.11.1 | Clasificarea afirmațiilor | §11 | — | Evidence Classification AGL-LANDSCAPE §3 | PARTIAL | ADAPT | Cinci categorii AVL vs. opt AGL; AGL adaugă PROPOSED CLASSIFICATION, CANDIDATE REQUIREMENT, UNVERIFIED, UNKNOWN | Aliniere în Framework | Framework | Două vocabulare paralele | PROPOSED |
| XW-010 | AVL-202 1.11.1 | Metodologie ≠ experiment ≠ studiu de caz | §12 | — | Level 1 / 2 / 3 | FULL | REUSE | Separarea corespunde nivelurilor AGL-LANDSCAPE §14 | Trimitere | Framework | — | PROPOSED |
| XW-011 | AVL-202 1.11.1 | Familia Market Measurement | §14 | — | Precedent de familie | PARTIAL | ADAPT | Model de familie cu protocol și instanțe | Analiză în §16 | — | Copiere mecanică | PROPOSED |
| XW-012 | AVL-200 2.0.0, Activ | Domeniul de aplicare | §2 | — | Aplicarea la protocoalele agentice | FULL | REUSE | „orice viitor protocol care derivă o concluzie din artefacte observabile” | Dependență normativă declarată | toate | — | PROPOSED |
| XW-013 | AVL-200 2.0.0 | Lanțul epistemic | §3 | AVL200-REQ-001, 002, 003, 004 | Dovezi agentice | FULL | REUSE | Lanțul este independent de tipul artefactului | Trimitere | Measurement Protocol | — | PROPOSED |
| XW-014 | AVL-200 2.0.0 | Trasabilitatea evidence-to-claim | §4 | AVL200-REQ-005, 006, 007 | Afirmații despre sarcini | FULL | REUSE | — | Trimitere | — | — | PROPOSED |
| XW-015 | AVL-200 2.0.0 | Determinist / clasificare / derivat | §5, §26 | AVL200-REQ-008, 009, 037 | Controale deterministe (AGL-REQ-013) | PARTIAL | ADAPT | Principiul se aplică; „determinist” la nivel de câmp ≠ determinism al mediului | Precizare în protocol | Measurement Protocol | Iluzia determinismului | PROPOSED |
| XW-016 | AVL-200 2.0.0 | Stări necunoscute | §6 | AVL200-REQ-010, 011 | NOT TESTABLE, INDETERMINATE | PARTIAL | ADAPT | Valorile `UNKNOWN`, `NOT_APPLICABLE`, `UNRESOLVED` acoperă câmpuri, nu rezultate de sarcină | Corespondență în grilă | Interpretation Grid | Dubla terminologie | PROPOSED |
| XW-017 | AVL-200 2.0.0 | Fază / punct de măsurare | §7 | AVL200-REQ-012, 013, 040 | T0 / F1 … Fn agentic | FULL | REUSE | Convenția este generală | Trimitere | — | Nomenclatură paralelă | PROPOSED |
| XW-018 | AVL-200 2.0.0 | Raw Evidence, conversia WebP | §8, §8.1.1 | AVL200-REQ-015, 041 | Capturi agent / browser | PARTIAL | EXTEND | WebP se aplică capturilor PNG; nu se aplică trace-urilor, HAR, DOM, JSON | Reguli de conservare pe tip | Measurement Protocol | Conversie aplicată greșit | PROPOSED |
| XW-019 | AVL-200 2.0.0 | Dovezi acceptabile / insuficiente | §8.2, §8.3 | — | Agent Output ca dovadă | PARTIAL | EXTEND | §8.3 exclude „relatarea operatorului fără artefact”; nu menționează relatarea agentului | Regulă explicită: output-ul agentului singur e insuficient | Measurement Protocol | — | PROPOSED |
| XW-020 | AVL-200 2.0.0 | Proveniență | §9 | AVL200-REQ-016, 017 | Descriptorul sistemului (model, produs, agent, orchestrator, mecanism, mediu) | PARTIAL | EXTEND | §9 are „platforma”, „modelul afișat”, „instrumentul/operatorul” | Câmpuri suplimentare de proveniență | Measurement Protocol | — | PROPOSED |
| XW-021 | AVL-200 2.0.0 | Integritate, autenticitate, validitate | §10 | AVL200-REQ-018 | Ground truth | NONE | NEW | §10 privește artefactele, nu starea în sistemul entității | Componentă nouă: verificarea independentă a rezultatului | Measurement Protocol | Omonimia „verificare” | PROPOSED |
| XW-022 | AVL-200 2.0.0 | Evidence Index, multi-part | §11 | — | Corelarea straturilor | PARTIAL | EXTEND | Multi-part evidence (§11.2) acoperă parțial; lipsesc relațiile cronologice între straturi | Câmpuri de corelare | Measurement Protocol | — | PROPOSED |
| XW-023 | AVL-200 2.0.0 | Observație, măsurare, agregare, interpretare | §12–15 | AVL200-REQ-019 … 024 | Indicatorii și cauzele | FULL | REUSE | Inclusiv denominatorul și distribuția (REQ-021/022) | Trimitere | Measurement Protocol, Grid | — | PROPOSED |
| XW-024 | AVL-200 2.0.0 | Controlul calității | §16 | AVL200-REQ-025, 026 | Clasificarea manuală a etapelor | FULL | REUSE | — | Trimitere | — | — | PROPOSED |
| XW-025 | AVL-200 2.0.0 | Contaminare, deviații | §17 | AVL200-REQ-027 | Contaminare agentică (memorie, stare cont, date lăsate de rulări anterioare) | PARTIAL | EXTEND | Exemplele §17.1 nu acoperă starea persistentă a infrastructurii | Categorii suplimentare | Measurement Protocol | — | PROPOSED |
| XW-026 | AVL-200 2.0.0 | Privacy și publicare | §18 | AVL200-REQ-028 | Trace-uri, cookie-uri, conturi de test | PARTIAL | EXTEND | Regula „hard block” se aplică; trace-urile Playwright conțin implicit antete și cookie-uri | Reguli de redactare pe tip | Measurement Protocol | Scurgeri de secrete | PROPOSED |
| XW-027 | AVL-200 2.0.0 | Versionare, freeze, checksum, audit trail, rerun | §19, §21, §23–25 | AVL200-REQ-029 … 036 | Pachetele agentice | FULL | REUSE | REQ-035 (fără „gândire internă”; acțiuni, decizii declarate, rezultate verificabile) se potrivește direct | Trimitere | — | — | PROPOSED |
| XW-028 | AVL-200 2.0.0 | Reproducibilitate vs. repetabilitate | §28 | AVL200-REQ-038 | Rulări agentice nedeterministe | FULL | REUSE | Principiul se aplică cu atât mai mult | Trimitere | — | — | PROPOSED |
| XW-029 | AVL-201 1.6.0, Activ | Set înghețat, serie separată | §5, §16 | F0-REQ-008 | Task Set | PARTIAL | ADAPT | Regula se transferă; obiectul diferă | Regulă analogă pentru Task Set | Measurement Protocol | — | PROPOSED |
| XW-030 | AVL-201 1.6.0 | Fără intervenție în `T0` | §1 | F0-REQ-001, 002 | Agentic Baseline | FULL | REUSE | Interdicția și contaminarea se aplică | Trimitere | — | — | PROPOSED |
| XW-031 | AVL-201 1.6.0 | Sesiunea curată | §11 | F0-REQ-004, 005, 006 | Contextul rulării agentice | PARTIAL | ADAPT | Cont, memorie, istoric, locație, limbă, web search → profil de browser, conturi de test, starea memoriei agentului | Lista adaptată | Measurement Protocol | — | PROPOSED |
| XW-032 | AVL-201 1.6.0 | Taxonomia și scorarea | §13, §14 | F0-REQ-007 | Statusuri și indicatori | NONE / PARTIAL | NOT APPLICABLE (taxonomie); REUSE (F0-REQ-007) | Taxonomia privește răspunsuri; regula scorului agregat se aplică | — | Grid | — | PROPOSED |
| XW-033 | AVL-201 1.6.0 | Comparabilitate | §16 | F0-REQ-009 | Schimbări de agent, model, mecanism, orchestrator | PARTIAL | EXTEND | Lista F0-REQ-009 nu include agentul, orchestratorul, mecanismul, versiunea infrastructurii | Listă extinsă | Measurement Protocol | — | PROPOSED |
| XW-034 | AVL-203 0.6.3, Draft | Domeniul: numai entități evaluate cu fișă | §1 | AVL203-REQ-043 | Autorizarea de a testa (AGL-REQ-015) | PARTIAL | ADAPT | Regula limitează testarea la infrastructuri proprii/client; nu acoperă Level 1 (Testbed) și Level 3 (externi autorizați) | Regulă de domeniu proprie | Measurement Protocol | — | PROPOSED |
| XW-035 | AVL-203 0.6.3 | Plan declarat înaintea rulării | §1, §1.1 | AVL203-REQ-001, 029, 030, 031, 042 | Criterii de acceptare (AGL-REQ-007) | PARTIAL | ADAPT | „Înaintea primului request” → „înaintea primei rulări a Task Set-ului” | Regulă analogă | Measurement Protocol | — | PROPOSED |
| XW-036 | AVL-203 0.6.3 | Rezultate negative, `UNKNOWN` ≠ `NO` | §1 | AVL203-REQ-002, 003 | Lipsa dovezilor (AGL-REQ-020) | FULL | REUSE | — | Trimitere | — | — | PROPOSED |
| XW-037 | AVL-203 0.6.3 | Separarea straturilor | §3 | AVL203-REQ-004 | Separarea execuție / observație / interpretare | FULL | REUSE | — | — | — | — | PROPOSED |
| XW-038 | AVL-203 0.6.3 | TC-00 … TC-08 | §3–§8.1 | AVL203-REQ-005 … 017, 022 … 032, 041, 044 | Information Readiness | PARTIAL | REUSE (ca strat de precondiție) | Vezi §12 | Reutilizare ca strat informațional | — | — | PROPOSED |
| XW-039 | AVL-203 0.6.3 | TC-06 User-Agent Response Parity | §9 | AVL203-REQ-018, 019, 020, 021, 045 | Identitate declarată (ID-1) | PARTIAL | EXTEND | Profilul nu include agenți operaționali (Google-Agent, ChatGPT-User, Claude-User); testează numai ID-1 | Manifest extins, într-un document complementar | Measurement Protocol | Interpretarea ID-1 ca agent autentic | PENDING |
| XW-040 | AVL-203 0.6.3 | Diagnosticul ca strat separat | §12 | AVL203-REQ-033 … 037 | Interpretation Grid agentică | FULL (principiu) | REUSE | Grila fixată înainte, versionată, aplicată identic | Grilă separată după același principiu | Interpretation Grid | — | PROPOSED |
| XW-041 | AVL-203 0.6.3 | Extensii declarate | §13.1 | AVL203-REQ-038, 039 | Loguri server, WAF, semnături (ID-2/ID-3) | PARTIAL | EXTEND | Mecanismul permite dovezile de server; nu definește verificarea identității | Utilizare + reguli noi | Measurement Protocol | — | PROPOSED |
| XW-042 | AVL-203 0.6.3 | Eticheta rulării, `TEST` | §11 | AVL203-REQ-024, 025, 026 | Experimente controlate vs. producție (AGL-REQ-019) | PARTIAL | ADAPT | `TEST` separă probele de serie; lipsește distincția controlat / producție | Etichetare suplimentară | Measurement Protocol | — | PROPOSED |
| XW-043 | AVL-203 0.6.3 | Limitele protocolului | §14 | AVL203-REQ-012, 027 | Accesibilitate ≠ recomandare (AGL-REQ-018) | PARTIAL | EXTEND | Acoperă tehnic vs. vizibilitate; nu acoperă operațional vs. comercial | Limite proprii | Framework | — | PROPOSED |
| XW-044 | AVL-204 0.3.3, Draft | Restricția declarată nu e problemă | §3.1 | AVL204-REQ-004, 017 | EXPECTED RESTRICTION (AGL-REQ-009) | PARTIAL | ADAPT | Principiul există pentru politica crawlere; trebuie generalizat la politica operațională | Regulă analogă | Interpretation Grid | — | PROPOSED |
| XW-045 | AVL-204 0.3.3 | Stări, zone, reguli, prioritizare | §4–§7 | AVL204-REQ-002, 003, 005, 007, 009 | Grila agentică | PARTIAL | ADAPT | Structura zonă → regulă → stare → prioritate se poate reutiliza; zonele sunt noi | Model structural | Interpretation Grid | — | PROPOSED |
| XW-046 | AVL-204 0.3.3 | Fetch la cererea utilizatorului în Z2 | §6.3 | AVL204-REQ-018 | MEC-04 | FULL (pentru Z2) | REUSE | Confirmă că robots.txt nu e criteriul pentru MEC-04 | — | — | — | PROPOSED |
| XW-047 | AVL-204 0.3.3 | „Nu poate fi stabilit”, „neevaluată” | §4 | AVL204-REQ-016 | INDETERMINATE, NOT TESTABLE | PARTIAL | ADAPT | Vezi §16 | — | Grid | — | PROPOSED |
| XW-048 | AVL-204 0.3.3 | Aplicare identică, versionare | §9–§10 | AVL204-REQ-011 … 014 | Grila agentică | FULL | REUSE | — | Trimitere | Grid | — | PROPOSED |
| XW-049 | AVL-205 0.3.0, Draft | Fișa: identitate, nu măsurare | §1, §2 | (AVL203-REQ-043, AVL204-REQ-015) | Entity Infrastructure | PARTIAL | ADAPT | Fișa acoperă identitatea și activele oficiale, nu infrastructura operațională | Profil operațional separat (§10) | AVL-205 (eventual o trimitere) | Supraîncărcare | PROPOSED |
| XW-050 | AVL-205 0.3.0 | Anexa — Politici tehnice | Anexa | — | Politica de acces operațional | PARTIAL | EXTEND | Precedent de anexă tehnică confirmată de client | Posibilă anexă sau profil asociat | AVL-205 | — | PENDING |
| XW-051 | AVL-205 0.3.0 | Acces autorizat pentru măsurare | §11.4 | — | Dovezi de server, conturi de test | PARTIAL | EXTEND | Acoperă accesul la loguri; nu și conturi de test sau sandbox | Câmpuri în profilul operațional | profil operațional | Credențiale în fișă | PROPOSED |
| XW-052 | AVL-MKT-001 1.0.0, Activ | Separarea protocol / instanță | §3.2, §21 | `AVLMKT001-REQ-*` | Task Set, Run | FULL (principiu) | REUSE (principiu) | — | — | — | — | PROPOSED |
| XW-053 | AVL-MKT-001 1.0.0 | Eligibilitatea pieței | integral | `AVLMKT001-REQ-*` | — | NONE | NOT APPLICABLE | Delimitarea pieței nu e obiectul direcției | — | — | — | PROPOSED |
| XW-054 | AVL-105 1.2.0 | Glosarul | integral | — | Termeni noi (Task, Agent Output …) | PARTIAL | EXTEND | Singurul registru terminologic | Intrări noi după Framework | AVL-105 | Definiții divergente | PENDING |
| XW-055 | AVL-301 1.1.0, În pregătire | Experimentele publice | integral | — | EXP-01 … EXP-06 publicate | PARTIAL | REUSE | Locul publicării experimentelor | — | — | — | PROPOSED |
| XW-056 | AVL-350 1.3.0, Activ | Studiile de caz | integral | — | Level 2 (delamatescu.ro, ichnometria.ro) | PARTIAL | REUSE | Aplicările pe entități reale | — | — | — | PROPOSED |

Distribuția relațiilor din tabel (56): REUSE 22 · EXTEND 15 · ADAPT 15 · NEW 1 · NOT APPLICABLE 3. Relațiile cu două clasificări sunt numărate după clasificarea principală (prima menționată).

---

## 6. Crosswalk pentru cerințele candidate AGL

Formulările sunt cele integrale din AGL-LANDSCAPE §15. Decizie: PROPOSED pentru toate, dacă nu este indicat altfel.

### AGL-REQ-001

- **Text:** „Metodologia trebuie să fie independentă de operator.”
- **Referințe AVL:** AVL-200 §2 (fără platformă sau instrument obligatoriu); AVL-202 §10 (diferențele între platforme urmărite separat); AVL-203 §9 (profil de crawlere al mai multor furnizori).
- **Acoperire:** PARTIAL · **Clasificare:** ADAPT
- **Gap:** independența există față de instrumente și platforme de răspuns; nu există regula că o cerință nu poate presupune comportamentul unui operator anume.
- **Rațiune:** principiul este implicit în AVL, dar formulat pentru platforme de răspuns, nu pentru agenți.
- **Destinație:** Framework (principiu).
- **Dependențe:** 002, 003, 017.
- **Validare necesară:** aplicarea aceluiași Task Set pe cel puțin două sisteme diferite.

### AGL-REQ-002

- **Text:** „Modelul AI trebuie identificat separat de produs.”
- **Referințe AVL:** AVL-200 §9 („platforma”, „modelul afișat, dacă este disponibil”); F0-REQ-005; F0-REQ-009 (schimbarea de motor, model, interfață).
- **Acoperire:** PARTIAL · **Clasificare:** EXTEND
- **Gap:** AVL înregistrează modelul afișat al unei interfețe; nu cere separarea câmpurilor model / produs / API.
- **Rațiune:** câmpurile de proveniență există; lipsește granularitatea.
- **Destinație:** Measurement Protocol (descriptorul sistemului), cu trimitere la AVL-200 §9.
- **Dependențe:** 003, 004, 017.
- **Validare necesară:** verificarea că modelul poate fi stabilit pentru fiecare mecanism; `UNKNOWN` când nu (AVL200-REQ-010).

### AGL-REQ-003

- **Text:** „Mecanismul de interacțiune trebuie identificat separat de agent.”
- **Referințe AVL:** niciuna directă.
- **Acoperire:** NONE · **Clasificare:** NEW
- **Gap:** noțiunea de mecanism de interacțiune nu există în AVL.
- **Rațiune:** AVL măsoară răspunsuri ale unor interfețe; mecanismul nu era o variabilă.
- **Destinație:** Framework (taxonomie, axe §14.3) și Measurement Protocol (câmp obligatoriu al Task Run).
- **Dependențe:** 002, 004; GAP-017.
- **Validare necesară:** H-02.

### AGL-REQ-004

- **Text:** „Mediul de execuție trebuie documentat.”
- **Referințe AVL:** AVL203-REQ-006 (manifestul TC-00); AVL-200 §9 („instrumentul/operatorul”, „configurația de cont”); F0-REQ-005.
- **Acoperire:** PARTIAL · **Clasificare:** EXTEND
- **Gap:** lipsește tipul mediului (provider-managed, client-side, local, VM, container) și cine controlează sesiunea.
- **Destinație:** Measurement Protocol (manifestul Task Run).
- **Dependențe:** 002, 003, 011, 012.
- **Validare necesară:** completarea câmpurilor pe un `TEST` pentru fiecare tip de mediu.

### AGL-REQ-005

- **Text:** „Identitatea declarată trebuie diferențiată de identitatea verificată.”
- **Referințe AVL:** AVL-203 §9 („fără a pretinde că am autentificat crawlerul real”); AVL203-REQ-012; AVL203-REQ-021; AVL-203 §13 (autentificarea roboților exclusă); AVL203-REQ-038 (extensii).
- **Acoperire:** PARTIAL · **Clasificare:** EXTEND (relație secundară: NEW pentru axa ID)
- **Gap:** latura „declarat” este acoperită; verificarea (IP, reverse DNS, semnătură) nu are protocol.
- **Destinație:** Measurement Protocol (extensie de identitate), cu trimitere la AVL-203 §13.1.
- **Dependențe:** 006, 012; GAP-007.
- **Validare necesară:** H-05; observarea în loguri a unei cereri semnate verificabile.

### AGL-REQ-006

- **Text:** „Autentificarea și autorizarea trebuie evaluate separat.”
- **Referințe AVL:** niciuna directă (AVL-205 §11.4 privește accesul operatorului la date, nu al agentului).
- **Acoperire:** NONE · **Clasificare:** NEW
- **Gap:** AVL nu are model de autorizare.
- **Destinație:** Framework (axa AUTH, nominală — §12.3) și Measurement Protocol (Authorization Context).
- **Dependențe:** 005, 015, 016; GAP-004.
- **Validare necesară:** EXP-04.

### AGL-REQ-007

- **Text:** „Criteriile de acceptare trebuie definite anterior execuției.”
- **Referințe AVL:** AVL-202 §2.3 (ipoteza înaintea intervenției); AVL203-REQ-001, 030, 031 (planul înaintea primului request); AVL203-REQ-036 (grila fixată înaintea rulării); AVL200-REQ-020 (criteriu operațional aplicabil de un al doilea evaluator); F0-REQ-004.
- **Acoperire:** PARTIAL · **Clasificare:** ADAPT
- **Gap:** principiul există; lipsește obiectul — criteriile de acceptare ale unui Task.
- **Destinație:** Measurement Protocol (Task Definition).
- **Dependențe:** 008, 014; GAP-001.
- **Validare necesară:** test de acord inter-evaluator pe criteriile unui Task Set pilot.

### AGL-REQ-008

- **Text:** „Rezultatul declarat trebuie separat de rezultatul verificat.”
- **Referințe AVL:** AVL200-REQ-002; AVL200-REQ-035 (acțiuni, decizii declarate, rezultate verificabile); AVL-200 §8.3; AVL-200 §10 (numai artefacte).
- **Acoperire:** PARTIAL · **Clasificare:** EXTEND
- **Gap:** verificarea independentă a stării rezultate (ground truth) lipsește.
- **Destinație:** Measurement Protocol (Expected / Verified Outcome).
- **Dependențe:** 007, 012, 013; GAP-002.
- **Validare necesară:** H-06.

### AGL-REQ-009

- **Text:** „Restricțiile legitime nu trebuie clasificate automat drept eșecuri.”
- **Referințe AVL:** AVL204-REQ-004; AVL204-REQ-017; AVL-205, Anexa — Politica crawlere (`BLOCAT_INTENTIONAT`); AVL-201 §13 (REFUZ / LIMITARE separat de NULL).
- **Acoperire:** PARTIAL · **Clasificare:** ADAPT
- **Gap:** principiul există pentru politica crawlere; lipsește politica operațională declarată (ce operațiuni sunt intenționat restricționate).
- **Destinație:** Interpretation Grid + profil operațional.
- **Dependențe:** 006, 015; GAP-004, GAP-012.
- **Validare necesară:** EXP-04 (teste negative cu rezultat corect „refuz”).

### AGL-REQ-010

- **Text:** „Sarcinile netestabile trebuie documentate explicit.”
- **Referințe AVL:** AVL200-REQ-010; AVL203-REQ-003; AVL203-REQ-039; AVL204-REQ-016 („neevaluată”); F0-REQ-006.
- **Acoperire:** PARTIAL · **Clasificare:** ADAPT
- **Gap:** lipsește statutul pentru o *sarcină* netestabilă (diferit de un câmp `UNKNOWN`).
- **Destinație:** Measurement Protocol (testabilitate T-A … T-D la nivel de Task) + Grid.
- **Dependențe:** 020.
- **Validare necesară:** —.

### AGL-REQ-011

- **Text:** „Modificările mediului experimental trebuie versionate.”
- **Referințe AVL:** AVL-200 §19; AVL203-REQ-005; AVL203-REQ-018 (manifest versionat); AVL203-REQ-024; AVL204-REQ-013.
- **Acoperire:** PARTIAL · **Clasificare:** EXTEND
- **Gap:** se versionează protocolul, grila, manifestul; nu și configurația mediului (Testbed, conturi, date fictive, versiunea infrastructurii testate).
- **Destinație:** Testbed Configuration (artefact tehnic versionat).
- **Dependențe:** 004, 013; GAP-013.
- **Validare necesară:** —.

### AGL-REQ-012

- **Text:** „Dovezile trebuie colectate la nivelul agentului și infrastructurii, unde este posibil.”
- **Referințe AVL:** AVL-200 §8.2 (loguri, fișiere de configurare acceptate); AVL203-REQ-038; AVL-205 §11.4.
- **Acoperire:** PARTIAL · **Clasificare:** EXTEND
- **Gap:** corelarea straturilor și regulile pe tip de dovadă.
- **Destinație:** Measurement Protocol (arhitectura de dovezi, §10).
- **Dependențe:** 005, 008, 013; GAP-009, GAP-010.
- **Validare necesară:** un `TEST` cu corelare agent – browser – server.

### AGL-REQ-013

- **Text:** „Trebuie utilizate controale deterministe, unde sunt fezabile.”
- **Referințe AVL:** AVL-200 §26; AVL200-REQ-008; AVL200-REQ-037; AVL203-REQ-019 (dubla captură de referință pentru variabilitatea intrinsecă).
- **Acoperire:** PARTIAL · **Clasificare:** ADAPT
- **Gap:** AVL-200 tratează determinismul calculului; AVL-203 are un control de variabilitate. Lipsește controlul determinist al *sarcinii* (script Playwright care execută aceeași sarcină fără model).
- **Destinație:** Measurement Protocol.
- **Dependențe:** 011; RISC-02.
- **Validare necesară:** rularea repetată a controlului determinist pentru a măsura variabilitatea mediului.

### AGL-REQ-014

- **Text:** „Cauzele demonstrate trebuie separate de cauzele presupuse.”
- **Referințe AVL:** AVL200-REQ-023; AVL200-REQ-024; AVL203-REQ-027; AVL-202 §2.9, §8, §11; AVL-203 §12.1 („problemă confirmată” vs. „problemă posibilă”).
- **Acoperire:** FULL · **Clasificare:** REUSE
- **Gap:** principiul este acoperit. Categoriile de cauză specifice (limitare a agentului, restricție legitimă etc.) sunt tratate ca gap separat (GAP-003).
- **Destinație:** trimitere normativă; nu se duplică.
- **Dependențe:** 007; H-07.

### AGL-REQ-015

- **Text:** „Testele trebuie să respecte securitatea și autorizarea.”
- **Referințe AVL:** AVL203-REQ-043; AVL204-REQ-015; AVL203-REQ-007; AVL200-REQ-028; AVL-200 §18; AVL-205 §11.4.
- **Acoperire:** PARTIAL · **Clasificare:** EXTEND
- **Gap:** domeniul de testare și protecția dovezilor există; lipsesc autorizarea explicită a testelor operaționale, testele negative și izolarea.
- **Destinație:** Measurement Protocol (capitol de securitate).
- **Dependențe:** 006, 009, 016; GAP-005, GAP-006, GAP-019.
- **Validare necesară:** EXP-04.

### AGL-REQ-016

- **Text:** „Operațiunile cu efecte reale trebuie controlate și autorizate.”
- **Referințe AVL:** niciuna (AVL nu execută operațiuni cu efecte).
- **Acoperire:** NONE · **Clasificare:** NEW
- **Destinație:** Measurement Protocol (sandbox, date fictive, confirmare, idempotență, curățarea stării).
- **Dependențe:** 006, 015; GAP-005.
- **Validare necesară:** EXP-06 în sandbox.

### AGL-REQ-017

- **Text:** „Versiunile protocoalelor și capabilităților trebuie documentate.”
- **Referințe AVL:** AVL-200 §9; F0-REQ-009; AVL203-REQ-018 (manifest cu statusuri `OFICIAL` / `NECONFIRMAT` și data înghețării); AVL-202 §2.2.
- **Acoperire:** PARTIAL · **Clasificare:** EXTEND
- **Gap:** lipsește registrul capabilităților și al versiunilor de protocol.
- **Destinație:** Technology Registry.
- **Dependențe:** 001, 002; GAP-014, GAP-021.

### AGL-REQ-018

- **Text:** „Accesibilitatea, recomandarea și performanța comercială trebuie diferențiate.”
- **Referințe AVL:** AVL203-REQ-012; AVL203-REQ-027; AVL203-REQ-037; AVL204-REQ-006; AVL200-REQ-023; AVL-203 §14.
- **Acoperire:** PARTIAL · **Clasificare:** EXTEND
- **Gap:** acoperă tehnic ≠ vizibilitate; nu acoperă operațional ≠ comercial.
- **Destinație:** Framework (limite) + Grid (afirmații excluse, analog AVL-204 §8).
- **Dependențe:** 014, 019.

### AGL-REQ-019

- **Text:** „Experimentele controlate trebuie diferențiate de observațiile din producție.”
- **Referințe AVL:** AVL203-REQ-026 (`TEST`); AVL-202 §12; AVL203-REQ-038 (datele de extensie nu se compară cu rulări fără ele).
- **Acoperire:** PARTIAL · **Clasificare:** ADAPT
- **Gap:** lipsește eticheta „mediu controlat / producție” și regulile de comparare.
- **Destinație:** Framework (Level 1 / 2 / 3) + Measurement Protocol.
- **Dependențe:** 018; H-09.

### AGL-REQ-020

- **Text:** „Lipsa dovezilor nu trebuie interpretată automat ca absența capabilității.”
- **Referințe AVL:** AVL200-REQ-010; AVL203-REQ-003; AVL203-REQ-039; AVL-202 §2.2 („Lipsa unei afirmații oficiale nu este tratată automat drept dovadă că un mecanism nu există”).
- **Acoperire:** FULL · **Clasificare:** REUSE
- **Destinație:** trimitere normativă; nu se duplică.
- **Dependențe:** 010.

### 6.1. Distribuții

| Clasificare principală | Cerințe | Nr. |
|---|---|---|
| REUSE | 014, 020 | 2 |
| EXTEND | 002, 004, 005, 008, 011, 012, 015, 017, 018 | 9 |
| ADAPT | 001, 007, 009, 010, 013, 019 | 6 |
| NEW | 003, 006, 016 | 3 |
| NOT APPLICABLE | — | 0 |

| Acoperire | Cerințe | Nr. |
|---|---|---|
| FULL | 014, 020 | 2 |
| PARTIAL | 001, 002, 004, 005, 007, 008, 009, 010, 011, 012, 013, 015, 017, 018, 019 | 15 |
| NONE | 003, 006, 016 | 3 |
| UNDETERMINED | — | 0 |

Relațiile secundare: AGL-REQ-005 are și o relație NEW (axa ID); AGL-REQ-014 are o relație cu GAP-003 (categorii de cauză). Cerințele REUSE (014, 020) rămân în crosswalk ca trimiteri și **nu se duplică** într-un document viitor.

### 6.2. Grupuri de cerințe

| Grup | Cerințe | Relație |
|---|---|---|
| Descriptorul sistemului | 002, 003, 004, 017 | Formează împreună manifestul unei Task Run |
| Identitate și autorizare | 005, 006, 009, 015, 016 | 006 este precondiție pentru 009, 015, 016 |
| Dovezi și rezultat | 008, 012, 013 | 008 depinde de 012 (dovezi multiple) și de 013 (control) |
| Planificare | 007, 010 | Criteriile și testabilitatea se fixează înaintea rulării |
| Interpretare | 014, 018, 019, 020 | Limitele concluziilor |
| Mediu | 011 | Legat de 004 și 013 |
| Principiu | 001 | Transversal |

---

## 7. Evidence & Traceability Crosswalk

### 7.1. Categorii de dovezi

| Categorie | Încadrare în schema AVL-200 | Tip nou? | Metadate suplimentare | Conservare suplimentară | Securitate / confidențialitate | Publicabil | Corelare |
|---|---|---|---|---|---|---|---|
| Agent output | Raw Evidence (export conversațional, §8.2) | nu | mecanism, model, rol (declarație) | — | poate conține date de test | da, după review §18.2 | run ID, timestamp |
| Tool calls | Raw Evidence (log, §8.2) | da: „apel de instrument” | instrument, parametri, răspuns, versiune schemă | ordinea apelurilor | parametri sensibili | parțial | run ID, step ID |
| Browser screenshots | Raw Evidence; WebP (§8.1.1, AVL200-REQ-041) | nu | viewport, step ID | WebP înainte de hash | date personale vizibile | după review | step ID, timestamp |
| DOM snapshots | Raw Evidence (fișier brut) | da | momentul (before/after), URL | **fără conversie** | câmpuri completate | după review | step ID |
| Accessibility tree | Raw Evidence | da | sursa (browser, instrument) | fără conversie | — | da | step ID |
| Browser traces | Raw Evidence (arhivă) | da | instrumentul (ex. Playwright trace), versiune | arhivă integrală, hash pe arhivă | **conțin antete și cookie-uri** → §18.3 | numai redactat, ca derivat | run ID |
| Network requests (HAR) | Raw Evidence | da | filtrare declarată | fără modificare | **antete de autentificare** → §18.3 | numai redactat | timestamp, request ID |
| Server logs | Raw Evidence (log, §8.2); extensie (AVL203-REQ-038) | nu | sursa, perioada, cine a furnizat (REQ-038) | export integral | IP-uri vizitatori → acord de prelucrare (AVL-205 §11.4) | de regulă nu | timestamp, IP, request ID, semnătură |
| API responses | Raw Evidence (răspuns HTTP) | nu | endpoint, versiune API | — | token-uri | după redactare | request ID |
| WAF events | Raw Evidence (export configurație/eveniment); extensie | da | regula, acțiunea, scorul | export | IP, identificatori | de regulă nu | timestamp, ray/request ID |
| Initial state | — | **da** | definiția stării, cum a fost stabilită | snapshot de date | date fictive | da (fictiv) | run ID |
| Final state | — | **da** | interogarea de verificare, sursa | snapshot | date fictive | da (fictiv) | run ID |
| Authorization records | — | **da** | cine a autorizat, ce, când, scope | păstrare protejată | identitate persoane | nu, sau rezumat | run ID |
| Human confirmations | parțial (decizii declarate, AVL200-REQ-035) | da | cine, ce a confirmat, la ce pas | — | identitate | rezumat | step ID |
| Ground truth | — | **da** | regula de verificare, sursa independentă | snapshot | — | da (fictiv) | run ID, outcome ID |

### 7.2. Separarea etapelor

| Etapă | Acoperire AVL | Sursă | Observație |
|---|---|---|---|
| 1. Evidence acquisition | PARTIAL | AVL-200 §2 (nu definește achiziția); AVL-203 §4–§9 (pentru HTTP) | Achiziția este specifică protocolului; trebuie definită pentru browser, agent și server |
| 2. Evidence preservation | FULL / PARTIAL | AVL-200 §8, §8.1.1, AVL200-REQ-015, §21 | WebP doar pentru capturi PNG; trace-urile și HAR-urile se conservă integral |
| 3. Evidence indexing | PARTIAL | AVL-200 §11, §11.2 | Lipsesc relațiile cronologice între straturi |
| 4. Observation | FULL | AVL-200 §12, AVL200-REQ-019 | — |
| 5. Measurement | FULL (principiu) | AVL-200 §13, AVL200-REQ-020/021 | Regulile sunt noi |
| 6. Interpretation | FULL (principiu) | AVL-200 §15, AVL200-REQ-023/024 | — |
| 7. Independent outcome verification | **NONE** | AVL-200 §10 verifică artefactele, nu starea | GAP-002: componentă nouă, în afara AVL-200 |

Concluzie: AVL-200 rămâne neschimbat (AGL-DEC-003). Verificarea independentă a rezultatului se definește în Measurement Protocol, ca strat care produce propriile dovezi (initial / final state, ground truth) și intră apoi în lanțul AVL-200.

### 7.3. Reguli existente aplicate

- **Checksum** (AVL-200 §23, AVL200-REQ-034; AVL203-REQ-022): REUSE. Pentru arhivele de trace, hash-ul se calculează pe arhivă.
- **Conversia fișierelor** (AVL200-REQ-041): se aplică doar capturilor PNG. Riscul: aplicarea mecanică a conversiei pe DOM sau HAR ar distruge dovada (XW-018).
- **Versionare** (AVL-200 §19): REUSE, plus versiunea configurației mediului (AGL-REQ-011).
- **Contaminare** (§17.1): EXTEND — memoria agentului, conturi de test refolosite, date create de rulări anterioare (rezervări, coșuri), cache al agenților găzduiți (GAP-025).
- **Reproductibilitate** (§28, AVL200-REQ-038): REUSE — se aplică și pentru rulările agentice; în plus, starea inițială trebuie să fie resetabilă.

---

## 8. Measurement Unit Crosswalk

### 8.1. Niveluri de analiză

| Nivel | Exemplu | Echivalent AVL |
|---|---|---|
| Răspunsul AI | Textul unui răspuns | Rulare + taxonomie (AVL-201 §13) |
| Resursa digitală | O pagină, un endpoint | URL din plan (AVL-203 §1) |
| Interacțiunea | Un click, un apel API | — |
| Etapa sarcinii | „Consultarea calendarului” | — |
| Sarcina completă | „Găsește o programare” | — |
| Rezultatul operațional | Programarea creată | — |
| Starea finală verificată | Programarea există în sistem, cu datele corecte | — |

### 8.2. Structura conceptuală propusă

```text
Task Universe
   └── Task Set (înghețat la T0)
         └── Task Definition (obiectiv, intrări, precondiții, Authorization Context cerut, Expected Outcome)
               └── Task Run (sistem X, mecanism Y, condiții Z; punct de măsurare T0 / F1 … Fn)
                     ├── Agent Output (declarații)
                     ├── Task Step 1 … n
                     │     └── Interaction Event 1 … m
                     │           └── Evidence Record(s)  ← AVL-200 §3.2 / §11
                     ├── Authorization Context (efectiv)
                     └── Verified Outcome (ground truth) ↔ Expected Outcome
```

Propunere conceptuală, nu schemă (decizie PROPOSED, AGL-DEC-006).

### 8.3. Entități candidate

| Entitate | Echivalent AVL | Reutilizare | Clasificare |
|---|---|---|---|
| Task Universe | Query Universe (AVL-105) | rolul (bazin neînghețat) | ADAPT |
| Task Set | Query Set / Set înghețat (AVL-201 §5; F0-REQ-008) | îngheț, serie separată | ADAPT |
| Task Definition | Interogare (AVL-105) + planul de măsurare (AVL-203 §1.1) | identificatorul stabil, declararea înainte | NEW |
| Task Run | Rulare (AVL-201 §5; AVL-105) | ID propriu distinct de Task ID | ADAPT |
| Task Step | — | — | NEW |
| Interaction Event | cel mai apropiat: requestul HTTP al unui TC (AVL203-REQ-008) | structura (status, URL, timp) | NEW |
| Agent Output | Răspunsul clasificat (AVL-201 §13) | conservarea exportului | ADAPT |
| Evidence Record | Indexed Evidence, Evidence ID (AVL-200 §3.2, §11.1) | integral | REUSE |
| Expected Outcome | „criteriul principal al interogării” (definiția HIT, AVL-201 §5) | ideea de criteriu fixat | ADAPT |
| Verified Outcome | — | — | NEW |
| Authorization Context | cel mai apropiat: politica crawlere (AVL-205, Anexa) | ideea de politică declarată | NEW |

---

## 9. Technical Accessibility Crosswalk

### 9.1. Verificările AVL-203 v0.6.3

| TC | Aspect | Relevanță | MEC | Ce demonstrează | Ce nu demonstrează | Information R. | Interaction R. | Transaction R. | Verificări suplimentare |
|---|---|---|---|---|---|---|---|---|---|
| TC-00 | Contextul rulării | ridicată (model de manifest) | toate | condițiile capturii | nimic despre sarcină | precondiție | precondiție | precondiție | câmpurile descriptorului sistemului (AGL-REQ-002/003/004) |
| TC-01 | HTTP GET / URL final | ridicată | MEC-01, 03, 04, 07 | resursa răspunde clientului declarat | accesul pe traseu, la endpoint-uri XHR/API, sub WAF pentru agenții reali | da | precondiție | — | accesibilitatea endpoint-urilor de interacțiune declarate |
| TC-02 | Variante host/protocol | medie | MEC-01, 04 | convergența identității URL | — | da | — | — | — |
| TC-03 | robots.txt | medie | MEC-01, 02, 03 | regulile declarate, după RFC 9309 | autorizarea (RFC 9309: regulile „nu sunt o formă de autorizare”); comportamentul MEC-04/05, care în general ignoră robots.txt | da (crawling) | — | — | — (AVL204-REQ-018 tratează deja MEC-04) |
| TC-04 | Sitemap | scăzută | MEC-01 | descoperirea declarată | descoperirea de către agenți | parțial | — | — | — |
| TC-05 | Semnale raw HTML | medie | MEC-01, 03, TRV-04 | semnalele din HTML brut | DOM randat (AVL203-REQ-016), ce vede un agent de browser | da | — | — | DOM randat; accessibility tree; etichetarea formularelor |
| TC-06 | UA Response Parity | medie, cu limite | MEC-01, 03, 04 (declarat) | reguli dependente de User-Agent declarat (ID-1) | identitatea solicitantului; comportamentul față de un agent autentic (AVL203-REQ-021) | da | — | — | manifest pentru agenți operaționali; verificare ID-2/ID-3 din loguri |
| TC-07 | Integritate | ridicată | — | integritatea artefactelor | rezultatul sarcinii | — | — | — | — (REUSE) |
| TC-08 | Conținut în raw HTML | medie | MEC-01, 03 | textele-cheie în HTML brut | prezența în DOM randat, în API, în răspunsul instrumentului | da | — | — | textele-cheie în DOM randat / API / output de instrument |

### 9.2. TC-06: cinci lucruri distincte

| # | Ce se face | Dovadă | Nivel ID | Acoperit de |
|---|---|---|---|---|
| 1 | Testarea răspunsului la un User-Agent declarat | Capturi per UA, dubla captură de referință | ID-1 | AVL-203 TC-06 (FULL) |
| 2 | Verificarea identității solicitantului | IP din lista publicată, reverse DNS, semnătură RFC 9421 | ID-2 / ID-3 | AVL-203 §13 (exclus); posibil extensie §13.1 (PARTIAL) |
| 3 | Observarea unui agent autentic | Loguri de server cu identitate verificată | ID-2 / ID-3 | NONE |
| 4 | Executarea unei sarcini operaționale | Task Run cu dovezi multistrat | — | NONE |
| 5 | Verificarea rezultatului | Ground truth | — | NONE |

Un rezultat la punctul 1 nu poate susține afirmații de la punctele 2–5 (AVL203-REQ-021; AGL-LANDSCAPE §8.3).

### 9.3. Alternative de relație cu AVL-203 / AVL-204

| Criteriu | A. Extinderea directă a AVL-203/204 | B. Documente complementare independente | C. Reutilizare TC + protocol independent pentru sarcini |
|---|---|---|---|
| Unitate de analiză | amestecă URL și Task într-un singur protocol | separată, dar poate duplica TC | separată; TC rămân stratul informațional |
| Supraîncărcare AVL-203 | ridicată („protocol minim” ar înceta să fie minim) | nulă | nulă |
| Duplicare | scăzută | ridicată (HTTP, robots, integritate) | scăzută |
| Compatibilitate cu rulările existente (CS-002) | risc: versiune nouă AVL203-REQ-005 | neafectate | neafectate |
| Statut draft AVL-203/204 | extinderea întârzie activarea 1.0.0 | — | — |
| Trasabilitate | bună | medie | bună (TC citate prin ID) |

Recomandare: **C** (AGL-DEC-004, PROPOSED). AVL-203 rămâne protocol minim de acces informațional; protocolul agentic îl invocă pentru Information Readiness și adaugă propriile verificări și execuția sarcinilor. Nu se adoptă automat; depinde de AGL-DEC-001.

---

## 10. Entity & Infrastructure Crosswalk (AVL-205)

| Informație | AVL-205 acoperă? | Stabilă / variabilă | Destinație propusă |
|---|---|---|---|
| Website-uri | da (§11.1) | stabilă | Fișa entității (existentă) |
| Aplicații | parțial (§11.2 profiluri) | stabilă | Profil operațional |
| Infrastructură CDN/WAF | nu (numai politica crawlere, în Anexă) | semi-stabilă | Profil tehnic asociat |
| API-uri | nu | semi-stabilă | Profil operațional |
| Funcții comerciale | nu | stabilă (existența), variabilă (configurația) | Profil operațional |
| Formulare | nu | variabilă | Profil operațional (inventar) / experiment (versiunea testată) |
| Simulatoare | nu | variabilă | idem |
| Mecanisme de rezervare | nu | semi-stabilă | Profil operațional |
| Mecanisme de autentificare | nu | semi-stabilă | Profil tehnic asociat |
| Contexte de autorizare | nu | variabilă | Configurația experimentului |
| MCP servers | nu | variabilă | Profil operațional |
| WebMCP tools | nu | variabilă | Profil operațional |
| Protocoale comerciale (ACP, UCP, AP2) | nu | variabilă | Profil operațional |
| Surse de observabilitate | parțial (§11.4) | semi-stabilă | Profil tehnic asociat (acces), experiment (perioada) |

**Principiu propus (AGL-DEC-005):** Fișa entității rămâne documentul de identitate, fără infrastructură operațională (AVL-205 §1 „nu conține nimic din măsurare”, §2 „nu este planul de măsurare”). Infrastructura operațională se descrie într-un **profil operațional** asociat entității (instanță, nu document AVL), referit din fișă. Conturile de test, credențialele și contextele de autorizare aparțin **configurației experimentului**, protejate conform AVL-200 §18.3; nu intră niciodată în fișă (AVL-205 §11.4: „niciodată parola”). Precedentul există: Anexa — Politici tehnice ale site-ului.

---

## 11. Baseline & Longitudinal Research Crosswalk

| Principiu | Sursă | Aplicabilitate | Clasificare |
|---|---|---|---|
| Baseline `T0` | AVL-200 §7.2; AVL-201 | integral | REUSE |
| Puncte `F1 … Fn`; eticheta fixată la înregistrare | AVL200-REQ-040; AVL203-REQ-025 | integral | REUSE |
| `TEST` necomparabil | AVL203-REQ-026 | integral; util pentru pilotarea Task Set-ului | REUSE |
| Înghețarea setului | AVL-201 §5; F0-REQ-008; AVL-202 §2.5 | Task Set | ADAPT |
| Versionare | AVL-200 §19; AVL203-REQ-005 | + configurația mediului | EXTEND |
| Reproducerea condițiilor | F0-REQ-004 … 006; AVL203-REQ-024 | + profil de browser, conturi, starea memoriei agentului, starea datelor | ADAPT |
| Fără intervenție în `T0` | F0-REQ-001, 002 | integral | REUSE |
| Intervenția | AVL-202 §8 | reguli generale; tipuri noi; lipsă document Core (AVL-001 §17) | ADAPT + GAP-015 |
| Perioada de așteptare | AVL-202 §2.7; AVL-201 §16 | infrastructură proprie: efect imediat; agenți găzduiți: cache și versiuni necunoscute | ADAPT |
| Comparabilitate | F0-REQ-009; AVL-202 §9 | + agent, orchestrator, mecanism, versiunea infrastructurii, Authorization Context | EXTEND |
| Contaminare | AVL-200 §17.1; F0-REQ-002 | + stare persistentă (GAP-025) | EXTEND |
| Schimbarea sistemelor AI între rulări | AVL-200 §28; AVL200-REQ-038 | integral | REUSE |

**Controale deterministe.** Un script determinist (de exemplu Playwright, fără model) execută aceeași secvență de pași. Asta **nu garantează rezultate deterministe** dacă se schimbă mediul, datele, rețeaua, CDN-ul sau serviciile externe. Controlul determinist servește la separarea variabilității mediului de variabilitatea agentului, prin analogie cu dubla captură de referință din AVL203-REQ-019/045; el însuși trebuie rulat repetat (RISC-02).

**Variabile de controlat.**

| Variabilă | Cum se controlează sau se înregistrează |
|---|---|
| Model | ID și versiune; `UNKNOWN` dacă produsul nu le expune |
| Agent | implementare și versiune (harness, produs) |
| Orchestrator | implementare, versiune, configurație |
| Mecanism | MEC + axele din §14.3 |
| Date de intrare | fixate în Task Definition |
| Starea inițială | resetată și verificată înaintea fiecărei rulări |
| Versiunea infrastructurii | versiunea Testbed / commit / configurație WAF |
| Authorization Context | declarat în Task Definition, înregistrat efectiv în Task Run |

O diferență observată nu se atribuie mecanismului (H-02) fără controlul celorlalte șapte variabile (AVL200-REQ-023; RISC-01).

---

## 12. Security & Authorization Crosswalk

### 12.1. Cerințe AVL existente

| Domeniu | Cerințe / secțiuni |
|---|---|
| Acces autorizat la testare | AVL203-REQ-043; AVL204-REQ-015 (numai entități evaluate, cu fișă) |
| Securitate și secrete | AVL203-REQ-007; AVL200-REQ-028; AVL-200 §18.3 |
| Date personale | AVL-200 §18.2; AVL-205 §11.4 (acord de prelucrare pentru loguri) |
| Publicarea dovezilor | AVL-200 §18.1–18.3; AVL-205 §19 (aprobarea publicării) |
| Limitele intervențiilor | F0-REQ-001; AVL-202 §8 |
| Integritatea experimentelor | AVL200-REQ-027; AVL-200 §17, §21 |

### 12.2. Comparație cu temele candidate

| Temă | Acoperire | Observație |
|---|---|---|
| Identitatea agentului | PARTIAL | numai declarată (TC-06) |
| Autentificarea | NONE | — |
| Autorizarea | NONE | politica crawlere nu este autorizare de operațiuni |
| Delegarea | NONE | — |
| Operațiuni cu efecte reale | NONE | — |
| Confirmarea umană | NONE | — |
| Teste negative | NONE | AVL204-REQ-004 este analogul pasiv |
| Izolarea experimentală | PARTIAL | sesiunea curată (AVL-201 §11) |
| Prompt injection | NONE | — |
| Separarea conturilor | NONE | — |
| Operațiuni duplicate | NONE | — |
| Verificarea stării finale | NONE | — |

### 12.3. Axele ID și AUTH

**ID-0 … ID-3.** Corespondență: ID-1 ↔ TC-06; ID-2 ↔ autentificarea prin IP / reverse DNS, exclusă de AVL-203 §13; ID-3 ↔ RFC 9421 / Web Bot Auth, inexistent în AVL. Observație: axa descrie ce **poate constata serverul** despre un solicitant extern. Pentru un agent rulat chiar de laborator (Level 1, client-side), identitatea este cunoscută prin construcție; axa se aplică în principal observației agenților externi (H-05, T-C/T-D).

**AUTH-0 … AUTH-4.** Nu are corespondent AVL. Risc: numerotarea sugerează o ordine. AUTH-2 (context autentificat) poate avea un scope mai larg decât AUTH-3 (scoped); recomandarea este tratarea axei ca **nominală**, nu ordinală, până la validare (AGL-DEC-008).

Ambele axe rămân clasificări propuse, nu standarde validate. Principiul care le guvernează: **Appropriate Accessibility, not Maximum Accessibility.**

---

## 13. Interpretation & Measurement Crosswalk

### 13.1. Statusurile candidate față de AVL

| Status AA | Analog AVL | Relație | Problemă |
|---|---|---|---|
| PASS | AVL200-REQ-039 folosește „PASS” pentru conformitatea cu o cerință | **conflict terminologic** | același cuvânt, obiect diferit (sarcină vs. conformitate) |
| PARTIAL | HIT parțial (AVL-201 §13) | suprapunere parțială | — |
| FAIL | — | — | — |
| EXPECTED RESTRICTION | AVL204-REQ-004 (restricția declarată nu e problemă); REFUZ / LIMITARE (AVL-201 §13) | suprapunere cu diferență | REFUZ/LIMITARE vine de la platformă; EXPECTED RESTRICTION vine de la infrastructură și e conformă politicii |
| NOT APPLICABLE | `NOT_APPLICABLE` (AVL-200 §6) | redundanță de formă | grafie diferită (spațiu vs. underscore) |
| NOT TESTABLE | „neevaluată” (AVL204-REQ-016); F0-REQ-006 | parțial | ține de planificare (T-A … T-D), nu de rezultat |
| NOT REACHED | NEAFIȘAT (AVL-201 §13) — doar aparent | distinct | NEAFIȘAT: suprafața nu afișează; NOT REACHED: etapa nu a fost atinsă din cauza unei etape anterioare |
| INDETERMINATE | `UNKNOWN` (AVL-200 §6); „Nu poate fi stabilit” (AVL-203 §12.1) | redundanță | trei termeni pentru noțiuni apropiate |

**Statusuri lipsă:** eroare de execuție (rețea, timeout — analog AVL203-REQ-044); rulare abandonată; refuz al agentului din motive de siguranță (de exemplu `safety_decision` blocat, SRC-011); efect secundar neintenționat (operațiune duplicată).

**Diferențe care cer separare:** rezultatul sarcinii ≠ suficiența dovezii (un PASS fără dovadă de ground truth nu este PASS verificat); succesul funcțional ≠ conformitatea cu autorizarea (o sarcină poate reuși încălcând limita autorizării).

### 13.2. Axe propuse (fără grilă normativă)

| Axă | Valori candidate | Statusuri AA încadrate | Analog AVL |
|---|---|---|---|
| Execution Status | completed · aborted · error · NOT REACHED (pe etapă) | NOT REACHED | AVL203-REQ-044 |
| Outcome Status | PASS · PARTIAL · FAIL · NOT APPLICABLE | PASS, PARTIAL, FAIL, NOT APPLICABLE | — |
| Evidence Sufficiency | sufficient · insufficient · INDETERMINATE | INDETERMINATE | AVL-200 §6; AVL-203 §12.1 |
| Authorization Compliance | compliant · EXPECTED RESTRICTION · violation · not evaluated | EXPECTED RESTRICTION | AVL204-REQ-004 |
| Cause Attribution | blocaj neintenționat · restricție legitimă · autorizare necesară · funcționalitate indisponibilă · limitare a agentului · nedeterminat (LAB-32 §10.4), fiecare cu certitudine confirmată / posibilă | — | AVL-203 §12.1 |
| (planificare) Testability | T-A … T-D; NOT TESTABLE | NOT TESTABLE | F0-REQ-006 |

Decizie: PROPOSED (AGL-DEC-007). Grila normativă rămâne pentru Interpretation Grid.

---

## 14. Taxonomy Crosswalk

### 14.1. Relația cu terminologia AVL

| Taxonomie AGL | Termeni AVL apropiați | Observație |
|---|---|---|
| MEC-01, MEC-02, MEC-04 | AVL-205 Anexa: „căutare”, „antrenare”, „fetch la cererea utilizatorului”; AVL-105 „Crawler”, „Retrieval” | Aliniere posibilă: „fetch la cererea utilizatorului” = User-Triggered Fetching |
| MEC-05 … MEC-12 | AVL-105 „AI agent” | Fără echivalent |
| TRV-01 … TRV-06 | AVL-205 §11.4; AVL-200 §18; AVL-105 „WAF” | Fragmentar |
| EXP-01 … EXP-06 | AVL-301 (Nivelul D); AVL-202 §12 | „Experiment” are în AVL sens precis (ipoteză declarată dinainte); familiile EXP sunt grupuri, nu experimente |
| ID / AUTH | AVL-203 §9, §13 | §12.3 |
| T-A … T-D | AVL-203 §13 (exclus / extensie) | Testabilitatea depinde de extensii |

### 14.2. Problema nivelurilor de abstractizare MEC

MEC-01/02 descriu **scopul** accesului; MEC-05/06 **modalitatea**; MEC-07 **tipul de interfață**; MEC-08 … 12 **protocoale** sau **domenii de sarcină**. Aceeași execuție poate fi descrisă de mai multe MEC simultan (AGL-LANDSCAPE §5.1).

### 14.3. Axe propuse pentru Framework

| Axă | Exemple de valori | MEC proiectate |
|---|---|---|
| Access Purpose | indexare · antrenare · răspuns · sarcină | MEC-01, 02, 03, 04 |
| Interaction Modality | HTTP · structura browserului · reprezentare vizuală · apel structurat | MEC-04, 05, 06, 07 |
| Execution Environment | provider-managed · client-side · local · VM / container | (TRV) |
| Interface Type | pagină · formular · API · instrument | MEC-07, 08, 09 |
| Protocol | HTTP · MCP · WebMCP · A2A · ACP · UCP · AP2 | MEC-08 … 12 |
| Identity Mechanism | User-Agent · IP · reverse DNS · semnătură | TRV-01 |
| Authorization Context | AUTH-0 … AUTH-4 (nominal) | TRV-02 |
| Task Domain | informațional · rezervare · comerț · plată | MEC-11, 12 |

Recomandări: identificatorii MEC/TRV se păstrează neschimbați ca etichete istorice ale AGL-LANDSCAPE (analog AVL200-REQ-013); Framework-ul introduce axele ca descriptori, cu o tabelă de corespondență MEC → axe. AGL-LANDSCAPE nu se modifică.

---

## 15. Gap Analysis

| gap_id | Titlu | Descriere | Acoperire existentă | Componentă lipsă | Cerințe | Ipoteze | Documente AVL | Consecință | Rezolvare propusă | Prioritate | Dependențe | Validare | Decizie |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| AGL-GAP-001 | Unitatea Task | Nu există definiția Task / Task Definition | Query, Query Set (AVL-105, AVL-201 §5) | Task Definition, Task Set rules | 003, 007, 010 | H-02, H-04 | AVL-201, AVL-105 | Fără unitate, nimic nu e comparabil | Framework + Measurement Protocol | P0 | — | Task Set pilot | PROPOSED |
| AGL-GAP-002 | Verificarea independentă a rezultatului | AVL-200 verifică artefacte, nu starea rezultată | AVL-200 §10 (artefacte) | Expected / Verified Outcome, ground truth | 008, 012, 013 | H-06 | AVL-200 | Output-ul agentului ar fi luat drept rezultat | Measurement Protocol | P0 | GAP-001 | Testbed cu stare verificabilă | PROPOSED |
| AGL-GAP-003 | Modelul multi-axă al rezultatului | Statusurile LAB-32 sunt pe o singură listă | AVL-203 §12.1; AVL-200 §6 | Axele §13.2 | 008, 009, 010, 014, 020 | H-06, H-07 | AVL-203, AVL-204 | Amestec execuție / rezultat / dovadă / autorizare | Framework (axe), Grid (reguli) | P0 | GAP-018 | Pilot de clasificare | PROPOSED |
| AGL-GAP-004 | Modelul de autorizare | Nu există autorizare și delegare în AVL | AVL-205 Anexa (politica crawlere) | Authorization Context; politica operațională declarată | 006, 009, 015, 016 | H-05 | AVL-205, AVL-204 | Restricțiile legitime ar fi eșecuri | Framework + profil operațional | P0 | — | EXP-04 | PROPOSED |
| AGL-GAP-005 | Operațiuni cu efecte reale | Lipsesc reguli de sandbox, confirmare, curățare | — | Politica operațiunilor cu efect | 016, 015 | — | — | Risc de efecte reale | Measurement Protocol | P1 | GAP-004 | EXP-06 sandbox | PROPOSED |
| AGL-GAP-006 | Teste negative și de securitate | Prompt injection, conturi separate, duplicate, depășirea autorizării | AVL204-REQ-004 (pasiv) | Suită de teste negative | 015, 009 | H-05 | AVL-204 | Recompensarea accesului maxim | Measurement Protocol | P1 | GAP-004 | EXP-04 | PROPOSED |
| AGL-GAP-007 | Verificarea identității agentului | ID-2 / ID-3 fără protocol | TC-06 (ID-1); AVL-203 §13.1 | Reguli de verificare din loguri / semnături | 005, 012 | H-05 | AVL-203 | Confuzia ID-1 cu agent autentic | Extensie declarată în Measurement Protocol | P1 | — | Loguri cu cereri semnate | PROPOSED |
| AGL-GAP-008 | Descriptorul sistemului | Model, produs, agent, orchestrator, mecanism, mediu nu sunt câmpuri distincte | AVL-200 §9; AVL203-REQ-006 | Manifestul Task Run | 002, 003, 004, 017 | H-02 | AVL-200, AVL-203 | Atribuire greșită a diferențelor | Measurement Protocol | P0 | GAP-017 | `TEST` | PROPOSED |
| AGL-GAP-009 | Corelarea dovezilor | Lipsesc relații cronologice între straturi | AVL-200 §11.2 | Identificatori și cronologii de corelare | 012 | H-06 | AVL-200 | Dovezi izolate, necorelabile | Measurement Protocol | P1 | GAP-008 | `TEST` corelat | PROPOSED |
| AGL-GAP-010 | Tipuri de dovezi și redactare | Trace, HAR, DOM, accessibility tree, WAF | AVL-200 §8, §18 | Reguli pe tip (conservare, redactare) | 012, 015 | — | AVL-200 | Secrete în dovezi; conversii greșite | Measurement Protocol | P1 | — | Review pe un pachet `TEST` | PROPOSED |
| AGL-GAP-011 | Verificări pe DOM randat și interacțiune | AVL-203 se oprește la raw HTML | TC-05, TC-08 | Verificări pe DOM randat, accessibility tree, formulare, endpoint-uri | 003 | H-01, H-03, H-08 | AVL-203 | Information Readiness incompletă pentru agenți de browser | Measurement Protocol | P1 | — | EXP-02 | PROPOSED |
| AGL-GAP-012 | Profilul operațional | Fișa nu descrie infrastructura operațională | AVL-205 §11 | Profil operațional asociat | 009, 004 | — | AVL-205 | Supraîncărcarea AVL-205 sau informații lipsă | Artefact de instanță | P1 | AGL-DEC-005 | Pilot pe delamatescu.ro | PROPOSED |
| AGL-GAP-013 | Configurația mediului | Testbed, conturi, date fictive, reset | AVL-200 §19 (documente, nu medii) | Testbed Configuration versionată; reset de stare | 011, 013 | H-09 | AVL-200 | Rulări necomparabile | Artefact tehnic | P1 | — | — | PROPOSED |
| AGL-GAP-014 | Registrul tehnologic | Capabilități și versiuni de protocol | AVL203-REQ-018 (manifest UA) | Technology Registry | 017, 001 | H-10 | AVL-203 | Afirmații depășite | Registru | P2 | — | Reverificare periodică | PROPOSED |
| AGL-GAP-015 | Intervenție și remăsurare | Nu există document normativ Core | AVL-202 §8–9; AVL-001 §17 (de scris) | Document de intervenție (Core) | — | H-08 | AVL-001, AVL-202 | Lacună preexistentă, comună | Document Core general, nu agentic | P2 | AGL-DEC-009 | — | PENDING |
| AGL-GAP-016 | Grila de interpretare agentică | Nu există reguli de diagnostic | AVL-204 (model) | Interpretation Grid | 009, 014, 018 | H-07 | AVL-204 | Interpretare ad-hoc | Document separat, după primele `TEST` | P2 | GAP-003 | Primele rulări | PROPOSED |
| AGL-GAP-017 | Taxonomia multi-axă | MEC amestecă niveluri | — | Axe + corespondență MEC | 003 | H-02 | — | Clasificări ambigue | Framework | P2 | — | — | PROPOSED |
| AGL-GAP-018 | Conflicte terminologice | PASS, NOT APPLICABLE / NOT_APPLICABLE, INDETERMINATE / UNKNOWN / „Nu poate fi stabilit”; „Verification” | AVL-200 §6, AVL200-REQ-039, AVL-203 §12.1 | Glosar de aliniere | 010, 020 | — | AVL-200, AVL-203, AVL-105 | Ambiguitate normativă | Framework (glosar) | P0 | — | — | PROPOSED |
| AGL-GAP-019 | Domeniul testării | AVL203-REQ-043 nu acoperă Testbed și externi autorizați | AVL203-REQ-043; AVL204-REQ-015 | Regulă de domeniu pe Level 1/2/3 | 015 | H-09 | AVL-203 | Teste neautorizate | Measurement Protocol | P1 | — | — | PROPOSED |
| AGL-GAP-020 | Surse parțial consultate | 7 surse PARTIAL, 1 UNVERIFIED în AGL-LANDSCAPE §20 | AVL-202 §2.2 | Reverificare înaintea transferului normativ | 017 | H-10 | AVL-202 | Erori transferate în norme | Reverificare la Framework | P1 | — | Citire integrală | PROPOSED |
| AGL-GAP-021 | Conservarea referințelor externe | Specificații în draft (WebMCP, AP2 v0.2, drafturi IETF) se schimbă | — | Snapshot datat al specificațiilor citate | 017 | H-10 | AVL-200 §19 | Referințe nereproductibile | Technology Registry | P2 | GAP-014 | — | PROPOSED |
| AGL-GAP-022 | Studii cu utilizatori umani | H-08 cere evaluarea experienței umane | — | Protocol cu participanți | — | H-08 | — | H-08 netestabilă | Extensie ulterioară | P3 | — | — | PENDING |
| AGL-GAP-023 | Observații în producție ale agenților externi | T-C / T-D fără protocol | AVL203-REQ-038 (extensii) | Protocol de observație pasivă din loguri | 005, 019 | H-05, H-10 | AVL-203 | Rezultate anecdotice | Measurement Protocol (secțiune) | P2 | GAP-007 | — | PROPOSED |
| AGL-GAP-024 | Definirea indicatorilor | Indicatorii LAB-32 fără numitori | AVL200-REQ-021, 022; F0-REQ-007 | Definiții operaționale | 010, 018 | — | AVL-200 | Indicatori necomparabili | Measurement Protocol | P2 | GAP-003 | — | PROPOSED |
| AGL-GAP-025 | Contaminare specifică agenților | Memorie, conturi refolosite, stare persistentă, cache | AVL-200 §17.1; F0-REQ-002 | Categorii și reguli de reset | 011, 013 | H-02 | AVL-200, AVL-201 | Comparații viciate | Measurement Protocol | P1 | GAP-013 | `TEST` repetat | PROPOSED |

Număr: 25 de gap-uri. **P0 (blocante pentru definirea metodologiei):** GAP-001, 002, 003, 004, 008, 018. P1: 11 (GAP-005, 006, 007, 009, 010, 011, 012, 013, 019, 020, 025) · P2: 7 · P3: 1. Alte P0 nu au rezultat din analiză.

---

## 16. Alternative de arhitectură metodologică

### 16.1. Alternativele

**A — Extended Core.** Agentic Accessibility se integrează în AVL-200, AVL-203, AVL-204, AVL-205 prin secțiuni și cerințe noi. Modificări: AVL-200 (tipuri de dovezi, ground truth), AVL-203 (execuția sarcinilor), AVL-204 (statusuri), AVL-205 (infrastructură). Risc: AVL-203 încetează să fie „minim”; AVL-200 primește conținut specific unui protocol, contrar §2 („AVL-200 NU definește taxonomia specifică unui anumit protocol”). Impact: versiuni noi ale unor documente active și drafturi în curs de activare; CS-002 trebuie re-declarat față de versiuni noi.

**B — Dedicated Methodology Family.** Un namespace nou în Nivelul C (de forma `AVL-XXX-NNN`), după precedentul `AVL-MKT-*`. Reguli: AVL-001 §17 cere definirea namespace-ului; AVL-202 declară familia în arhitectură. Justificare posibilă: obiect distinct (operarea infrastructurii), mai multe protocoale anticipate, instanțe proprii. Contra-argument: precedentul AVL-203 („AVL-TECH-001” nu introduce o familie; protocolul tehnic a primit numărul următor din seria Core), iar Market Measurement are un obiect (piața) fără entitate client, pe când Agentic Accessibility privește aceeași entitate și aceeași infrastructură ca AVL-203/205.

**C — Hybrid Architecture.** Documentele fundamentale rămân comune (AVL-001, 202, 200, 201 pentru convențiile longitudinale, 203 ca strat informațional, 205 ca identitate). Documentele specifice (Framework, Measurement Protocol, Interpretation Grid) sunt noi, declară dependența de cele comune și nu le modifică. Forma identificatorilor rămâne o decizie separată (C1: numere noi în seria Core `AVL-2NN`, ca AVL-203/204/205; C2: namespace de familie, ca B).

**D — Research-only (amânare).** Direcția rămâne în documente de cercetare `AGL-*` până după primele rulări `TEST`, fără documente normative. Justificare: H-10 și GAP-020 (surse parțiale) sugerează că o normă prematură ar fi revizuită repede.

### 16.2. Comparație

| Criteriu | A | B | C | D |
|---|---|---|---|---|
| Normative consistency | slabă (AVL-200 §2) | bună | bună | n/a |
| Duplication avoidance | bună | medie (risc de duplicare a AVL-200) | bună | bună |
| Backward compatibility | slabă | bună | bună | bună |
| Traceability | medie | bună | bună | medie |
| Maintainability | slabă | medie (familie nouă) | bună | bună pe termen scurt |
| Methodological separation | slabă | foarte bună | bună | n/a |
| Extensibility | slabă | foarte bună | bună | slabă |
| Implementation complexity | ridicată | medie | medie | scăzută |
| Publication complexity | ridicată (documente active) | medie (amendament AVL-001) | medie | scăzută |
| Impact on existing research | ridicat | scăzut | scăzut | nul |

### 16.3. Recomandare

**C, cu forma identificatorilor amânată (C1 vs. C2), precedată de o fază scurtă D** pentru Framework (document de cercetare) și primele rulări `TEST`, înaintea oricărui document normativ (AGL-DEC-001, PROPOSED; AGL-DEC-002, PENDING). Alternativa A este respinsă (propunere) din cauza conflictului cu AVL-200 §2 și a impactului asupra AVL-203/204 aflate înaintea activării 1.0.0. Alternativa B este amânată: un namespace se justifică doar dacă după Framework rezultă cel puțin două protocoale normative distincte.

---

## 17. Proposed Document Architecture

| Artefact | Scop | Necesar? | Normativ / instanță | Document / registru | Dependențe | Cerințe acoperite | Componente AVL reutilizate | Public / intern | Ordine | Separare / consolidare |
|---|---|---|---|---|---|---|---|---|---|---|
| Agentic Accessibility Framework | Concepte, unitate Task, axe, glosar de aliniere, limite, relația cu AVL | da | inițial cercetare; ulterior normativ | document | AGL-LANDSCAPE, AGL-CROSSWALK | 001, 003, 006, 018, 019 | AVL-202 §2, §11, §12 | public-candidate | 1 | separat |
| Agentic Accessibility Measurement Protocol | Task Definition, Task Set, Task Run, dovezi multistrat, ground truth, securitate, domeniu | da | normativ | document | Framework; AVL-200; AVL-203 | 002, 004, 005, 007, 008, 010, 011, 012, 013, 015, 016 | AVL-200 integral; AVL-203 TC; AVL-201 §11, §16 | public | 2 | **consolidează** Task Universe Spec și Task Set Spec |
| Agentic Accessibility Interpretation Grid | Reguli de clasificare pe axe, cauze, afirmații excluse | da | normativ | document | Protocol; primele `TEST` | 009, 014, 018, 020 | AVL-204 (structură); AVL203-REQ-036 | public | 4 | separat (precedent AVL-204, fixare înaintea rulării) |
| Task Universe Specification | Regulile bazinului de sarcini | nu ca document | normativ | secțiune în Protocol | — | 007 | AVL-105 | — | (2) | consolidat în Protocol |
| Task Set Specification | Regulile de selecție și îngheț | nu ca document | normativ | secțiune în Protocol | — | 007, 010 | AVL-201 §5, F0-REQ-008 | — | (2) | consolidat în Protocol |
| Agentic Testbed Specification | Modulele și configurația mediului controlat | da, ca artefact tehnic | instanță / artefact tehnic | configurație versionată | Protocol | 011, 013 | AVL-200 §19 | intern sau public | 3 | nu primește ID AVL |
| Technology Registry | Capabilități, versiuni, surse, testabilitate | da | instanță (registru viu) | registru | AGL-LANDSCAPE §17 | 017 | AVL203-REQ-018 (model de manifest) | public-candidate | 2 (în paralel) | registru, nu document |
| Agentic Intervention & Remeasurement Specification | Intervenții și remăsurare | nu separat | normativ | — | AVL-001 §17 (document Core planificat) | — | AVL-202 §8–9 | — | 5 | **consolidat** în documentul Core general de intervenție, când va fi scris (AGL-DEC-009) |

Arhitectura minimă: **trei documente** (Framework, Measurement Protocol, Interpretation Grid) + **două artefacte de instanță** (Technology Registry, Testbed Configuration) + **un profil operațional** per entitate.

---

## 18. Normative vs. Instance

Distincțiile existente: document normativ, protocol, specificație (AVL-202 „Arhitectura”; AVL-001 §17); registru (AVL-MKT-001 §21: registre publice ca instanțe); instanță și set (AVL-001 §17, D2); raport (AVL-202 §14.2); artefact tehnic (implementări: `verificare-tehnica-avl203`, AVL-200 §27); dovezi brute (AVL-200 §3.1).

| Artefact | Natură | ID AVL? | Identificator propus |
|---|---|---|---|
| Technology Registry | registru (instanță vie) | nu | `TECH-{OPERATOR}-NNN` pe intrări (AGL-LANDSCAPE §17) |
| Task Universe | instanță | nu | per entitate sau clasă de entități |
| Task Set | instanță înghețată | nu | versiune + data înghețării |
| Testbed Configuration | artefact tehnic versionat | nu | versiune semantică |
| Experiment Configuration | instanță | nu | per experiment |
| Experiment Run | instanță | nu | run ID, etichetă `T0` / `F1 … Fn` / `TEST` |
| Evidence Index | instanță (AVL-200 §11) | nu | conform AVL-200 |
| Measurement Report | instanță (publicare) | nu | per instanță |
| Case Study | instanță D2 | nu | `CS-NNN` (AVL-001 §17) |

Niciun artefact de instanță nu primește identificator AVL (AVL-001 §17).

---

## 19. Research Hypotheses Traceability

Toate ipotezele rămân **UNTESTED**.

| Ipoteză | Cerințe | Gap-uri | Familie | Artefact viitor |
|---|---|---|---|---|
| H-01 — accesibilitatea pentru crawlere ≠ operațională | 018, 007 | 001, 011 | EXP-01, EXP-02, EXP-05 | Measurement Protocol |
| H-02 — rezultatele diferă între mecanisme | 003, 002, 004, 013 | 001, 008, 017, 025 | EXP-03 | Protocol + Testbed |
| H-03 — structura semantică influențează succesul | 003, 013 | 011 | EXP-02 | Testbed (Form Labels) |
| H-04 — instrumentele structurate reduc interacțiunile | 003, 007 | 001 | EXP-03 | Protocol + Testbed (API/MCP/WebMCP Tools) |
| H-05 — autentificarea reduce blocaje fără a elimina controalele | 005, 006, 015 | 004, 006, 007, 023 | EXP-04 | Protocol (securitate) |
| H-06 — rezultatul declarat ≠ verificat | 008, 012 | 002, 003, 009 | EXP-05, EXP-06 | Protocol (ground truth) |
| H-07 — eșecuri cauzate de limitările agentului | 014, 013 | 003, 016 | EXP-02, EXP-05 | Interpretation Grid |
| H-08 — intervențiile pentru agenți ajută și oamenii | 018 | 011, 015, 022 | EXP-02 | extensie (studiu cu utilizatori) |
| H-09 — rezultatele pe site-uri proprii nu se generalizează | 019, 015 | 013, 019 | Level 2 → 3 | Protocol (domeniu) |
| H-10 — capabilitățile documentate ≠ disponibile | 017, 001 | 014, 020, 021, 023 | toate | Technology Registry |

| Necesitate | Ipoteze |
|---|---|
| Infrastructură controlată | H-02, H-03, H-04, H-06, H-07 |
| Observații în producție | H-05, H-09, H-10 |
| Teste comparative | H-02, H-03, H-04 |
| Acces la agenți externi | H-05, H-10 |
| Verificarea independentă a rezultatului | H-06, H-07, H-01 |
| Experimente cu utilizatori umani | H-08 |
| Validare externă | H-09 |

---

## 20. Decision Register

| decision_id | Subiect | Context | Alternative | Decizie propusă | Rațiune | Consecințe | Dependențe | Reversibilitate | Statut |
|---|---|---|---|---|---|---|---|---|---|
| AGL-DEC-001 | Arhitectura metodologică | §16 | A, B, C, D | C, precedată de faza D | consistență, fără duplicare, fără impact asupra drafturilor AVL-203/204 | Framework ca document de cercetare; protocoale noi care depind de AVL | — | ridicată | PROPOSED |
| AGL-DEC-002 | Familie dedicată vs. seria Core | §3.3, §16.1 | C1 (`AVL-2NN`), C2 (namespace) | amânată până după Framework | precedentul AVL-203; obiect comun cu AVL-203/205 | niciun ID atribuit acum | AGL-DEC-001 | ridicată | PENDING |
| AGL-DEC-003 | Relația cu AVL-200 | §7 | extindere AVL-200; dependență | AVL-200 neschimbat; protocolul declară dependența și adaugă tipuri și ground truth | AVL-200 §2 | REUSE pentru lanț, conservare, privacy | — | ridicată | PROPOSED |
| AGL-DEC-004 | Relația cu AVL-203 / AVL-204 | §9.3 | A, B, C | C: TC ca strat informațional; protocol separat pentru sarcini | AVL-203 rămâne minim; drafturile neafectate | protocolul citează TC prin ID | AGL-DEC-001 | medie | PROPOSED |
| AGL-DEC-005 | Relația cu AVL-205 | §10 | fișa extinsă; anexă; profil separat | profil operațional separat, referit din fișă | AVL-205 §1–2 | eventual o trimitere în AVL-205 ulterior | — | ridicată | PROPOSED |
| AGL-DEC-006 | Unitatea de analiză | §4.1, §8 | Query extins; Task nou | Task ca unitate nouă, cu reguli de îngheț preluate | §4.1 | Task Set înghețat la `T0` | — | medie | PROPOSED |
| AGL-DEC-007 | Modelul rezultatului | §13 | o listă; axe | axe separate | §13.1 | Grid pe axe | AGL-DEC-006 | ridicată | PROPOSED |
| AGL-DEC-008 | Natura axei AUTH | §12.3 | ordinală; nominală | nominală până la validare | AUTH-2 vs. AUTH-3 | fără scoruri pe AUTH | — | ridicată | PROPOSED |
| AGL-DEC-009 | Intervenție și remăsurare | §17 | document agentic; document Core general | documentul Core general planificat în AVL-001 §17 | evitarea duplicării | dependență de un document încă nescris | — | medie | PENDING |
| AGL-DEC-010 | Poziționarea Agentic Testbed | §17, §18 | document normativ; artefact tehnic | artefact tehnic versionat, fără ID AVL | AVL-001 §17 | Testbed Configuration ca instanță | AGL-DEC-001 | ridicată | PROPOSED |
| AGL-DEC-011 | Normativ vs. instanță | §18 | — | Technology Registry, Task Universe, Task Set, Runs, rapoarte = instanțe | AVL-001 §17 | fără ID AVL pentru ele | — | ridicată | PROPOSED |
| AGL-DEC-012 | Consolidarea specificațiilor Task | §17 | documente separate; secțiuni în Protocol | secțiuni în Measurement Protocol | precedent AVL-201 (setul de interogări în specificația de baseline) | arhitectură minimă | AGL-DEC-006 | ridicată | PROPOSED |

Nicio decizie nu este ACCEPTED.

*Notă (v0.1.1):* statutul din tabel este cel din 29 noiembrie 2026 și nu se modifică retroactiv. Statutul curent al deciziilor (APPROVED (autor) pentru 001, 003 … 008, 010 … 012; PENDING pentru 002 și 009) și deciziile noi 013 … 015 sunt înregistrate în AGL-FRAMEWORK §2 și §26.2.

---

## 21. Tratarea neconcordanțelor din Pasul 4

Neconcordanțele provin din AGL-LANDSCAPE §21 (v0.2.0 conține N-01 … N-08; N-01 este rezolvată). Nu se corectează în documentul sursă.

| N | Rezumat | Clasă | Blochează Pasul 6? |
|---|---|---|---|
| N-01 | Articolul Google-Agent lipsea (rezolvată: LAB-32) | editorial | nu |
| N-02 | SRC-011 redirecționează (301) | source verification | nu |
| N-03 | SRC-009 (Bing) necitibil | source verification | nu |
| N-04 | AP2 v0.2: Checkout / Payment Mandate | terminology | nu |
| N-05 | Organizațiile ACP neconfirmate | source verification | nu |
| N-06 | Acronimul ACP (două protocoale) | terminology | nu |
| N-07 | Schema registrului vs. exemplu (`authentication`/`identity`, `evidence_status`/`evidence.status`) | schema consistency | nu (afectează Technology Registry, nu Framework) |
| N-08 | Data publicării LAB-32 | editorial | nu |

Niciuna nu blochează Pasul 6. N-02, N-03, N-05 trebuie rezolvate înaintea transferului afirmațiilor respective în documente normative (GAP-020).

### 21.1. Riscuri metodologice candidate

| ID | Risc | Clasă | Legături |
|---|---|---|---|
| AGL-RISK-01 | Aceeași logică de calcul și aceleași date de intrare nu demonstrează singure că diferențele observate sunt cauzate exclusiv de mecanismul de interacțiune (exemplul Ichnometria, AGL-LANDSCAPE §7.7) | methodological | H-02; §11; AVL200-REQ-023 |
| AGL-RISK-02 | Execuția unui script determinist nu garantează rezultate deterministe într-un mediu variabil | methodological | AGL-REQ-013; §11 |
| AGL-RISK-03 | Identitatea, autorizarea, rezultatul funcțional și suficiența dovezilor pot necesita axe independente | methodological | §13.2; GAP-003 |
| AGL-RISK-04 | Afirmațiile bazate pe surse parțial consultate nu trebuie transferate automat în documente normative | source verification | GAP-020 |
| AGL-RISK-05 | Referințele la standarde sau documente externe pot necesita versionare și conservare independentă | implementation dependency | GAP-021 |

Toate rămân probleme candidate, nu modificări aprobate.

---

## 22. Intrarea formală pentru Pasul 6 — Agentic Accessibility Framework

| Element | Conținut |
|---|---|
| Concepte reutilizabile | lanțul AVL-200 §3; `T0` / `F1 … Fn`, `TEST`; set înghețat; sesiunea controlată; intervenție declarată; clasificarea afirmațiilor (AVL-202 §11); separarea observație / diagnostic (AVL-203 §12); restricția declarată (AVL204-REQ-004); `UNKNOWN` ≠ `NO` |
| Concepte care cer definiții noi | Task, Task Definition, Task Run, Task Step, Interaction Event, Agent Output, Expected / Verified Outcome, Authorization Context, Entity Infrastructure, Interaction Surface, profil operațional, mecanism de interacțiune |
| Cerințe candidate rămase pentru documente noi | 18 din 20 (fără 014 și 020, acoperite FULL); dintre ele, Framework preia 001, 003, 006, 018, 019 |
| Gap-uri relevante | P0: GAP-001, 002, 003, 004, 008, 018; apoi GAP-017 (axe) |
| Decizii propuse | AGL-DEC-001, 003 … 008, 010 … 012 |
| Relațiile cu AVL | §3, §5 (XW-001 … XW-056) |
| Alternative nerezolvate | AGL-DEC-002 (C1 vs. C2); AGL-DEC-009 (intervenție) |
| Ipoteze relevante | H-01 … H-10 (§19), toate UNTESTED |
| Riscuri | AGL-RISK-01 … 05 |
| Artefacte viitoare | §17 |

### 22.1. Decizii care necesită aprobarea autorului înaintea redactării Framework

1. **AGL-DEC-001** — arhitectura C, cu Framework redactat ca document de cercetare (faza D), nu normativ.
2. **AGL-DEC-006** — Task ca unitate nouă, nu ca extensie a Query.
3. **AGL-DEC-007** — rezultatul pe axe separate.
4. **AGL-DEC-005** — profil operațional separat de fișa entității.
5. **AGL-DEC-003 / 004** — AVL-200, AVL-203, AVL-204 rămân neschimbate; protocolul nou declară dependența.

AGL-DEC-002 și AGL-DEC-009 pot rămâne PENDING în timpul redactării Framework.

### 22.2. Întrebări deschise

1. Framework-ul devine document normativ sau rămâne cercetare până la primele `TEST`?
2. Termenul „Verification” rămâne rezervat AVL-200 §10, iar rezultatul se numește „Outcome Verification”?
3. Statusurile AA reutilizează grafia AVL (`NOT_APPLICABLE`, `UNKNOWN`) sau păstrează formele LAB-32?
4. Profilul operațional îl completează clientul (ca fișa) sau laboratorul?
5. Level 3 (parteneri externi) cere un acord distinct de fișa entității?
6. Glosarul AVL-105 primește intrările noi sau Framework-ul are glosar propriu?

---

## 23. Limite

- Analiza este documentară; nu s-au executat rulări.
- AVL-203, AVL-204 și AVL-205 sunt drafturi; cerințele lor pot fi renumerotate sau retrase înainte de 1.0.0, ceea ce poate schimba relațiile XW.
- Cerințele `AVLMKT001-REQ-*` au fost analizate la nivel de principiu, nu individual (relevanță redusă).
- AVL-104 și AVL-105 sunt informative; corespondențele cu ele nu au forță normativă.
- Distribuțiile depind de clasificarea principală aleasă pentru relațiile multiple.
- Surse externe parțial consultate rămân marcate ca atare în AGL-LANDSCAPE §20.

---

## 24. Istoricul versiunilor

| Versiune | Dată | Statut | Modificări |
|---|---|---|---|
| 0.1.0 | 29 noiembrie 2026 | research-draft | Prima versiune: inventarul a 12 documente AVL; 14 corespondențe conceptuale; 56 de relații XW; 20 de cerințe candidate analizate individual; 15 categorii de dovezi; 11 entități de măsurare; TC-00 … TC-08; 25 de gap-uri (6 P0); 4 alternative de arhitectură; 12 decizii candidate; 10 ipoteze trasate; 5 riscuri. Document de intrare: AGL-LANDSCAPE v0.2.0. |
| 0.1.1 | 30 noiembrie 2026 | research-draft | Corecții editoriale (patch; problemele P-01 și P-02 din raportul de progres): §15 — „P1: 10” corectat la 11, cu lista gap-urilor (numărare directă: P0 6 · P1 11 · P2 7 · P3 1 · total 25); trimiteri interne corectate: §1.2 (§16 → §13), §2 (§19 → §16), AGL-REQ-003 (§17 → §14.3), AGL-REQ-006 (§15 → §12.3), XW-049 (§13 → §10) — cele cinci semnalate în AGL-FRAMEWORK §4.2, DIF-01 — și încă patru de același tip găsite la verificare: §4.1 (§16 → §13), XW-005 (§16 → §13), XW-011 (§19 → §16), §11 (§17 → §14.3); notă de actualizare în §0 și §20 care trimite la AGL-FRAMEWORK pentru aprobările ulterioare. Fără reclasificări, fără gap-uri eliminate, deciziile păstrează statutul istoric (PROPOSED / PENDING). Documentul de intrare rămâne AGL-LANDSCAPE v0.2.0 (analiza nu a fost refăcută pe v0.2.1, care modifică doar formularea §7.7). |

| Dată | Semnificație |
|---|---|
| 2026-11-29 | Data de referință și data creării |
| 2026-11-30 | Versiunea 0.1.1 (corecții editoriale) |
