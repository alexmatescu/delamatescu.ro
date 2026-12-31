---
title: "Prețul vitezei: de la caii imperiilor la energia centrelor de date"
subtitle: "Infrastructurile puterii, episodul 2 din 5"
description: "Cine a plătit viteza poștei mongole și romane, de ce scăderea costului pe operație nu scade costul total și cine poartă azi costul centrelor de date."
document_type: "article"
version: "0.9.4"
status: "Draft"
author: "Alex Matescu"
author_url: "https://delamatescu.ro/despre"
organization: "AI Visibility Lab"
organization_url: "https://delamatescu.ro/lab"

date_created: "2026-12-12"
date_published: null
date_modified: "2026-12-31"
last_reviewed: "2026-12-13"

language: "ro-RO"
canonical: "https://delamatescu.ro/lab/articole/pretul-vitezei-de-la-caii-imperiilor-la-centrele-de-date"
image: "/images/lab/pretul-vitezei-de-la-caii-imperiilor-la-centrele-de-date/e2-coperta-munca-din-spatele-vitezei.webp"
image_alt: "Ilustrație conceptuală: la un popas din stepă, un om repară un harnașament lângă o șa, iar un îngrijitor duce fân cailor; departe, pe drum, un călăreț se îndepărtează."

category: "AI Ecosystem"
article_type: "Analiză"
purpose: "Al doilea episod al seriei „Infrastructurile puterii”: analiză editorială despre cine plătește viteza informației, de la obligațiile comunităților din jurul stațiilor mongole și romane la costurile și alocarea costurilor centrelor de date. Nu calculează consumul unui serviciu AI, nu reia analiza costului per prompt și a finanțării companiilor (tratate în articolul despre costurile AI) și nu echivalează obligațiile istorice cu mecanismele economice actuale."

audience:
  - "cititori interesați de istoria infrastructurilor și de economia AI"
  - "profesioniști care evaluează costul total al sistemelor AI"
keywords:
  - "costul vitezei"
  - "rețeaua Yam"
  - "cursus publicus"
  - "costul infrastructurii"
  - "paradoxul lui Jevons"
  - "efect de recul"
  - "centre de date"
  - "consum de electricitate"
  - "agenți AI"
  - "alocarea costurilor"
related_topics:
  - "economia infrastructurilor"
  - "energie și AI"
  - "istoria comunicațiilor"
related_articles:
  - title: "Cât costă, de fapt, inteligența artificială și cine plătește pentru ea?"
    url: "https://delamatescu.ro/lab/articole/costurile-ai-variatii-finantari-plata-la-cine"
version_history:
  - version: "0.9.4"
    date: "2026-12-31"
    status: "Draft"
    change: "Observațiile autorului după lectură: cacofonia din porunca lui Ögödei reformulată („boilor de tracțiune”); în diagrame, capacitatea centrului de date pe un singur rând, text de jos micșorat sau scurtat unde repeta legenda. Fără afirmații sau surse noi."
  - version: "0.9.3"
    date: "2026-12-31"
    status: "Draft"
    change: "Actualizare editorială de ritm: fraze legate, mai puține pauze, ton mai editorial în corpul articolului. Fără afirmații, surse sau trimiteri noi."
  - version: "0.9.2"
    date: "2026-12-13"
    status: "Draft"
    change: "Ajustări locale la revizia seriei (SERIES_REVIEW, 2026-12-13): centrele de date „ridică aceeași problemă” în loc de „repetă forma”; tokenii nu sunt nici energie, nici o măsură exactă a calculului; povara locală a centrelor de date formulată ca parte, nu ca întreg. Fără schimbări de structură, cifre sau surse."
  - version: "0.9.1"
    date: "2026-12-13"
    status: "Draft"
    change: "Verificare țintită (fără audit extern): tipurile de cost separate de costul marginal, condiția în care volumul scade costul mediu, prețurile cablului delimitate de cost, juxtapunerea IEA fără cauzalitate, tokenii distinși de energie; tabelul ipotetic înlocuit de diagramă, cu cifrele păstrate în text; cele două diagrame integrate."
  - version: "0.9.0"
    date: "2026-12-12"
    status: "Draft"
    change: "Prima versiune completă, cu registru de afirmații și verificare factuală internă."
---

*Documentare încheiată la 12 decembrie 2026, revizuită la 13 decembrie 2026. Analiză editorială bazată pe surse istorice, rapoarte instituționale și documentație publică; nu este un experiment al AI Visibility Lab.*

![Ilustrație conceptuală: la un popas din stepă, un om repară un harnașament lângă o șa, iar un îngrijitor duce fân cailor; departe, pe drum, un călăreț se îndepărtează.](./imagini/e2-coperta-munca-din-spatele-vitezei.webp)

