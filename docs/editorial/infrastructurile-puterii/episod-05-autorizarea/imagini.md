# Episodul 5 — Specificații vizuale

> **Starea finală (2026-12-13):** imaginile folosite efectiv, cu alt text, legende, poziții și statut, sunt în `../IMAGINI-INVENTAR.md`. Specificațiile de mai jos (§1–§4 și propunerile inițiale) sunt **istorice**. Unde diferă de inventar, sunt **înlocuite** și nu se mai aplică. Secțiunea „Imagini livrate de autor” consemnează livrarea; refacerile ulterioare (SVG-urile la 720) și integrarea sunt tot în inventar.

*Pentru draftul v0.9.1 (2026-12-13).*

Nu s-a generat și nu s-a descărcat nicio imagine finală. La publicare, imaginile devin WebP (`cwebp -q 80`) în `public/images/lab/{slug}.webp` (skill-ul `publica-articol-lab`). Nicio imagine cu drepturi incerte nu se publică.

**Firul vizual al seriei (E5):** firul cu noduri din E4 devine **o cale de autorizare**: un traseu cu porți, la care un semn e arătat și verificat. Firul sugerează o temă comună, nu o descendență tehnică: paiza nu e strămoșul tokenului.

---

## 1. Copertă (16:9, conceptuală)

**Etichetă obligatorie în legendă:** „Ilustrație conceptuală, nu reconstituire istorică.”

**Prompt narativ:**
> Cadru larg, 16:9, lumină joasă de dimineață. În prim-plan, pe o suprafață de lemn uzat, o placă rotundă de fier, cu o mască de animal în partea de sus și o inscripție verticală încrustată cu argint, într-un alfabet pătrat (după modelul plăcii Met 1993.256, fără text lizibil inventat). Placa e prinsă de o curea de piele. În planul secund, neclar, o poartă de stație de poștă din lemn, deschisă pe jumătate, și un cal înșeuat, ținut de cineva al cărui chip nu se vede. Din marginea dreaptă a plăcii pornește o linie fină, ca un fir de argint, care traversează cadrul și trece prin trei porți tot mai abstracte: o poartă de lemn, un cadru de lumină, apoi un mic dreptunghi luminos, ca o fereastră de confirmare fără text. Fiecare poartă e ceva mai îngustă decât precedenta. Paletă: fier închis, argint mat, lemn cald, un singur accent rece în ultima poartă. Spațiu liber în treimea stângă de sus pentru titlu, dacă formatul îl cere.

**Evită:** roboți, mâini robotice, creiere digitale; un cal alături de un robot; lacăte sau chei-clișeu din aur; cod sau text lizibil pe ecrane; inscripții inventate în alfabetul Phakpa (ar fi texte false); armuri sau scene de luptă.

**Alt text propus:** „Ilustrație conceptuală: o placă rotundă de fier cu inscripție încrustată cu argint, în fața unei porți de stație, din care pornește un fir subțire ce trece prin porți tot mai înguste, până la o fereastră luminoasă de confirmare.”

**Verificare iconografică necesară:** forma plăcii (rotundă, cu masca de animal sus, inscripție verticală) trebuie să urmeze fotografia Met 1993.256. Inscripția nu se reproduce ca text lizibil. Poarta stației e generică; nu există o reconstituire documentată a unei stații Yam care să poată fi copiată.

## 2. Imagine documentară

**Recomandare:** fotografia muzeului pentru **placa Met 1993.256** (*Safe Conduct Pass (Paiza) with Inscription in Phakpa Script*), fața și, dacă e disponibil, reversul (inscripția inversată).

- **Sursa:** The Metropolitan Museum of Art, fișa https://www.metmuseum.org/art/collection/search/39624; API: `primaryImage` = https://images.metmuseum.org/CRDImages/as/original/DT7052.jpg (verificat 2026-12-13).
- **Drepturi:** API-ul Met indică `isPublicDomain: true`; fișa (instantaneul din 15.03.2026) afișează „Public Domain”; eseul Rubin creditează imaginea „CC0 – Creative Commons (CC0 1.0)”. Programul Open Access al Met permite reutilizarea fără restricții. **De reconfirmat la descărcare** (fișa live a răspuns 429 clienților automați la 2026-12-13).
- **Atribuire propusă:** „Placă de autoritate (paiza) cu inscripție în alfabetul Phakpa, China, dinastia Yuan, sfârșitul secolului al XIII-lea. Fier cu încrustații de argint, înălțime 18,1 cm. The Metropolitan Museum of Art, New York, 1993.256 (domeniul public).”
- **Legendă propusă:** „Inscripția, în traducerea muzeului: «Prin puterea Cerului Veșnic, un edict al Împăratului [Hanului]. Cine nu are respect va fi vinovat.» Placa nu numește purtătorul.”
- **Ce dovedește:** forma unei tăblițe de mesager din epoca reformelor lui Kublai (rotundă, Phakpa) și formula de autoritate. **Ce nu dovedește:** cum era verificată la stații, cine a purtat-o, unde a fost folosită.

