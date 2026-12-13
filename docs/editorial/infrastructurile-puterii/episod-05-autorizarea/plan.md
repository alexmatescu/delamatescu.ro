# Episodul 5 — Plan narativ

**Titlu:** Cine îi dă voie agentului să acționeze? De la autorizațiile imperiale la autonomia AI
**Întrebarea episodului:** Cine stabilește limitele puterii și cine răspunde pentru consecințe?
**Teza locală (după cercetare):** autorizarea nu e un obiect, ci un sistem: un semn, un document care îi fixează limita, oameni sau programe care îl verifică și o ordine politică care îl face recunoscut. Abuzurile istorice nu vin din lipsa regulilor, ci din cheile nerevocate, din cererile peste permis și din participanții compromiși. Regulile au venit de obicei după abuz și au trebuit refăcute. Pentru agenți, principiile există deja (privilegiu minim, domenii de acces, confirmare, jurnal, revocare). Delegarea execuției mută operația, nu răspunderea.
**Diferențiator:** autoritatea, securitatea, controlul și răspunderea. Nu organizarea rețelei (E1), nu costul (E2), nu transmiterea (E3), nu reprezentarea (E4).
**Slug propus:** `cine-ii-da-voie-agentului-sa-actioneze` (404 pe site la 2026-12-13; 0 apariții în `docs/registru-continut.json`).
**Deschidere:** documentară: placa Met 1993.256, descrisă după fișa muzeului, cu inscripția tradusă de muzeu în interiorul paragrafului. Diferă de E2 (citatul ca prim rând), E3 (data ca prim cuvânt, proces-verbal) și E4 (procedură dintr-o cronică). **Propunere aplicată, neaprobată de Alex** (STATUS §3, decizia 1).
**Metaforă dominantă:** cheia care deschide numai anumite uși (tăblița / tokenul). **Secundare:** corectura de la capăt care nu prinde ce s-a întâmplat pe drum (Blanc); drumul care trăiește mai mult decât regulile (fragmentarea).
**Cadrul Weaver:** numit o singură dată (S4), ca nivel al efectului, cu trimitere la E3/E4 și cu limita spusă: Weaver nu întreabă dacă expeditorul avea dreptul, dacă instrucțiunea venea de la el, cine răspunde.

Statusul planului: reconstituit la 2026-12-13 după `draft.md` v0.9.0 (scris 2026-12-12, sesiune întreruptă înainte de plan); realizat în `draft.md` v0.9.1.

---

## 1. Ce a schimbat cercetarea față de brief

| Ipoteză din brief / material rezervat | Ce arată dovezile | Adaptare |
|---|---|---|
| Scena: purtătorul unei paiza (reconstruită) | Există un obiect datat, cu fișă muzeală și imagine în domeniul public (Met 1993.256), plus un eseu al lui Atwood despre exact acest obiect. Inscripția nu numește purtătorul. | Deschidere documentară cu obiectul; purtătorul rămâne anonim. |
| „Nu inventa că orice paiza oferea acces identic” | Dang (prin Vér): trei feluri. Atwood: tăblița de mesager doar pe drumurile poștei; cea de rang, rechiziții de la oricine, cu decret cu sigiliu roșu care fixează gradul de putere. Cleaves (prin Vér): tăbliță + autorizație scrisă; Olbricht: tăblița nu era mereu necesară. | S1 întreagă despre accesul diferențiat și autorizarea în două straturi. |
| „Nici că autentifica criptografic” | Semnul era recunoscut numai în ordinea politică relevantă: tăblițele Phakpa doar în Yuan (Dang); Theodulus arestat la Niceea, cu placa de aur a lui Möngke (Rubrouck). | Exemplul Theodulus ilustrează limita teritorială a autorității; limita analogiei în S3. |
| Abuzurile de acces (MATRICE §B) | Silverstein (prin Vér): tăblițele vechi rămase în uz, rechizițiile, negustorii; Möngke 1251; Kublai, Ghazan repetă; Atwood: retragerea la schimbarea hanului, ignorată. Kolb: abuzurile romane, Hadrian la Maroneia (132). | S2: cheile nerevocate și traseul autorizat. |
| Grefierul și inspecțiile (Polo/Ramusio) | Pasaj din paranteză, la posturile alergătorilor. | S2 (control) și S10 (jurnalul), atribuit unei versiuni a textului. |
| Frauda Blanc ca „precedent pentru prompt injection” (MATRICE §G2) | Operatorul era mituit, nu păcălit; instrucțiunea venea pe un canal paralel (poșta). Corectura de la capăt nu oprea scurgerea. Juriul: fapte recunoscute, dar nu „act al funcției” → absolvire. Legea din 1837 vine după. | S5: analogie parțială spusă explicit; mai apropiat de „agent compromis” (OWASP LLM06). S8: lacuna de reglementare. **Propunere aplicată, neaprobată** (STATUS §3, decizia 1). |
| „Prompt injection, permisiuni excesive… OWASP/standarde primare” | OWASP LLM01 și LLM06 (2025), Greshake 2023, RFC 6750, MCP Authorization, NIST, documentația Anthropic. | S3, S5, S6, S10. |
| Lanțul răspunderii fără afirmații juridice universale | Moffatt v. Air Canada (2024): tribunalul respinge argumentul că un chatbot e entitate separată. O singură jurisdicție, informație, nu acțiune. | S8, cu limitele spuse în text. |
| Utilizare duală | Rubrouck: solul trimis cu Theodulus primește ordin de recunoaștere. Raportul Anthropic (sept. 2026): munca delegată modelelor, dar oamenii păstrează deciziile importante. | S7, scurt. |
| Fragmentarea și instituțiile | Atwood (glosar): patru regimuri după 1260; tăblițele Phakpa valabile doar în Yuan. Reformele administrative refăcute; ordinea politică nu. | S9, cu trimitere la E1 și la blog; declinul nu e monocauzal. |

