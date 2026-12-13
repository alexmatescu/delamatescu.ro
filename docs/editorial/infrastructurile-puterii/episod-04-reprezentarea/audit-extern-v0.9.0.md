# Audit independent — Infrastructurile puterii, episodul 4

Data: 13 decembrie 2026. Versiunea analizată: draft 0.9.0, din 12 decembrie 2026.

Repository: `alexmatescu/delamatescu.ro`. Referință fixă: `1ad7aa0f35d2b4af823dbc757fc22a3090bae3c7`.

Dosar: `docs/editorial/infrastructurile-puterii/episod-04-reprezentarea/`.

## Verdict

**NEEDS_REVISION înainte de publicare.** Structura și teza merită păstrate. Este necesară o revizie punctuală a afirmațiilor și a exemplelor, urmată de actualizarea registrului și a QA. Nu recomand rescrierea integrală sau reluarea întregii documentări.

Auditul a confruntat draftul cu `claims.csv`, `qa.md`, planul, surse externe și materialele Lab citate. Verificarea externă a fost concentrată pe afirmațiile care susțin argumentul. Nu certifică independent fiecare cifră sau fiecare document din bibliografie. Nu au fost modificate fișierele repository-ului.

## Ce funcționează

- Scena Acosta introduce firesc problema înregistrării și a cititorului.
- Succesiunea khipu → cartele → modelarea datelor → identitatea în AI dezvoltă aceeași întrebare fără să pretindă o genealogie tehnică directă.
- Exemplul recensământului arată că selecția categoriilor precedă prelucrarea.
- Datele F3 sunt delimitate temporal; rezultatele despre patru sisteme care contopesc identitățile și unul care le separă apar în articolul Lab citat. Nu este necesară înlocuirea lor automată cu cea mai recentă măsurare.
- Finalul pregătește E5 prin trecerea de la reprezentare la acțiune și răspundere.

## Corecții necesare

### A1 — Conservarea materială nu este completă, iar pierderea sensului nu este totală

**Prioritate P1.** S2, C-E4-025 și pasajele despre dispariția convenției.

Draftul prezintă în S1 un khipu incomplet, apoi afirmă că sforile au ajuns întregi și că problema nu mai este tehnică, ci semantică. Contradicția este internă. În plus, chiar articolul descrie citirea numerică și descifrări parțiale; convenția nu poate fi declarată integral dispărută.

Propunere:

> Chiar și acolo unde șnururile și nodurile s-au păstrat bine, conservarea obiectului nu garantează recuperarea sensului. Putem citi unele valori numerice fără să știm întotdeauna ce numără. Distincția lui Weaver ne ajută să formulăm această diferență, deși aici o aplicăm păstrării și interpretării unui artefact.

Înlocuiește și opoziția absolută dintre sforile păstrate și convenția pierdută. Menționează pierderea contextului și limitele descifrării. Păstrează în registru statutul de analogie.

### A2 — Confuzia dintre două proiecte trebuie numită

**Prioritate P1.** S8, C-E4-057.

Formularea „a prezentat o afacere de familie din 2021 drept un alt proiect al aceleiași persoane” nu arată ce este greșit. Studiul de caz spune explicit că Gemini Q12 a prezentat afacerea din 2021 drept Taste the Corn, deși sunt proiecte diferite.

Propunere:

> Un asistent a confundat afacerea de familie din 2021 cu Taste the Corn, două proiecte distincte. Alte răspunsuri au asociat unui text corect fotografia altui om.

