# MASTER — Infrastructurile puterii

Documentul de referință al seriei: teza, arhitectura, funcțiile episoadelor, ce s-a consumat, riscurile și legăturile cu materialele existente. **Statusul operațional curent (pe episod, jurnal, următorul pas) stă numai în [`STATUS.md`](STATUS.md).**

Ultima actualizare: 2026-12-13, după-amiaza (SERIES_REVIEW: ajustări locale în E2 v0.9.2, E3 v0.9.3, E5 v0.9.3, fără schimbări de teză, structură sau subiecte consumate; verificarea în `verificare-revizii-2026-12-13.md`, revizia seriei în `SERIE-REVIEW.md`). Anterior: 2026-12-13 (E5 v0.9.2: revizie locală după auditul extern A1–A8. Subiectele consumate, legăturile și premisele de risc rămân aceleași. În plus, E5 separă explicit cheia (tokenul), drepturile pentru operație și limitele mandatului; detalii în `episod-05-autorizarea/change-log.md`. Statusul e în `STATUS.md`). Anterior: 2026-12-13 (E5 v0.9.1). Anterior: 2026-12-12 seara (E3 v0.9.1 și E4 v0.9.0). Anterior: 2026-12-11 (RESUME, după E1 v0.9.1).

---

## 1. Identitate

- **Titlu:** Infrastructurile puterii
- **Subtitlu:** Cum am învățat să transformăm informația în acțiune
- **Autor:** Alex Matescu · AI Visibility Lab
- **Categorie / tip (schema reală, `LabArticleMeta`):** `AI Ecosystem` · `Analiză`. Schema nu are un câmp de serie. Episoadele se leagă prin `subtitle` („Infrastructurile puterii, episodul {n} din 5”), prin linkuri în text și prin `related_articles` (doar articole publicate). Secțiunea „Continuă explorarea” nu se folosește (decizia autorului, 2026-12-11).
- **Statut editorial:** analiză editorială. Nu e protocol AVL, experiment, cercetare originală sau material comercial. Fără cod AVL, fără CTA.
- **Întrebarea comună:** Crește capacitatea de a administra responsabil aceste infrastructuri în același ritm în care crește puterea lor de a produce schimbări?
- **Teza:** oamenii au construit infrastructuri care depășesc limitele distanței, comunicării, memoriei și acțiunii individuale. Fiecare a creat oportunități, costuri și forme de putere. Agenții AI adaugă posibilitatea ca sistemul să execute operații software autorizate. Transformarea nu e prezumată bună sau rea, iar cazurile istorice nu sunt verigi ale unei evoluții liniare.

## 2. Arhitectura (ordine publică și narativă)

| # | Rol | Titlu | Întrebare | Funcție în fir |
|---|---|---|---|---|
| 1 | Infrastructura | De la rețeaua Yam la agenții AI: cum infrastructura informației extinde puterea | Cum devine posibilă coordonarea la o scară pe care un individ nu o poate atinge? | construim rețeaua |
| 2 | Economia | Prețul vitezei: de la caii imperiilor la energia centrelor de date | Cine plătește pentru ca informația să circule și să fie utilizată mai repede? | îi plătim costurile |
| 3 | Comunicația | Mesajul fără mesager: momentul în care informația a început să călătorească singură | Ce se schimbă când informația nu mai trebuie transportată fizic de un om? | decuplăm mesajul de mesager |
| 4 | Reprezentarea | Când realitatea devine date: de la nodurile incașilor la reprezentările inteligenței artificiale | Ce păstrăm, ce pierdem și ce deformăm când transformăm realitatea în informație prelucrabilă? | reprezentăm și prelucrăm |
| 5 | Autoritatea și acțiunea | Cine îi dă voie agentului să acționeze? De la autorizațiile imperiale la autonomia AI | Cine stabilește limitele puterii și cine răspunde pentru consecințe? | delegăm execuția; autoritate, control, răspundere |

Nicio schimbare de titlu, ordine sau teză nu a fost propusă sau aprobată.

