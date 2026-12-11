# Episodul 1: audit editorial în context separat

**Text auditat:** `draft.md` v0.9.0 (frontmatter din 2026-12-11)
**Data auditului:** 2026-12-11
**Auditor:** editor critic independent, într-o sesiune separată de cea care a scris textul. N-am participat la redactare și n-am modificat niciun fișier existent.
**Materiale citite:** brief-ul seriei (`.claude/agents/infrastructurile-puterii.md`, integral), `draft.md`, `plan.md`, `claims.csv`, `qa.md`, `change-log.md`, `imagini.md`, `MASTER-SERIE.md`, `MATRICE-ANTI-REPETITII.md`, `surse/registru-surse.md`, blogul „Anatomia declinului” Ep. 3 (câmpul `html` din `src/data/blogger-posts.json`, în versiunea revizuită azi și încă necomisă, plus diff-ul față de versiunea comisă), LAB-15 și LAB-17/18/24 (căutare țintită după suprapuneri) și §0.3 și Faza 4 din `publica-articol-lab/SKILL.md`.

---

## 1. Verdict general: `NEEDS_REVISION`

Textul e solid documentat, onest în privința surselor și bine construit în jurul unei idei clare: viteza aparține rețelei. Analogia cu agenții AI e corect delimitată, ca funcție, nu ca identitate. Nu e `BLOCKED`, pentru că nu am găsit nicio cifră sau citat inventat. Aprobarea cu modificări minore nu e însă posibilă, din patru motive:

- **Trimiterea la blog e falsă de azi.** Paragraful care corectează blogul „Anatomia declinului” descrie o versiune care nu mai există: blogul a fost revizuit azi și spune acum că fragmentarea „a început chiar în anii marilor succese”.
- **Comparația Carpini–Rubrouck răstoarnă argumentul.** Textul o folosește ca exemplu de „călător fără rețea”, dar cei doi călătoreau chiar prin stațiile Yam.
- **E1 consumă material din E2 și E5.** Secțiunile 3 și 5 folosesc dovezile centrale ale E2 (cine plătea, „nu-l costă nimic pe împărat”) și o parte din scena și materialul E5 (paiza, abuzurile de acces).
- **Formatul nu respectă încă deciziile din 11 decembrie.** Secțiunea „Continuă explorarea” e încă în text. Fraza îngroșată la toate cele 8 H2, plus un rezumat îngroșat înaintea scenei, face lectura mecanică.

Toate problemele se rezolvă într-o singură rundă de revizie. Revizia scurtează textul cu ~400–550 de cuvinte și reduce totodată dependența de o singură sinteză.

---

## 2. Probleme, ordonate după gravitate

### Critice

**P1. Trimiterea la blog descrie o versiune care nu mai există.**
- **Locul:** S7, paragraful 2: „Episodul acela descria fragmentarea ca venind «după» Kublai. Cronologia de mai sus arată un proces început cu decenii înainte…”. Bold-ul din S7 merge pe aceeași linie: „Fragmentarea Imperiului Mongol nu a început după moartea lui Kublai, în 1294.”
- **Problema:** blogul a fost revizuit azi (`src/data/blogger-posts.json`, modificare necomisă).
  - Textul vechi spunea: „Sub Kublai Han (1260–1294), imperiul cunoaște ultima perioadă de unitate… După el însă, imperiul se fragmentează în patru mari hanate”.
  - Textul nou spune: „o fragmentare care a început chiar în anii marilor succese”, „Kublai Han (1260–1294) devine mare han abia după un război civil cu fratele său, Ariq Böke (1260–1264)… Kaidu îi poartă război decenii la rând… unitatea imperiului devine tot mai mult nominală”.
  - E1 i-ar atribui deci blogului o afirmație pe care cititorul n-o mai găsește acolo. Titlul blogului („imperiul sfâșiat după Kublai Han”) a rămas neschimbat, dar corpul nu mai susține lectura „după”.
  - Cu aceeași ocazie cad, ca intrări depășite: C-E1-053, C-E1-067 (parțial), `MASTER-SERIE.md` §7 („Recomandare de revizie separată”) și `qa.md` §9.
  - În plus, blogul conține acum războiul Kublai–Ariq Böke, deci E1 îi repetă cronologia (vezi §5).
- **Propunere** (S7, înlocuiește paragraful 2):
  > În [Anatomia declinului](/blog/anatomia-declinului-ep-3-mongolii-si) am privit aceeași istorie prin leadership și succesiune. Aici ne interesează altceva: ce se întâmplă cu drumurile când cei care le controlează se luptă între ei. Istoricul David Morgan merge mai departe: paradigma „declinului și căderii” nu descrie bine sfârșitul Imperiului Mongol. Fiecare hanat s-a destrămat din cauze interne proprii, iar niciuna dintre aceste căderi nu a fost inevitabilă. [9]

  Bold-ul S7 (dacă rămâne) și prima frază din paragraful 1 se reformulează afirmativ, nu ca o corecție: „Imperiul a început să se fragmenteze cu mult înainte de moartea lui Kublai.” Apoi se actualizează C-E1-053 și C-E1-067, `MASTER-SERIE.md` §7 și `qa.md` §9.
- **Gravitate:** critică (afirmație factuală falsă despre un material al site-ului).

