# Episodul 3 — Plan narativ

**Titlu:** Mesajul fără mesager: momentul în care informația a început să călătorească singură
**Întrebarea episodului:** Ce se schimbă când informația nu mai trebuie transportată fizic de un om?
**Teza locală (după cercetare):** când mesajul se desparte de purtător, se despart și transmiterea și înțelegerea. Rețeaua de semnal poate funcționa fără să știe ce transmite, ceea ce o face rapidă, discretă și ușor de format, dar și oarbă la semnalele false. Viteza nu e o singură mărime: latența, debitul, disponibilitatea, fiabilitatea, reziliența și securitatea se schimbă separat. Iar rețeaua e cât de rapidă e accesul la ea: capetele liniei au rămas, mult timp, ale unui om.
**Diferențiator:** transmiterea (mediu, semnal, latență, fiabilitate, separarea sensului de semnal). Nu organizarea imperiilor (E1), nu costul infrastructurii (E2), nu codificarea realității (E4), nu autorizarea (E5).
**Slug propus:** `mesajul-fara-mesager-informatia-care-calatoreste-singura` (0 rezultate în `docs/registru-continut.json`; 404 pe site la 2026-12-12).
**Deschidere:** hibridă. O scenă reconstruită (operatorul Chappe, fără nume, vreme sau replici), marcată ca reconstrucție, ancorată imediat într-un document: procesul-verbal al Convenției din 30 august 1794 (Condé) și scrisoarea lui Chappe de la 18:30.
**Metaforă dominantă:** operatorul care copiază o formă fără să-i știe sensul („Omul copiază o formă. Sensul ei stă în altă parte”). **Secundare:** capetele liniei („La capetele liniei, cineva tot trebuia să încalece”); vocabularul ca loc al sensului.

Statusul planului: realizat în `draft.md` v0.9.0 (2026-12-12).

---

## 1. Ce a schimbat cercetarea față de brief

| Ipoteză din brief / material rezervat | Ce arată dovezile | Adaptare |
|---|---|---|
| Scena: operatorul Chappe în 1794, reconstruită | Procesul-verbal al Convenției (Archives parlementaires, t. XCVI) consemnează ziua de 30 aug. 1794: Carnot citește raportul telegrafului despre Condé; decretul e trimis înapoi „pe calea telegrafului”; la 18:30 Chappe confirmă „semnalul de recepție” și cere un „curier extraordinar” pentru restul drumului. | Scena reconstruită e scurtă și marcată; urmează documentul real. Se respectă formula seriei, rămânând compatibil cu deschiderea documentară a E2. |
| „Operatori care nu trebuie neapărat să înțeleagă mesajul” | Du Camp (1867): operatorii „ignorau absolut valoarea semnelor”; doar directorul și inspectorii o cunoșteau. Abraham Chappe (1840): stationnaires știau doar semnalele de serviciu. René Chappe ascunde vocabularul în 1830. | Separarea semnal/sens devine axa episodului, nu un detaliu. |
| — (neprevăzut în brief) | Frauda fraților Blanc (1834–1836): semnale false introduse la Tours, citite la Bordeaux; posibilă tocmai pentru că operatorii nu înțelegeau. Absolvire în 1837 și, în același an, monopolul legal. | Cel mai puternic contraexemplu al episodului. Mecanismul de injectare e anunțat într-o frază pentru E5, nu dezvoltat. |
| Latență, debit, fiabilitate: „fără comparații cantitative dacă datele nu sunt compatibile” | Surse primare dau distincția explicit: Abraham Chappe (primul semnal Paris–Toulon în 10–12 min vs. un semnal pe minut); Clark (1866: semnal dus-întors în ~1 s, text cu 8–17 cuvinte/min). | Distincția latență/debit e ilustrată cu cifre ale aceleiași surse, nu comparată între sisteme. Tabelul rămâne calitativ. |
| — | Rețeaua nu era mai rapidă decât accesul la ea: vestea de la Nijmegen (oct. 1794) a întârziat pentru că nu a ajuns direct la Lille; mesajele Morse din 1845 erau duse de poștași. | Tema „ultimului segment uman”, nouă față de brief. |
| Puntea spre E4: „ajungerea nu garantează înțelegerea” | Shannon (1948): aspectele semantice „irelevante pentru problema inginerească”; Weaver (1949): trei niveluri, tehnic, semantic, al efectului. Specificația MCP (2026): transportul „nu definește ce înseamnă mesajele”. | Weaver dă o structură care coincide cu arcul E3 → E4 → E5. Folosită în E3 doar ca diagnostic, fără a anunța programatic restul seriei. |
| Chasqui | Cieza (jumătate de leghe, doi oameni, vestea strigată, secretul) și Garcilaso (un sfert de leghe, mesaj oral repetat 2–4 ori, focuri doar pentru răscoală). | Sistemul de corpuri e contrastul. Discrepanța de distanță e păstrată (fiecare atribuit). |

