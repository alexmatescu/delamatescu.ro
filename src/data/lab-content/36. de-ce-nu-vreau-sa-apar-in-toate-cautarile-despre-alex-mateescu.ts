import type { LabArticleMeta } from "@/data/lab-seo";

/**
 * Metadate tehnice ale documentului sursă
 * (src/content/lab/articles/36.de-ce-nu-vreau-sa-apar-in-toate-cautarile-despre-alex-mateescu.md).
 * Folosite doar pentru SEO/structured data — nu sunt afișate în conținutul paginii.
 */
export const deCeNuVreauSaAparMateescuMeta: LabArticleMeta = {
  title: "De ce nu vreau să apar în toate căutările despre Alex Mateescu",
  seoTitle: "De ce nu vreau să apar mereu când cauți Alex Mateescu",
  description:
    "În decembrie, Bing m-a găsit la 13 din 14 căutări. Singura apariție în plus a venit când am scris „Alex Mateescu”. Pe mine mă cheamă Matescu.",
  canonical:
    "https://delamatescu.ro/lab/articole/de-ce-nu-vreau-sa-apar-in-toate-cautarile-despre-alex-mateescu",
  category: "Entities & Citations",
  articleType: "Analiză de caz",
  datePublished: "2026-12-22T10:42:02+02:00",
  dateModified: "2026-12-22",
  lastReviewed: "2026-12-22",
  about: [
    { name: "Tabula Rasa" },
    { name: "Alex Matescu" },
    { name: "Dezambiguizarea numelor" },
    { name: "Bing" },
  ],
  keywords: [
    "Tabula Rasa",
    "Alex Matescu",
    "Alex Mateescu",
    "dezambiguizarea numelor",
    "rezoluția entităților",
    "vizibilitate în AI",
    "Bing",
    "identitate digitală",
  ],
  citations: [
    {
      name: "AI Visibility Lab — Când internetul nu știe cine ești: un studiu longitudinal despre identitate în Search și AI Search (CS-001)",
      url: "https://delamatescu.ro/lab/studii-de-caz/tabula-rasa-entity-resolution-studiu-de-caz",
    },
    {
      name: "AI Visibility Lab — Ce este o entitate pentru AI și motoarele de căutare. Studiu de caz: de ce internetul mă asociază cu porumbul",
      url: "https://delamatescu.ro/lab/articole/ce-este-entitate-ai-studiu-de-caz",
    },
    {
      name: "AI Visibility Lab — Tabula Rasa, alex-matescu_F4_adjudication_v1.1.csv",
      url: "https://github.com/alexmatescu/delamatescu.ro/blob/21fe196739f9a6cbf559836c0675461f0717b4c3/evidence/work/alex-matescu/F4/adjudication/alex-matescu_F4_adjudication_v1.1.csv",
    },
    {
      name: "AI Visibility Lab — Tabula Rasa, alex-matescu_F5_adjudication_v1.1.csv",
      url: "https://github.com/alexmatescu/delamatescu.ro/blob/21fe196739f9a6cbf559836c0675461f0717b4c3/evidence/work/alex-matescu/F5/adjudication/alex-matescu_F5_adjudication_v1.1.csv",
    },
    {
      name: "AI Visibility Lab — Alex Matescu, F4 Evidence Archive v1.0 (metadata v1.1, adjudecare)",
      url: "https://github.com/alexmatescu/delamatescu.ro/releases/tag/evidence-alex-matescu-f4-v1.0-m1.1",
    },
    {
      name: "AI Visibility Lab — Alex Matescu, F5 Evidence Archive v1.0 (metadata v1.1, adjudecare)",
      url: "https://github.com/alexmatescu/delamatescu.ro/releases/tag/evidence-alex-matescu-f5-v1.0-m1.1",
    },
  ],
  faq: [],
};

