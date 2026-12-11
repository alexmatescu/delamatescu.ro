# Episodul 1 — Raport QA

**Draft verificat:** `draft.md` v0.9.0
**Data verificării:** 2026-12-11
**Verificator:** agentul `infrastructurile-puterii` (mod INIT)
**Statut final:** `READY_FOR_EDITORIAL_REVIEW`. Asta nu înseamnă publicat și nici aprobat pentru publicare. Rămân de făcut auditul editorial în context separat (secțiunea 8), decizia autorului și fact-check-ul live final din `publica-articol-lab`.

---

## 1. Rezumatul verificărilor

| Domeniu | Rezultat | Observații |
|---|---|---|
| Cronologie | PASS | Domnii (Ginghis 1206–1227, Ögödei 1229–1241, Möngke 1251–1259, Kublai 1260–1294, Ghazan 1295–1304), reforme (1229/1234, 1251), războaie civile (1248, 1259–1264) confruntate cu Vér și cu *Istoria secretă*. Fragmentarea nu e plasată după 1294. |
| Cifre | PASS cu nuanță | Toate cifrele mari sunt atribuite sursei lor (Polo, Herodot, Morgan, Painter). Suprafața de 24 mil. km² are definiție și an. Cifra Adevărul (33 mil.) și cifrele Kalkan au fost eliminate. |
| Citări | PASS | 16 note, toate folosite în text; fiecare susține o afirmație identificabilă (`claims.csv`). Nota 8 (Vér) susține 15 trimiteri, deci există o dependență de o singură sinteză (vezi secțiunea 7). |
| Analogii | PASS | O singură analogie centrală (ștafetă ↔ orchestrare), cu tabel de limite și formula „analogie de funcție, nu de mecanism” în diagramă. Fără „internet medieval”, fără „agent = curier”. |
| Unicitatea episodului | PASS | Costul, telegraful, codificarea și autorizarea sunt doar atinse și trimise la E2–E5 (vezi `MATRICE-ANTI-REPETITII.md`). |
| Coerența seriei | PASS | Finalul deschide exact întrebarea E2 („cine plătește viteza”). |
| Linkuri reale | PASS | Linkurile interne testate live (200): blogul Ep. 3 și LAB-15. Toate URL-urile externe au fost deschise în sesiune; excepția e Minetti (DOI, neaccesat, citat doar prin Vér și neinclus ca notă separată). |
| Drepturi imagini | BLOCKED (pentru publicare) | Nicio imagine produsă sau verificată (`imagini.md`). Nu blochează revizia editorială. |
| Metadata | PASS cu decizii | Frontmatter §0.3 complet. `subtitle` și `seoTitle` așteaptă decizia autorului (secțiunea 12). |
| Build | N/A | Draftul stă în `docs/editorial/`, iar build-ul nu îl citește. Nu s-a rulat niciun script de publicare. |

## 2. Surse efectiv deschise

Lista completă, cu nivelul de acces, e în `../surse/registru-surse.md`. Pe scurt:
- **Text integral citit:** *Istoria secretă* §279–281; Vér 2016 (cap. I, III, VI); Marco Polo II.26 (Yule–Cordier); Herodot 5.52–53, 8.98; Suetonius, *Aug.* 49.3; Turchin et al. 2006; fișa Heurist a edictului de la Sagalassos; Anthropic 2024 și 2025; specificația MCP (latest și 2025-06-18); OpenAI Handoffs; raportul AWS; Adevărul; Eğilmez & Bayram Kalkan 2023; blogul Ep. 3 (local și live).
- **Doar rezumat sau extras:** Silverstein 2007; Morgan 2009; Mitchell 1976; Hyland 2019; Cemri et al. 2025.
- **Inaccesibile:** Encyclopaedia Iranica (403), Britannica (403), Perseus (503), Comparativ (offline), Kim/SNU (404), Minetti/Nature (autentificare), Jackson 1978 și Taagepera 1997 (fără acces).

## 3. Cele 10 afirmații cu cea mai mare miză

| # | claim_id | Afirmație | Verificare | Decizie |
|---|---|---|---|---|
| 1 | C-E1-014 | Mongolii nu au inventat ștafeta | Herodot, PFA (Hyland), Suetonius, Vér, Silverstein | acceptat |
| 2 | C-E1-016 | Reforma lui Ögödei a pornit de la povara mesagerilor asupra populației | *Istoria secretă* §279, text primar; Silverstein prin Vér | acceptat |
| 3 | C-E1-018 | 20 de îngrijitori de cai pe stație, cote fixe, pedeapsă pentru lipsuri | §280 + nota traducătorului | acceptat |
| 4 | C-E1-001 | ~24 mil. km² c. 1270, cel mai mare imperiu contiguu din compilație | Turchin et al., tabel p. 222 | acceptat, cu definiție |
| 5 | C-E1-025 | ~25 de mile/zi obișnuit vs. 200–250 expres | Vér (Morgan), Polo | acceptat ca afirmații ale surselor |
| 6 | C-E1-038 | Polo: caii „nu-l costă nimic pe împărat” | Polo II.26, text principal | acceptat |
| 7 | C-E1-048 | Războiul civil 1259–1264; coridorul Gansu tăiat | Vér p. 21 (Allsen, Biran) | acceptat |
| 8 | C-E1-050 | Niciun declin mongol nu a fost inevitabil | Morgan 2009 (abstract) | acceptat |
| 9 | C-E1-042 | MCP: instrumentele = execuție arbitrară de cod; consimțământ înainte de invocare | Specificația, secțiunea de siguranță | acceptat |
| 10 | C-E1-040 | Agenții sunt cu stare, erorile se compun, nedeterminism; până la 50 de subagenți la întrebări simple | Anthropic 2025 | acceptat (sursă a furnizorului, marcată ca atare) |