## 3. Statutul pe episod (rezumat; detaliile în `STATUS.md`)

| Ep. | Dosar | Versiune | Statut QA |
|---|---|---|---|
| E1 | `episod-01-yam-infrastructura/` | 0.9.3 (2026-12-13: doar integrarea imaginilor) | QA intern `READY_FOR_EDITORIAL_REVIEW`; audit extern pe v0.9.1 `NEEDS_REVISION` (intervenții locale, tratate în v0.9.2); v0.9.2 neevaluată; neaprobat |
| E2 | `episod-02-economia/` | 0.9.2 | Verificare țintită 2026-12-13 (fără audit extern; nu există unul): tipurile de cost separate de costul marginal, prețurile cablului delimitate de cost, juxtapunerea IEA fără cauzalitate; tabelul ipotetic înlocuit de diagramă (aceleași cifre, păstrate în text); QA intern `READY_FOR_EDITORIAL_REVIEW`; neaprobat; lungimea v0.9.1 acceptată de Alex (2026-12-13); v0.9.2 = trei ajustări locale (SERIES_REVIEW) |
| E3 | `episod-03-comunicatia/` | 0.9.3 | Verificare țintită 2026-12-13 (fără audit extern; nu există unul): latență / debit / durata transmiterii, operatorii recunosc pozițiile, interpretările Shannon–Weaver–Polibiu marcate; două diagrame integrate; QA intern `READY_FOR_EDITORIAL_REVIEW`; neaprobat; v0.9.3 = ajustări locale (SERIES_REVIEW) |
| E4 | `episod-04-reprezentarea/` | 0.9.1 | Revizie după auditul extern pe v0.9.0 (A1–A9, `audit-extern-v0.9.0.md`), 2026-12-13; QA intern `READY_FOR_EDITORIAL_REVIEW`; v0.9.1 neevaluată extern; textul neaprobat; exemplul CS-001 păstrat (decizia lui Alex), calibrat după A2/A3 |
| E5 | `episod-05-autorizarea/` | 0.9.3 | QA intern `READY_FOR_EDITORIAL_REVIEW` (2026-12-13); lungimea (v0.9.1 și v0.9.2) acceptată de Alex ca ultim episod (2026-12-13); audit extern pe v0.9.1 `NEEDS_REVISION`, tratat în v0.9.2; v0.9.3 = ajustări locale (SERIES_REVIEW), inclusiv fraza din S5 armonizată cu E4 (vezi `STATUS.md`); textul neaprobat; deschiderea cu paiza și unghiul Blanc aprobate de Alex (2026-12-13) |

## 4. Ce a stabilit E1 (nu se reia)

- **Teza locală, ajustată după cercetare:** infrastructura nu se reduce la drumuri. O fac oamenii și animalele ținute pregătite și regulile despre cine poate folosi rețeaua. Viteza mesajului aparține rețelei.
- **Contribuții distincte:** limita unei zile de drum a calului (Xenofon, Minetti prin rezumate, Carpini direct); reforma lui Ögödei ca răspuns și la *povara* mesagerilor (§279); treptele de prioritate pe aceeași rețea (o etapă pe zi vs. multe etape; alergătorii pe jos la trei mile); formula duratei (mers + predări); mesagerul roman „care poate fi întrebat”; cele patru operații cu informația (transport, interpretare, transformare, acțiune) și amplificarea capacității și a erorilor; fragmentarea începută înainte de 1294 și coridorul Gansu tăiat.
- **Neconsumat în E1 (scos în v0.9.1, disponibil):** citatul Polo „nu-l costă nimic pe împărat”, cotele, rotația cailor și pedepsele (E2); tăblița cu gerfalcon, abuzurile, Möngke 1251, tăblițele lui Ghazan (E5); incidentul AWS 2025 (E3, dacă e nevoie).
- **Exemple consumate:** vezi `MATRICE-ANTI-REPETITII.md`, secțiunea C.
- **Formule de deschidere și închidere folosite:** deschidere cu o întrebare simplă („Cât de repede poate alerga un cal?”), urmată de scena reconstruită a curierului la predare; închidere „Cine ține caii pregătiți?”, care revine la întrebarea de deschidere. Episoadele următoare nu reiau aceste formule. E5 revizitează curierul la final, conform brief-ului.
- **Stilul fixat:** frază îngroșată la început de H2 doar unde răspunde unei întrebări (opțională, decizia autorului; în E1 doar S4 și S6); fără rezumat îngroșat înaintea scenei; notă scurtă în italic sus (data documentării), metodologia completă în „Surse și metodologie”; note numerotate; notă de volatilitate; footerul standard. Termenii tehnici se explică la prima apariție.
- **Forme de nume:** Ögödei, Chagatai (ca în blog), Möngke, Kublai, Ariq Böke, Rashīd al-Dīn, Carpini (Giovanni da Pian del Carpine), Rubrouck (Guillaume de Rubrouck).

