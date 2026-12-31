# Infrastructurile puterii — predarea pentru Alex

**Data:** 13 decembrie 2026.

**Baza:** commitul `f84713e`. Toate modificările de mai jos sunt **locale și necomise**.

**Ce e și ce nu e acest document:** o predare pentru lectura ta finală. Nimic nu e aprobat, nimic nu e publicat, iar toate drafturile au `date_published: null`.

## A. Ce este pregătit

| Episod | Versiune | Verificări | Imagini | Previzualizare | Limitări reale |
|---|---|---|---|---|---|
| **E1** Infrastructura | 0.9.3 | QA intern `READY_FOR_EDITORIAL_REVIEW`. Auditul extern al v0.9.1 (A1–A6) e tratat în v0.9.2 și reverificat pe 13 dec., ca verificare internă. A3, A4 și A5 sunt aprobate de tine. | Copertă + 2 diagrame integrate | [e1.html](previzualizare/e1.html) | v0.9.2/0.9.3 nu au fost reevaluate extern. Minetti, Hyland și Iranica sunt inaccesibile; Rubrouck e citat prin Vér/Painter. |
| **E2** Economia | 0.9.2 | QA intern `READY_FOR_EDITORIAL_REVIEW`. Verificare țintită (12–13 dec.) + verificarea internă din 13 dec. | Copertă + 2 diagrame integrate | [e2.html](previzualizare/e2.html) | Nu există audit extern formal. Lungimea de ~3.259 de cuvinte e acceptată de tine. |
| **E3** Comunicația | 0.9.3 | QA intern `READY_FOR_EDITORIAL_REVIEW`. Verificare țintită + verificarea internă din 13 dec. | Copertă + 2 diagrame integrate | [e3.html](previzualizare/e3.html) | Nu există audit extern formal. Field 1994 e inaccesibil, iar Du Camp e sursă unică pentru Blanc. Iconografia coperții e verificată doar parțial (D-05). |
| **E4** Reprezentarea | 0.9.1 | QA intern `READY_FOR_EDITORIAL_REVIEW`. Auditul extern al v0.9.0 (A1–A9) e tratat și reverificat pe 13 dec. | Copertă + 2 diagrame integrate | [e4.html](previzualizare/e4.html) | v0.9.1 nu a fost reevaluată extern. Dumbarton Oaks dă 403 pentru clientul automat; e o limită de acces, nu o lipsă a sursei. |
| **E5** Autoritatea și acțiunea | 0.9.3 | QA intern `READY_FOR_EDITORIAL_REVIEW`. Auditul extern al v0.9.1 (A1–A8) e tratat în v0.9.2 și reverificat pe 13 dec. | Copertă + 2 diagrame integrate; fotografia Met e pregătită, neintegrată (D-06) | [e5.html](previzualizare/e5.html) | Nu a fost reevaluat extern. Presa judiciară din 1837, Dang, Cleaves și Allsen sunt accesibile doar prin Vér. Lungimea de ~4.376 de cuvinte e acceptată de tine. |

**Cum citești seria**
- Deschide [`previzualizare/index.html`](previzualizare/index.html) în browser.
- Paginile se regenerează după orice modificare cu `python3 docs/editorial/infrastructurile-puterii/previzualizare/genereaza.py`, rulat din rădăcina repo-ului.

**Ce arată și ce nu arată previzualizarea**
- E o previzualizare locală simplă (pandoc), nu pagina site-ului. Arată textul integral, coperțile, diagramele și legendele, dar nu designul final.
- Nu arată nici JSON-LD-ul și nici componentele `publica-articol-lab`. Acestea se verifică la publicare.

**Verificări rulate**
- **Drafturi:** YAML-ul e valid la toate cinci, iar `date_published` e `null`.
- **Imagini:**
  - toate cele 15 căi de imagine există, iar fiecare imagine se încarcă în pagină;
  - fiecare copertă apare o singură dată;
  - SVG-urile au XML valid și nu au scripturi sau resurse externe;
  - SVG-urile sunt randate la 390 px;
  - la 390 px paginile nu depășesc lățimea ecranului; doar tabelul din E3 derulează în interiorul lui.
