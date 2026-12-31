# Verificarea reviziilor E1–E5 — 2026-12-13

**Ce este:** verificarea internă a agentului `infrastructurile-puterii` (mod SERIES_REVIEW + RESUME punctual), la cererea lui Alex, pe baza commitului f84713e. **Nu este un audit extern independent:** a fost făcută de același agent care a scris drafturile. Auditurile istorice (`episod-01-…/audit-editorial.md`, `E1-Yam-audit-si-prompt-Claude-Code.md`, `episod-04-…/audit-extern-v0.9.0.md`, `episod-05-…/audit-extern-v0.9.1.md`) nu au fost modificate. E2 și E3 nu au audit formal.

**Versiuni verificate:** E1 v0.9.2, E2 v0.9.1, E3 v0.9.2, E4 v0.9.1, E5 v0.9.2. **Versiuni rezultate:** E1 v0.9.2 (neschimbat), E2 v0.9.2, E3 v0.9.3, E4 v0.9.1 (neschimbat), E5 v0.9.3. Toate rămân `Draft`, `date_published: null`, neaprobate, nepublicate.

**Stare locală la început:** niciun fișier al seriei modificat după f84713e. În paralel, sesiunea principală lucrează la imagini și previzualizare (`.gitignore` din dosar, `previzualizare/`, imaginea documentară E5); nu le-am atins.

**Rezultate posibile:** rezolvat · parțial · deschis · inaplicabil justificat.

---

## E1 (v0.9.2, nemodificat)

| ID | Pasaj | Verificare | Rezultat |
|---|---|---|---|
| V-E1-01 | S6, Cemri (A1) | Textul separă eșantionul (150 de execuții, cinci programe-cadru → 14 moduri, trei categorii) de setul complet (peste 1.600 de execuții, șapte cadre). Nota [17] indică §3.1. | rezolvat |
| V-E1-02 | S2, Persepolis (A2) | „consemnează mai multe călătorii ale unor mesageri expres… în 495–494 î.Hr.”; fără rații. Nota [6]: „Consultat doar rezumatul”. | rezolvat |
| V-E1-03 | Deschidere, Carpini (A3) | Citatul (trap, cai proaspeți) și media lui Painter descriu același segment (cap. XIX, p. 18; 8 aprilie–22 iulie). Decizie aprobată de Alex (2026-12-12). | rezolvat |
| V-E1-04 | Deschidere, S3, S4 (A4) | „Schimbarea calului nu mărește viteza lui de galop…”; superlativele eliminate; „drumul unei zile” atribuit lui Polo; „Relatările despre Yam descriu ritmuri de deplasare foarte diferite”; „Sursele nu permit izolarea efectului fiecărui factor”; exemplul întârzierii (patru schimburi × un sfert de oră = o oră) corect. | rezolvat |
| V-E1-05 | S2, S6 (A5) | Augustus: „putea oferi lămuriri”; „În cazul cel mai simplu, al unei scrisori duse prin stații…”; tabelul („Rutele și stațiile organizate de administrație”); MCP: „Aplicarea acestei reguli depinde de implementare”. Paragraful „Corespondența funcțională există…” păstrat (decizie aprobată). | rezolvat |
| V-E1-06 | Deschidere, S8, subsol (A6) | Minetti într-o frază, cu „Potrivit rezumatelor”; „gospodăriile care trebuiau să asigure caii pentru stații. [12]”; subsolul e formula obligatorie din `publica-articol-lab` §6.1 (status `Draft`, `date_published: null`). | rezolvat |
| V-E1-07 | Deschidere, S4: Carpini / Rubrouck | **Redeschis azi:** Vér 2016, p. 45 (PDF descărcat; text extras local). Painter: Rubrouck ~60 de mile (~96,5 km) pe zi „in the Kangit country”, schimbând caii de 2–3 ori pe zi; Carpini ~30 de mile (~48,25 km) pe zi între 8 aprilie și 22 iulie (Painter 1965: 37, 96 n. 2). Textul: ambii folosesc rețeaua, ca oaspeți conduși în grabă; Morgan ~40 km pentru traficul obișnuit; Rubrouck „pe o porțiune”. Comparația nu mai e întoarsă. | rezolvat |
| V-E1-08 | S4: durată / viteză | Schema: „Durata totală = timpul de mers + timpul pierdut la fiecare predare”; „Viteza medie = distanța totală ÷ durata totală”. Deschiderea separă viteza de galop de înaintarea mesajului. | rezolvat |
| V-E1-09 | S6: limitele analogiei curier–agent | Cele patru operații (transport, interpretare, transformare, acțiune); tabelul cu diferențe; „Curierul ducea un ordin. Agentul poate executa operația.”; autorizarea lăsată pentru E5. Diagrama 3b spune același lucru („Sistemele AI pot avea organizări diferite… fără a presupune o descendență tehnică”). | rezolvat |
| V-E1-10 | Note și metodologie: surse secundare | Nota [9] precizează că vitezele (Painter) și cifrele lui Morgan sunt citate de Vér; în text, „potrivit lui Márton Vér” la Carpini; nota [3] spune că Minetti e cunoscut din rezumate; metodologia: „Afirmațiile pe care o sinteză le preia de la alți autori sunt atribuite în note acelei sinteze.” | rezolvat |