**Alternativă:** o tăbliță alungită a Hoardei de Aur (forma tradițională, păstrată în afara Yuan), pentru contrastul de recunoaștere. Atwood folosește o fotografie Alamy (drepturi comerciale): **nu se reutilizează**. De căutat un exemplar cu licență deschisă (de ex. Ermitaj, colecții publice) înainte de orice propunere.

## 3. Diagramă explicativă

**Titlu:** „De la cerere la faptă: unde se decide dreptul de a acționa”

**Elemente, de la stânga la dreapta (rândul de jos, contemporan):**
1. **Cererea** utilizatorului („rezervă o cameră”).
2. **Agentul**: interpretează cererea și citește conținut din surse externe (pagini, e-mailuri, fișiere). Un fir punctat, roșu, intră aici din „conținut străin” (injecția indirectă).
3. **Verificarea**: cine cere (autentificare) și ce are voie (autorizare: token, domenii de acces, destinatarul tokenului).
4. **Decizia de autorizare în sistemul care execută** (nu în model) — eticheta „complete mediation”.
5. **Confirmarea umană** pentru acțiunile cu efecte importante (plată, mesaj trimis, acceptarea unor termeni).
6. **Acțiunea** (rezervarea, plata).
7. **Jurnalul** (ce, când, cu ce drept) și **revocarea** (cheile vechi retrase).
8. Deasupra întregului rând, o bară: „Răspunderea: operatorul, organizația, utilizatorul, furnizorul — nu programul”.

**Rândul de sus (istoric, aliniat doar acolo unde corespondența e de funcție):**
- tăblița (semnul) ↔ tokenul;
- decretul cu sigiliu roșu / autorizația scrisă ↔ domeniile de acces;
- omul de la poarta stației ↔ verificarea (cu mențiunea „om care putea refuza” vs „program care acceptă sau respinge”);
- grefierul care notează orele (o versiune a lui Polo) ↔ jurnalul;
- retragerea tăblițelor la schimbarea hanului (regulă ignorată în practică) ↔ revocarea.
- **Fără corespondent istoric**: firul punctat al conținutului străin care intră în agent (cazul Blanc e marcat separat, ca „participant compromis”, nu ca injecție).

**Legendă obligatorie:** „Corespondențele sunt de funcție, nu de mecanism. Tăblița era verificată de oameni și nu autentifica criptografic; un agent interpretează instrucțiuni care pot veni din conținutul citit. Schema nu descrie un produs anume.”

**Ce trebuie evitat:** săgeți care sugerează descendența (paiza → token); pictograme de roboți; cifre.

## 4. Imagine opțională (utilizare duală)

Nu e recomandată pentru publicare în această versiune: o reprezentare a utilizării militare riscă să devină propagandistică. Dacă autorul o dorește, varianta sobră e o hartă schematică a drumului lui Theodulus (Karakorum → Niceea), cu legenda „misiune diplomatică și de recunoaștere sub același semn”, construită pe baza textului lui Rubrouck, fără figuri umane. Traseul exact nu e documentat și trebuie marcat ca aproximativ.

---

## Imagini livrate de autor (2026-12-13)

Fișierele sunt în `imagini/`. Copertele sunt generate cu AI (nu sunt fotografii documentare). Pentru fiecare copertă există originalul PNG (1672 × 941, păstrat local, ignorat de Git) și o variantă WebP q80 (1600 px lățime), pregătită pentru `public/images/lab/{slug}.webp` la publicare. SVG-urile au fost verificate: XML valid, fără scripturi și fără resurse externe; randarea a fost inspectată vizual. Imaginile nu sunt încă aprobate pentru publicare: verificarea finală se face în componenta reală a site-ului, prin `publica-articol-lab`.

Metadatele complete sunt în `imagini/metadate-livrate.md`, livrat de autor odată cu diagramele.

- `e5-cheia-drepturile-si-mandatul.svg` (exemplul ipotetic al rezervării: token, drepturi pentru operație, limitele cererii) și `e5-instructiunea-si-controlul-actiunii.svg` (scenariul OWASP LLM06 cu e-mailul: trei controale posibile). Ambele au fost validate și randate. Textul articolului trebuie să spună același lucru (auditul extern A1, A2, A5; revizia v0.9.2).
- **Coperta:** `e5-coperta-paiza-accesul-se-decide.webp`, livrată de autor (2026-12-13, „Mongol Relay Station Across Open Steppe-2”). E varianta finală: dealuri fără turnuri, paiza simplificată. Un mesager întinde însemnul spre omul de la intrarea popasului; în fundal, un îngrijitor ține calul. Alt textul și legenda sunt în metadate.
- **Prima variantă** („Authority at the Relay Gate-1”, cu turnuri pe dealuri) e înlocuită editorial, după metadate. Se păstrează local ca `e5-coperta-varianta-1-inlocuita.png` (ignorată de Git, fără WebP) și nu se folosește.
- **Imaginea documentară:** fotografia Met 1993.256, marcată Public Domain pe fișă; de descărcat și reconfirmat la publicare.
