---
title: "Cine îi dă voie agentului să acționeze? De la autorizațiile imperiale la autonomia AI"
subtitle: "Infrastructurile puterii, episodul 5 din 5"
description: "Cine dă dreptul de a acționa și cine răspunde: de la tăblițele de autoritate mongole și o fraudă prin telegraf din 1834 la permisiunile agenților AI."
document_type: "article"
version: "0.9.6"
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
canonical: "https://delamatescu.ro/lab/articole/cine-ii-da-voie-agentului-sa-actioneze"
image: "/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-coperta-paiza-accesul-se-decide.webp"
image_alt: "Un mesager prezintă o paiza unui om de la intrarea unui popas; în fundal, un îngrijitor ține un cal pregătit."

category: "AI Ecosystem"
article_type: "Analiză"
purpose: "Al cincilea și ultimul episod al seriei „Infrastructurile puterii”: analiză editorială despre autorizare, control și răspundere, de la tăblițele de autoritate (paiza) ale Imperiului Mongol și frauda telegrafului optic din 1834–1836 la permisiunile, tokenurile și confirmările care limitează acțiunile agenților AI. Separă capacitatea tehnică, autorizarea, execuția, controlul și răspunderea. Nu este un experiment al AI Visibility Lab, nu oferă consultanță juridică, nu tratează recomandările OWASP ca lege și nu susține că paiza ar fi un mecanism criptografic sau că delegarea execuției transferă răspunderea."

audience:
  - "cititori interesați de istoria puterii și de AI"
  - "profesioniști care proiectează, autorizează sau folosesc agenți AI"
keywords:
  - "paiza"
  - "tăblițe de autoritate"
  - "Imperiul Mongol"
  - "telegraful Chappe"
  - "frauda fraților Blanc"
  - "prompt injection"
  - "least privilege"
  - "autorizare"
  - "agenți AI"
  - "răspundere"
related_topics:
  - "autorizare și permisiuni pentru agenți AI"
  - "securitatea sistemelor cu modele de limbaj"
  - "răspundere și guvernanță"
related_articles:
  - title: "De la menționare la tranzacție: ce înseamnă Agentic Visibility pentru un business"
    url: "https://delamatescu.ro/lab/articole/de-la-mentionare-la-tranzactie-ce-inseamna-agentic-visibility"
  - title: "AI ca oglindă și amplificator: ce arată raportul Anthropic despre intenție, context și folosirea Claude"
    url: "https://delamatescu.ro/lab/articole/ai-oglinda-amplificator-intentie-context-anthropic"
  - title: "Anatomia declinului (Ep. 3) – Mongolii și imperiul sfâșiat după Kublai Han"
    url: "https://delamatescu.ro/blog/anatomia-declinului-ep-3-mongolii-si"
version_history:
  - version: "0.9.6"
    date: "2027-01-02"
    status: "Draft"
    change: "Trei imagini noi în secțiunea „Mănușile cenușii de la Tours” (mărturisirea lui Lucas, agentul de la Paris, postul lui Guibout), din arhiva autorului, cu status de propunere; paragraful despre mecanism împărțit în trei, cu [12] și la cel despre pachet."
  - version: "0.9.5"
    date: "2027-01-02"
    status: "Draft"
    change: "Observația autorului după lectură: întrebările din „Lanțul răspunderii” trecute în listă. Intră și ajustările manuale ale autorului în S4, S9 și S11."
  - version: "0.9.4"
    date: "2026-12-31"
    status: "Draft"
    change: "Actualizare editorială de ritm: fraze legate, mai puține pauze, ton mai editorial în corpul articolului. Fără afirmații, surse sau trimiteri noi."
  - version: "0.9.3"
    date: "2026-12-13"
    status: "Draft"
    change: "Ajustări locale la revizia seriei (SERIES_REVIEW, 2026-12-13): fraza din S5 despre diagnosticul din răspuns armonizată cu E4; Weaver atribuit episoadelor 3 și 4, nu tuturor episoadelor anterioare; tăblițele Phakpa „folosite”, nu „valabile”, doar în teritoriile Yuan (ca la Dang); tranziția din deschidere nu mai repetă formula din E2. Fără schimbări de structură, cifre sau surse."
  - version: "0.9.2"
    date: "2026-12-13"
    status: "Draft"
    change: "Revizie după auditul extern (A1–A8): token valid vs drepturi pentru operație vs limitele mandatului; confirmarea pentru operația concretă; concluzia Theodulus, propagarea și momentul diagnosticului calibrate; opțiunile OWASP prezentate ca alternative combinabile; curierul păstrat în lanțul răspunderii; formulările juridice (Du Camp, nota Moffatt) restrânse la sursă. Fraza de orientare despre rolul celor trei cazuri, adăugată la cererea lui Alex; lungimea acceptată de Alex ca episod final."
  - version: "0.9.1"
    date: "2026-12-13"
    status: "Draft"
    change: "Verificare factuală la sursă a tuturor celor 18 note și a raportului Anthropic (nou, nota 17): descrierea plăcii, etimologia paiza/gerege, treapta cu gerfalcon, sursa autorizației scrise, formulările RFC 6750, MCP și OWASP, atribuirea fragmentării, data legii din 1837; formule E3/E4 nereluate."
  - version: "0.9.0"
    date: "2026-12-12"
    status: "Draft"
    change: "Prima versiune completă, cu registru de afirmații și verificare factuală internă."
---

*Documentare încheiată la 13 decembrie 2026. Analiză editorială bazată pe obiecte muzeale, relatări de călători, cercetare istorică, o decizie judiciară, standarde și documentație tehnică publică; nu este un experiment al AI Visibility Lab.*

![Un mesager prezintă o paiza unui om de la intrarea unui popas; în fundal, un îngrijitor ține un cal pregătit.](./imagini/e5-coperta-paiza-accesul-se-decide.webp)

*Ilustrație conceptuală, generată cu AI, a prezentării unui semn de autoritate la un popas al rețelei mongole. Nu reprezintă o procedură documentată sau un exemplar muzeal reprodus fidel.*

