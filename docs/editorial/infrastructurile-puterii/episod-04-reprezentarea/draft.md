---
title: "Când realitatea devine date: de la nodurile incașilor la reprezentările inteligenței artificiale"
subtitle: "Infrastructurile puterii, episodul 4 din 5"
description: "Ce păstrează și ce pierde o înregistrare: de la sforile cu noduri ale incașilor și cartelele din 1890 la felul în care AI stabilește despre cine vorbește."
document_type: "article"
version: "0.9.4"
status: "Draft"
author: "Alex Matescu"
author_url: "https://delamatescu.ro/despre"
organization: "AI Visibility Lab"
organization_url: "https://delamatescu.ro/lab"

date_created: "2026-12-12"
date_published: null
date_modified: "2027-01-02"
last_reviewed: "2026-12-13"

language: "ro-RO"
canonical: "https://delamatescu.ro/lab/articole/cand-realitatea-devine-date-de-la-khipu-la-reprezentarile-ai"
image: "/images/lab/cand-realitatea-devine-date-de-la-khipu-la-reprezentarile-ai/e4-coperta-khipu-obiectul-si-cititorul.webp"
image_alt: "O persoană examinează un khipu cu șnururi și noduri, întins pe o masă în lumină naturală."

category: "AI Ecosystem"
article_type: "Analiză"
purpose: "Al patrulea episod al seriei „Infrastructurile puterii”: analiză editorială despre transformarea realității în înregistrări prelucrabile, de la khipu-urile incașe și recensământul american din 1890 la bazele de date și la felul în care sistemele AI asociază informații cu entități. Distinge sursa, recuperarea, asocierea și interpretarea ca locuri diferite de eroare. Nu este un experiment nou al AI Visibility Lab, nu descrie mecanisme interne nepublice ale furnizorilor și nu susține că khipu sau cartelele perforate sunt strămoși tehnici ai sistemelor AI."

audience:
  - "cititori interesați de istoria înregistrării informației și de AI"
  - "profesioniști care lucrează cu date, identitate digitală și sisteme AI"
keywords:
  - "khipu"
  - "quipu"
  - "Herman Hollerith"
  - "recensământul din 1890"
  - "cartele perforate"
  - "reprezentarea datelor"
  - "entity resolution"
  - "identitate digitală"
  - "Warren Weaver"
  - "agenți AI"
related_topics:
  - "istoria înregistrării informației"
  - "date și realitate"
  - "identificarea entităților de către sistemele AI"
related_articles:
  - title: "Ce este o entitate pentru AI și motoarele de căutare. Studiu de caz: de ce internetul mă asociază cu porumbul"
    url: "https://delamatescu.ro/lab/articole/ce-este-entitate-ai-studiu-de-caz"
  - title: "Când internetul nu știe cine ești: un studiu longitudinal despre identitate în Search și AI Search"
    url: "https://delamatescu.ro/lab/studii-de-caz/tabula-rasa-entity-resolution-studiu-de-caz"
  - title: "Când internetul încearcă să afle cine ești: ce arată a patra măsurare Tabula Rasa"
    url: "https://delamatescu.ro/lab/articole/tabula-rasa-f3-cand-internetul-incearca-sa-afle-cine-esti"
version_history:
  - version: "0.9.4"
    date: "2027-01-02"
    status: "Draft"
    change: "Trei imagini noi în secțiunea despre recensământ (mașina de tabulat, pantograful, schema cititorului), din arhiva autorului, cu status de propunere; precizat că o cartelă acționa mai multe contoare (sursa [10])."
  - version: "0.9.3"
    date: "2027-01-02"
    status: "Draft"
    change: "Observațiile autorului după lectură: concursul din 1888 și denumirile din 1890 reformulate; introducerea la cele patru locuri ale rupturii rescrisă; tabel comparativ; exemplul ipotetic cu rezervarea de hotel. Fără surse noi."
  - version: "0.9.2"
    date: "2026-12-31"
    status: "Draft"
    change: "Actualizare editorială de ritm: fraze legate, mai puține pauze, ton mai editorial în corpul articolului. Fără afirmații, surse sau trimiteri noi."
  - version: "0.9.1"
    date: "2026-12-13"
    status: "Draft"
    change: "Revizie după auditul extern (A1–A9): conservarea khipu și sensul, confuzia dintre proiecte, eroarea de verificare, pierderea formularelor din 1890, schimbarea din 1900, nodurile, scena Acosta, producerea și evaluarea răspunsului, statutul surselor. Cele două diagrame livrate de autor integrate."
  - version: "0.9.0"
    date: "2026-12-12"
    status: "Draft"
    change: "Prima versiune completă, cu registru de afirmații și verificare factuală internă."
---

*Documentare încheiată la 12 decembrie 2026, revizuită la 13 decembrie 2026. Analiză editorială bazată pe cronici, documente ale recensământului american, colecții muzeale, cercetare academică și studiile de caz publicate de AI Visibility Lab; nu este un experiment nou al Lab-ului.*

![O persoană examinează un khipu cu șnururi și noduri, întins pe o masă în lumină naturală.](./imagini/e4-coperta-khipu-obiectul-si-cititorul.webp)

*Ilustrație conceptuală a examinării unui khipu, generată cu AI. Nu reprezintă un exemplar muzeal identificat sau o reconstituire istorică; nodurile din imagine nu sunt un exemplu de codificare.*

