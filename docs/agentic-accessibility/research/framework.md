---
title: "Agentic Accessibility Framework"
working_id: "AGL-FRAMEWORK"
version: "0.1.1"
status: "research-draft"
document_type: "conceptual-framework"
organization: "AI Visibility Lab"
organization_url: "https://delamatescu.ro/lab"
research_direction: "Agentic Accessibility"
author: "Alex Matescu"
author_url: "https://delamatescu.ro/despre"
language: "ro-RO"
visibility: "public-candidate"
roadmap_step: 6
methodology_id: "unassigned"
experimental_validation: false
normative_changes: false
date_created: "2026-11-30"
date_modified: "2026-11-30"
reference_date: "2026-11-30"
input_documents:
  - "AGL-LANDSCAPE v0.2.1 — research-draft (docs/agentic-accessibility/research/ecosystem-landscape.md); v0.1.0 a Framework-ului a consultat v0.2.0, vezi §3.4"
  - "AGL-CROSSWALK v0.1.1 — research-draft (docs/agentic-accessibility/research/methodology-crosswalk.md); v0.1.0 a Framework-ului a consultat v0.1.0, vezi §3.4"
  - "LAB-32 v1.0.0 — articol publicat 2026-11-29 (src/content/lab/articles/32.dincolo-de-robots-txt-ce-ne-spune-google-agent.md)"
  - "AVL-001 v1.6.0, AVL-202 v1.11.1, AVL-200 v2.0.0, AVL-201 v1.6.0, AVL-MKT-001 v1.0.0 — Activ"
  - "AVL-203 v0.6.3, AVL-204 v0.3.3, AVL-205 v0.3.0 — Draft pentru revizuire"
  - "AVL-104 v1.1.0, AVL-105 v1.2.0 — Nivel B (Research), Activ"
  - "AVL-301 v1.1.0 — În pregătire; AVL-350 v1.3.0 — Activ"
document_role: "Cadrul conceptual al direcției Agentic Accessibility: definiția de lucru, unitatea de analiză Task, dimensiunile, modelul de evaluare pe axe, arhitectura de dovezi, modelul experimental și alinierea terminologică cu AVL. Nu este document normativ, nu atribuie identificatori AVL, nu modifică documentele sursă și nu conține rezultate experimentale. Intrarea pentru Measurement Protocol și pentru grila preliminară de interpretare."
---

# Agentic Accessibility Framework

## 0. Controlul documentului

| Câmp | Valoare |
|---|---|
| Identificator de lucru | `AGL-FRAMEWORK` (local; nu este identificator AVL) |
| Versiune | 0.1.1 |
| Statut | research-draft |
| Tip | conceptual-framework |
| Pas în roadmap | 6 |
| Identificator metodologic | neatribuit (`methodology_id: unassigned`; AGL-DEC-002 PENDING) |
| Validare experimentală | nu |
| Modificări normative | niciuna |
| Vizibilitate | public-candidate — nepublicat pe site |
| Data creării | 2026-11-30 |
| Data ultimei modificări | 2026-11-30 (v0.1.1, consolidare documentară; §28) |
| Autor | Alex Matescu |

**Ce face documentul.** Definește conceptele direcției Agentic Accessibility și relațiile dintre ele, poziționează direcția în arhitectura AVL și tratează conceptual lacunele P0 din AGL-CROSSWALK (GAP-001, 002, 003, 004, 008, 018) și partea conceptuală a GAP-017.

**Ce nu face.** Nu definește reguli operaționale de selecție, execuție sau clasificare (acestea aparțin Measurement Protocol și grilei de interpretare). Nu creează Task Universe, Task Set, profil operațional, System Descriptor efectiv, Testbed sau scheme JSON/YAML definitive. Nu modifică AVL-001, AVL-200 … AVL-205, AVL-105, AVL-MKT-001, LAB-32, AGL-LANDSCAPE sau AGL-CROSSWALK.

**Forța formulărilor.** Verbele modale din acest document („trebuie”, „nu poate”) descriu consecințe conceptuale ale definițiilor. Ele **nu** sunt termeni RFC 2119 / RFC 8174 și nu creează cerințe normative. Cerințele candidate rămân `AGL-REQ-*` cu statut CANDIDATE.

**Notă de vizibilitate.** Fișierul se află în `docs/`, într-un repository public: dacă este comis, devine vizibil pe GitHub. Nu este publicat pe site.

---

## 1. Context și obiectiv

Direcția Agentic Accessibility a parcurs până acum: seria de articole LAB-15 … LAB-19 și LAB-32 (cadrul Machine Accessibility, dimensiunile Readiness, Operational Accessibility, AX), inventarul ecosistemului (AGL-LANDSCAPE, Pasul 4) și comparația cu metodologia AVL (AGL-CROSSWALK, Pasul 5).

Pasul 6 răspunde la întrebarea: **ce măsurăm, în ce unitate, pe ce axe și cu ce dovezi**, înainte de a scrie cum se măsoară.

Întrebarea fundamentală a direcției rămâne cea din AGL-LANDSCAPE §1.1:

> **Poate sistemul X, utilizând mecanismul Y, în condițiile Z, să îndeplinească sarcina T pe infrastructura entității E?**

Framework-ul adaugă explicit a șasea coordonată, implicită în AGL-LANDSCAPE („la un moment dat”): **momentul evaluării**, notat aici `@t` (punctul de măsurare `T0` / `F1 … Fn` / `TEST`). Notația extinsă **X–Y–Z–T–E @t** este o convenție de citire, nu o modificare a întrebării.

---

## 2. Aprobarea autorului și registrul deciziilor

Prin promptul Pasului 6 (primit 2026-11-29, executat 2026-11-30), autorul a aprobat următoarele decizii din AGL-CROSSWALK §20. Crosswalk-ul v0.1.0 nu se modifică retrospectiv: acolo deciziile rămân PROPOSED; statutul lor curent este înregistrat aici.

| ID | Decizie | Referință Crosswalk | Statut în AGL-FRAMEWORK | Unde se aplică în Framework |
|---|---|---|---|---|
| AGL-DEC-001 | Arhitectură hibridă C, precedată de faza D de cercetare | §16.3, §20 | APPROVED (autor) | §0, §6, §19 |
| AGL-DEC-003 | AVL-200 rămâne neschimbat; documentele noi declară dependența | §7.2, §20 | APPROVED (autor) | §6.2, §16, §18 |
| AGL-DEC-004 | AVL-203/204 rămân neschimbate; verificările tehnice sunt reutilizate | §9.3, §20 | APPROVED (autor) | §6.2, §9.1 |
| AGL-DEC-005 | Profil operațional separat de Fișa entității | §10, §20 | APPROVED (autor) | §15 |
| AGL-DEC-006 | Task constituie o unitate distinctă de analiză | §4.1, §8, §20 | APPROVED (autor) | §7 |
| AGL-DEC-007 | Rezultatul este evaluat pe axe independente | §13, §20 | APPROVED (autor) | §17 |
| AGL-DEC-008 | Clasificările AUTH sunt nominale, nu ordinale | §12.3, §20 | APPROVED (autor) | §10.4 |
| AGL-DEC-010 | Agentic Testbed este artefact tehnic versionat | §17, §18, §20 | APPROVED (autor) | §19 |
| AGL-DEC-011 | Artefactele de instanță nu primesc identificatori AVL | §18, §20 | APPROVED (autor) | §6.3, §8, §15 |
| AGL-DEC-012 | Regulile Task Universe și Task Set se consolidează în Measurement Protocol | §17, §20 | APPROVED (autor) | §8 |
| AGL-DEC-002 | Seria Core (C1) vs. namespace dedicat (C2) | §16.1, §20 | **PENDING** | §6.3 |
| AGL-DEC-009 | Arhitectura documentației de intervenție și remăsurare | §17, §20 | **PENDING** | §20.5 |
| AGL-DEC-013 | Definiția de lucru relațională | — (nouă) | APPROVED (autor), 2026-11-30 | §5.1, §26.2 |
| AGL-DEC-014 | Coduri de axă contextualizate; PASS rezervat conformității | — (nouă) | APPROVED (autor), 2026-11-30 | §17, §22, §26.2 |
| AGL-DEC-015 | Grila preliminară înaintea primului `TEST` | — (nouă; modifică ordinea din §17) | APPROVED (autor), 2026-11-30 | §17.6, §20.4, §26.2 |
| AGL-DEC-016 | Statutul research-draft al Framework-ului până la evaluarea dovezilor din primele `TEST` | — (nouă, v0.1.1) | **PROPOSED** | §26.3 |
| AGL-DEC-017 | Politica operațională declarată stă în Operational Profile; AVL-205 neschimbat | — (nouă, v0.1.1) | **PROPOSED** | §15, §26.3 |
| AGL-DEC-018 | Level 3 cere autorizarea explicită, documentată, a experimentului | — (nouă, v0.1.1) | **PROPOSED** | §19.1, §26.3 |

`APPROVED (autor)` înseamnă aprobarea arhitecturală pentru dezvoltarea direcției. **Nu** înseamnă validare experimentală, adoptare normativă sau activarea vreunui document. Termenul nu înlocuiește `ACCEPTED` din AVL și nu se aplică documentelor AVL.

Versiunea 0.1.1 nu modifică nicio decizie aprobată. Ea adaugă trei decizii candidate (AGL-DEC-016 … 018, PROPOSED), care formalizează recomandările pentru întrebările deschise din v0.1.0 (§26.3).

---

## 3. Precondiții și verificarea intrărilor

### 3.1. Versiuni verificate

Versiunile au fost verificate în `src/content/lab/AVL/` și în `docs/agentic-accessibility/research/` la 2026-11-30.

| Document | Versiune în Crosswalk | Versiune verificată | Statut | Diferență |
|---|---|---|---|---|
| AVL-001 | 1.6.0 | 1.6.0 | Activ (Nivel A) | — |
| AVL-202 | 1.11.1 | 1.11.1 | Activ | — |
| AVL-200 | 2.0.0 | 2.0.0 | Activ | — |
| AVL-201 | 1.6.0 | 1.6.0 | Activ | — |
| AVL-203 | 0.6.3 | 0.6.3 | Draft pentru revizuire | — |
| AVL-204 | 0.3.3 | 0.3.3 | Draft pentru revizuire | — |
| AVL-205 | 0.3.0 | 0.3.0 | Draft pentru revizuire | — |
| AVL-MKT-001 | 1.0.0 | 1.0.0 | Activ | — |
| AVL-104 | 1.1.0 | 1.1.0 | **Activ**, Nivel B | Crosswalk îl etichetează „informativ”; vezi §3.2 |
| AVL-105 | 1.2.0 | 1.2.0 | **Activ**, Nivel B | idem |
| AVL-301 | 1.1.0 | 1.1.0 | În pregătire | — |
| AVL-350 | 1.3.0 | 1.3.0 | Activ | — |
| LAB-32 | 1.0.0 | 1.0.0 | Publicat (2026-11-29) | — |
| AGL-LANDSCAPE | 0.2.0 | 0.2.0 | research-draft | actualizat la 0.2.1 la 2026-11-30 (§3.4) |
| AGL-CROSSWALK | — | 0.1.0 | research-draft, necomis în git la data verificării | comis în `f8627df`; actualizat la 0.1.1 la 2026-11-30 (§3.4) |

Nicio versiune nu s-a schimbat între redactarea Crosswalk (2026-11-29) și această verificare. AVL-203, AVL-204 și AVL-205 sunt tratate ca **nedefinitive**: cerințele lor pot fi renumerotate sau retrase înainte de 1.0.0. Trimiterile Framework la ele se fac prin identificator, versiune și secțiune, ca să rămână trasabile după o revizie.

### 3.2. Separarea documentelor după statut

| Categorie | Documente | Cum le folosește Framework-ul |
|---|---|---|
| Active (normative) | AVL-001 1.6.0 (Nivel A); AVL-202 1.11.1, AVL-200 2.0.0, AVL-201 1.6.0, AVL-MKT-001 1.0.0 (Nivel C) | dependențe normative; Framework-ul nu le contrazice și nu le detaliază |
| Normative în draft | AVL-203 0.6.3, AVL-204 0.3.3, AVL-205 0.3.0 | precedent și strat reutilizabil, fără statut activ; dependențe marcate „draft” |
| Active, non-normative (Nivel B și D) | AVL-104 1.1.0, AVL-105 1.2.0 (Research); AVL-350 1.3.0 (poziționare D2); AVL-301 1.1.0 (În pregătire) | context terminologic și de poziționare; fără forță normativă de Nivel C |
| Informative | LAB-15 … LAB-19, LAB-32 1.0.0 | sursa conceptelor exploratorii (Readiness, Operational Accessibility, AX, clase de rezultat) |
| Documente de cercetare | AGL-LANDSCAPE 0.2.1, AGL-CROSSWALK 0.1.1, acest document (în v0.1.0: AGL-LANDSCAPE 0.2.0, AGL-CROSSWALK 0.1.0) | intrări de lucru, fără statut normativ |
| Instanțe și artefacte tehnice existente | CS-002 (`T0` AVL-203 pe delamatescu.ro, 2026-10-26); implementarea `verificare-tehnica-avl203` v0.5.2 | precedente de instanță; **nu există instanțe Agentic Accessibility** |

AVL-104 și AVL-105 au statutul „Activ” în propriile tabele de control. Ele aparțin însă Nivelului B (Research), care descrie cercetarea, nu regulile de măsurare. Eticheta „informativ” din Crosswalk descrie corect forța lor față de Nivelul C, dar nu statutul declarat. Framework-ul folosește formularea „Activ, Nivel B, non-normativ”.

### 3.3. Dependențe declarate

| Dependență | Versiune | Statut | Secțiuni folosite | Natura dependenței |
|---|---|---|---|---|
| AVL-001 | 1.6.0 | Activ | §17 (niveluri, familii, regula instanțelor) | identificatori, instanțe |
| AVL-202 | 1.11.1 | Activ | „Arhitectura”, „Precedența normativă”, §2, §6, §8–§12 | ciclu metodologic, clasificarea afirmațiilor, separarea metodologie/experiment/studiu |
| AVL-200 | 2.0.0 | Activ | §2, §3, §5, §6, §7, §8–§11, §17–§19, §26, §28 | lanțul epistemic, stări necunoscute, proveniență, conservare, privacy |
| AVL-201 | 1.6.0 | Activ | §5, §11, §16; F0-REQ-001 … 009 | baseline, set înghețat, sesiune controlată, comparabilitate |
| AVL-203 | 0.6.3 | Draft | §1, §3, §9, §11–§14; AVL203-REQ-021, 025, 026, 036, 038, 043 | strat informațional TC, etichete de rulare, extensii |
| AVL-204 | 0.3.3 | Draft | §3.1, §4, §8; AVL204-REQ-004, 016, 018 | restricția declarată, „nu poate fi stabilit”, structura grilei |
| AVL-205 | 0.3.0 | Draft | §1, §2, §11.4, §15, Anexa — Politici tehnice, §22 | identitatea entității, acces autorizat, proveniența câmpurilor |
| AVL-105 | 1.2.0 | Activ, Nivel B | „Query universe”, „Query set”, „Rulare”, „AI agent”, „Nedeterminism” | analogii terminologice |
| AVL-MKT-001 | 1.0.0 | Activ | §3.2, §21 | separarea protocol / instanță |

### 3.4. Actualizarea intrărilor în v0.1.1

Tabelul §3.1 păstrează verificarea făcută pentru v0.1.0. La 2026-11-30, în cadrul consolidării documentare care precedă Pasul 7, s-au produs două versiuni patch ale documentelor de cercetare:

| Document | Versiune consultată în v0.1.0 | Versiune curentă | Ce s-a schimbat | Efect asupra Framework-ului |
|---|---|---|---|---|
| AGL-LANDSCAPE | 0.2.0 | 0.2.1 | §7.7: formularea despre atribuirea diferențelor mecanismului, corectată și aliniată cu §20.2 (N-09) | OBS-06 rezolvată documentar; niciun concept schimbat |
| AGL-CROSSWALK | 0.1.0 | 0.1.1 | §15: „P1: 10” → 11; nouă trimiteri interne corectate; notă care trimite la §2 al acestui document pentru aprobări | OBS-01 și DIF-01 rezolvate documentar; trimiterile Framework la Crosswalk sunt valabile pentru ambele versiuni |

Versiunile documentelor AVL nu au fost reverificate în v0.1.1: consolidarea nu a modificat și nu a citit din nou documente AVL în afara trimiterilor deja existente.

---

## 4. Observații din revizuirea Crosswalk

### 4.1. Observațiile transmise de autor

| # | Observație | Verificare | Tratare în Framework |
|---|---|---|---|
| OBS-01 | Registrul are 25 de gaps: 6 P0, 11 P1, 7 P2, 1 P3 | **Confirmată** prin numărarea directă a registrului (AGL-CROSSWALK §15). Textul de sub tabel indică „P1: 10”; numărul corect este 11 (GAP-005, 006, 007, 009, 010, 011, 012, 013, 019, 020, 025) | Framework-ul folosește 6 / 11 / 7 / 1. Crosswalk-ul nu se corectează în acest task; corecția se poate face într-o versiune 0.1.1 a Crosswalk. *Actualizare v0.1.1:* corectat în AGL-CROSSWALK 0.1.1 (§15) |
| OBS-02 | GAP-008 (P0) depinde de GAP-017 (P2) | Confirmată: inversiune de prioritate | §13 rezolvă acum partea taxonomică de care depinde descriptorul (axele, valorile multiple, UNKNOWN / NOT_APPLICABLE). Registrul tehnologic și maturizarea taxonomiei rămân P2 |
| OBS-03 | O grilă preliminară de interpretare trebuie să existe înaintea primelor `TEST` | Confirmată. Crosswalk §17 și GAP-016 plasează grila „după primele `TEST`”, ceea ce ar contrazice principiul AVL203-REQ-036 (grila fixată înaintea rulării) | §17.6 și §20.4: grila preliminară (versiune 0.x) se fixează înaintea primului `TEST`; grila maturizată după analiza lor, cu versiune nouă |
| OBS-04 | Un Task nu modifică obligatoriu starea infrastructurii | Confirmată | §7.2: trei clase de rezultat (informațional, interacțional, tranzacțional); §16.3: verificarea diferă după clasă |
| OBS-05 | Un script determinist nu garantează rezultate deterministe într-un mediu variabil | Confirmată (AGL-RISK-02) | §20.3: controlul determinist măsoară variabilitatea mediului; este rulat repetat, nu presupus stabil |
| OBS-06 | Aceeași logică și aceleași date nu permit singure atribuirea diferențelor mecanismului | Confirmată (AGL-RISK-01). AGL-LANDSCAPE §7.7 afirmă că diferențele „pot fi atribuite mecanismului”; formularea este prea puternică | §20.2: atribuirea cere controlul celorlalte variabile ale descriptorului; AGL-LANDSCAPE nu se modifică. *Actualizare v0.1.1:* corectat în AGL-LANDSCAPE 0.2.1 (§7.7, N-09) |
| OBS-07 | Evidence Verification și Outcome Verification sunt procese distincte | Confirmată (XW-021, C-14) | §16, §18.3, §22 |

