# Infrastructurile puterii — STATUS

Raportul de stadiu al seriei. Este primul fișier citit la orice invocare a agentului `infrastructurile-puterii`. Se actualizează la finalul fiecărei sesiuni (în orice mod) și la orice schimbare de status, decizie sau configurație. Stadiul de mai jos se rescrie ca să reflecte realitatea. Jurnalul doar crește, cu cea mai recentă intrare sus.

**Ultima actualizare:** 2026-12-31 · sesiunea principală · observațiile autorului după lectura E2 și E3 aplicate (E2 v0.9.4, E3 v0.9.5), necomise. Versiunile din tabelul și textul de mai jos descriu starea din 2026-12-13.

---

## Verificare factuală live, 2027-01-02 (după publicare)

Două corecturi, E1 și E2 la 1.1.0 (cu „Istoricul versiunilor”): Rubrouck schimba caii de două-trei ori pe zi doar *uneori*; documentul uigur are șase mâini, fără „cel puțin”. După descărcarea celor trei PDF-uri (de Rachewiltz, LBNL 2025, Urton 2005), E1, E3 și E4 sunt reverificate integral (`last_reviewed` 2027-01-02), fără alte corecturi. Ulterior, aceeași zi: textul integral Kolb a fost citit în cititorul gratuit de pe Academia; patru precizări, E2 la 1.2.0 și E5 la 1.1.0, ambele reverificate (`last_reviewed` 2027-01-02). Toate cele cinci episoade au aceeași dată a verificării.

---

## Pregătire pentru publicare, 2027-01-02 (E1–E5)

Cele cinci episoade sunt **publicate în repo** ca LAB-39…LAB-43, cu data 2027-01-02 21:15 (commit și push); apar pe site după deploy-ul lui Alex. Sursa canonică: `src/content/lab/articles/39–43.*.md` (+ `src/data/lab-content/`). Drafturile din acest dosar rămân ca istoric și nu se mai actualizează. `last_reviewed` a rămas la datele reale (11, respectiv 13 decembrie 2026). Jurnalul și tabelul de mai jos sunt istorice.

---

## Lectura autorului, 2027-01-02 (E4 și E5)

Aplicate local, necomise: **E4 v0.9.3** (concursul din 1888, denumirile din 1890, introducerea la „Patru locuri”, tabel comparativ, exemplul cu rezervarea de hotel) și **E5 v0.9.5** (întrebările din „Lanțul răspunderii” în listă; ajustările manuale ale autorului păstrate). **Ulterior, 2027-01-02:** E4 v0.9.4, cu trei imagini Hollerith din arhiva autorului (propunere, neaprobate). E5 v0.9.6, cu trei imagini Tours/Paris (propunere). Comis și urcat pe main.

Aprobarea textelor și publicarea rămân deschise.

---

## Lectura autorului, 2026-12-31 (E2 și E3)

Alex a revizuit primele trei episoade; observațiile primite privesc E2 și E3. Aplicate local, fără afirmații sau surse noi:

- **E2 v0.9.4:** „boilor de tracțiune” în porunca lui Ögödei; diagrama stației și a centrului de date cu capacitatea pe un rând și fără rândurile care repetau legenda; diagrama de cost cu textul de jos pe două rânduri mici.
- **E3 v0.9.5:** două reformulări (timpul telegrafului, bobinele Whitehouse); întrebările despre viteză și nivelurile lui Weaver în liste; diagrama de viteză fără definiții și rezervă (rezerva trecută în legendă); diagrama Chappe cu rezerva pe două rânduri.

Aprobarea textelor și publicarea rămân deschise.

**Commit, 2026-12-31:** la cererea autorului, modificările locale ale seriei au fost comise și împinse, inclusiv corectura lui manuală din E3 (paragraful Cemri). Nimic nu e publicat pe site.

## 1. Stadiul curent

Seria e inițializată și toate cele cinci episoade au draft integral. **Toate fișierele seriei din f84713e sunt comise și împinse** (E1 v0.9.2, E2 v0.9.1, E3 v0.9.2, E4 v0.9.1, E5 v0.9.2, auditurile, imaginile). **Modificările sesiunii SERIES_REVIEW din 2026-12-13 sunt locale și necomise:** E2 v0.9.2, E3 v0.9.3, E5 v0.9.3 (ajustări locale), `claims.csv` E2/E3/E5 (6 rânduri), QA și change-log E2/E3/E5, QA E4 §15.5, MASTER, MATRICE §M, plus două fișiere noi: `verificare-revizii-2026-12-13.md` și `SERIE-REVIEW.md`. În paralel, sesiunea principală are modificări proprii, tot necomise (`.gitignore` din dosar, `previzualizare/`, imaginea documentară E5).

Nimic nu e aprobat ca text și nimic nu e publicat. Toate drafturile au `status: "Draft"` și `date_published: null`.

| Episod | Versiune | QA intern | Audit extern | Decizii ale lui Alex deja luate | Aprobarea textului | Publicare |
|---|---|---|---|---|---|---|
| E1 Infrastructura | **0.9.3** (doar integrarea imaginilor: coperta și cele două diagrame; schema text din S4 înlocuită de SVG) | `READY_FOR_EDITORIAL_REVIEW` | v0.9.0 și v0.9.1: `NEEDS_REVISION`; A1–A6 tratate în v0.9.2 și reverificate azi (verificare internă); v0.9.2 nereevaluată extern | A3, A4, A5 (2026-12-12); `seoTitle` (2026-12-11) | nu | nu |
| E2 Economia | **0.9.2** (3 ajustări locale azi) | `READY_FOR_EDITORIAL_REVIEW` (`qa.md` §16) | nu există; verificare țintită (12-13) + verificarea internă de azi | AEP Ohio, deschiderea UlReg07, lungimea v0.9.1 (~3.243; +16 azi) | nu | nu |
| E3 Comunicația | **0.9.3** (3 ajustări locale azi) | `READY_FOR_EDITORIAL_REVIEW` (`qa.md` §17) | nu există; verificare țintită (12-13) + verificarea internă de azi | deschiderea documentară; frauda Blanc redusă (12-12) | nu | nu |
| E4 Reprezentarea | **0.9.1** (nemodificat azi) | `READY_FOR_EDITORIAL_REVIEW` (`qa.md` §15) | v0.9.0: `NEEDS_REVISION` (A1–A9), tratate în v0.9.1 și reverificate azi; v0.9.1 nereevaluată extern | exemplul CS-001 (13-12) | nu | nu |
| E5 Autoritatea și acțiunea | **0.9.3** (4 ajustări locale azi, inclusiv fraza din S5 armonizată cu E4) | `READY_FOR_EDITORIAL_REVIEW` (`qa.md` §16) | v0.9.1: `NEEDS_REVISION` (A1–A8), tratate în v0.9.2 și reverificate azi; nereevaluată extern | paiza, Blanc, lungimea ca episod final (~4.376), fraza de orientare, T1–T9 neaplicate (13-12) | nu | nu |

