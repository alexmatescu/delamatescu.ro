# Episodul 5 — Raport QA

**Draft verificat:** `draft.md` v0.9.2 (revizie după auditul extern; §15). Secțiunile 1–14 descriu verificarea v0.9.1 și sunt actualizate doar unde v0.9.2 le schimbă.
**Data verificării:** 2026-12-13
**Verificator:** agentul `infrastructurile-puterii` (RESUME pentru E5), fără subagenți. **Auditul extern a avut loc** pe v0.9.1 (`audit-extern-v0.9.1.md`, bază 6c4a6dc, verdict `NEEDS_REVISION`, A1–A8). v0.9.2 tratează A1–A8, dar **nu a fost reevaluată** extern.

---

## 0. Stări, ținute separat

| Ce | Starea | Cine o stabilește |
|---|---|---|
| **Draftul** | `Draft` v0.9.2, `date_published: null`, nepublicat. v0.9.0 fusese scris pe 2026-12-12, fără fișierele de lucru; v0.9.1 a fost verificată la sursă; v0.9.2 e revizia după auditul extern. | agentul |
| **QA intern** (acest raport) | `READY_FOR_EDITORIAL_REVIEW` pentru v0.9.2: A1–A8 tratate și verificate la sursă (§15), validările locale reluate (§13). Starea aceasta nu închide auditul extern. **Lungimea:** 4.045 de cuvinte (v0.9.1), **acceptată prin decizia autorului** (2026-12-13). v0.9.2 are **4.326** (+281, din adăugirile cerute de A1, A2, A3 și A5), plus **~50** din fraza de orientare adăugată la cererea lui Alex (≈4.376). **Lungimea v0.9.2 e acceptată de Alex** (2026-12-13: „rămâne mai mare, ca episod final de serie”). | agentul |
| **Audit editorial extern** | **A avut loc** pe v0.9.1 (2026-12-13, `audit-extern-v0.9.1.md`): `NEEDS_REVISION`, intervenții locale A1–A8. v0.9.2 nu a fost reevaluată. Închiderea observațiilor o confirmă auditorul sau Alex, nu agentul. | sesiunea principală / auditorul extern |
| **Dependențe** | E1 (v0.9.2), E2 (v0.9.2), E3 (v0.9.3) și E4 (v0.9.1) nu sunt aprobate (actualizat 2026-12-13, SERIES_REVIEW). E5 trimite la E1 (scena curierului, paiza „nu întotdeauna necesară”, fragmentarea), la E3 (frauda Blanc, Weaver) și la E4 (cele patru verigi, Weaver). Dacă acestea se schimbă la aprobare, trimiterile se reverifică (§9). | Alex |
| **Aprobarea autorului** | Textul nu e aprobat. Deschiderea cu paiza și unghiul Blanc **au fost aprobate de Alex** (2026-12-13; STATUS §3, decizia 1). `READY_FOR_EDITORIAL_REVIEW` nu înseamnă aprobat și nici publicat. | Alex |

## 1. Rezumatul verificărilor

| Domeniu | Rezultat | Observații |
|---|---|---|
| Cronologie | PASS | Verificate: 132 (Maroneia), 1251 (Möngke), 1254 (Rubrouck la curte; episodul Theodulus în anul anterior), 1260, 1261, 1269–1271 (alfabetul), 1263/1270/1281 (Kublai), Ghazan, 22 aug. 1834 – 25 aug. 1836, mai 1836, ian. 1837, 11 mart. 1837, 1837 (legea; 2 mai după CE 1891), 1949, 2012, 14 feb. 2024, 2023 (Greshake), 2025 (OWASP), 2026-07-28 (MCP), sept. 2026 (raportul). |
| Cifre | PASS cu nuanțe | 18,1 cm; 121 de semnale; 300 fr./lună, 50 fr./semnal, 1,50 fr./zi; trei feluri de paiza; trei rădăcini OWASP. Discrepanțele în §4. |
| Citări | PASS | 19 note, toate folosite, în ordinea primei apariții; 61 de trimiteri numerotate. Atwood: 11/61 (18%); pe partea istorică (notele 1–6, 12, 13, 19) 11/38 (29%), sub pragul de ~1/3. Vér: 9/61 (15%). Trei linkuri interne motivate. |
| Analogii | PASS | Șapte analogii sau interpretări, fiecare cu limita marcată (§7). Paiza nu e numită „token medieval”; Blanc nu e numit „prima injecție de prompt”. |
| Unicitatea episodului | PASS cu o observație | Patru reluări potențiale tratate (R1–R4). Suprapunerea parțială cu E3 la frauda Blanc rămâne (§9). |
| Coerența seriei | PASS | Deschiderea documentară e diferită de E2–E4; finalul revine la curierul din E1 (cerut de brief) și închide întrebarea seriei. |
| Legături reale | PASS | §10 |
| Drepturi imagini | BLOCKED (pentru publicare) | Imaginea documentară recomandată e în domeniul public (Met), de reconfirmat la descărcare. Coperta și diagrama nu sunt produse. Nu blochează revizia editorială. |
| Metadata | PASS | Frontmatter §0.3 valid (YAML parsat). `description` are 149 de caractere. `seoTitle` propus în §12. |
| Build | N/A | Draftul stă în `docs/editorial/`, care nu trece prin build. |
| Lungime | Acceptată prin decizia autorului (v0.9.1 și v0.9.2) | v0.9.1: 4.045 de cuvinte, acceptate de Alex (2026-12-13), cu T1–T9 neaplicate (§8). v0.9.2: 4.326 (+281 din revizia A1–A8) + fraza de orientare (~50), acceptate de Alex ca episod final (2026-12-13). |

