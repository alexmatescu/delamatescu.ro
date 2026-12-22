---
document_id: "PLAN-STD-DOC"
title: "Plan de implementare — Standard comun pentru documentele Ichnometria și AI Visibility Lab"
version: "0.9.0"
status: "Etapele 0–5 încheiate (ramura standard-documente, ichnometria.ro, neintegrată)"
author: "Alex Matescu"
prepared_with: "Claude Code (analiză și redactare)"
language: "ro-RO"
date_created: "2026-12-21"
date_modified: "2026-12-22"
projects:
  - "delamatescu.ro (acest repository) — AI Visibility Lab"
  - "ichnometria.ro (~/ichnometria.ro) — Ichnometria"
---

# Plan de implementare — Standard comun pentru documentele Ichnometria și AI Visibility Lab

## 0. Cum lucrăm cu acest fișier

Fișierul este documentul de lucru al implementării. Îl folosim pas cu pas, în ordinea etapelor.

1. **Un pas = un ID.** Fiecare pas are un ID (`E1.3`), fiecare verificare un ID (`V1.2`), fiecare criteriu de succes un ID (`S1`). Commiturile și jurnalul trimit la ID-uri.
2. **Bifăm numai cu dovadă.** Un pas se bifează (`[x]`) doar după ce în jurnalul din §10 există o intrare cu data, commitul (sau fișierul produs) și rezultatul verificării. Fără dovadă, pasul rămâne nebifat.
3. **Nu ștergem, marcăm.** Un pas abandonat sau înlocuit rămâne în listă, tăiat (`~~E2.4~~`), cu motivul în jurnal.
4. **Deciziile noi intră în §2** cu ID nou (`D-06`…), data și sursa. O decizie nu se rescrie; o schimbare de decizie e o decizie nouă care o înlocuiește pe cea veche.
5. **Constatările noi intră în §3** cu dovada (fișier și linie, comandă sau commit). Ce nu are dovadă nu e constatare, e ipoteză, și merge la §9.
6. **Versiunea acestui plan** crește la fiecare modificare a etapelor, deciziilor sau criteriilor (MINOR) sau la corecturi (PATCH). Bifele și jurnalul nu schimbă versiunea.
7. **Roluri.** Alex decide ce schimbă metoda, identitatea și conținutul juridic sau comercial. Claude decide și execută partea tehnică, documentează și raportează. Nimic nu se publică, nu se trimite și nu se emite real fără cererea explicită a lui Alex.

## 1. Context și surse

| ID | Sursă | Identificare | Rol |
|---|---|---|---|
| SRC-01 | Propunerea de standard v0.1 | `docs/drafts/Ichnometria-AVL-standard-documente.md`, 20 decembrie 2026, SHA-256 `11b17ff983d608583aec2fb5d405e8bcdff3d1ac297c36fe03e71686f7901b9b` | Specificația de pornire: identitate, zone, formate, identificatori, pilot, teste de acceptare |
| SRC-02 | Machetele | `docs/drafts/Ichnometria-AVL-machete.pdf`, 8 pagini, SHA-256 `16b94946a5032ce5b816aaa39a040882a08c7ba649e491c8f75e255db8c0da64` | Referința vizuală: ghid de utilizare, ghid de acces, ofertă, contract, anexă, raport, sinteză AVL, fișă de lucru |
| SRC-03 | Starea delamatescu.ro la analiză | commit `f0c4a9c` pe `main` | Baza pentru constatările din acest repo |
| SRC-04 | Starea ichnometria.ro la analiză | commit `6150dfc` pe `main` (modificare locală necomisă: `docs/legal/backlog.md`) | Baza pentru constatările din Ichnometria |
| SRC-05 | Conversația de analiză | Claude Code, 21 decembrie 2026 | Deciziile D-01…D-05 |

**Ce cere SRC-01, pe scurt.** O singură identitate principală pe document, aleasă după scop și destinatar (§1). Antet, prima pagină, corp, subsol repetat și bloc final cu reguli comune (§2). A4, margini laterale de 18 mm, Lora pentru titluri, DM Sans pentru text, paletă pe marcă (§2). Reguli pe format: e-mail, portal, DOCX, XLSX, prezentări, documente de la terți (§3). Referință, revizie, versiune de șablon, versiune de metodologie, punct de măsurare, statut și distribuție, ca câmpuri distincte (§4). Pilot pe trei documente și teste de acceptare (§5).

## 2. Decizii

| ID | Data | Decizia | Sursa | Consecința în plan |
|---|---|---|---|---|
| D-01 | 2026-12-21 | Fonturile sunt identice în ambele mărci și sincronizate dintr-o singură sursă: **Lora** pentru titluri, **DM Sans** pentru text, ca în SRC-02. | Alex, SRC-05 | Un singur set de fonturi în pachetul standardului (E2). Se aplică documentelor (PDF, e-mail, DOCX, XLSX, prezentări); site-urile nu se schimbă (D-06). |
| D-02 | 2026-12-21 | Paleta Ichnometria este cea din SRC-01. Ofertele și contractele nu au fost emise; documentele așteaptă revizuirea avocatului și se pot schimba. | Alex, SRC-05 | Paleta din draft înlocuiește paletele existente din generatoarele Ichnometria. Documentele deja emise (de exemplu copiile DPN și PDF-urile LEGAL publicate) rămân neschimbate; regula se aplică documentelor generate de acum înainte. |
| D-03 | 2026-12-21 | **Ichnometria** este identitatea principală în documentele pentru client. **AI Visibility Lab** apare ca cadru metodologic. | Alex, SRC-05 | Raportul AVL-203 pentru client trece pe identitatea Ichnometria (E4). Rapoartele laboratorului pentru propriile publicații rămân AVL. |
| D-04 | 2026-12-21 | Ce implementăm acum trebuie să fie dinamic și să genereze versiuni actualizate ale documentelor. Versiunea unui document nu se scrie nicăieri ca valoare fixă; se citește dintr-un singur loc. | Alex, SRC-05 | Regula R-01…R-03 (§4), arhitectura din §5, scriptul `check-version-literals` (E1), testul de dinamism M-01. |
| D-06 | 2026-12-21 | Fonturile Lora și DM Sans se aplică **numai documentelor**. Site-urile delamatescu.ro și ichnometria.ro rămân cum sunt. | Alex, răspuns la Q-01 | Închide Q-01. Pachetul standardului (E2) nu atinge CSS-ul site-urilor. |
| D-07 | 2026-12-21 | Documentele LEGAL nu au ajuns încă la avocat și se regenerează cu noul aspect. Revizuirea avocatului privește conținutul juridic, nu designul, și nu poate influența aspectul. | Alex, răspuns la Q-05 | Închide Q-05. Generatoarele LEGAL trec pe cadrul comun înainte de trimiterea la avocat (E5.1 are prioritate între generatoarele din E5). Avocatul primește documentele în aspectul final. |
| D-08 | 2026-12-21 | Din tabelul de control al fiecărui `.md` AVL se scot rândurile cu versiunea și statutul; ele se generează la afișare din frontmatter. | Alex, răspuns la Q-06 | Închide Q-06. E1.3 include scoaterea rândurilor din `.md` și generarea lor în pagina web. |
| D-09 | 2026-12-21 | STANDARD.md v0.2.0 aprobat. | Alex, E0.4 | Etapa 0 încheiată; pornește Etapa 1. |
| D-10 | 2026-12-21 | STANDARD.md v0.3.0 aprobat, cu cele trei reguli din Q-07: accentul ocru numai pe alb; fără ligaturi „fi”/„fl”; aceleași distanțe verticale pe toate documentele, după pagina ofertei din SRC-02. | Alex, răspuns la Q-07 | Închide Q-07. Etapa 2 încheiată; pornește Etapa 3. |
| D-05 | 2026-12-21 | Deciziile tehnice le ia Claude: pachetul standardului stă în delamatescu.ro; Ichnometria îl consumă printr-un script de sincronizare cu sumă de control; referințele rapoartelor se derivă din seriile existente, fără serie nouă. | Claude, conform rolurilor din §0 | E2, E3. |
| D-11 | 2026-12-22 | Textul ghidului de portal aprobat, cu adresa de contact admin@ichnometria.ro (din `contact.ts`) și fără pasul din SRC-02 „Pregătește o întrebare pentru întâlnire”. | Alex, răspuns la Q-02 | Închide Q-02. E3.5 încheiat; `PORTAL_GUIDE_STATUS` = `approved`. |
| D-12 | 2026-12-22 | Nota exemplului public anonimizat al raportului Ichnometria aprobată, cu textul din Q-08. E3.8 aprobat. | Alex, răspuns la Q-08 | Închide Q-08. Etapa 3 încheiată; pornește Etapa 5. |
| D-13 | 2026-12-22 | Textele noi din invitația de onboarding (EMAIL-INV-ONB v1.2) sunt aprobate: butonul „Deschide invitația” și rândul „Acces la proiect (linkul este personal și valabil până pe {data}):”, cu data citită din invitație. | Alex, răspuns la Q-09 | Închide Q-09. Invitația v1.2 rămâne pe ramura `standard-documente` până la integrarea ramurii. |
| D-14 | 2026-12-22 | Textul fișei de lucru „Verifică o informație publică” v1.0 e aprobat. Fișa se publică pe o pagină nouă de resurse, atât pe ichnometria.ro (/resurse) cât și pe delamatescu.ro (/resurse). | Alex, răspuns la Q-10 | Închide Q-10. Pe ichnometria.ro pagina ajunge live la integrarea ramurii `standard-documente`. |
| D-15 | 2026-12-22 | Standardul primește o culoare pentru starea negativă („lipsește”, o problemă): `#9B2C1F`, culoarea folosită deja pe ichnometria.ro. Se folosește în grafice și marcaje de stare, mereu alături de cuvânt. | Alex | STANDARD.md 0.4.0, tokens 1.2.0. Graficul simulatorului ia toate culorile din tokens (S5). |

**Paleta din SRC-01, preluată prin D-02:**

| Rol | Ichnometria | AI Visibility Lab |
|---|---|---|
| Culoarea mărcii | verde `#0F3D32` | albastru `#2F4B7C` |
| Accent | ocru `#946C2A` | — |
| Text | `#212C2A` | `#212C2A` |
| Text secundar | `#50605C` | `#50605C` |
| Separatoare | `#D9DFDA` | `#D9DFDA` |

Culoarea fundalului pentru blocurile evidențiate („Ce îți va fi util”, „Pasul următor”) și grosimea barei laterale nu sunt date în SRC-01; se extrag din SRC-02 la pasul E2.2.

## 3. Constatări (starea la SRC-03 și SRC-04)