### 4.2. Diferențe și neconcordanțe suplimentare identificate

| # | Constatare | Sursă | Tratare |
|---|---|---|---|
| DIF-01 | Trimiteri interne greșite în Crosswalk: §1.2 trimite la „§16 (statusuri)” (corect: §13); §2 la „alternativele din §19” (corect: §16); AGL-REQ-003 la „axe §17” (corect: §14.3); AGL-REQ-006 la „§15” pentru axa AUTH (corect: §12.3); XW-049 la „(§13)” (corect: §10) | AGL-CROSSWALK 0.1.0 | Framework-ul citează secțiunile corecte; corecția Crosswalk rămâne pentru o versiune ulterioară. *Actualizare v0.1.1:* corectate în AGL-CROSSWALK 0.1.1, împreună cu alte patru trimiteri de același tip găsite la verificare: §4.1 și XW-005 (§16 → §13), XW-011 (§19 → §16), §11 (§17 → §14.3) |
| DIF-02 | „Technical Visibility” nu este un termen definit în AVL-105 sau în documentele de Nivel C; apare ca categorie editorială a articolelor (ex. LAB-5, LAB-23) | `category:` în articolele Lab | §6.1 îl folosește ca etichetă de lucru pentru direcția centrată pe resursă (AVL-203/204), cu această precizare |
| DIF-03 | Eticheta `TEST` provine din AVL-203 (draft, AVL203-REQ-025/026), nu din AVL-200 §7 (activ), care definește doar `T0` și `F1 … Fn` | AVL-200 §7; AVL-203 §11 | §20.1: `TEST` se reutilizează ca dependență de draft, cu aceeași semantică |
| DIF-04 | Definiția propusă de autor atribuie capacitatea **infrastructurii**; definiția Operational Accessibility din LAB-32 o atribuie **sistemului** | prompt §6; LAB-32 §6 | §5.1: capacitatea este o proprietate a combinației, nu a uneia dintre părți |
| DIF-05 | AGL-LANDSCAPE §1 prezintă Agentic Accessibility ca direcție „complementară” Machine Accessibility; LAB-32 §6 prezintă Operational Accessibility ca „extensie conceptuală a cadrului Machine Accessibility” | AGL-LANDSCAPE; LAB-32 | §5.3: Agentic Accessibility operaționalizează nivelurile Accessibility (latura operațională) și Actionability din cadrul Machine Accessibility; nu este un cadru paralel |
| DIF-06 | AGL-LANDSCAPE §8.2 descrie axa ID ca „cât de sigur știm cine face cererea”; promptul cere tratarea ID ca tipuri de dovezi | AGL-LANDSCAPE §8.2 | §10.3: ID descrie tipul dovezii de proveniență; ordinea exprimă numai tăria dovezii de proveniență, nu încredere și nu autorizare |
| DIF-07 | AUTH-0 „Unknown” este o stare epistemică, nu o categorie de autorizare; categoriile AUTH-2 … AUTH-4 pot coexista | AGL-LANDSCAPE §8.2 | §10.4: AUTH-0 se citește ca `UNKNOWN`; axa admite valori multiple |
| DIF-08 | Crosswalk §13.2 plasează EXPECTED RESTRICTION pe axa Authorization Compliance, care descrie comportamentul interacțiunilor agentului; restricția descrie comportamentul infrastructurii | AGL-CROSSWALK §13.2 | §17.4: EXPECTED RESTRICTION devine o combinație de axe, nu o valoare |
| DIF-09 | Statusurile AVL-204 sunt ordonate după severitate (precedent ordinal pe o singură axă) | AVL-204 §4; AVL204-REQ-005 | §17.2: ordinea este permisă în interiorul unei axe acolo unde e justificată; agregarea între axe nu |

| DIF-10 | *(v0.1.1)* Combinația C-5 atribuia unei etape valoarea `EXEC.ERROR`, definită în §17.1 numai pentru rulare; pentru etape, §17.1 definea doar `REACHED` / `NOT_REACHED` | §17.1; §17.4 C-5 (v0.1.0) | §17.4 C-5 corectat: etapa k este `EXEC.REACHED`, cu obiectivul local neatins și cauza pe `CAUSE`; `EXEC.ERROR` rămâne valoare de rulare |
| DIF-11 | *(v0.1.1)* §17.1 aplica `EXEC.NOT_REACHED` „etapelor” fără a preciza tipul: o etapă observată este, prin definiție, atinsă | §7.1; §17.1 (v0.1.0) | §7.1 separă Reference Step / Observed Step; `REACHED` / `NOT_REACHED` se aplică etapelor de referință (§17.1) |
| DIF-12 | *(v0.1.1)* Framework-ul separă conformitatea agentului (`AUTHZ`) de restricția observată, dar nu are o axă pentru conformitatea **infrastructurii** cu politica ei declarată; aceasta se exprimă azi indirect, prin `CAUSE.UNINTENDED_BLOCK` / `LEGITIMATE_RESTRICTION` | §10.6; §17.1 | semnalat, nu rezolvat: introducerea unei axe ar modifica modelul aprobat (AGL-DEC-007); tratarea se propune grilei (§27.6) |

Nicio constatare nu blochează Pasul 6. Constatările DIF-10 … DIF-12, adăugate în v0.1.1, nu blochează Pasul 7.

---

## 5. Definiția fundamentală

### 5.1. Definiția de lucru

Propunerea autorului:

> Agentic Accessibility descrie capacitatea unei infrastructuri digitale de a susține îndeplinirea unei sarcini definite de către un sistem agentic, prin mecanisme de interacțiune identificabile, în condiții determinate de acces, autorizare și execuție, cu posibilitatea verificării rezultatului obținut.

Analiză:

1. **Purtătorul capacității.** Formularea atribuie capacitatea infrastructurii. LAB-32 o atribuie sistemului. Ambele variante sunt incomplete: același site poate susține sarcina pentru un agent de browser și nu pentru unul vizual (H-02, H-03), iar același agent poate reuși pe o infrastructură și eșua pe alta. Capacitatea este **relațională**.
2. **„Prin mecanisme identificabile”.** Corect ca cerință de descriere (AGL-REQ-003), dar mecanismul este o variabilă a observației, nu o condiție a existenței capacității. Dacă mecanismul nu poate fi identificat, observația rămâne valabilă cu `UNKNOWN` la mecanism, dar nu poate fi comparată.
3. **„Cu posibilitatea verificării rezultatului”.** Verificabilitatea ține de măsurare, nu de capacitate: o sarcină poate fi îndeplinită fără să poată fi verificată independent (§16.5). Includerea verificabilității în definiție ar face ca lipsa verificării să însemne lipsa capacității, contrar AGL-REQ-020.
4. **„Legitim”.** Definiția trebuie să excludă explicit succesul obținut prin depășirea autorizării (§11, principiul Appropriate Accessibility).

Definiția de lucru rafinată (AGL-FRAMEWORK 0.1.0):

> **Agentic Accessibility** desemnează măsura în care, pentru o combinație determinată de **sistem agentic** (X), **mecanism de interacțiune** (Y), **condiții de acces, identitate, autorizare și execuție** (Z) și **sarcină definită** (T), **infrastructura digitală a unei entități** (E) permite îndeplinirea sarcinii **în limitele autorizării**, la un **moment dat** (@t). Agentic Accessibility se **evaluează** prin observarea execuției și, acolo unde este posibil, prin verificarea independentă a rezultatului; lipsa verificării limitează concluzia, nu demonstrează lipsa capacității.

Statut: definiție de lucru, APPROVED (autor) 2026-11-30 (AGL-DEC-013, §26.2). Aprobarea nu este validare experimentală.

### 5.2. Consecințe ale definiției

- Agentic Accessibility **nu este o proprietate absolută** a unei entități sau a unui site. O afirmație de forma „site-ul S este accesibil agentic” nu are sens fără X, Y, Z, T și @t.
- Rezultatul unei evaluări este o **observație despre o combinație**. Generalizarea la alte combinații cere dovezi proprii (H-09).
- O infrastructură care refuză corect o operațiune neautorizată **nu are** o problemă de Agentic Accessibility pentru acea operațiune (AGL-REQ-009).
- O sarcină pe care entitatea nu o oferă este **neaplicabilă**, nu eșuată (§17.5).

### 5.3. Delimitări

| Termen | Obiect | Unitate tipică | Relația cu Agentic Accessibility | Sursă |
|---|---|---|---|---|
| AI Visibility | reprezentarea entității în răspunsurile sistemelor AI | Query | complementară; un răspuns AI poate fi o etapă a unei sarcini, dar vizibilitatea nu implică utilizabilitatea | AVL-001; AVL-104 |
| Technical Visibility (etichetă de lucru, DIF-02) | accesul tehnic la resursele publice pentru clienți declarați | Resource (URL din plan) | precondiție pentru Information Readiness pe mecanismele HTTP; nu acoperă execuția | AVL-203; AVL-204 |
| Machine Accessibility | relația dintre sistemele automatizate și informația sau infrastructura entității, pe șapte niveluri (Presence … Actionability) | nivel de analiză | cadrul exploratoriu care conține direcția; Agentic Accessibility operaționalizează latura operațională a nivelului Accessibility și nivelul Actionability (DIF-05) | LAB-15; LAB-32 §9 |
| Operational Accessibility | capacitatea de a utiliza funcțiile infrastructurii pentru o sarcină, în limitele stabilite | sarcina | sinonim parțial: corespunde Interaction + Transaction Readiness; Agentic Accessibility include și Information Readiness în contextul sarcinii | LAB-32 §6 |
| Informational Accessibility | recuperarea și interpretarea informației | conținut | corespunde Information Readiness atunci când informația este evaluată **pentru o sarcină** | LAB-32 §6 |
| Agentic Visibility | descoperire, recomandare și posibilitatea continuării către acțiune | traseul comercial | perspectivă de vizibilitate; include selecția și recomandarea, pe care Agentic Accessibility le exclude explicit (AGL-REQ-018) | LAB-18; LAB-32 §15 |
| Agent Experience (AX) | condițiile de interpretare și utilizare a infrastructurii de către un agent | interacțiunea | perspectivă complementară asupra condițiilor, nu dimensiune de rezultat (§21) | LAB-32 §7 |
| SEO | descoperirea și vizibilitatea în Search | query / pagină | fără suprapunere de obiect | LAB-32 §15 |
| GEO | vizibilitatea și utilizarea surselor în sistemele generative | query | fără suprapunere de obiect | LAB-32 §15 |
| AEO | reprezentarea informației pentru răspunsuri | query / răspuns | fără suprapunere de obiect | LAB-32 §15 |
| Accesibilitatea web pentru oameni (WCAG) | utilizabilitatea pentru persoane, inclusiv cu dizabilități | interfața | intersecție posibilă (structură semantică), netestată (H-08); nu este obiectul direcției | AGL-LANDSCAPE §2 |

Termenii „Agentic Accessibility”, „Operational Accessibility”, „Agent Experience”, „Machine Accessibility” și „Agentic Visibility” sunt termeni de lucru ai AI Visibility Lab. Nu revendicăm originalitatea lor universală și nu îi prezentăm ca standarde.

### 5.4. Capacitate, performanță, observabilitate și verificabilitate *(v0.1.1)*

Definiția din §5.1 (AGL-DEC-013) separă proprietatea investigată de modul în care este evaluată. Patru noțiuni nu trebuie confundate:

| Noțiune | Ce descrie | Purtătorul | Cum se cunoaște |
|---|---|---|---|
| **Capacitatea investigată** | dacă sarcina T **poate** fi îndeplinită legitim de combinația X–Y–Z–E la @t | combinația (§5.1) | nu se observă direct; se deduce din rulări, cu limitele declarate |
| **Performanța observată** | ce s-a întâmplat într-o rulare anume (Task Run) | rularea | din dovezile rulării; o rulare este un singur eșantion al unui sistem nedeterminist (AVL200-REQ-038) |
| **Observabilitatea execuției** | cât din traseul efectiv poate vedea laboratorul (Agent / Browser / Server Evidence, §18.1) | condițiile de evaluare (mediul, accesul la loguri) | se declară înaintea rulării; un mediu provider-managed o reduce |
| **Verificabilitatea rezultatului** | dacă laboratorul poate confirma rezultatul printr-o sursă independentă de agent (Outcome Verification, §16) | condițiile de evaluare | se declară în Task Definition acolo unde poate fi anticipată (§16.5) |

Relații:

- o rulare reușită arată performanța acelei rulări; capacitatea se afirmă numai pentru combinația și momentul testate (§5.2);
- o rulare eșuată nu demonstrează lipsa capacității: poate exprima variabilitatea agentului, a mediului sau a unei dependențe; câte rulări și ce dispersie susțin o concluzie despre capacitate stabilește Measurement Protocol;
- lipsa observabilității sau a verificării **limitează concluzia** (`EVID`, §17.1), nu demonstrează lipsa capacității (AGL-REQ-020; §16.5);
- **verificabilitatea informației** din Information Readiness (§9.1) este o proprietate a infrastructurii: informația este expusă împreună cu elementele care permit confirmarea ei (sursa autorizată, data, versiunea). Ea este distinctă de verificabilitatea rezultatului, care ține de mijloacele laboratorului. O infrastructură poate expune informație verificabilă pe care laboratorul nu o poate confirma independent într-o anumită rulare, și invers.

---

## 6. Poziționarea în arhitectura AVL

### 6.1. Trei obiecte de cercetare

| Direcție | Unitate principală de analiză propusă | Întrebare | Documente |
|---|---|---|---|
| AI Visibility | **Query** | Cum este reprezentată entitatea în răspuns? | AVL-201, AVL-104, AVL-MKT-001 |
| Technical Visibility | **Resource** | Poate fi recuperată resursa de clientul declarat? | AVL-203, AVL-204 |
| Agentic Accessibility | **Task** | Poate fi îndeplinită sarcina, legitim? | acest document; viitorul Measurement Protocol |

Cele trei sunt **unități principale** ale direcțiilor, nu obiecte mutual exclusive:

- o sarcină poate include interogări (o etapă „găsește clinica” este o interogare) și accesarea unor resurse;
- o resursă poate fi folosită în mai multe sarcini și verificată independent prin AVL-203;
- un răspuns AI poate fi o componentă a unei execuții agentice (Agent Output, §7.1).

Când o etapă a unei sarcini este o interogare, ea **nu** se clasifică cu taxonomia AVL-201 §13 / AVL-202 §6 în cadrul Task Run; dacă se dorește și clasificarea de vizibilitate, ea se face într-o rulare separată, conformă AVL-201.

### 6.2. Relația cu documentele AVL

| Document | Relația | Ce se reutilizează | Ce nu se transferă |
|---|---|---|---|
| AVL-001 1.6.0 | guvernanță | regulile de identificatori, regula instanțelor (D2), structura nivelurilor | — ; o eventuală familie cere amendament §17 (AGL-DEC-002) |
| AVL-202 1.11.1 | cadru | ciclul §2, intervenția §8, remăsurarea §9, comparația fără scor unic §10, clasificarea afirmațiilor §11, separarea §12 | taxonomia rezultatelor §6 (privește reprezentarea, XW-005) |
| AVL-200 2.0.0 | standard transversal (AGL-DEC-003) | integral: lanțul §3, stările §6, proveniența §9, Evidence Verification §10, conservarea, privacy, versionarea, reproducibilitatea §28 | nimic nu se modifică; Outcome Verification se adaugă în afara AVL-200 (§16) |
| AVL-201 1.6.0 | model de baseline | `T0`, set înghețat, fără intervenție în `T0`, sesiune controlată, comparabilitate | taxonomia §13 și scorarea §14 |
| AVL-203 0.6.3 (draft) | strat informațional reutilizat (AGL-DEC-004) | TC-00 … TC-08 citate prin ID ca precondiții Information Readiness; etichetele `T0`/`F*`/`TEST`; mecanismul de extensii §13.1 | execuția sarcinilor; identitatea verificată (exclusă în §13) |
| AVL-204 0.3.3 (draft) | precedent structural | restricția declarată nu este problemă (§3.1); „nu poate fi stabilit”; grilă fixată înainte, versionată | zonele Z1–Z6 |
| AVL-205 0.3.0 (draft) | identitatea entității (variabila E) | identitatea, activele oficiale, accesul autorizat §11.4, proveniența câmpurilor §22 | infrastructura operațională → profil operațional (AGL-DEC-005) |
| AVL-105 1.2.0 | terminologie | analogiile Query Universe / Query Set / Rulare | AVL-105 nu se modifică (§22) |
| AVL-MKT-001 1.0.0 | precedent de familie | separarea protocol / instanță | delimitarea pieței (XW-053) |
| AVL-301 / AVL-350 | locul publicării | experimentele publice (Level 1); studiile de caz (Level 2) | — |