În Peru, spre sfârșitul secolului al XVI-lea, un funcționar al coroanei spaniole putea fi tras la socoteală cu sfori. Iezuitul José de Acosta descrie procedura într-o carte tipărită la Sevilla în 1590: după doi-trei ani de mandat, un *corregidor* era supus unei cercetări a purtării sale în funcție, numită *residencia*, la care indienii veneau „cu socotelile lor mărunte și verificate”: „în cutare sat i-au dat șase ouă și nu le-a plătit, în cutare casă o găină, dincolo doi snopi de iarbă pentru cai, și n-a plătit decât atâția bani și a rămas dator cu atâția”. Dovada se făcea pe loc, cu „o mulțime de noduri și mănunchiuri de sfori”, pe care le dădeau „drept martori și scriere sigură”. [1]

Câteva rânduri mai jos, Acosta notează altceva. Văzuse „un mănunchi din aceste fire” în care o femeie „purta scrisă o mărturisire generală a întregii sale vieți” și se spovedea după ele „cum aș fi făcut-o eu după o hârtie scrisă”, iar când a întrebat-o despre câteva firicele care i se păreau puțin diferite, ea i-a spus că erau împrejurări pe care păcatul le cerea ca să fie mărturisit întreg. [1]

Femeia se folosea de fire ca să-și susțină mărturisirea, pe când Acosta a avut nevoie să întrebe ce însemnau unele dintre ele. Între cei doi stă întrebarea acestui episod: cât din realitate intră într-o înregistrare și cine mai poate scoate ce a intrat.

## Sfori în care stă o parte dintr-un imperiu

Obiectul pe care îl descrie Acosta se numește *khipu*, „nod” în limba quechua, și are un șnur principal de care atârnă șnururi mai subțiri, de care pot atârna la rândul lor altele, pe mai multe niveluri. Aproape fiecare trăsătură poate purta informație: tipul, poziția și sensul de răsucire al nodurilor, grosimea, culoarea și materialul firelor (bumbac, păr de cămilide și altele), felul în care un șnur e prins de altul. [2] Tradiția e mai veche decât Imperiul Inca, incașii preluând-o, cel mai probabil, de la civilizația Wari și standardizând-o. [2]

Partea care se poate citi astăzi este cea numerică. Pe khipu-urile incașe, poziția unui nod pe șnur indică o putere a lui zece, cu unitățile cel mai jos, deasupra lor zecile, apoi sutele. La unități, unu se face cu un nod în formă de opt, iar doi până la nouă cu noduri lungi, [2] în timp ce la zeci, la sute și mai sus se folosesc grupuri de noduri simple. [3] Că nodurile sunt cifre într-un sistem zecimal se știe de la începutul secolului XX, din lucrările lui Leland Locke. [4] Unele khipu-uri adună: un khipu incomplet din colecția Dumbarton Oaks, cu 438 de șnururi, e organizat în grupuri de câte zece plus unul, în care al unsprezecelea șnur, îndreptat în sus, rezumă grupul. [2]

Cronicarii spun cam aceleași lucruri despre folosire. Inca Garcilaso de la Vega, care a scris la decenii după cucerire, din Spania, descrie un recensământ pe vârste, în care pe primul șnur stăteau bărbații de șaizeci de ani și peste, pe al doilea cei de cincizeci, și tot așa până la copiii de țâță, apoi femeile în aceeași ordine, iar culoarea arăta despre ce era vorba: galbenul însemna aur, albul argint, roșul oameni de război. [5] Înregistrările le țineau specialiști numiți *khipukamayuq*, iar Garcilaso susține că în fiecare sat erau cel puțin patru, chiar dacă unul ar fi fost de ajuns, ca să se verifice unul pe altul. [5] Antropologul Gary Urton a găsit perechi și triplete de khipu-uri cu aproape aceleași valori numerice, ceea ce s-ar potrivi cu o asemenea practică a dublurilor. [4]

## Sfoara a rămas, cititorul nu

Cei doi cronicari nu sunt de acord asupra lucrului esențial. Acosta crede că, așa cum din douăzeci și patru de litere se fac nenumărate cuvinte, din noduri și culori se scot „nenumărate semnificații”, [1] pe când Garcilaso spune opusul: nodurile exprimau doar numere, nu cuvinte, iar istoria, solii și discursurile se păstrau în memoria khipukamayuq-ilor, prin fraze scurte învățate pe de rost și transmise mai departe. [5]

Cercetarea modernă nu a închis disputa. Expoziția „Written in Knots” de la Dumbarton Oaks (2019) rezumă stadiul: cronicarii atestă khipu-uri cu conținut narativ (legi, istorie, poezie), dar caracteristicile lor nu au fost încă identificate. [2] Urton scria în 2005 că nu se știe ce sens aveau culorile, materialele sau sensul de răsucire, nici luate separat, nici în combinație. [4]