| ID | Constatare | Dovadă | Consecință |
|---|---|---|---|
| C-01 | Ichnometria are 6 generatoare PDF pe pdfmake, fiecare cu antet și subsol proprii. | `src/lib/contract-pdf.ts`, `export-pdf.ts`, `legal-pdf.ts`, `privacy-pdf.ts`, `document-copies.server.ts`, `simulator/pdf.ts` (1.401 de linii în total, cu `pdfmake-loader.ts`) | Uniformitatea cere un cadru comun (E3). |
| C-02 | În aceste generatoare există 4 palete diferite, 3 variante de margini și mărimi de font de la 7 la 30 pt. Toate folosesc fontul Roboto inclus în pdfmake. | Anexa C | Paletele și marginile trec în tokens (E2) și ies din generatoare (M-03). |
| C-03 | `legal-pdf.ts` exportă deja `PDF_COLORS`, folosit și de `contract-pdf.ts`. | `src/lib/legal-pdf.ts:21`; `src/lib/contract-pdf.ts:5` | Punct de plecare pentru cadrul comun, înlocuit de tokens. |
| C-04 | Seriile de numerotare există deja: `ICH-OF` și `ICH-C` (AAAA-NNN), serie de test `TAAAA-NNN`, `ICH-DPN-…`, `LEGAL-001…011`. Documentele emise sunt imutabile și au SHA-256. | `AGENTS.md` din ichnometria.ro, regulile „Commercial stage”, „Legal documents”, „Copies by e-mail” | §4 din SRC-01 (referință, revizie) e acoperit în mare parte; se verifică, nu se reconstruiește. |
| C-05 | `AGENTS.md` din Ichnometria spune: „Ichnometria keeps no parallel ICH-* document series”. Exemplul din SRC-01 folosește `ICH-RAP-DEMO-001`. | `ichnometria.ro/AGENTS.md:35`; SRC-01 §4; SRC-02 p. 6 | Regula privește documentele **metodologice**. Referințele documentelor emise (`ICH-OF`, `ICH-C`, `ICH-DPN`) sunt permise. Standardul v0.2 trebuie să spună explicit distincția (E0.3). |
| C-06 | Aspectul și semnătura e-mailurilor au fost unificate pe 18 decembrie 2026. Invitațiile trec prin Gmail și rămân în dry-run fără `MAIL_DELIVERY=live`. | commit `bb1b388` în ichnometria.ro; `src/lib/mail-layout.ts`, `src/lib/MailSignature.tsx`, `src/lib/mail.server.ts` | E-mailurile se verifică față de SRC-01 §3, nu se refac (E5). |
| C-07 | Raportul AVL-203 pentru client e HTML transformat în PDF cu Chrome. Folosește albastrul AVL. Nu are subsol repetat pe fiecare pagină și nici paginare. | `.claude/skills/verificare-tehnica-avl203/scripts/avl203/client.py:261-262` (`@page { size: A4; margin: 18mm 17mm … }`, `--accent:#2f4b7c`); nicio regulă `@bottom-*` sau `counter(page)` | Contrazice D-03 și SRC-01 §2 (subsol cu paginare). Se rezolvă în E4. |
| C-08 | Copia Ichnometria a instrumentului AVL-203 a divergat de original (`client.py`, `diagnose.py`, `plan.py`, `__init__.py`, `SKILL.md`, `CONFORMANCE.md`, `plan-template.json` diferă). | `diff -rq` între cele două directoare `.claude/skills/verificare-tehnica-avl203` | Modificările din E4 se fac în original și se aduc în copie prin `sync-check.sh`. |
| C-09 | 4 documente AVL nu au frontmatter YAML: AVL-001, AVL-201, AVL-501 și pachetul AVL-101–105. Versiunea lor stă doar în tabelul de control. | `src/content/lab/AVL/` (comanda B-2) | Se adaugă YAML fără schimbarea textului public (E1.1). |
| C-10 | Versiunea din numele fișierului nu mai corespunde conținutului: `AVL-001_…_v1.0.1.md` conține versiunea 1.6.0; `…Nivel_B_Research_AVL-101-105_v1.0.2.md` conține documente la 1.0.3–1.2.0. | `src/content/lab/AVL/AVL-001_AI_Visibility_Lab_Foundation_v1.0.1.md:11` | Numele fișierelor nu sunt o sursă de versiune. Nu se redenumesc (ar rupe linkurile GitHub); versiunea se citește din document. |
| C-11 | Registrul de conținut are deja, pentru fiecare document AVL, `versiune` și `statusNormativ`. | `docs/registru-continut.json` (de exemplu intrarea AVL-205: `versiune 0.3.0`, `statusNormativ "Draft pentru revizuire"`) | Manifestul public AVL se poate genera din aceeași sursă (E1.2). |
| C-12 | Ichnometria copiază de mână versiunile AVL în `src/content/docs.ts`. Azi sunt corecte, dar AVL-001, AVL-104 și AVL-201 nu au versiune acolo. | `ichnometria.ro/src/content/docs.ts:22-30` (de exemplu linia 29: `AVL-205 … version: "0.3.0"`) | Se înlocuiește cu fișierul generat din manifest (E3.2). |
| C-13 | Paginile `/lab/metodologie/*` sunt fișiere TS scrise de mână, separate de `.md`; versiunea apare în tabelul de control, în text și în istoric. | `src/data/lab-content/avl-205.ts:11` (tabel), `:121` (text „Versiunea curentă, 0.3.0…”), `:858` (istoric) | Tabelul și cardul citesc din frontmatter; textul nu mai numește versiunea curentă; istoricul rămâne (R-02). |
| C-14 | Instrumentul AVL-203 declară versiunile pe care le implementează. | `scripts/avl203/__init__.py:13-15` (`SCRIPT_VERSION "0.5.2"`, `PROTOCOL_VERSION "0.6.3"`, `GRID_VERSION "0.3.3"`) | Sunt versiuni „implementate” (R-03): se verifică față de sursă, nu se citesc automat. |
| C-15 | Versiunile AVL sunt scrise de mână în **38 de fișiere din delamatescu.ro** și **18 din ichnometria.ro**. | Anexa A (comanda B-1) | Linia de bază pentru M-02. Fiecare fișier se clasifică în E0.2. |
| C-16 | Fonturile din SRC-01 și SRC-02 (Lora, DM Sans) nu sunt folosite azi nicăieri. Ichnometria folosește Newsreader + Public Sans; delamatescu.ro folosește Fraunces + Inter (plus Bodoni Moda, Cinzel). | `ichnometria.ro/src/styles.css` (`--font-sans`, `--font-serif`); `src/styles.css`, `src/routes/__root.tsx` din acest repo | D-01 rezolvă documentele. Site-urile rămân neschimbate (Q-01). |
| C-17 | Generatoarele pdfmake completează deja câmpul `info` al PDF-ului. | `contract-pdf.ts:94`, `legal-pdf.ts:226`, `privacy-pdf.ts:161`, `export-pdf.ts:130` și `:188` | `info` se completează din `DocumentMeta` (E3.3). |
| C-19…C-23 | Statutul curent e scris de mână ca versiunea (C-19); versiunea AVL-205 a unei fișe e o valoare R-02 pe înregistrare (C-20); versiunea apare de trei ori pentru fiecare document AVL (C-21); documentele de cercetare au coloane „Versiune curentă” care sunt instantanee (C-22); exemplul din `--help` al CLI-ului AVL-203 (C-23). | `INVENTAR-VERSIUNI.md`, secțiunea „Constatări noi” | Preluate în STANDARD.md §5 și în E1, E3, E4. |
| C-18 | În Ichnometria nu există un „ghid de portal”, deși SRC-01 §5 și SRC-02 p. 2 îl cer. | nicio potrivire pentru „ghid” + „portal” în `src/content` și `docs/` (în afară de `docs/legal/backlog-surse.md`) | Ghidul se scrie de la zero în pilot (E3.5). Textul trebuie aprobat de Alex. |

## 4. Regula celor trei feluri de versiuni

Pe această regulă se sprijină D-04. Orice versiune care apare în cod sau în text este de unul dintre cele trei feluri.

| ID | Fel | Ce înseamnă | Exemple | Regula |
|---|---|---|---|---|
| R-01 | **Versiunea curentă** | Ce versiune are azi documentul | cardul și tabelul de control din paginile AVL; `docs.ts`, `entity-sheet.ts`, `export-pdf.ts`, `SheetEditor.tsx` din Ichnometria; paginile Market Discovery și Market Verification | **Se citește din sursa unică și nu se scrie nicăieri.** După o actualizare a sursei, se schimbă peste tot la următorul build sau la următoarea sincronizare. |
| R-02 | **Versiunea folosită** | Ce versiune a stat la baza unui fapt deja petrecut | metodologia folosită la o măsurare T0; referințele unui raport emis; dependențe fixate („AVL-201 §6.4, v1.6.0”); istoricul modificărilor; documentele de cercetare care citează versiunea consultată | **Rămâne înghețată, ca dată.** Se stochează în fișierul emis, în baza de date sau în planul de măsurare. Nu se actualizează la regenerare. În text se marchează explicit, ca scriptul de verificare să o recunoască. |
| R-03 | **Versiunea implementată** | Ce versiune a unui document știe să aplice un instrument | `PROTOCOL_VERSION` și `GRID_VERSION` în instrumentul AVL-203 | **Se verifică automat față de sursă și nu se actualizează singură.** Dacă sursa trece la o versiune nouă, verificarea oprește raportul înainte să pretindă conformitatea, până când instrumentul e adus la zi. |

Consecința pentru documentele generate: un document nou primește versiunea curentă. Un document emis înainte păstrează versiunea folosită. Un instrument depășit nu produce raport.

## 5. Arhitectura țintă

### 5.1 Surse unice

| Informație | Sursa unică | Cine o citește |
|---|---|---|
| Metadatele documentelor AVL (id, titlu, versiune, statut, date, canonical, dependențe) | frontmatter-ul fiecărui `.md` din `src/content/lab/AVL/` | paginile `/lab/metodologie/*`, registrul de conținut, manifestul public, skill-urile, Ichnometria (prin manifest) |
| Manifestul public AVL | generat la build, de exemplu `https://delamatescu.ro/lab/metodologie/documente.json` | Ichnometria, instrumentul AVL-203, orice consumator extern |
| Standardul vizual (fonturi, paletă, margini, mărimi, spațieri) | `docs/standarde/documente/tokens.json`, cu fișierele de font Lora și DM Sans (licență OFL) și propria versiune | cadrul HTML (Chrome) și cadrul pdfmake |
| Documentele juridice Ichnometria | `src/content/legal/registry.ts` (există) | generatoarele PDF, portalul, e-mailurile |
| Datele societății | `src/content/company.ts` (există) | subsoluri, blocuri de identificare, JSON-LD |
| Numerele ofertelor și contractelor | baza de date (`reserve_offer_number`, există) | dosarul ofertă–contract–anexă |
| Tipurile de documente Ichnometria (titlu, versiunea șablonului, distribuția implicită) | registru nou, de exemplu `src/content/document-kinds.ts` | `DocumentMeta` |

### 5.2 Cum ajung sursele în Ichnometria

Un script de sincronizare aduce manifestul AVL și standardul vizual în fișiere generate, cu sumă de control. Fișierele generate nu se editează de mână. Codul Ichnometria citește doar din ele. O verificare (în teste și în scriptul de sincronizare) eșuează dacă fișierele generate au rămas în urma sursei.

### 5.3 Cum se generează documentele

Un singur cadru de pagină, construit din aceleași tokens, în două motoare:

- **pdfmake** în Ichnometria;
- **HTML + CSS randat de Chrome** pentru raportul AVL-203 și pentru sintezele AVL.

Cadrul are componentele din SRC-01 §2: antet (marca în stânga, tipul documentului în dreapta), blocul de identificare de pe prima pagină, subsolul repetat (domeniu · referință · revizie sau versiune · distribuție · pagina X / Y), blocul final potrivit familiei. Datele vin dintr-un obiect `DocumentMeta`, completat din sursele de mai sus după schema din SRC-01 §4: `brand`, `kind`, `title`, `document_id`, `revision`, `template {id, version}`, `status`, `distribution`, `project_id`, `measurement_point`, `method_refs [{document_id, version}]`, `language`.

## 6. Plan pe etape

Stare: `[ ]` neînceput · `[~]` în lucru · `[x]` făcut, cu dovadă în §10.

### Etapa 0 — Standardul v0.2 și inventarul

**Obiectiv.** Un standard aprobat, scris după codul real, și o linie de bază măsurată.
**Proiecte.** Ambele. Numai documentație, fără cod.

- [x] **E0.1** Inventarul ieșirilor din ambele proiecte, pe coloanele din SRC-01 §5: document, declanșator, destinatar, sursă de date, generator, format, loc de stocare, exemplu, responsabil. Include documentele create manual.
- [x] **E0.2** Clasificarea celor 56 de fișiere din Anexa A în R-01, R-02 sau R-03, cu linia exactă.
- [x] **E0.3** Standardul v0.2 în `docs/standarde/documente/STANDARD.md`: SRC-01 corectat cu D-01…D-05, regula R-01…R-03, distincția despre seriile `ICH-*` (C-05), seriile existente în locul `ICH-RAP` (C-04).
- [x] **E0.4** Aprobarea lui Alex.

**Verificări.**
- **V0.1** Fiecare rând din inventar trimite la un fișier sau o funcție care există la commitul curent.
- **V0.2** Fiecare fișier din Anexa A are un fel (R-01, R-02 sau R-03) și o linie.
- **V0.3** Nicio regulă din STANDARD.md nu contrazice `AGENTS.md` din Ichnometria sau AVL-001.

**Succes.** **S0** Standardul v0.2 aprobat; inventarul complet; zero conflicte deschise.
**Dovezi produse.** `STANDARD.md`, `INVENTAR-IESIRI.md`, `INVENTAR-VERSIUNI.md` în acest director.

### Etapa 1 — AI Visibility Lab ca sursă unică

**Obiectiv.** Fiecare document AVL își declară metadatele o singură dată, iar versiunea curentă nu mai e scrisă de mână nicăieri în acest repo.
**Proiect.** delamatescu.ro.

