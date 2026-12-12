# Episodul 3 — Specificații vizuale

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
