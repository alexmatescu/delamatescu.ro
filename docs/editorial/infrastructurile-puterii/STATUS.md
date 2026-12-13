# Infrastructurile puterii — STATUS

Raportul de stadiu al seriei. Este primul fișier citit la orice invocare a agentului `infrastructurile-puterii`. Se actualizează la finalul fiecărei sesiuni (în orice mod) și la orice schimbare de status, decizie sau configurație. Stadiul de mai jos se rescrie ca să reflecte realitatea. Jurnalul doar crește, cu cea mai recentă intrare sus.

**Ultima actualizare:** 2026-12-13 · agentul `infrastructurile-puterii` · revizia E2 v0.9.1, E3 v0.9.2, E4 v0.9.1 (`suplimentare.md`, auditul extern E4 A1–A9, imaginile); anterior: E5 v0.9.2 și deciziile lui Alex pentru E5

---

## 1. Stadiul curent

Seria e inițializată și toate cele cinci episoade au draft integral. Episodul 1 e la **v0.9.2** (neaprobat). Episodul 2 e la **v0.9.1**, episodul 3 la **v0.9.2** și episodul 4 la **v0.9.1** (revizia din 2026-12-13, necomisă; bazele: aa0b6f8 pentru E2, 1ad7aa0 pentru E3 și E4; neaprobate). Episodul 5 e la **v0.9.2** (revizie după auditul extern, necomisă). v0.9.1 a fost comisă la cererea lui Alex în 79acdc8 (+ 6c4a6dc). E5 a fost scris la cererea explicită a lui Alex, înainte de aprobarea E1–E4.

**E5, stări separate:**
- **Draftul:** v0.9.2, `Draft`, `date_published: null`, nepublicat, necomis. v0.9.0 (2026-12-12) a fost scrisă într-o sesiune întreruptă. v0.9.1 a adus 23 de corecturi locale după verificarea la sursă. v0.9.2 (2026-12-13) tratează observațiile A1–A8 ale auditului extern, cu aceeași structură și același final. Are **4.326 de cuvinte de proză** (v0.9.1: 4.045), 19 note și 63 de trimiteri.
- **QA intern:** `READY_FOR_EDITORIAL_REVIEW` pentru v0.9.2 (`episod-05-autorizarea/qa.md`, §15). Lungimea v0.9.1 (4.045) a fost acceptată prin decizia lui Alex, iar T1–T9 nu se aplică. **Creșterea la 4.326** (+281, din adăugirile cerute de audit) e de confirmat de Alex.
- **Audit editorial extern:** a avut loc pe v0.9.1 (2026-12-13, `episod-05-autorizarea/audit-extern-v0.9.1.md`, bază 6c4a6dc). Verdict: `NEEDS_REVISION`, intervenții locale A1–A8. Agentul le consideră tratate (A1, A2, A4, A5, A7, A8: rezolvate; A3, A6: rezolvate cu ajustări justificate la sursă). **v0.9.2 nu a fost reevaluată**, iar închiderea nu e auto-certificată.
- **Aprobarea autorului:** textul nu e aprobat. Deschiderea cu paiza și unghiul Blanc sunt **aprobate de Alex** (2026-12-13). **Dependențe:** trimiterile la E1 (curierul, paiza „nu întotdeauna necesară”), E3 (Blanc, Weaver) și E4 (cele patru verigi) se reverifică dacă acestea se schimbă la aprobare.