- [x] **E1.1** Frontmatter YAML pentru AVL-001, AVL-201, AVL-501 și AVL-101–105, cu valorile din tabelul de control existent. Textul public nu se schimbă, deci versiunile nu cresc.
- [x] **E1.2** Manifestul public generat la build din frontmatter (sau din registrul de conținut, C-11).
- [x] **E1.3** Cardurile și tabelele de control din `src/data/lab-content/avl-*.ts` citesc din frontmatter. Textul care numește versiunea curentă a documentului se reformulează fără număr; istoricul rămâne (R-02).
- [x] **E1.4** Celelalte referințe R-01 din acest repo (Anexa A, după E0.2) citesc din sursă.
- [x] **E1.5** Referințele R-02 se marchează explicit.
- [x] **E1.6** Scriptul `scripts/check-version-literals.mjs`: eșuează la orice versiune curentă scrisă de mână; trec numai referințele marcate R-02 și declarațiile R-03.
- [x] **E1.7** Verificarea R-03 pentru instrumentul AVL-203: versiunile declarate în `__init__.py` se compară cu manifestul.
- [x] **E1.8** Scriptul E1.6 intră în skill-urile de publicare (`publica-document-metodologic`, `publica-articol-lab`, `publica-studiu-de-caz`), ca pas obligatoriu.

**Verificări.**
- **V1.1** Paginile `/lab/metodologie/*` afișează aceleași valori înainte și după (comparație pe HTML-ul randat).
- **V1.2** `node scripts/build-content-registry.mjs --strict` fără anomalii noi.
- **V1.3** `node scripts/check-version-literals.mjs` dă exit 0.
- **V1.4** Manifestul conține o versiune și un statut pentru fiecare document AVL publicat.
- **V1.5** TypeScript, lint pe fișierele modificate, teste, build.

**Succes.** **S1** Toate documentele AVL au metadate structurate; în acest repo, zero versiuni curente scrise de mână.

### Etapa 2 — Pachetul standardului

**Obiectiv.** Fonturile, culorile și regulile de pagină există într-un singur loc, versionat.
**Proiect.** delamatescu.ro.

- [x] **E2.1** `docs/standarde/documente/tokens.json`: paleta din §2, A4, margini (18 mm lateral; circa 27 mm sus, 24 mm jos), mărimi (titlu 23–25 pt, secțiuni 13–14 pt, text 11 pt, subsol 9 pt), spațieri.
- [x] **E2.2** Valorile lipsă din SRC-01 (fundalul blocurilor evidențiate, bara laterală, separatoarele din tabele) extrase din SRC-02.
- [x] **E2.3** Fonturile Lora și DM Sans, cu acoperire pentru ĂÂÎȘȚ și ăâîșț, cu licența și cu sumele de control.
- [x] **E2.4** Cadrul HTML + CSS (antet, bloc de identificare, subsol repetat cu `@page` și `counter(page)` / `counter(pages)`) generat din tokens.
- [x] **E2.5** Cadrul pdfmake (definiția de document, antet, subsol, stiluri) generat din aceleași tokens.
- [x] **E2.6** Reproducerea celor 8 pagini din SRC-02 din cod, cu date fictive.

**Verificări.**
- **V2.1** Comparația vizuală a celor 8 pagini cu SRC-02.
- **V2.2** Textul generat cu diacritice se poate căuta și copia.
- **V2.3** Pagina se citește și în tonuri de gri; statutul apare și în cuvinte.
- **V2.4** Un document de 1 pagină și unul de 10 pagini, cu titlu lung, nume lung de firmă, URL lung și tabel pe două pagini: antetul, subsolul și paginarea nu se suprapun; capul de tabel se repetă.

**Succes.** **S2** Machetele reproduse din cod se potrivesc cu SRC-02; tokens au versiune și amprentă.

### Etapa 3 — Ichnometria: surse, cadru și pilot

**Obiectiv.** Ieșirile pilot ale Ichnometria citesc din surse și folosesc cadrul comun.
**Proiect.** ichnometria.ro, pe o ramură de lucru (proiectul e conectat la Lovable, iar `main` se sincronizează imediat).

- [x] **E3.1** Scriptul de sincronizare: manifestul AVL și tokens aduse în fișiere generate, cu sumă de control; verificare care eșuează dacă sunt în urma sursei.
- [x] **E3.2** Referințele R-01 din Ichnometria (Anexa A, după E0.2) citesc din fișierul generat: `docs.ts`, `entity-sheet.ts`, `fisa-mapping.ts`, `questionnaire.ts`, `technical-audit-orders.ts`, `export-pdf.ts`, `SheetEditor.tsx` și testele lor.
- [x] **E3.3** `DocumentMeta`, registrul tipurilor de documente și cadrul pdfmake din E2.5; câmpul `info` al PDF-ului completat din `DocumentMeta` (C-17).
- [x] **E3.4** Blocarea exportului final când lipsesc câmpuri obligatorii sau au rămas substituenți (`{{`, „DEMO”, „TODO”, texte de exemplu).
- [x] **E3.5** Pilot 1 — **ghidul de portal**, după SRC-02 p. 2. Textul se aprobă de Alex.
- [x] **E3.6** Pilot 2 — **dosarul ofertă–contract–anexă** (`contract-pdf.ts`), după SRC-02 p. 3–5: numărul ofertei pe ofertă, numărul contractului pe contract, contractul și numărul anexei pe anexă (sufixul A1), paginare continuă pe dosar.
- [x] **E3.7** Pilot 3 — **raportul pentru client**, după SRC-02 p. 6: identitatea Ichnometria (D-03), referințele metodologice citite din manifest, versiunea folosită la măsurare înghețată ca dată (R-02).
- [x] **E3.8** Același raport fictiv exportat separat pentru client și ca exemplu public anonimizat.

**Verificări.**
- **V3.1** Testele de acceptare din SRC-01 §5, pe PDF-uri de control cu date fictive.
- **V3.2** Valorile din portal, din PDF și din e-mail coincid pentru același document.
- **V3.3** Un export repetat al unui document emis livrează fișierul inițial (aceeași amprentă SHA-256), chiar după schimbarea șablonului.
- **V3.4** Exportul public e verificat și în metadatele PDF, în linkuri, în numele fișierului și în eventualele foi ascunse.
- **V3.5** Testele existente din Ichnometria trec; `npm run build` trece.
- **V3.6** Nicio modificare în clauze, prețuri, logica de măsurare, dovezile brute sau documentele emise.

**Succes.** **S3** Cele trei documente pilot trec toate testele aplicabile; nicio culoare sau margine scrisă direct în generatoarele pilot.

### Etapa 4 — Raportul AVL-203

**Obiectiv.** Raportul pentru client respectă D-03 și cadrul comun, în ambele copii ale instrumentului.
**Proiecte.** delamatescu.ro (originalul), apoi ichnometria.ro (copia).

- [x] **E4.1** Parametrul `brand` în `client.py`: Ichnometria pentru client, AVL pentru publicațiile laboratorului.
- [x] **E4.2** Cadrul HTML din E2.4, cu subsolul repetat și paginarea.
- [x] **E4.3** Blocul de referințe metodologice citit din manifest, cu versiune și statut.
- [x] **E4.4** Verificarea R-03 (E1.7) rulează înaintea generării raportului.
- [x] **E4.5** Modificările aduse în copia Ichnometria prin `sync-check.sh`; divergențele existente din C-08 documentate.

**Verificări.**
- **V4.1** Un raport de minimum trei pagini, pe date fictive, cu subsol și paginare pe fiecare pagină, în motorul Chrome instalat.
- **V4.2** Cu o versiune AVL-203 simulată mai nouă în manifest, raportul nu se generează și mesajul spune de ce.
- **V4.3** `sync-check.sh` raportează numai diferențele documentate.

**Succes.** **S4** Raportul pentru client are identitatea Ichnometria, referințe metodologice verificabile și paginare; copiile nu mai diverg fără motiv documentat.

### Etapa 5 — Restul ieșirilor

**Obiectiv.** Standardul acoperă toate ieșirile din inventarul E0.1.
**Proiecte.** Ambele.

- [x] **E5.1** Celelalte generatoare Ichnometria trecute pe cadrul comun, câte unul pe commit: `legal-pdf.ts`, `privacy-pdf.ts`, `document-copies.server.ts`, `export-pdf.ts`, `simulator/pdf.ts`. `legal-pdf.ts` și `privacy-pdf.ts` au prioritate: documentele LEGAL se regenerează cu noul aspect înainte de trimiterea la avocat (D-07). Regenerarea produce versiuni noi ale PDF-urilor, conform registrului LEGAL; fișierele deja emise nu se rescriu.
- [x] **E5.2** E-mailurile verificate față de SRC-01 §3: un singur buton, termenul de expirare citit din sistem, fără semnătură dublată, citibile pe mobil și fără imagini.
- [x] **E5.3** Modelele editabile (DOCX sau Google Docs, XLSX sau Google Sheets, prezentări), câte unul pe marcă, din aceleași tokens.
- [x] **E5.4** Fișa de lucru publică, după SRC-02 p. 8.

**Verificări.**
- **V5.1** Testele existente trec după fiecare generator migrat; comparația vizuală înainte și după.
- **V5.2** Exportul PDF al modelelor editabile respectă V2.2–V2.4.

**Succes.** **S5** Zero culori și margini scrise direct în generatoare, în afara cadrului comun (M-03).

## 7. Măsuri de succes pe ansamblu

| ID | Măsura | Linia de bază (2026-12-21) | Ținta | Cum se măsoară |
|---|---|---|---|---|
| M-01 | **Testul de dinamism.** Pe o ramură, versiunea AVL-205 trece din 0.3.0 în 0.3.1 numai în frontmatter. | — | Fiecare loc R-01 afișează 0.3.1 în ambele proiecte, fără altă editare; un raport emis înainte arată 0.3.0; instrumentul AVL-203 semnalează diferența dacă e afectat; `check-version-literals` trece. | Ramura de test + build + sincronizare; rezultatul se trece în §10. |
| M-02 | Fișiere cu versiuni sau statuturi curente (R-01) scrise de mână | **38** de fișiere (după clasificarea E0.2; lista brută B-1 avea 56) | 0; restul marcate R-02 sau R-03 | `check-version-literals` în ambele repo-uri |
| M-03 | Culori și margini scrise direct în generatoare | 4 palete, 3 variante de margini (Anexa C) | 0 în afara cadrului comun | `grep` după coduri hex și `pageMargins` în generatoare |
| M-04 | Uniformitatea tokens | — (nu există) | Aceeași amprentă a `tokens.json` în ambele repo-uri | sumă de control în scriptul de sincronizare |
| M-05 | Fidelitatea față de machete | — | Cele 8 pagini din SRC-02 reproduse din cod | comparație vizuală V2.1 |

## 8. Ce rămâne neatins

- Clauzele și textele LEGAL publicate. O schimbare de text se face numai printr-o versiune nouă, conform registrului LEGAL, nu prin acest plan.
- Prețurile și datele comerciale.
- Logica de măsurare și dovezile brute (AVL-200).
- Documentele deja emise și semnate: se păstrează exact în forma originală.
- Fonturile și CSS-ul site-urilor (D-06).
- Niciun e-mail real trimis, niciun document real emis, nicio publicare și niciun deploy fără cererea lui Alex.

## 9. Puncte deschise

| ID | Întrebare | Starea |
|---|---|---|
| Q-01 | D-01 se aplică numai documentelor sau și site-urilor? | **Închis 2026-12-21 → D-06:** numai documentelor. |
| Q-02 | Textul ghidului de portal (E3.5). | Închisă prin D-11. |
| Q-03 | Unde se publică manifestul AVL (ruta exactă) și dacă intră în `llms.txt` și în sitemap. | **Închis 2026-12-21 (Claude):** `https://delamatescu.ro/lab/metodologie/documente.json`, generat la build în `public/`. Nu intră în `llms.txt` și nici în sitemap: e un fișier de date pentru instrumente, nu o pagină. |
| Q-04 | Seria de referință pentru rapoartele din proiectele complete (nu din comenzile de audit). | **Închis 2026-12-21 (Claude, D-05):** proiect complet = `ICH-C-AAAA-NNN · <punct>`; comandă de audit = `Comanda <8 caractere din ID>`. STANDARD.md §4.2. |
| Q-06 | Tabelul de control din `.md`-urile AVL (C-21): se scot rândurile versiune, statut și date și se generează la randare, sau rămân ca oglindă verificată de script? | **Închis 2026-12-21 → D-08:** rândurile versiune și statut se scot și se generează la afișare. |
| Q-05 | Documentele LEGAL aflate la avocat (D-02) se regenerează cu noul cadru înainte sau după revizuire? | **Închis 2026-12-21 → D-07:** documentele nu au ajuns la avocat; se regenerează cu noul aspect; avocatul nu influențează designul. |
| Q-07 | STANDARD.md v0.3.0 (Etapa 2) adaugă trei lucruri care schimbă aspectul, nu doar îl măsoară: (a) accentul ocru numai pe alb, pentru că pe fundalul blocurilor are contrast 4,30:1, sub 4,5:1; (b) fără ligaturi „fi”/„fl”, ca textul să se poată căuta; (c) aceleași distanțe verticale pe toate documentele, luate de pe pagina ofertei, deși machetele au distanțe diferite de la o pagină la alta. Se confirmă? | **Închis 2026-12-21 → D-10:** da la (a), (b) și (c); STANDARD.md v0.3.0 aprobat. |
| Q-08 | Nota exemplului public anonimizat al raportului Ichnometria (E3.8): „Exemplu public anonimizat: numele entității, adresele paginilor și textele-cheie au fost înlocuite. Stările, recomandările și limitele sunt cele ale rulării reale. Rapoartele pentru clienți nu se publică.” | Închisă prin D-12. |
| Q-09 | Textul nou din invitația de onboarding (EMAIL-INV-ONB v1.2, E5.2). Butonul: „Deschide invitația”. Rândul de deasupra linkului devine „Acces la proiect (linkul este personal și valabil până pe 5 ianuarie 2027):”, cu data citită din invitație. Restul textului rămâne neschimbat. | Închisă prin D-13. |
| Q-10 | Fișa de lucru publică „Verifică o informație publică” (E5.4). Textul e cel din macheta SRC-02 p. 8; supratitlul „Exemplu de șablon / De completat” devine „De completat”, iar antetul rămâne „Resursă gratuită / Fișă de lucru”. De decis: (1) textul fișei; (2) unde se publică PDF-ul (de exemplu o pagină de resurse pe ichnometria.ro sau un link din pagina Metoda). Până atunci fișa e „draft” și nu e pe site. | Închisă prin D-14. |

