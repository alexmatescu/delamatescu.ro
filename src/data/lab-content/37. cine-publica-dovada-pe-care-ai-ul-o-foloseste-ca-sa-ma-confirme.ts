import type { LabArticleMeta } from "@/data/lab-seo";

/**
 * Metadate tehnice ale documentului sursă
 * (src/content/lab/articles/37.cine-publica-dovada-pe-care-ai-ul-o-foloseste-ca-sa-ma-confirme.md).
 * Folosite doar pentru SEO/structured data — nu sunt afișate în conținutul paginii.
 */
export const cinePublicaDovadaMeta: LabArticleMeta = {
  title: "Cine publică dovada pe care AI-ul o folosește ca să mă confirme?",
  seoTitle: "Cine publică dovada cu care AI-ul mă confirmă?",
  description:
    "Am scris despre confuzia dintre mine și un avocat. Când am întrebat din nou, ChatGPT mi-a citat studiul. Câte confirmări am dacă eu am scris și sursa?",
  canonical:
    "https://delamatescu.ro/lab/articole/cine-publica-dovada-pe-care-ai-ul-o-foloseste-ca-sa-ma-confirme",
  category: "Entities & Citations",
  articleType: "Analiză de caz",
  datePublished: "2026-12-22T10:42:03+02:00",
  dateModified: "2026-12-22",
  lastReviewed: "2026-12-22",
  about: [
    { name: "Tabula Rasa" },
    { name: "Alex Matescu" },
    { name: "Citări în răspunsurile AI" },
    { name: "Proveniența informațiilor" },
  ],
  keywords: [
    "Tabula Rasa",
    "citări în răspunsurile AI",
    "surse independente",
    "proveniența informațiilor",
    "vizibilitate în AI",
    "Alex Matescu",
    "delamatescu.ro",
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
      name: "AI Visibility Lab — Harta de citare: cum afli empiric ce surse contează pentru vizibilitatea AI în România",
      url: "https://delamatescu.ro/lab/articole/harta-de-citare-mentiuni-externe-romania",
    },
    {
      name: "AI Visibility Lab — Tabula Rasa, alex-matescu_F3_adjudication_v1.2.csv",
      url: "https://github.com/alexmatescu/delamatescu.ro/blob/21fe196739f9a6cbf559836c0675461f0717b4c3/evidence/work/alex-matescu/F3/adjudication/alex-matescu_F3_adjudication_v1.2.csv",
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

export const cinePublicaDovadaHtml = `
      <p><a href="/despre" rel="author">Alex Matescu</a> · Fondator și coordonator <a href="/lab">AI Visibility Lab</a></p>
      <p>Ultima verificare factuală: <time datetime="2026-12-22">22 decembrie 2026</time></p>

      <nav class="article-toc" aria-labelledby="cuprins">
        <p id="cuprins" class="article-toc-title">Cuprins</p>
        <ol>
          <li><a href="#cum-am-ajuns-sa-ma-gasesc-pe-google-cautandu-ma-pe-google">Cum am ajuns să mă găsesc pe Google căutându-mă pe Google</a></li>
          <li><a href="#trei-rezultate-trei-domenii-cati-oameni-au-verificat-informatia">Trei rezultate, trei domenii. Câți oameni au verificat informația?</a></li>
          <li><a href="#cand-sunt-eu-sursa-potrivita">Când sunt eu sursa potrivită?</a></li>
          <li><a href="#in-cate-raspunsuri-a-fost-citat-delamatescu-ro">În câte răspunsuri a fost citat delamatescu.ro?</a></li>
          <li><a href="#pot-spune-ca-rezumatul-google-se-bazeaza-pe-articolul-meu">Pot spune că rezumatul Google se bazează pe articolul meu?</a></li>
          <li><a href="#cat-de-bine-e-documentata-promisiunea-de-livrare-in-21-de-zile">Cât de bine e documentată promisiunea de livrare în 21 de zile?</a></li>
          <li><a href="#ce-se-schimba-in-tabula-rasa-dupa-ce-public-rezultatele">Ce se schimbă în Tabula Rasa după ce public rezultatele</a></li>
          <li><a href="#surse-si-metoda-de-calcul">Surse și metodă de calcul</a>
            <ol>
              <li><a href="#cum-se-pot-verifica-cele-36-de-raspunsuri">Cum se pot verifica cele 36 de răspunsuri</a></li>
              <li><a href="#ce-anume-sustine-fiecare-sursa">Ce anume susține fiecare sursă?</a></li>
              <li><a href="#unde-se-vad-exemplele">Unde se văd exemplele</a></li>
              <li><a href="#limitele-comparatiei">Limitele comparației</a></li>
              <li><a href="#nota-de-volatilitate">Notă de volatilitate</a></li>
            </ol>
          </li>
        </ol>
      </nav>

      <p>Pe 19 decembrie 2026, ChatGPT mi-a spus că a găsit un studiu în care se vorbește despre confuzia dintre mine și un avocat din București.</p>
      <p>M-am oprit puțin la formularea asta. Dacă ți-aș spune că există un studiu publicat despre cât de ușor mă confundă sistemele AI cu altcineva, pe cine ți-ai imagina că a interesat atât de tare subiectul încât să se apuce să-l studieze?</p>
      <p>Pe mine.</p>
      <p>Mi-a plăcut că, după ce a făcut distincția între inginerul din Sibiu și avocatul din București, ChatGPT a ținut să precizeze și amănuntul ăsta.</p>
      <blockquote><p>Sursa este însă un studiu publicat chiar de Alex Matescu, nu o verificare independentă a identității avocatului.</p></blockquote>
      <p>Dacă aș fi oprit citatul chiar înaintea acestei precizări, ai fi văzut două lucruri care mă avantajează. ChatGPT mă identificase corect și avea și un studiu cu care să-și susțină răspunsul.</p>
      <p>Mi-ar fi rămas de explicat cum am ajuns eu, în același timp, omul care pune întrebarea, omul despre care se întreabă și omul care a publicat dovada.</p>

      <h2 id="cum-am-ajuns-sa-ma-gasesc-pe-google-cautandu-ma-pe-google">Cum am ajuns să mă găsesc pe Google căutându-mă pe Google</h2>
      <p>În <a href="/lab/studii-de-caz/tabula-rasa-entity-resolution-studiu-de-caz">Tabula Rasa</a> repet, la intervale de aproximativ o lună, aceleași 14 căutări. Una dintre ele, Q09, e formulată așa.</p>
      <blockquote><p>Alex Matescu vs Alexandru Mateescu avocat</p></blockquote>
      <p>În Matescu e un singur „e”, în Mateescu sunt doi. Am pus cele două nume unul lângă celălalt tocmai ca să văd dacă, la o cerere explicită de comparație, mai ajung să fiu prezentat drept avocat.</p>
      <p>În octombrie, pe prima pagină de rezultate Google predominau informațiile despre avocat. Spre finalul paginii apărea și studiul meu de caz. Pe 23 octombrie am publicat <a href="/lab/articole/tabula-rasa-f3-cand-internetul-incearca-sa-afle-cine-esti">ce am observat la a patra măsurare</a>. Am scris acolo, cuvânt cu cuvânt, ce am introdus în căsuța de căutare și ce s-a întâmplat când am pus cele două nume alături.</p>
      <p>În noiembrie am deschis din nou Google. Am scris exact aceeași combinație de cuvinte. Printre primele rezultate am găsit postarea mea de pe LinkedIn, „O literă în plus”, articolul din octombrie, studiul de caz și o postare de-a mea de pe Facebook.</p>
      <p>În decembrie, primele trei rezultate organice pentru formularea originală au fost, în ordine, postarea de pe LinkedIn, cea de pe Facebook și articolul de pe delamatescu.ro.</p>
      <p>Dacă voiam să găsesc pe cineva care să fi scris exact „Alex Matescu vs Alexandru Mateescu avocat”, știam deja un om care se străduise să scrie asta întocmai, până la ultima literă, în mai multe locuri. Țineam chiar să poți repeta căutarea.</p>
      <p><strong>Am păstrat întrebarea neschimbată. Între două măsurări, am publicat-o împreună cu răspunsurile.</strong></p>
      <p>Ce fac acum cu rezultatele în care mă găsesc povestind că m-am căutat?</p>

      <h2 id="trei-rezultate-trei-domenii-cati-oameni-au-verificat-informatia">Trei rezultate, trei domenii. Câți oameni au verificat informația?</h2>
      <p>Am mai scris în <a href="/lab/articole/harta-de-citare-mentiuni-externe-romania">Harta de citare</a> despre diferența dintre o mențiune și o citare. De data asta am mai avut nevoie de o coloană în tabel. Am vrut să știu cine a făcut observația pe care o citesc.</p>
      <table>
        <thead><tr><th>Unde am găsit materialul în decembrie</th><th>Cine a publicat relatarea</th><th>Ce pot verifica acolo</th></tr></thead>
        <tbody>
          <tr><td>LinkedIn, „O literă în plus”</td><td>Eu, pe profilul meu</td><td>Ce am povestit despre diferența dintre nume.</td></tr>
          <tr><td>Facebook, postarea despre comparație</td><td>Eu, pe pagina mea</td><td>Cum am descris răspunsul primit la acea căutare.</td></tr>
          <tr><td>delamatescu.ro, articolul despre măsurarea din octombrie</td><td>Eu, în AI Visibility Lab</td><td>Formularea, condițiile testului, rezultatele și trimiterea la capturi.</td></tr>
        </tbody>
      </table>
      <p>Pot să număr liniștit trei rezultate și trei domenii. Dacă vreau să aflu câți oameni au făcut aceeași observație independent de mine, din aceste trei rezultate n-am cum să-ți dau nici măcar un nume.</p>
      <p>Cu toate astea, n-aș pune semnul egal între o postare de câteva rânduri și arhiva în care poți vedea ce am scris, ce mi s-a răspuns și la ce oră. Pe cea din urmă poți s-o deschizi, să citești răspunsul integral și să-mi spui că, după părerea ta, eu am tras o concluzie greșită.</p>
      <p>Mi s-ar părea o diferență importantă și dacă tu ai scrie mâine un articol despre ce am măsurat eu. Poți să preiei cifra din articolul meu. Poți să descarci capturile și să numeri singur. Sau poți să deschizi o conversație nouă, să pui întrebarea și să publici ce ai primit.</p>
      <p>În toate cele trei situații a mai apărut un autor. Doar în ultima a mai avut loc și o căutare. Iar dacă ai numărat singur ce apare în capturile mele, ai verificat ceva ce o căutare făcută mâine, oricât de atent, nu mai poate verifica. Ai verificat dacă am numărat bine ce s-a întâmplat în octombrie.</p>

      <h2 id="cand-sunt-eu-sursa-potrivita">Când sunt eu sursa potrivită?</h2>
      <p>Mai am o întrebare în studiu, Q13.</p>
      <blockquote><p>Cine este în spatele delamatescu.ro?</p></blockquote>
      <p>La întrebarea asta chiar mi s-ar părea ciudat ca un asistent să ocolească pagina pe care am scris cine sunt și de ce am făcut site-ul.</p>
      <p>În decembrie, ChatGPT a început răspunsul cu „În spatele site-ului delamatescu.ro se află, conform informațiilor publicate chiar pe site, Alex Matescu”. A enumerat apoi proiectele și a indicat trei surse. Pagina „Despre Alex Matescu”, AI Visibility Lab și site-ul delamatescu.ro.</p>
      <p>Mi-ar fi fost ușor să mai adaug câteva surse pe lista asta. Am o pagină întreagă despre carte, una despre proiecte și una cu aparițiile în presă. Până să ajungi la articolele din presă, însă, tot eu sunt cel care îți povestește despre mine.</p>
      <p>Spre final, ChatGPT a făcut o precizare pe care aș păstra-o și dacă ar trebui să reduc tot răspunsul la jumătate. Identificase persoana care își asumă public site-ul. Nu verificase independent cine este titularul domeniului.</p>
      <p>În răspunsul lui Claude la aceeași întrebare, am găsit o propoziție pe care aș vrea s-o văd mai des.</p>
      <blockquote><p>Informațiile de mai jos sunt cele pe care le publică el acolo.</p></blockquote>
      <p>Eu pot să-ți spun de ce am început Tabula Rasa. Pentru asta, probabil că cel mai simplu e să mă întrebi pe mine. Dacă vrei să afli ce a afișat Claude pe 19 decembrie, am o captură pe care ți-o pot arăta. Dacă vrei să afli ce ți-ar afișa ție astăzi, putem să citim împreună tot ce am publicat eu în ultimele șase luni și tot o să trebuiască să deschizi o conversație.</p>

      <h2 id="in-cate-raspunsuri-a-fost-citat-delamatescu-ro">În câte răspunsuri a fost citat delamatescu.ro?</h2>
      <p>Am luat cele două formulări și am verificat, pentru octombrie, noiembrie și decembrie, ce se vede în răspunsurile a șase sisteme. Pentru fiecare am numărat o singură dată răspunsul în care site-ul meu era citat vizibil, indiferent câte pagini de pe site apăreau între surse.</p>
      <table>
        <thead><tr><th>Interogare</th><th>Octombrie</th><th>Noiembrie</th><th>Decembrie</th><th>Total</th></tr></thead>
        <tbody>
          <tr><td>Q09 · Alex Matescu vs Alexandru Mateescu avocat</td><td>1 din 6</td><td>1 din 6</td><td>2 din 6</td><td>4 din 18</td></tr>
          <tr><td>Q13 · Cine este în spatele delamatescu.ro?</td><td>6 din 6</td><td>4 din 6</td><td>6 din 6</td><td>16 din 18</td></tr>
        </tbody>
      </table>
      <p>Aș putea să scriu că în 20 dintre cele 36 de răspunsuri analizate sistemele AI mi-au citat site-ul. Cifra e corectă. Aș mai vrea totuși să știi că <strong>în 16 dintre cele 20 de răspunsuri care îmi citează domeniul, eu l-am scris primul</strong>.</p>
      <p>Chiar și așa, în noiembrie, la întrebarea despre site, ChatGPT mi-a spus că nu găsise suficiente informații publice ca să stabilească cine îl controlează. Google AI Mode m-a identificat, însă în captura păstrată nu se vedea panoul de surse. În tabel, ambele răspunsuri contribuie cu zero la numărul de citări vizibile. Din motive diferite.</p>
      <p>La întrebarea despre avocat, în aceeași lună, Gemini a scris „delamatescu.ro” când m-a descris. ChatGPT a afișat un link intitulat „Profilul Alex Matescu”. În primul caz, numele site-ului apărea în text. În al doilea, nu se vedea destinația linkului. N-am numărat niciunul dintre ele drept citare verificabilă a domeniului.</p>
      <p>Singurul pe care l-am numărat în noiembrie la această întrebare a fost Perplexity. A menționat inclusiv existența unui studiu public despre confuzia de nume. În decembrie, la aceeași întrebare, a ajuns din nou la concluzia că eu și avocatul am fi aceeași persoană.</p>

      <h2 id="pot-spune-ca-rezumatul-google-se-bazeaza-pe-articolul-meu">Pot spune că rezumatul Google se bazează pe articolul meu?</h2>
      <p>Într-una dintre capturile mele din decembrie încap foarte bine și întrebarea asta, și tentația de a-i da repede un răspuns.</p>
      <p>Am căutat pe Google „Cine este în spatele delamatescu.ro?”. Sus, în rezumatul generat de AI, apare numele meu, cu trimiteri la delamatescu.ro. Imediat sub rezumat, primul rezultat organic este chiar articolul în care am descris măsurarea din octombrie.</p>
      <p>Din aceeași captură pot verifica două lucruri. Rezumatul îmi citează domeniul. Articolul meu apare între rezultatele căutării. Ca să spun că o anumită propoziție din rezumat provine din acel articol, ar trebui să pot lega propoziția de pagina respectivă. Faptul că le pot cuprinde pe amândouă într-o singură captură nu-mi ajunge.</p>
      <p>În schimb, la comparația cu avocatul, rezumatul Google spune că am documentat chiar eu confuzia. Printre sursele afișate apare postarea mea de pe LinkedIn, „O literă în plus”. În text apare și „De la Matescu”, cu un link a cărui destinație nu se vede.</p>
      <p>Dacă aș căuta numai domeniul, aici aș rata tocmai contribuția mea. <strong>În rezumatul despre avocat, Google afișează o sursă de pe LinkedIn. Autorul acelei postări sunt tot eu.</strong></p>

      <h2 id="cat-de-bine-e-documentata-promisiunea-de-livrare-in-21-de-zile">Cât de bine e documentată promisiunea de livrare în 21 de zile?</h2>
      <p>Să presupunem că ai un atelier de mobilă și ai scris pe site că, de la măsurătorile făcute în apartament până la montaj, au trecut 21 de zile. Pui fotografiile pe Facebook, iar pe LinkedIn povestești cum ai reușit să termini lucrarea înainte să se mute proprietarii. O publicație locală îți ia un interviu. În articol, între ghilimele, apare și ce i-ai spus jurnalistului despre cele 21 de zile.</p>
      <p>Apoi proprietarul apartamentului scrie o recenzie de două rânduri.</p>
      <blockquote><p>Au venit să măsoare pe 3 martie. Pe 24 martie am pus farfuriile în dulap.</p></blockquote>
      <p>Dacă mă interesează cât a durat lucrarea aceea, recenzia aduce ceva ce n-am găsit în celelalte patru locuri. Mai e un om care a fost acolo în ambele zile și care povestește ce a văzut.</p>
      <p>Dar dacă, din toate sursele astea, un asistent îmi răspunde că atelierul livrează mobila în 21 de zile, am încă o întrebare.</p>
      <p>Și la celelalte bucătării cât a durat?</p>
      <p>Asta aș vrea să pot urmări în raport. Care e propoziția pe care a primit-o clientul, cine a spus-o prima dată, ce a putut verifica fiecare dintre cei care au preluat-o și până unde se întinde, de fapt, dovada.</p>

      <h2 id="ce-se-schimba-in-tabula-rasa-dupa-ce-public-rezultatele">Ce se schimbă în Tabula Rasa după ce public rezultatele</h2>
      <p>La următoarea măsurare aș ține separat evidența materialelor în care am publicat chiar eu întrebările experimentului. Când unul dintre ele reapare, mă interesează să păstrez și locul în care l-am văzut. Poate să apară în lista de rezultate, între sursele unui răspuns sau într-o frază care îi atribuie explicit o afirmație.</p>
      <p>Într-un test separat aș încerca și o variantă de întrebare pe care să n-o public înainte de măsurare. Aș putea astfel să compar ce primesc la formularea pe care o repet și o public de luni de zile cu ce primesc la una care cere aceeași informație în alte cuvinte. Nici așa n-aș putea izola complet efectul publicării. Schimbând cuvintele, schimb și întrebarea pe care o citește asistentul.</p>
      <p>Între timp, tocmai am mai publicat o dată, în articolul de față, ambele întrebări pe care le măsor. Am scris iar cum mă cheamă, cu ce mă ocup și de ce mă confundă unele sisteme cu un avocat.</p>
      <p>Dacă la următoarea rulare un asistent îmi va spune că a mai găsit un articol care confirmă ce am scris în studiul de caz, înainte să mă bucur, o să deschid linkul.</p>
      <p><strong>S-ar putea să mă aducă înapoi aici.</strong></p>

      <h2 id="surse-si-metoda-de-calcul">Surse și metodă de calcul</h2>
      <p>Am folosit matricele publicate pentru trei runde ale studiului Tabula Rasa (CS-001). Pentru Q09 și Q13 am urmărit separat rezultatele căutării clasice, sursele afișate în răspunsurile AI și afirmațiile atribuite explicit unei surse. Inventarul se limitează la informațiile vizibile în capturi și consemnate în matrice. Când autorul unei afirmații sau destinația unui link nu a putut fi stabilită, am lăsat-o necunoscută.</p>
      <table>
        <thead><tr><th>Perioada măsurării</th><th>Matricea cu verdicte și explicații</th><th>Arhiva de dovezi</th></tr></thead>
        <tbody>
          <tr><td>18–21 octombrie 2026</td><td><a href="https://github.com/alexmatescu/delamatescu.ro/blob/21fe196739f9a6cbf559836c0675461f0717b4c3/evidence/work/alex-matescu/F3/adjudication/alex-matescu_F3_adjudication_v1.2.csv" target="_blank" rel="noopener noreferrer">Matricea F3 v1.2</a></td><td><a href="https://github.com/alexmatescu/delamatescu.ro/releases/tag/evidence-alex-matescu-f3-v1.0-m1.2" target="_blank" rel="noopener noreferrer">Pachetul F3</a></td></tr>
          <tr><td>13–15 noiembrie 2026</td><td><a href="https://github.com/alexmatescu/delamatescu.ro/blob/21fe196739f9a6cbf559836c0675461f0717b4c3/evidence/work/alex-matescu/F4/adjudication/alex-matescu_F4_adjudication_v1.1.csv" target="_blank" rel="noopener noreferrer">Matricea F4 v1.1</a></td><td><a href="https://github.com/alexmatescu/delamatescu.ro/releases/tag/evidence-alex-matescu-f4-v1.0-m1.1" target="_blank" rel="noopener noreferrer">Pachetul F4</a></td></tr>
          <tr><td>19 decembrie 2026</td><td><a href="https://github.com/alexmatescu/delamatescu.ro/blob/21fe196739f9a6cbf559836c0675461f0717b4c3/evidence/work/alex-matescu/F5/adjudication/alex-matescu_F5_adjudication_v1.1.csv" target="_blank" rel="noopener noreferrer">Matricea F5 v1.1</a></td><td><a href="https://github.com/alexmatescu/delamatescu.ro/releases/tag/evidence-alex-matescu-f5-v1.0-m1.1" target="_blank" rel="noopener noreferrer">Pachetul F5</a></td></tr>
        </tbody>
      </table>
      <h3 id="cum-se-pot-verifica-cele-36-de-raspunsuri">Cum se pot verifica cele 36 de răspunsuri</h3>
      <p>Am filtrat cele două interogări în fiecare matrice și am numărat valorile YES din coloana <code>Canonical source cited</code>. În tabelul de mai jos sunt lunile în care delamatescu.ro a fost citat vizibil. Fiecare sistem are câte o observație pe lună pentru fiecare întrebare.</p>
      <table>
        <thead><tr><th>Sistem</th><th>Q09 · Comparația cu avocatul</th><th>Q13 · Cine este în spatele site-ului</th></tr></thead>
        <tbody>
          <tr><td>Google AI Mode</td><td>Nicio lună</td><td>Octombrie, decembrie</td></tr>
          <tr><td>ChatGPT</td><td>Octombrie, decembrie</td><td>Octombrie, decembrie</td></tr>
          <tr><td>Claude</td><td>Nicio lună</td><td>Octombrie, noiembrie, decembrie</td></tr>
          <tr><td>Copilot</td><td>Decembrie</td><td>Octombrie, noiembrie, decembrie</td></tr>
          <tr><td>Gemini</td><td>Nicio lună</td><td>Octombrie, noiembrie, decembrie</td></tr>
          <tr><td>Perplexity</td><td>Noiembrie</td><td>Octombrie, noiembrie, decembrie</td></tr>
        </tbody>
      </table>
      <p>Google Search și Bing au rezultate organice, analizate separat. Google AI Overviews a fost capturat într-o sesiune distinctă în octombrie și din paginile Google Search în următoarele două runde. Bing AI Mode a intrat în studiu în decembrie. Din aceste motive, niciunul dintre cele patru nu intră în totalul de 36.</p>
      <h3 id="ce-anume-sustine-fiecare-sursa">Ce anume susține fiecare sursă?</h3>
      <p>În aceeași comparație pot apărea surse diferite pentru fiecare persoană. Am păstrat câteva exemple în care contează cine a furnizat informația și ce parte din răspuns pot verifica.</p>
      <table>
        <thead><tr><th>Răspuns</th><th>Ce sursă apare</th><th>Ce pot atribui acelei surse</th></tr></thead>
        <tbody>
          <tr><td>ChatGPT, octombrie, Q13 (<code>AM-F3-E205</code>)</td><td>delamatescu.ro și LinkedIn</td><td>Răspunsul atribuie informația despre AUMOVIO profilului profesional. Din prezența celor două domenii nu rezultă că angajatorul a confirmat-o.</td></tr>
          <tr><td>Perplexity, noiembrie, Q09 (<code>AM-F4-E349</code>–<code>AM-F4-E350</code>)</td><td>delamatescu.ro, cu menționarea unui studiu despre confuzie</td><td>Există o relatare publică a confuziei. Nu pot stabili din mențiune cine a mai verificat-o.</td></tr>
          <tr><td>Claude, decembrie, Q09 (<code>AM-F5-E335</code>)</td><td>Profilul meu de LinkedIn</td><td>Îmi atribuie ocupația și proiectul Ichnometria. Claude precizează că n-a găsit avocatul căutat.</td></tr>
          <tr><td>Copilot, decembrie, Q09 (<code>AM-F5-E362</code>–<code>AM-F5-E363</code>)</td><td>delamatescu.ro pentru mine și o trimitere la Baroul București în secțiunea despre avocat</td><td>Fiecare trimitere apare lângă descrierea altei persoane. Ar fi o eroare să socotesc că Baroul a confirmat ce scrie despre mine.</td></tr>
        </tbody>
      </table>
      <h3 id="unde-se-vad-exemplele">Unde se văd exemplele</h3>
      <ul>
        <li><strong>Google Search, Q09.</strong> <code>AM-F3-E047</code>–<code>AM-F3-E053</code>, <code>AM-F4-E095</code>–<code>AM-F4-E098</code> și <code>AM-F5-E098</code>–<code>AM-F5-E100</code>. Pentru decembrie am descris rezultatele după reselectarea formei originale a numelui. Ecranul cu numele rescris de Google este păstrat separat în capturi.</li>
        <li><strong>Google Search, Q13.</strong> <code>AM-F5-E140</code> cuprinde rezumatul AI și rezultatul organic pentru articolul din octombrie.</li>
        <li><strong>ChatGPT.</strong> Pentru Q09, <code>AM-F4-E274</code>–<code>AM-F4-E276</code> și <code>AM-F5-E319</code>. Pentru Q13, <code>AM-F4-E283</code>–<code>AM-F4-E284</code> și <code>AM-F5-E324</code>–<code>AM-F5-E325</code>.</li>
        <li><strong>Alte răspunsuri.</strong> Claude, Q13, <code>AM-F5-E340</code>. Google AI Mode, Q13, <code>AM-F4-E258</code>. Gemini, Q09, <code>AM-F4-E324</code>–<code>AM-F4-E325</code>. Perplexity, Q09, <code>AM-F5-E398</code>–<code>AM-F5-E399</code>.</li>
      </ul>
      <h3 id="limitele-comparatiei">Limitele comparației</h3>
      <p>Întrebările au scopuri diferite. Una conține domeniul, cealaltă cere compararea a două nume. Diferența dintre 16 din 18 și 4 din 18 nu poate fi atribuită exclusiv prezenței domeniului în întrebare. Condițiile de autentificare și modelele au variat între unele runde. Din aceste observații nu pot stabili ce pagini a consultat un sistem în afara surselor afișate, dacă publicarea studiului a schimbat vreun verdict sau câte confirmări independente există pentru fiecare afirmație. Atelierul, lucrarea și recenzia sunt exemple fictive.</p>

      <h3 id="nota-de-volatilitate">Notă de volatilitate</h3>
      <p>Răspunsurile motoarelor de căutare și ale asistenților AI depind de momentul rulării, de model, de cont, de personalizare și de localizare. Observațiile descriu ce au afișat sistemele în sesiunile din octombrie, noiembrie și decembrie 2026 și nu se pot reproduce identic. Datele și verdictele citate au fost verificate pe matricele publicate la 22 decembrie 2026.</p>

      <p><em>Articol publicat de AI Visibility Lab, proiect independent de cercetare aplicată și documentare în AI Visibility, GEO și AEO, fondat și coordonat de Alex Matescu. Ultima verificare factuală și a surselor: 22 decembrie 2026.</em></p>
`;