Placa e rotundă, de fier, înaltă de 18 centimetri, cu literele decupate prin metal și umplute cu argint, așa că ies în relief pe ambele fețe, iar pe spate inscripția apare în oglindă. Sunt scrise într-un alfabet creat la curtea lui Kublai Han de un călugăr tibetan, Phakpa, ca să poată fi scrise cu el toate limbile imperiului. Obiectul, datat spre sfârșitul secolului al XIII-lea, se află în colecția Muzeului Metropolitan de Artă din New York, iar fișa muzeului traduce inscripția astfel: „Prin puterea Cerului Veșnic, un edict al Împăratului [Hanului]. Cine nu are respect va fi vinovat.” [1][2]

Inscripția nu numește pe nimeni și nu spune cine poartă placa, unde merge sau de ce, ci doar de unde vine puterea și ce pățește cine nu o recunoaște. Istoricul Christopher Atwood, care a scris despre acest obiect, explică ce însemna el pe drum: tăblițele de acest tip erau date mesagerilor și le dădeau dreptul la adăpost, hrană, cai proaspeți și escortă, de la o stație la alta a rețelei de poștă. În imperiu erau cunoscute mai ales ca *paiza*, lectura persană a cuvântului chinezesc pentru „tăbliță”, iar numele mongol, *gerege*, „ceea ce dă mărturie”, apare doar în textele scrise în mongolă. [2]

Pe tăblițele mongole păstrate ale demnitarilor, formula de încheiere mergea mai departe: cine nu respecta decretul „va fi pedepsit, va muri”. Atwood arată că, în reformele lui Kublai, inscripția a fost simplificată și nu mai spune „va muri”. [2]

Să ne oprim la poarta unei stații, în clipa în care cineva arată o asemenea tăbliță și cere un cal. Cine i-a dat-o? Ce îi permitea și ce nu? Cine răspundea dacă o folosea greșit? Aceleași întrebări se pun astăzi despre un program căruia îi dăm voie să trimită un mesaj, să facă o rezervare sau o plată în numele nostru, și le urmăresc mai departe în trei cazuri: tăblița arată cum era recunoscută o autorizare și unde se oprea ea, frauda de la Tours arată ce se întâmplă când un participant al rețelei e cumpărat, iar asistentul de e-mail din scenariul OWASP arată ce poate face o permisiune mai largă decât sarcina.

## Tăblița nu dădea un singur drept

Nu toate tăblițele deschideau aceleași uși. Istoricul chinez Dang Baohai, care a studiat exemplarele păstrate, distinge trei feluri: tăblițele de poștă, care permiteau folosirea rețelei, tăblițele deținătorilor de funcții, mai ales ale comandanților militari, și tăblițele pentru patrulă și pentru drumurile de noapte. [3] Potrivit lui Atwood, tăblița de mesager trebuia folosită numai pe drumurile poștei. Cea de rang mai înalt, dată comandanților, conducătorilor locali, supraveghetorilor numiți de mongoli, dar și negustorilor care lucrau cu bani ai casei imperiale și clericilor religiilor recunoscute, dădea dreptul de a cere bunuri și servicii de la oricine, nu doar de la stații. Venea însoțită de un decret cu sigiliu roșu, care spunea de ce primise posesorul tăblița și cât de departe mergea puterea ei. [2]

Marco Polo descrie același sistem din afară: căpitanii de o sută și de o mie aveau tăblițe de argint sau de aur, comandantul de zece mii una cu cap de leu, iar toți primeau și împuterniciri scrise, „cu toate puterile și privilegiile lor”. Cei mai mari baroni primeau o tăbliță cu gerfalconi, cu care puteau lua, pentru un mesager al lor, caii oricui, „fie el chiar rege”. [4] În alt capitol, Polo pune tăblița cu gerfalcon la curierii urgenți, care, dacă le cădea calul, puteau da jos de pe cal pe oricine întâlneau pe drum. „Nimeni nu îndrăznește să refuze.” [4] Potrivit lui Atwood, Kublai a creat în 1261 o treaptă nouă, pentru poșta de urgență, marcată nu cu un cap de tigru, ci cu un gerfalcon. [2] Asemenea tăblițe sunt cunoscute numai din izvoare scrise, pentru că niciuna nu s-a păstrat. [3]

Tăblița nici nu era întotdeauna necesară, cum am văzut în primul episod, nici nu ajungea de una singură. Potrivit unor reglementări chinezești ale poștei, păstrate într-o mare compilație de la începutul dinastiei Ming și citate de istoricul Márton Vér, cine folosea poșta avea nevoie și de tăbliță, și de o autorizație scrisă. Actele erau emise la niveluri diferite: ordinele locale de aprovizionare, în uigură, erau valabile pe o arie mică și adesea pentru o singură ocazie, iar decretele mongole emise la vârf, pentru teritorii întregi. Vér vorbește despre un sistem de autorizări „foarte complex”. [3]

Iar semnul de autoritate funcționa doar acolo unde era recunoscut. Potrivit lui Dang, tăblițele rotunde scrise în alfabetul lui Phakpa erau folosite numai în teritoriile dinastiei Yuan, pentru că celelalte hanate mongole nu acceptau acest alfabet. [3] Franciscanul Guillaume de Rubrouck, aflat în 1254 la curtea marelui han Möngke, povestește un caz care arată o altă limită. Un cleric din Acra, care își spunea Raymond, dar se numea de fapt Theodulus, se prezentase la han drept om care poate duce soli la regele Franței și la papă. Möngke i-a dat un sol, iar solului i-a dat „bula” lui, o placă de aur pe care era scris ordinul hanului: „Cine o poartă poate porunci ce vrea, și se va face fără întârziere.” Ajuns la Vatatzes, împăratul bizantin de la Niceea, Theodulus a fost întrebat dacă are scrisori de la papă, de vreme ce conducea soli, și, cum n-avea, Vatatzes l-a aruncat în închisoare și i-a luat tot ce strânsese. Solul a murit acolo, iar placa a fost trimisă înapoi hanului. [5] Relatarea nu spune ce greutate a avut placa la Niceea, ci doar că semnul dat solului nu a ținut locul scrisorilor pe care Vatatzes i le cerea lui Theodulus. Un semn de autoritate nu dovedea toate calitățile invocate de cei care călătoreau cu purtătorul lui.

