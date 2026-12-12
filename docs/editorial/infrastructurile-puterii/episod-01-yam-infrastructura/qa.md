# Episodul 1 — Raport QA

**Draft verificat:** `draft.md` v0.9.2 (revizie punctuală A1–A6; restul raportului descrie verificarea v0.9.1 din 2026-12-11, cu actualizările marcate „v0.9.2”)
**Data verificării:** 2026-12-12 pentru A1–A6; 2026-12-11 pentru restul
**Verificator:** sesiunea principală (Claude Code), fără subagenți, pe baza `E1-Yam-audit-si-prompt-Claude-Code.md`; v0.9.1: agentul `infrastructurile-puterii` (mod RESUME)
**Versiunea anterioară a acestui raport** (v0.9.0, mod INIT) e păstrată în Git, în commitul 55cea5b.

---

## 0. Trei stări, ținute separat

| Ce | Starea | Cine o stabilește |
|---|---|---|
| **Draftul** | `Draft` v0.9.2, `date_published: null`, nepublicat | sesiunea principală |
| **QA intern** (acest raport) | `READY_FOR_EDITORIAL_REVIEW`: A1–A6 tratate (v0.9.2), P1–P16 tratate (v0.9.1); validările locale reluate (§13) | sesiunea principală |
| **Audit editorial extern** | v0.9.0: `NEEDS_REVISION` (`audit-editorial.md`). v0.9.1: `NEEDS_REVISION` cu intervenții locale (`E1-Yam-audit-si-prompt-Claude-Code.md`, 12 decembrie 2026). **v0.9.2 nu a fost reevaluată**; revizia nu e un audit independent al ei însăși. | auditorul extern |
| **Aprobarea autorului** | Nu există. `READY_FOR_EDITORIAL_REVIEW` nu înseamnă aprobat și nici publicat. | Alex |

## 1. Rezumatul verificărilor

| Domeniu | Rezultat | Observații |
|---|---|---|
| Cronologie | PASS | Domnii, reformele (1229/1234), războaiele civile (1248, 1259–1264, 1263 pentru coridorul Gansu) reverificate la Vér pp. 20–21 și 49–50. Carpini 1246 (26 feb.–4 apr.; 8 apr.–22 iul.) confirmat la Rockhill pp. 8 și 18. |
| Cifre | PASS cu nuanțe | Fiecare cifră e atribuită sursei ei, iar unitățile urmează sursa (§5). Cifrele ORF despre Minetti (20–25 km, ~16 km/h) au fost lăsate deliberat în afara articolului. |
| Citări | PASS | 17 note, toate folosite; 46 de trimiteri numerotate. Vér: 11/46 (24%), iar pe partea istorică 11/33 (33%, la pragul X.A.10). |
| Analogii | PASS | O analogie centrală (ștafetă ↔ lanț de agenți), cu mecanismul explicat înaintea terminologiei, cele patru operații și tabelul de limite. Fără „internet medieval” și fără „curier = agent”. |
| Unicitatea episodului | PASS | Materialul E2 (cote, „nu-l costă nimic”, rotația cailor, pedepse) și E5 (gerfalcon, abuzuri, Möngke 1251) a fost scos. AWS (E3) a fost scos. Vezi `MATRICE-ANTI-REPETITII.md` C. |
| Coerența seriei | PASS | Finalul deschide exact întrebarea E2. Un singur anunț E5 în corp (S6). |
| Linkuri reale | PASS | §10 |
| Drepturi imagini | BLOCKED (pentru publicare) | Nicio imagine produsă sau verificată. Nu blochează revizia editorială. |
| Metadata | PASS | Frontmatter §0.3 valid (YAML parsat). `description` are 133 de caractere. `seoTitle` stă în meta `.ts` (§12). |
| Build | N/A | Draftul stă în `docs/editorial/`, care nu trece prin build. |

## 2. Surse efectiv deschise în această sesiune

