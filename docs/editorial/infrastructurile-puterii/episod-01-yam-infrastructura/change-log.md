# Episodul 1 — Jurnal de modificări

Cea mai recentă intrare sus.

## v0.9.5 · 2026-12-31 · exemplul „telefonul fără fir” (cerut de autor)

- S6 „De la curier la agent”: un paragraf nou după cel despre propagarea erorilor. Analogie din experiența comună, fără sursă externă; `claims.csv` neschimbat.

## v0.9.4 · 2026-12-31 · actualizare editorială de ritm (cerută de autor)

- **Corpul articolului,** de la prima întrebare până la „Cine ține caii pregătiți?”: fraze scurte legate, mai puține pauze, ton mai editorial. Deschiderea e varianta aprobată de autor în conversație.
- **Deschidere:** nota „Scena e reconstruită după descrierea lui Marco Polo…” a ieșit din text (delimitarea rămâne în „Surse și metodologie”); atribuirea către Márton Vér pentru estimarea lui Painter și anul studiului lui Minetti (2003) rămân în notele [9] și [3].
- **Neatinse:** titluri, legende, alt text, tabel, bibliografie, „Surse și metodologie”, nota de volatilitate, footer.
- Nicio afirmație factuală nouă; `claims.csv` neschimbat.

## v0.9.3 · 2026-12-13 · integrarea imaginilor (sesiunea principală)

- **Coperta:** `image` și `image_alt` în frontmatter (destinația la publicare: `/images/lab/de-la-reteaua-yam-la-agentii-ai/e1-coperta-schimb-de-cai.webp`). În corp e o singură afișare, după nota de documentare, cu legenda „ilustrație conceptuală…, generată cu AI”.
- **S4 „Viteza aparține rețelei, nu calului”:** schema text (blocul de cod) e înlocuită de `imagini/stafeta-yam-mesajul-continua.svg`, cu legenda din spec. 3a. Cele două formule (durata totală, viteza medie) au rămas în text, într-o frază, pentru că SVG-ul nu le conține. Lista „cai odihniți, îngrijitori, provizii” din schema text nu mai apare: ține de E2 (MATRICE). Ideea „Curierul poate rămâne și el” e acoperită de diagramă („Și curierul poate fi schimbat…”).
- **S6 „De la curier la agent”:** `imagini/curier-agent-ai-natura-sarcinii.svg`, după paragraful „Un agent AI e un program…”, cu legenda de analogie.
- Nicio afirmație factuală nouă; `claims.csv` neschimbat.

## v0.9.2 · 2026-12-12 · revizie punctuală după auditul editorial extern al v0.9.1

Baza: `draft.md` v0.9.1 cu cele două paragrafe rescrise de autor (viteza din S4, lanțul de agenți din S6), comise în f71dacd peste 2b2ff15. Intrarea: `E1-Yam-audit-si-prompt-Claude-Code.md` (audit extern, 12 decembrie 2026, verdict `NEEDS_REVISION` cu intervenții locale). Executată în sesiunea principală, fără subagenți și fără reluarea cercetării. Lungime (numărare automată, aceeași metodă pe ambele versiuni): 2.947 → 2.893 de cuvinte de proză (−54).

**A1 · S6 · Cum au fost identificate cele 14 moduri de eșec** — acceptat integral.
- **Modificarea:** fraza care lega cele 14 moduri de toate cele 1.600+ de execuții a fost înlocuită cu textul propus: 150 de execuții din cinci programe-cadru → 14 moduri în trei categorii; setul complet = 1.600+ execuții din șapte. Cele trei categorii păstrate ca exemple. „Medii de dezvoltare” → „programe-cadru”, termenul folosit deja în articol.
- **Reverificare:** arXiv v3, abstract și versiunea HTML §3.1 („we first collect 150 traces from five MAS frameworks… six human experts”) și §3.4 (1.642 de trasee, șapte cadre). §1 spune „over 150”; articolul folosește 150, ca abstractul și §3.1.
- **Registre:** C-E1-043 (corectat, localizator nou), S-024; bibliografia [17] menționează §3.1.

