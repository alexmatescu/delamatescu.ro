# Cadrul de documente (Etapa 2)

Generează documentele Ichnometria și AI Visibility Lab din `../tokens.json`, cu două motoare care dau același rezultat:

| Fișier | Rol |
|---|---|
| `model.mjs` | Forma unui document (blocuri), validarea, metricile fonturilor și ritmul vertical (`Rhythm`), comune ambelor motoare. Fără acces la disc: rulează și în browser. |
| `html.mjs` | Cadrul HTML + CSS (E2.4). Antet și subsol cu `@page`, câte o pagină numită pentru fiecare document din dosar, numerotare `counter(page) / counter(pages)` pe tot dosarul. Se tipărește cu Chrome. |
| `pdfmake.mjs` | Cadrul pdfmake ≥ 0.3 (E2.5). Fiecare document din dosar e o `section`, cu antet și subsol proprii. |
| `randeaza-html.mjs` | Randează un dosar dat ca JSON într-un HTML de sine stătător, cu fonturile și monograma încorporate, pentru instrumentele care nu sunt în JavaScript: raportul AVL-203 (`client.py`, E4.2). Merge la fel în copia sincronizată din ichnometria.ro. |
| `genereaza.mjs` | Generează machetele și testul de stres din `../machete/machete.mjs` în ambele motoare (E2.6). |
| `verifica.py` | Verificările V2.2–V2.4 pe PDF-urile generate. |

## Utilizare

```bash
node docs/standarde/documente/cadru/genereaza.mjs \
  --pdfmake /calea/către/node_modules/pdfmake     # opțional; fără el se generează doar HTML + PDF Chrome
python3 docs/standarde/documente/cadru/verifica.py docs/standarde/documente/machete/out
```

Ieșirea merge în `machete/out/`, ignorat de git. `manifest.json` din ieșire are versiunea și amprenta SHA-256 a `tokens.json`, amprentele fonturilor și lista fișierelor. Amprenta scurtă apare și în metadatele PDF pdfmake (`Creator`, `Producer`) și în `<meta name="generator">` din HTML.

## Reguli

- **Nicio valoare vizuală în cod.** Culorile, fonturile, mărimile, marginile și distanțele vin din `tokens.json`. Distanțele verticale (`rhythm`) sunt între linii de bază și margini de bloc, măsurate în SRC-02. Fiecare motor le transformă în margini cu metricile fontului (`fonts.*.metrics`): CSS împarte surplusul de spațiu dintre rânduri sus și jos, pdfmake îl pune jos.
- **Valorile curente (R-01) se citesc din sursă.** Pagina AVL a machetelor citește codul, versiunea, statutul și datele din `public/lab/metodologie/documente.json`.
- **Linkuri.** Un fragment de text poate avea `link`: se afișează subliniat, în culoarea textului, și e clicabil în ambele motoare; un URL lung rupt pe rânduri păstrează linkul pe fiecare bucată.
- **Paginile de continuare.** Marginea de sus din `tokens.json` se oprește la linia antetului; ambele motoare o măresc cu `CONTINUATION_GAP` (24 pt, `model.mjs`) și scad aceeași valoare din distanța până la supratitlu sau titlu, deci prima pagină rămâne neschimbată, iar textul de pe paginile următoare nu se mai lipește de linie. `verifica.py` cere cel puțin 20 pt între linia antetului și prima linie de bază.
- **Bare segmentate.** Blocul `bars` desenează o bară pe rând (lățimea segmentului = valoarea raportată la total) cu legenda dedesubt; culorile seriilor le dă documentul (de exemplu stările unui răspuns în simulator), nu tokens. Folosește ritmul tabelului.
- **Tabele.** Capul tabelului nu rămâne singur la capătul paginii (pdfmake `keepWithHeaderRows`) și se repetă pe paginile următoare; `keep: true` ține un tabel scurt întreg pe o pagină.
- **Fără ligaturi tipografice.** Altfel „fi” ajunge în stratul de text ca U+FB01 (Chrome) sau se pierde (pdfmake), iar căutarea nu găsește cuvântul.
- **Limitele cunoscute ale cadrului HTML.** O casetă de margine `@page` are un singur stil, deci distribuția și numărul paginii stau în aceeași casetă din subsol. Chrome nu scrie metadate proprii în PDF, așa că amprenta tokens rămâne în HTML și în `manifest.json`.
- **Monograma fără transparență.** `assets/ichnometria-monogram.png` e compusă peste alb (RGB, fără canal alfa): antetul e mereu alb, iar versiunea pentru browser a pdfmake, folosită și pe server în Ichnometria, nu poate decoda un PNG cu canal alfa în Node.
- **pdfmake 0.3.** În subsolul unei secțiuni, `absolutePosition` nu se afișează, așa că subsolul e poziționat relativ la zona lui.