*Curierul a plecat. Munca continuă. Ilustrație conceptuală a muncii de întreținere într-un popas al unei rețele de poștă călare, generată cu AI; nu este o reconstituire istorică.*

Șase cai pentru solul Kıdatı, care merge la Kočo. Intu a dat unul. Kulutı, unul. Kıtay, unul. Kasay, unul. Amrak Kay-a, unul. Iš Tämir, un cal.

Rândurile nu sunt inventate. Stau, cu goluri, într-un registru scris în limba uigură în epoca mongolă, păstrat printre manuscrisele aduse de la Turfan, în Turkestanul de Nord-Est, și editat de istoricul Márton Vér. Documentul are 52 de rânduri, scrise de cel puțin șase mâini diferite, iar partea cea mai lungă acoperă paisprezece zile. Rând după rând, el notează cine a primit un cal și cine l-a dat, pentru un sol care merge la Kočo, pentru altul care merge la Yimši, pentru „căpeteniile de o mie” și pentru bei, iar unul dintre rânduri își spune singur numele: „Registrul cailor pentru drum scurt, până în ziua a 21-a a lunii a șasea”. Vér consideră foarte probabil că registrul a fost ținut chiar într-o stație de poștă, pentru uz intern, ca să urmărească traficul și obligațiile puse pe oamenii din jur. [1]

Despre Intu, Kulutı sau Amrak Kay-a nu știm aproape nimic, deși câteva dintre nume reapar în alte acte din aceeași regiune. [1] Știm însă ce au făcut într-o zi: fiecare a dat un cal, ca un sol să poată merge mai departe.

Primul episod al seriei a urmat mesajul de la o stație la alta, pe când acesta rămâne în urmă, la cei care au plătit drumul.

## Curierul pleacă. Costul rămâne.

Marco Polo a fost impresionat de poșta Marelui Han ca de puține alte lucruri. Scrie despre peste 300.000 de cai ținuți pentru mesageri și peste 10.000 de clădiri, despre un lucru „atât de minunat și de costisitor” încât e greu să-l descrii, pentru ca, după câteva paragrafe, același Polo să afirme că toți acești cai „nu-l costă nimic pe împărat”. Explicația vine imediat: fiecare oraș, sat sau cătun din apropierea unei stații avea de dat un număr fix de cai, cât putea furniza, și numai în ținuturile nelocuite îi plătea împăratul. [2]

Între cele două fraze nu e o contradicție, pentru că sistemul era costisitor, doar că nota de plată nu ajungea la cel care se bucura de viteză.

Pentru cel care primește mesajul, viteza e un rezultat, iar pentru cei care țin stația e o obligație care nu se încheie odată cu trecerea curierului. Registrele de la Turfan enumeră ce se dădea: cai și animale de schimb, carne, făină, caș uscat, orez, vin și bere de grâu, paie și fân, lemne de foc, ulei de lampă, slujitori și grăjdari. [1] Lista nu descrie o cursă, ci o gospodărie ținută în funcțiune pentru cursele altora.

Astăzi, aceeași formă se numește, mai sec, cost de infrastructură, iar un răspuns care apare pe ecran în câteva secunde nu-i trimite utilizatorului nota pentru clădiri, răcire, conexiunea la rețeaua electrică și oamenii care le întrețin. Cine plătește, atunci, pentru ca informația să circule și să fie folosită mai repede? Răspunsul se schimbă de la o epocă la alta, însă revine des mișcarea costului dinspre cel care se bucură de viteză spre cei care o țin pregătită.

## Economia ștafetei

*Istoria secretă a mongolilor* păstrează porunca lui Ögödei în detaliu: hanul fixează „de acum înainte” numărul cailor castrați folosiți drept cai de poștă, al oilor pentru provizii, al iepelor cu lapte, al boilor de tracțiune și al căruțelor. Cine face să lipsească „fie și o bucată de sfoară” sau o spiță de roată e vinovat, iar o notă a traducătorului explică pedeapsa formulată metaforic în text, confiscarea jumătății bunurilor. [3]

Porunca nu numără curse, ci numără ce trebuie să existe în stație, indiferent dacă trece cineva. Iar oaspetele autorizat trebuia hrănit: istoricul Dai Matsui a arătat, din documente uigure, mongole și chinezești, că rația zilnică era cam aceeași în China și în Asia Centrală, adică o măsură *jin* de carne (în jur de 600 de grame), circa 0,84 litri de băutură alcoolică și un *jin* de cereale, iar în China și orez. [1]

