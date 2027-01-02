# Infrastructurile puterii — inventarul imaginilor

Inventarul unic al celor 15 imagini integrate în drafturi: 5 coperte WebP și 10 diagrame SVG. Ultima actualizare: 2026-12-13, sesiunea principală, după integrarea din E1 v0.9.3, E2 v0.9.2, E3 v0.9.3, E4 v0.9.1 și E5 v0.9.3.

Toate imaginile sunt **integrate în drafturi** și **verificate tehnic**:
- toate cele 15 se încarcă în previzualizarea locală;
- SVG-urile au XML valid, nu au scripturi sau resurse externe și sunt randate la 390 px;
- fiecare copertă apare o singură dată în corp.

**Nicio imagine nu e aprobată pentru publicare.** Aprobarea e a lui Alex. Statutul drepturilor e cel documentat; nu se presupune nicio licență.

**Destinația la publicare** (`publica-articol-lab`):
- fișierele merg în `public/images/lab/{slug}/{fișier}`;
- coperta e declarată în frontmatter (`image`, `image_alt`) și afișată o singură dată în corp;
- căile `./imagini/…` din drafturi se rescriu la publicare;
- SVG-urile rămân vectoriale, afișate cu lățime fluidă (maximum ~520–720 px).

Specificațiile din `imagini.md` ale fiecărui episod sunt **istorice**. Unde diferă de acest inventar, inventarul prevalează.

## E1 · copertă · `e1-coperta-schimb-de-cai.webp`

- **Cale:** `episod-01-yam-infrastructura/imagini/e1-coperta-schimb-de-cai.webp` → la publicare `/images/lab/de-la-reteaua-yam-la-agentii-ai/e1-coperta-schimb-de-cai.webp`
- **Format:** WebP q80, 1600 × 901 px (din PNG 1672 × 941, local)
- **Titlu (SVG):** —
- **Descriere vizuală:** Un curier pe un cal obosit, la o stație din stepă; un om ține un cal odihnit, înșeuat; în fundal, un îngrijitor cu fân și un adăpost de lemn.
- **Alt text:** „Ilustrație conceptuală: la o stație din stepă, un curier abia sosit pe un cal obosit, lângă un om care ține un cal odihnit, înșeuat; în fundal, un îngrijitor duce fân.”
- **Legendă (în draft):** *Ilustrație conceptuală a unui schimb de cai într-o rețea de poștă călare, generată cu AI. Scena folosește repere istorice generale, fără a reprezenta o reconstituire documentată a unei stații Yam.*
- **Proveniență:** Generată cu AI la cererea autorului (instrument nedocumentat în repo; fișierul livrat: „Schimb de cai pe stepa mongolă.png”).
- **Drepturi:** Imagine generată pentru articol; nu e fotografie și nu reproduce o lucrare protejată identificată. Statutul juridic al imaginilor generate nu e evaluat aici.
- **Limitele reprezentării:** Conceptuală: arhitectura stației, șaua și echipamentul nu sunt verificate iconografic pentru sec. XIII.
- **Poziție:** „deschidere”, după paragraful care începe „Documentare încheiată la 11 decembrie 2026. Analiză editori…”
- **Stare:** integrată; verificată tehnic; neaprobată.

## E1 · diagramă 3a · `stafeta-yam-mesajul-continua.svg`

- **Cale:** `episod-01-yam-infrastructura/imagini/stafeta-yam-mesajul-continua.svg` → la publicare `/images/lab/de-la-reteaua-yam-la-agentii-ai/stafeta-yam-mesajul-continua.svg`
- **Format:** SVG, viewBox 720 × 1110
- **Titlu (SVG):** Ștafeta Yam — mesajul merge mai departe
- **Descriere vizuală:** Trei stații legate de traseul mesajului; doi cai pe etape; la stația B: calul care se oprește, predarea care cere timp, calul odihnit care preia etapa.
- **Alt text:** „Schemă: un mesaj trece prin stațiile A, B și C. La stația B, calul obosit se oprește, iar un cal odihnit preia etapa următoare. Predarea cere timp. Și curierul poate fi schimbat, în funcție de organizarea ștafetei.”
- **Legendă (în draft):** *Schemă simplificată după* Istoria secretă a mongolilor *§279–280 și Marco Polo, cartea a II-a, cap. 26. Distanțele și numărul cailor variau; schema nu e la scară.*
- **Proveniență:** Livrată de autor (2026-12-13), refăcută la 720 de lățime de sesiunea principală, cu același conținut; originalul de 1200 e local.
- **Drepturi:** Desen propriu al proiectului.
- **Limitele reprezentării:** Fără scară; nu arată cotele gospodăriilor (E2) și nici formulele (rămase în text).
- **Poziție:** „Viteza aparține rețelei, nu calului”, după paragraful care începe „Schematic, mecanismul arată așa:…”
- **Stare:** integrată; verificată tehnic; neaprobată.

