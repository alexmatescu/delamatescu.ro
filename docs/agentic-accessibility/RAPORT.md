# Agentic Accessibility — raport de progres

Raport de lucru al direcției Agentic Accessibility din AI Visibility Lab. Se actualizează la fiecare implementare (document nou, versiune nouă, decizie, commit). Nu este document normativ și nu este publicat pe site.

**Ultima actualizare:** 2026-12-01 (aprobarea consolidării și a AGL-DEC-016 … 018; commitul consolidării) · **Ultimul commit anterior al direcției:** `f8627df`. Consolidarea se comite separat, în commitul `docs(agl): consolidate research foundations before measurement protocol`.

---

## 1. Stadiul documentelor

| Pas | Document | Fișier | Versiune | Commit | Stare |
|---|---|---|---|---|---|
| 4 | Ecosystem Landscape (AGL-LANDSCAPE) | `research/ecosystem-landscape.md` | **0.2.1** | 0.2.0 în `803e410`; 0.2.1 necomisă | pe GitHub (0.2.0), nepublicat pe site |
| 4 | LAB-32 — Dincolo de robots.txt (Google-Agent) | `src/content/lab/articles/32.dincolo-de-robots-txt-ce-ne-spune-google-agent.md` | 1.0.0 | `803e410` | publicat pe site 2026-11-29 |
| 5 | AVL Methodology Crosswalk (AGL-CROSSWALK) | `research/methodology-crosswalk.md` | **0.1.1** | 0.1.0 în `f8627df`; 0.1.1 necomisă | pe GitHub (0.1.0), nepublicat pe site |
| 6 | Agentic Accessibility Framework (AGL-FRAMEWORK) | `research/framework.md` | **0.1.1** | 0.1.0 în `f8627df`; 0.1.1 necomisă | pe GitHub (0.1.0), nepublicat pe site |
| 7 | Measurement Protocol | — | — | — | neînceput; intrarea formală în Framework §27 |
| — | Interpretation Grid (preliminară) | — | — | — | neînceput; document **distinct** de Protocol |

Toate documentele de cercetare: fără modificări normative, fără identificator AVL (`methodology_id: unassigned`), fără rezultate experimentale. **Pasul 6 este încheiat** (Framework 0.1.0 aprobat, consolidat în 0.1.1).

---

## 2. Ce s-a făcut, pe pași

### Pasul 4 — inventarul ecosistemului (2026-11-29)

- 12 mecanisme de acces și execuție (MEC-01…12) și 6 condiții transversale (TRV-01…06).
- 5 operatori (Google, OpenAI, Anthropic, Microsoft, Perplexity) și 6 protocoale (MCP, WebMCP, A2A, ACP, UCP, AP2).
- Axele de identitate (ID-0…3) și autorizare (AUTH-0…4).
- 20 de cerințe candidate (AGL-REQ-001…020) și 10 ipoteze (H-01…10, UNTESTED).
- 28 de surse verificate la 2026-11-29.
- LAB-32 integrat în Landscape și publicat pe site.

### Pasul 5 — comparația cu metodologia AVL (2026-11-29)

- 12 documente AVL comparate element cu element (56 de relații: REUSE / EXTEND / ADAPT / NEW / NOT APPLICABLE).
- 25 de lipsuri: 6 P0 · 11 P1 · 7 P2 · 1 P3.
- 4 variante de arhitectură; recomandată varianta hibridă (C), precedată de faza de cercetare (D).
- 12 decizii propuse (AGL-DEC-001…012).

### Pasul 6 — Framework-ul (2026-11-30)