**Lungimi (proză, scriptul din QA):** E1 2.893 · E2 ~3.259 · E3 ~3.006 · E4 ~3.110 · E5 ~4.376. Lungimile E2 și E5 sunt acceptate de Alex; E1, E3 și E4 sunt în țintă sau în toleranță.

**Imaginile:** cele 15 (5 coperte WebP + 10 SVG-uri) sunt comise în f84713e. Din 2026-12-13 seara sunt **integrate în toate drafturile**, local, necomis. Coperta are `image`/`image_alt` în frontmatter și o singură afișare în corp, iar diagramele stau la pozițiile din `IMAGINI-INVENTAR.md` (inventarul unic: alt text, legende, proveniență, drepturi, poziții). Toate se încarcă în previzualizare. SVG-urile au XML valid, nu au resurse externe și sunt verificate la 390 px. **Neaprobate pentru publicare.** Fotografia Met a paizei (domeniu public după API-ul Met) e pregătită ca opțiune neintegrată (`PREDARE` D-06). Iconografia coperții E3 e verificată parțial (luneta; D-05).

**Previzualizare locală:** `previzualizare/index.html`, generat cu `python3 docs/editorial/infrastructurile-puterii/previzualizare/genereaza.py` (pandoc; HTML-ul generat e ignorat de Git). Din 2026-12-20 afișează și `related_articles` (la finalul fiecărui episod și pe cuprins), iar linkurile interne din text duc la delamatescu.ro, în tab nou.

**Predare:** `PREDARE-PENTRU-ALEX.md`, cu deciziile rămase și formularul de revizuire. **Urmează: lectura și revizuirea finală a lui Alex.**

**Material de carte:** `REUTILIZARE-CARTE.md` și `IDEI-NEUTILIZATE.md` (ignorate de Git) au intrări pentru toate episoadele; trimiterile pentru E1 v0.9.1/v0.9.2 și pentru reviziile din 2026-12-13 nu sunt actualizate. Incomplet, neblocant. Neatinse în această sesiune.

**Probleme deschise (neblocante pentru revizia editorială):**
- reevaluarea externă a E1 v0.9.2, E4 v0.9.1 și E5 v0.9.2/0.9.3 nu a avut loc (opțională; decizia lui Alex);
- surse inaccesibile, deja consemnate în QA (Dumbarton Oaks 403 pentru clientul automat, Minetti, Hyland, Medrano și Urton 2018, Field 1994, presa judiciară din 1837, Dang, Cleaves, Allsen);
- drepturile imaginii documentare E5 de reconfirmat la descărcare; imaginile documentare pentru E1–E4 neproduse;
- titlul blogului „Anatomia declinului” Ep. 3 (decizia autorului, §3).

| Fișier | Stare |
|---|---|
| `STATUS.md` | Acest fișier |
| `MASTER-SERIE.md` | §3 actualizat pentru versiunile din 2026-12-13 (după-amiaza) |
| `MATRICE-ANTI-REPETITII.md` | B…L + M (formule reluate între episoade, tratate local) |
| `SERIE-REVIEW.md` | Nou (2026-12-13): progresia, deschideri și finaluri, suprapuneri, propunerile P-S1, P-S2 |
| `verificare-revizii-2026-12-13.md` | Nou (2026-12-13): verificarea internă pe observații (V-E1…V-S); nu e audit extern |
| `suplimentare.md` | Intrarea lui Alex pentru revizia E2–E4 (neschimbată) |
| `IMAGINI-INVENTAR.md` | Nou (2026-12-13 seara): inventarul unic al celor 15 imagini integrate + opțiunile neintegrate |
| `PREDARE-PENTRU-ALEX.md` | Nou (2026-12-13 seara): ce e gata, ce s-a schimbat, deciziile D-01…D-07, formularul de revizuire |
| `previzualizare/` | `genereaza.py` (urmărit); `*.html` generate, ignorate de Git |
| `surse/registru-surse.md` | S-001…S-104 (neschimbat azi) |
| `episod-01-yam-infrastructura/` | `draft.md` v0.9.3, `claims.csv` (74 de rânduri), `qa.md` (§13), `change-log.md`, `plan.md`, `imagini.md`, `audit-editorial.md` (v0.9.0), `E1-Yam-audit-si-prompt-Claude-Code.md` (v0.9.1), `imagini/` |
| `episod-02-economia/` | `draft.md` v0.9.2, `claims.csv` (53), `qa.md` (§16), `change-log.md`, `plan.md`, `imagini.md`, `imagini/` |
| `episod-03-comunicatia/` | `draft.md` v0.9.3, `claims.csv` (80), `qa.md` (§17), `change-log.md`, `plan.md`, `imagini.md`, `imagini/` |
| `episod-04-reprezentarea/` | `draft.md` v0.9.1, `claims.csv` (69), `qa.md` (§15), `change-log.md`, `plan.md`, `imagini.md`, `audit-extern-v0.9.0.md`, `imagini/` |
| `episod-05-autorizarea/` | `draft.md` v0.9.3, `claims.csv` (80), `qa.md` (§16), `change-log.md`, `plan.md`, `imagini.md`, `audit-extern-v0.9.1.md`, `imagini/` |
| `REUTILIZARE-CARTE.md`, `IDEI-NEUTILIZATE.md` | Ignorate de Git; vezi mai sus |

## 2. Configurare

- **Agentul** are obiectiv principal cele 5 articole Lab. Obiectivul secundar e conservarea cercetării reutilizabile pentru cartea „AI sau n-ai”, fără redactarea capitolelor și fără modificarea manuscrisului.
- **Proiecte separate:** ebook-ul AI Visibility și CRANDIT nu se ating.
- **Moduri operaționale:** AUDIT, INIT, RESUME, EPISODE, SERIES_REVIEW, RESEARCH_ONLY. Fără mod specificat, agentul alege între INIT și RESUME după inspecție.
- **Git** (verificat 2026-12-13):
  - `REUTILIZARE-CARTE.md` și `IDEI-NEUTILIZATE.md` sunt în `.gitignore`. Se comit doar la cererea explicită a lui Alex, cu `git add -f`; o cerere generală de commit nu le include. `.gitignore` din dosarul seriei ignoră și PNG-urile din `imagini/` și SVG-urile `*-original-1200.svg`.
  - Restul dosarului nu e ignorat, iar repo-ul e public. Ultimul commit al seriei: **f84713e** (împins). Agentul nu face `git add`, commit sau push.
- **Publicarea** se face numai prin `publica-articol-lab`, după aprobarea autorului. Fără commit, push sau deploy din agent.

## 3. Decizii care așteaptă autorul

