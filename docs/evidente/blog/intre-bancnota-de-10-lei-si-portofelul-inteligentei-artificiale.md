# Registru de evidențe — „Între bancnota de 10 lei și portofelul inteligenței artificiale”

Document intern de control editorial. **Nu se publică pe site** și nu e citit de generatorul registrului de conținut (`scripts/build-content-registry.mjs` nu scanează `docs/evidente/`).

| Câmp | Valoare |
|---|---|
| Articol | `/blog/intre-bancnota-de-10-lei-si-portofelul-inteligentei-artificiale` |
| Sursă canonică | `src/content/blog/intre-bancnota-de-10-lei-si-portofelul-inteligentei-artificiale.md` |
| Fișier publicat | `src/data/blog-content/intre-bancnota-de-10-lei-si-portofelul-inteligentei-artificiale.ts` |
| Draft de pornire | `docs/drafts/outdated/intre-bancnota-de-10-lei-si-portofelul-inteligentei-artificiale.md` (v0.1.0, anexa internă EVD-001…023 inclusă) |
| Data verificării | 2026-12-08 (Europe/Bucharest) |
| Verificat de | Claude Code, la cererea lui Alex Matescu |
| Stare | VERIFICAT — toate afirmațiile factuale publicate au verdict `confirmed`; nicio afirmație `unavailable` sau `rejected` nu a rămas în text |

## 1. Metodă

1. Fiecare URL a fost descărcat cu `curl` (User-Agent de browser), pe 2026-12-08. Răspunsul brut a fost păstrat și i s-a calculat SHA-256.
2. Pasajul care susține afirmația a fost căutat în textul extras din răspuns. Valorile numerice au fost comparate cu sursa: unitate, populație, perioadă, perimetru.
3. Pentru Eurostat, valorile au fost citite și din API-ul oficial de diseminare (JSON), nu doar din textul paginii.
4. Unde sursa citată în draft nu susținea exact afirmația, sursa a fost înlocuită cu una oficială care o susține (SRC-03) sau afirmația a fost reformulată (EVD-017, EVD-022).

**Arhiva brută** (locală, neurmărită în git, pentru că repo-ul e public și paginile terților nu se redistribuie):
`evidence/work/blog/intre-bancnota-de-10-lei-si-portofelul-inteligentei-artificiale/2026-12-08/`, cu `SHA256SUMS`. Verificare: `cd` în folder și `shasum -a 256 -c SHA256SUMS`.

Verdicte: `confirmed` (sursa susține exact afirmația așa cum e publicată) · `partial` (susține doar o parte; textul a fost ajustat) · `rejected` (nu o susține) · `unavailable` (sursa nu a putut fi accesată).

## 2. Surse

Nr. ref. = numărul notei din articolul public.

