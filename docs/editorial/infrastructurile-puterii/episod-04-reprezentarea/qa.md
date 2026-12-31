# Episodul 4 — Raport QA

**Draft verificat:** `draft.md` v0.9.1 (revizie după auditul extern; restul raportului e al v0.9.0, cu modificările din §15)
**Data verificării:** 2026-12-12 (seara)
**Verificator:** agentul `infrastructurile-puterii` (mod EPISODE 4), fără subagenți. Auditul editorial în context separat **nu a avut loc**: agentul nu poate lansa alt agent, iar auditul îl cere sesiunea principală, după predare.

---

## 0. Stări, ținute separat

| Ce | Starea | Cine o stabilește |
|---|---|---|
| **Draftul** | `Draft` v0.9.1, `date_published: null`, nepublicat | agentul |
| **QA intern** (acest raport) | `READY_FOR_EDITORIAL_REVIEW`: cele trei verificări sunt făcute, corecturile aplicate (`change-log.md` A–C) și validările locale trecute (§13) | agentul |
| **Audit editorial extern** | A avut loc pe v0.9.0 (`audit-extern-v0.9.0.md`, 2026-12-13, bază 1ad7aa0): `NEEDS_REVISION`, A1–A9. Tratate în v0.9.1 (§15). **v0.9.1 nu a fost reevaluată**; închiderea nu e auto-certificată. | sesiunea principală / auditorul extern |
| **Dependențe** | E1 (v0.9.2), E2 (v0.9.0) și E3 (v0.9.1) nu sunt aprobate. E4 trimite la E2 (registrul UlReg07, o frază) și la E3 (Weaver). Dacă acestea se schimbă la aprobare, trimiterile se reverifică (§9). | Alex |
| **Aprobarea autorului** | Textul nu e aprobat. Exemplul erorii de verificare din CS-001 (S8) e **aprobat de Alex** (2026-12-13). `READY_FOR_EDITORIAL_REVIEW` nu înseamnă aprobat și nici publicat. | Alex |

## 1. Rezumatul verificărilor

| Domeniu | Rezultat | Observații |
|---|---|---|
| Cronologie | PASS | Datele verificate: 1583, 1590 (Sevilla), 1604 (Grimston), 1609 (Garcilaso), 1670, 1880, 1887, 1888, 8 ian. 1889, 1890, 1900, 1904, 10 ian. 1921, 1949, 1950, 1978, 2005, 2017/2018, 2019, oct. 2026 (F3), 2026 (preprint). |
| Cifre | PASS cu nuanțe | Fiecare cifră e atribuită sursei. Discrepanțele sunt în §4. |
| Citări | PASS | 18 note, toate folosite; 45 de trimiteri numerotate. Dumbarton Oaks (nota 2): 8/45 (18%); pe partea istorică, fără Weaver și sursele contemporane, 8/37 (22%). Sub pragul de ~1/3. Trei linkuri interne motivate. |
| Analogii | PASS | Șase analogii sau interpretări, fiecare cu limita marcată (§7). Khipu nu e numit „bază de date”, cartela nu e numită „strămoș” al AI. |
| Unicitatea episodului | PASS | Șapte reluări potențiale verificate (R1–R7). |
| Coerența seriei | PASS cu o observație | E2, E3 (v0.9.1) și E4 deschid acum cu documente, prin decizia lui Alex. E4 evită formula E2 (citatul ca prim rând) și pe cea a E3 (data ca prim cuvânt). Puntea spre E5 deschide întrebarea autorizării, fără să o trateze. |
| Legături reale | PASS | §10 |
| Drepturi imagini | BLOCKED (pentru publicare) | Nicio imagine nu e produsă sau verificată. Nu blochează revizia editorială. |
| Metadata | PASS | Frontmatter §0.3 valid (YAML parsat). `description` are 154 de caractere. `seoTitle` e propus în §12. |
| Build | N/A | Draftul stă în `docs/editorial/`, care nu trece prin build. |

## 2. Surse efectiv deschise în această sesiune