**Stadiul la 2026-12-13, după SERIES_REVIEW.** Nu mai există decizii de conținut care să blocheze publicarea. Rămân:
- **D-01 · E4, titlul secțiunii 2** („Sfoara a rămas, cititorul nu”): păstrare sau „Sfoara a rămas. Cine o mai poate citi?” (recomandat) — `SERIE-REVIEW.md` P-S1. Neblocant.
- **D-02 · Linia de navigare din finalurile E1–E4** („… întrebarea episodului următor, *Titlu* (în pregătire)”): păstrare (recomandat) sau formulări variate — `SERIE-REVIEW.md` P-S2. Neblocant.
- **D-03 · Titlul blogului „Anatomia declinului” Ep. 3** („…imperiul sfâșiat după Kublai Han”), în contradicție cu corpul revizuit, cu E1 și cu E5; apare și în `related_articles` din E1 și E5. Neblocant pentru serie; de hotărât înainte de publicarea E1.
- **D-04 · Proces:** lectura finală și aprobarea fiecărui text, cu sau fără reevaluarea externă a E1 v0.9.2, E4 v0.9.1 și E5 v0.9.3. Aprobarea blochează publicarea; reevaluarea externă e opțională.
- **De confirmat, reversibil:** în E5 v0.9.3, fraza de tranziție din deschidere („Să ne oprim la poarta unei stații…”) înlocuiește formula reluată din E2. Descrierea plăcii și fraza de orientare aprobate sunt neschimbate.

Blocurile de mai jos sunt istoricul deciziilor, păstrat ca atare.


**Revizia E2–E4 (2026-12-13), două puncte pentru Alex:**
1. **DECIS de Alex (2026-12-13): lungimea E2 v0.9.1 rămâne.** ~~**Lungimea E2 v0.9.1: ~3.243 de cuvinte** (cu scriptul actual; v0.9.0 comparabil: 3.000; ținta 2.200–2.800, toleranța 3.080). Creșterea vine din schema de cost devenită listă (~75), cifrele tabelului mutate în proză (~60) și precizările cerute de prompt (preț ≠ cost, IEA fără cauzalitate, tokeni ≠ energie, condiția costului mediu). **Recomandare: acceptare**, pentru că fiecare adăugire răspunde unui criteriu din `suplimentare.md` §3. Alternativa: tăieturile din `qa.md` E2 §8 (~150).
2. **Reevaluarea externă a E4 v0.9.1** (A1–A9) sau lectura finală directă. **Recomandare:** lectura finală directă; toate observațiile sunt închise cu dovezi, iar singura verificare blocată (Dumbarton Oaks, 403 pentru clientul automat) privește accesul, nu sursa.


**Decizii E5 v0.9.1 (2026-12-13), două. DECISE de Alex pe 2026-12-13:**
- **Decizia 1: păstrare, ambele.** Deschiderea cu paiza Met 1993.256 și unghiul Blanc (participant compromis, analogia cu prompt injection declarată parțială în text) rămân. Închide și punctele 1 și 2 din blocul E3/E4 de mai jos.
- **Decizia 2: lungimea actuală rămâne** (4.045 de cuvinte de proză), ca ultim episod și sinteză a seriei. Tăieturile T1–T9 din `qa.md` §8 nu se aplică; rămân documentate ca opțiune pentru auditul extern sau pentru publicare.

Textul inițial al deciziilor, pentru context:
1. **Deschiderea cu paiza și unghiul Blanc** (propunerile 1 și 2 de mai jos, din E3/E4, aplicate în E5 fără aprobare). E5 deschide cu placa Met 1993.256, descrisă după fișa muzeului (imagine în domeniul public, deci și imaginea documentară e rezolvată), și tratează frauda Blanc ca **participant compromis**, cu analogia la prompt injection declarată parțială în text („Guibout nu a fost păcălit. A fost cumpărat.”) și apropiată de „agentul compromis” din OWASP. **Recomandare: păstrare, ambele.** Deschiderea leagă autorizarea de un obiect real fără a relua Yam, iar unghiul Blanc e cel susținut de sursă. Alternativa pentru Blanc e varianta „precedent pentru prompt injection, cu limita într-o frază” (mai simplă, dar mai puțin exactă).
2. **Lungimea: 4.045 de cuvinte** (ținta 2.600–3.200, toleranța 3.520). E5 e sinteza seriei, dar depășirea e de ~15% peste toleranță. Tăieturile T1–T9 din `episod-05-autorizarea/qa.md` §8 duc textul la ~3.440, fără să atingă argumentul: cea mai mare (T5, −150) reduce reluarea mecanismului Blanc, singura suprapunere parțială rămasă cu E3. **Recomandare: aplicarea tuturor (T1–T9).** Alternativa e să rămână ca acum, cum s-a decis pentru E2 (dar acolo depășirea era sub 10%).


**Decizii (E3 v0.9.1 și E4 v0.9.0, 2026-12-12 seara), trei, pentru Alex.** Toate trei sunt **închise**: punctele 1 și 2 prin decizia E5/1 a lui Alex (2026-12-13: păstrare), punctul 3 prin decizia lui Alex din 2026-12-13 (păstrare):
1. **Unghiul fraudei Blanc în E5.** Cercetarea arată că operatorul de la Tours era **complice** (mituit), nu păcălit. Ca „precedent pentru prompt injection”, analogia e deci inexactă: în prompt injection, sistemul e indus în eroare de un conținut străin, nu cumpărat. Mai exact ar fi un **participant compromis** sau un **canal de comandă paralel** (instrucțiunea venea prin poștă, pe altă cale decât depeșa). Rămâne valabil că semnul străin a trecut prin turnurile intermediare pentru că nu-l înțelegea nimeni. **Propunerea mea:** E5 folosește cazul pentru două mecanisme reale, (a) corectura de la capăt care nu oprește propagarea și (b) legea care vine după abuz, și spune explicit că analogia cu prompt injection e parțială. Alternativa e să rămână „precedent pentru prompt injection”, cu limita într-o frază.
2. **Documentul de deschidere al E5.** Variante „aproape de istorie”, neconsumate: (a) **inscripția de pe o paiza** păstrată într-un muzeu (autoritatea scrisă pe obiectul însuși; de verificat textul și fișa muzeului); (b) pasajul lui Polo despre tăblița cu gerfalcon și dreptul de a lua calul oricui; (c) legea franceză din 1837 despre semnale (textul din *Bulletin des lois*, de găsit). **Recomandare: (a)**, pentru că pune autorizarea pe obiect și leagă E5 de E1 fără a relua Yam. Finalul E5 revine oricum la curierul din E1 (brief).
3. **Eroarea autorului ca exemplu în E4 (S8).** Pentru „interpretarea greșită”, E4 folosește eroarea de verificare din CS-001 („Taste the Corn”, verdict după plauzibilitate), documentată public, la persoana a treia („autorul lui”). E cel mai onest exemplu disponibil, dar aduce autorul în text ca sursă de eroare. Alternativa e AmbigDocs ca singur exemplu pentru această verigă, cu link la CS-001. **Recomandare:** păstrare. **Decis de Alex (2026-12-13): păstrare.** Exemplul rămâne în S8, la persoana a treia; E4 nu se modifică.

