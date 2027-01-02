# Episodul 4 — Jurnal de modificări

Cea mai recentă versiune sus.


## v0.9.4 · 2027-01-02 · imaginile Hollerith 1890

Trei imagini noi în secțiunea despre recensământ (mașina de tabulat, pantograful, schema cititorului), din arhiva autorului, cu status de propunere; precizat că o cartelă acționa mai multe contoare (sursa [10]). Originalele PNG sunt în `imagini/` (ignorate de Git); schema e WebP fără pierderi, celelalte q80. `claims.csv` neschimbat.

## v0.9.3 · 2027-01-02 · observațiile autorului după lectură

Observațiile autorului după lectură: concursul din 1888 și denumirile din 1890 reformulate; introducerea la cele patru locuri ale rupturii rescrisă; tabel comparativ; exemplul ipotetic cu rezervarea de hotel. Fără surse noi.

## v0.9.2 · 2026-12-31 · actualizare editorială de ritm (cerută de autor)

- **Corpul articolului:** fraze scurte legate, mai puține pauze, ton mai editorial, ca în E1 v0.9.4. 29 paragrafe rescrise.
- **Neatinse:** titluri, legende, alt text, liste, tabele, citate, bibliografie, „Surse și metodologie”, notele de final.
- Nicio afirmație factuală nouă; `claims.csv` neschimbat.

## 2026-12-13 · integrarea imaginilor (sesiunea principală, fără schimbare de versiune)

- Integrat: coperta. Coperta are `image`/`image_alt` în frontmatter (destinația `/images/lab/{slug}/…webp` la publicare) și o singură afișare în corp, după nota de documentare, cu legenda care o marchează ca ilustrație conceptuală generată cu AI. Fără schimbări de conținut; `claims.csv` neschimbat. Inventarul complet: `IMAGINI-INVENTAR.md`.

## v0.9.1 · 2026-12-13 · revizie după auditul extern (A1–A9, `audit-extern-v0.9.0.md`)

Baza auditului: 1ad7aa0. `draft.md` și `claims.csv` erau identice cu baza (diferențele după 1ad7aa0 erau doar în `qa.md`, `change-log.md` și `imagini.md`, pentru decizia autorului și imaginile livrate). Nicio corecție nu era deja aplicată.

| Obs. | Status | Ce s-a schimbat | Dovada |
|---|---|---|---|
| A1 | RESOLVED | „Ce s-a pierdut nu sunt sforile… Sforile au ajuns întregi” → sforile păstrate, unele incomplete (exemplarul cu 438 de șnururi); convenția „mai greu de recuperat”, nepierdută cu totul (citire numerică, descifrări parțiale); pierdut în mare parte contextul. Weaver: distincția aplicată explicit ca analogie la păstrarea și citirea unui obiect, cu formularea auditului adaptată. | Textul propriu (S1, S2); Weaver p. 11 |
| A2 | RESOLVED | „…a confundat o afacere de familie din 2021 cu Taste the Corn, standul de porumb din Sibiu al aceleiași persoane, deși sunt două proiecte distincte.” | CS-001, explicațiile matricei F3: „Gemini prezintă afacerea de familie din 2021 drept «Taste the Corn»; sunt proiecte diferite” |
| A3 | RESOLVED | Eroarea atribuită procesului de verificare din adjudecare, nu autorului și nici unui model; verdict după plauzibilitate, înainte de dovezi; corectat înainte de publicare. Exemplul rămâne (decizia lui Alex), la persoana a treia. | CS-001, „O eroare de verificare, corectată înainte de publicare”: „Eroarea nu a fost a sistemelor AI evaluate, ci a procesului de verificare…” |
| A4 | RESOLVED | Incendiul și apa „au distrus sau deteriorat”; eliminarea autorizată de Congres în 1933 (distrugere 1934/1935, „în anii următori”); concluzia restrânsă la formularele individuale ale acelui recensământ. Notă nouă: NARA. | NARA, *1890 Census, Delaware: Background* (25% arse, 50% deteriorate de apă; 21 feb. 1933); Census Bureau 2021 confirmă data din 1933 |
| A5 | RESOLVED | „a renunțat în 1900 la această diferențiere după presupusa fracțiune de ascendență. Clasificarea după rasă a rămas.” | Willcox 1904 («omitted the question entirely», despre mulatri/quadroons/octoroons; analiza cifrelor din 1900 pentru populația neagră) |
| A6 | RESOLVED | Regula nodului în opt și a nodurilor lungi restrânsă la unități; noduri simple la zeci, sute și mai sus. Notă nouă: Khipu Field Guide. | Khipu Field Guide, legenda schemei („single overhand knots (10s, 100s, etc.)”). Dumbarton Oaks nu a putut fi redeschis (403; ocolirea protecției a fost refuzată de permisiunile sesiunii) |
| A7 | RESOLVED | Deschidere: „Femeia se folosea de fire ca să-și susțină mărturisirea. Acosta a avut nevoie să întrebe ce însemnau unele dintre ele.” S7: femeia își știa firele, khipukamayuq-ii erau instruiți în convenții (fără cod comun integral); „le reunește pe toate” → „poate reuni informații din surse diferite”. | Acosta, cartea VI, cap. VIII |
| A8 | RESOLVED | Primele trei verigi = producerea răspunsului; a patra privește și evaluarea; lista neexhaustivă, cauze combinabile; „Nimeni nu poate spune” → „nu permite întotdeauna identificarea sigură… trebuie văzute și sursele, condițiile de recuperare și dovezile verificării”. | LAB-10, „3. Contaminarea” |
| A9 | RESOLVED | „Expoziția din 2019 îl prezenta drept singurul caz cunoscut”; AmbigDocs = COLM 2024 (nota, metodologia, registrul S-089). | Pagina COLM 2024 (proceedings.colm.cc, „pre-proceedings”) |
| Contreras (verificare rămasă 1) | RESOLVED | Reverificat direct pe v2 (HTML + pagina abs: v1 30 iun., v2 24 nov. 2026). §3.1: 619 / 54.403 / 110.677; §5.3: cele 18 etichete Late Horizon, Dallas Museum of Art, prefixul QU; §3.1: «we make no claim of error by any contributor»; §6: reanaliza Santa nu e independentă. Nicio cifră v1. Numărul de șnururi și noduri mutat în notă (sugestia opțională a auditului). | arxiv.org/abs/2607.00185v2, arxiv.org/html/2607.00185v2 |
| Dumbarton Oaks (verificare rămasă 2) | BLOCKED (acces), nu sursă lipsă | Paginile răspund 403 clienților automați; extrasele din 12 dec. rămân în `claims.csv`/registru. Metodologia spune că protecția nu înseamnă link defect. | — |
| Imagini (verificare rămasă 3) | OPEN | Coperta livrată e o scenă umană (cum recomandă auditul); cele două diagrame livrate sunt integrate. Imaginea documentară și drepturile ei rămân deschise. | `imagini.md` |
| Opționale | Parțial aplicate | „Internetul extinde problema descrisă de Kent”; „un identificator local”; cifrele OKR în notă. Duratele tabulatoarelor păstrate (susțin scena din 1888). | — |

