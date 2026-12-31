---
title: "De la rețeaua Yam la agenții AI: cum infrastructura informației extinde puterea"
subtitle: "Infrastructurile puterii, episodul 1 din 5"
description: "Cum funcționa rețeaua mongolă Yam, de ce viteza unui mesaj aparține rețelei, nu calului, și unde se oprește comparația cu agenții AI."
document_type: "article"
version: "0.9.5"
status: "Draft"
author: "Alex Matescu"
author_url: "https://delamatescu.ro/despre"
organization: "AI Visibility Lab"
organization_url: "https://delamatescu.ro/lab"

date_created: "2026-12-11"
date_published: null
date_modified: "2026-12-31"
last_reviewed: "2026-12-11"

language: "ro-RO"
canonical: "https://delamatescu.ro/lab/articole/de-la-reteaua-yam-la-agentii-ai"
image: "/images/lab/de-la-reteaua-yam-la-agentii-ai/e1-coperta-schimb-de-cai.webp"
image_alt: "Ilustrație conceptuală: la o stație din stepă, un curier abia sosit pe un cal obosit, lângă un om care ține un cal odihnit, înșeuat; în fundal, un îngrijitor duce fân."

category: "AI Ecosystem"
article_type: "Analiză"
purpose: "Primul episod al seriei „Infrastructurile puterii”: analiză editorială despre felul în care o infrastructură de comunicare face posibilă coordonarea la o scară pe care niciun participant nu o atinge singur, pornind de la rețeaua mongolă Yam și precedentele ei, cu o comparație funcțională, delimitată, cu agenții AI. Nu este un experiment al Lab-ului, nu reconstituie istoria militară a imperiului și nu susține că rețelele istorice sunt strămoșii tehnici ai sistemelor AI."

audience:
  - "cititori interesați de istoria infrastructurilor și de AI"
  - "profesioniști care evaluează sisteme de agenți AI"
keywords:
  - "rețeaua Yam"
  - "Imperiul Mongol"
  - "poșta mongolă"
  - "Drumul Regal persan"
  - "cursus publicus"
  - "infrastructura informației"
  - "agenți AI"
  - "sisteme multi-agent"
  - "orchestrarea agenților"
  - "Model Context Protocol"
related_topics:
  - "istoria comunicațiilor"
  - "coordonare și infrastructură"
  - "agenți AI și instrumente"
related_articles:
  - title: "Anatomia declinului (Ep. 3) – Mongolii și imperiul sfâșiat după Kublai Han"
    url: "https://delamatescu.ro/blog/anatomia-declinului-ep-3-mongolii-si"
  - title: "De la web visibility la machine accessibility: ce se schimbă când AI-ul nu mai doar citește internetul, ci acționează în el?"
    url: "https://delamatescu.ro/lab/articole/de-la-web-visibility-la-machine-accessibility"
version_history:
  - version: "0.9.5"
    date: "2026-12-31"
    status: "Draft"
    change: "Exemplul „telefonul fără fir” în secțiunea „De la curier la agent”, la cererea autorului."
  - version: "0.9.4"
    date: "2026-12-31"
    status: "Draft"
    change: "Actualizare editorială de ritm: fraze legate, mai puține pauze, ton mai editorial în corpul articolului. Fără afirmații, surse sau trimiteri noi."
  - version: "0.9.3"
    date: "2026-12-13"
    status: "Draft"
    change: "Integrarea imaginilor: coperta (frontmatter image/image_alt și în corp, cu legendă), diagrama ștafetei în locul schemei text din S4 (formulele duratei și vitezei păstrate ca text), diagrama curier–agent în S6. Fără alte modificări de conținut."
  - version: "0.9.2"
    date: "2026-12-12"
    status: "Draft"
    change: "Revizie punctuală după auditul editorial extern al v0.9.1 (A1–A6): eșantionul celor 14 moduri de eșec, tăblițele de la Persepolis, segmentul Carpini, limitele dovezilor despre viteză, limitele analogiei, fiziologia condensată."
  - version: "0.9.1"
    date: "2026-12-11"
    status: "Draft"
    change: "Revizie după auditul editorial independent (P1–P16): deschidere nouă, comparația Carpini–Rubrouck corectată, material E2/E5 scos, surse primare noi (Xenofon, Carpini), secțiunea despre agenți rescrisă."
  - version: "0.9.0"
    date: "2026-12-11"
    status: "Draft"
    change: "Prima versiune completă, cu registru de afirmații și verificare factuală internă."