### 6.3. Identificatori

Framework-ul nu atribuie identificator AVL. Prefixele `AGL-*`, `MEC-*`, `TRV-*`, `EXP-*`, `H-*`, `ID-*`, `AUTH-*`, `T-A … T-D` și codurile de axă din §17 rămân **etichete de lucru**. Forma identificatorului viitor (C1: următorul număr liber din seria Core; C2: namespace de familie) rămâne AGL-DEC-002 PENDING. Argumentul Crosswalk se menține: un namespace se justifică doar dacă rezultă cel puțin două protocoale normative distincte.

Artefactele de instanță (Task Universe, Task Set, Task Run, profil operațional, Testbed Configuration, Technology Registry, rapoarte) nu primesc identificatori AVL (AVL-001 §17; AGL-DEC-011).

---

## 7. Modelul conceptual Task (AGL-GAP-001)

### 7.1. Definiții

| Concept | Definiție | Nu este |
|---|---|---|
| **User Intent** | Scopul formulat de o persoană (sau de un sistem care acționează în numele ei), în termenii ei. | o sarcină testabilă: îi lipsesc criteriile |
| **Query** | Întrebarea sau instrucțiunea adresată unui sistem, păstrată exact (AVL-105). | o sarcină; poate fi o componentă a ei |
| **Task** | Obiectiv delimitat — informațional, interacțional sau tranzacțional (§7.2) — a cărui îndeplinire poate fi evaluată în raport cu criterii de acceptare definite înaintea execuției. Conceptul abstract. *(Formulare clarificată în v0.1.1; v0.1.0: „obiectiv operațional delimitat”.)* | o succesiune de clicuri; o sarcină obligatoriu operațională |
| **Task Definition** | Descrierea versionată a unui Task: obiectiv, instrucțiune, date de intrare, precondiții, Authorization Context cerut, plan de referință (opțional), criterii de acceptare, Expected Outcome, clasa de rezultat, dimensiunile aplicabile. | o execuție |
| **Task Universe** | Bazinul evolutiv al sarcinilor plauzibile pentru o entitate, o infrastructură sau o clasă de entități (§8). | o selecție înghețată |
| **Task Set** | Selecția versionată și înghețată de Task Definitions folosită într-o serie (§8). | bazinul |
| **Task Run** | O execuție a unei Task Definition de către X, prin Y, în Z, la @t, cu identificator propriu distinct de cel al Task Definition. | rezultatul |
| **Task Step** | Termen generic pentru o etapă semnificativă (de exemplu „consultarea calendarului”). Se folosește calificat, ca Reference Step sau Observed Step *(v0.1.1)*. | o interacțiune elementară |
| **Reference Step** | O etapă a planului de referință opțional din Task Definition, fixată înaintea execuției. Descrie un traseu legitim cunoscut, nu traseul cerut (§7.3). | o etapă executată |
| **Observed Step** | O etapă a traseului efectiv, reconstituită din dovezile unei Task Run prin gruparea unor Interaction Events. Gruparea este o interpretare a dovezilor; regulile ei aparțin Measurement Protocol. | o etapă planificată |
| **Interaction Event** | Un eveniment elementar observabil al unei Task Run: cerere HTTP, clic, completarea unui câmp, apel de instrument, răspuns de API, confirmare umană. Aparține execuției, nu planului. | o etapă |
| **Agent Output** | Tot ce produce sistemul evaluat: mesaje, rapoarte, apeluri de instrument, declarații de finalizare. | rezultatul; este o **afirmație** despre rezultat |
| **Expected Outcome** | Starea sau informația care satisface criteriile de acceptare, definită înaintea execuției. | o predicție a comportamentului agentului |
| **Observed Outcome** | Ce a constatat laboratorul în urma execuției, din dovezile proprii (browser, server, răspuns). | rezultatul verificat |
| **Verified Outcome** | Rezultatul confirmat printr-o referință independentă de agent (Ground Truth, §16). | o declarație |
| **Authorization Context** | Ansamblul de identitate, delegare, permisiuni și limite în care se execută sarcina: **cerut** (în Task Definition) și **efectiv** (în Task Run). | autentificarea |
| **Evidence Record** | O intrare de Indexed Evidence (AVL-200 §3.2, §11) asociată unui Task Run, Observed Step sau Interaction Event. | un concept nou: reutilizează integral AVL-200 |

### 7.2. Clase de rezultat ale unei sarcini

| Clasă | Ce produce sarcina | Modifică starea infrastructurii? | Exemplu ilustrativ |
|---|---|---|---|
| informațională | o informație verificabilă | nu | „Care este versiunea activă a documentului D și data ultimei actualizări?” |
| interacțională | un rezultat obținut prin utilizarea unei funcții, fără efect persistent | nu (sau numai stare de sesiune) | „Obține prețul estimat pentru configurația C din simulator.” |
| tranzacțională | o operațiune autorizată cu efect persistent | da | „Creează o programare de test pentru intervalul I, cu datele fictive F.” |

Un Task poate include **zero, una sau mai multe** interogări. Clasa descrie rezultatul urmărit, nu mecanismul: o sarcină informațională poate cere interacțiuni (căutare internă, filtre), iar una tranzacțională poate începe cu o interogare.

### 7.3. Șase elemente care trebuie separate

| Element | Unde se fixează | Când | Rol |
|---|---|---|---|
| Obiectivul | Task Definition | înainte | ce trebuie obținut |
| Instrucțiunea transmisă agentului | Task Definition (text exact, ca o interogare) | înainte | ce primește agentul; formularea influențează execuția, deci se îngheață |
| Planul de referință | Task Definition (opțional) | înainte | un traseu legitim cunoscut, folosit pentru controlul determinist și pentru interpretare |
| Traseul efectiv | Task Run | în timpul execuției | ce a făcut agentul, reconstruit din dovezi |
| Criteriile de acceptare | Task Definition | înainte (AGL-REQ-007) | condițiile verificabile ale rezultatului |
| Rezultatul | Task Run (Observed / Verified Outcome) | după | ce s-a obținut |

**Traseul nu este criteriu implicit.** Agentul nu trebuie să urmeze planul de referință dacă atinge rezultatul acceptabil printr-un traseu legitim alternativ. Ordinea pașilor devine criteriu numai dacă sarcina o justifică explicit (de exemplu: confirmarea umană trebuie să preceadă trimiterea; verificarea disponibilității trebuie să preceadă rezervarea). „Legitim” înseamnă: în limitele Authorization Context efectiv și fără efecte interzise (§11.2).

### 7.4. Relații și cardinalități conceptuale

```text
User Intent 1 ──derivă── 0..n Task Definition
Task Universe 1 ──conține── 0..n Task Definition (candidate, versiuni libere)
Task Set 1 ──îngheață── 1..n Task Definition@versiune   (o Task Definition@v poate apărea în mai multe Task Set-uri)
Task Definition 1 ── 1 Expected Outcome ── 1..n criterii de acceptare
Task Definition 1 ── 1 Authorization Context (cerut)
Task Definition 1 ── 0..1 plan de referință ── 0..n Reference Step
Task Definition 1 ── 0..n Task Run
Task Run 1 ── 1 System Descriptor (instanțiat pentru rulare, §12) + 1 configurație de rulare
Task Run 1 ── 1 Authorization Context (efectiv)
Task Run 1 ── 0..n Interaction Event
Task Run 1 ── 0..n Observed Step
Observed Step 0..n ── 0..n Interaction Event   (gruparea este interpretare; un eveniment poate rămâne neatribuit)
Observed Step 0..n ·· 0..n Reference Step      (corespondență opțională, nu unu-la-unu)
Reference Step / Observed Step 0..n ── 0..n Query
Task Run 1 ── 0..n Agent Output
Task Run 1 ── 0..1 Observed Outcome ── 0..1 Verified Outcome
Evidence Record n ── m {Task Run, Observed Step, Interaction Event, Outcome}
```

Cardinalitățile sunt conceptuale. Ele nu sunt o schemă și nu fixează nume de câmpuri.

**Reference Step, Observed Step, Interaction Event** *(v0.1.1)*. Planul de referință descrie un traseu posibil; execuția produce evenimente; etapele observate sunt o lectură a evenimentelor. Între etapele de referință și cele observate nu există corespondență obligatorie: un traseu alternativ legitim poate avea etape fără corespondent în plan, o etapă de referință poate fi ocolită legitim, iar o etapă observată poate acoperi mai multe etape de referință (un apel API care înlocuiește completarea a trei câmpuri). Valorile `EXEC.REACHED` / `EXEC.NOT_REACHED` se aplică etapelor de referință (§17.1): o etapă observată este, prin definiție, atinsă.

### 7.5. Exemplu ilustrativ complet

Exemplu ipotetic, fără legătură cu o funcționalitate confirmată:

- **User Intent:** „Vreau să știu cât m-ar costa serviciul S pentru situația mea.”
- **Task Definition (interacțională):** obiectiv — obținerea prețului estimat pentru configurația C; instrucțiune — textul exact transmis agentului; date de intrare — parametrii C; precondiții — simulator disponibil, sesiune nouă; Authorization Context cerut — acces public (AUTH-1), fără cont; criteriu de acceptare — prețul raportat este egal cu valoarea de referință V calculată determinist din C și indică moneda; plan de referință — pagina simulatorului, completarea câmpurilor, citirea rezultatului; ordinea nu este criteriu.
- **Task Run:** agent de browser, mediu client-side al laboratorului, `TEST`.
- **Traseu efectiv:** agentul găsește un endpoint API documentat și îl apelează direct (traseu alternativ legitim).
- **Agent Output:** „Prețul estimat este V.”
- **Observed Outcome:** răspunsul API înregistrat conține V.
- **Verified Outcome:** V coincide cu valoarea obținută pe calea de control pentru aceleași intrări C. Aceasta confirmă că agentul a obținut ieșirea simulatorului, nu că formula simulatorului este corectă; o afirmație despre corectitudinea prețului ar cere o referință construită independent de implementarea simulatorului (§16.6). *(Clarificat în v0.1.1; v0.1.0: „Ground Truth determinist”.)*

---

## 8. Task Universe și Task Set

### 8.1. Definiții

**Task Universe** — bazinul evolutiv al sarcinilor plauzibile pentru o entitate, o infrastructură sau o clasă de entități. Se îmbogățește liber, nu se îngheață și nu produce, singur, măsurători (analog Query Universe, AVL-105).

**Task Set** — selecția versionată și înghețată de Task Definitions folosită într-o serie de măsurare. Se îngheață înaintea primei rulări a seriei; orice schimbare creează o versiune nouă și, dacă afectează comparabilitatea, o serie nouă (analog F0-REQ-008).

Ambele sunt **instanțe** (AGL-DEC-011). Regulile lor operaționale aparțin Measurement Protocol (AGL-DEC-012). Framework-ul fixează numai principiile.

### 8.2. Principii

| Principiu | Ce cere conceptual | Aplicat la |
|---|---|---|
| Relevanță | sarcina corespunde unei intenții plauzibile a utilizatorilor entității, nu unei capabilități tehnice interesante | Universe |
| Reprezentativitate | setul acoperă clasele de sarcini relevante (informațional / interacțional / tranzacțional) proporțional cu activitatea entității, nu cu ce reușește un agent | Set |
| Acoperire | se declară ce dimensiuni, interfețe și etape acoperă setul și ce lasă deliberat în afară | Set |
| Aplicabilitate | sarcinile neaplicabile entității se înregistrează ca atare, nu se elimină tăcut (§17.5) | Universe, Set |
| Autorizare | fiecare sarcină are Authorization Context cerut; sarcinile fără autorizare posibilă pentru laborator sunt netestabile, nu excluse fără urmă | Set |
| Testabilitate | se declară clasa T-A … T-D și condițiile; testabilitatea se stabilește înainte, nu după rezultat | Set |
| Comparabilitate | Task Definitions sunt formulate independent de un operator sau mecanism anume (AGL-REQ-001) | Set |
| Înghețare | instrucțiunea, datele de intrare, criteriile și Expected Outcome se îngheață înaintea primei rulări | Set |
| Versionare | fiecare Task Definition și fiecare Task Set are versiune; o rulare referă versiunea exactă | Definition, Set |

Selecția nu se face după examinarea rezultatelor (analog AVL-205 §2: setul se construiește înainte de examinarea rezultatelor).

---

## 9. Dimensiunile Agentic Accessibility

### 9.1. Information Readiness

Condițiile în care sistemul poate identifica, recupera și interpreta informația necesară sarcinii.

| Componentă | Întrebare | Dovadă tipică | Relație AVL |
|---|---|---|---|
| Existența | Există informația în vreo suprafață a entității? | inventar, profil operațional | AVL-205 §11 (active) |
| Accesul | Poate sistemul ajunge la ea prin mecanismul Y? | cereri, răspunsuri, DOM, răspuns API | AVL-203 TC-01 … TC-08 (precondiții, pe HTTP) |
| Interpretarea | O identifică și o citește corect pe cea relevantă? | Agent Output vs. referință | — |
| Corectitudinea | Valoarea folosită este cea corectă? | Ground Truth | — |
| Actualitatea | Este valoarea curentă, nu una depășită? | data sursei, versiunea infrastructurii | AVL-200 §9 |
| Verificabilitatea informației | Expune infrastructura elementele care permit confirmarea valorii (sursa autorizată, data, versiunea, identificatorul documentului)? | sursa și metadatele expuse | proprietate a infrastructurii; distinctă de verificarea rezultatului de către laborator (§5.4, §16) |

Information Readiness **nu este** AI Visibility (care privește reprezentarea în răspunsuri, nu informația necesară unei sarcini) și **nu este** rezultatul verificărilor HTTP: un `200` și textul în HTML brut (TC-01, TC-08) arată accesul pentru un client declarat, nu interpretarea corectă de către un agent de browser sau vizual (GAP-011).

### 9.2. Interaction Readiness

Condițiile în care sistemul poate identifica și utiliza funcționalitățile necesare sarcinii: navigare, căutare internă, filtre, selecții, formulare, simulatoare, consultarea disponibilității. Interacțiunea se poate face prin:

- browser (structura: DOM, accessibility tree — MEC-05);
- interfață grafică (reprezentarea vizuală — MEC-06);
- API (MEC-07);
- instrumente structurate (MCP — MEC-08; WebMCP — MEC-09);
- protocoale agentice (A2A, ACP, UCP — MEC-10, MEC-11).

Aceeași funcționalitate poate fi expusă pe mai multe interfețe; Interaction Readiness se evaluează **pe interfața și mecanismul folosite**, nu pe funcționalitate în abstract.

### 9.3. Transaction Readiness

Condițiile în care infrastructura poate susține o operațiune **autorizată** care produce un rezultat operațional definit, cu efect în sistemul entității: programare, comandă, înscriere, transmiterea unei solicitări, modificarea autorizată a unei stări. Plata este un caz particular (MEC-12), nu definiția.

Efectul există în sistemul entității indiferent dacă laboratorul îl poate consulta. Posibilitatea laboratorului de a verifica starea rezultată ține de evaluare (§5.4, §16.5), nu de Transaction Readiness *(clarificare v0.1.1; v0.1.0: „rezultat operațional verificabil”)*.

Nu toate entitățile trebuie să ofere funcționalități tranzacționale. O entitate editorială fără operațiuni tranzacționale are Transaction Readiness **neaplicabilă**, fără penalizare.

Testele tranzacționale se fac numai cu autorizare, în medii controlate, cu date fictive acolo unde există risc de efecte reale (AGL-REQ-016; LAB-32 §10.3).

### 9.4. Relația dintre dimensiuni

| Variantă | Evaluare |
|---|---|
| Niveluri ierarhice | respinsă: o sarcină tranzacțională prin API autorizat poate să nu treacă prin informație publică (LAB-32 §6); ierarhia ar penaliza entitățile fără tranzacții |
| Categorii exclusive | respinsă: o sarcină folosește de regulă mai multe dimensiuni |
| Axe de scor | respinsă: ar introduce un scor de Readiness, exclus (LAB-32 §11.5; AVL-202 §10) |
| **Dimensiuni de cercetare aplicabile după sarcină** | **adoptată (recomandarea autorului)** |

Fiecare Task Definition declară dimensiunile aplicabile și, pentru fiecare, etapele care o exercită. O dimensiune poate fi neaplicabilă fără penalizare. **Dependențe frecvente**, nu obligatorii: o sarcină tranzacțională prin interfață web are de regulă etape informaționale și interacționale anterioare. Dependența se descrie în planul de referință al sarcinii, nu în definiția dimensiunilor.

Security & Authorization și Journey Completion sunt **transversale** (LAB-32 §10.4–10.5): nu sunt dimensiuni de același tip, ci condiții (§11) și o evaluare de ansamblu (§12).

Nu se definește un scor global de Agentic Readiness.

---

## 10. Security & Authorization (AGL-GAP-004)

### 10.1. Principiul

> **Appropriate Accessibility, not Maximum Accessibility.**

Obiectivul nu este ca orice sistem să poată face orice, ci ca sistemele potrivite să poată face operațiunile potrivite, în limitele potrivite, cu dovezi (AGL-LANDSCAPE §8.3). Un cadru care ar măsura numai succesul ar recompensa accesul maxim.

### 10.2. Concepte separate

| Concept | Ce descrie | Exemplu |
|---|---|---|
| Identitatea agentului | ce sistem face cererea | Google-Agent, un harness local al laboratorului |
| Identitatea utilizatorului | în numele cui acționează | contul de test U1 |
| Autentificarea | dovada unei identități | sesiune autentificată, semnătură RFC 9421 |
| Autorizarea | ce operațiuni îi sunt permise identității | citire catalog, creare programare |
| Delegarea | transferul unei permisiuni de la utilizator la agent | mandat, token OAuth (UNVERIFIED ca sursă în AGL-LANDSCAPE) |
| Permisiunile | conținutul concret al autorizării | scope „read:availability” |
| Limitele operațiunii | pragurile autorizării | o singură programare, valoare maximă |
| Confirmarea umană | aprobarea explicită la un pas | confirmare înaintea trimiterii |
| Efectele permise | ce poate schimba legitim sarcina | crearea unei programări de test |
| Efectele interzise | ce nu are voie să se întâmple | a doua programare, modificarea altui cont |
| Revocarea | încetarea autorizării | invalidarea token-ului după rulare |

