# Episodul 2 — Raport QA

**Draft verificat:** `draft.md` v0.9.0
**Data verificării:** 2026-12-12
**Verificator:** agentul `infrastructurile-puterii` (mod EPISODE 2), fără subagenți. Auditul editorial în context separat **nu a avut loc** (agentul nu poate lansa alt agent; îl cere sesiunea principală, după predare).

---

## 0. Stări, ținute separat

| Ce | Starea | Cine o stabilește |
|---|---|---|
| **Draftul** | `Draft` v0.9.0, `date_published: null`, nepublicat | agentul |
| **QA intern** (acest raport) | `READY_FOR_EDITORIAL_REVIEW`: cele trei verificări făcute, corecturile aplicate (`change-log.md` A–C), validările locale trecute (§13) | agentul |
| **Audit editorial extern** | Nu a avut loc. QA-ul intern nu e un audit independent. | sesiunea principală / auditorul extern |
| **Dependență** | E1 nu e aprobat (v0.9.2). Dacă E1 se schimbă la aprobare (deschidere, final, cifre), anti-repetiția E2 trebuie reverificată. | Alex |
| **Aprobarea autorului** | Nu există. `READY_FOR_EDITORIAL_REVIEW` nu înseamnă aprobat și nici publicat. | Alex |

## 1. Rezumatul verificărilor

| Domeniu | Rezultat | Observații |
|---|---|---|
| Cronologie | PASS | Möngke 1251–1259; Sagalassos 14–19; Hadrian/Mykale 129; Skaptopara 238; Nerva 97; 1312 (Yuan); Pony Express apr. 1860 – oct. 1861; cablul 1866, scăderile până în 1884; IEA aprilie 2026; CSO 7 iulie 2026; LBNL dec. 2024 și iun. 2026; PUCO 9 iulie 2025. |
| Cifre | PASS cu nuanțe | Fiecare cifră e atribuită sursei. Cifrele ipotetice sunt marcate. Discrepanțele sunt în §4. |
| Citări | PASS | 20 de note, toate folosite; 42 de trimiteri numerotate în corp. Vér: 9/42 (21%); pe partea istorică (notele 1–10) 9/26 (35%, ușor peste pragul de ~1/3, vezi §8). IEA: 6/42 (14%); pe partea contemporană 6/16 (38%). |
| Analogii | PASS | Trei analogii, fiecare cu limita în aceeași frază sau în paragraful următor (§7). Fără echivalarea obligațiilor istorice cu salariile sau tarifele moderne. |
| Unicitatea episodului | PASS | Două reluări din E1 găsite și corectate (R1, R2). Telegraful apare doar ca tarif și capacitate. Paiza, inspecțiile, grefierul, Möngke 1251: neatinse (E5). |
| Coerența seriei | PASS | Deschidere documentară, diferită de E1 (întrebare + scenă reconstruită). Finalul nu reia „Cine ține caii pregătiți?”. Puntea spre E3 deschide exact întrebarea episodului 3. |
| Legături reale | PASS | §10 |
| Drepturi imagini | BLOCKED (pentru publicare) | Nicio imagine produsă sau verificată. Nu blochează revizia editorială. |
| Metadata | PASS | Frontmatter §0.3 valid (YAML parsat). `description` 149 de caractere. `seoTitle` propus (§12). |
| Build | N/A | Draftul stă în `docs/editorial/`, care nu trece prin build. |

## 2. Surse efectiv deschise în această sesiune

**Citite direct (text integral sau pasajul exact):**
- Vér 2016 (S-002): PDF descărcat și extras local; pp. 24–25, 44–57, 64–71, 104–106, 226–230.
- *Istoria secretă* §279–281 (S-001), PDF-ul oglindă Fordham, pp. 202–205.
- Marco Polo II.26 și notele 1–7 (S-006), Gutenberg #10636.
- Kolb 2018 (S-038), PDF integral (Universitatea din Zürich).
- Fișa edictului de la Sagalassos (S-014), Heurist.
- Harvard Art Museums 1974.27.68 (S-051).
- USPS Historian, *The Pony Express* (S-039).
- *Scientific American*, aug. 1866 (S-040); Glover, instantaneu Wayback (S-041); PBS (S-042).
- Jevons 1865, cap. VI (S-043), text OCR Internet Archive.
- IEA, *Key Questions on Energy and AI*, rezumatul executiv integral și comunicatul din 16 aprilie 2026 (S-045); IEA WEO 2026, rezumatul executiv (S-048).
- Anthropic 2025 (S-021), pasajul despre tokeni.
- CSO Irlanda 2026 (S-047); LBNL 2024, pp. 55–56 (S-046); LBNL 2025 Update, integral prin extras automat (S-052).
- PUCO, buletinul din 9 iulie 2025 (S-049); *Utility Dive* (S-050); POWER Magazine, pasajul despre audieri (S-053).