## 10. Jurnal de execuție

Fiecare intrare: data, ID-ul pasului sau al verificării, ce s-a făcut, dovada (commit, fișier, comandă și rezultat), cine.

| Data | ID | Ce s-a făcut | Dovada | Cine |
|---|---|---|---|---|
| 2026-12-21 | — | Analiza SRC-01 și SRC-02 față de codul ambelor proiecte; constatările C-01…C-18. | acest fișier; comenzile din Anexa B | Claude |
| 2026-12-21 | D-01…D-04 | Deciziile lui Alex înregistrate. | SRC-05 | Alex |
| 2026-12-21 | — | Planul v0.1.0 salvat. | `docs/standarde/documente/PLAN-STANDARD-DOCUMENTE.md` | Claude |
| 2026-12-21 | — | Corectură în Anexa A: un fișier cu spațiu în nume fusese numărat de două ori; totalul corect e 38 + 18 = 56. Comanda B-1 reverificată. | rularea B-1: `delamatescu 38`, `ichnometria 18` | Claude |
| 2026-12-21 | D-06, D-07 | Q-01 și Q-05 închise; E5.1 actualizat. Planul trece la v0.2.0. | răspunsul lui Alex | Alex |
| 2026-12-21 | — | Planul v0.2.0 comis și publicat pe `main`. | commit `ee81245` | Claude |
| 2026-12-21 | E0.1 | Inventarul ieșirilor: 34 de ieșiri Ichnometria și 9 AI Visibility Lab, pe 8 familii. `~/ichnometria-catalog` identificat ca o clonă veche, deja integrată, în afara planului. | `INVENTAR-IESIRI.md` | Claude |
| 2026-12-21 | E0.2 | Clasificarea celor 310 potriviri din 56 de fișiere + căutarea complementară: 38 de fișiere cu R-01, 9 cu R-03, restul R-02. Constatările C-19…C-23. M-02 corectat la 38. | `INVENTAR-VERSIUNI.md` | Claude |
| 2026-12-21 | E0.3 | Standardul v0.2.0. Q-04 închis; Q-06 deschis. | `STANDARD.md` | Claude |
| 2026-12-21 | V0.1 | Toate căile din cele trei documente există (5 alarme false din cauza spațiilor din nume, verificate separat; `tokens.json` se creează la E2.1). | verificarea căilor, rulată local | Claude |
| 2026-12-21 | V0.2 | Toate cele 56 de fișiere din Anexa A apar clasificate în `INVENTAR-VERSIUNI.md`. | verificarea acoperirii, rulată local | Claude |
| 2026-12-21 | V0.3 | Fără contradicții: STANDARD.md §1 respectă regula „Methodology documentation” din `AGENTS.md` Ichnometria; §4–§5 respectă AVL-001 §18 (câmpurile) și §19 (MAJOR.MINOR.PATCH, versiunile înlocuite rămân accesibile). | citirea AVL-001 §18–§19 și `AGENTS.md:35` | Claude |
| 2026-12-21 | E0.4 | STANDARD.md v0.2.0 aprobat de Alex (D-09); Q-06 închis (D-08). Etapa 0 încheiată. | răspunsul lui Alex | Alex |
| 2026-12-21 | — | Etapa 0 comisă înainte de înregistrarea aprobării (scriptul de actualizare a eșuat, commitul a rulat separat); aprobarea și D-08 adăugate în commitul următor. | commit `c9b8a8a` | Claude |
| 2026-12-21 | E1.1 | Frontmatter pentru AVL-001, AVL-201, AVL-501 și pachetul AVL-101–105 (listă `documents:`); rândurile „Versiune” și „Statut” scoase din tabelele de control ale celor 12 fișiere `.md` (D-08). Versiunile nu cresc: paginile publicate rămân identice. | `src/content/lab/AVL/*.md` | Claude |
| 2026-12-21 | E1.2 | `scripts/lib/avl-documents.mjs` citește frontmatter-ul; `scripts/build-avl-manifest.mjs` scrie `src/data/avl-documents.json` și manifestul public `public/lab/metodologie/documente.json` (17 documente). Pluginul din `vite.config.ts` le regenerează la fiecare build și la fiecare modificare în dev. Q-03 închis. | manifestul servit cu 200 `application/json` în dev și prezent în `.output/public` după build | Claude |
| 2026-12-21 | E1.3 | Cele 17 pagini `avl-*.ts` citesc din manifest cardul (statutul), rândurile „Versiune”, „Statut”, „Data creării”, „Data publicării”, „Ultima actualizare”, „Ultima verificare”, „Versiunea curentă, X” și citarea recomandată. Fiecare valoare înlocuită a fost comparată întâi cu frontmatter-ul: toate au coincis. În `.md`, textul nu mai numește versiunea curentă. | `src/data/avl-documents.ts`, `src/data/lab-content/avl-*.ts` | Claude |
| 2026-12-21 | E1.4 | Indexul `/lab/metodologie` (`src/data/lab.ts`), statutul și versiunea altor documente în AVL-001 și AVL-202, exemplul din `--help` al CLI-ului AVL-203 citesc din sursă. Fraza din `MarketDiscovery.tsx` devine fapt datat (R-02): „AVL-MKT-001 a devenit activ la 9 noiembrie 2026, cu versiunea 1.0.0”. Constatarea C-24 adăugată în inventar. | `INVENTAR-VERSIUNI.md` §C-24 | Claude |
| 2026-12-21 | E1.5 | 56 de excepții declarate, fiecare cu motivul: 52 R-02, 4 R-03. Excepțiile se potrivesc pe text, nu pe număr de linie; una rămasă fără folosință apare ca avertisment. | `scripts/version-literals.allow.json` | Claude |
| 2026-12-21 | E1.6 | `scripts/check-version-literals.mjs`: manifeste la zi; D-08; cardul și tabelul din pagini; rândurile cu date rămase în `.md` egale cu frontmatter-ul; orice identificator AVL urmat de versiunea lui curentă, „Versiunea curentă, X”, „<statut>, vX”. Domeniul: `src/`, `.claude/skills/`, `scripts/`, `public/llms.txt` (`docs/` rămâne în afară: înregistrări datate). Testat invers: o versiune schimbată numai în frontmatter, o versiune curentă scrisă de mână și o dată greșită în `.md` sunt prinse, fiecare cu exit 1. | rulări locale | Claude |
| 2026-12-21 | E1.7 | Instrumentul AVL-203 v0.6.0: `plan freeze` și `capture` refuză (cod 5) dacă AVL-203 sau AVL-204 din manifest diferă de versiunile implementate sau dacă manifestul nu poate fi citit (`scripts/avl203/sources.py`). Scriptul E1.6 raportează diferența ca avertisment. Copia din Ichnometria trebuie adusă la zi (E4.4). | 157 de teste `unittest` trec, între ele 5 noi (`tests/test_sources.py`) | Claude |
| 2026-12-21 | E1.8 | Pasul obligatoriu `node scripts/check-version-literals.mjs` și regulile R-01/R-02 în `publica-document-metodologic` (Fazele 7, 8, 9 și checklist), `publica-articol-lab` (Faza 10 și checklist) și `publica-studiu-de-caz` (verificarea tehnică și checklist). | `.claude/skills/*/SKILL.md` | Claude |
| 2026-12-21 | V1.1 | HTML-ul celor 17 pagini AVL și `labNav` identice, octet cu octet, înainte și după (instantaneu prin esbuild). Singura schimbare vizibilă intenționată: fraza din `/lab/market-discovery` (E1.4). | comparația instantaneelor, 18 din 18 identice | Claude |
| 2026-12-21 | V1.2 | `build-content-registry.mjs --strict`: 204 intrări, aceleași 2 anomalii preexistente (LAB-13, LAB-14); fișierele registrului neschimbate față de `HEAD`. | rulare locală | Claude |
| 2026-12-21 | V1.3 | `check-version-literals.mjs` exit 0: 386 de fișiere, 17 documente, 56 de excepții. | rulare locală | Claude |
| 2026-12-21 | V1.4 | Manifestul public are versiune și statut pentru toate cele 17 documente. | `public/lab/metodologie/documente.json` | Claude |
| 2026-12-21 | V1.5 | `tsc` 0 erori; ESLint 0 erori pe fișierele modificate; vitest 8/8 (5 teste noi pentru manifest); `npm run build` trece; `sync-sitemap --check` și `check-llms` ok. Test dinamic în dev: versiunea AVL-205 schimbată numai în frontmatter a apărut imediat în pagină, în index și în manifest, apoi a fost readusă. | rulări locale | Claude |
| 2026-12-21 | E2.1 | `docs/standarde/documente/tokens.json` v1.0.0: pagina A4 (margini 51 pt = 18 mm lateral, 76,5 pt sus, 68 pt jos), linia antetului la 76 pt de sus, linia subsolului la 67 pt de jos, paleta (Ichnometria `#0F3D32` / `#946C2A`, AVL `#2F4B7C`, text `#212C2A`, secundar `#50605C`, separatoare `#D9DFDA`), fonturile, scara tipografică și spațierile. | `tokens.json` | Claude |
| 2026-12-21 | E2.2 | Valorile lipsă din SRC-01, măsurate în SRC-02 cu pypdf (operatorii de culoare, font și poziție din fluxul fiecărei pagini): fundalul blocurilor evidențiate `#F2F5EF` (și capul de tabel), bara laterală de 2 pt în culoarea mărcii, separatoarele de 0,65 pt `#D9DFDA`, linia antetului de 1,1 pt în culoarea mărcii; mărimi reale: titlu 25 pt (Lora), introducere 12 pt, etichete 8 pt, valori 10,4 pt, secțiuni 14 pt, numere 15 pt (Lora), titluri de pas 12 pt, subsol 9 pt. Corpul de text din machete are 10,7–10,8 pt; tokens păstrează 11 pt, valoarea aprobată în STANDARD.md §2.2. | `tokens.json`; măsurătorile din SRC-02 | Claude |
| 2026-12-21 | E2.3 | Lora 3.021 și DM Sans 4.004, statice, Regular și Bold, din depozitele oficiale (OFL 1.1), cu licențele și sumele SHA-256 în `fonts/SURSE.md`. Acoperire verificată cu fontkit: ĂÂÎȘȚ ăâîșț, Ş Ţ ş ţ, „” «» – — … · €, fără glife lipsă. Monograma Ichnometria (512 px) din logo-ul de pe ichnometria.ro, aceeași imagine ca în SRC-02. | `docs/standarde/documente/fonts/`, `assets/` | Claude |
| 2026-12-21 | E1 | Etapa 1 comisă și publicată pe `main`: `21fe196` (52 de fișiere). Starea planului corectată după commit. | `git log` | Claude |
| 2026-12-21 | E2.4 | `cadru/html.mjs`: un dosar → un HTML tipărit cu Chrome. Fiecare document din dosar are pagina lui numită `@page dN`, cu antetul (monogramă, denumire, tipul documentului, linia de 1,1 pt) și subsolul (domeniu, referință, distribuție, `counter(page) / counter(pages)`) în casete de margine. Distanțele verticale vin din `tokens.rhythm`, calculate cu metricile fontului (`Rhythm`, `model.mjs`); liniile sunt fundaluri care nu ocupă loc. Fonturile se preîncarcă: altfel Chrome pune Times în antet. Limite: distribuția și numărul paginii stau într-o singură casetă, cu un singur stil; Chrome nu scrie metadate proprii în PDF. | `docs/standarde/documente/cadru/html.mjs`, `model.mjs`, `README.md` | Claude |
| 2026-12-21 | E2.5 | `cadru/pdfmake.mjs`: același dosar → definiția pdfmake 0.3, câte o `section` pe document, cu antet și subsol proprii și paginare pe tot dosarul. Rezolvate pe parcurs: subsolul unei secțiuni nu afișează `absolutePosition` (poziționat relativ); ligatura „fi” se pierdea la extragerea textului („Verifcă”), deci ligaturile sunt oprite; cuvintele mai lungi de 28 de caractere (URL-uri) se rup oriunde, restul între cuvinte. Testat cu pdfmake 0.3.13 din `ichnometria.ro/node_modules`, fără modificări în acel repo. | `docs/standarde/documente/cadru/pdfmake.mjs` | Claude |
| 2026-12-21 | E2.6 | `machete/machete.mjs`: cele 8 pagini din SRC-02 ca date fictive, în 6 dosare (ghid, ghid de acces, ofertă + contract + anexă cu paginarea 1–3 / 3, raport, document metodologic, fișă de lucru). Pagina AVL își citește codul, versiunea, statutul și datele din manifestul public (R-01). `cadru/genereaza.mjs` le produce în ambele motoare (HTML, PDF Chrome, PDF pdfmake) în `machete/out/` (ignorat de git), cu `manifest.json`: versiunea tokens 1.0.0 și amprenta SHA-256, care apare și în metadatele PDF și în HTML. | `docs/standarde/documente/machete/`, `cadru/genereaza.mjs` | Claude |
| 2026-12-21 | E2.2 | STANDARD.md v0.3.0, „De confirmat”: §2.2 primește fundalul `#F2F5EF`, bara de 2 pt, separatoarele de 0,65 pt, linia antetului de 1,1 pt și trimiterea la `rhythm`; cele trei reguli de confirmat sunt în Q-07. v0.2.0 rămâne versiunea aprobată. | `STANDARD.md` §2.2, §9 | Claude |
| 2026-12-21 | V2.1 | Comparație automată cu SRC-02: textele potrivite pe conținut, apoi poziția liniei de bază. Pagina de referință (oferta, p. 3) e la ±1,4 pt în pdfmake și la ±1,0 pt în Chrome. Antetul și subsolul sunt la ±1,8 pt pe toate paginile; excepție: în Chrome, distribuția e deplasată cu circa 30 pt spre dreapta pe p. 1 și 7, pentru că stă în caseta numărului de pagină. Pozițiile orizontale, fonturile, mărimile și culorile coincid; corpul de text are 11 pt (aprobat) față de 10,7–10,8 pt în machete. Pe celelalte pagini, corpul diferă cu până la 52 pt, pentru că SRC-02 nu are aceleași distanțe pe toate paginile: de la introducere la primul bloc 28–46 pt, de la ultimul rând al unui pas la separator 13–27 pt; separatorul de după ultimul pas apare pe p. 3, 4 și 7 și lipsește pe p. 1, 2 și 6. Cadrul aplică peste tot distanțele paginii de referință (Q-07 c). Aceleași 8 pagini și aceleași blocuri în ambele motoare; inspecție vizuală a PDF-urilor. | comparația pypdf a liniilor de bază; `machete/out/*.pdf` | Claude |
| 2026-12-21 | V2.2 | `cadru/verifica.py`: în cele 16 PDF-uri sunt încorporate numai Lora și DM Sans; ĂÂÎȘȚ ăâîșț se extrag ca text, fără sedile; nicio ligatură U+FB0x și niciun „fi” pierdut. Abateri găsite și corectate în timpul verificării: Times-Bold în antetul Chrome (fontul nu se încărca), „Verifcă” în pdfmake, „ﬁ” în Chrome. | `python3 cadru/verifica.py machete/out` → exit 0 | Claude |
| 2026-12-21 | V2.3 | Contrast WCAG: textul 14,40:1, textul secundar 6,63:1, Ichnometria 12,11:1, AVL 8,68:1, accentul 4,73:1 pe alb; pe fundalul blocurilor accentul ar avea 4,30:1, de aceea se folosește numai pe alb (Q-07 a). Statutul, distribuția și punctul de măsurare apar în cuvinte („Activ”, „Pentru client”, „T0 · măsurare inițială”). Separatoarele (1,35:1) sunt decorative și nu poartă informație. | `cadru/verifica.py` | Claude |
| 2026-12-21 | V2.4 | Test de stres cu titlu de 4 rânduri, denumire de firmă lungă, URL de 150 de caractere și tabel de 64 de rânduri: o pagină (`90-stres-o-pagina`) și un dosar de 10 pagini, raport + anexă (`91-stres-zece-pagini`), în ambele motoare. Antetul și subsolul apar pe fiecare pagină, iar paginarea e „n / 10” pe tot dosarul. Anexa are referința proprie (`· A1`). Capul tabelului se repetă pe toate cele 7 pagini cu rânduri. URL-urile se rup în coloană și niciun text nu iese din margini. Abatere corectată: în Chrome, coloanele blocului de identificare nu aveau spațiu între ele (`metaColumnGap`). Test de dinamism: AVL-200 schimbat temporar la 2.0.1 în frontmatter → ambele PDF-uri arată 2.0.1, fără altă editare; sursa a fost restaurată și `check-version-literals` trece. | `cadru/verifica.py`; inspecție vizuală | Claude |
| 2026-12-21 | S2 | Atins: machetele reproduse din cod au aceeași structură, aceleași fonturi, culori și poziții orizontale ca SRC-02, iar pe pagina de referință se potrivesc la ±1,4 pt; tokens au versiunea 1.0.0 și amprenta SHA-256 în fiecare ieșire. | V2.1–V2.4 | Claude |
| 2026-12-21 | D-10 | Alex aprobă Q-07 (a), (b), (c) și STANDARD.md v0.3.0. Etapa 2 comisă pe `main` (commitul cu mesajul „Standard documente ICH + AVL: Etapa 2”). | răspunsul lui Alex; `git log` | Claude |
| 2026-12-21 | E3 | Ramura `standard-documente` în ichnometria.ro, din `origin/main` (6150dfc), într-un worktree separat (`~/ichnometria-standard-documente`), ca `main` (sincronizat cu Lovable) și modificarea locală din `docs/legal/backlog.md` să rămână neatinse. Linia de bază: 97 de fișiere de test, 891 de teste trec. | `git worktree list`; `npx vitest run` | Claude |
| 2026-12-21 | E2 | Cadrul extins pentru textele juridice ale pilotului E3.6, în ambele motoare: text cu fragmente îngroșate, blocul `list` (numerotat sau nu, cu un nivel de subpuncte), subtitluri (`section` nivel 2), tabele compacte (rânduri cât textul), blocul de identificare pe mai multe rânduri. Tokens 1.1.0: `layout.listIndent`, `rhythm.list`, `rhythm.before.list`. Corectat: în Chrome, casetele de sus se suprapuneau (lățimi în procente din toată foaia, plus spațiul monogramei), iar linia antetului apărea dublă pe circa 40 pt; lățimile sunt acum în pt. Monograma, compusă peste alb (fără canal alfa), pentru pdfmake pe server. Test nou: `92-stres-contract` (4 pagini pdfmake, 5 în Chrome, pentru că Chrome rupe URL-urile la cratimă și bară). `verifica.py` trece pe toate cele 18 PDF-uri. Declarațiile de tip `model.d.mts` și `pdfmake.d.mts`, pentru proiectele TypeScript. | `cadru/*.mjs`, `tokens.json`, `machete/machete.mjs` | Claude |
| 2026-12-21 | E3.1 | `scripts/sync-standard-documente.mjs` (ichnometria.ro): copiază din delamatescu.ro manifestul AVL, `tokens.json`, cadrul pdfmake cu declarațiile de tip, fonturile cu licențele și monograma în `src/generated/standard-documente/`, cu `SURSA.json` (commitul sursei, versiunea tokens, SHA-256 pe fișier). Refuză o sursă cu modificări necomise; `--necomis` o permite în lucru, dar marchează copia, iar verificarea pică până la o sincronizare curată. `--check` și testul `src/lib/documente/standard.test.ts` pică dacă un fișier generat a fost editat de mână sau a rămas în urma sursei. `src/generated` e exclus din Prettier și ESLint, ca amprentele să nu se schimbe. `src/lib/documente/pdf.ts` încarcă fonturile (`?inline`) și monograma în pdfmake și randează un dosar; testat în vitest (jsdom). | `scripts/sync-standard-documente.mjs`, `src/lib/documente/` | Claude |
| 2026-12-21 | E3.2 | Registrul `src/content/docs.ts` citește titlul, versiunea, statutul și adresa canonică ale celor 9 documente AVL din manifest (R-01); rămâne scrisă doar lista identificatorilor. Efect vizibil: AVL-001, AVL-104 și AVL-201 au acum versiunea reală în loc de „vezi documentul”, iar statutul lui AVL-104 și AVL-201 e cel din manifest („Activ”, nu „Informativ”/„Normativ”). `technical-audit.test.ts` compară cu manifestul în loc să copieze versiunile. `AUDIT_AGENT` (R-03) și noul `SHEET_TEMPLATE` (AVL-205 0.3.0, R-03, folosit în editorul fișei și în exportul ei) sunt verificate de teste față de manifest. Rămâne deschis: versiunea șablonului salvată pe fiecare versiune a fișei (R-02 pe înregistrare, C-20) cere o coloană nouă în `entity_sheet_versions`, deci o migrare aplicată prin Lovable; până atunci, eticheta arată versiunea implementată de editor. `tsc` 0 erori; vitest 898 de teste trec, iar unul pică intenționat (copia vine din sursă necomisă). | `src/content/docs.ts`, `entity-sheet.ts`, `technical-audit.test.ts`, `entity-sheet-template.test.ts` | Claude |
| 2026-12-21 | E3.3 | `src/content/document-types.ts`: registrul tipurilor (ofertă, contract, anexă, înregistrarea confirmării, ghid de portal), cu eticheta din antet, versiunea șablonului (`ICH-TPL-*` 1.0.0), distribuția implicită și câmpurile obligatorii. `src/lib/documente/meta.ts`: `DocumentMeta` și `frameDocument`, din care vin antetul, subsolul (domeniu, referință, revizie, distribuție, marcajul de test) și metadatele PDF (titlu, autor `SC ICHNOMETRIA SRL` din `company.ts`, cuvinte-cheie cu șablonul; C-17). Tabelele câmp–valoare (`table` cu `head: false`) au fost adăugate în cadru, în ambele motoare. | `src/content/document-types.ts`, `src/lib/documente/meta.ts` | Claude |
| 2026-12-21 | E3.4 | `exportProblems` / `assertExportable`: un document emis nu trece dacă lipsesc câmpurile obligatorii sau dacă rămân `{{…}}`, text între paranteze drepte (loc de completat sau notă de lucru), TODO, DEMO, „de completat”. Blocarea are loc la emiterea ofertei (`issueOffer` → `assertOfferIssuable`, înaintea rezervării numărului); documentele deja emise se descarcă neschimbate (V3.3). Decizie tehnică: drafturile și documentele clienților de test (seria T, „fără valoare juridică”) nu se blochează. Consecință: cât timp modelele LEGAL-009/010/011 au note precum „[De validat cu avocatul: …]” sau valori nevalidate („[15]”, „[3 ani]”), o ofertă reală nu se poate emite; ofertele de test merg mai departe. | `src/lib/documente/meta.ts`, `src/lib/contract-pdf.ts`, `src/lib/commercial.functions.ts` | Claude |
| 2026-12-21 | E3.6 | `contract-pdf.ts` rescris pe cadrul comun: dosarul ofertei = oferta + Anexa 1; dosarul contractului = contractul + Anexa 1 + înregistrarea confirmării. Fiecare document are referința lui în subsol (`ICH-OF-…`, `ICH-C-…`, `ICH-C-… · A1`), iar paginarea e continuă pe dosar. Textele (clauzele, Anexa 1, pașii, amprenta) nu s-au schimbat, sunt doar așezate altfel; Markdown-ul juridic trece prin `markdownBlocks`. Serverul (`commercial-mail.server.ts`) folosește `renderDossier`; logo-ul nu mai e descărcat de pe site, monograma vine din fișierele generate. PDF-urile de control (`STD_DOC_CONTROL_DIR=… npx vitest run src/lib/contract-pdf.test.ts`), verificate cu pypdf: ofertă 4 pagini (1–2 / 4 cu `ICH-OF-2027-001`, 3–4 / 4 cu `ICH-C-2027-001 · A1`); contract confirmat 9 pagini (1–6 contractul, 7–8 anexa, 9 înregistrarea); contract de test cu marcajul pe prima pagină a fiecărui document și în fiecare subsol; numai Lora și DM Sans încorporate, fără ligaturi și fără sedile; `Creator` = `STD-DOC-TOKENS 1.1.0 sha256:…`. Vitest: 906 teste trec, iar unul pică intenționat (sursa necomisă); `tsc` 0 erori; ESLint 0 erori pe fișierele modificate. | `src/lib/contract-pdf.ts`, `contract-pdf.test.ts`, `commercial.test.ts` | Claude |
| 2026-12-21 | E3.7–E3.8 | Decizie tehnică: raportul pentru client din Ichnometria este raportul AVL-203 (I-30/D-04), generat de `client.py` cu Chrome; nu există un raport pdfmake. E3.7 și E3.8 se fac deci în Etapa 4, împreună cu E4.1–E4.5, pe cadrul HTML. | INVENTAR-IESIRI.md I-30, D-04 | Claude |
| 2026-12-22 | E3.5 | Ghidul de portal, draft pentru aprobare (Q-02): `src/content/portal-guide.ts` (textul) și `src/lib/portal-guide-pdf.ts` (documentul pe cadrul comun, după SRC-02 p. 2). Pașii au fost verificați pe codul portalului, iar draftul inițial a fost corectat în trei locuri: e-mailul de invitație nu are buton, ci linkul sub „Acces la proiect:” (`legal-onboarding-email.ts`); confirmarea informării despre colaborare vine înaintea chestionarului, iar informarea privind datele nu-l blochează (`ClientNextSteps.tsx`); „Documente” conține informarea primită, confirmările și copiile chestionarului și ale fișei, nu ofertele (`portal_.documente.tsx`). Șase pași au fost comasați în patru, ca ghidul să încapă pe o pagină. Adresa de contact vine din `contact.ts` (`ownerEmail`), versiunea din subsol din `document-types.ts`. Distribuția este „Public”, pentru că ghidul e reutilizabil (SRC-01 §3). Test nou: `portal-guide-pdf.test.ts` (sursele, exportul final fără substituenți, o pagină). PDF de control: 1 pagină, `verifica.py` trece. `PORTAL_GUIDE_STATUS` rămâne `draft` și ghidul nu e legat de nicio pagină și de niciun e-mail până la aprobare. | `src/content/portal-guide.ts`, `src/lib/portal-guide-pdf.ts`, `portal-guide-pdf.test.ts` | Claude |
| 2026-12-22 | D-11 | Alex aprobă textul ghidului (adresa admin@ichnometria.ro, fără pasul despre întâlnire). `PORTAL_GUIDE_STATUS` trece pe `approved`; documentul se emite cu statutul `issued`, iar exportul final trece fără probleme (testul din `portal-guide-pdf.test.ts`). Ghidul nu e încă legat de o pagină din portal sau de e-mailul de invitație: legarea se face după Etapa 3, când se decide unde apare (SRC-01 §3: în portal sau ca atașament). | răspunsul lui Alex | Claude |
| 2026-12-22 | E4.1–E4.2 | `client.py` (instrumentul AVL-203 v0.7.0) descrie raportul pentru client în blocurile cadrului (`build_model`), iar `cadru/randeaza-html.mjs` (nou) îl randează într-un HTML de sine stătător, cu fonturile și monograma încorporate (`html.mjs` acceptă acum `fontUrls`). Chrome îl tipărește. Raportul nu mai are CSS propriu. Zonele și recomandările sunt blocuri `steps`, cu starea scrisă în cuvinte, îngroșat, la începutul textului. Legenda stărilor e un tabel câmp–valoare. `--brand ichnometria` (implicit) sau `avl` (implicit cu `--exemplu-public`), D-03. Raportul Ichnometria pentru client cere `--referinta` din seria existentă (STANDARD.md §4.2). Subsolul are referința și distribuția („Pentru client”, „Public”, „Intern” pentru rulările TEST). Textul de identitate al mărcii Ichnometria e cel deja folosit în copia Ichnometria („Realizat de Alex Matescu conform metodologiei AI Visibility Lab și oferit de Ichnometria.ro”). Textele pe zone și recomandările sunt aceleași. | `client.py`, `avl203_cli.py`, `cadru/randeaza-html.mjs`, `cadru/html.mjs`; commit `40f8560` | Claude |
| 2026-12-22 | E4.3–E4.4 | Tabelul „Metoda”: versiunea AVL-203 și AVL-204 folosită la măsurare vine din rulare (`config.json`, `diagnostic.json`; R-02), iar titlul, statutul și adresa din manifest (`sources.method_documents`; R-01). Dacă versiunea folosită diferă de cea curentă, statutul arată „versiunea curentă e …”. Fraza scrisă de mână „ambele în stadiu de draft” a fost scoasă. Înainte de generare se verifică R-03: dacă AVL-203 sau AVL-204 au avansat, raportul nu se generează. Manifestul se găsește și în copia sincronizată din ichnometria.ro. | `client.py`, `sources.py`; `tests/test_client.py` | Claude |
| 2026-12-22 | V4.1 | Raport de control din copia rulării T0 a delamatescu.ro (`AVL203-delamatescu-ro-T0-20261026T085234Z`, analiza `20261026T121156Z`, copiată în afara `evidence/`), în Chrome-ul instalat: 4 pagini, atât pentru client (`ICH-C-DEMO-001 · T0`, Ichnometria), cât și ca exemplu public (AI Visibility Lab). Pe fiecare pagină apar antetul, domeniul, referința, distribuția și „n / 4”. `verifica.py` trece: numai Lora și DM Sans, diacritice extrase corect, fără ligaturi. Tabelul metodei arată v0.5.0 și v0.3.0, versiunile acelei rulări, cu „versiunea curentă e 0.6.3 / 0.3.3”. Inspecție vizuală a paginilor. | `pypdf`, `cadru/verifica.py` | Claude |
| 2026-12-22 | V4.2 | `test_document_sursa_avansat_opreste_raportul`: cu AVL-203 la 9.9.9 în manifest, raportul nu se generează, iar mesajul spune „AVL-203: documentul e la 9.9.9, instrumentul implementează …”. 164 de teste trec în original. | `tests/test_client.py` | Claude |
| 2026-12-22 | E4.5, V4.3 | Copia Ichnometria adusă de la v0.5.2-ichnometria.1 la **v0.7.0-ichnometria.1**: fișierele fără modificări locale au fost copiate din original (inclusiv `sources.py` și `test_sources.py`, din v0.6.0). În `client.py` s-a reaplicat auditul independent, ca două rânduri în lista de limite. Modificarea locală a subsolului a devenit textul mărcii Ichnometria din original. `plan.py`, `diagnose.py`, `report.py` și `plan-template.json` nu s-au schimbat în original de la copiere, deci și-au păstrat varianta locală. SKILL.md și CONFORMANCE.md din copie au proveniența și versiunea actualizate. Sincronizarea standardului aduce acum și `cadru/html.mjs` și `cadru/randeaza-html.mjs`. `sync-check.sh`: în afara celor 10 modificări locale documentate (divergențele C-08), copia e identică cu sursa. 173 de teste Python trec (164 originale + 9 locale), iar vitest dă 910 teste trecute; `tsc` trece. | `sync-check.sh`; `scripts/sync-standard-documente.mjs` | Claude |
| 2026-12-22 | E3.7 | Încheiat prin E4.1–E4.4: raportul pentru client are identitatea Ichnometria, referințele metodologice din manifest și versiunea folosită la măsurare, înghețată ca dată. Rămâne E3.8, exemplul public anonimizat al unui raport Ichnometria. Textul actual al exemplului public („entitatea evaluată e site-ul propriu al laboratorului”) e scris pentru AI Visibility Lab și nu se potrivește unui raport Ichnometria anonimizat. | — | Claude |
| 2026-12-22 | E3.8, V3.4 | Sursa: rularea de test făcută prin fluxul Ichnometria pe delamatescu.ro (comanda `AT-0792E236`, audit independent, `AVL203-delamatescu-ro-TEST-20261218T173320Z`, AVL-203 0.6.3 / AVL-204 0.3.3), copiată din `ichnometria.ro/evidence/work/avl203/` (ignorat de git) în afara depozitelor. Site-ul e al lui Alex, deci nu există date de client. PDF-ul din 18 decembrie (`docs/drafts/Ichnometria-audit-tehnic-delamatescu.ro-2026-12-18.pdf`, instrumentul 0.5.2-ichnometria.1) a rămas doar referință: are antetul AVL, nu are subsol și paginare, iar „fi” e o ligatură în stratul de text. Cu v0.7.0-ichnometria.1, din aceeași analiză: raportul pentru client (5 pagini) și exemplul public (`--exemplu-public --brand ichnometria`, 4 pagini). Anonimizarea (`Anonymizer`, `client.py`) înlocuiește numele entității, domeniul, adresele și căile paginilor și textele-cheie; referința devine „Exemplu anonimizat”, iar identificatorul rulării nu apare. Apoi caută identificatorii rămași și oprește exportul dacă găsește unul. Verificarea V3.4 pe exportul public (pypdf): textul, metadatele PDF, HTML-ul și numele fișierului nu conțin numele, domeniul, căile, textele-cheie, identificatorul rulării sau numărul comenzii, iar PDF-ul nu are linkuri. Rămân intenționat adresele publice ale AVL-203 și AVL-204 și semnătura. Fiind rulare TEST, ambele exporturi au marcajul „Rulare test” și distribuția „Intern” (AVL203-REQ-026). `verifica.py` trece. Teste: `test_exemplu_public_ichnometria_anonimizat`, `test_scurgerea_opreste_exportul`; 166 de teste în original și 175 în copie. Nota exemplului public (`ANON_NOTE`) aprobată prin D-12. | `client.py`, `tests/test_client.py` | Claude |
| 2026-12-22 | E5.1 (cadru) | Pentru documentele LEGAL, cadrul primește: fragmente de text cu `link`, subliniate și clicabile în ambele motoare, cu linkul păstrat și pe bucățile unui URL rupt pe rânduri; capul de tabel care nu rămâne singur la capătul paginii (`keepWithHeaderRows`); `keep: true` pentru tabelele scurte. Machetele se regenerează și `verifica.py` trece. | `cadru/html.mjs`, `pdfmake.mjs`, `model.mjs`; commit `0cdbf90` | Claude |
| 2026-12-22 | E5.1 `legal-pdf.ts` | Documentele LEGAL (azi numai LEGAL-007 are PDF) devin documente ale cadrului, de tipul `legal` („Document juridic”, `ICH-TPL-LEGAL` 1.0.0). Subsolul are `LEGAL-007 v2.3` și distribuția „Public”. Tabelul documentelor și tabelul de identificare sunt blocuri cu linkuri. Conversia Markdown → blocuri e acum comună cu contractul (`documente/markdown.ts`), care primește astfel și linkurile. Decizie tehnică: cuprinsul a fost scos, pentru că standardul aprobat nu are cuprins și documentul are 5 pagini. Textul juridic, comparat cuvânt cu cuvânt cu artefactul publicat v2.3, e același; diferă doar antetele, subsolurile, cuprinsul și data generării. Artefactele existente nu se rescriu (testul de amprentă trece), deci noul aspect apare la următoarea versiune publicată (`npm run legal:pdf`). PDF-ul de control al versiunii active se generează cu `STD_DOC_CONTROL_DIR=… npx vitest run src/content/legal/legal-artifacts.test.ts`: 5 pagini, 226 de linkuri, `verifica.py` trece. | ichnometria.ro `d8dc796` | Claude |
| 2026-12-22 | E5.1 `privacy-pdf.ts` | Informarea DPN (`ICH-DPN-…`, tipul `privacy-notice`, `ICH-TPL-DPN` 1.0.0, „Pentru client”) e un document al cadrului. Copia confirmată e un dosar: informarea, marcată „Copie confirmată”, urmată de „Înregistrarea confirmării” (`ICH-DPN-… · confirmare`), cu paginarea pe tot dosarul. La DRAFT, marcajul lung („DRAFT — LEGAL_REVIEW_REQUIRED…”) stă deasupra titlului, iar cel scurt în subsol. O informare APPROVED cu câmpuri „[de completat]” nu se generează (E3.4). Textele sunt aceleași (comparația șirurilor din vechiul și noul generator); dispar culorile scrise direct și watermark-ul. PDF-urile deja emise rămân în storage, neschimbate. PDF-uri de control: DRAFT, 5 pagini; confirmat, 6 pagini; `verifica.py` trece. `documente/blocks.ts`: tabelul câmp–valoare comun. 911 teste trec; `tsc`, ESLint și build trec. Rămân în E5.1: `document-copies.server.ts`, `export-pdf.ts`, `simulator/pdf.ts`. | ichnometria.ro `60a7270` | Claude |
| 2026-12-22 | E5.1 `export-pdf.ts`, `document-copies.server.ts` | Chestionarul (tipul `questionnaire`, „Chestionar client”) și fișa entității (`entity-sheet`) sunt documente ale cadrului. Câmpurile apar ca tabele câmp–valoare, cu notele (sursă, publicare, proveniență) sub valoare. Anexa „Clarificări” e un document al dosarului (`… · clarificări`). Exportul din portal se descarcă prin `downloadDossier`, iar copiile trimise pe e-mail se randează cu `renderDossier`. Subsolul copiei: „Chestionar trimis · vN · copie” și „Fișa vN confirmată · copie”; entitatea stă sub titlu. Decizie tehnică: fără `assertExportable`, pentru că textul e al clientului și marcajele lui (de exemplu „[Nu se aplică]”) nu trebuie să blocheze copia. Copiile deja emise rămân neschimbate. PDF-uri de control: chestionarul, 8 pagini; fișa, 10 pagini. | ichnometria.ro `9c0dd85` | Claude |
| 2026-12-22 | E5.1 (cadru) | Defect găsit la comparația vizuală (V5.1): pe paginile de continuare, textul se lipea de linia antetului, pentru că marginea de sus din tokens (76,5 pt) se oprește la linie (76 pt). Machetele SRC-02 au documente de o pagină, deci cazul nu fusese măsurat. Corecție în ambele motoare: `CONTINUATION_GAP` = 24 pt (`model.mjs`), adăugat la marginea de sus și scăzut din distanța până la primul reper. Prima pagină a fiecărei machete rămâne identică (poziții comparate, Δ 0), iar continuările coboară cu 24 pt. `verifica.py` cere acum cel puțin 20 pt sub linia antetului; înainte de corecție, verificarea pica pe contract, pe testul de stres și pe simulator. `tokens.json` rămâne 1.1.0. Tot aici, blocul `bars` (bare segmentate cu legendă; culorile seriilor le dă documentul), pentru graficul simulatorului. Cele 166 de teste AVL-203 trec. | delamatescu.ro `aa8d63b`, `d2cd2c1` | Claude |
| 2026-12-22 | E5.1 `simulator/pdf.ts`, V5.1 | Harta de calibrare e un dosar al cadrului: câte un document pe capitol (capitolele care începeau pe pagină nouă). Tipul `self-assessment` („Autoevaluare”) are distribuția nouă „Uz personal”. Coperta devine prima pagină standard: titlul, versiunile, mențiunea „Raport de autoevaluare, nu audit verificat.” și sinteza. Graficul stivei folosește blocul `bars`, cu culorile stărilor de pe pagină. Textele sunt aceleași, iar testele de conținut (fără prețuri, contact, nume sau CTA) trec pe noul dosar. `renderPdf`, randarea pdfmake veche, a rămas fără apelanți și a fost scoasă, deci toate PDF-urile Ichnometria trec prin cadru. V5.1: 911 teste trec, iar `tsc`, ESLint și build trec. Toate cele 11 PDF-uri de control (contract, ofertă, ghid, LEGAL, DPN, chestionar, fișă, hartă) trec `verifica.py`. E5.1 încheiat. | ichnometria.ro `6fbbce3`, `b68c42e` | Claude |
| 2026-12-22 | E5.2 | Inventarul e-mailurilor Ichnometria. Prin Gmail, cu aspectul comun `mail-layout.ts`: invitația de onboarding, înștiințările (fișă, ofertă, chestionar, confirmări către Ichnometria), confirmarea DPN, copiile de documente, pachetul contractual și e-mailurile auditului tehnic. Prin șabloanele React: contact, confirmarea vizitatorului, newsletter, programare și cele șase e-mailuri de autentificare. Constatări: invitația nu avea buton și nu spunea când expiră; două invitații vechi, nefolosite, aveau „14 zile” scris în text; culorile erau scrise direct în 11 fișiere, cu butoanele de autentificare negre; fontul nu era cel din standard. Semnătura apărea deja o singură dată, iar trimiterea prin API-ul Gmail nu adaugă semnătura aplicației. Modificări: `documente/mail-style.ts` aduce culorile și fonturile din tokens (DM Sans și Lora, cu Arial și Georgia ca rezerve); butonul din aspectul comun e un tabel cu fundal, fără imagini, cu linkul scris dedesubt; invitația EMAIL-INV-ONB v1.2 are un singur buton și data expirării din `invitations.expires_at` (textul nou: Q-09); invitațiile vechi au fost scoase. `mail-standard.test.tsx` verifică pe toate e-mailurile: fără imagini, semnătura o dată, lățime fluidă, cel mult un buton și culori numai din tokens. Previzualizarea la 375 px și 700 px e citibilă. 928 de teste trec; `tsc`, ESLint și build trec. E-mailurile de autentificare rămân trimise de platformă; aici s-au verificat textul, semnătura și marca. | ichnometria.ro `b15a5d8` | Claude |
| 2026-12-22 | E5.3, V5.2 | `modele/genereaza.mjs` produce din `tokens.json` câte un model DOCX, XLSX și PPTX pentru fiecare marcă. **DOCX:** stilurile standardului; antetul cu marca, monograma (la Ichnometria) și tipul documentului; subsolul cu domeniul, referința, distribuția și „pagina / total”; un dosar de două secțiuni (documentul și Anexa 1), cu antet și subsol proprii și numerotare continuă; instrucțiunile și exemplele pe prima pagină. **XLSX:** foaia „Despre” (scopul, versiunea, instrucțiunile, exemplul) și foaia „Date” (filtre, primul rând înghețat și repetat la tipărire, listă de stări); tipărirea pe A4, cu paginarea în subsol; fără date de client. **PPTX:** 16:9, modelul de diapozitiv cu marca, titlul scurt, proiectul sau referința, sursa datelor și numărul diapozitivului. Locurile de completat stau între paranteze drepte. Proveniența (tokens, amprenta, `MODEL_VERSION` 1.0.0) e în metadate. Google Docs și Sheets: modelele se importă ca DOCX și XLSX. V5.2: `modele/verifica-export.sh` exportă PDF-urile prin LibreOffice, cu fonturile standardului într-un profil temporar, deci fără instalare în sistem, și rulează `cadru/verifica.py`. Toate cele 6 exporturi trec V2.2–V2.4: fonturile încorporate sunt numai Lora și DM Sans, iar antetul, subsolul și paginarea sunt pe fiecare pagină. `verifica.py` știe acum de paginile orizontale și de diapozitive, care au numărul diapozitivului în loc de „n / total”. Machetele trec în continuare. Arhivele nu au intrări de tip dosar. Fișierele generate (`modele/out/`) nu se comit și se regenerează. Nu s-a testat deschiderea în Microsoft Office (nu e instalat); validatorul XSD cere Python 3.10+. LibreOffice și poppler au fost instalate cu Homebrew, cu acordul lui Alex. | delamatescu.ro `bc5699b` | Claude |
| 2026-12-22 | E5.4 | Fișa de lucru publică „Verifică o informație publică” pe cadrul comun, după SRC-02 p. 8. Textul (în `src/content/worksheet-public-info.ts`) e separat de generator (`src/lib/worksheet-pdf.ts`). Fișa are exemplul de completare, cele cinci câmpuri numerotate cu loc de scris și nota, și e de tipul nou `worksheet` (ICH-TPL-WORKSHEET 1.0.0, distribuția „Public”). Conținutul trece verificarea exportului final, deci fără paranteze drepte sau texte demonstrative. Supratitlul „De completat” se adaugă după verificare, fiind eticheta fixă a fișei. PDF-ul de control are o pagină și trece `verifica.py`. 930 de teste trec; `tsc`, ESLint și build trec. Statutul e „draft” până la Q-10 (textul și locul publicării); fișa nu e pusă pe site. | ichnometria.ro `9ad5eae` | Claude |
| 2026-12-22 | E5.4, D-14 | Publicarea fișei pe pagini noi de resurse. **ichnometria.ro** `/resurse`: fișa cu cele cinci întrebări și butonul de descărcare, JSON-LD `DigitalDocument` cu Ichnometria ca editor, breadcrumb, sitemap, llms.txt și legătura din meniul „Resurse”. PDF-ul publicat e generat o singură dată (`npm run resurse:pdf`) și înregistrat cu hash și mărime în `resources-artifacts.json`; testul verifică fișierul, iar o versiune nouă primește un fișier nou. **delamatescu.ro** `/resurse`: aceeași fișă, copia PDF identică octet cu octet (SHA-256 `0ff33826…`, verificat de `src/lib/resurse.test.ts`), cu Ichnometria declarată ca editor; legătura e în subsol, lângă Presă (meniul principal are deja 8 intrări); sitemap și llms.txt actualizate. Ambele pagini au fost verificate local pe desktop și la 375 px. Pe delamatescu.ro pagina devine publică la deploy; pe ichnometria.ro, la integrarea ramurii. | ichnometria.ro `3e79d61`, delamatescu.ro (acest commit) | Claude |
| 2026-12-22 | S5, D-15 | Măsurarea S5 (M-03) a găsit cinci culori scrise direct în graficul PDF al simulatorului. Cu D-15, tokens 1.2.0 primesc `colors.negative` `#9B2C1F`, iar STANDARD.md trece la 0.4.0. `verifica.py` verifică și contrastul noii culori: 7,57:1 pe alb și 6,88:1 pe fundalul blocurilor. Graficul ia acum toate culorile din tokens: Documentat în culoarea mărcii, Neverificat în textul secundar, Parțial în accent, Lipsește în culoarea stării negative și Nu știu în culoarea separatoarelor. Fiecare stare rămâne numită în legendă. Ichnometria primește tokens 1.2.0 prin sincronizare, iar `docColors` și `ichnometriaBrand` stau în `documente/standard.ts`. **M-03 = 0**: nicio culoare sau margine scrisă direct în generatoare, în afara regulilor de mod întunecat din e-mailuri, permise prin E5.2. Machetele, în ambele motoare, modelele editabile și PDF-ul simulatorului trec `verifica.py`. 933 de teste trec, iar build-ul trece. **Etapa 5 e încheiată.** | delamatescu.ro `b937b93`, ichnometria.ro `0e6feeb` | Claude |
| 2026-12-22 | M-01 | **Testul de dinamism**, pe ramuri locale de test în worktree-uri separate. Ramurile au fost șterse după test și nu au fost urcate. AVL-205 a trecut din 0.3.0 în 0.3.1 numai în frontmatter. **Prima rulare a găsit o abatere:** lista de documente din AVL-202 (`/lab/metodologie`) avea patru rânduri „Versiune X · <statut>” scrise de mână, pentru AVL-205, AVL-203, AVL-204 și AVL-MKT-001. Codul documentului stătea pe rândul de deasupra, deci `check-version-literals` nu le vedea. Corectat pe `main`: `versiuneSiStatut(id)` citește valorile din manifest, sursa `.md` nu mai repetă rândurile, iar scriptul semnalează și acest tipar. **A doua rulare:** pe delamatescu.ro, toate locurile R-01 arată 0.3.1 după build, fără altă editare: tabelul de control și cardul paginii AVL-205, descrierea și metadatele (meta, OG, JSON-LD), indexul `/lab/metodologie`, diagrama și lista din AVL-202 și manifestul public `documente.json`. Aparițiile rămase de 0.3.0 sunt fapte datate din istoric (R-02). `check-version-literals` trece. Instrumentul AVL-203 nu e afectat, pentru că implementează AVL-203 și AVL-204, iar cele 166 de teste trec. Pe ichnometria.ro, după sincronizare, `/metoda/documentatie` (text, JSON-LD) și `llms-full.txt` arată 0.3.1. Șablonul fișei declară că implementează AVL-205 0.3.0 (R-03), iar testul `entity-sheet-template.test.ts` pică intenționat („expected 0.3.0 to be 0.3.1”) până când șablonul e adus la zi. Copiile emise ale fișelor sunt octeții PDF stocați la emitere și nu se regenerează, deci rămân la 0.3.0 (R-02). Fișele exportate după schimbare arată tot versiunea implementată de șablon. **M-01 atins.** | delamatescu.ro `3709de7` (corecția) | Claude |