## 4. Cifre discutabile

- **Suprafața imperiului:** 24 mil. km² (Turchin, după Taagepera) față de 33 mil. km² (Adevărul). Cifra mai mare nu are sursă, iar definiția ei e necunoscută. Articolul o menționează doar generic.
- **Cifrele lui Marco Polo** (10.000 de clădiri, 300.000 de cai, 400 de cai la unele stații, 200–250 de mile/zi): sunt prezentate ca impresii ale unui călător. Pasajele din versiunea Ramusio (rotația cailor, fructele, noaptea) sunt marcate în registru.
- **Datarea reformei** (1218? 1229? 1234? 1235?): articolul dă 1229 și 1234 după izvoarele chineze citate de Vér. Anul 1235 (Kalkan, Adevărul) a fost eliminat.
- **Vitezele lui Carpini și Rubrouck** sunt calculele lui Painter (1965), rezumate de Vér.

## 5. Eliminate sau reformulate

- C-E1-002 (33 mil. km²), C-E1-060 („prima rețea globală”), C-E1-061 („internetul de mare viteză”), C-E1-062 (200–300 km/zi), C-E1-063 (avanposturi la maximum 60 km), C-E1-064 (1235, 37 de stații, 1.000 de soldați): **eliminate**.
- C-E1-065 („20 de mesageri”): **corectat** în „20 de îngrijitori de cai”.
- C-E1-010: „romanii au acceptat o viteză mai mică” → **reformulat** („au prețuit nu doar viteza”), pentru că Suetonius nu compară vitezele.
- C-E1-027 (Minetti): **atribuit** explicit rezumatului lui Vér.
- C-E1-037 (*Pax Mongolica*): **restrâns** la „pentru mulți dintre cei care țineau caii pregătiți”, fără discuție istoriografică a termenului (sursele critice au fost inaccesibile).
- C-E1-054: „Viteza a avut întotdeauna un preț” → „Viteza a avut un preț”.
- Superlative scoase la auditul final: „la o scară fără precedent”, „cel mai citat precedent”.
- Formulare corectată la auditul logic: „curierul mongol care nu știa ce duce nu putea strica sensul mesajului”. Mesagerii purtau uneori și mesaje orale, deci formularea a devenit „un purtător care doar predă mesajul mai departe nu îi schimbă, în principiu, conținutul”.

## 6. Ce este numai analogie

- Ștafeta Yam ↔ orchestrarea multi-agent (C-E1-044), cu limita explicită (C-E1-045) și tabelul de diferențe.
- Dependența de stații ↔ dependența de servicii cloud (C-E1-052). E o comparație de **dependență**, nu de cauze: un incident DNS nu e un război civil.
- Mesagerul roman „care poate fi întrebat” ↔ purtător vs. interpret: fir conceptual, nu echivalență.
- Niciun enunț nu afirmă descendență tehnică între Yam și rețelele digitale.

## 7. Audit logic și al analogiilor

| Verificare | Rezultat |
|---|---|
| Analogii false (identitate tehnică) | Niciuna. „Internet medieval” a fost eliminat. |
| Cauzalitate speculativă | Fragmentarea: nu i se atribuie o cauză unică; Morgan citat împotriva inevitabilității. Infrastructura nu e prezentată drept cauză a fragmentării, ci ca dependentă de acordul politic. |
| Anacronisme | „Pașaport” pentru paiza a fost evitat. „Competențele utilizatorului” și „contestarea” nu au fost proiectate asupra istoriei (`plan.md`, X.E 8 și 10). |
| Unități incompatibile | Mile (Polo, Morgan) și km (Painter prin Vér) rămân în unitatea sursei. Nu s-au făcut conversii proprii, pentru că mila lui Polo nu are o echivalență sigură. |
| Observație vs. explicație | „Cât din performanță aparține rețelei” e marcată ca interpretare și sprijinită pe contrastul de viteze, nu prezentată ca măsurătoare. |
| Dependență de o singură sinteză | **Risc.** Vér (o teză de doctorat) susține 15 trimiteri, multe ca rezumat al altor autori (Allsen, Morgan, Silverstein). E o sursă academică solidă, dar fact-check-ul final ar trebui să confrunte cel puțin 3–4 afirmații-cheie (C-E1-035, 036, 048, 051) cu Allsen sau Morgan direct, dacă devin accesibile. |
| Răspunderea | Articolul nu sugerează că delegarea transferă răspunderea. Întrebarea „cine îi dă voie și cine răspunde” e lăsată deschisă pentru E5. |