Există câteva excepții, toate parțiale. Într-un studiu anunțat în 2017 și publicat în 2018, Urton și studentul său Manuel Medrano au pus șase khipu-uri din valea Santa, pe coasta Peruului, alături de un recensământ spaniol din 1670, cu circa 132 de tributari, unde benzile de culoare par să corespundă persoanelor, iar felul în care sunt prinse șnururile, celor două jumătăți în care era împărțită comunitatea. [2][6] Expoziția din 2019 îl prezenta drept singurul caz cunoscut în care același conținut există și pe sfori, și în scris alfabetic, [2] iar un preprint din 2026 a reprodus tiparul pornind de la aceleași transcrieri, dar precizează că nu e o confirmare independentă. [7]

Multe sfori s-au păstrat, iar sute de khipu-uri se află astăzi în muzee, [6] unele aproape întregi, altele incomplete, ca exemplarul cu 438 de șnururi. Mai greu de recuperat e convenția, adică regula după care un om instruit știa ce înseamnă o culoare pe un anumit tip de khipu, într-un anumit sat, într-un anumit an. Ea nu s-a pierdut cu totul, de vreme ce o parte a valorilor numerice se citește, iar câteva descifrări parțiale există, însă s-a pierdut, în mare parte, contextul: cine a făcut nodurile, pentru cine și ce anume socotea. Biserica a contribuit și ea, pentru că al treilea Conciliu de la Lima (1583) a cerut distrugerea khipu-urilor socotite idolatre, încurajând în același timp folosirea lor pentru spovedanie și catehism, [2] iar mărturisirea văzută de Acosta ține de a doua folosire.

Warren Weaver, la care s-a oprit episodul anterior, deosebea în 1949 problema tehnică a transmiterii de problema semantică a sensului. [8] Distincția ajută și aici, deși Weaver vorbea despre comunicare, iar noi o aplicăm păstrării și citirii unui obiect: chiar acolo unde șnururile și nodurile s-au păstrat bine, conservarea obiectului nu garantează recuperarea sensului, așa că putem citi unele valori numerice fără să știm întotdeauna ce numără.

## Recensământul care nu mai încăpea în mâinile oamenilor

Trei secole mai târziu, problema era inversă: statul american nu pierduse convenția, ci avea atât de multe înregistrări, încât nu le mai putea număra.

Prelucrarea recensământului din 1880 a durat aproape un deceniu, [9] așa că pentru 1890 Biroul Recensământului a organizat în 1888 un concurs cu trei participanți, fiecare trebuind să prelucreze cu propria metodă datele din 1880 pentru patru zone din St. Louis. Unul dintre ei era Herman Hollerith, un fost angajat al biroului, care a transcris datele în 72,5 ore, în timp ce rivalii săi au avut nevoie de 144,5, respectiv 100,5 ore. Diferența a fost și mai mare la sortarea după vârstă, rasă și sex, pe care Hollerith a încheiat-o în 5,5 ore, iar ceilalți doi participanți în 44,5, respectiv 55,5 ore. [10] Hollerith a primit brevetul pe 8 ianuarie 1889, iar recensământul din 1890 a fost primul numărat electric. [11][9] În imaginea de ansamblu, cele patruzeci de cadrane ocupă aproape toată partea de sus a mașinii.

![Birou cu 40 de cadrane în patru rânduri, un cititor cu pârghie și un clopoțel. În dreapta se află masa de sortare.](./imagini/01-masina-de-tabulat-hollerith-1890.webp)

*La recensământul american din 1890, mașina lui Hollerith însuma datele de pe cartele. Funcționarul așeza apoi fiecare cartelă în compartimentul indicat. Reconstituire ilustrată generată cu AI (ChatGPT).*

Mecanismul pornea de la o cartelă de hârtie. Funcționarii transferau răspunsurile de pe formularele recenzorilor pe cartele cu un pantograf, așezând un stilet deasupra unei găuri dintr-un șablon și apăsând, iar fiecare gaură din șablon corespundea unei anumite categorii, între caracteristicile perforate fiind vârsta, sexul, culoarea și starea civilă. [9] Un funcționar pregătea cam 500 de cartele pe zi. [10] În ilustrație se vede cum brațul pantografului transmitea mișcarea de la stiletul din față la poansonul de deasupra cartelei.

![Mâna apasă stiletul în șablonul din față. Brațul metalic transmite mișcarea poansonului care perforează cartela din spate.](./imagini/02-pantograf-hollerith-perforarea-cartelei.webp)

*Funcționarul alegea pe șablon poziția unui răspuns. La apăsarea stiletului, poansonul perfora cartela în locul corespunzător. Reconstituire ilustrată generată cu AI (ChatGPT). Grila și înscrisurile sunt orientative.*

Cartela era apoi pusă într-un cititor care se închidea ca un fier de vafe, iar acolo unde exista o gaură, un ac cu arc trecea prin hârtie și atingea mercurul de dedesubt, închidea un circuit și făcea să avanseze contorul corespunzător de pe unul dintre cele patruzeci de cadrane ale mașinii (o singură cartelă acționând astfel mai multe contoare), după care un clopoțel anunța că citirea s-a încheiat. [10] Schema arată ce se întâmpla în același timp sub două ace vecine, unul oprit de hârtie și celălalt trecut printr-o gaură.

[![Secțiune prin cititor. În stânga, hârtia oprește acul. În dreapta, acul trece prin perforație și atinge mercurul.](./imagini/03-hollerith-cititorul-electric-de-cartele.webp)](./imagini/03-hollerith-cititorul-electric-de-cartele.webp)

