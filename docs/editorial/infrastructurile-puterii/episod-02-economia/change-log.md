# Episodul 2 — Jurnal de modificări

Cea mai recentă intrare sus.


## v0.9.3 · 2026-12-31 · actualizare editorială de ritm (cerută de autor)

- **Corpul articolului:** fraze scurte legate, mai puține pauze, ton mai editorial, ca în E1 v0.9.4. 35 paragrafe rescrise.
- **Neatinse:** titluri, legende, alt text, liste, tabele, citate, bibliografie, „Surse și metodologie”, notele de final.
- Nicio afirmație factuală nouă; `claims.csv` neschimbat.

## 2026-12-13 · integrarea imaginilor (sesiunea principală, fără schimbare de versiune)

- Integrat: coperta. Coperta are `image`/`image_alt` în frontmatter (destinația `/images/lab/{slug}/…webp` la publicare) și o singură afișare în corp, după nota de documentare, cu legenda care o marchează ca ilustrație conceptuală generată cu AI. Fără schimbări de conținut; `claims.csv` neschimbat. Inventarul complet: `IMAGINI-INVENTAR.md`.

## v0.9.2 · 2026-12-13 · ajustări locale la revizia seriei (SERIES_REVIEW + RESUME punctual)

Bază: f84713e (v0.9.1). Fără schimbări de structură, cifre sau surse. Verificarea: `../verificare-revizii-2026-12-13.md`.

| ID | Pasaj | Înainte | După | Motiv |
|---|---|---|---|---|
| V-E2-06 | S5, prima frază despre centrele de date | „repetă forma, la altă scară” | „ridică aceeași problemă, la altă scară” | Tiparul cablului (preț mare, apoi scădere, capacitate nefolosită) nu e arătat pentru centrele de date; rămâne problema capacității construite înaintea cererii. |
| V-E2-03 | S6, Anthropic | „Tokenii nu sunt energie, dar arată cât de mult calcul cere o sarcină.” | „Tokenii nu sunt energie și nici o măsură exactă a calculului, dar dau o idee despre volumul de lucru al modelului pentru o sarcină.” | Calculul pe token diferă între modele. C-E2-038. |
| V-E2-07 | S7, după cifrele CSO | „Costul unei infrastructuri globale cade … pe locurile unde se află stațiile.” | „O parte din povara unei infrastructuri globale se resimte … în locurile unde se află stațiile.” | Ponderea locală nu dovedește că întregul cost e local. C-E2-050. |

IEA redeschis direct și confirmat (vezi `qa.md` §16).

## v0.9.1 · 2026-12-13 · decizia autorului (fără modificări de text)

- Lungimea v0.9.1 (3.243 de cuvinte) acceptată de Alex; tăieturile din `qa.md` nu se aplică.
- Diagramele E2 refăcute la 720 de lățime, cu nota din diagrama 1 corectată (sesiunea principală).

## v0.9.1 · 2026-12-13 · verificare țintită (mod RESUME, `suplimentare.md` §3)

Nu există audit extern pentru E2 (nici în repo, nici în dosar). `suplimentare.md` pomenește „suprapunerea categoriilor semnalată în audit”; documentul acelui audit nu există în repo. Observația a fost verificată pe text și acceptată pe fond.