## Cine avea voie să ceară caii

Regulile existau, dar erau încălcate din primele decenii. Istoricul Adam Silverstein a descris trei abuzuri care au dus la reformele marelui han Möngke din 1251, valabile, observă Vér, pentru toată existența rețelei: tăblițele emise de conducătorii anteriori rămâneau în uz, așa că tot mai mulți oameni fără drept foloseau poșta și o blocau, animalele și hrana erau luate de la localnici și de la călătorii obișnuiți, iar negustorii foloseau rețeaua peste măsură. [3] În teorie, scrie Atwood, toate tăblițele se retrăgeau la moartea unui mare han și la urcarea pe tron a altuia, însă în practică regula era adesea ignorată. [2]

Möngke a răspuns prin restrângere: le-a luat tăblițele asociațiilor de negustori, a limitat folosirea poștei la prinți și la înalți demnitari, numai în misiuni oficiale, cu un număr fix de cai și de provizii, și le-a interzis să părăsească drumurile poștei ca să intre în sate sau orașe unde nu aveau treabă oficială. [3] Măsuri asemănătoare au revenit sub Kublai și, în Iranul mongol, sub Ghazan, care a limitat și el numărul tăblițelor valabile. Vér trage o concluzie simplă: faptul că restrângerea accesului revine mereu printre scopurile reformelor arată că regulile nu erau întotdeauna respectate. [3]

Problema nu era mongolă, pentru că, cu peste o mie de ani înainte, cine folosea transportul de stat roman avea nevoie de un permis, numit *diploma*. Istorica Anne Kolb arată că abuzurile veneau mai ales de la călători, care cereau mai multe mijloace de transport decât le dădea permisul sau servicii care nu li se cuveneau, iar împărații au răspuns reluând la intervale regulate aceleași reguli. În anul 132, Hadrian a aflat la Maroneia, în Tracia, că unii călători cereau cazare gratuită în oraș, iar edictul lui le amintea că hanurile din oraș nu se aflau pe drumul public, singurul traseu autorizat, și că trebuiau să folosească stațiile din afara lui. [6] Peste un mileniu, Möngke avea să le interzică solilor mongoli să intre în satele din afara drumului poștei.

Existau și forme de control, pentru că într-o versiune a textului lui Polo, la fiecare post al alergătorilor un grefier notează ora sosirii și a plecării fiecărui curier, iar alți funcționari fac inspecții lunare și îi pedepsesc pe alergătorii care și-au făcut prost treaba. [4] Privilegiul avea și un revers: decretele de scutire, date mai ales comunităților religioase, îi apărau pe posesori de rechizițiile celorlalți. Atwood le numește, alături de tăblițe, monumente ale privilegiilor clasei conducătoare: dreptul de a cere de la alții și dreptul de a nu da nimic. [2]

## O cheie care deschide numai anumite uși

Un sistem informatic pune două întrebări diferite: prima, cine ești, ține de *autentificare*, iar a doua, ce ai voie să faci, ține de *autorizare*. Un program care lucrează în numele unui om, cum e un agent AI, primește adesea dreptul de acces sub forma unui *token*, un șir de caractere pe care îl prezintă serviciului la fiecare cerere, ca pe o cheie.

Un standard al internetului din 2012 definește „tokenul la purtător” (*bearer token*) printr-o singură proprietate: oricine îl are îl poate folosi, la fel ca oricine altcineva care îl are, fără să dovedească faptul că deține o cheie criptografică. De aceea, adaugă standardul, un asemenea token trebuie protejat de dezvăluire. [7] Rubrouck ar fi recunoscut ideea: „Cine o poartă poate porunci ce vrea.” [5]

Asemănările merg mai departe, ca funcție, nu ca mecanism. Specificația Model Context Protocol (MCP), unul dintre protocoalele prin care aplicațiile AI se conectează la instrumente și la date, prevede, pentru conexiunile prin HTTP la serverele care cer autorizare (opțională în protocol), tokenuri cu *domenii de acces* (în engleză, *scopes*), astfel că un token poate permite, de pildă, doar citirea unor fișiere. Specificația le recomandă aplicațiilor să solicite numai domeniile necesare operației și le obligă pe servere să verifice că tokenul a fost emis anume pentru ele, iar dacă tokenului îi lipsesc domeniile cerute de o operație, serverul ar trebui să refuze cererea. [8] Este principiul pe care institutul american de standarde NIST îl numește *least privilege*, privilegiul minim: un sistem trebuie să restrângă drepturile utilizatorilor, „sau ale proceselor care acționează în numele utilizatorilor”, la minimul necesar sarcinii. [9]

Tăblița de poștă, bună doar pe drumurile poștei, seamănă cu un domeniu de acces restrâns. Tăblița scrisă într-un alfabet pe care celelalte hanate nu-l acceptau seamănă cu un token valabil doar la serviciul pentru care a fost emis. Tăblițele domniilor anterioare, rămase în circulație, seamănă cu cheile pe care nu le-a revocat nimeni.

Analogia are însă limite clare. Tăblița era verificată de oameni, la stație, care o puteau cântări, puteau refuza sau raporta, pe când un token e verificat de un program, în două trepte: dacă e valid și dacă drepturile asociate lui permit operația cerută. Standardul din 2012 are un răspuns anume pentru cererea care „are nevoie de privilegii mai mari” decât cele date de token. [7] Tăblița nu autentifica pe nimeni în sens criptografic: cine o avea în mână părea îndreptățit, iar puterea ei exactă o stabileau decretele și autorizațiile scrise care o însoțeau. [2][3] Mai ales, purtătorul ei era un om care hotăra singur ce face cu ea, în timp ce un agent acționează pe baza unor instrucțiuni pe care le interpretează, iar instrucțiunile, cum vom vedea, nu vin întotdeauna de la cine credem.

## De la a propune la a face