## E1 · diagramă 3b · `curier-agent-ai-natura-sarcinii.svg`

- **Cale:** `episod-01-yam-infrastructura/imagini/curier-agent-ai-natura-sarcinii.svg` → la publicare `/images/lab/de-la-reteaua-yam-la-agentii-ai/curier-agent-ai-natura-sarcinii.svg`
- **Format:** SVG, viewBox 720 × 1490
- **Titlu (SVG):** Ce se întâmplă cu informația pe drum?
- **Descriere vizuală:** Două benzi: ștafeta (ordin → transport → predare → destinatar) și un exemplu de sistem AI (sarcină → interpretare → instrument → rezultat).
- **Alt text:** „Comparație: în ștafetă, același document e redactat, purtat, preluat și citit. Într-un exemplu de sistem AI, o sarcină de documentare e interpretată, duce la o căutare și produce o sinteză nouă.”
- **Legendă (în draft):** *Analogie de funcție, nu de mecanism și nici descendență tehnică. Curierul predă mesajul; agentul îl poate transforma și poate executa operații. Sistemele AI pot avea organizări diferite.*
- **Proveniență:** Livrată de autor, refăcută la 720 de sesiunea principală, cu același conținut.
- **Drepturi:** Desen propriu.
- **Limitele reprezentării:** Analogie de funcție; un singur exemplu de organizare AI.
- **Poziție:** „De la curier la agent: unde se oprește analogia”, după paragraful care începe „Un agent AI e un program care duce la capăt o sarcină în mai…”
- **Stare:** integrată; verificată tehnic; neaprobată.

## E2 · copertă · `e2-coperta-munca-din-spatele-vitezei.webp`

- **Cale:** `episod-02-economia/imagini/e2-coperta-munca-din-spatele-vitezei.webp` → la publicare `/images/lab/pretul-vitezei-de-la-caii-imperiilor-la-centrele-de-date/e2-coperta-munca-din-spatele-vitezei.webp`
- **Format:** WebP q80, 1600 × 901 px (din PNG 1672 × 941, local)
- **Titlu (SVG):** —
- **Descriere vizuală:** Un om repară un harnașament lângă o șa; un îngrijitor duce fân cailor din țarc; departe, un călăreț pe drum.
- **Alt text:** „Ilustrație conceptuală: la un popas din stepă, un om repară un harnașament lângă o șa, iar un îngrijitor duce fân cailor; departe, pe drum, un călăreț se îndepărtează.”
- **Legendă (în draft):** *Curierul a plecat. Munca continuă. Ilustrație conceptuală a muncii de întreținere într-un popas al unei rețele de poștă călare, generată cu AI; nu este o reconstituire istorică.*
- **Proveniență:** Generată cu AI la cererea autorului (fișierul livrat: „The Quiet Work Behind Speed.png”).
- **Drepturi:** Ca la E1.
- **Limitele reprezentării:** Conceptuală; arhitectura popasului nu e verificată iconografic. Spec. inițială (imagine împărțită cu centru de date) e înlocuită.
- **Poziție:** „deschidere”, după paragraful care începe „Documentare încheiată la 12 decembrie 2026, revizuită la 13…”
- **Stare:** integrată; verificată tehnic; neaprobată.

## E2 · diagramă · `e2-pregatit-inainte-de-cerere.svg`

- **Cale:** `episod-02-economia/imagini/e2-pregatit-inainte-de-cerere.svg` → la publicare `/images/lab/pretul-vitezei-de-la-caii-imperiilor-la-centrele-de-date/e2-pregatit-inainte-de-cerere.svg`
- **Format:** SVG, viewBox 720 × 1434
- **Titlu (SVG):** Ce trebuie să fie pregătit înainte să vină cererea?
- **Descriere vizuală:** Două benzi (stație de poștă, centru de date), cu trei categorii de resurse care converg spre infrastructură, din care pleacă un mesaj sau un rezultat.
- **Alt text:** „Schemă în două benzi. La o stație de poștă, spațiul și echipamentele (adăpost, țarc, harnașament), capacitatea disponibilă (cai odihniți, oameni pregătiți) și întreținerea (furaje, apă, îngrijire, reparații) converg spre stație, din care pleacă un singur mesaj. La un centru de date, clădirea, serverele și echipamentele, capacitatea de calcul și alimentarea disponibilă, electricitatea, răcirea, personalul și mentenanța converg spre centru, din care pleacă un singur rezultat.”
- **Legendă (în draft):** *Analogie de funcții, nu de mecanism: finanțarea și costurile diferă între contexte. Schemă generică, nu reconstituirea unei stații anume.*
- **Proveniență:** Desenată de sesiunea principală după specificația autorului din `suplimentare.md` (2026-12-13), la 720.
- **Drepturi:** Desen propriu.
- **Limitele reprezentării:** Analogie de funcții; nu e o contabilitate a costurilor.
- **Poziție:** „Din drumuri în cabluri și centre de date”, după paragraful care începe „IEA observă că centrele de date se umplu treptat cu servere …”
- **Stare:** integrată; verificată tehnic; neaprobată.