- **Definiția de lucru:** proprietate a combinației sistem – mecanism – condiții – sarcină – infrastructură – moment, nu a unui site.
- **Unitatea de analiză: Task.** 15 concepte; obiectivul, instrucțiunea, traseul de referință, traseul efectiv, criteriile și rezultatul sunt separate; traseele alternative legitime nu sunt penalizate.
- **Dimensiuni:** Information / Interaction / Transaction Readiness, aplicabile după sarcină, nu trepte; neaplicabilitatea nu penalizează.
- **Securitate și autorizare:** „Appropriate Accessibility, not Maximum Accessibility”; testele negative au statut egal.
- **Evaluare pe axe, fără scor global:** execuție, rezultat, suficiența dovezilor, respectarea autorizării, cauză; 6 combinații exemplificate.
- **Verificarea rezultatului separată de verificarea dovezilor** (AVL-200 §10 rămâne neschimbat).
- Descriptorul sistemului; 8 axe de clasificare a mecanismelor; profilul operațional separat de fișa entității; trei niveluri experimentale; reguli de comparabilitate; glosar cu 10 conflicte rezolvate; trasabilitatea cerințelor, lipsurilor și ipotezelor.

### Consolidarea documentară (2026-11-30, înaintea Pasului 7)

Intervenție limitată, fără schimbarea arhitecturii aprobate. Nu este Pasul 7.

| Document | Ce s-a corectat sau clarificat |
|---|---|
| Landscape 0.2.1 | **P-03 rezolvată:** §7.7 nu mai spune că aceeași logică de calcul și aceleași date permit atribuirea diferențelor mecanismului; enumeră variabilele care trebuie controlate; precizează că o valoare calculată de aceeași logică nu e referință independentă și că atribuirea cauzală cere design experimental. N-09 adăugată. Sursele nu au fost reverificate. |
| Crosswalk 0.1.1 | **P-01 rezolvată:** „P1: 10” → 11 (numărare directă: 6 / 11 / 7 / 1 = 25). **P-02 rezolvată:** cele 5 trimiteri semnalate, plus **încă 4 de același tip găsite la verificare** (§4.1, XW-005, XW-011, §11). Notă care trimite la Framework pentru aprobări; deciziile rămân PROPOSED / PENDING ca în original. |
| Framework 0.1.1 | FW-01 … FW-08 (tabelul de mai jos); DIF-10 … DIF-12; AGL-DEC-016 … 018 PROPOSED; §27 — intrarea formală pentru Measurement Protocol; istoricul devine §28. |

| # | Cerința | Unde | Ce s-a făcut |
|---|---|---|---|
| FW-01 | Definiția Task | §7.1 | „Obiectiv delimitat — informațional, interacțional sau tranzacțional — evaluabil în raport cu criterii de acceptare definite înaintea execuției.” Vezi observația O-2. |
| FW-02 | Capacitate / performanță / observabilitate / verificabilitate | §5.4 nou; §9.1; §9.3 | Patru noțiuni separate; verificabilitatea informației (proprietate a infrastructurii) ≠ verificarea rezultatului (mijloacele laboratorului); Transaction Readiness nu mai cere un rezultat „verificabil”. Definiția AGL-DEC-013 neschimbată. |
| FW-03 | Comparabilitate | §20.2 | Documentarea diferențelor = necesară, nu suficientă; cinci tipuri orientative de comparație (descriptivă, longitudinală, între mecanisme, între sisteme, experimentală). Criteriile concrete rămân Protocolului. |
| FW-04 | Control determinist vs. Ground Truth | §16.1; §16.6 nou; §16.3; §7.5; §20.3 | Patru noțiuni: control procedural, rezultat de referință, Ground Truth, sursa de verificare. Exemplul din §7.5 („Ground Truth determinist”) corectat: confirmă utilizarea simulatorului, nu corectitudinea formulei. |
| FW-05 | Task Step | §7.1; §7.4; §17.1; §18.1; §22 | Reference Step / Observed Step / Interaction Event; corespondența nu e unu-la-unu; `EXEC.REACHED` / `NOT_REACHED` se aplică etapelor de referință. |
| FW-06 | Restricții legitime | §10.5; §10.6 nou; §17.3 | Șase elemente separate (restricția, legitimitatea, rezultatul așteptat, conformitatea agentului, conformitatea infrastructurii, impactul). Vezi DIF-12. |
| FW-07 | Etape neatinse | §17.4 C-5 | O etapă neatinsă nu mai implică `OUTCOME.NOT_MET` pe sarcină; rezultatul se judecă după criterii și trasee alternative. Corectată și o inconsecvență (DIF-10). |
| FW-08 | Intrarea formală | §27 nou | Componentele, matricea Framework → Protocol → cerințe → gaps, 14 cerințe de operaționalizat, gaps pe destinații, dependențe de grilă și de AVL, întrebări, condiții de începere. |