Polo adaugă un detaliu, păstrat într-o singură tradiție a textului său, versiunea lui Ramusio: orașele nu țineau în stație toți cei 400 de cai, ci, lună de lună, 200 stăteau la stație și 200 la păscut, schimbându-se pe rând. Iar acolo unde drumul trecea un râu sau un lac, orașele vecine erau obligate să țină mereu gata trei-patru bărci. [2]

Bărcile acelea spun aproape tot despre economia vitezei, pentru că în majoritatea zilelor nu trecea nimeni, și ele trebuiau totuși să fie acolo pentru ziua în care trecea cineva. O rețea rapidă se plătește în trei feluri:

- **investiția inițială**: stația, drumul, grajdul, plătite o dată;
- **costul disponibilității**: caii, oamenii și bărcile ținute gata, fie că trece cineva, fie că nu. Nu depinde de numărul trecerilor, deci e un cost fix cât timp stația funcționează;
- **costul fiecărei treceri**: rația, furajul, refacerea calului. Crește odată cu numărul trecerilor, deci e un cost variabil.

Ultimele două formează împreună costul de exploatare. Altceva e **costul marginal**, adică întrebarea cât adaugă încă o trecere, care e mic cât timp există cai odihniți și devine mare când rezerva se termină și e nevoie de cai sau de o stație în plus.

Cu cifre inventate doar pentru claritate: dacă o stație cheltuie 100 de unități pe an ca să țină caii gata și pe la ea trec 50 de mesaje, fiecare mesaj „poartă” 2 unități de disponibilitate, iar dacă trec 500, fiecare poartă 0,2. Partea de disponibilitate din costul unui mesaj scade de zece ori, dar costul stației rămâne aproape același, până în ziua în care caii nu mai ajung, așa că un volum mai mare scade costul mediu numai cât timp capacitatea existentă îl poate duce.

## Cine plătea?

Răspunsul lui Polo e corect, dar incomplet. Sub Möngke (1251–1259), în Asia de Vest, nomazii dădeau mai ales animalele, iar sătenii dădeau furaje, reparau clădirile stațiilor și îi hrăneau pe soli și pe mesageri. În Transcaucazia răspundeau de stație o gospodărie din fiecare sat mic și două-trei din fiecare sat mare, care nu mai plăteau alte impozite, dar povara rămânea grea, potrivit istoricului Thomas Allsen, citat de Vér. [1]

Actele de la Turfan arată mecanismul din interior, pentru că multe ordine de livrare cer ca livrarea „să fie socotită” în contul unei dări, iar în unele, după lectura lui Matsui și Vér, „drept atâta argint din impozitul *kupčir*”, adică scăzută din impozitul anual al celui care a dat calul. [1] Polo însuși notează că alergătorii pe jos erau scutiți de tribut și primeau plată. [2] Ce la Polo pare gratuit pentru împărat apare aici ca venit la care vistieria renunța: costul nu dispăruse, ci fusese mutat într-o rubrică a contabilității unde nu se vedea.

Cine putea, scăpa. Primul episod a amintit că cei cu legături la curte încercau să se sustragă poverii, iar decretele de scutire arată cum: comunitățile religioase au primit, de la mijlocul secolului al XIII-lea până în a doua jumătate a secolului al XV-lea, în toată lumea turco-mongolă, decrete care le eliberau de obligația de a da cai și provizii solilor. Vér observă că repetarea lor poate arăta și că privilegiul trebuia reafirmat mereu, pentru că nu era respectat. [1] Fiecare scutire muta povara pe cineva fără decret.

Obligația a avut și un nume care a călătorit: *šigüsü*, hrana dregătorilor aflați pe drum, apare deja în porunca lui Ögödei, a devenit numele unei dări și a trecut în chineză, în turcică și în persană, iar în actele rusești pentru clerici apare tradus, *korm*, „hrană”. [1]

Plătitorul nu putea plăti la nesfârșit. În 1312, potrivit izvoarelor chinezești citate de Vér, trupele Yuan care răspundeau de stațiile dintre garnizoanele din Asia Centrală și China nu mai puteau finanța întreținerea lor, împovărate de solii deși și de negustorii care foloseau infrastructura oficială. [1]

La Roma, sistemul de transport al statului, creat de Augustus, a ajuns cu timpul să fie organizat de orașe, unde localnicii dădeau căruțe, animale și hrană, rambursate la tarife fixate central, iar călătorii autorizați primeau cazare gratuită, explică istorica Anne Kolb. [4] Un edict găsit la Sagalassos, din anii 14–19, obligă orașul să dea până la zece căruțe și tot atâția catâri, fixează tariful pe fiecare *schoenus* de drum și cote pe rang, de la zece căruțe pentru un senator la una pentru un centurion, și invocă „purtarea neînfrânată” a unora. [5]