**Deciziile lui Alex, 2026-12-12 (seara), pentru E2–E5. APLICATE în aceeași seară:**
- **Formula deschiderilor: documentară.** E2 păstrează deschiderea cu registrul UlReg07 (decizie închisă). **Aplicat în E3 v0.9.1:** paragraful reconstruit a ieșit, iar textul pornește de la procesul-verbal din 30 aug. 1794 („Carnot a urcat la tribună”, reverificat). Descrierea aparatului s-a mutat în S1. **Aplicat în E4 v0.9.0:** deschidere cu Acosta (1590), cu citatul în interiorul primului paragraf, ca să difere de E2 (citatul ca prim rând) și de E3 (data ca prim cuvânt). E5 urmează (vezi decizia 2 de mai sus). E1 rămâne cum e.
- **Frauda Blanc:** **aplicat în E3 v0.9.1:** redusă de la ~280 la ~95 de cuvinte. Formularea e mai exactă: semnul „nu aparținea depeșei”, pentru că purta o informație reală. Materialul scos e în MATRICE §G2, rezervat pentru E5 (vezi decizia 1 de mai sus).
- **Nivelurile lui Weaver:** **aplicat în E4, explicit, dar delimitat.** Cadrul e sănătos pentru nivelul semantic (khipu: canal intact, sens pierdut), pentru „zgomotul semantic” (sursa greșită) și pentru puntea spre efect. **Nu se forțează** pentru partea centrală a E4: modelul lui Weaver începe cu o sursă care *alege* dintr-un set de mesaje posibile și nu întreabă cine face setul, iar exact acolo se produce deformarea din 1890. E4 îi numește limita în text (S4), în loc să se lase structurat de el. Weaver apare în patru locuri, cu funcții diferite. E1–E2 neatinse. **Pentru E5:** nivelul efectului poate fi numit ca cadru, dar autorizarea, controlul și răspunderea nu sunt probleme de comunicare, așa că E5 trebuie să spună unde se oprește cadrul (MATRICE §J). Detalii în `episod-04-reprezentarea/plan.md` §4.


**E3 v0.9.0 (2026-12-12), trei decizii (închise prin deciziile lui Alex din seara de 2026-12-12, aplicate în v0.9.1 și E4):**
1. **Formula deschiderii.** E3 deschide hibrid: un paragraf de scenă reconstruită (operatorul Chappe, fără nume, vreme sau replici, marcat explicit), urmat imediat de procesul-verbal al Convenției din 30 aug. 1794 (Carnot, Condé, scrisoarea lui Chappe de la 18:30). Varianta e compatibilă cu oricare decizie pentru E2 (scenă din brief sau document). Dacă alegi deschiderea strict documentară pentru serie, paragraful reconstruit se poate scoate fără să se piardă nimic factual. Dacă alegi scena din brief, E3 e deja conform.
2. **Frauda fraților Blanc** (~200 de cuvinte în S6) e cel mai puternic contraexemplu al episodului: un semnal fals trece prin turnuri tocmai pentru că operatorii nu înțeleg ce transmit. Atinge însă tema E5 (semnal injectat). Acum e păstrată integral, cu o singură frază de anunț spre E5. Alternativa e să fie redusă la două fraze și dezvoltată în E5 ca precedent pentru prompt injection.
3. **Cele trei niveluri ale lui Weaver** (tehnic, semantic, al efectului) se suprapun peste E3 → E4 → E5. Deocamdată sunt folosite doar ca diagnostic în finalul E3. Alternativa e să devină cadrul explicit al seriei, numit în E4 și E5 (și, eventual, în finalul E5). Schimbă unghiul, nu teza.

**Propunere pentru E2 (neaplicată):** niciuna obligatorie. Finalul E2 e compatibil cu deschiderea E3; formularea E2 („fără ca vreun om să-l traverseze”) nu e repetată în E3.

**E2 v0.9.0 (2026-12-12), decizii:**
1. ~~Tariful AEP Ohio ca exemplu contemporan~~ **Decis de Alex (2026-12-12): rămâne ca exemplu, cu observațiile documentate** (`qa.md` §3, „Observații AEP Ohio”).
2. ~~Lungimea~~ **Decis de Alex (2026-12-12): 2.997 de cuvinte rămân.** Propunerile de tăiere din `qa.md` §8 nu se aplică.
3. **Deschiderea documentară cu nume reale** din registrul UlReg07 („Intu a dat unul. Kulutı, unul…”), în locul unei scene reconstruite. Schimbă formula seriei (E1 deschide cu o scenă reconstruită). Documentul e editat și tradus de Vér; numele sunt reale, nu inventate. Dacă preferi scena din brief (stația după plecarea curierului), se poate rescrie deschiderea, cu registrul mutat în S1. **Deschisă:** detaliile au fost date autorului pe 2026-12-12; E3 nu depinde de ea.

**Propunere pentru E1 (neaplicată):** niciuna obligatorie. Finalul E1 anunță deja *Prețul vitezei* (în pregătire), compatibil cu E2. La publicarea ambelor, trimiterile textuale din E2 („Primul episod…”, în deschidere și în S3) pot primi link spre E1.


- **E1 v0.9.2, trei decizii din revizie: aprobate de Alex la 2026-12-12** (detalii în `change-log.md` v0.9.2): (1) A3, Carpini citat numai din p. 18 (segmentul lui Painter), în loc de tranziția cap. IX → Painter propusă de audit; (2) A4, prima frază a paragrafului de viteze din S4, rescrisă de autor în f71dacd, înlocuită cu formularea auditului; (3) A5, paragraful „Corespondența funcțională există…” păstrat. Rămâne: evaluare externă a v0.9.2 sau aprobarea textului.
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

1. **Sesiunea principală:** integrează diagramele E1 (3a, 3b) și E5 (2) în drafturi, leagă copertele, face previzualizarea și scrie `PREDARE-PENTRU-ALEX.md` din raportul agentului.
2. **Alex:** citește E1–E5 (ordinea seriei), decide D-01…D-04 și aprobă textele pe rând.
3. **Commit** al modificărilor din 2026-12-13 (după-amiaza), doar la cererea lui Alex; fișierele de carte doar cu `git add -f`, la cerere separată.
4. **Publicarea**, după aprobare, episod cu episod, prin `publica-articol-lab` (fact-check-ul live final, imaginile în `public/images/lab/`, actualizarea liniilor „(în pregătire)” și a `related_articles` la fiecare episod nou). E1 întâi.

---

## Jurnal de activitate

### 2026-12-13 (seara) · sesiunea principală · predarea finală

- **Imagini integrate:**
  - coperțile tuturor celor 5 episoade (frontmatter `image`/`image_alt`, destinația `/images/lab/{slug}/…`, o singură afișare în corp, cu legenda „ilustrație conceptuală…, generată cu AI”);
  - diagramele E1 (3a în locul schemei text din S4, cu formulele păstrate în text; 3b în S6), deci E1 → v0.9.3;
  - diagramele E5 (S4, S6), la pozițiile propuse de agent.