## 2. Perspectiva umană (X.E)

| # | Întrebare | Răspuns pentru E3 | Bază |
|---|---|---|---|
| 1 | Ce limită umană depășește infrastructura? | Viteza și rezistența corpului care poartă mesajul; pentru chasqui, și memoria. | C-E3-023, 026 |
| 2 | Ce se transferă către sistem? | Transportul mesajului; nu și înțelegerea lui, care rămâne la capete (directori, inspectori, traducători). | C-E3-005, 034 |
| 3 | Ce devine invizibil pentru beneficiar? | Lanțul de operatori, registrele, ceața care oprește linia; azi, transportul și DNS-ul. | C-E3-017, 019, 067 |
| 4 | Ce oportunități apar? | Decizii militare și administrative mai rapide (Condé, regimentele din 1858); pentru unii, avantaj informațional la bursă. | C-E3-008, 058, 060 |
| 5 | Ce costuri se mută? | Mutate asupra operatorilor (muncă repetitivă, opt luni de formare) și asupra capetelor liniei (traducere, curieri). Costul economic aparține E2. | C-E3-017, 018 |
| 6 | Ce dependențe noi apar? | De lumină și vreme (Chappe), de izolația unui singur cablu (1858), de servicii de rezolvare a adreselor (AWS 2025). | C-E3-019, 048, 067 |
| 7 | Ce se întâmplă când infrastructura nu mai funcționează? | Depeșele pleacă prin poștă sau prin curier; cablul din 1858 amuțește; în 2025, serverele există, dar nu mai pot fi găsite. | C-E3-053, 049, 067 |
| 8 | Ce competențe trebuie să păstreze utilizatorul? | A distinge între „a ajuns” și „a fost înțeles”; a cere confirmare (Garcilaso, Weaver). | C-E3-026, 072 |
| 9 | Cine controlează infrastructura? | Statul francez (închisă publicului; monopol legal din 1837); azi, furnizorii de infrastructură și autorii de protocoale. | C-E3-020, 063, 065 |
| 10 | Cine poate verifica și contesta? | Registrele de la fiecare post permiteau căutarea erorilor; procesul de la Tours a stabilit faptele, dar nu le-a putut pedepsi. Contestarea de către cei vizați de mesaje e insuficient documentată. | C-E3-017, 062 |

## 3. Plan pe secțiuni

