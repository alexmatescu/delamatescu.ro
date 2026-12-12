# Episodul 1 — Specificații vizuale

*Actualizat pentru draftul v0.9.1 (2026-12-11): diagramele 3a și 3b urmează textul revizuit. Copertele și imaginea documentară nu s-au schimbat.*

Nu s-a generat și nu s-a descărcat nicio imagine. La publicare, imaginile devin WebP (`cwebp -q 80`) în `public/images/lab/{slug}.webp` (skill-ul `publica-articol-lab`, §5.3.1). Nicio imagine cu drepturi incerte nu se publică.

**Fir vizual al seriei (E1):** drumul și stațiile, adică un traseu punctat de noduri. În episoadele următoare devine flux de resurse (E2), semnal și cablu (E3), fir cu noduri (E4), cale de autorizare (E5). Firul sugerează o temă comună, nu o descendență tehnică.

---

## 1. Copertă (16:9, conceptuală)

**Etichetă obligatorie în legendă:** „Ilustrație conceptuală, nu reconstituire istorică.”

**Prompt narativ:**
> Stepă largă la sfârșit de după-amiază, lumină joasă și rece, cer înalt. În prim-plan, din profil și la distanță medie, un călăreț pe un cal mic și robust de stepă se apropie de un popas simplu: câteva iurte și un țarc în care stau cai odihniți, iar un om ține de căpăstru un cal pregătit. Spre orizont, același tip de popas se repetă la intervale, tot mai mic, ca o linie punctată care traversează câmpia. Deasupra liniei de popasuri, abia vizibil, un fir subțire de lumină leagă nodurile între ele și se continuă, la marginea dreaptă a cadrului, în câteva puncte luminoase geometrice, discrete, care sugerează o rețea digitală. Fără roboți, fără ecrane, fără text. Paletă: ocru, verde-cenușiu, albastru stins; nodurile digitale într-un singur accent rece. Spațiu liber în treimea superioară pentru titlu, dacă formatul o cere. Stil: ilustrație editorială realistă, sobră, fără efecte fantasy.

**Evită:** armuri și steaguri fanteziste, palate (Polo vorbește de clădiri mari în China, nu de iurte în stepă; popasul din stepă e o alegere conceptuală), coifuri anacronice, arcuri în mâna curierului, sânge, cifre sau date pe imagine.

**Alt text propus:** „Ilustrație conceptuală: un curier călare se apropie de un popas din stepă unde îl așteaptă un cal odihnit, iar spre orizont se succed alte popasuri, legate de un fir de lumină care se continuă în noduri digitale.”

**Verificare iconografică necesară:** harnașament și îmbrăcăminte mongolă din sec. XIII (consult muzeal înainte de generarea finală). Iurtele la popasurile din stepă sunt plauzibile, dar nu descrise ca atare în sursele consultate pentru E1; legenda o spune.

## 2. Imagine documentară

Niciuna nu e încă verificată pentru drepturi și conținut. Variante, în ordinea preferinței:

| Variantă | Ce ar arăta | Ce dovedește | Drepturi (de verificat) | Status |
|---|---|---|---|---|
| A. Miniatură dintr-un manuscris al lui Marco Polo (ex. *Livre des merveilles*, BnF, Français 2810) | Scenă de drum/curier din relatarea lui Polo, dacă există un folio potrivit | Imaginarul european al sec. XV despre rețea, **nu** aspectul real al stațiilor | Domeniu public pentru original; termenii reproducerii digitale Gallica trebuie verificați | NEEDS VERIFICATION: folio neidentificat; nu am confirmat că există o miniatură cu ștafeta |
| B. Hartă de lucru, construită editorial | Întinderea aproximativă a imperiului c. 1270 și principalele axe (Karakorum, Dadu/Hanbalik, Shangdu, coridorul Gansu, Bešbalık) | Geografie, nu traseele exacte ale stațiilor: Silverstein (prin Vér, p. 46) notează că nu s-a păstrat o descriere a rutelor Yam | Producție proprie | Necesită o sursă cartografică academică pentru contururi; marcaj „aproximativ” |
| C. Tăbliță *paiza* (Met Museum 1993.256, fier cu argint, sec. XIII–XIV) | Obiect autentic de autorizare | Existența autorizării | Raportat CC0 (Open Access Met), neconfirmat pe pagina Met | **Rezervată pentru E5.** În E1, numai dacă E5 folosește alt obiect. |

**Legendă-tip (pentru A):** „Imaginea lui Marco Polo despre poștele Marelui Han, într-un manuscris francez din secolul al XV-lea. Miniatura arată cum își imaginau europenii lumea mongolă, nu cum arăta o stație Yam.”

## 3. Diagrame explicative

### 3a. Ștafeta Yam (mecanism istoric)

Elemente, de la stânga la dreapta:
- trei stații (A, B, C), fiecare cu trei pictograme: cai odihniți, îngrijitori, provizii;
- săgeată A→B: „cal 1 + curier 1”; săgeată B→C: „cal 2 + curier 2”;
- la fiecare stație, un cal obosit care iese din traseu;
- la fiecare stație, un mic ceas cu eticheta „predare”, separat de săgeata etapei.

Etichete: „mesajul continuă”, „calul rămâne”, „timp de mers pe etapă”, „timp de predare”.

Sub schemă, două rânduri de text simplu (fără formule suplimentare):
- „Durata totală = timpul de mers pe toate etapele + timpul pierdut la fiecare predare”;
- „Viteza medie = distanța totală ÷ durata totală”.

Cotele gospodăriilor și rotația cailor la pășune nu apar în diagramă: aparțin episodului 2 (vezi `MATRICE-ANTI-REPETITII.md`).

Legendă: „Schemă simplificată după *Istoria secretă a mongolilor* §279–280 și Marco Polo, cartea a II-a, cap. 26. Distanțele și numărul cailor variau; schema nu e la scară.”

### 3b. Ștafetă vs. orchestrare (analogie, cu limită)

Două benzi paralele.
- **Sus (istoric):** stație → stație → stație; pe fiecare săgeată scrie „transportă”. La capete, două casete: „hanul scrie ordinul” (stânga), „guvernatorul îl citește și îl execută” (dreapta).
- **Jos (contemporan):** orchestrator → subagent 1 / subagent 2 (în paralel) → instrument (căutare, document, mesaj) → rezultat; pe săgeți scrie „interpretează”, „transformă”, „execută”.
- O bandă îngustă între cele două, cu cele patru operații ale textului: transport · interpretare · transformare · acțiune. Sus e marcată doar prima; jos, toate patru.
- Între benzi, linii punctate doar între elementele cu funcție corespondentă: segmentare ↔ segmentare, nod pregătit ↔ instrument disponibil.
- Pe banda de jos, o săgeată care se îngroașă de la stânga la dreapta, cu eticheta „capacitate mai mare; erori care se pot propaga” (v0.9.2: textul nu mai spune că orice sistem amplifică erorile); o casetă: „consimțământ/permisiuni înainte de execuție”.

Legendă obligatorie: „Analogie de funcție, nu de mecanism și nici descendență tehnică. Curierul predă mesajul; agentul îl poate transforma și poate executa operații.”

**Format:** SVG sau PNG la 1600 px lățime, convertit în WebP la publicare. Text în română, cu diacritice. Contrast AA.