*Două poziții de pe aceeași cartelă, citite simultan. Acolo unde acul atingea mercurul, circuitul se închidea și contorul corespunzător avansa cu o unitate. Schemă de principiu realizată cu ChatGPT după descrierea U.S. Census Bureau, „The Hollerith Machine”.*

<details>
<summary>Descrierea schemei</summary>
<p>Cu presa închisă, hârtia intactă oprește acul din stânga și comprimă arcul. Circuitul rămâne deschis, iar contorul stă pe loc. În dreapta, acul trece prin perforație și ajunge în mercur. Contactul închide circuitul și contorul avansează cu o unitate. Mai multe perforații pot activa simultan mai multe contoare.</p>
</details>

Aproape toate găurile celor circa 60 de milioane de cartele au fost perforate una câte una, iar cartelele erau mutate și stivuite cu mâna. [12]

Rezultatul a fost cel promis: au fost prelucrate datele pentru aproape 63 de milioane de oameni, iar publicarea rezultatelor s-a încheiat cu optsprezece luni mai devreme decât în 1880, deși datele erau mai multe. [11] Biroul a folosit variante ale sistemului până în anii 1950. [11]

## O gaură pentru fiecare categorie

Pe primele cartele ale lui Hollerith, sensul fiecărei găuri era tipărit pe carton, însă în 1890 găurile erau împrăștiate pe toată cartela, iar sensul lor nu mai era scris pe ea, [13] ci stătea în șablonul de perforare, în cablajul mașinii și în mintea funcționarilor. Muzeul Smithsonian descrie o cartelă de probă din 1887, folosită pentru statisticile de mortalitate din Baltimore, cu prudența unui arheolog: patru rânduri de găuri numerotate de la 1 la 12 „s-ar putea referi” la luna decesului. [14] Peste mai bine de un secol, și o cartelă perforată cere o convenție ca să fie citită.

Cartela nu putea conține decât ce avea o gaură, iar cineva trebuia să hotărască dinainte ce găuri există. Instrucțiunile pentru recenzorii din 1890 cereau ca, la rubrica „culoare sau rasă”, recenzorul să treacă una dintre opt denumiri: alb, negru, mulatru, *quadroon*, *octoroon*, chinez, japonez sau indian. Recenzorul trebuia să fie „deosebit de atent” la diferența dintre negri, mulatri, *quadroons* și *octoroons*, „negru” fiind cine avea trei sferturi sau mai mult „sânge negru”, „mulatru” cine avea între trei optimi și cinci optimi, *quadroon* cine avea un sfert și *octoroon* cine avea o optime „sau orice urmă”. [15] Instrucțiunile nu spun cum ar fi putut un recenzor, la ușa unei case, să măsoare o fracțiune de ascendență.

Categoriile fuseseră cerute de Congres, iar statisticianul Walter Willcox scria în 1904 că o asemenea precizie „nu poate fi obținută” și că, după rezultatele „înșelătoare” din 1890, Biroul a renunțat în 1900 la această diferențiere după presupusa fracțiune de ascendență, clasificarea după rasă rămânând. [16] Odată perforată, însă, gaura pentru *octoroon* era numărată cu aceeași exactitate mecanică precum cea pentru vârstă, pentru că mașina nu avea cum să știe ce fel de judecată stătea în spatele fiecărei găuri.

Aici se vede și limita cadrului lui Weaver, al cărui model începe cu o sursă care „alege un mesaj dorit dintr-un set de mesaje posibile” [8] și nu întreabă cine a făcut setul. Recenzorul din 1890 alegea între opt denumiri, iar alegerea lui putea fi transmisă, perforată și numărată fără nicio pierdere tehnică. Prima deformare se produsese deja, înainte ca diagrama lui Weaver să înceapă, atunci când s-a decis ce denumiri există.

Al doilea episod al seriei a pornit de la un registru din epoca mongolă care spune despre un om pe nume Intu un singur lucru: că a dat un cal. Pentru majoritatea americanilor recenzați în 1890, nici atât nu se mai poate consulta în formularul individual al acelui recensământ, pentru că pe 10 ianuarie 1921 un incendiu în subsolul Departamentului Comerțului de la Washington, împreună cu apa folosită la stingerea lui, a distrus sau a deteriorat cea mai mare parte a formularelor originale. [17] În 1933, Congresul a autorizat eliminarea celor rămase, distruse în anii următori. [17][18] Tabelele rezultate din numărătoare au supraviețuit, iar formularele, rând cu rând, aproape deloc.

![O fișă numără trei scaune, deși unul este rupt. Pentru că fișa înregistrează doar categoria și cantitatea, nu putem afla din ea câte scaune sunt utilizabile.](./imagini/e4-ce-intra-in-inregistrare.svg)

*Exemplu fictiv. O înregistrare poate număra corect obiectele și poate omite o proprietate necesară unei alte întrebări.*

## Harta și teritoriul, în baza de date

Cartelele au fost înlocuite de benzi magnetice și apoi de baze de date, dar problema a rămas aceeași. În 1978, informaticianul William Kent, care lucra la proiectarea bazelor de date, își începea cartea *Data and Reality* cu un „mesaj pentru cartografi”: autostrăzile nu sunt vopsite cu roșu, râurile nu au granițe de județ trase pe mijloc, iar pe un munte nu se văd curbele de nivel. Câteva paragrafe mai jos, după proverbul despre hartă și teritoriu, întreba cum e de fapt teritoriul și își răspundea singur: orice descriere ar da, ea „e doar o altă hartă”. [19]