| § | Titlu în draft | Scena / deschidere | Fapt istoric central | Mecanism | Perspectivă umană | Dovezi-cheie | Limită istorică | Analogie contemporană | Limita analogiei | Legătura | Imaginea |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | (deschidere) | Operatorul la lunetă (reconstruit) → Convenția, 30 aug. 1794 | Vestea de la Condé; decretul trimis înapoi; „semnalul de recepție”; curierul extraordinar | Semnal fără sens; capetele liniei | Operatorul anonim | S-054, S-055, S-057, S-058 | Du Camp descrie aparatul matur (1867) | — | — | — | Copertă |
| 1 | Un mesaj traversează Franța fără să-și părăsească turnul | Linia Paris–Lille | Le Quesnoy, 15 aug. 1794; vocabularele; 111 stații / 44.400 mișcări | Codul cu numere; munca operatorilor | Doi oameni pe post, opt luni de formare | S-058, S-059, S-060, S-057 | Cifre din surse unice, atribuite | — | — | — | Imagine documentară (model Chappe) |
| 2 | Când mesajul avea nevoie de un corp | Chasqui | Cieza, Garcilaso; UNESCO; Polibiu | Mesaj oral repetat; semnal convenit vs. alfabet | Alergătorii, satele care îi dădeau | S-061, S-062, S-063, S-064 | Cronici spaniole, distanțe divergente | — | — | Khipu doar menționat (E4) | — |
| 3 | Ce se schimbă prin semnal | Mesaj / semnal / mediu | Traducerea la capete; René Chappe, 1830; traducătorii care taie | Separarea sensului de semnal | Traducătorii | S-057, S-058 | Abraham Chappe polemic | — | — | E1 (transport vs. interpretare) | — |
| 4 | De la brațe de lemn la curent electric | Morse, 1837–1845 | Definiția „telegrafului”; poștașii; cablurile din 1858 și 1866 | Disponibilitate (noapte, vreme); un singur cablu | Poștașii; operatorii de la Valentia | S-065, S-039, S-066, S-067, S-068 | Data sfârșitului cablului 1858 disputată | — | — | E2 (tarifele, nerepetate) | Diagramă (parțial) |
| 5 | Viteza nu e totul | Paris–Toulon (Abraham Chappe); Clark, 1866 | Latență vs. debit; tabel calitativ | Șase mărimi | — | S-058, S-056, S-067 | Fără unități comparabile între sisteme | — | — | — | Diagramă |
| 6 | Informația ajunge înaintea oamenilor | Nijmegen, oct. 1794 | Regimentele din 1858; frauda Blanc; 1837 | Avantaj informațional; acces; injectare | Operatorii mituiți; speculanții | S-056, S-067, S-057, S-060 | Du Camp singura sursă detaliată pentru fraudă | — | — | O frază spre E5 | — |
| 7 | Rețelele digitale și agenții AI | — | MCP Transports; AWS oct. 2025 | Transport fără sens; dependența de stratul de transmisie | Utilizatorii serviciilor afectate | S-071, S-025 | — | Operatorul Chappe ↔ transportul MCP | Programe automate, nu oameni; altă scară | LAB-16 | — |
| 8 | A ajunge nu înseamnă a înțelege | Shannon, Weaver | Cele trei niveluri; Cemri fig. 3 | Mesaj livrat, sens pierdut | — | S-069, S-070, S-024 | — | Agenți care își transmit mesaje | Exemplu dintr-un preprint | *Când realitatea devine date* (în pregătire) | — |

## 4. Abateri de la brief, cu motiv

- **Deschiderea** e hibridă (scenă reconstruită scurtă + document), nu doar reconstruită. Motiv: există un proces-verbal exact al zilei, iar formula seriei e în discuție la E2; varianta hibridă e compatibilă cu oricare decizie.
- **Secțiunea „Ce se schimbă prin semnal”** e mutată înaintea telegrafului electric (ordinea din brief), dar include dovezi Chappe, nu doar teorie, ca să nu devină o pauză abstractă.
- **Frauda Blanc** nu era în brief. E păstrată pentru că demonstrează mecanismul episodului; partea despre autorizare (monopolul din 1837) e redusă la o frază și o trimitere spre E5.
- **Incidentul AWS** (rezervat în matrice pentru E3) e folosit ca exemplu de disponibilitate și dependență, nu ca exemplu de cost.
- **Weaver** nu era în brief. Adus pentru că oferă distincția tehnic/semantic/efect, care face puntea spre E4 precisă.