## 2. Secțiunile

| # | Secțiune | Scenă / fapt central | Mecanism | Perspectivă umană | Dovezi-cheie | Limita istorică | Analogie contemporană | Limita analogiei | Legătură | Imagine |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Deschidere | Placa Met 1993.256 și inscripția | Autoritatea scrisă pe obiect, fără numele purtătorului | Purtătorul anonim; cel care trebuie să „respecte” | S-090, S-091 | Datare sec. XIII–XIV; un singur obiect | Tokenul la purtător (anunțat) | — | Întrebările episodului; E1 (mesajul care trece din stație în stație) | Imaginea documentară (Met, PD) |
| 1 | Tăblița nu dădea un singur drept | Tipuri, ranguri, gerfalcon, Theodulus | Acces diferențiat; semn + document; recunoaștere teritorială | Mesagerul, comandantul, negustorul, clericul; Vatatzes | S-002, S-006, S-091, S-092 | Polo atribuie diferit gerfalconul; Dang vs Polo despre durată; Rubrouck din auzite | Domenii de acces, autorizare în straturi | — (analogia în S3) | E1 (paiza „nu întotdeauna necesară”) | — |
| 2 | Cine avea voie să ceară caii | Abuzurile, Möngke 1251, Kolb/Hadrian, grefierul, scutirile | Restrângere; traseu autorizat; jurnal; privilegiul de a nu da | Localnicii rechiziționați, călătorii obișnuiți, comunitățile scutite | S-002, S-006, S-038, S-091 | Silverstein, Allsen, Morgan prin Vér; Ramusio | Cheile nerevocate | — | E2 (scutirile, cu altă întrebare) | — |
| 3 | O cheie care deschide numai anumite uși | Autentificare/autorizare, bearer token, scopes, least privilege | Funcția tokenului | Utilizatorul care delegă | S-093, S-094, S-095 | — | Trei corespondențe tăbliță ↔ token | Verificarea umană vs programatică; fără criptografie; purtătorul hotăra singur; agentul interpretează | — | Diagrama (rândul „autorizare”) |
| 4 | De la a propune la a face | Exemplul ipotetic al rezervării | Propunere vs acțiune | Cel care plătește, hotelul, banca | S-096, S-070, LAB-18 | — | Confirmarea umană | Un singur furnizor; Weaver nu acoperă autoritatea | LAB-18; E3/E4 (Weaver) | — |
| 5 | Mănușile cenușii de la Tours | Frauda Blanc | Canal paralel; corectura la capăt; frauda în procedura de corectare | Guibout, Lucas (mărturisirea), operatorul de la Saint-Michel | S-057, S-060, S-097, S-098, S-096, S-099 | Du Camp, sursă unică detaliată | Injecția indirectă; agentul compromis | Complice, nu păcălit (spus în text) | E3 (trimitere, fără reluarea argumentului) | — |
| 6 | Când eroarea devine faptă | Scenariul OWASP cu e-mailul | Instrucțiune străină + permisiune de prisos | Titularul căsuței | S-099 | — | Excessive agency | Scenariu ilustrativ | E4 (cele patru verigi, trimitere) | — |
| 7 | Aceeași autorizație, două misiuni | Solul-spion; raportul Anthropic | Utilizare duală | Țintele; operatorii care aleg | S-092, S-091, S-100, LAB-14 | Mărturie de mâna a doua | Delegarea muncii ofensive | Raportul e al furnizorului | LAB-14 | — |
| 8 | Lanțul răspunderii | Cele șase distincții; procesul din 1837; legea; Moffatt | Lacuna de reglementare; regula după abuz | Juriul, ministrul, clientul Air Canada | S-057, S-060, S-101 | Sursă unică pentru proces | Argumentul „nu noi, ci programul” | O jurisdicție, sumă mică, informație nu acțiune | — | — |
| 9 | Când drumul trăiește mai mult decât regulile | Fragmentarea semnului de autoritate | Administrativ vs politic | — | S-091 (glosar), S-002 | Declinul nu e monocauzal | Infrastructură care supraviețuiește instituției | — (fără analogie explicită) | E1; blogul Ep. 3 | — |
| 10 | Cum se recunoaște administrarea responsabilă | Practicile convergente | Privilegiu minim, complete mediation, separare, confirmare, jurnal, revocare | Cine răspunde | S-094, S-097, S-099, S-096, S-002, S-091, S-012 | — | Grefierul ↔ jurnalul; retragerea tăblițelor ↔ revocarea | Scară; verificare programatică | E1 (Suetonius, altă întrebare) | Diagrama (verificare → autorizare → acțiune → audit) |
| 11 | Curierul și cheia | Curierul din E1 cu tăblița cu gerfalcon | Puterea „mare și îngustă” vs agentul care interpretează și execută | — | S-006 | — | Agentul cu token | Agentul face ce curierul nu făcea | Întrebarea seriei; finalul seriei | Coperta |