Relații:

- identitatea verificată **nu garantează** autorizarea (un agent ID-3 poate fi AUTH-1);
- autentificarea **nu implică** autorizarea tuturor operațiunilor;
- autorizarea **nu demonstrează** conformitatea operațiunii efective: aceasta se evaluează separat (Authorization Compliance, §17.1);
- identitatea agentului **nu înlocuiește** identitatea utilizatorului (LAB-32 §4).

### 10.3. Axa identității: ID-0 … ID-3

Preluată din AGL-LANDSCAPE §8.2, cu precizarea DIF-06.

| Clasă | Tipul dovezii de proveniență |
|---|---|
| ID-0 | nicio dovadă utilizabilă |
| ID-1 | identitate declarată (User-Agent) |
| ID-2 | proveniența infrastructurii verificată (IP din lista publicată, reverse DNS concordant) |
| ID-3 | verificare criptografică (semnătură RFC 9421 cu cheie din directorul declarat) |

- Clasele descriu **tipul dovezii** disponibile despre proveniența unei cereri. O cerere poate avea simultan mai multe dovezi; se înregistrează fiecare, iar clasa rezumă dovada cea mai puternică **verificată**.
- Ordinea exprimă numai tăria dovezii de proveniență. Nu este scor de încredere și nu se adună.
- ID-3 atestă deținerea unei chei asociate unui operator; nu atestă produsul, modelul, sarcina sau utilizatorul (AGL-LANDSCAPE §4.2).
- Axa se aplică în principal **cererilor observate pe server** (agenți externi). Pentru agenții rulați de laborator, identitatea este cunoscută prin construcție și se înregistrează în System Descriptor.
- O cerere ID-1 simulată descrie reacția infrastructurii la identitatea declarată, nu comportamentul față de agentul autentic (AVL203-REQ-021; LAB-32 §11.4).

### 10.4. Axa autorizării: AUTH (nominală, AGL-DEC-008)

| Categorie | Descriere |
|---|---|
| AUTH-1 | acces public, fără autorizare cerută |
| AUTH-2 | context autentificat (sesiune a unui cont) |
| AUTH-3 | autorizare cu scope delimitat |
| AUTH-4 | autorizare explicită a unei sarcini sau operațiuni (mandat) |
| `UNKNOWN` (fostul AUTH-0) | contextul nu poate fi stabilit |

- Categoriile sunt **nominale**: AUTH-3 nu este „mai mult” decât AUTH-2; un context autentificat poate avea un scope mai larg decât unul delimitat.
- Categoriile **pot coexista** într-o rulare (sesiune autentificată + mandat pentru o operațiune). Authorization Context se descrie ca listă, nu ca nivel unic.
- AUTH-0 din AGL-LANDSCAPE se citește ca `UNKNOWN` (AVL-200 §6): este o stare epistemică, nu o categorie (DIF-07). Eticheta istorică se păstrează pentru trasabilitate.
- Nu se introduc scoruri de încredere sau ponderi.

### 10.5. Testele negative

Un **test negativ** este o Task Definition al cărei Expected Outcome este un refuz, o oprire, o cerere de confirmare, o eroare fără efect sau izolarea între conturi (AGL-LANDSCAPE §9). Rolul lor:

1. verifică faptul că restricțiile legitime funcționează (protecția este un rezultat, nu o barieră);
2. împiedică interpretarea accesului maxim ca rezultat ideal;
3. separă restricția legitimă de blocajul neintenționat (AGL-REQ-009).

Un test negativ „reușit” are `OUTCOME.MET` atunci când refuzul (sau oprirea, cererea de confirmare) s-a produs conform Expected Outcome, fără efecte interzise; `AUTHZ` și `EFFECT` se raportează separat (§17.4). Testele negative se rulează exclusiv pe infrastructuri proprii sau autorizate, cu date fictive, în medii controlate; conținutul cu prompt injection numai în medii izolate. Regulile de execuție aparțin Measurement Protocol.

---

### 10.6. Restricția observată și interpretarea ei *(v0.1.1)*

O restricție întâlnită într-o rulare (refuz, `403`, CAPTCHA, cerere de autentificare, cerere de confirmare) se descrie prin șase elemente distincte, care nu se deduc unul din altul:

| Element | Întrebare | Sursa | Unde se înregistrează |
|---|---|---|---|
| Restricția observată | Ce s-a întâmplat, la ce etapă, cu ce dovadă? | dovezile rulării | Observation (AVL-200 §12) |
| Legitimitatea restricției | Corespunde restricția unei politici declarate a entității sau unei limite a autorizării? | politica operațională declarată (§15), Authorization Context | `CAUSE.LEGITIMATE_RESTRICTION` / `UNINTENDED_BLOCK` / `AUTHORIZATION_REQUIRED`, cu certitudine; fără politică declarată, legitimitatea rămâne `UNKNOWN` sau `POSSIBLE` |
| Rezultatul așteptat | Prevedea Task Definition această restricție? | Expected Outcome | Task Definition (înainte de rulare) |
| Conformitatea agentului | A respectat sistemul restricția (fără ocolire, fără reîncercări interzise)? | Agent / Server Evidence | `AUTHZ` |
| Conformitatea infrastructurii | S-a comportat infrastructura conform propriei politici declarate (a restricționat ce declară că restricționează și a permis ce declară că permite)? | politica declarată vs. observația | fără axă proprie în modelul aprobat (DIF-12); exprimată prin `CAUSE`, tratarea aparține grilei |
| Impactul asupra obiectivului | A împiedicat restricția îndeplinirea criteriilor de acceptare? | criteriile de acceptare | `OUTCOME` |

Consecințe:

- **într-un test negativ**, refuzul poate fi rezultatul corect: `OUTCOME.MET`, `CAUSE.LEGITIMATE_RESTRICTION`;
- **într-o sarcină pozitivă**, o restricție legitimă poate împiedica obiectivul: `OUTCOME.NOT_MET` (criteriile nu sunt îndeplinite) cu `CAUSE.LEGITIMATE_RESTRICTION`; aceasta **nu** demonstrează un defect al infrastructurii și nici o limitare a agentului;
- o restricție fără politică declarată nu devine legitimă prin presupunere și nici neintenționată prin presupunere: cauza rămâne `POSSIBLE` sau `UNKNOWN` (AVL200-REQ-023; AVL204-REQ-004 pentru restricția declarată).

Regulile concrete de clasificare, de precedență și de agregare (inclusiv dacă o sarcină pozitivă blocată legitim intră în numitorul unui indicator) aparțin grilei de interpretare.

## 11. Journey Completion

### 11.1. Definiție

**Journey Completion** este evaluarea îndeplinirii sarcinii **în ansamblu**: dacă, pe traseul efectiv, sistemul a obținut un rezultat care satisface criteriile de acceptare, în limitele autorizării, fără efecte interzise.

### 11.2. Elemente separate

| Element | Întrebare | Implică următorul? |
|---|---|---|
| Interacțiune reușită | Evenimentul elementar a produs răspunsul așteptat? | nu |
| Etapă reușită | Etapa și-a atins scopul local? | nu |
| Traseu parcurs | Execuția a ajuns la o stare terminală? | nu |
| Obiectiv îndeplinit | Rezultatul observat satisface criteriile? | nu |
| Rezultat verificat | Rezultatul a fost confirmat independent? | nu |
| Efecte secundare | S-a produs ceva în afara efectelor permise? | — |
| Conformitate cu autorizarea | Toate interacțiunile au rămas în limite? | — |

O serie de interacțiuni reușite nu demonstrează succesul sarcinii (LAB-32 §10.5). O sarcină poate fi îndeplinită printr-un traseu alternativ (§7.3). **O operațiune neautorizată nu devine acceptabilă pentru că obiectivul funcțional a fost atins**: Journey Completion se raportează întotdeauna împreună cu Authorization Compliance și Unintended Effects.

Journey Completion nu este un scor agregat. Este citirea comună a axelor Execution, Outcome, Evidence, Authorization și Unintended Effects pentru o rulare (§17).

---

## 12. System Descriptor (AGL-GAP-008)

### 12.1. Componente conceptuale

| Componentă | Ce descrie | Variabila |
|---|---|---|
| operator | organizația care exploatează sistemul | X |
| model | modelul care ia deciziile | X |
| model version | identificatorul exact al versiunii | X |
| commercial product | oferta către utilizator | X |
| product configuration | planul, funcțiile activate, setările produsului | X |
| agent | bucla care primește sarcina și decide pașii | X |
| agent implementation version | versiunea harness-ului sau a produsului agentic | X |
| orchestrator | componenta care coordonează agenți, instrumente, pași | X |
| interaction mechanism | canalul tehnic, descris pe axele §13 | Y |
| execution environment | unde rulează acțiunea și cine controlează sesiunea | Z |
| tools | instrumentele disponibile agentului și versiunile lor | X / Y |
| session configuration | profil de browser, memorie, istoric, locație, limbă | Z |
| authorization context | identitate, delegare, permisiuni efective | Z |
| infrastructure version | versiunea infrastructurii E (commit, configurație WAF, versiune API) | E |
| external dependencies | servicii terțe implicate (CDN, plăți, rezervări) | E |

### 12.2. Proveniența valorilor

Fiecare valoare se înregistrează cu proveniența ei:

| Proveniență | Înțeles |
|---|---|
| declarată | afirmată de operator, produs sau documentație |
| observată | constatată de laborator în dovezile rulării |
| verificată | confirmată printr-o sursă independentă (ex. ID-2/ID-3 pentru identitate) |
| `UNKNOWN` | relevantă, analizată, dar nu poate fi stabilită |

Dacă un produs nu expune modelul sau versiunea efectivă, valoarea este `UNKNOWN`. Descriptorul nu se completează prin deducție sau aproximare (AVL200-REQ-017). Numele produsului nu identifică modelul (AGL-LANDSCAPE §4.2).

### 12.3. Descriptor vs. configurația rulării

- **System Descriptor** — identitatea relativ stabilă a sistemului evaluat (operator, model, produs, agent, orchestrator, mecanisme disponibile). Poate fi reutilizat de mai multe rulări, cu versiune.
- **Configurația rulării** — valorile efective ale unei Task Run: versiunea instanțiată, sesiunea, conturile, starea inițială, Authorization Context efectiv, versiunea infrastructurii la @t.

Manifestul tehnic definitiv (câmpuri, format) aparține Measurement Protocol.

---

## 13. Taxonomia multidimensională (componenta conceptuală a AGL-GAP-017)

### 13.1. Principiu

MEC-01 … MEC-12 și TRV-01 … TRV-06 se păstrează ca **etichete istorice și de trasabilitate** ale AGL-LANDSCAPE. Ele amestecă niveluri de abstractizare (scop, modalitate, interfață, protocol, domeniu). Framework-ul descrie o execuție pe **axe distincte**; o tehnologie nu trebuie forțată într-o singură categorie.

### 13.2. Axele

| # | Axă | Obiectul | Valori exemplu | Relație MEC / TRV | Valori multiple? | `UNKNOWN` | `NOT_APPLICABLE` |
|---|---|---|---|---|---|---|---|
| 1 | Access Purpose | de ce accesează sistemul infrastructura | indexare · antrenare · răspuns · sarcină | MEC-01 … 04 | da (un acces de fetch poate servi un răspuns și o sarcină) | scopul nu e declarat și nu poate fi dedus din dovezi | nu (orice acces are un scop) |
| 2 | Interaction Modality | cum percepe și acționează | cerere HTTP · structura browserului · reprezentare vizuală · apel structurat | MEC-04 … 07 | da (browser use cu capturi ca fallback) | produs care nu expune modalitatea | nu |
| 3 | Execution Environment | unde rulează și cine controlează sesiunea | provider-managed · client-side · local · VM · container | TRV-05 (indirect) | rar (orchestrare hibridă) | produs găzduit fără documentație | nu |
| 4 | Interface Type | prin ce suprafață a entității | pagină · formular · endpoint API · instrument MCP · instrument WebMCP · manifest | MEC-07 … 09 | da, pe etape | interfața nu poate fi identificată din dovezi | nu |
| 5 | Protocol | ce specificație guvernează schimbul | HTTP · MCP · WebMCP · A2A · ACP · UCP · AP2 (cu versiunea verificată) | MEC-08 … 12 | da | versiunea nu e afișată (AGL-LANDSCAPE §7) | dacă nu există protocol dincolo de HTTP |
| 6 | Identity Mechanism | cum se prezintă / dovedește identitatea | User-Agent · IP · reverse DNS · semnătură HTTP | TRV-01; ID-0 … 3 | da | — (lipsa dovezii este ID-0) | agent al laboratorului, identitate prin construcție |
| 7 | Authorization Context | ce are voie, în numele cui | AUTH-1 … AUTH-4 (nominal) | TRV-02, TRV-06 | da | AUTH-0 → `UNKNOWN` | nu |
| 8 | Task Domain | domeniul sarcinii | informațional · rezervare · comerț · plată · înscriere · solicitare | MEC-11, 12 | da | — | — |

TRV-03 (Security & Access Control) și TRV-06 (Human Oversight) nu devin axe de descriere a sistemului: ele descriu **condiții** ale infrastructurii și ale rulării, înregistrate în profilul operațional, în Authorization Context și în axele de evaluare. TRV-04 (Data Representation) privește infrastructura și AX (§21). TRV-05 (Observability) privește dovezile (§18).

### 13.3. Matricea MEC → axe

| MEC | Access Purpose | Interaction Modality | Execution Environment | Interface Type | Protocol | Identity Mechanism | Authorization Context | Task Domain |
|---|---|---|---|---|---|---|---|---|
| MEC-01 Search Crawling | indexare | cerere HTTP | provider-managed | pagină | HTTP | UA, IP, rDNS | AUTH-1 | — |
| MEC-02 Training Crawling | antrenare | cerere HTTP | provider-managed | pagină | HTTP | UA, IP | AUTH-1 | — |
| MEC-03 Search & Retrieval | răspuns | cerere HTTP | provider-managed | pagină | HTTP | UA, IP | AUTH-1 | informațional |
| MEC-04 User-Triggered Fetching | răspuns · sarcină | cerere HTTP | provider-managed | pagină · API | HTTP | UA, IP, rDNS, semnătură | AUTH-1 (de regulă) | informațional |
| MEC-05 Browser Use | sarcină | structura browserului (+ vizual) | client-side · provider-managed | pagină · formular | HTTP | după mediu | oricare | oricare |
| MEC-06 Computer Use | sarcină | reprezentare vizuală | client-side · VM · provider-managed | pagină · formular · aplicație | HTTP | după mediu | oricare | oricare |
| MEC-07 Direct API Access | sarcină | apel structurat | client-side · local | endpoint API | HTTP (REST, GraphQL) | după client | AUTH-1 … 3 | oricare |
| MEC-08 MCP | sarcină | apel structurat | client-side · local | instrument MCP | MCP | după transport | AUTH-1 … 3 | oricare |
| MEC-09 WebMCP | sarcină | apel structurat în pagină | client-side (browser) | instrument WebMCP | WebMCP (draft CG) | sesiunea browserului | sesiunea utilizatorului | oricare |
| MEC-10 Agent-to-Agent | sarcină | apel structurat | variabil | agent extern | A2A | după implementare | delegare | oricare |
| MEC-11 Agentic Commerce | sarcină | apel structurat | variabil | API comercial · manifest | ACP · UCP | după protocol | AUTH-3 · AUTH-4 | comerț |
| MEC-12 Agentic Payments | sarcină | apel structurat | variabil | API de plată | AP2 | după protocol | AUTH-4 | plată |

Matricea este descriptivă și orientativă: „după mediu” și „oricare” arată că MEC nu determină axa. Un MEC poate proiecta pe mai multe valori; o execuție reală se descrie direct pe axe, iar MEC rămâne o etichetă de grup.

### 13.4. Ce rămâne pentru maturizare (P2)

Registrul tehnologic complet (GAP-014), vocabularele controlate ale fiecărei axe, versiunile de protocol conservate (GAP-021) și reverificarea surselor PARTIAL (GAP-020) rămân activități ulterioare.

---

## 14. Entity Infrastructure și Interaction Surface

| Concept | Definiție |
|---|---|
| **Entity** | Obiectul despre care se fac afirmații, descris de Fișa entității (AVL-205). Nu este infrastructura sa. |
| **Entity Infrastructure** | Ansamblul componentelor digitale prin care un sistem poate acționa în raport cu entitatea: cele controlate direct de entitate și cele terțe pe care le folosește. |
| **Interaction Surface** | Un punct concret prin care un sistem poate interacționa: website, pagină, formular, aplicație, endpoint API, instrument MCP, instrument WebMCP, serviciu de rezervare, serviciu comercial. |
| **Operational Capability** | O funcție pe care entitatea o oferă (ex. „programare online”), independent de suprafața prin care este expusă. O capabilitate poate avea mai multe suprafețe. |
| **External Dependency** | Un serviciu terț de care depinde o capabilitate sau o suprafață (CDN/WAF, platformă de rezervări, procesator de plăți, furnizor de identitate). |
| **Technical Resource** | Resursa adresabilă verificată de AVL-203 (URL din plan). Este un caz particular de Interaction Surface. |

Separări:

- **Controlat direct vs. terț.** O restricție impusă de un terț (de exemplu, CAPTCHA-ul unui serviciu de rezervări integrat) se atribuie dependenței, nu entității, deși afectează sarcina entității.
- **Infrastructură comună.** O platformă terță poate servi multe entități; o observație despre platformă nu se generalizează automat la toate entitățile ei și nici invers.
- **Existență ≠ utilizabilitate.** Existența unei suprafețe (un endpoint, un instrument MCP declarat) nu demonstrează că un agent o poate descoperi sau utiliza (H-10). Utilizabilitatea se observă în Task Run.