## 4b. Ce a stabilit E2 (nu se reia)

- **Teza locală, ajustată după cercetare:** viteza se plătește în mare parte pentru capacitatea ținută pregătită, nu pentru drumul făcut. Costul nu dispare când pare gratuit pentru beneficiar: se mută (la comunități, într-un impozit la care se renunță, la rețeaua electrică, la locurile unde stau stațiile), iar alocarea lui e o decizie instituțională.
- **Slug propus:** `pretul-vitezei-de-la-caii-imperiilor-la-centrele-de-date` (liber).
- **Contribuții distincte:** registrul UlReg07 (cine a dat caii, pe nume); cele patru tipuri de cost (construcție, disponibilitate, funcționare, marginal); costul „gratuit” al lui Polo reapărut ca impozit *kupčir* la care se renunță; scutirile care mută povara; *šigüsü*, darea devenită cuvânt; 1312, plătitorul care nu mai poate; Roma după Kolb (plătitori care și câștigau; Hadrian plafonează prețul); Pony Express (utilizatorul plătește, faliment); tarifele cablului care scad cu capacitatea nefolosită; Jevons și Sorrell; tiparul IEA (energie per sarcină −10×/an, total ×2) și multiplicatorul de tokeni al agenților; Irlanda 23%; apa (LBNL); proporțiile (WEO 600 TWh); cei trei roluri (beneficiar, plătitor, purtător de risc); tariful din Ohio ca alocare a costului disponibilității.
- **Formule de deschidere și închidere folosite:** deschidere documentară (un rând de registru, nume reale, fără scenă reconstruită); închidere „corpuri ținute gata → douăzeci de cuvinte care traversează Atlanticul fără om” → întrebarea E3. Episoadele următoare nu reiau deschiderea cu un document citat rând cu rând.
- **Metafore:** dominantă, capacitatea care așteaptă (caii la păscut ↔ conexiunea supradimensionată); secundară, nota de plată care nu ajunge la beneficiar.
- **Fără** fraze îngroșate la H2 (opțional în serie).
- **Exemple consumate:** `MATRICE-ANTI-REPETITII.md`, secțiunea E.

## 4c. Ce a stabilit E3 (nu se reia)

- **Teza locală, ajustată după cercetare:** când mesajul se desparte de purtător, se despart și transmiterea și înțelegerea. Rețeaua de semnal poate funcționa fără să știe ce transmite (rapidă, discretă, dar oarbă la semnalele false). „Rapid” ascunde șase mărimi distincte. Rețeaua e cât de rapidă e accesul la ea; capetele au rămas mult timp ale unui om.
- **Slug propus:** `mesajul-fara-mesager-informatia-care-calatoreste-singura` (liber).
- **Contribuții distincte:**
  - operatorii Chappe care nu cunoșteau valoarea semnelor (Du Camp) și sensul închis în vocabular (René Chappe, 1830);
  - procesul-verbal din 30 aug. 1794 (Condé, semnalul de recepție, curierul extraordinar);
  - latența vs. debitul din surse primare (Abraham Chappe; Clark 1866);
  - Nijmegen și poștașii lui Morse (ultimul segment uman);
  - frauda fraților Blanc, **redusă în v0.9.1** la mecanism (semnul străin depeșei trece pentru că operatorii nu înțeleg niciun semn); codul obiectelor, Saint-Michel, cele 121 de treceri, absolvirea și legea din 1837 sunt rezervate pentru E5 (MATRICE §G2);
  - Polibiu și limita codului convenit;
  - MCP *Transports*: transportul „nu definește ce înseamnă mesajele”;
  - AWS 2025 ca dependență de stratul de adresare;
  - Shannon și Weaver (trei niveluri: tehnic, semantic, al efectului);
  - Cemri fig. 3 (mesaj livrat, sens pierdut).
