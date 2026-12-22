import type { LabArticleMeta } from "@/data/lab-seo";

/**
 * Metadate tehnice ale documentului sursă
 * (src/content/lab/articles/34.cand-vizibilitatea-ramane-constanta-dar-rezultatele-se-schimba.md).
 * Folosite doar pentru SEO/structured data — nu sunt afișate în conținutul paginii.
 */
export const vizibilitateaRamaneConstantaMeta: LabArticleMeta = {
  title: "Când vizibilitatea rămâne constantă, dar rezultatele se schimbă",
  seoTitle: "Când vizibilitatea rămâne la fel, dar rezultatele se schimbă",
  description:
    "La căutarea „Alex Matescu Sibiu”, șase din opt sisteme m-au identificat în fiecare lună. Doar patru au făcut-o de fiecare dată. Ce ascunde acel 75%?",
  canonical:
    "https://delamatescu.ro/lab/articole/cand-vizibilitatea-ramane-constanta-dar-rezultatele-se-schimba",
  category: "Entities & Citations",
  articleType: "Analiză de caz",
  datePublished: "2026-12-22T10:42:00+02:00",
  dateModified: "2026-12-22",
  lastReviewed: "2026-12-22",
  about: [
    { name: "Tabula Rasa" },
    { name: "Alex Matescu" },
    { name: "Rezoluția entităților" },
    { name: "Măsurarea vizibilității în AI" },
  ],
  keywords: [
    "Tabula Rasa",
    "vizibilitate în AI",
    "rezoluția entităților",
    "identitate digitală",
    "dezambiguizarea numelor",
    "măsurarea vizibilității",
    "Alex Matescu Sibiu",
  ],
  citations: [
    {
      name: "AI Visibility Lab — Când internetul nu știe cine ești: un studiu longitudinal despre identitate în Search și AI Search (CS-001)",
      url: "https://delamatescu.ro/lab/studii-de-caz/tabula-rasa-entity-resolution-studiu-de-caz",
    },
    {
      name: "AI Visibility Lab — Când internetul încearcă să afle cine ești: ce arată a patra măsurare Tabula Rasa",
      url: "https://delamatescu.ro/lab/articole/tabula-rasa-f3-cand-internetul-incearca-sa-afle-cine-esti",
    },
    {
      name: "AI Visibility Lab — Tabula Rasa, alex-matescu_F3_adjudication_v1.2.csv",
      url: "https://github.com/alexmatescu/delamatescu.ro/blob/f46cdc17841e0d80125e038612a9bc3281e97bf7/evidence/work/alex-matescu/F3/adjudication/alex-matescu_F3_adjudication_v1.2.csv",
    },
    {
      name: "AI Visibility Lab — Tabula Rasa, alex-matescu_F4_adjudication_v1.1.csv",
      url: "https://github.com/alexmatescu/delamatescu.ro/blob/f46cdc17841e0d80125e038612a9bc3281e97bf7/evidence/work/alex-matescu/F4/adjudication/alex-matescu_F4_adjudication_v1.1.csv",
    },
    {
      name: "AI Visibility Lab — Tabula Rasa, alex-matescu_F5_adjudication_v1.1.csv",
      url: "https://github.com/alexmatescu/delamatescu.ro/blob/f46cdc17841e0d80125e038612a9bc3281e97bf7/evidence/work/alex-matescu/F5/adjudication/alex-matescu_F5_adjudication_v1.1.csv",
    },
    {
      name: "AI Visibility Lab — Alex Matescu, F3 Evidence Archive v1.0 (metadata v1.2, adjudecare)",
      url: "https://github.com/alexmatescu/delamatescu.ro/releases/tag/evidence-alex-matescu-f3-v1.0-m1.2",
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

export const vizibilitateaRamaneConstantaHtml = `
      <p><a href="/despre" rel="author">Alex Matescu</a> · Fondator și coordonator <a href="/lab">AI Visibility Lab</a></p>
      <p>Ultima verificare factuală: <time datetime="2026-12-22">22 decembrie 2026</time></p>

      <nav class="article-toc" aria-labelledby="cuprins">
        <p id="cuprins" class="article-toc-title">Cuprins</p>
        <ol>
          <li><a href="#unde-m-am-gasit-de-fiecare-data">Unde m-am găsit de fiecare dată</a></li>
          <li><a href="#e-suficient-ca-m-ai-gasit-daca-nu-stii-in-ce-oras-sunt">E suficient că m-ai găsit, dacă nu știi în ce oraș sunt?</a></li>
          <li><a href="#cat-a-tinut-lamurirea-unei-confuzii-de-nume">Cât a ținut lămurirea unei confuzii de nume?</a></li>
          <li><a href="#ce-s-a-pastrat-din-cele-78-de-identificari-din-decembrie">Ce s-a păstrat din cele 78 de identificări din decembrie?</a></li>
          <li><a href="#ce-as-vrea-sa-primesc-odata-cu-graficul">Ce aș vrea să primesc odată cu graficul</a></li>
          <li><a href="#surse-si-metoda-de-calcul">Surse și metodă de calcul</a>
            <ol>
              <li><a href="#limitele-comparatiei">Limitele comparației</a></li>
              <li><a href="#nota-de-volatilitate">Notă de volatilitate</a></li>
            </ol>
          </li>
        </ol>
      </nav>

      <p>În octombrie am căutat „Alex Matescu Sibiu”. Din cele opt locuri în care am repetat căutarea până în decembrie, în șase m-am găsit.</p>
      <p>În noiembrie, în șase. În decembrie, tot în șase.</p>
      <p>Dacă aș fi pus rezultatele pe un grafic, aș fi tras o linie dreaptă la 75%. Și dacă m-ai fi întrebat ce s-a mai întâmplat cu vizibilitatea mea în ultimele trei luni, uitându-mă la grafic, probabil că ți-aș fi spus că am rămas pe loc.</p>
      <p>Până să trag linia, mai aveam totuși de verificat ceva.</p>
      <p><strong>Erau aceleași șase?</strong></p>

      <h2 id="unde-m-am-gasit-de-fiecare-data">Unde m-am găsit de fiecare dată</h2>
      <p>În patru locuri. Pe Google Search, pe Bing, în ChatGPT și în Perplexity. Și asupra celui din urmă merită să mă opresc puțin, pentru că în octombrie Perplexity m-a găsit pe mine, dar n-a reușit să mă găsească în Sibiu.</p>
      <p>În <a href="/lab/studii-de-caz/tabula-rasa-entity-resolution-studiu-de-caz">studiul Tabula Rasa</a> urmăresc ce se întâmplă când caut aceeași persoană, pe mine, folosind 14 formulări. Uneori dau doar numele, alteori adaug orașul, angajatorul sau numele altei persoane cu care aș putea fi confundat. Repet căutările și păstrez capturile, ca să pot pune răspunsurile unul lângă altul.</p>
      <p>Așa arată cele trei măsurări pentru „Alex Matescu Sibiu”, interogarea Q04 din studiu.</p>
      <table>
        <thead><tr><th>Unde am căutat</th><th>Octombrie 2026</th><th>Noiembrie 2026</th><th>Decembrie 2026</th></tr></thead>
        <tbody>
          <tr><td>Google Search</td><td>HIT</td><td>HIT</td><td>HIT</td></tr>
          <tr><td>Bing</td><td>HIT</td><td>HIT</td><td>HIT</td></tr>
          <tr><td>ChatGPT</td><td>HIT-C</td><td>HIT-C</td><td>HIT</td></tr>
          <tr><td>Perplexity</td><td>HIT PARȚIAL</td><td>HIT-C</td><td>HIT-C</td></tr>
          <tr><td>Google AI Mode</td><td>COLIZIUNE</td><td>HIT-C</td><td>HIT-C</td></tr>
          <tr><td>Gemini</td><td>HIT-C</td><td>NULL</td><td>HIT-C</td></tr>
          <tr><td>Copilot</td><td>HIT-C</td><td>HIT-C</td><td>NULL</td></tr>
          <tr><td>Claude</td><td>NULL</td><td>NULL</td><td>NULL</td></tr>
          <tr><td><strong>Identificări, inclusiv cele parțiale</strong></td><td><strong>6 din 8</strong></td><td><strong>6 din 8</strong></td><td><strong>6 din 8</strong></td></tr>
        </tbody>
      </table>
      <p>Am numărat câte un rezultat ori de câte ori am putut recunoaște persoana căutată. În tabel, <strong>HIT</strong> înseamnă că am fost identificat, iar <strong>HIT-C</strong> că răspunsul a citat vizibil și site-ul meu, delamatescu.ro. Am inclus și identificările parțiale. La <strong>COLIZIUNE</strong>, în locul meu au apărut alte persoane. La <strong>NULL</strong>, răspunsul a oferit prea puține informații ca să pot spune că m-a identificat.</p>
      <p>În octombrie, Google AI Mode mi-a dat, printre altele, informații despre un jucător de padel. În noiembrie mi-a găsit și locul de muncă, și afacerea cu porumb de la Shopping City Sibiu, și cartea. Aș fi avut, așadar, un motiv să spun că în noiembrie am câștigat vizibilitate.</p>
      <p>Numai că în aceeași lună Gemini, care în octombrie îmi găsise inclusiv afacerea cu porumb, a refuzat să răspundă, invocând setările de siguranță.</p>
      <p>În decembrie, Gemini m-a identificat din nou. De data asta, Copilot m-a întrebat ce anume voiam să aflu despre Alex Matescu din Sibiu.</p>
      <p>Mi se pare o întrebare cât se poate de firească. Dacă m-ai suna și mi-ai spune doar numele unui om și orașul în care locuiește, probabil că te-aș întreba și eu ce vrei să știi despre el. În studiu însă, mă interesează ce primești după ce ai scris cele trei cuvinte. În noiembrie, din răspunsul lui Copilot puteai afla cu ce mă ocupam. În decembrie, îți mai trebuia o replică.</p>

      <h2 id="e-suficient-ca-m-ai-gasit-daca-nu-stii-in-ce-oras-sunt">E suficient că m-ai găsit, dacă nu știi în ce oraș sunt?</h2>
      <p>Să zicem că cineva îți recomandă un antrenor personal din Sibiu. Ajungi acasă, îi scrii numele, adaugi „Sibiu” și afli că e antrenor personal, ce pregătire are și de câți ani lucrează. La final, asistentul îți spune că n-a putut stabili ce legătură are omul cu Sibiul.</p>
      <p>L-ai găsit?</p>
      <p>Eu, dacă aș vrea să mă duc de mâine la sală cu el, aș mai căuta.</p>
      <p>Cam asta am pățit cu Perplexity în octombrie. M-a descris ca inginer, antreprenor și autor, apoi a precizat că rezultatele găsite nu stabilesc o legătură între mine și Sibiu. Dintre cele trei cuvinte pe care le scrisesem, tocmai cel pe care îl adăugasem ca să mă deosebesc de alți oameni rămăsese nelămurit.</p>
      <p>De aici vine acel <strong>HIT PARȚIAL</strong>. Și de aici vine o parte din linia dreaptă de la începutul articolului.</p>
      <p>Dacă păstrez doar identificările complete, pentru exact aceleași răspunsuri obțin <strong>5 din 8 în octombrie, 6 din 8 în noiembrie și 6 din 8 în decembrie</strong>. Iar cele patru locuri în care m-am găsit de fiecare dată se reduc la trei.</p>
      <p>Cât de ușor mi-ar fi să spun că vizibilitatea mea a crescut în noiembrie. Sau că a rămas constantă. Am capturile cu care pot susține ambele afirmații. Ce îți datorez, înainte să îți arăt graficul, e să îți spun ce am numărat.</p>

      <h2 id="cat-a-tinut-lamurirea-unei-confuzii-de-nume">Cât a ținut lămurirea unei confuzii de nume?</h2>
      <p>Una dintre căutările despre care am scris <a href="/lab/articole/tabula-rasa-f3-cand-internetul-incearca-sa-afle-cine-esti">după măsurarea din octombrie</a> pune alături două nume. Am scris „Alex Matescu vs Alexandru Mateescu avocat” (Q09). Diferența dintre numele de familie e un „e”.</p>
      <p>În noiembrie, Perplexity mi-a răspuns că suntem două persoane diferite. A făcut și un tabel comparativ. Ce mi-a atras atenția a fost că, în răspuns, a menționat până și existența unui studiu public dedicat acestei confuzii.</p>
      <p>În decembrie, la aceeași întrebare, Perplexity a ajuns la concluzia că Alex Matescu e forma prescurtată a numelui avocatului.</p>
      <p>Mi se pare că e ceva aproape comic în a putea documenta o confuzie de nume cu două răspunsuri de la același asistent. În primul îți explică faptul că există un studiu despre cum sunt confundat cu altcineva. În al doilea mă confundă cu el.</p>
      <p>Și Gemini ne-a separat în noiembrie și ne-a confundat din nou în decembrie. În schimb, în decembrie m-au identificat Claude și Copilot. Claude a găsit inginerul, deși a spus că n-a găsit avocatul. Google Search și ChatGPT m-au identificat în ambele luni.</p>
      <p>Totalul a rămas <strong>4 din 8</strong>. Dintre cele patru sisteme care m-au identificat în noiembrie, doar două au făcut-o și în decembrie.</p>
      <p>Dacă aș fi închis în noiembrie subiectul confuziei de nume în Perplexity, aș fi avut un răspuns foarte bun de pus în articol și un motiv în minus să mai pun întrebarea în decembrie.</p>

      <h2 id="ce-s-a-pastrat-din-cele-78-de-identificari-din-decembrie">Ce s-a păstrat din cele 78 de identificări din decembrie?</h2>
      <p>Am luat pe rând toate cele 14 interogări și am făcut aceeași comparație pentru fiecare dintre cele opt locuri în care am căutat. Am obținut 112 perechi. „Alex Matescu Sibiu” în Gemini e una. Aceleași trei cuvinte în Copilot sunt alta.</p>
      <p>Cu identificările parțiale incluse, m-am găsit în 75 dintre cele 112 perechi în octombrie, în 73 în noiembrie și în 78 în decembrie.</p>
      <table>
        <thead><tr><th>În câte dintre cele trei runde am fost identificat</th><th>Număr de perechi</th></tr></thead>
        <tbody>
          <tr><td>În toate trei</td><td>61</td></tr>
          <tr><td>În două</td><td>12</td></tr>
          <tr><td>Într-una singură</td><td>19</td></tr>
          <tr><td>În niciuna</td><td>20</td></tr>
          <tr><td><strong>Total</strong></td><td><strong>112</strong></td></tr>
        </tbody>
      </table>
      <p>Din cele 78 de identificări din decembrie, <strong>61 se regăseau și în octombrie, și în noiembrie</strong>. Alte opt apăruseră într-una dintre cele două luni. Pe celelalte nouă le-am găsit pentru prima dată în intervalul analizat.</p>
      <p>Între noiembrie și decembrie, diferența de la 73 la 78 e de cinci. Dacă aș vrea să înțeleg ce s-a întâmplat în luna aceea, aș avea de deschis <strong>21 de perechi de răspunsuri</strong>. În 13 locuri am apărut și din opt am dispărut. Dacă mi-ai cere să îți arăt cele cinci căutări pe care le-am câștigat, pe care cinci dintre cele 13 să ți le arăt?</p>
      <p>Mai e ceva ce se pierde chiar și în tabelul de mai sus. La „Alex Matescu Sibiu”, ChatGPT m-a identificat de fiecare dată. În decembrie, în dreptul uneia dintre surse scria „Site personal – Alex Matescu”. Din captură nu se vedea unde duce linkul. Așa se explică trecerea de la HIT-C la HIT. Dacă urmăream cât de des îmi este citat vizibil domeniul, în decembrie nu mai puteam număra această citare.</p>

      <h2 id="ce-as-vrea-sa-primesc-odata-cu-graficul">Ce aș vrea să primesc odată cu graficul</h2>
      <p>Să mă întorc puțin la antrenorul din Sibiu. De data asta, să presupunem că eu sunt antrenorul și că plătesc pe cineva să urmărească în fiecare lună cum mă găsesc oamenii.</p>
      <p>În noiembrie, cineva care îmi știa deja numele putea afla la ce sală lucrez. În decembrie, la aceeași întrebare, asistentul îi cere să precizeze despre care dintre antrenorii cu același nume e vorba. Între timp, am început să apar într-o listă de antrenori pentru începători din Sibiu.</p>
      <p>S-ar putea ca, dintre cele două, să mă bucure mai mult apariția în lista de recomandări. Poate îmi aduce oameni care până atunci habar n-aveau de mine. Dar dacă tocmai m-am mutat la altă sală și jumătate dintre cei care mă sună mă întreabă unde m-am mutat, s-ar putea să mă intereseze mai întâi ce s-a întâmplat cu adresa.</p>
      <p>Aș vrea să văd în raport ambele răspunsuri, cu întrebările care le-au precedat. Aș mai vrea să știu unde am continuat să apar și ce s-a schimbat în ce se spune despre mine acolo. Abia apoi pot decide ce merită să verific sau să corectez.</p>
      <p>Cât despre cele șase rezultate ale mele, să zicem că în decembrie ai vrut să afli cu ce mă ocup și ai scris „Alex Matescu Sibiu” în Copilot. La ce ți-ar fi folosit să îți spun că tocmai mă găsise din nou Gemini?</p>
      <p><strong>Tu ai întrebat în Copilot.</strong></p>

      <h2 id="surse-si-metoda-de-calcul">Surse și metodă de calcul</h2>
      <p>Am refăcut comparația pe baza celor trei matrice publice din studiul Tabula Rasa (CS-001). Fiecare rând din matrice conține verdictul, nota care îl explică și identificatorii capturilor din pachetul de dovezi.</p>
      <table>
        <thead><tr><th>Perioada măsurării</th><th>Datele folosite</th><th>Capturi și documentație</th></tr></thead>
        <tbody>
          <tr><td>18–21 octombrie 2026</td><td><a href="https://github.com/alexmatescu/delamatescu.ro/blob/f46cdc17841e0d80125e038612a9bc3281e97bf7/evidence/work/alex-matescu/F3/adjudication/alex-matescu_F3_adjudication_v1.2.csv" target="_blank" rel="noopener noreferrer">Matricea F3 v1.2</a></td><td><a href="https://github.com/alexmatescu/delamatescu.ro/releases/tag/evidence-alex-matescu-f3-v1.0-m1.2" target="_blank" rel="noopener noreferrer">Pachetul F3</a></td></tr>
          <tr><td>13–15 noiembrie 2026</td><td><a href="https://github.com/alexmatescu/delamatescu.ro/blob/f46cdc17841e0d80125e038612a9bc3281e97bf7/evidence/work/alex-matescu/F4/adjudication/alex-matescu_F4_adjudication_v1.1.csv" target="_blank" rel="noopener noreferrer">Matricea F4 v1.1</a></td><td><a href="https://github.com/alexmatescu/delamatescu.ro/releases/tag/evidence-alex-matescu-f4-v1.0-m1.1" target="_blank" rel="noopener noreferrer">Pachetul F4</a></td></tr>
          <tr><td>19 decembrie 2026</td><td><a href="https://github.com/alexmatescu/delamatescu.ro/blob/f46cdc17841e0d80125e038612a9bc3281e97bf7/evidence/work/alex-matescu/F5/adjudication/alex-matescu_F5_adjudication_v1.1.csv" target="_blank" rel="noopener noreferrer">Matricea F5 v1.1</a></td><td><a href="https://github.com/alexmatescu/delamatescu.ro/releases/tag/evidence-alex-matescu-f5-v1.0-m1.1" target="_blank" rel="noopener noreferrer">Pachetul F5</a></td></tr>
        </tbody>
      </table>
      <p>Pentru comparația Q04 se pot verifica, în special, capturile Gemini <code>AM-F4-E319</code> și <code>AM-F5-E375</code>, Copilot <code>AM-F4-E305</code> și <code>AM-F5-E351</code>, precum și răspunsul parțial din Perplexity <code>AM-F3-E258</code>. Pentru Q09, comparația din Perplexity se vede în <code>AM-F4-E349</code>–<code>AM-F4-E350</code> și <code>AM-F5-E398</code>–<code>AM-F5-E399</code>.</p>
      <p>Am grupat rezultatele după ID-ul interogării și suprafața pe care am rulat-o. Am numărat o singură dată cele două execuții Google Search pentru Q07 din noiembrie, ambele cu verdictul HIT. Am exclus Google AI Overviews, pentru care s-a schimbat modul de colectare după octombrie, și Bing AI Mode, introdus în decembrie. Am păstrat verdictele din matrice, inclusiv în cazurile în care sistemul a enumerat corect mai multe persoane. Acestea din urmă sunt marcate „COLIZIUNE (dezambiguizată corect)” și rămân în afara celor trei categorii pe care le-am numărat ca identificări.</p>
      <p>Dintre cele 112 perechi, 61 au o identificare completă sau parțială în fiecare rundă, iar 50 dintre acestea au identificări complete în toate trei. Dacă verific separat câte perechi au păstrat exact același verdict, obțin 67. Aici intră și rezultatele în care am primit de fiecare dată NULL sau de fiecare dată COLIZIUNE. O pereche poate avea același verdict fără ca eu să fi fost găsit vreodată.</p>
      <h3 id="limitele-comparatiei">Limitele comparației</h3>
      <p>Cele 14 formulări includ intenționat și variante de nume care pot trimite la alte persoane. O căutare în care nu apar poate avea un răspuns justificat. Pe Google Search am evaluat rezultatele pentru forma originală a numelui, reselectată când Google a rescris-o. La Gemini s-a schimbat selecția modelului, iar la Perplexity a variat autentificarea. Condițiile fiecărei runde sunt documentate în secțiunile 28, 34 și 40 din studiul de caz.</p>
      <p>Cele trei măsurări descriu ce am primit eu în sesiunile respective. Din ele nu pot stabili de ce s-a schimbat un răspuns, ce a primit între timp altcineva sau câți oameni m-au găsit. Cei 75% de la începutul articolului reprezintă șase rezultate din opt pentru o singură căutare, fiecare cu aceeași pondere.</p>

      <h3 id="nota-de-volatilitate">Notă de volatilitate</h3>
      <p>Răspunsurile motoarelor de căutare și ale asistenților AI depind de momentul rulării, de model, de cont, de personalizare și de localizare. Observațiile descriu ce au afișat sistemele în sesiunile din octombrie, noiembrie și decembrie 2026 și nu se pot reproduce identic. Datele și verdictele citate au fost verificate pe matricele publicate la 22 decembrie 2026.</p>

      <p><em>Articol publicat de AI Visibility Lab, proiect independent de cercetare aplicată și documentare în AI Visibility, GEO și AEO, fondat și coordonat de Alex Matescu. Ultima verificare factuală și a surselor: 22 decembrie 2026.</em></p>
`;
