# Episodul 4 — Plan narativ

**Titlu:** Când realitatea devine date: de la nodurile incașilor la reprezentările inteligenței artificiale
**Întrebarea episodului:** Ce păstrăm, ce pierdem și ce deformăm când transformăm realitatea în informație prelucrabilă?
**Teza locală (după cercetare):** o înregistrare nu e doar obiectul fizic (sfoara, cartela, fișa). Ea funcționează împreună cu o convenție ținută de oameni. Când convenția dispare, înregistrarea rămâne, dar nu mai spune nimic (khipu). Când categoriile sunt fixate dinainte, prelucrarea poate fi perfect exactă și totuși să numere ceva ce nu a putut fi măsurat (rasa în 1890). Prima deformare se produce înainte de orice transmitere, la alegerea setului de lucruri care pot fi spuse. Un răspuns AI despre o entitate e o reprezentare a unor reprezentări, făcute de oameni cu scopuri și convenții diferite. Erorile pot apărea la sursă, la recuperare, la asociere sau la interpretare, iar din răspuns nu se vede unde.
**Diferențiator:** epistemologia reprezentării (selecție, categorie, convenție, identitate). Nu transmiterea (E3), nu costul (E2), nu autorizarea (E5).
**Slug propus:** `cand-realitatea-devine-date-de-la-khipu-la-reprezentarile-ai` (0 rezultate în `docs/registru-continut.json`; 404 pe site la 2026-12-12).
**Deschidere:** documentară (decizia lui Alex): Acosta, *Historia natural y moral de las Indias* (1590), lib. VI cap. VIII. Prima e *residencia* unui corregidor, cu socotelile pe sfori date „drept martori și scriere sigură”, apoi femeia care se spovedește după un khipu. Citatul vine în interiorul primului paragraf, nu ca prim rând (E2 deschide cu citatul; E3 cu data).
**Metaforă dominantă:** sfoara care rămâne fără cititor (înregistrarea supraviețuiește convenției). **Secundare:** „autostrăzile nu sunt vopsite cu roșu” (Kent), gaura care nu-și spune sensul.
**Cadrul Weaver:** folosit explicit, dar delimitat: nivelul semantic (S2), limita modelului (S4: sursa alege dintr-un set pe care nu-l face ea), zgomotul semantic (S8), nivelul efectului ca punte spre E5 (S9). Motivul delimitării e în §4.

Statusul planului: realizat în `draft.md` v0.9.0 (2026-12-12).

---

## 1. Ce a schimbat cercetarea față de brief

| Ipoteză din brief / material rezervat | Ce arată dovezile | Adaptare |
|---|---|---|
| Scena: khipu descris fizic, reconstruit | Decizia lui Alex: deschidere documentară. Acosta (1590) descrie două folosiri reale: proba în *residencia* (șase ouă, o găină, iarbă pentru cai) și o mărturisire pe sfori, cu un dialog scurt consemnat de autor. | Deschidere cu documentul; descrierea fizică a obiectului trece în S1, după Dumbarton Oaks. |
| „Nu pretinde că fiecare culoare/nod are traducere cunoscută” | Cronicarii se contrazic: Acosta vorbește de „nenumărate semnificații”, Garcilaso spune că nodurile exprimau doar numere. Dumbarton Oaks (2019): khipu narative atestate, dar neidentificate. Urton (2005): sensul culorilor e necunoscut. | Disputa devine centrul S2. Excepțiile (valea Santa, 1670) sunt prezentate ca parțiale. |
| — (neprevăzut) | Al treilea Conciliu de la Lima (1583): distruge khipu-urile „idolatre”, dar le încurajează pentru spovedanie. | Leagă convenția pierdută de o decizie instituțională și se întoarce la femeia lui Acosta. |
| Hollerith 1890: verificat la Census Bureau și Smithsonian | Census Bureau: concursul din 1888 (cifre), mecanismul, 63 mil. de oameni, cu 18 luni mai repede. Smithsonian: în 1890 sensul găurilor **nu mai era scris pe cartelă**, iar muzeul descrie cartela din 1887 cu „s-ar putea referi”. | Paralela cu khipu e documentată de muzeu, nu inventată: și cartela cere o convenție. |
| „Formular, categorie, selecție, omisiune… nu extrapola intenții” | Instrucțiunile din 1890: opt cuvinte pentru rasă, fracții de „sânge”, fără metodă de măsurare. Willcox (1904): precizie „imposibil de obținut”, rezultate „înșelătoare”, întrebare scoasă în 1900. | Cazul arată categoria impusă dinainte și prelucrarea exactă a unei judecăți nemăsurabile, fără să atribuie intenții recenzorilor. |
| — | Incendiul din 1921 a distrus majoritatea formularelor din 1890; tabelele au supraviețuit. | Agregatul supraviețuiește persoanelor; leagă E4 de registrul UlReg07 din E2 printr-o frază. |
| Bazele de date: identificatori, atribute, relații | Kent, *Data and Reality* (1978): „mesaj pentru cartografi”, „orice descriere e doar o altă hartă”, acordul asupra realității depinde de scop și de numărul oamenilor, iar tehnologia va expune discrepanțele. | Kent e vocea S5. Prognoza lui face legătura cu S6 (internetul). |
| „Reprezentarea unei reprezentări” | Un preprint din 2026 arată că grupările automate din Open Khipu Repository urmăresc felul în care au fost *înregistrate* khipu-urile, nu cum au fost *făcute*. | Exemplul trece în S6: chiar arhiva digitală a khipu-urilor poartă urmele celor care au transcris. |
| Entity resolution, cazuri și limitări AVL | LAB-22 (F3): 4 suprafețe contopesc numele urmărit cu un avocat. CS-001: asocieri greșite (afacerea din 2021, fotografii) și eroarea de verificare a autorului („Taste the Corn”, verdict după plauzibilitate). LAB-10: mecanismul nu se deduce din răspuns. AmbigDocs (2024): contopirea entităților cu același nume, independent de Lab. | S7 și S8 folosesc doar rezultate observate, cu link. Eroarea autorului ilustrează interpretarea greșită fără să inventeze nimic. |
| Weaver ca cadru explicit (decizia lui Alex, condiționată) | Weaver: nivelul semantic compară sensul primit cu sensul voit. Modelul începe cu o sursă care **alege** dintr-un set de mesaje posibile. „Zgomotul semantic” = distorsiunile introduse de sursă. | Cadrul e folosit, dar E4 îi arată limita: deformarea dinaintea diagramei (cine face setul). Detalii în §4. |

