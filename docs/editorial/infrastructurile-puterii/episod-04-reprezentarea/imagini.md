# Episodul 4 — Specificații vizuale

> **Starea finală (2026-12-13):** imaginile folosite efectiv, cu alt text, legende, poziții și statut, sunt în `../IMAGINI-INVENTAR.md`. Specificațiile de mai jos (§1–§4 și propunerile inițiale) sunt **istorice**. Unde diferă de inventar, sunt **înlocuite** și nu se mai aplică. Secțiunea „Imagini livrate de autor” consemnează livrarea; refacerile ulterioare (SVG-urile la 720) și integrarea sunt tot în inventar.

*Pentru draftul v0.9.0 (2026-12-12).*

Nu s-a generat și nu s-a descărcat nicio imagine. La publicare, imaginile devin WebP (`cwebp -q 80`) în `public/images/lab/{slug}.webp` (skill-ul `publica-articol-lab`, §5.3.1). Nicio imagine cu drepturi incerte nu se publică.

**Firul vizual al seriei (E4):** semnalul și cablul din E3 devin **fir cu noduri și date**. Același fir capătă noduri, iar spre o margine nodurile devin, discret, puncte într-o rețea de înregistrări. Firul sugerează o temă comună, nu o descendență tehnică: khipu nu e strămoșul cartelei, iar cartela nu e strămoșul modelelor AI.

---

## 1. Copertă (16:9, conceptuală)

**Etichetă obligatorie în legendă:** „Ilustrație conceptuală, nu reconstituire istorică.”

**Prompt narativ:**
> Natură statică largă, pe o suprafață de lemn închis sau de pânză aspră, în lumină laterală caldă, de după-amiază. În stânga, un khipu întins orizontal: un șnur principal gros, de bumbac natural, din care atârnă în jos zeci de șnururi mai subțiri, în nuanțe naturale (crem, maro, gri, câteva roșcate și galben-ocru), cu noduri vizibile la înălțimi diferite, unele lungi, altele simple, și câteva șnururi mai scurte prinse de cele principale. Spre centru, șnururile se răresc, iar ultimele noduri devin aproape imperceptibil puncte mici, egale, aliniate în rânduri, ca găurile unei cartele perforate. Spre marginea dreaptă, punctele se leagă prin linii foarte fine, abia sugerate, ca o rețea de înregistrări. Fără text, cifre sau litere pe imagine. Spațiu liber în treimea superioară dreaptă pentru titlu, dacă formatul o cere. Paletă naturală, desaturată, coerentă cu Lab.

**Evită:** mâini sau personaje în costume „incașe” stereotipe; aur, temple, munți-clișeu (Machu Picchu); un robot, un creier digital sau ecrane cu cod; cifre lizibile pe noduri; orice sugestie că khipu-ul „se traduce” în date.

**Alt text propus:** „Ilustrație conceptuală: un khipu cu șnururi colorate și noduri, ale cărui ultime noduri devin, treptat, puncte aliniate ca pe o cartelă perforată și apoi o rețea fină de linii.”

**Verificare iconografică necesară:** structura khipu-ului (șnur principal, șnururi atârnate, subsidiare, noduri lungi și în formă de opt) trebuie să urmeze un exemplar real, de pildă fotografiile din expoziția Dumbarton Oaks *Written in Knots* sau din Open Khipu Repository. Culorile trebuie să rămână naturale (bumbac, păr de cămilide); albastrul apare rar.

## 2. Imagine documentară

Niciuna nu e încă verificată pentru drepturi. Variante, în ordinea preferinței:

| Variantă | Ce ar arăta | Ce dovedește | Drepturi (de verificat) | Status |
|---|---|---|---|---|
| A. Un khipu incaș dintr-o colecție muzeală cu licență deschisă (de ex. Wikimedia Commons, un exemplar de la Museo Larco sau din alt muzeu, cu numărul de inventar indicat) | Structura reală: șnur principal, șnururi atârnate, noduri | Obiectul descris în S1 | Licența fotografiei (CC BY / CC BY-SA / domeniu public) și numele fotografului trebuie verificate pe pagina fișierului. Fotografiile Dumbarton Oaks au condiții de reutilizare neverificate. | NEEDS VERIFICATION |
| B. Cartela de probă Hollerith pentru Baltimore (1887), Smithsonian NMAH, obiectul nmah_694416 | O cartelă reală cu găuri pe margini, fără sensul lor tipărit | Paralela din S4 (convenția din afara purtătorului) | Smithsonian Open Access are multe imagini CC0, dar statutul acestui obiect trebuie confirmat pe pagina lui (pagina originală refuză clienții automați; s-a folosit un instantaneu Wayback) | NEEDS VERIFICATION |
| C. Fotografie a unui tabulator Hollerith sau a funcționarilor de la recensământul din 1890, din galeriile U.S. Census Bureau | Mașina și oamenii care o operau | Mecanismul din S3 | Lucrările guvernului federal american sunt, de regulă, în domeniul public, dar unele fotografii din galerii provin de la terți (de ex. Library of Congress). Se verifică creditul fiecărei imagini. | NEEDS VERIFICATION |

**Legendă-tip (A):** „Khipu incaș: un șnur principal din care atârnă șnururi cu noduri. Poziția unui nod pe șnur indică unități, zeci sau sute. Ce însemnau culorile nu se știe în cele mai multe cazuri. [Muzeul, numărul de inventar, fotograful și licența, de confirmat.]”