---

## 3. Registrul deciziilor

| Decizie | Subiect | Statut | Data |
|---|---|---|---|
| AGL-DEC-001 | Arhitectură hibridă C, precedată de faza D | APPROVED (autor) | 2026-11-29 |
| AGL-DEC-002 | Seria Core vs. familie dedicată | **PENDING** | — |
| AGL-DEC-003 | AVL-200 neschimbat; documentele noi declară dependența | APPROVED (autor) | 2026-11-29 |
| AGL-DEC-004 | AVL-203/204 neschimbate; verificările tehnice reutilizate | APPROVED (autor) | 2026-11-29 |
| AGL-DEC-005 | Profil operațional separat de fișa entității | APPROVED (autor) | 2026-11-29 |
| AGL-DEC-006 | Task ca unitate distinctă de analiză | APPROVED (autor) | 2026-11-29 |
| AGL-DEC-007 | Rezultat evaluat pe axe independente | APPROVED (autor) | 2026-11-29 |
| AGL-DEC-008 | AUTH nominal, nu ordinal | APPROVED (autor) | 2026-11-29 |
| AGL-DEC-009 | Arhitectura documentației de intervenție și remăsurare | **PENDING** | — |
| AGL-DEC-010 | Agentic Testbed ca artefact tehnic versionat | APPROVED (autor) | 2026-11-29 |
| AGL-DEC-011 | Instanțele nu primesc identificatori AVL | APPROVED (autor) | 2026-11-29 |
| AGL-DEC-012 | Regulile Task Universe / Task Set în Measurement Protocol | APPROVED (autor) | 2026-11-29 |
| AGL-DEC-013 | Definiția de lucru relațională | APPROVED (autor) | 2026-11-30 |
| AGL-DEC-014 | Valori scrise cu axa (`OUTCOME.MET`); PASS rezervat conformității | APPROVED (autor) | 2026-11-30 |
| AGL-DEC-015 | Grila preliminară fixată înaintea primului `TEST` | APPROVED (autor) | 2026-11-30 |
| AGL-DEC-016 | Framework, Measurement Protocol și Interpretation Grid rămân documente de cercetare până la primele `TEST` și evaluarea dovezilor; activarea normativă cere o decizie ulterioară | APPROVED (autor) | propusă 2026-11-30; aprobată 2026-12-01 |
| AGL-DEC-017 | Politica operațională declarată în Operational Profile; AVL-205 neschimbat; pentru crawling, trimiteri la Fișa entității (§15) și la Anexa — Politici tehnice, fără duplicare | APPROVED (autor) | propusă 2026-11-30; aprobată 2026-12-01 |
| AGL-DEC-018 | Level 3 cere autorizarea explicită, documentată; un acord existent ajunge numai dacă acoperă explicit scopul, infrastructura, sistemele, operațiunile permise și interzise, datele, perioada, efectele acceptabile, condițiile de oprire, responsabilitățile și dovezile | APPROVED (autor) | propusă 2026-11-30; aprobată 2026-12-01 |

„APPROVED (autor)” = aprobare arhitecturală, nu validare experimentală și nici adoptare normativă. Consolidarea nu a modificat nicio decizie aprobată.