Note: inserate nota 3 (Khipu Field Guide) și nota 18 (NARA); renumerotare 3→4 … 16→17, 17→19, 18→20. Trimiterile `[n]` din rândurile `claims.csv` neactualizate folosesc numerotarea v0.9.0. Frontmatter: `version` 0.9.1, date 2026-12-13, `version_history`. Cele două diagrame livrate de autor integrate cu alt textul și legendele din `imagini/metadate-livrate.md`.

## v0.9.0 · 2026-12-13 · decizia autorului (fără modificări de text)

- Exemplul erorii de verificare a autorului din CS-001 („Taste the Corn”, S8): aprobat de Alex, păstrat. Versiunea rămâne v0.9.0.

## v0.9.0 · 2026-12-12 (seara) · prima versiune completă (mod EPISODE 4)

Draft integral, cu deschidere documentară, 9 secțiuni, puntea spre E5 și 18 note. Are 2.888 de cuvinte de proză.

### A. Corecturi în urma verificării factuale (Faza 3, față de prima redactare)

- **F1** S1: am scos „cu atâtea răsuciri câte arată cifra” despre nodurile lungi, pentru că sursele deschise nu o spun.
- **F2** S1: „demonstrată la începutul secolului trecut, iar de atunci e baza oricărei lecturi” a devenit „se știe de la începutul secolului XX, din lucrările lui Leland Locke” (Urton, p. 148). Am scos și „matematicianul”, profesie neverificată.
- **F3** S1: am adăugat „incomplet” la khipu-ul PC.WBC.2016.072, ca în fișa muzeului.
- **F4** S1: „în colecțiile muzeale” a ieșit din fraza despre dubluri, pentru că tripletul din Chachapoyas provine dintr-un sit arheologic.
- **F5** S2, valea Santa: „În 2017” a devenit „anunțat în 2017 și publicat în 2018”; „contribuabili” a devenit „tributari” (*Gazette*: „tributaries”). Am scos „al aceleiași comunități”, pe care sursele secundare nu o spun explicit.
- **F6** S2: „singurul caz cunoscut” e acum atribuit expoziției din 2019. Preprintul din 2026 e descris ca „nu e o confirmare independentă”, ca în sursă.
- **F7** S2: am adăugat sursa pentru „sute de khipu-uri în muzee” (*Gazette*).
- **F8** S2: „Mărturisirea văzută de Acosta făcea parte din a doua categorie” a devenit „ține de a doua folosire”, marcată ca inferență, pentru că nu știm dacă e anterioară sau ulterioară anului 1583.
- **F9** S3: am adăugat că printre caracteristicile perforate era și culoarea (Census Bureau). Fără asta, afirmația din S4 despre gaura pentru *octoroon* n-ar fi avut temei.
- **F10** S4: „La un secol după ce a fost perforată” a devenit „Peste mai bine de un secol”, pentru că data descrierii muzeale nu e cunoscută.
- **F11** S4: „ultimele patru categorii de oameni de culoare” era o eroare de ordine (în listă sunt pozițiile 2–5). Le-am numit explicit.
- **F12** S4: am scos contrastul „estimare făcută din ochi / număr declarat”. Instrucțiunile nu spun cum judecau recenzorii, iar vârsta era și ea uneori estimată. Formularea nouă e „ce fel de judecată stătea în spatele fiecărei găuri”.
- **F13** S6: am scos „dar minor” despre episodul antreprenorial, o judecată care nu e în LAB-10. Formularea despre activități urmează acum LAB-10.
- **F14** S6, OKR:
  - cifrele (619 / 54.403 / 110.677) sunt acum atribuite versiunii folosite de preprint;
  - „câteva grupuri se suprapun cu un muzeu și un catalogator” era inexact: în §5.3 e vorba de cele 18 etichete de perioadă, nu de grupuri, iar formularea a fost corectată;
  - am adăugat precizarea autorului că nu acuză de eroare niciun contribuitor.