---

*Documentare încheiată la 11 decembrie 2026. Analiză editorială bazată pe surse istorice și pe documentație tehnică publică; nu este un experiment al AI Visibility Lab.*

![Ilustrație conceptuală: la o stație din stepă, un curier abia sosit pe un cal obosit, lângă un om care ține un cal odihnit, înșeuat; în fundal, un îngrijitor duce fân.](./imagini/e1-coperta-schimb-de-cai.webp)

*Ilustrație conceptuală a unui schimb de cai într-o rețea de poștă călare, generată cu AI. Scena folosește repere istorice generale, fără a reprezenta o reconstituire documentată a unei stații Yam.*

Cât de repede poate alerga un cal?

Întrebarea pare să ceară o cifră de cronometru, însă o asemenea cifră descrie doar efortul scurt al unui animal odihnit, iar cine trebuie să ducă un ordin peste o mie de kilometri are nevoie să știe cât poate merge calul astăzi fără să-l piardă pentru mâine.

Tocmai această întrebare i-o atribuie Xenofon, autor grec din secolul al IV-lea î.Hr., regelui persan Cirus, care ar fi aflat întâi cât poate parcurge un cal într-o zi fără să fie istovit și abia apoi ar fi construit stații de poștă la o zi de drum una de alta, cu cai de schimb, îngrijitori și un om care să primească scrisorile și să le trimită mai departe. [2] *Ciropedia* e un portret idealizat, iar Xenofon povestește lucrul din auzite, dar întrebarea rămâne cea potrivită. Multe secole mai târziu, mai multe rețele de poștă călare, inclusiv cea mongolă, ajunseseră prin încercări la distanțe între stații apropiate de optimul fiziologic al calului, după cum arată rezumatele unui studiu publicat de Alberto Minetti în *Nature*. [3][9]

Ritmul unui drum obișnuit îl aflăm de la franciscanul Giovanni da Pian del Carpine, trimisul papei la mongoli, care a pornit în 1246 din tabăra lui Batu spre Sira Ordu, unde urma să fie ales noul mare han. Pe ultima parte a drumului, scrie el, se trezeau în zori și mergeau până noaptea fără oprire, „cât de repede puteau caii la trap”, cu cai proaspeți de obicei în timpul zilei. [4] George D. Painter a estimat pentru porțiunea parcursă între 8 aprilie și 22 iulie o medie de aproximativ 48 de kilometri pe zi, [9] iar Carpini era un oaspete condus în grabă, care folosea caii rețelei fără să fie el însuși un mesaj urgent.

Mesajele care nu puteau aștepta aveau alt regim. Să ne imaginăm, în a doua jumătate a secolului al XIII-lea, un călăreț care se apropie de o stație de poștă pe un drum al Marelui Han. Nu știm cum îl chema și nici ce scrie în scrisoarea lui, dar știm ce îl aștepta, dacă dăm crezare lui Marco Polo: clopoțeii de la brâul curierului se auzeau de departe, așa că la stație îl întâmpinau un cal odihnit, gata înșeuat, și un om echipat la fel, care lua scrisoarea și pornea în galop, cu abdomenul, pieptul și capul strâns legate cu benzi ca să reziste drumului. [12]

Calul obosit și omul care l-a adus rămân în urmă, în timp ce mesajul pleacă mai departe.

Polo vorbește despre 200–250 de mile parcurse într-o zi. [12] E cifra unui călător care vede în poșta hanului „cea mai mare măreție văzută vreodată”, însă ceea ce descrie el este ritmul unei succesiuni de cai, fiecare alergând o singură etapă. Schimbarea calului nu mărește viteza galopului, dar îi permite mesajului să înainteze și în orele în care primul cal trebuie să se odihnească. Rețeaua mongolă de stații, numită Yam, nu a fost prima de acest fel, iar felul în care funcționa arată și unde se oprește comparația cu agenții AI.

## Un imperiu mai mare decât drumul unui om

O compilație academică a suprafețelor imperiilor istorice, construită pe datele politologului Rein Taagepera, plasează apogeul Imperiului Mongol în jurul anului 1270, la aproximativ 24 de milioane de kilometri pătrați, cea mai mare întindere dintre imperiile terestre contigue din compilație, care lasă deoparte imperiile maritime europene, risipite pe glob. [1] Cifrele mai mari din presa populară depind de ce se numără și pentru ce an.