| # | Pasaj | Problema | Corectura |
|---|---|---|---|
| E2-R1 | S2, schema de cost | Costul marginal era a patra „categorie de plată”, alături de construcție, disponibilitate și funcționare. Nu e o categorie de cheltuială, ci o măsură (cât adaugă o trecere). | Trei tipuri: investiția inițială, disponibilitatea (cost fix), costul fiecărei treceri (cost variabil); ultimele două = exploatare. Costul marginal, explicat separat. Blocul de cod (greu de citit pe telefon) a devenit listă. |
| E2-R2 | S2, exemplul 100 de unități | „Costul pe mesaj scade de zece ori” se referea doar la partea de disponibilitate. | „Partea de disponibilitate din costul unui mesaj…”, plus condiția: volumul scade costul mediu numai cât timp capacitatea existentă îl poate duce. |
| E2-R3 | S5, tarifele cablului | Prețurile de vânzare puteau fi citite drept cost. Motivul companiei („ca să umple capacitatea”) nu e în sursă. | „Toate acestea sunt prețuri plătite de clienți, nu costul de funcționare al cablului”; motivul eliminat, păstrat doar faptul (5% din capacitate, tarif înjumătățit). |
| E2-R4 | S6, IEA | Juxtapunerea „energie per sarcină în scădere / consum total în creștere” putea sugera cauzalitate. | „IEA nu atribuie dublarea unui efect de recul, iar cele două cifre nu dovedesc singure un efect de recul.” |
| E2-R5 | S6, Anthropic | „Multiplicator propriu” sugera energie; sursa vorbește de tokeni. | „Agenții pot multiplica volumul de lucru pe sarcină”; „Tokenii nu sunt energie, dar arată cât de mult calcul cere o sarcină.” |
| E2-R6 | S6, tabelul ipotetic | Specificația lui Alex: diagrama înlocuiește tabelul. | Tabelul scos. Aceleași cifre (100 × 10 = 1.000; 3.000 × 1 = 3.000; 500 × 1 = 500) stau în proză, cu formula, apoi diagrama și legenda. Adăugat: „o creștere a cererii nu e garantată”. |
| E2-R7 | S5 | Diagrama „Ce trebuie să fie pregătit înainte să vină cererea?” | Integrată la finalul secțiunii, cu alt text și legendă („Analogie de funcții, nu de mecanism…”). |

Frontmatter: `version` 0.9.1, `date_modified`/`last_reviewed` 2026-12-13, intrare nouă în `version_history`. Footer și nota de documentare: 13 decembrie 2026. `claims.csv`: C-E2-011, 031, 037, 038, 039 actualizate. Lungimea: +243 de cuvinte față de v0.9.0 (aceeași metodă), vezi `qa.md` §15.

## Decizii ale autorului · 2026-12-12 (fără schimbare de text)

- AEP Ohio rămâne ca exemplu contemporan; observațiile (sursă oficială vs. presă, limita de transfer, a analogiei, volatilitatea) sunt documentate în `qa.md` §3.
- Lungimea de 2.997 de cuvinte rămâne; tăieturile propuse în `qa.md` §8 nu se aplică.
- Deschiderea documentară (UlReg07): încă deschisă.

## v0.9.0 · 2026-12-12 · prima versiune completă (mod EPISODE 2)

Executat de agentul `infrastructurile-puterii`, la cererea explicită a lui Alex din 2026-12-12 (E1 încă neaprobat, la v0.9.2). Baza anti-repetiție: E1 `draft.md` v0.9.2, `claims.csv` E1, `MATRICE-ANTI-REPETITII.md`, LAB-24. Nimic din `episod-01-yam-infrastructura/` nu a fost modificat.

### A. Corecturi în urma verificării factuale (Faza 3, față de prima redactare)

