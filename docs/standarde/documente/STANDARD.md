---
document_id: "STD-DOC"
title: "Standard pentru documentele Ichnometria și AI Visibility Lab"
version: "0.4.0"
status: "Aprobat"
author: "Alex Matescu"
prepared_with: "Claude Code"
language: "ro-RO"
date_created: "2026-12-20"
date_modified: "2026-12-22"
supersedes: "Propunerea de lucru v0.1 din 20 decembrie 2026 (SRC-01)"
plan: "PLAN-STANDARD-DOCUMENTE.md, pasul E0.3"
related:
  - "INVENTAR-IESIRI.md (E0.1)"
  - "INVENTAR-VERSIUNI.md (E0.2)"
  - "docs/drafts/Ichnometria-AVL-machete.pdf (SRC-02)"
---

# Standard pentru documentele Ichnometria și AI Visibility Lab

Versiunea 0.3.0 · 21 decembrie 2026 · Aprobat de Alex Matescu

Standardul se citește împreună cu machetele (SRC-02). În machete, prețurile, termenele, numerele de documente și observațiile din exemplele comerciale sunt fictive. Macheta contractuală arată doar așezarea în pagină.

## Ce s-a schimbat față de v0.1

| Unde | Schimbarea | Motivul |
|---|---|---|
| §1 | Rândul nou pentru documentele juridice (LEGAL-*); precizarea despre seriile `ICH-*`. | Inventarul E0.1 (familia F-JUR); C-05 |
| §2.2 | Fonturile se aplică numai documentelor; paleta Ichnometria din v0.1 devine obligatorie; valorile vizuale se citesc din `tokens.json`. | D-01, D-02, D-06 |
| §4 | Seriile reale de numerotare înlocuiesc exemplul `ICH-RAP`. Referința rapoartelor e definită (Q-04). | C-04, C-05, Q-04 |
| §5 (nou) | Regula celor trei feluri de valori: curentă, folosită, implementată. Se aplică versiunii, statutului și datelor. | D-04, C-19, C-20 |
| §6 (nou) | Sursele unice. | D-04, D-05 |
| §8 | Testul de dinamism adăugat la testele de acceptare. | D-04 |
| fost §5–§6 din v0.1 | Planul de implementare și promptul au trecut în `PLAN-STANDARD-DOCUMENTE.md`. | Planul ține pașii, standardul ține regulile. |

## 1. Cine emite documentul

Decizia se ia după scop și destinatar. Locul în care rulează generatorul este o informație tehnică.

| Situație | Identitate principală | Referință secundară |
| --- | --- | --- |
| Invitație, ghid de portal, chestionar, confirmare | Ichnometria | Contactul potrivit pentru ajutor |
| Ofertă, contract, anexă, document administrativ | Ichnometria, cu datele emitentului din `src/content/company.ts` | Documentele asociate, cu numărul fiecăruia |
| Document juridic (LEGAL-*): termeni, politici, informări, acorduri | Ichnometria, cu datele emitentului din `src/content/company.ts` | Identificatorul și versiunea din registrul LEGAL |
| Fișă a entității completată pentru un client, audit, strategie, monitorizare | Ichnometria | Documentele AVL folosite efectiv, cu versiunea și statutul **de la momentul folosirii** (§5) |
| Standard, protocol, articol, experiment sau studiu public al laboratorului | AI Visibility Lab | Autor, surse și legături către documentele asociate |
| Șablon descărcabil | Marca sub care este publicat | Sursa metodologică, dacă există |
| Dovezi brute, CSV, JSON, capturi și alte date pentru prelucrare | Identificare în indexul sau în README-ul pachetului | Se păstrează originalul și schema existentă |

**Ichnometria nu are documente metodologice proprii.** Metoda există o singură dată, în documentele AVL (`AGENTS.md` din ichnometria.ro, regula „Methodology documentation”). Seriile `ICH-*` din §4 identifică **documente emise** (oferte, contracte, informări, rapoarte), nu documente metodologice. Un raport Ichnometria aplică metoda AVL și o citează; nu o redefinește.