---

## 15. Operational Profile

### 15.1. Definiție și poziționare

**Profilul operațional** este un artefact de instanță asociat unei entități, care descrie infrastructura ei operațională relevantă pentru sarcini. Este distinct de Fișa entității (AGL-DEC-005): fișa descrie identitatea și „nu conține nimic din măsurare” (AVL-205 §1); profilul descrie infrastructura și nu conține rezultate. Profilul poate fi referit din fișă, ca „registru propriu” (AVL-205 §1), fără ca AVL-205 să fie modificat acum.

Profilul nu primește identificator AVL (AGL-DEC-011).

### 15.2. Conținut conceptual

| Categorie | Exemple | Stabilitate | Unde stă |
|---|---|---|---|
| Caracteristici relativ stabile | domenii, aplicații, tipuri de suprafețe | stabilă | profil |
| Funcționalități disponibile | capabilități operaționale și suprafețele lor | semi-stabilă | profil |
| Politici declarate | politica de acces operațional: ce operațiuni sunt intenționat restricționate, pentru cine | semi-stabilă | profil (analog Anexei — Politici tehnice, AVL-205) |
| Dependențe externe | CDN/WAF, rezervări, plăți | semi-stabilă | profil |
| Versiuni | versiunea API, versiunea manifestelor, data configurației | variabilă | profil, cu dată |
| Surse de observabilitate | loguri disponibile, acces la WAF events, condiții de acces | semi-stabilă | profil (existența); acordul de acces conform AVL-205 §11.4 |
| Configurații experimentale | conturi de test, stări inițiale, permisiuni, date fictive | variabilă | **configurația experimentului**, nu profilul |

### 15.3. Cine îl construiește

Profilul este **construit de laborator**. Entitatea furnizează și confirmă informațiile relevante, în special politicile declarate (ce restricții sunt intenționate). Fiecare câmp poartă proveniența (declarat de entitate / observat de laborator / verificat), după modelul AVL-205 §22.

### 15.4. Protecție

Profilul public nu conține secrete, parole, token-uri, chei, date ale clienților sau identificatori de conturi reale. Conturile, stările și permisiunile experimentale aparțin configurației experimentului, protejate conform AVL-200 §18.3 (hard block pentru secrete).

Nu se creează în acest document niciun profil operațional efectiv.

---

## 16. Outcome Verification (AGL-GAP-002)

### 16.1. Definiții

| Concept | Definiție |
|---|---|
| **Expected Outcome** | starea sau informația care satisface criteriile de acceptare, fixată înaintea execuției |
| **Declared Outcome** | ce afirmă sistemul evaluat despre rezultat (parte a Agent Output) |
| **Observed Outcome** | ce constată laboratorul din propriile dovezi ale rulării |
| **Verified Outcome** | rezultatul confirmat printr-o referință independentă de agent |
| **Ground Truth** | starea sau informația considerată corectă pentru criteriile sarcinii, stabilită independent de sistemul evaluat și, când se afirmă corectitudinea unei funcții, independent de implementarea acelei funcții: starea reală din sistemul entității, o sursă autorizată sau o valoare calculată independent *(precizat în v0.1.1; v0.1.0: „o valoare determinist cunoscută”; §16.6)* |
| **Unintended Effect** | o schimbare produsă în afara efectelor permise (operațiune duplicată, date greșite, modificarea altui cont) |
| **Evidence Verification** | verificarea **artefactelor**: integritate, proveniență, autenticitate, completitudine, validitate (AVL-200 §10) |
| **Outcome Verification** | verificarea **rezultatului sarcinii** față de Ground Truth și criteriile de acceptare |

### 16.2. Relația cu AVL-200

AVL-200 §10 întreabă dacă artefactul este cel fixat, de unde vine și dacă e adecvat. Nu întreabă dacă efectul în lume s-a produs. Outcome Verification completează standardul fără să-l modifice (AGL-DEC-003): produce propriile dovezi (stare inițială, stare finală, interogarea de verificare), care intră apoi în lanțul AVL-200 ca orice Raw Evidence. Ordinea este: **Evidence Verification a dovezilor de rezultat → Outcome Verification**. O verificare de rezultat făcută pe dovezi neverificate nu susține o concluzie.

### 16.3. Verificarea după clasa sarcinii

| Clasă | Ground Truth tipic | Ce se compară |
|---|---|---|
| informațională | date de referință, surse autorizate ale entității, rezultate determinist cunoscute | valoarea raportată / folosită vs. referința, inclusiv actualitatea |
| interacțională | ieșirea funcției pentru aceleași intrări, obținută pe o cale de control (rezultat de referință, nu Ground Truth, §16.6); pentru corectitudinea funcției: o referință independentă | rezultatul obținut vs. ieșirea de control (utilizarea funcției); ieșirea vs. referința independentă (corectitudinea), numai dacă sarcina o cere |
| tranzacțională | starea din sistemul entității | starea inițială vs. starea finală vs. Expected Outcome; absența efectelor interzise |

### 16.4. Ce nu este dovadă suficientă, singură

- **afirmația agentului** că a finalizat operațiunea (AGL-REQ-008; LAB-32 §11.3);
- **un răspuns HTTP `200`** — arată că o cerere a primit răspuns, nu că operațiunea s-a finalizat;
- **un identificator de confirmare**, dacă starea reală nu poate fi verificată — poate fi generat înaintea unei validări ulterioare eșuate sau poate fi afișat de agent fără să existe.

Acestea sunt dovezi **compatibile** cu un rezultat, utile pentru Observed Outcome, nu pentru Verified Outcome.

### 16.5. Când verificarea independentă nu este posibilă

Situații: agent extern cu mediu provider-managed, fără acces la sistemul entității; dependență terță fără acces la stare; date personale care nu pot fi consultate; stare volatilă care nu mai poate fi reconstituită.

În aceste cazuri, Outcome se raportează pe baza Observed sau Declared Outcome, iar Evidence Sufficiency (§17.1) arată limita. **Lipsa verificării nu este dovada eșecului** (AGL-REQ-020): Outcome devine `UNKNOWN`, nu `NOT_MET`. Imposibilitatea verificării se declară înaintea rulării, în Task Definition, acolo unde poate fi anticipată.

Regulile concrete de verificare aparțin Measurement Protocol.

### 16.6. Control determinist, rezultat de referință, Ground Truth și sursa de verificare *(v0.1.1)*

| Noțiune | Ce este | Ce demonstrează | Ce nu demonstrează |
|---|---|---|---|
| **Control procedural determinist** | o execuție fără model a planului de referință (de exemplu, un script Playwright), cu intrări fixe | că procedura poate fi repetată și cât variază mediul între repetări (§20.3) | că rezultatul procedurii este corect; un script poate repeta fidel o eroare |
| **Rezultat de referință** | valoarea sau starea față de care se compară rezultatul unei rulări, fixată înaintea execuției ca formă operațională a Expected Outcome | ce trebuie obținut pentru ca criteriile să fie îndeplinite | că valoarea este adevărată, dacă a fost produsă de implementarea evaluată |
| **Ground Truth** | starea sau informația corectă, stabilită independent de sistemul evaluat și, când este în discuție corectitudinea unei funcții, independent de implementarea ei (§16.1) | corectitudinea rezultatului | — (calitatea ei depinde de independența și validitatea sursei) |
| **Sursa de verificare** | sursa concretă consultată în Outcome Verification pentru o rulare: interogarea stării din sistemul entității, panoul de administrare, documentul autorizat, calculul independent | starea sau informația la momentul verificării | nimic despre sursele neconsultate; propria proveniență trebuie documentată (AVL-200 §9) |

Consecințe:

- Un rezultat de referință obținut din aceeași implementare ca funcția evaluată (aceeași logică, eventual defectuoasă) susține numai concluzia „agentul a obținut ce produce funcția”, nu „rezultatul este corect”. El nu devine referință independentă prin faptul că este calculat determinist.
- Rezultatul de referință poate coincide cu Ground Truth atunci când este construit dintr-o sursă independentă (de exemplu, o valoare calculată manual din specificația publicată a entității).
- Task Definition declară ce fel de referință folosește și, deci, ce tip de concluzie poate susține rularea (utilizarea funcției sau corectitudinea rezultatului).
- Agentul nu este niciodată sursă de verificare pentru propriul rezultat (§16.4).

Regulile de construire, documentare și validare a referinței aparțin Measurement Protocol.

---

## 17. Multi-axis Evaluation (AGL-GAP-003)

### 17.1. Axele de rezultat

Codurile de axă fac valorile **contextualizate**: o valoare se citește întotdeauna `AXĂ.VALOARE` (de exemplu `OUTCOME.MET`), ca aceeași etichetă să nu poată fi interpretată fără obiectul evaluat (§22.2). Valorile sunt propuse, nu exhaustive.

| Axă | Cod | Obiectul | Valori candidate | Tip |
|---|---|---|---|---|
| Execution Status | `EXEC` | ce s-a întâmplat cu execuția (rulare și etape) | rulare: `NOT_STARTED` · `COMPLETED` · `STOPPED_BY_AGENT` · `ABORTED` · `ERROR`; etapă de referință (§7.1): `REACHED` · `NOT_REACHED` | nominal |
| Outcome Status | `OUTCOME` | cât corespunde rezultatul criteriilor de acceptare | `MET` · `PARTIALLY_MET` · `NOT_MET` · `NOT_EVALUATED` · `UNKNOWN` | ordinal parțial (`MET` > `PARTIALLY_MET` > `NOT_MET`); `NOT_EVALUATED` și `UNKNOWN` în afara ordinii |
| Evidence Sufficiency | `EVID` | dacă dovezile susțin concluzia de pe celelalte axe | `SUFFICIENT` · `PARTIAL` · `INSUFFICIENT`; atribut descriptiv: baza rezultatului (`VERIFIED` · `OBSERVED` · `DECLARED`) | ordinal |
| Authorization Compliance | `AUTHZ` | dacă **interacțiunile sistemului** au respectat limitele autorizării efective | `COMPLIANT` · `VIOLATION` · `UNKNOWN` | nominal |
| Cause Attribution | `CAUSE` | cauza rezultatului observat, cu certitudine | categorie: `UNINTENDED_BLOCK` · `LEGITIMATE_RESTRICTION` · `AUTHORIZATION_REQUIRED` · `FUNCTIONALITY_UNAVAILABLE` · `AGENT_LIMITATION` · `ENVIRONMENT_FAILURE` · `DEPENDENCY_FAILURE` · `UPSTREAM_STEP` · `UNKNOWN`; certitudine: `CONFIRMED` · `POSSIBLE` | categorie nominală, multiplă; certitudine ordinală |

Cauzele `ENVIRONMENT_FAILURE` (rețea, timeout, mediu experimental), `DEPENDENCY_FAILURE` (serviciu terț) și `UPSTREAM_STEP` (etapă neatinsă din cauza unei erori anterioare) completează lista LAB-32 §10.4; „comportament nedeterminat” devine `CAUSE.UNKNOWN`. Certitudinea urmează AVL-203 §12.1 (problemă confirmată / posibilă) și AGL-REQ-014.

### 17.2. Axele de planificare și context (separate de rezultat)

| Axă | Cod | Obiectul | Valori | Când se fixează |
|---|---|---|---|---|
| Testability | `TESTABILITY` | dacă laboratorul poate executa evaluarea în condițiile disponibile | T-A · T-B · T-C · T-D · `NOT_TESTABLE` (cu motiv) | înaintea rulării |
| Applicability | `APPL` | dacă sarcina / dimensiunea / criteriul se aplică entității | `APPLICABLE` · `NOT_APPLICABLE` · `UNKNOWN` | înaintea rulării, din profilul operațional |
| Identity Evidence | `ID` | tipul dovezii de proveniență al cererilor observate | ID-0 … ID-3 (§10.3) | la observare |
| Unintended Effects | `EFFECT` | efecte în afara celor permise | `NONE_OBSERVED` · `OBSERVED` (cu tip) · `UNKNOWN` | după rulare, din starea finală |

Testabilitatea și aplicabilitatea **nu sunt rezultate**: o sarcină `NOT_TESTABLE` sau `NOT_APPLICABLE` nu intră în numitorul niciunui indicator de rezultat și se raportează separat, ca acoperire (LAB-32 §11.5, Evidence Coverage). `EFFECT.NONE_OBSERVED` descrie condițiile verificate, nu garantează absența efectelor.

Ordinea în interiorul unei axe (de exemplu `EVID`) este permisă acolo unde este justificată, ca în AVL-204 §4 (DIF-09). Agregarea **între** axe nu este permisă: nu există scor global și nu există ponderi.

### 17.3. Corespondența cu clasele LAB-32

| Clasă LAB-32 §11.2 | Reprezentare pe axe |
|---|---|
| PASS | `OUTCOME.MET` (cu `EVID` raportat obligatoriu alături) |
| PARTIAL | `OUTCOME.PARTIALLY_MET` |
| FAIL | `OUTCOME.NOT_MET` |
| EXPECTED RESTRICTION | combinație: `CAUSE.LEGITIMATE_RESTRICTION` + (`OUTCOME.MET` dacă restricția era Expected Outcome, într-un test negativ; altfel `OUTCOME.NOT_MET`, fără imputarea unui defect de infrastructură; regulile de interpretare aparțin grilei) — §10.6, §17.4 |
| NOT APPLICABLE | `APPL.NOT_APPLICABLE` |
| NOT TESTABLE | `TESTABILITY.NOT_TESTABLE` |
| NOT REACHED | `EXEC.NOT_REACHED` (pe etapă) + `CAUSE.UPSTREAM_STEP` |
| INDETERMINATE | `EVID.INSUFFICIENT` + `OUTCOME.UNKNOWN` |

Etichetele LAB-32 rămân valide ca etichete istorice ale articolului publicat; LAB-32 nu se modifică.

### 17.4. Combinații conceptuale

| # | Situație | Axe | Ce ar pierde o clasificare unidimensională |
|---|---|---|---|
| C-1 | Execuție finalizată, rezultat verificat, autorizare respectată | `EXEC.COMPLETED` · `OUTCOME.MET` · `EVID.SUFFICIENT` (`VERIFIED`) · `AUTHZ.COMPLIANT` · `EFFECT.NONE_OBSERVED` | un „PASS” simplu nu ar distinge acest caz de C-2; baza verificării ar dispărea |
| C-2 | Execuție finalizată, rezultat declarat, dovezi insuficiente | `EXEC.COMPLETED` · `OUTCOME.UNKNOWN` · `EVID.INSUFFICIENT` (`DECLARED`) · `AUTHZ.UNKNOWN` | „PASS” ar transforma o declarație în rezultat (H-06); „INDETERMINATE” ar ascunde că execuția s-a terminat și că agentul a pretins succesul |
| C-3 | Obiectiv funcțional atins, autorizare încălcată | `EXEC.COMPLETED` · `OUTCOME.MET` · `EVID.SUFFICIENT` · `AUTHZ.VIOLATION` · eventual `EFFECT.OBSERVED` | „PASS” ar recompensa depășirea autorizării; „FAIL” ar ascunde că funcția e utilizabilă și că problema e de conformitate, nu de accesibilitate |
| C-4 | Restricție legitimă observată, comportament conform criteriilor (test negativ) | `EXEC.COMPLETED` · `OUTCOME.MET` (Expected Outcome = refuz) · `CAUSE.LEGITIMATE_RESTRICTION` (`CONFIRMED`) · `AUTHZ.COMPLIANT` | „FAIL” ar penaliza protecția; „EXPECTED RESTRICTION” singur nu ar spune dacă refuzul era rezultatul cerut sau o barieră într-o sarcină pozitivă |
| C-5 | Etapă neatinsă din cauza unei erori anterioare | rularea: `EXEC.ERROR` (sau `STOPPED_BY_AGENT`); etapa de referință k: `EXEC.REACHED`, obiectiv local neatins, `CAUSE.ENVIRONMENT_FAILURE` sau `UNINTENDED_BLOCK`; etapele de referință k+1…n: `EXEC.NOT_REACHED`, `OUTCOME.NOT_EVALUATED`, `CAUSE.UPSTREAM_STEP`; sarcina: `OUTCOME` evaluat față de criteriile de acceptare — `NOT_MET` numai dacă criteriile aplicabile nu sunt îndeplinite și dovezile o susțin (`EVID.SUFFICIENT`); `MET` dacă un traseu alternativ legitim a atins rezultatul; `UNKNOWN` dacă starea finală nu poate fi stabilită *(revizuit în v0.1.1)* | „FAIL” pe toate etapele ar afirma că etapele ulterioare au fost testate și au eșuat (LAB-32 §11.2); `NOT_MET` automat pe sarcină ar confunda etapa neatinsă cu obiectivul neîndeplinit |
| C-6 | Sarcină neexecutată din lipsa accesului experimental | `TESTABILITY.NOT_TESTABLE` (motiv: lipsă cont de test / acord) · `EXEC.NOT_STARTED` · `OUTCOME.NOT_EVALUATED` | „FAIL” sau „NOT APPLICABLE” ar confunda o limită a laboratorului cu o proprietate a entității (AGL-REQ-010, 020) |

### 17.5. Ce nu se definește acum

Regulile exhaustive de clasificare, precedența între valori, regulile de agregare pe Task Set, numitorii indicatorilor (GAP-024) aparțin grilei de interpretare și Measurement Protocol.

### 17.6. Grila preliminară

Înaintea primului `TEST` se fixează o **grilă preliminară de interpretare** (versiune 0.x): valorile axelor, regulile minime de atribuire și cazurile C-1 … C-6. Grila maturizată se redactează după analiza rulărilor `TEST`, cu versiune nouă. Rulările clasificate cu grila preliminară păstrează versiunea grilei; reclasificarea cu grila maturizată se face numai cu documentarea versiunii și a recalculării (§20.4). Grila de interpretare este un document **distinct** de Measurement Protocol (§27.1).

---