## 2. Perspectiva umană (X.E)

| # | Întrebare | Răspuns pentru E4 | Bază |
|---|---|---|---|
| 1 | Ce limită umană depășește infrastructura? | Memoria (khipu ca sprijin pentru cel care știe convenția); capacitatea de a număra milioane de oameni (Hollerith). | C-E4-015, 026 |
| 2 | Ce se transferă către sistem? | Numărarea și sortarea (1890). Judecata de clasificare rămâne la recenzor, dar e ascunsă de mașină. | C-E4-036, 039 |
| 3 | Ce devine invizibil pentru beneficiar? | Convenția: sensul găurilor nu e pe cartelă, sensul culorilor nu e pe sfoară. Judecata din spatele unei categorii. Sursele din spatele unui răspuns AI. | C-E4-033, 034, 051 |
| 4 | Ce oportunități apar? | Contestarea unui funcționar cu propriile socoteli (*residencia*); statistici publicate cu 18 luni mai repede. | C-E4-001, 032 |
| 5 | Ce costuri se mută? | Asupra celor reprezentați prin categorii impuse (1890); asupra persoanei confundate cu un omonim. | C-E4-036, 052 |
| 6 | Ce dependențe noi apar? | De cei care dețin convenția (khipukamayuq); de categoriile fixate dinainte; de sursele pe care un sistem AI le reunește. | C-E4-012, 038, 053 |
| 7 | Ce se întâmplă când infrastructura nu mai funcționează? | Convenția dispare și sforile rămân mute; incendiul din 1921 șterge persoanele, nu tabelele. | C-E4-022, 042 |
| 8 | Ce competențe trebuie să păstreze utilizatorul? | A distinge sursa de recuperare, de asociere și de interpretare; a judeca după dovezi, nu după plauzibilitate (CS-001). | C-E4-058, 059 |
| 9 | Cine controlează infrastructura? | Statul inca prin khipukamayuq; Biserica (1583); Congresul, care fixează categoriile (1890); azi, furnizorii sistemelor și autorii surselor. | C-E4-022, 038 |
| 10 | Cine poate verifica și contesta? | Comunitățile andine în *residencia* (cu propriile înregistrări); statisticienii (Willcox); persoana confundată, doar dacă observă și poate documenta (Tabula Rasa). Pentru cei recenzați în 1890: insuficient documentat. | C-E4-001, 038, 052 |

## 3. Plan pe secțiuni