Kent observa că pentru a pune ceva într-un calculator avem nevoie de câteva construcții, *entități* (lucrurile despre care vorbim), *categorii*, *nume*, *relații* și *atribute*, care sunt utile, dar, scria el, fiecare devine greu de definit exact când încerci s-o aplici. Ipoteza lui, susținută prin exemple, nu prin demonstrație, era că probabil nu există un sistem formal de modelare adecvat. [19] O bază de date bună nu e una care redă lumea, ci una suficient de bună pentru un scop. Pentru evidența unui depozit, spunea Kent, oamenii cad ușor de acord asupra realității, iar acordul e „destul de mare cât să facă sistemul acceptabil” pentru cei care decid, pe când pentru toate datele unei corporații multinaționale acordul e mai greu. Iar tehnologia, adăuga el, tinde să pună în legătură tot mai mulți oameni și să integreze procese care servesc scopuri tot mai largi, și exact în acest mediu, prevedea el, diferențele dintre presupunerile de bază vor ieși tot mai mult la iveală. [19]

Un identificator local, de pildă numărul unei fișe, spune doar că o înregistrare e alta decât celelalte, nu și că omul din fișă e același cu omul dintr-o altă fișă, din altă bază de date, făcută de altcineva, cu alt scop. Această legătură trebuie stabilită separat, iar stabilirea ei poate fi greșită.

## Aceeași persoană, în o sută de locuri

Internetul extinde problema descrisă de Kent. Despre aceeași persoană sau firmă există un profil scris de ea însăși, articole de presă scrise de alții, fișe în directoare completate automat, pagini despre omonimi, fotografii fără nume, fiecare fiind o reprezentare făcută cu alt scop, în alt moment, cu alte categorii, și niciuna nefiind persoana.

Uneori, una dintre ele domină. AI Visibility Lab a documentat un asemenea caz: căutarea unui nume împreună cu un oraș aducea întâi articolele de presă despre un stand de porumb, un episod antreprenorial real, în timp ce alte activități ale aceleiași persoane, între care cea profesională principală, apăreau mult mai puțin. Studiul arată și ce *nu* demonstrează observația: nu dovedește cum clasifică intern vreun sistem acea persoană. Analiza completă e în [Ce este o entitate pentru AI și motoarele de căutare](/lab/articole/ce-este-entitate-ai-studiu-de-caz).

Chiar și khipu-urile trăiesc astăzi ca reprezentări ale unor reprezentări. Cea mai mare bază de date publică, Open Khipu Repository, cuprinde fișe întocmite de-a lungul deceniilor de cercetători și catalogatori diferiți. Un audit publicat ca preprint în 2026 a lucrat pe 619 khipu-uri din această bază și a încercat să le grupeze automat după structură și după proveniență. Concluzia lui: grupurile găsite reflectă mai mult felul în care au fost *înregistrate* khipu-urile decât felul în care au fost *făcute*. De pildă, toate cele 18 khipu-uri etichetate cu o anumită perioadă provin de la un singur muzeu și au prefixul unui singur catalogator, așa că perioada nu poate fi despărțită de cine a întocmit fișa. Autorul precizează că nu acuză de eroare pe niciunul dintre contribuitori. [7] Cel care transcrie lasă urme în transcriere.

## Despre cine vorbește răspunsul?

Când un sistem AI răspunde la o întrebare despre o persoană, el lucrează, de regulă, tot cu asemenea reprezentări (pagini, profiluri, articole, date structurate, uneori și ce a reținut din antrenare) și trebuie să stabilească, implicit sau explicit, că mențiunile găsite se referă la aceeași entitate. Operația are un nume tehnic, *entity resolution*, adică rezolvarea identității: a decide care înregistrări descriu același lucru din lume și care doar seamănă.

Răspunsul pe care îl citim e, așadar, o reprezentare a unor reprezentări. Furnizorii nu publică în detaliu felul în care sistemele lor fac această operație. Ce se poate observa e rezultatul.

Studiul longitudinal Tabula Rasa al AI Visibility Lab urmărește de mai multe luni cum identifică motoarele de căutare și asistenții AI o singură persoană. La măsurarea din octombrie 2026, la interogarea care punea față în față numele urmărit și numele, apropiat, al unui avocat, patru dintre cele nouă suprafețe testate au afirmat că cele două nume desemnează aceeași persoană și doar una le-a separat corect. Rezultatele și limitele lor sunt în [articolul despre a patra măsurare](/lab/articole/tabula-rasa-f3-cand-internetul-incearca-sa-afle-cine-esti).

Fenomenul nu e o particularitate a unui singur caz. Trei cercetători au construit un set de teste din documente despre entități diferite care poartă același nume, pornind de la paginile de dezambiguizare ale Wikipediei. Modelele testate au produs adesea răspunsuri ambigue sau au contopit informații care aparțineau unor entități diferite. Autorii numesc acest ultim tip de răspuns „cel mai problematic”, pentru că poate oferi informații confuze sau înșelătoare. [20]

