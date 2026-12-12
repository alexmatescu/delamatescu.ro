# Infrastructurile puterii — STATUS

Raportul de stadiu al seriei. Este primul fișier citit la orice invocare a agentului `infrastructurile-puterii`. Se actualizează la finalul fiecărei sesiuni (în orice mod) și la orice schimbare de status, decizie sau configurație. Stadiul de mai jos se rescrie ca să reflecte realitatea. Jurnalul doar crește, cu cea mai recentă intrare sus.

**Ultima actualizare:** 2026-12-11 · agentul `infrastructurile-puterii` · RESUME · E1 v0.9.1 predat pentru o nouă evaluare editorială

---

## 1. Stadiul curent

Seria e inițializată. Episodul 1 a fost revizuit după auditul editorial independent și e la **v0.9.1**. Episoadele 2–5 nu au început.

**E1, trei stări separate:**
- **Draftul:** v0.9.1, `Draft`, `date_published: null`, nepublicat.
- **QA intern:** `READY_FOR_EDITORIAL_REVIEW`. P1–P16 au fost tratate, iar cele trei verificări au fost reluate (`qa.md`).
- **Verdictul editorial curent:** `NEEDS_REVISION`, dat pentru **v0.9.0** (`audit-editorial.md`, păstrat neschimbat). **v0.9.1 nu a fost încă reevaluată.**
- **Aprobarea autorului:** nu există.

| Episod | Cercetare | Registru afirmații | Draft | Verificare factuală | Audit logic | Audit editorial | Material reutilizabil | Ultima actualizare | Următoarea acțiune |
|---|---|---|---|---|---|---|---|---|---|
| E1 Infrastructura | DONE (+3 surse noi la RESUME) | DONE (72 de rânduri) | DONE · v0.9.1 | DONE (reluată la RESUME) | DONE (reluat) | v0.9.0: `NEEDS_REVISION`; v0.9.1: neevaluată | v0.9.0 (9 RC, 16 IN); neactualizat pentru v0.9.1 | 2026-12-11 | audit editorial nou, în context separat, pe v0.9.1 |
| E2 Economia | — | — | — | — | — | — | — | — | după aprobarea E1 (sau la cerere explicită) |
| E3 Comunicația | — | — | — | — | — | — | — | — | după E2 |
| E4 Reprezentarea | — | — | — | — | — | — | — | — | după E3 |
| E5 Autoritatea și acțiunea | — | — | — | — | — | — | — | — | după E4 |

Legendă: `—` nu a început · `IN_PROGRESS` · `DONE` · `NEEDS_REVISION` · `BLOCKED`. Statusul final al draftului folosește valorile din `qa.md` (`DRAFT`, `NEEDS_REVISION`, `READY_FOR_EDITORIAL_REVIEW`).

