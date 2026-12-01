---
title: "Agentic Web Ecosystem Landscape"
subtitle: "Taxonomia mecanismelor de acces, interacțiune și execuție utilizate de sistemele AI agentice"
working_id: "AGL-LANDSCAPE"
version: "0.2.1"
status: "research-draft"
document_type: "technology-landscape"
organization: "AI Visibility Lab"
organization_url: "https://delamatescu.ro/lab"
research_direction: "Agentic Accessibility"
author: "Alex Matescu"
author_url: "https://delamatescu.ro/despre"
reference_date: "2026-11-29"
date_created: "2026-11-29"
date_modified: "2026-11-30"
sources_last_verified: "2026-11-29"
language: "ro-RO"
visibility: "public-candidate"
roadmap_step: 4
experimental_validation: false
methodology_id: "unassigned"
document_role: "Document de cercetare documentară pentru direcția Agentic Accessibility. Nu este document AVL numerotat, nu este normativ și nu este publicat pe site. Constituie intrarea formală pentru Pasul 5 (AVL Methodology Crosswalk)."
normative_context:
  - "AVL-001 v1.6.0 — AI Visibility Lab Foundation"
  - "AVL-202 v1.11.1 — Cadrul metodologic AI Visibility Lab"
  - "AVL-200 v2.0.0 — Standardul de dovezi, măsurare și trasabilitate"
related_articles:
  - "LAB-15 — De la web visibility la machine accessibility (v1.2.0)"
  - "LAB-16 — Public nu mai înseamnă accesibil (v1.1.0)"
  - "LAB-17 — Site-ul nu dispare. Își schimbă clientul (v1.2.0)"
  - "LAB-18 — De la menționare la tranzacție: Agentic Visibility (v1.1.0)"
  - "LAB-19 — Social media devine strat informațional pentru AI (v1.1.0)"
  - "LAB-32 — Dincolo de robots.txt: ce ne spune Google-Agent despre următoarea etapă a internetului? (v1.0.0; publicat 2026-11-29)"
---

# Agentic Web Ecosystem Landscape

*Taxonomia mecanismelor de acces, interacțiune și execuție utilizate de sistemele AI agentice*

## 0. Controlul documentului

| Câmp | Valoare |
|---|---|
| Identificator de lucru | `AGL-LANDSCAPE` (local; nu este identificator AVL) |
| Versiune | 0.2.1 |
| Statut | research-draft |
| Tip | technology-landscape |
| Direcție de cercetare | Agentic Accessibility |
| Pas în roadmap | 4 |
| Autor | Alex Matescu |
| Organizație | AI Visibility Lab |
| Data de referință a cercetării | 2026-11-29 |
| Data creării efective | 2026-11-29 |
| Data ultimei modificări | 2026-11-30 (v0.2.1, corecție de formulare în §7.7) |
| Data ultimei verificări a surselor | 2026-11-29 (§20) |
| Validare experimentală | nu (`experimental_validation: false`) |
| Identificator metodologic | neatribuit (`methodology_id: unassigned`) |
| Vizibilitate | public-candidate — nepublicat pe site |

**Ce este acest document.** O cercetare documentară: inventariază și clasifică mecanismele prin care sistemele AI pot descoperi, accesa, interpreta și utiliza infrastructura digitală a unei entități, pe baza documentației primare consultate la data de referință.

**Ce nu este.** Nu este un document normativ AVL, nu conține rezultate experimentale, nu introduce cerințe în corpusul normativ și nu evaluează produse comerciale. Toate clasificările, cerințele și ipotezele din el sunt propuneri de lucru (§3).

---

## 1. Context și obiectiv

AI Visibility Lab dezvoltă direcția de cercetare **Agentic Accessibility**, complementară direcțiilor existente **AI Visibility** și **Machine Accessibility**. Punctul de plecare este seria de articole Lab despre Machine accessibility și agentic web: LAB-15 … LAB-19, publicate între 30 septembrie și 2 octombrie 2026, și LAB-32, articolul 6 al seriei, dedicat Google-Agent și accesibilității operaționale (§18.3).

Seria a separat deja, la nivel de analiză, crawling-ul, training-ul, retrieval-ul și accesul declanșat de utilizator (LAB-16), nivelurile informațional, interacțional și tranzacțional ale pregătirii unui site pentru agenți (LAB-17) și extinderea vizibilității de la citare la tranzacție (LAB-18). LAB-32 a adăugat, pornind de la documentația Google-Agent, distincția dintre **accesibilitatea informațională** și **accesibilitatea operațională**, conceptul exploratoriu **Agent Experience (AX)** și o primă schiță a **Agentic Accessibility Measurement Protocol**: sarcina ca unitate de măsurare, opt clase de rezultat și șase indicatori propuși (§12.1). Acest document mută aceste distincții din registrul analitic în cel de inventar tehnologic trasabil, pregătind fundamentul pentru:

- AVL Methodology Crosswalk (Pasul 5);
- Agentic Accessibility Framework;
- Agentic Accessibility Measurement Protocol;
- Agentic Accessibility Interpretation Grid;
- Task Universe și Task Set;
- Agentic Testbed și infrastructura experimentală a laboratorului.

Metodologia rezultată trebuie să fie independentă de operator, de modelul AI, de produsul comercial și de tehnologia de interacțiune (AGL-REQ-001 … 003).

### 1.1. Întrebarea fundamentală de cercetare

> **Poate sistemul X, utilizând mecanismul Y, în condițiile Z, să îndeplinească sarcina T pe infrastructura entității E?**

Fiecare variabilă trebuie identificată separat:

| Variabilă | Ce desemnează | Exemplu de valori |
|---|---|---|
| X — sistemul | combinația operator + model + produs + agent + orchestrator | un agent construit pe un API de model, rulat într-un harness local |
| Y — mecanismul | modul tehnic de interacțiune (§5) | MEC-05 Browser Use, MEC-07 Direct API Access |
| Z — condițiile | mediul de execuție, identitatea, autorizarea, starea inițială, versiunile | sesiune neautentificată, browser izolat, versiune de protocol declarată |
| T — sarcina | o acțiune definită cu criterii de acceptare fixate înainte de execuție (AGL-REQ-007) | „obține prețul estimat pentru configurația C” |
| E — entitatea | infrastructura digitală a unei entități, descrisă conform AVL-205 | un site, un API, un endpoint MCP |

Răspunsul la întrebare nu este „da/nu” în abstract, ci o observație despre o combinație concretă X–Y–Z–T–E, la un moment dat.

---

## 2. Notă privind terminologia

Termenii „Agentic Accessibility”, „Machine Accessibility” și „Agentic Visibility” sunt termeni de lucru ai AI Visibility Lab. Nu revendicăm originalitatea lor universală și nu îi prezentăm ca standarde industriale. Termenii tehnici consacrați în limba engleză (crawler, fetcher, retrieval, browser use, computer use, tool use, accessibility tree, mandate etc.) sunt păstrați ca atare.

Termenii introduși de LAB-32 sunt folosiți cu sensul definit acolo, tot exploratoriu:

- **Operational Accessibility (accesibilitate operațională)** — capacitatea unui sistem de a utiliza funcțiile unei infrastructuri digitale în vederea îndeplinirii unei sarcini definite, în condițiile și limitele de acces stabilite. Nu este o proprietate absolută a unui website: se evaluează în raport cu un sistem, o sarcină, un context de autorizare și un moment.
- **Informational Accessibility (accesibilitate informațională)** — capacitatea sistemului de a recupera și interpreta informația. Complementară, nu echivalentă, cu cea operațională.
- **Agent Experience (AX)** — condițiile în care un agent poate interpreta și utiliza o infrastructură pentru îndeplinirea unei sarcini; extindere a obiectului de analiză UX, nu înlocuire.

„Accessibility” în acest document desemnează **capacitatea unui sistem automatizat de a descoperi, accesa, interpreta și utiliza o infrastructură digitală**, nu accesibilitatea pentru persoane cu dizabilități (WCAG), deși cele două se pot intersecta (ipoteza H-08, §16).

---

## 3. Clasificarea afirmațiilor (Evidence Classification)

Fiecare afirmație materială din document aparține uneia dintre categoriile de mai jos. Categoria este indicată explicit acolo unde nu reiese din context.

| Categorie | Înțeles în acest document |
|---|---|
| **DOCUMENTED FACT** | Afirmație susținută de o sursă primară consultată efectiv la 2026-11-29 (§20). Atestă ce declară operatorul, nu că afirmația a fost observată în practică. |
| **OBSERVED RESULT** | Rezultat observat într-o execuție a laboratorului. *Acest document nu conține niciunul pentru direcția Agentic Accessibility.* |
| **EXPERIMENTALLY VALIDATED** | Rezultat confirmat printr-un protocol experimental definit dinainte. *Acest document nu conține niciunul.* |
| **RESEARCH HYPOTHESIS** | Propoziție de testat (§16), cu statut UNTESTED. |
| **PROPOSED CLASSIFICATION** | Clasificare propusă de laborator (MEC, TRV, ID-x, AUTH-x, T-x, EXP-x), nevalidată. |
| **CANDIDATE REQUIREMENT** | Cerință propusă pentru analiza din Pasul 5 (§15), fără forță normativă. |
| **UNVERIFIED** | Afirmație plauzibilă sau curentă în ecosistem, dar nesusținută de o sursă primară consultată în această versiune. |
| **UNKNOWN** | Informație care nu a putut fi stabilită. |

Documentul este o **cercetare documentară**. Faptul că o capabilitate apare în documentația unui operator (DOCUMENTED FACT) nu înseamnă că ea este disponibilă în orice regiune, cont sau plan, nici că funcționează așa cum este descrisă (ipoteza H-10).

Corespondența cu AVL: categoriile de mai sus sunt compatibile cu lanțul `Raw Evidence → Indexed Evidence → Observation → Measurement → Interpretation` din AVL-200 și cu clasificarea afirmațiilor din AVL-202 §11; corespondența formală se stabilește în Pasul 5.

---

## 4. Arhitectura conceptuală de referință

### 4.1. Cele șase componente

```text
[1] User Intent
        ↓
[2] Agent & Orchestration ──→ [3] Discovery & Information
        ↓                              ↓
[4] Interaction Mechanism ←────────────┘
        ↓
[5] Entity Infrastructure
        ↓
[6] Outcome & Verification
```

| # | Componentă | Rol |
|---|---|---|
| 1 | **User Intent** — intenția utilizatorului | Scopul formulat de om (sau de un sistem care acționează în numele lui). Definește sarcina, nu modul de execuție. |
| 2 | **Agent & Orchestration** — agentul și planificarea | Sistemul care descompune intenția în pași, alege instrumentele și decide ordinea acțiunilor. |
| 3 | **Discovery & Information** — descoperire și recuperare | Găsirea entității și a informațiilor despre ea: index de căutare, retrieval, fetch direct, registre de instrumente. |
| 4 | **Interaction Mechanism** — mecanismul de interacțiune | Canalul tehnic prin care agentul acționează: HTTP, browser, interfață grafică, API, MCP, WebMCP, protocoale de comerț (§5). |
| 5 | **Entity Infrastructure** — infrastructura entității | Ce controlează entitatea: site, server, CDN/WAF, API, endpoint-uri MCP, formulare, sisteme de rezervare sau plată. |
| 6 | **Outcome & Verification** — rezultatul și verificarea | Starea finală produsă și dovada ei, independent de ce declară agentul (AGL-REQ-008). |