Analogia cu khipu are o limită clară, pentru că femeia din Peru știa ce pusese în propriile fire și de ce, iar khipukamayuq-ii erau instruiți în convențiile registrelor pe care le țineau, pe când un sistem AI poate reuni informații din surse diferite în același răspuns, fără să cunoască de fiecare dată convențiile și contextul în care a fost scrisă fiecare. Iar autorii acelor surse nu s-au pus niciodată de acord între ei.

![Două surse descriu două persoane fictive numite Andrei Marin, un inginer din Sibiu și un avocat din Brașov. Asocierea greșită produce un singur profil cu ambele profesii.](./imagini/e4-acelasi-nume-persoane-diferite.svg)

*Exemplu fictiv de asociere greșită. Coincidența numelui nu dovedește identitatea persoanei; legăturile dintre surse trebuie verificate.*

## Patru locuri în care se poate rupe firul

Un răspuns greșit despre cineva arată la fel pe ecran, oriunde s-ar fi produs greșeala. Firul care leagă informația din lume de acel răspuns trece însă prin mai multe locuri și se poate rupe în oricare dintre ele: în sursa din care pornește informația, în recuperarea acesteia, în asocierea ei cu o persoană sau în interpretare. Le luăm pe rând, pentru că diagnosticul depinde de locul rupturii. Lista nu e completă, iar cauzele se pot combina.

**Sursa poate fi greșită.** O pagină poate conține o informație falsă sau învechită, iar sistemul o poate reda corect. Weaver își imagina, în 1949, o căsuță suplimentară în diagrama lui, numită „zgomot semantic”, pentru distorsiunile de sens introduse chiar de sursă, fără intenție. [8]

**Recuperarea poate eșua.** Sistemul poate să nu găsească sursa potrivită sau să nu caute deloc. La aceeași măsurare Tabula Rasa, unul dintre asistenți nu a căutat pe web la cinci dintre interogări și nu a identificat persoana decât atunci când întrebarea conținea numele domeniului. (Detaliile sunt în articolul citat mai sus.)

**Asocierea poate fi greșită.** Sursele pot fi corecte, dar legate de entitatea greșită. Studiul de caz Tabula Rasa consemnează un asistent care a confundat o afacere de familie din 2021 cu Taste the Corn, standul de porumb din Sibiu al aceleiași persoane, deși sunt două proiecte distincte. Alți asistenți au pus, lângă un text corect, fotografia altui om.

**Interpretarea poate fi greșită**, iar asta privește și verificarea făcută după aceea. Un sistem poate citi greșit o sursă corectă. La fel poate greși și cel care evaluează răspunsul. În adjudecarea studiului Tabula Rasa, asocierea numelui urmărit cu Taste the Corn a fost tratată inițial drept confabulare, adică drept o identitate inventată de sisteme, pentru că nu se potrivea cu profilul deja documentat. Proiectul era real. Verdictul inițial fusese formulat după plauzibilitate, înainte de verificarea dovezilor, iar eroarea a fost corectată înainte de publicare. Studiul o păstrează vizibilă și o descrie în [studiul de caz Tabula Rasa](/lab/studii-de-caz/tabula-rasa-entity-resolution-studiu-de-caz).

Același răspuns greșit poate rezulta din cauze diferite, uneori combinate. Studiile Lab-ului insistă asupra acestui lucru: o contaminare a identității e un rezultat observabil, dar mecanismul care a produs-o nu poate fi dedus automat din răspuns. Răspunsul final, luat singur, nu permite întotdeauna identificarea sigură a locului în care s-a rupt firul, pentru asta trebuind văzute și sursele, condițiile în care au fost recuperate și dovezile verificării.

| Locul rupturii | Ce merge prost | Sursa este corectă? | Exemplu din text |
|---|---|---|---|
| **Sursa** | Informația este falsă sau învechită, iar sistemul o poate reda fidel | Nu | „Zgomotul semantic” al lui Weaver: sensul e distorsionat chiar de sursă, fără intenție |
| **Recuperarea** | Sistemul nu găsește sursa potrivită sau nu caută deloc | Poate fi, dar nu ajunge în răspuns | Asistentul care nu a căutat pe web la cinci interogări din măsurarea Tabula Rasa |
| **Asocierea** | Informația este legată de entitatea greșită | Poate fi corectă | Afacerea de familie din 2021 confundată cu Taste the Corn; fotografia altui om lângă un text corect |
| **Interpretarea** | O sursă este citită greșit, de sistem sau de cel care evaluează răspunsul | Poate fi corectă | Proiectul real tratat inițial drept confabulare în adjudecarea studiului |

## Când reprezentarea pune ceva în mișcare

Sforile din *residencia* descrisă de Acosta nu erau doar memorie, ci intrau într-o procedură, ca „martori”, iar procedura privea un om și banii pe care îi datora. [1] O reprezentare devenea probă, cu urmări pentru cineva.

Weaver avea un nume și pentru acest pas, al treilea nivel al comunicării, cel al efectului, adică măsura în care sensul primit duce la comportamentul dorit. [8] Cât timp o eroare de reprezentare rămâne un răspuns pe un ecran, cineva o poate citi, verifica și corecta. Când același răspuns devine punctul de plecare al unei acțiuni, precum un mesaj trimis, o rezervare, o plată sau o decizie despre cineva, întrebarea se schimbă, pentru că nu mai e doar dacă sistemul a înțeles corect, ci și cine i-a dat voie să acționeze pe baza a ceea ce a înțeles și cine răspunde dacă a înțeles greșit.