| SRC | Ref. | Sursă | URL final verificat | Localizator | Fișier arhivă | SHA-256 |
|---|---|---|---|---|---|---|
| SRC-01 | 1 | OpenAI, *Joint statement from OpenAI and Anthropic on recent advances in cryptography*, 5 dec. 2026 | https://openai.com/index/joint-statement-recent-advances-cryptography/ | paragrafele 1–2 | `SRC-01_openai-anthropic-joint-statement.html` | `28d480c92dad836ad1ac885c45add8716e22ae19bda2cba957fcbc80023e309e` |
| SRC-02 | 2 | Google Cloud Blog, *Powering AI commerce with the new Agent Payments Protocol (AP2)*, 16 sept. 2025 | https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol | antet + paragraful 1 | `SRC-02_google-cloud-ap2.html` | `a377ce8a7c73cfe993a014612d62f0750bced7aae88f50782e2d55d730b1afb2` |
| SRC-03 | 3 | Comisia Europeană, *European Digital Identity* (pagină revizuită 26 iun. 2026) | https://commission.europa.eu/topics/digital-economy-and-society/european-digital-identity_en | secțiunea introductivă | `SRC-03_ec-european-digital-identity.html` | `23e2acd14ad4d2f4f04acde1bf8f94cc49cc43730c2379ca5ca9cbf8110ee906` |
| SRC-03b | — | Comisia Europeană, *European Digital Identity (EUDI) Regulation* (sursa [3] din draft, înlocuită) | https://digital-strategy.ec.europa.eu/en/policies/eudi-regulation | — | `SRC-03b_ec-eudi-regulation-policy.html` | `6074b09d6fe688b33a1765d28e5c84da2f227a3d52375651a87aa1320b4f800c` |
| SRC-04 | 4 | AGERPRES, sondaj FinZoom pentru CEC Bank, 2 sept. 2026 | https://agerpres.ro/economic/2026/09/02/peste-jumatate-dintre-romani-folosesc-serviciile-bancare-online-iar-54-cunosc-ropay-sondaj--1589903 | paragrafele 3 și ultimul | `SRC-04_agerpres-finzoom-cec.html` | `31811fa4470200f88318ba48e9d66150efd7d1cfeca30c20214a4e7482980aba` |
| SRC-05 | 5 | Comisia Europeană, *Romania's 2026 Digital Decade Country Report* | https://digital-strategy.ec.europa.eu/en/factpages/romanias-2026-digital-decade-country-report | rezumatul de deschidere | `SRC-05_ec-desi-2026-romania.html` | `3b778dcfb046150fad1f2764f99ba35c971de5d83788543a0102a8c1e0a4c688` |
| SRC-06 | 6 | Eurostat, *Skills for the digital age* (date extrase ian. 2026) | https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Skills_for_the_digital_age | Highlights + comentariul la Figura 1 | `SRC-06_eurostat-skills-digital-age.html` | `607e0ffbd6b26f46d31bbbc8a43fab2a18e738df4df8d4217c90b4f072eb690a` |
| SRC-06b | 6 | Eurostat API, `isoc_sk_dskl_i21` (actualizat 2026-04-17), RO și EU27_2020, 2025, `IND_TOTAL`, `I_DSK2_BAB`, `PC_IND` | https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/isoc_sk_dskl_i21 | valori: EU27_2020 = 60,4; RO = 31,84 | `SRC-06b_eurostat-isoc_sk_dskl_i21.json` | `201986bbbaf2babdd2b5b76894214b7550f96e6d07a3e6ae213b864f9582d0e6` |
| SRC-07 | 7 | Eurostat, *20% of EU enterprises use AI technologies*, 11 dec. 2025 | https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20251211-2 | paragrafele 1–2 | `SRC-07_eurostat-ai-enterprises.html` | `a13e0aad99930f3ecfa697f3f32fa3ef6f10349ee574e9ce7b975c2b044722da` |
| SRC-07b | 7 | Eurostat API, `isoc_eb_ai` (actualizat 2026-06-15), RO și EU27_2020, 2025, `GE10`, `E_AI_TANY`, `PC_ENT`; NACE: toate activitățile fără agricultură, minerit și sectorul financiar | https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/isoc_eb_ai | valori: EU27_2020 = 19,95; RO = 5,21 | `SRC-07b_eurostat-isoc_eb_ai.json` | `1904271389512df9b45aeae9d2a7a88c2eba37827c6752ae57279c50334e7b5b` |
| SRC-08 | 8 | Van Deursen și Helsper (2015), *The Third-Level Digital Divide*, Communication and Information Technologies Annual, Emerald, pp. 29–52 — înregistrarea din LSE Research Online | https://researchonline.lse.ac.uk/id/eprint/65143 (DOI-ul https://doi.org/10.1108/S2050-206020150000010002 redirecționează la Emerald, care răspunde 403 la cereri automate) | Abstract: Methodology, Findings | `SRC-08_lse-van-deursen-helsper-2015.html` | `cd06d153825c8848b968c26a58c98c9477488db5107fc5fa16e5c5bd7c8fb80d` |
| SRC-09 | 9 | BCE, SPACE 2024 | https://www.ecb.europa.eu/stats/ecb_surveys/space/html/ecb.space2024~19d46f0f17.en.html | rezumat + secțiunea despre POS (Chart 4) | `SRC-09_ecb-space-2024.html` | `17f92658bc3bc52353d7a5acdc5f04a8223e9e01fb186d85022944512e97122c` |
| SRC-10 | 10 | BCE, SPACE 2026, publicat 25 nov. 2026 (`article:published_time`) | https://www.ecb.europa.eu/stats/ecb_surveys/space/html/ecb.space2026.en.html | rezumat; secțiunea POS (Chart 5); Chart 4 | `SRC-10_ecb-space-2026.html` | `cbcc63248f6673ecf318597dba150faf7ec61b7e77a37a2e5533508facb65c35` |
| SRC-11 | 11 | Zamora-Pérez, Marini, Honkkila, *Is there a digital divide in payments?*, Buletinul economic BCE 2/2024 | https://www.ecb.europa.eu/press/economic-bulletin/articles/2024/html/ecb.ebart202402_02~d821c613a7.en.html | secțiunea 2 | `SRC-11_ecb-eb-2024-02-digital-divide-payments.html` | `eb1077f8cfd516353db844b6d2c0ab183882c33eb9aae75643d759088091f595` |
| SRC-12 | 12 | AGERPRES, DNSC, 14 aug. 2026 | https://agerpres.ro/economic/2026/08/14/dnsc-incidentele-de-compromitere-a-conturilor-au-crescut-cu-353-in-2025-phishing-ul-a-avansat-cu-70---1584987 | paragrafele 1–3 | `SRC-12_agerpres-dnsc-2025.html` | `8e29f6bd405c3fb0ae0882528e11c170eeaf6f787e0f715f8ae71f2727fdc5de` |
| SRC-12b | 12 | DNSC, *Raport anual de activitate 2025* (TLP:CLEAR, aprobat prin HCSAT nr. 117/07.08.2026), 62 p. | copie găzduită de terți: https://startupcafe.ro/wp-content/uploads/2026/08/dnsc-raport-anual-2025.pdf — dnsc.ro a răspuns 403 la toate cererile automate | §2.2.1, pp. 7–8, Figura 1 | `SRC-12b_dnsc-raport-anual-2025.pdf` | `db2c19ba0209e60974d8b86180ad56fb837fddf17fed184cdbd2ba2fd1a70bba` |
| SRC-13 | 13 | AGERPRES, BEC — rezultate finale tur 1, 26 nov. 2024 | https://agerpres.ro/2024/11/26/prezidentiale2024-bec---rezultate-finale-dupa-centralizarea-proceselor-verbale-de-la-toate-sectiile---1393580 | lista candidaților | `SRC-13_agerpres-bec-2024-tur1.html` | `b57ee96dbc7f3331fa6a3e1192bb527ead97dc756fa67ac2164c65739276a045` |
| SRC-14 | 14 | Curtea Constituțională, comunicat 6 dec. 2024 | https://www.ccr.ro/comunicat-de-presa-6-decembrie-2024/ | punctul 1 | `SRC-14_ccr-comunicat-2024-12-06.html` | `d44fcf75ade66215b33de82ff9d98f1cc0649c5c0a196228347e93ff525c29d0` |
| SRC-15 | 15 | AGERPRES, AEP — rezultate finale tur 1, 5 mai 2025 | https://agerpres.ro/politic/2025/05/05/prezidentiale2025-aep---rezultate-finale-george-simion---40-96-nicusor-dan---20-99--1445869 | paragraful 1 | `SRC-15_agerpres-aep-2025-tur1.html` | `6b60883567b61d74fef90a3d7358229dab4f424ecd0281a922d1b176d22879bd` |
| SRC-16 | 16 | Digi24, BEC — rezultate finale tur 2, 20 mai 2025 | https://www.digi24.ro/alegeri-prezidentiale-2025/rezultate-finale-ale-alegerilor-prezidentiale-de-la-bec-nicusor-dan-a-obtinut-6-168-642-de-voturi-george-simion-5-339-053-3249419 | paragrafele 1–2 | `SRC-16_digi24-bec-2025-tur2.html` | `584f162400fe9b14853561da48f1fd5c3279a37adba019ad6dd08ace5178c7e0` |
| SRC-17 | 17 | Comisia Europeană, comunicat de presă, 17 dec. 2024 | https://digital-strategy.ec.europa.eu/en/news/commission-opens-formal-proceedings-against-tiktok-election-risks-under-digital-services-act | paragraful 1 | `SRC-17_ec-tiktok-dsa-2024-12-17.html` | `1a9a3971cb4afc23dbbedf4a332bf892ab291454b756117be408855aa31068a0` |