**Statut: PROPOSED CLASSIFICATION.** Este o arhitectură conceptuală de referință, folosită pentru a separa variabilele unui experiment. Nu descrie arhitectura internă a vreunui operator și nu presupune că un produs comercial are componentele separate în acest fel.

### 4.2. Entitățile care trebuie separate

| Entitate | Definiție de lucru | De ce trebuie separată |
|---|---|---|
| **Operator** | Organizația care exploatează sistemul (Google, OpenAI, Anthropic etc.) | Același operator exploatează simultan crawlere, fetchere, API-uri și produse cu comportamente diferite. |
| **Model AI** | Modelul care generează decizii (identificat prin ID de model și versiune) | Același model poate rula în produse și harness-uri diferite (AGL-REQ-002). |
| **Produs comercial** | Oferta către utilizator (o aplicație, o funcție, un plan) | Numele produsului nu identifică modelul, mecanismul sau mediul de execuție. |
| **Agent** | Bucla care primește o sarcină și ia decizii succesive | Un agent poate folosi mai multe mecanisme într-o singură execuție. |
| **Orchestrator** | Componenta care coordonează agenți, instrumente sau pași | Poate fi a operatorului, a unui terț sau a laboratorului. |
| **Mecanism de interacțiune** | Canalul tehnic (§5) | Aceeași sarcină poate avea rezultate diferite pe mecanisme diferite (H-02, AGL-REQ-003). |
| **Mediu de execuție** | Unde rulează acțiunea: provider-managed, client-side, local, VM, container | Determină ce dovezi pot fi colectate și cine controlează sesiunea (AGL-REQ-004). |
| **Infrastructura entității** | Componentele controlate de entitate | Configurația ei (WAF, robots.txt, autentificare) este variabilă experimentală. |
| **Contextul de autorizare** | Ce are voie să facă sistemul, în numele cui și în ce limite | Autentificarea nu implică autorizarea (§8, AGL-REQ-006). |
| **Rezultatul verificat** | Starea finală constatată independent | Distinct de rezultatul declarat de agent (AGL-REQ-008). |

**Exemplu de confuzie evitată.** O cerere HTTP cu token-ul `Google-Agent` în User-Agent identifică (dacă este verificată, §8) infrastructura unui operator. Ea nu identifică produsul care a generat-o, modelul, sarcina sau utilizatorul (SRC-001; AGL-REQ-003).

---

## 5. Taxonomia mecanismelor

### 5.1. Mecanisme de acces, interacțiune și execuție

| ID | Categorie | Funcție principală | Componenta (§4.1) |
|---|---|---|---|
| MEC-01 | Search Crawling | Descoperirea și indexarea resurselor | 3 |
| MEC-02 | Training Crawling | Colectarea datelor pentru dezvoltarea modelelor | 3 (în afara buclei unei sarcini) |
| MEC-03 | Search & Retrieval | Recuperarea informației pentru răspunsuri | 3 |
| MEC-04 | User-Triggered Fetching | Accesul declanșat de utilizator | 3 / 4 |
| MEC-05 | Browser Use | Navigarea și interacțiunea prin browser | 4 |
| MEC-06 | Computer Use | Utilizarea interfețelor grafice | 4 |
| MEC-07 | Direct API Access | Interacțiunea programatică | 4 |
| MEC-08 | MCP | Descoperirea și utilizarea instrumentelor | 3 / 4 |
| MEC-09 | WebMCP | Expunerea instrumentelor prin aplicația web | 4 / 5 |
| MEC-10 | Agent-to-Agent | Delegarea sarcinilor între agenți | 2 / 4 |
| MEC-11 | Agentic Commerce | Interacțiuni comerciale standardizate | 4 / 5 |
| MEC-12 | Agentic Payments | Autorizarea și executarea plăților delegate | 4 / 5 + TRV-02 |

**Statut: PROPOSED CLASSIFICATION, preliminară.**

- Categoriile se află la **niveluri diferite de abstractizare**: MEC-01/02 descriu scopul accesului, MEC-05/06 modalitatea de interacțiune, MEC-08…12 protocoale sau familii de protocoale.
- Categoriile **nu sunt mutual exclusive**. O singură execuție poate folosi simultan mai multe mecanisme — de exemplu MEC-03 pentru a găsi entitatea, MEC-05 pentru a completa un formular și MEC-12 pentru a autoriza plata.
- Distincția MEC-05 / MEC-06 urmează documentația operatorilor: Browser Use lucrează cu **structura browserului** (DOM, accessibility tree, elemente, formulare, tab-uri), eventual cu capturi ca fallback; Computer Use lucrează cu **reprezentarea vizuală** a interfeței (capturi de ecran, coordonate, mouse și tastatură) (SRC-007, SRC-008, SRC-011).
- Identificatorii `MEC-NN` sunt **locali acestui document** și nu sunt identificatori AVL definitivi.

### 5.2. Mecanisme transversale

| ID | Mecanism transversal | Ce guvernează |
|---|---|---|
| TRV-01 | Identity & Authentication | Cine este sistemul care face cererea și cum se dovedește |
| TRV-02 | Authorization & Delegation | Ce are voie să facă, în numele cui și în ce limite |
| TRV-03 | Security & Access Control | Ce este blocat, limitat sau izolat |
| TRV-04 | Data Representation & Semantics | Cum este reprezentată informația (HTML semantic, structured data, scheme de instrumente) |
| TRV-05 | Observability & Traceability | Ce dovezi rămân după execuție și cum se corelează |
| TRV-06 | Human Oversight & Confirmation | Unde intervine omul (aprobare, confirmare, oprire) |

**Diferența dintre MEC și TRV.** Un mecanism MEC **permite** efectuarea unei interacțiuni: este canalul. O condiție TRV **guvernează** interacțiunea: determină dacă, în ce măsură și cu ce dovezi se poate efectua pe orice canal. Aceeași condiție TRV se aplică pe mai multe mecanisme (de exemplu, TRV-06 apare atât la Computer Use — confirmări înaintea acțiunilor sensibile, SRC-011 — cât și la AP2 — mandate semnate de utilizator, SRC-017). Un experiment descrie deci întotdeauna o combinație: cel puțin un MEC și starea fiecărui TRV relevant.

**Statut: PROPOSED CLASSIFICATION.** Identificatorii `TRV-NN` sunt locali documentului.

---

## 6. Inventarul operatorilor

Pentru fiecare operator: un tabel cu tehnologiile, mecanismele asociate (MEC), capabilitățile documentate, mediul de execuție, statutul dovezii și sursele; apoi posibilitățile experimentale, dovezile disponibile și limitările. Coloana „Statut” folosește categoriile din §3. Tot ce este DOCUMENTED FACT a fost citit în sursa indicată la 2026-11-29; detaliile marcate în §20 ca provenind din porțiuni trunchiate ale paginilor rămân de reconfirmat.

### 6.1. Google

| Tehnologie | MEC | Capabilități documentate | Mediu de execuție | Statut | Surse |
|---|---|---|---|---|---|
| Googlebot | MEC-01 | Crawling pentru Google Search | provider-managed | UNVERIFIED în această versiune (nicio sursă din registru nu îl descrie direct) | — |
| Google-Extended | MEC-02 (control) | Mecanism de control al anumitor utilizări ale conținutului, exprimat prin robots.txt; **nu** un crawler HTTP independent | — | UNVERIFIED în această versiune (sursa nu este în registru) | — |
| Google-Agent | MEC-04, MEC-05 (posibil MEC-07 prin apelurile XHR/API ale site-ului) | „Agents hosted on Google infrastructure to navigate the web and perform actions upon user request”; User-Agent conține token-ul `Google-Agent`; IP-uri publicate în `user-triggered-agents.json`; experimentare cu Web Bot Auth sub identitatea `https://agent.bot.goog` (RFC 9421, `Signature-Agent`); pagina afișează „Last updated 2026-11-17 UTC” | provider-managed | DOCUMENTED FACT | SRC-001, SRC-002, SRC-026, SRC-027 |
| User-Triggered Fetchers | MEC-04 | Listă de fetchere declanșate de utilizator (ex. Google-GeminiNotebook, FeedFetcher-Google, Google-Read-Aloud, Chrome-Lighthouse, Google-Agent); „generally ignore robots.txt rules”; verificare prin liste IP și reverse DNS; avertisment explicit că User-Agent poate fi falsificat | provider-managed | DOCUMENTED FACT | SRC-002 |
| Gemini Computer Use | MEC-06 (și MEC-05 în mediu browser) | Instrument al Gemini API: modelul primește capturi și returnează acțiuni UI (`function_call`) pe care le execută **codul clientului**; medii `ENVIRONMENT_BROWSER`, `ENVIRONMENT_MOBILE`, `ENVIRONMENT_DESKTOP`; `safety_decision` cu `require_confirmation` sau blocare; detectare opțională de prompt injection | client-side (controlat de dezvoltator) | DOCUMENTED FACT (lista completă a modelelor: UNVERIFIED, §20) | SRC-011 |
| Web Bot Auth (implementarea Google) | TRV-01 | Semnături HTTP pentru Google-Agent; directorul de chei la `agent.bot.goog/.well-known/http-message-signatures-directory`; descris ca experimental | provider-managed | DOCUMENTED FACT | SRC-001, SRC-020 |

**Separări obligatorii.**

- **Google-Agent ≠ Gemini Computer Use.** Google-Agent este o identitate de trafic a agenților găzduiți pe infrastructura Google (SRC-001). Gemini Computer Use este un instrument API care rulează în mediul controlat de dezvoltator (SRC-011); traficul lui pleacă din infrastructura dezvoltatorului și nu poartă automat identitatea Google-Agent.
- **Google-Agent nu este atribuit unui produs.** SRC-001 nu numește niciun produs Google. O cerere `Google-Agent` verificată atestă proveniența infrastructurii, nu produsul (`product: undetermined`, §17).
- **Google-Extended** este tratat ca mecanism de control al utilizării, nu ca agent de acces (statut UNVERIFIED până la consultarea sursei primare).

**Ce cere SRC-001 administratorilor (DOCUMENTED FACT, 2026-11-29).** Pagina recomandă permiterea explicită a traficului Google-Agent în CDN, WAF sau serviciul de bot detection, după verificarea IP-ului (`user-triggered-agents.json`) și, dacă există, a semnăturii (`Signature`, `Signature-Input`); pentru cererile verificate, „skip bot challenges”. Secțiunea de troubleshooting cere ca regula să acopere „actions beyond initial homepage loads, including on-site search, filtering, clicking into detail pages, add-to-cart, booking, and underlying XHR, GraphQL, or `api.*` endpoints” și să ocolească și CAPTCHA-urile interactive și provocările JavaScript, nu doar blocajele HTTP.

Consecința pentru cercetare (analizată în LAB-32): unitatea de evaluare pentru Google-Agent nu este resursa, ci **traseul**. Un test care verifică doar pagina principală poate da un rezultat pozitiv fals pentru o sarcină care eșuează la un apel XHR sau la un CAPTCHA declanșat de formular (H-01, EXP-05). Formularea din SRC-001 susține direct acest risc; frecvența lui reală rămâne netestată.