## Anexa A — Linia de bază: versiuni AVL scrise de mână (2026-12-21)

Fișierele în care apare cel puțin un identificator AVL urmat, la cel mult 40 de caractere, de versiunea lui curentă din registrul de conținut. Lista e brută: include toate cele trei feluri (R-01, R-02, R-03). Clasificarea se face în E0.2. Comanda: B-1.

Versiunile curente la analiză: AVL-001 1.6.0 · AVL-101 1.0.3 · AVL-102 1.0.3 · AVL-103 1.0.3 · AVL-104 1.1.0 · AVL-105 1.2.0 · AVL-200 2.0.0 · AVL-201 1.6.0 · AVL-202 1.11.1 · AVL-203 0.6.3 · AVL-204 0.3.3 · AVL-205 0.3.0 · AVL-301 1.1.0 · AVL-350 1.3.0 · AVL-401 2.0.1 · AVL-501 2.0.0 · AVL-MKT-001 1.0.0.

**delamatescu.ro — 38 de fișiere**

| Fișier | Documente AVL |
|---|---|
| `.claude/skills/evidence-release/SKILL.md` | AVL-200 |
| `.claude/skills/evidence-release/references/config-schema.md` | AVL-200 |
| `.claude/skills/evidence-release/references/naming-convention.md` | AVL-200 |
| `.claude/skills/evidence-release/references/release-policy.md` | AVL-200 |
| `.claude/skills/mkt-evidence-package/SKILL.md` | AVL-200 |
| `.claude/skills/mkt-evidence-package/references/config-schema.md` | AVL-200 |
| `.claude/skills/mkt-evidence-package/references/package-policy.md` | AVL-200 |
| `.claude/skills/verificare-tehnica-avl203/CONFORMANCE.md` | AVL-203, AVL-204, AVL-205 |
| `.claude/skills/verificare-tehnica-avl203/SKILL.md` | AVL-203, AVL-204 |
| `.claude/skills/verificare-tehnica-avl203/scripts/avl203/__init__.py` | AVL-203, AVL-204 |
| `.claude/skills/verificare-tehnica-avl203/scripts/avl203/diagnose.py` | AVL-204 |
| `.claude/skills/verificare-tehnica-avl203/scripts/avl203_cli.py` | AVL-204 |
| `docs/BACKLOG.md` | AVL-MKT-001 |
| `docs/PLAN-AVL-203-204-VERIFICARE-TEHNICA.md` | AVL-200 |
| `docs/agentic-accessibility/RAPORT.md` | AVL-203 |
| `docs/agentic-accessibility/research/ecosystem-landscape.md` | AVL-001, AVL-104, AVL-200, AVL-201, AVL-202, AVL-205 |
| `docs/agentic-accessibility/research/framework.md` | AVL-001, AVL-104, AVL-105, AVL-200, AVL-201, AVL-202, AVL-203, AVL-204, AVL-205, AVL-301, AVL-350, AVL-MKT-001 |
| `docs/agentic-accessibility/research/measurement-protocol.md` | aceleași 12 ca `framework.md` |
| `docs/agentic-accessibility/research/methodology-crosswalk.md` | aceleași 12 ca `framework.md` |
| `docs/experimente/avl-exp-001/access-and-tool-feasibility.md` | AVL-200 |
| `src/content/arhitectura/evidence-release-pipeline-audit.md` | AVL-200 |
| `src/content/lab/AVL/AVL-001_AI_Visibility_Lab_Foundation_v1.0.1.md` | AVL-001, AVL-MKT-001 |
| `src/content/lab/AVL/AVL-202_Cadrul-metodologic-AI-Visibility-Lab.md` | AVL-202, AVL-203, AVL-204, AVL-205, AVL-MKT-001 |
| `src/content/lab/AVL/AVL-203_Protocol_minim_verificare_tehnica_site.md` | AVL-205 |
| `src/content/lab/AVL/AVL-204_Grila_interpretare_verificare_tehnica.md` | AVL-205 |
| `src/content/lab/AVL/AVL-205_Fisa_entitatii.md` | AVL-201 |
| `src/content/lab/AVL/AVL-MKT-001_protocol-delimitare-piata-eligibilitate.md` | AVL-MKT-001 |
| `src/content/lab/articles/26.cum-alegi-furnizorul-de-servicii-seo-geo-aeo.md` | AVL-MKT-001 |
| `src/data/lab-content/26. cum-alegi-furnizorul-de-servicii-seo-geo-aeo.ts` | AVL-MKT-001 |
| `src/data/lab-content/audit-ai-visibility.ts` | AVL-MKT-001 |
| `src/data/lab-content/avl-001.ts` | AVL-001, AVL-MKT-001 |
| `src/data/lab-content/avl-202.ts` | AVL-202, AVL-203, AVL-204, AVL-205, AVL-MKT-001 |
| `src/data/lab-content/avl-203.ts` | AVL-205 |
| `src/data/lab-content/avl-204.ts` | AVL-205 |
| `src/data/lab-content/avl-205.ts` | AVL-201 |
| `src/data/lab-content/avl-mkt-001.ts` | AVL-MKT-001 |
| `src/pages/MarketDiscovery.tsx` | AVL-MKT-001 |
| `src/pages/MarketVerification.tsx` | AVL-MKT-001 |