- **Descoperire de arhitectură:** cele trei niveluri ale lui Weaver se suprapun peste arcul E3 (tehnic) → E4 (semantic) → E5 (efect). E3 le folosește doar ca diagnostic. Dacă devin cadru explicit al seriei e o decizie a autorului (STATUS §3).
- **Formule de deschidere și închidere folosite:** din v0.9.1, deschidere **strict documentară** (procesul-verbal din 30 aug. 1794, „Carnot a urcat la tribună”; descrierea aparatului mutată în S1). În v0.9.0 fusese hibridă; închidere cu întrebarea E4 („ce anume alegem să punem în semnal…?”) și anunțul *Când realitatea devine date* „(în pregătire)”. Episoadele următoare nu reiau „Omul copiază o formă. Sensul ei stă în altă parte.” și nici „La capetele liniei, cineva tot trebuia să încalece.”
- **Metafore:** dominantă, operatorul care copiază o formă fără sens; secundare, capetele liniei și vocabularul ca loc al sensului.
- **Fără** fraze îngroșate la H2; termenii îngroșați din S3 și S5 sunt definiții.
- **Exemple consumate:** `MATRICE-ANTI-REPETITII.md`, secțiunea G.

## 4d. Ce a stabilit E4 (nu se reia)

- **Teza locală, ajustată după cercetare:** o înregistrare funcționează doar împreună cu o convenție ținută de oameni. Când convenția dispare, înregistrarea rămâne mută (khipu). Când categoriile sunt fixate dinainte, prelucrarea poate fi perfect exactă și totuși să numere ceva ce nu a putut fi măsurat (rasa în 1890). Prima deformare se produce înaintea oricărei transmiteri, la alegerea a ceea ce poate fi spus. Un răspuns AI despre o entitate e o reprezentare a unor reprezentări. Erorile pot apărea la sursă, la recuperare, la asociere sau la interpretare, iar din răspuns nu se vede unde.
- **Slug propus:** `cand-realitatea-devine-date-de-la-khipu-la-reprezentarile-ai` (liber).
- **Contribuții distincte:**
  - Acosta (1590): *residencia* cu socoteli pe sfori și mărturisirea pe sfori;
  - disputa Acosta / Garcilaso despre ce pot spune nodurile;
  - Dumbarton Oaks 2019 (narativ neidentificat; valea Santa ca singur caz cu text paralel; Conciliul de la Lima, 1583);
  - Urton 2005 (dublurile; sensul culorilor necunoscut);
  - Hollerith după Census Bureau (concursul din 1888, mecanismul, 18 luni);
  - Smithsonian: sensul găurilor nescris pe cartela din 1890;
  - rasa în 1890 (instrucțiunile, Willcox 1904);
  - incendiul din 1921;
  - Kent 1978 (mesajul pentru cartografi; acordul depinde de scop);
  - preprintul OKR (grupurile urmăresc înregistrarea);
  - AmbigDocs;
  - Tabula Rasa F3 și CS-001 ca exemple pentru cele patru verigi, inclusiv eroarea verificatorului.
