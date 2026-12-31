# Episodul 3 — Specificații vizuale

> **Starea finală (2026-12-13):** imaginile folosite efectiv, cu alt text, legende, poziții și statut, sunt în `../IMAGINI-INVENTAR.md`. Specificațiile de mai jos (§1–§4 și propunerile inițiale) sunt **istorice**. Unde diferă de inventar, sunt **înlocuite** și nu se mai aplică. Secțiunea „Imagini livrate de autor” consemnează livrarea; refacerile ulterioare (SVG-urile la 720) și integrarea sunt tot în inventar.

*Pentru draftul v0.9.0 (2026-12-12).*

Nu s-a generat și nu s-a descărcat nicio imagine. La publicare, imaginile devin WebP (`cwebp -q 80`) în `public/images/lab/{slug}.webp` (skill-ul `publica-articol-lab`, §5.3.1). Nicio imagine cu drepturi incerte nu se publică.

**Firul vizual al seriei (E3):** fluxul de resurse din E2 devine **semnal și cablu**: o linie care sare din turn în turn, ca o privire, și se continuă, discret, ca fir. Firul sugerează o temă comună, nu o descendență tehnică.

---

## 1. Copertă (16:9, conceptuală)

**Etichetă obligatorie în legendă:** „Ilustrație conceptuală, nu reconstituire istorică.”

**Prompt narativ:**
> Peisaj larg din nordul Franței, la sfârșit de vară, lumină de după-amiază târzie, cer limpede cu o ușoară pâclă la orizont. Pe trei culmi succesive, la distanțe mari, câte un turn mic de piatră cu un catarg pe acoperiș; pe fiecare catarg, o bârnă lungă cu câte un braț scurt la capete, toate în aceeași poziție. Turnul din prim-plan e la stânga, mai mare; prin fereastra lui îngustă se vede doar o lunetă îndreptată spre turnul următor; omul nu e vizibil sau e doar o siluetă. O linie foarte fină, aproape transparentă, leagă vârfurile celor trei turnuri, ca o rază de privire. Spre marginea dreaptă, linia coboară și continuă, abia sugerată, ca un fir subțire care se pierde în iarba de pe ultima culme. Fără text pe imagine. Spațiu liber în treimea superioară dreaptă pentru titlu, dacă formatul o cere. Paletă naturală, desaturată, coerentă cu Lab.

**Evită:** soldați, steaguri revoluționare, ghilotine sau alte clișee ale anului 1794; turnuri „medievale” cu creneluri; un robot sau o interfață digitală; fulgere sau scântei electrice; cifre sau cuvinte pe imagine.

**Alt text propus:** „Ilustrație conceptuală: trei turnuri de telegraf optic pe culmi succesive, cu brațele în aceeași poziție, legate de o linie fină care se continuă ca un fir.”

**Verificare iconografică necesară:** forma turnurilor variază (de la turnuri de biserică la construcții dedicate). Pentru aspectul aparatului e bine să se folosească drept referință modelul de la Musée des Arts et Métiers sau gravurile din Chappe 1840 (planșele din PDF-ul cnum). Poziția „aceeași pe toate turnurile” e o simplificare: în realitate semnalul trecea succesiv, nu simultan.

## 2. Imagine documentară

Niciuna nu e încă verificată pentru drepturi. Variante, în ordinea preferinței:

| Variantă | Ce ar arăta | Ce dovedește | Drepturi (de verificat) | Status |
|---|---|---|---|---|
| A. Model al telegrafului Chappe, Musée des Arts et Métiers (Paris) | Aparatul: regulatorul, indicatorii, manivela | Mecanismul descris în deschidere | Fotografiile muzeului sau ale Google Arts & Culture: condiții de reutilizare neverificate. Numărul de inventar trebuie confirmat pe pagina muzeului. Alternativă: o fotografie Wikimedia Commons cu licență deschisă a unui turn restaurat (de ex. Saverne sau Marly), cu autorul și licența verificate. | NEEDS VERIFICATION |
| B. Planșă din *Histoire de la télégraphie* (1840), PDF cnum | Gravura aparatului sau a pozițiilor semnalelor | Sistemul de semne descris de familia Chappe | Original în domeniul public; condițiile de reutilizare a scanării cnum trebuie verificate | NEEDS VERIFICATION |
| C. Gravură cu *Great Eastern* la așezarea cablului (1865–1866) | Nava și cablul | Logistica legăturii din 1866 | Gravuri de epocă în domeniul public; reproducerea (muzeu, bibliotecă) trebuie verificată | Opțional |

**Legendă-tip (A):** „Model al telegrafului optic Chappe: o bârnă principală și două brațe mai scurte, manevrate din interiorul turnului cu o manivelă. Semnalul era valabil doar când bârna principală stătea la verticală sau la orizontală. Musée des Arts et Métiers, Paris (inventarul și sursa fotografiei de confirmat).”

**Legendă-tip (B):** „Planșă din *Histoire de la télégraphie* (Chappe, ediția din 1840). Conservatoire numérique des Arts et Métiers.”