- **Citări și registre:** notele sunt în ordinea primei apariții. `claims.csv` are 19 coloane, fără ID-uri duplicate (verificarea agentului).
- **Build-ul site-ului nu a fost rulat:** drafturile nu sunt încă integrate în site, care se schimbă abia la publicare.

**Imaginile:** inventarul complet (alt text, legende, proveniență, drepturi, poziții) e în [`IMAGINI-INVENTAR.md`](IMAGINI-INVENTAR.md).

## B. Ce s-a schimbat în această sesiune

### Corecturi aplicate

**Verificarea editorială** (agentul seriei; detalii în [`verificare-revizii-2026-12-13.md`](verificare-revizii-2026-12-13.md) și [`SERIE-REVIEW.md`](SERIE-REVIEW.md)):
- **E5 S6, fraza armonizată cu E4, cum ai cerut:** „…doar din răspunsul greșit, nu putem stabili întotdeauna unde a apărut eroarea: la sursă, la recuperare, la asociere, la interpretare sau în mai multe locuri deodată.”
- **E5:**
  - „Al treilea și al patrulea episod au urmat…”, în loc de „Episoadele anterioare…”: E1 și E2 nu folosesc cadrul lui Weaver;
  - tăblițele Phakpa erau „folosite”, nu „valabile”, doar în teritoriile lui Kublai;
  - fraza de tranziție din deschidere e reformulată, ca să nu repete formula din E2 (D-07).
- **E3:**
  - operatorul „nu poate divulga ce înseamnă semnalele”, în loc de „ce transmite”: putea divulga pozițiile, cum arată cazul Blanc;
  - puntea spre E5 spune acum „un semnal care nu aparține mesajului”, nu „introdus din afară”;
  - două formule reluate din E1 sunt reformulate.
- **E2:**
  - „ridică aceeași problemă”, în loc de „repetă forma”;
  - fraza despre tokeni („nu sunt energie și nici o măsură exactă a calculului…”);
  - Irlanda: „o parte din povară se resimte în locurile…”.
- **E1 și E4:** textul nu s-a schimbat. Observațiile din audituri sunt confirmate ca rezolvate, cu dovezi.

**Imaginile** (sesiunea principală):
- **Coperțile:** integrate în toate cele cinci episoade, cu `image`/`image_alt` în frontmatter, destinația `/images/lab/{slug}/…` și o singură afișare în corp. Legendele le marchează ca ilustrații conceptuale generate cu AI.
- **E1 (v0.9.3):**
  - diagrama ștafetei înlocuiește schema text din S4; formulele duratei și vitezei au rămas în text, într-o frază;
  - diagrama curier–agent e în S6.
- **E5:** cele două diagrame sunt în S4 („Accesul la cont nu stabilește…”) și în S6 („Aici se leagă firul seriei.”).
- **Documente noi:**
  - inventarul unic `IMAGINI-INVENTAR.md`; specificațiile vechi din `imagini.md` sunt marcate ca istorice;
  - previzualizarea locală.
- **STATUS, MASTER, change-log-urile:** sincronizate. Jurnalul și auditurile istorice nu sunt atinse.

### Propuneri neaplicate

- **Titlul E4 S2** (D-01) și **liniile de navigare din finaluri** (D-02).
- **Tăieturile T1–T9 din E5:** neaplicate, conform deciziei tale despre lungime.
- **Fotografia Met în E5** (D-06) și **corectura coperții E3** (D-05).

## C. Decizii rămase pentru Alex

**Nu mai există decizii de conținut care să blocheze publicarea.** Singura condiție care o blochează e aprobarea ta pentru fiecare episod (D-04). Celelalte decizii sunt opționale.

### D-01 · E4, titlul secțiunii „Sfoara a rămas, cititorul nu”

- **Problema:** după revizia A1, textul spune că o parte a convenției se mai poate citi. Titlul afirmă însă absolut că „cititorul nu” a rămas.
- **Variante:**
  - (a) păstrare;
  - (b) „Sfoara a rămas. Cine o mai poate citi?”;
  - (c) „Sfoara a rămas, cheia ei mai puțin”.