**A2 · S2 · Tăblițele de la Persepolis** — acceptat integral.
- **Modificarea:** „consemnează rații de drum pentru mesageri expres… inclusiv între” → „consemnează mai multe călătorii ale unor mesageri expres… între”.
- **Reverificare:** abstractul Hyland pe Biblioiranica, recitit: vorbește de „multiple messengers’ journeys”, nu de rații. Rândul S-011 din registru afirma greșit „un mic dosar de rații de drum” și a fost corectat. Nu s-a căutat o sursă nouă.
- **Registre:** C-E1-008, S-011.

**A3 · Deschidere · Două etape ale călătoriei lui Carpini** — acceptat, implementat altfel decât textul propus (**decizie pentru Alex**).
- **Constatare la reverificare:** v0.9.1 combina două pasaje. „Cai proaspeți de trei-patru ori pe zi” e în cap. IX (p. 8, drumul spre Batu, 26 februarie–4 aprilie). „Din zori până noaptea” și „as fast as the horses could trot… usually fresh horses during the day” sunt în cap. XIX (p. 18), pe ultima parte a drumului de la Batu la curtea lui Güyük, adică în segmentul pentru care Painter dă media (8 aprilie–22 iulie).
- **Modificarea:** în loc să marchez trecerea de la cap. IX la segmentul lui Painter, am păstrat doar pasajul din p. 18, care aparține aceluiași segment ca media. Painter e numit, „potrivit lui Márton Vér”. Fără paranteze de lucru și fără elipsă. Bibliografia [4]: „p. 18 (cap. XIX)”.
- **De ce:** citatul și cifra descriu astfel aceeași porțiune de drum, fără tranziție și fără a pune laolaltă două segmente.
- **Reverificare:** transcrierea Rockhill pe Silk Road Seattle (cu paginile ediției marcate), cap. IX și XIX.
- **Registre:** C-E1-070 (rescris), C-E1-026, S-036.

**A4 · Deschidere, S3, S4 · Ce poate demonstra ștafeta** — acceptat.
- Deschidere: „Viteza calului are o limită… Viteza unui mesaj poate trece de ea” → distincția propusă (schimbarea calului nu mărește viteza de galop; mesajul înaintează și în orele de odihnă). Eliminate „una dintre cele mai bine documentate” și „tot mai des întâlnită”. C-E1-078 (nou).
- S3: „o stație = o zi” e atribuită descrierii lui Polo, nu prezentată ca regulă. C-E1-071.
- S4: fraza îngroșată „Același drum…” → „O rețea de stații…”. Prima frază a paragrafului de viteze (rescrisă de autor în f71dacd: „În interiorul rețelei mongole, viteza deplasării varia considerabil, în funcție de împrejurări…”) → „Relatările despre Yam descriu ritmuri de deplasare foarte diferite.” (formularea auditului; **decizie pentru Alex**, fiindcă înlocuiește textul lui). 200–250 de mile atribuite ștafetei călare din relatarea lui Polo. „Caii erau, în linii mari, aceiași…” → factorii indicați de surse, cu precizarea că sursele nu izolează efectul fiecăruia. C-E1-025, C-E1-079 (nou).
- S4: eliminate „Niciunul dintre acești oameni nu întrecea un cal…” și „orice călăreț singur”; paragraful se încheie la „zece zile de drum. [12]”. C-E1-072.
- S4: exemplul întârzierii nu mai numără de două ori: „Dacă la fiecare schimb s-ar pierde, de pildă, un sfert de oră, patru schimburi ar adăuga o oră la drum.” Formula din schemă neschimbată. C-E1-073.
- **Reverificare:** nu; s-au folosit localizatorii existenți (Vér pp. 45–46, Polo II.26), deja în registru.