Să luăm un exemplu ipotetic. Cineva îi cere unui agent să-i găsească o cameră de hotel pentru o conferință, să compare prețurile și să rezerve varianta cea mai potrivită. Căutarea și comparația produc informație, o listă, un tabel sau o recomandare, pe care omul o poate citi și respinge, însă rezervarea și plata sunt altceva, pentru că schimbă ceva în lume, pentru hotel, pentru bancă, pentru cel care plătește. Ca agentul să ajungă până acolo, trebuie îndeplinite condiții precise: instrumentele potrivite conectate, acces la un cont și la un mijloc de plată, o interfață care permite operația. Nu orice asistent AI face așa ceva și nu în orice aplicație. Lanțul de mecanisme prin care un sistem trece de la recomandare la tranzacție a fost analizat separat în [De la menționare la tranzacție](/lab/articole/de-la-mentionare-la-tranzactie-ce-inseamna-agentic-visibility).

Cel puțin un furnizor trage linia în același loc. Documentația Anthropic pentru instrumentul care îi permite modelului să folosească un calculator recomandă ca un om să confirme deciziile care pot avea „consecințe semnificative în lumea reală” și sarcinile care cer consimțământ explicit, precum finalizarea unei tranzacții financiare sau acceptarea unor termeni și condiții. [10]

Accesul la cont nu stabilește însă și limitele mandatului. În exemplul nostru, verificările sunt trei: tokenul e valid pentru serviciul de rezervări, drepturile lui permit rezervarea, nu doar citirea ofertelor, iar rezervarea respectă perioada, bugetul și condițiile cerute de om. Dacă una nu trece, agentul se oprește sau cere lămuriri, iar confirmarea, când e cerută, trebuie să privească rezervarea concretă, cu hotelul, datele, prețul și condițiile ei, nu un „da” general. A treia verificare ține de exemplul nostru, nu de vreun standard.

![Trei verificări pentru o rezervare: token valid pentru serviciu, drepturi pentru rezervare și respectarea perioadei, bugetului și condițiilor cerute. O verificare nereușită oprește execuția sau cere clarificare.](./imagini/e5-cheia-drepturile-si-mandatul.svg)

*Exemplu ipotetic. Validitatea accesului, dreptul de a executa operația și limitele cererii sunt verificări distincte. Confirmarea, când este necesară, privește rezervarea concretă.*

Al treilea și al patrulea episod au urmat cele trei niveluri ale comunicării descrise de Warren Weaver în 1949, până la ultimul, al efectului: mesajul înțeles produce sau nu ce voia expeditorul? [11] Pentru un agent, comportamentul nu mai e al unui om care a citit un mesaj, ci operația executată chiar de sistem. Aici se oprește însă cadrul lui Weaver, care măsoară efectul față de ce a dorit expeditorul și nu întreabă dacă expeditorul avea dreptul să-l dorească, dacă instrucțiunea venea într-adevăr de la el și nici cine răspunde când comportamentul țintește pe altcineva. Acestea nu mai sunt probleme de comunicare, ci de autoritate.

## Mănușile cenușii de la Tours

Al treilea episod al seriei a pomenit în trecere frauda fraților Blanc, ca exemplu de semn străin strecurat într-o rețea care nu înțelegea ce transmite, însă detaliile ei arată mai mult decât atât.

Descrierea completă e a jurnalistului Maxime Du Camp, într-un articol din 1867. În mai 1836, directorul telegrafului din Tours a fost informat că Guibout și Lucas, operatorii postului nr. 4, aflat pe clădirea primăriei, foloseau semnalele pe ascuns, iar în timpul anchetei Lucas, bolnav și aproape de moarte, a mărturisit tot. [12] În scena imaginată aici, telegraful se vede prin fereastră, între Lucas și omul care îi ascultă mărturisirea.

![Lucas, sprijinit pe perne, vorbește cu un bărbat care ține o pană deasupra unui carnet. La fereastră se vede un telegraf optic.](./imagini/e5-01-tours-marturisirea-lui-lucas.webp)

*Tours, mai 1836. Potrivit lui Du Camp, Lucas a mărturisit în timpul anchetei că semnalele erau folosite pe ascuns. [12] Scenă imaginată cu AI (ChatGPT), în scop ilustrativ.*

Mecanismul era acesta: un agent al fraților François și Joseph Blanc, speculanți la bursă din Bordeaux, urmărea la Paris cursul rentei de 3% și, dacă renta scădea, îi trimitea lui Guibout prin poștă o pereche de mănuși sau de ciorapi cenușii, iar dacă urca, mănuși albe sau un fular. [12] În ilustrație, vestea că renta a crescut stă pe hârtia de împachetat, gata de trimis la Tours.

![Un bărbat consultă o foaie cu cotații lângă o pereche de mănuși albe pe hârtie de împachetat. Afară se vede o diligență.](./imagini/e5-02-paris-renta-si-manusile-albe.webp)

*Paris. O pereche de mănuși albe îi transmitea lui Guibout că renta crescuse. [12] Scenă imaginată cu AI (ChatGPT), în scop ilustrativ. Cotațiile sunt fictive.*

Imediat după sosirea diligenței poștale de la Paris, Guibout introducea în prima depeșă oficială spre Bordeaux un semnal fals convenit, apoi transmitea semnalul pentru „eroare”. [12] În ilustrația postului de la Tours, mănușile au ajuns pe masa lui Guibout. De aici, vestea își continua drumul prin mișcarea brațelor telegrafului.

![Guibout acționează o manivelă sub brațele telegrafului optic. Pe masă se văd mănușile albe și registrul de semnale.](./imagini/e5-03-tours-guibout-telegraful-chappe.webp)

*Tours, postul nr. 4. Guibout introducea semnalul convenit într-o depeșă oficială, apoi anunța o eroare. [12] Scenă imaginată cu AI (ChatGPT), în scop ilustrativ. Poziția brațelor este orientativă.*