## 3. Afirmații

ID-urile EVD-001…023 sunt cele din anexa draftului; EVD-024…030 acoperă secțiunea nouă „Trecutul ca alternativă la un viitor incert” și completările.

| ID | Afirmație (formularea publicată) | Secțiune | SRC | Pasaj din sursă | Verdict | Observații |
|---|---|---|---|---|---|---|
| EVD-001 | Declarație comună OpenAI–Anthropic, 5 decembrie 2026 | Două lumi | SRC-01 | „OpenAI December 5, 2026 … Joint statement from OpenAI and Anthropic on recent advances in cryptography” | confirmed | — |
| EVD-002 | Cercetătorii au descoperit, separat, slăbiciuni în o parte din criptografia care protejează internetul; nu reprezintă o amenințare imediată pentru public | Două lumi | SRC-01 | „researchers at OpenAI and Anthropic separately found weaknesses in some of the cryptography that protects the internet … they aren't an immediate threat to the public” | confirmed | Draftul spunea „sisteme criptografice utilizate în prezent”; am adăugat precizarea „nu reprezintă o amenințare imediată”, ca să nu sugereze o compromitere generalizată |
| EVD-003 | Susțin apelul autorităților americane de a accelera tranziția post-cuantică | Două lumi | SRC-01 | „We strongly support the government's call to speed up the move to post-quantum cryptography” | confirmed | Draftul atribuia companiilor inițiativa; sursa arată că e un apel al guvernului SUA, susținut de ele |
| EVD-004 | Google a prezentat AP2 în septembrie 2025, protocol deschis pentru plăți inițiate de agenți AI | Două lumi | SRC-02 | „September 16, 2025 … Google announced the Agent Payments Protocol (AP2), an open protocol” | confirmed | Protocol anunțat, nu adoptare generalizată |
| EVD-005 | Statele membre vor pune portofelele de identitate digitală la dispoziția tuturor cetățenilor, rezidenților și companiilor până la sfârșitul anului 2026 | Două lumi | SRC-03 | „Member States will make wallets available to every citizen, resident and business by the end of 2026.” | confirmed | Sursa din draft (SRC-03b) nu conține termenul 2026 → **înlocuită** cu SRC-03. Nu confirmă lansarea în România |
| EVD-006 | Aproximativ un sfert dintre respondenți folosesc exclusiv numerar în magazinele fizice | România… | SRC-04 | „Aproximativ un sfert dintre respondenți recurg exclusiv la numerar” | confirmed | Valoare aproximativă și în sursă |
| EVD-007 | 39,36% folosesc atât numerarul, cât și cardul sau telefonul | România… | SRC-04 | „În magazinele fizice, 39,36% dintre români folosesc atât numerarul, cât și cardul sau telefonul” | confirmed | AGERPRES scrie „dintre români”; articolul păstrează „dintre respondenți” (corect metodologic) |
| EVD-008 | Sondaj online, circa 1.200 de respondenți, reprezentativ pentru utilizatorii de internet; peste 80% urban, 58% studii superioare | România… | SRC-04 | „realizat online … pe un eșantion de circa 1.200 de respondenți din toată țara, reprezentativ pentru utilizatorii de internet … peste 80% locuiesc în mediul urban, iar 58% au studii superioare sau postuniversitare” | confirmed | Compoziția eșantionului a fost **adăugată în corp**, ca limită de reprezentativitate |
| EVD-009 | România este unul dintre liderii UE la infrastructura de conectivitate fixă; raportul menționează nivelul scăzut al competențelor digitale de bază | Avem acces… | SRC-05 | „Romania is one of the leaders in terms of fixed connectivity infrastructure … However, low basic digital skills …” | confirmed | Formularea „bine dezvoltată” din draft a fost aliniată la sursă |
| EVD-010 | 32% dintre persoanele de 16–74 de ani din România au competențe digitale cel puțin de bază, 2025 | Avem acces… | SRC-06, SRC-06b | „the lowest proportions … were recorded in Romania (32%)”; API: RO = 31,84 | confirmed | Rotunjire 31,84 → 32 |
| EVD-011 | 60% la nivelul UE, aceeași populație și perioadă | Avem acces… | SRC-06, SRC-06b | „In 2025, 60% of EU citizens aged 16-74 had at least basic digital skills”; API: EU27_2020 = 60,4 | confirmed | — |
| EVD-012 | 5,2% dintre întreprinderile din România cu cel puțin 10 angajați utilizau AI, 2025 | Avem acces… | SRC-07, SRC-07b | „At the other end were Romania (5.2%)”; API: RO = 5,21 | confirmed | Perimetru NACE: fără agricultură, minerit și sectorul financiar („sectoarele acoperite de anchetă”) |
| EVD-013 | 20% la nivelul UE | Avem acces… | SRC-07, SRC-07b | „In 2025, 20.0% of EU enterprises with 10 or more employees used artificial intelligence (AI) technologies”; API: 19,95 | confirmed | — |
| EVD-014 | Internetul rămâne mai avantajos pentru cei cu statut social mai ridicat, nu prin intensitatea utilizării, ci prin ce obțin; eșantion reprezentativ din Țările de Jos | Avem acces… | SRC-08 | „the internet remains more beneficial for those with higher social status, not in terms of how extensively they use the technology but in what they achieve as a result of this use for several important domains”; „a representative sample of the Dutch population” | confirmed | Am adăugat populația studiului (Țările de Jos), ca să nu fie extrapolat |
| EVD-015 | Zona euro, 2024: numerarul = 52% din numărul plăților la POS | Digitalizăm banii… | SRC-09 | „Cash … was used in 52% (59%) of transactions” | confirmed | — |
| EVD-016 | Zona euro, 2024: numerarul = 39% din valoarea plăților la POS | Digitalizăm banii… | SRC-09 | „In terms of value … Cash had a share of 39% (42%).” | confirmed | Același perimetru ca EVD-015 |
| EVD-017 | Studiul publicat în noiembrie 2026 arată că numerarul continuă să domine plățile sub 20 de euro | Digitalizăm banii… | SRC-10 | „cash still dominates payments under €20” | confirmed (după corecție) | **Draftul spunea „decembrie 2026”**; data publicării este 25 nov. 2026 → corectat. Nuanță: pe intervalul 10–20 €, cardurile (46%) depășesc numerarul (44%); afirmația publicată reia formularea de sinteză a BCE |
| EVD-018 | Numerarul rămâne persistent într-un segment larg al populației, în ciuda adoptării instrumentelor digitale | Numerarul nu este… | SRC-11 | „cash use remaining persistent among a broad spectrum of the population despite increasing digital adoption” | confirmed | Nu echivalează cu excluziunea digitală |
| EVD-019 | 4.975 incidente de phishing în 2025 | Securitatea… | SRC-12, SRC-12b | DNSC p. 7: „a crescut de la 2.917 (32,95% din total) în 2024 la 4.975 (36,09% din total) în 2025” | confirmed | Raportul original găsit și verificat |
| EVD-020 | +70,6% phishing, de la 2.917 | Securitatea… | SRC-12, SRC-12b | DNSC p. 7: „Phishing (+70,60%)” | confirmed | Baza 2024 adăugată în tabel |
| EVD-021 | 1.125 incidente de compromitere a conturilor în 2025 | Securitatea… | SRC-12, SRC-12b | DNSC p. 8: „de la 248 (2,80% din total) în 2024 la 1.125 (8,16% din total) în 2025” | confirmed | Incidente raportate către DNSC, nu persoane |
| EVD-022 | +353% compromitere conturi; DNSC enumeră AI printre factorii creșterii phishingului, fără să cuantifice contribuția | Securitatea… | SRC-12, SRC-12b | DNSC p. 7: „Utilizarea pe scară largă a mecanismelor de inteligență artificială precum și a pregătirii atacurilor cu ajutorul AI” | partial → reformulat | Draftul spunea „Nu putem atribui automat această creștere inteligenței artificiale”. Formularea ignora faptul că DNSC numește chiar AI printre factori. Textul publicat spune acum ce enumeră DNSC și că raportul nu cuantifică ponderea fiecărui factor |
| EVD-023 | Descrierea AI Visibility Lab și a direcției Agentic Accessibility | Afaceri | repo | `/lab` (hub-ul Lab); LAB-32 `/lab/articole/dincolo-de-robots-txt-ce-ne-spune-google-agent` introduce Agentic Accessibility Measurement Protocol; `docs/agentic-accessibility/` | confirmed | Ambele linkuri sunt în `public/sitemap.xml` |
| EVD-024 | Zona euro, 2026: la POS, cardurile (45%) au depășit pentru prima dată numerarul (44%) după numărul plăților | Digitalizăm banii… | SRC-10 | „For the first time, cards were used more often than cash at the point of sale (POS) and accounted for 45% of POS transactions in 2026 as compared with 44% for cash” | confirmed | Adăugat ca să nu prezentăm date 2024 drept cele mai recente |
| EVD-025 | Zona euro, 2026: numerarul = 35% din numărul și 25% din valoarea tuturor plăților zilnice | Digitalizăm banii… | SRC-10 | „Cash was used in 35% of transactions”; „The share of cash payments decreased from 68% to 35% in terms of number and from 48% to 25% in terms of value” | confirmed | Perimetru diferit de EVD-015/016 (toate plățile zilnice, nu doar POS); semnalat în legenda tabelului |
| EVD-026 | Georgescu, tur 1, 24 nov. 2024: 2.120.401 voturi (22,94%) | Trecutul… | SRC-13 | „Călin Georgescu (independent) - 2.120.401 voturi valabil exprimate, reprezentând 22,94%” | confirmed | — |
| EVD-027 | CCR a anulat întregul proces electoral pe 6 dec. 2024 | Trecutul… | SRC-14 | „anulează întregul proces electoral cu privire la alegerea Președintelui României” | confirmed | — |
| EVD-028 | Simion, tur 1, 2025: 3.862.761 voturi (40,96%) | Trecutul… | SRC-15 | „George Simion, candidatul AUR, a obținut 3.862.761 voturi (40,96%)” | confirmed | — |
| EVD-029 | Simion, tur 2, 2025: 5.339.053 voturi (46,4%), tur câștigat de Nicușor Dan | Trecutul… | SRC-16 | „Nicuşor Dan a obţinut 6.168.642 de voturi … George Simion - 5.339.053 … Nicușor Dan a câștigat … 53,6% … Simion … 46,4%” | confirmed | Susține formularea „alegerile politice ale câtorva milioane de oameni” |
| EVD-030 | CE a deschis în dec. 2024 o procedură formală împotriva TikTok privind riscurile pentru integritatea alegerilor, în contextul scrutinului din România | Trecutul… | SRC-17 | „The Commission opened formal proceedings against TikTok … obligation to properly assess and mitigate systemic risks linked to election integrity, notably in the context of the recent Romanian presidential elections on 24 November” | confirmed | Ancoră factuală pentru observația despre platformele digitale; deschiderea procedurii nu prejudecă rezultatul ei, iar articolul nu afirmă o concluzie |

