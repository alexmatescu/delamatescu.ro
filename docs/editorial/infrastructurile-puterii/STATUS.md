# Infrastructurile puterii — STATUS

Raportul de stadiu al seriei. Este primul fișier citit la orice invocare a agentului `infrastructurile-puterii`. Se actualizează la finalul fiecărei sesiuni (în orice mod) și la orice schimbare de status, decizie sau configurație. Stadiul de mai jos se rescrie ca să reflecte realitatea. Jurnalul doar crește, cu cea mai recentă intrare sus.

**Ultima actualizare:** 2026-12-11 · sesiunea principală · audit editorial E1 încheiat (`NEEDS_REVISION`)

---

## 1. Stadiul curent

Seria e inițializată. Episodul 1 e redactat integral (v0.9.0) și verificat intern. Episoadele 2–5 nu au început.

| Episod | Cercetare | Registru afirmații | Draft | Verificare factuală | Audit logic | Audit editorial | Material reutilizabil | Ultima actualizare | Următoarea acțiune |
|---|---|---|---|---|---|---|---|---|---|
| E1 Infrastructura | DONE | DONE (62 de rânduri) | DONE · v0.9.0 · `READY_FOR_EDITORIAL_REVIEW` | DONE | DONE | DONE · `NEEDS_REVISION` (audit în context separat, `audit-editorial.md`) | DONE (9 RC, 16 IN) | 2026-12-11 | `mod RESUME`: revizia E1 după `audit-editorial.md` |
| E2 Economia | — | — | — | — | — | — | — | — | după aprobarea E1 (sau la cerere explicită) |
| E3 Comunicația | — | — | — | — | — | — | — | — | după E2 |
| E4 Reprezentarea | — | — | — | — | — | — | — | — | după E3 |
| E5 Autoritatea și acțiunea | — | — | — | — | — | — | — | — | după E4 |

Legendă: `—` nu a început · `IN_PROGRESS` · `DONE` · `NEEDS_REVISION` · `BLOCKED`. Statusul final al draftului folosește valorile din `qa.md` (`DRAFT`, `NEEDS_REVISION`, `READY_FOR_EDITORIAL_REVIEW`).

**Probleme deschise pentru E1:**
- Auditul editorial în context separat: `NEEDS_REVISION` (2 critice, 5 majore). Vezi `episod-01-yam-infrastructura/audit-editorial.md`.
- Lungimea: ~3.230 de cuvinte de proză, peste intervalul orientativ de 2.400–3.000. Tăieturile candidate sunt în `qa.md`, secțiunea 8.
- Imagini: nimic produs sau verificat pentru drepturi (`imagini.md`). Blochează publicarea, nu revizia.
- Dependența de o singură sinteză (Vér 2016) pentru 15 trimiteri. La fact-check-ul final se recomandă confruntarea a 3–4 afirmații cu Allsen sau Morgan direct.
- Surse inaccesibile: Encyclopaedia Iranica, Britannica, *Comparativ*, Minetti/*Nature* (vezi registrul surselor, secțiunea E).

**Fișiere existente** (toate în `docs/editorial/infrastructurile-puterii/`, neurmărite în Git):

| Fișier | Stare |
|---|---|
| `STATUS.md` | Acest fișier |
| `MASTER-SERIE.md` | Creat (INIT) |
| `MATRICE-ANTI-REPETITII.md` | Creat; secțiunea C completată pentru E1 |
| `surse/registru-surse.md` | Creat; S-001…S-034 + încercările eșuate |
| `episod-01-yam-infrastructura/plan.md` | Creat (inclusiv X.E) |
| `episod-01-yam-infrastructura/claims.csv` | Creat; 62 de rânduri, 19 coloane (schema din brief + câmpurile de stabilitate) |
| `episod-01-yam-infrastructura/draft.md` | v0.9.0, frontmatter §0.3, `date_published: null` |
| `episod-01-yam-infrastructura/qa.md` | `READY_FOR_EDITORIAL_REVIEW` |
| `episod-01-yam-infrastructura/imagini.md` | Specificații; nicio imagine |
| `episod-01-yam-infrastructura/change-log.md` | v0.9.0 |
| `REUTILIZARE-CARTE.md`, `IDEI-NEUTILIZATE.md` | Create; **ignorate de Git** (verificat cu `git status --ignored`) |

## 2. Configurare

- **Agentul** are obiectiv principal cele 5 articole Lab. Obiectivul secundar e conservarea cercetării reutilizabile pentru cartea „AI sau n-ai”, fără redactarea capitolelor și fără modificarea manuscrisului.
- **Proiecte separate:** ebook-ul AI Visibility și CRANDIT nu se ating.
- **Moduri operaționale:** AUDIT, INIT, RESUME, EPISODE, SERIES_REVIEW, RESEARCH_ONLY. Fără mod specificat, agentul alege între INIT și RESUME după inspecție.
- **Git:**
  - `REUTILIZARE-CARTE.md` și `IDEI-NEUTILIZATE.md` sunt în `.gitignore`. Se comit doar la cererea explicită a lui Alex, cu `git add -f`; o cerere generală de commit nu le include.
  - Restul dosarului nu e ignorat, iar repo-ul e public. Nimic nu a fost adăugat în Git sau comis.
- **Publicarea** se face numai prin `publica-articol-lab`, după aprobarea autorului. Fără commit, push sau deploy din agent.

## 3. Decizii care așteaptă autorul

- **Manuscrisul „AI sau n-ai”:** Alex revine cu el. Până atunci niciun element nu poate primi statusul `USED_IN_BOOK`. Nu blochează seria.
- **E1, aprobare editorială:** după auditul în context separat (lansat 2026-12-11).
- **E1, lungime:** regula nouă numără doar proza, cu toleranță de ~10% (până la ~3.300 de cuvinte pentru E1). Draftul (~3.230) intră în toleranță; auditul poate propune totuși tăieturi.
- **Subiecte noi în matrice** (secțiunea B din `MATRICE-ANTI-REPETITII.md`): proprietarii propuși au fost acceptați de Alex odată cu propunerile agentului; se consideră confirmați.

**Decizii luate de Alex pe 2026-12-11** (aprobarea propunerilor agentului):
- `seoTitle` E1: „De la rețeaua Yam la agenții AI: infrastructura puterii”.
- `subtitle` = „Infrastructurile puterii, episodul {n} din 5”, afișat, ca semnal de serie.
- Fără secțiunea „Continuă explorarea” în corp: legături în text și `related_articles` (doar publicate). **E1 trebuie ajustat** la revizia de după audit.
- Fraza-răspuns îngroșată la începutul H2 devine opțională în serie.
- Blogul „Anatomia declinului” Ep. 3 a fost revizuit (vezi jurnalul).

## 4. Următorul pas recomandat

Înregistrat în `docs/BACKLOG.md` ca **BL-016** (amânat la cererea autorului, 2026-12-11).

1. Auditul editorial e încheiat: `episod-01-yam-infrastructura/audit-editorial.md`.
2. `mod RESUME`: revizia E1 după audit și după deciziile de format (scoaterea „Continuă explorarea”, `seoTitle`), apoi `qa.md` actualizat.
3. Alex aprobă E1 → `publica-articol-lab`. Abia apoi, la cerere: `mod EPISODE 2`.

---

## Jurnal de activitate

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