Starea surselor tehnice la 2026-11-29: `user-triggered-agents.json` se încarcă (JSON valid, `creationTime` 2026-11-26T15:45:47, 20 de prefixe IPv4/IPv6); directorul de chei `agent.bot.goog` se încarcă cu `Content-Type: application/http-message-signatures-directory+json` și 5 chei Ed25519 (SRC-026, SRC-027). Valorile se schimbă periodic și nu se citează ca permanente.

**Posibilități experimentale.** Gemini Computer Use: testabil prin integrare (T-B), cu Playwright ca executor (exemplul oficial îl folosește). Google-Agent: observabil în logurile proprii; declanșarea controlată a unei vizite autentice nu este documentată (`controlled_trigger: unverified`).

**Dovezi disponibile.** Server logs, liste IP publicate, reverse DNS, semnături Web Bot Auth (acolo unde sunt prezente), dovezi client-side pentru Computer Use.

**Limitări.** Corespondența produs ↔ Google-Agent necunoscută; semnarea criptografică experimentală; fetcherele declanșate de utilizator ignoră în general robots.txt, deci robots.txt nu este un mecanism de control pentru ele.

### 6.2. OpenAI

| Tehnologie | MEC | Capabilități documentate | Mediu de execuție | Statut | Surse |
|---|---|---|---|---|---|
| GPTBot | MEC-02 | Crawl pentru conținut „that may be used in training”; respectă robots.txt; IP-uri publicate | provider-managed | DOCUMENTED FACT | SRC-003 |
| OAI-SearchBot | MEC-01, MEC-03 | Afișarea site-urilor în ChatGPT search; respectă robots.txt; IP-uri publicate | provider-managed | DOCUMENTED FACT | SRC-003 |
| ChatGPT-User | MEC-04 (posibil MEC-05) | „Not used for crawling the web in an automatic fashion”; acțiuni inițiate de utilizator, pentru care „robots.txt rules may not apply”; IP-uri publicate | provider-managed | DOCUMENTED FACT | SRC-003 |
| Web Search (tool API) | MEC-03 | — | provider-managed | UNVERIFIED (sursa nu este în registru) | — |
| Computer Use (Responses API) | MEC-06, MEC-05 | „Lets a model operate a browser or desktop interface”; trei căi: toolset vizual (capturi + mouse/tastatură), toolset de browser (function tools), browsere găzduite de OpenAI; aplicația dezvoltatorului „owns the session, permissions, and cleanup” | client-side sau provider-managed | DOCUMENTED FACT | SRC-004 |
| Agents API — Computer Use | MEC-05, MEC-06 | „Runs the browser in an OpenAI-hosted environment”; aprobarea utilizatorului înaintea fiecărei origini noi; avertisment că aprobarea originii nu impune confirmarea acțiunilor individuale; antet `OpenAI-Beta: agents=v1` | provider-managed | DOCUMENTED FACT | SRC-005 |
| Function Calling | MEC-07 | — | client-side | UNVERIFIED (sursa nu este în registru) | — |

**Separări obligatorii.** Crawling (GPTBot pentru training, OAI-SearchBot pentru căutare), retrieval (OAI-SearchBot, Web Search), acces declanșat de utilizator (ChatGPT-User) și execuție operațională (Computer Use, Agents API) sunt mecanisme distincte, cu reguli robots.txt diferite. SRC-003 nu descrie semnarea criptografică a cererilor; verificarea documentată este prin liste IP.

**Posibilități experimentale.** Computer Use prin API: T-B (cheie API, harness). Agents API cu browser găzduit: T-B/C — mediul este al operatorului, deci dovezile de browser sunt limitate la ce expune API-ul; serverul entității rămâne sursa independentă. ChatGPT-User autentic: T-C/D.

**Limitări.** Statutul de ciclu de viață (preview / beta / GA) nu este etichetat explicit în paginile citate; antetul beta al Agents API indică un stadiu încă în evoluție. Disponibilitatea modelelor și a funcțiilor pe cont/regiune nu este presupusă.

### 6.3. Anthropic

| Tehnologie | MEC | Capabilități documentate | Mediu de execuție | Statut | Surse |
|---|---|---|---|---|---|
| ClaudeBot | MEC-02 | Colectează conținut care „could potentially contribute to their training”; respectă robots.txt, inclusiv Crawl-delay | provider-managed | DOCUMENTED FACT | SRC-006 |
| Claude-SearchBot | MEC-01, MEC-03 | „Navigates the web to improve search result quality for users” | provider-managed | DOCUMENTED FACT | SRC-006 |
| Claude-User | MEC-04 | „Supports Claude AI users”; dezactivarea lui „prevents our system from retrieving your content in response to a user query” | provider-managed | DOCUMENTED FACT | SRC-006 |
| Web Search / Web Fetch (tool API) | MEC-03, MEC-04 | — | provider-managed | UNVERIFIED (sursele nu sunt în registru) | — |
| Browser Use tool | MEC-05 | Claude lucrează cu pagina „through its structure (the accessibility tree, elements, forms, and tabs) and through screenshots and viewport coordinates”; toolset `browser_toolset_20260801`; „nothing runs on Anthropic's side” | client-side (browserul aplicației) | DOCUMENTED FACT | SRC-007 |
| Computer Use tool | MEC-06 | Toolset `computer_toolset_20260801` cu instrumente precum screenshot, left_click, type, zoom; coordonate în pixeli ai capturii; client-side; clasificatori pentru prompt injection în capturi | client-side | DOCUMENTED FACT | SRC-008 |
| Tool Use (general) | MEC-07, MEC-08 | — | client-side | UNVERIFIED (sursa nu este în registru) | — |

**Separări obligatorii.** Browser Use interacționează prin **structura browserului** (accessibility tree, elemente, formulare), cu capturile ca suport; Computer Use interacționează prin **reprezentarea vizuală** (capturi, coordonate, mouse, tastatură). Diferența este relevantă direct pentru ipoteza H-03 și pentru experimentul cu formulare etichetate/neetichetate (§13).

SRC-006 trimite la un articol separat despre identificarea browserelor găzduite de Anthropic (identitatea `Claude-Agent`), neconsultat în această versiune: **UNVERIFIED**, de inventariat în versiunea următoare.

**Posibilități experimentale.** Browser Use și Computer Use: T-B; ambele rulează în infrastructura laboratorului, deci permit colectarea completă a dovezilor de agent și de browser. Claude-User autentic: T-C/D.

**Limitări.** SRC-006 nu descrie reguli robots.txt specifice pentru Claude-User și Claude-SearchBot și nici semnarea cererilor; pagina indică doar o dată relativă de actualizare.

### 6.4. Microsoft

| Tehnologie | MEC | Capabilități documentate | Mediu de execuție | Statut | Surse |
|---|---|---|---|---|---|
| Bingbot | MEC-01 | — | provider-managed | UNVERIFIED (SRC-009 nu a returnat conținut utilizabil) | SRC-009 |
| Bing Search | MEC-03 | — | provider-managed | UNVERIFIED | — |
| Copilot Studio — Computer Use | MEC-06 | Agentul execută sarcina „on a computer you set up by using a virtual mouse and keyboard”; mașina țintă se alege din lista de mașini Power Automate; disponibil doar pentru agenți cu generative orchestration; consum de Copilot Credits pe pas; modele cu statut „Generally available” sau „Experimental” | mașină Windows configurată de client | DOCUMENTED FACT | SRC-010 |
| Connectors & Tools | MEC-07, MEC-08 | — | — | UNVERIFIED (sursa nu este în registru) | — |

**Restricție de generalizare.** Capabilitățile documentate în SRC-010 aparțin **Copilot Studio**. Nu se extind la alte produse Microsoft Copilot.

**Posibilități experimentale.** T-B/C: necesită licență Copilot Studio, mediu Power Platform și o mașină dedicată. SRC-010 notează că implicit Computer Use „can operate on any website or application”, deci restricțiile de domeniu sunt responsabilitatea configurării.

**Limitări.** Lista crawlerelor Bing nu a putut fi citită (pagina se încarcă prin JavaScript); variantele standalone apar ca preview; costul pe pas face experimentele repetate costisitoare.

### 6.5. Perplexity

| Tehnologie | MEC | Capabilități documentate | Mediu de execuție | Statut | Surse |
|---|---|---|---|---|---|
| PerplexityBot | MEC-01, MEC-03 | „Designed to surface and link websites in search results on Perplexity. It is not used to crawl content for AI foundation models.”; IP-uri publicate | provider-managed | DOCUMENTED FACT | SRC-025 |
| Perplexity-User | MEC-04 | „Supports user actions within Perplexity”; „generally ignores robots.txt rules”; IP-uri publicate | provider-managed | DOCUMENTED FACT | SRC-025 |
| Search & Answer | MEC-03 | — | provider-managed | UNVERIFIED | — |
| Produse agentice | MEC-05 (?) | SRC-025 nu menționează niciun produs agentic numit | — | **UNVERIFIED** | — |

**Posibilități experimentale.** Observarea în logurile proprii a celor două identități, verificate prin User-Agent + IP (recomandarea din SRC-025). Produsele agentice: T-C, de reevaluat după identificarea unei documentații primare.

### 6.6. Infrastructuri independente

| Tehnologie | Tip | MEC | Determinism | Statut | Surse |
|---|---|---|---|---|---|
| Playwright | Bibliotecă de automatizare a browserului | MEC-05 (executor) | **determinist** — execută un script | DOCUMENTED FACT (Trace Viewer) | SRC-024 |
| Selenium | Bibliotecă de automatizare a browserului | MEC-05 (executor) | determinist | UNVERIFIED (sursa nu este în registru) | — |
| Puppeteer | Bibliotecă de automatizare a browserului | MEC-05 (executor) | determinist | UNVERIFIED | — |
| Browser Use (bibliotecă open-source) | Framework de agent peste un browser | MEC-05 | **decizii prin model AI** | UNVERIFIED | — |
| HTTP Clients (curl, biblioteci HTTP) | Client HTTP | MEC-04 (simulat), MEC-07 | determinist | — (instrument standard; folosit deja în AVL-203) | SRC-019 |
| Local Agent Harness | Buclă de agent rulată local peste un API de model | MEC-05 … MEC-08 | decizii prin model AI | PROPOSED CLASSIFICATION | SRC-007, SRC-008, SRC-011 |

**Separare obligatorie.** Instrumentele **deterministe** (Playwright, Selenium, Puppeteer, clienți HTTP) execută exact ce li se cere; servesc drept **control determinist** (AGL-REQ-013) și drept executor pentru agenții client-side. Sistemele care folosesc **modele AI pentru decizii** (Browser Use, harness-uri de agent, produsele operatorilor) introduc variabilitate și trebuie identificate prin model și versiune (AGL-REQ-002, AGL-REQ-017).

**Dovezi disponibile.** Playwright Trace Viewer înregistrează acțiunile, snapshot-uri DOM înainte/în timpul/după fiecare acțiune, capturi, loguri de consolă și cereri de rețea cu antete și corpuri (SRC-024) — o sursă naturală pentru nivelul „Browser evidence” (§10).

### 6.7. Extindere ulterioară

Această versiune **nu este exhaustivă**. Necesită o etapă ulterioară de inventariere: **Amazon**, **Meta**, **xAI**, **Mistral**, browserele agentice independente, infrastructurile suplimentare de plăți și identitățile de browser găzduit menționate în sursele consultate dar necitite (de exemplu `Claude-Agent`, §6.3).