## 4. Calcule

| ID | Calcul | Rezultat | Proveniență | Verificare |
|---|---|---|---|---|
| CALC-001 | ~25% + 39,36% | ~64% | EVD-006, EVD-007 | Categoriile „exclusiv numerar” și „numerar și card/telefon” se exclud prin definiție; rezultatul e aproximativ, pentru că ~25% e aproximativ în sursă. Notă: suma tuturor categoriilor din sursă (39,36 + 30 + ~25 + >6) depășește ușor 100%, deci categoria „doar cod QR” se suprapune probabil cu „doar card/telefon”; nu afectează CALC-001 |
| CALC-002 | 50.000 × 10 lei | 500.000 lei | SIM-001 | corect |
| CALC-003 | 500.000 + 500.000 | 1.000.000 lei | SIM-001 | corect |
| CALC-004 | 500.000 / 1.000.000 × 100 | 50% | SIM-001 | corect |
| CALC-005 | 1 / 50.001 × 100 | 0,0019998% ≈ 0,002% | SIM-001 | corect |
| CALC-006 | 50.000 / 50.001 × 100 | 99,998% | SIM-001 | corect |
| CALC-007 | 1.125 / 248 − 1 | +353,6% | EVD-021 | concordă cu +353% din sursă |
| CALC-008 | 4.975 / 2.917 − 1 | +70,55% | EVD-019 | concordă cu +70,60% din sursă (rotunjire) |