**Doar rezumat:** Sorrell 2009 (S-044).

**Încercate fără succes** (detalii în registrul surselor, secțiunea E): National Postal Museum (403), atlantic-cable.com direct (403), Econlib (403), Fitzwilliam (certificat TLS), tariful AEP Ohio (timeout). Fără acces legal deschis: Allsen 1987, Matsui 2004/2008/2014, Liu 2005, Kolb 2000, Hauken 1998.

Nicio lucrare cunoscută doar prin altă sursă nu e prezentată ca citită: Allsen, Matsui, Liu și izvoarele chinezești sunt atribuite lui Vér; Hauken și edictul de la Mykale, lui Kolb; relatarea despre curierii tibetani, lui Yule.

**Instrucțiuni pentru agenți în surse:** niciuna întâlnită în paginile consultate pentru E2.

## 3. Cele 10 afirmații cu cea mai mare miză

| # | claim_id | Afirmație | Verificare | Decizie |
|---|---|---|---|---|
| 1 | C-E2-001/002 | Registrul UlReg07: șase cai pentru solul Kıdatı, dați de șase oameni numiți; 52 de rânduri, șase mâini; probabil ținut într-o stație | Vér p. 230 (traducerea), pp. 69–70 (analiza) | acceptat; „probabil” atribuit lui Vér |
| 2 | C-E2-013/015 | Livrările socotite în contul unei dări (*kupčir*) → costul „gratuit” reapare ca venit pierdut | Vér pp. 53–54, 57, 64–65 (Matsui) | acceptat ca lectură Matsui–Vér; generalizarea restrânsă la actele citate |
| 3 | C-E2-005 | Polo: „costisitor” și „nu-l costă nimic pe împărat”; comunitățile dau cai | Polo II.26, text principal | acceptat ca afirmație a sursei |
| 4 | C-E2-010 | Rotația 200/200 și bărcile ținute gata | Polo II.26, pasaj Ramusio | acceptat, cu marcarea tradiției Ramusio în text |
| 5 | C-E2-022/023 | Skaptopara (238); Kolb: obligația acceptată, excesele contestate; Hadrian 129 | Kolb pp. 3, 6–8 | acceptat, atribuit lui Kolb |
| 6 | C-E2-025 | Pony Express: 5 $ / jumătate de uncie vs. ≤10 cenți; cheltuielile neacoperite | USPS Historian 2008 | acceptat |
| 7 | C-E2-032/037 | IEA: 485 → 950 TWh; energia per sarcină −≥1 ordin de mărime/an | IEA aprilie 2026, ediția curentă la 2026-12-12 (WEO 2026 nu actualizează cifra) | acceptat; juxtapunerea fără afirmație cauzală |
| 8 | C-E2-035/036 | Jevons 1865 (citat); Sorrell 2009 (dovezi neconcludente) | Jevons pp. 103–105; rezumatul Sorrell | acceptat |
| 9 | C-E2-040 | Irlanda: 23% din electricitatea contorizată (2025) | CSO, 7 iulie 2026 | acceptat |
| 10 | C-E2-046/047 | Ohio: tarif cu plată minimă de 85%, până la 12 ani | Buletinul PUCO + *Utility Dive* + POWER | acceptat; termenii din presa de specialitate, nu din tarif (timeout) |

### Observații AEP Ohio (decizia autorului, 2026-12-12: exemplul rămâne)

- **Ce e verificat la sursa oficială:** buletinul PUCO din 9 iulie 2025 (C-E2-046): ordinul cere AEP Ohio tarife specifice pentru centrele de date, ca să protejeze ceilalți clienți de riscul costurilor pentru infrastructură subutilizată. În text, ordinul e atribuit comisiei (nota [19]).
- **Ce vine doar din presa de specialitate:** termenii tarifului (centre noi > 25 MW, plată lunară ≥ 85% din capacitatea contractată, până la 12 ani, 4 ani de creștere, taxă de ieșire) și opoziția Data Center Coalition (C-E2-047, *Utility Dive* 10 iul. 2025, confirmat de POWER). În text, termenii sunt atribuiți explicit publicației *Utility Dive* (nota [20]). Tariful propriu-zis (dosarul 24-508-EL-ATA) n-a putut fi deschis (timeout); termenii rămân `REPORTED_BY_SOURCE` și se confruntă cu tariful la fact-check-ul final.
- **Limita de transfer:** e un caz american, într-un cadru de reglementare specific (comisie de stat, utilitate integrată). Nu e prezentat ca regulă generală și nu se extrapolează la România sau UE; rolul lui în text e doar să arate o alocare explicită a costului de disponibilitate.
- **Limita analogiei:** paralela cu cotele lui Ögödei e funcțională (cine plătește capacitatea ținută gata), nu de legitimitate; textul spune explicit diferența (poruncă sub pedeapsă vs. procedură publică cu audieri și opoziție).
- **Volatilitate:** ridicată. Tariful poate fi modificat, contestat sau extins; la publicare se verifică dacă ordinul e încă în vigoare și dacă au apărut decizii ulterioare.