Semnalul fals mergea totuși până la capătul liniei, repetat din post în post, iar la Bordeaux directorul îl scotea din depeșă, numai că acolo operatorul turnului Saint-Michel îl citise deja și îl comunicase unui funcționar al fraților Blanc. [12] Între 22 august 1834 și 25 august 1836, frații au primit semnalul de 121 de ori, iar Guibout primea 300 de franci pe lună și 50 pentru fiecare semnal fals, într-o vreme în care câștiga un franc și jumătate pe zi. [12] Muzeul Poștei din Paris confirmă, în linii mari, frauda și legea care i-a urmat. [13]

Două lucruri din acest mecanism au supraviețuit telegrafului. Primul: corectura de la capăt nu a oprit propagarea, pentru că depeșa ajungea curată la destinatarul oficial, dar cine citise semnalul înaintea punctului de control acționase deja. Al doilea: frauda se ascundea chiar în procedura de corectare a rețelei, unde un semnal urmat de „eroare” arăta ca o greșeală obișnuită de operator. Iar după relatarea lui Du Camp, frauda nu a fost prinsă de controalele rețelei, ci după aproape doi ani, printr-o informare și o mărturisire.

Analogia cu ce se numește astăzi *prompt injection*, injectarea de instrucțiuni, trebuie trasă cu grijă, pentru că Guibout nu a fost păcălit, ci cumpărat. Era un participant compromis, care primea instrucțiunile pe un canal paralel, prin poștă, și le executa știind ce face, pe când într-un atac de tip prompt injection sistemul nu e mituit, ci indus în eroare de un conținut străin. Proiectul de securitate OWASP, care publică o listă a principalelor riscuri pentru aplicațiile cu modele de limbaj, descrie varianta indirectă: modelul primește conținut din surse externe, cum ar fi pagini web sau fișiere, iar datele din acel conținut îi schimbă comportamentul în moduri neprevăzute. [14] Cercetătorii care au demonstrat în 2023 atacuri de acest fel asupra unor aplicații reale au rezumat problema așa: aplicațiile care integrează modele de limbaj „estompează linia dintre date și instrucțiuni”. [15] Documentația Anthropic citată mai sus o spune la fel de direct: în anumite situații, modelul urmează comenzi găsite în conținut, chiar când acestea contrazic instrucțiunile utilizatorului. [10]

Cazul Blanc seamănă mai mult cu o altă cauză din lista OWASP: un agent compromis, într-un sistem în care mai mulți agenți colaborează. [16] Pentru ambele, cazul de la Tours arată ce se poate întâmpla când un participant compromis introduce un semnal pe care stațiile următoare îl retransmit, iar corectura vine după ce informația a fost deja citită. Cât de departe ajunge semnalul într-un sistem AI depinde de drepturile componentei compromise și de controalele de după ea.

## Când eroarea devine faptă

OWASP descrie, ca exemplu, un asistent personal care are acces la căsuța de e-mail a unui om ca să-i rezume mesajele primite, printr-o extensie aleasă de dezvoltator care poate și să trimită mesaje, iar un e-mail construit cu rea-intenție îi cere modelului să caute în căsuță informații sensibile și să le trimită atacatorului. [16] Scenariul e ilustrativ, nu un incident raportat, dar arată cum se compun două probleme: o instrucțiune străină și o permisiune de care sarcina nu avea nevoie.

OWASP numește a doua problemă *excessive agency*, o putere de acțiune excesivă, și îi găsește trei rădăcini: funcții de prisos, permisiuni de prisos și autonomie de prisos. Important e că definiția nu depinde de cauză, pentru că vulnerabilitatea e cea care permite acțiuni dăunătoare ca răspuns la rezultate neașteptate, ambigue sau manipulate ale modelului, „indiferent ce anume” îl face să funcționeze greșit, fie o halucinație, o instrucțiune injectată sau un agent compromis. [16]

Aici se leagă firul seriei. Episodul anterior a arătat că, doar din răspunsul greșit, nu putem stabili întotdeauna unde a apărut eroarea: la sursă, la recuperare, la asociere, la interpretare sau în mai multe locuri deodată. Când răspunsul devine faptă, o verificare făcută abia după execuție poate veni prea târziu ca să prevină efectul. Ce are voie sistemul să facă trebuie stabilit și aplicat înainte. Măsurile propuse de OWASP pentru exemplul cu e-mailul sunt de acest tip și se aleg sau se combină după aplicație: o extensie care doar citește, deci fără funcția de trimitere; un token care permite doar citirea, deci serviciul refuză trimiterea; iar dacă aplicația redactează mesaje, utilizatorul verifică fiecare mesaj și apasă singur „trimite” sau îl respinge. [16] Nu sunt etapele aceluiași drum: dacă funcția de trimitere lipsește, nu are nimeni ce confirma.

![Utilizatorul cere un rezumat al mesajelor, dar un e-mail conține o cerere străină de trimitere a datelor. Funcțiile limitate, permisiunile de citire și verificarea umană pot opri acțiunea propusă.](./imagini/e5-instructiunea-si-controlul-actiunii.svg)

*Schemă conceptuală după exemplul OWASP privind Excessive Agency. Controalele se aleg și se combină în funcție de aplicație. Nu reprezintă un incident real sau o garanție de securitate completă.*

## Aceeași autorizație, două misiuni

Rubrouck consemnează și ce i-a cerut Möngke solului pe care îl trimitea cu Theodulus: potrivit lui, interpretul de la acea audiență l-a auzit pe han spunând: „Mergi cu omul acesta; cercetează bine drumurile, țara, orașele, oamenii și armele lor.” [5] Sub aceeași placă de aur, misiunea diplomatică era și una de recunoaștere, iar tăblițele însele serveau deopotrivă mesagerilor poștei și comandanților militari. [2]

Dualitatea nu ține de obiect, ci de cine îl emite și de cine îl folosește. Aceleași proprietăți care fac un agent util, capacitatea de a lucra mulți pași fără supraveghere, în paralel, păstrând contextul, reduc și costul unor activități abuzive. Raportul de securitate publicat de Anthropic în septembrie 2026, analizat în [AI ca oglindă și amplificator](/lab/articole/ai-oglinda-amplificator-intentie-context-anthropic), descrie operațiuni cibernetice în care recunoașterea, exploatarea, construirea instrumentelor și prelucrarea datelor erau delegate modelelor, în paralel. Același raport notează că oamenii au păstrat deciziile care contau cel mai mult pentru ei, de la alegerea țintelor la valorificarea rezultatelor. [17] Infrastructura nu alege între cele două folosiri. Cine autorizează poate măcar să le limiteze.