**E4, stări separate:**
- **Draftul:** v0.9.1, `Draft`, `date_published: null`, nepublicat, necomis. Revizie după auditul extern (A1–A9) și cu cele două diagrame livrate integrate. ~3.110 cuvinte de proză (ținta 2.600–3.200), 20 de note, 48 de trimiteri.
- **QA intern:** `READY_FOR_EDITORIAL_REVIEW` (`episod-04-reprezentarea/qa.md` §15).
- **Audit editorial extern:** pe v0.9.0 (`audit-extern-v0.9.0.md`, bază 1ad7aa0), `NEEDS_REVISION`. A1–A9 RESOLVED; Contreras v2 reverificat direct; Dumbarton Oaks BLOCKED pentru clientul automat (403), nu ca sursă. **v0.9.1 nu a fost reevaluată.**
- **Aprobarea autorului:** textul nu e aprobat; exemplul CS-001 aprobat și păstrat, calibrat după A2/A3. **Dependență:** E5 (S5) folosește o formulare mai absolută decât E4 v0.9.1 despre diagnosticul din răspuns; de armonizat la aprobarea E5 (`qa.md` E4 §15.5).

**E3, stări separate:**
- **Draftul:** v0.9.2, `Draft`, `date_published: null`, nepublicat, necomis. Verificare țintită + cele două diagrame integrate; note renumerotate în ordinea primei apariții. ~3.005 cuvinte de proză (în toleranța de 3.300).
- **QA intern:** `READY_FOR_EDITORIAL_REVIEW` (`episod-03-comunicatia/qa.md` §16).
- **Audit editorial extern:** nu există (verificat 2026-12-13); în locul lui, verificarea țintită.
- **Aprobarea autorului:** nu există.

**E2, stări separate:**
- **Draftul:** v0.9.1, `Draft`, `date_published: null`, nepublicat, necomis. Verificare țintită; tabelul ipotetic înlocuit de diagramă (aceleași cifre, și în text); ambele diagrame integrate. ~3.243 de cuvinte de proză cu scriptul actual (v0.9.0 comparabil: 3.000; creștere ~+243).
- **QA intern:** `READY_FOR_EDITORIAL_REVIEW` (`episod-02-economia/qa.md` §15), cu **lungimea de confirmat de Alex**.
- **Audit editorial extern:** nu există (verificat 2026-12-13).
- **Aprobarea autorului:** nu există. AEP Ohio, deschiderea UlReg07 și lungimea de 2.997 erau decise; creșterea nu.

**E1, trei stări separate:**
- **Draftul:** v0.9.2, `Draft`, `date_published: null`, nepublicat; deciziile A3/A4/A5 aprobate de Alex (2026-12-12).
- **QA intern:** `READY_FOR_EDITORIAL_REVIEW`. A1–A6 tratate, validările locale reluate (`qa.md` §13).
- **Audit editorial extern:** v0.9.0 `NEEDS_REVISION` (`audit-editorial.md`, neschimbat); v0.9.1 (bază 2b2ff15) `NEEDS_REVISION` cu intervenții locale (`E1-Yam-audit-si-prompt-Claude-Code.md`, 12 decembrie 2026, comis în f71dacd). **v0.9.2 nu a fost reevaluată.**
- **Aprobarea autorului:** nu există. Așteaptă deciziile din §3.
- **Publicarea:** nu.

