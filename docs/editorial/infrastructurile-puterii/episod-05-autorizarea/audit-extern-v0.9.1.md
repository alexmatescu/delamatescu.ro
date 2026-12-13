# Evaluare independentă — Infrastructurile puterii, episodul 5

Data: 13 decembrie 2026.

Titlu: „Cine îi dă voie agentului să acționeze? De la autorizațiile imperiale la autonomia AI”.

Bază: draft v0.9.1 din repository-ul `alexmatescu/delamatescu.ro`, la commit `6c4a6dcd15c20d5eeb62a14abd8d1286ba5276d0`. Blobul draftului verificat: `986a30604cb0b9d469ff8b73f2ad70a2bb7e347e`.

Dosar: `docs/editorial/infrastructurile-puterii/episod-05-autorizarea/`.

## Verdict

**NEEDS_REVISION — intervenții locale înainte de aprobarea editorială.**

Episodul își îndeplinește rolul de încheiere. Deschiderea cu un obiect verificabil, distincția dintre permisiune și capacitate, cazul Blanc și revenirea finală la curier susțin aceeași întrebare. Problemele sunt de precizie și de întindere a concluziilor; nu justifică reluarea integrală a cercetării sau schimbarea structurii.

Respect deciziile autorului consemnate în STATUS: se păstrează deschiderea cu paiza, unghiul Blanc și lungimea actuală, raportată de QA la 4.045 de cuvinte. Nu recomand aplicarea automată a tăieturilor T1–T9.

Au fost citite draftul, registrul afirmațiilor, QA și STATUS. Au fost confruntate cu surse externe afirmațiile centrale despre obiect, autorizare, frauda Blanc, măsurile OWASP, raportul Anthropic, Theodulus și cazul Air Canada. Evaluarea nu reprezintă reverificarea independentă integrală a celor 76 de rânduri raportate în registru. Niciun fișier din repository nu a fost modificat.

## Ce merită păstrat

- **Paiza concretă.** Fișa Met confirmă materialul, inscripția în relief pe ambele fețe și inversarea pe verso. Scena documentară are o bază reală.
- **Caracterul limitat al analogiilor.** Textul evită echivalarea paiza cu un mecanism criptografic și numirea fraudei Blanc drept prima injecție de prompt.
- **Cazul Blanc.** Du Camp susține mecanismul descris, plățile și numărul semnalelor. Sursa unică pentru detaliile ample este declarată; nu trebuie prezentată drept coroborare independentă multiplă.
- **Exemplul OWASP.** Scenariul cu e-mailul este corect identificat ca ilustrativ, nu incident documentat.
- **Raportul Anthropic.** Sursa consultată susține delegarea unor operații și păstrarea unor decizii importante la oameni. Atribuirea către furnizor trebuie menținută.
- **Air Canada.** Rezumatul §27 corespunde deciziei consultate, iar delimitarea dintre un chatbot informativ și un agent care execută este binevenită.
- **Finalul circular.** Revenirea la curier leagă seria fără să fie nevoie de un rezumat separat al fiecărui episod.

## Observații și corecții

### A1. Token valid și acțiune permisă sunt verificări distincte

**P1 — tehnic/conceptual. S3, în jurul C-E5-035–038.**

Pasajul „Un token e verificat de un program, care îl acceptă dacă e valid și îl respinge dacă nu e” simplifică prea mult tocmai tema episodului. Un token valid poate avea drepturi insuficiente pentru operația cerută. RFC 6750 §3.1 prevede explicit situația `insufficient_scope`, iar MCP distinge validarea tokenului de suficiența domeniilor de acces pentru operație.

Reformulare:

> Serviciul verifică tokenul și apoi dacă drepturile asociate lui permit operația cerută. Un token valid nu deschide orice ușă: cererea poate depăși domeniul de acces sau alte limite aplicate de serviciu.

Restrânge și descrierea mecanismului MCP la autorizarea pentru transporturile HTTP. Specificația spune explicit că autorizarea este opțională, iar transportul STDIO folosește un alt mod de obținere a credențialelor.