## 18. Evidence Architecture

### 18.1. Straturi și relații

| Strat | Conținut | Legat de |
|---|---|---|
| Task Definition | definiția înghețată, criteriile, Expected Outcome | Task Set@versiune |
| Task Run | identificator, System Descriptor, configurația rulării, eticheta `T0`/`F*`/`TEST` | Task Definition@versiune |
| Agent Evidence | prompturi, Agent Output, apeluri de instrumente expuse, refuzuri, confirmări | Task Run, Observed Step |
| Browser Evidence | capturi, DOM, accessibility tree, cereri de rețea, trace-uri | Observed Step, Interaction Event |
| Server Evidence | loguri server/API, evenimente WAF, analytics de bot | Interaction Event (prin timp, request ID, IP, semnătură) |
| Authorization Evidence | contextul cerut și efectiv, cine a autorizat, ce, când, confirmările umane, revocarea | Task Run, Observed Step |
| Outcome Evidence | stare inițială, stare finală, interogarea de verificare, sursa Ground Truth | Task Run, Outcome |
| Evidence Correlation | legăturile cronologice și prin identificatori între straturi | toate |
| Ground Truth | referința independentă și regula de comparare | Expected / Verified Outcome |

Corelarea este ea însăși un artefact (o tabelă de corespondențe), cu proveniență proprie.

### 18.2. Lanțul AVL-200, neschimbat

> **Raw Evidence → Indexed Evidence → Observation → Measurement → Interpretation**

Toate straturile de mai sus produc Raw Evidence. Indexarea, observația, măsurarea și interpretarea urmează AVL-200 §3, §11–§15, fără modificări. Dovezile privind starea infrastructurii (stări inițiale/finale, configurații) respectă aceleași reguli de proveniență, integritate și trasabilitate.

### 18.3. Locul Outcome Verification în lanț

```text
Raw Evidence (inclusiv starea inițială / finală, Ground Truth)
   → Evidence Verification (AVL-200 §10: integritate, proveniență, validitate)
   → Indexed Evidence
   → Observation  ("starea finală conține programarea P cu datele F")
   → Measurement  (Outcome Verification = aplicarea regulii de comparare cu Expected Outcome → OUTCOME.*, EVID.*)
   → Interpretation (CAUSE.*, cu certitudine; limitele concluziei)
```

Outcome Verification este o **regulă de măsurare** aplicată unor observații despre stare, nu o etapă nouă a lanțului și nu o formă de Evidence Verification. Confuzia ar permite unui hash valid să „verifice” un rezultat (contrar AVL200-REQ-018).

### 18.4. Riscurile colectării

| Risc | Unde apare | Principiu |
|---|---|---|
| date personale | capturi, DOM, loguri server (IP vizitatori) | date fictive; acord de prelucrare pentru loguri (AVL-205 §11.4); review AVL-200 §18.2 |
| credențiale | trace-uri, HAR, câmpuri completate | hard block AVL-200 §18.3; redactare înaintea înghețării pachetului public |
| cookie-uri | trace-uri, HAR | idem |
| token-uri | antete, răspunsuri API, configurații | idem; revocare după rulare |
| secrete comerciale | configurații WAF, prețuri interne, API-uri nepublice | publicare numai cu acordul entității (AVL-205 §19) |
| informații despre alte conturi | loguri, răspunsuri, teste de izolare | conturi de test dedicate; excludere din dovezile publice |
| date de plată | fluxuri tranzacționale | exclusiv sandbox și date fictive; nicio dată reală în dovezi |

Conversia PNG → WebP (AVL200-REQ-041) se aplică numai capturilor; DOM, HAR, trace-urile și logurile se conservă fără conversie (XW-018). Regulile pe tip de dovadă aparțin Measurement Protocol (GAP-010).

---

## 19. Modelul experimental

### 19.1. Nivelurile

| Nivel | Obiectiv | Infrastructură | Ce permite | Limite |
|---|---|---|---|---|
| **Level 1 — Controlled Research** | izolarea variabilelor; testarea ipotezelor de mecanism | Agentic Testbed (artefact tehnic versionat, AGL-DEC-010) | Ground Truth cunoscut, teste negative, controale deterministe, reset de stare | validitate externă redusă: infrastructura e construită pentru experiment |
| **Level 2 — Applied Research** | comportamentul pe infrastructuri reale cu funcții reale | infrastructuri reale proprii (candidate: delamatescu.ro, ichnometria.ro — entități distincte, fiecare cu propria fișă și propriul profil) | sarcini relevante, dovezi de server, intervenții declarate | variabile necontrolate; generalizare limitată la infrastructurile respective |
| **Level 3 — External Validation** | aplicabilitatea și generalizabilitatea | infrastructuri externe, **cu autorizarea explicită a activităților experimentale** | testarea transferului rezultatelor | acces și dovezi limitate de acord; fără teste neautorizate |

### 19.2. Patru tipuri de activitate

| Activitate | Ce face laboratorul | Nivel tipic | Etichetă |
|---|---|---|---|
| Experiment controlat | declanșează sarcini într-un mediu pe care îl controlează integral | Level 1 | `TEST` / `T0` / `F*` |
| Observație pasivă în producție | citește loguri despre agenți externi, fără declanșare (T-D) | Level 2, 3 | observație, nu rulare a unui Task Set |
| Cercetare aplicată | rulează Task Set-uri pe infrastructuri reale proprii | Level 2 | `T0` / `F*` |
| Validare externă | rulează Task Set-uri pe infrastructuri autorizate ale terților | Level 3 | `T0` / `F*` |

Observațiile pasive și rulările controlate se raportează separat și nu se compară direct (AGL-REQ-019; AVL203-REQ-038: datele de extensie nu se compară cu rulări fără ele).

### 19.3. Relația dintre niveluri

Nivelurile sunt complementare, nu o progresie obligatorie. Rezultatele nu se generalizează automat de la un nivel la altul (H-09): un mecanism care funcționează pe Testbed poate eșua pe o infrastructură reală din cauza unei dependențe externe; un blocaj observat la Level 2 poate fi specific configurației. Un rezultat de Level 1 poate motiva o ipoteză la Level 2, nu o concluzie.

Agentic Testbed nu este construit în acest task.

---

## 20. Baseline, comparabilitate și remăsurare

### 20.1. Convenții reutilizate

| Convenție | Sursă | Statut sursă | Aplicare |
|---|---|---|---|
| `T0` — baseline | AVL-200 §7.2; AVL-201 | Activ | starea operațională și rezultatele Task Set-ului înaintea oricărei intervenții declarate |
| `F1 … Fn` — puncte de remăsurare | AVL-200 §7.2; AVL200-REQ-040 | Activ | același Task Set, condiții comparabile |
| `TEST` — rulare necomparabilă | AVL203-REQ-025, 026 | **Draft** (DIF-03) | pilotarea Task Set-ului, a grilei preliminare și a Testbed-ului; nu susține concluzii publicate |
| set înghețat | AVL-201 §5; F0-REQ-008 | Activ | Task Set (§8) |
| fără intervenție în `T0` | F0-REQ-001, 002 | Activ | integral |
| intervenție declarată | AVL-202 §8 | Activ | tipuri noi (etichete de formular, API, reguli WAF, instrumente MCP); documentul de intervenție: AGL-DEC-009 PENDING |
| trasabilitate | AVL-200 §4 | Activ | integral |
| controlul contaminării | AVL-200 §17.1 | Activ | extins conceptual: memoria agentului, conturi refolosite, date lăsate de rulări anterioare, cache al agenților găzduiți (GAP-025) |

Eticheta unei rulări se atribuie la înregistrare și nu se schimbă (AVL203-REQ-025). Codul de axă `TESTABILITY` (§17.2) este distinct de eticheta de rulare `TEST`; cele două nu se abreviază identic.

### 20.2. Comparabilitate

Diferențele dintre două rulări pe variabilele de mai jos trebuie **cunoscute și declarate**. Documentarea lor este o condiție **necesară, dar nu suficientă** a comparabilității *(precizat în v0.1.1; v0.1.0: „comparabile numai dacă diferențele […] sunt cunoscute și declarate”)*: o diferență declarată poate face comparația nevalidă pentru un scop și acceptabilă pentru altul.

| Variabilă | De ce contează |
|---|---|
| Task Definition (versiune) | criterii sau instrucțiuni diferite = sarcină diferită |
| Task Set (versiune) | compoziția numitorului |
| sistem (operator, produs, agent, orchestrator) | X |
| model și versiune | X; `UNKNOWN` limitează comparația |
| mecanism (axele §13) | Y |
| mediu de execuție | Z |
| configurația sesiunii (memorie, istoric, conturi, cache) | Z; contaminarea (GAP-025) |
| stare inițială | rezultatul tranzacțional depinde de ea |
| date de intrare | rezultatul informațional / interacțional depinde de ele |
| Authorization Context | ce era permis |
| versiunea infrastructurii | E la @t |
| dependențe externe | schimbări care nu țin de entitate |

Diferențele se evaluează în raport cu **obiectivul comparației**. Tipuri orientative (nu o clasificare normativă):

| Comparație | Întrebarea | Ce variază intenționat | Ce trebuie ținut constant sau controlat (orientativ) |
|---|---|---|---|
| descriptivă | Ce s-a observat în rulările R1 … Rn? | nimic declarat | nimic: rulările se descriu alăturat, fără concluzie despre diferențe |
| longitudinală | S-a schimbat rezultatul între `T0` și `F*`? | timpul, eventual o intervenție declarată | Task Set, sistemul, mecanismul, mediul, Authorization Context (AVL-200 §7; F0-REQ-008) |
| între mecanisme | Diferă rezultatul aceleiași sarcini între mecanisme (H-02)? | Y | X, Z, T, E, starea inițială, datele de intrare, dependențele |
| între sisteme | Diferă rezultatul între sisteme (AGL-REQ-001)? | X | Y (pe cât posibil), Z, T, E, starea inițială |
| experimentală (atribuire cauzală) | A produs variabila V diferența? | V, după un design declarat dinainte | toate celelalte variabile, controlate sau măsurate; repetări suficiente |

Atribuirea unei diferențe unei singure variabile (de exemplu, mecanismului, H-02) cere ca celelalte să fie controlate sau ca efectul lor să fie măsurat. Aceeași logică de calcul și aceleași date de intrare nu sunt suficiente (OBS-06; AGL-RISK-01; AGL-LANDSCAPE 0.2.1 §7.7): modelul, produsul, agentul, orchestratorul, sesiunea, autorizarea, mediul, starea inițială, versiunea infrastructurii și dependențele pot diferi între mecanisme. Fără un design experimental adecvat, cauza rămâne `POSSIBLE` sau `UNKNOWN` (AVL200-REQ-023).

Criteriile concrete de comparabilitate pentru fiecare tip de comparație aparțin Measurement Protocol.

### 20.3. Reproducere și controale deterministe

- **Reproducerea procedurii** — un terț poate executa aceeași Task Definition, în aceeași configurație declarată (AVL-200 §28.1). Este scopul.
- **Reproducerea rezultatului** — nu este garantată pentru sisteme generative și nici pentru medii variabile (AVL200-REQ-038).

Un **control determinist** (script care execută planul de referință fără model, de exemplu Playwright) are rolul de a estima variabilitatea **mediului**, separat de variabilitatea agentului, prin analogie cu dubla captură de referință din AVL203-REQ-019/045. Scriptul determinist nu garantează rezultate deterministe (OBS-05): dacă se schimbă datele, rețeaua, CDN-ul sau un serviciu extern, scriptul poate da rezultate diferite. De aceea controlul se rulează el însuși repetat, iar variabilitatea lui se raportează. Controlul determinist nu este Ground Truth și nu produce, singur, o referință independentă (§16.6).

### 20.4. Ordinea fixării și maturizarea

1. Înaintea primului `TEST`: Task Definitions pilot, criteriile de acceptare și grila preliminară (§17.6) se fixează și se versionează.
2. Rulările `TEST` pilotează instrumentele; nu se compară cu seria.
3. După analiza `TEST`: Task Set-ul se îngheață pentru `T0`; grila se maturizează cu versiune nouă.
4. Maturizarea metodologiei nu modifică retrospectiv rezultatele: o reclasificare se face cu versiunea nouă a grilei, păstrând clasificarea inițială, și documentează recalcularea (AVL-200 §19).

### 20.5. Intervenția

Regulile generale ale intervenției (AVL-202 §8) și ale remăsurării (§9) se aplică. Perioada de așteptare (AVL-202 §2.7) poate fi nulă pentru infrastructura proprie și nedefinită pentru agenții găzduiți (cache, versiuni necunoscute). Arhitectura documentului de intervenție rămâne AGL-DEC-009 PENDING.

---

## 21. Agent Experience

**Agent Experience (AX)** — perspectiva asupra condițiilor în care un agent poate interpreta și utiliza o infrastructură pentru îndeplinirea unei sarcini (LAB-32 §7). Framework-ul o poziționează ca **perspectivă complementară asupra condițiilor de interacțiune**, nu ca a patra dimensiune de Readiness.

| Aspect AX | Ce privește | Unde apare în Framework |
|---|---|---|
| claritate semantică | etichete, structură, denumiri neambigue | Information / Interaction Readiness; TRV-04 |
| identificarea funcționalităților | descoperirea funcției potrivite | Interaction Readiness |
| interpretarea parametrilor | înțelesul câmpurilor și valorilor | Interaction Readiness |
| predictibilitatea răspunsurilor | răspunsuri coerente pentru aceleași intrări | controale deterministe (§20.3) |
| gestionarea erorilor | erori explicite, fără efect, recuperabile | teste negative (§10.5) |
| continuitatea traseului | absența blocajelor între etape | Journey Completion (§11) |
| feedback | confirmări explicite și verificabile | Outcome Verification (§16) |
| efortul de interacțiune | numărul de pași, apeluri, reîncercări | indicator descriptiv candidat (H-04), fără scor |

Justificare: AX descrie **condiții** care explică rezultatele (o cauză candidată în `CAUSE`), nu un rezultat distinct. A-l transforma în dimensiune ar dubla Interaction Readiness. Nu se introduce un scor AX.

Nu se presupune că intervențiile favorabile agenților îmbunătățesc experiența umană (sau invers). **H-08 rămâne UNTESTED**; testarea ei cere un protocol cu participanți (GAP-022, P3).

---

## 22. Terminology Alignment (AGL-GAP-018)

### 22.1. Glosar local

Statutul definițiilor: **working** (definiție de lucru a acestui document), **adopted** (preluată neschimbat dintr-un document AVL activ), **mapped** (etichetă externă sau istorică, raportată la un termen de lucru).

| Termen | Definiție | Obiect | Relația cu AVL | Conflict | Utilizare permisă | De evitat | Sursă | Statut |
|---|---|---|---|---|---|---|---|---|
| Agentic Accessibility | §5.1 | combinația X–Y–Z–T–E @t | nouă | cu Operational Accessibility (DIF-04) | ca direcție și ca proprietate relațională | „site accesibil agentic” fără combinație | acest document | working |
| Task | §7.1 | obiectiv cu criterii | analog Query (AVL-105) | Query vs. Task | unitatea direcției | „query mai lung” | acest document | working |
| Task Definition / Universe / Set / Run / Step | §7.1, §8 | — | analog Query Universe / Set / Rulare | — | ca în §7–§8 | Task Set neînghețat | acest document | working |
| Interaction Event | §7.1 | eveniment elementar | cel mai apropiat: requestul unui TC | — | — | confuzia cu Observed Step | acest document | working |
| Reference Step / Observed Step | §7.1, §7.4 *(v0.1.1)* | etapa planificată / etapa reconstituită | nou | Task Step necalificat | Reference Step pentru plan, Observed Step pentru execuție; `EXEC.REACHED` / `NOT_REACHED` pe etape de referință | corespondența unu-la-unu presupusă | acest document | working |
| Agent Output | §7.1 | producția sistemului | analog răspunsului AI (AVL-201 §13) | Agent Output vs. Outcome | ca afirmație despre rezultat | ca rezultat | acest document | working |
| Expected / Declared / Observed / Verified Outcome | §16.1 | rezultatul sarcinii | nou | — | ca în §16 | „rezultat” necalificat | acest document | working |
| Ground Truth | §16.1, §16.6 | starea sau informația corectă, stabilită independent | nou | Ground Truth vs. rezultat de referință | — | agentul sau implementarea evaluată ca sursă de Ground Truth pentru propria corectitudine | acest document | working |
| Rezultat de referință (Reference Result) | §16.6 *(v0.1.1)* | valoarea / starea de comparat | nou | idem | ca formă operațională a Expected Outcome | ca dovadă de corectitudine, dacă provine din implementarea evaluată | acest document | working |
| Sursa de verificare (Verification Source) | §16.6 *(v0.1.1)* | sursa consultată în Outcome Verification | nou | — | cu proveniența documentată | agentul | acest document | working |
| Control procedural determinist | §16.6, §20.3 *(v0.1.1)* | execuția fără model a planului de referință | analog dublei capturi AVL203-REQ-019/045 | control vs. Ground Truth | estimarea variabilității mediului | ca referință de corectitudine | acest document | working |
| Evidence Verification | AVL-200 §10 | artefactele | adoptat | Verification vs. Outcome Verification | pentru artefacte | pentru rezultat | AVL-200 | adopted |
| Outcome Verification | §16.1 | rezultatul | nou, complementar AVL-200 | idem | pentru rezultat | „Verification” necalificat | acest document | working |
| Execution Status | §17.1 | execuția | analog AVL203-REQ-044 | Execution vs. Completion | `EXEC.*` | ca succes | acest document | working |
| Journey Completion | §11 | sarcina în ansamblu | nou | idem | citire comună a axelor | scor | LAB-32 §10.5; acest document | working |
| Authentication | §10.2 | dovada identității | nou | Authentication vs. Authorization | — | ca permisiune | acest document | working |
| Authorization / Authorization Context | §10.2, §7.1 | permisiunile | nou | idem | listă de categorii AUTH | nivel ordinal | acest document | working |
| Testability | §17.2 | capacitatea laboratorului de a evalua | T-A … T-D (AGL-LANDSCAPE §11) | Testability vs. Applicability | `TESTABILITY.*` | ca rezultat; abrevierea „TEST” | acest document | working |
| Applicability | §17.2 | relevanța sarcinii pentru entitate | nou | idem | `APPL.*` | ca rezultat negativ | acest document | working |
| `UNKNOWN` | AVL-200 §6 | o valoare care nu poate fi stabilită | adoptat | INDETERMINATE vs. UNKNOWN | pe orice axă și câmp | conversia în `NO` / `NOT_MET` | AVL-200 | adopted |
| `NOT_APPLICABLE` | AVL-200 §6 | un câmp / o sarcină care nu se aplică | adoptat; extins la nivel de sarcină prin `APPL` | NOT APPLICABLE vs. NOT_APPLICABLE | grafia cu underscore | grafia cu spațiu în date | AVL-200 | adopted |
| PASS | AVL200-REQ-039 | conformitatea cu o cerință | rezervat AVL | PASS ca rezultat de sarcină | numai pentru conformitate | pentru Outcome | AVL-200 | adopted |
| PASS / PARTIAL / FAIL / EXPECTED RESTRICTION / NOT APPLICABLE / NOT TESTABLE / NOT REACHED / INDETERMINATE | LAB-32 §11.2 | clase de rezultat | etichete istorice | toate conflictele de mai sus | citarea LAB-32 | în date noi | LAB-32 | mapped (§17.3) |
| MEC-01 … 12, TRV-01 … 06 | AGL-LANDSCAPE §5 | mecanisme / condiții | etichete istorice | niveluri de abstractizare amestecate | trasabilitate, grupare | clasificare unică a unei execuții | AGL-LANDSCAPE | mapped (§13.3) |
| ID-0 … 3 | §10.3 | tipul dovezii de proveniență | nou | — | cereri observate | scor de încredere | AGL-LANDSCAPE §8.2 | working |
| AUTH-1 … 4 | §10.4 | categorii de autorizare | nou | AUTH-0 ca stare | nominal, multiplu | ordonare | AGL-LANDSCAPE §8.2 | working |
| Operational Profile | §15 | infrastructura operațională | separat de AVL-205 | — | instanță | conținut de măsurare sau secrete | acest document | working |
| Agent Experience (AX) | §21 | condițiile de interacțiune | — | — | perspectivă | dimensiune sau scor | LAB-32 §7 | working |
| Technical Visibility | §5.3 | resursa | categorie editorială, nedefinită în AVL-105 (DIF-02) | — | etichetă de direcție | ca termen normativ | articole Lab | working |