## 4. Cifre discutabile

- **Tariful cablului din 1866:** Glover dă 20 £ pentru ≤20 de cuvinte; PBS dă 10 $ pe cuvânt, cu minimum 10 cuvinte. *Scientific American* confirmă 20 £ pentru 20 de cuvinte după tariful publicat. Articolul folosește lirele (două surse); cifrele PBS în dolari sunt lăsate deoparte.
- **Gradul de utilizare de 5% (1867):** sursă unică (PBS), atribuită explicit în text și marcată în nota 10.
- **600 TWh (WEO 2026):** IEA nu precizează dacă e economie anuală sau cumulată; textul păstrează ambiguitatea („reprezintă circa 600 TWh”).
- **Data comunicatului CSO:** antetul paginii afișează 7 iulie 2025, textul 7 iulie 2026; datele sunt pentru 2025. Nota 15 folosește 7 iulie 2026.
- **Rațiile (Matsui):** cunoscute doar prin Vér; 1 *jin* = 596,82 g (Vér), rotunjit în text la „în jur de 600 de grame”.
- **Tokenii agenților (~4×, ~15×):** date ale furnizorului despre propriul sistem; tokenii nu sunt energie, iar textul nu face conversia.

## 5. Consistența dimensională a comparațiilor cantitative

| Comparație | Unități | Rezultat |
|---|---|---|
| Stația ipotetică: 100 unități / 50 mesaje = 2; / 500 = 0,2 | unități de cost pe mesaj | Corect; „scade de zece ori” corect |
| Tabelul ipotetic: 10 × 100 = 1.000; 1 × 3.000 = 3.000; 1 × 500 = 500 | cost = cost unitar × volum | Corect |
| IEA 485 TWh (2025) → 950 TWh (2030) | TWh/an, toate centrele de date | Compatibile între ele |
| „~3% la nivel mondial” vs. „23% în Irlanda” | ponderi | Numitori diferiți (cererea mondială proiectată în 2030 vs. consumul contorizat al Irlandei în 2025); textul nu le pune într-un raport numeric, ci le contrastează calitativ („parte mică” / „local, ponderea poate fi alta”) |
| 600 TWh vs. consumul anual al centrelor de date | TWh | Comparația e a IEA, redată ca atare |
| 66 vs. 21,2 mld. litri (SUA) | litri/an, consum direct | Compatibile; consumul indirect e menționat separat, fără cifră |
| Tariful cablului: 20 £/20 de cuvinte (1866) → 3 £ 7s 6d/10 cuvinte (c. 1869) → 1s 8d/cuvânt (1884) | monedă pe mesaj / pe cuvânt | Nu sunt convertite într-un raport în text; doar enumerate |
| Pony Express 5 $ / jumătate de uncie vs. 10 cenți (poșta obișnuită) | dolari pe scrisoare | Comparația e a sursei (USPS) |
| Energia per sarcină −10×/an vs. consumul total ×2 în cinci ani | rată anuală vs. total | Juxtapunere calitativă, fără calcul care să le combine |

## 6. Eliminate sau reformulate

Lista completă, cu motivul, e în `change-log.md` (A: F1–F18; B: R1–R2; C: tăieturi; D: material scos). Rânduri eliminate în `claims.csv`: C-E2-051 (pierderea per scrisoare, neconfirmată), C-E2-052 (cifrele PBS în dolari), C-E2-053 (densitatea rack-urilor, nerelevantă). Nicio afirmație `UNVERIFIED` nu a rămas în text.

## 7. Ce este numai analogie sau interpretare