## E2 · diagramă · `e2-mai-ieftin-pe-operatie-cost-total.svg`

- **Cale:** `episod-02-economia/imagini/e2-mai-ieftin-pe-operatie-cost-total.svg` → la publicare `/images/lab/pretul-vitezei-de-la-caii-imperiilor-la-centrele-de-date/e2-mai-ieftin-pe-operatie-cost-total.svg`
- **Format:** SVG, viewBox 720 × 1030
- **Titlu (SVG):** Mai ieftin pe operație. Cât costă în total?
- **Descriere vizuală:** Trei bare pe aceeași scară: 1.000 (10 × 100), 3.000 (1 × 3.000), 500 (1 × 500), sub eticheta „Operație de 10 ori mai ieftină”.
- **Alt text:** „Grafic cu trei bare pe aceeași scară, exemplu ipotetic în unități de cost. Inițial: 100 de operații a câte 10 unități, cost total 1.000. Operația devine de 10 ori mai ieftină și volumul crește de 30 de ori: 3.000 de operații a câte o unitate, cost total 3.000. Volumul crește de 5 ori: 500 de operații, cost total 500.”
- **Legendă (în draft):** *Exemplu ipotetic, în unități de cost. Ilustrează calculul; nu demonstrează efectul de recul în economia reală.*
- **Proveniență:** Desenată de sesiunea principală după specificația autorului, la 720; înlocuiește tabelul ipotetic.
- **Drepturi:** Desen propriu.
- **Limitele reprezentării:** Exemplu ipotetic; nu demonstrează efectul de recul.
- **Poziție:** „Mai ieftin pe operație, mai scump în total”, după paragraful care începe „Un exemplu ipotetic arată de ce costul pe operație nu spune …”
- **Stare:** integrată; verificată tehnic; neaprobată.

## E3 · copertă · `e3-coperta-operatorul-si-semnalul.webp`

- **Cale:** `episod-03-comunicatia/imagini/e3-coperta-operatorul-si-semnalul.webp` → la publicare `/images/lab/mesajul-fara-mesager-informatia-care-calatoreste-singura/e3-coperta-operatorul-si-semnalul.webp`
- **Format:** WebP q80, 1600 × 901 px (din PNG 1672 × 941, local)
- **Titlu (SVG):** —
- **Descriere vizuală:** Un operator privește printr-o lunetă de alamă pe suport, de la fereastra unei stații de piatră; pe acoperiș, aparatul Chappe (bârnă și două brațe); pe o culme îndepărtată, alt turn.
- **Alt text:** „Ilustrație conceptuală: un operator privește printr-o lunetă dintr-o stație de piatră spre un turn îndepărtat; pe acoperiș se văd bârna și brațele aparatului Chappe.”
- **Legendă (în draft):** *Ilustrație conceptuală a unui operator într-o stație de telegraf optic Chappe, generată cu AI; nu este o reconstituire istorică.*
- **Proveniență:** Generată cu AI la cererea autorului (fișierul livrat: „The operator and the distant signal.png”).
- **Drepturi:** Ca la E1.
- **Limitele reprezentării:** Iconografie verificată parțial: aparatul corespunde; luneta nu (sursele descriu două lunete fixe în cutii de lemn). Vezi decizia D-05 din PREDARE.
- **Poziție:** „deschidere”, după paragraful care începe „Documentare încheiată la 12 decembrie 2026, revizuită la 13…”
- **Stare:** integrată; verificată tehnic; neaprobată.

## E3 · diagramă · `semnalul-trece-sensul-la-capete.svg`