**P2. Carpini și Rubrouck foloseau rețeaua, deci nu pot fi contraexemplul ei.**
- **Locul:** S4, paragraful 1: „Călătorii europeni de la mijlocul secolului al XIII-lea au mers mai încet: pentru Giovanni da Pian del Carpine… circa 48 de kilometri pe zi… Guillaume de Rubrouck… în jur de 96 de kilometri pe zi, schimbând caii de două-trei ori zilnic.” Și S4, paragraful 3: „…același călăreț devine un călător obișnuit, cu ritmul lui Carpini.”
- **Problema:** am citit pasajul din Vér (p. 45, pdf 46). Schimbarea cailor de două-trei ori pe zi înseamnă, spune Vér după Painter, că Rubrouck „advanced 2–3 stages every day”, iar datele lui Carpini confirmă același lucru. Amândoi erau călători *pe* rețea, cu cai de poștă. Textul îi folosește ca exemplu de călător lipsit de stații („fără calul pregătit… cu ritmul lui Carpini”), ceea ce e fals și răstoarnă logica.
  - Amestecul de unități ascunde și o a doua problemă: „25 de mile pe zi” pentru traficul obișnuit (Morgan) înseamnă ~40 km, conversie dată chiar de Vér. Carpini, cu ~48 km, mergea deci *mai repede* decât traficul obișnuit, nu „mai încet”.
  - Unitățile nu sunt incompatibile: Vér dă singur conversiile (25 mi ≈ 40 km; 30 mi ≈ 48 km; 60 mi ≈ 96 km). Rămân în mile numai cifrele lui Polo.
- **Propunere** (S4, paragraful 1, de la „Călătorii europeni…” până la sfârșit):
  > Călătorii europeni care au străbătut imperiul la mijlocul secolului al XIII-lea foloseau și ei stațiile. Guillaume de Rubrouck schimba caii de două-trei ori pe zi și parcurgea pe unele porțiuni în jur de 96 de kilometri pe zi. Pentru Giovanni da Pian del Carpine, un istoric a calculat o medie de circa 48 de kilometri pe zi, pe un drum de peste trei luni. [8] Traficul obișnuit al poștei, estimat la circa 40 de kilometri pe zi, nu era deci cu mult mai lent decât al unui sol străin. Curierul urgent era de câteva ori mai rapid decât amândoi.

  Prima frază din S4 se înlocuiește cu: „Pe drumurile aceleiași rețele, mesajele circulau cu viteze foarte diferite.” Formularea actuală, „Același tip de cal, pe aceleași drumuri”, nu are sursă: cifrele vin din regiuni și decenii diferite. În Morgan, „25 de mile” devine „circa 40 de kilometri (25 de mile)”.

  În paragraful 3, „cu ritmul lui Carpini” se înlocuiește cu: „…devine un călător care trebuie să-și cruțe propriul cal.” Fraza următoare se nuanțează: „Diferența ține mai ales de prioritatea mesajului, de densitatea stațiilor și de dreptul de a cere un cal odihnit la fiecare oprire” (inferență, nu cauză demonstrată). Se actualizează C-E1-026 și C-E1-030.
- **Gravitate:** critică pentru logica secțiunii care e, după `plan.md`, „cea mai solidă a articolului”.

### Majore

**P3. Secțiunea „Continuă explorarea” trebuie scoasă (decizia din 11 decembrie), iar E2 trebuie anunțat în text ca „în pregătire”.**
- **Locul:** H2 „Continuă explorarea” și ultima frază din S8: „Despre cine plătește viteza… este episodul următor.”
- **Propunere:** se șterge toată secțiunea (cele două linkuri sunt deja în text și în `related_articles`). Ultima frază devine:
  > Cine plătește viteza, de la caii imperiilor la centrele de date de astăzi, e întrebarea episodului următor, *Prețul vitezei* (în pregătire).

  Se actualizează `MASTER-SERIE.md` §1 („episoadele se leagă prin text și prin «Continuă explorarea»”), §4 („Stilul fixat”) și `qa.md` §12.
- **Gravitate:** majoră (nu respectă o decizie de format a autorului).

**P4. E1 consumă dovezile centrale ale E2: cine plătea și costul invizibil.**
- **Locul:**
  - S5, paragraful 2: „…povară uriașă… Oricine avea legături la curte încerca să obțină scutire… În Transcaucazia, sub Möngke, câte o gospodărie din fiecare sat mic…”;
  - S5, paragraful 3: „Aici se vede ce devine invizibil… «nu-l costă nimic pe împărat»… Costul nu dispăruse, ci se mutase.”;
  - S4, paragraful 4 (rotația cailor);
  - S8, paragraful 2 (gospodăriile, „lună de lună”).
- **Problema:** brief-ul (§IX) spune că E1 „doar constată nevoia de resurse”. E2 §3 („Cine plătea?: comunități, administrații, obligații și avantaje diferențiate”) și §1 („performanța vizibilă și infrastructura invizibilă”) au exact aceste dovezi ca nucleu. Matricea (C, D) admite deja că E2 nu mai poate prezenta citatul lui Polo „ca descoperire”. Cel mai bun argument al E2 se consumă astfel în E1. Același lucru e valabil pentru rotația cailor (capacitatea ținută disponibilă = cost fix, E2 §2).
- **Propunere:**
  - S5, paragrafele 2 și 3 se reduc la un singur paragraf, de ~60 de cuvinte:
    > Pentru cei care trăiau lângă stații, experiența era alta. Istoricii arată că întreținerea poștei a fost o povară grea chiar și atunci când sistemul funcționa cum trebuia, iar cei cu legături la curte căutau să scape de ea. [8] Ceea ce istoriografia numește uneori *Pax Mongolica* a fost, pentru mulți dintre cei care țineau caii pregătiți, o pace plătită inegal. Cine plătea și cât e întrebarea episodului următor.

    Citatul „nu-l costă nimic pe împărat” și cotele din Transcaucazia se mută în E2 (se notează în `MATRICE-ANTI-REPETITII.md` C, nu în `IDEI-NEUTILIZATE.md`, pentru că au deja proprietar).
  - Paragraful despre rotația cailor din S4 se taie (fraza „capacitate întreținută dinainte” poate rămâne, lipită la paragraful precedent).
  - S8 păstrează imaginea stației, fără să reia „chiar și în zilele în care nu trece niciun mesaj”, care e aproape identic cu finalul S4 (vezi P8).
- **Gravitate:** majoră (diferențiatorul episodului și criteriul XV-2).