## Lanțul răspunderii

Când un agent face ceva greșit, întrebarea „cine e de vină?” ascunde mai multe întrebări:

- **capacitatea:** ce poate face sistemul din punct de vedere tehnic, așa cum l-au construit cei care l-au realizat?
- **autorizarea:** cine i-a dat voie să facă operația?
- **execuția:** ce componentă a executat-o efectiv?
- **controlul:** cine o putea opri, corecta sau anula?

Apoi, separat, vine ce răspundere au organizațiile implicate față de clienți și ce spune legea, care diferă de la o țară la alta. Delegarea execuției mută operația, dar nu mută de la sine răspunderea.

Procesul de la Tours arată cât de ușor se pot pierde faptele printre aceste distincții. În martie 1837, juriul curții cu jurați a primit trei întrebări despre Guibout. A transmis alte semnale decât cele ale administrației? Da. A primit daruri ca să le transmită? Da. Transmițându-le, a făcut un act al funcției sale? Nu. Prin acest ultim răspuns, acuzații nu au fost achitați, ci absolviți. Faptele erau recunoscute, dar, în relatarea lui Du Camp, răspunsul juriului le scotea de sub articolele 177 și 179 din Codul penal, invocate în proces. Cazul, scrie el, „nu fusese prevăzut de lege”. [12]

Ministerul trăsese deja concluzia. În ianuarie 1837, ministrul de interne, Gasparin, prezenta Camerei o lege care rezerva telegraful guvernului: „Suntem siliți să cerem legislației mai mult decât înaintașii noștri, pentru că cerem mai puțin arbitrariului.” Legea, adoptată în același an, pedepsea cu închisoare și amendă pe oricine transmitea „fără autorizație semnale dintr-un loc în altul”, cu telegraful sau prin orice alt mijloc. [12][13] Regula despre cine are voie să transmită a venit după abuz, nu înaintea lui.

O decizie recentă arată cum a privit un tribunal încercarea de a pune distanță între o companie și sistemul ei automat. În 2024, un tribunal pentru litigii mici din Columbia Britanică, în Canada, a judecat plângerea unui client căruia chatbotul de pe site-ul Air Canada îi spusese că poate cere retroactiv tariful redus pentru deces în familie, deși compania nu permitea asta. Air Canada a susținut că nu poate răspunde pentru informațiile date de unul dintre agenții sau reprezentanții săi, inclusiv de un chatbot, iar tribunalul a numit argumentul „o susținere remarcabilă”: chatbotul era doar o parte a site-ului, iar compania răspundea pentru toate informațiile de pe el, fie că veneau dintr-o pagină statică, fie dintr-un chatbot. [18] Decizia privește o singură jurisdicție, o sumă mică și o informație greșită, nu o acțiune executată de un agent, așa că nu e o regulă universală. Arată însă cât de puțin a cântărit, în acest caz, argumentul „nu noi, ci programul”.

## Când drumul trăiește mai mult decât regulile

Regula retragerii tăblițelor presupunea un mare han care să le retragă și unul nou care să emită altele. Fragmentarea imperiului începuse mai devreme, cum am văzut în primul episod, dar după 1260, când pretenția lui Kublai la titlul de mare han a fost contestată, imperiul s-a împărțit, în fapt, în patru regimuri independente. [2] Tăblițele în alfabetul lui Phakpa, cum am văzut, erau folosite doar în teritoriile lui Kublai. [3] Semnul de autoritate s-a fragmentat odată cu ordinea politică ce îl făcea recunoscut. Rețeaua de stații a supraviețuit în statele succesoare, dar autoritatea care o controla nu mai era aceeași peste tot.

Ar fi greșit să explicăm sfârșitul imperiului prin tăblițe sau prin poștă, pentru că, așa cum arată primul episod și, din unghiul conducerii și al succesiunii, [Anatomia declinului](/blog/anatomia-declinului-ep-3-mongolii-si), cauzele au fost multe și diferite de la un hanat la altul. Merită însă despărțite două feluri de instituții. Cele administrative, adică regulile poștei, retragerea tăblițelor, inspecțiile, au fost refăcute de mai multe ori, de Möngke, de Kublai, de Ghazan, pe când cele politice, care hotărau cine e mare han și deci cine poate emite semnul suprem de autoritate, nu au mai funcționat pentru întregul imperiu ca înainte. Drumurile au rămas, iar cine are dreptul să le folosească a devenit o întrebare cu mai multe răspunsuri.

## Cum se recunoaște administrarea responsabilă

Nicio măsură nu rezolvă singură problema, iar OWASP admite că, din cauza felului în care funcționează modelele generative, nu e clar dacă există metode sigure de prevenire a injectării de instrucțiuni. [14] Consecințele se pot totuși limita, iar documentele citate în acest episod converg spre câteva practici, dintre care unele seamănă, ca funcție, cu ce au încercat administratorii poștei mongole, dar se deosebesc de ele prin scară și prin faptul că sunt verificate de programe, nu de oameni la poarta stației.

Permisiunile trebuie să fie pe măsura sarcinii: un agent care citește nu are nevoie de dreptul de a șterge sau de a trimite, iar domeniile de acces cerute trebuie să fie cele minime. [8][16] Decizia dacă o acțiune e permisă sau nu trebuie luată în sistemele care o execută, nu lăsată pe seama modelului. [16] Conținutul venit din surse externe trebuie separat de instrucțiunile utilizatorului și marcat ca neverificat. [14] Acțiunile cu efecte importante, de la o plată la un mesaj trimis în numele cuiva, cer confirmarea unui om, pentru acțiunea concretă, nu pentru sarcină în general. [10][14][16] Grefierul lui Polo nota ora fiecărei sosiri. Echivalentul de azi e jurnalul de execuție, care arată ce a făcut agentul, când și cu ce drept. OWASP spune deschis că jurnalele și limitarea numărului de acțiuni nu previn abuzul, dar îi reduc paguba și dau timp ca el să fie observat. [16] Cheile vechi trebuie retrase: regula mongolă care cerea retragerea tăblițelor la fiecare schimbare de domnie era bună, numai că nu se aplica. [2]