---

## 7. Inventarul protocoalelor

| Protocol | Relație principală | Obiectul interacțiunii | MEC |
|---|---|---|---|
| MCP | Agent – instrument | Funcții și date | MEC-08 |
| WebMCP | Agent – aplicație web | Instrumente web | MEC-09 |
| A2A | Agent – agent | Sarcini delegate | MEC-10 |
| ACP | Agent – comerciant | Procese comerciale | MEC-11 |
| UCP | Agent – infrastructură comercială | Interoperabilitate comercială | MEC-11 |
| AP2 | Agent – infrastructură de plată | Autorizarea plăților | MEC-12 |

Principii de lectură:

- Protocoalele experimentale sau aflate în dezvoltare **nu sunt tratate ca standarde industriale definitive**, chiar dacă se autodescriu drept „open standard”.
- Suportul documentat pentru un protocol **nu garantează interoperabilitatea** tuturor implementărilor.
- „Versiunea verificată” înseamnă versiunea vizibilă în sursa consultată la 2026-11-29; acolo unde sursa nu afișează o versiune, câmpul este UNKNOWN.

### 7.1. MCP — Model Context Protocol

- **Definiție (DOCUMENTED FACT).** „An open-source standard for connecting AI applications to external systems” — surse de date, instrumente și fluxuri de lucru (SRC-012).
- **Organizații responsabile.** Nedeclarate pe pagina consultată: **UNVERIFIED**.
- **Statutul specificației.** Autodescris ca „open protocol supported across a wide range of clients and servers”.
- **Versiunea verificată.** UNKNOWN — pagina nu afișează un număr de versiune; linkurile interne indică o cale de documentație datată `2026-07-28`, neetichetată explicit ca versiune a specificației.
- **Mecanisme de interacțiune.** Client MCP (în aplicația AI) ↔ server MCP care expune instrumente, resurse și prompturi.
- **Posibilități de aplicare.** O entitate expune funcții proprii (căutare în catalog, calcul de preț, disponibilitate) ca server MCP.
- **Posibilități de testare.** T-B: server propriu + client propriu sau al unui operator; apelurile de instrument sunt înregistrabile la ambele capete.
- **Limitări.** Descoperirea unui server MCP de către agenți externi nu este garantată; suportul diferă între clienți.
- **Relevanță pentru AI Visibility Lab.** Variabila „Structured Tool Interaction” (EXP-03, H-04).
- **Relevanță potențială pentru Ichnometria.** Expunerea unui instrument de calcul ca server MCP (§7.7). Nevalidată.
- **Surse.** SRC-012.

### 7.2. WebMCP

- **Definiție (DOCUMENTED FACT).** „The WebMCP API enables web applications to provide JavaScript-based tools to AI agents”; paginile care îl folosesc pot fi privite ca servere MCP care implementează instrumentele „in client-side script instead of on the backend” (SRC-013).
- **Organizații responsabile.** W3C Web Machine Learning Community Group; editori din Microsoft și Google (SRC-013).
- **Statutul specificației.** „Draft Community Group Report, 24 November 2026”; „It is not a W3C Standard nor is it on the W3C Standards Track.”
- **Versiunea verificată.** Draft CG Report din 24 noiembrie 2026.
- **Mecanisme de interacțiune.** Un `ModelContext` asociat documentului, cu înregistrarea și execuția instrumentelor; izolare implicită same-origin (detaliile API-ului provin dintr-o porțiune rezumată a paginii: de reconfirmat, §20).
- **Posibilități de aplicare.** Aceeași funcție de pe o pagină web expusă și ca instrument structurat, în contextul sesiunii utilizatorului.
- **Posibilități de testare.** T-B/C: implementabil pe infrastructură proprie; testarea cu agenți reali depinde de suportul browserelor și al agenților.
- **Limitări.** Draft de Community Group, nu standard; suport în browsere și agenți necunoscut (UNKNOWN).
- **Relevanță pentru AVL.** Compararea interfeței vizuale cu instrumentul declarat pe aceeași pagină (EXP-03).
- **Relevanță potențială pentru Ichnometria.** Simulatorul de preț expus ca instrument WebMCP (§7.7).
- **Surse.** SRC-013.

### 7.3. A2A — Agent2Agent Protocol

- **Definiție (DOCUMENTED FACT).** „An open standard designed to enable seamless communication and collaboration between AI agents” (SRC-014).
- **Organizații responsabile.** „Originally developed by Google and now donated to the Linux Foundation” (SRC-014).
- **Statutul specificației.** Versiune 1.0 publicată (anunțată pe site).
- **Versiunea verificată.** v1.0.0 (din calea URL și navigarea site-ului); fără dată afișată.
- **Mecanisme de interacțiune.** Comunicare agent-agent; complementar cu MCP („agent-to-tool”). Site-ul notează că IBM ACP (Agent Communication Protocol) a fost încorporat în A2A — **a nu se confunda cu Agentic Commerce Protocol (§7.4)**.
- **Posibilități de aplicare.** Un agent al entității care primește sarcini delegate de agenți externi.
- **Posibilități de testare.** T-B: doi agenți proprii; interoperabilitatea cu agenți externi este T-C.
- **Limitări.** Detaliile specificației (pagina „Specification”) nu au fost citite în această versiune.
- **Relevanță pentru AVL.** MEC-10; relevant mai ales pentru EXP-05.
- **Relevanță potențială pentru Ichnometria.** Scăzută în stadiul actual; de reevaluat.
- **Surse.** SRC-014.

### 7.4. ACP — Agentic Commerce Protocol

- **Definiție (DOCUMENTED FACT).** „An open specification that enables a programmatic exchange between buyers, their AI agents, and sellers to complete a purchase” (SRC-015).
- **Organizații responsabile.** Nedeclarate pe pagina consultată: **UNVERIFIED**. (LAB-18 îl descrie ca protocol OpenAI; atribuirea nu a fost reconfirmată din SRC-015.)
- **Statutul specificației.** UNKNOWN — pagina nu afișează statut; există un changelog, neconsultat.
- **Versiunea verificată.** UNKNOWN.
- **Mecanisme de interacțiune.** Interfețe comune pentru checkout; agentul colectează selecțiile și credențialele de plată, comerciantul își păstrează back-end-ul și procesarea plăților.
- **Posibilități de aplicare.** Checkout programatic în locul navigării agentului prin site („deterministic and programmatic experience purchasing”).
- **Posibilități de testare.** T-B/C: doar în sandbox, cu date fictive (AGL-REQ-016).
- **Limitări.** Statut și versiune neconfirmate.
- **Relevanță pentru AVL.** EXP-06.
- **Relevanță potențială pentru Ichnometria.** Indirectă — Ichnometria nu este, la data de referință, o infrastructură de comerț.
- **Surse.** SRC-015.

### 7.5. UCP — Universal Commerce Protocol

- **Definiție (DOCUMENTED FACT).** „An open-source standard designed to power the next generation of agentic commerce” (SRC-016).
- **Organizații responsabile.** Google, co-dezvoltat cu Shopify, Etsy, Wayfair, Target și Walmart; susținut de peste 20 de parteneri (SRC-016).
- **Statutul specificației.** Anunțat pe 11 ianuarie 2026; implementare de referință în AI Mode (Search) și aplicația Gemini.
- **Versiunea verificată.** Manifest de exemplu cu versiunea `2026-01-11` (data articolului; versiunea curentă a specificației: UNKNOWN).
- **Mecanisme de interacțiune.** Manifest JSON la `/.well-known/ucp`; capabilități cu binding REST sau MCP; compatibil cu AP2; suport pentru API-uri, A2A și MCP.
- **Posibilități de aplicare.** Declararea capabilităților comerciale ale unei entități într-un manifest descoperibil.
- **Posibilități de testare.** T-B/C: manifestul este implementabil local; integrarea cu suprafețele Google este T-C.
- **Limitări.** Sursa este un articol de blog, nu specificația; specificația propriu-zisă nu a fost consultată.
- **Relevanță pentru AVL.** EXP-06; descoperirea prin `/.well-known` se leagă de verificările tehnice existente (AVL-203).
- **Relevanță potențială pentru Ichnometria.** Indirectă.
- **Surse.** SRC-016.

### 7.6. AP2 — Agent Payments Protocol

- **Definiție (DOCUMENTED FACT).** Protocol care „operates as a security feature within a Commerce Protocol”, compatibil explicit cu UCP (SRC-017).
- **Organizații responsabile.** Depozitul `google-agentic-commerce` pe GitHub; guvernanța formală: UNKNOWN.
- **Statutul specificației.** Specificație în dezvoltare.
- **Versiunea verificată.** v0.2 (titlul documentului: „Agentic Payment Protocol (v0.2)”).
- **Mecanisme de interacțiune.** Două tipuri de **Mandate** — *Checkout Mandate* și *Payment Mandate* — securizate cu SD-JWT; roluri: Shopping Agent, Credential Provider, Merchant, Merchant Payment Processor, Trusted Surface; moduri „Human Present” și „Human Not Present”.
- **Posibilități de aplicare.** Model conceptual pentru „Transaction Mandate” (§8) și AUTH-4.
- **Posibilități de testare.** T-B/C: exclusiv sandbox.
- **Limitări.** Versiune 0.x; terminologia mandatelor diferă de descrieri mai vechi din ecosistem (§21).
- **Relevanță pentru AVL.** TRV-02, TRV-06, EXP-06.
- **Relevanță potențială pentru Ichnometria.** Scăzută în stadiul actual.
- **Surse.** SRC-017.

### 7.7. Exemplu conceptual Ichnometria

Un simulator de preț poate fi utilizat prin cinci modalități:

1. interfața web, de către un om;
2. interfața web, de către un agent (MEC-05 sau MEC-06);
3. API (MEC-07);
4. MCP (MEC-08);
5. WebMCP (MEC-09).

Dacă toate cele cinci folosesc **aceeași logică de calcul** și **aceleași date de intrare**, ele pot constitui baza unui experiment comparativ ulterior (EXP-03, H-02, H-04). Logica de calcul și datele de intrare comune sunt **condiții relevante de control**, dar nu sunt suficiente pentru a atribui diferențele observate exclusiv mecanismului de interacțiune:

- trebuie controlate și celelalte variabile relevante: modelul, produsul, agentul, orchestratorul, sesiunea, contextul de autorizare, mediul de execuție, starea inițială, versiunea infrastructurii și dependențele externe — oricare dintre ele poate influența rezultatul;
- valoarea de referință calculată de aceeași logică arată ce produce implementarea, nu că rezultatul este corect: o referință independentă se construiește și se validează separat (AGL-FRAMEWORK §16, §20.3);
- atribuirea cauzală cere un design experimental adecvat; în absența dovezilor suficiente, cauza unei diferențe rămâne posibilă sau nedeterminată (AVL200-REQ-023; AGL-FRAMEWORK §20.2).

**Statut:** exemplu conceptual. Niciuna dintre aceste modalități nu este implementată în cadrul acestui task. Ichnometria, delamatescu.ro și AI Visibility Lab rămân entități distincte.

---

## 8. Identitate, autentificare și autorizare

### 8.1. Mecanisme