- **Cale:** `episod-03-comunicatia/imagini/semnalul-trece-sensul-la-capete.svg` → la publicare `/images/lab/mesajul-fara-mesager-informatia-care-calatoreste-singura/semnalul-trece-sensul-la-capete.svg`
- **Format:** SVG, viewBox 720 × 1372
- **Titlu (SVG):** Semnalul trece. Sensul se descifrează la capete.
- **Descriere vizuală:** Plecare (codificare cu vocabularul) → stații intermediare care reproduc semnalul → sosire (decodificare cu vocabularul).
- **Alt text:** „Schemă în trei zone. La plecare, mesajul este codificat în semnale cu ajutorul vocabularului. Două stații intermediare observă, manevrează și verifică, reproducând succesiv aceeași poziție a aparatului. La sosire, semnalele sunt decodificate în cuvinte cu ajutorul vocabularului.”
- **Legendă (în draft):** *Schemă funcțională simplificată a telegrafului optic Chappe, după Chappe 1840 și Du Camp 1867. Aparatele sunt stilizate. Reproducerea semnalului nu cere cunoașterea conținutului depeșei, dar nici nu garantează, singură, confidențialitatea.*
- **Proveniență:** Livrată de autor, refăcută la 720 de sesiunea principală.
- **Drepturi:** Desen propriu.
- **Limitele reprezentării:** Aparate stilizate; poziția desenată nu codifică un cuvânt.
- **Poziție:** „Ce se schimbă prin semnal”, după paragraful care începe „La un alergător chasqui, cele trei se suprapun aproape compl…”
- **Stare:** integrată; verificată tehnic; neaprobată.

## E3 · diagramă · `primul-semnal-mesajul-inca-soseste.svg`

- **Cale:** `episod-03-comunicatia/imagini/primul-semnal-mesajul-inca-soseste.svg` → la publicare `/images/lab/mesajul-fara-mesager-informatia-care-calatoreste-singura/primul-semnal-mesajul-inca-soseste.svg`
- **Format:** SVG, viewBox 720 × 740
- **Titlu (SVG):** Primul semnal a ajuns. Mesajul încă sosește.
- **Descriere vizuală:** Două linii de timp cu aceeași latență și debit diferit; mesajul de șase simboluri se completează mai devreme pe a doua.
- **Alt text:** „Două linii de timp pe aceeași scară, pentru același mesaj de șase simboluri. Transmisiile încep simultan și primul simbol ajunge în același moment. Pe prima linie, simbolurile următoare sosesc rar; pe a doua, de două ori mai des, așa că mesajul se completează mai devreme.”
- **Legendă (în draft):** *Exemplu schematic, fără valori istorice: sosiri la destinație, fără erori de transmisie. Latența și debitul sunt măsuri diferite ale vitezei.*
- **Proveniență:** Livrată de autor, refăcută la 720 de sesiunea principală.
- **Drepturi:** Desen propriu.
- **Limitele reprezentării:** Schematică, fără valori istorice.
- **Poziție:** „Viteza nu e totul”, după paragraful care începe „Cablurile din 1866 arată aceeași diferență, mutată în alt me…”
- **Stare:** integrată; verificată tehnic; neaprobată.

## E4 · copertă · `e4-coperta-khipu-obiectul-si-cititorul.webp`

- **Cale:** `episod-04-reprezentarea/imagini/e4-coperta-khipu-obiectul-si-cititorul.webp` → la publicare `/images/lab/cand-realitatea-devine-date-de-la-khipu-la-reprezentarile-ai/e4-coperta-khipu-obiectul-si-cititorul.webp`
- **Format:** WebP q80, 1600 × 901 px (din PNG 1672 × 941, local)
- **Titlu (SVG):** —
- **Descriere vizuală:** O persoană privește un khipu întins pe o masă acoperită cu pânză, lângă o fereastră, într-o încăpere de studiu.
- **Alt text:** „O persoană examinează un khipu cu șnururi și noduri, întins pe o masă în lumină naturală.”
- **Legendă (în draft):** *Ilustrație conceptuală a examinării unui khipu, generată cu AI. Nu reprezintă un exemplar muzeal identificat sau o reconstituire istorică; nodurile din imagine nu sunt un exemplu de codificare.*
- **Proveniență:** Generată cu AI la cererea autorului (fișierul livrat: „Khipu, awaiting its reader.png”); metadate în `episod-04-reprezentarea/imagini/metadate-livrate.md`.
- **Drepturi:** Ca la E1.
- **Limitele reprezentării:** Nodurile nu sunt un exemplu de codificare; nu e un exemplar muzeal.
- **Poziție:** „deschidere”, după paragraful care începe „Documentare încheiată la 12 decembrie 2026, revizuită la 13…”
- **Stare:** integrată; verificată tehnic; neaprobată.

## E4 · reconstituire ilustrată · `01-masina-de-tabulat-hollerith-1890.webp`

