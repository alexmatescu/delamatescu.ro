# Infrastructurile puterii — E5, imagini și metadate

Data: 13 decembrie 2026. Bază editorială: episodul 5 v0.9.1 și evaluarea externă din aceeași zi. Materiale propuse și generate la cererea autorului; neintegrate în repository și nepublicate.

## 1. Coperta — Cheia este prezentată. Accesul se decide.

**Versiune finală:** a doua imagine generată în această rundă, cu dealuri fără turnuri și paiza simplificată. Prima variantă este înlocuită editorial și nu trebuie folosită.

- Format: raster landscape, aproximativ 16:9, fără text suprapus.
- Nume recomandat la integrare: `e5-paiza-accesul-se-decide.webp`.
- Alt text: „Un mesager prezintă o paiza unui om de la intrarea unui popas; în fundal, un îngrijitor ține un cal pregătit.”
- Legendă: „Ilustrație conceptuală a prezentării unui semn de autoritate la un popas al rețelei mongole. Nu reprezintă o procedură documentată sau un exemplar muzeal reprodus fidel.”
- Poziție: coperta articolului, înaintea deschiderii documentare.
- Descriere: doi oameni se întâlnesc la intrarea unui popas. Mesagerul arată un însemn metalic mic, iar cel care îl întâmpină îl examinează. În plan secund, un cal este ținut de un îngrijitor. Paletă ocru, verde-cenușiu, albastru stins, lumină naturală și textură picturală discretă.
- Funcție editorială: readuce scena umană a E1 la finalul seriei și mută atenția spre permisiunea de acces.
- Proveniență: generată cu AI, apoi corectată prin instrumentul integrat de imagini. Nu este fotografie documentară.
- Limită: însemnul este o interpretare vizuală; nu reproduce alfabetul Phakpa sau textul unei autorizații. Nu deduce din imagine că prezentarea unei plăci era în toate cazurile suficientă pentru acces.

Referință consultată pentru tipul obiectului: [Met, Safe Conduct Pass, 1993.256](https://www.metmuseum.org/art/collection/search/39624). Fișa indică fier cu încrustații de argint, sfârșitul secolului XIII și dimensiunile 18,1 × 11,4 cm. Imaginea generată nu este copia acestei piese. Pentru ilustrarea exactă a deschiderii documentare se poate folosi separat fotografia muzeului, marcată Public Domain pe fișa consultată.

Prompt de generare, rezumat: scenă conceptuală la un popas mongol/Yuan din secolul XIII, mesager cu paiza mică din fier și argint, om care examinează însemnul la intrare, cal și îngrijitor în fundal, compoziție landscape, lumină naturală, paletă sobră și aspect pictural realist; fără elemente digitale sau text. Corecția ulterioară a eliminat turnurile de pe dealuri și a redus ornamentația însemnului.

## 2. Are cheia. Are voie să facă asta?

- Fișier: `e5-cheia-drepturile-si-mandatul.svg`.
- Format: SVG vectorial, viewBox 720 × 1160.
- Poziție: după secțiunea „De la a propune la a face”, lângă exemplul rezervării.
- Alt text: „Trei verificări pentru o rezervare: token valid pentru serviciu, drepturi pentru rezervare și respectarea perioadei, bugetului și condițiilor cerute. O verificare nereușită oprește execuția sau cere clarificare.”
- Legendă: „Exemplu ipotetic. Validitatea accesului, dreptul de a executa operația și limitele cererii sunt verificări distincte. Confirmarea, când este necesară, privește rezervarea concretă.”
- Funcție: face vizibile distincțiile A1–A2 din audit. Nu pretinde să fie arhitectura obligatorie a unui produs.
- Precizare: ordinea este explicativă; verificările pot fi distribuite între componente. Confirmarea umană nu înlocuiește controalele tehnice și nu transferă automat răspunderea.

Referințe: [RFC 6750, §3.1](https://www.rfc-editor.org/rfc/rfc6750.txt), [MCP Authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization). Bugetul, perioada și condițiile sunt elemente ale exemplului ipotetic, nu câmpuri obligatorii definite de aceste standarde.

## 3. Instrucțiunea intră. Acțiunea poate fi oprită.

- Fișier: `e5-instructiunea-si-controlul-actiunii.svg`.
- Format: SVG vectorial, viewBox 720 × 1240.
- Poziție: după „Când eroarea devine faptă”, lângă exemplul asistentului de e-mail.
- Alt text: „Utilizatorul cere un rezumat al mesajelor, dar un e-mail conține o cerere străină de trimitere a datelor. Funcțiile limitate, permisiunile de citire și verificarea umană pot opri acțiunea propusă.”
- Legendă: „Schemă conceptuală după exemplul OWASP privind Excessive Agency. Controalele se aleg și se combină în funcție de aplicație. Nu reprezintă un incident real sau o garanție de securitate completă.”
- Funcție: arată cum se limitează o acțiune chiar dacă modelul produce o propunere greșită.
- Precizare: cele trei controale sunt posibilități de proiectare, nu etape obligatorii prin care trece aceeași cerere. Dacă funcția de trimitere lipsește, nu se ajunge la confirmarea trimiterii prin acel instrument. Un refuz de autorizare trebuie aplicat de serviciu, nu doar cerut modelului printr-un prompt.

Sursă: [OWASP LLM06:2025 Excessive Agency, Example Attack Scenarios](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/). Sursa indică funcții de citire, acces read-only și/sau verificare și trimitere manuală. Diagrama este o adaptare explicativă.

## Integrare și verificări

SVG-urile au fundal opac și texte editabile, fără scripturi, fonturi descărcate sau alte resurse externe. Sunt incluse `title`, `desc`, `role=img` și legături ARIA. La afișare prin `img` în HTML trebuie folosit și atributul `alt` de mai sus. Recomandare: lățime fluidă, maximum aproximativ 720 px, înălțime automată.

XML validat; ambele diagrame au fost randate și inspectate vizual. Nu au fost observate tăieri sau suprapuneri. Verificarea finală în componenta reală a site-ului rămâne necesară. Păstrează SVG pentru claritatea textului pe telefon.

Coperta finală este afișată separat în conversație. Fișierele nu au fost adăugate în repository. Pentru articol trebuie folosite corecțiile din audit referitoare la token, mandat și opțiunile OWASP, astfel încât textul și diagramele să spună același lucru.