## 3. Diagramă explicativă: ce înseamnă „rapid”

Trei coloane, aceeași structură de rânduri.

**Coloane (etichete):** „Ștafetă umană (chasqui)”, „Telegraf optic (Chappe)”, „Cablu electric (1866)”.

**Rând de sus, „Ce se mișcă”:**
- chasqui: un om (pictogramă alergător) și, în balon, un mesaj în cuvinte;
- Chappe: un semnal (o poziție de brațe) care sare de la turn la turn; mesajul în cuvinte apare doar la capete, într-un dicționar închis;
- cablu: un impuls pe fir; mesajul în cuvinte apare doar la capete, la operator.

**Rândul de mijloc, „Cine înțelege”:** în fiecare coloană, un ochi deschis sau închis la fiecare nod:
- chasqui: ochi deschis la fiecare stație;
- Chappe: ochi închis la turnurile intermediare, deschis la capete;
- cablu: ochi deschis la capete.

**Rândul de jos, „Șase întrebări”:** șase pictograme mici, fără valori, identice în cele trei coloane: latență (ceas), debit (pâlnie), disponibilitate (soare/lună), fiabilitate (bifă), reziliență (două căi), securitate (lacăt). Sub fiecare coloană, o notă scurtă, din tabelul articolului: de exemplu „oprit de noapte și ceață” sub Chappe.

**În afara cadrului, dedesubt, cu linie punctată și eticheta „Analogie, nu descendență”:** o a patra coloană, mai palidă, „Transport digital (de ex. MCP)”, cu impuls pe linie, ochi închis pe drum și nota „transportul nu definește ce înseamnă mesajele”.

**Legenda diagramei (obligatorie):** „Schemă explicativă. Primele trei coloane rezumă sursele istorice citate în articol (Cieza, Garcilaso, Du Camp, Chappe 1840, Bright). A patra coloană e o analogie funcțională cu un protocol actual, nu o filiație tehnică. Diagrama nu compară valori: sursele nu dau mărimi comparabile.”

**Fără cifre** pe diagramă.

## 4. Imagine internă opțională

O pagină de jurnal sau textul mesajului din august 1858 (atlantic-cable.com publică transcrieri; originalele sunt în arhive britanice și americane). Se folosește doar dacă există o reproducere a unui document original cu drepturi clare. Altfel, se renunță.

---

## Imagini livrate de autor (2026-12-13)

Fișierele sunt în `imagini/`. Copertele sunt generate cu AI (nu sunt fotografii documentare). Pentru fiecare copertă există originalul PNG (1672 × 941, păstrat local, ignorat de Git) și o variantă WebP q80 (1600 px lățime), pregătită pentru `public/images/lab/{slug}.webp` la publicare. SVG-urile au fost verificate: XML valid, fără scripturi și fără resurse externe; randarea a fost inspectată vizual. Imaginile nu sunt încă aprobate pentru publicare: verificarea finală se face în componenta reală a site-ului, prin `publica-articol-lab`.

### Copertă: `e3-coperta-operatorul-si-semnalul.webp`

- **Scena:** un operator dintr-un turn de piatră privește printr-o lunetă spre un turn îndepărtat, pe o culme. Pe acoperiș se vede aparatul Chappe: regulatorul și cele două brațe.
- **Alt text propus:** „Ilustrație conceptuală: un operator al telegrafului optic privește printr-o lunetă dintr-un turn de piatră spre un turn îndepărtat; pe acoperiș, bârna și brațele aparatului Chappe.”
- **Legendă:** „Ilustrație conceptuală, generată cu AI; nu este o reconstituire istorică.”
- **Față de spec. §1:** spec. propunea trei turnuri pe culmi, legate de un fir. Coperta livrată pune operatorul în centru și e compatibilă cu draftul: luneta „prinsă în zid” și turnul vecin la 10–15 km (S1). Forma aparatului trebuie comparată cu modelul de la Musée des Arts et Métiers sau cu planșele din Chappe 1840 (verificarea iconografică din spec. rămâne).

### Diagramă: `semnalul-trece-sensul-la-capete.svg` (viewBox 720 × 1580, refăcută îngust)

- **Refăcută la 720 de lățime (sesiunea principală, 2026-12-13), la cererea lui Alex:** același conținut și aceleași texte, rearanjate pe verticală pentru telefon (verificată la 390 px). Originalul de 1200 e păstrat local, ignorat de Git (`*-original-1200.svg`).

- **Titlu:** „Semnalul trece. Sensul se descifrează la capete.” Plecarea (mesajul codificat cu vocabularul) → stațiile intermediare care reproduc semnalul („Observă → manevrează → verifică”) → sosirea (mesajul decodificat cu vocabularul).
- **Susținere în draft:** S1, unde operatorii trebuiau să reproducă semnalele și să verifice că fuseseră repetate, iar sensul era închis în vocabular. Nota „Accesul separat la vocabular nu garantează, singur, confidențialitatea” se potrivește cu frauda Blanc (S6).
- **Loc recomandat:** după paragraful despre separarea transportului de sens (S3).
- **Alt text propus:** „Schemă: la plecare, mesajul e codificat în semnale cu ajutorul vocabularului; stațiile intermediare doar observă și reproduc semnalul; la sosire, semnalele sunt decodificate cu vocabularul.”
- **Legendă:** „Schemă funcțională simplificată a telegrafului optic Chappe, după Chappe 1840 și Du Camp 1867. Aparatele sunt stilizate.”