**Legendă-tip (B):** „Cartelă de probă a lui Herman Hollerith pentru statisticile de mortalitate din Baltimore, 1887. Muzeul descrie unele rânduri de găuri doar ca «s-ar putea referi» la luna decesului. Smithsonian, National Museum of American History (licența de confirmat).”

## 3. Diagramă explicativă: de la realitate la răspuns

Un lanț orizontal de șase casete, unite printr-un fir care se subțiază de la stânga la dreapta. Sub fiecare săgeată, un semn mic care marchează locul unde se poate pierde ceva.

1. **Realitatea** (oameni, lucruri, evenimente)
2. **Selecția** (ce categorii există; ce se observă). *Pierdere posibilă:* ce nu are categorie nu intră. *Exemplu în text:* cele opt cuvinte pentru rasă din 1890.
3. **Înregistrarea** (sfoara, cartela, fișa, pagina web). *Pierdere posibilă:* convenția rămâne în afara purtătorului. *Exemple:* khipu, cartela din 1890.
4. **Sursa disponibilă** (ce s-a păstrat și ce e accesibil). *Pierdere posibilă:* distrugere (1583, 1921), surse greșite sau învechite.
5. **Recuperarea și asocierea** (ce găsește un sistem și cui atribuie). *Pierdere posibilă:* sursa negăsită; omonimul contopit.
6. **Interpretarea** (ce înțelege cititorul, omul sau sistemul). *Pierdere posibilă:* judecata după plauzibilitate.

Deasupra casetelor 3–6, o acoladă discretă etichetată „Weaver (1949): transmitere → sens”. Deasupra casetei 2, o etichetă separată: „înainte de diagrama lui Weaver: cine face setul de mesaje posibile”. La capătul din dreapta, o săgeată punctată spre o casetă estompată, „Acțiune”, cu nota „episodul 5”.

**Legenda diagramei (obligatorie):** „Schemă explicativă, nu model tehnic al unui sistem anume. Exemplele istorice (khipu, recensământul din 1890) ilustrează etapele, nu sunt etape ale aceluiași proces. Furnizorii de sisteme AI nu publică în detaliu felul în care fac asocierea între surse și entități; schema descrie unde se pot produce erori, nu cum funcționează intern vreun produs.”

**Evită:** cifre, logo-uri de platforme, o succesiune cronologică khipu → cartelă → AI prezentată ca evoluție.

---

## Imagini livrate de autor (2026-12-13)

Fișierele sunt în `imagini/`. Copertele sunt generate cu AI (nu sunt fotografii documentare). Pentru fiecare copertă există originalul PNG (1672 × 941, păstrat local, ignorat de Git) și o variantă WebP q80 (1600 px lățime), pregătită pentru `public/images/lab/{slug}.webp` la publicare. SVG-urile au fost verificate: XML valid, fără scripturi și fără resurse externe; randarea a fost inspectată vizual. Imaginile nu sunt încă aprobate pentru publicare: verificarea finală se face în componenta reală a site-ului, prin `publica-articol-lab`.

Metadatele complete (alt text, legende, locuri, proveniență, limite) sunt în `imagini/metadate-livrate.md`, livrat de autor odată cu diagramele.

- `e4-ce-intra-in-inregistrare.svg` (exemplu fictiv cu scaunele) și `e4-acelasi-nume-persoane-diferite.svg` (exemplu fictiv „Andrei Marin”). Ambele au fost validate și randate.
- **Coperta:** `e4-coperta-khipu-obiectul-si-cititorul.webp`, livrată de autor (2026-12-13, „Khipu, awaiting its reader”). O persoană privește un khipu întins pe o masă cu pânză, lângă o fereastră, într-o încăpere de studiu. Corespunde descrierii din metadate; alt textul și legenda sunt acolo. Limita rămâne: distribuția nodurilor nu e un exemplu de codificare.
- `metadate-livrate.md` pomenește corecturi dintr-un audit E4 anterior („nu sunt încă reflectate în draftul consultat”). Auditul a fost livrat ulterior: `audit-extern-v0.9.0.md` în dosarul E4.

## Revizia v0.9.1 (2026-12-13): integrare

- **`e4-ce-intra-in-inregistrare.svg`:** integrată la finalul secțiunii „O gaură pentru fiecare categorie”, înaintea „Harta și teritoriul, în baza de date” (locul din metadate). Alt textul și legenda din `imagini/metadate-livrate.md`, preluate exact.
- **`e4-acelasi-nume-persoane-diferite.svg`:** integrată la finalul secțiunii „Despre cine vorbește răspunsul?”, înaintea „Patru locuri…” (locul din metadate). Alt textul și legenda din metadate, preluate exact.
- Ambele: lizibile la 390 px (viewBox 720), verificate în Chrome headless; XML valid; fără resurse externe. Nu contrazic textul revizuit (A1–A9): nu reproduc afirmații despre pierderea totală a convenției sau despre autorul erorii de adjudecare.
- **Coperta:** scenă umană de consultare a unui khipu, conformă metadatelor; sugestia vizuală a auditului nu e tratată ca aprobare. Rămâne neaprobată pentru publicare.

### Inventar (2026-12-13)

| Categorie | Elemente |
|---|---|
| În repo | Coperta (WebP + PNG ignorat), cele două SVG-uri, `metadate-livrate.md` |
| Doar descrise în specificații | Imaginea documentară (khipu muzeal, cartelă Hollerith, cu drepturi verificate) și schema realitate → reprezentare → recuperare → interpretare din specificația inițială (înlocuită, în practică, de cele două SVG-uri) |
| Generate anterior, indisponibile local | Niciuna găsită |
| Drepturi sau proveniență neclarificate | Imaginea documentară (nedescărcată) |