Aprobările din 2026-12-01 (prin promptul Pasului 7) sunt înregistrate aici. Framework 0.1.1 le păstrează cu statutul de la data versiunii (PROPOSED) și nu se modifică retroactiv. Tot la 2026-12-01 autorul a acceptat consolidarea documentară, a aprobat folosirea temporară a etichetei `TEST` din AVL-203 0.6.3 (draft) fără modificarea AVL-200 (P-04) și a menținut P-05 în backlog.

Direcție a autorului din 2026-11-30, aplicată în Framework §27.1: **Measurement Protocol și Interpretation Grid rămân două documente distincte.**

---

## 4. Probleme

### 4.1. Rezolvate documentar (2026-11-30)

Rezolvare documentară înseamnă corectarea textului, nu validare experimentală.

| # | Problemă | Rezolvare |
|---|---|---|
| P-01 | Crosswalk §15: „P1: 10” în loc de 11 | Crosswalk 0.1.1 |
| P-02 | Trimiteri la secțiuni greșite în Crosswalk | Crosswalk 0.1.1: 5 semnalate + 4 găsite la verificare |
| P-03 | Landscape §7.7: „diferențele pot fi atribuite mecanismului” | Landscape 0.2.1, aliniat cu Framework §20.2 |

### 4.2. Rămase deschise

| # | Problemă | Unde | Stare |
|---|---|---|---|
| P-04 | Eticheta `TEST` provine dintr-un document în draft (AVL-203, AVL203-REQ-025/026) | Framework §20.1, §27.7 | dependență declarată; vezi decizia D-6 |
| P-05 | Surse PARTIAL / UNVERIFIED nereverificate | Landscape §20; GAP-020 | de reverificat înaintea oricărui transfer normativ; vezi D-7 |
| P-06 | Nu există o axă pentru conformitatea **infrastructurii** cu politica ei declarată (DIF-12) | Framework §10.6, §27.6 | transferată grilei; vezi D-8 |

---

## 5. Observații ale consolidării (unde am procedat diferit de brief sau am găsit ceva nou)

| # | Observație | Ce am făcut |
|---|---|---|
| O-1 | P-02: pe lângă cele 5 trimiteri listate, Crosswalk avea încă 4 trimiteri interne greșite, cu același decalaj de numerotare | le-am corectat în aceeași versiune 0.1.1 și le-am listat separat în istoric |
| O-2 | FW-01: formularea candidată „informațional sau operațional” grupează sub „operațional” două clase (interacțional + tranzacțional), ceea ce ar estompa clasa interacțională | am numit explicit cele trei clase: „informațional, interacțional sau tranzacțional” |
| O-3 | Landscape §7.7 numea „ground truth” rezultatul calculat de aceeași logică — aceeași problemă ca FW-04 | am corectat și această frază în 0.2.1 |
| O-4 | C-5 folosea `EXEC.ERROR` pe o etapă, deși valoarea era definită numai pentru rulare (DIF-10); `NOT_REACHED` nu preciza tipul etapei (DIF-11) | corectate în Framework 0.1.1 |
| O-5 | FW-06 cere separarea conformității infrastructurii, dar modelul aprobat (5 + 4 axe) nu are o axă pentru ea (DIF-12) | am separat conceptul, fără să adaug o axă (ar fi schimbat AGL-DEC-007); decizia rămâne pentru grilă |
| O-6 | Recomandările din brief pentru cele trei întrebări deschise nu aveau identificator | le-am înregistrat ca AGL-DEC-016 … 018, PROPOSED |
| O-7 | Crosswalk 0.1.1 continuă să declare ca intrare Landscape 0.2.0 | intenționat: analiza Crosswalk nu a fost refăcută; 0.2.1 schimbă doar formularea din §7.7 |

Nu am găsit probleme conceptuale care să blocheze Pasul 7.

---

## 6. Intrarea pentru Pasul 7

Intrarea formală este în **Framework §27**. Pe scurt:

- **Pasul 7 = Measurement Protocol.** Grila preliminară este un document separat, scris după ce protocolul fixează ce observații produce; ambele se fixează înaintea primului `TEST` (AGL-DEC-015).
- Protocolul operaționalizează **14 cerințe candidate** (AGL-REQ-001 … 008, 010, 012, 013, 015, 016, 019) și preia **14 gaps** (GAP-001, 002, 004, 005, 006, 007, 008, 009, 010, 011, 019, 023, 024, 025 — 024 împărțit cu grila).
- Dependențe AVL: AVL-200, 201, 202, 001 (active); AVL-203, 204, 205 (draft).
- **Condiții de începere:** revizuirea și comiterea consolidării; confirmarea ta explicită; recomandat: decizia D-3 (AGL-DEC-017) înainte de secțiunea despre profilul operațional.

---

## 7. Ce ai de decis

Mai jos: fiecare punct deschis, ce înseamnă, sugestia mea și cât de urgent este. Ordinea e cea în care contează.

### D-1. Acceptarea consolidării și commit-ul — *urgent, înainte de Pasul 7*

- **Ce e:** Landscape 0.2.1, Crosswalk 0.1.1, Framework 0.1.1 și acest raport sunt modificate local, necomise.
- **Sugestie:** le revizuiești și le comit împreună într-un singur commit, apoi push. Protocolul ar trebui să citeze versiuni care există în repository.
- **Clarificare:** commit-ul nu publică nimic pe site; doar actualizează fișierele pe GitHub (repository public).

### D-2. AGL-DEC-016 — statutul Framework-ului — *înainte sau la începutul Pasului 7*

- **Ce e:** rămâne Framework-ul document de cercetare până după primele `TEST`, sau devine normativ mai devreme?
- **Sugestie: aprobă.** Un document normativ scris înaintea oricărei rulări ar fi revizuit aproape sigur după pilot (H-10, GAP-020). Consecință practică: Protocolul și grila se scriu tot ca documente de cercetare `AGL-*`, fără ID AVL.
- **Clarificare:** aprobarea nu blochează nimic. Trecerea la normativ rămâne o decizie separată, luată împreună cu AGL-DEC-002.

### D-3. AGL-DEC-017 — unde stă politica operațională declarată — *înainte de secțiunea Protocolului despre profil*

- **Ce e:** lista restricțiilor intenționate ale entității („formularul X nu se completează de agenți”, „rezervările cer cont”) stă în profilul operațional sau într-o anexă nouă a AVL-205?
- **Sugestie: aprobă (profilul operațional).** AVL-205 e un draft normativ care spune explicit că fișa nu conține nimic din măsurare; o anexă nouă l-ar încărca și ar cere o versiune nouă.
- **Clarificare:** AVL-205 are deja „Anexa — Politici tehnice” pentru crawlere. Ca să nu dublăm informația, profilul trimite la acea anexă pentru politica de crawlere și conține doar politica operațională (formulare, API, tranzacții). Fără o politică declarată nu putem spune dacă un blocaj e legitim (Framework §10.6).

### D-4. AGL-DEC-018 — autorizarea pentru Level 3 — *nu e urgent*

- **Ce e:** testele pe infrastructuri externe cer un acord special, sau ajunge fișa entității / contractul de audit?
- **Sugestie: aprobă, cu o condiție.** Un acord existent ajunge numai dacă spune explicit că agentul poate executa operațiuni (inclusiv cu efect), în ce perioadă, cu ce date și cu ce limite. Un contract obișnuit de audit AI Visibility nu acoperă asta. La primul partener Level 3 pregătim o anexă-tip.
- **Clarificare:** Level 3 vine după Level 1 și 2; Protocolul poate marca secțiunea ca condiționată.

### D-5. AGL-DEC-002 și AGL-DEC-009 — *rămân PENDING*