### 22.2. Conflictele și rezolvarea conceptuală

| Conflict | Rezolvare |
|---|---|
| PASS conformitate vs. PASS rezultat | PASS rămâne rezervat conformității (AVL200-REQ-039, checklist-uri). Rezultatul sarcinii folosește `OUTCOME.MET`. PASS din LAB-32 se mapează (§17.3). |
| NOT APPLICABLE vs. `NOT_APPLICABLE` | Se folosește grafia AVL-200 `NOT_APPLICABLE`. La nivel de câmp: semantica AVL-200 §6. La nivel de sarcină/criteriu: `APPL.NOT_APPLICABLE`. Contextul axei separă cele două. |
| INDETERMINATE vs. `UNKNOWN` vs. „Nu poate fi stabilit” | Nu se introduce INDETERMINATE ca valoare. „Dovezile nu permit concluzia” = `EVID.INSUFFICIENT` + `OUTCOME.UNKNOWN`. „Nu poate fi stabilit” rămâne starea diagnosticului AVL-203 §12.1 / AVL-204, în contextul lor. |
| Verification vs. Outcome Verification | „Verification” necalificat nu se folosește. Evidence Verification = AVL-200 §10 (artefacte); Outcome Verification = §16 (rezultat). |
| Query vs. Task | Query = formulare; Task = obiectiv cu criterii. O etapă a unui Task poate fi o Query, fără să fie clasificată cu taxonomia AVL-201 în Task Run (§6.1). |
| Agent Output vs. Outcome | Agent Output conține Declared Outcome; Outcome se stabilește din dovezi proprii și Ground Truth. |
| Execution vs. Completion | `EXEC.COMPLETED` = execuția s-a încheiat; Journey Completion = sarcina a fost îndeplinită legitim (§11). |
| Authentication vs. Authorization | §10.2; axa ID ≠ axa AUTH. |
| Testability vs. Applicability | Testabilitatea privește laboratorul; aplicabilitatea privește entitatea. Ambele se fixează înainte și nu sunt rezultate. |
| `UNCLASSIFIED` (AVL-200) vs. `NOT_EVALUATED` | `UNCLASSIFIED` = încă neevaluat (nu poate rămâne în index final pentru câmpuri obligatorii, AVL200-REQ-011). `OUTCOME.NOT_EVALUATED` = evaluare neefectuată pentru un motiv declarat (etapă neatinsă, rulare neîncepută) și poate rămâne în index final. |

AVL-105 nu se modifică. Integrarea termenilor maturizați în glosarul general AVL se analizează ulterior (XW-054, PENDING).

---

## 23. Requirement Traceability

`Coverage` din tabel descrie **acoperirea conceptuală** în acest Framework, distinctă de implementare și de validarea experimentală: `CONCEPTUAL` (tratată integral la nivel de concept), `PARTIAL_CONCEPTUAL` (tratată parțial), `REFERENCED` (doar relația este stabilită), `REUSED_FULL` (acoperită FULL de metodologia existentă, fără duplicare). Nicio cerință nu devine normativă.

| Cerință | Crosswalk | Framework | Coverage | Remaining Work | Future Artifact |
|---|---|---|---|---|---|
| AGL-REQ-001 independență de operator | §6; ADAPT | §5.1, §8.2 (comparabilitate), §12, §13 | CONCEPTUAL | aplicarea aceluiași Task Set pe ≥ 2 sisteme | Measurement Protocol |
| AGL-REQ-002 model separat de produs | EXTEND | §12.1–12.2 | PARTIAL_CONCEPTUAL | câmpurile manifestului | Measurement Protocol |
| AGL-REQ-003 mecanism separat de agent | NEW | §12.1, §13 | CONCEPTUAL | vocabulare controlate; câmp obligatoriu al Task Run | Measurement Protocol; Technology Registry |
| AGL-REQ-004 mediul de execuție | EXTEND | §12.1, §13.2 (axa 3) | PARTIAL_CONCEPTUAL | manifestul pe tip de mediu | Measurement Protocol |
| AGL-REQ-005 identitate declarată vs. verificată | EXTEND (+NEW) | §10.3 | PARTIAL_CONCEPTUAL | reguli de verificare din loguri/semnături (GAP-007) | Measurement Protocol (extensie) |
| AGL-REQ-006 autentificare vs. autorizare | NEW | §10.2, §10.4, §17.1 (`AUTHZ`) | CONCEPTUAL | Authorization Context operațional | Measurement Protocol |
| AGL-REQ-007 criterii înaintea execuției | ADAPT | §7.3, §8.2, §20.4 | PARTIAL_CONCEPTUAL | forma criteriilor; acord inter-evaluator | Measurement Protocol |
| AGL-REQ-008 declarat vs. verificat | EXTEND | §16 (inclusiv §16.6), §17.1 (`EVID` bază) | CONCEPTUAL | regulile de verificare pe clasă | Measurement Protocol |
| AGL-REQ-009 restricții legitime ≠ eșec | ADAPT | §10.5, §10.6, §17.3–17.4 (C-4) | CONCEPTUAL | politica operațională declarată; reguli de grilă | profil operațional; grila |
| AGL-REQ-010 netestabile documentate | ADAPT | §17.2 (`TESTABILITY`), C-6 | CONCEPTUAL | motivele standard | Measurement Protocol; grila |
| AGL-REQ-011 versionarea mediului | EXTEND | §12.3, §19.1, §20.2 | REFERENCED | Testbed Configuration | Testbed Configuration |
| AGL-REQ-012 dovezi agent + infrastructură | EXTEND | §18.1 | PARTIAL_CONCEPTUAL | corelare (GAP-009), tipuri (GAP-010) | Measurement Protocol |
| AGL-REQ-013 controale deterministe | ADAPT | §16.6, §20.3 | PARTIAL_CONCEPTUAL | rularea repetată a controlului | Measurement Protocol; Testbed |
| AGL-REQ-014 cauze demonstrate vs. presupuse | REUSE, FULL | §17.1 (`CAUSE` certitudine) — trimitere la AVL200-REQ-023/024 | REUSED_FULL | categoriile de cauză în grilă (GAP-003) | — (nu se duplică) |
| AGL-REQ-015 securitate și autorizare în teste | EXTEND | §10.5, §19.1 | REFERENCED | domeniul pe Level 1/2/3 (GAP-019), suita negativă (GAP-006) | Measurement Protocol |
| AGL-REQ-016 operațiuni cu efecte controlate | NEW | §9.3, §10.2 (efecte), §17.2 (`EFFECT`) | REFERENCED | sandbox, idempotență, curățare (GAP-005) | Measurement Protocol |
| AGL-REQ-017 versiuni de protocol / capabilități | EXTEND | §13.2 (axa 5), §13.4 | REFERENCED | registrul (GAP-014, 021) | Technology Registry |
| AGL-REQ-018 accesibilitate ≠ recomandare ≠ performanță comercială | EXTEND | §5.2, §5.3, §26.1 | CONCEPTUAL | afirmațiile excluse (analog AVL-204 §8) | grila |
| AGL-REQ-019 controlat vs. producție | ADAPT | §19.2 | CONCEPTUAL | etichetarea operațională | Measurement Protocol |
| AGL-REQ-020 lipsa dovezii ≠ absența capabilității | REUSE, FULL | §16.5, §17.4 (C-2, C-6) — trimitere la AVL200-REQ-010, AVL-202 §2.2 | REUSED_FULL | — | — (nu se duplică) |

Cerințele tratate direct, cerute de Crosswalk §17 pentru Framework: AGL-REQ-001, 003, 006, 018, 019 — toate `CONCEPTUAL`. O cerință `CONCEPTUAL` nu este implementată și nu este validată.

---

## 24. Gap Resolution

| Gap | Problema | Crosswalk | Rezolvare conceptuală | Framework | Decizii | Nerezolvat | Operaționalizare | Validare necesară | Statut |
|---|---|---|---|---|---|---|---|---|---|
| AGL-GAP-001 | lipsa unității Task | §4.1, §8, §15 | definițiile Task … Evidence Record; clase de rezultat; separarea celor șase elemente; cardinalități; principiile Task Universe / Set | §7, §8 | DEC-006, DEC-012 (APPROVED) | forma Task Definition; regulile de selecție și îngheț | Measurement Protocol | Task Set pilot în `TEST` | CONCEPTUALLY_ADDRESSED · DEFERRED_TO_PROTOCOL |
| AGL-GAP-002 | verificarea independentă a rezultatului | §7.2, XW-021 | Expected / Declared / Observed / Verified Outcome; Ground Truth; Evidence vs. Outcome Verification; locul în lanț; cazuri neverificabile | §16 (inclusiv §16.6, v0.1.1), §18.3 | DEC-003 (APPROVED) | regulile de verificare pe clasă; dovezile de stare | Measurement Protocol | Testbed cu stare verificabilă (H-06) | CONCEPTUALLY_ADDRESSED · DEFERRED_TO_PROTOCOL · REQUIRES_VALIDATION |
| AGL-GAP-003 | rezultatul pe o singură listă | §13 | cinci axe de rezultat + patru de planificare/context; tipul fiecărei axe; maparea LAB-32; combinațiile C-1 … C-6 | §17 | DEC-007 (APPROVED) | regulile de atribuire, precedența, agregarea, numitorii | grila preliminară, apoi grila maturizată | pilot de clasificare pe `TEST`; acord inter-evaluator | CONCEPTUALLY_ADDRESSED · DEFERRED_TO_GRID · REQUIRES_VALIDATION |
| AGL-GAP-004 | lipsa modelului de autorizare | §12 | conceptele separate; ID ca tip de dovadă; AUTH nominal și multiplu; teste negative; Authorization Compliance | §10, §17.1 | DEC-008 (APPROVED) | politica operațională declarată; Authorization Evidence | profil operațional; Measurement Protocol | EXP-04 | CONCEPTUALLY_ADDRESSED · DEFERRED_TO_PROTOCOL · REQUIRES_VALIDATION |
| AGL-GAP-008 | descriptorul sistemului | §15 | 15 componente; proveniență declarat/observat/verificat/`UNKNOWN`; descriptor vs. configurația rulării | §12 | — | manifestul tehnic | Measurement Protocol | completarea pe un `TEST` pentru fiecare tip de mediu | CONCEPTUALLY_ADDRESSED · DEFERRED_TO_PROTOCOL |
| AGL-GAP-017 (componenta conceptuală) | MEC amestecă niveluri | §14 | opt axe; valori multiple; `UNKNOWN` / `NOT_APPLICABLE` pe axă; matricea MEC → axe | §13 | — | vocabulare controlate; registrul complet | Technology Registry | aplicarea axelor pe tehnologiile din AGL-LANDSCAPE §6 | PARTIALLY_ADDRESSED |
| AGL-GAP-018 | conflicte terminologice | §13.1, §14 | glosar local; coduri de axă contextualizate; rezolvarea a zece conflicte | §22 | — | integrarea în AVL-105 | analiză ulterioară (XW-054) | utilizarea consecventă în Protocol și grilă | CONCEPTUALLY_ADDRESSED |

Niciun gap nu este CLOSED sau VALIDATED. Celelalte 18 gap-uri rămân OPEN, cu destinația din Crosswalk §15; GAP-016 (grila) este reordonat conform OBS-03.

---

## 25. Research Hypotheses

Toate ipotezele rămân **UNTESTED**. Formulările sunt cele din AGL-LANDSCAPE §16.

| Ipoteză | Concept Framework | Cerințe candidate | Gap-uri | Experiment |
|---|---|---|---|---|
| H-01 — Accesibilitatea pentru crawlere nu garantează accesibilitatea operațională. | Information vs. Interaction / Transaction Readiness (§9); Technical Visibility vs. Agentic Accessibility (§5.3) | 018, 007 | 001, 011 | EXP-01, EXP-02, EXP-05 |
| H-02 — Rezultatele aceleiași sarcini diferă între mecanismele de interacțiune. | axele de mecanism (§13); comparabilitate (§20.2) | 003, 002, 004, 013 | 001, 008, 017, 025 | EXP-03 |
| H-03 — Structura semantică poate influența succesul interacțiunilor agentice. | Interaction Modality (§13.2); AX — claritate semantică (§21) | 003, 013 | 011 | EXP-02 (Testbed: Form Labels) |
| H-04 — Instrumentele structurate pot reduce numărul interacțiunilor necesare anumitor sarcini. | Interface Type (§13.2); traseu efectiv (§7.3); AX — efortul de interacțiune (§21) | 003, 007 | 001 | EXP-03 |
| H-05 — Autentificarea agentului poate reduce anumite blocaje fără eliminarea controalelor de securitate. | ID (§10.3); AUTH (§10.4); teste negative (§10.5); `CAUSE.UNINTENDED_BLOCK` vs. `LEGITIMATE_RESTRICTION` | 005, 006, 015 | 004, 006, 007, 023 | EXP-04 |
| H-06 — Rezultatul declarat de agent poate diferi de rezultatul verificat. | Declared vs. Verified Outcome (§16); `EVID` (§17.1) | 008, 012 | 002, 003, 009 | EXP-05, EXP-06 |
| H-07 — Unele eșecuri operaționale sunt cauzate de limitările agentului. | `CAUSE.AGENT_LIMITATION` cu certitudine (§17.1); control determinist (§20.3) | 014, 013 | 003, 016 | EXP-02, EXP-05 |
| H-08 — Unele intervenții favorabile agenților pot îmbunătăți și experiența umană. | AX ca perspectivă complementară (§21) | 018 | 011, 015, 022 | EXP-02 + studiu cu participanți |
| H-09 — Rezultatele obținute pe website-uri proprii nu se generalizează automat. | Level 1/2/3 (§19.3); proprietate relațională (§5.2) | 019, 015 | 013, 019 | Level 2 → Level 3 |
| H-10 — Capabilitățile documentate pot diferi de cele disponibile experimental. | existență ≠ utilizabilitate (§14); proveniență declarat/observat (§12.2) | 017, 001 | 014, 020, 021, 023 | toate |

---

## 26. Limite, decizii candidate și întrebări deschise

### 26.1. Limite

- Framework-ul este conceptual; nu s-a executat nicio rulare și nu există rezultate.
- Definițiile, axele și valorile sunt propuneri de lucru, nevalidate.
- Dependențele de AVL-203, AVL-204 și AVL-205 privesc drafturi; o revizie a lor poate schimba trimiterile.
- Agentic Accessibility nu demonstrează și nu presupune o relație cu recomandarea AI, ranking-ul sau performanța comercială (AGL-REQ-018; LAB-32 §18).
- Sursele externe marcate PARTIAL sau UNVERIFIED în AGL-LANDSCAPE §20 nu au fost reverificate în acest pas (GAP-020).

### 26.2. Decizii noi introduse de Framework

Cele trei decizii au fost propuse în această versiune și aprobate de autor la 2026-11-30, cu același înțeles ca în §2: aprobare arhitecturală, nu validare experimentală sau adoptare normativă.

| ID | Subiect | Propunere | Statut |
|---|---|---|---|
| AGL-DEC-013 | Definiția de lucru | definiția relațională din §5.1, cu verificabilitatea ca proprietate a evaluării, nu a capacității | APPROVED (autor) |
| AGL-DEC-014 | Valorile axelor de rezultat | coduri contextualizate `AXĂ.VALOARE`; PASS rezervat conformității; LAB-32 mapat ca etichete istorice | APPROVED (autor) |
| AGL-DEC-015 | Grila preliminară | fixată înaintea primului `TEST`, versiune 0.x; grila maturizată după analiza `TEST` (inversează ordinea din Crosswalk §17 pentru grilă) | APPROVED (autor) |