Ce înseamnă o asemenea întindere pentru cine conduce? Un ordin trebuie să ajungă la un guvernator, iar vestea unei revolte trebuie să ajungă înapoi înainte ca revolta să se extindă. Pentru o cucerire ajunge, uneori, o armată care se deplasează, însă administrarea cere un flux de informație care se repetă zi de zi, în ambele sensuri, între centru și margini, pe distanțe pe care un călător le străbate în luni.

## Mongolii nu au inventat ștafeta

Cirus al lui Xenofon nu e singurul precedent. Herodot, în secolul al V-lea î.Hr., numără 111 popasuri pe Drumul Regal dintre Sardes și Susa, cam 90 de zile de mers pentru un călător obișnuit, [5] iar în alt pasaj povestește cum vestea înfrângerii de la Salamina a pornit spre Persia printr-un sistem de oameni și cai așezați la intervale, câte un om și un cal pentru fiecare zi de drum, pe care nici zăpada, nici ploaia, nici arșița, nici noaptea nu-i opreau. Herodot îl compară cu ștafeta cu torțe a grecilor și îi dă numele persan de *angareion*. [5]

Herodot și Xenofon privesc Persia ca greci, dar curierii imperiali apar și în tăblițele administrației ahemenide de la Persepolis, care consemnează mai multe călătorii ale unor mesageri expres, numiți *pirradaziš*, între curtea lui Darius I și Sardes, în 495–494 î.Hr. [6]

La Roma, potrivit lui Suetonius, Augustus a pus întâi tineri la intervale scurte pe drumurile militare, apoi a trecut la trăsuri, cu care același om ducea depeșa pe tot drumul, pentru ca cel care o aducea să poată fi și întrebat, la nevoie. [7] Un asemenea mesager putea oferi nu doar o scrisoare, ci și lămuriri, iar la această alegere ne vom întoarce.

Pentru mongoli, modelul cel mai apropiat era cel răsăritean, sistemul lor fiind considerat în general o preluare a rețelei chinezești de stații numite *yi*, transmisă prin consilieri și administratori uiguri și kitani. [10] În Asia Centrală, sisteme de cai de poștă sunt atestate cel puțin din secolul al VII-lea, iar documente uigure din perioada premongolă arată ordine de punere la dispoziție a cailor. [9] Mongolii au moștenit așadar o tradiție, pe care au extins-o și au legat-o într-o singură rețea.

## Cum funcționa Yam

Curieri existau deja, în unele părți ale imperiului, sub Ginghis Han (domnie 1206–1227), însă fiul său Ögödei (domnie 1229–1241) a reorganizat serviciul și a conectat rețelele regionale. [9] *Istoria secretă a mongolilor*, cronica mongolă a secolului al XIII-lea, păstrează argumentul reformei: până atunci, spune Ögödei, solii care călătoreau în grabă umblau liberi printre oameni, cereau ce le trebuia pe unde treceau, înaintau încet și erau o povară pentru populație. Soluția era ca oameni numiți din unitățile de câte o mie să conducă stațiile și să îngrijească caii, cu o stație la fiecare etapă, iar mesagerii să nu mai intre printre oameni decât pentru treburi urgente. [8] Reforma promitea mesaje mai rapide și mai puțini mesageri pe capul oamenilor.

Era nevoie și de acord politic. Ögödei îi cere fratelui său mai mare, Chagatai, să aprobe măsurile, iar acesta răspunde că își va lega stațiile de ale lui Ögödei și că Batu, în vest, le va lega pe ale sale de ale lui. [8] Fiecare ramură a familiei domnitoare controla o parte din teritoriu, iar continuitatea mesajului depindea de continuitatea acestui acord.

La fiecare stație trebuiau să fie douăzeci de îngrijitori de cai, iar numărul cailor de poștă, al animalelor pentru hrană și al căruțelor era fixat de la centru. [8] Când își enumeră faptele domniei, Ögödei pune stațiile pe locul al doilea, imediat după cucerirea Chinei de Nord. [8] Izvoarele chineze, care datează ordinele despre poștă în 1229 și anunțarea oficială a sistemului în 1234, sugerează totuși că povestirea cronicii contopește două momente. [9]

Cercetătorii disting o poștă cu cai, obișnuită, una cu căruțe pentru mărfuri, esențială pentru aprovizionarea capitalei Karakorum, și una pentru urgențe. Stația dădea călătorului autorizat cai, hrană, băutură și adăpost, iar autorizarea avea semnele ei, între care tăblițele numite *paiza*, deși una nu era întotdeauna necesară. [9]