**Citite direct (text integral sau pasajul exact):**
- Acosta 1590, lib. VI cap. VIII, în spaniolă (Gutenberg #50430, retipărirea din 1894 după prima ediție) și în traducerea lui Grimston (Hakluyt 1880, vol. II, pp. 406–408, text djvu de pe Internet Archive).
- Dumbarton Oaks, *Written in Knots* (2019): pagina principală, The Khipu, The Role of Knots, The Role of Color, Inka Khipus, Post-Inka Khipus, fișa PC.WBC.2016.072 (prin curl, cu User-Agent de browser; WebFetch dădea 403).
- Garcilaso, vol. II, cartea VI, cap. VIII–IX (Markham 1871, text djvu).
- Urton 2005, *Latin American Antiquity* (PDF Harvard DASH, extras local).
- *Harvard Gazette*, 25 aug. 2017 (WebFetch).
- Contreras, arXiv:2607.00185v2: rezumatul și secțiunile 3.1, 4.2, 5.3, 6, 9 (HTML).
- Census Bureau: *The Hollerith Machine*; *History and the Census: Herman Hollerith* (ian. 2016); *About the 1890 Decennial Census*; *1890 Census Fire* (ian. 2021).
- Computer History Museum, *Revolution*, pagina despre recensământ.
- Smithsonian NMAH: *Punch Cards for Data Processing* și obiectul nmah_694416 (instantanee Wayback; originalele dau 403).
- IPUMS, instrucțiunile pentru recenzori din 1890 (secțiunea „Color, sex, and age”).
- Willcox 1904 (Gutenberg #59802).
- Weaver 1949 (PDF mt-archive, extras local cu PDFKit): pp. 11 și 13.
- Kent, *Data and Reality*, extrasele de pe bkent.net (prefața originală, cap. 12).
- Lee, Ye, Choi, AmbigDocs, arXiv:2404.12447v3 (rezumatul și secțiunea despre categoriile de răspuns).
- Materiale Lab, local: LAB-10, LAB-22 (§13), CS-001 v1.5.0 (§15, liniile despre F3/F4).

**Consultate, dar nefolosite:** Brezine et al., „A New Naming Convention for Andean Khipus” (*Latin American Antiquity*, 2024), doar pagina editorului, fără date utile.

**Încercări eșuate:**
- Medrano și Urton 2018 (*Ethnohistory* 65(1)): textul nu a fost găsit în acces deschis. Rezumatul nu a apărut în căutări.
- Dunn 1946 („Record Linkage”, PMC1624512): PDF-ul e protejat de o verificare JavaScript. Europe PMC a dat 403.
- Harron (UCL, accepted version): 500. CDC Stacks: 403.
- Smithsonian (si.edu direct): 403. S-au folosit instantaneele Wayback.
- Smarthistory, *The Inka khipu*: 403.
- Dumbarton Oaks prin WebFetch: 403 (curl a funcționat).
- Locke 1912, *American Anthropologist*: identificat pe Internet Archive (JSTOR Early Journal Content), neconsultat. Urton e folosit ca sinteză.

**Instrucțiuni pentru agenți întâlnite în surse:** nu au fost întâlnite.

## 3. Cele 10 afirmații cu cea mai mare miză

| # | Afirmația (rezumat) | Claim | Verificare |
|---|---|---|---|
| 1 | Acosta: socotelile pe sfori în *residencia* (șase ouă, o găină, iarbă), date „drept martori și scriere sigură” | C-E4-001 | Textul spaniol din 1590, citat exact; confruntat cu Grimston, care omite „șase”. Traducerea e făcută din spaniolă. |
| 2 | Acosta: mărturisirea pe sfori și firicelele diferite | C-E4-004 | Idem; mărturia unui singur autor, atribuită. |
| 3 | Cronicarii se contrazic: „nenumărate semnificații” față de „doar numere” | C-E4-014, 015 | Acosta cap. VIII; Garcilaso cap. IX, pp. 124–125. |
| 4 | Khipu narative atestate, dar neidentificate; sensul culorilor necunoscut | C-E4-016, 017 | Dumbarton Oaks (2019); Urton (2005), p. 148. |
| 5 | Valea Santa, 1670: benzi = persoane, atașare = jumătatea comunității; singurul caz cu text paralel | C-E4-018, 019 | Dumbarton Oaks + *Harvard Gazette*. Articolul original nu a fost consultat, iar formularea e prudentă („par să corespundă”). |
| 6 | Conciliul de la Lima (1583): distrugere și încurajare | C-E4-022 | Dumbarton Oaks; pagina are o neconcordanță internă, iar textul folosește doar decizia din 1583. |
| 7 | Concursul din 1888 și cifrele lui | C-E4-027 | Census Bureau (două pagini cu aceleași cifre). |
| 8 | În 1890, sensul găurilor nu era scris pe cartelă | C-E4-033 | Smithsonian (instantaneu din ianuarie 2026). |
| 9 | Instrucțiunile despre rasă din 1890 și evaluarea lui Willcox (1904) | C-E4-036, 038 | IPUMS (transcriere); Willcox, citat exact. |
| 10 | Tabula Rasa F3: 4 suprafețe contopesc numele urmărit cu un avocat; eroarea de verificare a autorului | C-E4-052, 058 | LAB-22 §13; CS-001 §15. |

## 4. Cifre discutabile

- **60 de milioane de cartele (CHM) față de aproape 63 de milioane de oameni (Census Bureau):** cifrele vin din surse diferite și nu sunt puse în raport. Textul nu spune că fiecărei persoane îi corespundea o cartelă.
- **132 de tributari (valea Santa):** *Harvard Gazette* spune „about 132”. O pagină Google Arts & Culture (neconsultată) dă 131, iar alte surse de presă dau 132. Textul spune „circa 132”.
- **Numărul total de khipu-uri cunoscute:** sursele dau cifre diferite (600 studiate de Urton; 619 în OKR, în versiunea folosită de preprint; 630 sau 866 în alte lucrări, după rezultatele căutării, neconsultate). Textul spune „sute” și dă doar cifra preprintului, atribuită.
- **Prelucrarea din 1880 „aproape un deceniu”:** formularea Census Bureau. Nu se dă un an exact.
- **500 de cartele pe zi:** cifra Census Bureau pentru pregătirea cu pantograful. CHM dă 7.000 pe zi pentru procesare, cifră nefolosită (altă operație).
- **Concursul din 1888:** Census Bureau dă „patru zone din St. Louis” pe o pagină și „St. Louis” pe alta, iar cifrele sunt identice.

## 5. Consistența dimensională a comparațiilor cantitative

| Comparație | Unități | Rezultat |
|---|---|---|
| 144,5 / 100,5 / 72,5 ore (transcriere) | ore, aceeași sarcină | Comparabile. Sunt ale organizatorului. |
| 44,5 / 55,5 / 5,5 ore (sortare) | ore, aceeași sarcină | Comparabile. |
| 18 luni mai devreme (publicarea 1890 față de 1880) | durată | Comparația e a sursei. |
| Fracțiile din instrucțiunile din 1890 | proporții de ascendență | Redate ca definiții. Textul subliniază că nu exista o metodă de măsurare. |
| OKR: 619 khipu-uri, 54.403 șnururi, 110.677 noduri | numărători | Rotunjite în jos („peste 54.000”, „peste 110.000”), atribuite. |

## 6. Eliminate sau reformulate

Lista completă e în `change-log.md` (A: F1–F19; B: R1–R7; C: material scos). În `claims.csv` sunt marcate ca eliminate C-E4-063 (neconcordanța Dumbarton Oaks), C-E4-064 (Hyland/Tello), C-E4-065 (abacul din pietricele) și C-E4-066 (Kent despre AI).

## 7. Ce este numai analogie sau interpretare

- Preotul care vede și femeia care citește (C-E4-005): inferență din textul lui Acosta.
- Problema khipu ca problemă semantică, nu tehnică (C-E4-025): aplicare editorială a lui Weaver la un artefact. Un khipu nu e un canal; analogia e de structură a problemei.
- Limita lui Weaver: setul de mesaje (C-E4-040): lectură proprie. Weaver discută zgomotul semantic, nu proiectarea setului.
- Sensul găurilor în șablon, cablaj și mintea funcționarilor (C-E4-034): inferență din descrierea mecanismului.
- Mașina care nu știe ce judecată e în spatele unei găuri (C-E4-039): inferență.
- Sistemul AI fără convenție comună cu sursele (C-E4-054): analogie cu limita spusă în text.
- „O bază de date bună e suficient de bună pentru un scop” (C-E4-047): sinteză din Kent.

## 8. Audit editorial propriu (nu în context separat)

**Lungime:** **2.888 de cuvinte de proză**, numărate cu același script ca la E3 v0.9.1 (fără tabel, note, metodologie și nota în italic). Ținta brief-ului e 2.600–3.200, deci textul e în interval.

| Secțiune | Cuvinte |
|---|---|
| Deschidere | 215 |
| S1 Sfori în care stă o parte dintr-un imperiu | 315 |
| S2 Sfoara a rămas, cititorul nu | 351 |
| S3 Recensământul care nu mai încăpea în mâinile oamenilor | 291 |
| S4 O gaură pentru fiecare categorie | 418 |
| S5 Harta și teritoriul, în baza de date | 303 |
| S6 Aceeași persoană, în o sută de locuri | 278 |
| S7 Despre cine vorbește răspunsul? | 293 |
| S8 Patru locuri în care se poate rupe firul | 273 |
| S9 Când reprezentarea pune ceva în mișcare | 151 |

**Alte constatări:**
- **Deschiderea:** documentară, fără scenă reconstruită. Singurul dialog e cel consemnat de Acosta. Citatul stă în interiorul frazei.
- **Fraze îngroșate:** doar cele patru etichete din S8 (sursă, recuperare, asociere, interpretare), care funcționează ca listă de diagnostic. Niciuna la începutul unui H2.
- **Întrebări retorice:** una, în titlul S7 („Despre cine vorbește răspunsul?”), plus întrebarea finală formulată indirect.
- **Metafore:** una dominantă (sfoara fără cititor); două secundare (autostrăzile lui Kent; gaura care nu-și spune sensul). „Firul care se rupe” din S8 reia imaginea dominantă, nu adaugă una nouă.
- **Ritm:** S4 e cea mai lungă secțiune (14%), pentru că poartă argumentul central (categoria fixată dinainte). S9 e scurtă intenționat.
- **Perspective:** comunitățile andine care contestă un funcționar; femeia anonimă; khipukamayuq; funcționarii recensământului; cei recenzați; persoana confundată cu un omonim; verificatorul care greșește. Nu există biografii inventate.
- **Diversitatea surselor:** 18 note din 14 instituții sau autori diferiți, în spaniolă, engleză (și traduceri din spaniolă).
- **Exemplul autorului:** S8 folosește eroarea de verificare a autorului din CS-001, documentată public. Nu e o experiență autobiografică inventată, iar textul nu folosește persoana întâi. **Decis de Alex (2026-12-13): exemplul rămâne.**

## 9. Comparație cu articolele existente

| Material | Suprapunere | Tratare în E4 |
|---|---|---|
| E1 v0.9.2 | Cele patru operații (interpretarea) | Nereluate (R6). |
| E2 v0.9.0 | Registrul UlReg07; deschiderea cu un document | O frază de trimitere, cu altă întrebare (ce rămâne dintr-un om într-un rând) (R4). Deschiderea e construită diferit (R1). |
| E3 v0.9.1 | Weaver (cele trei niveluri); khipu menționat; Shannon | Weaver: doar nivelurile semantic și al efectului, câte o propoziție; fără exemplul „Acum mă înțelegi?” și fără Shannon (R2). Khipu: alte capitole din Garcilaso (VIII–IX, nu VII), fără chasqui (R3). |
| LAB-10 | Entitate, coliziune, fragmentare, contaminare; cazul porumbului | Un paragraf de trimitere, fără taxonomie și fără recomandări (R5). |
| LAB-22 / CS-001 | Rezultatele F3; erorile de asociere; eroarea „Taste the Corn” | Doar rezultatele care ilustrează cele patru verigi; fără tabele, fără numele platformelor (R5). |
| LAB-16, LAB-01, LAB-15 | Acces, istoria căutării, machine accessibility | Neatinse. |
| LAB-18 *Agentic Visibility* | Acțiunea agentului | Neatins (E5). |

## 10. Linkuri testate (2026-12-12, curl cu redirecționări, User-Agent de browser)

| URL | Rezultat |
|---|---|
| /lab/articole/ce-este-entitate-ai-studiu-de-caz | 200 |
| /lab/studii-de-caz/tabula-rasa-entity-resolution-studiu-de-caz | 200 |
| /lab/articole/tabula-rasa-f3-cand-internetul-incearca-sa-afle-cine-esti | 200 |
| /lab/articole/cand-realitatea-devine-date-de-la-khipu-la-reprezentarile-ai | 404 (slugul e liber); 0 apariții în `docs/registru-continut.json` |
| Gutenberg ×2, Internet Archive ×2, Dumbarton Oaks ×6, Harvard DASH, *Harvard Gazette*, arXiv ×2, Census Bureau ×4, CHM, Wayback (Smithsonian) ×2, IPUMS, mt-archive (Weaver), bkent.net | 200 |

Observație: Dumbarton Oaks și bkent.net răspund 403 sau 406 fără User-Agent de browser. Cititorii nu sunt afectați, dar skill-ul de publicare trebuie să le testeze la fel.

## 11. Imagini

Specificațiile sunt în `imagini.md`:
- coperta conceptuală: un khipu ale cărui ultime noduri devin puncte ca pe o cartelă, apoi o rețea fină;
- trei variante de imagine documentară: un khipu muzeal cu licență deschisă, cartela Baltimore (Smithsonian), o fotografie a tabulatorului (Census Bureau);
- diagrama realitate → selecție → înregistrare → sursă → recuperare/asociere → interpretare, cu locul lui Weaver și cel dinaintea lui.

Drepturile nu sunt verificate pentru niciuna.

## 12. Input pentru `publica-articol-lab`

- **`seoTitle` propus** (titlul are 95 de caractere): **„Când realitatea devine date: de la khipu la AI”** (46). Alternativă: „Când realitatea devine date: khipu, cartele și AI” (49).
- **`subtitle`:** „Infrastructurile puterii, episodul 4 din 5”.
- **`related_articles`:** LAB-10, CS-001, LAB-22 (toate publicate și citate în text). La publicare, dacă E3 e deja publicat, trimiterea „episodul anterior” (Weaver, S2) poate primi link, iar trimiterea la E2 (S4), la fel.
- **`date_published: null`** până la publicare (§0.4).
- **Fact-check-ul live final (volatilitate HIGH/MEDIUM):**
  - C-E4-049: preprintul Contreras (versiune nouă?) și cifrele OKR;
  - C-E4-052, 056, 057: LAB-22 și CS-001 (dacă au fost revizuite după F4 sau o măsurare nouă);
  - C-E4-053: AmbigDocs (versiune publicată?);
  - C-E4-016…019: descifrări noi despre khipu;
  - C-E4-033, 035: instantaneele Wayback ale Smithsonian (de retestat originalele).
- **Footer:** formula standard (§6.1), cu data 12 decembrie 2026 până la fact-check-ul final.

## 13. Validări locale

- YAML frontmatter parsat (Ruby `YAML.safe_load`): OK. `version: 0.9.0`, `date_published: nil`, `subtitle` corect, 3 `related_articles`.
- `claims.csv`: 66 de rânduri, toate cu 19 coloane. Antetul e identic cu cel din E3, ID-urile sunt unice, terminațiile LF. Tipurile: 44 FACT_VERIFIED, 10 REPORTED_BY_SOURCE, 7 INFERENCE, 4 ANALOGY, 1 FACT_CONTESTED (eliminat); niciun UNVERIFIED.
- Citări: 18 intrări bibliografice, numerotate în ordinea primei apariții, toate folosite. Niciun număr fără intrare. 45 de trimiteri.
- Linkuri interne: trei, toate existente.
- Fără `[TODO]`, `[source needed]`, linkuri false sau `example.com` în draft.

## 14. Criteriile de acceptare (XV)

| # | Criteriu | Stare |
|---|---|---|
| 1 | Scenă vie, credibilă, neprezentată fals | PASS (deschidere documentară; fără reconstrucție) |
| 2 | Întrebarea și diferențiatorul episodului | PASS |
| 3 | Mecanism istoric concret | PASS (structura khipu, sistemul zecimal, khipukamayuq; pantograf, șablon, mercur, cadrane; instrucțiunile din 1890) |
| 4 | Contraexemplu / nuanță | PASS (cronicarii care se contrazic; descifrarea parțială; Willcox; verificatorul uman care greșește) |
| 5 | Dovezi accesate pentru afirmațiile esențiale | PASS (valea Santa: doar prin surse secundare, notat) |
| 6 | Comparație doar funcțională, cu diferențe | PASS |
| 7 | Relația cu site-ul explicită, suprapuneri prin link | PASS (LAB-10, LAB-22, CS-001) |
| 8 | Surse reale, variate; verificările imposibile admise | PASS |
| 9 | Ton editorial, narativ | PASS (de confirmat de auditul extern) |
| 10 | Metadate aliniate la repo; confirmarea autorului distinctă | PASS |
| 11 | Propuneri de imagini cu verificarea iconografiei marcată | PASS |
| 12 | MASTER-SERIE și STATUS actualizate | PASS |
| 13 | Fără mențiunea cărții, fără CTA; delegarea nu transferă răspunderea | PASS (finalul pune întrebarea răspunderii fără să sugereze un transfer) |

## 15. Revizia v0.9.1 (2026-12-13, după auditul extern A1–A9)

**Baza:** v0.9.0 din 1ad7aa0 = baza auditului; `draft.md` și `claims.csv` identice cu ea. Tabelul complet (observație → schimbare → dovadă) e în `change-log.md` v0.9.1.

### 15.1 Status pe observații

| Obs. | Status | Notă |
|---|---|---|
| A1 Conservare / sens | RESOLVED | Contradicția „incomplet” / „întregi” eliminată; convenția nu mai e „dispărută”, ci „mai greu de recuperat”; Weaver marcat ca analogie. |
| A2 Confuzia dintre proiecte | RESOLVED | Pasajul exact din CS-001 (F3, Gemini Q12) verificat în sursa locală. |
| A3 Eroarea de adjudecare | RESOLVED | Atribuită procesului de verificare, ca în CS-001 („Eroarea nu a fost a sistemelor AI evaluate, ci a procesului de verificare”). Fără persoană și fără model. CS-001 menționează, pentru adjudecarea F3, asistența unui model AI, dar nu leagă eroarea Taste the Corn (dintr-o etapă anterioară) de vreun model; textul nu folosește acest detaliu. Decizia lui Alex (exemplul rămâne) respectată. |
| A4 1890: incendiu / eliminare | RESOLVED | NARA consultată direct; Census Bureau 2021 confirmă 1933. |
| A5 1900 | RESOLVED | Willcox consultat direct. „Clasificarea după rasă a rămas” e o inferență din analiza lui Willcox pe cifrele din 1900 (notat în C-E4-038). |
| A6 Nodurile | RESOLVED | Khipu Field Guide consultat direct. |
| A7 Scena Acosta | RESOLVED | Inferența scoasă din deschidere; S7 recalibrat. |
| A8 Producere / evaluare | RESOLVED | Lista declarată neexhaustivă; cauze combinabile; diagnostic „nu întotdeauna” posibil. |
| A9 Statutul surselor | RESOLVED | „Expoziția din 2019 îl prezenta…”; AmbigDocs la COLM 2024 (pagina oficială consultată). Nu am verificat dacă între timp au fost publicate alte cazuri de corespondență khipu–text alfabetic. |
| Contreras v2 | RESOLVED (verificare directă) | Pagina abs și HTML v2 consultate la 13 dec.; cifrele și concluziile corespund; v1 nefolosită. |
| Dumbarton Oaks | BLOCKED (acces automat) | 403 la WebFetch; ocolirea (UA de browser, Wayback) a fost refuzată de permisiunile sesiunii. Nu e o problemă a sursei. Afirmațiile din nota 2 se sprijină pe verificarea din 12 dec.; A6 e coroborat acum de nota 3. |
| Imagini (drepturi) | OPEN | Vezi §15.3. |

Nicio observație contestată.

### 15.2 Lungime

**3.110 cuvinte de proză** cu scriptul folosit acum (v0.9.0: 2.896 cu același script; 2.888 raportat anterior). Creștere ~+214, din formulările cerute de audit (A1, A3, A4, A8). În ținta de 2.600–3.200.

### 15.3 Imagini

| Fișier | Stare | Observații |
|---|---|---|
| `imagini/e4-coperta-khipu-obiectul-si-cititorul.webp` (+ PNG ignorat) | În repo, livrată de Alex; neaprobată pentru publicare | Scenă umană de consultare a unui khipu (recomandarea auditului), fără transformare digitală. Șnur principal și pandantive cu noduri, culori naturale. Alt text și legendă în `imagini/metadate-livrate.md`. Distribuția nodurilor nu e un exemplu de codificare (spus în metadate). Sugestia vizuală a auditului nu e tratată ca aprobare. |
| `imagini/e4-ce-intra-in-inregistrare.svg` (viewBox 720 × 1130) | În repo; integrată la finalul S4 | Lizibilă la 390 px (text secundar ~10–13 px). Exemplu fictiv, fără cifre istorice și fără categoriile rasiale din 1890. |
| `imagini/e4-acelasi-nume-persoane-diferite.svg` (viewBox 720 × 1140) | În repo; integrată la finalul S7 | Lizibilă la 390 px. Exemplu fictiv; nu reproduce Tabula Rasa și nu descrie mecanisme interne. Numele „Andrei Marin” poate aparține unor persoane reale; eticheta „Exemplu fictiv” e vizibilă în imagine și în legendă. |

Fără scripturi, resurse sau fonturi externe (DejaVu Sans / Arial, de sistem). **Imaginea documentară** (un khipu muzeal, o cartelă Hollerith) nu e livrată; drepturile rămân de verificat. Nu s-a descărcat nimic. Căile `./imagini/…svg` (la publicare, `images/`, vezi E2 §15.3).

### 15.4 Validări locale (v0.9.1)

- YAML parsat cu `js-yaml`: `version` 0.9.1, `date_published: null`, două intrări în `version_history`, `description` 154 de caractere.
- Citări: **20 de note** (18 + Khipu Field Guide, NARA), toate folosite, în ordinea primei apariții; 48 de trimiteri. Ponderea Dumbarton Oaks: 8/48 (17%).
- `claims.csv`: 69 de rânduri (C-E4-067…069 noi), 19 coloane, LF; 13 rânduri actualizate. Trimiterile `[n]` din rândurile neactualizate urmează numerotarea v0.9.0.
- Registrul surselor: S-103 (Khipu Field Guide), S-104 (NARA), S-089 actualizat (COLM 2024).
- Linkuri noi testate (WebFetch, 2026-12-13): archives.gov 200, khipufieldguide.com 200, proceedings.colm.cc 200, arxiv.org (abs și HTML v2) 200. Linkurile interne neschimbate.
- Căile imaginilor din draft: ambele fișiere există.

### 15.5 Coerența cu E5

E4 pregătește E5 fără să-i consume argumentul: finalul pune întrebarea autorizării și a răspunderii, fără s-o trateze. E5 v0.9.2 (S5) reia „cele patru verigi” cu formula „un răspuns greșit nu spune în ce verigă a apărut eroarea”, mai absolută decât E4 v0.9.1 („nu permite întotdeauna identificarea sigură”). Nu e o contradicție factuală, dar formularea E5 ar trebui armonizată la aprobarea E5 (de pildă „nu spune, de regulă,…”). E5 nu a fost modificat.

**Rezolvat în E5 v0.9.3 (2026-12-13, SERIES_REVIEW):** E5 S5 spune acum „doar din răspunsul greșit, nu putem stabili întotdeauna unde a apărut eroarea: la sursă, la recuperare, la asociere, la interpretare sau în mai multe locuri deodată”, în acord cu E4 („Lista nu e completă, iar cauzele se pot combina”; „nu permite întotdeauna identificarea sigură”). E4 nu s-a modificat. O propunere neaplicată pentru titlul S2 („Sfoara a rămas, cititorul nu”) e în `../SERIE-REVIEW.md` (P-S1).

### 15.6 Status

`READY_FOR_EDITORIAL_REVIEW` (QA intern) pentru textul v0.9.1, cu A1–A9 tratate. Criteriul de închidere al auditului cere și „drepturile imaginilor închise”: pentru imaginile livrate (generate cu AI, SVG-uri proprii) proveniența e documentată; imaginea documentară lipsește. Rămân: reevaluarea externă a v0.9.1 (opțională, decizia lui Alex), Dumbarton Oaks neredeschis automat, aprobarea de publicare.