Să presupunem că cineva îi cere unui agent să îi rezerve o cameră la un hotel prezent în mai multe orașe. Accidental, rezervarea este făcută în alt oraș decât cel în care omul intenționează să meargă, dar e făcută pe numele lui, plătită și finalizată corect până în acel punct. La recepția hotelului din orașul bun, asistentul va da din umeri și nu va putea confirma rezervarea, iar dacă sistemul lui nu e conectat la sistemele hotelurilor din celelalte orașe, nici nu va putea identifica greșeala. Numele hotelului era cel bun, dar fusese legat de alt oraș. Și rămâne întrebarea: cine doarme în camera de hotel în noaptea respectivă, în timp ce titularul rezervării doarme în mașină?

*Cine îi dă voie agentului să acționeze?* (în pregătire), ultimul episod al seriei, pornește de aici.

## Surse și metodologie

Articolul este o analiză editorială, nu o cercetare istorică originală și nici un experiment nou al AI Visibility Lab. Pentru partea istorică au fost preferate sursele primare (cronica lui Acosta în ediția spaniolă din 1590 retipărită în 1894, comparată cu traducerea engleză din 1604; Garcilaso de la Vega; instrucțiunile recensământului din 1890) și sinteze instituționale (Dumbarton Oaks, Biroul Recensământului SUA, Smithsonian, Computer History Museum), plus cercetarea academică despre khipu (Urton). Cronicile sunt tratate ca mărturii, nu ca descrieri neutre: Acosta și Garcilaso au scris din perspectiva Spaniei catolice, la decenii după cucerire, iar cei doi se contrazic asupra conținutului khipu-urilor. Descifrarea din valea Santa e cunoscută aici prin expoziția Dumbarton Oaks și prin presa universitară, nu prin articolul din *Ethnohistory*, care nu a putut fi consultat. Pentru partea contemporană au fost folosite o carte de referință despre modelarea datelor, o lucrare prezentată la COLM 2024 despre ambiguitatea entităților și studiile de caz publicate de AI Visibility Lab, care descriu rezultate observate, nu mecanisme interne. Afirmațiile despre sistemele AI nu descriu funcționarea internă a vreunui produs. Citatele din spaniolă și engleză sunt traduse de autor. Sursele au fost consultate la 12 decembrie 2026; pasajele revizuite au fost reverificate la 13 decembrie 2026. Paginile Dumbarton Oaks refuză uneori clienții automați; nu e un semn că lipsesc pentru cititori.