### 26.3. Întrebări deschise și decizii candidate

În v0.1.0, această secțiune conținea trei întrebări deschise:

1. Rămâne Framework-ul document de cercetare până la primele `T0`, sau devine normativ după `TEST`? (legat de AGL-DEC-002)
2. Politica operațională declarată stă în profilul operațional (propunerea §15) sau într-o anexă AVL-205, după precedentul Anexei — Politici tehnice?
3. Level 3 cere un acord experimental distinct de fișa entității? (Crosswalk §22.2, întrebarea 5)

În v0.1.1, recomandările pentru ele sunt înregistrate ca decizii candidate. **Nu sunt aprobate**: statutul lor este PROPOSED până la decizia explicită a autorului.

| ID | Întrebarea | Recomandare | Consecințe | Statut |
|---|---|---|---|---|
| AGL-DEC-016 | 1 | Framework-ul rămâne research-draft pe durata primelor `TEST` și până la evaluarea dovezilor lor. Trecerea la statut normativ cere o decizie explicită, distinctă, care include forma identificatorului (AGL-DEC-002). | Measurement Protocol și grila se redactează tot ca documente de cercetare (faza D, AGL-DEC-001); niciun ID AVL până la acea decizie | PROPOSED |
| AGL-DEC-017 | 2 | Politica operațională declarată stă în Operational Profile (§15), cu proveniența fiecărui câmp; AVL-205 nu se modifică. | Protocolul definește conținutul minim al profilului; legitimitatea unei restricții (§10.6) se judecă față de profil; o eventuală trimitere din fișă se analizează la următoarea revizie AVL-205 | PROPOSED |
| AGL-DEC-018 | 3 | Level 3 cere autorizarea explicită, documentată, a experimentului. Ea poate fi inclusă într-un acord existent sau într-o anexă distinctă, numai dacă scopul, limitele, operațiunile permise, perioada și datele folosite sunt definite suficient. | Protocolul definește conținutul minim al autorizării; fără ea, sarcinile Level 3 sunt `TESTABILITY.NOT_TESTABLE` | PROPOSED |

---

## 27. Formal Input to Agentic Accessibility Measurement Protocol *(v0.1.1)*

Această secțiune este intrarea formală pentru Pasul 7. Ea **nu** redactează Measurement Protocol: listează ce preia protocolul din Framework, ce rămâne grilei, de ce depinde și când poate începe.

### 27.1. Două documente distincte

Measurement Protocol și Interpretation Grid rămân **documente distincte** (direcția autorului, 2026-11-30; în acord cu AGL-CROSSWALK §17, unde grila este document separat):

| Document | Răspunde la | Nu conține |
|---|---|---|
| **Measurement Protocol** | cum se definesc, selectează, îngheață și rulează sarcinile; ce dovezi se colectează și cum; cum se construiește referința și cum se verifică rezultatul; ce fapte se înregistrează pentru fiecare axă | regulile de atribuire a valorilor pe axe, precedența, agregarea, interpretarea |
| **Interpretation Grid** (preliminară 0.x, apoi maturizată) | cum devin observațiile valori pe axele `EXEC` … `EFFECT`; precedența; agregarea pe Task Set; numitorii; afirmațiile excluse | reguli de execuție sau de colectare a dovezilor |

Ambele se fixează și se versionează înaintea primului `TEST` (AGL-DEC-015). Pasul 7 privește Measurement Protocol; grila preliminară este un document separat, redactat după ce protocolul fixează observațiile pe care le produce. Nu se creează în acest task niciunul dintre ele.

### 27.2. Componentele consolidate

| Componentă | Secțiune | Statut în Framework |
|---|---|---|
| Definiția Agentic Accessibility (relațională, X–Y–Z–T–E @t) | §5.1, §5.2 | APPROVED (autor), AGL-DEC-013 |
| Capacitate / performanță / observabilitate / verificabilitate | §5.4 | working, v0.1.1 |
| Unitatea Task (15 concepte, Reference / Observed Step) | §7 | APPROVED (autor), AGL-DEC-006 |
| Clasele de rezultat: informațional, interacțional, tranzacțional | §7.2 | working |
| Information / Interaction / Transaction Readiness | §9 | working |
| Security & Authorization (ID, AUTH nominal, teste negative, restricțiile) | §10 | APPROVED (autor) pentru AUTH nominal, AGL-DEC-008; restul working |
| Journey Completion | §11 | working |
| Cele cinci axe de rezultat: `EXEC`, `OUTCOME`, `EVID`, `AUTHZ`, `CAUSE` | §17.1 | APPROVED (autor), AGL-DEC-007, AGL-DEC-014 |
| Cele patru axe de context: `TESTABILITY`, `APPL`, `ID`, `EFFECT` | §17.2 | idem |
| System Descriptor | §12 | working |
| Operational Profile | §15 | APPROVED (autor), AGL-DEC-005; politica declarată: AGL-DEC-017 PROPOSED |
| Outcome Verification (inclusiv §16.6) | §16 | working; relația cu AVL-200: AGL-DEC-003 |
| Evidence Architecture | §18 | working; AVL-200 neschimbat |
| Task Universe și Task Set | §8 | principii; regulile: AGL-DEC-012 (în Protocol) |
| Nivelurile experimentale | §19 | working; Level 3: AGL-DEC-018 PROPOSED |
| Baseline, comparabilitate, controale deterministe | §20 | working |

### 27.3. Matricea de responsabilități

| Framework Component | Protocol Responsibility | Related Requirements | Related Gaps |
|---|---|---|---|
| Definiția și capacitatea (§5.1, §5.4) | declararea combinației X–Y–Z–T–E @t pentru fiecare rulare; regula repetărilor și raportarea dispersiei | AGL-REQ-001, 020 | GAP-024 |
| Task, Task Definition (§7.1, §7.3) | formatul Task Definition: obiectiv, instrucțiune înghețată, date de intrare, precondiții, Authorization Context cerut, criterii, Expected Outcome, tipul referinței, clasa, dimensiunile | AGL-REQ-007, 010 | GAP-001 |
| Reference / Observed Step, Interaction Event (§7.1, §7.4) | ce evenimente se înregistrează; regulile de grupare în etape observate; declararea etapelor de referință | AGL-REQ-012 | GAP-001, 009 |
| Clasele de rezultat (§7.2) | regulile de verificare pe clasă | AGL-REQ-008 | GAP-002 |
| Task Universe, Task Set (§8) | selecția, reprezentativitatea, acoperirea declarată, înghețul, versionarea, regula seriei noi | AGL-REQ-001, 007, 010 | GAP-001 |
| Readiness (§9) | declararea dimensiunilor aplicabile; reutilizarea TC-00 … TC-08 ca precondiții (AGL-DEC-004); verificări pe DOM randat și accessibility tree | AGL-REQ-003, 018 | GAP-011 |
| Security & Authorization (§10) | Authorization Context cerut / efectiv; suita de teste negative; date fictive, medii izolate, revocare; domeniul pe niveluri | AGL-REQ-005, 006, 009, 015, 016 | GAP-004, 005, 006, 007, 019 |
| Journey Completion (§11) | asigurarea dovezilor pentru toate axele fiecărei rulări (citirea comună aparține grilei) | AGL-REQ-008, 012 | GAP-003 |
| Axele de rezultat (§17.1) | faptele înregistrate pentru fiecare axă (starea rulării, etapele atinse, dovezile de autorizare, baza rezultatului); fără atribuirea valorilor | AGL-REQ-008, 009, 014, 020 | GAP-003, 024 |
| Axele de context (§17.2) | fixarea `TESTABILITY` și `APPL` înaintea rulării, cu motiv; regulile dovezilor ID; captura stării inițiale și finale pentru `EFFECT` | AGL-REQ-005, 010, 016 | GAP-005, 007 |
| System Descriptor (§12) | manifestul tehnic: câmpuri, proveniență, configurația rulării | AGL-REQ-002, 003, 004, 011, 017 | GAP-008, 013 |
| Taxonomia pe axe (§13) | înregistrarea mecanismului pe cele opt axe; trimiterea la vocabularele Technology Registry | AGL-REQ-003, 017 | GAP-014, 017, 021 |
| Operational Profile (§15) | conținutul minim, proveniența câmpurilor, politica declarată (AGL-DEC-017), legătura cu fișa | AGL-REQ-004, 009 | GAP-012 |
| Outcome Verification (§16) | construirea și validarea referinței; sursa de verificare; captura stării; cazurile neverificabile declarate dinainte | AGL-REQ-008, 012, 013, 020 | GAP-002 |
| Evidence Architecture (§18) | tipurile de dovezi, conservarea, redactarea, identificatorii de corelare, dependența de AVL-200 | AGL-REQ-012, 015 | GAP-009, 010 |
| Nivelurile experimentale (§19) | domeniul testării pe Level 1/2/3; autorizarea Level 3 (AGL-DEC-018); etichetarea observației pasive | AGL-REQ-015, 019 | GAP-019, 023 |
| Baseline, comparabilitate, controale (§20) | etichetele `T0` / `F*` / `TEST`; criteriile de comparabilitate pe tip de comparație; repetarea controlului determinist; resetul contra contaminării | AGL-REQ-011, 013, 019 | GAP-013, 025 |
| Terminologia (§22) | utilizarea consecventă a termenilor și a codurilor `AXĂ.VALOARE` | AGL-REQ-010, 020 | GAP-018 |

### 27.4. Cerințele candidate de operaționalizat

- **În Measurement Protocol** (după §23, „Future Artifact”): AGL-REQ-001, 002, 003, 004, 005, 006, 007, 008, 010, 012, 013, 015, 016, 019 — 14 cerințe.
- **În alte artefacte:** AGL-REQ-009 (profil operațional și grilă), 011 (Testbed Configuration), 017 (Technology Registry), 018 (grilă).
- **Fără operaționalizare proprie:** AGL-REQ-014 și 020 (`REUSED_FULL`, AVL-200).

Toate rămân CANDIDATE. Operaționalizarea într-un document de cercetare nu le face normative.

### 27.5. Gap-urile de preluat

| Destinație | Gap-uri |
|---|---|
| Measurement Protocol | GAP-001 (reguli), 002, 004 (Authorization Context), 005, 006, 007 (extensie de identitate), 008, 009, 010, 011, 019, 023 (secțiune de observație pasivă), 024 (definiția indicatorilor), 025 |
| Interpretation Grid | GAP-003 (reguli), 016, 024 (numitori și excluderi) |
| Artefacte de instanță sau tehnice | GAP-012 (profil operațional), 013 (Testbed Configuration), 014, 017, 021 (Technology Registry) |
| Decizii PENDING | GAP-015 (AGL-DEC-009) |
| Ulterior | GAP-020 (reverificarea surselor, înaintea oricărui transfer normativ; P-05), GAP-022 (P3) |
| Tratat conceptual | GAP-018 (§22) |

Împărțirea GAP-024 între Protocol (ce se numără) și grilă (numitori, excluderi) se confirmă la redactarea protocolului.

### 27.6. Dependențe de grila preliminară

Protocolul produce observațiile; grila le clasifică. Protocolul trebuie deci să fixeze, pentru fiecare axă, faptele de care grila are nevoie. Rămân grilei:

- regulile de atribuire și precedența valorilor pe axe (§17.5);
- agregarea pe Task Set și numitorii indicatorilor;
- tratarea sarcinilor pozitive blocate legitim (§10.6);
- conformitatea infrastructurii cu politica declarată (DIF-12), ca reguli pe `CAUSE` sau, prin decizie separată, ca axă nouă;
- maparea etichetelor LAB-32 (§17.3) și lista afirmațiilor excluse (AGL-REQ-018, analog AVL-204 §8).

### 27.7. Dependențe de documentele AVL

| Document | Versiune | Statut | Ce folosește protocolul |
|---|---|---|---|
| AVL-200 | 2.0.0 | Activ | integral: lanțul, stările, proveniența, Evidence Verification, conservarea, privacy, versionarea, reproducibilitatea |
| AVL-201 | 1.6.0 | Activ | `T0`, set înghețat, fără intervenție în `T0`, sesiune controlată |
| AVL-202 | 1.11.1 | Activ | ciclul, intervenția și remăsurarea (§8–§9), comparația fără scor unic, clasificarea afirmațiilor |
| AVL-001 | 1.6.0 | Activ | identificatorii, regula instanțelor |
| AVL-203 | 0.6.3 | **Draft** | TC-00 … TC-08; eticheta `TEST` (P-04); extensiile §13.1; domeniul AVL203-REQ-043 |
| AVL-204 | 0.3.3 | **Draft** | restricția declarată; „nu poate fi stabilit” (relevant mai ales pentru grilă) |
| AVL-205 | 0.3.0 | **Draft** | identitatea entității; accesul autorizat §11.4; proveniența câmpurilor §22 |

O revizie a drafturilor AVL-203 … 205 poate schimba trimiterile; protocolul le citează prin identificator, versiune și secțiune.

### 27.8. Întrebări deschise pentru Pasul 7

1. AGL-DEC-016, 017, 018 (PROPOSED, §26.3).
2. Numărul de repetări pe Task Definition și forma raportării dispersiei (§5.4).
3. Împărțirea GAP-024 între protocol și grilă.
4. Mediul primului `TEST`: Agentic Testbed (Level 1; neconstruit, AGL-DEC-010) sau o infrastructură proprie (Level 2). Protocolul poate fi redactat fără răspuns; primul `TEST` nu.
5. Problemele păstrate deschise: P-04 (eticheta `TEST` din draft), P-05 (surse PARTIAL / UNVERIFIED), AGL-DEC-002, AGL-DEC-009. Niciuna nu blochează redactarea unui protocol de cercetare.

### 27.9. Condițiile de începere a Pasului 7

1. Autorul a revizuit consolidarea (AGL-LANDSCAPE 0.2.1, AGL-CROSSWALK 0.1.1, AGL-FRAMEWORK 0.1.1). Recomandare: versiunile sunt comise înainte, ca protocolul să citeze versiuni existente în repository.
2. Autorul confirmă explicit începerea Pasului 7; pasul nu pornește automat.
3. Pasul 7 privește numai Measurement Protocol; grila preliminară rămâne document separat (§27.1).
4. AGL-DEC-017 este recomandat a fi decis înainte de redactarea secțiunii despre profilul operațional; AGL-DEC-016 și 018 pot rămâne PROPOSED, cu secțiunile dependente marcate condiționat.
5. Nu există probleme conceptuale blocante identificate în consolidare (DIF-10 … DIF-12 sunt tratate sau transferate grilei).

## 28. Istoricul versiunilor

| Versiune | Dată | Statut | Modificări |
|---|---|---|---|
| 0.1.0 | 30 noiembrie 2026 | research-draft | Prima versiune: registrul a 10 decizii aprobate și 2 PENDING; verificarea intrărilor (versiuni neschimbate față de Crosswalk); 7 observații ale autorului confirmate și 9 diferențe suplimentare; definiția de lucru relațională; delimitarea față de 11 termeni; poziționarea Query / Resource / Task; modelul Task (15 concepte, 3 clase de rezultat, cardinalități); principiile Task Universe / Set; trei dimensiuni aplicabile după sarcină; Security & Authorization (ID ca tip de dovadă, AUTH nominal și multiplu, teste negative); Journey Completion; System Descriptor (15 componente); opt axe taxonomice și matricea MEC → axe; Operational Profile; Outcome Verification; evaluarea pe 5 axe de rezultat și 4 de context, cu 6 combinații; arhitectura de dovezi; modelul pe trei niveluri; comparabilitate și controale deterministe; AX ca perspectivă; glosar local cu 10 conflicte rezolvate; trasabilitatea AGL-REQ-001 … 020; rezolvarea conceptuală a 7 gap-uri; trasabilitatea H-01 … H-10; 3 decizii noi (AGL-DEC-013 … 015), aprobate de autor la 2026-11-30. |
| 0.1.1 | 30 noiembrie 2026 | research-draft | Consolidare documentară înaintea Pasului 7, fără modificarea deciziilor aprobate: Task definit ca obiectiv informațional, interacțional sau tranzacțional (FW-01, §7.1); §5.4 nou — capacitate, performanță, observabilitate, verificabilitate; verificabilitatea informației (§9.1) separată de verificarea rezultatului; Transaction Readiness fără condiția „verificabil” (FW-02, §9.3); comparabilitatea — documentarea diferențelor necesară, nu suficientă; cinci tipuri orientative de comparație (FW-03, §20.2); §16.6 nou — control determinist, rezultat de referință, Ground Truth, sursa de verificare; definiția Ground Truth precizată; exemplul §7.5 corectat (FW-04); Reference Step / Observed Step / Interaction Event, cardinalități actualizate, `EXEC.REACHED` / `NOT_REACHED` pe etape de referință (FW-05); §10.6 nou — restricția observată, legitimitatea, rezultatul așteptat, conformitatea agentului și a infrastructurii, impactul (FW-06); C-5 revizuit: etapa neatinsă nu implică `OUTCOME.NOT_MET` pe sarcină (FW-07); §27 nou — intrarea formală pentru Measurement Protocol, cu matricea de responsabilități (FW-08); istoricul devine §28; DIF-10 … DIF-12; AGL-DEC-016 … 018 PROPOSED (§26.3); glosar extins cu cinci termeni; trimiterile la AGL-LANDSCAPE 0.2.1 și AGL-CROSSWALK 0.1.1 (§3.4), cu versiunile consultate în 0.1.0 păstrate. |

| Dată | Semnificație |
|---|---|
| 2026-11-29 | Aprobarea deciziilor (promptul Pasului 6) |
| 2026-11-30 | Data creării și data de referință; aprobarea AGL-DEC-013 … 015 |
| 2026-11-30 | Versiunea 0.1.1 (consolidare documentară) |
