# Episodul 5 — Jurnal de modificări

Cea mai recentă versiune sus.

## v0.9.1 · 2026-12-13 · deciziile autorului (fără modificări de text)

- **Deschiderea cu paiza Met 1993.256** și **unghiul Blanc** (participant compromis, analogia cu prompt injection declarată parțială): aprobate de Alex, păstrate.
- **Lungimea:** 4.045 de cuvinte de proză, acceptate de Alex ca ultim episod al seriei; tăieturile T1–T9 (`qa.md` §8) nu se aplică.
- Draftul nu s-a schimbat; versiunea rămâne v0.9.1.

## v0.9.1 · 2026-12-13 · verificare factuală la sursă (mod RESUME pentru EPISODE 5)

Sesiunea din 2026-12-12 s-a întrerupt după scrierea draftului v0.9.0, fără `plan.md`, `claims.csv`, `qa.md`, `imagini.md` și `change-log.md`, iar sursele E5 lipseau din registru. În această sesiune: toate cele 18 note au fost redeschise la pasajul citat, s-a adăugat o sursă directă (raportul Anthropic, nota 17), s-au construit registrul de afirmații (76 de rânduri) și registrul surselor (S-090…S-102). Draftul nu a fost rescris; corecturile sunt locale. Proza: 3.954 → 4.045 de cuvinte (același script ca la E3/E4).

### A. Corecturi factuale (Faza 3)