| Episod | Cercetare | Registru afirmații | Draft | Verificare factuală | Audit logic | Audit editorial | Material reutilizabil | Ultima actualizare | Următoarea acțiune |
|---|---|---|---|---|---|---|---|---|---|
| E1 Infrastructura | DONE (+3 surse noi la RESUME) | DONE (74 de rânduri) | DONE · v0.9.2 | DONE (pasajele A1–A6 redeschise 2026-12-12) | DONE (reluat) | v0.9.0 și v0.9.1: `NEEDS_REVISION`; v0.9.2: neevaluată | v0.9.0 (9 RC, 16 IN); neactualizat | 2026-12-12 | deciziile lui Alex (§3), apoi aprobarea |
| E2 Economia | DONE | DONE (53 de rânduri; 5 actualizate la v0.9.1) | DONE · v0.9.1 | DONE (verificare țintită 2026-12-13; IEA 403, neredeschis) | DONE | extern: inexistent; verificare țintită DONE | DONE (6 RC, 8 IN); neactualizat pentru v0.9.1 | 2026-12-13 | Alex: lungimea (3.243); sesiunea principală: corectura notei și lizibilitatea SVG |
| E3 Comunicația | DONE | DONE (80 de rânduri; 2 noi, 5 actualizate la v0.9.2) | DONE · v0.9.2 | DONE (verificare țintită 2026-12-13) | DONE | extern: inexistent; verificare țintită DONE | DONE (6 RC, 13 IN); neactualizat pentru v0.9.2 | 2026-12-13 | sesiunea principală: lizibilitatea SVG; Alex: lectura finală |
| E4 Reprezentarea | DONE (+2 surse, S-103, S-104) | DONE (69 de rânduri; 3 noi, 13 actualizate) | DONE · v0.9.1 | DONE (A1–A9; Contreras v2 direct; DO 403) | DONE | extern v0.9.0 `NEEDS_REVISION` → tratat; v0.9.1 neevaluată | DONE (6 RC, 7 IN); neactualizat pentru v0.9.1 | 2026-12-13 | Alex: lectura finală (sau reevaluare externă) |
| E5 Autoritatea și acțiunea | DONE (13 surse noi, S-090…S-102; 7 refolosite; 8 redeschise la v0.9.2) | DONE (80 de rânduri; 14 actualizate la v0.9.2) | DONE · v0.9.2 | DONE (v0.9.2: pasajele A1–A8 redeschise) | DONE (reluat pentru A3, A4, A6) | propriu DONE; extern: v0.9.1 `NEEDS_REVISION` (A1–A8); v0.9.2: neevaluată | DONE (6 RC, 6 IN); neactualizat pentru v0.9.2 | 2026-12-13 | Alex: confirmarea lungimii (4.326), apoi reevaluare externă sau aprobare |

Legendă: `—` nu a început · `IN_PROGRESS` · `DONE` · `NEEDS_REVISION` · `BLOCKED`. Statusul final al draftului folosește valorile din `qa.md` (`DRAFT`, `NEEDS_REVISION`, `READY_FOR_EDITORIAL_REVIEW`).