În anul 238, satul Skaptopara din Tracia i-a scris împăratului Gordian al III-lea că sătenii acceptau să-i găzduiască pe trimișii statului, dar se plângeau de cei care cereau hrană fără drept: „Dacă suntem asupriți, ne vom părăsi casele, iar vistieria va suferi cea mai mare pierdere”. [4] Plătitorul își cunoștea valoarea, pentru că fără el nu mai rămânea nici impozitul.

Kolb complică însă imaginea victimelor: obligația era, în general, acceptată, contestate fiind cererile în plus, iar crescătorii închiriau animale la tarife fixe, cu un câștig sigur, chiar dacă modest. Când Hadrian a cerut, în anul 129, ca hrana să fie vândută călătorilor oficiali la prețul pieței de acum zece zile, încerca să-i oprească și pe localnicii care cereau prea mult. [4] Scutirea putea deveni chiar un act politic de afișat, cum arată o monedă a lui Nerva din anul 97, cu doi catâri, o căruță și inscripția *vehiculatione Italiae remissa*, Italia scutită de obligațiile transportului de stat. [6]

Ce se întâmplă când plătește direct cel care se bucură de viteză? Pony Express, ștafeta călare care a dus poșta prin vestul american din aprilie 1860 până în octombrie 1861, a cerut până la 5 dolari pentru o jumătate de uncie, când o scrisoare obișnuită costa cel mult zece cenți, și tot nu și-a acoperit cheltuielile de funcționare: în iulie 1861, când a primit un contract poștal, compania era adânc îndatorată. [7] Plătit de utilizator, prețul vitezei devine vizibil și poate fi prea mare chiar pentru cei dispuși să-l plătească.

## Ce a dispărut din drum

Henry Yule, editorul lui Marco Polo, a adăugat în notele sale o relatare din secolul al XIX-lea despre curierii expres din Tibet, care călăreau zi și noapte cele 800 de mile dintre Gartok și Lhasa: aveau fețele crăpate, ochii injectați și înfundați în orbite, trupurile roase de paraziți. [2] Pony Express căuta cai care să reziste setei vara și gheții iarna. [7]

Acesta e sacrificiul pe care tehnologiile de transmisie l-au redus cel mai vizibil, corpul expus pe drum, al omului și al animalului, pentru că un mesaj trimis prin cablu nu mai cere nimănui să călărească noaptea. Nu au dispărut însă toate costurile, ci munca s-a mutat în alte locuri, mai puțin vizibile pentru cel care trimite mesajul: în centrale, în fabrici, în mine, în șantiere, în sălile unde cineva trebuie să fie de serviciu și la ora la care utilizatorul doarme.

## Din drumuri în cabluri și centre de date

Când cablul transatlantic din 1866 a fost deschis pentru public, un mesaj de până la douăzeci de cuvinte între Londra și New York costa minimum 20 de lire sterline, plus o liră pentru fiecare cuvânt în plus, [8][9] iar *Scientific American* s-a plâns în august 1866 că i se ceruseră 24 de lire, 120 de dolari în aur, pentru exact douăzeci de cuvinte. [8] În trei ani, tariful a coborât la 3 lire, 7 șilingi și 6 pence pentru zece cuvinte, iar până în 1884 la un șiling și 8 pence pe cuvânt, prețurile fiind mici acolo unde exista concurență și rămânând mari fără ea. [9] Potrivit materialelor documentarului *The Great Transatlantic Cable* al PBS, în 1867 cablul era folosit doar la aproximativ 5% din capacitate, iar compania a înjumătățit tariful. [10] Toate acestea sunt prețuri plătite de clienți, nu costul de funcționare al cablului.

Tiparul se poate citi totuși: o infrastructură scumpă, construită pentru o capacitate mare, a fost vândută la început unui număr mic de clienți dispuși să plătească mult, apoi prețul a coborât, într-un moment în care cea mai mare parte a capacității stătea nefolosită. Cum funcționa cablul și ce a schimbat în felul în care circulă vestea rămâne pentru episodul următor, aici contând doar nota de plată.

Centrele de date de astăzi ridică aceeași problemă, la altă scară. Agenția Internațională a Energiei (IEA) estimează că toate centrele de date din lume au consumat aproximativ 485 TWh de electricitate în 2025 și proiectează circa 950 TWh în 2030, în jur de 3% din cererea mondială. Cifrele includ și servicii care nu sunt AI. [11] Consumul unei cereri individuale, costul antrenării modelelor și finanțarea companiilor au fost analizate separat în [Cât costă, de fapt, inteligența artificială și cine plătește pentru ea?](/lab/articole/costurile-ai-variatii-finantari-plata-la-cine). Aici ne interesează altceva: costul disponibilității.