## 3. Perspectiva umană (X.E)

| Întrebare | Răspuns din material |
|---|---|
| Ce limită umană încearcă infrastructura să depășească? | Imposibilitatea conducătorului de a fi prezent: semnul îl înlocuiește la poarta stației. La agenți: timpul și atenția utilizatorului. |
| Ce se transferă către sistem? | Verificarea dreptului (de la cel care emite la cel care inspectează semnul); la agenți, execuția operației. |
| Ce devine invizibil pentru beneficiar? | Cine plătește rechizițiile (E2); la agenți, permisiunile efectiv acordate și instrucțiunile din conținutul citit. |
| Ce oportunități apar? | Mobilitate autorizată pe distanțe mari; delegarea sarcinilor repetitive. |
| Ce costuri se mută? | Asupra localnicilor rechiziționați și a celor fără scutire; asupra terților afectați de acțiunea unui agent. |
| Ce dependențe noi apar? | De ordinea politică care face semnul recognoscibil; de corectitudinea tokenurilor, a domeniilor și a revocării. |
| Ce se întâmplă când infrastructura nu mai funcționează? | Semnele vechi circulă fără control (abuzurile din 1251); semnul nu mai e recunoscut (Theodulus; fragmentarea). |
| Ce competențe trebuie să păstreze utilizatorul? | Să știe ce a permis și să poată revoca; insuficient documentat istoric (nu are corespondent pentru purtătorii de tăblițe). |
| Cine controlează infrastructura? | Emitenții (marele han, prinții; la Roma, guvernatorii și împăratul); la agenți, furnizorii, operatorii și utilizatorii, în proporții diferite. |
| Cine poate verifica și contesta? | Istoric: plângerile localnicilor (Kolb), juriul din 1837; pentru mongoli, insuficient documentat în sursele consultate. Astăzi: jurnalele, auditul, instanțele (Moffatt, o jurisdicție). |

## 4. Ce nu se reia (MATRICE §C, §E, §G, §G2, §I, §J)

- Din E1: segmentarea, vitezele, Herodot/Xenofon, funcțiile Yam, cronologia fragmentării (doar trimitere). Suetonius e reluat cu altă întrebare (răspunderea).
- Din E2: costul, cotele, *kupčir*, Skaptopara; Kolb e reluat cu alt pasaj (Maroneia, diploma).
- Din E3: aparatul Chappe; argumentul „operatorii nu înțeleg niciun semn” (trimitere); MCP *Transports*; Cemri fig. 3.
- Din E4: Tabula Rasa, AmbigDocs, Kent, khipu, Hollerith; formula „unde s-a rupt firul” (reformulată în v0.9.1); definiția nivelului efectului cu formula „comportamentul dorit” (reformulată).

## 5. Material scos sau neintegrat

- Statisticile poștei Yuan după Atwood (1.400 de stații, 44.293 de cai etc.): aparțin E1/E2, nefolosite. IN-E5-01.
- Restituirea plăcii de aur la Möngke și moartea solului (Rubrouck): IN-E5-02.
- Contradicția Dang (tăblița cu șoim până în 1270) / Polo (gerfalcon în anii 1280–1290): IN-E5-03.
- Clasificatoarele Anthropic pentru injecție și spectrul autonomiei din raportul din septembrie 2026: IN-E5-04.
- Votul din 14 martie 1837 (112–37) și data legii (2 mai 1837): IN-E5-05.
- Theodulus și scrisorile „din cer”: autorizare emisă pe baza unei identități false (IN-E5-06).