## E2 (v0.9.1 → v0.9.2)

| ID | Pasaj | Verificare | Rezultat |
|---|---|---|---|
| V-E2-01 | S2: tipurile de cost | Trei tipuri (investiția inițială; costul disponibilității, fix cât timp stația funcționează; costul fiecărei treceri, variabil). „Ultimele două formează împreună costul de exploatare”: o grupare conceptuală, nu o sumă cu investiția. Costul marginal: „Altceva e…”, întrebarea despre încă o trecere. Exemplul cu 100 de unități împarte doar disponibilitatea. | rezolvat |
| V-E2-02 | S5, S3: preț / cost | Cablul: „Toate acestea sunt prețuri plătite de clienți, nu costul de funcționare al cablului.” Pony Express: prețul mare nu a acoperit cheltuielile. | rezolvat |
| V-E2-03 | S6: tokeni / energie | v0.9.1: „Tokenii nu sunt energie, dar arată cât de mult calcul cere o sarcină.” Partea a doua era mai categorică decât sursa (calculul pe token diferă între modele). Acum: „…și nici o măsură exactă a calculului, dar dau o idee despre volumul de lucru al modelului pentru o sarcină.” C-E2-038. | rezolvat (ajustat) |
| V-E2-04 | S6: IEA fără cauzalitate | „IEA nu atribuie dublarea unui efect de recul, iar cele două cifre nu dovedesc singure un efect de recul.” Exemplul ipotetic: „o creștere a cererii nu e garantată”. **IEA redeschis direct azi** (200): „energy use per AI task dropping by at least an order of magnitude annually in recent years”; 485 → 950 TWh, ~3% în 2030; supradimensionarea, 30–70%; +70% turbine; memoria cel puțin până la sfârșitul lui 2027; opoziția comunităților; alocarea costurilor „up to policymakers”. Ediția curentă: tot aprilie 2026. | rezolvat |
| V-E2-05 | S6 + `e2-mai-ieftin-pe-operatie-cost-total.svg` | Diagrama: 1.000 (10 × 100), 3.000 (1 × 3.000), 500 (1 × 500), „Operație de 10 ori mai ieftină”, „Ilustrează calculul; nu demonstrează efectul de recul în economia reală.” Textul: aceleași cifre și aceeași limită. | rezolvat |
| V-E2-06 | S5: „Centrele de date de astăzi repetă forma” | Tiparul cablului (preț mare, apoi scădere, capacitate nefolosită) nu e arătat pentru centrele de date. Acum: „ridică aceeași problemă, la altă scară”. | rezolvat (ajustat) |
| V-E2-07 | S7: povara locală | „Costul unei infrastructuri globale cade … pe locurile unde se află stațiile” depășea ce arată ponderea din Irlanda. Acum: „O parte din povara … se resimte … în locurile unde se află stațiile.” C-E2-050. | rezolvat (ajustat) |
| V-E2-08 | `e2-pregatit-inainte-de-cerere.svg`, nota | Nota din fișier: „Spațiul și capacitatea se pregătesc înainte de cerere. Întreținerea continuă, iar o parte din resurse se consumă la fiecare folosire.” Observația din `qa.md` E2 §15.1/15.3 (furajele și electricitatea puse sub „pregătit înainte”) e închisă. Categoriile diagramei (spațiu, capacitate, întreținere) nu coincid literal cu cele ale textului (investiție, disponibilitate, cost pe trecere), dar sunt compatibile, iar legenda o declară „analogie de funcții”. | rezolvat |

