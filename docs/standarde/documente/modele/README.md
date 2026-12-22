# Modelele editabile (E5.3)

Câte un model **DOCX**, **XLSX** și **PPTX** pentru fiecare marcă (Ichnometria, AI Visibility Lab), generate din
`../tokens.json` (STANDARD.md §3, PLAN-STANDARD-DOCUMENTE.md E5.3). Modelele nu se editează de mână: orice schimbare
se face în `genereaza.mjs` sau în tokens, iar fișierele se regenerează.

```sh
npm install            # docx, exceljs, pptxgenjs, jszip (versiuni fixe)
node genereaza.mjs     # → out/model-ichnometria.{docx,xlsx,pptx}, out/model-avl.{docx,xlsx,pptx}
sh verifica-export.sh  # V5.2: exportul PDF prin LibreOffice, apoi cadru/verifica.py
```

| Model | Ce conține |
|---|---|
| DOCX | Stilurile standardului (Titlu, Introducere, Titlu 1, Titlu 2, Normal, Etichetă, Valoare, Notă, Evidențiere, Tabel). Antetul cu marca și tipul documentului, cu linia în culoarea mărcii. Subsolul cu domeniul, referința, distribuția și „pagina / total”. Un dosar de două secțiuni (documentul și Anexa 1), cu antet și subsol proprii și numerotare continuă. Pe prima pagină: instrucțiunile de folosire și exemple de conținut. |
| XLSX | Foaia „Despre” cu scopul, versiunea, instrucțiunile și exemplul. Foaia „Date” are filtre, primul rând înghețat și repetat la tipărire, antetele de coloană și o listă de stări. Tipărirea e pe A4, cu antet și subsol, iar paginarea e în subsol. Modelul nu conține date de client. |
| PPTX | Un model de diapozitiv pe marcă, 16:9. Antetul are marca și linia. Subsolul are domeniul, referința, distribuția și numărul diapozitivului. Modelul conține patru diapozitive: titlul, conținutul, datele cu sursa și instrucțiunile. |

- **Fonturile.** Modelele cer Lora și DM Sans (`../fonts/`, licența OFL). Fără ele instalate, Word, Excel, PowerPoint
  și Google Docs folosesc fonturi de rezervă, iar PDF-ul exportat nu mai respectă V2.2.
- **Locurile de completat** stau între paranteze drepte. Un document emis nu le mai are (STANDARD.md §8).
- **Proveniența.** Fiecare model are în metadate `STD-DOC-TOKENS <versiune> sha256:<amprentă> · modele <versiune>`.
  `MODEL_VERSION` din `genereaza.mjs` crește la orice schimbare de structură sau de text.
- **Google Docs și Sheets.** Fișierele se importă ca DOCX sau XLSX. După import se verifică antetul, subsolul și
  exportul PDF.
- **Dependențele.** `npm audit` raportează vulnerabilități în dependențele exceljs (unzipper, uuid), pe căile care
  citesc arhive. Generatorul doar scrie fișiere, local, fără date din afară.