IEA observă că centrele de date se umplu treptat cu servere și că, adesea, își supradimensionează inițial conexiunea la rețeaua electrică, iar pentru cele care își produc curentul pe loc, din gaz, asigurarea unei alimentări fiabile cere o capacitate de producție cu 30–70% mai mare decât cererea. [11] Caii lui Polo de la păscut au aici un corespondent funcțional, capacitate construită ca să existe în momentul în care e nevoie de ea. Diferența e la fel de importantă: caii erau ceruți comunităților prin poruncă, pe când capacitatea electrică se contractează, se reglementează și se plătește în bani.

![Schemă în două benzi. La o stație de poștă, spațiul și echipamentele (adăpost, țarc, harnașament), capacitatea disponibilă (cai odihniți, oameni pregătiți) și întreținerea (furaje, apă, îngrijire, reparații) converg spre stație, din care pleacă un singur mesaj. La un centru de date, clădirea, serverele și echipamentele, capacitatea de calcul și alimentarea disponibilă, electricitatea, răcirea, personalul și mentenanța converg spre centru, din care pleacă un singur rezultat.](./imagini/e2-pregatit-inainte-de-cerere.svg)

*Analogie de funcții, nu de mecanism: finanțarea și costurile diferă între contexte. Schemă generică, nu reconstituirea unei stații anume.*

## Mai ieftin pe operație, mai scump în total

În 1865, economistul englez William Stanley Jevons se întreba dacă Marea Britanie își va epuiza cărbunele. Mulți credeau că mașinile mai eficiente vor rezolva problema, iar Jevons a răspuns: „Este o completă confuzie de idei să presupui că folosirea economică a combustibilului echivalează cu un consum mai mic. Adevărul este exact contrariul”. Raționamentul era aritmetic, pentru că acel cărbune folosit într-o industrie e produsul dintre numărul de fabrici și consumul fiecăreia: dacă un furnal consumă mai puțin, profitul crește, fonta se ieftinește, cererea crește și apar furnale noi, al căror număr poate depăși economia făcută de fiecare. Jevons însuși admitea că rezultatul nu se vede întotdeauna într-o singură ramură. [12]

Economiștii numesc astăzi fenomenul efect de recul (*rebound*). Când economia de resurse e anulată complet sau depășită, vorbesc despre „paradoxul lui Jevons”. O analiză a dovezilor publicată în 2009 de economistul Steve Sorrell conchide că paradoxul e foarte greu de testat empiric și că dovezile în favoarea lui sunt neconcludente, dar și că efectele de recul la nivelul întregii economii par mai mari decât se presupune de obicei. [13]

IEA descrie un tablou care seamănă cu întrebarea lui Jevons: energia folosită pentru o sarcină AI a scăzut în ultimii ani cu cel puțin un ordin de mărime pe an, adică de cel puțin zece ori, iar în același timp consumul total al centrelor de date e proiectat să se dubleze până în 2030. [11] IEA nu atribuie dublarea unui efect de recul, iar cele două cifre nu dovedesc singure un efect de recul. Agenții pot însă multiplica volumul de lucru pe sarcină. Anthropic a raportat în 2025 că, în datele sale, agenții folosesc de obicei de circa patru ori mai mulți tokeni (unitățile de text procesate de model) decât o conversație obișnuită, iar sistemele cu mai mulți agenți de circa cincisprezece ori mai mulți. Tokenii nu sunt energie și nici o măsură exactă a calculului, dar dau o idee despre volumul de lucru al modelului pentru o sarcină, iar compania precizează că un asemenea sistem e viabil economic doar pentru sarcini a căror valoare acoperă performanța în plus. [14]

Un exemplu ipotetic arată de ce costul pe operație nu spune singur nimic despre costul total, care e costul pe operație înmulțit cu numărul operațiilor. La început, 100 de operații a câte 10 unități costă 1.000. Operația devine apoi de zece ori mai ieftină: dacă volumul crește de 30 de ori, 3.000 de operații a câte o unitate costă 3.000, iar dacă volumul crește doar de 5 ori, 500 de operații costă 500.

![Grafic cu trei bare pe aceeași scară, exemplu ipotetic în unități de cost. Inițial: 100 de operații a câte 10 unități, cost total 1.000. Operația devine de 10 ori mai ieftină și volumul crește de 30 de ori: 3.000 de operații a câte o unitate, cost total 3.000. Volumul crește de 5 ori: 500 de operații, cost total 500.](./imagini/e2-mai-ieftin-pe-operatie-cost-total.svg)