**Probleme deschise pentru E1:**
- Evaluarea editorială a v0.9.1 lipsește (agentul nu își poate audita propria revizie în context separat).
- Lungimea: **2.916** cuvinte de proză, în intervalul brief-ului (2.400–3.000), ~0,5% peste ținta RESUME (2.700–2.900). S6 e cea mai lungă secțiune (698).
- Imagini: nimic produs sau verificat pentru drepturi. Specificațiile 3a/3b sunt actualizate (`imagini.md`). Blochează publicarea, nu revizia.
- Vér 2016: 11 din 46 de trimiteri (24%; 33% pe partea istorică, la pragul regulii). Pasajul lui Rubrouck rămâne cunoscut doar prin Vér/Painter. Minetti e cunoscut doar prin două rezumate (Vér, ORF).
- Surse inaccesibile: Encyclopaedia Iranica (nici prin Internet Archive), Britannica, *Comparativ*, Minetti/*Nature*, Allsen, Morgan (*The Mongols*). Juvaini/Boyle neconsultat (accesul legal la copiile online e nesigur).

**Fișiere** (în `docs/editorial/infrastructurile-puterii/`). Versiunea v0.9.0 a fost comisă și împinsă în 55cea5b. Modificările v0.9.1 sunt **necomise**.

| Fișier | Stare |
|---|---|
| `STATUS.md` | Acest fișier |
| `MASTER-SERIE.md` | Actualizat pentru v0.9.1 |
| `MATRICE-ANTI-REPETITII.md` | Secțiunile B, C, D actualizate pentru v0.9.1 (consumat vs. neconsumat) |
| `surse/registru-surse.md` | S-001…S-037 + încercările eșuate |
| `episod-01-yam-infrastructura/plan.md` | v0.9.1 |
| `episod-01-yam-infrastructura/claims.csv` | 72 de rânduri, 19 coloane (C-E1-068…077 noi; rândurile eliminate păstrate cu decizia) |
| `episod-01-yam-infrastructura/draft.md` | v0.9.1, frontmatter §0.3, `date_published: null` |
| `episod-01-yam-infrastructura/qa.md` | v0.9.1, cu stările separate |
| `episod-01-yam-infrastructura/imagini.md` | Specificații actualizate; nicio imagine |
| `episod-01-yam-infrastructura/change-log.md` | v0.9.1 (P1–P16) peste v0.9.0 |
| `episod-01-yam-infrastructura/audit-editorial.md` | Auditul pe v0.9.0, **neschimbat** |
| `REUTILIZARE-CARTE.md`, `IDEI-NEUTILIZATE.md` | Ignorate de Git; neatinse în sesiunea RESUME |

## 2. Configurare

- **Agentul** are obiectiv principal cele 5 articole Lab. Obiectivul secundar e conservarea cercetării reutilizabile pentru cartea „AI sau n-ai”, fără redactarea capitolelor și fără modificarea manuscrisului.
- **Proiecte separate:** ebook-ul AI Visibility și CRANDIT nu se ating.
- **Moduri operaționale:** AUDIT, INIT, RESUME, EPISODE, SERIES_REVIEW, RESEARCH_ONLY. Fără mod specificat, agentul alege între INIT și RESUME după inspecție.
- **Git** (verificat 2026-12-11):
  - `REUTILIZARE-CARTE.md` și `IDEI-NEUTILIZATE.md` sunt în `.gitignore`. Se comit doar la cererea explicită a lui Alex, cu `git add -f`; o cerere generală de commit nu le include.
  - Restul dosarului nu e ignorat, iar repo-ul e public. Seria (cu `audit-editorial.md`) a fost comisă în **55cea5b**, iar revizia blogului în **520a118**. Amândouă sunt împinse (`main` = `origin/main`). Revizia v0.9.1 nu e comisă: agentul nu face `git add`, commit sau push.
- **Publicarea** se face numai prin `publica-articol-lab`, după aprobarea autorului. Fără commit, push sau deploy din agent.

## 3. Decizii care așteaptă autorul

- **E1, evaluare editorială nouă** pe v0.9.1 (în context separat), apoi aprobarea.
- **Titlul blogului „Anatomia declinului” Ep. 3:** corpul a fost revizuit, dar titlul și subtitlul spun încă „…imperiul sfâșiat după Kublai Han”. E o neconcordanță reziduală cu corpul și cu E1. Decizia e a autorului.
- **`seoTitle` E1:** decizia aprobată („De la rețeaua Yam la agenții AI: infrastructura puterii”) e aplicată în `qa.md` §12. Auditul a semnalat că varianta schimbă ideea titlului, iar Faza 4 a skill-ului cere un titlu scurtat. Dacă skill-ul o respinge la publicare, decizia revine autorului.
- **Lungimea E1:** 2.916 cuvinte. Fie acceptată, fie se taie ~20–100 de cuvinte din S6 la auditul următor.
- **Material de carte:** `REUTILIZARE-CARTE.md` și `IDEI-NEUTILIZATE.md` nu au fost atinse (constrângerea sesiunii). Unele trimiteri la claim_id-uri (C-E1-038, 052, 053) pot fi învechite. Se actualizează la cerere.
- **Exemplu contemporan propus (doar notă editorială, nu în articol):** procesul real de documentare al acestui episod (un agent care caută, citește, transformă și propune, cu un audit independent care a găsit o comparație întoarsă) ar putea ilustra amplificarea capacității și a erorilor. Nu e folosit în text. Ar cere aprobarea autorului și o descriere documentată, fără experiențe autobiografice inventate.
- **Imaginile** (după aprobarea textului).
- **Manuscrisul „AI sau n-ai”:** Alex revine cu el. Până atunci niciun element nu poate primi statusul `USED_IN_BOOK`. Nu blochează seria.

**Decizii luate de Alex pe 2026-12-11** (aprobarea propunerilor agentului):
- `seoTitle` E1: „De la rețeaua Yam la agenții AI: infrastructura puterii”.
- `subtitle` = „Infrastructurile puterii, episodul {n} din 5”, afișat, ca semnal de serie.
- Fără secțiunea „Continuă explorarea” în corp: legături în text și `related_articles` (doar publicate). **Aplicat în E1 v0.9.1.**
- Fraza-răspuns îngroșată la începutul H2 devine opțională în serie. **Aplicat:** în E1 doar S4 și S6.
- Blogul „Anatomia declinului” Ep. 3 a fost revizuit (vezi jurnalul).
- Subiectele noi din matrice (secțiunea B) se consideră confirmate.

## 4. Următorul pas recomandat

Înregistrat în `docs/BACKLOG.md` ca **BL-016**.

1. Audit editorial în context separat pe **v0.9.1** (agent critic independent), cu `audit-editorial.md` (v0.9.0) și `change-log.md` v0.9.1 ca intrare. Rezultatul se scrie într-un fișier nou, fără rescrierea auditului inițial.
2. Dacă e nevoie, o revizie scurtă (`mod RESUME`).
3. Alex aprobă E1 → `publica-articol-lab` (cu fact-check-ul live final al C-E1-040…042 și CEDAR). Abia apoi, la cerere: `mod EPISODE 2`.

---

## Jurnal de activitate

### 2026-12-11 · agentul `infrastructurile-puterii` · RESUME (E1 v0.9.0 → v0.9.1)

- **Mod:** RESUME, la cererea lui Alex, numai pentru E1. Agentul nu era disponibil ca tip de subagent în sesiune, așa că definiția lui a fost urmată direct în sesiunea principală.
- **Citite integral:** STATUS, MASTER, MATRICE, `audit-editorial.md`, draftul, claims, QA, jurnalul de modificări, registrul surselor.
- **Git verificat:** 55cea5b (seria + audit) și 520a118 (blogul), împinse. Afirmațiile vechi din acest fișier („neurmărite”, „nimic comis”) au fost corectate în stadiu; intrările de jurnal de mai jos au rămas cum au fost scrise.
- **P1–P16:** toate tratate (detaliile în `change-log.md` v0.9.1).
  - P1: blogul local și cel publicat verificate ca identice și revizuite; E1 nu îl mai corectează.
  - P2: Vér p. 45 citit direct. Carpini și Rubrouck foloseau rețeaua; comparația a fost refăcută ca trepte de prioritate pe aceeași rețea.
- **Surse noi consultate direct:** Xenofon, *Ciropedia* 8.6.17–18; Carpini, trad. Rockhill 1900 (pp. 8, 18); rezumatul ORF despre Minetti; fișa PubMed. **Recitite:** Vér pp. 20–21 și 44–50; Polo II.26 integral; MCP 2026-07-28 (URL versionat).
- **Discrepanță găsită:** Vér îl redă pe Morgan cu 200–300 de mile pentru Polo; textul lui Polo spune 200–250.
- **Draft:**
  - deschidere nouă („Cât de repede poate alerga un cal?”);
  - formula corectată (durata = mers + predări; viteza = distanță ÷ durată);
  - S6: întâi cele patru operații și amplificarea, apoi terminologia;
  - scos: materialul E2/E5, AWS, Sagalassos, populația, „Continuă explorarea”, rezumatul îngroșat.
  - Lungime: 3.086 → 2.916. Note: 16 → 17. Vér: 29% → 24%.
- **Actualizate:** draftul, claims (72 de rânduri), QA, jurnalul de modificări, planul, MASTER, MATRICE, registrul surselor, `imagini.md`, acest fișier. **Neatinse:** `audit-editorial.md`, materialul de carte, `.ts`, sitemap, registrul de conținut, alte episoade.
- **Necomis:** toate modificările v0.9.1. Fără `git add`, commit sau push.
- **Oprit** după predarea v0.9.1, conform cererii. E2 nu a început; nicio imagine finală generată.

### 2026-12-11 · sesiunea principală · oprire, backlog, commit

- La cererea lui Alex, lucrul se oprește după audit. Continuarea (revizia E1 în `mod RESUME`, decizia `seoTitle`, aprobarea, publicarea, apoi E2) e în **BL-016**.
- Tot ce s-a făcut azi a fost comis și împins pe `main`, mai puțin fișierele de carte (ignorate de Git).

### 2026-12-11 · audit editorial E1 în context separat (agent critic independent)

- **Verdict:** `NEEDS_REVISION` (nu `BLOCKED`). În eșantion nu s-a găsit nicio cifră sau citat inventat.
- **Critice:**
  - trimiterea la blog e depășită după revizia de azi (C-E1-053, C-E1-067, `MASTER-SERIE.md` §7, `qa.md` §9);
  - comparația Carpini/Rubrouck întoarce argumentul (amândoi foloseau stațiile; Carpini mergea mai repede decât traficul obișnuit).
- **Majore:**
  - „Continuă explorarea” încă în text;
  - material E2 (cine plătea, cotele, citatul Polo „nu-l costă nimic”) și E5 (paiza, abuzuri, Möngke 1251) folosit în E1;
  - rezumatul îngroșat dinaintea scenei și frazele îngroșate la toate H2;
  - paragraful AWS de tăiat.
- **Metadate:** `seoTitle` contrapropus „De la Yam la agenții AI: cum infrastructura extinde puterea” (59 de caractere); `description` de scurtat (262 → ~140 de caractere).
- **Lungime:** ~3.080 de cuvinte de proză (nu ~3.230); după tăieturi, ~2.560–2.670.
- **Vér:** ~29% din note, ~41% pe partea istorică.
- **Criterii XV:** PASS 3, 4, 5, 6, 8, 11, 13; NEEDS_REVISION 1, 2, 7, 9, 10, 12.

### 2026-12-11 · sesiunea principală · decizii, blog, audit editorial

- **Decizii:** Alex a aprobat propunerile și îmbunătățirile raportate de agent la INIT (vezi secțiunea 3).
- **Agent actualizat:**
  - decizii de format în §0 (`subtitle`, fără „Continuă explorarea”, fraza îngroșată opțională, `seoTitle`), plus build `N/A` pentru drafturi;
  - lungimea se numără doar ca proză, cu toleranță de ~10%;
  - `EXTRA POTENTIAL` comasat în `IDEI-NEUTILIZATE.md` (ID-uri `IN-E{n}-{NN}`);
  - regula de diversitate a surselor (cel mult ~1/3 dintr-o singură sinteză);
  - regula pentru versiunile textelor (Polo/Ramusio) și traduceri;
  - nota despre instrucțiunile pentru agenți din documentațiile tehnice.
- **Blog „Anatomia declinului” Ep. 3** (`src/data/blogger-posts.json`), corecții istorice pe baza IN-E1-15 / C-E1-067:
  - „imperiu terestru contiguu”;
  - „declin inevitabil” → fragmentare începută în anii marilor succese;
  - *Pax Mongolica* ca stabilitate relativă;
  - Drumul Mătăsii „mai sigur” pe rutele mongole, comerț pe distanțe lungi;
  - Kublai: războiul cu Ariq Böke (1260–1264), autoritatea nerecunoscută deplin de Hoarda de Aur și Chagatai, conflictul cu Kaidu, unitate tot mai nominală;
  - hanatele „de fapt” separate, nu „după” Kublai; comparația Ginghis/Kublai nuanțată; „sedentary” → „sedentar”.
  - `dateModified: 2026-12-11`; sitemap sincronizat (`lastmod` 2026-12-11); registrul de conținut regenerat.
- **Audit editorial E1 în context separat:** lansat (agent critic independent, fără modificări în draft).
- **Necomis:** agentul, `.gitignore`, blogul, sitemap-ul, registrul, dosarul seriei.

### 2026-12-11 · agentul `infrastructurile-puterii` · INIT

- **Mod ales:** INIT. Dosarul conținea doar `STATUS.md`, fără master, matrice, registre sau drafturi.
- **Audit:** skill-ul `publica-articol-lab` (§0.3, §0.4, §6.1, §6.5, Faza 7), `src/content/lab/articles/` (33 de articole), blogul mongol (local = live), LAB-15, LAB-18, LAB-24 (model de stil), lista headingurilor LAB-01, 10, 14, 16, 22 și registrul de conținut (fără coliziuni pentru slug).
- **Realizat:**
  - documentele centrale și registrele;
  - cercetarea E1: 22 de surse înregistrate (plus 7 încercări eșuate), 16 note în articol;
  - registrul afirmațiilor (62 de rânduri);
  - planul, cu perspectiva umană;
  - draftul E1 integral (v0.9.0);
  - cele trei verificări (factuală, logică, editorială proprie);
  - QA, specificațiile vizuale, jurnalul de modificări;
  - materialul pentru carte (9 RC) și ideile neutilizate (16).
- **Descoperiri care schimbă formulări din brief sau din sursa de inspirație:** reforma lui Ögödei a pornit de la povara mesagerilor asupra populației; cifrele Adevărul (33 mil. km², 1235, 1.000 de soldați, 20 de mesageri) au fost eliminate sau corectate; Augustus a ales un mesager „care poate fi întrebat”; Marco Polo: caii „nu-l costă nimic pe împărat”.
- **Rămas incomplet:** auditul editorial în context separat; imaginile; fact-check-ul live final (la publicare).
- **Necomis:** tot dosarul. Fișierele de carte sunt ignorate de Git.
- **Fișiere din afara dosarului:** niciunul modificat.

### 2026-12-11 · sesiunea principală · actualizarea agentului

- **Audit:** agentul fusese doar configurat (commit 77813b6), fără nicio rulare și fără materiale. Brief-ul inițial (`docs/drafts/infrastructurile-puterii-agent.md`) nu mai există și nu a fost urmărit în Git.
- **Agent extins:**
  - obiectiv secundar pentru carte; delimitarea cărții, ebook-ului și CRANDIT; reguli de independență editorială;
  - formularea despre delegare și răspundere corectată (III, X.B);
  - perspectiva umană (X.E);
  - câmpurile de volatilitate în registrul afirmațiilor (X.D);
  - `REUTILIZARE-CARTE.md` și `IDEI-NEUTILIZATE.md` (XIV);
  - moduri operaționale (XVI);
  - criteriul de acceptare 13.
- **Păstrate neschimbate:** titlurile, ordinea și structura celor 5 episoade, teza, matricea anti-repetiție, verificarea factuală, restricțiile de publicare și Git.
- **Decizia lui Alex:** materialul de carte e în `.gitignore` și se comite doar la cererea lui explicită.
- **Creat acest `STATUS.md`.** Statusul operațional s-a mutat aici din `MASTER-SERIE.md`, ca să nu existe două surse.
- **Necomis:** agentul, `.gitignore` și acest fișier.