## 5. Ipoteze, definiții, simulări, opinii

Marcate explicit în textul public; niciuna nu e prezentată drept fapt.

| ID | Conținut | Marcaj în articol | Stare |
|---|---|---|---|
| HYP-001 | Valoarea plăților digitale ar putea fi concentrată într-un segment restrâns al populației României | „**Ipoteză propusă de autor:**” + „Nu dispunem … de date suficient de detaliate pentru a confirma sau infirma” | Ipoteză economică nevalidată |
| HYP-002 | Delegarea către agenți AI ar putea fi o dimensiune suplimentară a decalajului digital | legenda tabelului de dimensiuni: „propunere exploratorie a autorului” | Ipoteză conceptuală nevalidată; candidată pentru cercetarea Agentic Accessibility, fără direcție nouă |
| HYP-003 | Diferențele de acces la tehnologii agentice ar putea genera decalaje noi | „Este posibil ca …” | Ipoteză prospectivă |
| HYP-004 | Consistența și verificabilitatea identității digitale ar putea reduce erorile de identificare ale agenților AI | „**Ipoteză de cercetare pentru AI Visibility Lab:**” + „necesită validare experimentală” | Ipoteză AVL; candidată pentru cercetarea existentă (Fișa entității / Agentic Accessibility) |
| DEF-001 | *Agentic Divide* — definiție de lucru | „**Definiție de lucru propusă:**” + „Nu susțin că termenul este nou” | Definiție exploratorie, fără revendicare de originalitate |
| SIM-001 | Apartamentul de 500.000 lei vs. 50.000 × 10 lei | „**Exercițiu de imaginație — exemplu ipotetic, nu date statistice reale:**” | Exemplu matematic |
| SIM-002 | Cinci clienți ai unei afaceri din Sibiu | „**Scenariu ipotetic:**” + „Personaje fictive” | Scenariu fictiv |
| OPN-001…005 | Opiniile din anexa draftului (digitalizarea capitalului vs. a societății; libertatea de alegere; educația digitală; afacerile și consumatorul prezentului; distribuția beneficiilor) | „Din perspectiva mea”, „Cred”, „**Perspectivă personală:**” | Opinii |
| OPN-006 | Reflecția despre trecut ca referință pentru viitor, identitate și alegerile din 2024–2025 | „*Notă personală și reflecție sociopolitică.*” + „Aceasta este o reflecție personală, nu o concluzie sociologică demonstrată și nici o încercare de a asocia preferința pentru numerar cu o anumită opțiune electorală.” | Opinie; faptele electorale din secțiune sunt EVD-026…030 |