- **Inventarul unic:** `IMAGINI-INVENTAR.md`. Specificațiile din `imagini.md` sunt marcate ca istorice.
- **Verificări:**
  - E5: fotografia Met a paizei (API: `isPublicDomain: true`), pregătită ca WebP opțional;
  - E3: iconografia coperții, la Wikipedia FR „Télégraphe Chappe”: aparatul corespunde; luneta nu (sursele descriu două lunete fixe în cutii de lemn).
- **Previzualizare:** `previzualizare/` (pandoc). Cele 15 imagini se încarcă, fără depășire orizontală la 390 px; doar tabelul E3 derulează în blocul lui.
- **Predare:** `PREDARE-PENTRU-ALEX.md`.
- Nimic comis.

### 2026-12-13 (după-amiaza) · agentul `infrastructurile-puterii` · SERIES_REVIEW + RESUME punctual pe E1–E5

- **Mod:** SERIES_REVIEW + RESUME punctual, la cererea lui Alex (predarea finală; partea editorială și factuală). Baza: f84713e, fără modificări locale ale seriei la început. Sesiunea principală lucrează în paralel la imagini și previzualizare; fișierele ei nu au fost atinse.
- **Verificat:** A1–A6 (E1), observațiile din `suplimentare.md` pentru E2 și E3, A1–A9 (E4), A1–A8 (E5), concordanța text–diagrame (10 SVG-uri), seria ca întreg. Rezultatele, pe observații: `verificare-revizii-2026-12-13.md`; seria: `SERIE-REVIEW.md`. Verificare internă, nu audit extern.
- **Surse redeschise:** Vér 2016 p. 45 (Painter: Carpini, Rubrouck); IEA *Key Questions on Energy and AI* (200; în dimineața aceleiași zile, 403) și căutarea unei ediții mai noi (nu există); CS-001 din sursa locală.
- **Corecturi aplicate:**
  - E2 v0.9.2: „repetă forma” → „ridică aceeași problemă”; tokenii, nici energie, nici o măsură exactă a calculului; povara locală ca parte, nu ca întreg;
  - E3 v0.9.3: „nu poate divulga ce înseamnă semnalele”; puntea Blanc spre E5 („semnal care nu aparține mesajului”); două formule reluate din E1;
  - E5 v0.9.3: fraza din S5 armonizată cu E4 (cerută); Weaver atribuit E3 și E4; „folosite”, nu „valabile” (Phakpa, S9); tranziția din deschidere, care repeta E2.
- **Actualizate:** drafturile E2, E3, E5; `claims.csv` (C-E2-038, C-E2-050, C-E3-064, C-E5-019, C-E5-041, C-E5-057); QA E2 §16, E3 §17, E4 §15.5, E5 §0 și §16; change-log E2, E3, E5; MASTER §3; MATRICE §M; acest fișier (§1–§4 rescrise, inclusiv referințele vechi la E1).
- **Neatinse:** E1 și E4 (text), `imagini.md`, `imagini/`, liniile de imagine din drafturi, auditurile istorice, materialul de carte, cartea, ebook-ul, CRANDIT, scannerul.
- **Propuneri neaplicate:** P-S1 (titlul S2 din E4), P-S2 (linia de navigare din finaluri).
- **Git:** fără add, commit sau push. Nicio publicare.


### 2026-12-13 · sesiunea principală · deciziile lui Alex, diagramele E1/E3 și commitul

- **Decizii (Alex):** lungimea E2 v0.9.1 (3.243 de cuvinte) rămâne. Diagramele E1 și E3 se refac pentru telefon. Revizia se comite și se împinge.
- **Diagrame:** SVG-urile E1 ×2 și E3 ×2 sunt refăcute la 720 de lățime, cu același conținut, rearanjat pe verticală. Sunt verificate la 390 px în Chrome headless; XML valid. Originalele de 1200 sunt păstrate local (`*-original-1200.svg`, ignorate de Git).
- **Rămâne deschis:** fraza din E5 (S5), „un răspuns greșit nu spune în ce verigă…”, mai absolută decât E4 v0.9.1; de armonizat la aprobarea E5.

### 2026-12-13 · sesiunea principală · diagramele E2 refăcute

- `e2-pregatit-inainte-de-cerere.svg` și `e2-mai-ieftin-pe-operatie-cost-total.svg` sunt refăcute la 720 de lățime (stilul E4) și verificate la 390 px. Nota din diagrama 1 e corectată, cum a propus agentul: spațiul și capacitatea se pregătesc înainte, întreținerea continuă, o parte din resurse se consumă la fiecare folosire. Cifrele diagramei 2 sunt neschimbate.
- Rămân late (1200) și greu de citit pe telefon: SVG-urile E3 ×2 și E1 ×2, livrate de Alex. Nu sunt modificate și așteaptă decizia lui.

### 2026-12-13 · agentul `infrastructurile-puterii` · RESUME pe E2, E3, E4 (`suplimentare.md`, auditul extern E4, imaginile)

- **Mod:** RESUME, la cererea lui Alex (prompt în `suplimentare.md`, liniile 115–390). Baza: E2 = aa0b6f8, E3 și E4 = 1ad7aa0 (drafturile și registrele neschimbate față de commit). E1 și E5 neatinse.
- **E4 v0.9.0 → v0.9.1:** A1–A9 RESOLVED (detalii în `change-log.md`, `qa.md` §15). Surse noi: Khipu Field Guide (S-103), NARA (S-104); S-089 la COLM 2024; Contreras v2 reverificat direct (619 / 54.403 / 110.677; cele 18 etichete Dallas/QU; „no claim of error”). Dumbarton Oaks: 403, iar ocolirea a fost refuzată de permisiuni (consemnat ca limită de acces). CS-001 recitit pentru A2/A3.
- **E2 v0.9.0 → v0.9.1:** verificare țintită (nu există audit extern). Costul marginal separat de tipurile de cost; condiția costului mediu; prețul cablului ≠ cost; IEA fără cauzalitate; tokeni ≠ energie; tabelul ipotetic → diagramă, cifrele neschimbate și păstrate în text.
- **E3 v0.9.1 → v0.9.2:** verificare țintită (nu există audit extern). Durata transmiterii; primul semnal vs. depeșa completă (calcul marcat); operatorii recunosc pozițiile; Shannon–Polibiu și Weaver marcate ca interpretări; Cemri reformulat; notele renumerotate în ordinea primei apariții.
- **Imagini:** toate SVG-urile E2–E4 randate la 390 px (Chrome headless); copertele inspectate. Șase SVG-uri integrate în drafturi (`./imagini/…`). Probleme pentru sesiunea principală: nota a doua din `e2-pregatit-inainte-de-cerere.svg`; lizibilitatea celor patru SVG-uri late. Nicio imagine creată sau modificată.
- **Coerență:** E2 → E3 → E4 verificată; matricea §L adăugată; E5 (S5) de armonizat la aprobare (formularea despre diagnostic).
- **Actualizate:** cele trei `draft.md`, `claims.csv`, `qa.md`, `change-log.md`, `imagini.md`; registrul surselor; MATRICE (§L); MASTER (§3); acest fișier.
- **Incomplet:** ~~lungimea E2~~ (decisă de Alex: rămâne); materialul de carte neactualizat (cartea e în pauză); imaginile documentare; reevaluarea externă E4 v0.9.1 (opțională).
- **Git:** fără add, commit sau push. Nicio publicare.