## E3 (v0.9.2 → v0.9.3)

| ID | Pasaj | Verificare | Rezultat |
|---|---|---|---|
| V-E3-01 | S5: latență, debit, durata transmiterii | Definite separat; durata rezultă din latență, debit și lungimea mesajului. Calculul (200 de semnale la un semnal pe minut → ultimul la peste trei ore după primul) e marcat ca al autorului; Clark: semnal dus-întors „în puțin peste o secundă”, text cu câteva cuvinte pe minut. Diagrama „Primul semnal a ajuns. Mesajul încă sosește.” spune același lucru. | rezolvat |
| V-E3-02 | S3: recunoaștere / înțelegere | „Recunoșteau, așadar, fiecare poziție pe care o copiau. Nu știau ce cuvânt stătea în spatele ei.” Deschiderea și S6 (Blanc) consecvente. | rezolvat |
| V-E3-03 | S3: vocabularul separat | v0.9.2: „Un om care nu înțelege ce transmite nu poate divulga ce transmite”. Operatorul putea însă divulga pozițiile (chiar cazul Blanc: semnalul a fost citit și comunicat la Bordeaux). Acum: „nu poate divulga ce înseamnă semnalele”. Legenda diagramei și a schemei: „nu garantează, singur(ă), confidențialitatea”. | rezolvat (ajustat) |
| V-E3-04 | S8 și altele: interpretări editoriale | „Putem citi aici, retrospectiv…” (Shannon ↔ Polibiu); „În termenii lui Weaver…”; „Socoteala e a noastră, nu a lui”; „Operatorul lui Chappe și-ar fi recunoscut fișa postului” (figură de stil, după citatul exact din MCP). | rezolvat |
| V-E3-05 | S6: distribuția cazului Blanc | E3 (~95 de cuvinte) păstrează doar mecanismul; detaliile (codul obiectelor, Saint-Michel, 121 de semnale, procesul, legea) rămân în E5. Puntea spre E5 spunea „un semnal introdus din afară”; semnalul era însă introdus de un operator al rețelei, la instrucțiuni din afară. Acum: „un semnal care nu aparține mesajului”. C-E3-064. | rezolvat (ajustat) |

## E4 (v0.9.1, nemodificat)

| ID | Pasaj | Verificare | Rezultat |
|---|---|---|---|
| V-E4-01 | S2 (A1) | „Multe sfori s-au păstrat… unele aproape întregi, altele incomplete… [Convenția] nu s-a pierdut cu totul… S-a pierdut însă, în mare parte, contextul”; paragraful Weaver reia formularea auditului. **Rest:** titlul secțiunii, „Sfoara a rămas, cititorul nu”, păstrează opoziția absolută (propunerea P-S1 din `SERIE-REVIEW.md`). | parțial (textul rezolvat; titlul, propunere) |
| V-E4-02 | S8 (A2) | Confuzia numită: afacerea de familie din 2021 vs. Taste the Corn, „două proiecte distincte”. Confruntat azi cu sursa locală CS-001 (`src/content/studii de caz/01. Alex Matescu/…`, „Gemini Q12 … prezintă afacerea de familie din 2021 drept «Taste the Corn»; sunt proiecte diferite”; fotografiile: Perplexity și ChatGPT, deci „Alți asistenți” e corect la plural). | rezolvat |
| V-E4-03 | S8 (A3) | Atribuire la procesul de adjudecare, nu la o persoană sau la un model; CS-001: „Eroarea nu a fost a sistemelor AI evaluate, ci a procesului de verificare”; „Shopping City Sibiu” susține „standul de porumb din Sibiu”. Decizia lui Alex (exemplul păstrat) respectată. | rezolvat |
| V-E4-04 | S4 (A4) | Incendiul și apa „au distrus sau au deteriorat cea mai mare parte”; eliminarea autorizată în 1933 [17][18]; „Tabelele … au supraviețuit. Formularele, rând cu rând, aproape deloc.” | rezolvat |
| V-E4-05 | S4 (A5) | „a renunțat în 1900 la această diferențiere după presupusa fracțiune de ascendență. Clasificarea după rasă a rămas.” | rezolvat |
| V-E4-06 | S1 (A6) | Regula nodurilor restrânsă la unități; grupuri de noduri simple pentru zeci și mai sus [3]. | rezolvat |
| V-E4-07 | Deschidere, S7 (A7) | „Femeia se folosea de fire… Acosta a avut nevoie să întrebe…”; „poate reuni informații din surse diferite”. | rezolvat |
| V-E4-08 | S8 (A8) | „Primele trei țin de producerea răspunsului, a patra și de evaluarea lui. Lista nu e completă, iar cauzele se pot combina.” Încheierea: „nu permite întotdeauna identificarea sigură a locului…”. | rezolvat |
| V-E4-09 | S2, note (A9) | „Expoziția din 2019 îl prezenta drept singurul caz cunoscut”; AmbigDocs la COLM 2024. | rezolvat |
| V-E4-10 | S7–S8: mecanismul intern al furnizorilor | „Furnizorii nu publică în detaliu felul în care sistemele lor fac această operație. Ce se poate observa e rezultatul.” Cele patru locuri sunt prezentate ca diagnostic posibil, nu ca arhitectură a vreunui produs; metodologia: „Afirmațiile despre sistemele AI nu descriu funcționarea internă a vreunui produs.” | rezolvat |
| V-E4-11 | Metodologie: erorile HTTP | „Paginile Dumbarton Oaks refuză uneori clienții automați; nu e un semn că lipsesc pentru cititori.” | rezolvat |