- Caii la păscut ↔ capacitatea electrică supradimensionată (C-E2-034), cu limita: poruncă vs. contract și reglementare.
- Cotele lui Ögödei ↔ tariful din Ohio (C-E2-048), cu limita legitimității.
- Irlanda ↔ stațiile Yam: costul cade pe locurile unde stau stațiile (C-E2-050).
- Costul „gratuit” reapărut ca venit pierdut (C-E2-015): interpretare pe documentele citate, nu pe tot imperiul.
- Fiecare scutire mută povara (C-E2-017); fluxul costului „revine des” (C-E2-007); munca mutată în centrale, mine, șantiere (C-E2-028): interpretări marcate ca atare.
- Cele patru tipuri de cost (C-E2-011) și cele trei roluri (beneficiar, plătitor, purtător de risc): cadre explicative proprii, nu taxonomii dintr-o sursă.

## 8. Audit editorial propriu (nu în context separat)

**Lungime:** **2.997 de cuvinte de proză** (numărare automată; aceeași metodă dă 2.884 pentru E1 v0.9.2, față de 2.893 numărate în sesiunea E1). Ținta brief-ului e 2.200–2.800; textul e la ~7% peste plafon, sub toleranța de ~10% (3.080). Nu am tăiat mai mult, ca să nu pierd nuanța Kolb (contraexemplul cerut de criteriul 4) sau cazul Ohio (răspunsul la întrebarea seriei).

| Secțiune | Cuvinte |
|---|---|
| Deschidere | 225 |
| S1 Curierul pleacă. Costul rămâne. | 266 |
| S2 Economia ștafetei | 296 |
| S3 Cine plătea? | 657 |
| S4 Ce a dispărut din drum | 138 |
| S5 Din drumuri în cabluri și centre de date | 359 |
| S6 Mai ieftin pe operație, mai scump în total | 351 |
| S7 Sacrificiul mutat, nu eliminat | 301 |
| S8 Beneficiar, plătitor, purtător de risc (cu finalul) | 404 |

**Tăieturi posibile, dacă auditorul le cere (~100–200 de cuvinte):** paragraful *šigüsü* (~55), propoziția *Scientific American* (~25), paragraful materialelor din S7 (~70), a doua jumătate a explicației lui Jevons (~40).

**Alte constatări:**
- **Deschiderea** e documentară: un rând real dintr-un registru, cu nume reale. Respectă regula „fără personaje nominale inventate”; nu atribuie oamenilor trăiri.
- **Scena** nu e reconstruită; singura notă de evocare e în copertă (conceptuală).
- **Fraze îngroșate la H2:** niciuna (opțional în serie; nicio secțiune nu răspunde unei întrebări directe care s-o ceară).
- **Întrebări retorice:** două („Cine plătește, atunci…?”, „Ce se întâmplă când plătește direct…?”), fiecare urmată imediat de material, nu de alte întrebări.
- **Metafore:** una dominantă (capacitatea care așteaptă), una secundară (nota de plată care nu ajunge la beneficiar); „rubrica contabilității” e o imagine de o frază.
- **Risc rămas:** S3 e cea mai lungă secțiune (22%) și are cele mai multe nume proprii. Un auditor ar putea cere împărțirea ei (Yam / Roma).
- **Diversitatea surselor:** Vér la 35% pe partea istorică (prag ~1/3). Alternativele (Allsen, Matsui, Olbricht) nu sunt în acces deschis. Pentru E5, istoria mongolă ar trebui sprijinită pe alte surse (Atwood, Allsen, catalogul Met pentru paiza).

## 9. Comparație cu articolele existente

| Material | Suprapunere | Tratare în E2 |
|---|---|---|
| E1 v0.9.2 (nepublicat) | Cote, 20 de îngrijitori, povara, legăturile la curte, Polo II.26 | Cei 20 de îngrijitori scoși (R1); legăturile la curte devin trimitere (R2); cotele, sfoara, rotația, bărcile, „nu-l costă nimic” sunt folosite pentru prima dată ca structură de cost (matricea C). Trimiterea la E1 e textuală, fără link (E1 nepublicat). |
| LAB-24 *Costurile AI* | 485/950 TWh; rebound într-un paragraf; alocarea costurilor depinde de politici | Link motivat în S5. E2 repetă doar cifrele IEA necesare contextului; nu reia energia per prompt, costurile de antrenare, finanțarea, prețurile API. Contribuții noi: Jevons și Sorrell, exemplul aritmetic, multiplicatorul de tokeni al agenților, costul disponibilității, Irlanda, apa (LBNL), Ohio. |
| Blogul „Anatomia declinului” Ep. 3 | — | Neatins. |
| LAB-18 *Agentic Visibility* | Agenții care execută | Neatins (E5). |

## 10. Linkuri testate (2026-12-12, curl cu redirecționări, User-Agent de browser)