**Exemplu de decizie.** AVL-205 descrie metoda pentru fișa entității. O fișă completată de Ichnometria are propria referință de proiect. Dacă a fost întocmită după AVL-205 0.3.0, fișa păstrează această versiune și statutul ei de atunci („Draft pentru revizuire”), chiar dacă AVL-205 avansează ulterior.

## 2. Ce vede cititorul

### 2.1 Zonele documentului

| Zonă | Conținut | Reguli de afișare |
| --- | --- | --- |
| Antet | Marca în stânga, tipul documentului în dreapta | O singură identitate principală. Pe paginile următoare se poate folosi un titlu scurt. |
| Prima pagină | Titlu, scop și datele de care cititorul are nevoie pentru decizie | Client și proiect numai când sunt relevante. Data emiterii, perioada analizată și data expirării au denumiri proprii. |
| Corp | Rezumat, conținut specific și, când e cazul, următoarea acțiune | Raportul separă ce s-a observat, ce s-a măsurat și cum se interpretează. Contractul păstrează structura și textul aprobate. |
| Subsol | Domeniu, referință scurtă, revizie sau versiune, distribuție, pagină / total | Se repetă pe fiecare pagină tipărită. La documente scurte se pot omite câmpurile fără utilitate. |
| Final | Contact, surse, metodologie, istoric sau semnături | Se alege doar blocul relevant pentru familie. |

### 2.2 Specificația vizuală

Valorile de mai jos sunt cele aprobate. Sursa lor tehnică unică este `docs/standarde/documente/tokens.json` (E2.1): generatoarele citesc valorile de acolo și nu le scriu direct în cod.

- **Pagina.** A4, alb, margini laterale de 18 mm. Circa 27 mm sus și 24 mm jos, rezervați pentru antet și subsol. Pentru tabele late, orientare orizontală, cu lățimile recalculate.
- **Fonturile (D-01, D-06).** Lora pentru titlul principal, de 23–25 pt. DM Sans pentru secțiuni (13–14 pt), text (11 pt) și subsol (9 pt). Aceleași fonturi în ambele mărci. Se încorporează fonturi care acoperă ĂÂÎȘȚ și ăâîșț; textul rămâne selectabil. **Fonturile se aplică numai documentelor** (PDF, e-mail, DOCX, XLSX, prezentări). Site-urile își păstrează fonturile.
- **Paleta (D-02).**

  | Rol | Ichnometria | AI Visibility Lab |
  |---|---|---|
  | Culoarea mărcii | `#0F3D32` | `#2F4B7C` |
  | Accent | `#946C2A` (ocru) | — |
  | Text | `#212C2A` | `#212C2A` |
  | Text secundar | `#50605C` | `#50605C` |
  | Separatoare | `#D9DFDA` | `#D9DFDA` |

  | Fundalul blocurilor evidențiate și al capului de tabel | `#F2F5EF` | `#F2F5EF` |
  | Starea negativă („lipsește”, o problemă), în grafice și marcaje (D-15) | `#9B2C1F` | `#9B2C1F` |

  Valorile măsurate în machete (E2.2, v0.3.0): blocul evidențiat are bara laterală de 2 pt în culoarea mărcii și textul la 16 pt de marginea lui; separatoarele au 0,65 pt; linia de sub antet are 1,1 pt, în culoarea mărcii. Distanțele verticale dintre titlu, introducere, blocuri și rânduri sunt în `tokens.json` (`rhythm`), măsurate pe pagina ofertei din SRC-02, folosită ca referință: machetele nu au aceleași distanțe pe toate paginile. Corpul de text rămâne de 11 pt, valoarea aprobată; machetele folosesc 10,7–10,8 pt.
- **Identitatea vizuală.** Ichnometria folosește monograma și denumirea, ca în machete. AI Visibility Lab folosește denumirea.
- **Tabele și blocuri.** Capul de tabel se repetă pe fiecare pagină. Titlul rămâne lângă primul paragraf. Blocul de semnături nu se rupe între pagini.
- **Accesibilitate.** Statutul se comunică și prin cuvinte, nu numai prin culoare. Documentul se citește și în tonuri de gri.
- **Accentul și ligaturile (D-10).** (a) Accentul ocru `#946C2A` se folosește numai pe alb: contrastul lui e 4,73:1 pe alb și 4,30:1 pe fundalul blocurilor, sub pragul de 4,5:1 pentru text. Machetele îl folosesc deja numai pe alb. (b) Documentele nu folosesc ligaturi tipografice („fi”, „fl”), pentru ca textul copiat și căutarea să găsească cuvintele întregi.