Și trebuie să existe cineva care poate fi întrebat. Augustus voia, potrivit lui Suetonius, un mesager care să poată răspunde la întrebări despre depeșa pe care o aducea. [19] După ce un agent a acționat, programul nu poate răspunde în locul celor care l-au pus să acționeze. Cineva trebuie să poată explica ce i s-a permis, de cine și de ce.

## Curierul și cheia

În primul episod al seriei, un curier se apropia de o stație, cu clopoței la brâu. Dacă ducea o depeșă urgentă, putea avea la el tăblița cu gerfalcon, iar cu ea putea da jos de pe cal pe oricine întâlnea. [4] Puterea lui era mare și îngustă, pentru că el nu stabilea ce scrie în depeșă și nici ce se hotăra pe baza ei, emitentul și destinatarul având alte roluri și alte responsabilități, dar nici executanții nu stăteau în afara regulilor: la posturile alergătorilor, scrie Polo, cei care își făceau prost treaba erau pedepsiți. [4]

Un agent AI care primește un token poartă o cheie asemănătoare. După cum e configurat, sistemul din care face parte poate face și ce curierul nu făcea: citește, interpretează, combină și execută. Aceste puteri nu vin doar din token, ci din instrumentele și drepturile pe care i le dă cineva. Între cei doi stă întrebarea care a străbătut seria: crește capacitatea de a administra responsabil aceste infrastructuri în același ritm în care crește puterea lor de a produce schimbări?

Cazurile din acest episod nu dau un răspuns liniștitor, dar nici unul fatalist. Capacitatea de a administra nu a crescut de la sine, ci a fost construită, de obicei după abuz și de mai multe ori. Möngke a reformat poșta în 1251, după ce tăblițele vechi umpluseră drumurile, iar Kublai și Ghazan au reluat aceleași restricții, Hadrian a reamintit regulile generale după plângeri, iar ministerul francez a cerut o lege după frauda de la Tours. Diferența de astăzi e că nu mai pornim de la zero, pentru că privilegiul minim, domeniile de acces, jurnalele, confirmările și revocarea există deja ca principii și ca standarde. Ce nu există de la sine este hotărârea de a le aplica înaintea abuzului, nu după el, și de a numi de fiecare dată un om sau o organizație care răspunde.

Infrastructurile au extins mereu ce poate face o societate. Cine are voie să folosească această putere, în ce limite și cu ce răspundere rămâne, de fiecare dată, o decizie a oamenilor.

## Surse și metodologie

Articolul este o analiză editorială, nu o cercetare istorică originală și nici un experiment al AI Visibility Lab. Pentru partea istorică au fost preferate sursele primare în traduceri academice (Marco Polo, Rubrouck, Suetonius), o fișă muzeală, eseul unui istoric al Imperiului Mongol despre același obiect, o teză de doctorat care sintetizează istoriografia poștei mongole și un studiu despre transportul de stat roman. Relatările de călător sunt tratate ca mărturii, nu ca descrieri neutre: Rubrouck redă povestea lui Theodulus din auzite, iar Polo atribuie tăblița cu gerfalcon, în două capitole, unor posesori diferiți. Afirmațiile pe care o sinteză le preia de la alți autori (Dang, Silverstein, Allsen, Morgan) sunt atribuite acelei sinteze. Detaliile fraudei fraților Blanc provin dintr-o singură descriere amănunțită, a lui Maxime Du Camp (1867), un text jurnalistic apropiat de epocă, confirmat în linii mari de Muzeul Poștei din Paris; relatările presei judiciare din 1837 nu au putut fi consultate. Pentru partea tehnică au fost folosite un standard al internetului, o specificație de protocol, un glosar NIST, lista de riscuri OWASP, un studiu academic, documentația și un raport de securitate ale unui furnizor; recomandările OWASP sunt bune practici, nu obligații legale, iar documentația și raportul furnizorului descriu propriul produs și investigațiile proprii. Decizia Air Canada e citată ca exemplu dintr-o singură jurisdicție, nu ca regulă generală, iar articolul nu oferă consultanță juridică. Exemplul cu rezervarea la hotel e ipotetic. Citatele din engleză și franceză sunt traduse de autor. Sursele au fost consultate la 12 și 13 decembrie 2026.