*Exemplu ipotetic, în unități de cost. Ilustrează calculul; nu demonstrează efectul de recul în economia reală.*

Cifrele sunt alese pentru exemplu, nu măsurate, și arată doar că rezultatul depinde de cât de mult crește volumul atunci când operația se ieftinește. Uneori costul total scade, alteori crește, iar o creștere a cererii nu e garantată. Ce nu se poate face este să deduci costul total din costul unei singure operații.

## Sacrificiul mutat, nu eliminat

La nivel mondial, centrele de date folosesc o parte mică din electricitate, [11] însă local ponderea poate fi alta. În Irlanda, potrivit Oficiului Central de Statistică, centrele de date au consumat în 2025 aproximativ 7.663 GWh, adică 23% din electricitatea contorizată a țării, față de 5% în 2015, în timp ce gospodăriile urbane au consumat 18%, iar cele rurale 9%. [15] O parte din povara unei infrastructuri globale se resimte, ca la stațiile Yam, în locurile unde se află stațiile.

Apa urmează aceeași logică. În Statele Unite, potrivit raportului Laboratorului Național Lawrence Berkeley pentru Congres, centrele de date au consumat direct, în 2023, circa 66 de miliarde de litri de apă, față de 21,2 miliarde în 2014, la care se adaugă apa consumată indirect, la centralele care produc electricitatea, și care depinde de tipul combustibilului și de locul în care e produs curentul. [16] Actualizarea raportului, publicată în iunie 2026, nu a refăcut estimarea pentru apă, dar enumeră capacitatea lanțurilor de aprovizionare, disponibilitatea forței de muncă și resursele de apă printre limitele creșterii. [17]

Apoi vin materialele. IEA notează o cursă pentru conexiuni la rețea, capacitate de producție, cipuri și capital: comenzile de turbine pe gaz au crescut cu 70% în 2025, memoria folosită la cipurile AI e în criză și se așteaptă să rămână așa cel puțin până la sfârșitul lui 2027, iar unele componente electrice depind de puțini producători. Tot IEA consemnează că tot mai multe comunități se opun proiectelor de centre de date. [11]

Proporțiile contează și ele, ca să nu înlocuim o iluzie cu alta: IEA notează că, în ultimul deceniu, câștigurile de eficiență obținute la iluminat, televizoare, frigidere și alte aparate casnice reprezintă circa 600 TWh, mai mult decât consumul anual al tuturor centrelor de date din lume. [18] Costul vitezei digitale e real, dar nu e singurul cost energetic al lumii și nici cel mai mare.

## Beneficiar, plătitor, purtător de risc

Orice infrastructură de viteză are trei roluri, care rareori coincid: cine beneficiază, cine plătește și cine suportă riscul dacă lucrurile nu merg cum s-a promis. În rețeaua Yam beneficiau hanul și călătorii autorizați, plăteau mai ales comunitățile din jurul stațiilor, compensate parțial prin scutiri, iar riscul îl purtau îngrijitorii amenințați pentru o sfoară lipsă și satele fără decret de scutire, pe când la Pony Express utilizatorul plătea un preț uriaș, iar riscul rămânea la proprietari.

Pentru centrele de date, IEA spune limpede că modul în care sunt alocate costurile în sistemul electric e, în cele din urmă, decizia autorităților. Pentru că centrele de date apar repede, consumul lor real e incert, iar investițiile în rețea sunt lente, nepotrivirea dintre ele poate ridica prețurile în unele locuri, iar tarifele pot ajuta la o împărțire echitabilă a costurilor. [11]

Un exemplu concret: în iulie 2025, comisia de reglementare a utilităților din Ohio a cerut companiei AEP Ohio tarife separate pentru centrele de date, ca să-i protejeze pe ceilalți clienți de riscul de a plăti pentru infrastructură construită și apoi nefolosită. [19] Potrivit publicației de specialitate *Utility Dive*, centrele de date noi de peste 25 MW trebuie să plătească lunar cel puțin 85% din capacitatea contractată, chiar dacă folosesc mai puțin, timp de până la 12 ani, inclusiv o perioadă de creștere de patru ani, și să plătească o taxă de ieșire dacă proiectul e abandonat. Coaliția centrelor de date (*Data Center Coalition*) s-a opus acordului, argumentând că umflă artificial costurile și descurajează investițiile. [20]

Ögödei fixa câți cai trebuie să existe în fiecare stație și cine îi dă, iar comisia din Ohio fixează cine plătește capacitatea ținută pregătită. Legitimitatea e diferită, o poruncă sub amenințarea pedepsei de o parte și o procedură publică, cu audieri și opoziție, de cealaltă, [20] însă problema e aceeași: viteza are nevoie de capacitate care așteaptă, iar cineva trebuie să plătească așteptarea. Felul în care o societate răspunde la asta face parte din capacitatea ei de a administra puterea pe care și-o construiește.