- **Cale:** `episod-04-reprezentarea/imagini/01-masina-de-tabulat-hollerith-1890.webp` → la publicare `/images/lab/cand-realitatea-devine-date-de-la-khipu-la-reprezentarile-ai/01-masina-de-tabulat-hollerith-1890.webp`
- **Format:** WebP 1536 × 1024 (q80)
- **Titlu:** Mașina de tabulat a lui Herman Hollerith
- **Alt text:** „Birou cu 40 de cadrane în patru rânduri, un cititor cu pârghie și un clopoțel. În dreapta se află masa de sortare.”
- **Legendă (în draft):** *La recensământul american din 1890, mașina lui Hollerith însuma datele de pe cartele. Funcționarul așeza apoi fiecare cartelă în compartimentul indicat. Reconstituire ilustrată generată cu AI (ChatGPT).*
- **Descriere extinsă:** Vedere de ansamblu a mașinii de tabulat. Pe birou se văd teancurile de cartele și presa de citire. Un cablu leagă aparatul de masa de sortare.
- **Referințe:** [U.S. Census Bureau — The Hollerith Machine](https://www.census.gov/about/history/bureau-history/census-innovations/technology/hollerith-machine.html), [The Henry Ford — Hollerith Tabulating Machine, 1890](https://www.thehenryford.org/collections/explore/artifact/141019)
- **Limitele reprezentării:** desen generat cu AI, nu document de epocă; detaliile nu sunt probă istorică.
- **Poziție:** „Recensământul care nu mai încăpea în mâinile oamenilor”.
- **Stare:** integrată ca propunere; neaprobată.

## E4 · reconstituire ilustrată · `02-pantograf-hollerith-perforarea-cartelei.webp`

- **Cale:** `episod-04-reprezentarea/imagini/02-pantograf-hollerith-perforarea-cartelei.webp` → la publicare `/images/lab/cand-realitatea-devine-date-de-la-khipu-la-reprezentarile-ai/02-pantograf-hollerith-perforarea-cartelei.webp`
- **Format:** WebP 1536 × 1024 (q80)
- **Titlu:** Cum perfora funcționarul cartela cu pantograful
- **Alt text:** „Mâna apasă stiletul în șablonul din față. Brațul metalic transmite mișcarea poansonului care perforează cartela din spate.”
- **Legendă (în draft):** *Funcționarul alegea pe șablon poziția unui răspuns. La apăsarea stiletului, poansonul perfora cartela în locul corespunzător. Reconstituire ilustrată generată cu AI (ChatGPT). Grila și înscrisurile sunt orientative.*
- **Descriere extinsă:** În prim-plan se află șablonul cu găuri de ghidare. În spate, cartela stă fixată între două ghidaje, sub poanson. Brațul metalic leagă cele două puncte de lucru.
- **Referințe:** [U.S. Census Bureau — The Hollerith Machine](https://www.census.gov/about/history/bureau-history/census-innovations/technology/hollerith-machine.html), [Smithsonian Institution — Hollerith Pantograph Card Punch](https://www.si.edu/object/hollerith-pantograph-card-punch:nmah_694411)
- **Limitele reprezentării:** desen generat cu AI, nu document de epocă; detaliile nu sunt probă istorică.
- **Poziție:** „Recensământul care nu mai încăpea în mâinile oamenilor”.
- **Stare:** integrată ca propunere; neaprobată.

## E4 · schemă · `03-hollerith-cititorul-electric-de-cartele.webp`

- **Cale:** `episod-04-reprezentarea/imagini/03-hollerith-cititorul-electric-de-cartele.webp` → la publicare `/images/lab/cand-realitatea-devine-date-de-la-khipu-la-reprezentarile-ai/03-hollerith-cititorul-electric-de-cartele.webp`
- **Format:** WebP 3200 × 2080 (fără pierderi)
- **Titlu:** Cum citea mașina o cartelă?
- **Alt text:** „Secțiune prin cititor. În stânga, hârtia oprește acul. În dreapta, acul trece prin perforație și atinge mercurul.”
- **Legendă (în draft):** *Două poziții de pe aceeași cartelă, citite simultan. Acolo unde acul atingea mercurul, circuitul se închidea și contorul corespunzător avansa cu o unitate. Schemă de principiu realizată cu ChatGPT după descrierea U.S. Census Bureau, „The Hollerith Machine”.*
- **Descriere extinsă:** Cu presa închisă, hârtia intactă oprește acul din stânga și comprimă arcul. Circuitul rămâne deschis, iar contorul stă pe loc. În dreapta, acul trece prin perforație și ajunge în mercur. Contactul închide circuitul și contorul avansează cu o unitate. Mai multe perforații pot activa simultan mai multe contoare.
- **Referințe:** [U.S. Census Bureau — The Hollerith Machine](https://www.census.gov/about/history/bureau-history/census-innovations/technology/hollerith-machine.html)
- **Limitele reprezentării:** desen generat cu AI, nu document de epocă; detaliile nu sunt probă istorică.
- **Poziție:** „Recensământul care nu mai încăpea în mâinile oamenilor”.
- **Stare:** integrată ca propunere; neaprobată.

## E4 · diagramă · `e4-ce-intra-in-inregistrare.svg`

- **Cale:** `episod-04-reprezentarea/imagini/e4-ce-intra-in-inregistrare.svg` → la publicare `/images/lab/cand-realitatea-devine-date-de-la-khipu-la-reprezentarile-ai/e4-ce-intra-in-inregistrare.svg`
- **Format:** SVG, viewBox 720 × 1130
- **Titlu (SVG):** Ce intră în înregistrare?
- **Descriere vizuală:** O fișă de inventar care numără trei scaune, dintre care unul rupt; starea și istoricul rămân în afara fișei.
- **Alt text:** „O fișă numără trei scaune, deși unul este rupt. Pentru că fișa înregistrează doar categoria și cantitatea, nu putem afla din ea câte scaune sunt utilizabile.”
- **Legendă (în draft):** *Exemplu fictiv. O înregistrare poate număra corect obiectele și poate omite o proprietate necesară unei alte întrebări.*
- **Proveniență:** Livrată de autor, cu metadate; 720 de la origine.
- **Drepturi:** Desen propriu.
- **Limitele reprezentării:** Exemplu fictiv.
- **Poziție:** „O gaură pentru fiecare categorie”, după paragraful care începe „Al doilea episod al seriei a pornit de la un registru din ep…”
- **Stare:** integrată; verificată tehnic; neaprobată.

## E4 · diagramă · `e4-acelasi-nume-persoane-diferite.svg`

- **Cale:** `episod-04-reprezentarea/imagini/e4-acelasi-nume-persoane-diferite.svg` → la publicare `/images/lab/cand-realitatea-devine-date-de-la-khipu-la-reprezentarile-ai/e4-acelasi-nume-persoane-diferite.svg`
- **Format:** SVG, viewBox 720 × 1140
- **Titlu (SVG):** Același nume. Persoane diferite.
- **Descriere vizuală:** Două surse despre două persoane fictive numite Andrei Marin, contopite greșit într-un singur profil.
- **Alt text:** „Două surse descriu două persoane fictive numite Andrei Marin, un inginer din Sibiu și un avocat din Brașov. Asocierea greșită produce un singur profil cu ambele profesii.”
- **Legendă (în draft):** *Exemplu fictiv de asociere greșită. Coincidența numelui nu dovedește identitatea persoanei; legăturile dintre surse trebuie verificate.*
- **Proveniență:** Livrată de autor, cu metadate; 720 de la origine.
- **Drepturi:** Desen propriu.
- **Limitele reprezentării:** Exemplu fictiv; nu descrie arhitectura unui produs.
- **Poziție:** „Despre cine vorbește răspunsul?”, după paragraful care începe „Analogia cu khipu are o limită clară. Femeia din Peru știa c…”
- **Stare:** integrată; verificată tehnic; neaprobată.

## E5 · copertă · `e5-coperta-paiza-accesul-se-decide.webp`

- **Cale:** `episod-05-autorizarea/imagini/e5-coperta-paiza-accesul-se-decide.webp` → la publicare `/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-coperta-paiza-accesul-se-decide.webp`
- **Format:** WebP q80, 1600 × 901 px (din PNG 1672 × 941, local)
- **Titlu (SVG):** —
- **Descriere vizuală:** Un mesager întinde o paiza spre omul de la intrarea unui popas; în fundal, un îngrijitor ține un cal înșeuat; dealuri fără turnuri.
- **Alt text:** „Un mesager prezintă o paiza unui om de la intrarea unui popas; în fundal, un îngrijitor ține un cal pregătit.”
- **Legendă (în draft):** *Ilustrație conceptuală, generată cu AI, a prezentării unui semn de autoritate la un popas al rețelei mongole. Nu reprezintă o procedură documentată sau un exemplar muzeal reprodus fidel.*
- **Proveniență:** Generată cu AI și corectată la cererea autorului (fișierul livrat: „Mongol Relay Station Across Open Steppe-2.png”, varianta finală). Varianta 1, cu turnuri, e înlocuită editorial și nu se folosește.
- **Drepturi:** Ca la E1.
- **Limitele reprezentării:** Însemnul nu reproduce alfabetul Phakpa și nici textul unei autorizații.
- **Poziție:** „deschidere”, după paragraful care începe „Documentare încheiată la 13 decembrie 2026. Analiză editori…”
- **Stare:** integrată; verificată tehnic; neaprobată.

## E5 · diagramă · `e5-cheia-drepturile-si-mandatul.svg`

- **Cale:** `episod-05-autorizarea/imagini/e5-cheia-drepturile-si-mandatul.svg` → la publicare `/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-cheia-drepturile-si-mandatul.svg`
- **Format:** SVG, viewBox 720 × 1160
- **Titlu (SVG):** Are cheia. Are voie să facă asta?
- **Descriere vizuală:** Trei verificări (acces, drepturi, mandat), oprirea la eșec, confirmarea pentru rezervarea concretă.
- **Alt text:** „Trei verificări pentru o rezervare: token valid pentru serviciu, drepturi pentru rezervare și respectarea perioadei, bugetului și condițiilor cerute. O verificare nereușită oprește execuția sau cere clarificare.”
- **Legendă (în draft):** *Exemplu ipotetic. Validitatea accesului, dreptul de a executa operația și limitele cererii sunt verificări distincte. Confirmarea, când este necesară, privește rezervarea concretă.*
- **Proveniență:** Livrată de autor, cu metadate; 720 de la origine.
- **Drepturi:** Desen propriu.
- **Limitele reprezentării:** Exemplu ipotetic; nu e arhitectura obligatorie a unui produs.
- **Poziție:** „De la a propune la a face”, după paragraful care începe „Accesul la cont nu stabilește însă și limitele mandatului. Î…”
- **Stare:** integrată; verificată tehnic; neaprobată.

## E5 · diagramă · `e5-instructiunea-si-controlul-actiunii.svg`

- **Cale:** `episod-05-autorizarea/imagini/e5-instructiunea-si-controlul-actiunii.svg` → la publicare `/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-instructiunea-si-controlul-actiunii.svg`
- **Format:** SVG, viewBox 720 × 1240
- **Titlu (SVG):** Instrucțiunea intră. Acțiunea poate fi oprită.
- **Descriere vizuală:** Cererea utilizatorului, instrucțiunea străină din e-mail, trei controale posibile (funcții limitate, permisiuni limitate, aprobare pentru acțiunea concretă).
- **Alt text:** „Utilizatorul cere un rezumat al mesajelor, dar un e-mail conține o cerere străină de trimitere a datelor. Funcțiile limitate, permisiunile de citire și verificarea umană pot opri acțiunea propusă.”
- **Legendă (în draft):** *Schemă conceptuală după exemplul OWASP privind Excessive Agency. Controalele se aleg și se combină în funcție de aplicație. Nu reprezintă un incident real sau o garanție de securitate completă.*
- **Proveniență:** Livrată de autor, cu metadate; 720 de la origine; adaptare după OWASP LLM06:2025.
- **Drepturi:** Desen propriu.
- **Limitele reprezentării:** Opțiuni de proiectare, nu etape obligatorii; nu e o garanție de securitate.
- **Poziție:** „Când eroarea devine faptă”, după paragraful care începe „Aici se leagă firul seriei. Episodul anterior a arătat că, d…”
- **Stare:** integrată; verificată tehnic; neaprobată.

## E5 · scenă ilustrată · `e5-01-tours-marturisirea-lui-lucas.webp`

- **Cale:** `episod-05-autorizarea/imagini/e5-01-tours-marturisirea-lui-lucas.webp` → la publicare `/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-01-tours-marturisirea-lui-lucas.webp`
- **Format:** WebP 1536 × 1024 (q80)
- **Titlu:** Mărturisirea lui Lucas la Tours
- **Alt text:** „Lucas, sprijinit pe perne, vorbește cu un bărbat care ține o pană deasupra unui carnet. La fereastră se vede un telegraf optic.”
- **Legendă (în draft):** *Tours, mai 1836. Potrivit lui Du Camp, Lucas a mărturisit în timpul anchetei că semnalele erau folosite pe ascuns. [12] Scenă imaginată cu AI (ChatGPT), în scop ilustrativ.*
- **Descriere extinsă:** Într-o cameră luminată de fereastră, Lucas ridică o mână în timp ce vorbește. Bărbatul de lângă pat se oprește din scris. Silueta telegrafului leagă scena de postul de pe primărie.
- **Referințe:** [Maxime Du Camp, Le Télégraphe et l’administration télégraphique (1867), sursa [12] din E5](https://fr.wikisource.org/wiki/Le_T%C3%A9l%C3%A9graphe_et_l%E2%80%99administration_t%C3%A9l%C3%A9graphique)
- **Limitele reprezentării:** Înfățișarea personajelor, interlocutorul, camera și vederea de la fereastră țin de interpretarea artistică.
- **Poziție:** „Mănușile cenușii de la Tours”.
- **Stare:** integrată ca propunere; neaprobată.

## E5 · scenă ilustrată · `e5-02-paris-renta-si-manusile-albe.webp`

- **Cale:** `episod-05-autorizarea/imagini/e5-02-paris-renta-si-manusile-albe.webp` → la publicare `/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-02-paris-renta-si-manusile-albe.webp`
- **Format:** WebP 1536 × 1024 (q80)
- **Titlu:** Mănușile albe și renta de 3%
- **Alt text:** „Un bărbat consultă o foaie cu cotații lângă o pereche de mănuși albe pe hârtie de împachetat. Afară se vede o diligență.”
- **Legendă (în draft):** *Paris. O pereche de mănuși albe îi transmitea lui Guibout că renta crescuse. [12] Scenă imaginată cu AI (ChatGPT), în scop ilustrativ. Cotațiile sunt fictive.*
- **Descriere extinsă:** Agentul fraților Blanc consultă o foaie cu cotațiile rentei de 3%. Mănușile albe, hârtia și sfoara așteaptă pe masă. Dincolo de fereastră se văd bursa și o diligență.
- **Referințe:** [Maxime Du Camp, Le Télégraphe et l’administration télégraphique (1867), sursa [12] din E5](https://fr.wikisource.org/wiki/Le_T%C3%A9l%C3%A9graphe_et_l%E2%80%99administration_t%C3%A9l%C3%A9graphique)
- **Limitele reprezentării:** Imaginea exemplifică o creștere. Păstrează titlul secțiunii și distincția dintre cele două culori. Cotațiile din imagine sunt inventate.
- **Poziție:** „Mănușile cenușii de la Tours”.
- **Stare:** integrată ca propunere; neaprobată.

## E5 · scenă ilustrată · `e5-03-tours-guibout-telegraful-chappe.webp`

- **Cale:** `episod-05-autorizarea/imagini/e5-03-tours-guibout-telegraful-chappe.webp` → la publicare `/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-03-tours-guibout-telegraful-chappe.webp`
- **Format:** WebP 1536 × 1024 (q80)
- **Titlu:** Guibout și semnalul fals de la Tours
- **Alt text:** „Guibout acționează o manivelă sub brațele telegrafului optic. Pe masă se văd mănușile albe și registrul de semnale.”
- **Legendă (în draft):** *Tours, postul nr. 4. Guibout introducea semnalul convenit într-o depeșă oficială, apoi anunța o eroare. [12] Scenă imaginată cu AI (ChatGPT), în scop ilustrativ. Poziția brațelor este orientativă.*
- **Descriere extinsă:** O vedere în secțiune arată postul telegrafic și brațele mobile de pe acoperiș. În încăpere se văd manivela, scripeții, luneta și pachetul desfăcut. Perechea de mănuși leagă scena de cea din Paris.
- **Referințe:** [Maxime Du Camp, Le Télégraphe et l’administration télégraphique (1867), sursa [12] din E5](https://fr.wikisource.org/wiki/Le_T%C3%A9l%C3%A9graphe_et_l%E2%80%99administration_t%C3%A9l%C3%A9graphique)
- **Limitele reprezentării:** Poziția brațelor este convențională. Ilustrația nu identifică pozițiile istorice ale semnalului fals sau ale celui de eroare.
- **Poziție:** „Mănușile cenușii de la Tours”.
- **Stare:** integrată ca propunere; neaprobată.

## Opțiuni care nu sunt integrate

- **E5, fotografia documentară a paizei** `episod-05-autorizarea/imagini/e5-documentara-paiza-met-1993-256.webp` (WebP 900 × 1125, din `DT7052.jpg`).
  - **Drepturi:** în API-ul Met, obiectul 39624 / nr. 1993.256 are `isPublicDomain: true` (verificat la 2026-12-13); muzeul o oferă prin programul Open Access.
  - **Atribuire propusă:** „Safe Conduct Pass (Paiza) with Inscription in Phakpa Script, China, dinastia Yuan, sfârșitul sec. XIII, fier cu încrustații de argint. The Metropolitan Museum of Art, 1993.256 (Purchase, Bequest of Dorothy Graham Bennett, 1993). Domeniu public.”
  - **Stare:** gata de folosit, neintegrată (decizia D-06).
- **Originale păstrate local, ignorate de Git, nefolosite:**
  - PNG-urile coperților;
  - `e5-coperta-varianta-1-inlocuita.png`;
  - SVG-urile E1 și E3 de 1200 (`*-original-1200.svg`).
- **Imagini documentare propuse în specificații, nepregătite:** UlReg07 (E2), planșa Chappe 1840 (E3). Ambele cer verificarea drepturilor reproducerii. Sunt opționale și nu blochează seria.