Marco Polo scrie despre stații la fiecare 25–30 de mile pe drumurile principale și la 35–45 de mile în ținuturile pustii, unele cu câte 400 de cai. [12] Mai grăitor decât aceste cifre, care sunt impresii de călător, e faptul că Polo numește distanța dintre două stații „drumul unei zile”, așa că în descrierea lui, ca la Cirus al lui Xenofon, etapa dintre stații e măsura unei zile de drum obișnuit.

## Viteza aparține rețelei, nu calului

**O rețea de stații poate duce un mesaj cu o etapă pe zi sau cu multe etape pe zi, iar diferența o face felul în care îi schimbă purtătorul.**

Relatările despre Yam descriu ritmuri de deplasare foarte diferite. Istoricul David Morgan estimează că traficul obișnuit al poștei mongole parcurgea în jur de 40 de kilometri (25 de mile) pe zi, cam o etapă, în timp ce Carpini, oaspete condus în grabă, a ajuns, cum am văzut, la o medie de circa 48. Alt trimis european, Guillaume de Rubrouck, schimba caii de două-trei ori pe zi și a parcurs pe o porțiune a drumului în jur de 96 de kilometri pe zi, adică două-trei etape. Pentru curierii urgenți, cifra dată de Polo pentru ștafeta călare, de 200–250 de mile pe zi, are un corespondent la istoricul persan Rashīd al-Dīn, care vorbește de 60 de farsakh, aproximativ 200 de mile după calculul lui Morgan. [9][12] Cifrele extreme sunt afirmații ale surselor, nu cronometrări, și toate vin din regiuni și decenii diferite.

Sursele nu permit izolarea efectului fiecărui factor, însă indică totuși câțiva: rangul și urgența călătoriei, numărul de schimburi de cai pe zi și distanța dintre stații, mai mare, la Polo, în ținuturile pustii. [9][12]

Polo descrie și forma cea mai simplă a mecanismului: între stațiile pentru cai, la fiecare trei mile, hanul ținea alergători pe jos, cu centuri pline de clopoței, iar fiecare alerga numai cele trei mile până la următorul, care prelua pe loc ce i se dădea și pornea mai departe. Astfel, scrie Polo, hanul primea într-o zi și o noapte vești de la o distanță de zece zile de drum. [12]

Schematic, mecanismul arată așa:

![Schemă: un mesaj trece prin stațiile A, B și C. La stația B, calul obosit se oprește, iar un cal odihnit preia etapa următoare. Predarea cere timp. Și curierul poate fi schimbat, în funcție de organizarea ștafetei.](./imagini/stafeta-yam-mesajul-continua.svg)

*Schemă simplificată după* Istoria secretă a mongolilor *§279–280 și Marco Polo, cartea a II-a, cap. 26. Distanțele și numărul cailor variau; schema nu e la scară.*

Calculul rămâne simplu: durata totală = timpul de mers pe toate etapele + timpul pierdut la fiecare predare, iar viteza medie = distanța totală ÷ durata totală.

Schema arată și unde se poate pierde câștigul, pentru că etapele scurte îi permit fiecărui cal să alerge tare, dar fiecare predare adaugă un timp mort. Dacă la fiecare schimb s-ar pierde, de pildă, un sfert de oră, patru schimburi ar adăuga o oră la drum, și de aceea, la Polo, calul următor e deja pregătit când se aud clopoțeii.

Cât din performanța unui curier îi aparține? Fără calul pregătit, fără omul treaz la stația următoare și fără dreptul de a le folosi, același călăreț devine un călător care trebuie să-și cruțe propriul cal. Efortul lui rămâne totuși real, iar într-o versiune a textului lui Polo curierii mergeau noaptea mai încet, pentru că oamenii cu torțe care îi însoțeau pe jos nu le puteau ține pasul. [12] Sistemul nu desființa limitele corpului, ci le împărțea.

## Aceeași rețea, două fețe

Istoricii identifică mai multe funcții ale rețelei: călătoriile solilor, transportul de bunuri, transmiterea ordinelor și culegerea de informații, pentru care Kublai a creat în 1281 rute speciale de stații spre vest, ca să afle ce plănuiau prinții rebeli. [9] Potrivit lui Marco Polo, aceeași poștă care aducea, prin alergători, fructe proaspete la reședința de vară a hanului trimitea călare vestea că „vreun baron s-a răsculat”. [12]