Pentru cea mai mare parte a mesajelor din istorie, ca să grăbești unul trebuia să miști un corp: un cal, un alergător, o barcă. Prețul vitezei era prețul acestor corpuri ținute gata. În 1866, douăzeci de cuvinte traversau Atlanticul fără ca vreun om să-l traverseze cu ele, iar nota se plătea în lire, nu în cai. Ce se schimbă când mesajul nu mai are nevoie de un purtător e întrebarea episodului următor, *Mesajul fără mesager* (în pregătire).

## Surse și metodologie

Articolul este o analiză editorială, nu o cercetare istorică originală și nici un experiment al AI Visibility Lab. Pentru partea istorică au fost preferate sursele primare în traduceri academice (*Istoria secretă a mongolilor*, Marco Polo, inscripții romane prin edițiile și comentariile lor, *The Coal Question* a lui Jevons, presa din 1866) și studiile de specialitate care le confruntă. Relatările de călător și cronicile sunt tratate ca mărturii cu interese și limite proprii, nu ca statistici. Afirmațiile pe care o sinteză le preia de la alți autori sunt atribuite în text acelor autori și în note sintezei. Pentru partea contemporană au fost folosite rapoarte ale unor instituții publice (IEA, Lawrence Berkeley National Laboratory, Oficiul Central de Statistică al Irlandei, comisia de reglementare din Ohio), presă de specialitate și raportarea unui furnizor despre propriul sistem. Rândurile din registrul de la Turfan sunt citate după traducerea engleză a lui Márton Vér; scena de deschidere nu conține personaje, date sau locuri inventate. Exemplele numerice marcate ca ipotetice nu sunt măsurători. Citatele din surse în limba engleză sunt traduse de autor. Sursele au fost consultate la 12 decembrie 2026.