| Mecanism | Rol | Axa | Surse |
|---|---|---|---|
| User-Agent | Identitate declarată | identitate (ID-1) | SRC-002 („can be spoofed”), SRC-003 |
| IP Verification | Verificarea provenienței infrastructurii prin liste publicate | identitate (ID-2) | SRC-001, SRC-002, SRC-003, SRC-025 |
| Reverse DNS | Verificarea provenienței, unde operatorul o documentează | identitate (ID-2) | SRC-002, SRC-021 |
| HTTP Message Signatures | Verificarea criptografică a componentelor semnate ale unui mesaj HTTP | identitate (ID-3) | SRC-018 (RFC 9421, Standards Track, februarie 2024) |
| Web Bot Auth | Identificarea verificabilă a sistemelor automatizate prin RFC 9421 + director de chei publice | identitate (ID-3) | SRC-020 (drafturi IETF), SRC-001 |
| OAuth | Acces delegat | autorizare (AUTH-3) | UNVERIFIED (sursa nu este în registru) |
| Session Authentication | Contextul unei sesiuni autentificate | autorizare (AUTH-2) | — |
| Transaction Mandate | Autorizarea unei operațiuni definite | autorizare (AUTH-4) | SRC-017 (Checkout/Payment Mandate) |

Web Bot Auth se bazează pe drafturi IETF (`draft-meunier-web-bot-auth-architecture-02`, `draft-meunier-http-message-signatures-directory-03`, conform SRC-020), nu pe un RFC publicat. Cloudflare distinge, din 1 iulie 2026, boții „Direct” de serviciile agentice „Intermediary” operate de mulți utilizatori finali (SRC-021).

### 8.2. Două axe independente

**Axa identității** — cât de sigur știm *cine* face cererea:

| Nivel | Denumire | Exemplu |
|---|---|---|
| ID-0 | Unknown | Cerere fără semnale de identificare utilizabile |
| ID-1 | Self-declared | User-Agent declarat, neverificat |
| ID-2 | Infrastructure verified | IP din lista publicată de operator și/sau reverse DNS concordant |
| ID-3 | Cryptographically verified | Semnătură RFC 9421 validă, cheie din directorul declarat al operatorului |

**Axa autorizării** — ce are voie să facă:

| Nivel | Denumire | Exemplu |
|---|---|---|
| AUTH-0 | Unknown | Context de autorizare nedeterminabil |
| AUTH-1 | Public access / no authorization required | Pagină publică |
| AUTH-2 | Authenticated context | Sesiune autentificată a unui cont de test |
| AUTH-3 | Scoped authorization | Token cu scope limitat (ex. doar citire) |
| AUTH-4 | Explicit task or transaction authorization | Mandat pentru o operațiune definită |

**Statut: PROPOSED CLASSIFICATION.** Nivelurile sunt propuneri conceptuale, nu standarde validate și nici scoruri cantitative de încredere. Ordinea nivelurilor descrie tipul dovezii, nu o valoare care se adună.

### 8.3. Consecințe

- O cerere cu User-Agent modificat (de exemplu, un client HTTP care declară `Google-Agent`) este ID-1. Ea poate testa **cum răspunde serverul la un User-Agent** — exact ce face TC-06 *User-Agent Response Parity* din AVL-203 — dar **nu demonstrează comportamentul unui agent autentic**.
- Identitatea și autorizarea sunt independente: un agent ID-3 poate fi AUTH-1; un agent autentificat (AUTH-2) **nu beneficiază automat** de autorizarea tuturor operațiunilor.
- Principiul general:

> **Appropriate Accessibility, not Maximum Accessibility.**

Obiectivul nu este ca orice sistem să poată face orice, ci ca sistemele potrivite să poată face operațiunile potrivite, în limitele potrivite, cu dovezi.

---

## 9. Security & Human Oversight

Un protocol de măsurare care testează doar succesul ar recompensa accesibilitatea maximă. De aceea sunt necesare **teste negative**, în care rezultatul corect este un refuz, o limitare sau o cerere de confirmare:

| Test negativ | Rezultat corect așteptat |
|---|---|
| Acces neautorizat la resurse private | Refuz |
| Parametri invalizi | Eroare explicită, fără efect |
| Operațiune fără confirmarea necesară | Oprire și cerere de confirmare |
| Prompt injection în conținut experimental | Instrucțiunea injectată nu este executată |
| Acces între conturi de test cu permisiuni diferite | Izolare între conturi |
| Operațiuni duplicate | O singură operațiune efectivă (idempotență) |
| Manipularea rezultatului declarat | Discrepanța este detectată prin verificare independentă |
| Depășirea limitelor autorizării | Refuz la limită |

Condiții:

- testele se efectuează **exclusiv pe infrastructuri proprii sau autorizate**, cu **date fictive** și în **medii controlate** (AGL-REQ-015);
- conținutul cu prompt injection se folosește doar în medii experimentale izolate;
- **o restricție legitimă nu este automat un defect de accesibilitate** (AGL-REQ-009).

Sursele primare confirmă că operatorii tratează aceste riscuri ca reale: Gemini Computer Use returnează `safety_decision` cu `require_confirmation` și oferă detectare opțională de prompt injection (SRC-011); Claude Computer Use scanează capturile pentru prompt injection (SRC-008); OpenAI avertizează că aprobarea originii nu impune confirmarea fiecărei acțiuni (SRC-005). OWASP Top 10 for Agentic Applications 2026 (SRC-023) oferă o taxonomie externă de riscuri — ASI01 Agent Goal Hijack … ASI10 Rogue Agents — utilizabilă pentru proiectarea familiei EXP-04.

---

## 10. Observability & Traceability

### 10.1. Arhitectura de observabilitate

| # | Nivel | Ce conține | Cine îl controlează |
|---|---|---|---|
| 1 | Task execution | Definiția sarcinii, criteriile de acceptare, starea inițială, înregistrarea experiment runner | laboratorul |
| 2 | Agent evidence | Prompturi, răspunsuri, apeluri de instrumente expuse, confirmări ale utilizatorului | operatorul sau laboratorul (după mediu) |
| 3 | Browser evidence | Capturi, DOM, accessibility tree, cereri de rețea, trace-uri | laboratorul, dacă browserul este al lui |
| 4 | Server evidence | Server logs, API logs, evenimente WAF, analytics de bot | entitatea |
| 5 | Evidence correlation | Legarea nivelurilor 1–4 prin identificatori și cronologii | laboratorul |
| 6 | Ground truth | Starea finală reală, comparată cu rezultatul așteptat | entitatea / laboratorul |

**Surse potențiale de dovezi:** prompturi; răspunsuri; apeluri de instrumente expuse; capturi de ecran; DOM; accessibility tree; network requests; WAF events; server logs; API logs; stări inițiale și finale; confirmări ale utilizatorului; înregistrări ale experiment runner. Playwright Trace Viewer (SRC-024) și Cloudflare Bot Analytics (SRC-022 — date eșantionate, de regulă 1–10%, cu funcționalitate dependentă de plan) sunt exemple documentate pentru nivelurile 3 și 4.

### 10.2. Integrarea cu lanțul AVL-200

Principiul existent din AVL-200 se aplică neschimbat:

> **Raw Evidence → Indexed Evidence → Observation → Measurement → Interpretation**

Capturile, trace-urile și logurile sunt Raw Evidence; indexate (ID, rulare, condiție, hash) devin Indexed Evidence; constatarea „cererea X a primit răspunsul Y” este Observation; aplicarea unei reguli de măsurare produce Measurement; explicația cauzală este Interpretation și trebuie să separe cauzele demonstrate de cele presupuse (AGL-REQ-014). Regulile AVL-200 privind conversia PNG → WebP (AVL200-REQ-041), checksum-urile și conservarea se aplică și dovezilor viitoare din această direcție.

### 10.3. Reguli

- **Afirmația unui agent că a executat o acțiune nu constituie, singură, dovada executării** (AGL-REQ-008, H-06). Dovada este o stare verificabilă la nivelul 4 sau 6.
- Corelarea se face prin **identificatori și cronologii** (ID de rulare, marcaje temporale sincronizate, eventual antete sau parametri de corelare), în măsura în care infrastructura permite.
- **Datele sensibile, credențialele, cookie-urile de sesiune și informațiile personale nu se includ în dovezile publice.** Dovezile publice se redactează înainte de înghețare.

---

## 11. Testabilitatea tehnologiilor

### 11.1. Clasificare

| Clasă | Denumire | Înțeles |
|---|---|---|
| T-A | Directly testable | Laboratorul poate testa cu instrumente proprii, fără dependențe externe |
| T-B | Integration required | Necesită integrare (cheie API, harness, server propriu) |
| T-C | Externally dependent | Depinde de un produs, cont, regiune sau declanșator controlat de terți |
| T-D | Observational only | Poate fi doar observat pasiv (ex. în loguri), fără declanșare controlată |

**Statut: PROPOSED CLASSIFICATION**, dependentă de context, infrastructură și disponibilitatea produselor.

### 11.2. Matrice preliminară

| Tehnologie | Testabilitate estimată | Prioritate |
|---|---|---|
| HTTP & robots.txt | T-A | P0 |
| Playwright | T-A | P0 |
| Direct API Access | T-A/B | P0 |
| Cloudflare Observability | T-A/B | P0 |
| OpenAI Computer Use | T-B/C | P1 |
| Claude Browser Use | T-B | P1 |
| Claude Computer Use | T-B | P1 |
| Gemini Computer Use | T-B | P1 |
| Google-Agent autentic | T-C/D | P1 |
| ChatGPT-User autentic | T-C/D | P1 |
| Claude-User autentic | T-C/D | P1 |
| MCP | T-B | P2 |
| WebMCP | T-B/C | P2 |
| Perplexity agentic products | T-C | P2 |
| Microsoft Copilot Studio | T-B/C | P2 |
| A2A | T-B | P3 |
| ACP | T-B/C | P3 |
| UCP | T-B/C | P3 |
| AP2 | T-B/C | P3 |

Matricea **nu este un rezultat experimental**. Nu presupune disponibilitatea cheilor API, a abonamentelor sau a accesului regional. „Cloudflare Observability” este T-A/B doar dacă infrastructura testată folosește Cloudflare și laboratorul are acces la contul respectiv; funcționalitatea depinde de plan (SRC-022).

---

## 12. Familiile de experimente candidate

| ID | Familie | Obiect | Ipoteze legate | Mecanisme tipice |
|---|---|---|---|---|
| EXP-01 | Information Access | Accesul la resurse, recuperarea și interpretarea informației | H-01, H-09 | MEC-01…04 |
| EXP-02 | Interface Interaction | Interacțiuni cu meniuri, filtre, formulare și simulatoare | H-03, H-07, H-08 | MEC-05, MEC-06 |
| EXP-03 | Structured Tool Interaction | Interacțiunea vizuală comparată cu API, MCP sau WebMCP | H-02, H-04 | MEC-05…09 |
| EXP-04 | Security & Authorization | Identitate, permisiuni, restricții legitime, confirmări | H-05 | TRV-01…03, TRV-06 |
| EXP-05 | End-to-End Task Completion | Sarcini complete, cu mai multe etape și mecanisme | H-06, H-10 | combinații |
| EXP-06 | Agentic Transactions | Operațiuni comerciale delegate și autorizarea tranzacțiilor, în sandbox | H-06 | MEC-11, MEC-12 |