## E5 (v0.9.2 → v0.9.3)

| ID | Pasaj | Verificare | Rezultat |
|---|---|---|---|
| V-E5-01 | S3 (A1) | Verificarea în două trepte („dacă e valid și dacă drepturile asociate lui permit operația cerută”); RFC 6750 pentru privilegii insuficiente; MCP restrâns la HTTP, autorizarea „opțională în protocol”. | rezolvat |
| V-E5-02 | S4 (A2) | Trei verificări separate (token valid pentru serviciu; drepturi pentru rezervare; perioadă, buget, condiții); confirmarea „privește rezervarea concretă”; „A treia verificare ține de exemplul nostru, nu de vreun standard.” Diagrama `e5-cheia-drepturile-si-mandatul.svg` are aceleași trei trepte. | rezolvat |
| V-E5-03 | S1, Theodulus (A3) | „Relatarea nu spune ce greutate a avut placa la Niceea… Un semn de autoritate nu dovedea toate calitățile invocate de cei care călătoreau cu purtătorul lui.” Formularea auditului ajustată la sursă (justificarea în `change-log.md` v0.9.2). | rezolvat |
| V-E5-04 | S5–S6 (A4) | „Cât de departe ajunge semnalul într-un sistem AI depinde de drepturile componentei compromise și de controalele de după ea.”; „o verificare făcută abia după execuție poate veni prea târziu”. | rezolvat |
| V-E5-05 | S6 (A5) | Măsurile OWASP „se aleg sau se combină după aplicație… Nu sunt etapele aceluiași drum”. Diagrama: „Controale alese după aplicație; nu sunt garanții de securitate completă.” | rezolvat |
| V-E5-06 | S11 (A6) | Curierul nu stabilea conținutul sau decizia; „nici executanții nu stăteau în afara regulilor” (Polo, pedepse la posturile alergătorilor); „Aceste puteri nu vin doar din token”. Formularea auditului ajustată la ce spune Polo. | rezolvat |
| V-E5-07 | S8, nota 18 (A7) | „în relatarea lui Du Camp, răspunsul juriului le scotea de sub articolele 177 și 179 din Codul penal, invocate în proces”; Moffatt: „o singură jurisdicție… Nu e o regulă universală”; nota 18: „nu stabilește o regulă universală privind agenții AI”. | rezolvat |
| V-E5-08 | QA, STATUS (A8) | QA §0/§1 aliniat la deciziile lui Alex; rândul „Dependențe” din QA §0 avea versiunile vechi ale E2–E4, acum actualizat. STATUS rescris în această sesiune. | rezolvat |
| V-E5-09 | S6, „Aici se leagă firul seriei” | **Armonizare cu E4 (cerută).** v0.9.2: „un răspuns greșit nu spune în ce verigă a apărut eroarea: la sursă, la recuperare, la asociere sau la interpretare”. Acum: „doar din răspunsul greșit, nu putem stabili întotdeauna unde a apărut eroarea: la sursă, la recuperare, la asociere, la interpretare sau în mai multe locuri deodată.” „Sau în mai multe locuri deodată” reia „uneori combinate” din E4; nu extinde sensul. C-E5-057. | rezolvat (aplicat) |
| V-E5-10 | S4, Weaver | „Episoadele anterioare au urmat cele trei niveluri…” era mai larg decât seria: E1 și E2 nu folosesc cadrul. Acum: „Al treilea și al patrulea episod au urmat…”. C-E5-041. | rezolvat (ajustat) |
| V-E5-11 | S9, alfabetul Phakpa | „erau valabile doar în teritoriile lui Kublai” vs. S1 și Dang (prin Vér): „folosite”. Acum „folosite”. C-E5-019. | rezolvat (ajustat) |
| V-E5-12 | S8: răspunderea | „Delegarea execuției mută operația. Nu mută de la sine răspunderea.” Capacitate, autorizare, execuție, control, răspundere organizațională și juridică separate; nicio afirmație juridică universală. | rezolvat |