Corectură față de prima rulare: numele `src/data/lab-content/26. cum-alegi-furnizorul-de-servicii-seo-geo-aeo.ts` conține un spațiu, iar prima variantă a comenzii B-1 l-a numărat ca două fișiere. Comanda din Anexa B separă acum rezultatele pe linii, iar totalul corect este 38.

**ichnometria.ro — 18 fișiere**

| Fișier | Documente AVL |
|---|---|
| `.claude/skills/verificare-tehnica-avl203/CONFORMANCE.md` | AVL-203, AVL-204, AVL-205 |
| `.claude/skills/verificare-tehnica-avl203/SKILL.md` | AVL-203, AVL-204 |
| `.claude/skills/verificare-tehnica-avl203/scripts/avl203/__init__.py` | AVL-203, AVL-204 |
| `.claude/skills/verificare-tehnica-avl203/scripts/avl203/diagnose.py` | AVL-204 |
| `.claude/skills/verificare-tehnica-avl203/scripts/avl203_cli.py` | AVL-204 |
| `docs/avl/AVL-205-v0.3.0-modificari-propuse.md` | AVL-202, AVL-203, AVL-204, AVL-205 |
| `docs/avl/prompt-lab-AVL-205-v0.3.0.md` | AVL-205 |
| `docs/legal/backlog.md` | AVL-202, AVL-203, AVL-204, AVL-205 |
| `roadmap.md` | AVL-MKT-001 |
| `src/components/portal/SheetEditor.tsx` | AVL-205 |
| `src/content/docs.ts` | AVL-205 |
| `src/content/entity-sheet.ts` | AVL-205 |
| `src/content/fisa-mapping.test.ts` | AVL-205 |
| `src/content/fisa-mapping.ts` | AVL-205 |
| `src/content/questionnaire.ts` | AVL-205 |
| `src/content/technical-audit-orders.ts` | AVL-203, AVL-204 |
| `src/content/technical-audit.test.ts` | AVL-203, AVL-204 |
| `src/lib/export-pdf.ts` | AVL-205 |