Sursă: [CS-001, §29, explicațiile matricei F3](https://delamatescu.ro/lab/studii-de-caz/tabula-rasa-entity-resolution-studiu-de-caz).

### A3 — Atribuirea erorii despre porumb depășește dovada

**Prioritate P1.** S8, C-E4-058.

Episodul afirmă că autorul a considerat propriul proiect o invenție. CS-001 folosește o voce asumată la persoana întâi, dar precizează și că verificarea a ajuns la subiect abia după formularea verdictelor inițiale. Documentează sigur o eroare a procesului de verificare; nu justifică atribuirea neechivocă unei persoane sau demonstrarea unei erori exclusiv umane. Nu este justificată nici mutarea automată a culpei asupra unui anumit AI.

Propunere:

> Și verificarea poate greși. În adjudecarea studiului, asocierea cu Taste the Corn a fost inițial tratată drept confabulare, deoarece nu se potrivea cu profilul deja documentat. Proiectul era real. Eroarea a fost corectată înainte de publicare: verdictul inițial fusese formulat după plauzibilitate, înainte de verificarea dovezilor.

Sursă: [CS-001, §15, „O eroare de verificare, corectată înainte de publicare”](https://delamatescu.ro/lab/studii-de-caz/tabula-rasa-entity-resolution-studiu-de-caz).

### A4 — Pierderea recensământului nu se reduce la incendiul din 1921

**Prioritate P1.** S4, C-E4-042.

Arhivele Naționale disting distrugerile și deteriorările provocate de incendiu și apă de eliminarea ulterioară a documentelor. Formularea actuală comprimă procese diferite într-un singur eveniment. De asemenea, „despre milioanele de americani [...] știm [...] și mai puțin” extinde pierderea unui fond documentar la întreaga cunoaștere despre acei oameni.

Propunere:

> Incendiul din 1921 și apa folosită la stingere au distrus sau deteriorat numeroase formulare ale recensământului din 1890. Eliminarea ulterioară a documentelor rămase a contribuit la pierderea aproape integrală a înregistrărilor individuale. Tabelele publicate au supraviețuit; pentru majoritatea persoanelor, înregistrarea individuală din acest recensământ nu mai poate fi consultată.

Sursă suplimentară: [National Archives, 1890 Census, Delaware — Background](https://www.archives.gov/research/census/1890/1890-delaware.html). Nu este nevoie de procente noi în articol.

### A5 — Precizează întrebarea abandonată în 1900

**Prioritate P1, ambiguitate factuală.** S4, C-E4-038.

„Biroul a renunțat cu totul la întrebare în 1900” poate fi citit ca renunțare la clasificarea rasială în general. Pasajul lui Willcox privește clasificarea după presupusul grad de ascendență mixtă.

Propunere:

> În 1900, recensământul a abandonat această diferențiere după presupusul grad de ascendență mixtă, păstrând clasificarea rasială.

Sursă: [Willcox, 1904, pasajul despre clasificările din 1890 și 1900](https://www.gutenberg.org/cache/epub/59802/pg59802-images.html). Păstrează categoriile ca obiect istoric al criticii, nu ca descrieri biologice validate.

### A6 — Restrânge regula nodurilor la poziția unităților

**Prioritate P2, precizie tehnică.** S1, C-E4-008.

Unu reprezentat prin nod în opt și valorile 2–9 prin noduri lungi descriu poziția unităților. În pozițiile superioare se folosesc noduri simple. Contextul pozițional există deja; lipsește precizarea locală.

Propunere:

> La unități, unu se reprezintă printr-un nod în formă de opt, iar doi până la nouă prin noduri lungi. La zeci, sute și ordinele superioare se folosesc grupuri de noduri simple.

Coroborare: [Khipu Field Guide, Khipu Signs and Schematics](https://khipufieldguide.com/guidebook/KhipuSigns.html).

### A7 — Inferențele din scena Acosta trebuie să rămână vizibile

**Prioritate P2.** Deschidere și S7, C-E4-005 și C-E4-054.

Registrul admite explicit că Acosta nu spune că nu putea citi sforile. Draftul transformă inferența în certitudine. Nici folosirea lor de către femeie nu demonstrează singură un cod comun integral cu toți khipukamayuq-ii sau o scriere narativă descifrată.

Propunere pentru deschidere:

> Femeia se folosea de fire ca să-și susțină mărturisirea. Acosta a avut nevoie să întrebe ce însemnau unele dintre ele.

Pentru analogia cu AI, vorbește despre cunoașterea convențiilor și a contextului de folosire. Înlocuiește „le reunește pe toate” cu „poate reuni informații din surse diferite”.

### A8 — Separă erorile sistemului de erorile evaluării

**Prioritate P2.** S8, C-E4-055–059.

Sursa, recuperarea și asocierea sunt niveluri ale producerii răspunsului; verificarea ulterioară este un nivel al evaluării. Pot fi discutate împreună, dar trebuie explicată diferența. Lista nu constituie o taxonomie exhaustivă și cauzele se pot combina.

Încheiere recomandată:

> Același răspuns greșit poate rezulta din cauze diferite, uneori combinate. Răspunsul final, luat singur, nu permite întotdeauna identificarea sigură a mecanismului; sunt necesare și sursele, condițiile de recuperare și dovezile verificării.

Aceasta păstrează prudența metodologică fără afirmația absolută „nimeni nu poate spune”.

### A9 — Actualizează două calificări ale surselor

**Prioritate P2.** C-E4-019 și C-E4-053.

- „Singurul caz cunoscut” trebuie ancorat în momentul sursei: „expoziția din 2019 îl prezenta drept...”. Nu afirm că au fost demonstrate între timp alte cazuri; observația este despre datarea unei afirmații de exhaustivitate.
- AmbigDocs este publicat la COLM 2024. Actualizează metodologia, nota 18 și registrul; nu îl descrie exclusiv ca preprint. [Pagina oficială a lucrării](https://proceedings.colm.cc/paper_files/paper/2024/hash/5358d1e6138dff5718c5e9790f5fa593-Abstract-Conference.html).

## Verificări rămase înainte de publicare

1. **Contreras / arXiv:2607.00185v2, C-E4-049.** Accesul direct la documentul primar nu a reușit în acest audit. O pagină oglindă indexează versiunea 2 și informații compatibile cu draftul; alte pagini descriu versiunea 1. Nu există aici temei pentru declararea sursei drept inventată sau înlocuirea cifrelor v2 cu cifre v1. Solicită păstrarea unei copii a v2 și a pasajelor care susțin 619 khipu-uri, 54.403 șnururi, 110.677 noduri și observația despre cele 18 etichete. Până atunci, verificarea independentă rămâne incompletă.
2. **Dumbarton Oaks.** Unele pagini au întâmpinat protecție anti-automatizare. Nu confunda această limită cu un link defect pentru cititori. Pentru afirmațiile esențiale păstrează extrase verificabile, sursa și data consultării.
3. **Imagini.** QA consemnează că drepturile imaginilor documentare nu sunt încă verificate. Închide acest punct înainte de publicare, inclusiv autor, licență și credit. Pentru copertă recomand o scenă umană de consultare a unui khipu, în continuitatea E1–E3; transformarea nodurilor într-o rețea digitală riscă să sugereze o evoluție tehnică directă pe care textul o respinge.

## Ajustări editoriale opționale

Păstrează exemplele și reduce încărcarea numerică în corpul articolului. Numărul de șnururi și noduri din baza modernă poate sta în notă; esențială este diferența dintre regularitatea artefactelor și regularitatea catalogării. La fel, întrecerea tabulatoarelor nu are nevoie de toate duratele pentru a susține argumentul.

Formularea „Internetul e mediul pe care Kent îl anticipa” ar fi mai exactă ca „Internetul extinde problema descrisă de Kent”. Pentru identificatori, precizează „un identificator local”, deoarece existența unor identificatori partajați între sisteme nu trebuie exclusă prin generalizare.

## Prompt pentru Claude Code

```text
Lucrează pe episodul 4 al seriei infrastructurile-puterii, în mod de revizie după audit extern. Citește instrucțiunile agentului și STATUS.md, apoi acest raport. Baza auditată este draftul 0.9.0 de la commit 1ad7aa0f35d2b4af823dbc757fc22a3090bae3c7. Dacă între timp au apărut schimbări, compară-le cu observațiile înainte să aplici corecțiile.

Păstrează structura, scena documentară, teza și puntea spre E5. Aplică punctual A1–A9, verificând în surse fiecare reformulare factuală. Nu atribui unei persoane sau unui model eroarea de adjudecare Taste the Corn fără dovadă explicită. Distinge nivelurile producerii răspunsului de evaluarea răspunsului.

Pentru Contreras verifică exact versiunea 2 și păstrează pasajele-suport; nu amesteca versiunile. Dacă nu o poți consulta, consemnează limita fără să inventezi verificarea. Nu trata o protecție anti-bot ca dovadă că sursa nu există.

Actualizează draft.md, claims.csv, qa.md și STATUS.md conform convențiilor proiectului. Pentru fiecare observație raportează: acceptată și rezolvată / rezolvată deja / contestată cu dovadă / verificare blocată. QA trebuie să reflecte problemele închise și cele încă deschise, fără PASS automat. Verifică consistența referințelor, a ID-urilor și a metadatelor după modificări.

Lasă cartea, ebook-ul AI Visibility, CRANDIT și scannerul în afara sarcinii. Nu publica, nu face commit, push sau deploy. La final livrează lista schimbărilor și verificărilor rămase. Evită reluarea cercetării întregii serii.
```

## Criteriu de închidere

Problemele A1–A5 sunt rezolvate în text și registru; A6–A9 au răspuns documentat; afirmațiile bazate pe surse inaccesibile au dovezi consultabile sau sunt reformulate/îndepărtate explicit; drepturile imaginilor sunt închise. Abia apoi se poate propune READY_FOR_EDITORIAL_REVIEW. Acest statut nu înlocuiește aprobarea autorului pentru publicare.