- **Descoperire de arhitectură (Weaver):** cadrul e folosit explicit, dar delimitat. Modelul lui Weaver începe cu o sursă care *alege* dintr-un set de mesaje posibile și nu întreabă cine face setul. Partea cea mai importantă a E4 (selecția, categoria) stă înaintea diagramei. E4 îi numește limita în text (S4). E5 poate folosi nivelul efectului ca cadru, cu aceeași prudență (STATUS §3).
- **Formule de deschidere și închidere folosite:** deschidere documentară (procedura descrisă de Acosta, cu citatul în interiorul primului paragraf); închidere cu nivelul efectului și întrebarea E5 (cine i-a dat voie să acționeze, cine răspunde), anunțată ca *Cine îi dă voie agentului să acționeze?* „(în pregătire)”. Episoadele următoare nu reiau formulele din MATRICE §I.
- **Metafore:** dominantă, sfoara care rămâne fără cititor; secundare, autostrăzile nevopsite cu roșu (Kent) și gaura care nu-și spune sensul.
- **Fraze îngroșate:** doar cele patru etichete de diagnostic din S8.
- **Exemple consumate:** `MATRICE-ANTI-REPETITII.md`, secțiunea I.

## 4e. Ce a stabilit E5 (sinteza seriei)

- **Teza locală, ajustată după cercetare:** autorizarea e un sistem, nu un obiect: un semn, un document care îi fixează limita, cineva care îl verifică și o ordine politică care îl face recunoscut. Abuzurile istorice vin din cheile nerevocate, din cererile peste permis și din participanții compromiși. Regulile au venit de obicei după abuz și au trebuit refăcute. Pentru agenți, principiile există deja (privilegiu minim, domenii de acces, confirmare, jurnal, revocare). Delegarea execuției mută operația, nu răspunderea.
- **Slug propus:** `cine-ii-da-voie-agentului-sa-actioneze` (liber).
- **Contribuții distincte:** placa Met 1993.256 (inscripția nu numește purtătorul); tipologia Dang; decretul cu sigiliu roșu; tăbliță + autorizație scrisă (Cleaves); Phakpa doar în Yuan; Theodulus la Niceea; cheile nerevocate și Möngke 1251; Maroneia 132; grefierul (Ramusio); tokenul la purtător (RFC 6750) și domeniile de acces (MCP); limita lui Weaver (autoritatea nu e comunicare); frauda Blanc ca participant compromis, corectura de la capăt, absolvirea și legea din 1837; *excessive agency* indiferentă la cauză; *Moffatt*; administrativ vs politic în fragmentare.
- **Formule de deschidere și închidere folosite:** deschidere documentară cu un obiect muzeal descris după fișă (inscripția în paragraf); închidere cu curierul din E1 („Puterea lui era mare și îngustă”), întrebarea seriei și fraza „Cine are voie să folosească această putere… rămâne, de fiecare dată, o decizie a oamenilor.” Fără anunț de episod următor (ultimul).
- **Metafore:** dominantă, cheia care deschide numai anumite uși; secundare, corectura de la capăt și drumul care trăiește mai mult decât regulile.
- **Fără** fraze îngroșate.
- **Exemple consumate:** `MATRICE-ANTI-REPETITII.md`, secțiunea K.
- **Lungimea:** 4.045 de cuvinte, peste țintă. Tăieturi propuse în `episod-05-autorizarea/qa.md` §8 (decizia autorului).

## 5. Legături viitoare deja pregătite