## Seria

| ID | Ce | Verificare | Rezultat |
|---|---|---|---|
| V-S-01 | Progresia | E1 coordonarea → E2 cine plătește → E3 transmiterea fără purtător → E4 ce intră în reprezentare → E5 cine autorizează și cine răspunde. Fiecare final deschide exact întrebarea următoare; E5 închide întrebarea seriei. | rezolvat |
| V-S-02 | Termeni și trimiteri | Cele patru operații (E1) reluate în E3; nivelurile lui Weaver introduse în E3, aplicate în E4, delimitate în E5; „agent AI” redefinit scurt în E1, E3 (necesar pentru lectura independentă). Trimiterile între episoade (E2→E1 scutirile; E3→E1 transport/interpretare; E4→E2 Intu; E4→E3 Weaver; E5→E1, E3, E4) corespund textelor. | rezolvat |
| V-S-03 | Formula deschiderii E2 / E5 | „Primul episod al seriei a urmat mesajul… Acesta rămâne…” în ambele. E5 schimbat: „Să ne oprim la poarta unei stații…”. Reversibil. | rezolvat (ajustat) |
| V-S-04 | Formule E1 S7 / E3 S7 | „moștenește, odată cu…” și „devin vizibile când lipsesc / devine vizibilă când cedează” în ambele. E3 schimbat. | rezolvat (ajustat) |
| V-S-05 | Finalurile E1–E4 | „… e/Este întrebarea episodului următor, *Titlu* (în pregătire)” în toate patru. Convenție de navigare; propunerea P-S2. | deschis (propunere, neblocant) |
| V-S-06 | Text ↔ diagrame | E1 3a/3b, E2 ×2, E3 ×2, E4 ×2, E5 ×2: nicio afirmație de diagramă fără sprijin în text. E1 3a nu are formulele de durată și viteză; textul le are (blocul din S4). | rezolvat |
| V-S-07 | Închiderea prin E1 | E5 S11 revine la curierul cu clopoței din E1 și la întrebarea seriei. | rezolvat |
| V-S-08 | Niciun episod mai categoric decât cel invocat | Găsite și corectate: E5→E4 (V-E5-09), E5→E3/E4 Weaver (V-E5-10), E3→E5 Blanc (V-E3-05), E5 S9 față de propriul S1 (V-E5-11). E5→E1 (paiza „nu întotdeauna necesară”, fragmentarea începută înainte de 1294) consecvent. | rezolvat |

## Ce nu s-a putut verifica sau nu a fost redeschis

- **Redeschise azi:** Vér 2016 p. 45 (extragere brută de text din PDF, fără randare; pasajul Painter citit integral); IEA *Key Questions on Energy and AI* (200); căutare pentru o ediție IEA mai nouă; CS-001 din sursa locală.
- **Nereluate** (verificate la 12–13 decembrie, nemodificate aici): restul surselor E1–E5. Formulările schimbate azi restrâng afirmații existente; nu adaugă fapte noi.
- **Inaccesibile, ca înainte:** Dumbarton Oaks pentru clientul automat (403); textul integral Minetti, Hyland, Medrano și Urton 2018, Field 1994; presa judiciară din 1837; Dang, Cleaves, Allsen (doar prin Vér).
- **În afara acestei sarcini:** drepturile și integrarea imaginilor (sesiunea principală); `REUTILIZARE-CARTE.md`, `IDEI-NEUTILIZATE.md` (neatinse).