**P5. E1 intră pe teritoriul E5: paiza și abuzurile de acces.**
- **Locul:**
  - S3, paragraful 6: „Unul dintre semnele autorizării era *paiza*… Marco Polo o descrie pe cea a curierilor urgenți, care le dădea dreptul să ia calul oricui întâlneau pe drum… Cine avea voie să ceară ce… reluăm în ultimul episod”;
  - S5: „tăblițe de autoritate rămase în circulație de la conducătorii anteriori… Möngke a restrâns în 1251 accesul…”;
  - S7 (Ghazan): „a limitat din nou tăblițele valabile”.
- **Problema:** brief-ul, la E1, spune „doar amintește existența autorizării”. Matricea B dă abuzurile de acces E5-ului („exemplul istoric cel mai apropiat de «permisiuni excesive»”). Tăblița cu gerfalcon e scena E5.
  - Formularea e și imprecisă față de Polo II.26. Dreptul exista *numai dacă* „his horse break down, or he meet with other mishap”, deci nu era un drept general de a lua calul oricui.
- **Propunere:**
  - S3, paragraful 6, devine:
    > Stația dădea călătorului autorizat cai, hrană, băutură și adăpost. Autorizarea avea semnele ei, între care tăblițele de autoritate numite *paiza*, deși una nu era întotdeauna necesară. [8] Cine avea voie să ceară ce, și cu ce limite, e o întrebare pentru ultimul episod al seriei.
  - În S5 se taie fraza despre abuzuri și Möngke 1251 (vezi P4).
  - În S7, la Ghazan, „a limitat din nou tăblițele valabile și caii din fiecare stație” devine „a limitat din nou caii din fiecare stație”.
- **Gravitate:** majoră.

**P6. Scena e precedată de un rezumat îngroșat care îi ia efectul, iar fraza îngroșată de la fiecare H2 devine mecanică.**
- **Locul:** paragraful îngroșat de 91 de cuvinte dinaintea scenei („Un mesaj poate traversa un imperiu…”) și cele 8 fraze îngroșate de la începutul H2-urilor (282 de cuvinte în total).
- **Problema:** criteriul XV-1 cere „o scenă de început vie”. Aici cititorul primește întâi teza întreagă, inclusiv concluzia („Infrastructura extinde puterea, dar nu garantează instituțiile”), și abia apoi scena, care nu mai are ce dezvălui.
  - Fraza îngroșată de la începutul H2 e opțională în serie din 11 decembrie. În S2, S3, S5 și S7 ea anticipează conținutul narativ. În S4 se suprapune cu titlul și cu paragraful următor („Diferența dintre viteza unui cal și viteza unui mesaj este, de fapt, munca stațiilor”).
- **Propunere:**
  - Rezumatul de dinaintea scenei se scoate. Dacă autorul vrea un paragraf-răspuns pentru extragere AEO, se pune *după* paragraful „Scena e o reconstrucție…”, redus la ~45 de cuvinte și neîngroșat:
    > Rețeaua mongolă Yam nu a fost prima de acest fel, dar e una dintre cele mai bine documentate. Ea arată cum o infrastructură face posibilă o coordonare pe care niciun participant n-o poate atinge singur, și unde se oprește comparația cu agenții AI.
  - Frazele îngroșate rămân doar în S4 și S6, unde răspund unei întrebări explicite. S1, S2, S3, S5 și S7 se taie.
- **Gravitate:** majoră (scena și ritmul, criteriile XV-1 și XV-9).

**P7. Paragraful AWS rupe logica secțiunii despre instituții și intră pe teritoriul E3.**
- **Locul:** S7, paragraful 4: „Dependența de infrastructură nu e o problemă medievală. În octombrie 2025, serviciul… DynamoDB… condiții de cursă…”
- **Problema:**
  - Secțiunea susține că rețeaua depinde de un *acord politic și de administrare*, adică de instituții. Exemplul AWS e o defecțiune tehnică. Comparația e declarată „de dependență”, dar în secțiunea aceasta schimbă subiectul.
  - Fiabilitatea și reziliența aparțin E3 (§VI-5).
  - Pentru cititorul fără pregătire IT, paragraful e cel mai greu din text: DNS neexplicat, „condiție de cursă”, „lansarea serverelor virtuale”, „funcțiile de calcul”, „autentificarea în consolă”.
  - Faptele sunt corecte (vezi §3).
- **Propunere:** se taie paragraful (−101 cuvinte) și se notează în matrice ca disponibil pentru E3. Dacă autorul vrea neapărat o punte contemporană în S7, ea trebuie să fie *instituțională*, nu tehnică. Rezumat în 40 de cuvinte:
  > Un agent AI care se bazează pe servicii externe moștenește odată cu puterea lor și dependența de cei care le administrează; ca stațiile Yam, aceste servicii devin vizibile abia când lipsesc.
- **Gravitate:** majoră (logica secțiunii și claritatea).

### Minore

**P8. Repetiții interne ale tezei.**
- „Cât din performanța unui curier îi aparține?” (S4, paragraful 3) se repetă aproape identic în S8, paragraful 1: „Cât de mult din performanța unui curier aparține infrastructurii? Aproape tot ce depășește puterea unui om și a unui cal. Iar infrastructura nu se reduce la drumuri…”. **Se taie S8, paragraful 1** (−46).
- „chiar și în zilele în care nu venea niciun mesaj” (S4) și „chiar și în zilele în care nu trece niciun mesaj” (S8): se păstrează o singură apariție.
- Teza „costul s-a mutat” apare de trei ori: „Costul nu dispăruse, ci se mutase” (S5), „o pace plătită inegal” (S5), „acel preț l-au plătit adesea alții” (S8). După P4 rămâne una în S5 și una în S8, ca punte.
- Formula „X, nu Y” apare de cel puțin 10 ori: „o reconstrucție, nu o mărturie”, „o reconstrucție, nu o măsurătoare”, „nu ale unui recensământ: impresia unui contemporan, nu o măsurătoare”, „nu cronometrări”, „nu este calul, ci…”, „nu desființa…, ci le împărțea”, „nu dispăruse, ci se mutase”, plus titlul S4. Repetată atât de des, devine un tic stilistic (tipic textului generat). Propunere: se păstrează titlul S4 și „Sistemul nu desființa limitele corpului, ci le împărțea”, iar restul se reformulează afirmativ. De exemplu, S3 („Sunt cifrele unui călător…”):
  > Sunt cifrele unui călător care scria pentru un public european, cu superlativele lui, și trebuie citite ca atare.