- E1 → E2: „cine ține caii pregătiți / cine plătește viteza” (finalul E1, cu E2 anunțat ca *Prețul vitezei* „(în pregătire)”).
- E1 → E5: paiza menționată într-o frază (fără anunț); mesagerul care poate fi întrebat; operația de „acțiune”; consimțământul MCP; un singur anunț explicit al E5, în S6.
- E2 → E3: finalul E2 pune întrebarea E3 („ce se schimbă când mesajul nu mai are nevoie de un purtător”) și anunță *Mesajul fără mesager* „(în pregătire)”. E2 a consumat doar tarifele cablului (1866–1884) și gradul de utilizare din 1867; mecanismul, 1858 vs. 1866 și efectele sunt ale E3.
- E2 → E5: „purtătorul de risc” (rolul) poate fi folosit în lanțul răspunderii, cu trimitere; scutirile religioase și cotele pe rang pot reveni ca privilegiu de acces.
- E3 → E4: finalul E3 pune întrebarea E4 și anunță *Când realitatea devine date* „(în pregătire)”. Khipu e doar menționat (Garcilaso); vocabularul Chappe pregătește ideea că cineva alege ce primește un număr; Weaver a definit nivelul semantic.
- E3 → E5: frauda Blanc anunță, într-o frază, problema semnalului introdus din afară care ajunge la un sistem care acționează; legea din 1837 (cine are voie să transmită semnale) e disponibilă ca autorizare.
- E3 → E5 (actualizat la v0.9.1): frauda Blanc e redusă în E3 la mecanism. Cazul complet (codul paralel, corectura care nu oprește propagarea, absolvirea, legea din 1837) e rezervat pentru E5 (MATRICE §G2). Limita de spus: operatorul a fost complice, nu păcălit.
- E4 → E5: finalul E4 pune întrebarea E5 („cine i-a dat voie să acționeze pe baza a ceea ce a înțeles, și cine răspunde dacă a înțeles greșit”) și anunță *Cine îi dă voie agentului să acționeze?* „(în pregătire)”. Cele patru verigi (sursă, recuperare, asociere, interpretare) sunt punctul de plecare al lanțului de erori din E5. *Residencia* (control a posteriori) și dublurile khipukamayuq (verificare reciprocă) sunt disponibile ca trimiteri de o frază. Nivelul efectului al lui Weaver e numit, nu dezvoltat.
- E5 → E1, E3, E4 (realizat în v0.9.1): E5 trimite la E1 (paiza „nu întotdeauna necesară”, curierul, fragmentarea, Suetonius), la E3 (frauda Blanc, Weaver) și la E4 (cele patru verigi, Weaver), fără linkuri (episoadele nu sunt publicate). La publicare, trimiterile textuale pot primi link.
- E1 → E3 (realizat): E3 trimite la operația de „transport” vs. „interpretare” din E1 („În termenii primului episod al seriei”). Înainte de E3: niciuna explicită. Operația de „transport” (vs. interpretare) e punctul de plecare natural. Alergătorii pe jos ai lui Polo au fost consumați în E1. Incidentul AWS 2025 a fost scos din E1 și e disponibil.

## 6. Afirmații controversate și premise de risc (pentru toată seria)