## 8. Audit editorial (propriu, nu în context separat)

**Auditul editorial în context separat NU a avut loc.** Agentul nu poate lansa alt agent. Sesiunea principală trebuie să-l ceară înainte de decizia de publicare.

Constatări proprii:
- **Scena de deschidere** e bazată exclusiv pe gesturi descrise de Polo și e marcată ca reconstrucție. Nu are nume, dată sau loc precis. PASS.
- **Lungimea:** ~3.230 de cuvinte de proză (~3.410 cu tabelul și schema; ~4.250 cu sursele), peste intervalul orientativ de 2.400–3.000. Tăieturi candidate, dacă autorul vrea textul mai scurt: paragraful Sagalassos (S2), paragraful Ghazan (S7), paragraful AWS (S7, mutabil în E2 sau E3). Fiecare economisește 60–90 de cuvinte.
- **Ritm:** fiecare H2 începe cu o frază-răspuns îngroșată (stilul Lab-ului, answer-first). La lectura continuă, asta poate părea mecanic. Varianta de discutat: îngroșare doar la H2-urile care răspund unei întrebări (S1, S4, S6).
- **Repetiții interne:** „povară” apare de mai multe ori (S3, S5). E acceptabil, fiind termenul surselor, dar se poate varia.
- **Introducere/final:** finalul revine la imaginea din deschidere (curierul pleacă) și deschide E2. Nu are întrebări retorice în serie.
- **Englezisme:** „orchestrator–executanți” e tradus; „handoff” e evitat (s-a folosit „predare”); „condiție de cursă” e explicat.

## 9. Comparație cu articolele existente

| Material | Suprapunere | Tratare |
|---|---|---|
| Blog „Anatomia declinului” Ep. 3 | Aceeași istorie (Ginghis, Kublai, hanatele) | E1 nu repetă cronologia cuceririlor. Trimite la blog și corectează nuanța „după Kublai”. |
| LAB-15 Machine accessibility | Agenți care acționează, acces la servicii | Un singur link, fără reluarea cadrului în șapte niveluri. |
| LAB-17 „Site-ul nu dispare…” | MCP descris mai pe larg | E1 citează MCP doar pentru principiul de siguranță. Fără link (nu adaugă la argumentul E1). |
| LAB-18 Agentic Visibility | Lanțul descoperire → tranzacție | Nefolosit; rezervat pentru E5. |
| LAB-24 Costurile AI | Energie, costuri | Neatins, cu excepția rândului din tabel („infrastructură de calcul și energie”). Trimiterea vine în E2. |
| LAB-14 Anthropic oglindă | Agenți și abuz | Nefolosit; rezervat pentru E5. |

## 10. Linkuri testate (2026-12-11)

| URL | Rezultat |
|---|---|
| https://delamatescu.ro/blog/anatomia-declinului-ep-3-mongolii-si | 200; conținutul live = sursa locală |
| https://delamatescu.ro/lab/articole/de-la-web-visibility-la-machine-accessibility | 200 |
| https://delamatescu.ro/lab/articole/de-la-reteaua-yam-la-agentii-ai | 404 (slug liber) |
| Cele 16 surse externe | Deschise în sesiune (vezi registrul); Cambridge/JRS, Morgan și Silverstein doar la nivel de rezumat |

## 11. Imagini

Specificațiile sunt în `imagini.md`: copertă conceptuală, imagine documentară cu trei variante (niciuna verificată), două diagrame. **Nicio imagine nu e disponibilă pentru publicare.**

## 12. Decizii pentru publicare (input pentru `publica-articol-lab`)

- **`seoTitle`** e obligatoriu (titlul are 79 de caractere). Propunere: „De la rețeaua Yam la agenții AI: infrastructura puterii” (55 de caractere).
- **`subtitle`:** „Infrastructurile puterii, episodul 1 din 5”. Câmpul e opțional, iar schema `LabArticleMeta` nu are un câmp de serie. Autorul decide dacă subtitlul se afișează.
- **„Continuă explorarea”:** secțiunea nu există ca convenție în repo. Trimite la E2 „în pregătire”; la publicare, intrarea E2 rămâne fără link sau se scoate.
- **`related_articles`** include blogul (nu e articol Lab). Skill-ul cere „articole publicate la care textul trimite efectiv”, condiție îndeplinită, dar autorul poate prefera doar articole Lab.
- **`date_published: null`:** se completează la commit, conform §0.4.
- **Fact-check live final:** reverificarea afirmațiilor `HIGH` (C-E1-040, 041, 042) și a versiunii MCP.
