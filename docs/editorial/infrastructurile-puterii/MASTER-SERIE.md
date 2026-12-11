# MASTER — Infrastructurile puterii

Documentul de referință al seriei: teza, arhitectura, funcțiile episoadelor, ce s-a consumat, riscurile și legăturile cu materialele existente. **Statusul operațional curent (pe episod, jurnal, următorul pas) stă numai în [`STATUS.md`](STATUS.md).**

Ultima actualizare: 2026-12-11 (INIT, după E1 v0.9.0).

---

## 1. Identitate

- **Titlu:** Infrastructurile puterii
- **Subtitlu:** Cum am învățat să transformăm informația în acțiune
- **Autor:** Alex Matescu · AI Visibility Lab
- **Categorie / tip (schema reală, `LabArticleMeta`):** `AI Ecosystem` · `Analiză`. Schema nu are un câmp de serie; episoadele se leagă prin text și prin „Continuă explorarea”.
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
| E1 | `episod-01-yam-infrastructura/` | 0.9.0 | READY_FOR_EDITORIAL_REVIEW |
| E2 | `episod-02-economia/` (de creat) | — | — |
| E3 | `episod-03-comunicatia/` (de creat) | — | — |
| E4 | `episod-04-reprezentarea/` (de creat) | — | — |
| E5 | `episod-05-autorizarea/` (de creat) | — | — |

## 4. Ce a stabilit E1 (nu se reia)

- **Teza locală, ajustată după cercetare:** infrastructura nu se reduce la drumuri. O fac oamenii și animalele ținute pregătite și regulile despre cine poate folosi rețeaua. Viteza mesajului aparține rețelei.
- **Contribuții distincte:** reforma lui Ögödei ca răspuns la *povara* mesagerilor asupra populației (§279), nu doar la nevoia de viteză; contrastul cantitativ dintre viteza obișnuită și cea de urgență; mesagerul roman „care poate fi întrebat” (purtător vs. interpret); costul care „nu-l costă nimic pe împărat” (invizibilitatea în chiar sursa care laudă sistemul); fragmentarea începută înainte de 1294 și coridorul Gansu tăiat.
- **Exemple consumate:** vezi `MATRICE-ANTI-REPETITII.md`, secțiunea C.
- **Formule de deschidere și închidere folosite:** deschidere cu scenă reconstruită (curierul cu clopoței, predarea); închidere „Cine ține caii pregătiți?”, cu imaginea stației după plecarea curierului. Episoadele următoare nu reiau aceste formule. E5 revizitează curierul la final, conform brief-ului.
- **Stilul fixat:** H2 cu frază-răspuns îngroșată (answer-first, stil Lab); note numerotate; secțiunea „Surse și metodologie” cu limitele fiecărei surse; notă de volatilitate; footerul standard. **De confirmat la auditul editorial:** dacă bold-ul la fiecare H2 rămâne în episoadele narative.

## 5. Legături viitoare deja pregătite

- E1 → E2: „cine ține caii pregătiți / cine plătește viteza” (finalul E1).
- E1 → E5: paiza menționată și amânată explicit; mesagerul care poate fi întrebat; consimțământul MCP; „cine îi dă voie și cine răspunde”.
- E1 → E3: niciuna explicită. Incidentul AWS poate servi drept contrast pentru fiabilitate, dar e preferabil un exemplu nou.

## 6. Afirmații controversate și premise de risc (pentru toată seria)

- **Suprafața Imperiului Mongol:** 24 mil. km² (Turchin et al., după Taagepera), nu 33 mil. km² (presă).
- **Yam nu e „prima” poștă și nici „internet medieval”.**
- **Datarea reformei Yam:** 1229/1234 (izvoare chinezești, prin Vér), nu 1235 (Kalkan, Adevărul).
- **Cifrele lui Marco Polo** sunt impresii de călător; pasajele dintre paranteze din ediția Yule provin din versiunea Ramusio.
- ***Pax Mongolica*:** termen discutat. Sursele critice (Kim, Favereau) au fost inaccesibile la E1. De reîncercat la E5.
- **Fragmentarea mongolă:** nu începe după 1294 și nu e inevitabilă (Morgan 2009).
- **Energie (E2):** LAB-24 citează IEA aprilie 2026 (~485 TWh în 2025, ~950 TWh în 2030, toate centrele de date). Se verifică ediția curentă.
- **Răspundere (E5):** delegarea execuției nu transferă răspunderea. Se separă capacitate, autorizare, execuție, control, responsabilitate organizațională și răspundere juridică.
- **Dependență de o singură sinteză:** în E1, Vér 2016 susține multe afirmații prin rezumatul altor autori. Seria ar trebui să-și diversifice sursele istorice mongole (Allsen, Morgan, Atwood) în E5.

## 7. Materiale existente și relația cu seria

| Material | ID / URL | Folosit în | Relație |
|---|---|---|---|
| Blog „Anatomia declinului” Ep. 3 | /blog/anatomia-declinului-ep-3-mongolii-si | E1 (link + corecție de nuanță), E5 | **Recomandare de revizie separată** (nu e făcută de agent): „patru hanate după Kublai”, „ultima perioadă de unitate”, „declin inevitabil”, „Drumul Mătăsii a devenit sigur”. Vezi C-E1-067. |
| LAB-15 Machine accessibility | /lab/articole/de-la-web-visibility-la-machine-accessibility | E1 (link), E4 | — |
| LAB-17 „Site-ul nu dispare…” | /lab/articole/site-ul-nu-dispare-isi-schimba-clientul | E5 (MCP, WebMCP) | E1 nu a legat |
| LAB-18 Agentic Visibility | /lab/articole/de-la-mentionare-la-tranzactie-ce-inseamna-agentic-visibility | E5 | — |
| LAB-24 Costurile AI | /lab/articole/costurile-ai-variatii-finantari-plata-la-cine | E2 | Trimitere, fără reluarea analizei |
| LAB-10 Entitate / porumb | /lab/articole/ce-este-entitate-ai-studiu-de-caz | E4 | — |
| CS-001 Tabula Rasa; LAB-22 | /lab/studii-de-caz/tabula-rasa-entity-resolution-studiu-de-caz | E4 | — |
| LAB-14 Anthropic oglindă | /lab/articole/ai-oglinda-amplificator-intentie-context-anthropic | E5 | — |
| LAB-16 Public ≠ accesibil | /lab/articole/public-nu-inseamna-accesibil-de-ce-fiecare-ai-vede-un-internet-diferit | E4 | — |
| LAB-01 Istoria căutării | /lab/articole/istoria-cautarii-internet-evolutia-seo | E4 | — |

## 8. Schimbări aprobate de autor

Niciuna până acum, în afara deciziilor deja consemnate în `STATUS.md` (materialul pentru carte în `.gitignore`).

## 9. Material reutilizabil (obiectivul secundar)

- `REUTILIZARE-CARTE.md` și `IDEI-NEUTILIZATE.md` sunt inițializate și completate pentru E1. Ambele sunt ignorate de Git; se comit numai la cererea explicită a autorului, cu `git add -f`.
- Starea: **completă pentru E1** (9 intrări RC, 16 idei). Niciun element nu e `USED_IN_BOOK`.