- „măsurătoare” apare de două ori (S1 și S3), iar „reconstrucție” cu două sensuri diferite (scena; suprafața). În S1, „O estimare de suprafață rămâne o reconstrucție, nu o măsurătoare” devine „O estimare de suprafață rămâne o estimare.” sau se taie, pentru că fraza precedentă spune deja asta.
- **Gravitate:** minoră (luate împreună, aproape majoră pentru ritm).

**P9. Motivul atribuit lui Marco Polo.**
- **Locul:** S3: „Sunt cifrele unui călător care voia să uimească un public european”.
- **Problema:** intenția e dedusă, nu documentată. `change-log.md` #13 a eliminat exact o inferență de același tip despre Rashīd al-Dīn. Polo scrie efectiv „the greatest scale of magnificence that ever was seen”, deci tonul superlativ se poate arăta, nu atribui ca intenție.
- **Propunere:** formularea de la P8, sau: „Sunt cifrele unui călător care descrie, în propriile lui cuvinte, «cea mai mare măreție văzută vreodată»: o impresie, nu un recensământ.”
- **Gravitate:** minoră.

**P10. Firul Augustus nu se închide limpede.**
- **Locul:** S6, paragraful 4: „Augustus voia un mesager care să poată fi întrebat, iar un purtător care doar predă mesajul mai departe nu îi schimbă, în principiu, conținutul. Un agent AI e altceva decât un purtător: el transformă ce primește.”
- **Problema:** S2 promite „Ne vom întoarce la această alegere”. Întoarcerea pune însă în aceeași frază mesagerul lui Augustus, care e *mai mult* decât un purtător, și „purtătorul care doar predă”, adică tocmai opusul lui. Cititorul nu înțelege de ce e invocat Augustus.
- **Propunere:**
  > Augustus voia un mesager care să știe mai mult decât scrisoarea lui, ca să poată fi întrebat. Un agent AI merge mai departe: nu doar știe mai mult decât sarcina primită, ci o transformă. Rezultatul poate fi altul decât ce a pornit, iar de aceea și erorile lui sunt de alt tip.
- **Gravitate:** minoră.

**P11. Formula din schemă e greșită.**
- **Locul:** schema din S4: „Viteza lui = suma etapelor + timpul de predare.”
- **Problema:** suma etapelor e o *durată*, nu o viteză.
- **Propunere:** „Durata drumului = timpul etapelor + timpii de predare.”
- **Gravitate:** minoră.

**P12. Termeni tehnici neexplicați pentru cititorul fără pregătire IT și câteva englezisme.**
- „sisteme cu stare”: „sisteme care își păstrează rezultatele pașilor anteriori, astfel că o greșeală timpurie se propagă”.
- „se comportă nedeterminist între rulări”: „pot alege pași diferiți la rulări diferite, chiar cu aceleași instrucțiuni”.
- „peste 1.600 de trasee” (traducerea lui *traces*) se confundă cu „traseu” din contextul Yam: „peste 1.600 de jurnale de execuție”.
- „model «augmentat»”: „un model completat cu acces la căutare, instrumente și memorie”.
- DNS, „lansarea serverelor virtuale”, „autentificarea în consolă”: dispar prin P7.
- Transliterarea „Čaγadai” e de specialitate, iar blogul folosește „Chagatai”. Propunere: „Ciagatai” sau „Chagatai”, cu forma științifică la prima apariție, dacă se dorește. „Ögödei” (draft) față de „Ögedei” (brief): se alege o singură formă pentru toată seria și se notează în `MASTER-SERIE.md`.
- **Gravitate:** minoră.

**P13. Două precizări din sondaj (detaliate în §3).**
- „porneau până la 50 de subagenți”: Anthropic scrie „spawning 50 subagents for simple queries” ca exemplu de eroare, nu ca plafon. Propunere: „ajungeau să pornească 50 de subagenți pentru întrebări simple”.
- „aceeași rețea care aducea fructe proaspete… ducea și vestea că «vreun baron s-a răsculat»”: la Polo, fructele erau aduse de ștafeta *pe jos* (pasaj Ramusio), iar vestea revoltei de curierii *călare*. „Aceeași rețea” se poate apăra, pentru că e același sistem de poștă, dar e mai corect: „aceeași poștă care aducea, prin alergători, fructe proaspete… trimitea călare vestea că…”. Merită și precizat că 60 de farsakh înseamnă „aproximativ 200 de mile, după calculul lui Morgan”, pentru că aritmetica directă (1 farsakh = 3 mile) dă 180.
- **Gravitate:** minoră.

**P14. Paragrafe care spun cititorului ce să vadă.**
- „Chiar și așa, în clipa predării se vede ideea întregului articol.” (scena): se taie începutul, iar fraza devine „În clipa predării, un drum pe care niciun om…”.
- „Detaliile sunt concrete.” (S3): o frază de umplutură, se taie.
- „Scena e o reconstrucție, nu o mărturie: am păstrat numai gesturile descrise de sursă.” Scena *vine* dintr-o mărturie (Polo), deci formularea se contrazice. Propunere: „Scena e reconstruită după descrierea lui Marco Polo; nu e povestea unui curier anume.”
- **Gravitate:** minoră.