1. **Márton Vér**, *The postal system of the Mongol Empire in northeastern Turkestan*, teză de doctorat, Universitatea din Szeged, 2016, [PDF](https://doktori.bibl.u-szeged.hu/id/eprint/2926/19/Marton.Ver..PDF). Registrul UlReg07 (pp. 69–71 și ediția, pp. 226–230), registrele de livrări (pp. 70–71), ordinele de livrare și formula *kupčir* (pp. 53–54, 57), rațiile (p. 45, după Matsui 2004), administrarea și finanțele (pp. 48–49, după Allsen 1987 și 2010), 1312 (p. 25, după Liu 2005), scutirile și *šigüsü* (pp. 104–105).
2. **Marco Polo**, *The Travels of Marco Polo*, vol. 1, cartea a II-a, cap. XXVI și nota 7 a editorului, traducere Henry Yule, ediția Henri Cordier, [Project Gutenberg](https://www.gutenberg.org/ebooks/10636). Relatare de călător; pasajele dintre paranteze din ediția Yule (rotația cailor, bărcile) provin din versiunea Ramusio. Relatarea despre curierii tibetani e citată de Yule după *Journal of the Royal Geographical Society* 38.
3. **Igor de Rachewiltz** (trad.), *The Secret History of the Mongols*, versiunea scurtă editată de John C. Street, 2015, §279–280 și nota traducătorului la §280, [Western CEDAR](https://cedar.wwu.edu/cedarbooks/4). Licență CC BY-NC-ND 4.0.
4. **Anne Kolb**, *Transport in Thracia*, în *Proceedings of the First International Roman and Late Antique Thrace Conference*, Bulletin of the National Archaeological Institute XLIV, Sofia, 2018, pp. 269–278, [PDF, Universitatea din Zürich](https://www.hist.uzh.ch/dam/jcr:9486c15a-75a6-4de7-a132-4381b8c44336/2018%20Kolb%20Thracia.pdf). Petiția din Skaptopara e citată de Kolb după traducerea lui T. Hauken (1998).
5. **Edictul guvernatorului Galatiei privind rechiziționarea transportului** (SEG 26.1392; AE 1976.653), fișa bazei de date *Judaism and Rome*, [traducere și comentariu](https://heurist.huma-num.fr/heurist/judaism_and_rome/view/336). Ediția inscripției: S. Mitchell, *Journal of Roman Studies* 66, 1976, pp. 106–131.
6. **Harvard Art Museums**, *Sestertius of Nerva, Rome*, anul 97, nr. de inventar 1974.27.68, [fișa obiectului](https://harvardartmuseums.org/collections/object/184810). Traducerea inscripției aparține autorului.
7. **United States Postal Service, Historian**, *The Pony Express*, august 2008, [PDF](https://about.usps.com/who/profile/history/pdf/pony-express.pdf).
8. ***Scientific American***, notă din august 1866, republicată în arhiva revistei: *Cost to Message London Is „Exorbitant”*, [pagina arhivei](https://www.scientificamerican.com/article/cost-to-message-london-is-exorbitant/).
9. **Bill Glover**, *Cable Services*, în *History of the Atlantic Cable & Undersea Communications*, atlantic-cable.com, [instantaneu Internet Archive din 4 iulie 2024](https://web.archive.org/web/20240704231634/https://atlantic-cable.com/CableCos/Services/index.htm) (pagina originală refuză clienții automați).
10. **PBS American Experience**, *How the Early Cable Was Used*, material asociat documentarului *The Great Transatlantic Cable*, [pagina](https://www.pbs.org/wgbh/americanexperience/features/cable-how-early-cable-was-used). Sursă unică pentru gradul de utilizare din 1867.
11. **IEA**, *Key Questions on Energy and AI*, aprilie 2026, [rezumat executiv](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary). Licență CC BY 4.0. Toate centrele de date, nu doar AI.
12. **William Stanley Jevons**, *The Coal Question*, Macmillan, 1865, cap. VI, *Of the Economy of Fuel*, pp. 102–105, [scanare Internet Archive](https://archive.org/details/coalquestionani00jevogoog).
13. **Steve Sorrell**, *Jevons' Paradox revisited: The evidence for backfire from improved energy efficiency*, Energy Policy 37(4), 2009, pp. 1456–1469, [rezumat](https://ideas.repec.org/a/eee/enepol/v37y2009i4p1456-1469.html). Consultat doar rezumatul.
14. **Anthropic**, *How we built our multi-agent research system*, 13 iunie 2025, [articol](https://www.anthropic.com/engineering/multi-agent-research-system). Raport al furnizorului despre propriul sistem.
15. **Central Statistics Office (Irlanda)**, *Data Centres Metered Electricity Consumption 2025*, comunicat statistic din 7 iulie 2026, [principalele constatări](https://www.cso.ie/en/releasesandpublications/ep/p-dcmec/datacentresmeteredelectricityconsumption2025/keyfindings/).
16. **Arman Shehabi și colaboratorii**, *2024 United States Data Center Energy Usage Report*, Lawrence Berkeley National Laboratory, decembrie 2024, [PDF](https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf). Secțiunea *Water and Emission Impacts*, pp. 55–56.
17. **Sarah J. Smith și colaboratorii**, *United States Data Center Energy Usage Report: 2025 Update*, Lawrence Berkeley National Laboratory, iunie 2026, [eScholarship](https://escholarship.org/uc/item/33m6w3x0). Licență CC BY 4.0.
18. **IEA**, *World Energy Outlook 2026*, 19 noiembrie 2026, [rezumat executiv](https://www.iea.org/reports/world-energy-outlook-2026/executive-summary).
19. **Public Utilities Commission of Ohio**, *PUCO orders AEP Ohio to create data center specific tariff*, comunicat din 9 iulie 2025, [buletin](https://content.govdelivery.com/accounts/OHPUC/bulletins/3e8bb79). Ordinul complet: dosarul 24-508-EL-ATA.
20. ***Utility Dive***, *Ohio regulators approve AEP data center interconnection rules*, 10 iulie 2025, [articol](https://www.utilitydive.com/news/Ohio-regulators-approve-aep-data-center-interconnection-rules/752690/). Pentru audierile publice și de probe din decembrie 2024 – ianuarie 2025: **Sonal C. Patel**, *Regulator Approves AEP Ohio's Landmark Data Center Tariff*, POWER Magazine, 10 iulie 2025, [articol](https://www.powermag.com/regulator-approves-aep-ohios-landmark-data-center-tariff/).

### Notă de volatilitate

Partea istorică se bazează pe interpretări istoriografice stabile, dar citirea formulelor din documentele uigure, cifrele lui Marco Polo și tarifele din secolul al XIX-lea depind de edițiile și de sursele indicate. Partea contemporană descrie estimări și decizii care se schimbă: proiecțiile IEA, statisticile irlandeze, raportările furnizorilor despre agenți și tarifele din Ohio au fost verificate la 12 decembrie 2026.

*Articol publicat de AI Visibility Lab, proiect independent de cercetare aplicată și documentare în AI Visibility, GEO și AEO, fondat și coordonat de Alex Matescu. Ultima verificare factuală și a surselor: 13 decembrie 2026.*