**Probleme deschise pentru E1:**
- v0.9.2 nu are evaluare externă; revizia nu se auto-certifică.
- Lungimea: 2.893 de cuvinte de proză (numărare automată; 2.947 pe baza f71dacd cu aceeași metodă). S6 rămâne cea mai lungă secțiune.
- Imagini: nimic produs sau verificat pentru drepturi. Specificațiile 3a/3b sunt actualizate (`imagini.md`). Blochează publicarea, nu revizia.
- Vér 2016: 12 din 52 de trimiteri (23%). Pasajul lui Rubrouck rămâne cunoscut doar prin Vér/Painter. Minetti e cunoscut doar prin două rezumate (Vér, ORF).
- Surse inaccesibile: Encyclopaedia Iranica (nici prin Internet Archive), Britannica, *Comparativ*, Minetti/*Nature*, Allsen, Morgan (*The Mongols*). Juvaini/Boyle neconsultat (accesul legal la copiile online e nesigur).

**Fișiere** (în `docs/editorial/infrastructurile-puterii/`). v0.9.0: 55cea5b. v0.9.1: 2b2ff15. Corecturile autorului + auditul extern: f71dacd. v0.9.2: comisă la cererea lui Alex (2026-12-12).

| Fișier | Stare |
|---|---|
| `STATUS.md` | Acest fișier |
| `MASTER-SERIE.md` | Actualizat pentru E5 v0.9.1 (§3, §4e, §5, §6, §7, §9); §3 actualizat la 2026-12-13 pentru E2–E5 |
| `MATRICE-ANTI-REPETITII.md` | B…K ca înainte + L (revizia E2–E4 din 2026-12-13: distincțiile noi și diagramele, fără redistribuirea subiectelor) |
| `surse/registru-surse.md` | S-001…S-104 (S-103, S-104 în secțiunea J, pentru E4 v0.9.1; S-089 actualizat la COLM 2024) + încercările eșuate |
| `episod-05-autorizarea/` | `plan.md` (reconstituit), `claims.csv` (80 de rânduri, 19 coloane), `draft.md` v0.9.2, `qa.md` (§15 pentru v0.9.2), `imagini.md`, `change-log.md`, `audit-extern-v0.9.1.md`. v0.9.1 comisă în 79acdc8 și 6c4a6dc; revizia v0.9.2 și auditul extern sunt **necomise** |
| `episod-04-reprezentarea/` | `plan.md`, `claims.csv` (69 de rânduri, 19 coloane), `draft.md` v0.9.1, `qa.md` (§15), `imagini.md`, `change-log.md`, `audit-extern-v0.9.0.md`, `imagini/`; v0.9.0 comisă în 1ad7aa0; revizia v0.9.1, auditul și imaginile **necomise** |
| `episod-03-comunicatia/` | v0.9.0 comisă în be05ede; v0.9.1 comisă în 1ad7aa0; v0.9.2 (`qa.md` §16, `claims.csv` 80 de rânduri) și `imagini/` **necomise** |
| `episod-02-economia/` | `plan.md`, `claims.csv` (53 de rânduri, 19 coloane), `draft.md` v0.9.1, `qa.md` (§15), `imagini.md`, `change-log.md`, `imagini/` (copertă + 2 SVG); v0.9.0 comisă în aa0b6f8; v0.9.1 și imaginile **necomise** |
| `episod-01-yam-infrastructura/plan.md` | v0.9.1 |
| `episod-01-yam-infrastructura/claims.csv` | 72 de rânduri, 19 coloane (C-E1-068…077 noi; rândurile eliminate păstrate cu decizia) |
| `episod-01-yam-infrastructura/draft.md` | v0.9.1, frontmatter §0.3, `date_published: null` |
| `episod-01-yam-infrastructura/qa.md` | v0.9.1, cu stările separate |
| `episod-01-yam-infrastructura/imagini.md` | Specificații actualizate; nicio imagine |
| `episod-01-yam-infrastructura/change-log.md` | v0.9.1 (P1–P16) peste v0.9.0 |
| `episod-01-yam-infrastructura/audit-editorial.md` | Auditul pe v0.9.0, **neschimbat** |
| `REUTILIZARE-CARTE.md`, `IDEI-NEUTILIZATE.md` | Ignorate de Git; completate pentru E2 (RC-E2-01…06, IN-E2-01…08), E3 (RC-E3-01…06, IN-E3-01…13), E4 (RC-E4-01…06, IN-E4-01…07) și E5 (RC-E5-01…06, IN-E5-01…06); intrările E1 neactualizate pentru v0.9.1/v0.9.2 |

## 2. Configurare

- **Agentul** are obiectiv principal cele 5 articole Lab. Obiectivul secundar e conservarea cercetării reutilizabile pentru cartea „AI sau n-ai”, fără redactarea capitolelor și fără modificarea manuscrisului.
- **Proiecte separate:** ebook-ul AI Visibility și CRANDIT nu se ating.
- **Moduri operaționale:** AUDIT, INIT, RESUME, EPISODE, SERIES_REVIEW, RESEARCH_ONLY. Fără mod specificat, agentul alege între INIT și RESUME după inspecție.
- **Git** (verificat 2026-12-11):
  - `REUTILIZARE-CARTE.md` și `IDEI-NEUTILIZATE.md` sunt în `.gitignore`. Se comit doar la cererea explicită a lui Alex, cu `git add -f`; o cerere generală de commit nu le include.
  - Restul dosarului nu e ignorat, iar repo-ul e public. Seria (cu `audit-editorial.md`) a fost comisă în **55cea5b**, iar revizia blogului în **520a118**. Amândouă sunt împinse (`main` = `origin/main`). Revizia v0.9.1 nu e comisă: agentul nu face `git add`, commit sau push.
- **Publicarea** se face numai prin `publica-articol-lab`, după aprobarea autorului. Fără commit, push sau deploy din agent.

## 3. Decizii care așteaptă autorul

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

**După revizia E2 v0.9.1, E3 v0.9.2, E4 v0.9.1 (2026-12-13):** lectura finală a lui Alex pentru E2–E4. Înainte de publicare: (a) sesiunea principală aplică în `e2-pregatit-inainte-de-cerere.svg` corectura notei a doua și rezolvă lizibilitatea pe telefon a celor patru SVG-uri late (E2 ×2, E3 ×2), `qa.md` E2 §15.3 și E3 §16.3; (b) imaginile documentare (opționale) cu drepturi verificate; (c) la publicare, căile `./imagini/` → `images/` pentru `publica-articol-lab`. Commitul doar la cererea lui Alex.


**După E5 v0.9.2 (2026-12-13, revizia după auditul extern):** Alex confirmă creșterea la 4.326 de cuvinte (sau cere T5, −150) și decide fraza opțională despre rolul celor trei exemple. Apoi sesiunea principală poate cere reevaluarea externă a v0.9.2 (A1–A8), dacă Alex nu aprobă direct textul. Commitul reviziei (și al `audit-extern-v0.9.1.md`) se face doar la cererea lui Alex. Imaginile rămân la sesiunea principală.

**După E5 v0.9.1 (2026-12-13, deciziile lui Alex aplicate, comis):** cele două puncte E5 sunt decise (păstrare; lungimea rămâne), iar punctul 3 din E4 e decis (exemplul CS-001 rămâne). Nu mai există decizii de conținut deschise pentru E2–E5. Apoi sesiunea principală poate cere auditul editorial extern al E5 (și al E2–E4, încă neauditate extern), urmat de `mod SERIES_REVIEW` pentru `SERIE-REVIEW.md` (continuitate, introduceri și finaluri, progresul întrebării centrale, starea `REUTILIZARE-CARTE.md`). Fișierele de carte se comit doar cu `git add -f`, la cerere separată.


**După E3 v0.9.1 și E4 v0.9.0 (2026-12-12, seara):** sesiunea principală poate cere auditul editorial extern al `episod-04-reprezentarea/draft.md` v0.9.0 și al E3 v0.9.1 (și al E2, încă neauditat extern). Alex decide cele trei puncte noi din §3. Commitul dosarului E4 și al reviziei E3 se face doar la cererea lui; fișierele de carte, doar cu `git add -f`, la cerere separată. E5 (`mod EPISODE 5`) doar la cerere explicită; pregătirea e în MATRICE §G2 și §J.

**Anterior, după E3 v0.9.0 (2026-12-12):** sesiunea principală poate cere auditul editorial extern al `episod-03-comunicatia/draft.md` v0.9.0 (și al E2). Alex decide cele trei puncte E3 din §3 și punctul E2 deschis (formula deschiderii, legat de E3/1). Commitul dosarului E3 se face doar la cererea lui; fișierele de carte doar cu `git add -f`, la cerere separată. E4 (`mod EPISODE 4`) doar la cerere explicită; verificările pregătitoare sunt în matrice, secțiunea H.

Înregistrat în `docs/BACKLOG.md` ca **BL-016** (E1). Pentru E2: sesiunea principală poate cere auditul editorial extern al `episod-02-economia/draft.md` v0.9.0; Alex decide punctele E2 din §3; commitul dosarului E2 doar la cererea lui (fișierele de carte doar cu `git add -f`, la cerere separată). E3 (`mod EPISODE 3`) doar la cerere explicită.

1. Alex decide dacă cere o evaluare externă a v0.9.2 (cele trei decizii din revizie sunt aprobate, v0.9.2 e comisă).
3. Alex aprobă E1 → `publica-articol-lab` (cu fact-check-ul live final al C-E1-040…042 și CEDAR). Abia apoi, la cerere: `mod EPISODE 2`.

---

## Jurnal de activitate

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