**P15. Două trimiteri la E5 în corpul textului.**
- **Locul:** S3 („reluăm în ultimul episod”) și S6 („rămâne întrebarea ultimului episod”).
- **Problema:** brief-ul cere ca finalul să deschidă exact o problemă, cea a E2. Finalul o face, dar două anunțuri ale E5 pe parcurs, plus unul al E2 în S5 după P4, încep să sune a trailer.
- **Propunere:** se păstrează anunțul din S6, care e firesc la capătul analogiei, iar cel din S3 se reduce conform P5 sau se scoate.
- **Gravitate:** minoră.

**P16. Sursa populației și dependența de Vér.**
- **Locul:** S1, paragraful 3: „Potrivit unei estimări citate în literatura de specialitate…”.
- **Problema:** formularea e vagă. E mai cinstit „o estimare citată de istoricul Márton Vér”. Paragraful e interesant, dar legat doar indirect de infrastructură. Dacă e nevoie de lungime, e un candidat la tăiere (−72), care scade și dependența de Vér (vezi §7 de mai jos).
- **Gravitate:** minoră.

---

## 3. Fact-check prin sondaj

Am deschis efectiv fiecare sursă din tabel. Textele PDF au fost descărcate și extrase local (Turchin, Vér, *Istoria secretă*), iar Polo și Herodot au fost citite din textul Gutenberg. Pagina MCP conține un bloc de „instrucțiuni pentru agenți” (endpoint de căutare). L-am tratat ca dată despre site și nu l-am urmat.