### Diagramă: `primul-semnal-mesajul-inca-soseste.svg` (viewBox 720 × 1080, refăcută îngust)

- **Refăcută la 720 de lățime (sesiunea principală, 2026-12-13), la cererea lui Alex:** același conținut și aceleași texte, rearanjate pe verticală pentru telefon (verificată la 390 px). Originalul de 1200 e păstrat local, ignorat de Git (`*-original-1200.svg`).

- **Titlu:** „Primul semnal a ajuns. Mesajul încă sosește.” Două linii de timp: aceeași latență, debit diferit, același mesaj de 6 simboluri. Corespunde secțiunii despre „ce înseamnă rapid” și rândurilor latență/debit din tabel.
- **Loc recomandat:** lângă tabelul cu cele șase întrebări, înaintea lui.
- **Alt text propus:** „Două linii de timp: în ambele, primul simbol ajunge după același interval, dar în a doua simbolurile următoare sosesc de două ori mai des, așa că mesajul se completează mai devreme.”
- **Legendă:** „Exemplu schematic, fără valori istorice. Latența și debitul sunt măsuri diferite ale vitezei.”
- **Față de spec. §3:** spec. propunea o singură diagramă cu trei coloane (chasqui, Chappe, cablu). Cele două diagrame livrate împart ideea în două: separarea semnalului de sens și diferența latență/debit. Comparația pe trei coloane rămâne în tabelul articolului.

### Nelivrate

Imaginea documentară §2 (model Arts et Métiers sau planșa Chappe 1840, drepturi de verificat) și imaginea opțională §4.

## Revizia v0.9.2 (2026-12-13): verificare și integrare

- **`semnalul-trece-sensul-la-capete.svg`:** integrată în S3, după paragraful despre semnalele de serviciu (operatorii recunosc pozițiile, nu sensul). Alt text (în draft): „Schemă în trei zone. La plecare, mesajul este codificat în semnale cu ajutorul vocabularului. Două stații intermediare observă, manevrează și verifică, reproducând succesiv aceeași poziție a aparatului. La sosire, semnalele sunt decodificate în cuvinte cu ajutorul vocabularului.” Legendă: „Schemă funcțională simplificată a telegrafului optic Chappe, după Chappe 1840 și Du Camp 1867. Aparatele sunt stilizate. Reproducerea semnalului nu cere cunoașterea conținutului depeșei, dar nici nu garantează, singură, confidențialitatea.” Conținut verificat: limitată explicit la Chappe; nu sugerează că operatorii nu recunosc semnele; fără lacăt.
- **`primul-semnal-mesajul-inca-soseste.svg`:** integrată în S5 („Viteza nu e totul”), după paragraful Latimer Clark, înaintea tabelului (loc schimbat față de nota anterioară: așa urmează direct explicației latență / debit / durată). Alt text (în draft): „Două linii de timp pe aceeași scară, pentru același mesaj de șase simboluri. Transmisiile încep simultan și primul simbol ajunge în același moment. Pe prima linie, simbolurile următoare sosesc rar; pe a doua, de două ori mai des, așa că mesajul se completează mai devreme.” Legendă: „Exemplu schematic, fără valori istorice. Latența și debitul sunt măsuri diferite ale vitezei.”
- **Coperta:** verificată față de `suplimentare.md` §4.A (detalii în `qa.md` §16.3). Corespunde în esență; abateri minore: lumină caldă, mai puțin desaturată; luneta pe suport, nu „prinsă în zid”; manipulatorul din încăpere nu se vede. Verificarea iconografică față de planșele Chappe 1840 / modelul Arts et Métiers rămâne de făcut. Legenda: „Ilustrație conceptuală a unui operator într-o stație de telegraf optic Chappe; generată cu AI, nu o reconstituire istorică.”
- **Lizibilitate la 360–390 px: REZOLVATĂ (2026-12-13, variante de 720).** Observația inițială: ambele SVG-uri au viewBox de 1200 de lățime; textul secundar ajunge la ~6–7 px. Propunere: variante înguste (~720) sau text secundar ≥ ~36–40 de unități (`qa.md` §16.3).

### Inventar (2026-12-13)

| Categorie | Elemente |
|---|---|
| În repo | Coperta (WebP + PNG ignorat), cele două SVG-uri |
| Doar descrise în specificații | Imaginea documentară §2 (planșa Chappe 1840 sau modelul Arts et Métiers); imaginea opțională §4 |
| Generate anterior, indisponibile local | Niciuna găsită |
| Drepturi sau proveniență neclarificate | Imaginea documentară (nedescărcată); coperta: generată cu AI, instrumentul neconsemnat |