1. **José de Acosta**, *Historia natural y moral de las Indias*, Sevilla, 1590, cartea a VI-a, cap. VIII („De los memoriales y cuentas que usaron los Indios del Perú”), retipărire fidelă după prima ediție, Madrid, 1894, vol. II, [Project Gutenberg](https://www.gutenberg.org/ebooks/50430); comparată cu traducerea lui Edward Grimston (1604), ed. Clements R. Markham, Hakluyt Society, 1880, vol. II, pp. 406–408, [Internet Archive](https://archive.org/details/naturalmoralhist61acosrich).
2. **Dumbarton Oaks**, *Written in Knots: Undeciphered Accounts of Andean Life*, expoziție online (curatori Juan Antonio Murro și Jeffrey Splitstoser, 2019), paginile [The Khipu](https://www.doaks.org/resources/online-exhibits/written-in-knots/the-khipu), [The Role of Knots](https://www.doaks.org/resources/online-exhibits/written-in-knots/the-role-of-knots), [The Role of Color](https://www.doaks.org/resources/online-exhibits/written-in-knots/the-role-of-color), [Inka Khipus](https://www.doaks.org/resources/online-exhibits/written-in-knots/inka/inka-khipus-145020131534-ce-1), [Post-Inka Khipus](https://www.doaks.org/resources/online-exhibits/written-in-knots/post-inka/post-inka-khipus-1534-ce2013present-1) și fișa obiectului PC.WBC.2016.072, [Khipu with summary cords](https://www.doaks.org/resources/online-exhibits/written-in-knots-undeciphered-accounts-of-andean-life/inka/khipu-with-summary-cords).
3. **Ashok Khosla**, *Khipu Field Guide*, pagina „Khipu Signs and Schematics”, legenda schemei nodurilor, [pagina](https://khipufieldguide.com/guidebook/KhipuSigns.html). Proiect independent de cercetare, care coroborează aici regula din nota 2.
4. **Gary Urton**, „Khipu Archives: Duplicate Accounts and Identity Labels in the Inka Knotted String Records”, *Latin American Antiquity* 16(2), 2005, pp. 147–167, [Harvard DASH](https://dash.harvard.edu/server/api/core/bitstreams/7312037e-6b09-6bd4-e053-0100007fdf3b/content).
5. **Inca Garcilaso de la Vega**, *First Part of the Royal Commentaries of the Yncas*, vol. II, cartea a VI-a, cap. VIII–IX, traducere Clements R. Markham, Hakluyt Society, 1871, pp. 121–125, [Internet Archive](https://archive.org/details/firstpartofroyal02vega). Scrisă în Spania, la decenii după cucerire.
6. **Jill Radsken**, „A student mines voices from the Incan past”, *Harvard Gazette*, 25 august 2017, [pagina](https://news.harvard.edu/gazette/story/2017/08/a-students-mines-voices-from-the-incan-past/). Articol de presă universitară despre studiul Medrano și Urton, publicat ulterior în *Ethnohistory* 65(1), 2018.
7. **Maria Contreras**, *Structural Pattern Mining in Inka Khipus: An Audit of Clustering and Provenance Classification in the Open Khipu Repository*, arXiv:2607.00185, versiunea 2, 24 noiembrie 2026, §3.1, §4.2, §5.3, §6, [versiunea HTML](https://arxiv.org/html/2607.00185v2). Preprint. Setul de date (§3.1) cuprinde 619 khipu-uri, 54.403 șnururi și 110.677 noduri; cele 18 etichete de perioadă provin de la un singur muzeu și de la un singur prefix de catalogator (§5.3). Reverificat pe versiunea 2 la 13 decembrie 2026.
8. **Warren Weaver**, *The Mathematics of Communication*, *Scientific American* 181(1), iulie 1949, pp. 11–15, [PDF](https://mt-archive.net/50/SciAm-1949-Weaver.pdf).
9. **U.S. Census Bureau**, *About the 1890 Decennial Census*, [pagina](https://www.census.gov/programs-surveys/decennial-census/decade/1890/about-1890.html).
10. **U.S. Census Bureau**, *The Hollerith Machine*, [pagina](https://www.census.gov/about/history/bureau-history/census-innovations/technology/hollerith-machine.html).
11. **Jason G. Gauthier, U.S. Census Bureau**, *History and the Census: Herman Hollerith and Mechanical Tabulation*, ianuarie 2016, [pagina](https://www.census.gov/about/history/stories/monthly/2016/january-2016.html).
12. **Computer History Museum**, *Making Sense of the Census: Hollerith's Punched Card Solution*, expoziția *Revolution*, [pagina](https://www.computerhistory.org/revolution/punched-cards/2/2).
13. **Smithsonian, National Museum of American History**, *Punch Cards for Data Processing*, [instantaneu Internet Archive din 9 ianuarie 2026](https://web.archive.org/web/20260109101155/https://www.si.edu/spotlight/punch-cards/punch-cards-data-processing) (pagina originală refuză clienții automați).
14. **Smithsonian, National Museum of American History**, *Hollerith Punch Card for Use in the Baltimore Census of Mortality*, obiectul nmah_694416, [instantaneu Internet Archive din 17 aprilie 2025](https://web.archive.org/web/20250417150509/https://www.si.edu/object/nmah_694416).
15. **Eleventh Census of the United States (1890)**, *Instructions to Enumerators*, rubrica „Color, sex, and age”, transcriere IPUMS USA, University of Minnesota, [pagina](https://usa.ipums.org/usa/voliii/inst1890.shtml).
16. **Walter F. Willcox**, *Census Statistics of the Negro*, *Yale Review*, noiembrie 1904, [Project Gutenberg](https://www.gutenberg.org/ebooks/59802). Titlul păstrează terminologia epocii.
17. **U.S. Census Bureau**, *History and the Census: 1890 Census Fire*, ianuarie 2021, [pagina](https://www.census.gov/about/history/stories/monthly/2021/january-2021.html).
18. **National Archives (SUA)**, *1890 Census, Delaware: Background*, [pagina](https://www.archives.gov/research/census/1890/1890-delaware.html). Distinge formularele arse (25%) de cele deteriorate de apă (50%) și consemnează autorizarea eliminării din 21 februarie 1933 și distrugerea din 1934 sau 1935.
19. **William Kent**, *Data and Reality*, North Holland, 1978; ed. a II-a, 1stBooks, 1998: prefața ediției originale și cap. 12, extrase publicate de autor, [bkent.net](https://www.bkent.net/Doc/darxrp.htm).
20. **Yoonsang Lee, Xi Ye, Eunsol Choi**, *AmbigDocs: Reasoning across Documents on Different Entities under the Same Name*, *Conference on Language Modeling* (COLM 2024), [pagina lucrării](https://proceedings.colm.cc/paper_files/paper/2024/hash/5358d1e6138dff5718c5e9790f5fa593-Abstract-Conference.html); textul consultat: arXiv:2404.12447, versiunea 3, 9 august 2024, [versiunea HTML](https://arxiv.org/html/2404.12447v3).

### Notă de volatilitate

Partea istorică se bazează pe cronici, documente oficiale și sinteze muzeale stabile, dar cercetarea despre khipu evoluează: descifrările parțiale și bazele de date se pot schimba odată cu noi descoperiri. Cifrele despre Open Khipu Repository se referă la versiunea folosită de preprintul citat. Rezultatele observate în studiile Tabula Rasa descriu o singură entitate, un singur set de interogări și ferestre de măsurare precise, iar sistemele AI se schimbă des. Toate au fost verificate la 12 decembrie 2026, iar pasajele revizuite, la 13 decembrie 2026.

*Articol publicat de AI Visibility Lab, proiect independent de cercetare aplicată și documentare în AI Visibility, GEO și AEO, fondat și coordonat de Alex Matescu. Ultima verificare factuală și a surselor: 13 decembrie 2026.*