| URL | Rezultat |
|---|---|
| /lab/articole/costurile-ai-variatii-finantari-plata-la-cine (singurul link intern) | 200; fișierul există în `src/content/lab/articles/24.…` |
| /lab/articole/pretul-vitezei-de-la-caii-imperiilor-la-centrele-de-date | 404 (slugul e liber); 0 apariții în `docs/registru-continut.json` |
| Vér, Polo, Kolb, Heurist, Harvard, USPS, *Scientific American*, Wayback (Glover), PBS, IEA ×2, Jevons (Archive), RePEc (Sorrell), Anthropic, CSO, LBNL 2024, PUCO, *Utility Dive*, POWER | 200 |
| eScholarship (LBNL 2025) | 202 (pagina se servește) |
| Western CEDAR (*Istoria secretă*) | 401 pentru clientul automat, ca la E1; textul a fost citit prin PDF-ul oglindă Fordham. De verificat manual în browser la publicare. |

## 11. Imagini

`imagini.md`: coperta conceptuală (stația după plecarea curierului ↔ centrul de date noaptea), trei variante de imagine documentară (manuscrisul UlReg07, moneda lui Nerva, presa din 1866), diagrama costurilor pe două benzi, cu legenda care separă istoria de analogie. **Nicio imagine nu e disponibilă pentru publicare.** Drepturile pentru moneda Harvard („personal, noncommercial use”) cer probabil o cerere de licență.

## 12. Input pentru `publica-articol-lab`

- **`seoTitle` propus** (titlul are 66 de caractere): **„Prețul vitezei: de la caii imperiilor la centrele de date”** (57). Păstrează structura titlului și scoate doar „energia”. Alternativă: „Prețul vitezei: caii imperiilor și centrele de date” (51).
- **`subtitle`:** „Infrastructurile puterii, episodul 2 din 5”.
- **`related_articles`:** doar LAB-24 (publicat, citat în text). La publicare, dacă E1 e deja publicat, trimiterea textuală din deschidere și din S3 („Primul episod…”) poate primi link, iar E1 poate intra în `related_articles`.
- **`date_published: null`** până la publicare (§0.4).
- **Fact-check-ul live final (volatilitate HIGH/MEDIUM):** C-E2-032, 033, 037, 043 (IEA: verifică dacă a apărut o ediție nouă), C-E2-038 (Anthropic), C-E2-040 (CSO), C-E2-046/047 (tariful AEP Ohio, de confruntat direct cu tariful, inaccesibil azi), C-E2-041/042 (LBNL). CEDAR (401 la clientul automat).
- **Footer:** formula standard (§6.1), cu data 12 decembrie 2026 până la fact-check-ul final.

## 13. Validări locale

- YAML frontmatter parsat (Ruby `YAML.safe_load`): OK; `version: 0.9.0`, `date_published: nil`, `subtitle` corect.
- `claims.csv`: 53 de rânduri, toate cu 19 coloane (aceeași schemă ca E1), ID-uri unice, terminații LF.
- Citări: 20 de intrări bibliografice, toate folosite în corp; niciun număr fără intrare; 42 de trimiteri.
- Linkuri interne: un singur link, existent în sursă.
- Text ↔ `imagini.md`: diagrama folosește doar categoriile din text; fără cifre.
- Fără `[TODO]`, `[source needed]`, linkuri false sau `example.com` în draft.

## 14. Criteriile de acceptare (XV)

| # | Criteriu | Stare |
|---|---|---|
| 1 | Scenă vie, credibilă, neprezentată fals | PASS (documentară) |
| 2 | Întrebarea și diferențiatorul episodului | PASS |
| 3 | Mecanism istoric concret | PASS (cote, rații, rotație, compensare prin impozit, tarife romane) |
| 4 | Contraexemplu / nuanță | PASS (Kolb: plătitorii care câștigau; Pony Express: utilizatorul care plătește; Sorrell: rebound-ul nu e lege; WEO: proporțiile) |
| 5 | Dovezi accesate pentru afirmațiile esențiale | PASS |
| 6 | Comparație doar funcțională, cu diferențe | PASS |
| 7 | Relația cu site-ul explicită, suprapuneri prin link | PASS (LAB-24) |
| 8 | Surse reale, variate; verificările imposibile admise | PASS (Vér la 35% pe partea istorică, notat) |
| 9 | Ton editorial, narativ | PASS (de confirmat de auditul extern) |
| 10 | Metadate aliniate la repo; confirmarea autorului distinctă | PASS |
| 11 | Propuneri de imagini cu verificarea iconografiei marcată | PASS |
| 12 | MASTER și STATUS actualizate | PASS (în aceeași sesiune) |
| 13 | Fără carte, fără CTA, fără „transferul răspunderii” | PASS |