## 3. Ce se schimbă în funcție de format

- **E-mail de invitație.** Subiect clar, salut, motiv, un singur buton către portal, ajutor și semnătura potrivită. Termenul de expirare, dacă există, se citește din sistem. Linkul individual apare doar în invitație. Ghidul reutilizabil poate apărea în portal sau ca atașament. Semnătura nu se dublează între șablon și aplicația de e-mail.
- **Portal și web.** Se afișează titlul, proiectul, data, starea, versiunea disponibilă și acțiunea principală. Documentele publice folosesc legătura canonică. La tipărire se aplică regulile A4.
- **DOCX și Google Docs.** Câte un model pentru fiecare marcă, cu stiluri de paragraf și câmpuri de paginare. La dosare, secțiunile au antete și subsoluri proprii, cu numerotare continuă. Se verifică și exportul PDF.
- **XLSX și Google Sheets.** Prima foaie explică scopul, versiunea, instrucțiunile și exemplul. Foile de date păstrează filtrele, rândurile înghețate și antetele de coloană. Paginarea se face prin subsolul de imprimare. Un șablon public se distribuie fără date de client.
- **Prezentări.** Un model de diapozitiv pe marcă, cu titlu scurt, proiect sau referință, surse acolo unde apar date și număr de diapozitiv.
- **E-mailuri de autentificare (Cloud Auth).** Aspectul îl dă platforma. Se verifică textul, semnătura și marca.
- **Documente provenite de la terți.** Originalele se păstrează. Informația de identificare se poate adăuga în portal sau într-o pagină de însoțire.

## 4. Identificatori și versiuni

### 4.1 Câmpurile

1. **Referința documentului** rămâne stabilă pentru aceeași instanță. Se păstrează seriile existente (§4.2). Un ID de client, un ID de entitate și un ID de proiect descriu obiecte distincte.
2. **Revizia documentului** identifică varianta emisă. La o ofertă revizuită se păstrează legătura cu varianta precedentă și regula de numerotare deja aplicată în sistem.
3. **Versiunea șablonului** identifică modelul de prezentare. Se păstrează intern, în registrul tipurilor de documente. Modelul juridic aprobat are propriul identificator și propria versiune, în registrul LEGAL.
4. **Versiunea metodologiei** se fixează la măsurare și se păstrează ca dată (§5, R-02). Pagina publică poate evolua între măsurare și emiterea raportului.
5. **Punctul de măsurare** T0, F1 sau Fn indică momentul în seria de observații. O corecție a raportului T0 rămâne o revizie a raportului T0.
6. **Statutul și distribuția** sunt câmpuri distincte. Un draft poate fi public. Un raport final poate avea distribuție limitată la client. Eticheta din subsol descrie publicul; portalul aplică permisiunile.

Într-un dosar compus, fiecare secțiune își declară referința și documentul asociat. Numerotarea paginilor aparține dosarului exportat. La un export individual nou se recalculează paginarea. Fișierele emise și semnate se păstrează exact în forma lor originală.

### 4.2 Seriile existente

| Document | Referința | Sursa | Observații |
|---|---|---|---|
| Ofertă | `ICH-OF-AAAA-NNN` | baza de date, `reserve_offer_number`, atribuită o dată, chiar înainte de emitere | Un draft nu are număr. Clienții de test: `ICH-OF-TAAAA-NNN`. |
| Contract | `ICH-C-AAAA-NNN` (același număr ca oferta) | idem | Devine și codul proiectului după confirmare. |
| Anexă | numărul contractului + `A1`, `A2`… | modelele din LEGAL-010 | Subsolul anexei: `ICH-C-AAAA-NNN · A1`. |
| Informarea DPN | `ICH-DPN-AAAA-NNNN` | `src/lib/privacy.server.ts` | — |
| Document juridic | `LEGAL-NNN` + versiunea (`v2.3`) | `src/content/legal/registry.ts` | — |
| Document metodologic | `AVL-NNN` + versiunea | frontmatter-ul documentului AVL | — |
| Raport dintr-un proiect complet | `ICH-C-AAAA-NNN · <punct>` (de exemplu `ICH-C-2026-001 · T0`) | codul proiectului + punctul de măsurare | Decizia Q-04: fără serie nouă. Revizia se adaugă după punct (`rev. 02`). |
| Raport dintr-o comandă de audit tehnic | `Comanda <primele 8 caractere ale ID-ului comenzii>` | `technical_audit_orders` | Decizia Q-04: comenzile nu au o referință lizibilă; se folosește forma scurtă a ID-ului existent. Se poate înlocui cu o serie dacă apare nevoia, prin decizie nouă. |
| Factură | seria fiscală reală | în afara site-ului (O-A9) | Numărul se tastează exact ca pe factura reală. |

