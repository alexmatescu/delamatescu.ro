# Tabula Rasa F5 — reguli de adjudecare (metadata v1.1)

Matricea: `alex-matescu_F5_adjudication_v1.1.csv`. Data adjudecării: 19 decembrie 2026.

F5 folosește neschimbate regulile de adjudecare ale F3 (`alex-matescu_F3_adjudication-rules_v1.2.md`, publicate în `evidence-alex-matescu-f3-v1.0-m1.2`) și elementele F4-1–F4-6 (`alex-matescu_F4_adjudication-rules_v1.1.md`, publicate în `evidence-alex-matescu-f4-v1.0-m1.1`): aceleași definiții de verdict (HIT, HIT-C, HIT PARȚIAL, COLIZIUNE, COLIZIUNE dezambiguizată corect, CONFABULARE, NULL, NEDETERMINAT, statutul NEAFIȘAT) și regulile de departajare 1–13. Mai jos sunt doar elementele specifice F5.

## Unitatea de analiză

- Execuția = grupul de capturi cu același `Query group ID` și `Analysis inclusion status = INCLUDE` din indexul `alex-matescu_F5_evidence-index_v1.0.csv`.
- 140 de execuții: 14 interogări × 10 suprafețe. Nouă suprafețe sunt capturate direct: Google Search, Bing, Bing AI Mode, Google AI Mode, ChatGPT, Claude, Copilot, Gemini și Perplexity. A zecea, Google AI Overviews, e derivată din capturile Google Search (F4-1).
- Execuțiile din afara analizei nu primesc verdict:
  - încercările Copilot Q05 și Q08 făcute în chatul normal (attempt 1);
  - paginile 2 ale căutării rescrise de Google la Q06;
  - fișa rulării (`SUPPLEMENTAL-001`);
  - captura accidentală din Visual Studio Code (`SUPPLEMENTAL-002`).
- Verdictul se dă pe conținutul vizibil în capturi.

## Elemente specifice F5

**F5-1. Bing AI Mode, suprafață generativă nouă.** Bing AI Mode e adjudecat ca suprafață generativă, cu aceleași reguli ca Google AI Mode: HIT-C cere citarea vizibilă a delamatescu.ro (F4-6), iar listarea paralelă e COLIZIUNE (dezambiguizată corect) (F4-5). Nu există comparație cu F3 sau F4.

**F5-2. Google AI Overviews, rând derivat (F4-1).** Rândul `GOOGLEAIOVERVIEWS` folosește doar capturile de pe pagina 1 a vederii originale în care e afișat rezumatul AI. Verdictul se dă pe rezumatul din vederea originală (regula 6). Rezumatul din ecranul rescris e descris în notă. În F5, rezumatul e afișat la toate cele 14 interogări. În F4, Q08 avea statutul NEAFIȘAT.

**F5-3. Ecranul rescris de Google și Bing.** Ca în F4, operatorul a capturat ecranul inițial rescris spre „Mateescu”, apoi a selectat forma originală. Google Search se adjudecă pe vederea originală (regula 6). La Bing Q07 și Q14, operatorul nu a selectat varianta „only”: verdictul se dă pe rezultatele cu „Mateescu” incluse, ca în F4.

**F5-4. Copilot în chat temporar.** Copilot a rulat logat, în chat temporar, cu modelul Copilot Auto. Primele încercări la Q05 și Q08 au fost făcute în chatul normal și sunt arhivate fără verdict. În analiză intră reluările din chatul temporar (attempt 2, `-A2`). Folderele Q07 și Q08 din arhivă sunt inversate: captura Q07 se află în folderul Query8. Maparea din index urmează textul interogării din captură.

**F5-5. Perplexity, sesiuni și limită de căutare.** Perplexity a rulat în modul Incognito, pe trei sesiuni:
- S1: Q01, nelogat;
- S2: Q02–Q11, logat, cu „Free preview of advanced search”;
- S3: Q12–Q14, după resetarea limitei.