### 2026-12-13 · sesiunea principală · deciziile lui Alex pentru E5 v0.9.2 + fișierele suplimentare

- **E5:** lungimea v0.9.2 (~4.376 de cuvinte) e acceptată ca episod final. Fraza de orientare despre rolul celor trei cazuri e adăugată la finalul deschiderii, la cererea lui Alex (`change-log.md`, `qa.md` §0, §1, §15).
- **Fișiere noi de la Alex:**
  - coperta E4 (khipu) și coperta finală E5 (paiza, fără turnuri), ca PNG ignorat de Git + WebP;
  - prima variantă a coperții E5, păstrată local, nefolosită;
  - auditul extern E4 (`episod-04-reprezentarea/audit-extern-v0.9.0.md`, NEEDS_REVISION, A1–A9);
  - `suplimentare.md`: descrierile imaginilor E1–E3, specificațiile celor două diagrame E2 și un prompt de revizie pentru E2–E4.
  - Copiile repetate ale auditului E5 și ale metadatelor E5 erau identice cu cele deja mutate și au fost șterse.

### 2026-12-13 · sesiunea principală · imaginile livrate de Alex

- **Organizate în `episod-0N-…/imagini/`:**
  - copertele E1, E2 și E3 (generate cu AI): PNG original, ignorat de Git prin `.gitignore` din dosarul seriei, plus WebP q80 la 1600 px;
  - SVG-uri: două pentru E1 (3a ștafeta, 3b curier și agent), două pentru E3 (semnal și sens; latență și debit), două pentru E4, două pentru E5;
  - metadatele livrate pentru E4 și E5, ca `imagini/metadate-livrate.md`.
- **Duplicate șterse:** două SVG-uri cu sufixul „(1)”, identice octet cu octet.
- **SVG-uri verificate:** XML valid, fără scripturi sau resurse externe; randarea a fost inspectată.
- **Documentate în `imagini.md`** pentru fiecare episod (secțiunea „Imagini livrate de autor”): alt text, legende, locuri, abaterile de la specificații.
- **Lipsesc:**
  - copertele E4 (khipu) și E5 (paiza la popas), descrise în metadate, dar nelivrate ca fișiere;
  - imaginile documentare (drepturi de verificat);
  - diagrama E2 §3;
  - auditul E4 pomenit în metadatele E4.
- **Auditul extern al E5 v0.9.1** e mutat în `episod-05-autorizarea/audit-extern-v0.9.1.md`; revizia v0.9.2 e intrarea de mai jos.
- **`suplimentare.md`** era gol (0 octeți) la citire.

### 2026-12-13 · agentul `infrastructurile-puterii` · RESUME pe E5, revizie după auditul extern (v0.9.1 → v0.9.2)

- **Mod:** RESUME, la cererea lui Alex, pe baza `episod-05-autorizarea/audit-extern-v0.9.1.md` (verdict `NEEDS_REVISION`, A1–A8, bază 6c4a6dc). Starea locală era identică cu baza.
- **Tratate:** A1 (token valid vs drepturi pentru operație; RFC 6750 §3.1; MCP restrâns la HTTP); A2 (mandatul și confirmarea pentru rezervarea concretă); A3 (Theodulus: concluzia calibrată, cu formularea auditului ajustată); A4 (propagarea și momentul diagnosticului); A5 (opțiunile OWASP, combinabile); A6 (curierul rămâne în lanțul răspunderii, cu formularea auditului ajustată la ce spune Polo); A7 (Du Camp atribuit, nota Moffatt); A8 (QA și STATUS). Plus o corectură conexă în S2 (Polo, „slack”).
- **Surse redeschise:** RFC 6750, MCP 2026-07-28, OWASP LLM06, Rubrouck (ed. University of Washington), Du Camp, Polo cap. XXVI, Anthropic *computer use*, *Moffatt* (PDF oficial CRT, acces direct). Nicio sursă nouă în registru.
- **Diagramele livrate** (`imagini/`): citite, textul aliniat la ele, nimic modificat. `imagini.md` și fișierele din `imagini/` neatinse.
- **Actualizate:** `draft.md` v0.9.2 (4.326 de cuvinte, 19 note, 63 de trimiteri), `claims.csv` (80 de rânduri), `change-log.md`, `qa.md` (§0, §1, §7, §15), `surse/registru-surse.md` (notă), acest fișier.
- **Neatinse:** E1–E4, MASTER-SERIE, MATRICE (revizia nu schimbă subiectele consumate), materialul de carte, imaginile.
- **Incomplet:** reevaluarea externă a v0.9.2; confirmarea lungimii de către Alex.
- **Git:** fără add, commit sau push. Nicio publicare.

### 2026-12-13 · sesiunea principală · decizia lui Alex pentru E4

- **Decizie (Alex):** în E4 (S8) rămâne exemplul erorii de verificare a autorului din CS-001 („Taste the Corn”), la persoana a treia. Alternativa AmbigDocs nu se aplică.
- **Documentată în:** acest fișier (§3, §4), `MASTER-SERIE.md`, `episod-04-reprezentarea/qa.md` și `change-log.md`. Draftul E4 nu s-a schimbat (rămâne v0.9.0).

### 2026-12-13 · sesiunea principală · deciziile lui Alex pentru E5 + commit

- **Decizii (Alex):** (1) deschiderea cu paiza și unghiul Blanc se păstrează, ambele; (2) lungimea actuală (4.045 de cuvinte) rămâne, ca ultim episod al seriei; T1–T9 nu se aplică.
- **Documentate în:** acest fișier (§1, §3, §4), `episod-05-autorizarea/qa.md` (§0, §8), `episod-05-autorizarea/change-log.md`. Draftul nu s-a schimbat (rămâne v0.9.1).
- **Git:** dosarul E5 și fișierele seriei actualizate, comise și împinse la cererea lui Alex; `REUTILIZARE-CARTE.md` și `IDEI-NEUTILIZATE.md` rămân necomise (ignorate).

### 2026-12-13 · agentul `infrastructurile-puterii` · RESUME pentru EPISODE 5 (E5 v0.9.0 → v0.9.1)