În textul aprobat de prinți și comandanți, așa cum îl redă Ögödei în cronică, stațiile urmau să aducă „pace pentru multele popoare” și confort pentru mesageri. [8] Pentru cei care trăiau lângă ele, experiența era însă alta: istoricii arată că întreținerea poștei a fost o povară grea pentru populație chiar și atunci când sistemul funcționa cum trebuia, iar cei cu legături la curte căutau să scape de ea. [9] Ceea ce istoriografia numește uneori *Pax Mongolica* a fost, pentru mulți dintre cei care țineau caii pregătiți, o pace plătită inegal.

## De la curier la agent: unde se oprește analogia

**Un sistem de agenți AI seamănă cu o rețea de stații prin împărțirea unei sarcini între componente coordonate, dar se deosebește de ea prin ce face fiecare componentă cu informația pe care o primește.**

Să ne întoarcem la stație, unde omul care preia scrisoarea o duce mai departe fără s-o rescrie și fără să hotărască ce trebuie făcut pe baza ei. Cu o informație se pot face însă cel puțin patru lucruri diferite. Poți s-o **transporți**, neschimbată, de la un loc la altul, cum făcea curierul Yam. Poți s-o **interpretezi**, adică să înțelegi ce spune și ce cere, iar un mesager care putea fi întrebat, ca acela preferat de Augustus, putea oferi asemenea lămuriri. Poți s-o **transformi**, rezumând-o sau combinând-o cu altele, și să dai mai departe altceva decât ai primit. Și poți **acționa** pe baza ei. În cazul cel mai simplu, al unei scrisori duse prin stații, ultimele trei se petreceau la capete, unde hanul scria ordinul, iar guvernatorul îl citea și îl executa, în timp ce pe drum scrisoarea doar călătorea.

Un agent AI e un program care duce la capăt o sarcină în mai mulți pași, alegând singur o parte dintre ei. Spre deosebire de curier, el poate face toate cele patru lucruri la fiecare pas: interpretează cererea, caută și combină informații, iar dacă i s-au dat instrumentele potrivite poate trimite un mesaj sau modifica un document.

![Comparație: în ștafetă, același document e redactat, purtat, preluat și citit. Într-un exemplu de sistem AI, o sarcină de documentare e interpretată, duce la o căutare și produce o sinteză nouă.](./imagini/curier-agent-ai-natura-sarcinii.svg)

*Analogie de funcție, nu de mecanism și nici descendență tehnică. Curierul predă mesajul; agentul îl poate transforma și poate executa operații. Sistemele AI pot avea organizări diferite.*

În unele sisteme, rezultatul unui agent devine punctul de plecare al următorului, iar în altele mai mulți agenți lucrează în paralel și rezultatele lor sunt reunite la final. [13][14] Împărțirea sarcinii mărește ce poate face sistemul, dar poate și propaga erorile, pentru că o interpretare greșită de la un pas poate deveni materia primă a pasului următor. Curierul care ducea o scrisoare greșită o ducea așa cum era, pe când într-un lanț de agenți o greșeală timpurie poate fi rezumată, completată și apoi pusă în practică, iar la capăt nu mai arată ca o greșeală.

Cine a jucat în copilărie „telefonul fără fir” știe cât de departe poate ajunge un mesaj de la forma în care a plecat. Primul șoptește o frază, fiecare o trece mai departe cum a auzit-o și cum a înțeles-o, iar ultimul rostește cu voce tare ceva ce de multe ori abia mai seamănă cu originalul, spre hazul tuturor, deși nimeni n-a vrut să-l schimbe. Într-un lanț de agenți se poate întâmpla ceva asemănător, cu diferența că fraza de la capăt nu mai stârnește neapărat râsul, pentru că sună coerent, iar dacă nimeni n-o compară cu cea de la început, deformarea poate trece neobservată.

Documentația furnizorilor descrie un spectru care are la un capăt fluxuri de lucru în care modelul de limbaj (programul care procesează și produce text) urmează pași stabiliți dinainte în cod, iar la celălalt agenți în care modelul își conduce singur procesul și își alege instrumentele. Într-un tipar numit orchestrator–executanți, un model central împarte sarcina, o deleagă altor modele și le combină rezultatele. [13] Un sistem de cercetare descris de Anthropic în 2025 folosea un agent principal care planifica și subagenți care căutau în paralel. [14] În kitul de dezvoltare pentru agenți al OpenAI, un agent poate preda o sarcină altui agent, iar predarea îi apare modelului ca un instrument printre altele. [16] Protocoale ca Model Context Protocol (MCP) standardizează felul în care aplicațiile AI se conectează la surse de date și la instrumente. [15]