Comanda exclude `docs/standarde/`, unde acest plan citează versiunile ca linie de bază (R-02).

Limitele măsurării: comanda B-1 găsește numai versiunile **curente** scrise lângă identificator. Nu găsește versiuni vechi (R-02 legitime), nici versiuni scrise departe de identificator (de exemplu `version: "0.3.0"` pe o linie fără „AVL-205”, ca în `src/content/docs.ts`). Inventarul E0.2 completează aceste cazuri.

## Anexa B — Comenzi de reproducere

Rulate din rădăcina acestui repository, la commitul `f0c4a9c` (și `6150dfc` în ichnometria.ro).

**B-1. Versiuni AVL scrise lângă identificator (Anexa A).**

```bash
python3 -I - <<'EOF'
import json, re, subprocess
d = json.load(open('docs/registru-continut.json'))
avl = {e['id']: e['versiune'] for e in d['intrari'] if e['id'].startswith('AVL') and e.get('versiune')}
roots = {'delamatescu': '/Users/alexmatescu/alexmatescu-hub-reflection',
         'ichnometria': '/Users/alexmatescu/ichnometria.ro'}
excl = re.compile(r'node_modules|\.git/|dist/|\.output|evidence/|registru-continut|REGISTRU-CONTINUT|/drafts/|/docs/standarde/|\.wrangler|routeTree')
for name, root in roots.items():
    files = {}
    for doc, v in avl.items():
        out = subprocess.run(['grep', '-rlE', f'{doc}.{{0,40}}{re.escape(v)}', root,
            '--include=*.ts', '--include=*.tsx', '--include=*.md', '--include=*.py',
            '--include=*.json', '--include=*.txt', '--include=*.html', '--include=*.sh'],
            capture_output=True, text=True).stdout.splitlines()
        for f in out:
            if not excl.search(f):
                files.setdefault(f.replace(root + '/', ''), set()).add(doc)
    print(name, len(files))
    for f, s in sorted(files.items()):
        print(' ', f, ','.join(sorted(s)))
EOF
```