- **Recomandare:** (b). Păstrează ritmul și transformă afirmația în întrebarea secțiunii.
- **Compromisuri:** (a) păstrează antiteza, dar e mai categorică decât textul; (b) e puțin mai lungă; (c) e corectă, dar mai puțin limpede.
- **De comparat:** E4, heading-ul secțiunii a doua („Sfoara a rămas, cititorul nu”) ([e4.html](previzualizare/e4.html)).
- **Publicarea:** neblocantă.

### D-02 · Linia de navigare din finalurile E1–E4

- **Problema:** toate patru se încheie cu aceeași formulă: „…întrebarea episodului următor, *Titlu* (în pregătire)”.
- **Variante:**
  - (a) păstrare, ca semnal de serie; la publicare devine link;
  - (b) formulări diferite în E2 și E3.
- **Recomandare:** (a), pentru că e funcțională.
- **Compromisuri:** (a) e o repetiție vizibilă pentru cine citește seria la rând; (b) cere patru micro-rescrieri.
- **De comparat:** ultimul paragraf din E1–E4.
- **Publicarea:** neblocantă.

### D-03 · Titlul articolului de blog „Anatomia declinului” Ep. 3

- **Problema:** titlul spune „…imperiul sfâșiat după Kublai Han”, ceea ce contrazice corpul articolului deja revizuit, E1 S7 și E5 S9: fragmentarea începuse înainte de 1294. Articolul apare în `related_articles` din E1 și E5.
- **Variante:**
  - (a) retitrarea blogului înainte de publicarea E1;
  - (b) păstrarea titlului și scoaterea lui din `related_articles`;
  - (c) păstrarea ambelor.
- **Recomandare:** (a).
- **Compromisuri:** (a) schimbă un articol deja publicat; (b) pierde o legătură internă utilă; (c) lasă contradicția vizibilă.
- **Publicarea:** nu blochează textul seriei, dar e bine rezolvată înainte de publicarea E1.

### D-04 · Procesul de aprobare

- **Variante:**
  - (a) lectura ta directă și aprobarea pe episod (formularul din secțiunea D);
  - (b) întâi reevaluarea externă a E1 v0.9.3, E4 v0.9.1 și E5 v0.9.3, apoi lectura.
- **Recomandare:** (a). Toate observațiile externe sunt închise cu dovezi, iar E2 și E3 n-au avut niciodată audit formal, deci (b) n-ar uniformiza oricum procesul.
- **Compromisuri:** (a) e mai rapidă, fără o a doua privire independentă; (b) adaugă o rundă și o întârziere.
- **Publicarea:** aprobarea o blochează; reevaluarea externă e opțională.

### D-05 · E3, coperta: luneta

- **Problema:** potrivit Wikipedia FR („Télégraphe Chappe”), fiecare stație avea **două lunete fixe în cutii de lemn**, îndreptate spre turnurile vecine. Operatorul lucra într-o încăpere de la etaj, cu un „manipulator” la baza catargului. Coperta arată **o singură lunetă de alamă, pe suport, la fereastră**, iar textul E3 spune „printr-o lunetă prinsă în zid”. Aparatul de pe acoperiș (bârna și cele două brațe) corespunde surselor.
- **Variante:**
  - (a) păstrarea coperții ca atare: legenda spune deja „ilustrație conceptuală…, nu este o reconstituire istorică”;
  - (b) păstrarea coperții și o frază în legendă: „Luneta e redată liber; în stații, lunetele erau fixe, orientate spre turnurile vecine.”;
  - (c) regenerarea coperții, cu luneta fixă într-o cutie de lemn, orientată printr-o deschidere din zid, și cu manipulatorul vizibil.
- **Recomandare:** (b) acum. Rezolvă contradicția cu textul fără o imagine nouă. Treci la (c) doar dacă vrei coperta exactă.
- **Compromisuri:** (a) lasă imaginea să contrazică o frază de lângă ea; (b) lungește legenda; (c) cere o nouă generare și o nouă verificare.
- **De comparat:** coperta E3 cu paragraful E3 „Pe acoperișul fiecărui turn…”.
- **Publicarea:** neblocantă, dar recomand să o rezolvi înainte.

### D-06 · E5, fotografia documentară a paizei (Met 1993.256)