**A5 · S2, S6 · Limitele analogiei** — acceptat.
- Augustus: „a prețuit un mesager care știa mai mult decât scrisoarea lui” → „Un asemenea mesager putea oferi lămuriri, nu doar o scrisoare”; în S6, „putea oferi asemenea lămuriri”, fără teorie a interpretării. C-E1-009, C-E1-075.
- Cele patru operații: „În rețeaua Yam, ultimele trei se petreceau la capete” → „În cazul cel mai simplu, al unei scrisori duse prin stații, …”; „mesajul” → „scrisoarea”. C-E1-075.
- Colaborarea secvențială și paralelă: păstrate cele două fraze ale autorului (f71dacd), care spun deja ce propune auditul, cu [13][14] adăugate. „Lanțul acesta amplifică puterea… Amplifică însă și erorile” → „Împărțirea sarcinii mărește ce poate face sistemul. Poate însă și propaga erorile…”. Observația despre greșeala care la capăt nu mai arată ca o greșeală, păstrată. C-E1-076.
- Paragraful „Corespondența funcțională există…” e **păstrat**: e singura formulare concretă a corespondenței (fraza îngroșată e generală) și susține C-E1-044.
- Tabel: „Decretul imperial, prin stații fixe” → „Rutele și stațiile organizate de administrație”; coloana AI → „Pașii pot fi stabiliți în cod sau aleși dinamic de model, în limitele instrumentelor disponibile [13][14]”. C-E1-039.
- Eliminat „Al doilea rând contează cel mai mult”. Exemplul celor 50 de subagenți rămâne atribuit lui Anthropic, despre propriile versiuni timpurii. C-E1-045, C-E1-040.
- MCP: formularea precizează că permisiunile și implementarea limitează operațiile efective; consimțământul cerut aplicației gazdă; „Aplicarea acestei reguli depinde de implementare”. C-E1-042, S-022 (pasaj reverificat).

**A6 · Deschidere, S8, subsol · Claritate și stare editorială** — acceptat.
- Fiziologia condensată într-o frază cu atribuire indirectă („Potrivit rezumatelor studiului lui Alberto Minetti…” [3][9]); precizarea din bibliografie despre accesul indirect, păstrată. C-E1-027 mutat la Deschidere; C-E1-069 marcat eliminat (rând păstrat).
- S8: „gospodăriile obligate să le furnizeze” → „gospodăriile care trebuiau să asigure caii pentru stații. [12]”. C-E1-038: obligația rămâne în E1, analiza costului în E2. C-E1-054 (formularea finală actualizată).
- Subsolul „Articol publicat de AI Visibility Lab…” e formula obligatorie din `publica-articol-lab` §6.1 (copiată exact în articolele Lab). **Păstrat** și semnalat în `qa.md`. Nu declară publicarea: frontmatter-ul are `status: "Draft"` și `date_published: null`. Data verificării din subsol a rămas 11 decembrie 2026, pentru că nu toate sursele au fost redeschise. Metodologia notează sursele redeschise la 12 decembrie: [4], [6], [15], [17].

**Bibliografie [10], [11]:** linkurile Cambridge înlocuite cu varianta de rezumat (`www.cambridge.org/core/…/abs/…`), la care redirecționau; testate la 2026-12-12 (200).

**Aprobare:** Alex a aprobat la 2026-12-12 cele trei decizii marcate (A3 Carpini din p. 18; A4 prima frază din S4; A5 paragraful păstrat).

**Alte fișiere:** `imagini.md` 3b („aceeași amplificare pentru capacitate și pentru erori” → „capacitate mai mare; erori care se pot propaga”), `surse/registru-surse.md` (S-011, S-022, S-024, S-036), `qa.md`, `STATUS.md`, BL-016 în `docs/BACKLOG.md`. **Neatinse:** `audit-editorial.md` (v0.9.0), `plan.md`, `MASTER-SERIE.md`, `MATRICE-ANTI-REPETITII.md`, materialul de carte, E2–E5, blogul, site-ul.

## v0.9.1 · 2026-12-11 · RESUME (revizia după auditul editorial independent)

Baza: `draft.md` v0.9.0 (commit 55cea5b) și `audit-editorial.md` (păstrat neschimbat, pentru trasabilitate). Lungime: 3.086 → **2.916** cuvinte de proză (aceeași metodă de numărare ca auditul; vezi `qa.md` §8).

### A. Problemele din audit, una câte una