## 2. Surse efectiv deschise în această sesiune (2026-12-13)

**Citite direct (text integral sau pasajul exact):**
- Met 1993.256: API-ul public (metadate, `isPublicDomain`) și instantaneul Wayback din 15.03.2026 al fișei (descrierea, inscripția). Pagina originală: 429.
- Atwood 2023 (Project Himalayan Art): eseul integral, inclusiv glosarul paginii.
- Vér 2016: pp. 46–49 și 280–281 (PDF extras local cu PDFKit).
- Polo, trad. Yule/Cordier (Gutenberg #10636): cartea II, cap. VII (tăblițele) și XXVI (curierii, grefierul).
- Rubrouck, trad. Rockhill 1900 (Internet Archive, text djvu): pp. 178–181.
- Kolb 2018 (PDF UZH): pp. 274–276 (paginile 6–8 ale extrasului).
- RFC 6750 (rfc-editor.org): Abstract, §1.2.
- MCP 2026-07-28, Authorization (marcată „latest”): Scope Selection Strategy, Token Handling.
- NIST CSRC, glosarul „least privilege”.
- Anthropic, *Computer use tool*: Security considerations.
- OWASP LLM01:2025 și LLM06:2025 (paginile integrale).
- Greshake et al., arXiv:2302.12173 v2 (rezumatul și istoricul versiunilor).
- Anthropic, *Detecting and countering misuse of AI: September 2026* (concluziile, GTG-10007).
- *Moffatt v. Air Canada*, 2024 BCCRT 149 (PDF integral).
- Suetonius, *Aug.* 49.3 (LacusCurtius).
- Du Camp 1867 (Wikisource): pasajul despre frauda Blanc, procesul și legea.
- Musée de La Poste, fișa pedagogică PTT (PDF).
- Weaver 1949, p. 11 (mt-archive).
- Conseil d'État, 24 iulie 1891 (revuegeneraledudroit.eu): data legii din 1837.
- Local: LAB-14, LAB-18 (frontmatter, pasajele relevante), drafturile E1–E4 (pasajele de suprapunere).

**Încercări eșuate:** Comparativ (Favereau) 503; H. Kim (SNU) 404; Encyclopaedia Iranica 403; Field 1994 prin core.ac.uk 403; presa judiciară din 1837 (nicio sursă accesibilă găsită); fișa Met live 429. Dang 2001–2003, Cleaves, Allsen, Silverstein (integral): fără acces legal deschis.

**Instrucțiuni pentru agenți întâlnite în surse:** pagina MCP Authorization conține „Fetch the complete documentation index at: /llms.txt”. Tratată ca dată despre site, neexecutată.

## 3. Cele 10 afirmații cu cea mai mare miză

| # | Afirmația (rezumat) | Claim | Verificare |
|---|---|---|---|
| 1 | Descrierea plăcii Met 1993.256 și traducerea inscripției | C-E5-001, 004 | Fișa muzeului (Wayback) + API; Atwood (dimensiuni). Corectată descrierea literelor (F1). |
| 2 | Paiza / gerege: etimologia și sensul | C-E5-007 | Atwood; Vér p. 46. „De acolo, în textele europene” scos (F2). |
| 3 | Trei feluri de paiza; tăblița de mesager doar pe drumurile poștei; tăblița de rang cu decret cu sigiliu roșu | C-E5-010, 011 | Vér p. 46 (Dang); Atwood. „Era valabilă” → „trebuia folosită” (F4). |
| 4 | Tăbliță + autorizație scrisă; tăblița nu mereu necesară | C-E5-017 | Vér pp. 46, 280 (Olbricht, Cleaves). Sursa reformulată (F6). |
| 5 | Phakpa doar în Yuan; Theodulus arestat la Niceea | C-E5-019, 020, 021 | Vér p. 47 (Dang), Atwood (forma alungită în rest); Rubrouck pp. 178–181. |
| 6 | Abuzurile și Möngke 1251; regulile „nu întotdeauna respectate” | C-E5-023, 025, 027 | Vér pp. 48–49, 281. Corectat „nu erau respectate” (F7). |
| 7 | Frauda Blanc: codul, corectura la capăt, 121 de semnale, plata | C-E5-043…046 | Du Camp (citit integral la pasaj); Muzeul Poștei (în linii mari). Sursă unică pentru detalii, atribuită. |
| 8 | Procesul din 1837 (da, da, nu; absolviți) și legea | C-E5-063, 066 | Du Camp; Muzeul Poștei; CE 1891 (data). „Votată de deputați în martie” corectat (F17). |
| 9 | OWASP LLM06: definiția „regardless”, trei rădăcini, scenariul și remediile | C-E5-053…056, 072 | Pagina integrală; traducerea termenului corectată (F15). |
| 10 | Moffatt v. Air Canada §27 | C-E5-067 | Decizia integrală; limitele (jurisdicție, sumă, informație) spuse în text. |

## 4. Cifre și afirmații discutabile

- **Tăblița cu gerfalcon:** Atwood o datează din 1261 ca treaptă nouă de urgență; Dang (prin Vér) spune că tipul cu tigru „a fost schimbat” în tăblița cu șoim, folosită până în 1270; Polo o descrie în anii 1280–1290 și o atribuie, în două capitole, unor posesori diferiți (baronii; curierii urgenți). Textul dă doar 1261 (Atwood) și atribuie fiecare descriere lui Polo. IN-E5-03.
- **Cap de leu (Polo) / cap de tigru (Atwood):** Polo spune „leu” pentru comandantul de zece mii; Atwood vorbește de cap de tigru pentru tăblițele de rang înalt. Textul redă formularea lui Polo, atribuită.
- **Data plăcii:** Met „late 13th century” (1267–1299); Atwood „late 13th–early 14th century”. Textul urmează fișa, nota 2 dă varianta.
- **„Bronze tablet”:** introducerea paginii Rubin spune „bronz”, legenda și Met spun „fier”. Textul spune „fier”.
- **Legea din 1837:** Du Camp: vot pe 14 martie, 112–37, camera nenumită; legea e din 2 mai 1837 (CE 1891). Amenda minimă diferă între Du Camp (100 fr.) și Muzeul Poștei (1.000 fr.). Textul nu dă nici votul, nici suma.
- **Ziua expunerii lui Gasparin:** 5 sau 6 ianuarie (transcriere ilizibilă). Textul spune „ianuarie”.
- **„Mănușile cenușii”:** Du Camp scrie „une paire de gants ou une paire de bas gris”. „Gris” poate privi doar ciorapii; lectura din titlul secțiunii e plauzibilă (opoziția cu „gants blancs”), nu sigură.

## 5. Consistența dimensională a comparațiilor cantitative

| Comparație | Unități | Rezultat |
|---|---|---|
| 300 fr./lună + 50 fr./semnal vs 1,50 fr./zi | lună vs zi | Juxtapunere a sursei (Du Camp: „c'était beaucoup pour un employé qui gagnait 1 fr. 50 par jour”). Necomparate numeric în text; cititorul poate face calculul (≈45 fr./lună). Acceptabil. |
| 132 d.Hr. → 1251 („peste un mileniu”) | ani | 1.119 ani. Corect. |
| „aproape doi ani” (aug. 1834 – mai 1836) | durată | ~21 de luni. Corect. |

## 6. Eliminate sau reformulate

Lista completă e în `change-log.md` (A: F1–F23; B: R1–R4). Niciun rând din `claims.csv` nu e eliminat; 23 sunt marcate „nuanțat”. Nicio afirmație `UNVERIFIED` în text.

## 7. Ce este numai analogie sau interpretare

- Tăblița de poștă ↔ domeniu de acces; tăblița Phakpa ↔ token legat de destinatar; tăblițele nerevocate ↔ chei nerevocate (C-E5-037). Limitele: verificarea umană vs programatică, lipsa autentificării criptografice, purtătorul care hotăra singur, agentul care interpretează (C-E5-038).
- Maroneia 132 ↔ Möngke 1251: aceeași interdicție, fără legătură istorică (C-E5-030).
- Grefierul ↔ jurnalul de execuție; retragerea tăblițelor ↔ revocarea (S10).
- Frauda Blanc ↔ injecția de instrucțiuni: parțială, spusă explicit; mai apropiată de agentul compromis (C-E5-049).
- Limita cadrului lui Weaver: lectură proprie (C-E5-042).
- C-E5-022: în v0.9.1, „Placa de aur nu folosea la nimic acolo unde Möngke nu poruncea” depășea sursa (audit A3). În v0.9.2, concluzia e prudentă: semnul dat solului nu a ținut locul scrisorilor cerute lui Theodulus. Rămâne o inferență dintr-un singur caz.
- Exemplul hotelului, cu cele trei verificări și confirmarea pentru rezervarea concretă (C-E5-078): construcție ipotetică; textul spune că mandatul nu e cerință a vreunui standard.
- Distincția instituții administrative / politice (C-E5-070): interpretare editorială, cu precizarea că declinul nu e monocauzal.

## 8. Audit editorial propriu (nu în context separat)

**Lungime:** **4.045 de cuvinte de proză** (v0.9.0: 3.954), numărate cu același script ca la E3 v0.9.1 și E4 v0.9.0 (scriptul reproduce exact cele 2.888 de cuvinte ale E4). Ținta brief-ului (MASTER-SERIE, MATRICE §J) e 2.600–3.200; toleranța de 10% duce limita la 3.520. Depășirea e de 525 de cuvinte peste toleranță.

| Secțiune | Cuvinte |
|---|---|
| Deschidere | 306 |
| S1 Tăblița nu dădea un singur drept | 513 |
| S2 Cine avea voie să ceară caii | 401 |
| S3 O cheie care deschide numai anumite uși | 389 |
| S4 De la a propune la a face | 283 |
| S5 Mănușile cenușii de la Tours | 545 |
| S6 Când eroarea devine faptă | 234 |
| S7 Aceeași autorizație, două misiuni | 169 |
| S8 Lanțul răspunderii | 414 |
| S9 Când drumul trăiește mai mult decât regulile | 208 |
| S10 Cum se recunoaște administrarea responsabilă | 292 |
| S11 Curierul și cheia | 291 |

**Tăieturi propuse (neaplicate; ordinea după raportul câștig / pierdere):**

| # | Unde | Ce | Câștig estimat |
|---|---|---|---|
| T5 | S5 | Scoaterea numelor Guibout/Lucas și a detaliilor descoperirii (mai 1836, mărturisirea) și a frazei despre plată; comprimarea celor trei surse despre injecție (OWASP, Greshake, Anthropic) la două. E și locul suprapunerii cu E3. | −150 |
| T7 | S9 | Reducerea la un paragraf: semnul fragmentat odată cu ordinea politică + distincția administrativ/politic; fraza „Ar fi greșit…” scurtată la o propoziție cu linkul. | −90 |
| T2 | S1 | Scoaterea frazei despre rangurile lui Polo (argint, aur, cap de leu); păstrarea tăbliței cu gerfalcon. Opțional, scoaterea frazei Atwood despre 1261. | −80 |
| T6 | S8 | Moffatt comprimat (fără „o susținere remarcabilă” și fără reluarea limitelor deja spuse în metodologie); procesul din 1837 fără a treia întrebare citată integral. | −70 |
| T3 | S2 | Kolb la două fraze (abuzurile + Maroneia), fără „reluând la intervale regulate”. | −50 |
| T9 | S11 | Ultimul paragraf mai scurt: lista exemplelor (Möngke, Hadrian, ministerul) e deja în S2, S5, S8. | −50 |
| T4 | S3 | Fără „Rubrouck ar fi recunoscut ideea”; paragraful de analogii comprimat. | −40 |
| T8 | S10 | Practicile ca listă mai densă, fără reluarea surselor în paranteză. | −40 |
| T1 | Deschidere | Paragraful despre formula „va muri” comprimat la o frază. | −35 |

Toate împreună: ~−605 → ~3.440 (în toleranță). Pentru a atinge 3.200, ar mai trebui scoasă S7 (utilizarea duală, 169) sau mutată într-un paragraf din S2. **Recomandare:** T5, T7, T2, T6 (−390 → ~3.655) plus T3 și T9 (−100 → ~3.555), pentru un text de sinteză care rămâne ușor peste toleranță; sau toate (~3.440). Decizia e a lui Alex (STATUS §3, decizia 2), ca la E2.

**Decizia lui Alex (2026-12-13):** lungimea actuală rămâne, ca ultim episod al seriei. Tăieturile T1–T9 **nu se aplică**; tabelul rămâne ca referință pentru auditul extern sau pentru publicare.

**Alte constatări:**
- **Deschiderea:** documentară, fără scenă reconstruită și fără dialog inventat. Singurul text citat e inscripția, în traducerea muzeului.
- **Fraze îngroșate:** niciuna. Termenii tehnici sunt în italic la prima apariție (*autentificare*, *autorizare*, *token*, *domenii de acces*, *least privilege*, *excessive agency*).
- **Întrebări retorice:** patru în deschidere (întrebările episodului, justificate de scenă), plus întrebarea seriei în final. Nicio serie de trei întrebări la final de secțiune.
- **Metafore:** dominantă, cheia care deschide numai anumite uși; secundare, corectura de la capăt și drumul care trăiește mai mult decât regulile.
- **Perspective:** mesagerul, comandantul, negustorul, clericul; localnicii rechiziționați; comunitățile scutite; Theodulus și împăratul de la Niceea; operatorii de la Tours și Bordeaux; juriul, ministrul; clientul Air Canada; titularul căsuței de e-mail din scenariul OWASP. Fără biografii inventate.
- **Diversitatea surselor:** 19 note din 17 instituții sau autori, în engleză și franceză (cu traduceri proprii semnalate în metodologie).
- **Răspunderea:** textul separă capacitatea, autorizarea, execuția, controlul, responsabilitatea organizațională și răspunderea juridică (S8) și spune explicit că delegarea execuției nu mută de la sine răspunderea. Nicio concluzie juridică universală; OWASP descris ca bune practici.

## 9. Comparație cu articolele existente

| Material | Suprapunere | Tratare în E5 |
|---|---|---|
| E1 v0.9.2 | Paiza (o frază), Suetonius, scena curierului, fragmentarea | Paiza dezvoltată (proprietar E5). Suetonius cu altă întrebare (cine răspunde). Curierul revizitat la final, cerut de brief; formula de deschidere a E1 nu e reluată. Fragmentarea doar prin trimitere. |
| E2 v0.9.0 | Kolb, Hadrian (Mykale, prețul), scutirile | Alt pasaj Kolb (Maroneia, diploma); scutirile ca privilegiu, nu ca povară. Fără cifre de cost. |
| E3 v0.9.1 | Frauda Blanc (~95 de cuvinte); Weaver | E5 dezvoltă cazul (MATRICE §G2) și trimite la E3 fără să repete fraza-argument. **Rămâne o suprapunere parțială:** E3 spune deja că semnalul „fusese deja văzut de cine nu trebuia”; E5 o reia ca problemă a corecturii (T5 o poate reduce). Weaver: doar nivelul efectului, reformulat (R1). |
| E4 v0.9.0 | Cele patru verigi; Weaver; formula „unde s-a rupt firul” | Trimitere fără redefinire; formula reformulată (R2). Tabula Rasa, AmbigDocs, Kent: nereluate. |
| LAB-18 *Agentic Visibility* | De la recomandare la tranzacție | Link în S4; E5 nu reia protocoalele de comerț. |
| LAB-14 *AI ca oglindă* | Raportul Anthropic din septembrie 2026 | Link în S7 + sursa directă (nota 17), două fraze; fără reluarea cazurilor. |
| Blog „Anatomia declinului” Ep. 3 | Fragmentarea | Link în S9, unghiul conducerii și al succesiunii. Titlul blogului („…sfâșiat după Kublai Han”) rămâne neconcordant cu corpul revizuit (decizie veche a autorului, STATUS §3). |
| LAB-17 (MCP, WebMCP) | MCP | Nelegat; E5 folosește doar pagina *Authorization*. |

## 10. Linkuri testate (2026-12-13, curl cu redirecționări, User-Agent de browser)

| URL | Rezultat |
|---|---|
| /lab/articole/de-la-mentionare-la-tranzactie-ce-inseamna-agentic-visibility | 200 |
| /lab/articole/ai-oglinda-amplificator-intentie-context-anthropic | 200 |
| /blog/anatomia-declinului-ep-3-mongolii-si | 200 |
| /lab/articole/cine-ii-da-voie-agentului-sa-actioneze | 404 (slugul e liber); 0 apariții în `docs/registru-continut.json` |
| Met (fișa live) | 429 pentru clientul automat; instantaneul Wayback 200; API 200 |
| Atwood (Rubin), Vér (Szeged), Gutenberg, Internet Archive, Kolb (UZH), rfc-editor, MCP, NIST, platform.claude.com, OWASP ×2, arXiv, Anthropic (raportul), CRT, LacusCurtius, Wikisource, Muzeul Poștei, mt-archive | 200 |

Observație: fișa Met răspunde 429 clienților automați; skill-ul de publicare trebuie să o testeze cu un browser sau să păstreze trimiterea la instantaneu. Decizia CRT e servită ca PDF.

## 11. Imagini

Specificațiile sunt în `imagini.md`:
- coperta conceptuală: placa rotundă în fața unei porți de stație, cu un fir care trece prin porți tot mai înguste, până la o fereastră de confirmare;
- imaginea documentară: placa Met 1993.256, **domeniul public** (API Met; CC0 după Rubin), de reconfirmat la descărcare;
- diagrama cerere → agent → verificare → autorizare în sistemul care execută → confirmare → acțiune → jurnal/revocare, cu rândul istoric aliniat doar pe funcție.

## 12. Input pentru `publica-articol-lab`

- **`seoTitle` propus** (titlul are 85 de caractere): **„Cine îi dă voie agentului AI să acționeze?”** (42). Alternativă: „Cine îi dă voie agentului să acționeze? Paiza și AI” (51).
- **`subtitle`:** „Infrastructurile puterii, episodul 5 din 5”.
- **`related_articles`:** LAB-18, LAB-14, blogul „Anatomia declinului” Ep. 3 (toate publicate și citate în text). La publicare, dacă E1, E3 și E4 sunt publicate, trimiterile textuale („primul episod”, „al treilea episod”, „episodul anterior”) pot primi link.
- **`date_published: null`** până la publicare.
- **Fact-check-ul live final (volatilitate HIGH/MEDIUM):**
  - C-E5-035: versiunea MCP („latest” la 2026-12-13 = 2026-07-28);
  - C-E5-040, 052: documentația Anthropic *computer use*;
  - C-E5-050, 053…056, 071, 072: ediția OWASP Top 10 pentru LLM (2025; o ediție nouă ar schimba numerotarea);
  - C-E5-060: raportul Anthropic (un raport mai nou poate fi relevant);
  - C-E5-067: *Moffatt* (eventuale decizii ulterioare);
  - C-E5-001: fișa Met (pagina live).
- **Footer:** formula standard, cu data 13 decembrie 2026 până la fact-check-ul final.

## 13. Validări locale

*Pentru v0.9.1. Validările reluate pentru v0.9.2 sunt în §15.*

- YAML frontmatter parsat (Ruby `YAML.safe_load`): OK. `version: 0.9.1`, `date_published: nil`, `subtitle` corect, 3 `related_articles`, `description` 149 de caractere.
- `claims.csv`: 76 de rânduri, toate cu 19 coloane. Antetul e identic cu cel din E4. ID-uri unice (C-E5-001…076), terminații LF. Tipuri: 45 FACT_VERIFIED, 15 REPORTED_BY_SOURCE, 11 INFERENCE, 4 ANALOGY, 1 HYPOTHESIS; niciun UNVERIFIED.
- Citări: 19 intrări bibliografice, numerotate în ordinea primei apariții, toate folosite; 61 de trimiteri.
- Linkuri interne: trei, toate existente.
- Fără `[TODO]`, `[source needed]`, linkuri false sau `example.com` în draft.

## 14. Criteriile de acceptare (XV)

| # | Criteriu | Stare |
|---|---|---|
| 1 | Scenă vie, credibilă, neprezentată fals | PASS (obiect real descris după fișă; fără reconstrucție) |
| 2 | Întrebarea și diferențiatorul episodului | PASS |
| 3 | Mecanism istoric concret | PASS (tipuri de tăblițe, decret, autorizație scrisă, retragere, reforme; codul Blanc, corectura, procesul, legea) |
| 4 | Contraexemplu / nuanță | PASS (tăblița nu era mereu necesară; regulile ignorate; Theodulus; operatorul complice; limitele Moffatt) |
| 5 | Dovezi accesate pentru afirmațiile esențiale | PASS (Blanc: sursă unică detaliată, atribuită; Dang, Silverstein, Allsen prin Vér, atribuite) |
| 6 | Comparație doar funcțională, cu diferențe | PASS |
| 7 | Relația cu site-ul explicită, suprapuneri prin link | PASS (LAB-18, LAB-14, blogul) |
| 8 | Surse reale, variate; verificările imposibile admise | PASS |
| 9 | Ton editorial, narativ | PASS (de confirmat de auditul extern; lungimea e o problemă de ritm) |
| 10 | Metadate aliniate la repo; confirmarea autorului distinctă | PASS |
| 11 | Propuneri de imagini cu verificarea iconografiei marcată | PASS |
| 12 | MASTER-SERIE și STATUS actualizate | PASS |
| 13 | Fără mențiunea cărții, fără CTA; delegarea nu transferă răspunderea | PASS |

## 15. Revizia v0.9.2 după auditul extern (2026-12-13)

**Bază:** `audit-extern-v0.9.1.md` (commit 6c4a6dc, blob 986a306). Starea locală era identică cu baza (diff gol). Fiecare reformulare propusă de audit a fost confruntată cu sursa. Cele preluate cu ajustări sunt marcate mai jos.

| Obs. | Statut | Ce s-a făcut | Verificat la sursă |
|---|---|---|---|
| A1 Token valid ≠ operație permisă | **rezolvată** | S3: verificare în două trepte; RFC 6750 §3.1 citat; MCP restrâns la HTTP, cu autorizarea opțională și refuzul la domenii insuficiente | RFC 6750 §3.1 (`insufficient_scope`); MCP 2026-07-28: *Purpose and Scope*, *Protocol Requirements* (OPTIONAL; STDIO din mediu), *Runtime Insufficient Scope Errors* (SHOULD 403) |
| A2 Mandatul legat de operația concretă | **rezolvată** | S4: paragraf cu cele trei verificări și confirmarea pentru rezervarea concretă, marcat ca exemplu, nu ca standard; S10: confirmarea „pentru acțiunea concretă” | OWASP LLM06 („review and hit 'send' on every mail”); Anthropic *computer use* (confirmarea deciziilor cu consecințe) |
| A3 Theodulus | **rezolvată, cu ajustare** | Concluzia absolută scoasă. Formularea auditului („nu a înlocuit scrisorile”) ajustată: Rubrouck nu spune că placa i-a fost prezentată lui Vatatzes, deci textul spune că relatarea tace despre greutatea plăcii la Niceea. Adăugate moartea solului și restituirea plăcii | Rubrouck, trad. Rockhill, ed. University of Washington (pasajul Theodulus: „threw him into prison”, „sent back to Mangu Chan… the bull of gold”) |
| A4 Propagare și diagnostic | **rezolvată** | S5: ce arată cazul + dependența de drepturi și controale; S6: „poate veni prea târziu ca să prevină efectul”, limitele aplicate înainte | Du Camp (mecanismul corecturii); fără date de frecvență, deci frecvența a fost scoasă |
| A5 Opțiunile OWASP | **rezolvată** | Opțiuni combinabile, cu efectul fiecăreia; „Nu sunt etapele aceluiași drum” | OWASP LLM06, *Example Attack Scenarios*: „and/or”; a treia măsură privește „every mail drafted by the LLM extension” |
| A6 Curierul în lanțul răspunderii | **rezolvată, cu ajustare** | Emitent și destinatar cu „alte roluri și alte responsabilități”; executanții supuși regulilor; agentul, cu puteri dependente de configurație. Formularea auditului („putea răspunde pentru îndeplinirea misiunii”) ajustată: pedepsele din Polo îi privesc pe alergători, nu explicit pe curierii călare | Polo, cap. XXVI (Yule/Cordier): „punish those runners who have been slack in their work” |
| A7 Formulări juridice | **rezolvată** | Du Camp atribuit, art. 177 și 179 „invocate în proces”, citatul „nu fusese prevăzut de lege”; nota 18 reformulată după propunerea auditului | Du Camp 1867 (Wikisource): verdictul și „Le cas n'avait pas été prévu par la loi”. Moffatt: PDF-ul oficial al CRT s-a deschis direct (200) pe 2026-12-13, iar §27 e confirmat. Limita de acces semnalată de audit era a auditorului; sursa oficială există și e accesibilă |
| A8 QA și STATUS | **rezolvată** | §0 și §1 sincronizate (lungimea „acceptată prin decizia autorului”, auditul extern consemnat); STATUS actualizat, cu eticheta „necomis” corectată; jurnalul vechi neatins | `git log`: dosarul E5 v0.9.1 e în 79acdc8 și 6c4a6dc |

**Corectură conexă:** S2, „îi pedepsesc pe cei care întârzie” → „pe alergătorii care și-au făcut prost treaba” (Polo, „slack”). C-E5-031.

**Concordanța cu diagramele livrate** (`imagini/`, citite, nemodificate):
- `e5-cheia-drepturile-si-mandatul.svg`: ACCES → DREPTURI → MANDAT; oprire sau clarificare; confirmarea arată hotelul, datele, prețul și condițiile. Textul S4 spune același lucru, cu precizarea diagramei că ordinea e explicativă și că mandatul nu e câmp de standard. **Concordant.**
- `e5-instructiunea-si-controlul-actiunii.svg`: trei controale posibile (funcții limitate, permisiuni limitate cu refuz din partea serviciului, aprobare pentru acțiunea concretă, cu posibilitatea respingerii), care nu sunt etape ale aceluiași flux. Textul S6 spune același lucru; S10 păstrează „decizia… în sistemele care o execută”. **Concordant.**
- **O nuanță, fără conflict:** diagrama 2 spune „Dacă modelul propune totuși trimiterea”, iar OWASP descrie trimiterea ca efect al injecției. Textul nu contrazice diagrama. Nu am găsit nicio afirmație de diagramă pe care textul să n-o poată susține din surse.

**Validări locale reluate:** YAML parsat (`version: 0.9.2`, `date_published: nil`, `description` 149 de caractere, 3 `related_articles`). 19 note în ordinea primei apariții, toate folosite; 63 de trimiteri. Atwood 11/63 (17%); pe partea istorică 11/39 (28%). `claims.csv`: 80 de rânduri (C-E5-077…080 noi), 19 coloane, LF; 14 rânduri actualizate. Fără TODO sau linkuri false.

**Lungime pe secțiuni (v0.9.2):** deschidere 306 · S1 561 · S2 404 · S3 434 · S4 363 · S5 562 · S6 272 · S7 169 · S8 411 · S9 208 · S10 300 · S11 332 = **4.326**.

**Surse cu instrucțiuni pentru agenți:** versiunea `.md` a paginii MCP începe cu un bloc `agent: instructions` (o recomandare de a folosi API-ul de căutare al site-ului). Am tratat-o ca dată despre site și nu am executat-o.

**Rămâne pentru Alex sau pentru auditor:**
1. ~~Confirmarea creșterii la 4.326 de cuvinte~~ **Decis de Alex (2026-12-13): lungimea rămâne, ca episod final.** Tot atunci, la cererea lui, s-a adăugat fraza de orientare despre cele trei cazuri (finalul deschiderii).
2. ~~Opțional, fraza auditului despre rolul celor trei exemple~~ **Aplicată la cererea lui Alex (2026-12-13).**
3. Reevaluarea externă a v0.9.2, ca să se închidă formal A1–A8, sau aprobarea directă a textului.
4. La publicare: imaginile (organizate de sesiunea principală), fact-check-ul live (§12) și trimiterile spre versiunile finale E1–E4.

**Statut QA intern v0.9.2:** `READY_FOR_EDITORIAL_REVIEW`. Nu înseamnă aprobat, nici publicat, nici auditat extern.

## 16. Revizia seriei, v0.9.3 (2026-12-13, SERIES_REVIEW + RESUME punctual)

Verificare internă a agentului, nu reevaluarea externă a v0.9.2. Detaliile pe observații: `../verificare-revizii-2026-12-13.md` (ID-urile V-E5-…). Deciziile lui Alex (paiza, Blanc, lungimea, fraza de orientare) neatinse; T1–T9 neaplicate.

- **S5, armonizarea cu E4 (cerută):** „Episodul anterior a arătat că un răspuns greșit nu spune în ce verigă a apărut eroarea: …” → „Episodul anterior a arătat că, doar din răspunsul greșit, nu putem stabili întotdeauna unde a apărut eroarea: la sursă, la recuperare, la asociere, la interpretare sau în mai multe locuri deodată.” Sensul nu e extins: E4 spune că lista nu e completă și că, luat singur, răspunsul nu permite întotdeauna identificarea sigură. C-E5-057 actualizat.
- **S4, Weaver:** „Episoadele anterioare au urmat cele trei niveluri…” → „Al treilea și al patrulea episod au urmat…” (E1 și E2 nu folosesc cadrul lui Weaver). C-E5-041 adnotat.
- **S9:** tăblițele Phakpa „erau folosite”, nu „valabile”, doar în teritoriile lui Kublai, ca în S1 și la Dang (C-E5-019).
- **Deschidere, fraza de tranziție:** „Primul episod al seriei a urmat mesajul… Acesta rămâne la poarta stației…” repeta formula deschiderii E2 („Primul episod al seriei a urmat mesajul de la o stație la alta. Acesta rămâne în urmă…”). Acum: „Să ne oprim la poarta unei stații, în clipa în care cineva arată o asemenea tăbliță și cere un cal.” Descrierea plăcii și fraza de orientare neschimbate. Legătura cu E1 rămâne în S1 și în final.
- **Verificat, fără modificări:** A1–A8 în v0.9.2 (token valid / drepturi / mandat; Theodulus; propagarea; OWASP ca opțiuni combinabile; curierul în lanțul răspunderii; Du Camp și nota Moffatt). Textul și cele două SVG-uri spun același lucru.
- **Lungime:** neschimbată (±0 cuvinte).
- **Validări:** YAML parsat (`version` 0.9.3, `date_published: null`).

**Statut QA intern v0.9.3:** `READY_FOR_EDITORIAL_REVIEW`. Reevaluarea externă a A1–A8 nu a avut loc; aprobarea autorului nu există; nepublicat.
