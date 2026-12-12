# Claude Code · Infrastructurile puterii · E1 Yam · revizie 0.9.1 → 0.9.2

Aplică în sesiunea principală remedierea punctuală descrisă mai jos. Acest document conține constatările auditului editorial extern din 12 decembrie 2026 și instrucțiunile de implementare. Verdict pentru v0.9.1 — NEEDS_REVISION, cu intervenții locale. Auditul extern a verificat textul și pasaje din surse, fără recertificarea individuală a tuturor afirmațiilor.

## Bază și limite

Repository `alexmatescu/delamatescu.ro`, ramura main, bază `2b2ff15632c1c40328bac015cb9b4494addf73b6`. Dosar `docs/editorial/infrastructurile-puterii/`. Episod `episod-01-yam-infrastructura/`. Liniile sunt repere din v0.9.1, caută fragmentele dacă au alunecat.

Verifică git status și diferențele locale, citește STATUS.md, apoi draft.md. Dacă o corecție e deja aplicată, verific-o și evită dublarea. Păstrează munca locală și versiunile ulterioare. Consultă doar rândurile relevante din claims.csv, registrul surselor și documentele de control. Nu relansa INIT, cercetarea întregii serii sau un alt audit general. Nu invoca subagenți pentru această revizie. Dacă există un conflict local, izolează-l și continuă restul.

Păstrează cele opt secțiuni, întrebarea despre cal, scena cu clopoței, comparația cu Augustus, titlul, subtitlul, slugul, seoTitle deja aprobat și finalul despre cine plătește viteza. Lasă cartea, ebook-ul, E2–E5 și articolul de blog în afara intervenției. Nu genera imagini, nu publica, nu modifica site-ul și nu executa git add, commit, push ori deploy.

## Corecții obligatorii

### A1 · S6, L167 · C-E1-043, S-024 · Cum au fost identificate cele 14 moduri de eșec

Draftul leagă direct identificarea celor 14 moduri de toate cele peste 1.600 de execuții. Corectează inclusiv registrul. Rezumatul v3 și §3.1 separă eșantionul de dezvoltare de setul complet.

Text propus — „Pentru a construi o clasificare a erorilor, Mert Cemri și colegii săi au analizat în detaliu 150 de execuții din cinci medii de dezvoltare pentru sisteme cu mai mulți agenți. Au identificat 14 moduri de eșec, grupate în trei categorii. Setul complet de date cuprinde peste 1.600 de execuții adnotate din șapte medii. [17]”

Păstrează exemplele celor trei categorii dacă ajută lectura. Actualizează localizatorul numai dacă ai verificat pasajul respectiv. Sursă https://arxiv.org/html/2503.13657v3 și https://arxiv.org/abs/2503.13657v3.

### A2 · S2, L89 · C-E1-008, S-011 · Tăblițele de la Persepolis

Rezumatul Hyland citat susține deplasările mesagerilor și datarea. Nu specifică rațiile de drum. Restrânge formularea la ce documentează rezumatul. „Tăblițele administrative de la Persepolis consemnează mai multe călătorii ale unor mesageri expres, numiți pirradaziš, între curtea lui Darius I și Sardes, în 495–494 î.Hr. [6]” Nu căuta o nouă sursă doar pentru a păstra detaliul secundar. Actualizează registrul și limita dovezii. https://www.biblioiranica.info/the-achaemenid-messenger-system-and-the-ionian-revolt/

### A3 · Deschidere, L69 · C-E1-070, 026 · Două etape ale călătoriei

Citatul despre trap și caii proaspeți din cap. IX descrie drumul spre tabăra lui Batu, 26 februarie – 4 aprilie. Media calculată de Painter se referă la drumul de la Batu spre Sira Ordu, 8 aprilie – 22 iulie. Marchează trecerea explicit. „În drum spre tabăra lui Batu, Carpini povestește că […] [4]. Pe următoarea porțiune, de la tabăra lui Batu până la Sira Ordu, George D. Painter a estimat o medie de aproximativ 48 km pe zi, potrivit lui Márton Vér. [9]” Nu muta citatul între segmente. Verifică formularea română și locul elipsei, fără paranteze de lucru în textul final. https://depts.washington.edu/silkroad/texts/carpini.html cap. IX și Vér p. 45.

### A4 · L75–77, 105, 109–115, 132 · C-E1-024–026, 030, 071–074 · Ce poate demonstra ștafeta

- La L77, distinge viteza instantanee de viteza medie pe distanțe mari. Propunere — „Schimbarea calului nu mărește viteza lui de galop. Îi permite însă mesajului să înainteze și în orele în care primul cal trebuie să se odihnească.” Elimină superlativele fără comparație documentată „una dintre cele mai bine documentate” și „tot mai des întâlnită”.
- La L105, atribuie etapa de o zi descrierii lui Polo. Evită transformarea ei într-o regulă pentru întregul imperiu. La L109–113, elimină „Pe aceleași drumuri” și „Caii erau, în linii mari, aceiași”. Sursele provin din locuri și epoci diferite. Folosește „Relatările despre Yam descriu ritmuri de deplasare foarte diferite.” Prezintă prioritatea, relieful și disponibilitatea cailor doar în limitele dovezilor. Nu pretinde că datele izolează efectul fiecărei variabile. Păstrează unitățile, domeniul și atribuirea fiecărei estimări. Cele 200–250 de mile aparțin relatării lui Polo despre ștafetă.
- La L115, elimină „orice călăreț singur” și comparația absolută om–cal. Încheie după „zece zile de drum. [12]” sau adaugă „Fiecare alerga trei mile. Vestea mergea mai departe.”
- La L132, o întârziere la o stație se adună o dată. „Dacă la fiecare schimb s-ar pierde un sfert de oră, patru schimburi ar adăuga o oră la drum.” Păstrează caracterul ipotetic și formula corectă L128–129.