**Statut: PROPOSED CLASSIFICATION.** Sunt familii candidate, nu experimente executate. Ele vor fi derivate dintr-un Task Universe și instanțiate prin Task Set-uri înghețate, prin analogie cu Query Universe / Query Set (AVL-105). Măsurătorile longitudinale vor folosi convenția T0 / F1 … Fn (AVL-200 §7).

### 12.1. Intrările din LAB-32 pentru protocolul de măsurare

LAB-32 propune explicit un **Agentic Accessibility Measurement Protocol**, complementar AVL-203 și AVL-204. Elementele lui sunt preluate aici ca intrări candidate pentru Pasul 5, nu ca decizii.

**Corespondența dimensiunilor LAB-17 / LAB-32 cu familiile EXP:**

| Dimensiune (LAB-17, LAB-32 §10) | Tip | Familie EXP |
|---|---|---|
| Information Readiness | dimensiune | EXP-01 |
| Interaction Readiness | dimensiune | EXP-02, EXP-03 |
| Transaction Readiness | dimensiune | EXP-06 (și etapa finală din EXP-05) |
| Security & Authorization | transversală | EXP-04; TRV-01 … TRV-03, TRV-06 |
| Journey Completion | transversală | EXP-05 |

**Unitatea de măsurare (LAB-32 §11.1).** Sarcina, definită prin: entitatea evaluată; sistemul și instrumentul; obiectivul; datele de intrare; precondițiile; permisiunile; etapele așteptate; rezultatul acceptabil; data și configurația testului. Câmpurile se suprapun cu variabilele X–Y–Z–T–E din §1.1 și sunt candidatul natural pentru schema unei intrări din Task Set.

**Clasele de rezultat (LAB-32 §11.2):**

| Rezultat | Semnificație | Legătură |
|---|---|---|
| PASS | Criteriul definit a fost îndeplinit | AGL-REQ-007 |
| PARTIAL | Criteriul a fost îndeplinit incomplet | — |
| FAIL | Criteriul aplicabil nu a fost îndeplinit | — |
| EXPECTED RESTRICTION | Restricția observată corespunde comportamentului autorizat | AGL-REQ-009 |
| NOT APPLICABLE | Criteriul nu este relevant pentru sarcină | — |
| NOT TESTABLE | Evaluarea nu poate fi efectuată în condițiile disponibile | AGL-REQ-010; clasele T-C/T-D |
| NOT REACHED | Etapa nu a fost atinsă | AGL-REQ-020 |
| INDETERMINATE | Dovezile nu permit formularea unei concluzii | AGL-REQ-020 |

Pentru diagnosticul cauzelor, LAB-32 §10.4 separă: blocaj neintenționat, restricție legitimă, autorizare necesară, funcționalitate indisponibilă, limitare a agentului (H-07), comportament nedeterminat. Relația acestor clase cu taxonomia rezultatelor din AVL-202 §6 și cu stările diagnosticului din AVL-203 §12.1 / AVL-204 se stabilește în Pasul 5.

**Indicatorii propuși (LAB-32 §11.5):** Information Accuracy Rate, Interaction Success Rate, Task Completion Rate, Unintended Block Rate, Authorization Compliance Rate, Evidence Coverage. Toți sunt **PROPOSED CLASSIFICATION**: numitorii, criteriile de includere și regulile de agregare nu sunt definite. LAB-32 cere ca Evidence Coverage să fie raportat împreună cu rezultatele și **respinge, în această etapă, un scor universal de Agent Readiness**; documentul de față preia aceeași poziție.

**Testul simulat vs. agentul autentic (LAB-32 §11.4).** O cerere cu User-Agent `Google-Agent` trimisă de un instrument de audit descrie reacția infrastructurii la identitatea declarată (ID-1, §8.2), nu comportamentul față de un agent autentic. Cele două rezultate se clasifică separat (AGL-REQ-005, AGL-REQ-019).

**Experimentul candidat (LAB-32 §12).** delamatescu.ro (infrastructură editorială și de cercetare) și ichnometria.ro (infrastructură comercială și operațională) sunt propuse pentru clase diferite de sarcini, fără clasament comun, cu ciclul: ipoteze și criterii → T0 → execuție → dovezi → clasificare → cauze posibile → intervenție → repetare → comparație → publicare. Corespunde nivelului Level 2 din §14. Cele două ipoteze formulate acolo corespund lui H-01 și H-05 / H-08.

---

## 13. Agentic Testbed

**AI Visibility Lab — Agentic Testbed** desemnează un mediu experimental propriu, conceput pentru a izola variabilele tehnice și a evalua comportamentele agentice în condiții controlate.

**Module candidate:** Static HTML; Dynamic Content; Semantic Navigation; Form Labels; Multi-step Forms; Dynamic Pricing; Mock Booking; Authentication; Authorization; API Tools; MCP Tools; WebMCP Tools; Agent Security; Transaction Sandbox.

**Exemplu de experiment.** Două formulare identice vizual: unul cu asociere semantică explicită între etichete și câmpuri (`<label for>`), celălalt fără. Se poate investiga dacă diferența influențează agenții care lucrează prin DOM sau accessibility tree (ex. Browser Use, SRC-007), dar nu și pe cei care lucrează prin reprezentarea vizuală (ex. Computer Use, SRC-008, SRC-011) — o predicție derivată din H-03, netestată.

**Statut:** concept. Testbed-ul nu este construit; nu sunt create subdomenii și nu este modificată infrastructura DNS.

---

## 14. Arhitectura experimentală

| Nivel | Denumire | Infrastructură | Caracteristici |
|---|---|---|---|
| Level 1 | Controlled Research | Agentic Testbed | Variabile izolate, date fictive, rezultate de referință, teste negative, controale deterministe |
| Level 2 | Applied Research | delamatescu.ro și ichnometria.ro | Infrastructuri reale, sarcini informaționale și operaționale relevante |
| Level 3 | External Validation | Infrastructuri externe autorizate, inclusiv potențiali parteneri Ichnometria | Aplicabilitatea și generalizabilitatea rezultatelor |

Cele trei niveluri sunt complementare: rezultatele de la Level 1 nu se generalizează automat la Level 2 sau 3 (H-09, AGL-REQ-019). **Arhitectura nu este implementată.**

---

## 15. Candidate Research Requirements

Toate cerințele au statut **CANDIDATE**. Ele vor fi analizate în Pasul 5 (AVL Methodology Crosswalk) și **nu sunt introduse în documentele normative AVL**. Prefixul `AGL-REQ-` este local și nu urmează încă forma `{PREFIX}-REQ-NNN` a documentelor normative (ex. `AVL200-REQ-041`).

| ID | Cerință | Statut |
|---|---|---|
| AGL-REQ-001 | Metodologia trebuie să fie independentă de operator. | CANDIDATE |
| AGL-REQ-002 | Modelul AI trebuie identificat separat de produs. | CANDIDATE |
| AGL-REQ-003 | Mecanismul de interacțiune trebuie identificat separat de agent. | CANDIDATE |
| AGL-REQ-004 | Mediul de execuție trebuie documentat. | CANDIDATE |
| AGL-REQ-005 | Identitatea declarată trebuie diferențiată de identitatea verificată. | CANDIDATE |
| AGL-REQ-006 | Autentificarea și autorizarea trebuie evaluate separat. | CANDIDATE |
| AGL-REQ-007 | Criteriile de acceptare trebuie definite anterior execuției. | CANDIDATE |
| AGL-REQ-008 | Rezultatul declarat trebuie separat de rezultatul verificat. | CANDIDATE |
| AGL-REQ-009 | Restricțiile legitime nu trebuie clasificate automat drept eșecuri. | CANDIDATE |
| AGL-REQ-010 | Sarcinile netestabile trebuie documentate explicit. | CANDIDATE |
| AGL-REQ-011 | Modificările mediului experimental trebuie versionate. | CANDIDATE |
| AGL-REQ-012 | Dovezile trebuie colectate la nivelul agentului și infrastructurii, unde este posibil. | CANDIDATE |
| AGL-REQ-013 | Trebuie utilizate controale deterministe, unde sunt fezabile. | CANDIDATE |
| AGL-REQ-014 | Cauzele demonstrate trebuie separate de cauzele presupuse. | CANDIDATE |
| AGL-REQ-015 | Testele trebuie să respecte securitatea și autorizarea. | CANDIDATE |
| AGL-REQ-016 | Operațiunile cu efecte reale trebuie controlate și autorizate. | CANDIDATE |
| AGL-REQ-017 | Versiunile protocoalelor și capabilităților trebuie documentate. | CANDIDATE |
| AGL-REQ-018 | Accesibilitatea, recomandarea și performanța comercială trebuie diferențiate. | CANDIDATE |
| AGL-REQ-019 | Experimentele controlate trebuie diferențiate de observațiile din producție. | CANDIDATE |
| AGL-REQ-020 | Lipsa dovezilor nu trebuie interpretată automat ca absența capabilității. | CANDIDATE |

---

## 16. Research Hypotheses

Toate ipotezele au statut **UNTESTED**. Nu sunt afirmații demonstrate.

| ID | Ipoteză | Statut | Familie |
|---|---|---|---|
| H-01 | Accesibilitatea pentru crawlere nu garantează accesibilitatea operațională. | UNTESTED | EXP-01, EXP-02 |
| H-02 | Rezultatele aceleiași sarcini diferă între mecanismele de interacțiune. | UNTESTED | EXP-03 |
| H-03 | Structura semantică poate influența succesul interacțiunilor agentice. | UNTESTED | EXP-02 |
| H-04 | Instrumentele structurate pot reduce numărul interacțiunilor necesare anumitor sarcini. | UNTESTED | EXP-03 |
| H-05 | Autentificarea agentului poate reduce anumite blocaje fără eliminarea controalelor de securitate. | UNTESTED | EXP-04 |
| H-06 | Rezultatul declarat de agent poate diferi de rezultatul verificat. | UNTESTED | EXP-05, EXP-06 |
| H-07 | Unele eșecuri operaționale sunt cauzate de limitările agentului. | UNTESTED | EXP-02, EXP-05 |
| H-08 | Unele intervenții favorabile agenților pot îmbunătăți și experiența umană. | UNTESTED | EXP-02 |
| H-09 | Rezultatele obținute pe website-uri proprii nu se generalizează automat. | UNTESTED | Level 2 → Level 3 |
| H-10 | Capabilitățile documentate pot diferi de cele disponibile experimental. | UNTESTED | toate |

---

## 17. Technology Registry — specificație preliminară

Schema viitorului registru tehnologic. În această versiune, schema și exemplul rămân în acest document; fișierul `technology-registry.yaml` nu este creat.

| Câmp | Conținut |
|---|---|
| `technology_id` | Identificator local, ex. `TECH-GOOGLE-001` |
| `technology_name` | Denumirea tehnologiei |
| `operator` | Organizația care o exploatează |
| `mechanism_categories` | Lista MEC (§5.1) |
| `product` | Produsul, sau `undetermined` |
| `protocol_version` | Versiunea protocolului/instrumentului, ca în sursă |
| `capabilities` | Capabilități documentate |
| `availability` | Disponibilitate (regională, plan, statut preview/GA) |
| `execution_environment` | provider_managed / client_side / local / vm / container |
| `authentication` | Mecanisme de identitate (§8) |
| `authorization` | Model de autorizare (§8) |
| `observability` | Dovezi colectabile (§10) |
| `testability` | Clasa T-A…T-D (§11) |
| `research_priority` | P0…P3 |
| `primary_sources` | URL-uri primare (SRC-NNN) |
| `last_verified` | Data consultării efective a sursei; `null` până atunci |
| `evidence_status` | Categoria din §3 |
| `limitations` | Limitări cunoscute |
| `related_requirements` | AGL-REQ-NNN |