Surse: [RFC 6750 §3.1](https://www.rfc-editor.org/rfc/rfc6750.txt); [MCP Authorization, versiunea citată](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization).

### A2. Mandatul utilizatorului trebuie legat de operația concretă

**P1 — completarea argumentului central. S4 și S10, C-E5-039, 062, 072.**

Textul explică tokenurile și confirmarea umană, dar legătura dintre dreptul tehnic de acces și limitele cererii utilizatorului rămâne implicită. În exemplul hotelului, dreptul de a face rezervări nu stabilește singur hotelul acceptabil, perioada, bugetul sau condițiile anulării. Aceasta este o distincție editorială necesară, nu o cerință atribuită automat unui standard.

Adăugare scurtă, marcată ca parte a exemplului ipotetic:

> Accesul la cont nu stabilește și limitele mandatului. În exemplul nostru, acestea ar trebui să includă perioada, bugetul și condițiile acceptabile ale rezervării. Dacă se cere confirmarea omului, ea trebuie să privească rezervarea concretă care urmează să fie executată.

Astfel, autorizarea devine mai mult decât posesia cheii sau un clic generic pe „da”. Nu este necesară transformarea secțiunii într-un ghid de implementare.

### A3. Concluzia din cazul Theodulus este prea categorică

**P2 — interpretarea sursei. S1, C-E5-020–022.**

„Placa de aur nu folosea la nimic acolo unde Möngke nu poruncea” depășește demonstrația episodului. Rubrouck descrie lipsa scrisorilor papale, arestarea lui Theodulus și trimiterea plăcii înapoi hanului. Nu rezultă că orice semn mongol era lipsit de orice valoare diplomatică dincolo de jurisdicția hanului. În plus, placa era a solului mongol; verificarea scrisorilor îl privea pe Theodulus.

Reformulare:

> În această relatare, placa dată solului mongol nu a înlocuit scrisorile pe care Vatatzes le cerea lui Theodulus. Un semn de autoritate nu dovedea automat toate calitățile invocate de cei care călătoreau împreună.

Ideea despre limitele recunoașterii poate rămâne, ca interpretare prudentă. Sursa a fost verificată în traducerea Rockhill publicată de University of Washington, care include și confruntări cu traducerea Jackson: [relatarea lui Rubrouck, pasajul Theodulus](https://depts.washington.edu/silkroad/texts/rubruck.html).

### A4. Propagarea și momentul diagnosticului nu sunt inevitabile

**P2 — generalizare nesusținută. Final S5 și S6, C-E5-048–049, 057.**

„Un singur punct străin ajunge pentru ca semnalul să meargă până la capăt” este prea general pentru sistemele AI. Depinde de drepturile componentei și de controalele ulterioare. „Diagnosticul vine de cele mai multe ori prea târziu” introduce o frecvență care nu este susținută de datele citate.

Reformulări:

> Cazul Tours arată ce se poate întâmpla când un participant compromis introduce un semnal pe care stațiile următoare îl retransmit, iar corectura intervine după ce informația a fost deja citită.

> Dacă verificarea începe abia după executare, ea poate veni prea târziu pentru prevenirea efectului. Limitele acțiunii trebuie stabilite și aplicate înaintea execuției.

Păstrează diferența dintre diagnostic ulterior, prevenție și limitarea efectelor. Nu reintroduce în E5 formularea absolută din E4 despre imposibilitatea identificării cauzei.

### A5. Măsurile din exemplul OWASP nu trebuie citite ca un flux contradictoriu

**P2 — precizie de prezentare. S6, C-E5-056.**

Sursa prezintă reducerea funcționalității, accesul doar pentru citire și verificarea/trimiterea manuală ca opțiuni combinabile în funcție de arhitectură. Enumerarea actuală poate lăsa impresia că același instrument care poate doar citi produce și trimite mesaje după confirmare.

Reformulare:

> Pentru un asistent care doar rezumă mesajele, OWASP propune limitarea instrumentului și a accesului la citire. Dacă aplicația oferă și redactarea de mesaje, o altă măsură este verificarea lor și trimiterea manuală de către utilizator.

Sursă: [OWASP LLM06:2025, Example Attack Scenarios](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/). Păstrează diferența dintre funcție disponibilă, permisiune și autonomie.

### A6. Finalul nu trebuie să scoată curierul din lanțul răspunderii

**P1 — coerență internă. S11, C-E5-074 și legătura cu C-E5-031.**

Formularea despre capetele rețelei, „unde stăteau cei care puteau fi trași la răspundere”, poate sugera că executantul nu răspundea. S2 descrie însă inspecții și pedepse pentru curieri. De asemenea, contrastul curier–agent trebuie restrâns la funcția de transport analizată, fără concluzii universale despre orice mesager istoric.

Reformulare:

> În funcția de transport urmărită aici, curierul nu stabilea conținutul depeșei sau decizia luată pe baza ei. El putea răspunde pentru îndeplinirea misiunii; emitentul și destinatarul aveau alte roluri și alte responsabilități.

Continuarea despre agent poate spune că sistemul combină, în funcție de configurație, operații de recuperare, interpretare și execuție. Nu orice agent primește toate aceste puteri doar prin existența unui token.

### A7. Limitează formulările juridice la ceea ce susține exemplul

**P2 — calibrare, nu schimbarea concluziei. S8, C-E5-064 și nota 18.**

Pentru Blanc, „nu se potrivea cu nicio infracțiune scrisă” este mai larg decât constatarea despre articolele 177 și 179. Atribuie interpretarea lui Du Camp și formulează în raport cu dispozițiile discutate în proces.

Propunere:

> În relatarea lui Du Camp, acest răspuns al juriului a făcut ca faptele să nu intre sub dispozițiile penale invocate în proces.

În cazul Air Canada, corpul articolului este deja prudent. Nota „nu are valoare de precedent în afara jurisdicției sale” introduce o afirmație despre efectele precedentei mai largă decât necesarul articolului. Înlocuiește cu „Decizie citată ilustrativ; nu stabilește o regulă universală privind agenții AI”. Dacă se dorește o precizare juridică despre caracterul obligatoriu ori persuasiv, ea necesită sursă distinctă.

Decizia oficială nu a putut fi deschisă direct în acest audit; a fost citită o [copie a textului deciziei](https://longangz.com/ai/case-documents/canada-moffatt-air-canada/source-1.pdf), identificată prin numărul cauzei, data și autorul deciziei. §24–32 susțin rezumatul. Această limită de acces trebuie păstrată în raport, fără a declara sursa oficială inexistentă.

### A8. QA și STATUS trebuie sincronizate cu deciziile și auditul

**P2 — documentație.**

QA §0 spune că lungimea este acceptată de Alex, dar tabelul §1 păstrează `NEEDS_REVISION (decizie a autorului)` la lungime. Acesta trebuie actualizat la o formulă precum „acceptată prin decizia autorului”. STATUS spune că E5 a fost comis, dar tabelul fișierelor îl etichetează încă „necomis”. Accesul la draft prin commitul fixat confirmă că eticheta este depășită.

După introducerea acestui raport în proiect, actualizează și „audit extern: nu a avut loc”. Păstrează distincte QA intern, audit extern, aprobarea textului și publicarea. Nu modifica intrările istorice ale jurnalului pentru a ascunde stări anterioare.

## Îmbunătățiri opționale de ritm

Lungimea aprobată nu este un defect de rezolvat. Densitatea poate fi totuși redusă local: treptele tăblițelor și mecanismul Blanc au multe nume și detalii apropiate. Dacă este nevoie, mută câteva detalii secundare în note, fără eliminarea scenelor.

O propoziție care explică rolul celor trei exemple ar ajuta orientarea: paiza arată recunoașterea și limitele mandatului; Blanc arată compromiterea unui participant; exemplul e-mailului arată efectul unei permisiuni excesive. Nu este necesar un rezumat îngroșat înaintea deschiderii.

## Surse confruntate și limite

- [Met, obiectul 1993.256](https://www.metmuseum.org/art/collection/search/39624) — fișa accesibilă direct în acest audit.
- [Atwood, Signs of Authority in the Mongol Empire](https://rubinmuseum.org/projecthimalayanart/essays/mongol-messengers-badge-paiza-or-gerege-in-pakpa-script/) — eseu și descrierea obiectului; diferența de datare dintre Met și eseu este deja declarată în bibliografie.
- [Rubrouck, traducerea Rockhill, University of Washington](https://depts.washington.edu/silkroad/texts/rubruck.html) — Theodulus, scrisorile, placa și instrucțiunea de recunoaștere.
- [Du Camp, 1867](https://fr.wikisource.org/wiki/Le_T%C3%A9l%C3%A9graphe_et_l%E2%80%99administration_t%C3%A9l%C3%A9graphique) — frauda, ancheta, verdictul și proiectul legii; nu este o a doua relatare independentă a faptelor.
- RFC 6750, MCP și OWASP — referințele precise sunt la observațiile de mai sus.
- [Anthropic, Computer use, Security considerations](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) — confirmarea umană și riscul comenzilor găsite în conținut.
- [Anthropic, raport septembrie 2026](https://www.anthropic.com/threat-intelligence-report-september-2026) — concluziile despre autonomie și implicarea oamenilor, susținând pasajul din E5.
- Moffatt — copia deciziei indicată la A7; acces direct la site-ul tribunalului nereușit.

Nu au fost refăcute integral verificările Vér, Kolb, Polo, Suetonius și toate trimiterile istorice. Absența unei reverificări nu este verdict de falsitate. Pentru publicare rămân verificarea imaginilor efectiv folosite și controlul trimiterilor către versiunile finale E1–E4.

## Prompt pentru revizia Claude Code

```text
Revizuiește punctual episodul 5 din infrastructurile-puterii pe baza auditului extern atașat. Citește instrucțiunile proiectului, STATUS și fișierele episodului. Baza auditată este v0.9.1, commit 6c4a6dcd15c20d5eeb62a14abd8d1286ba5276d0. Compară cu starea actuală înainte de modificare.

Păstrează deciziile lui Alex: deschiderea cu paiza, tratarea lui Blanc ca participant compromis și lungimea actuală acceptată. Nu aplica automat tăieturile T1–T9. Păstrează structura și finalul circular.

Tratează A1–A8. Separă tokenul valid, drepturile pentru operație și limitele mandatului utilizatorului. Calibrează concluzia Theodulus, propagarea printr-un punct compromis și momentul diagnosticului. Prezintă corect opțiunile OWASP. Finalul trebuie să distingă responsabilitățile curierului de cele ale emitentului/destinatarului. Restrânge formulările juridice la dovezile citate.

Pentru fiecare observație raportează: rezolvată / deja rezolvată / contestată cu dovadă / blocată. Actualizează draft, claims, change-log, QA și STATUS. Nu modifica retroactiv jurnalul istoric și nu acorda automat PASS. Verifică citările, metadatele și consistența cu episoadele anterioare; nu modifica E1–E4 în această sarcină.

Cartea, ebook-ul, CRANDIT și scannerul rămân în afara sarcinii. Fără subagenți, commit, push, deploy sau publicare. Livrează revizia și lista verificărilor rămase pentru lectura autorului.
```