Dovezi — Vér pp. 45–46 https://doktori.bibl.u-szeged.hu/id/eprint/2926/19/Marton.Ver..PDF și Polo, cartea II, cap. XXVI https://www.gutenberg.org/cache/epub/10636/pg10636-images.html.

### A5 · S6, L146–167 · C-E1-009, 039–040, 044–045, 075–076 · Limitele analogiei

- Suetonius 49.3 spune că mesagerul putea fi întrebat. Folosește „putea oferi lămuriri”, fără a atribui lui Augustus o teorie a interpretării. Delimitează exemplul han–guvernator drept o simplificare a transportului unei scrisori. Elimină generalizarea că orice interpretare ori acțiune se petrecea exclusiv la capete.
- La L150 separă colaborarea secvențială de cea paralelă. „Uneori, un agent preia rezultatul altuia. Alteori, mai mulți agenți explorează în paralel întrebări diferite, iar un coordonator le reunește răspunsurile. [13][14]” Arată că o eroare se poate propaga. Păstrează observația despre greșeala care la capăt nu mai arată ca o greșeală. Evită să spui că fiecare sistem amplifică erorile.
- Elimină reluarea tezei din L154 dacă rămâne redundantă. La L162 înlocuiește „Decretul imperial” cu „Rutele și stațiile organizate de administrație”, iar pentru AI „Pașii pot fi stabiliți în cod sau aleși dinamic de model, în limitele instrumentelor disponibile [13][14]”. Elimină „Al doilea rând contează cel mai mult”. Păstrează exemplul celor 50 de subagenți ca observație Anthropic despre propriile versiuni timpurii.
- La L169 precizează că permisiunile și implementarea limitează operațiile efective. Formulare scurtă — „Specificația MCP cere aplicației gazdă să obțină consimțământul explicit al utilizatorului înainte de apelarea unui instrument. Aplicarea acestei reguli depinde de implementare. [15]” Lasă analiza guvernanței pentru E5.

Surse — Suetonius, Augustus 49.3 [7], https://www.anthropic.com/engineering/building-effective-agents , https://www.anthropic.com/engineering/multi-agent-research-system , https://modelcontextprotocol.io/specification/2026-07-28 .

### A6 · L67, L183 și L213 · Claritate și stare editorială

- Condensează fiziologia la o frază, cu atribuire indirectă explicită. „Potrivit rezumatelor studiului lui Alberto Minetti, mai multe rețele de poștă călare, inclusiv cea mongolă, au ajuns prin încercări la distanțe între stații apropiate de optimul fiziologic al calului. [3][9]” Păstrează precizarea din bibliografie privind accesul indirect. Mută C-E1-027 din S4 la Deschidere dacă pasajul rămâne aici. Corelează cu C-E1-069.
- Înlocuiește „gospodăriile obligate să le furnizeze” cu „gospodăriile care trebuiau să asigure caii pentru stații. [12]”. În C-E1-038 distinge obligația reținută în E1 de analiza costului rezervată E2. Nu reintroduce discuția economică.
- Verifică dacă L213 „Articol publicat” este un subsol obligatoriu generat de fluxul de publicare. Dacă e text liber, folosește un subsol neutru de draft. Păstrează convenția obligatorie dacă există, semnalând-o în QA. Nu declara publicarea.

## Control final și predare

1. Salvează modificările în draft.md v0.9.2, cu istoric și dată reală. Nu avansa automat data verificării tuturor surselor. Păstrează datele inițiale când nu ai redeschis sursa.
2. Actualizează doar rândurile afectate din claims.csv și surse/registru-surse.md. Verifică ID-urile după enunț. Păstrează istoricul eliminărilor. Pentru linkuri nesigure folosește, dacă e verificată, varianta de rezumat Cambridge pentru [10] și [11]. Nu inventa localizatori.
3. Validează local YAML, CSV cu 19 coloane și ID-uri unice, corespondența numerelor citate cu bibliografia, linkurile interne și coerența text–schemă–imagini.md. Nu impune păstrarea numărului de citări. În 0.9.1 existau 72 de rânduri, 17 referințe bibliografice distincte și 46 de trimiteri în corp.
4. Adaugă rezultatele A1–A6 în change-log.md și qa.md. Păstrează audit-editorial.md pentru 0.9.0. În STATUS.md înregistrează auditul extern țintit al 0.9.1, commitul 2b2ff15 și starea reală a 0.9.2. Actualizează numai BL-016 în docs/BACKLOG.md dacă a rămas în urmă. Separă QA intern, audit extern, aprobare Alex și publicare.
5. Nu revendica un audit independent al propriei revizii. Notează separat imaginile și drepturile rămase deschise. Verifică git diff --check și lista fișierelor modificate. Predă un tabel scurt cu rezolvarea fiecărui punct, dovezile reverificate și ce necesită decizia lui Alex. Oprește-te la predarea draftului.
