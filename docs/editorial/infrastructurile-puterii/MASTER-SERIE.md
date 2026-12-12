# MASTER — Infrastructurile puterii

Documentul de referință al seriei: teza, arhitectura, funcțiile episoadelor, ce s-a consumat, riscurile și legăturile cu materialele existente. **Statusul operațional curent (pe episod, jurnal, următorul pas) stă numai în [`STATUS.md`](STATUS.md).**

Ultima actualizare: 2026-12-11 (RESUME, după E1 v0.9.1).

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
| E1 | `episod-01-yam-infrastructura/` | 0.9.1 | QA intern `READY_FOR_EDITORIAL_REVIEW`; verdictul editorial curent (pe v0.9.0) `NEEDS_REVISION`; v0.9.1 neevaluată; neaprobat |
| E2 | `episod-02-economia/` (de creat) | — | — |
| E3 | `episod-03-comunicatia/` (de creat) | — | — |
| E4 | `episod-04-reprezentarea/` (de creat) | — | — |
| E5 | `episod-05-autorizarea/` (de creat) | — | — |

## 4. Ce a stabilit E1 (nu se reia)

- **Teza locală, ajustată după cercetare:** infrastructura nu se reduce la drumuri. O fac oamenii și animalele ținute pregătite și regulile despre cine poate folosi rețeaua. Viteza mesajului aparține rețelei.
- **Contribuții distincte:** limita unei zile de drum a calului (Xenofon, Minetti prin rezumate, Carpini direct); reforma lui Ögödei ca răspuns și la *povara* mesagerilor (§279); treptele de prioritate pe aceeași rețea (o etapă pe zi vs. multe etape; alergătorii pe jos la trei mile); formula duratei (mers + predări); mesagerul roman „care poate fi întrebat”; cele patru operații cu informația (transport, interpretare, transformare, acțiune) și amplificarea capacității și a erorilor; fragmentarea începută înainte de 1294 și coridorul Gansu tăiat.
- **Neconsumat în E1 (scos în v0.9.1, disponibil):** citatul Polo „nu-l costă nimic pe împărat”, cotele, rotația cailor și pedepsele (E2); tăblița cu gerfalcon, abuzurile, Möngke 1251, tăblițele lui Ghazan (E5); incidentul AWS 2025 (E3, dacă e nevoie).
- **Exemple consumate:** vezi `MATRICE-ANTI-REPETITII.md`, secțiunea C.
- **Formule de deschidere și închidere folosite:** deschidere cu o întrebare simplă („Cât de repede poate alerga un cal?”), urmată de scena reconstruită a curierului la predare; închidere „Cine ține caii pregătiți?”, care revine la întrebarea de deschidere. Episoadele următoare nu reiau aceste formule. E5 revizitează curierul la final, conform brief-ului.
- **Stilul fixat:** frază îngroșată la început de H2 doar unde răspunde unei întrebări (opțională, decizia autorului; în E1 doar S4 și S6); fără rezumat îngroșat înaintea scenei; notă scurtă în italic sus (data documentării), metodologia completă în „Surse și metodologie”; note numerotate; notă de volatilitate; footerul standard. Termenii tehnici se explică la prima apariție.
- **Forme de nume:** Ögödei, Chagatai (ca în blog), Möngke, Kublai, Ariq Böke, Rashīd al-Dīn, Carpini (Giovanni da Pian del Carpine), Rubrouck (Guillaume de Rubrouck).

## 5. Legături viitoare deja pregătite

- E1 → E2: „cine ține caii pregătiți / cine plătește viteza” (finalul E1, cu E2 anunțat ca *Prețul vitezei* „(în pregătire)”).
- E1 → E5: paiza menționată într-o frază (fără anunț); mesagerul care poate fi întrebat; operația de „acțiune”; consimțământul MCP; un singur anunț explicit al E5, în S6.
- E1 → E3: niciuna explicită. Operația de „transport” (vs. interpretare) e punctul de plecare natural. Alergătorii pe jos ai lui Polo au fost consumați în E1. Incidentul AWS 2025 a fost scos din E1 și e disponibil.

## 6. Afirmații controversate și premise de risc (pentru toată seria)

- **Suprafața Imperiului Mongol:** 24 mil. km² (Turchin et al., după Taagepera), nu 33 mil. km² (presă).
- **Yam nu e „prima” poștă și nici „internet medieval”.**
- **Datarea reformei Yam:** 1229/1234 (izvoare chinezești, prin Vér), nu 1235 (Kalkan, Adevărul).
- **Cifrele lui Marco Polo** sunt impresii de călător; pasajele dintre paranteze din ediția Yule provin din versiunea Ramusio.
- ***Pax Mongolica*:** termen discutat. Sursele critice (Kim, Favereau) au fost inaccesibile la E1. De reîncercat la E5.
- **Fragmentarea mongolă:** nu începe după 1294 și nu e inevitabilă (Morgan 2009).
- **Energie (E2):** LAB-24 citează IEA aprilie 2026 (~485 TWh în 2025, ~950 TWh în 2030, toate centrele de date). Se verifică ediția curentă.
- **Răspundere (E5):** delegarea execuției nu transferă răspunderea. Se separă capacitate, autorizare, execuție, control, responsabilitate organizațională și răspundere juridică.
- **Dependență de o singură sinteză:** în E1 v0.9.1, Vér 2016 susține 11 din 46 de trimiteri (24%; 33% pe partea istorică), după adăugarea surselor primare directe (Xenofon, Carpini) și a rezumatului ORF despre Minetti. Seria ar trebui să-și diversifice sursele istorice mongole (Allsen, Morgan, Atwood) în E5.
- **Vitezele:** Carpini și Rubrouck *foloseau* rețeaua; nu sunt exemple de deplasare fără infrastructură. Vér îl redă pe Morgan cu 200–300 de mile pentru Polo; textul lui Polo spune 200–250.

## 7. Materiale existente și relația cu seria

| Material | ID / URL | Folosit în | Relație |
|---|---|---|---|
| Blog „Anatomia declinului” Ep. 3 | /blog/anatomia-declinului-ep-3-mongolii-si | E1 (link, unghiul leadership/succesiune), E5 | **Revizuit de autor la 2026-12-11** (commit 520a118; local = publicat, verificat). E1 nu îl mai corectează. Rămâne de decis de autor: titlul („…sfâșiat după Kublai Han”) și subtitlul nu s-au schimbat. Vezi C-E1-067. |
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

Decizii aprobate de autor la 2026-12-11 (detaliile în `STATUS.md` §3): materialul pentru carte în `.gitignore`; `seoTitle` E1 „De la rețeaua Yam la agenții AI: infrastructura puterii”; `subtitle` „Infrastructurile puterii, episodul {n} din 5”; fără „Continuă explorarea”; fraza îngroșată la H2 opțională. Titlul, ordinea și teza seriei nu s-au schimbat.

## 9. Material reutilizabil (obiectivul secundar)

- `REUTILIZARE-CARTE.md` și `IDEI-NEUTILIZATE.md` sunt inițializate și completate pentru E1. Ambele sunt ignorate de Git; se comit numai la cererea explicită a autorului, cu `git add -f`.
- Starea: completate pentru E1 v0.9.0 (9 intrări RC, 16 idei). Niciun element nu e `USED_IN_BOOK`. **Neactualizate pentru v0.9.1** (nu s-au atins în sesiunea RESUME): trimiterile la claim_id-uri eliminate (de ex. C-E1-038, 052, 053) pot fi învechite; materialul scos din articol (Sagalassos, „nu-l costă nimic”, AWS) e disponibil pentru carte.