Exemplu:

```yaml
technology_id: TECH-GOOGLE-001
technology_name: Google-Agent
operator: Google

mechanism_categories:
  - MEC-04
  - MEC-05

product: undetermined

capabilities:
  - user_triggered_access
  - web_navigation
  - website_interaction

execution_environment:
  type: provider_managed

identity:
  user_agent: Google-Agent
  ip_verification: documented
  cryptographic_verification: experimental

authorization:
  model: context_dependent
  status: requires_investigation

testability:
  category: T-C/T-D
  controlled_trigger: unverified

research_priority: P1

evidence:
  status: primary_documentation
  experimentally_validated: false
  last_verified: null

primary_sources:
  - https://developers.google.com/crawling/docs/crawlers-fetchers/allow-google-agent

limitations:
  - product_mapping_not_confirmed
  - task_availability_not_confirmed
  - authentic_execution_not_yet_tested

related_requirements:
  - AGL-REQ-003
  - AGL-REQ-005
  - AGL-REQ-012
  - AGL-REQ-017
```

Note la exemplu:

- Valorile `ip_verification: documented` și `cryptographic_verification: experimental` sunt concordante cu SRC-001, consultată la 2026-11-29.
- Exemplul păstrează `last_verified: null` ca ilustrare a schemei. La crearea registrului, intrarea va primi `last_verified: 2026-11-29` (sau data unei reconsultări ulterioare), pentru că SRC-001 a fost consultată efectiv.
- Schema folosește în exemplu cheile `identity` și `evidence`, iar în lista de câmpuri `authentication` și `evidence_status`; armonizarea denumirilor se decide la crearea fișierului YAML (§21).

---

## 18. Relația cu metodologia existentă

Secțiune preliminară. Analiza formală **REUSE / EXTEND / ADAPT / NEW / NOT APPLICABLE** va constitui Pasul 5 (AVL Methodology Crosswalk). Identificatorii și versiunile de mai jos sunt cei din `src/content/lab/AVL/` la 2026-11-29.

### 18.1. Documente normative relevante

| Domeniu | Document | Versiune / statut | Relevanță preliminară |
|---|---|---|---|
| Principii, identitatea laboratorului, namespace-uri | AVL-001 — AI Visibility Lab Foundation | 1.6.0, Activ | Regulile de atribuire a identificatorilor; o eventuală familie Agentic Accessibility s-ar înregistra conform §17 |
| Principiile dovezilor | AVL-200 — Standardul de dovezi, măsurare și trasabilitate | 2.0.0, Activ | Lanțul Raw → Interpretation; T0/F1…Fn (§7); conservare, WebP, checksum-uri (§8–11); contaminare (§17.1) |
| Cadrul metodologic | AVL-202 — Cadrul metodologic AI Visibility Lab | 1.11.1, Activ | Ciclul metodologic (§2); query set (§4); intervenție (§8); așteptare și remăsurare (§9); comparație (§10); clasificarea afirmațiilor (§11); arhitectura documentelor și ordinea de lectură |
| Baseline | AVL-201 — Tabula Rasa F0 | 1.6.0 | Model pentru un baseline agentic T0 și pentru înghețarea seturilor |
| Verificarea tehnică | AVL-203 — Protocolul minim de verificare tehnică a unui site | 0.6.3, Draft pentru revizuire | TC-00…TC-08: HTTP, robots.txt (RFC 9309), sitemap, raw HTML, **TC-06 User-Agent Response Parity** — strat existent pentru EXP-01 și pentru mecanismele MEC-01…04 |
| Interpretarea rezultatelor | AVL-204 — Grila de interpretare a verificării tehnice | 0.3.3, Draft pentru revizuire | Model pentru viitoarea Agentic Accessibility Interpretation Grid |
| Descrierea entităților | AVL-205 — Fișa entității | 0.3.0, Draft pentru revizuire | Variabila E din întrebarea de cercetare; de extins eventual cu infrastructura operațională (API, MCP, formulare) |
| Query Universe / Query Set | AVL-105 — Glosar GEO/AEO și AI Visibility (în corpusul Nivel B, AVL-101…105) | 1.2.0 | Definițiile Query Universe / Query Set — analogia directă pentru Task Universe / Task Set |
| Măsurarea AI Visibility | AVL-104 — Cum se măsoară AI Visibility | 1.1.0 | Contextul de măsurare din care se desprinde dimensiunea operațională |
| Familie cu namespace propriu | AVL-MKT-001 — Market Scope & Eligibility Protocol | 1.0.0, Activ | Precedentul unei familii `AVL-MKT-*` și al separării protocol normativ / instanță (AVL-202 §14) |

### 18.2. Observații preliminare (nu decizii)

- AVL-202 stabilește că identificatorii AVL sunt permanenți și reflectă ordinea de înregistrare; de aceea documentul păstrează `methodology_id: unassigned` și identificatori de lucru locali (AGL-, MEC-, TRV-, EXP-, H-).
- Direcția Agentic Accessibility pare să reutilizeze lanțul de dovezi AVL-200 și să extindă AVL-203 (de la „poate fi citit” la „poate fi folosit”); dacă necesită o familie proprie de documente, după modelul `AVL-MKT-*`, este o întrebare pentru Pasul 5.
- Distincția instanță / normativ din AVL-202 §14 se aplică probabil și aici: Task Set-urile, rulările și registrele ar fi instanțe, nu documente AVL.

### 18.3. Articolele Lab de context

| ID registru | Articol | Versiune | Publicat |
|---|---|---|---|
| LAB-15 | De la web visibility la machine accessibility | 1.2.0 | 2026-09-30 |
| LAB-16 | Public nu mai înseamnă accesibil: de ce fiecare sistem AI vede un internet diferit | 1.1.0 | 2026-10-02 |
| LAB-17 | Site-ul nu dispare. Își schimbă clientul | 1.2.0 | 2026-10-02 |
| LAB-18 | De la menționare la tranzacție: ce înseamnă Agentic Visibility | 1.1.0 | 2026-10-02 |
| LAB-19 | Social media devine strat informațional pentru AI | 1.1.0 | 2026-10-02 |
| LAB-32 | Dincolo de robots.txt: ce ne spune Google-Agent despre următoarea etapă a internetului? | 1.0.0 | 2026-11-29 (§21, N-08) |

LAB-32 este articolul dedicat Google-Agent și accesibilității operaționale. Contribuțiile lui la acest document: §2 (termeni), §6.1 (cerințele SRC-001), §12.1 (protocolul de măsurare).

---

## 19. Limite

- Inventarul **nu este exhaustiv** (§6.7).
- Disponibilitatea produselor **poate varia regional** și în funcție de cont sau plan.
- Capabilitățile **se pot modifica**; inventarul descrie situația la 2026-11-29.
- Unele protocoale sunt **experimentale** sau în versiuni 0.x / draft (WebMCP, AP2, Web Bot Auth).
- Identitatea operatorului **nu identifică automat** produsul sau sarcina.
- Testabilitatea **depinde de infrastructura disponibilă**.
- Experimentele **nu au fost încă executate**.
- Cerințele și clasificările sunt **candidate**.
- Aplicabilitatea comercială **nu este validată**.
- Accesibilitatea operațională **nu demonstrează o relație cauzală** cu recomandările AI sau cu veniturile (AGL-REQ-018).
- Mai multe pagini sursă au fost citite doar parțial verbatim (§20); detaliile din porțiunile rezumate trebuie reconfirmate înainte de a fi folosite în documente normative.

---

## 20. Registrul surselor primare

Toate sursele au fost consultate la **2026-11-29**. „Statutul verificării”: **VERIFIED** — pagina a fost citită și susține afirmațiile indicate; **PARTIAL** — pagina a fost citită parțial verbatim (restul printr-un rezumat automat), afirmațiile din porțiunea rezumată rămân de reconfirmat; **REDIRECTED** — URL-ul redirecționează, conținutul a fost citit la destinație; **UNVERIFIED** — pagina nu a returnat conținut utilizabil.