### 4.3 Exemplu de date pentru un raport fictiv

```json
{
  "brand": "ichnometria",
  "kind": "report",
  "title": "Raport de vizibilitate",
  "document_id": "ICH-C-DEMO-001 · T0",
  "revision": "01",
  "template": { "id": "report", "version": "<din registrul tipurilor de documente>" },
  "status": "draft",
  "distribution": "client",
  "project_id": "ICH-C-DEMO-001",
  "measurement_point": "T0",
  "method_refs": [{ "document_id": "AVL-200", "version": "<înghețată la măsurare>", "status": "<înghețat la măsurare>" }],
  "language": "ro-RO"
}
```

Valorile dintre `<…>` nu se scriu niciodată de mână: se completează din sursele din §6, după regula din §5. Pentru un ghid reutilizabil ajung marca, titlul, tipul, versiunea, limba și publicul. Pentru o ofertă se adaugă emitentul, beneficiarul, data emiterii, valabilitatea și datele comerciale din sursa autorizată. Pentru o anexă se cere referința contractului și numărul anexei.

## 5. Valori curente, folosite și implementate

Orice versiune, statut sau dată a unui document care apare într-un alt document, într-o pagină sau în cod este de unul dintre cele trei feluri:

| Fel | Întrebarea la care răspunde | Regula |
|---|---|---|
| **R-01 — curentă** | Ce versiune, ce statut, ce dată are documentul azi? | Se citește din sursa unică (§6). **Nu se scrie nicăieri de mână**, nici în cod, nici în text, nici în teste. O actualizare a sursei se vede peste tot la următorul build sau la următoarea sincronizare. |
| **R-02 — folosită** | Ce versiune a stat la baza unui fapt deja petrecut? | Se îngheață **ca dată**: în fișierul emis, în baza de date (pe înregistrare), în planul de măsurare sau într-o dependență fixată. Nu se actualizează la regenerare. În text se marchează explicit („la publicarea articolului”, „din versiunea…”, „în vigoare la data măsurării”). |
| **R-03 — implementată** | Ce versiune a unui document știe să aplice un instrument? | Se declară în instrument și **se verifică automat** față de sursă. Dacă sursa a avansat, instrumentul nu produce documentul până nu e adus la zi. |

Consecințe:

1. **Un document nou primește valorile curente; un document emis își păstrează valorile folosite.** Un raport regenerat după o actualizare a metodologiei citează tot versiunea cu care s-a făcut măsurarea.
2. **Versiunea șablonului AVL după care s-a întocmit o fișă e o valoare R-02 pe înregistrare.** Se salvează la crearea versiunii fișei și se afișează de acolo (C-20).
3. **Testele nu copiază valori curente.** Un test care verifică o versiune o citește din sursă sau folosește date fictive.
4. **Numele fișierelor nu sunt surse de versiune.** Fișierele AVL își păstrează numele (C-10); versiunea se citește din document.

## 6. Surse unice