| § | Titlu în draft | Scena / deschidere | Fapt istoric central | Mecanism | Perspectivă umană | Dovezi-cheie | Limită istorică | Analogie contemporană | Limita analogiei | Legătura | Imaginea |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | (deschidere) | Acosta: *residencia*; mărturisirea pe sfori | Sforile ca probă și ca memorie personală | Cititorul care deține convenția | Comunitățile care contestă un funcționar; femeia anonimă | S-073, S-074 | Cronicar iezuit, un singur martor | — | — | — | Copertă |
| 1 | Sfori în care stă o parte dintr-un imperiu | Obiectul | Structură, sistem zecimal, șnururi-rezumat, khipukamayuq, dubluri | Reprezentare prin structură și poziție | Specialiștii | S-075, S-076, S-063 | Garcilaso idealizant | — | — | — | Imagine documentară (khipu muzeal) |
| 2 | Sfoara a rămas, cititorul nu | Disputa Acosta vs. Garcilaso | Narativ neidentificat; valea Santa; Conciliul din 1583 | Convenția pierdută | Cei care dețineau convenția | S-073, S-063, S-075, S-076, S-077, S-078 | Descifrarea Santa e cunoscută prin surse secundare | Weaver: nivelul semantic | Artefact, nu canal | E3 (Weaver) | — |
| 3 | Recensământul care nu mai încăpea în mâinile oamenilor | Concursul din 1888 | Hollerith, 1890 | Cartela, șablonul, mercurul, cadranele | Funcționarii (500 de cartele/zi), cei 63 de milioane | S-079, S-080, S-081, S-082 | Sursă instituțională a beneficiarului | — | — | — | Imagine documentară (cartelă) |
| 4 | O gaură pentru fiecare categorie | Cartela fără sens tipărit | Rasa în 1890; Willcox; incendiul din 1921 | Categoria fixată dinainte; exactitatea mecanică a unei judecăți | Cei recenzați; recenzorii | S-083, S-084, S-085, S-086, S-087, S-070 | Instrucțiuni prin transcriere | Weaver: limita (setul de mesaje) | — | E2 (UlReg07, o frază) | Diagramă (punctul „selecție”) |
| 5 | Harta și teritoriul, în baza de date | Kent, 1978 | Entități, atribute, relații; acordul depinde de scop | Identificatorul nu stabilește identitatea | Proiectanții | S-088 | Extrase ale ed. 1998 | — | — | — | — |
| 6 | Aceeași persoană, în o sută de locuri | Internetul ca mediul anticipat de Kent | Cazul porumbului; OKR | Reprezentări cu scopuri diferite; urmele transcrierii | Persoana descrisă de alții | LAB-10, S-078 | Preprint | — | — | LAB-10 | — |
| 7 | Despre cine vorbește răspunsul? | Răspunsul ca reprezentare a reprezentărilor | Tabula Rasa F3; AmbigDocs | Entity resolution | Persoana contopită cu un omonim | LAB-22, S-089 | O entitate, o fereastră; preprint | Khipukamayuq vs. sistemul AI | Fără convenție comună | LAB-22 | Diagramă |
| 8 | Patru locuri în care se poate rupe firul | Patru verigi | Exemple Lab pentru fiecare | Sursă / recuperare / asociere / interpretare | Verificatorul uman care greșește | S-070, LAB-22, CS-001, LAB-10 | — | — | Mecanismul nu se deduce din răspuns | CS-001 | Diagramă |
| 9 | Când reprezentarea pune ceva în mișcare | Înapoi la *residencia* | Proba cu urmări | Nivelul efectului | — | S-073, S-070 | — | Acțiunea pe baza interpretării | — | *Cine îi dă voie agentului să acționeze?* (în pregătire) | — |

## 4. Weaver ca cadru: decizie și limită

Decizia lui Alex: cadrul devine explicit în E4 și E5 numai dacă e sănătos pentru serie.

**Ce funcționează.** Nivelul semantic descrie exact problema khipu: canalul (sforile) e intact, iar sensul voit nu mai poate fi recuperat. „Zgomotul semantic” al lui Weaver (distorsiuni introduse de sursă) e o etichetă de epocă pentru „sursa greșită”. Nivelul efectului face puntea spre E5 fără o frază de anunț artificială.

**Ce nu funcționează și de ce nu se forțează.** Modelul lui Weaver începe cu o sursă care alege un mesaj dintr-un set de mesaje posibile. Nu se ocupă de felul în care e construit setul și nici de corespondența dintre mesaj și lume. Dar tocmai asta e întrebarea E4 (ce se reprezintă, ce se pierde la selecție). Cazul din 1890 o arată: transmiterea, perforarea și numărarea sunt perfecte, iar deformarea s-a produs la alegerea categoriilor. Dacă E4 ar fi fost scris ca „episodul nivelului semantic”, ar fi ratat partea cea mai importantă.

**Soluția.** E4 folosește cadrul explicit, dar îi numește limita în text (S4). Cadrul nu e impus secțiunilor: Weaver apare în patru locuri, fiecare cu altă funcție, și lipsește din S1, S3, S5–S7. E1 și E2 nu sunt atinse. Pentru E5, nivelul efectului poate fi cadrul explicit, cu aceeași prudență. Întrebările despre autorizare, răspundere și control nu sunt probleme de comunicare în sensul lui Weaver, așa că E5 nu trebuie redus la „al treilea nivel”.

## 5. Abateri de la brief, cu motiv

- **Deschiderea** e documentară, nu o scenă reconstruită cu khipu (decizia lui Alex). Obiectul e descris în S1.
- **S5 „De la cartele la baze de date”** se sprijină pe Kent, nu pe o istorie tehnică a bazelor de date (Codd etc.). Motiv: întrebarea episodului e epistemologică, iar Kent o formulează din interiorul profesiei.
- **S7–S8** folosesc exclusiv rezultate publicate de Lab și un preprint independent. Fără afirmații despre mecanismele interne ale vreunui furnizor. Numele platformelor nu apar în text (sunt în articolele trimise).
- **Material scos** (în `IDEI-NEUTILIZATE.md`): Hyland și interviul Tello (1935); „quipos” din pietricele și boabe la Acosta; Kent despre AI (1978); Dunn (1946) și originea termenului *record linkage* (sursa nu a putut fi citită).