**B-2. Documente AVL cu și fără frontmatter YAML (C-09).**

```bash
for f in src/content/lab/AVL/*.md; do
  printf "%-70s " "$(basename "$f")"
  head -1 "$f" | grep -q '^---' && echo YAML || echo fara-YAML
done
```

**B-3. Culori, margini și fonturi în generatoarele PDF Ichnometria (Anexa C).**

```bash
cd ~/ichnometria.ro/src/lib
for f in contract-pdf.ts export-pdf.ts legal-pdf.ts privacy-pdf.ts simulator/pdf.ts document-copies.server.ts; do
  echo "== $f"
  grep -noE "header:|footer:|fontSize: ?[0-9]+|#[0-9A-Fa-f]{6}|font: ?\"[A-Za-z ]+\"|pageMargins[^\]]*\]" "$f"
done
```

**B-4. Divergența copiilor instrumentului AVL-203 (C-08).**

```bash
diff -rq .claude/skills/verificare-tehnica-avl203 ~/ichnometria.ro/.claude/skills/verificare-tehnica-avl203
```

**B-5. Amprentele surselor (§1).**

```bash
shasum -a 256 docs/drafts/Ichnometria-AVL-standard-documente.md docs/drafts/Ichnometria-AVL-machete.pdf
```

## Anexa C — Generatoarele PDF Ichnometria la analiză (comanda B-3)

| Generator | Linii | Margini (`pageMargins`) | Culori | Mărimi de font (pt) | Font | Antet / subsol |
|---|---|---|---|---|---|---|
| `contract-pdf.ts` | 223 | `[50, 52, 50, 50]` | `PDF_COLORS` din `legal-pdf.ts` | 7, 8, 9, 10, 11, 13, 14 | Roboto | da / da |
| `export-pdf.ts` | 199 | `[48, 56, 48, 56]` | `#0F3D32`, `#666666`, `#777777` | 7, 9, 10, 13, 18 | Roboto (implicit) | nu / da |
| `legal-pdf.ts` | 268 | `[50, 56, 50, 52]` | `#0F3D32`, `#F8F6F1`, `#D9D6CC`, `#5B5A55`, `#B08A3C`, `#7D5F22`, `#2D2D2D` | 7, 8, 9, 10, 11, 15 | Roboto | da / da |
| `privacy-pdf.ts` | 194 | `[48, 56, 48, 56]` | `#0F3D32`, `#555555`, `#777777`, `#B00020` | 7, 8, 9, 10, 12, 16 | Roboto (implicit) | da / da |
| `simulator/pdf.ts` | 235 | — (nedeclarat explicit în potriviri) | `#0F3D32`, `#7D5F22`, `#6E8B91`, `#D9D6CC`, `#5B5A55`, `#B08A3C`, `#9B2C1F` | 7, 8, 9, 10, 11, 12, 13, 18, 28, 30 | Roboto (implicit) | nu / da |
| `document-copies.server.ts` | 244 | — | — | — | Roboto (implicit) | nu / da |
| `pdfmake-loader.ts` | 38 | — | — | — | încarcă `vfs_fonts` (Roboto) | — |

Pentru comparație, raportul AVL-203 pentru client (`client.py`, Chrome): `@page { size: A4; margin: 18mm 17mm 18mm 17mm; }`, culori `#1d2433`, `#5b6475`, `#dfe3ea`, `#f5f7fa`, `#2f4b7c` și culorile de stare `#1f6f43`, `#8a5a00`, `#a12a2a`; fără subsol repetat și fără paginare.