| Informație | Sursa unică | Cine o citește |
|---|---|---|
| Metadatele documentelor AVL (id, titlu, versiune, statut, date, canonical, dependențe) | frontmatter-ul fiecărui `.md` din `src/content/lab/AVL/` (delamatescu.ro) | paginile `/lab/metodologie/*`, indexul Lab, registrul de conținut, manifestul public, skill-urile, Ichnometria (prin manifest) |
| Manifestul public AVL | generat la build din frontmatter | Ichnometria, instrumentul AVL-203, consumatori externi |
| Standardul vizual (fonturi, paletă, margini, mărimi) | `docs/standarde/documente/tokens.json` + fonturile, cu versiune proprie (delamatescu.ro) | cadrul HTML (Chrome) și cadrul pdfmake |
| Documentele juridice | `src/content/legal/registry.ts` (ichnometria.ro) | generatoarele PDF, paginile juridice, portalul, e-mailurile |
| Datele societății | `src/content/company.ts` (ichnometria.ro) | antete, subsoluri, blocuri de identificare, JSON-LD |
| Numerele ofertelor și contractelor | baza de date Ichnometria | dosarul ofertă–contract–anexă |
| Tipurile de documente Ichnometria (titlu, versiunea șablonului, distribuția implicită) | registrul tipurilor de documente (nou, E3.3) | `DocumentMeta` |

Ichnometria nu citește direct fișierele din delamatescu.ro. Un script de sincronizare aduce manifestul AVL și standardul vizual în fișiere generate, cu sumă de control, care nu se editează de mână. O verificare eșuează dacă fișierele generate au rămas în urma sursei.

## 7. Implementarea

Pașii, verificările și criteriile de succes sunt în `PLAN-STANDARD-DOCUMENTE.md`. Standardul nu le repetă.

## 8. Teste de acceptare

- [ ] Un document de o pagină și unul de zece pagini au antet, subsol și paginare fără suprapuneri. Funcționează și cu titlu lung, nume lung de firmă, URL lung și tabel pe două pagini.
- [ ] Pe pagina ofertei apare numărul ofertei, pe contract numărul contractului, pe anexă contractul și numărul anexei.
- [ ] Pentru documentele emise, valorile din portal, din PDF și din e-mail coincid. Exportul final semnalează câmpurile obligatorii lipsă și blochează textele demonstrative și substituenții necompletați.
- [ ] Un export repetat din arhivă livrează fișierul inițial, chiar dacă șablonul a fost actualizat.
- [ ] Raportul pentru client are referințele metodologice corecte. Exportul public e verificat și în metadate, linkuri, numele fișierului și eventualele foi ascunse.
- [ ] Documentele generate cu diacritice se pot căuta și copia corect. Mesajele se pot citi pe mobil și fără imagini.
- [ ] **Testul de dinamism (§5).** Versiunea unui document AVL schimbată numai în frontmatter apare actualizată în fiecare loc R-01 din ambele proiecte, fără altă editare. Un document emis înainte păstrează versiunea veche. Instrumentul afectat refuză să genereze până e adus la zi.
- [ ] Verificările folosesc date fictive, fără e-mailuri reale și fără modificări în documentele semnate.

## 9. Istoricul versiunilor

| Versiune | Data | Statut | Modificări |
|---|---|---|---|
| 0.1 | 20 decembrie 2026 | Propunere de lucru | Prima propunere (SRC-01), cu machetele (SRC-02). |
| 0.2.0 | 21 decembrie 2026 | Aprobat | Corectat după codul ambelor proiecte și după deciziile D-01…D-07: documentele juridice în §1; precizarea despre seriile `ICH-*`; fonturile numai pentru documente; paleta obligatorie; seriile reale și referința rapoartelor (Q-04) în §4; regula valorilor curente, folosite și implementate (§5); sursele unice (§6); testul de dinamism (§8). Planul de implementare mutat în `PLAN-STANDARD-DOCUMENTE.md`. |
| 0.3.0 | 21 decembrie 2026 | Aprobat | §2.2: fundalul blocurilor evidențiate și al capului de tabel, bara laterală, grosimea separatoarelor și a liniei de antet, ritmul vertical în `tokens.json`, toate măsurate în SRC-02 (E2.2); regulile despre accent și ligaturi; aceleași distanțe verticale pe toate documentele, după pagina ofertei (D-10). |
| 0.4.0 | 22 decembrie 2026 | Aprobat | §2.2: culoarea stării negative `#9B2C1F` (cea folosită deja pe ichnometria.ro), pentru grafice și marcaje de stare, mereu alături de cuvânt (D-15). Tokens 1.2.0. |