## 6. Modificări față de draftul v0.1.0

1. [3] înlocuită: pagina de politică EUDI nu conține termenul „sfârșitul lui 2026”; pagina Comisiei *European Digital Identity* îl conține (EVD-005).
2. SPACE 2026: data publicării corectată din „decembrie” în „noiembrie 2026”; datele 2024 au fost completate cu datele 2026 (EVD-017, EVD-024, EVD-025).
3. DNSC: formularea despre AI reformulată conform raportului (EVD-022); bazele 2024 adăugate; precizarea „incidente raportate către DNSC”.
4. OpenAI/Anthropic: „nu reprezintă o amenințare imediată pentru public” și „apelul autorităților americane” (EVD-002, EVD-003).
5. FinZoom: compoziția eșantionului mutată în corp (EVD-008).
6. Van Deursen și Helsper: populația studiului precizată (EVD-014).
7. [11] nu mai e citată drept „literatură academică”; e prezentată ca analiză instituțională a BCE.
8. DESI: formularea aliniată la sursă (EVD-009).
9. Secțiunea nouă „Trecutul ca alternativă la un viitor incert”, cu ancore factuale EVD-026…030 și sursele [13]–[17].
10. Linkuri interne: `/lab` și LAB-32 (EVD-023).
11. Trei grafice SVG (Eurostat, BCE, DNSC), cu aceleași valori ca tabelele, `<title>`/`<desc>` și tabelul de date păstrat.

