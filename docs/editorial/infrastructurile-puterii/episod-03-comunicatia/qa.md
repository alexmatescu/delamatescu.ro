# Episodul 3 — Raport QA

**Draft verificat:** `draft.md` v0.9.2 (verificare țintită peste v0.9.1; restul raportului e al v0.9.0, cu modificările din §15 și §16)
**Data verificării:** 2026-12-12 (v0.9.0); 2026-12-12 seara (v0.9.1)
**Verificator:** agentul `infrastructurile-puterii` (mod EPISODE 3), fără subagenți. Auditul editorial în context separat **nu a avut loc**: agentul nu poate lansa alt agent, iar auditul îl cere sesiunea principală, după predare.

---

## 0. Stări, ținute separat

| Ce | Starea | Cine o stabilește |
|---|---|---|
| **Draftul** | `Draft` v0.9.2, `date_published: null`, nepublicat | agentul |
| **QA intern** (acest raport) | `READY_FOR_EDITORIAL_REVIEW`: cele trei verificări sunt făcute, corecturile aplicate (`change-log.md` A–C) și validările locale trecute (§13) | agentul |
| **Audit editorial extern** | Nu a avut loc (verificat 2026-12-13: niciun document de audit E3 în repo). În locul lui, verificarea țintită din §16. QA-ul intern nu e un audit independent. | sesiunea principală / auditorul extern |
| **Dependențe** | E1 (v0.9.2) și E2 (v0.9.0) nu sunt aprobate. Dacă finalul E2 sau definiția agentului din E1 se schimbă, anti-repetiția E3 trebuie reverificată (§9). | Alex |
| **Aprobarea autorului** | Nu există. `READY_FOR_EDITORIAL_REVIEW` nu înseamnă aprobat și nici publicat. | Alex |

## 1. Rezumatul verificărilor

| Domeniu | Rezultat | Observații |
|---|---|---|
| Cronologie | PASS cu o nuanță | Datele verificate: 30 aug. 1794 (13 fructidor an II), 15 aug. 1794, 26–27 oct. 1794, 1796, 1830, 1834–1837, 27 sept. 1837, 24 mai 1844, 1 apr. 1845, 1846, 1855, 26 oct. 1861, aug. 1858, 27 iul. 1866, 8 sept. 1866, 1948, 1949, 19–20 oct. 2025. Sfârșitul cablului din 1858 e disputat (Bright: 20 oct.; IEEE: până la 18 sept.), iar textul le redă pe amândouă. |
| Cifre | PASS cu nuanțe | Fiecare cifră e atribuită sursei. Sursele unice sunt marcate („după un calcul al vremii”, „potrivit Muzeului Poștei”). Discrepanțele sunt în §4. |
| Citări | PASS | 21 de note, toate folosite; 77 de trimiteri numerotate în corp. Du Camp (nota 4) are cea mai mare pondere: 14/77 (18%), iar pe partea istorică (notele 1–16) 14/71 (20%). Chappe 1840: 9/77 (12%). Sub pragul de ~1/3. |
| Analogii | PASS | Cinci analogii sau interpretări, fiecare cu limita marcată (§7). Operatorul Chappe nu e numit „router”, iar agentul nu e numit „operator”. |
| Unicitatea episodului | PASS | Trei reluări potențiale (definiția agentului, MCP, Cemri) au fost corectate sau diferențiate (R1–R3). Tarifele cablului și economia Pony Express nu sunt reluate. |
| Coerența seriei | PASS | Deschiderea e hibridă, diferită de E1 (întrebare + Polo) și de E2 (registru). Puntea spre E4 deschide exact întrebarea episodului 4. Finalul nu reia formulele E2 („fără ca vreun om să-l traverseze”). |
| Legături reale | PASS | §10 |
| Drepturi imagini | BLOCKED (pentru publicare) | Nicio imagine nu e produsă sau verificată. Nu blochează revizia editorială. |
| Metadata | PASS | Frontmatter §0.3 valid (YAML parsat). `description` are 142 de caractere. `seoTitle` e propus în §12. |
| Build | N/A | Draftul stă în `docs/editorial/`, care nu trece prin build. |

## 2. Surse efectiv deschise în această sesiune