- **Suprafața Imperiului Mongol:** 24 mil. km² (Turchin et al., după Taagepera), nu 33 mil. km² (presă).
- **Yam nu e „prima” poștă și nici „internet medieval”.**
- **Datarea reformei Yam:** 1229/1234 (izvoare chinezești, prin Vér), nu 1235 (Kalkan, Adevărul).
- **Cifrele lui Marco Polo** sunt impresii de călător; pasajele dintre paranteze din ediția Yule provin din versiunea Ramusio.
- ***Pax Mongolica*:** termen discutat. Sursele critice (Kim, Favereau) au fost inaccesibile la E1. De reîncercat la E5.
- **Fragmentarea mongolă:** nu începe după 1294 și nu e inevitabilă (Morgan 2009).
- **Energie (E2):** IEA aprilie 2026 (~485 TWh în 2025, ~950 TWh în 2030, toate centrele de date) rămâne ediția curentă la 2026-12-12; WEO 2026 (19 nov. 2026) nu o actualizează. E2 o folosește cu anul de referință și trimite la LAB-24. Se reverifică la publicare.
- **Compensarea prin impozit (E2):** lectura formulei *kupčir* e a lui Matsui, adoptată de Vér; Clark o citise altfel. E2 o atribuie și restrânge generalizarea la actele citate.
- **Cifrele cablului (E2):** tarifele PBS în dolari nu se potrivesc exact cu lirele (Glover, *Scientific American*); E2 folosește lirele.
- **Telegraful (E3):** sfârșitul cablului din 1858 e disputat (Bright: 20 oct.; IEEE: până la 18 sept.); E3 le redă pe amândouă. Cifrele lui Abraham Chappe sunt ale unei surse polemice; cele ale lui Du Camp (frauda Blanc, 44.400 de mișcări) provin dintr-o sursă jurnalistică unică, atribuite. Amenda din 1837 diferă între surse (nefolosită).
- **Khipu (E4):** descifrarea e parțială. Valea Santa (1670) e cunoscută prin Dumbarton Oaks și *Harvard Gazette*, nu prin articolul din *Ethnohistory*. Numărul total de khipu-uri variază între surse; E4 spune „sute”. Pagina Dumbarton Oaks despre perioada post-incașă are o neconcordanță internă (nefolosită).
- **Recensământul din 1890 (E4):** instrucțiunile sunt citate prin transcrierea IPUMS. CHM (60 mil. de cartele) și Census Bureau (63 mil. de oameni) nu sunt puse în raport.
- **Sisteme AI (E4):** doar rezultate observate (Lab, AmbigDocs), fără mecanisme interne. Numele platformelor nu apar în text.
- **Răspundere (E5):** delegarea execuției nu transferă răspunderea. Se separă capacitate, autorizare, execuție, control, responsabilitate organizațională și răspundere juridică. Aplicat în E5 v0.9.1 (S8); *Moffatt* e citat ca exemplu dintr-o singură jurisdicție.
- **Paiza (E5):** Atwood (1261, treapta cu gerfalcon) și Dang prin Vér (tăblița cu șoim până în 1270) nu se potrivesc între ei și nici cu Polo; E5 dă doar 1261, atribuit. Pagina Rubin spune „bronz” în introducere, „fier” în legendă; Met: fier. Împărțirea în patru regimuri după 1260 provine din glosarul paginii Rubin, nu din eseul lui Atwood.
- **Frauda Blanc (E5):** detaliile vin din Du Camp (sursă unică), coroborat general de Muzeul Poștei; data legii (2 mai 1837) din Conseil d'État 1891. Presa judiciară și Field 1994 rămân inaccesibile.
- **Dependență de o singură sinteză:** în E2 v0.9.0, Vér susține 9 din 42 de trimiteri (21%; 35% pe partea istorică, ușor peste prag). În E1 v0.9.1, Vér 2016 susține 11 din 46 de trimiteri (24%; 33% pe partea istorică), după adăugarea surselor primare directe (Xenofon, Carpini) și a rezumatului ORF despre Minetti. Seria ar trebui să-și diversifice sursele istorice mongole (Allsen, Morgan, Atwood) în E5. **E5 v0.9.1:** Atwood 11 din 38 de trimiteri istorice (29%), Vér 9 din 61 în total (15%); s-au adăugat Atwood, fișa Met și Rubrouck direct, dar Allsen, Morgan, Silverstein și Dang rămân cunoscuți prin Vér.
- **Vitezele:** Carpini și Rubrouck *foloseau* rețeaua; nu sunt exemple de deplasare fără infrastructură. Vér îl redă pe Morgan cu 200–300 de mile pentru Polo; textul lui Polo spune 200–250.

## 7. Materiale existente și relația cu seria