**P1 · critică · Trimiterea la blog descria o versiune care nu mai există**
- **Problema:** S7 spunea că „Anatomia declinului” Ep. 3 plasează fragmentarea „după” Kublai. Blogul fusese revizuit în aceeași zi.
- **Decizia:** acceptată integral.
- **Modificarea:** fraza despre blog eliminată; paragraful trimite la blog pentru unghiul leadership/succesiune și spune „Aici ne interesează drumurile”. Prima frază din S7 e afirmativă: „Imperiul a început să se fragmenteze cu mult înainte de moartea lui Kublai, în 1294.” Bold-ul S7 eliminat.
- **Justificarea:** o afirmație despre un material al site-ului trebuie să corespundă versiunii publicate.
- **Afirmații și surse:** C-E1-049 (reformulat), C-E1-053 (infirmat, eliminat), C-E1-067 (rezolvat de autor); S-004.
- **Reverificare:** versiunea locală (`src/data/blogger-posts.json`) și cea publicată au fost comparate la 2026-12-11. Pagina live se randează în browser; textul a fost căutat în bundle-ul servit (`/assets/index-*.js`), care conține „anii marilor succese”, „Ariq Böke (1260–1264)”, „tot mai mult nominal” și nu mai conține „ultima perioadă de unitate”. Revizia e în commitul 520a118. Titlul („…sfâșiat după Kublai Han”) și subtitlul au rămas neschimbate (observație pentru autor, nu corecție a agentului).

**P2 · critică · Carpini și Rubrouck foloseau rețeaua**
- **Problema:** v0.9.0 îi folosea ca exemplu de călător fără stații („cu ritmul lui Carpini”) și spunea că au mers „mai încet”, deși Carpini (~48 km/zi) mergea mai repede decât traficul obișnuit (~40 km/zi).
- **Decizia:** acceptată; comparația a fost refăcută pe baza sursei.
- **Modificarea:** Carpini apare în deschidere ca sol care folosea caii rețelei, „condus în grabă, dar… un oaspete, nu un mesaj urgent”. În S4, vitezele sunt ordonate pe aceeași rețea: trafic obișnuit ~40 km (o etapă), Carpini ~48, Rubrouck ~96 pe o porțiune (2–3 etape), urgențe 200–250 de mile (Polo) și 60 de farsakh (Rashīd). „Același tip de cal, pe aceleași drumuri” → „Pe aceleași drumuri”. Cauza diferenței e formulată ca inferență („cel mai probabil”). „Cu ritmul lui Carpini” → „un călător care trebuie să-și cruțe propriul cal”.
- **Justificarea:** Vér, p. 45 (citit direct, pdf 46): Rubrouck „changed their horses 2–3 times per day, which would mean that they advanced 2–3 stages every day. This latter information is repeatedly affirmed by Carpini’s data”. Sursa nu demonstrează nimic despre deplasarea fără infrastructură; concluzia se limitează la diferențele de ritm pe aceeași rețea.
- **Afirmații și surse:** C-E1-025, C-E1-026 (corectat), C-E1-030, C-E1-070 (nou); S-002, S-036 (nou).
- **Reverificare:** Carpini citit direct în traducerea Rockhill (1900), pp. 8 și 18: cai proaspeți „three or four times nearly every day”, „as fast as horses could go trotting”, din zori până noaptea. Pasajul lui Rubrouck nu a fost găsit în textul OCR: afirmația rămâne atribuită lui Vér (după Painter). Discrepanță găsită: Vér îl redă pe Morgan cu „200–300 miles” pentru Polo, iar textul lui Polo dă 200–250; articolul folosește textul lui Polo.

**P3 · majoră · Secțiunea „Continuă explorarea”**
- **Decizia:** acceptată (decizia autorului din 11 decembrie).
- **Modificarea:** secțiunea ștearsă. Episodul următor e anunțat în ultima frază: „…e întrebarea episodului următor, *Prețul vitezei* (în pregătire).” Cele două linkuri rămân în text și în `related_articles`.
- **Afirmații și surse:** niciuna.
- **Reverificare:** `grep "Continuă explorarea" draft.md` → 0.

**P4 · majoră · Material E2 consumat în E1**
- **Decizia:** acceptată.
- **Modificarea:** S5 păstrează doar constatarea poverii și a scutirilor, plus *Pax Mongolica* „plătită inegal”. Au fost scoase: cotele din Transcaucazia, citatul Polo „nu-l costă nimic pe împărat”, rotația cailor (200 la stație / 200 la pășune), pedeapsa pentru „o bucată de sfoară”, caseta „gospodării din jur (cote)” din diagrama 3a. Finalul păstrează o singură mențiune a gospodăriilor, ca punte spre E2.
- **Justificarea:** brief §IX: E1 „doar constată nevoia de resurse”.
- **Afirmații și surse:** C-E1-018 (nuanțat), C-E1-029, C-E1-035 (nuanțat), C-E1-038 (eliminat), C-E1-054; S-001, S-002, S-006.
- **Reverificare:** elementele scoase sunt trecute în `MATRICE-ANTI-REPETITII.md` C ca **neconsumate** și rezervate pentru E2.