| claim_id | Ce am deschis | Rezultat | Formulare propusă |
|---|---|---|---|
| C-E1-001 | Turchin, Adams, Hall 2006, PDF JWSR, tabelul („1270 Mongol Central Asia 24.00”), nota 1 (compilația Taagepera; imperiile maritime excluse ca necontigue) și textul („next largest… Russian empire… 22.8 Mm²”) | **Confirmat** | — |
| C-E1-006, 007 | Herodot, trad. Macaulay, Gutenberg #2456: 5.52–53 (111 popasuri, 450 de parasangi, 90 de zile la 150 de stadii) și 8.98 (oameni și cai pentru fiecare zi de drum; zăpadă, ploaie, arșiță, noapte; ștafeta cu torțe; *angareion*) | **Confirmat.** Herodot introduce descrierea cu „they say”. | Opțional: „spun perșii, după Herodot” |
| C-E1-009 | Suetonius, *Aug.* 49.3, LacusCurtius: „stationed young men at short intervals along the military roads, and afterwards post-chaises… the same men who bring the dispatches… can… be questioned” | **Confirmat.** „trăsuri care mergeau până la capăt” e o glosă rezonabilă, nu e în text. | „apoi a trecut la trăsuri, cu care același om ducea depeșa pe tot drumul” |
| C-E1-016, 017, 018, 019, 034 | *Istoria secretă*, trad. de Rachewiltz, §279–281 (pp. 202–205 ale ediției, PDF prin oglinda Fordham) | **Confirmat:** mesagerii „an affliction on the people” și lenți; stație la fiecare etapă; răspunsul lui Ča'adai și legătura cu Batu; 20 de îngrijitori de cai; cote de cai, oi, iepe, boi, căruțe; „even a piece of string” cu nota 1 („confiscation of half his goods”); „peace for the many peoples” în textul aprobat de prinți; stațiile ca a doua faptă. Nuanță: propunerea vine de la Čanai și Bolqadar, iar textul cere și *șefi de stație*, nu doar îngrijitori. | Fără corecturi obligatorii. „nu se putea construi din ordinul unui singur om” e o inferență; mai sigur: „nu s-a construit din ordinul unui singur om”. |
| C-E1-023, 024, 025, 028, 029, 033, 038 | Marco Polo II.26, Yule–Cordier, Gutenberg #10636, capitolul integral | **Confirmat** pentru 25–30 de mile, 400/200 de cai, peste 300.000 de cai, peste 10.000 de clădiri, clopoței, benzi strânse, 200–250 de mile „and as much in the night”, torțe noaptea (pasaj Ramusio), „cost the Emperor nothing”, rotația 200/200 (Ramusio). **Două imprecizii:** (1) paiza dădea dreptul la calul altuia *numai* dacă îi cădea calul curierului sau avea alt necaz; (2) fructele le aduceau alergătorii pe jos, nu curierii călare. | Vezi P5 și P13 |
| C-E1-025, 026, 027 | Vér 2016, p. 45–46 (pdf 46–47) | **Confirmat textual** (Morgan ~25 mi ≈ 40 km; Polo, la Morgan, „200–300 miles”; Rashīd 60 farsakh ≈ 200 mi; Painter: Carpini ~48 km/zi, 8 aprilie–22 iulie; Rubrouck ~96 km și 2–3 schimburi de cai; nota 76 despre Minetti). **Problemă de logică:** Carpini și Rubrouck foloseau stațiile. | Vezi P2 |
| C-E1-003, 004 | Vér p. 19 (pdf 20) | **Confirmat** (populația estimată la 700.000; puțini știutori de carte; recrutarea administratorilor) | „o estimare citată de istoricul Márton Vér” |
| C-E1-035, 036 | Vér p. 48–49 | **Confirmat** („huge burden… even when it functioned properly”; scutiri; Transcaucazia 1 gospodărie / 2–3; trei tipuri de abuz după Silverstein; Möngke 1251, acces restrâns la prinți și înalți demnitari în misiune oficială) | De mutat în E2/E5 (P4, P5) |
| C-E1-047, 048 | Vér p. 20–21 | **Confirmat** (război intern după moartea lui Güyük, Möngke învingător; „five year long civil war”; coridorul Gansu ocupat de Ariq Böke la începutul războiului; susținătorii ajung la Kublai în 1263) | — |
| C-E1-051 | Vér p. 49–50 | **Confirmat** (Ghazan: tăblițele, 15 cai pe stație, supraveghetori, centralizarea finanțelor; Rashīd, „one of Ghazan's two chief ministers”, sursă de citit critic) | — |
| C-E1-050 | Morgan 2009, pagina Cambridge (abstract) | **Confirmat** („fall was the result of internal factors, about which there was nothing that was inevitable”; „little evidence of a long decline”) | — |
| C-E1-040 | Anthropic, *How we built our multi-agent research system* (13 iunie 2025) | **Confirmat:** „Agents are stateful and errors compound”; „non-deterministic between runs, even with identical prompts”; „spawning 50 subagents for simple queries”; „duplicate work”; „run for long periods… maintaining state across many tool calls”. Nuanță: 50 nu e un plafon. | „ajungeau să pornească 50 de subagenți pentru întrebări simple” |
| C-E1-042 | Specificația MCP, `/specification/latest` (afișează schema 2026-07-28) | **Confirmat:** „Tools represent arbitrary code execution”; „Hosts must obtain explicit user consent before invoking any tool”; „MCP itself cannot enforce these security principles at the protocol level”. | În nota [13], URL versionat: `https://modelcontextprotocol.io/specification/2026-07-28`. `latest` se va muta la versiunea următoare. |
| C-E1-041 | OpenAI Agents SDK, *Handoffs* | **Confirmat** („Handoffs are represented as tools to the LLM”) | — |
| C-E1-043 | arXiv:2503.13657, pagina abstractului; v3 din 26 octombrie 2025 | **Confirmat** (1.600+ de trasee, 7 cadre, 14 moduri de eșec, 3 categorii) | „jurnale de execuție” în loc de „trasee” (P12) |
| C-E1-052 | AWS, raportul post-incident 101925 | **Confirmat:** 23:48 PDT pe 19 octombrie – 14:20 PDT pe 20 octombrie (~14 ore și jumătate); „latent race condition in the DynamoDB DNS management system”; „incorrect empty DNS record”; EC2, Lambda, autentificare IAM în consolă, STS. | Paragraful se taie (P7). Dacă rămâne: „a primit o înregistrare DNS goală”. |
| C-E1-053 | `src/data/blogger-posts.json` (diff față de HEAD) | **Infirmat de azi:** blogul revizuit nu mai plasează fragmentarea „după” Kublai | Vezi P1 |

**Neverificate de mine** (nu le-am deschis): C-E1-008 (Hyland, Persepolis), C-E1-011 (fișa Heurist și Mitchell, Sagalassos), C-E1-012 (rezumatul Silverstein, *yi*), C-E1-013 (Vér pp. 95–101), C-E1-020 (Vér nota 78; am văzut-o totuși în treacăt la extragere și confirmă 1229/1234), C-E1-039 (Anthropic, *Building effective agents*), C-E1-021/022 (doar fragmentar, la Vér p. 44). Minetti (*Nature* 2003) nu e accesibil nici pentru mine. Afirmația rămâne corect atribuită „rezumatului lui Vér”.

**Concluzia fact-check-ului:** nicio cifră, dată sau citat inventat în eșantion. Am găsit două erori de *interpretare* (P1, care s-a învechit azi, și P2, logica Carpini) și trei imprecizii minore de formulare (condiția din jurul paizei, „până la 50”, motivul atribuit lui Polo).

---

## 4. Analogii și logică

- **Analogia Yam ↔ agenți AI e funcțională, nu de identitate.** Da. Bold-ul S6, tabelul și fraza „Un agent AI e altceva decât un purtător” o delimitează limpede. Nu apar „internet medieval”, „curier = agent” sau descendență tehnică.
- **Limitele sunt spuse explicit:** da, pe șase rânduri de tabel (ce circulă, rolul nodului, traseul, erorile, accesul, efortul) și în paragrafele despre erorile compuse și consimțământul MCP. E partea cea mai bună a secțiunii.
- **Punct slab:** „Și aici capacitatea e întreținută dinainte” (S6, paragraful 2) e susținută cu [12] printr-o frază despre agenți care își păstrează starea. Nota nu susține ideea de „capacitate întreținută dinainte”. Propunere: se taie prima jumătate a frazei, rămâne „munca poate continua fără ca utilizatorul să privească: un agent poate lucra mult timp…” [12].
- **Anacronisme:** niciunul semnificativ. Rândul „Ce limitează accesul?” din tabel pune alături tăblița și „permisiunile tehnice”, ca funcție, ceea ce e acceptabil.
- **Cauzalitate speculativă:**
  - S4, „Ce diferă… nu este calul, ci prioritatea mesajului…”, e o inferență prezentată ca fapt (P2).
  - S3, „rețeaua nu se putea construi din ordinul unui singur om”, e prea tare: textul arată că *nu s-a* construit așa, nu că nu se putea.
  - S1, „Un imperiu… nu putea fi administrat doar prin forța armatei, pentru că…” e o teză rezonabilă, formulată ca necesitate. Merge, dacă bold-ul S1 se taie (P6).
- **Unități incompatibile:** mile și kilometri în același paragraf (S4), fără conversie, deși sursa dă conversiile. Rezultatul a fost o comparație greșită (P2). „Durata” e confundată cu „viteza” în schemă (P11).
- **Comparația AWS:** declarată ca „dependență, nu cauză” (în `qa.md`, nu și în text), dar pusă într-o secțiune despre instituții (P7).
- **Delegarea și răspunderea:** textul **nu** sugerează nicăieri că delegarea execuției transferă răspunderea. „Curierul ducea un ordin. Agentul poate executa operația. Cine îi dă voie și cine răspunde pentru consecințe rămâne întrebarea ultimului episod” lasă corect întrebarea deschisă. Nu apar „agentul preia răspunderea” sau „delegăm răspunderea”.

---

## 5. Anti-repetiție

| Verificare | Rezultat |
|---|---|
| Costul detaliat (E2) | **Încălcare parțială:** cotele din Transcaucazia, scutirile, „nu-l costă nimic pe împărat”, rotația cailor (P4) |
| Telegraful, semnalul, fiabilitatea (E3) | Telegraful nu apare. Incidentul AWS ține de fiabilitate, adică de E3 (P7). |
| Khipu, reprezentarea (E4) | Nu apar |
| Paiza ca autorizare, abuzurile de acces (E5) | **Încălcare parțială:** tăblița cu gerfalcon și dreptul de a lua calul, paizele vechi rămase în circulație, Möngke 1251, tăblițele lui Ghazan (P5) |
| Cronologia din blog | **Suprapunere nouă:** blogul revizuit azi conține războiul Kublai–Ariq Böke (1260–1264) și pe Kaidu. Episodul E1 repetă războiul civil („război civil de cinci ani între frații lui”). Unghiul E1 rămâne distinct (coridorul Gansu tăiat, adică infrastructura tăiată de cei care se luptă pentru ea) și merită păstrat. Propunere: „După moartea lui Möngke, în 1259, Kublai și fratele său Ariq Böke s-au luptat pentru tron. La începutul războiului…”. Fraza despre Güyük, 1248, poate rămâne (nu e în blog). |
| LAB-15 (Machine Accessibility) | Fără suprapunere. Un singur link, motivat. |
| LAB-17 (MCP) | E1 citează doar principiul de siguranță, fără să reexplice protocolul. OK. |
| LAB-18, LAB-24 | Nu sunt atinse. OK. |
| Formule de deschidere și închidere | Finalul („Cine ține caii pregătiți?”) e bun, dar S8 paragraful 1 repetă S4 (P8) |

---

## 6. Format și metadate

| Element | Stare | Ce trebuie făcut |
|---|---|---|
| `subtitle` | „Infrastructurile puterii, episodul 1 din 5”: conform deciziei din 11 decembrie | `qa.md` §12 încă îl tratează ca „decizie a autorului”; se actualizează |
| „Continuă explorarea” | **Prezentă**: contrazice decizia | Se șterge. E2 se anunță în text ca „(în pregătire)”, fără link (P3). |
| Fraza îngroșată la H2 | La toate cele 8 H2, plus rezumatul dinaintea scenei | Opțională: se păstrează numai la S4 și S6 (P6) |
| `seoTitle` | Propus în `qa.md`: „De la rețeaua Yam la agenții AI: infrastructura puterii” (55 de caractere) | Skill-ul (Faza 4) cere ca titlul să fie **scurtat, nu înlocuit cu altă idee**. „infrastructura puterii” e numele seriei, nu ideea titlului („cum infrastructura informației extinde puterea”). Propun **„De la Yam la agenții AI: cum infrastructura extinde puterea”** (59 de caractere) sau, mai prudent față de limita de 60, „De la rețeaua Yam la agenții AI: infrastructură și putere” (57). |
| `description` | 262 de caractere | Lungă pentru un meta description (se taie în rezultate după ~155–160). Skill-ul nu impune o limită, dar se poate scurta: „Cum funcționa rețeaua mongolă Yam, de ce viteza unui mesaj aparține rețelei, nu calului, și unde se oprește comparația cu agenții AI.” (~140) |
| `related_articles` | Blogul și LAB-15, ambele publicate și citate în text | OK. Titlul blogului e cel actual. Notă: modelul din §0.3 arată URL-uri `/lab/articole/`, dar regula cere doar „articole publicate”. |
| Note | Nota [9] grupează Silverstein și Morgan | Se separă în două note: cititorul care apasă [9] la Morgan ajunge întâi la Silverstein |
| Nota [13] | URL `latest` | URL versionat (vezi §3) |
| Frontmatter | YAML valid; `version` 0.9.0; `status` Draft; `date_published: null`; câmpurile obligatorii din §0.3 sunt prezente; nu există `schema_types`, `slug` sau `tags` | OK |

**Lungimea, numărată de mine** (doar proză: fără frontmatter, nota în italic de deschidere, tabel, schemă, titlurile H2, „Continuă explorarea” și „Surse și metodologie”; frazele îngroșate intră în numărătoare):

| Secțiune | Cuvinte |
|---|---|
| Deschidere (rezumatul îngroșat + scena) | 274 |
| S1 Un imperiu mai mare… | 263 |
| S2 Mongolii nu au inventat ștafeta | 408 |
| S3 Cum funcționa Yam | 460 |
| S4 Viteza aparține rețelei | 348 |
| S5 Aceeași rețea, două fețe | 343 |
| S6 De la curier la agent | 468 |
| S7 Infrastructură puternică… | 389 |
| S8 Cine ține caii pregătiți? | 126 |
| **Total** | **~3.080** (~3.130 cu nota în italic de deschidere) |

Totalul e cu ~3% peste plafonul de 3.000, deci în toleranța de ~10%. `qa.md` raportează ~3.230, probabil cu altă metodă de numărare. Tăieturile de mai jos aduc textul la ~2.550–2.700, adică în mijlocul intervalului.

---

## 7. Criteriile XV 1–13

| # | Criteriu | Verdict | Motiv |
|---|---|---|---|
| 1 | Scenă vie, credibilă, bazată pe mecanism, marcată ca reconstrucție | NEEDS_REVISION | Mecanismul și marcarea sunt corecte. Rezumatul îngroșat de dinainte îi ia efectul, iar „nu o mărturie” se contrazice (P6, P14). |
| 2 | Întrebarea și diferențiatorul respectate; nimic mutat mecanic din alt episod | NEEDS_REVISION | Material E2 în S5/S4/S8 și material E5 în S3/S5/S7 (P4, P5) |
| 3 | Mecanismul istoric explicat concret | PASS | Cotele, îngrijitorii, etapele, tipurile de poștă și acordul dintre ramuri sunt explicate concret, din sursa primară |
| 4 | Contraexemplu, limitare sau nuanță | PASS | Precedentele (mitul „primei rețele”), cifrele lui Polo citite critic, Rashīd citit critic, Morgan împotriva inevitabilității, limitele analogiei |
| 5 | Afirmațiile esențiale au dovezi; nimic inventat | PASS (cu corecturi minore) | Sondajul nu a găsit invenții. Imprecizii: paiza, „până la 50”, intenția atribuită lui Polo (P5, P9, P13). |
| 6 | Comparația istorie–AI doar ca funcție, cu diferențele notate | PASS | Tabelul de diferențe, „analogie de funcție” |
| 7 | Relația cu site-ul explicită; suprapuneri reduse prin link | NEEDS_REVISION | Trimiterea la blog e depășită și falsă după revizia de azi (P1) |
| 8 | Surse reale, relevante, variate; verificările imposibile admise | PASS, la limită | Sursele sunt reale și limitele declarate onest. Vér depășește o treime pe partea istorică (vezi mai jos), lucru declarat în `qa.md`, cum cere X.A.10. Tăieturile propuse reduc dependența. |
| 9 | Ton editorial, elegant, fără slogane sau întrebări retorice repetitive | NEEDS_REVISION (minor) | Tonul e bun. Fraza îngroșată la fiecare H2 și ticul „X, nu Y” fac textul mecanic. Întrebările „Cât…?” se repetă (S4/S8). |
| 10 | Metadatele aliniate la repo; confirmarea autorului separată | NEEDS_REVISION | „Continuă explorarea” e încă în text; `seoTitle` schimbă ideea titlului (P3, §6) |
| 11 | Propuneri de imagini cinematografice, cu verificarea iconografiei | PASS | `imagini.md` e complet. Nicio imagine nu e verificată pentru drepturi, iar asta blochează publicarea, nu revizia. |
| 12 | `MASTER-SERIE.md` și `STATUS.md` actualizate | NEEDS_REVISION (minor) | Există și sunt completate, dar `MASTER-SERIE.md` §1, §4 și §7 sunt depășite de deciziile din 11 decembrie și de revizia blogului |
| 13 | Fără carte sau CTA; nu sugerează că delegarea transferă răspunderea | PASS | Verificat integral |

**Dependența de surse (X.A.10):**
- **Note:** Vér (nota [8]) apare de 15 ori din 51 de trimiteri numerotate, adică ~29% din total, dar ~41% din cele 37 de trimiteri ale părții istorice (notele 1–10).
- **Registru:** 21 din cele 54 de afirmații folosite (~39%) se sprijină pe Vér, iar 17 (~31%) numai pe Vér.
- **Indirect:** Silverstein și Minetti sunt cunoscuți tot prin Vér.
- **Concluzie:** pe ansamblu, la limita pragului de o treime; pe partea istorică, peste prag. Dependența e declarată în `qa.md`, deci se respectă litera X.A.10. Tăieturile P4, P5 și P16 scot 4–6 afirmații care se sprijină numai pe Vér (Transcaucazia, abuzurile, Möngke 1251, populația), ceea ce aduce proporția sub o treime și pe partea istorică.

---

## 8. Tăieturile propuse pentru lungime

| # | Tăietură | Cuvinte câștigate (aprox.) | Legată de |
|---|---|---|---|
| T1 | Rezumatul îngroșat dinaintea scenei, înlocuit cu un paragraf de ~45 de cuvinte după scenă | −46 | P6 |
| T2 | Frazele îngroșate din S1, S2, S3, S5, S7 | −184 | P6 |
| T3 | Paragraful AWS (S7) | −101 (sau −60 cu varianta de 40 de cuvinte) | P7 |
| T4 | S5, paragrafele 2–3, reduse la ~60 de cuvinte (costul trece în E2) | −90 | P4 |
| T5 | S8, paragraful 1 (repetă S4) | −46 | P8 |
| T6 | Paragraful Sagalassos (S2): accesul și povara aparțin E2/E5, iar ideea „precedente” e acoperită de Persia și Augustus | −56 | P4, P5 |
| T7 | S3, paragraful despre paiza, redus | −35 | P5 |
| T8 | Rotația cailor (S4) | −35 | P4 |
| T9 | S7, paragraful despre blog, rescris (P1); fraza despre războiul Kublai–Ariq Böke comprimată | −25 | P1, §5 |
| **Total de bază (T1–T9)** | | **~−620** (rezultat ~2.460–2.510) | |

Recomandarea mea e mai puțin agresivă, pentru că textul nu trebuie împins sub 2.500:
- **T1, T3, T4, T5, T7, T8, T9** plus T2 la S2, S3, S5 și S7 (fără S1) duc la ~−520, adică **~2.560–2.610 cuvinte**.
- Sagalassos (T6) poate rămâne dacă autorul ține la exemplul roman de acces reglementat. Atunci textul ajunge la ~2.620–2.670.
- Opțional, P16 (paragraful despre populație) mai scoate 72 de cuvinte.

---

## 9. Ce a făcut textul foarte bine

- **Sursa primară folosită ca argument.** Reforma lui Ögödei e prezentată ca răspuns la *povara* mesagerilor asupra populației (§279), nu ca invenție a vitezei. E o descoperire reală față de presa populară și față de brief.
- **Corecturile de cifre sunt făcute fără zgomot:** 24 de milioane de km² cu definiție și an, „20 de îngrijitori de cai” în locul celor „20 de mesageri” din presă, 1229/1234 în locul lui 1235. Cifrele lui Polo sunt prezentate ca impresii.
- **Tabelul de diferențe din S6** e cea mai utilă piesă pentru un cititor din AI: arată exact unde se rupe analogia (nodul care transformă, traseul dinamic, erorile care se compun) și o face fără ton alarmist.
- **Fraza din specificația MCP** („instrumentele reprezintă execuție arbitrară de cod… protocolul nu poate impune”) e exact puntea potrivită către E5: un fapt verificabil, nu o opinie.
- **Imaginea centrală e puternică și economică:** „Calul obosit rămâne în urmă. Omul rămâne și el. Mesajul pleacă mai departe.”
- **„Surse și metodologie” e exemplar de onest:** pentru fiecare sursă spune ce s-a consultat (text integral sau doar rezumat) și ce limite are.