## 7. Neconformități și limite rămase

- **DNSC, sursa oficială**: `dnsc.ro` a răspuns 403 la cererile automate. Raportul a fost verificat pe o copie găzduită de terți (startupcafe.ro), cu antetul „TLP:CLEAR … aprobat prin HCSAT nr. 117/07.08.2026” și cifre identice cu AGERPRES. Articolul citează public AGERPRES; copia terță nu e legată public. De confirmat manual, în browser, URL-ul oficial de pe dnsc.ro, dacă se dorește legat.
- **DOI [8]**: Emerald răspunde 403 la cereri automate; metadatele (autori, an, pagini, DOI) și abstractul au fost verificate pe LSE Research Online. Seria apare ca vol. 10 la Emerald și vol. 9 în repozitoriul Twente; articolul nu menționează volumul.
- **SPACE 2026, valoarea la POS**: textul raportului dă ponderea cardurilor după valoare la POS (51%), dar nu și pe cea a numerarului; nu am citit valoarea din grafic și nu am publicat-o.
- **„Numerarul domină plățile sub 20 €”**: formularea de sinteză a BCE; în detaliu, pe intervalul 10–20 €, cardurile depășesc ușor numerarul. Textul public reia sinteza; nuanța e consemnată aici.
- **Imaginea**: proveniența (fotografie / ilustrație generată) nu e declarată în draft; alt text-ul o descrie neutru ca „ilustrație”. Nu s-a adăugat credit.