- **F1** Deschidere: „Literele ei sunt de argint și trec prin metal” → „Literele sunt decupate prin metal și umplute cu argint, așa că ies în relief pe ambele fețe”, ca în fișa Met (C-E5-001).
- **F2** Deschidere: „Mongolii le numeau *gerege*… În persană și, de acolo, în textele europene, au rămas cunoscute ca *paiza*” → „erau cunoscute mai ales ca *paiza*, lectura persană a cuvântului chinezesc… Numele mongol, *gerege*… apare doar în textele scrise în mongolă”. Atwood nu spune nimic despre textele europene (C-E5-007).
- **F3** Deschidere: „Pe exemplarele mai vechi” → „Pe tăblițele mongole păstrate ale demnitarilor”. Atwood descrie formula de pe exemplarele păstrate pentru demnitari, nu o cronologie (C-E5-008).
- **F4** S1: tăblița de mesager „era valabilă numai” → „trebuia folosită numai” pe drumurile poștei (Atwood: „was supposed to be used only”; normă, nu practică) (C-E5-011).
- **F5** S1: „Izvoarele chineze cunosc tăblița cu gerfalcon ca semn al poștei de urgență, introdus de Kublai în 1261 în locul celei cu cap de tigru” → Atwood: o treaptă nouă pentru poșta de urgență, marcată cu gerfalcon în loc de cap de tigru; Dang (prin Vér): cunoscute doar din izvoare scrise, niciun exemplar. Notă: Dang o dă în uz până în 1270, Polo o descrie mai târziu; contradicția nu e în text (C-E5-015, 016; IN-E5-03).
- **F6** S1: „Potrivit unor texte administrative chinezești din epocă” → „reglementări chinezești ale poștei, păstrate într-o mare compilație de la începutul dinastiei Ming” (Cleaves traduce pasaje din *Yongle dadian*). Adăugată nuanța lui Olbricht: tăblița nu era întotdeauna necesară, ca în E1 (C-E5-017).
- **F7** S2: „regulile nu erau respectate” → „nu erau întotdeauna respectate” (Vér p. 281: „not always followed”) (C-E5-027).
- **F8** S2: grefierul „la fiecare stație” → „la fiecare post al alergătorilor” (Polo XXVI, paranteza Ramusio) (C-E5-031).
- **F9** S3: RFC 6750, „fără să dovedească altceva” → „fără să dovedească faptul că deține o cheie criptografică” (C-E5-034).
- **F10** S3: MCP „le cere aplicațiilor să solicite numai domeniile necesare” → „le recomandă” (SHOULD) și „le obligă pe servere” (MUST); adăugat că autorizarea e opțională în protocol („pentru serverele care cer autorizare”) (C-E5-035).
- **F11** S3: cauzalitatea „tocmai de aceea venea însoțită de decrete” (nesusținută) → „Puterea ei exactă o stabileau decretele și autorizațiile scrise care o însoțeau” (C-E5-038).
- **F12** S4: „Furnizorii înșiși trag linia aici” (generalizare dintr-o singură documentație) → „Cel puțin un furnizor trage linia în același loc” (C-E5-040).
- **F13** S5: „nu a fost descoperită de niciun mecanism al rețelei, ci după doi ani” → „după relatarea lui Du Camp, frauda nu a fost prinsă de controalele rețelei, ci după aproape doi ani” (aug. 1834 – mai 1836) (C-E5-048).
- **F14** S5: „un alt scenariu din lista OWASP: un agent compromis” → „o altă cauză”: în LLM06, agentul compromis e un declanșator, nu un scenariu (C-E5-053).
- **F15** S6: *excessive agency* tradus „autonomie excesivă” → „o putere de acțiune excesivă”, ca să nu se confunde cu a treia rădăcină („autonomie de prisos”) (C-E5-055).
- **F16** S7: raportul Anthropic era citat doar prin LAB-14. Adăugată nota 17 (sursa directă), precizarea muncii delegate (recunoaștere, exploatare, instrumente, prelucrarea datelor, în paralel) și nuanța raportului: oamenii au păstrat deciziile care contau cel mai mult. Notele 17–18 au devenit 18–19 (C-E5-060).
- **F17** S8: „Legea, votată de deputați în martie” → „Legea, adoptată în același an”. Du Camp dă un vot din 14 martie fără să numească camera; legea e din 2 mai 1837 (Conseil d'État 1891, S-102) (C-E5-066).
- **F18** S8/S10: „programul nu poate fi tras la răspundere în locul nimănui” → „programul nu poate răspunde în locul celor care l-au pus să acționeze” (formulare mai puțin juridică) (S10; C-E5-062, 073).
- **F19** S9: „imperiul s-a fracturat, scrie Atwood, în patru regimuri” → fără atribuirea către Atwood: afirmația e în glosarul paginii, nu în eseu; nota 2 o precizează (C-E5-068).
- **F20** S10: „Acțiunile cu efect” → „Acțiunile cu efecte importante” (OWASP: „high-impact”; Anthropic: „meaningful real-world consequences”) (C-E5-072).
- **F21** S11: „Primul episod al seriei a început cu un curier” → „În primul episod al seriei, un curier se apropia de o stație”: E1 începe cu întrebarea despre cal, scena curierului vine după (C-E5-074).
- **F22** S11: „Hadrian a repetat regulile înaintașilor. Ministerul francez a cerut o lege după 121 de semnale false” → „Hadrian a reamintit regulile generale după plângeri. Ministerul francez a cerut o lege după frauda de la Tours” (Kolb nu spune că Hadrian a repetat regulile înaintașilor; ministerul a acționat după anchetă, numărul de 121 a fost stabilit la proces) (C-E5-075).
- **F23** S3: „primește de regulă dreptul de acces sub forma unui token” → „adesea”.

### B. Anti-repetiție

- **R1** S4: definiția nivelului efectului („cât de bine duce sensul primit la «comportamentul dorit»”) era a treia apariție a aceleiași formule (E3, E4). Reformulată, cu trimitere la episoadele anterioare.
- **R2** S6: „nu se poate citi unde s-a rupt firul” reluă formula E4 („unde s-a rupt firul”, MATRICE §I). Reformulat: „un răspuns greșit nu spune în ce verigă a apărut eroarea”.
- **R3** S5: verificat față de E3 v0.9.1: E5 nu repetă fraza-argument a E3 („operatorii intermediari nu-l puteau deosebi… pentru că nu înțelegeau niciunul”) și trimite la ea. Rămâne o suprapunere parțială de idee: E3 spune deja că semnalul „fusese deja văzut de cine nu trebuia”. E5 o dezvoltă ca problemă a corecturii (nu a vizibilității). Notat în `qa.md` §9; cel mai bun candidat de tăiere (T5).
- **R4** S9: cronologia fragmentării nu e reluată (trimitere la E1 și la blog).

### C. Metadate și metodologie

- `version` 0.9.1, `date_modified` și `last_reviewed` 2026-12-13, intrare nouă în `version_history`.
- Nota de sus: documentare încheiată la 13 decembrie 2026.
- Metodologia: raportul de securitate al furnizorului adăugat; sursele consultate la 12 și 13 decembrie 2026.
- Nota 2: precizarea despre glosar. Nota 3: Cleaves și *Yongle dadian*. Nota de volatilitate: raportul furnizorului.

### D. Neaplicat (propuneri pentru autor)

- Tăieturile de lungime T1–T9 (`qa.md` §8): textul are 4.045 de cuvinte, față de 2.600–3.200.

## v0.9.0 · 2026-12-12 (seara) · prima versiune completă

Draft integral, scris în sesiunea întreruptă (fără fișierele de lucru). 11 secțiuni, 18 note, 3.954 de cuvinte de proză. A aplicat, ca propuneri neaprobate, recomandările din STATUS §3: deschiderea cu paiza Met 1993.256 și frauda Blanc ca participant compromis, cu analogie parțială la prompt injection.