1. **The Metropolitan Museum of Art**, *Safe Conduct Pass (Paiza) with Inscription in Phakpa Script*, China, dinastia Yuan, sfârșitul secolului al XIII-lea, fier cu încrustații de argint, nr. de inventar 1993.256, [fișa obiectului](https://www.metmuseum.org/art/collection/search/39624), consultată prin [instantaneul Internet Archive din 15 martie 2026](https://web.archive.org/web/20260315061327/https://www.metmuseum.org/art/collection/search/39624) (pagina originală refuză clienții automați); metadatele, prin API-ul public al muzeului.
2. **Christopher P. Atwood**, *Mongol Messenger's Badge (Paiza or Gerege) in Pakpa Script: Signs of Authority in the Mongol Empire*, Project Himalayan Art, Rubin Museum of Art, 2023, [eseul](https://projecthimalayanart.rubinmuseum.org/essays/mongol-messengers-badge-paiza-or-gerege-in-pakpa-script). Eseul datează obiectul la sfârșitul secolului al XIII-lea sau începutul secolului al XIV-lea. Afirmația despre împărțirea imperiului după 1260 provine din glosarul care însoțește eseul pe aceeași pagină.
3. **Márton Vér**, *The postal system of the Mongol Empire in northeastern Turkestan*, teză de doctorat, Universitatea din Szeged, 2016, pp. 46–49 și 281, [PDF](https://doktori.bibl.u-szeged.hu/id/eprint/2926/19/Marton.Ver..PDF). Sinteză a istoriografiei; clasificarea tăblițelor e a lui Dang Baohai (2001), abuzurile din 1251 sunt descrise după Adam Silverstein (2007), reformele lui Möngke după Thomas Allsen (1987) și David Morgan (2000), iar autorizația scrisă după Francis W. Cleaves (1960–1961), care traduce pasaje despre poștă din enciclopedia *Yongle dadian* (începutul secolului al XV-lea), toți citați de Vér.
4. **Marco Polo**, *The Travels of Marco Polo*, vol. 1, cartea a II-a, cap. VII și XXVI, traducere Henry Yule, ediția Henri Cordier, [Project Gutenberg](https://www.gutenberg.org/ebooks/10636). Relatare de călător; pasajul despre grefier și inspecții e unul dintre cele pe care ediția Yule le dă între paranteze, din versiunea Ramusio.
5. **Guillaume de Rubrouck**, relatarea călătoriei din 1253–1255, în *The Journey of William of Rubruck to the Eastern Parts of the World, 1253–55*, traducere W. W. Rockhill, Hakluyt Society, 1900, pp. 178–181, [Internet Archive](https://archive.org/details/journeywilliamr00rockgoog). Povestea lui Theodulus e relatată din auzite.
6. **Anne Kolb**, „Transport in Thracia”, în *Proceedings of the First International Roman and Late Antique Thrace Conference*, Bulletin of the National Archaeological Institute XLIV, Sofia, 2018, pp. 269–278 (aici pp. 274–275), [PDF](https://www.hist.uzh.ch/dam/jcr:9486c15a-75a6-4de7-a132-4381b8c44336/2018%20Kolb%20Thracia.pdf). Edictul lui Hadrian e citat de autoare după edițiile epigrafice.
7. **M. Jones, D. Hardt**, *The OAuth 2.0 Authorization Framework: Bearer Token Usage*, RFC 6750, IETF, octombrie 2012, rezumatul, §1.2 și §3.1 (eroarea `insufficient_scope`), [textul](https://www.rfc-editor.org/rfc/rfc6750.txt).
8. **Model Context Protocol**, *Specification*, versiunea 2026-07-28, secțiunea *Authorization* (*Protocol Requirements*, *Scope Selection Strategy*, *Token Audience Binding and Validation*, *Scope Challenge Handling*), [pagina](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization).
9. **NIST, Computer Security Resource Center**, *Glossary: least privilege*, definiția după NIST SP 800-12 Rev. 1 și CNSSI 4009-2022, [pagina](https://csrc.nist.gov/glossary/term/least_privilege).
10. **Anthropic**, *Computer use tool*, documentația platformei, secțiunea *Security considerations*, [pagina](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool), consultată la 12 decembrie 2026. Documentația furnizorului despre propriul produs.
11. **Warren Weaver**, *The Mathematics of Communication*, Scientific American 181(1), iulie 1949, pp. 11–15, aici p. 11, [PDF](https://mt-archive.net/50/SciAm-1949-Weaver.pdf).
12. **Maxime Du Camp**, *Le Télégraphe et l'administration télégraphique*, *Revue des Deux Mondes*, perioada a 2-a, tomul 68, 1867, pp. 457–497, [Wikisource](https://fr.wikisource.org/wiki/Le_T%C3%A9l%C3%A9graphe_et_l%E2%80%99administration_t%C3%A9l%C3%A9graphique). Text jurnalistic din epocă, singura descriere amănunțită a fraudei consultată.
13. **Musée de La Poste**, *Postes, télégraphes et téléphones*, fișă pedagogică, [PDF](https://boutique.museedelaposte-lcl.net.extra.laposte.fr/system/files/fp_postes-telegraphes-telephones.pdf). Fișa dă pentru amendă alt minim decât Du Camp; articolul nu folosește suma.
14. **OWASP Gen AI Security Project**, *LLM01:2025 Prompt Injection*, din *OWASP Top 10 for LLM Applications 2025*, [pagina](https://genai.owasp.org/llmrisk/llm01-prompt-injection/). Bune practici, nu standard legal.
15. **Kai Greshake, Sahar Abdelnabi, Shailesh Mishra, Christoph Endres, Thorsten Holz, Mario Fritz**, *Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection*, arXiv:2302.12173, versiunea 2, 5 mai 2023, [rezumat](https://arxiv.org/abs/2302.12173).
16. **OWASP Gen AI Security Project**, *LLM06:2025 Excessive Agency*, din *OWASP Top 10 for LLM Applications 2025*, [pagina](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/). Bune practici, nu standard legal; scenariul cu e-mailul e ilustrativ.
17. **Anthropic**, *Detecting and countering misuse of AI: September 2026*, raport de securitate, [pagina](https://www.anthropic.com/threat-intelligence-report-september-2026), secțiunea de concluzii despre operațiunile cibernetice. Investigație a furnizorului despre folosirea abuzivă a propriului model.
18. **Civil Resolution Tribunal (Columbia Britanică)**, *Moffatt v. Air Canada*, 2024 BCCRT 149, 14 februarie 2024, §27, [decizia](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do). Tribunal pentru litigii mici; decizie citată ilustrativ, care nu stabilește o regulă universală privind agenții AI.
19. **Suetonius**, *Viața lui Augustus* 49.3, traducere Loeb Classical Library (1913), [LacusCurtius](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Augustus*.html).

### Notă de volatilitate

Partea istorică se bazează pe obiecte muzeale, relatări de călători și interpretări istoriografice relativ stabile, dar datarea și clasificarea tăblițelor pot fi revizuite odată cu noi studii. Partea tehnică descrie standarde, specificații, liste de riscuri și documentații care se schimbă des: versiunea Model Context Protocol, ediția OWASP Top 10 pentru aplicațiile cu modele de limbaj, documentația și raportul furnizorului au fost verificate la 13 decembrie 2026. Decizia judiciară citată ține de o singură jurisdicție și poate fi nuanțată de decizii ulterioare.

*Articol publicat de AI Visibility Lab, proiect independent de cercetare aplicată și documentare în AI Visibility, GEO și AEO, fondat și coordonat de Alex Matescu. Ultima verificare factuală și a surselor: 13 decembrie 2026.*