Corespondența funcțională există: ca la Yam, o sarcină prea mare pentru o singură componentă e împărțită în etape, fiecare etapă are un nod gata s-o preia, iar beneficiarul vede doar rezultatul, în timp ce munca poate continua mult timp fără ca utilizatorul să privească. [14]

Diferențele sunt la fel de importante:

| Întrebare | Rețeaua Yam | Un sistem de agenți AI |
|---|---|---|
| Ce circulă? | Un mesaj scris sau oral, bunuri, oameni autorizați | Date, instrucțiuni, rezultate intermediare |
| Ce face nodul cu informația? | O transportă; în principiu nu o schimbă | O poate interpreta, transforma și folosi ca să acționeze |
| Cine stabilește traseul? | Rutele și stațiile organizate de administrație | Pașii pot fi stabiliți în cod sau aleși dinamic de model, în limitele instrumentelor disponibile [13][14] |
| Cum apar erorile? | Întârziere, cal lipsă, mesaj pierdut sau interceptat | Erori care se compun de la un pas la altul, muncă dublată, sarcini înțelese greșit [13][14][17] |
| Ce limitează accesul? | Statutul călătorului, regulile stațiilor | Permisiuni tehnice, consimțământul utilizatorului, regulile operatorului [15] |
| Cine poartă efortul? | Oameni și animale, cu corpul lor | Infrastructură de calcul și energie, cu oameni care o operează |

Mesagerul lui Augustus putea oferi lămuriri, însă un agent AI poate transforma sarcina, astfel că ce iese la capăt poate fi altceva decât ce a intrat, iar erorile lui sunt de alt tip. Anthropic notează că agenții își păstrează rezultatele pașilor anteriori, astfel că erorile se adună de la un pas la altul, și că pot alege pași diferiți la rulări diferite, chiar cu aceleași instrucțiuni. Primele versiuni ale propriului sistem ajungeau să pornească 50 de subagenți pentru întrebări simple sau dublau munca între ei. [14] Pentru a construi o clasificare a erorilor, Mert Cemri și colegii săi au analizat în detaliu 150 de execuții din cinci programe-cadru pentru sisteme cu mai mulți agenți și au identificat 14 moduri de eșec, grupate în trei categorii: proiectarea sistemului, coordonarea slabă dintre agenți și verificarea insuficientă a rezultatului. Setul complet de date cuprinde peste 1.600 de execuții adnotate din șapte programe-cadru. [17]

A doua limită ține de acțiune. Specificația MCP tratează instrumentele ca execuție arbitrară de cod, iar ce pot face efectiv depinde de permisiunile primite și de felul în care sunt implementate. Specificația cere aplicației gazdă să obțină consimțământul explicit al utilizatorului înainte de apelarea unui instrument, însă aplicarea acestei reguli depinde de implementare. [15] Curierul ducea un ordin, pe când agentul poate executa operația. Cine îi dă voie și cine răspunde pentru consecințe rămâne întrebarea ultimului episod. Accesul agenților la informațiile și serviciile unei afaceri a fost analizat separat în [De la web visibility la machine accessibility](/lab/articole/de-la-web-visibility-la-machine-accessibility).

## Infrastructură puternică, instituții vulnerabile

Imperiul a început să se fragmenteze cu mult înainte de moartea lui Kublai, în 1294. După moartea lui Güyük, în 1248, ramurile familiei domnitoare s-au războit între ele, iar Möngke a ieșit învingător, pentru ca după moartea acestuia, în 1259, Kublai și fratele său Ariq Böke să lupte pentru tron. La începutul războiului, Ariq Böke a ocupat coridorul Gansu și a tăiat legătura directă dintre Kublai, aflat în China de Nord, și teritoriile uigure, așa că susținătorii lui Kublai din acea regiune au ajuns la el abia în 1263, pe un ocol, prin Kocio și Kașgar. [9] Drumurile care legau imperiul puteau fi tăiate de cei care se luptau pentru el.

În [Anatomia declinului](/blog/anatomia-declinului-ep-3-mongolii-si) am privit aceeași istorie prin leadership și succesiune, iar aici ne interesează drumurile. Istoricul David Morgan consideră că paradigma „declinului și căderii” nu descrie bine sfârșitul Imperiului Mongol, pentru că fiecare hanat s-a destrămat din cauze interne proprii și niciuna dintre aceste căderi nu a fost inevitabilă. [11]