| Material | ID / URL | Folosit în | Relație |
|---|---|---|---|
| Blog „Anatomia declinului” Ep. 3 | /blog/anatomia-declinului-ep-3-mongolii-si | E1 (link, unghiul leadership/succesiune), E5 | **Revizuit de autor la 2026-12-11** (commit 520a118; local = publicat, verificat). E1 nu îl mai corectează. Rămâne de decis de autor: titlul („…sfâșiat după Kublai Han”) și subtitlul nu s-au schimbat. Vezi C-E1-067. |
| LAB-15 Machine accessibility | /lab/articole/de-la-web-visibility-la-machine-accessibility | E1 (link), E4 | — |
| LAB-17 „Site-ul nu dispare…” | /lab/articole/site-ul-nu-dispare-isi-schimba-clientul | E5 (MCP, WebMCP) | E1 nu a legat |
| LAB-18 Agentic Visibility | /lab/articole/de-la-mentionare-la-tranzactie-ce-inseamna-agentic-visibility | E5 (link în S4, `related_articles`) | Trimitere pentru lanțul recomandare → tranzacție; E5 nu reia protocoalele |
| LAB-24 Costurile AI | /lab/articole/costurile-ai-variatii-finantari-plata-la-cine | E2 (link în S5, singurul `related_articles`) | Trimitere; E2 nu reia energia per prompt, antrenarea, finanțarea, prețurile API |
| LAB-10 Entitate / porumb | /lab/articole/ce-este-entitate-ai-studiu-de-caz | E4 (link în S6, `related_articles`) | Un paragraf de trimitere; E4 nu reia taxonomia și recomandările |
| CS-001 Tabula Rasa; LAB-22 | /lab/studii-de-caz/tabula-rasa-entity-resolution-studiu-de-caz; /lab/articole/tabula-rasa-f3-cand-internetul-incearca-sa-afle-cine-esti | E4 (link în S7–S8, ambele în `related_articles`) | Doar rezultatele care ilustrează cele patru verigi; fără tabele și fără numele platformelor |
| LAB-14 Anthropic oglindă | /lab/articole/ai-oglinda-amplificator-intentie-context-anthropic | E5 (link în S7, `related_articles`) | Două fraze din raport, cu sursa directă (nota 17); E5 nu reia cazurile |
| LAB-16 Public ≠ accesibil | /lab/articole/public-nu-inseamna-accesibil-de-ce-fiecare-ai-vede-un-internet-diferit | E3 (link în S7, singurul `related_articles`), E4 | Trimitere într-o frază; E3 nu reia analiza accesului diferit |
| LAB-01 Istoria căutării | /lab/articole/istoria-cautarii-internet-evolutia-seo | E4 | — |

## 8. Schimbări aprobate de autor

Decizii aprobate de autor la 2026-12-11 (detaliile în `STATUS.md` §3): materialul pentru carte în `.gitignore`; `seoTitle` E1 „De la rețeaua Yam la agenții AI: infrastructura puterii”; `subtitle` „Infrastructurile puterii, episodul {n} din 5”; fără „Continuă explorarea”; fraza îngroșată la H2 opțională. Titlul, ordinea și teza seriei nu s-au schimbat.

## 9. Material reutilizabil (obiectivul secundar)

- `REUTILIZARE-CARTE.md` și `IDEI-NEUTILIZATE.md` sunt inițializate și completate pentru E1. Ambele sunt ignorate de Git; se comit numai la cererea explicită a autorului, cu `git add -f`.
- Starea: completate pentru E1 v0.9.0 (9 intrări RC, 16 idei). Niciun element nu e `USED_IN_BOOK`. **Neactualizate pentru v0.9.1** (nu s-au atins în sesiunea RESUME): trimiterile la claim_id-uri eliminate (de ex. C-E1-038, 052, 053) pot fi învechite; materialul scos din articol (Sagalassos, „nu-l costă nimic”, AWS) e disponibil pentru carte.
- **E2 (2026-12-12):** RC-E2-01…06 și IN-E2-01…08 adăugate; IN-E1-03, IN-E1-11 și IN-E1-14 marcate ca folosite în E2. Starea materialului E1 rămâne cea de mai sus (neactualizat pentru v0.9.1/v0.9.2).
- **E3 (2026-12-12):** RC-E3-01…06 și IN-E3-01…12 adăugate. Niciun element `USED_IN_BOOK`.
- **E4 (2026-12-12, seara):** RC-E4-01…06 și IN-E4-01…07 adăugate; IN-E3-09 (culorile khipu după Garcilaso) marcat ca folosit în E4. Niciun element `USED_IN_BOOK`.
- **E5 (2026-12-13):** RC-E5-01…06 și IN-E5-01…06 adăugate; IN-E1-01, IN-E1-02, IN-E2-04, IN-E3-04 și IN-E3-13 marcate ca folosite în E5. Niciun element `USED_IN_BOOK`.