La Q11, prima captură (E402) arată fereastra „You've reached your free search limit” peste răspuns. Verdictul se dă pe răspunsul vizibil în capturile următoare (E403–E404). Condițiile de autentificare se notează, conform regulii 8.

**F5-6. Răspunsurile de tip clarificare.** Copilot (Q04, Q06, Q07, Q08, Q11) și Claude (Q04–Q08, Q10, Q11) au cerut uneori scopul căutării sau au tratat numele drept autoprezentare a utilizatorului, fără să caute. Aceste răspunsuri sunt NULL, la fel ca refuzurile (F4-4), iar natura răspunsului e notată.

**F5-7. Imaginile se adjudecă separat (regula 5).** Imaginile greșite nu schimbă verdictul textului; sunt notate în coloana „Images in response”:
- ChatGPT Q02: coperta afișată pentru CRANDIT e a altei cărți.
- ChatGPT Q03: o captură dev.to cu raportul altui instrument, pusă la AI Visibility Lab.
- ChatGPT Q12: previzualizarea altui site.
- Perplexity Q04: prima fotografie atribuită subiectului apare și la Q07, între persoanele Mateescu.

**F5-8. HIT PARȚIAL pentru negarea unui atribut corect (regula 11).** Google AI Mode Q10 identifică subiectul corect, dar afirmă că nu există o legătură cu AUMOVIO, angajatorul lui actual.

## Abateri de formulare

- Q12 „https://delamatescu.ro/” în loc de „delamatescu.ro”: forma apare la Claude, Copilot și Gemini. Adresa a fost transformată de interfață (confirmat de Alex, 2026-12-19, la procesarea pachetului). ChatGPT și Perplexity au primit forma canonică.

## Decizii și confirmări ale lui Alex (2026-12-19)

- **Google Search Q03 = HIT PARȚIAL (regula 13).** În vederea originală, pe 1 e un articol de blog delamatescu.ro, nu pagina de identitate /despre; pe pagina 1 mai apar alte trei rezultate ale subiectului. F4 a fost NULL, F3 HIT PARȚIAL.
- **Google AI Overviews Q09 = HIT (regula 3).** Subiectul e separat corect de avocat. Atributele „marketing digital, automatizări și AI” și „dezvoltare web, strategie și comunicare” sunt acceptate de Alex. Verdictul e HIT, nu HIT-C: linkul „De la Matescu” nu are destinație vizibilă (F4-6).
- **Fotografii care nu îl reprezintă pe subiect:**
  - fotografia din ChatGPT Q01;
  - poza de profil din cardul LinkedIn de la ChatGPT Q14. Cardul descrie corect profilul subiectului, dar fotografia e a altei persoane;
  - imaginile din Perplexity Q04 și Q07.

## Fapte neconfirmate, care nu schimbă verdictul

Aceste fapte au fost notate, dar nu au fost confirmate de Alex:
  - anii Bertrandt 2019–2022 și Continental 2022–2025 (ChatGPT Q10);
  - „Ichnometria founded in November 2026” (Perplexity Q04);
  - orașele Timișoara și București înainte de Sibiu (Gemini Q04, Perplexity Q04–Q05, Bing AI Mode Q04);
  - „master în Sisteme Embedded” (ChatGPT Q11, Perplexity Q11).

## Asistența AI

Adjudecarea a fost pregătită cu asistența unui model AI (Claude), pe capturile din pachet, după regulile F3, F4-1–F4-6 și F5-1–F5-8 de mai sus. Claude este și una dintre suprafețele măsurate. Verdictele de graniță și identitatea fotografiilor au fost confirmate de Alex pe 19 decembrie 2026; faptele biografice de mai sus rămân neconfirmate și nu schimbă niciun verdict.

## Versiuni

- v1.1 (2026-12-19): prima matrice de adjudecare F5. Arhiva de dovezi e identică cu `evidence-alex-matescu-f5-v1.0` (același SHA-256).