Rețeaua a supraviețuit în statele succesoare, iar calitatea ei a depins de cine o administra. În Iranul ilhanid, Ghazan Khan (domnie 1295–1304) a numit supraveghetori la stații și a centralizat finanțarea poștei, ca s-o refacă și să ușureze povara populației. Despre degradarea de dinainte știm mai ales de la ministrul său Rashīd al-Dīn, care descrie reformele elogios și trebuie citit cu prudență. [9]

Un agent AI care se bazează pe servicii externe moștenește, odată cu puterea lor, și dependența de cei care le administrează. Ca stațiile Yam, aceste servicii devin vizibile mai ales când lipsesc.

## Cine ține caii pregătiți?

Mesajul își continuă drumul, iar în urmă rămân caii care trebuie hrăniți, îngrijitorii care nu pot pleca și stația care trebuie să fie gata și în zilele în care nu trece niciun mesaj. Rămân și gospodăriile care trebuiau să asigure caii pentru stații. [12]

Răspunsul la întrebarea de la început nu e, așadar, o cifră de cronometru. Un cal aleargă cât îl ține corpul, iar un mesaj cât îl ține rețeaua, pe care o țin alții. Cine plătește viteza, de la caii imperiilor la centrele de date de astăzi, e întrebarea episodului următor, *Prețul vitezei* (în pregătire).

## Surse și metodologie

Articolul este o analiză editorială, nu o cercetare istorică originală și nici un experiment al AI Visibility Lab. Pentru partea istorică au fost preferate sursele primare în traduceri academice (*Istoria secretă a mongolilor*, Herodot, Xenofon, Suetonius, Carpini, Marco Polo) și sintezele de specialitate care le confruntă. Relatările de călător, cronicile și *Ciropedia* sunt tratate ca mărturii cu interese și limite proprii, nu ca statistici. Afirmațiile pe care o sinteză le preia de la alți autori sunt atribuite în note acelei sinteze. Pentru partea tehnică au fost folosite documentația furnizorilor, o specificație de protocol și un studiu academic; documentația furnizorilor descrie propriile produse și nu înlocuiește evaluarea independentă. Scena de deschidere e o reconstrucție bazată pe descrierea lui Marco Polo, fără personaje, date sau locuri inventate. Citatele din surse în limba engleză sunt traduse de autor. Sursele au fost consultate la 11 decembrie 2026; pentru revizia din 12 decembrie 2026 au fost redeschise pasajele citate din [4], [6], [15] și [17].