**P5 · majoră · Material E5 consumat în E1**
- **Decizia:** acceptată.
- **Modificarea:** paiza apare într-o singură frază („Autorizarea avea semnele ei, între care tăblițele numite *paiza*, deși una nu era întotdeauna necesară”). Au fost scoase: tăblița cu gerfalcon și dreptul de a lua calul altuia, abuzurile de acces, reforma lui Möngke din 1251, limitarea tăblițelor de către Ghazan și anunțul E5 din S3.
- **Justificarea:** brief §IX; imprecizia semnalată de audit (dreptul era condiționat de un cal căzut sau alt necaz) dispare odată cu pasajul.
- **Afirmații și surse:** C-E1-023 (nuanțat), C-E1-036 (eliminat), C-E1-051 (nuanțat); S-002, S-006.
- **Reverificare:** Polo II.26 recitit (condiția „if perchance his horse break down”); notată în C-E1-023.

**P6 · majoră · Rezumatul îngroșat dinaintea scenei și bold la toate H2**
- **Decizia:** acceptată, cu deschiderea rescrisă (vezi B1).
- **Modificarea:** rezumatul de 91 de cuvinte eliminat. Bold numai în S4 și S6, unde răspunde unei întrebări; S1, S2, S3, S5, S7 fără bold. Paragraful de orientare (fără concluzii) stă după scenă și nu e îngroșat.
- **Reverificare:** 2 paragrafe îngroșate în corp (față de 9).

**P7 · majoră · Paragraful AWS**
- **Decizia:** acceptată.
- **Modificarea:** paragraful eliminat. În locul lui, o punte instituțională de două fraze („moștenește… și dependența de cei care le administrează”).
- **Afirmații și surse:** C-E1-052 (eliminat, faptele rămân confirmate), C-E1-077 (nou); S-025 nu mai e citată (disponibilă pentru E3).
- **Reverificare:** —

**P8 · minoră · Repetiții interne și ticul „X, nu Y”**
- **Decizia:** acceptată.
- **Modificarea:** S8 paragraful 1 eliminat; „chiar și în zilele în care nu…” o singură dată (S8). Teza costului mutat: o singură formulare în S5 și una în S8. Formule „X, nu Y” reduse: „o reconstrucție, nu o mărturie”, „o reconstrucție, nu o măsurătoare”, „nu ale unui recensământ”, „nu este calul, ci” și „nu dispăruse, ci se mutase” au dispărut. Rămân intenționat: titlul S4, „nu desființa limitele corpului, ci le împărțea”, „nu cronometrări”, „un oaspete, nu un mesaj urgent”.

**P9 · minoră · Motivul atribuit lui Marco Polo**
- **Modificarea:** „voia să uimească un public european” eliminat. În locul lui, cuvintele lui Polo: „cea mai mare măreție văzută vreodată” și „impresii de călător”.
- **Afirmații:** C-E1-024.

**P10 · minoră · Firul Augustus**
- **Modificarea:** firul se închide de două ori, coerent: în cadrul celor patru operații („asta aștepta Augustus de la mesagerul pe care îl putea întreba”: interpretarea) și sub tabel („Augustus voia un mesager care să poată fi întrebat; un agent AI merge mai departe și transformă sarcina”).
- **Afirmații:** C-E1-045, C-E1-075.

**P11 · minoră · Formula din schemă**
- **Modificarea:** „Viteza lui = suma etapelor + timpul de predare” → „Durata totală = timpul de mers pe toate etapele + timpul pierdut la fiecare predare” și „Viteza medie = distanța totală ÷ durata totală”, plus un paragraf intuitiv despre timpul mort la predare (exemplu ipotetic marcat).
- **Afirmații:** C-E1-073, C-E1-074 (noi).
- **Reverificare dimensională:** vezi `qa.md` §5.