| # | Locul | Prima redactare | Versiunea curentă | Motiv |
|---|---|---|---|---|
| F1 | Deschidere | registrul „provenit din regiunea Turfan” | „păstrat printre manuscrisele aduse de la Turfan” | Locul descoperirii nu e precizat în pasajul citit; cotele (T II, T III) indică expedițiile germane la Turfan (C-E2-003) |
| F2 | Deschidere | 52 de rânduri „în aproximativ două săptămâni” | „partea cea mai lungă acoperă paisprezece zile” | Doar r. 19–52 sunt datate pe 14 zile (Vér p. 70) |
| F3 | S1 | „brânză uscată” | „caș uscat” | *kurut* = „dried curds” la Vér |
| F4 | S1 | „Constantă rămâne doar mișcarea costului…” | „Ce revine des e mișcarea costului…” | Contrazis chiar de Pony Express (C-E2-007) |
| F5 | S3 | Formula *kupčir* prezentată ca formula tuturor ordinelor | Formula generală („să fie socotită în contul unei dări”) + varianta *kupčir* „în unele” | Matsui: dările variază (qupčïr, sang, tütün, käzig, yam at) (C-E2-013) |
| F6 | S3 | „sistemul… creat de Augustus a fost organizat de orașe” | „a ajuns cu timpul să fie organizat de orașe” | Kolb: „over time… established as an institution organised by the cities” |
| F7 | S3 | hangiii ca fapt | eliminat (prima corectură: „probabil”) | Kolb: „probably also ran the inns”; scos la tăierea pentru lungime |
| F8 | S3 | moneda lui Nerva: „doi catâri la păscut, în fața unei căruțe deshămate” | „doi catâri și o căruță” | Fișa Harvard nu spune „la păscut”; menționează oiștea și hamul (C-E2-024) |
| F9 | S3 | Pony Express „adânc îndatorată când serviciul s-a încheiat” | „în iulie 1861, când a primit un contract poștal, compania era adânc îndatorată” | USPS: datoria e constatată la 1 iulie 1861 (C-E2-025) |
| F10 | S4 | curierii tibetani „pe distanțe de sute de mile” | „cele 800 de mile dintre Gartok și Lhasa” | Precizia sursei (Yule n. 7) |
| F11 | S5 | „cablul telegrafic dintre Irlanda și Newfoundland” | „cablul transatlantic din 1866” | Capetele cablului nu sunt în sursele consultate pentru E2; geografia aparține E3 |
| F12 | S5 | clienți „dispuși să plătească orice” | „dispuși să plătească mult” | Supralicitare |
| F13 | S7 | „doar în ultimul deceniu… au însumat 600 TWh” | „obținute… reprezintă circa 600 TWh” | IEA nu precizează dacă cifra e anuală sau cumulată (C-E2-044) |
| F14 | S8 | investițiile în rețea „durează ani” | „sunt lente” | IEA: „slow-moving energy investments” |
| F15 | S8 | „Asociația industriei a contestat decizia” | „Coaliția centrelor de date… s-a opus acordului… umflă artificial costurile și descurajează investițiile” | Utility Dive: opoziție la acord, citat „dampen investment by artificially inflating…” |
| F16 | S8 | „audieri” fără sursă | nota [20] completată cu POWER Magazine (S-053) | Audierile din dec. 2024 – ian. 2025 erau doar în rezultatele de căutare |
| F17 | Final | „Timp de milenii, ca să grăbești un mesaj trebuia să miști un corp” | „Pentru cea mai mare parte a mesajelor din istorie…” | Semnalele optice și focurile existau (E3) (C-E2-049) |
| F18 | Bibliografie | PBS *How Early Cable Was Used*; Vér pp. 53–56, 24–25 | *How the Early Cable Was Used*; pp. 53–54, 57; p. 25 | Titlul și paginile reverificate |

### B. Corecturi în urma auditului anti-repetiție (față de E1 v0.9.2)

| # | Locul | Problema | Rezolvare |
|---|---|---|---|
| R1 | S2 | „Fiecare stație trebuia să aibă douăzeci de îngrijitori de cai” repeta E1 S3 | Scoasă; porunca e citată doar pentru ce aduce nou (oi, iepe, boi, sfoara, spița) |
| R2 | S3 | „Aproape oricine avea legături la curte căuta scutire” repeta E1 S5 | Devine trimitere („Primul episod a amintit…”), urmată de materialul nou (decretele de scutire) |

### C. Tăieturi pentru lungime

Prima redactare: 3.149 de cuvinte de proză (numărare automată, aceeași metodă ca la E1). Versiunea curentă: 2.997. Tăiate: detaliile edictului de la Sagalassos (tarifele exacte, excluderile), unitățile militare de sub Möngke, hangiii, data sfârșitului Pony Express și legătura cu telegraful (E3), o frază din paragraful *Scientific American*, o parte din explicația lui Jevons, prima jumătate a secțiunii „Beneficiar, plătitor…”.

### D. Material scos sau neintrodus, cu destinație

- Cifrele PBS în dolari (46,80 $, 2.800 $ pe zi, Greeley 5.000 $): sursă unică, nepotrivire cu Glover (C-E2-052) → `IDEI-NEUTILIZATE.md` (E3).
- Pierderea Pony Express per scrisoare (FreightWaves): neconfirmată (C-E2-051) → eliminat.
- Densitatea de putere a rack-urilor (IEA): nu servește întrebarea „cine plătește” (C-E2-053) → `IDEI-NEUTILIZATE.md`.
- Ghazan (centralizarea finanțării): consumat în E1; nu reluat.
- Inspecțiile lunare și grefierul (Ramusio), tăblița cu gerfalcon: rezervate pentru E5.