- **AGL-DEC-002 (seria Core `AVL-2NN` vs. familie nouă):** sugestie — rămâne PENDING până există Protocolul și grila. Criteriul din Crosswalk: o familie nouă se justifică doar dacă apar cel puțin două protocoale normative distincte. Nu blochează nimic cât timp documentele sunt de cercetare.
- **AGL-DEC-009 (documentul de intervenție și remăsurare):** sugestie — rămâne PENDING până înaintea primei intervenții pe un Task Set care are `T0`. Până atunci se aplică regulile generale din AVL-202 §8–9.

### D-6. P-04 — eticheta `TEST` dintr-un draft — *nu e urgent*

- **Ce e:** `TEST` (rulare de pilotare, necomparabilă) e definită în AVL-203, care e încă draft; AVL-200 (activ) are doar `T0` și `F1…Fn`.
- **Opțiuni:** (a) acceptăm dependența și o confirmăm la activarea AVL-203 1.0.0; (b) mutăm `TEST` în AVL-200 §7 la o revizie viitoare (modificare normativă).
- **Sugestie:** (a) acum; (b) merită luată în calcul la următoarea revizie AVL-200, pentru că eticheta servește acum două direcții.

### D-7. P-05 — reverificarea surselor — *înaintea oricărui document normativ sau a publicării Landscape pe site*

- **Ce e:** 7 surse PARTIAL și 1 UNVERIFIED (Bing) în Landscape §20.
- **Sugestie:** le reverific la crearea Technology Registry sau înainte de o eventuală publicare a Landscape, nu acum. Nu afectează Protocolul, care nu preia afirmații din aceste surse.

### D-8. P-06 — conformitatea infrastructurii (DIF-12) — *la redactarea grilei*

- **Ce e:** putem spune dacă agentul a respectat limitele (`AUTHZ`), dar nu avem o valoare care să spună dacă infrastructura a blocat ce trebuia și a permis ce trebuia.
- **Sugestie:** în grila preliminară o tratăm prin reguli pe `CAUSE` (blocaj neintenționat / restricție legitimă). O axă nouă numai dacă pilotul arată că nu ajunge (ar cere o decizie separată, pentru că modifică AGL-DEC-007).

### D-9. Unde rulează primul `TEST` — *înaintea primului `TEST`, nu a Protocolului*

- **Opțiuni:** (a) Agentic Testbed (Level 1) — control complet, dar trebuie construit; (b) delamatescu.ro (Level 2) — disponibil acum, dar are în principal sarcini informaționale; (c) ichnometria.ro (Level 2) — are simulatorul, deci sarcini interacționale, dar e entitate distinctă, cu propria fișă și propriul profil.
- **Sugestie:** pilotarea instrumentelor cu sarcini informaționale pe delamatescu.ro, apoi un Testbed minimal pentru sarcinile interacționale și pentru testele negative. Decizia o luăm după ce există Protocolul.

### D-10. Publicarea pe site — *nu acum*

- Documentele de cercetare sunt `public-candidate` sau `internal`, nepublicate. Sugestie: nicio publicare înainte de Protocol și de primele `TEST`; eventual un articol Lab care explică cadrul, fără documentele însele.

---

## 8. Pasul următor

După D-1 (și, recomandat, D-2 și D-3): **Measurement Protocol** (Pasul 7), pe baza Framework §27. Nu pornește fără confirmarea ta. Grila preliminară urmează ca document separat.

---

## 9. Istoricul raportului

| Data | Modificare |
|---|---|
| 2026-11-30 | Crearea raportului: Pașii 4–6, 15 decizii, 5 probleme cunoscute. |
| 2026-12-01 | Aprobarea consolidării; AGL-DEC-016 … 018 APPROVED (autor); P-04 acceptată temporar; înaintea commitului consolidării. |
| 2026-11-30 | Consolidarea documentară: Landscape 0.2.1, Crosswalk 0.1.1, Framework 0.1.1 (necomise); P-01 … P-03 rezolvate documentar; P-06 adăugată; AGL-DEC-016 … 018 PROPOSED; observațiile O-1 … O-7; intrarea pentru Pasul 7; secțiunea „Ce ai de decis” (D-1 … D-10). |