**P12 · minoră · Termeni tehnici și transliterări**
- **Modificarea:** „sisteme cu stare” → „își păstrează rezultatele pașilor anteriori”; „nedeterminist” → „pot alege pași diferiți la rulări diferite”; „trasee” → „jurnale de execuție”; „cadre multi-agent” → „programe-cadru pentru sisteme cu mai mulți agenți”; „model augmentat” eliminat; „modelul de limbaj” explicat la prima apariție; „execuție arbitrară de cod” explicată; „aplicația gazdă” → „aplicația în care rulează agentul”. Čaγadai → Chagatai (forma din blog). Forma unică a seriei: **Ögödei** (notată în `MASTER-SERIE.md`).

**P13 · minoră · Două precizări**
- **Modificarea:** „porneau până la 50 de subagenți” → „ajungeau să pornească 50 de subagenți”; fructele „prin alergători”, revolta „călare”; „60 de farsakh, aproximativ 200 de mile după calculul lui Morgan”.
- **Afirmații:** C-E1-025, C-E1-033, C-E1-040.

**P14 · minoră · Fraze care spun cititorului ce să vadă**
- **Modificarea:** „Chiar și așa, în clipa predării se vede ideea întregului articol” și „Detaliile sunt concrete” eliminate. „Scena e o reconstrucție, nu o mărturie” → „Scena e reconstruită după descrierea lui Marco Polo; nu e povestea unui curier anume.”

**P15 · minoră · Anunțurile E5 din corp**
- **Modificarea:** anunțul din S3 eliminat; rămâne cel din S6, la capătul analogiei. E2 e anunțat doar în ultima frază.

**P16 · minoră · Sursa populației și dependența de Vér**
- **Decizia:** paragraful despre populație eliminat (T-opțional din audit).
- **Afirmații:** C-E1-003, C-E1-004 (eliminate).
- **Rezultat:** Vér scade de la 15/51 trimiteri (29%; 41% pe partea istorică) la 11/46 (24%; 33% pe partea istorică). Nota [9] Silverstein/Morgan a fost separată în [10] și [11].

### B. Alte modificări cerute de sesiunea RESUME

| # | Locul | Modificarea | Motiv | claim_id / sursă |
|---|---|---|---|---|
| B1 | Deschiderea | Deschidere nouă construită pe întrebarea „Cât de repede poate alerga un cal?”: limita unei zile (Xenofon), limita fiziologică (Minetti, prin rezumate), un sol pe caii rețelei (Carpini), apoi scena curierului urgent (Polo). Mecanismul („mesajul nu e legat de un singur cal”) e enunțat abia după scenă. | Cererea autorului; criteriul XV-1 | C-E1-068, 069, 070; S-035, S-034, S-037, S-036 |
| B2 | S4 | Alergătorii pe jos la fiecare trei mile (Polo, text principal): zece zile de drum într-o zi și o noapte | Forma cea mai simplă a mecanismului; sursă primară directă | C-E1-072 |
| B3 | S3 | Distanța dintre stații = „drumul unei zile” (Polo), legată de Xenofon și de traficul obișnuit (~o etapă pe zi) | Coerență dimensională între etape și viteze | C-E1-071 |
| B4 | S6 | Mecanismul intuitiv înaintea terminologiei: transport, interpretare, transformare, acțiune; amplificarea capacității și a erorilor; abia apoi documentația furnizorilor | Cererea autorului (punctul 5) | C-E1-075, 076 |
| B5 | S6, tabel | Rândul 2: „Ce face nodul cu informația?”; rândul despre acces fără „tăblița” | Aliniere cu cele patru operații; P5 | C-E1-045 |
| B6 | Frontmatter | `version` 0.9.1; `description` 262 → 133 de caractere; intrare nouă în `version_history` | Audit §6 | — |
| B7 | Note | 16 → 17 note: +Xenofon, +Minetti, +Carpini; −Mitchell, −Heurist, −AWS; Silverstein și Morgan separate; MCP cu URL versionat | P7, T6, audit §6 | S-035–037; S-013, S-014, S-025 scoase |
| B8 | Nota de deschidere | Mutată la convenția Lab (italic scurt: data documentării și natura analizei); detaliile rămân în „Surse și metodologie” | Regula editorială a Lab-ului (modelul LAB-24) | — |
| B9 | S2 | Sagalassos eliminat (T6) | Accesul reglementat și povara aparțin E2/E5 | C-E1-011 |
| B10 | `imagini.md` | Diagramele 3a și 3b actualizate (predare și formula; cele patru operații; fără cote și rotație) | Textul revizuit | — |

