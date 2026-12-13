# Episodul 4 — imagini și integrare editorială

Data: 13 decembrie 2026.

Bază consultată: `alexmatescu/delamatescu.ro`, `docs/editorial/infrastructurile-puterii/episod-04-reprezentarea/draft.md`, versiunea 0.9.0. Blob GitHub: `64093546a6520e1d1a3dcda09399e9da4960fe5b`. Au fost citite și specificațiile `imagini.md`. Corecțiile auditului anterior nu sunt încă reflectate în draftul consultat. Acest pachet nu modifică repository-ul și nu constituie aprobare de publicare.

## Alegerea editorială

Trei imagini susțin trei idei distincte: obiectul are nevoie de interpretare; alegerea câmpurilor limitează ceea ce păstrează o înregistrare; sursele despre persoane diferite pot fi asociate greșit. Coperta păstrează omul în cadru și paleta sobră a seriei. Diagramele sunt verticale, pentru afișare pe telefon, și folosesc exemple fictive explicite.

Nu am transformat khipu-ul în cartelă și apoi în rețea digitală. Acest tip de continuitate vizuală ar putea sugera descendența tehnică pe care articolul o exclude. Nu am reprodus în imagini afirmațiile încă discutabile despre pierderea totală a convențiilor sau despre autorul erorii de adjudecare.

## 1. Coperta — Obiectul rămâne. Sensul cere un cititor.

- Format: imagine raster, landscape, aproximativ 16:9, fără text suprapus.
- Fișier recomandat la integrare: `e4-khipu-obiectul-si-cititorul.webp`.
- Loc: coperta articolului, înaintea deschiderii documentare.
- Descriere: o persoană examinează un khipu întins pe o masă acoperită cu pânză. Lumina laterală pune în evidență șnururile și nodurile. Încăperea sugerează un spațiu contemporan de studiu al obiectelor; scena nu reprezintă un eveniment istoric identificabil.
- Alt text: „O persoană examinează un khipu cu șnururi și noduri, întins pe o masă în lumină naturală.”
- Legendă: „Ilustrație conceptuală a examinării unui khipu. Nu reprezintă un exemplar muzeal identificat sau o reconstituire istorică.”
- Proveniență: imagine generată cu AI pentru acest articol; nu este fotografie documentară.
- Limită: structura generală se inspiră din șnurul principal, pandantivele și șnururile subsidiare ale khipu-urilor. Distribuția nodurilor din imagine nu trebuie folosită ca exemplu de codificare numerică, transcriere ori descifrare.

Referință consultată pentru structura obiectului: [Khipu Field Guide — Khipu Signs and Schematics](https://khipufieldguide.com/guidebook/KhipuSigns.html). Nu au fost reproduse fotografiile acestei pagini.

Prompt de generare, rezumat fidel: copertă editorială realistă, cu textură picturală discretă; khipu întins pe pânză într-un spațiu de studiu, șnur principal și pandantive cu noduri, culori naturale crem, maro, ocru și ruginiu; persoană în dreapta privind atent obiectul; lumină naturală laterală, paletă desaturată; fără text, transformări digitale, costume stereotipe, aur sau temple. Generată cu instrumentul integrat de imagini.

## 2. Ce intră în înregistrare?

- Fișier: `e4-ce-intra-in-inregistrare.svg`.
- Format: SVG vectorial, viewBox 720 × 1130; text editabil, fundal opac.
- Loc recomandat: după secțiunea „O gaură pentru fiecare categorie”, înainte de „Harta și teritoriul, în baza de date”.
- Alt text: „O fișă numără trei scaune, deși unul este rupt. Pentru că fișa înregistrează doar categoria și cantitatea, nu putem afla din ea câte scaune sunt utilizabile.”
- Legendă: „Exemplu fictiv. O înregistrare poate număra corect obiectele și poate omite o proprietate necesară unei alte întrebări.”
- Scop: explică selecția atributelor fără a introduce cifre istorice sau exemple de clasificare rasială în diagramă.
- Precizare: omiterea unei proprietăți nu face automat fișa greșită; utilitatea ei depinde de scop. În exemplu, fișa răspunde la întrebarea despre numărul total, dar nu la cea despre starea obiectelor.

## 3. Același nume. Persoane diferite.

- Fișier: `e4-acelasi-nume-persoane-diferite.svg`.
- Format: SVG vectorial, viewBox 720 × 1140; text editabil, fundal opac.
- Loc recomandat: după „Despre cine vorbește răspunsul?”, înainte de secțiunea despre locurile unde se poate produce eroarea.
- Alt text: „Două surse descriu două persoane fictive numite Andrei Marin, un inginer din Sibiu și un avocat din Brașov. Asocierea greșită produce un singur profil cu ambele profesii.”
- Legendă: „Exemplu fictiv de asociere greșită. Coincidența numelui nu dovedește identitatea persoanei; legăturile dintre surse trebuie verificate.”
- Scop: explică o eroare posibilă de entity resolution. Nu descrie arhitectura internă a unui produs și nu reproduce un experiment Tabula Rasa.
- Precizare: profesiile și orașele diferite nu demonstrează singure că sunt persoane diferite. În acest exemplu fictiv identitățile distincte sunt premisa; în cercetare sunt necesare dovezi despre persoană, perioadă și surse.

## Integrare

Păstrează SVG-urile vectoriale pentru lizibilitate și folosește un container de cel mult aproximativ 720 px, cu `width: 100%; height: auto`. Nu transforma SVG-urile în WebP fără o cerință explicită a sistemului de publicare. Fiecare SVG include `title`, `desc` și identificatori ARIA; dacă este afișat prin elementul HTML `img`, furnizează și atributul `alt` de mai sus.

XML-ul ambelor SVG-uri a fost validat. Ambele au fost randate și inspectate vizual pentru tăieri, suprapuneri și diacritice. Nu au scripturi sau resurse externe. Textele sunt dimensionate pentru scalare la aproximativ jumătate din lățimea originală; verifică și afișarea în componenta reală a site-ului.

Coperta generată este disponibilă separat în conversație. Cele două SVG-uri și acest document sunt livrate ca fișiere. Nu au fost descărcate sau incluse fotografii muzeale cu drepturi neverificate.