- **Mod:** RESUME pentru E5, la cererea lui Alex („continuă cu episodul 5”). Situația găsită: sesiunea din 2026-12-12 se întrerupsese după `draft.md` v0.9.0 (3.954 de cuvinte, 18 note), fără `plan.md`, `claims.csv`, `qa.md`, `imagini.md`, `change-log.md` și fără sursele E5 în registru. Draftul nu a fost rescris.
- **Git verificat:** E3 v0.9.1 și E4 v0.9.0 sunt comise în 1ad7aa0 (STATUS spunea „necomis”; corectat). Dosarul E5 e netracked.
- **Verificare la sursă:** toate cele 18 note redeschise la pasajul citat (fișa Met prin Wayback și API, Atwood, Vér pp. 46–49 și 280–281, Polo VII și XXVI, Rubrouck pp. 178–181, Kolb pp. 274–276, RFC 6750, MCP Authorization, NIST, Anthropic *computer use*, Weaver, Du Camp, Muzeul Poștei, OWASP LLM01/LLM06, Greshake, *Moffatt*, Suetonius); plus raportul Anthropic din septembrie 2026 (nota 17, nouă) și Conseil d'État 1891 (data legii din 1837, coroborare).
- **Corecturi în draft (F1–F23, R1–R4):** descrierea plăcii; etimologia paiza/gerege (fără „textele europene”); „exemplarele mai vechi”; „valabilă” → „trebuia folosită”; tăblița cu gerfalcon (Atwood vs Dang); sursa autorizației scrise (*Yongle dadian*) și nuanța „nu întotdeauna necesară”; „nu întotdeauna respectate”; grefierul la posturile alergătorilor; RFC 6750 (cheia criptografică); MCP (SHOULD/MUST, autorizare opțională); o cauzalitate nesusținută; „furnizorii înșiși”; descoperirea fraudei („aproape doi ani”, atribuit); „scenariu” → „cauză” (OWASP); traducerea *excessive agency*; raportul Anthropic citat direct; „votată de deputați în martie” → „adoptată în același an”; atribuirea fragmentării (glosarul paginii, nu Atwood); „acțiunile cu efect” → „cu efecte importante”; prima frază a finalului (E1 nu începe cu curierul); Hadrian și ministerul; formulele E3/E4 reluate („comportamentul dorit”, „unde s-a rupt firul”).
- **Produse:** `plan.md` (reconstituit, cu perspectiva umană), `claims.csv` (76 de rânduri), `draft.md` v0.9.1 (4.045 de cuvinte, 19 note, 61 de trimiteri), `qa.md`, `imagini.md`, `change-log.md`; registrul surselor (secțiunea K, S-090…S-102, încercările eșuate E5); MATRICE (J aplicat, K); MASTER (§3, §4e, §5, §6, §7, §9); RC-E5-01…06 și IN-E5-01…06 în fișierele de carte (ignorate de Git), plus marcajele IN-E1-01, IN-E1-02, IN-E2-04, IN-E3-04, IN-E3-13.
- **Verificări:** linkuri testate (interne 200; slugul 404 și absent din registru; Met live 429, instantaneu 200); YAML valid; citările în ordinea primei apariții; Atwood 29% pe partea istorică.
- **Contradicții cu E1–E4:** niciuna factuală directă. Observație: E3 spune deja că semnalul Blanc „fusese deja văzut de cine nu trebuia”; E5 dezvoltă ideea ca problemă a corecturii (suprapunere parțială, tăietura T5).
- **Incomplet:** audit editorial extern; lungimea (decizia 2); imaginile nu sunt produse; Dang, Cleaves, Allsen, Silverstein, presa judiciară din 1837, Field 1994, Kim și Favereau inaccesibile.
- **Instrucțiuni pentru agenți întâlnite:** pagina MCP („Fetch the complete documentation index at: /llms.txt”), neexecutată.
- **Git:** fără add, commit sau push. Nicio publicare, nicio imagine generată.

### 2026-12-12 (seara) · agentul `infrastructurile-puterii` · EPISODE 4 (E4 v0.9.0)

- **Mod:** EPISODE 4, la cererea explicită a lui Alex. Bază anti-repetiție: E1 v0.9.2, E2 v0.9.0, E3 v0.9.1, matricea (§H), LAB-10, LAB-22, CS-001. **Nimic modificat în E1, E2 și în E3 dincolo de sarcina A.**
- **Cercetare:** 17 surse noi (S-073…S-089): Acosta 1590 (spaniolă) și Grimston 1604; Dumbarton Oaks 2019 (șapte pagini); Urton 2005; *Harvard Gazette* 2017; preprintul Contreras 2026; Census Bureau (patru pagini); CHM; Smithsonian (două instantanee Wayback); instrucțiunile din 1890 (IPUMS); Willcox 1904; Kent 1978/1998; AmbigDocs. Recitite cu pasaje noi: Garcilaso, cartea VI cap. VIII–IX; Weaver, pp. 11 și 13.
- **Descoperiri:**
  - Acosta descrie sforile folosite ca probă împotriva unui funcționar (*residencia*);
  - cronicarii se contrazic asupra conținutului khipu-urilor;
  - Smithsonian: în 1890, sensul găurilor nu mai era scris pe cartelă, iar muzeul descrie o cartelă din 1887 cu „s-ar putea referi”;
  - categoriile de rasă din 1890 și Willcox („unobtainable”);
  - incendiul din 1921: tabelele supraviețuiesc, persoanele nu;
  - Kent (1978) anticipează web-ul ca loc în care discrepanțele ies la iveală;
  - preprintul OKR: grupările urmăresc catalogatorul, nu obiectul;
  - limita lui Weaver (setul de mesaje).
- **Produse:**
  - `plan.md`; `claims.csv` (66 de rânduri); `draft.md` v0.9.0 (2.888 de cuvinte, 18 note, 45 de trimiteri, 3 linkuri interne);
  - cele trei verificări (F1–F19, R1–R7, auditul logic și dimensional); `qa.md` (`READY_FOR_EDITORIAL_REVIEW` intern); `imagini.md`; `change-log.md`;
  - registrul surselor (secțiunea J și încercările eșuate), MASTER (§3, §4d, §5, §6, §7, §9), MATRICE (H aplicat, I, J), acest fișier;
  - RC-E4-01…06 și IN-E4-01…07 în fișierele de carte (ignorate de Git).
- **Verificări:** linkuri testate (toate 200; slugul 404 și absent din registru); YAML valid; citările numerotate în ordinea primei apariții. Auditul extern în context separat nu a fost efectuat.
- **Incomplet:** audit editorial extern; imagini neverificate pentru drepturi; Medrano și Urton 2018 și Dunn 1946 inaccesibile.
- **Git:** fără add, commit sau push. Nicio publicare, nicio imagine generată.

### 2026-12-12 (seara) · agentul `infrastructurile-puterii` · RESUME E3 (v0.9.0 → v0.9.1)