### C. Afirmații eliminate în v0.9.1

C-E1-003, 004, 011, 029, 036, 038, 052, 053 (și formulările vechi din 018, 023, 035, 051). Niciuna nu a fost eliminată pentru că s-ar fi dovedit falsă, cu excepția C-E1-053 (blogul revizuit). Celelalte au fost scoase pentru proprietatea episodului, lungime sau dependența de o singură sursă.

## v0.9.0 · 2026-12-11 · INIT (agentul infrastructurile-puterii)

Prima versiune completă: cercetare, registre, plan, draft, verificări, QA, specificații vizuale.

**Modificări aduse în timpul verificării (draft intern → v0.9.0):**

| # | Locul | Înainte | După | Motiv | claim_id |
|---|---|---|---|---|---|
| 1 | Scena | „fâșii de pânză” | „benzi strânse” | Polo spune „strong bands”; materialul nu e precizat | C-E1-028 |
| 2 | S2, Herodot | citat între ghilimele „câte un om și un cal…” | parafrază fără ghilimele | Traducere proprie dintr-o traducere engleză; nu e citat exact | C-E1-007 |
| 3 | S2, Augustus | „Romanii au acceptat o viteză mai mică…” | „Augustus a prețuit, așadar, nu doar viteza…” | Suetonius nu compară vitezele | C-E1-010 |
| 4 | S2, Sagalassos | „găsit la Sagalassos”, „comportamentul neînfrânat” între ghilimele | „pentru teritoriul orașului Sagalassos”; parafrază | Precizie de proveniență; traducere indirectă | C-E1-011 |
| 5 | S2, *yi* | numai Silverstein [9] | Vér + Silverstein [8][9] | Medierea uiguro-kitană vine din rezumatul lui Vér | C-E1-012 |
| 6 | S2, bold | „la o scară fără precedent” | „pe întinderea unui imperiu transcontinental” | Superlativ nesusținut | C-E1-014 |
| 7 | S2 | „Cel mai citat precedent” | „Un precedent celebru” | Superlativ nesusținut | — |
| 8 | S5 | „În discursul lui Ögödei…” | „În textul aprobat de prinți și comandanți, așa cum îl redă Ögödei…” | În §280, formula e aprobarea colectivă redată de Ögödei | C-E1-034 |
| 9 | S5 | Transcaucazia, fără perioadă | „sub Möngke” | Precizie (Allsen 1987, prin Vér) | C-E1-035 |
| 10 | S5 | „nu-l costă nimic pe împărat” | + „numai în ținuturile nelocuite îi plătea împăratul” | Completare din aceeași frază a lui Polo | C-E1-038 |
| 11 | S6 | „curierul mongol care nu știa ce duce nu putea strica sensul” | „un purtător care doar predă mesajul… nu îi schimbă, în principiu, conținutul” | Mesagerii purtau uneori și mesaje orale | C-E1-045 |
| 12 | S6 | „zeci de subagenți” | „până la 50 de subagenți” | Cifra exactă a sursei | C-E1-040 |
| 13 | S7, Ghazan | „interesat să laude reformele” | „care descrie reformele în termeni elogioși” | Inferența despre motivație nu e în sursă; Vér cere doar lectură critică | C-E1-051 |
| 14 | S7, AWS | „o eroare latentă… unei baze de date”; „zeci de servicii externe” | „condiție de cursă latentă” explicată; DynamoDB numit; „servicii externe” | Precizie tehnică; „zeci” nesusținut | C-E1-052 |
| 15 | S8 | „Viteza a avut întotdeauna un preț” | „Viteza a avut un preț” | Absolut nesusținut | C-E1-054 |
| 16 | Surse | — | „Citatele din surse în limba engleză sunt traduse de autor.” | Transparența traducerilor | — |
| 17 | General | ~3.600 de cuvinte în corp | ~3.230 de cuvinte de proză | Apropiere de lungimea orientativă | — |