1. **Turchin, Adams și Hall**, *East-West Orientation of Historical Empires and Modern States*, Journal of World-Systems Research 12(2), 2006, [text integral](https://jwsr.pitt.edu/ojs/jwsr/article/download/369/381). Tabelul imperiilor (p. 222) și nota 1, cu sursa datelor (compilația Taagepera) și excluderea imperiilor maritime.
2. **Xenofon**, *Ciropedia* 8.6.17–18, traducere H. G. Dakyns, [Project Gutenberg](https://www.gutenberg.org/ebooks/2085). Portret idealizat al lui Cirus cel Mare, nu cronică; pasajul despre stațiile de poștă e prezentat de autor ca tradiție.
3. **Alberto E. Minetti**, *Efficiency of equine express postal systems*, Nature 426, 2003, pp. 785–786, [fișa PubMed](https://pubmed.ncbi.nlm.nih.gov/14685222/). Textul integral nu a fost accesibil; concluziile sunt cunoscute din [rezumatul ORF ON Science](https://sciencev1.orf.at/news/99318.html) (decembrie 2003) și din rezumatul lui Márton Vér [9].
4. **Giovanni da Pian del Carpine**, relatarea călătoriei, în *The Journey of William of Rubruck to the Eastern Parts of the World, 1253–55… with Two Accounts of the Earlier Journey of John of Pian de Carpine*, traducere W. W. Rockhill, Hakluyt Society, 1900, p. 18 (cap. XIX), [Internet Archive](https://archive.org/details/journeywilliamr00rockgoog). Relatare de martor.
5. **Herodot**, *Istorii* 5.52–53 și 8.98, traducere G. C. Macaulay, [Project Gutenberg, vol. 2](https://www.gutenberg.org/ebooks/2456). Autor grec care descrie Persia din afară.
6. **John Hyland**, *The Achaemenid Messenger System and the Ionian Revolt: New Evidence from the Persepolis Fortification Archive*, Historia 68(2), 2019, pp. 150–169, [rezumat](https://www.biblioiranica.info/the-achaemenid-messenger-system-and-the-ionian-revolt/). Consultat doar rezumatul.
7. **Suetonius**, *Viața lui Augustus* 49.3, traducere Loeb Classical Library (1913), [LacusCurtius](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Augustus*.html).
8. **Igor de Rachewiltz** (trad.), *The Secret History of the Mongols*, versiunea scurtă editată de John C. Street, 2015, §279–281, [Western CEDAR](https://cedar.wwu.edu/cedarbooks/4). Licență CC BY-NC-ND 4.0.
9. **Márton Vér**, *The postal system of the Mongol Empire in northeastern Turkestan*, teză de doctorat, Universitatea din Szeged, 2016, [PDF](https://doktori.bibl.u-szeged.hu/id/eprint/2926/19/Marton.Ver..PDF). Capitolele I, III și VI; sinteză a istoriografiei (Allsen, Morgan, Silverstein, Olbricht, Painter, Minetti). Vitezele lui Carpini și Rubrouck sunt calculele lui George D. Painter (1965), iar cifrele lui Morgan provin din *The Mongols* (ed. a 2-a, 2007), ambele citate de Vér.
10. **Adam J. Silverstein**, *The Mongol Yām and its legacy*, în *Postal Systems in the Pre-Modern Islamic World*, Cambridge University Press, 2007, pp. 141–164, [pagina capitolului](https://www.cambridge.org/core/books/abs/postal-systems-in-the-premodern-islamic-world/mongol-yam-and-its-legacy/090AB53E36D25FBB7089C4ACA28F43A1). Consultată introducerea.
11. **David Morgan**, *The Decline and Fall of the Mongol Empire*, Journal of the Royal Asiatic Society 19(4), 2009, pp. 427–437, [pagina articolului](https://www.cambridge.org/core/journals/journal-of-the-royal-asiatic-society/article/abs/the-decline-and-fall-of-the-mongol-empire/A8549B4ACF1A3A1B590BD8D80F59B7B4). Consultat rezumatul.
12. **Marco Polo**, *The Travels of Marco Polo*, vol. 1, cartea a II-a, cap. XXVI, traducere Henry Yule, ediția Henri Cordier, [Project Gutenberg](https://www.gutenberg.org/ebooks/10636). Relatare de călător; pasajele dintre paranteze din ediția Yule provin din versiunea Ramusio.
13. **Anthropic**, Erik S. și Barry Zhang, *Building effective agents*, 19 decembrie 2024, [articol](https://www.anthropic.com/engineering/building-effective-agents). Ghid al furnizorului.
14. **Anthropic**, *How we built our multi-agent research system*, 13 iunie 2025, [articol](https://www.anthropic.com/engineering/multi-agent-research-system). Raport al furnizorului despre propriul sistem.
15. **Model Context Protocol**, *Specification*, versiunea 2026-07-28, [secțiunile Overview și Security and Trust & Safety](https://modelcontextprotocol.io/specification/2026-07-28).
16. **OpenAI**, *Agents SDK (Python): Handoffs*, [documentație](https://openai.github.io/openai-agents-python/handoffs/), consultată la 11 decembrie 2026.
17. **Mert Cemri și colaboratorii**, *Why Do Multi-Agent LLM Systems Fail?*, arXiv:2503.13657, versiunea 3, 26 octombrie 2025, [rezumat](https://arxiv.org/abs/2503.13657). Preprint; consultate rezumatul și §3.1 din [versiunea HTML](https://arxiv.org/html/2503.13657v3).

### Notă de volatilitate

Partea istorică se bazează pe interpretări istoriografice stabile, dar estimările de suprafață, cifrele din relatările de călătorie și datările reformelor rămân discutate între specialiști. Partea tehnică descrie documentație și specificații care se schimbă des: ghidurile despre agenți, kiturile de dezvoltare și versiunile Model Context Protocol au fost verificate la 11 decembrie 2026.

*Articol publicat de AI Visibility Lab, proiect independent de cercetare aplicată și documentare în AI Visibility, GEO și AEO, fondat și coordonat de Alex Matescu. Ultima verificare factuală și a surselor: 11 decembrie 2026.*