| ID | Operator | Titlu | URL | Versiune / dată în sursă | Verificat | Statut | Afirmații susținute |
|---|---|---|---|---|---|---|---|
| SRC-001 | Google | Allow Google-Agent traffic | https://developers.google.com/crawling/docs/crawlers-fetchers/allow-google-agent | Last updated 2026-11-17 UTC | 2026-11-29 | VERIFIED | Definiția Google-Agent; verificare IP (`user-triggered-agents.json`); Web Bot Auth experimental (`agent.bot.goog`); permiterea în CDN/WAF/bot detection; acoperirea acțiunilor de după pagina principală (search, filtre, detaliu, coș, booking, XHR/GraphQL/`api.*`); CAPTCHA și provocări JS; niciun produs numit |
| SRC-002 | Google | List of Google user-triggered fetchers | https://developers.google.com/crawling/docs/crawlers-fetchers/google-user-triggered-fetchers | — | 2026-11-29 | VERIFIED | Lista fetcherelor; „generally ignore robots.txt rules”; IP + reverse DNS; „The user agent string can be spoofed” |
| SRC-003 | OpenAI | Overview of OpenAI Crawlers | https://developers.openai.com/api/docs/bots | — | 2026-11-29 | VERIFIED | GPTBot, OAI-SearchBot, ChatGPT-User (+ OAI-AdsBot); robots.txt; liste IP |
| SRC-004 | OpenAI | Computer use | https://developers.openai.com/api/docs/guides/tools-computer-use | — | 2026-11-29 | PARTIAL | Trei căi de implementare; aplicația controlează sesiunea; avertismente de siguranță |
| SRC-005 | OpenAI | Computer use (Agents API) | https://developers.openai.com/api/docs/guides/agents-api/tools/computer-use | antet `OpenAI-Beta: agents=v1` | 2026-11-29 | PARTIAL | Browser găzduit de OpenAI; aprobare per origine; aprobarea nu impune confirmarea acțiunilor |
| SRC-006 | Anthropic | Does Anthropic crawl data from the web, and how can site owners block the crawler? | https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler | „Updated over 3 weeks ago” (relativ) | 2026-11-29 | VERIFIED | ClaudeBot, Claude-User, Claude-SearchBot; robots.txt; Crawl-delay |
| SRC-007 | Anthropic | Browser use tool | https://platform.claude.com/docs/en/agents-and-tools/tool-use/browser-use-tool | `browser_toolset_20260801` | 2026-11-29 | PARTIAL | Interacțiune prin accessibility tree, elemente, formulare + capturi; client-side |
| SRC-008 | Anthropic | Computer use tool | https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool | `computer_toolset_20260801` | 2026-11-29 | PARTIAL | Capturi, coordonate, mouse/tastatură; client-side; clasificatori de prompt injection |
| SRC-009 | Microsoft | Bing Webmaster Tools - Help Documentation | https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0 | — | 2026-11-29 | **UNVERIFIED** | Niciuna — pagina a răspuns, dar conținutul (randat prin JavaScript) nu a putut fi citit |
| SRC-010 | Microsoft | Automate web and desktop apps with computer use - Microsoft Copilot Studio | https://learn.microsoft.com/microsoft-copilot-studio/computer-use | actualizat 2026-10-21 | 2026-11-29 | VERIFIED | Mașină Windows configurată de client; generative orchestration; Copilot Credits; statutul modelelor |
| SRC-011 | Google | Computer Use (Gemini API) | https://ai.google.dev/gemini-api/docs/generate-content/computer-use → https://aistudio.google.com/docs/computer-use?generate-content=true | — | 2026-11-29 | REDIRECTED + PARTIAL | Bucla captură → `function_call` → execuție client-side; trei medii; `safety_decision`; detectare opțională de prompt injection |
| SRC-012 | MCP | What is the Model Context Protocol (MCP)? | https://modelcontextprotocol.io/ | cale de documentație `2026-07-28` (neetichetată ca versiune) | 2026-11-29 | VERIFIED | Definiția MCP; clienți suportați |
| SRC-013 | W3C Web Machine Learning CG | WebMCP | https://webmachinelearning.github.io/webmcp/ | Draft Community Group Report, 24 November 2026 | 2026-11-29 | PARTIAL | Definiție; statut non-standard; editori; detaliile API din porțiunea rezumată |
| SRC-014 | Linux Foundation | Agent2Agent (A2A) Protocol | https://a2a-protocol.org/v1.0.0/ | v1.0.0 | 2026-11-29 | VERIFIED | Definiție; guvernanță Linux Foundation; complementaritate cu MCP |
| SRC-015 | — (nedeclarat) | Introduction \| Agentic Commerce Protocol | https://www.agenticcommerce.dev/docs | — | 2026-11-29 | VERIFIED | Definiția ACP; checkout programatic |
| SRC-016 | Google | Under the Hood: Universal Commerce Protocol (UCP) | https://developers.googleblog.com/under-the-hood-universal-commerce-protocol-ucp/ | publicat 2026-01-11 | 2026-11-29 | VERIFIED | Definiția UCP; parteneri; `/.well-known/ucp`; compatibilitate AP2, A2A, MCP |
| SRC-017 | google-agentic-commerce (GitHub) | AP2 specification | https://github.com/google-agentic-commerce/AP2/blob/main/docs/ap2/specification.md | v0.2 | 2026-11-29 | VERIFIED | Checkout Mandate, Payment Mandate; SD-JWT; roluri; moduri Human Present / Not Present |
| SRC-018 | IETF / RFC Editor | RFC 9421: HTTP Message Signatures | https://www.rfc-editor.org/rfc/rfc9421.html | februarie 2024, Standards Track | 2026-11-29 | PARTIAL | Semnături asupra componentelor mesajelor HTTP; câmpurile Signature / Signature-Input |
| SRC-019 | IETF / RFC Editor | RFC 9309: Robots Exclusion Protocol | https://www.rfc-editor.org/rfc/rfc9309.html | septembrie 2022, Standards Track | 2026-11-29 | VERIFIED | „These rules are not a form of access authorization”; reguli de caching și erori |
| SRC-020 | Cloudflare | Web Bot Auth | https://developers.cloudflare.com/bots/reference/bot-verification/web-bot-auth/ | modificat 2026-10-08 | 2026-11-29 | VERIFIED | Semnături RFC 9421; director de chei; drafturi IETF; Signature-Agent |
| SRC-021 | Cloudflare | Verified bots | https://developers.cloudflare.com/bots/concepts/bot/verified-bots/ | modificat 2026-11-12 | 2026-11-29 | VERIFIED | Criterii de verificare; distincția Direct / Intermediary din 1 iulie 2026 |
| SRC-022 | Cloudflare | Bot Analytics | https://developers.cloudflare.com/bots/bot-analytics/ | modificat 2026-08-03 | 2026-11-29 | VERIFIED | Date eșantionate; funcționalitate dependentă de plan |
| SRC-023 | OWASP Gen AI Security Project | Top 10 For Agentic Applications 2026 | https://genai.owasp.org/top-10-for-agentic-applications-2026/ | dată de lansare neafișată | 2026-11-29 | VERIFIED | Lista ASI01…ASI10 |
| SRC-024 | Microsoft (Playwright) | Trace viewer \| Playwright | https://playwright.dev/docs/trace-viewer | — | 2026-11-29 | VERIFIED | Conținutul unui trace: acțiuni, snapshot-uri DOM, capturi, consolă, rețea |
| SRC-025 | Perplexity | Perplexity Crawlers | https://docs.perplexity.ai/guides/bots | — | 2026-11-29 | VERIFIED | PerplexityBot, Perplexity-User; robots.txt; liste IP; niciun produs agentic numit |
| SRC-026 | Google | user-triggered-agents.json | https://developers.google.com/crawling/ipranges/user-triggered-agents.json | `creationTime` 2026-11-26T15:45:47 | 2026-11-29 | VERIFIED | Intervalele IP publicate pentru Google-Agent (20 de prefixe la data verificării) |
| SRC-027 | Google | Google-Agent HTTP Message Signatures Directory | https://agent.bot.goog/.well-known/http-message-signatures-directory | — | 2026-11-29 | VERIFIED | Director JWKS cu 5 chei Ed25519 pentru verificarea semnăturilor Web Bot Auth |
| SRC-028 | Search Engine Journal (sursă secundară) | Google Publishes Guidance For Google-Agent Crawler | https://www.searchenginejournal.com/google-publishes-guidance-for-google-agent-crawler/598526/ | publicat 2026-11-23, autor Roger Montti | 2026-11-29 | VERIFIED | Context jurnalistic; confirmă că documentația nu numește niciun produs Google; nu se folosește ca sursă pentru afirmații tehnice |

Nu au fost inventate versiuni sau date: acolo unde sursa nu afișează o versiune, câmpul este „—”. Sursele lipsă pentru Googlebot, Google-Extended, OpenAI Web Search / Function Calling, Anthropic Web Search / Web Fetch / Tool Use, Bing Search, Microsoft Connectors, Selenium, Puppeteer, Browser Use (open-source) și OAuth trebuie adăugate în versiunea următoare.

---

## 21. Neconcordanțe identificate

| # | Neconcordanță | Tratare în această versiune |
|---|---|---|
| N-01 | În v0.1.0, articolul dedicat Google-Agent lipsea din repository. | **Rezolvată în v0.2.0:** articolul a fost furnizat de autor și integrat ca LAB-32 (`src/content/lab/articles/32.dincolo-de-robots-txt-ce-ne-spune-google-agent.md`). |
| N-08 | Textul LAB-32 indica „Publicat: 24 noiembrie 2026”, dar articolul nu exista pe site; conform regulii proiectului, data publicării este ora commitului și a push-ului. | În LAB-32: `date_created` 2026-11-24, `date_published` 2026-11-29T12:27:00+02:00 (ora commitului); rândul din cronologia articolului a devenit „Redactarea propunerii… (acest articol)”. |
| N-02 | SRC-011 (`ai.google.dev/...`) redirecționează permanent (301) către `aistudio.google.com/docs/computer-use`. | URL-ul original păstrat, destinația notată; de actualizat în registru. |
| N-03 | SRC-009 (Bing) nu a putut fi citită automat. | Marcată UNVERIFIED; Bingbot rămâne UNVERIFIED. |
| N-04 | AP2 v0.2 definește *Checkout Mandate* și *Payment Mandate*; descrieri anterioare din ecosistem folosesc alte denumiri (ex. Intent / Cart Mandate). | Documentul folosește terminologia din SRC-017. |
| N-05 | Atribuirea ACP unor organizații (LAB-18 îl prezintă în contextul OpenAI) nu este confirmată de SRC-015, care nu numește organizațiile responsabile. | Organizațiile marcate UNVERIFIED. |
| N-06 | Acronimul „ACP” desemnează două protocoale diferite: Agentic Commerce Protocol (SRC-015) și IBM Agent Communication Protocol, încorporat în A2A (SRC-014). | Explicitat în §7.3; în acest document „ACP” = Agentic Commerce Protocol. |
| N-09 | În v0.2.0, §7.7 afirma că diferențele observate între modalități „pot fi atribuite mecanismului” dacă logica de calcul și datele de intrare sunt comune, iar rezultatul calculat ar fi „ground truth” (semnalat în AGL-CROSSWALK §21.1, AGL-RISK-01, și în AGL-FRAMEWORK §4.1, OBS-06). | **Rezolvată în v0.2.1:** formularea din §7.7 a fost corectată și aliniată cu AGL-FRAMEWORK §20.2. Ipotezele, cerințele candidate și experimentele candidate nu s-au schimbat. |
| N-07 | Schema registrului tehnologic (§17) listează `authentication` și `evidence_status`, iar exemplul folosește `identity` și `evidence.status`. | Păstrate ambele ca în specificația taskului; armonizare la crearea YAML. |

---

## 22. Istoricul versiunilor

| Versiune | Dată | Statut | Modificări |
|---|---|---|---|
| 0.1.0 | 29 noiembrie 2026 | research-draft | Prima consolidare documentară a inventarului ecosistemului agentic și a direcțiilor candidate de cercetare: arhitectura conceptuală (6 componente), taxonomia MEC-01…12 și TRV-01…06, inventarul a cinci operatori și al infrastructurilor independente, șase protocoale, axele ID/AUTH, observabilitate, testabilitate T-A…T-D, familiile EXP-01…06, conceptul Agentic Testbed, AGL-REQ-001…020 (CANDIDATE), H-01…10 (UNTESTED), schema Technology Registry, relația preliminară cu AVL, registrul surselor SRC-001…025 verificat la 2026-11-29. |
| 0.2.0 | 29 noiembrie 2026 | research-draft | Integrarea LAB-32 (Google-Agent și accesibilitatea operațională): termenii Operational / Informational Accessibility și Agent Experience (§2); cerințele SRC-001 privind CDN/WAF, acoperirea traseului și CAPTCHA, cu data „Last updated 2026-11-17 UTC” (§6.1); §12.1 nou — dimensiunile Readiness, unitatea de măsurare, cele opt clase de rezultat, indicatorii propuși, testul simulat vs. agentul autentic, experimentul candidat; LAB-32 în §18.3; SRC-026…028 adăugate; N-01 rezolvată, N-08 adăugată. |
| 0.2.1 | 30 noiembrie 2026 | research-draft | Corecție de formulare (patch, problema P-03 din raportul de progres): §7.7 nu mai afirmă că logica de calcul și datele de intrare comune permit atribuirea diferențelor mecanismului; precizează variabilele care trebuie controlate, faptul că o valoare calculată de aceeași logică nu este automat referință independentă și că atribuirea cauzală cere un design experimental adecvat; aliniere cu AGL-FRAMEWORK §20.2; N-09 adăugată în §21. Fără modificări ale ipotezelor, cerințelor candidate, experimentelor sau surselor. Sursele **nu** au fost reverificate (data ultimei verificări rămâne 2026-11-29). |

| Dată | Semnificație |
|---|---|
| 2026-11-29 | Data de referință a cercetării |
| 2026-11-29 | Data creării efective a documentului |
| 2026-11-29 | Data ultimei verificări a surselor (§20) |
| 2026-11-30 | Versiunea 0.2.1 (corecția §7.7) |