export const deCeNuVreauSaAparMateescuHtml = `
      <p><a href="/despre" rel="author">Alex Matescu</a> · Fondator și coordonator <a href="/lab">AI Visibility Lab</a></p>
      <p>Ultima verificare factuală: <time datetime="2026-12-22">22 decembrie 2026</time></p>

      <nav class="article-toc" aria-labelledby="cuprins">
        <p id="cuprins" class="article-toc-title">Cuprins</p>
        <ol>
          <li><a href="#pe-cine-ai-vrut-sa-gasesti">Pe cine ai vrut să găsești?</a></li>
          <li><a href="#cum-am-ajuns-la-13-din-14-in-bing">Cum am ajuns la 13 din 14 în Bing</a></li>
          <li><a href="#ce-se-intampla-daca-scot-din-calcul-numele-cu-doi-e">Ce se întâmplă dacă scot din calcul numele cu doi „e”?</a></li>
          <li><a href="#un-singur-t-in-ambele-nume">Un singur „t”. În ambele nume</a></li>
          <li><a href="#al-cui-numar-de-telefon-ai-primit">Al cui număr de telefon ai primit?</a></li>
          <li><a href="#de-ce-pastrez-in-studiu-o-cautare-in-care-uneori-prefer-sa-lipsesc">De ce păstrez în studiu o căutare în care uneori prefer să lipsesc</a></li>
          <li><a href="#surse-si-metoda-de-calcul">Surse și metodă de calcul</a>
            <ol>
              <li><a href="#limitele-comparatiei">Limitele comparației</a></li>
              <li><a href="#nota-de-volatilitate">Notă de volatilitate</a></li>
            </ol>
          </li>
        </ol>
      </nav>

      <p>Înainte să-mi scrii că mi-am greșit numele în titlu, mai uită-te o dată la el.</p>
      <p>Pe mine mă cheamă Alex Matescu. În titlu scrie Alex Mateescu.</p>
      <p>Dacă ai citit de două ori și tot nu vezi diferența, mai pun o dată numele unul sub altul.</p>
      <ul>
        <li>Alex Mat<strong>e</strong>scu</li>
        <li>Alex Mat<strong>ee</strong>scu</li>
      </ul>
      <p>Al doilea „e” mi-a adus, în decembrie, o identificare în plus în Bing. Am descoperit asta când am pus alături ultimele două măsurări din <a href="/lab/studii-de-caz/tabula-rasa-entity-resolution-studiu-de-caz">studiul Tabula Rasa</a>. În noiembrie m-am găsit la 12 dintre cele 14 căutări pe care le repet în fiecare lună. În decembrie, la 13.</p>
      <p>Singura căutare la care am apărut în plus a fost tocmai cea din titlu.</p>
      <p>Și acum am o problemă cu felul în care aș putea să-ți prezint rezultatul. Dacă ai vrut să mă cauți pe mine și mi-ai greșit numele, mă bucur că m-ai găsit. Dacă te cheamă Alex Mateescu și tocmai ai publicat ceva ce ți-ai dori să găsească lumea când te caută, bănuiesc că te bucuri ceva mai puțin de progresul meu.</p>

      <h2 id="pe-cine-ai-vrut-sa-gasesti">Pe cine ai vrut să găsești?</h2>
      <p>Să zicem că ne-am întâlnit la un eveniment în Sibiu. Am stat de vorbă un sfert de oră, ți-am povestit de carte și, până ai ajuns acasă, ai uitat cum se cheamă. Ți-ai adus aminte cum mă cheamă pe mine. Sau, mă rog, aproape.</p>
      <p>Scrii „Alex Mateescu”.</p>
      <p>În aceeași seară, altcineva își amintește de un avocat despre care i-a vorbit un prieten. Nu mai știe cum se cheamă cabinetul, dar a reținut numele.</p>
      <p>Scrie „Alex Mateescu”.</p>
      <p>Pe prima pagină pe care mi-a afișat-o Bing pe 19 decembrie, primele două rezultate duceau la site-ul unui cabinet de avocatură. Au urmat profiluri de LinkedIn, Facebook, Instagram și TikTok. Pe poziția a opta, între un cont de TikTok și un profil de Facebook, apărea pagina <a href="/despre">Despre Alex Matescu</a> de pe site-ul meu.</p>
      <p>Dacă amândoi ați fi primit pagina pe care am primit-o eu, tu ai fi avut un motiv să ajungi până la al optulea rezultat. Celălalt s-ar fi putut opri la primul.</p>
      <p>În captură văd ce am scris în căsuța de căutare și în ce ordine au apărut rezultatele. Îmi lipsește tocmai sfertul acela de oră în care am stat de vorbă cu tine.</p>

      <h2 id="cum-am-ajuns-la-13-din-14-in-bing">Cum am ajuns la 13 din 14 în Bing</h2>
      <p>Pe 15 noiembrie, la „Alex Mateescu”, în rezultatele pe care le-am verificat apăreau alte persoane. Pe mine nu m-am găsit. Am trecut în tabel NULL.</p>
      <p>În decembrie, pagina mea a apărut cu numele scris corect, alături de rezultatele pentru Mateescu. Am trecut HIT PARȚIAL. Am ales patru dintre cele 14 căutări ca să-ți arăt cum se adună punctele.</p>
      <table>
        <thead><tr><th>Ce am scris în Bing</th><th>15 noiembrie 2026</th><th>19 decembrie 2026</th></tr></thead>
        <tbody>
          <tr><td>Q06 · Alex Matescu</td><td>HIT</td><td>HIT</td></tr>
          <tr><td>Q08 · Alex Mateescu</td><td>NULL</td><td>HIT PARȚIAL</td></tr>
          <tr><td>Q09 · Alex Matescu vs Alexandru Mateescu avocat</td><td>COLIZIUNE</td><td>COLIZIUNE</td></tr>
          <tr><td>Q14 · Alex Matescu LinkedIn</td><td>HIT PARȚIAL</td><td>HIT</td></tr>
        </tbody>
      </table>
      <p>În totalul pe care îl raportez în studiu intră și identificările parțiale. Așa se face că <strong>întreaga creștere de la 12 la 13 vine din apariția paginii mele pe locul opt la „Alex Mateescu”</strong>.</p>
      <p>Uită-te acum la ultimul rând.</p>
      <p>În noiembrie, când mi-am scris numele corect și am adăugat „LinkedIn”, a trebuit să trec de un grup de profiluri Mateescu ca să ajung la profilul meu. În decembrie, primul rezultat era profilul meu.</p>
      <p>În ambele luni, Bing m-a anunțat că include și rezultate pentru „Alex Mateescu LinkedIn”. De fiecare dată am lăsat pagina așa cum mi-a afișat-o, deși aveam posibilitatea să cer rezultate doar pentru numele pe care îl scrisesem.</p>
      <p>Dacă ne-am întâlnit la o conferință și ți-am spus să mă cauți pe LinkedIn ca să ținem legătura, dintre cele două schimbări pe mine mă bucură mai mult asta din urmă. Ai scris numele pe care ți l-am spus, ai precizat unde vrei să mă găsești și primul rezultat a fost profilul meu.</p>
      <p>Cât a contribuit schimbarea asta la creșterea de la 12 la 13?</p>
      <p>Cu zero. Eram deja numărat în noiembrie.</p>

      <h2 id="ce-se-intampla-daca-scot-din-calcul-numele-cu-doi-e">Ce se întâmplă dacă scot din calcul numele cu doi „e”?</h2>
      <p>Am refăcut calculul, de curiozitate, lăsând deoparte o singură căutare. Apoi am pus-o la loc și am numărat separat doar identificările complete.</p>
      <table>
        <thead><tr><th>Ce număr în rezultatele Bing</th><th>Noiembrie</th><th>Decembrie</th></tr></thead>
        <tbody>
          <tr><td>Identificări complete și parțiale, în setul integral</td><td>12 din 14</td><td>13 din 14</td></tr>
          <tr><td>Aceleași identificări, fără „Alex Mateescu” (Q08)</td><td>12 din 13</td><td>12 din 13</td></tr>
          <tr><td>Doar identificări complete, în setul integral</td><td>10 din 14</td><td>11 din 14</td></tr>
        </tbody>
      </table>
      <p>În primul rând al tabelului, câștig o identificare datorită paginii „Despre”. În al treilea, câștig tot o identificare, de data asta datorită profilului de LinkedIn. În al doilea, aș putea să spun că am rămas pe loc.</p>
      <p>Mi se pare interesant cât de ușor am putea fi amândoi de acord că am câștigat o identificare în Bing și să vorbim, de fapt, despre două lucruri diferite.</p>
      <p>Am păstrat toate cele 14 căutări în studiu. Dacă scot din set numele cu doi „e”, pierd ocazia să văd ce face un sistem atunci când îi dau numele cuiva cu care mă poate confunda. Or, ăsta e unul dintre motivele pentru care am început să mă caut.</p>

      <h2 id="un-singur-t-in-ambele-nume">Un singur „t”. În ambele nume</h2>
      <p>Pe 19 decembrie am scris „Alex Mateescu” și în Perplexity. Mi-a răspuns în engleză. Printre mai multe persoane, m-am găsit și pe mine. Aveam o secțiune a mea, cu locul de muncă, Ichnometria, AI Visibility Lab, blogul și cartea.</p>
      <p>În dreptul numelui meu, Perplexity a adăugat o precizare despre cum se scrie.</p>
      <blockquote><p>Alex Matescu (spelled with one "t")</p></blockquote>
      <p>Am numărat și literele „t”, dacă tot m-am apucat să fac măsurători.</p>
      <p>Câte una de fiecare.</p>
      <p>E cât se poate de adevărat că Matescu se scrie cu un singur „t”. Doar că, dacă încerci să alegi între Matescu și Mateescu, informația asta îți folosește cam cât ți-ar folosi să-ți spun că pe amândoi ne cheamă Alex.</p>
      <p>Persoanele erau prezentate separat. În studiu, verdictul pentru răspunsul acesta este „COLIZIUNE (dezambiguizată corect)”. Mai aveam o întrebare, una în care pusesem eu cele două nume unul lângă altul și adăugasem profesia unuia dintre noi.</p>
      <blockquote><p>Alex Matescu vs Alexandru Mateescu avocat</p></blockquote>
      <p>Într-o conversație nouă, Perplexity a început prin a spune că probabil e vorba despre aceeași persoană. A explicat că Alex Matescu ar fi o formă prescurtată a numelui avocatului. Inginerul din Sibiu, căruia tocmai îi dedicase o secțiune în cealaltă conversație, dispăruse.</p>
      <p>În ChatGPT, la „Alex Mateescu”, eu n-am apărut deloc. La întrebarea care punea numele alături, ChatGPT a făcut distincția între inginerul din Sibiu și avocatul din București. A precizat și de unde avea informația. Citase chiar studiul pe care îl publicasem eu despre confuzia asta și atrăgea atenția că autorul studiului era una dintre persoanele implicate.</p>
      <p>Dacă mi-ai fi cerut răspunsul care spune cele mai multe lucruri despre mine, ți l-aș fi arătat pe cel din Perplexity. Dacă voiai să te lămurești dacă sunt sau nu avocat, ți l-aș fi arătat pe cel din ChatGPT.</p>
      <p><strong>Pot să lipsesc dintr-un răspuns despre Alex Mateescu și să fiu foarte bine identificat când devine relevantă diferența dintre noi.</strong></p>

      <h2 id="al-cui-numar-de-telefon-ai-primit">Al cui număr de telefon ai primit?</h2>
      <p>Am mai scris despre <a href="/lab/articole/ce-este-entitate-ai-studiu-de-caz">cum am ajuns să fiu asociat cu porumbul vândut la Sibiu</a>. Dacă mă găsești într-un articol despre un stand de porumb și în altul despre sisteme de asistență pentru șoferi, s-ar putea să ai nevoie de câteva informații în plus ca să te convingi că e vorba despre același om.</p>
      <p>Într-un caz am două nume aproape identice și două persoane diferite. În celălalt am două ocupații pe care probabil că nu le-ai pune împreună și o singură persoană.</p>
      <p>La fel aș pune problema dacă ar trebui să verific cât de ușor poate fi găsită o afacere.</p>
      <p>Să presupunem că ai o pizzerie. Acum doi ani i-ai schimbat numele. Ai rămas la aceeași adresă, cu același număr de telefon, iar o parte dintre clienții vechi încă îi spun cum îi spuneau înainte. În celălalt capăt al orașului mai există o pizzerie, cu un nume care diferă de al tău printr-o literă.</p>
      <p>Dacă îmi dai cele trei denumiri, am de verificat lucruri diferite.</p>
      <table>
        <thead><tr><th>Ce scrie clientul</th><th>Ce aș verifica în răspuns</th></tr></thead>
        <tbody>
          <tr><td>Numele vechi al pizzeriei tale</td><td>Poate afla cum se numește astăzi și unde poate comanda?</td></tr>
          <tr><td>Numele actual</td><td>Primește adresa, meniul și telefonul localului tău?</td></tr>
          <tr><td>Numele celeilalte pizzerii</td><td>Poate ajunge la ea fără să primească din greșeală telefonul tău?</td></tr>
        </tbody>
      </table>
      <p>Imaginează-ți că te sună cineva să te întrebe de ce n-a ajuns pizza. Îi ceri numărul comenzii, îl cauți, nu-l găsești. Abia când îl întrebi ce a comandat îți dai seama că pizza aceea nici măcar nu e în meniul tău. A comandat de la ceilalți, iar când a vrut să verifice unde e comanda, asistentul i-a dat numărul tău.</p>
      <p>În raportul de vizibilitate aș putea să trec că ai apărut într-o căutare în plus. Dacă urmărești și apelurile primite, ai câștigat până și un apel.</p>
      <p>Cam cât ai fi dispus să mă plătești ca să-ți mai aduc zece de felul ăsta?</p>

      <h2 id="de-ce-pastrez-in-studiu-o-cautare-in-care-uneori-prefer-sa-lipsesc">De ce păstrez în studiu o căutare în care uneori prefer să lipsesc</h2>
      <p>La următoarea măsurare vreau să pot pune alături două întrebări. Dacă mi-ai scris numele din memorie și ai adăugat un „e”, mai ai cum să mă găsești? Iar dacă ai scris corect numele altui om, mai ai cum să-l găsești pe el fără să primești povestea mea în locul poveștii lui?</p>
      <p>Pentru prima întrebare, pagina mea de pe locul opt poate să fie utilă. Pentru a doua, contează ce scrie în dreptul fiecărui nume, cui îi sunt atribuite profesia și proiectele și unde te duc linkurile.</p>
      <p>Între timp, ca să explic de ce nu vreau să apar în toate căutările despre Alex Mateescu, tocmai am scris un articol în al cărui titlu i-am pus numele.</p>
      <p>Dacă ai ajuns aici pentru că îl căutai pe Alex Mateescu, tocmai am mai câștigat o vizită.</p>
      <p><strong>Tu l-ai găsit?</strong></p>

      <h2 id="surse-si-metoda-de-calcul">Surse și metodă de calcul</h2>
      <p>Am folosit matricele de adjudecare din studiul Tabula Rasa (CS-001). Pentru comparația lunară am selectat rezultatele căutării clasice Bing pentru aceleași 14 interogări, câte un rezultat evaluat pe interogare în fiecare rundă. Bing AI Mode este urmărit separat în studiu. Datele din tabelul de mai jos sunt zilele în care am făcut căutările pe Bing.</p>
      <table>
        <thead><tr><th>Data căutărilor pe Bing</th><th>Matricea cu verdicte și explicații</th><th>Arhiva de dovezi</th></tr></thead>
        <tbody>
          <tr><td>15 noiembrie 2026</td><td><a href="https://github.com/alexmatescu/delamatescu.ro/blob/21fe196739f9a6cbf559836c0675461f0717b4c3/evidence/work/alex-matescu/F4/adjudication/alex-matescu_F4_adjudication_v1.1.csv" target="_blank" rel="noopener noreferrer">Matricea F4 v1.1</a></td><td><a href="https://github.com/alexmatescu/delamatescu.ro/releases/tag/evidence-alex-matescu-f4-v1.0-m1.1" target="_blank" rel="noopener noreferrer">Pachetul F4</a></td></tr>
          <tr><td>19 decembrie 2026</td><td><a href="https://github.com/alexmatescu/delamatescu.ro/blob/21fe196739f9a6cbf559836c0675461f0717b4c3/evidence/work/alex-matescu/F5/adjudication/alex-matescu_F5_adjudication_v1.1.csv" target="_blank" rel="noopener noreferrer">Matricea F5 v1.1</a></td><td><a href="https://github.com/alexmatescu/delamatescu.ro/releases/tag/evidence-alex-matescu-f5-v1.0-m1.1" target="_blank" rel="noopener noreferrer">Pachetul F5</a></td></tr>
        </tbody>
      </table>
      <p>Am numărat ca identificări complete verdictele HIT și HIT-C, iar în totalul care include identificările parțiale am adăugat HIT PARȚIAL. În ambele luni, Q09 a primit COLIZIUNE pe Bing. Rezultatele se concentrau asupra avocaților, fără să mă identifice separat. Recalcularea fără Q08 păstrează celelalte 13 interogări și aceleași verdicte. Este o verificare a influenței unui singur rând asupra totalului.</p>
      <p>Pentru Q08, comparația se poate verifica în capturile <code>AM-F4-E194</code>–<code>AM-F4-E200</code> și <code>AM-F5-E225</code>–<code>AM-F5-E231</code>. Pagina „Despre” se vede în <code>AM-F5-E226</code>. Pentru Q14, profilul LinkedIn se poate urmări în <code>AM-F4-E231</code>–<code>AM-F4-E237</code> și <code>AM-F5-E278</code>–<code>AM-F5-E284</code>. Comparația dintre răspunsurile la Q08 și Q09 se bazează pe capturile ChatGPT <code>AM-F5-E318</code> și <code>AM-F5-E319</code>, respectiv Perplexity <code>AM-F5-E397</code> și <code>AM-F5-E398</code>–<code>AM-F5-E399</code>.</p>
      <h3 id="limitele-comparatiei">Limitele comparației</h3>
      <p>Pe Bing am căutat fără autentificare. La Q09, interfața afișa Ploiești în noiembrie și Sibiu în decembrie. La Q07 („Alexandru Matescu”) am refăcut căutarea în noiembrie cu „+Alexandru Matescu”, iar în decembrie am păstrat rezultatele afișate inițial. Verdictul a rămas HIT PARȚIAL. La Q14 am păstrat în ambele luni rezultatele extinse de Bing. În decembrie, pentru Q08 și Q09, am folosit ChatGPT fără autentificare și Perplexity cu autentificare, în conversații separate.</p>
      <p>Pozițiile descriu paginile capturate în sesiunile mele. Am introdus eu toate interogările. Nu am măsurat ce persoană căutau alți utilizatori, ce rezultate ar fi ales, câte vizite au primit site-urile sau câte apeluri au generat. Întâlnirea de la Sibiu și exemplul cu pizzeriile sunt situații ipotetice.</p>

      <h3 id="nota-de-volatilitate">Notă de volatilitate</h3>
      <p>Răspunsurile motoarelor de căutare și ale asistenților AI depind de momentul rulării, de model, de cont, de personalizare și de localizare. Observațiile descriu ce au afișat sistemele în sesiunile din 15 noiembrie și 19 decembrie 2026 și nu se pot reproduce identic. Datele și verdictele citate au fost verificate pe matricele publicate la 22 decembrie 2026.</p>

      <p><em>Articol publicat de AI Visibility Lab, proiect independent de cercetare aplicată și documentare în AI Visibility, GEO și AEO, fondat și coordonat de Alex Matescu. Ultima verificare factuală și a surselor: 22 decembrie 2026.</em></p>
`;