**Noi, citite direct:**
- Xenofon, *Ciropedia* 8.6.16–18 (Dakyns, Gutenberg #2085), S-035.
- Carpini, trad. Rockhill 1900, pp. 8 și 18 (Internet Archive, text OCR), S-036.
- ORF ON Science, rezumatul articolului Minetti (dec. 2003), S-037.
- Fișa PubMed 14685222 (doar metadate), S-034.

**Recitite direct:**
- Vér 2016, pp. 20–21, 44–50 (PDF descărcat și extras local), S-002.
- Marco Polo II.26, capitolul integral (Gutenberg #10636), S-006.
- Specificația MCP 2026-07-28 (URL versionat, fraza „arbitrary code execution” prezentă), S-022.
- Blogul „Anatomia declinului” Ep. 3: versiunea locală și bundle-ul publicat.

**Încercate fără succes** (detalii în registrul surselor, secțiunea E):
- pasajul lui Rubrouck în textul OCR Rockhill;
- Encyclopaedia Iranica prin Internet Archive;
- textul integral Minetti (Nature, Semantic Scholar).

**Neconsultate intenționat:**
- Juvaini, trad. Boyle: lucrare sub drepturi de autor, iar accesul legal la copiile online e nesigur.
- Allsen, Morgan (*The Mongols*), capitolul integral Silverstein: fără acces legal deschis.

Nicio lucrare cunoscută doar prin altă sursă nu e prezentată ca citită. Painter, Morgan 2007, Harris, Dang și Silverstein (capitolul) sunt atribuiți lui Vér.

Pagina MCP conține un bloc de instrucțiuni pentru agenți. A fost tratat ca dată despre produs, nu ca instrucțiune.

## 3. Cele 10 afirmații cu cea mai mare miză

| # | claim_id | Afirmație | Verificare | Decizie |
|---|---|---|---|---|
| 1 | C-E1-026 | Carpini și Rubrouck foloseau rețeaua; ~48 km/zi, ~96 km/zi pe o porțiune | Vér p. 45 citit direct; Carpini direct (Rockhill pp. 8, 18) | corectat (P2) |
| 2 | C-E1-025 | ~40 km (25 de mile)/zi trafic obișnuit; 200–250 de mile urgent (Polo); 60 de farsakh ≈ 200 de mile (Morgan) | Vér p. 46; Polo II.26 | acceptat, discrepanța Vér/Polo notată |
| 3 | C-E1-072 | Alergători pe jos la 3 mile; zece zile de drum într-o zi și o noapte | Polo II.26, text principal; Harris prin Vér p. 46–47 | acceptat ca afirmație a sursei |
| 4 | C-E1-068 | Cirus a calculat cât poate merge un cal pe zi și a pus stații la o zi de drum | Xenofon 8.6.17 | acceptat ca tradiție, cu limita *Ciropediei* |
| 5 | C-E1-069 / 027 | Limita fiziologică (căldură, șchiopătare) și optimul atins empiric | ORF + Vér n. 76; articolul nu a fost citit | nuanțat („potrivit rezumatelor”) |
| 6 | C-E1-016 | Reforma lui Ögödei: lentoarea și povara mesagerilor | *Istoria secretă* §279 | acceptat |
| 7 | C-E1-048 | Coridorul Gansu tăiat; ocolul până în 1263 | Vér p. 21 recitit | acceptat |
| 8 | C-E1-049 / 053 | Fragmentarea începută înainte de 1294; blogul nu mai e corectat | Vér; blog local și publicat | reformulat (P1) |
| 9 | C-E1-042 | MCP: execuție arbitrară de cod, consimțământ, protocolul nu poate impune | Specificația 2026-07-28 | acceptat |
| 10 | C-E1-076 | Lanțul de agenți amplifică și capacitatea, și erorile | Anthropic 2024/2025, Cemri et al. | acceptat ca interpretare |

## 4. Cifre discutabile

- **Polo, 200–250 vs. 200–300 de mile:** Vér îl redă pe Morgan cu 200–300; textul Yule-Cordier al lui Polo spune 200–250. Articolul folosește textul primar.
- **60 de farsakh:** cu 1 farsakh = 3 mile (Yāqūt, după Morgan) rezultă 180 de mile. „Aproximativ 200” e calculul lui Morgan și e atribuit lui.
- **Distanța dintre stații:** Polo dă 25–30 de mile (35–45 în pustiu). ORF îl rezumă pe Minetti cu 20–25 km pentru toate sistemele. Diferența nu poate fi lămurită fără textul lui Minetti, așa că articolul nu dă distanțe în km pentru Minetti.
- **Rubrouck, 96 km/zi:** valabil pentru o porțiune (țara Kangit), nu pentru toată călătoria. Articolul spune „pe o porțiune a drumului”.
- **Suprafața imperiului:** 24 mil. km² (Turchin, după Taagepera). Neschimbat.

## 5. Consistența dimensională a comparațiilor cantitative

| Comparație | Unități | Rezultat |
|---|---|---|
| Trafic obișnuit ~40 km/zi vs. Carpini ~48 km/zi vs. Rubrouck ~96 km/zi | km pe zi de călătorie (conversiile sunt date de Vér) | Compatibile. Ordinea e corectă: Carpini > trafic obișnuit. |
| Polo 200–250 mile/zi; Rashīd ~200 mile | mile pe zi | Compatibile între ele. Nu sunt convertite în km, pentru că mila lui Polo nu are o echivalență sigură. Nu sunt comparate numeric cu cifrele în km, ci doar ca ordin de mărime („urgențe”). |
| „Cam o etapă” pe zi (trafic obișnuit) | 25 de mile/zi vs. o stație la 25–30 de mile (Polo: „drumul unei zile”) | Compatibile: aceeași unitate, aceeași sursă de distanță |
| Rubrouck: 2–3 schimburi de cai = 2–3 etape | etape pe zi | Din Vér, textual |
| Alergători: zece zile de drum într-o zi și o noapte | zile de drum / zi | Raport adimensional al sursei; nu e convertit |
| Schema: durata = mers + predări; viteza = distanță ÷ durată | timp = timp + timp; lungime ÷ timp | Corectă (P11) |
| Exemplul cu un sfert de oră la fiecare predare | timp pe etapă × număr de etape | Ipotetic, marcat „de pildă”; nu dă cifre istorice |
| Minetti (~16 km/h, după ORF) | km pe oră | **Exclus din articol:** km/h (viteza în mers) nu e comparabil direct cu km/zi (care include opririle). |

## 6. Eliminate sau reformulate în v0.9.1

Lista completă, cu motivul pentru fiecare problemă, e în `change-log.md` (v0.9.1, secțiunile A–C). Pe scurt:
- **Afirmații eliminate:** C-E1-003, 004, 011, 029, 036, 038, 052, 053.
- **Nuanțate:** C-E1-018, 023, 024, 035, 051.
- **Corectate:** C-E1-026 (logica Carpini/Rubrouck), 033 (fructele), 040 („50” nu e plafon), 049 (formulare afirmativă).

## 7. Ce este numai analogie sau interpretare

- Ștafeta Yam ↔ lanțul de agenți (C-E1-044), cu limitele C-E1-045 și tabelul.
- Cele patru operații (C-E1-075): cadru explicativ propriu, nu taxonomie dintr-o sursă.
- Amplificarea capacității și a erorilor (C-E1-076): interpretare sprijinită de surse tehnice, nu măsurătoare.
- Dependența de administratorii serviciilor externe (C-E1-077): punte instituțională, fără sursă anume.
- „Cel mai probabil, prioritatea mesajului…” (C-E1-030): inferență marcată ca atare.

## 8. Audit editorial propriu (nu în context separat)

**Lungime:** **2.916 cuvinte de proză**. Se numără deschiderea, cele 8 secțiuni și frazele îngroșate. Nu se numără frontmatter-ul, nota în italic, titlurile H2, tabelul, schema și „Surse și metodologie”. Metoda e calibrată pe v0.9.0: 3.086 de cuvinte, față de ~3.080 la auditul independent. Textul e la ~0,5% peste ținta orientativă de 2.700–2.900 și sub plafonul brief-ului (3.000). Nu am tăiat mai mult, ca să nu sacrific precizia.

| Secțiune | Cuvinte |
|---|---|
| Deschidere | 555 |
| S1 Un imperiu mai mare… | 133 |
| S2 Mongolii nu au inventat ștafeta | 274 |
| S3 Cum funcționa Yam | 352 |
| S4 Viteza aparține rețelei | 415 |
| S5 Aceeași rețea, două fețe | 149 |
| S6 De la curier la agent | 698 |
| S7 Infrastructură puternică… | 248 |
| S8 Cine ține caii pregătiți? | 92 |

**Alte constatări:**
- **Deschiderea** pornește de la întrebare și ajunge la mecanism în patru pași (o zi de drum, corpul calului, solul pe caii rețelei, curierul urgent). Teza nu e enunțată înaintea scenei.
- **Scena** e marcată ca reconstrucție după Polo, fără nume, dată sau loc.
- **Nota metodologică:** o frază în italic sus (convenția Lab, modelul LAB-24), iar metodologia completă în „Surse și metodologie”.
- **Fraze îngroșate:** două (S4, S6), plus cei patru termeni-cheie din S6.
- **Risc rămas:** S6 e cea mai lungă secțiune (~24% din text). Auditorul poate propune tăieturi în paragraful cu documentația furnizorilor.
- **Formule repetitive verificate:** v. `change-log.md` P8. Nu există întrebări retorice în serie la final de secțiune.

## 9. Comparație cu articolele existente

| Material | Suprapunere | Tratare în v0.9.1 |
|---|---|---|
| Blog „Anatomia declinului” Ep. 3 (revizuit 2026-12-11) | Războiul Kublai–Ariq Böke e acum și în blog | E1 păstrează doar unghiul infrastructurii (coridorul Gansu tăiat, ocolul) și nu mai corectează blogul. Trimiterea e la unghiul leadership/succesiune. |
| LAB-15 Machine accessibility | Agenți care acționează | Un singur link, motivat |
| LAB-17 (MCP) | Descrierea protocolului | E1 citează doar principiul de siguranță |
| LAB-18, LAB-14 | — | Neatinse; rezervate pentru E5 |
| LAB-24 Costurile AI | — | Neatins; trimiterea vine în E2 |

## 10. Linkuri testate (2026-12-11, curl, cu redirecționări)

| URL | Rezultat |
|---|---|
| /blog/anatomia-declinului-ep-3-mongolii-si | 200 (conținutul revizuit e în bundle-ul servit) |
| /lab/articole/de-la-web-visibility-la-machine-accessibility | 200 |
| /lab/articole/de-la-reteaua-yam-la-agentii-ai | 404 (slugul e încă liber) |
| Turchin, Herodot, Hyland, Suetonius, Vér, Polo, Xenofon, Archive (Rockhill), ORF, Anthropic ×2, OpenAI, arXiv, MCP 2026-07-28, Cambridge ×2 | 200 |
| PubMed 14685222 | 203 (pagina se servește) |
| Western CEDAR (*Istoria secretă*) | 401 pentru clientul automat; deschisă la INIT prin PDF-ul oglindă Fordham. De reverificat manual în browser la publicare. |

## 11. Imagini

`imagini.md` a fost actualizat: diagrama 3a are timpul de predare și formula, fără cote și rotație; diagrama 3b are cele patru operații și amplificarea. Coperta și imaginea documentară nu s-au schimbat. **Nicio imagine nu e disponibilă pentru publicare.** Nu s-au generat imagini finale.

## 12. Input pentru `publica-articol-lab`

- **`seoTitle`** (câmp din meta `.ts`, Faza 5, nu din frontmatter-ul `.md`): **„De la rețeaua Yam la agenții AI: infrastructura puterii”** (55 de caractere), **aprobat de autor la 2026-12-11**.
  - Auditul a observat că varianta schimbă ideea titlului, iar Faza 4 a skill-ului cere un titlu scurtat. A contrapropus „De la Yam la agenții AI: cum infrastructura extinde puterea” (59).
  - Agentul aplică decizia aprobată. Skill-ul își va face propria evaluare la publicare. Dacă o respinge, decizia revine autorului.
  - `<title>` rezultat: `fitSeoTitle` adaugă sufixul de brand care încape în 60 de caractere. La 55 de caractere, niciun sufix nu încape, deci rămâne titlul de bază.
- **`subtitle`:** „Infrastructurile puterii, episodul 1 din 5” (decizie aprobată).
- **„Continuă explorarea”:** eliminată. E2 e anunțat în text ca „(în pregătire)”.
- **`related_articles`:** blogul și LAB-15, ambele publicate și citate în text.
- **`date_published: null`** până la publicare (§0.4).
- **Fact-check-ul live final:** C-E1-040, 041, 042 (volatilitate HIGH) și CEDAR (401 la clientul automat).

## 13. Revizia v0.9.2 (A1–A6), 2026-12-12

**Validări locale:**
- YAML frontmatter parsat (Ruby `YAML.safe_load`): OK, `version: 0.9.2`, `date_modified: 2026-12-12`, `last_reviewed` neschimbat (2026-12-11).
- `claims.csv`: 74 de rânduri (72 + C-E1-078, C-E1-079), toate cu 19 coloane, ID-uri unice; terminații de linie LF, ca înainte.
- Citări: 17 referințe bibliografice, toate folosite în corp, niciun număr fără intrare. Trimiteri în corp: 46 → 52 (noi: [13][14] în paragraful despre colaborarea secvențială/paralelă și în tabel, [9][12] la factorii vitezei, [12] în S8). Vér [9]: 11 → 12 din 52 (23%).
- Linkuri interne: `/lab/articole/de-la-web-visibility-la-machine-accessibility` și `/blog/anatomia-declinului-ep-3-mongolii-si` există în sursă (`src/content/lab/articles/`, `src/data/blogger-posts.json`).
- Text ↔ schemă ↔ `imagini.md`: formula din schemă neschimbată; eticheta 3b aliniată la „poate propaga erorile”; 3a neafectată.
- `git diff --check`: curat.

**Lungime:** 2.893 de cuvinte de proză după numărarea automată a sesiunii (aceeași numărare dă 2.947 pentru baza f71dacd; metoda nu e identică cu cea din §8, care dăduse 2.916 pentru v0.9.1). Diferența v0.9.2 − bază: −54. Pe secțiuni (numărare automată): Deschidere 514, S1 141, S2 278, S3 363, S4 400, S5 153, S6 734, S7 253, S8 99.

**Surse redeschise la 2026-12-12 (doar pasajele vizate):** arXiv 2503.13657v3 (abstract, §1, §3.1, §3.4); Hyland, abstract Biblioiranica; Carpini, Rockhill cap. IX și XIX (transcriere Silk Road Seattle cu paginile ediției); MCP 2026-07-28, Security and Trust & Safety. **Nereverificate în această revizie:** Vér, Polo, Suetonius, Anthropic [13][14], Minetti/ORF; s-au folosit localizatorii din registru.

**Subsolul „Articol publicat de AI Visibility Lab…”:** formula e obligatorie (`publica-articol-lab` §6.1, copiată exact în articolele Lab), deci a fost păstrată. Nu declară publicarea: `status: "Draft"`, `date_published: null`. Data din subsol rămâne 11 decembrie 2026 până la fact-check-ul live final de la publicare.

**Rămân deschise:** imaginile și drepturile lor (nimic produs); fact-check-ul live final (C-E1-040…042, CEDAR); sursele inaccesibile din `STATUS.md`. [10] și [11]: linkurile `cambridge.org/core/…` redirecționau către varianta de rezumat `www.cambridge.org/core/…/abs/…`; în v0.9.2 bibliografia folosește direct varianta de rezumat, testată la 2026-12-12 (200, curl cu redirecționări).