- **Ce e pregătit:** `episod-05-autorizarea/imagini/e5-documentara-paiza-met-1993-256.webp` (900 × 1125).
  - **Drepturi:** în API-ul Met, obiectul are `isPublicDomain: true` (verificat pe 13 dec. 2026); face parte din programul Open Access.
  - **Atribuire propusă:** în `IMAGINI-INVENTAR.md`.
- **Variante:**
  - (a) integrare după primul paragraf al deschiderii („Placa e rotundă, de fier…”), cu legenda și atribuirea Met;
  - (b) fără fotografie.
- **Recomandare:** (a). Deschiderea descrie exact acest obiect, iar fotografia îl documentează; coperta generată rămâne ilustrația conceptuală.
- **Compromisuri:** (a) aduce încă o imagine în deschidere, imediat după copertă; (b) lasă descrierea fără dovada vizuală.
- **Publicarea:** neblocantă.

### D-07 · E5, fraza de tranziție din deschidere (de confirmat)

- **Ce s-a schimbat:** „Primul episod al seriei a urmat mesajul care trece din stație în stație. Acesta rămâne la poarta stației…” a devenit „Să ne oprim la poarta unei stații, în clipa în care cineva arată o asemenea tăbliță și cere un cal.”
- **Motivul:** formula veche o repeta pe cea din deschiderea E2. Descrierea plăcii și fraza de orientare au rămas neschimbate.
- **Variante:**
  - (a) păstrarea frazei noi;
  - (b) revenirea la cea veche.
- **Recomandare:** (a).
- **Compromisuri:** (a) pierde trimiterea explicită la E1, care rămâne însă în final; (b) repetă formula E2.
- **De comparat:** E5, deschiderea ([e5.html](previzualizare/e5.html)).
- **Publicarea:** neblocantă.

## D. Revizuirea editorială finală

Linkuri directe:
- [E1 · previzualizare](previzualizare/e1.html) · [draft](episod-01-yam-infrastructura/draft.md)
- [E2 · previzualizare](previzualizare/e2.html) · [draft](episod-02-economia/draft.md)
- [E3 · previzualizare](previzualizare/e3.html) · [draft](episod-03-comunicatia/draft.md)
- [E4 · previzualizare](previzualizare/e4.html) · [draft](episod-04-reprezentarea/draft.md)
- [E5 · previzualizare](previzualizare/e5.html) · [draft](episod-05-autorizarea/draft.md)

Completează câte un bloc pentru fiecare episod:

```text
Episod: E1
Verdict: APROBAT PENTRU PREGĂTIREA PUBLICĂRII / NECESITĂ REVIZII
Observații asupra textului:
Observații asupra imaginilor:
Decizii asociate: D-02, D-03, D-04
Pasaje de păstrat sau reformulat:

Episod: E2
Verdict: APROBAT PENTRU PREGĂTIREA PUBLICĂRII / NECESITĂ REVIZII
Observații asupra textului:
Observații asupra imaginilor:
Decizii asociate: D-02, D-04
Pasaje de păstrat sau reformulat:

Episod: E3
Verdict: APROBAT PENTRU PREGĂTIREA PUBLICĂRII / NECESITĂ REVIZII
Observații asupra textului:
Observații asupra imaginilor:
Decizii asociate: D-02, D-04, D-05
Pasaje de păstrat sau reformulat:

Episod: E4
Verdict: APROBAT PENTRU PREGĂTIREA PUBLICĂRII / NECESITĂ REVIZII
Observații asupra textului:
Observații asupra imaginilor:
Decizii asociate: D-01, D-02, D-04
Pasaje de păstrat sau reformulat:

Episod: E5
Verdict: APROBAT PENTRU PREGĂTIREA PUBLICĂRII / NECESITĂ REVIZII
Observații asupra textului:
Observații asupra imaginilor:
Decizii asociate: D-03, D-04, D-06, D-07
Pasaje de păstrat sau reformulat:
```

Verdictele sunt necompletate în mod intenționat.

**După revizuirea ta:**
- reviziile cerute se aplică punctual;
- episoadele aprobate trec, la cererea ta, prin `publica-articol-lab`;
- commitul și push-ul se fac doar cu autorizarea ta separată.