- **F15** S7: „Furnizorii nu publică” a devenit „nu publică în detaliu”.
- **F16** S7: am scos afilierea „Universitatea Texas din Austin” și apoi „americani” pentru autorii AmbigDocs, amândouă neverificate pe paginile consultate.
- **F17** S9: „O reprezentare devenea temei pentru o decizie” a devenit „devenea probă, cu urmări pentru cineva”. Acosta nu descrie rezultatul procedurii.
- **F18** Deschidere: „două snopi” a devenit „doi snopi”. Citatul e tradus din spaniolă, nu din Grimston, care omite „șase”.
- **F19** Neintrodus: afirmația Dumbarton Oaks că documentele khipu au fost acceptate în instanță „throughout the seventeenth century”, care contrazice, pe aceeași pagină, sfârșitul practicii în 1583 (C-E4-063).

### B. Corecturi în urma auditului anti-repetiție (față de E1 v0.9.2, E2 v0.9.0, E3 v0.9.1, LAB-10, LAB-22, CS-001)

- **R1** Deschiderea: prima redactare începea cu citatul din Acosta ca prim rând, ca E2 (rândul de registru). Am rescris-o așa încât citatul să stea în interiorul primului paragraf. E3 v0.9.1 începe cu data. Cele trei deschideri documentare (decizia lui Alex) au acum forme diferite.
- **R2** Weaver: E3 a definit toate cele trei niveluri și a folosit exemplul „Acum mă înțelegi?”. E4 reia doar nivelurile semantic și al efectului, câte o propoziție, pentru lectura independentă. Folosește în plus pasaje noi (p. 11, setul de mesaje; p. 13, zgomotul semantic). Shannon nu e reluat.
- **R3** Khipu: E3 îl menționase o dată, din Garcilaso cartea VI cap. VII (chasqui). E4 folosește cap. VIII–IX și nu reia alergătorii.
- **R4** UlReg07 (E2): o singură frază, cu altă întrebare (ce rămâne dintr-un om într-o înregistrare). Nu e reluată lista de nume.
- **R5** LAB-10, LAB-22, CS-001: nu sunt reluate taxonomia, recomandările, tabelele sau numele platformelor. Rămân doar rezultatele care ilustrează cele patru verigi, cu link.
- **R6** Cele patru operații din E1 (transport, interpretare, transformare, acțiune) nu sunt redefinite.
- **R7** Cemri, MCP, AWS și vocabularul Chappe nu sunt folosite.

### C. Material scos sau neintrodus, cu destinație

- Hyland și interviul lui Tello din 1935; khipu-urile din secolul al XVIII-lea cu silabe de culoare (C-E4-064): în `IDEI-NEUTILIZATE.md`, pentru carte sau pentru o revizie.
- „Quipos” din pietricele și boabe de porumb la Acosta (C-E4-065).
- Kent (1978) despre inteligența artificială (C-E4-066): atractiv, dar riscă să fie citit ca profeție.
- Dunn (1946) și „Book of Life”, originea termenului *record linkage*: sursa nu a putut fi citită direct.
- Cifra CHM de 7.000 de cartele pe zi (procesare): nefolosită, ca să nu fie confundată cu pregătirea cartelelor.