- **Mod:** RESUME pe E3, la cererea lui Alex, cu deciziile din §3 („Deciziile lui Alex, 2026-12-12 (seara)”).
- **Realizat:**
  - deschiderea strict documentară: paragraful reconstruit și fraza de marcare au ieșit, iar descrierea aparatului s-a mutat în S1;
  - „Carnot monte à la tribune” reverificat în *Archives parlementaires*, t. XCVI, p. 111;
  - frauda Blanc redusă de la ~280 la ~95 de cuvinte, cu formulare mai exactă („semnul nu aparținea depeșei”);
  - `claims.csv` (10 rânduri actualizate: 001–006, 010, 060–064), `qa.md` §15, `change-log.md` v0.9.1, metodologia din draft;
  - MATRICE §G actualizată și §G2 nouă (material rezervat pentru E5, cu limita analogiei);
  - IN-E3-13, nota la RC-E3-06.
- **Lungime:** 2.871 de cuvinte de proză (v0.9.0: 3.047 cu același script). Note: 21. Trimiteri: 75. Du Camp: 16%.
- **Descoperire:** operatorul de la Tours era complice, nu păcălit, deci analogia cu prompt injection e parțială (decizia 1 din §3).
- **Git:** fără add, commit sau push.

### 2026-12-12 · agentul `infrastructurile-puterii` · EPISODE 3 (E3 v0.9.0)

- **Realizat:**
  - cercetare cu 19 surse noi (S-054…S-072), dintre care 18 citate;
  - `claims.csv` cu 78 de rânduri;
  - draft integral v0.9.0 (3.055 de cuvinte de proză, 21 de note, 77 de trimiteri);
  - cele trei verificări, cu 17 corecturi factuale (F1–F17) și 4 anti-repetiție (R1–R4);
  - `qa.md` (`READY_FOR_EDITORIAL_REVIEW` intern), `plan.md`, `imagini.md`, `change-log.md`;
  - actualizate MASTER-SERIE (§4c), matricea (G, H), registrul surselor (secțiunea I) și fișierele de carte (RC-E3-01…06, IN-E3-01…12).
- **Deschiderea:** hibridă (scenă reconstruită scurtă + procesul-verbal din 30 aug. 1794). Motivul e în §3/1.
- **Incomplet:**
  - audit editorial extern neefectuat;
  - imagini neverificate pentru drepturi;
  - Field 1994 (singura sinteză academică independentă căutată pentru Chappe) inaccesibil;
  - detaliile fraudei Blanc provin dintr-o singură sursă detaliată (Du Camp 1867).
- **E1 și E2:** neatinse.
- **Git:** fără add, commit sau push.

### 2026-12-12 · agentul `infrastructurile-puterii` · EPISODE 2 (E2 v0.9.0)

- **Mod:** EPISODE 2, la cererea explicită a lui Alex (E1 încă neaprobat, v0.9.2). Bază anti-repetiție: E1 v0.9.2, `claims.csv` E1, matricea, LAB-24. **Nimic modificat în `episod-01-yam-infrastructura/`.**
- **Cercetare:** 16 surse noi (S-038…S-053): Kolb 2018 (Tracia), Harvard (moneda lui Nerva), USPS (Pony Express), *Scientific American* 1866, Glover (Wayback), PBS, Jevons 1865, Sorrell 2009 (rezumat), IEA aprilie 2026 și WEO 2026, LBNL 2024 și 2025, CSO Irlanda 2026, PUCO, *Utility Dive*, POWER. Recitite cu pasaje noi: Vér (pp. 24–25, 44–57, 64–71, 104–106, 226–230), *Istoria secretă* §280, Polo II.26 cu notele.
- **Ediția IEA:** *Key Questions on Energy and AI* (aprilie 2026) rămâne ediția curentă cu cifre pentru centrele de date; WEO 2026 nu o actualizează.
- **Descoperiri:** costul „gratuit” al lui Polo reapare în actele de la Turfan ca impozit (*kupčir*) la care vistieria renunța; registrul UlReg07 dă numele celor care au dat caii; *šigüsü* devine dare și cuvânt împrumutat; în 1312 garnizoanele Yuan nu mai pot plăti stațiile; Kolb: plătitorii romani și câștigau, iar Hadrian a plafonat prețurile; IEA descrie singură un tipar de tip Jevons; tariful din Ohio ca alocare a costului disponibilității.
- **Produse:** `plan.md`, `claims.csv` (53 de rânduri), `draft.md` v0.9.0 (2.997 de cuvinte, 20 de note, 42 de trimiteri), `qa.md`, `imagini.md`, `change-log.md`; registrul surselor, MASTER, MATRICE, acest fișier; RC-E2-01…06 și IN-E2-01…08 în fișierele de carte (ignorate de Git).
- **Verificări:** factuală (F1–F18), anti-repetiție față de E1 (R1–R2), logică/dimensională (`qa.md` §5), editorială proprie. Linkuri testate (toate 200, CEDAR 401 pentru clientul automat). YAML valid. Auditul extern în context separat: neefectuat.
- **Corecție la o notă anterioară:** `claims.csv` E1 nu conține ID-uri duplicate (74 de rânduri, verificat).
- **Necomis:** tot dosarul E2 și actualizările de azi. Fără `git add`, commit, push sau publicare. Nicio imagine generată.

### 2026-12-12 · sesiunea principală · revizie punctuală E1 v0.9.1 → v0.9.2 (audit extern A1–A6)

- **Intrare:** `E1-Yam-audit-si-prompt-Claude-Code.md` (audit extern țintit al v0.9.1, bază 2b2ff15, verdict `NEEDS_REVISION` cu intervenții locale). Commitul f71dacd, făcut la cererea lui Alex înainte de revizie, conține auditul și cele două paragrafe rescrise de autor.
- **Fără** subagenți, INIT, reluarea cercetării sau un audit general. Rânduri consultate: doar cele vizate din `claims.csv` și registru.
- **Reverificat la sursă:** arXiv 2503.13657v3 §3.1 (A1); abstractul Hyland (A2: fără rații de drum; rândul S-011 corectat); Carpini cap. IX și XIX (A3: v0.9.1 combina două segmente); MCP Security and Trust & Safety (A5); linkurile Cambridge [10], [11] (varianta de rezumat).
- **Draft:** v0.9.2, toate cele șase puncte tratate (tabelul în `change-log.md`). `claims.csv`: 18 rânduri actualizate, 2 noi (C-E1-078, 079), C-E1-069 marcat eliminat. Registru: S-003, S-004 (URL), S-011, S-022, S-024, S-036.
- **Actualizate:** `draft.md`, `claims.csv`, `surse/registru-surse.md`, `change-log.md`, `qa.md`, `imagini.md` (eticheta 3b), acest fișier, BL-016. **Neatinse:** `audit-editorial.md`, `plan.md`, MASTER, MATRICE, materialul de carte, E2–E5, blogul, site-ul.
- **Ulterior:** Alex a aprobat cele trei decizii (A3, A4, A5) și a cerut commit și push. Fără deploy sau publicare. E2 nu a început; nicio imagine generată.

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