**Citite direct (text integral sau pasajul exact):**
- *Archives parlementaires* (Persée, PDF-urile paginilor): t. XCVI p. 111 și p. 119; t. C pp. 126–127.
- Du Camp 1867 (Wikisource), integral pentru părțile despre aparat, personal și frauda Blanc.
- I. și A. Chappe, *Histoire de la télégraphie*, 1840 (PDF cnum, 29,9 MB, extras local): introducerea (pp. ix–x, xx–xxx, liii–lviii, lxiv–lxv) și notele (pp. ci–ciii).
- ETHW, *France Builds Visual Telegraph*; ETHW, *Milestone: Landing of the Transatlantic Cable, 1866*.
- Musée de La Poste, fișa pedagogică PTT (PDF).
- UNESCO, Qhapaq Ñan (instantaneu Wayback din 7 dec. 2026).
- Cieza de León, cap. XXI (Gutenberg #48785).
- Garcilaso, vol. II, cartea VI, cap. VII, și introducerea lui Markham la vol. I (Internet Archive, text djvu).
- Polibiu 10.43–47 (LacusCurtius, traducerea Loeb).
- USPS Historian, *Telegraph: Early Postal Role* (PDF) și *The Pony Express* (PDF).
- Prescott 1866 prin atlantic-cable.com (Wayback): jurnalele din 1858 și textul mesajelor.
- Bright 1903 (Gutenberg #46105): capitolele X și XVI.
- Shannon 1948 (PDF, introducerea).
- Weaver 1949, *Scientific American* 181(1), pp. 11–15 (PDF, mt-archive.net).
- Specificația MCP 2026-07-28, *Transports*.
- AWS, *Summary of the Amazon DynamoDB Service Disruption* (reverificat 2026-12-12).
- Cemri et al., arXiv:2503.13657v3 (HTML, §3 și fig. 3).

**Consultate, dar nefolosite:** Holzmann 1991, cap. 1 (PDF); cifrele lui (0,5 biți/s, 556 de stații) au rămas în afara textului (C-E3-076).

**Încercări eșuate:**
- Field (1994), *Technology and Culture*: Cloudflare și 403.
- UNESCO direct: 403 (folosit instantaneul Wayback).
- Smithsonian (newsdesk, insider): zid de verificare.
- Library of Congress și senate.gov (Morse, 1844): 403.
- *Gazette des Tribunaux* pe enap.justice.fr, martie 1837: 404 pe toate datele încercate.
- `cnum.cnam.fr/redir?8K13`: timeout (folosit URL-ul direct al PDF-ului).
- Weaver pe rauterberg: HTML în loc de PDF (folosită copia mt-archive).
- Muzeul Poștei, primul URL al fișei: pagină antibot (folosit URL-ul boutique).

**Instrucțiuni pentru agenți întâlnite în surse:** paginile specificației MCP conțin blocuri adresate agenților automați (un „Documentation Index” care trimite la `/llms.txt` și un widget „Ask Assistant”). Au fost tratate ca date despre pagină, nu executate.

## 3. Cele 10 afirmații cu cea mai mare miză

| # | Afirmația (rezumat) | Claim | Verificare |
|---|---|---|---|
| 1 | Operatorii intermediari nu cunoșteau valoarea semnelor | C-E3-005 | Du Camp, citat exact; coroborat indirect de Chappe 1840 (semnalele de serviciu erau cunoscute de toți). Atribuit în text „unei descrieri publicate în 1867”. |
| 2 | Carnot, 30 aug. 1794: „Condé este redat Republicii” | C-E3-006 | Proces-verbal, *Archives parlementaires* p. 111. |
| 3 | Chappe, 18:30: semnalul de recepție; curierul extraordinar spre Nord-Libre | C-E3-008 | p. 119, citat exact. |
| 4 | Frauda Blanc: semnal fals la Tours, citit la Bordeaux | C-E3-060 | Du Camp (detaliile); Muzeul Poștei (coroborare generală). Detaliile depind de o singură sursă. |
| 5 | Absolvirea din 1837 și legea monopolului | C-E3-062, 063 | Du Camp + Muzeul Poștei. |
| 6 | Latență vs. debit la Chappe (10–12 min vs. un semnal pe minut) | C-E3-053 | Chappe 1840, pp. liv–lvi; atribuit, sursă polemică. |
| 7 | Clark, 1866: semnal dus-întors în puțin peste o secundă; text cu 8–17 cuvinte/min | C-E3-055, 051 | Bright cap. XVI. |
| 8 | Sfârșitul cablului din 1858 | C-E3-049 | Contestat; ambele date redate. |
| 9 | MCP: transportul „nu definește ce înseamnă mesajele” | C-E3-065 | Citat exact din specificația 2026-07-28; volatilitate HIGH. |
| 10 | Weaver: trei niveluri | C-E3-072 | *Scientific American* 1949, p. 11. |

## 4. Cifre discutabile

- **Sfârșitul cablului din 1858:** Bright (1903) dă 20 octombrie, după 732 de mesaje; IEEE dă „failed by September 18”. Textul nu alege și spune „de la mijlocul lui septembrie la 20 octombrie”.
- **Amenda din legea din 1837:** Du Camp dă 100–10.000 de franci; Muzeul Poștei dă 1.000–10.000. Nu e folosită în text.
- **Distanța dintre posturile chasqui:** Cieza dă o jumătate de leghe, Garcilaso un sfert. Ambele sunt redate și atribuite.
- **Lungimea liniei Paris–Lille:** ETHW dă 210 și 230 km pe aceeași pagină. Textul spune „peste două sute de kilometri”.
- **Cifrele lui Abraham Chappe** (10–12 minute; un semnal pe minut): sunt ale unei surse interesate, care critică administrația succesoare. Sunt atribuite („scrie el în 1840”), iar contextul polemic e menționat în metodologie. Muzeul Poștei dă trei ore pentru Paris–Toulon în 1838, o cifră nefolosită, care se referă probabil la o depeșă întreagă, nu la primul semnal.
- **Numărul de cuvinte al mesajului reginei:** 98 în versiunea Prescott; varianta Bright are un cuvânt în plus. Textul spune „aproape o sută”.
- **Vestea despre Le Quesnoy în ~30 de minute:** cifra muzeului, fără punctul de plecare precizat. Atribuită.
- **44.400 de mișcări / 111 stații; opt luni de formare; 121 de semnale:** surse unice (Du Camp), atribuite.
- **Le Quesnoy și Condé în 1794:** data exactă a predării Le Quesnoy nu e verificată separat; textul nu o dă.

## 5. Consistența dimensională a comparațiilor cantitative

| Comparație | Unități | Rezultat |
|---|---|---|
| 10–12 min (primul semnal Paris–Toulon) vs. un semnal pe minut | timp de propagare vs. ritm de transmisie | Mărimi diferite, prezentate tocmai ca diferență (latență vs. debit). Nu sunt combinate într-un calcul. |
| Buletinul de la Lille: 1:20 → 2:05 | durata transmisiei (45 min) | Dat doar ca ilustrare; textul nu calculează un debit. |
| ~1 s dus-întors pe 3.700 de mile vs. 8–17 cuvinte/min | latență vs. debit | La fel, puse alături ca diferență, fără raport numeric. |
| 30 min (Le Quesnoy) vs. o zi (călăreț) | timp de livrare | Comparația e a muzeului. |
| 16:15 → 6:48 (mesajul reginei) | durată | Fără calcul de debit (întreruperile fac calculul înșelător). |
| Tabelul din S5 | calitativ | Fără cifre; textul spune explicit de ce. |

## 6. Eliminate sau reformulate

Lista completă, cu motivul, e în `change-log.md` (A: F1–F17; B: R1–R4; C: tăieturi; D: material scos). În `claims.csv` sunt marcate ca eliminate C-E3-076 (Holzmann), C-E3-077 (viteza focurilor la Garcilaso) și C-E3-078 (buletinul AP, scos pentru lungime).

## 7. Ce este numai analogie sau interpretare

- Mesaj / semnal / mediu (C-E3-033): cadru explicativ propriu.
- Operatorul Chappe ↔ transportul MCP (C-E3-066): asemănare de funcție (transmitere proiectată fără înțelegere); limita e spusă în paragraful „Comparația are o limită clară”.
- DNS ca „carte de adrese” (C-E3-068): simplificare didactică.
- Shannon ca „răspuns tehnic” la Polibiu (C-E3-071): paralelă editorială, nu filiație.
- Lanțul de turnuri ca separarea cea mai curată dintre transport și interpretare (C-E3-038): interpretare în cadrul E1.
- „La capetele liniei, cineva tot trebuia să încalece” (C-E3-009): inferență din curierul extraordinar și din cazul Nijmegen.
- Puntea spre E5 (C-E3-064): doar anunță întrebarea; mecanismul (prompt injection) nu e explicat.

## 8. Audit editorial propriu (nu în context separat)

**Lungime:** **3.055 de cuvinte de proză**, numărate automat cu aceeași metodă ca la E1 și E2 (fără tabel, note, metodologie și nota în italic). Ținta brief-ului e 2.300–3.000; textul e la ~2% peste plafon, sub toleranța de ~10%.

| Secțiune | Cuvinte |
|---|---|
| Deschidere | 302 |
| S1 Un mesaj traversează Franța fără să-și părăsească turnul | 258 |
| S2 Când mesajul avea nevoie de un corp | 408 |
| S3 Ce se schimbă prin semnal | 306 |
| S4 De la brațe de lemn la curent electric | 400 |
| S5 Viteza nu e totul | 271 |
| S6 Informația ajunge înaintea oamenilor | 417 |
| S7 Rețelele digitale și agenții AI | 338 |
| S8 A ajunge nu înseamnă a înțelege | 355 |

**Tăieturi posibile, dacă auditorul le cere (~150–250 de cuvinte):** propoziția despre Whitehouse (~35), paragraful Polibiu redus la citatul principal (~50), mesajul reginei (~60), mențiunea Pony Express (~30), fraza despre bursă de dinaintea fraudei (~25).

**Alte constatări:**
- **Deschiderea** e hibridă: un paragraf reconstruit, fără nume, vreme sau replici, marcat explicit („Scena e reconstruită după descrierile mecanismului”), urmat de documentul zilei. Replicile citate provin din procesul-verbal.
- **Fraze îngroșate la H2:** niciuna. Termenii îngroșați din S3 și S5 sunt definiții, nu fraze-răspuns.
- **Întrebări retorice:** una singură, în final („ce anume alegem să punem în semnal…?”), care deschide E4.
- **Metafore:** una dominantă (operatorul care copiază o formă); două secundare (capetele liniei; vocabularul ca loc al sensului). „Fișa postului” e o imagine de o frază.
- **Ritm:** S6 e cea mai lungă secțiune (14%). Frauda Blanc ocupă ~200 de cuvinte. E cel mai puternic contraexemplu, dar și cel mai aproape de E5 (decizie pentru autor).
- **Perspective:** operatorii anonimi, alergătorii și satele care îi dădeau, traducătorii, poștașii, operatorii mituiți. Nu există biografii inventate. Singurii oameni numiți sunt cei din surse.
- **Diversitatea surselor:** 21 de note din 16 instituții sau autori diferiți, în franceză, spaniolă (în traducere), greacă (în traducere) și engleză.

## 9. Comparație cu articolele existente

| Material | Suprapunere | Tratare în E3 |
|---|---|---|
| E1 v0.9.2 (nepublicat) | Definiția agentului; cele patru operații (transport, interpretare, transformare, acțiune); MCP (pagina despre consimțământ); Cemri (taxonomia generală) | R1: definiția agentului reformulată, fără a repeta formula E1. R2: E3 folosește altă pagină MCP (*Transports*) și alt aspect. R3: Cemri e folosit pentru un exemplu concret (fig. 3), nu pentru taxonomie. Cele patru operații apar doar ca trimitere („În termenii primului episod”). |
| E2 v0.9.0 (nepublicat) | Cablul din 1866 (tarife, 5% utilizare); Pony Express (economie); finalul („douăzeci de cuvinte traversau Atlanticul…”) | Tarifele și utilizarea nu sunt reluate. Pony Express apare doar ca sfârșit al ștafetei (o frază). Formula din finalul E2 nu e repetată. E3 nu contrazice „pentru cea mai mare parte a mesajelor”: precedentele de semnalizare (Polibiu, focurile incașe) sunt tratate tocmai ca excepții limitate. |
| LAB-16 *Public nu mai înseamnă accesibil* | Accesul diferit al sistemelor AI la web | Link motivat într-o frază (S7); analiza nu e reluată. |
| LAB-18 *Agentic Visibility* | Agenții care execută | Neatins (E5). |
| LAB-01 *Istoria căutării* | — | Neatins. |

## 10. Linkuri testate (2026-12-12, curl cu redirecționări, User-Agent de browser)

| URL | Rezultat |
|---|---|
| /lab/articole/public-nu-inseamna-accesibil-de-ce-fiecare-ai-vede-un-internet-diferit (singurul link intern) | 200 |
| /lab/articole/mesajul-fara-mesager-informatia-care-calatoreste-singura | 404 (slugul e liber); 0 apariții în `docs/registru-continut.json` |
| Persée ×3, Wikisource (Du Camp), cnum (PDF direct), ETHW ×2, Muzeul Poștei (PDF), Gutenberg ×2, Internet Archive ×2, LacusCurtius, USPS ×2, atlantic-cable (Wayback), Shannon (PDF), mt-archive (Weaver), MCP, AWS, arXiv | 200 |
| UNESCO (Wayback) | 200 la prima accesare; 503 la un test ulterior (pare temporar). De retestat la publicare. |

## 11. Imagini

Specificațiile sunt în `imagini.md`:
- coperta conceptuală: turnuri Chappe în lanț pe culmi, cu un fir de semnal care continuă discret ca fir de cablu;
- trei variante de imagine documentară: modelul de telegraf Chappe de la Musée des Arts et Métiers, banda sau textul mesajului din 1858, gravura cu *Great Eastern*;
- diagrama curier / telegraf optic / cablu, cu cele șase mărimi și fără cifre.

Drepturile nu sunt verificate pentru niciuna.

## 12. Input pentru `publica-articol-lab`

- **`seoTitle` propus** (titlul are 83 de caractere): **„Mesajul fără mesager: când informația călătorește singură”** (57). Alternativă: „Mesajul fără mesager: informația care călătorește singură” (57), care urmează slugul.
- **`subtitle`:** „Infrastructurile puterii, episodul 3 din 5”.
- **`related_articles`:** doar LAB-16 (publicat, citat în text). La publicare, dacă E1 și E2 sunt deja publicate, trimiterea textuală la „primul episod al seriei” (S3) poate primi link, iar E2 poate intra în `related_articles`.
- **`date_published: null`** până la publicare (§0.4).
- **Fact-check-ul live final (volatilitate HIGH/MEDIUM):**
  - C-E3-065: specificația MCP, de verificat dacă a apărut o versiune nouă după 2026-07-28 și dacă formularea s-a păstrat;
  - C-E3-073: Cemri, de verificat dacă există o versiune nouă sau publicată;
  - C-E3-075: LAB-16, dacă a fost revizuit;
  - C-E3-067: AWS, raport stabil (LOW), dar URL-ul trebuie retestat;
  - C-E3-021: UNESCO, URL-ul Wayback trebuie retestat.
- **Footer:** formula standard (§6.1), cu data 12 decembrie 2026 până la fact-check-ul final.

## 13. Validări locale

- YAML frontmatter parsat (Ruby `YAML.safe_load`): OK. `version: 0.9.0`, `date_published: nil`, `subtitle` corect.
- `claims.csv`: 78 de rânduri, toate cu 19 coloane. Antetul e identic cu cel din E2, ID-urile sunt unice, terminațiile LF. Tipurile: 53 FACT_VERIFIED, 11 REPORTED_BY_SOURCE, 7 INFERENCE, 5 ANALOGY, 1 FACT_CONTESTED, 1 SCENE_RECONSTRUCTION; niciun UNVERIFIED.
- Citări: 21 de intrări bibliografice, toate folosite în corp, niciun număr fără intrare, 77 de trimiteri.
- Linkuri interne: unul singur, existent.
- Text ↔ `imagini.md`: diagrama folosește doar cele șase mărimi din text, fără cifre.
- Fără `[TODO]`, `[source needed]`, linkuri false sau `example.com` în draft.

## 14. Criteriile de acceptare (XV)

| # | Criteriu | Stare |
|---|---|---|
| 1 | Scenă vie, credibilă, neprezentată fals | PASS (v0.9.1: deschidere strict documentară, procesul-verbal din 30 aug. 1794; fără reconstrucție) |
| 2 | Întrebarea și diferențiatorul episodului | PASS |
| 3 | Mecanism istoric concret | PASS (aparat, vocabulare, doi oameni pe post, registre, traducere la capete; cablu, debit, condensatoare) |
| 4 | Contraexemplu / nuanță | PASS (frauda Blanc; Nijmegen; „Send faster”; traducătorii care taie; capetele liniei) |
| 5 | Dovezi accesate pentru afirmațiile esențiale | PASS (detaliile fraudei: o singură sursă detaliată, notat) |
| 6 | Comparație doar funcțională, cu diferențe | PASS |
| 7 | Relația cu site-ul explicită, suprapuneri prin link | PASS (LAB-16) |
| 8 | Surse reale, variate; verificările imposibile admise | PASS |
| 9 | Ton editorial, narativ | PASS (de confirmat de auditul extern) |
| 10 | Metadate aliniate la repo; confirmarea autorului distinctă | PASS |
| 11 | Propuneri de imagini cu verificarea iconografiei marcată | PASS |
| 12 | MASTER-SERIE și STATUS actualizate | PASS |
| 13 | Fără mențiunea cărții, fără CTA; delegarea nu transferă răspunderea | PASS (textul nu discută răspunderea; o lasă pentru E5) |

## 15. Revizia v0.9.1 (2026-12-12, seara)

Aplică deciziile lui Alex din `STATUS.md` §3 (detaliile în `change-log.md` v0.9.1).

| Verificare | Rezultat |
|---|---|
| Factuală | PASS. Singura afirmație nouă de formă („Carnot a urcat la tribună”) a fost reverificată în procesul-verbal: „Carnot monte à la tribune” (p. 111). Descrierea aparatului mutată în S1 folosește aceleași surse (C-E3-001…004). Formularea despre frauda Blanc e acum mai exactă: semnul nu era „fals” ca informație, ci străin depeșei (C-E3-060). |
| Logică | PASS. Argumentul „operatorii nu înțeleg, deci nu pot deosebi un semn străin” e intact. Puntea spre E5 e păstrată, fără mecanismul prompt injection. |
| Anti-repetiție | PASS. Absolvirea, legea din 1837, codul obiectelor, cele 121 de treceri și turnul Saint-Michel nu mai apar în E3. Sunt rezervate pentru E5 (MATRICE §G2). Deschiderea E3 nu mai seamănă cu formula E1 (scena reconstruită). Rămâne o apropiere de formula E2 (document la deschidere), asumată prin decizia lui Alex: E2 citează un rând de registru, E3 un proces-verbal de ședință. |
| Editorială proprie | Deschiderea e mai scurtă (176 de cuvinte față de ~300) și intră direct în eveniment. Riscul este că primul contact cu aparatul vine abia în S1. L-am compensat cu paragraful mutat acolo. S6 e acum una dintre secțiunile scurte (290 de cuvinte). |
| Lungime | **2.871 de cuvinte de proză**, în intervalul 2.300–3.000 (vezi tabelul de mai jos). Tăieturile propuse în §8 nu mai sunt necesare. |
| Citări | 21 de note, toate folosite; 75 de trimiteri. Du Camp: 12/75 (16%). |
| YAML | Valid (`version: 0.9.1`, `date_published: null`). |
| Audit editorial extern | Tot neefectuat. |
| Status intern | `READY_FOR_EDITORIAL_REVIEW` (neschimbat; neaprobat, nepublicat). |

| Secțiune (v0.9.1) | Cuvinte |
|---|---|
| Deschidere | 176 |
| S1 | 331 |
| S2 | 406 |
| S3 | 306 |
| S4 | 399 |
| S5 | 270 |
| S6 | 290 |
| S7 | 338 |
| S8 | 355 |

Metoda de numărare e aceeași ca la E4: scriptul exclude frontmatter-ul, tabelele, nota în italic și secțiunea „Surse și metodologie”. Pe v0.9.0 dă 3.047, față de 3.055 raportat anterior.

## 16. Revizia v0.9.2 (2026-12-13, verificare țintită, mod RESUME)

**Baza:** v0.9.1 din 1ad7aa0; `draft.md` și `claims.csv` neschimbate față de commit. **Audit extern:** inexistent.

### 16.1 Observații și status

| Criteriu (`suplimentare.md` §4) | Status | Ce s-a găsit / făcut |
|---|---|---|
| Deplasarea semnalului vs. a persoanei | ALREADY_RESOLVED | Deschiderea („fără ca vreun om să-i străbată”), curierul extraordinar la capete, Morse și poștașii. |
| Primul semnal vs. mesajul complet | RESOLVED | Exista Clark (1866), dar la Chappe diferența rămânea implicită. Acum calculul explicit, marcat ca al autorului (C-E3-079), plus diagrama „Primul semnal a ajuns…”. |
| Latență, durată, debit, nu sinonime | RESOLVED | Termen nou „durata transmiterii” (E3-R1). Celelalte apariții ale lui „rapid” rămân la nivelul surselor („vestea a ajuns în jur de o jumătate de oră”, față de o zi pentru un călăreț: comparația aparține Muzeului Poștei și rămâne atribuită; sursa nu precizează dacă jumătatea de oră privește primul semnal sau mesajul întreg, de aceea textul nu o folosește în argumentul despre latență). |
| Lungimea mesajului și operarea stațiilor intermediare | RESOLVED | Fraza despre observare/reproducere/verificare în fiecare turn (inferență din Du Camp, marcată „depindea de”); cele 44.400 de mișcări pentru 40 de cuvinte erau deja în S1. |
| Condiții de vizibilitate și operare | ALREADY_RESOLVED | Noaptea, ceața, ploile (S1, S5, tabelul); schimbul zilnic al operatorilor. |
| Recunoaștere/retransmitere vs. descifrare | RESOLVED | S3: „Recunoșteau… fiecare poziție… Nu știau ce cuvânt…”; S6: Blanc reformulat (E3-R3). |
| Limitele analogiei cu rețelele digitale și AI | PASS | Paragraful „Comparația are o limită clară” exista; Cemri reformulat (E3-R6). |
| Cifre istorice: ce măsoară sursa | PASS | 10–12 min = primul semnal (Abraham Chappe); 1 semnal/min = ritmul depeșei; 1 s = dus-întors al unui semnal (Clark), contrastat explicit cu câteva cuvinte pe minut; 8–17 cuvinte/min = debit (Bright). Nicio comparație semnal ↔ mesaj complet fără explicație. |
| Shannon și Weaver: citat, parafrază, interpretare | RESOLVED | Shannon: un citat exact („aceste aspecte semantice…”), restul parafrază atribuită; paralela cu Polibiu marcată ca lectură retrospectivă (E3-R5). Weaver: cele trei niveluri parafrazate; „Acum mă înțelegi?” e exemplul lui; aplicarea la telegraf marcată „În termenii lui Weaver” și nuanțată (E3-R7). |

**Reverificări la sursă:** nu au fost redeschise sursele (afirmațiile modificate sunt reformulări mai prudente ale acelorași pasaje sau inferențe marcate). C-E3-053 (Abraham Chappe) e baza calculului; pasajul fusese citit la 12 dec.

### 16.2 Lungime

**3.005 cuvinte de proză** cu scriptul folosit acum (v0.9.1: 2.880 cu același script; 2.871 raportat cu scriptul anterior). Creștere ~+125, din precizările cerute. Ținta 2.300–3.000, toleranța 3.300: în toleranță, ~0,2% peste plafon.

### 16.3 Imagini

| Fișier | Stare | Observații |
|---|---|---|
| `imagini/e3-coperta-operatorul-si-semnalul.webp` (+ PNG ignorat) | În repo, livrată de Alex; neaprobată pentru publicare | Verificată față de `suplimentare.md` §4.A: landscape, privire oblică din exteriorul turnului; operator vizibil, privind printr-o lunetă spre depărtare; aparat cu bârnă (regulator) și două brațe articulate; al doilea turn, mic, pe o culme din dreapta; drum șerpuit; fără cabluri, linii luminoase sau elemente digitale. **Abateri minore:** lumina e caldă, aurie, mai puțin desaturată decât cere specificația; luneta stă pe un suport la fereastra deschisă, nu „prinsă în zid” ca în Du Camp (S1); în încăpere se văd scripeți și frânghii, dar nu manipulatorul (machetă care repetă pozițiile aparatului). Relația lunetă–mecanism–încăpere e plauzibilă pentru o ilustrație conceptuală, nu exactă. Legenda „Ilustrație conceptuală…, nu o reconstituire istorică” rămâne obligatorie. |
| `imagini/semnalul-trece-sensul-la-capete.svg` (viewBox 720 × 1580 după refacere) | În repo; integrată în S3 | Rolurile corespund sistemului descris (codificare cu vocabularul la plecare, „Observă → manevrează → verifică” la stațiile intermediare, decodificare la sosire). Subtitlul „Telegraful optic Chappe · Schemă funcțională simplificată” limitează schema la acest sistem. Nu sugerează că operatorii nu recunosc semnele. Nota „Accesul separat la vocabular nu garantează, singur, confidențialitatea” e coerentă cu textul (E3-R4) și cu Blanc. Fără lacăt. Fără probleme de conținut. |
| `imagini/primul-semnal-mesajul-inca-soseste.svg` (viewBox 720 × 1080 după refacere) | În repo; integrată în S5, înaintea tabelului | Aceeași scară temporală, același început, același moment pentru primul simbol („Aceeași latență”), sosiri rare vs. dese, „Mesaj complet” la momente diferite. „Exemplu schematic, fără valori istorice” vizibil. Latența e definită „până la primul simbol, în exemplul ilustrat”, compatibil cu definiția din text. Fără probleme de conținut. |

**Lizibilitate la 360–390 px: REZOLVATĂ** (sesiunea principală, 2026-12-13: ambele SVG-uri refăcute la 720 de lățime, verificate la 390 px). Observația inițială: aceeași problemă ca la E2 (viewBox de 1200 de lățime; etichetele secundare și notele de subsol ajung la ~6–7 px). Corectura propusă: variantă îngustă (~720) sau text secundar ≥ ~36–40 de unități. La „Primul semnal…”, varianta îngustă poate păstra cele două linii una sub alta, cu 6 simboluri fiecare.

**Căi:** `./imagini/…svg` (la publicare, `images/`, vezi E2 §15.3). Imaginea documentară opțională (planșa Chappe 1840) nu e livrată; nu s-a descărcat nimic.

### 16.4 Validări locale (v0.9.2)

- YAML parsat cu `js-yaml`: `version` 0.9.2, `date_published: null`, trei intrări în `version_history`, `description` 142 de caractere.
- Citări: 21 de note, toate folosite. **Renumerotate în ordinea primei apariții** (E3-R8; mapare în `change-log.md`). Diff-ul fără numere de note confirmă că nu s-a schimbat alt text decât cel din E3-R1…R7 și R9. Ponderea Du Camp (acum nota 3) nu s-a schimbat.
- `claims.csv`: 80 de rânduri, 19 coloane, LF; C-E3-079 și 080 noi, 5 rânduri actualizate. Trimiterile `[n]` din rândurile neactualizate urmează numerotarea v0.9.1.
- Căile imaginilor din draft: ambele fișiere există. Linkuri: niciun link nou.

### 16.5 Status

`READY_FOR_EDITORIAL_REVIEW` (QA intern) pentru textul v0.9.2. Rămân: **imaginile** neaprobate (lizibilitatea pe telefon a celor două SVG-uri, verificarea iconografică a coperții față de planșele Chappe); **imaginea documentară** și drepturile ei; **aprobarea de publicare**. Audit extern: inexistent.

## 17. Revizia seriei, v0.9.3 (2026-12-13, SERIES_REVIEW + RESUME punctual)

Verificare internă a agentului, nu audit extern (E3 nu are audit extern). Detaliile pe observații: `../verificare-revizii-2026-12-13.md` (ID-urile V-E3-…).

- **Text:** „nu poate divulga ce transmite” → „nu poate divulga ce înseamnă semnalele” (S3: operatorul putea divulga pozițiile, cum arată chiar cazul Blanc; vocabularul separat nu e prezentat ca garanție); puntea spre E5, „semnal introdus din afară” → „semnal care nu aparține mesajului” (coerență cu „participantul compromis” din E5; C-E3-064 actualizat); două formule din E1 S7 reluate în S7 („moștenește, odată cu…”, „devine vizibilă când cedează”) reformulate.
- **Fără surse redeschise:** modificările restrâng formulări, nu adaugă afirmații.
- **Lungime:** +1 cuvânt.
- **Validări:** YAML parsat (`version` 0.9.3, `date_published: null`).

**Statut QA intern v0.9.3:** `READY_FOR_EDITORIAL_REVIEW`. Nu înseamnă aprobat, publicat sau auditat extern.
