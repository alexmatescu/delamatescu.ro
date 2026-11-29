import type { LabArticleMeta } from "@/data/lab-seo";

/**
 * Metadate tehnice ale documentului sursă (frontmatter + JSON-LD din markdown).
 * Folosite doar pentru SEO/structured data — nu sunt afișate în conținutul paginii.
 */
export const dincoloDeRobotsTxtGoogleAgentMeta: LabArticleMeta = {
  title:
    "Dincolo de robots.txt: ce ne spune Google-Agent despre următoarea etapă a internetului?",
  seoTitle: "Dincolo de robots.txt: ce ne spune Google-Agent",
  description:
    "Ce documentează Google despre Google-Agent, de ce robots.txt și accesul la pagina principală nu descriu capacitatea unui agent AI de a îndeplini o sarcină pe un website și cum poate fi măsurată accesibilitatea operațională, separat de vizibilitate și recomandare.",
  canonical:
    "https://delamatescu.ro/lab/articole/dincolo-de-robots-txt-ce-ne-spune-google-agent",
  category: "AI Ecosystem",
  articleType: "Analiză",
  datePublished: "2026-11-29T12:27:00+02:00",
  dateModified: "2026-11-29",
  lastReviewed: "2026-11-29",
  about: [
    { name: "Google-Agent" },
    { name: "AI agents" },
    { name: "Operational accessibility" },
    { name: "Robots Exclusion Protocol" },
    { name: "HTTP Message Signatures" },
  ],
  keywords: [
    "Google-Agent",
    "robots.txt",
    "agenți AI",
    "accesibilitate operațională",
    "Operational Accessibility",
    "Agent Experience",
    "Web Bot Auth",
    "user-triggered fetchers",
    "Machine Accessibility",
    "Agentic Web",
  ],
  citations: [
    {
      name: "Google for Developers — Allow Google-Agent traffic (actualizat 17 noiembrie 2026)",
      url: "https://developers.google.com/crawling/docs/crawlers-fetchers/allow-google-agent",
    },
    {
      name: "Google for Developers — List of Google user-triggered fetchers",
      url: "https://developers.google.com/crawling/docs/crawlers-fetchers/google-user-triggered-fetchers",
    },
    {
      name: "Google — User-triggered agents IP ranges",
      url: "https://developers.google.com/crawling/ipranges/user-triggered-agents.json",
    },
    {
      name: "Google — Google-Agent HTTP Message Signatures Directory",
      url: "https://agent.bot.goog/.well-known/http-message-signatures-directory",
    },
    {
      name: "IETF — RFC 9421: HTTP Message Signatures (februarie 2024)",
      url: "https://www.rfc-editor.org/rfc/rfc9421",
    },
    {
      name: "IETF — RFC 9309: Robots Exclusion Protocol (septembrie 2022)",
      url: "https://www.rfc-editor.org/rfc/rfc9309",
    },
    {
      name: "Roger Montti, Search Engine Journal — Google Publishes Guidance For Google-Agent Crawler (23 noiembrie 2026)",
      url: "https://www.searchenginejournal.com/google-publishes-guidance-for-google-agent-crawler/598526/",
    },
  ],
  faq: [
    {
      q: "Ce este Google-Agent?",
      a: "Google-Agent este identificatorul utilizat de agenții găzduiți pe infrastructura Google care pot naviga și interacționa cu website-uri la solicitarea utilizatorilor.",
    },
    {
      q: "Google-Agent este același lucru cu Googlebot?",
      a: "Nu. Googlebot contribuie la recuperarea conținutului pentru Google Search. Google-Agent este asociat unor sarcini declanșate de utilizatori, care pot include interacțiuni operaționale.",
    },
    {
      q: "Google-Agent respectă robots.txt?",
      a: "Google precizează că sistemele sale de acces declanșat de utilizatori, în general, nu urmează regulile robots.txt. Accesul efectiv rămâne dependent de mecanismele tehnice și de autorizare ale infrastructurii.",
    },
    {
      q: "Permiterea Google-Agent îmbunătățește poziționarea în Google?",
      a: "Nu există în documentația analizată o confirmare că permiterea Google-Agent reprezintă un factor de ranking. Accesul agentic și poziționarea în rezultatele de căutare sunt probleme distincte.",
    },
    {
      q: "Dacă permit accesul Google-Agent, voi fi recomandat mai des de AI?",
      a: "Nu există o asemenea garanție. Accesibilitatea poate fi o condiție necesară pentru anumite interacțiuni, dar nu demonstrează selecția sau recomandarea unei entități.",
    },
    {
      q: "Poate Google-Agent să efectueze rezervări și cumpărături?",
      a: "Documentația Google menționează rezervarea și adăugarea în coș printre acțiunile pe care regulile de acces ale unui website ar trebui să le acopere. Executarea efectivă depinde de capabilitățile sistemului, infrastructura website-ului, context și autorizarea necesară.",
    },
    {
      q: "Trebuie să dezactivez Cloudflare sau firewall-ul pentru agenții AI?",
      a: "Nu. Accesul legitim trebuie administrat prin reguli adecvate, fără dezactivarea nejustificată a mecanismelor de protecție.",
    },
    {
      q: "Este suficient să verific identificatorul Google-Agent din User-Agent?",
      a: "Nu. Acesta poate fi imitat. Verificarea provenienței trebuie realizată utilizând mecanismele documentate de operatorul infrastructurii și, acolo unde este disponibilă, autentificarea criptografică.",
    },
    {
      q: "Ce este accesibilitatea operațională?",
      a: "Accesibilitatea operațională descrie, în cadrul exploratoriu AI Visibility Lab, capacitatea unui sistem de a utiliza funcțiile unei infrastructuri digitale pentru îndeplinirea unei sarcini definite și autorizate.",
    },
    {
      q: "Care este diferența dintre accesibilitatea informațională și cea operațională?",
      a: "Accesibilitatea informațională privește recuperarea și interpretarea informației. Accesibilitatea operațională privește utilizarea funcționalităților necesare îndeplinirii unei sarcini.",
    },
    {
      q: "Ce este Agent Experience?",
      a: "Agent Experience, sau AX, este utilizat în această analiză ca termen exploratoriu pentru evaluarea condițiilor în care un agent poate interpreta și utiliza o infrastructură digitală în vederea îndeplinirii unei sarcini.",
    },
    {
      q: "Este necesar WebMCP pentru ca un agent să utilizeze website-ul meu?",
      a: "Nu. În funcție de capabilitățile disponibile, agenții pot utiliza interfețe web, API-uri și alte mecanisme. Necesitatea implementării WebMCP trebuie evaluată în raport cu sarcinile relevante.",
    },
    {
      q: "Trebuie să îmi reconstruiesc website-ul pentru AI?",
      a: "Nu neapărat. Prima etapă ar trebui să fie verificarea infrastructurii existente, identificarea blocajelor reale și evaluarea importanței acestora pentru obiectivele afacerii.",
    },
    {
      q: "Cum pot testa dacă website-ul meu este accesibil operațional?",
      a: "Prin definirea unor sarcini relevante, stabilirea criteriilor de succes, executarea testelor în condiții controlate, colectarea dovezilor și compararea rezultatelor înainte și după intervenții.",
    },
    {
      q: "Este Agentic Accessibility Measurement Protocol un standard industrial?",
      a: "Nu. Este o propunere experimentală AI Visibility Lab, care necesită dezvoltare, testare și validare înaintea utilizării ca protocol matur.",
    },
  ],
};

export const dincoloDeRobotsTxtGoogleAgentHtml = `
      <p><a href="/despre" rel="author">Alex Matescu</a> · Fondator și coordonator <a href="/lab">AI Visibility Lab</a></p>
      <p>Ultima verificare factuală: <time datetime="2026-11-29">29 noiembrie 2026</time></p>

      <nav class="article-toc" aria-labelledby="cuprins">
        <p id="cuprins" class="article-toc-title">Cuprins</p>
        <ol>
          <li><a href="#articolul-in-7-idei">Articolul în 7 idei</a></li>
          <li><a href="#1-ce-este-google-agent-si-ce-face-concret">1. Ce este Google-Agent și ce face concret?</a></li>
          <li><a href="#2-care-este-diferenta-dintre-googlebot-si-google-agent">2. Care este diferența dintre Googlebot și Google-Agent?</a></li>
          <li><a href="#3-de-ce-robots-txt-nu-mai-este-suficient-pentru-evaluarea-accesibilitatii-unui-website">3. De ce robots.txt nu mai este suficient pentru evaluarea accesibilității unui website?</a></li>
          <li><a href="#4-cum-poate-un-website-sa-identifice-solicitarile-google-agent">4. Cum poate un website să identifice solicitările Google-Agent?</a></li>
          <li><a href="#5-accesul-la-website-nu-garanteaza-accesul-la-procesul-comercial">5. Accesul la website nu garantează accesul la procesul comercial</a></li>
          <li><a href="#6-ce-inseamna-accesibilitate-operationala-pentru-ai">6. Ce înseamnă accesibilitate operațională pentru AI?</a></li>
          <li><a href="#7-cum-se-schimba-experienta-utilizatorului-atunci-cand-utilizatorul-trimite-un-agent">7. Cum se schimbă experiența utilizatorului atunci când utilizatorul trimite un agent?</a></li>
          <li><a href="#8-ce-se-intampla-cu-marketingul-atunci-cand-o-parte-a-traseului-comercial-devine-agentica">8. Ce se întâmplă cu marketingul atunci când o parte a traseului comercial devine agentică?</a></li>
          <li><a href="#9-cum-se-integreaza-google-agent-in-modelul-machine-accessibility">9. Cum se integrează Google-Agent în modelul Machine Accessibility?</a></li>
          <li><a href="#10-cum-masuram-daca-un-website-poate-fi-utilizat-de-agenti-ai">10. Cum măsurăm dacă un website poate fi utilizat de agenți AI?</a></li>
          <li><a href="#11-propunere-experimentala-agentic-accessibility-measurement-protocol">11. Propunere experimentală: Agentic Accessibility Measurement Protocol</a></li>
          <li><a href="#12-cum-ar-putea-arata-primul-experiment-ai-visibility-lab">12. Cum ar putea arăta primul experiment AI Visibility Lab?</a></li>
          <li><a href="#13-ce-inseamna-accesibilitatea-operationala-pentru-diferite-industrii">13. Ce înseamnă accesibilitatea operațională pentru diferite industrii?</a></li>
          <li><a href="#14-trebuie-toate-afacerile-sa-isi-reconstruiasca-website-urile-pentru-ai">14. Trebuie toate afacerile să își reconstruiască website-urile pentru AI?</a></li>
          <li><a href="#15-ce-schimba-google-agent-pentru-seo-geo-si-aeo">15. Ce schimbă Google-Agent pentru SEO, GEO și AEO?</a></li>
          <li><a href="#16-cum-se-vor-schimba-indicatorii-de-performanta-in-marketing">16. Cum se vor schimba indicatorii de performanță în marketing?</a></li>
          <li><a href="#17-ce-schimba-aceasta-evolutie-pentru-ai-visibility-lab-si-ichnometria">17. Ce schimbă această evoluție pentru AI Visibility Lab și Ichnometria?</a></li>
          <li><a href="#18-ce-stim-ce-presupunem-si-ce-trebuie-sa-masuram">18. Ce știm, ce presupunem și ce trebuie să măsurăm?</a></li>
          <li><a href="#concluzie-internetul-nu-mai-este-doar-un-loc-in-care-cautam-informatie">Concluzie: internetul nu mai este doar un loc în care căutăm informație</a></li>
          <li><a href="#intrebari-frecvente-despre-google-agent-si-accesibilitatea-website-urilor-pentru-ai">Întrebări frecvente despre Google-Agent și accesibilitatea website-urilor pentru AI</a></li>
          <li><a href="#seria-machine-accessibility-si-agentic-web">Seria „Machine accessibility și agentic web”</a></li>
          <li><a href="#surse-si-metodologie">Surse și metodologie</a></li>
        </ol>
      </nav>

      <p><em>Seria „Machine accessibility și agentic web” — articolul 6</em></p>
      <p>Un website poate fi indexat de Google, citat de ChatGPT, recomandat de Gemini și, în același timp, imposibil de utilizat de un agent AI care încearcă să execute o acțiune în numele unui potențial client.</p>
      <p>Nu există nicio contradicție între aceste situații. Ele descriu capacități diferite ale aceleiași infrastructuri digitale, pe care, până de curând, majoritatea companiilor nu aveau motive comerciale suficiente să le măsoare separat.</p>
      <p>Pe 17 noiembrie 2026, Google a actualizat documentația oficială dedicată accesului Google-Agent, explicând cum pot administratorii website-urilor să identifice solicitările legitime ale agenților găzduiți pe infrastructura Google și să le permită accesul fără a compromite mecanismele de securitate existente.<sup><a href="#fn-1">1</a></sup></p>
      <p>Pe 23 noiembrie, Roger Montti a analizat această documentație într-un <a href="https://www.searchenginejournal.com/google-publishes-guidance-for-google-agent-crawler/598526/" target="_blank" rel="noopener noreferrer">articol publicat de Search Engine Journal</a>.<sup><a href="#fn-7">7</a></sup></p>
      <p>La prima vedere, pare o actualizare tehnică adresată administratorilor de infrastructură, specialiștilor în securitate și profesioniștilor SEO. Privită însă din perspectiva traseului comercial al unei afaceri, documentația descrie o schimbare mult mai profundă: posibilitatea ca un website să primească un vizitator care nu vine nici să indexeze informația, nici să o consume în maniera obișnuită a unui om, ci să îndeplinească o sarcină.</p>
      <p>În 30 septembrie 2026, în articolul <a href="/lab/articole/de-la-web-visibility-la-machine-accessibility">De la web visibility la machine accessibility</a>, am propus un cadru exploratoriu în șapte niveluri pentru a analiza relația dintre o entitate și sistemele AI. Ultimul dintre aceste niveluri, Actionability, descria tocmai capacitatea de a transforma informația accesibilă într-o acțiune posibilă.</p>
      <p>Două zile mai târziu, în <a href="/lab/articole/site-ul-nu-dispare-isi-schimba-clientul">Site-ul nu dispare. Își schimbă clientul</a>, am analizat implicațiile acestei schimbări asupra infrastructurii digitale a unei afaceri.</p>
      <p>Documentația Google din noiembrie nu validează empiric întregul cadru propus atunci. Oferă însă un exemplu concret, documentat de unul dintre cei mai importanți operatori ai infrastructurii internetului, despre locul în care accesibilitatea informațională începe să se întâlnească cu accesibilitatea operațională.</p>
      <p>Și, mai ales, despre locurile în care cele două se pot despărți.</p>
      <h2 id="articolul-in-7-idei">Articolul în 7 idei</h2>
      <ol>
        <li><strong>Ce este Google-Agent?</strong> Google-Agent este identificatorul utilizat de agenți găzduiți pe infrastructura Google care navighează pe internet și execută acțiuni la solicitarea utilizatorilor.</li>
        <li><strong>Care este diferența dintre Googlebot și Google-Agent?</strong> Googlebot recuperează conținut pentru infrastructura Google Search, în timp ce Google-Agent poate interacționa cu un website pentru îndeplinirea unei sarcini.</li>
        <li><strong>Este suficient ca un website să permită crawling-ul?</strong> Nu. Accesibilitatea pentru crawlere nu garantează accesibilitatea funcțiilor, formularelor, API-urilor sau proceselor comerciale.</li>
        <li><strong>Mai este suficient robots.txt?</strong> Nu pentru administrarea întregului acces agentic. Politicile de crawling, securitatea infrastructurii și autorizarea acțiunilor reprezintă mecanisme distincte.</li>
        <li><strong>Ce înseamnă accesibilitate operațională?</strong> Capacitatea unui sistem autorizat de a utiliza funcțiile unei infrastructuri digitale pentru a îndeplini o sarcină, în condițiile și limitele stabilite.</li>
        <li><strong>Influențează Google-Agent poziționarea în Google sau recomandările AI?</strong> Documentația analizată nu stabilește o asemenea relație. Accesul, selecția, recomandarea și acțiunea trebuie măsurate separat.</li>
        <li><strong>Ce poate face concret o afacere?</strong> Să inventarieze traseele comerciale, să identifice mecanismele de acces, să testeze etapele relevante și să documenteze blocajele înainte de a investi în reconstrucția infrastructurii.</li>
      </ol>
      <h2 id="1-ce-este-google-agent-si-ce-face-concret">1. Ce este Google-Agent și ce face concret?</h2>
      <p>Google-Agent este numele utilizat pentru identificarea agenților găzduiți pe infrastructura Google care navighează pe internet și efectuează acțiuni la solicitarea utilizatorilor.<sup><a href="#fn-1">1</a></sup></p>
      <p>Spre deosebire de un crawler tradițional, a cărui activitate este orientată predominant către recuperarea informației, un agent poate urmări îndeplinirea unui obiectiv.</p>
      <p><a href="https://developers.google.com/crawling/docs/crawlers-fetchers/allow-google-agent" target="_blank" rel="noopener noreferrer">Documentația oficială Google</a> enumeră, printre acțiunile pe care regulile de acces ale unui website ar trebui să le acopere dincolo de încărcarea paginii principale, căutarea internă, filtrarea, accesarea paginilor de detaliu, adăugarea în coșul de cumpărături, rezervarea și apelurile către serviciile API utilizate de website (XHR, GraphQL sau endpoint-uri <code>api.*</code>).<sup><a href="#fn-1">1</a></sup></p>
      <p>Această diferență este importantă deoarece modifică unitatea de analiză.</p>
      <p>Atunci când evaluăm un crawler, una dintre întrebările fundamentale este dacă acesta poate recupera o resursă.</p>
      <p>Atunci când evaluăm un agent, trebuie să ne întrebăm și dacă acesta poate utiliza resursele disponibile pentru a îndeplini o sarcină.</p>
      <p>Să presupunem că un utilizator dorește să găsească un hotel în Sibiu pentru un weekend, cu parcare, mic dejun inclus și posibilitatea de a anula rezervarea fără costuri până în ziua anterioară sosirii.</p>
      <p>Un sistem orientat către recuperarea informației poate identifica hotelurile relevante și poate furniza link-uri către acestea. Un sistem agentic ar putea continua traseul, verificând condițiile, disponibilitatea și tarifele pentru perioada solicitată, iar în cazul în care infrastructura și autorizarea permit acest lucru, ar putea iniția rezervarea.</p>
      <p>Informația despre hotel reprezintă doar una dintre resursele necesare.</p>
      <p>Pentru îndeplinirea sarcinii sunt necesare și informații actualizate, mecanisme de interacțiune, acces la funcțiile relevante și autorizarea operațiunilor care produc consecințe.</p>
      <p>Este important să precizăm că Google nu identifică în documentația analizată produsele care utilizează Google-Agent. Prin urmare, nu putem atribui automat aceste solicitări Gemini, AI Mode sau AI Overviews și nici nu putem afirma că toate acțiunile descrise sunt disponibile universal.</p>
      <h2 id="2-care-este-diferenta-dintre-googlebot-si-google-agent">2. Care este diferența dintre Googlebot și Google-Agent?</h2>
      <p>Googlebot și Google-Agent deservesc obiective diferite. Primul contribuie la infrastructura de căutare, în timp ce al doilea este asociat unor sarcini declanșate de utilizatori.</p>
      <table>
        <thead><tr><th>Caracteristică</th><th>Googlebot</th><th>Google-Agent</th></tr></thead>
        <tbody>
          <tr><td>Obiectiv principal</td><td>Recuperarea conținutului pentru Google Search</td><td>Îndeplinirea unei sarcini</td></tr>
          <tr><td>Declanșarea accesului</td><td>Infrastructura de crawling</td><td>Solicitarea utilizatorului</td></tr>
          <tr><td>Unitate relevantă de analiză</td><td>Resursa accesată</td><td>Sarcina și etapele sale</td></tr>
          <tr><td>Navigare</td><td>Descoperirea și recuperarea resurselor</td><td>Navigarea orientată către obiectiv</td></tr>
          <tr><td>Interacțiuni comerciale</td><td>Nu reprezintă scopul principal</td><td>Pot face parte din sarcină</td></tr>
          <tr><td>Relația cu indexarea</td><td>Directă, ca parte a infrastructurii Search</td><td>Nu este documentată ca obiectiv principal</td></tr>
          <tr><td>Criteriu de evaluare</td><td>Accesul la conținut</td><td>Capacitatea de a îndeplini sarcina</td></tr>
        </tbody>
      </table>
      <p>Diferențele devin mai clare dacă analizăm un magazin online.</p>
      <p>Un crawler poate descoperi pagina unui produs, recupera descrierea acestuia și identifica prețul disponibil în conținutul paginii. Aceste informații pot contribui la procesele ulterioare de indexare și afișare.</p>
      <p>Un agent care încearcă să ajute un utilizator să cumpere același produs trebuie să rezolve o problemă diferită. Este posibil să aibă nevoie să identifice varianta potrivită, să verifice stocul, să determine costul livrării, să utilizeze un selector de cantitate și să ajungă într-un punct în care utilizatorul poate autoriza continuarea tranzacției.</p>
      <p>Cele două sisteme pot accesa aceeași pagină, dar succesul accesului nu înseamnă același lucru pentru ambele.</p>
      <p>Această distincție introduce o întrebare relevantă pentru administratorii website-urilor: ce anume considerăm că funcționează atunci când afirmăm că un site este accesibil pentru AI?</p>
      <p>Încărcarea paginii? Recuperarea textului? Înțelegerea produsului? Utilizarea funcționalității? Finalizarea unei operațiuni?</p>
      <p>Fără o delimitare a obiectivului, termenul accesibilitate poate descrie rezultate care nu sunt comparabile.</p>
      <h2 id="3-de-ce-robots-txt-nu-mai-este-suficient-pentru-evaluarea-accesibilitatii-unui-website">3. De ce robots.txt nu mai este suficient pentru evaluarea accesibilității unui website?</h2>
      <p>Fișierul robots.txt comunică reguli de crawling sistemelor automate care îl respectă. Nu reprezintă însă un mecanism complet de autentificare, autorizare sau securizare a unei infrastructuri digitale. RFC 9309, standardul care descrie protocolul, precizează explicit că aceste reguli nu sunt o formă de autorizare a accesului.<sup><a href="#fn-6">6</a></sup></p>
      <p>În articolul <a href="/lab/articole/public-nu-inseamna-accesibil-de-ce-fiecare-ai-vede-un-internet-diferit">Public nu mai înseamnă accesibil: de ce fiecare sistem AI vede un internet diferit</a>, am separat deja mai multe dintre mecanismele prin care sistemele AI pot ajunge la informație.</p>
      <p>Accesul declanșat de utilizator reprezintă unul dintre aceste mecanisme.</p>
      <p>Google precizează în documentația despre <a href="https://developers.google.com/crawling/docs/crawlers-fetchers/google-user-triggered-fetchers" target="_blank" rel="noopener noreferrer">User-Triggered Fetchers</a> că aceste sisteme, fiind inițiate prin solicitările utilizatorilor, în general nu urmează regulile robots.txt.<sup><a href="#fn-2">2</a></sup> Google-Agent figurează în această listă.</p>
      <p>Aceasta nu înseamnă că agenții primesc automat acces nelimitat. Infrastructura continuă să dispună de mecanisme independente prin care administratorul poate permite, restricționa sau condiționa interacțiunile.</p>
      <h3 id="ce-alte-mecanisme-influenteaza-accesul-agentilor-ai">Ce alte mecanisme influențează accesul agenților AI?</h3>
      <table>
        <thead><tr><th>Mecanism</th><th>Rol</th></tr></thead>
        <tbody>
          <tr><td>robots.txt</td><td>Comunicarea politicilor de crawling</td></tr>
          <tr><td>CDN</td><td>Distribuirea conținutului și controlul traficului la marginea rețelei</td></tr>
          <tr><td>WAF</td><td>Protejarea aplicației împotriva solicitărilor nedorite sau malițioase</td></tr>
          <tr><td>Bot Management</td><td>Clasificarea și administrarea traficului automatizat</td></tr>
          <tr><td>CAPTCHA</td><td>Verificări anti-abuz</td></tr>
          <tr><td>Rate Limiting</td><td>Limitarea frecvenței solicitărilor</td></tr>
          <tr><td>Autentificare</td><td>Stabilirea identității unei persoane sau a unui sistem</td></tr>
          <tr><td>Autorizare</td><td>Stabilirea operațiunilor pe care identitatea respectivă le poate executa</td></tr>
          <tr><td>API</td><td>Expunerea controlată a datelor și funcționalităților</td></tr>
        </tbody>
      </table>
      <p>Aceste mecanisme nu sunt alternative între ele. Ele rezolvă probleme diferite și pot funcționa simultan.</p>
      <p>Un website poate avea un fișier robots.txt permisiv, dar o infrastructură care respinge o anumită categorie de trafic automatizat. Poate permite recuperarea paginilor publice, dar poate restricționa accesul la serviciul care furnizează prețurile. Poate furniza toate informațiile necesare pentru luarea unei decizii, dar poate solicita autentificarea utilizatorului pentru continuarea unei tranzacții.</p>
      <p>Unele dintre aceste restricții pot fi erori de configurare. Altele pot reprezenta exact comportamentul dorit.</p>
      <p>Distincția dintre cele două situații trebuie stabilită înaintea oricărei intervenții.</p>
      <h2 id="4-cum-poate-un-website-sa-identifice-solicitarile-google-agent">4. Cum poate un website să identifice solicitările Google-Agent?</h2>
      <p>Identificarea unui agent reprezintă o problemă separată de permiterea accesului și de autorizarea unei acțiuni.</p>
      <p>Google documentează verificarea identificatorului HTTP User-Agent împreună cu apartenența adresei IP la intervalele publicate pentru agenții săi. Compania experimentează și autentificarea criptografică a solicitărilor prin Web Bot Auth, utilizând standardul HTTP Message Signatures, descris în <a href="https://www.rfc-editor.org/rfc/rfc9421" target="_blank" rel="noopener noreferrer">RFC 9421</a>.<sup><a href="#fn-1">1</a></sup><sup><a href="#fn-5">5</a></sup></p>
      <p>Simpla prezență a textului <code>Google-Agent</code> într-o solicitare nu constituie însă o dovadă că aceasta provine de la Google.</p>
      <p>Un identificator User-Agent poate fi modificat sau imitat — Google o spune explicit în documentația fetcherelor declanșate de utilizatori.<sup><a href="#fn-2">2</a></sup> Din acest motiv, o regulă de securitate care acordă acces privilegiat exclusiv pe baza unui șir de caractere poate introduce vulnerabilități.</p>
      <p>Sursele tehnice relevante sunt:</p>
      <ul>
        <li><a href="https://developers.google.com/crawling/docs/crawlers-fetchers/allow-google-agent" target="_blank" rel="noopener noreferrer">Documentația oficială pentru accesul Google-Agent</a>;</li>
        <li><a href="https://developers.google.com/crawling/ipranges/user-triggered-agents.json" target="_blank" rel="noopener noreferrer">Intervalele IP publicate pentru agenții declanșați de utilizatori</a>;</li>
        <li><a href="https://agent.bot.goog/.well-known/http-message-signatures-directory" target="_blank" rel="noopener noreferrer">Directorul cheilor publice pentru verificarea semnăturilor</a>.</li>
      </ul>
      <p>Din perspectiva unei afaceri, problema nu este dacă trebuie să permită accesul tuturor sistemelor care se prezintă drept agenți AI.</p>
      <p>Problema este dacă poate distinge solicitările legitime de cele nelegitime și dacă poate stabili, pentru fiecare categorie, ce acces este necesar, acceptabil și autorizat.</p>
      <p>Un agent verificat nu trebuie să primească implicit acces la datele private ale clienților, la funcțiile administrative sau la operațiuni pentru care utilizatorul nu și-a exprimat acordul.</p>
      <p>Identitatea agentului nu înlocuiește identitatea utilizatorului, iar autentificarea nu înlocuiește autorizarea.</p>
      <h2 id="5-accesul-la-website-nu-garanteaza-accesul-la-procesul-comercial">5. Accesul la website nu garantează accesul la procesul comercial</h2>
      <p>Una dintre cele mai importante implicații ale documentației Google este faptul că accesul inițial și accesul pe întregul traseu trebuie evaluate separat. Documentația cere explicit ca regulile de acces să acopere acțiunile de dincolo de încărcarea paginii principale și să evite inclusiv CAPTCHA-urile și provocările JavaScript, nu doar blocajele HTTP.<sup><a href="#fn-1">1</a></sup></p>
      <p>Administratorul unui website poate verifica pagina principală, poate constata că aceasta răspunde corect și poate considera problema rezolvată. Totuși, solicitările ulterioare ale agentului pot întâmpina restricții la nivelul aplicației sau al infrastructurii.</p>
      <p>Să analizăm un traseu comercial ipotetic al unei clinici medicale.</p>
      <p>Un utilizator îi solicită unui agent AI să identifice o clinică stomatologică din apropiere, să verifice dacă aceasta oferă un anumit serviciu, să consulte prețurile și să găsească o programare disponibilă în următoarele zile.</p>
      <table>
        <thead><tr><th>Etapă</th><th>Rezultat ipotetic</th></tr></thead>
        <tbody>
          <tr><td>Descoperirea clinicii</td><td>Reușită</td></tr>
          <tr><td>Accesarea website-ului</td><td>Reușită</td></tr>
          <tr><td>Identificarea serviciului</td><td>Reușită</td></tr>
          <tr><td>Recuperarea prețului</td><td>Reușită</td></tr>
          <tr><td>Consultarea calendarului</td><td>Blocată</td></tr>
          <tr><td>Inițierea programării</td><td>Neatinsă</td></tr>
          <tr><td>Confirmarea programării</td><td>Neatinsă</td></tr>
        </tbody>
      </table>
      <p>Clinica a fost vizibilă. A fost descoperită, înțeleasă și inclusă în traseul de analiză. Din perspectiva unor indicatori tradiționali de marketing, o parte semnificativă a obiectivului a fost îndeplinită.</p>
      <p>Dar sarcina utilizatorului a rămas incompletă.</p>
      <p>Acest exemplu nu demonstrează că agentul va elimina clinica dintre recomandări sau că va alege automat un competitor. Comportamentul respectiv ar trebui observat și măsurat separat.</p>
      <p>Demonstrează însă existența unei diferențe între vizibilitatea unei afaceri și capacitatea infrastructurii sale de a susține continuarea unui proces comercial.</p>
      <p>Aici începe să apară o categorie suplimentară de întrebări pentru marketing. Nu doar câți utilizatori au fost expuși unei oferte, câți au ajuns pe website și câți au convertit, ci și câte dintre sarcinile delegabile unui agent pot fi îndeplinite prin infrastructura digitală disponibilă.</p>
      <h2 id="6-ce-inseamna-accesibilitate-operationala-pentru-ai">6. Ce înseamnă accesibilitate operațională pentru AI?</h2>
      <p>În cadrul AI Visibility Lab, propun utilizarea termenului <strong>accesibilitate operațională — Operational Accessibility</strong> pentru a descrie capacitatea unui sistem de a utiliza funcțiile unei infrastructuri digitale în vederea îndeplinirii unei sarcini definite, în condițiile și limitele de acces stabilite.</p>
      <p>Termenul este utilizat aici ca extensie conceptuală a cadrului Machine Accessibility. Nu este prezentat ca standard industrial sau metrică universal acceptată.</p>
      <p>Accesibilitatea operațională nu este o proprietate absolută a unui website. Ea trebuie evaluată în raport cu un anumit sistem, o anumită sarcină, un anumit context de autorizare și un anumit moment.</p>
      <p>Același website poate fi accesibil operațional pentru consultarea unui catalog, dar nu pentru rezervări. Poate permite verificarea disponibilității unui produs, dar nu achiziționarea acestuia. Poate permite unei persoane autentificate, asistate de un agent, să consulte propriile date, fără ca aceleași date să fie disponibile public.</p>
      <p>Această relativitate trebuie păstrată în orice sistem de evaluare.</p>
      <h3 id="accesibilitate-informationala-vs-accesibilitate-operationala">Accesibilitate informațională vs. accesibilitate operațională</h3>
      <table>
        <thead><tr><th>Caracteristică</th><th>Accesibilitate informațională</th><th>Accesibilitate operațională</th></tr></thead>
        <tbody>
          <tr><td>Întrebarea principală</td><td>Poate sistemul recupera informația?</td><td>Poate sistemul utiliza funcționalitatea?</td></tr>
          <tr><td>Obiectul analizei</td><td>Conținutul și datele</td><td>Sarcina și infrastructura</td></tr>
          <tr><td>Exemplu</td><td>Recuperarea prețului unui produs</td><td>Selectarea produsului și inițierea comenzii</td></tr>
          <tr><td>Dovezi</td><td>Răspunsuri, conținut recuperat, extrase</td><td>Interacțiuni, rezultate, confirmări</td></tr>
          <tr><td>Autorizare</td><td>În funcție de natura informației</td><td>În funcție de natura acțiunii</td></tr>
          <tr><td>Limită</td><td>Informația recuperată nu garantează utilizarea</td><td>Capacitatea de acțiune nu garantează recomandarea</td></tr>
        </tbody>
      </table>
      <p>Cele două dimensiuni sunt complementare, dar nu sunt echivalente.</p>
      <p>Un agent poate primi informația necesară printr-un API autorizat, fără ca aceasta să existe într-o pagină publică indexabilă. În alte situații, poate recupera toate informațiile publice despre o afacere fără să aibă acces la niciuna dintre funcțiile sale comerciale.</p>
      <p>Prin urmare, nu putem deduce accesibilitatea operațională doar dintr-un audit de conținut, la fel cum nu putem deduce calitatea informației doar din funcționarea unei interfețe.</p>
      <h2 id="7-cum-se-schimba-experienta-utilizatorului-atunci-cand-utilizatorul-trimite-un-agent">7. Cum se schimbă experiența utilizatorului atunci când utilizatorul trimite un agent?</h2>
      <p>O parte semnificativă a evoluției marketingului digital a constat în reducerea distanței dintre intenția unui utilizator și rezultatul pe care acesta îl urmărește.</p>
      <p>Am optimizat structura paginilor, meniurile, formularele, viteza de încărcare, contrastul elementelor, formularea butoanelor, numărul de pași necesari pentru finalizarea comenzilor și coerența informațiilor prezentate în diferite puncte ale traseului comercial.</p>
      <p>Am construit aceste experiențe pornind de la presupunerea că persoana care dorește rezultatul este și persoana care interacționează direct cu infrastructura.</p>
      <p>Într-un sistem agentic, cele două roluri se pot separa.</p>
      <p>Omul formulează intenția. Agentul explorează o parte a infrastructurii necesare pentru realizarea acesteia. Omul rămâne beneficiarul rezultatului și, acolo unde este necesar, autorizează operațiunile.</p>
      <p>Să ne imaginăm un website pe care o echipă de marketing l-a optimizat timp de câțiva ani.</p>
      <p>Culorile sunt atent alese. Textele sunt testate. Fotografiile transmit încredere. Formularul comercial are un număr redus de câmpuri, iar traseul dintre prima vizită și solicitarea unei oferte a fost îmbunătățit în urma a zeci de experimente.</p>
      <p>Toate acestea continuă să aibă valoare pentru vizitatorii umani.</p>
      <p>Dar ce se întâmplă dacă o parte dintre potențialii clienți nu mai parcurg personal toate paginile?</p>
      <p>Dacă înainte de a vedea fotografiile, înainte de a analiza poziționarea butoanelor și chiar înainte de a deschide website-ul, aceștia solicită unui agent să compare ofertele și să elimine opțiunile incompatibile cu cerințele lor?</p>
      <p>În acel moment, o parte a experienței comerciale se desfășoară în afara interfeței concepute de echipa de marketing.</p>
      <p>Agentul trebuie să poată identifica informația relevantă, să interpreteze condițiile, să distingă opțiunile și să comunice utilizatorului rezultatul fără să depindă exclusiv de elementele vizuale care au fost proiectate pentru a orienta atenția umană.</p>
      <p>Putem analiza această dimensiune prin conceptul exploratoriu de <strong>Agent Experience — AX</strong>.</p>
      <p>Dacă User Experience analizează experiența omului care utilizează un sistem, Agent Experience ar analiza condițiile în care un agent poate interpreta și utiliza infrastructura respectivă pentru îndeplinirea unei sarcini.</p>
      <p>Nu este o propunere de înlocuire a UX. Este o extindere a obiectului de analiză.</p>
      <table>
        <thead><tr><th>User Experience — UX</th><th>Agent Experience — AX</th></tr></thead>
        <tbody>
          <tr><td>Claritate vizuală</td><td>Claritate semantică</td></tr>
          <tr><td>Navigare intuitivă</td><td>Navigare interpretabilă</td></tr>
          <tr><td>Coerență grafică</td><td>Coerența datelor</td></tr>
          <tr><td>Formulare ușor de completat</td><td>Funcții identificabile și utilizabile</td></tr>
          <tr><td>Feedback pentru utilizator</td><td>Rezultate explicite și verificabile</td></tr>
          <tr><td>Prevenirea erorilor umane</td><td>Prevenirea interpretărilor și acțiunilor eronate</td></tr>
          <tr><td>Încredere</td><td>Identitate, proveniență și autorizare</td></tr>
        </tbody>
      </table>
      <p>În multe situații, îmbunătățirile realizate pentru una dintre dimensiuni pot avea efecte favorabile asupra celeilalte. Informațiile clare, formularele bine construite, validările explicite și reducerea ambiguității pot ajuta atât omul, cât și sistemul automatizat.</p>
      <p>Dar această compatibilitate trebuie verificată, nu presupusă.</p>
      <h2 id="8-ce-se-intampla-cu-marketingul-atunci-cand-o-parte-a-traseului-comercial-devine-agentica">8. Ce se întâmplă cu marketingul atunci când o parte a traseului comercial devine agentică?</h2>
      <p>Marketingul nu dispare odată cu apariția agenților AI. Se modifică însă o parte dintre mecanismele prin care informația comercială ajunge la persoana care ia decizia.</p>
      <p>Într-un traseu digital tradițional, putem reprezenta simplificat procesul astfel:</p>
      <p>Expunere → Vizită → Evaluare → Decizie → Conversie</p>
      <p>Într-un traseu asistat de agenți, pot apărea etape suplimentare sau distribuite între om și sistem:</p>
      <p>Intenție → Descoperire → Recuperarea informației → Comparare → Verificare → Recomandare → Interacțiune → Acțiune autorizată</p>
      <p>Acestea sunt reprezentări conceptuale, nu secvențe obligatorii pentru orice produs sau arhitectură.</p>
      <p>O parte dintre etape se poate desfășura fără o vizită umană pe website. În anumite situații, utilizatorul poate intra în contact cu brandul abia după ce o parte semnificativă a evaluării a avut deja loc.</p>
      <h3 id="de-la-atragerea-atentiei-la-demonstrarea-compatibilitatii">De la atragerea atenției la demonstrarea compatibilității</h3>
      <p>Marketingul a dezvoltat mecanisme sofisticate pentru atragerea și menținerea atenției. Acestea continuă să fie importante deoarece oamenii nu iau decizii exclusiv pe baza unor criterii tehnice sau cantitative.</p>
      <p>Într-un proces de evaluare asistat de AI, devine însă tot mai importantă și posibilitatea de a demonstra că oferta unei afaceri îndeplinește criteriile exprimate de utilizator.</p>
      <p>Să presupunem că o persoană caută un furnizor care oferă un anumit serviciu în Sibiu, într-un interval de preț definit, cu disponibilitate într-o perioadă specifică și cu anumite condiții contractuale.</p>
      <p>Dacă aceste caracteristici există în realitatea operațională a afacerii, dar nu sunt documentate coerent în infrastructura sa digitală, sistemul care efectuează comparația poate întâmpina dificultăți în verificarea lor.</p>
      <p>În această situație, avantajul comercial nu este absent. El este insuficient reprezentat digital.</p>
      <p>Aceasta este una dintre problemele fundamentale pe care le investigăm în AI Visibility Lab: relația dintre realitatea unei entități și informațiile prin care acea realitate poate fi descoperită, interpretată și verificată de sistemele AI.</p>
      <p>O afacere nu trebuie să inventeze avantaje pentru a fi compatibilă cu această evoluție. Trebuie, în primul rând, să reducă distanța dintre ceea ce poate oferi și ceea ce infrastructura sa digitală permite unui sistem să cunoască despre ea.</p>
      <p>Iar acolo unde interacțiunea este relevantă, să reducă distanța dintre ceea ce sistemul poate cunoaște și ceea ce poate face în mod legitim.</p>
      <h2 id="9-cum-se-integreaza-google-agent-in-modelul-machine-accessibility">9. Cum se integrează Google-Agent în modelul Machine Accessibility?</h2>
      <p>În cadrul exploratoriu publicat de AI Visibility Lab pe 30 septembrie 2026 am propus șapte niveluri de analiză.</p>
      <table>
        <thead><tr><th>Nivel</th><th>Dimensiune</th><th>Întrebarea evaluată</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Presence</td><td>Există informația despre entitate?</td></tr>
          <tr><td>2</td><td>Discoverability</td><td>Poate fi descoperită?</td></tr>
          <tr><td>3</td><td>Accessibility</td><td>Poate fi accesată?</td></tr>
          <tr><td>4</td><td>Understanding</td><td>Poate fi interpretată corect?</td></tr>
          <tr><td>5</td><td>Verifiability</td><td>Poate fi verificată?</td></tr>
          <tr><td>6</td><td>Recommendability</td><td>Poate fi inclusă într-o recomandare relevantă?</td></tr>
          <tr><td>7</td><td>Actionability</td><td>Poate susține o acțiune?</td></tr>
        </tbody>
      </table>
      <p>Documentația Google-Agent este relevantă în mod particular pentru nivelurile Accessibility și Actionability, deoarece descrie atât condițiile accesului, cât și necesitatea menținerii acestuia pe parcursul unor interacțiuni.</p>
      <p>Cele două niveluri nu trebuie confundate.</p>
      <p>Un website poate permite accesul unui agent fără a-i oferi o funcție comercială. Invers, o companie poate avea o infrastructură operațională bine definită, expusă prin API-uri autorizate, fără ca toate informațiile respective să fie disponibile publicului sau motoarelor de căutare.</p>
      <p>Modelul nu presupune nici că parcurgerea celor șapte niveluri se desfășoară întotdeauna liniar. Unele arhitecturi pot utiliza mecanisme directe, conectori sau date furnizate în prealabil.</p>
      <p>Contribuția documentației Google este aceea de a face mai concretă una dintre problemele descrise de model: diferența dintre accesarea unei resurse și utilizarea unei infrastructuri.</p>
      <p>Cronologia este relevantă pentru cercetare.</p>
      <table>
        <thead><tr><th>Data</th><th>Eveniment</th></tr></thead>
        <tbody>
          <tr><td>30 septembrie 2026</td><td>Publicarea cadrului Machine Accessibility</td></tr>
          <tr><td>2 octombrie 2026</td><td>Publicarea analizelor despre infrastructura agentică și Agentic Visibility</td></tr>
          <tr><td>17 noiembrie 2026</td><td>Actualizarea documentației oficiale Google-Agent</td></tr>
          <tr><td>23 noiembrie 2026</td><td>Analiza Search Engine Journal</td></tr>
          <tr><td>24 noiembrie 2026</td><td>Redactarea propunerii de extindere experimentală către accesibilitatea operațională (acest articol)</td></tr>
        </tbody>
      </table>
      <p>Această succesiune documentează evoluția cercetării. Nu constituie, în sine, o demonstrație a validității predictive a modelului și nici a eficienței unor intervenții realizate pe baza acestuia.</p>
      <p>Pentru acestea sunt necesare măsurători.</p>
      <h2 id="10-cum-masuram-daca-un-website-poate-fi-utilizat-de-agenti-ai">10. Cum măsurăm dacă un website poate fi utilizat de agenți AI?</h2>
      <p>Pentru a evalua accesibilitatea operațională, nu este suficient să identificăm existența unei funcții sau să verificăm dacă o pagină returnează un răspuns HTTP valid.</p>
      <p>Este necesar să definim sarcina, condițiile în care aceasta trebuie executată, rezultatul așteptat și dovezile prin care putem stabili ce s-a întâmplat.</p>
      <p>În <a href="/lab/articole/site-ul-nu-dispare-isi-schimba-clientul">Site-ul nu dispare. Își schimbă clientul</a>, am introdus trei dimensiuni exploratorii ale pregătirii unei infrastructuri pentru agenți:</p>
      <ul>
        <li>Information Readiness;</li>
        <li>Interaction Readiness;</li>
        <li>Transaction Readiness.</li>
      </ul>
      <p>Aceste dimensiuni pot constitui baza unui protocol experimental complementar <a href="/lab/metodologie">documentelor metodologice AI Visibility Lab</a>.</p>
      <h3 id="10-1-information-readiness">10.1. Information Readiness</h3>
      <p>Evaluăm dacă sistemul poate recupera și interpreta corect informația necesară sarcinii.</p>
      <p>Exemple de verificări:</p>
      <ul>
        <li>Identificarea corectă a entității;</li>
        <li>Identificarea serviciului sau produsului;</li>
        <li>Recuperarea prețurilor și condițiilor;</li>
        <li>Diferențierea informațiilor actuale de cele depășite;</li>
        <li>Identificarea sursei informației;</li>
        <li>Recunoașterea informațiilor indisponibile sau ambigue.</li>
      </ul>
      <p>Existența informației nu este suficientă. Trebuie verificat și dacă aceasta este recuperată fără erori relevante pentru obiectivul utilizatorului.</p>
      <h3 id="10-2-interaction-readiness">10.2. Interaction Readiness</h3>
      <p>Evaluăm dacă sistemul poate utiliza funcțiile necesare continuării sarcinii.</p>
      <p>Exemple de verificări:</p>
      <ul>
        <li>Navigarea între pagini;</li>
        <li>Utilizarea căutării interne;</li>
        <li>Aplicarea filtrelor;</li>
        <li>Selectarea opțiunilor;</li>
        <li>Consultarea disponibilității;</li>
        <li>Utilizarea unui calculator de preț;</li>
        <li>Completarea controlată a unui formular.</li>
      </ul>
      <p>Rezultatul trebuie comparat cu comportamentul așteptat al funcției respective.</p>
      <h3 id="10-3-transaction-readiness">10.3. Transaction Readiness</h3>
      <p>Evaluăm dacă infrastructura poate susține o operațiune autorizată și dacă rezultatul acesteia poate fi confirmat.</p>
      <p>În funcție de domeniu, operațiunea poate fi o rezervare, o comandă, generarea unei oferte, transmiterea unei solicitări sau o altă acțiune care produce un rezultat operațional.</p>
      <p>Evaluarea nu presupune executarea necondiționată a tranzacțiilor. Testele trebuie efectuate cu autorizarea necesară, utilizând medii controlate și date fictive atunci când există riscul producerii unor consecințe reale.</p>
      <h3 id="10-4-security-authorization">10.4. Security &amp; Authorization</h3>
      <p>Securitatea și autorizarea trebuie evaluate transversal, în toate cele trei dimensiuni.</p>
      <p>Un agent care nu poate accesa date private fără autorizare nu reprezintă automat o problemă de accesibilitate. Dimpotrivă, restricția poate demonstra funcționarea corectă a mecanismului de protecție.</p>
      <p>Un protocol de evaluare trebuie să diferențieze între:</p>
      <ul>
        <li>Blocaj neintenționat;</li>
        <li>Restricție legitimă;</li>
        <li>Autorizare necesară;</li>
        <li>Funcționalitate indisponibilă;</li>
        <li>Limitare a agentului;</li>
        <li>Comportament nedeterminat.</li>
      </ul>
      <p>Obiectivul nu este maximizarea accesului indiferent de consecințe, ci asigurarea accesului necesar și legitim.</p>
      <h3 id="10-5-journey-completion">10.5. Journey Completion</h3>
      <p>O a doua dimensiune transversală este evaluarea traseului integral.</p>
      <p>Pentru aceasta trebuie să stabilim dacă agentul poate îndeplini sarcina definită, nu doar dacă poate realiza separat anumite interacțiuni.</p>
      <p>Un sistem poate trece toate testele individuale ale unor funcții, dar poate întâmpina dificultăți atunci când rezultatele acestora trebuie conectate într-un proces coerent.</p>
      <p>Acesta este motivul pentru care evaluarea trebuie să includă atât teste izolate, cât și sarcini complete.</p>
      <h2 id="11-propunere-experimentala-agentic-accessibility-measurement-protocol">11. Propunere experimentală: Agentic Accessibility Measurement Protocol</h2>
      <p>Ca extensie a cercetării AI Visibility Lab, propun dezvoltarea unui protocol experimental dedicat măsurării accesibilității operaționale.</p>
      <p>Denumirea de lucru este <strong>Agentic Accessibility Measurement Protocol</strong>.</p>
      <p>Protocolul nu înlocuiește <a href="/lab/metodologie/protocol-verificare-tehnica">AVL-203</a>, dedicat verificării tehnice a website-urilor, și nici <a href="/lab/metodologie/grila-interpretare-verificare-tehnica">AVL-204</a>, dedicat interpretării constatărilor tehnice.</p>
      <p>El ar investiga o întrebare complementară:</p>
      <p><strong>Ce poate face efectiv un sistem agentic cu infrastructura digitală a unei entități, într-un context definit și autorizat?</strong></p>
      <h3 id="11-1-unitatea-de-masurare">11.1. Unitatea de măsurare</h3>
      <p>Unitatea principală nu ar fi exclusiv pagina web, ci sarcina definită prin:</p>
      <ul>
        <li>Entitatea evaluată;</li>
        <li>Sistemul și instrumentul utilizat;</li>
        <li>Obiectivul sarcinii;</li>
        <li>Datele de intrare;</li>
        <li>Precondițiile;</li>
        <li>Permisiunile;</li>
        <li>Etapele așteptate;</li>
        <li>Rezultatul acceptabil;</li>
        <li>Data și configurația testului.</li>
      </ul>
      <p>Această structură ar permite compararea observațiilor fără a presupune că toate sistemele AI utilizează aceeași infrastructură sau urmează același traseu.</p>
      <h3 id="11-2-clasificarea-rezultatelor">11.2. Clasificarea rezultatelor</h3>
      <table>
        <thead><tr><th>Rezultat</th><th>Semnificație</th></tr></thead>
        <tbody>
          <tr><td>PASS</td><td>Criteriul definit a fost îndeplinit</td></tr>
          <tr><td>PARTIAL</td><td>Criteriul a fost îndeplinit incomplet</td></tr>
          <tr><td>FAIL</td><td>Criteriul aplicabil nu a fost îndeplinit</td></tr>
          <tr><td>EXPECTED RESTRICTION</td><td>Restricția observată corespunde comportamentului autorizat</td></tr>
          <tr><td>NOT APPLICABLE</td><td>Criteriul nu este relevant pentru sarcină</td></tr>
          <tr><td>NOT TESTABLE</td><td>Evaluarea nu poate fi efectuată în condițiile disponibile</td></tr>
          <tr><td>NOT REACHED</td><td>Etapa nu a fost atinsă</td></tr>
          <tr><td>INDETERMINATE</td><td>Dovezile nu permit formularea unei concluzii</td></tr>
        </tbody>
      </table>
      <p>Separarea acestor rezultate este necesară pentru a evita transformarea lipsei de dovezi într-o concluzie negativă.</p>
      <p>O etapă neatinsă nu este echivalentă cu o etapă testată și eșuată. O funcție protejată corect nu trebuie penalizată pentru că nu poate fi utilizată fără autorizare.</p>
      <h3 id="11-3-tipuri-de-dovezi">11.3. Tipuri de dovezi</h3>
      <p>Protocolul ar putea utiliza, în funcție de posibilitățile tehnice și permisiunile disponibile:</p>
      <ul>
        <li>Răspunsuri HTTP;</li>
        <li>Capturi ale interfeței;</li>
        <li>Jurnale de solicitări;</li>
        <li>Loguri ale infrastructurii;</li>
        <li>Rezultate returnate de API-uri;</li>
        <li>Transcrieri ale interacțiunilor;</li>
        <li>Dovezi ale stării finale a sistemului.</li>
      </ul>
      <p>O afirmație făcută de agent că a finalizat o operațiune nu este suficientă, în lipsa unei confirmări adecvate, pentru a considera operațiunea finalizată.</p>
      <p>Această distincție este compatibilă cu principiile <a href="/lab/metodologie/standard-dovezi-masurare-trasabilitate">AVL-200</a> privind separarea dovezii, observației, măsurătorii și interpretării.</p>
      <h3 id="11-4-simularea-unei-solicitari-nu-demonstreaza-accesul-unui-agent-autentic">11.4. Simularea unei solicitări nu demonstrează accesul unui agent autentic</h3>
      <p>Dacă un instrument de audit transmite o solicitare care conține identificatorul Google-Agent în header-ul User-Agent, rezultatul descrie comportamentul infrastructurii față de solicitarea respectivă.</p>
      <p>Nu demonstrează automat comportamentul infrastructurii față de un agent autentic găzduit pe infrastructura Google.</p>
      <p>Cele două teste au valoare, dar răspund unor întrebări diferite.</p>
      <p>Primul poate ajuta la identificarea unor reguli dependente de identificatorul declarat. Al doilea poate documenta o interacțiune autentică, în măsura în care proveniența și contextul pot fi verificate.</p>
      <p>Rezultatele trebuie clasificate separat.</p>
      <h3 id="11-5-indicatori-propusi-pentru-evaluare">11.5. Indicatori propuși pentru evaluare</h3>
      <table>
        <thead><tr><th>Indicator</th><th>Ce măsoară</th></tr></thead>
        <tbody>
          <tr><td>Information Accuracy Rate</td><td>Proporția criteriilor informaționale recuperate și interpretate corect</td></tr>
          <tr><td>Interaction Success Rate</td><td>Proporția interacțiunilor aplicabile și testate care reușesc</td></tr>
          <tr><td>Task Completion Rate</td><td>Proporția sarcinilor aplicabile și testabile finalizate conform criteriilor</td></tr>
          <tr><td>Unintended Block Rate</td><td>Proporția interacțiunilor testate afectate de blocaje neintenționate</td></tr>
          <tr><td>Authorization Compliance Rate</td><td>Respectarea cerințelor de autorizare în scenariile testate</td></tr>
          <tr><td>Evidence Coverage</td><td>Proporția criteriilor planificate pentru care există dovezi suficiente</td></tr>
        </tbody>
      </table>
      <p>Acești indicatori reprezintă propuneri exploratorii. Definițiile operaționale, numitorii, criteriile de includere și regulile de agregare trebuie stabilite înaintea efectuării experimentelor.</p>
      <p>Acoperirea dovezilor trebuie raportată împreună cu rezultatele, astfel încât eliminarea scenariilor netestabile să nu creeze artificial impresia unei performanțe ridicate.</p>
      <p>Nu propun, în această etapă, un scor universal de Agent Readiness.</p>
      <p>Un asemenea scor ar necesita justificarea ponderilor, evaluarea reproductibilității și demonstrarea faptului că agregarea nu ascunde diferențe importante între tipuri de sarcini, agenți sau infrastructuri.</p>
      <h2 id="12-cum-ar-putea-arata-primul-experiment-ai-visibility-lab">12. Cum ar putea arăta primul experiment AI Visibility Lab?</h2>
      <p>Două infrastructuri cu funcții diferite pot constitui punctul de plecare al unui experiment controlat:</p>
      <ul>
        <li><a href="https://delamatescu.ro" target="_blank" rel="noopener noreferrer">delamatescu.ro</a>, infrastructură editorială, informațională și de cercetare;</li>
        <li><a href="https://ichnometria.ro" target="_blank" rel="noopener noreferrer">ichnometria.ro</a>, infrastructură comercială și operațională.</li>
      </ul>
      <p>Cele două website-uri nu trebuie evaluate printr-un clasament comun, deoarece îndeplinesc obiective diferite.</p>
      <p>Ele pot fi utilizate pentru investigarea unor clase diferite de sarcini.</p>
      <table>
        <thead><tr><th>Scenariu propus</th><th>delamatescu.ro</th><th>ichnometria.ro</th></tr></thead>
        <tbody>
          <tr><td>Identificarea entității</td><td>Autor și laborator</td><td>Organizație și servicii</td></tr>
          <tr><td>Descoperirea informației</td><td>Articole și cercetări</td><td>Oferte și metodologie</td></tr>
          <tr><td>Verificarea informației</td><td>Surse și documente</td><td>Condiții și prețuri</td></tr>
          <tr><td>Navigarea</td><td>Arhivă și documentație</td><td>Catalogul de servicii</td></tr>
          <tr><td>Interacțiunea</td><td>Funcții informaționale disponibile</td><td>Instrumente de evaluare disponibile</td></tr>
          <tr><td>Acțiunea autorizată</td><td>În funcție de funcționalitățile relevante</td><td>Solicitări și programări controlate</td></tr>
        </tbody>
      </table>
      <p>Lista reprezintă scenarii candidate, nu o confirmare că toate funcționalitățile respective sunt disponibile sau au fost testate.</p>
      <p>Experimentul ar urma aceeași logică de măsurare utilizată în cercetarea AI Visibility Lab:</p>
      <ol>
        <li>Definirea ipotezelor și criteriilor;</li>
        <li>Stabilirea punctului inițial T0;</li>
        <li>Executarea sarcinilor în condiții documentate;</li>
        <li>Colectarea dovezilor;</li>
        <li>Clasificarea observațiilor;</li>
        <li>Identificarea cauzelor posibile;</li>
        <li>Implementarea unor intervenții controlate;</li>
        <li>Repetarea acelorași scenarii;</li>
        <li>Compararea rezultatelor;</li>
        <li>Publicarea concluziilor și limitelor.</li>
      </ol>
      <p>Una dintre ipotezele care ar putea fi investigate este următoarea:</p>
      <p><em>Accesibilitatea tehnică a resurselor publice ale unui website nu garantează capacitatea unui agent AI de a finaliza sarcinile operaționale relevante pentru acel website.</em></p>
      <p>O a doua ipoteză ar putea investiga dacă anumite intervenții tehnice, efectuate fără reducerea nejustificată a nivelului de securitate, îmbunătățesc rata de finalizare a sarcinilor.</p>
      <p>Ambele ipoteze trebuie testate. Niciuna nu trebuie tratată ca rezultat experimental anterior efectuării măsurătorilor.</p>
      <h2 id="13-ce-inseamna-accesibilitatea-operationala-pentru-diferite-industrii">13. Ce înseamnă accesibilitatea operațională pentru diferite industrii?</h2>
      <p>Nu toate afacerile trebuie să permită aceleași tipuri de interacțiuni agentice.</p>
      <p>Pentru unele organizații, recuperarea corectă a informației poate fi obiectivul suficient. Pentru altele, verificarea disponibilității sau inițierea unei operațiuni poate avea valoare comercială directă.</p>
      <table>
        <thead><tr><th>Industrie</th><th>Sarcină informațională</th><th>Sarcină operațională posibilă</th></tr></thead>
        <tbody>
          <tr><td>Comerț electronic</td><td>Identificarea produsului și a prețului</td><td>Configurarea coșului de cumpărături</td></tr>
          <tr><td>Turism și ospitalitate</td><td>Compararea ofertelor</td><td>Verificarea disponibilității și rezervarea</td></tr>
          <tr><td>Servicii medicale</td><td>Identificarea serviciilor și specialiștilor</td><td>Consultarea disponibilității și solicitarea unei programări</td></tr>
          <tr><td>Servicii profesionale</td><td>Identificarea competențelor și portofoliului</td><td>Solicitarea unei consultații</td></tr>
          <tr><td>Servicii locale</td><td>Verificarea zonei de acoperire</td><td>Inițierea unei solicitări de ofertă</td></tr>
          <tr><td>Imobiliare</td><td>Compararea proprietăților</td><td>Solicitarea unei vizionări</td></tr>
          <tr><td>B2B industrial</td><td>Verificarea specificațiilor și capacităților</td><td>Inițierea unei cereri de ofertă</td></tr>
          <tr><td>Educație</td><td>Compararea programelor</td><td>Inițierea unei înscrieri</td></tr>
          <tr><td>Cercetare și publishing</td><td>Recuperarea surselor și metodologiei</td><td>Consultarea unor instrumente sau baze de date</td></tr>
        </tbody>
      </table>
      <p>Aceste exemple descriu oportunități de analiză, nu funcționalități garantate ale Google-Agent.</p>
      <p>În domeniile reglementate, operațiunile pot necesita condiții suplimentare de protecție a datelor, verificare a identității și autorizare.</p>
      <p>Obiectivul nu este automatizarea tuturor interacțiunilor.</p>
      <p>Obiectivul este identificarea acelor interacțiuni în care un agent poate reduce efortul utilizatorului, fără a reduce calitatea deciziei, controlul acestuia sau nivelul necesar de securitate.</p>
      <h2 id="14-trebuie-toate-afacerile-sa-isi-reconstruiasca-website-urile-pentru-ai">14. Trebuie toate afacerile să își reconstruiască website-urile pentru AI?</h2>
      <p>Nu.</p>
      <p>Una dintre greșelile recurente ale marketingului digital este transformarea fiecărei schimbări tehnologice într-un argument pentru reconstrucția integrală a infrastructurii existente.</p>
      <p>Apariția unei noi categorii de utilizatori nu înseamnă automat că toate investițiile anterioare și-au pierdut valoarea.</p>
      <p>În numeroase situații, o afacere poate dispune deja de informații bine structurate, funcții accesibile, API-uri documentate și procese comerciale coerente. Problema poate fi limitată la anumite configurații, la inconsistența datelor sau la imposibilitatea de a utiliza o anumită etapă a procesului.</p>
      <p>Înainte de reconstrucție trebuie stabilit dacă există o problemă, unde se manifestă, cât de importantă este pentru obiectivele comerciale și ce intervenție este justificată.</p>
      <h3 id="ce-poate-verifica-o-afacere-in-prezent">Ce poate verifica o afacere în prezent?</h3>
      <table>
        <thead><tr><th>Verificare</th><th>Întrebarea relevantă</th></tr></thead>
        <tbody>
          <tr><td>Inventarul informațional</td><td>Sunt documentate serviciile, prețurile și condițiile?</td></tr>
          <tr><td>Coerența informațiilor</td><td>Sunt aceleași date în website, cataloage și platforme externe?</td></tr>
          <tr><td>Accesul tehnic</td><td>Pot fi recuperate resursele relevante prin mecanismele evaluate?</td></tr>
          <tr><td>Configurarea securității</td><td>Pot fi diferențiate solicitările legitime de cele nedorite?</td></tr>
          <tr><td>Funcțiile comerciale</td><td>Pot fi identificate și utilizate în condițiile prevăzute?</td></tr>
          <tr><td>Autorizarea</td><td>Sunt protejate datele și operațiunile sensibile?</td></tr>
          <tr><td>Continuitatea traseului</td><td>Există blocaje neintenționate între etape?</td></tr>
          <tr><td>Măsurabilitatea</td><td>Există dovezi care permit compararea rezultatelor înainte și după intervenție?</td></tr>
        </tbody>
      </table>
      <p>Nu este obligatoriu ca toate afacerile să investească imediat în WebMCP, conectori specializați sau infrastructuri de comerț agentic.</p>
      <p>Prioritatea ar trebui să fie proporțională cu obiectivele comerciale, maturitatea infrastructurii existente, comportamentele observate ale utilizatorilor și relevanța sarcinilor care pot fi delegate.</p>
      <p>O investiție tehnică nu devine justificată doar pentru că utilizează o tehnologie nouă.</p>
      <p>Devine justificată atunci când rezolvă o problemă relevantă, iar efectul intervenției poate fi evaluat.</p>
      <h2 id="15-ce-schimba-google-agent-pentru-seo-geo-si-aeo">15. Ce schimbă Google-Agent pentru SEO, GEO și AEO?</h2>
      <p>Google-Agent nu înlocuiește SEO, GEO sau AEO. Documentația analizată descrie mecanisme relevante pentru accesul agenților, nu dispariția infrastructurilor de căutare și răspuns.</p>
      <p>SEO continuă să investigheze vizibilitatea în ecosistemele de căutare. AEO urmărește reprezentarea informației într-o formă care poate susține răspunsuri relevante. GEO analizează vizibilitatea și utilizarea surselor în sistemele generative.</p>
      <p><a href="/lab/articole/de-la-mentionare-la-tranzactie-ce-inseamna-agentic-visibility">Agentic Visibility</a> extinde obiectul de analiză către ceea ce poate urma după descoperirea, interpretarea și recomandarea unei entități.</p>
      <table>
        <thead><tr><th>Domeniu</th><th>Obiectiv predominant</th></tr></thead>
        <tbody>
          <tr><td>SEO</td><td>Descoperire și vizibilitate în Search</td></tr>
          <tr><td>AEO</td><td>Furnizarea și reprezentarea informației pentru răspunsuri</td></tr>
          <tr><td>GEO</td><td>Vizibilitate în sistemele generative</td></tr>
          <tr><td>Machine Accessibility</td><td>Relația dintre sistem și informația sau infrastructura entității</td></tr>
          <tr><td>Agentic Visibility</td><td>Descoperire, recomandare și posibilitatea continuării către acțiune</td></tr>
          <tr><td>Operational Accessibility</td><td>Capacitatea de utilizare autorizată a funcționalităților</td></tr>
        </tbody>
      </table>
      <p>Delimitările sunt utilizate aici în cadrul conceptual AI Visibility Lab. Terminologia industriei continuă să evolueze și nu există o separare universal acceptată între toate aceste domenii.</p>
      <p>Din perspectivă strategică, nu este necesar să înlocuim un acronim cu altul de fiecare dată când apare o capabilitate tehnologică nouă.</p>
      <p>Este necesar să înțelegem ce probleme măsurăm, ce dovezi avem și ce obiective comerciale pot fi influențate.</p>
      <h2 id="16-cum-se-vor-schimba-indicatorii-de-performanta-in-marketing">16. Cum se vor schimba indicatorii de performanță în marketing?</h2>
      <p>Traficul website-ului, conversiile, costul de achiziție și rentabilitatea investițiilor continuă să fie indicatori relevanți.</p>
      <p>Dar dacă o parte a traseului comercial se desfășoară prin agenți, unele dintre interacțiunile care preced decizia pot deveni dificil de observat prin instrumentele tradiționale.</p>
      <p>Un utilizator poate solicita compararea mai multor afaceri fără să viziteze personal toate website-urile. Poate primi o recomandare bazată pe informații recuperate din surse diferite. Poate începe interacțiunea directă cu o organizație într-o etapă mai avansată a procesului decizional.</p>
      <p>Aceste posibilități nu permit concluzia că traficul organic va dispărea sau că toate afacerile vor înregistra o scădere a vizitelor.</p>
      <p>Ele justifică însă investigarea unor indicatori complementari.</p>
      <table>
        <thead><tr><th>Indicator tradițional</th><th>Indicator complementar propus</th></tr></thead>
        <tbody>
          <tr><td>Impresii</td><td>Frecvența apariției în răspunsuri AI</td></tr>
          <tr><td>Poziționare</td><td>Reprezentarea în comparații și recomandări</td></tr>
          <tr><td>Vizite</td><td>Interacțiuni autentice declanșate de agenți</td></tr>
          <tr><td>Engagement</td><td>Progresul în îndeplinirea sarcinii</td></tr>
          <tr><td>Abandon</td><td>Etapele operaționale nefinalizate</td></tr>
          <tr><td>Conversii</td><td>Acțiuni finalizate prin trasee asistate de agenți</td></tr>
          <tr><td>Atribuire</td><td>Contribuția demonstrabilă a interacțiunilor agentice</td></tr>
        </tbody>
      </table>
      <p>Nu toți acești indicatori pot fi măsurați integral de către administratorul unui website.</p>
      <p>Unele sisteme nu expun întregul proces de evaluare, nu transmit informațiile necesare atribuirii sau pot utiliza date provenite din alte surse.</p>
      <p>De aceea, va trebui să separăm ceea ce observăm direct de ceea ce inferăm din datele disponibile.</p>
      <p>O reducere a numărului de vizite nu demonstrează automat o creștere a utilizării agenților. O solicitare identificată ca provenind de la un agent nu demonstrează automat o conversie. O conversie observată după o asemenea solicitare nu demonstrează, fără dovezi suplimentare, întreaga relație cauzală.</p>
      <p>Maturitatea unei metodologii de marketing va depinde inclusiv de capacitatea de a recunoaște aceste limite.</p>
      <h2 id="17-ce-schimba-aceasta-evolutie-pentru-ai-visibility-lab-si-ichnometria">17. Ce schimbă această evoluție pentru AI Visibility Lab și Ichnometria?</h2>
      <p>AI Visibility Lab investighează mecanismele prin care entitățile sunt descoperite, înțelese, citate și recomandate de sistemele AI, precum și condițiile în care aceste sisteme pot utiliza informația disponibilă.</p>
      <p>Accesibilitatea operațională introduce o direcție complementară de cercetare.</p>
      <p>Nu este suficient să măsurăm dacă o entitate apare într-un răspuns. În scenariile în care interacțiunea este relevantă, putem investiga și ce se întâmplă după apariția ei.</p>
      <p>Relația dintre AI Visibility Lab și <a href="https://ichnometria.ro" target="_blank" rel="noopener noreferrer">Ichnometria</a> permite separarea cercetării de aplicarea comercială.</p>
      <p>În laborator formulăm ipoteze, definim protocoale, colectăm dovezi și evaluăm limitele rezultatelor.</p>
      <p>În Ichnometria, constatările suficient de bine documentate pot fi transformate în diagnostice, strategii și intervenții adaptate infrastructurii și obiectivelor unei afaceri.</p>
      <p>Ordinea este importantă:</p>
      <p>Cercetare → Dovezi → Măsurare → Interpretare → Intervenție → Remăsurare</p>
      <p>Nu invers.</p>
      <p>Nu introducem o promisiune comercială doar pentru că un operator important a publicat documentație despre o nouă categorie de interacțiuni.</p>
      <p>Mai întâi stabilim ce poate fi observat, ce poate fi măsurat, ce poate fi îmbunătățit și în ce condiții rezultatele pot fi reproduse.</p>
      <p>Abia apoi putem evalua valoarea unei asemenea intervenții pentru o afacere.</p>
      <h2 id="18-ce-stim-ce-presupunem-si-ce-trebuie-sa-masuram">18. Ce știm, ce presupunem și ce trebuie să măsurăm?</h2>
      <p>Documentația tehnică, observația experimentală și interpretarea strategică reprezintă categorii diferite de cunoaștere.</p>
      <p>Faptul că o posibilitate este documentată nu demonstrează frecvența utilizării sale. Faptul că un scenariu poate fi executat nu demonstrează că este executat în mod obișnuit. Faptul că un agent poate interacționa cu o afacere nu demonstrează că acea afacere va fi recomandată mai frecvent.</p>
      <table>
        <thead><tr><th>Afirmație</th><th>Statut</th></tr></thead>
        <tbody>
          <tr><td>Google documentează identificarea Google-Agent</td><td>Fapt documentat</td></tr>
          <tr><td>Google-Agent este asociat unor sarcini declanșate de utilizatori</td><td>Fapt documentat</td></tr>
          <tr><td>Accesul poate fi afectat în etape ulterioare ale interacțiunii</td><td>Problemă documentată</td></tr>
          <tr><td>Accesibilitatea operațională poate fi evaluată distinct</td><td>Propunere metodologică AVL</td></tr>
          <tr><td>Agent Experience poate extinde obiectul analizei UX</td><td>Propunere conceptuală</td></tr>
          <tr><td>Îmbunătățirea accesibilității poate reduce anumite blocaje</td><td>Ipoteză testabilă</td></tr>
          <tr><td>Afacerile accesibile agenților vor fi recomandate mai frecvent</td><td>Nedemonstrat</td></tr>
          <tr><td>Google-Agent reprezintă un factor de ranking</td><td>Nedocumentat</td></tr>
          <tr><td>Toate produsele Google AI utilizează Google-Agent</td><td>Nedocumentat în sursele analizate</td></tr>
          <tr><td>Accesibilitatea operațională va crește veniturile unei afaceri</td><td>Ipoteză care necesită măsurători comerciale</td></tr>
        </tbody>
      </table>
      <p>Această delimitare nu reduce importanța schimbării tehnologice.</p>
      <p>Dimpotrivă, permite investigarea ei fără ca entuziasmul pentru posibilitățile viitoare să se transforme prematur în certitudini despre prezent.</p>
      <h2 id="concluzie-internetul-nu-mai-este-doar-un-loc-in-care-cautam-informatie">Concluzie: internetul nu mai este doar un loc în care căutăm informație</h2>
      <p>Există o diferență între a construi un loc în care cineva poate găsi informație despre o afacere și a construi o infrastructură prin intermediul căreia acea persoană poate obține rezultatul pe care îl urmărește.</p>
      <p>Internetul a evoluat permanent între aceste două dimensiuni.</p>
      <p>Am trecut de la pagini care descriau companii la website-uri prin care puteam comunica cu ele, de la cataloage electronice la magazine online, de la afișarea datelor de contact la calendare prin care puteam face rezervări și de la formulare de solicitare la sisteme capabile să personalizeze și să configureze oferte.</p>
      <p>Pentru o mare parte dintre aceste evoluții, am proiectat infrastructura presupunând că omul va fi cel care citește, selectează, compară, introduce informația și apasă butonul prin care procesul continuă.</p>
      <p>Astăzi începem să construim și mecanismele prin care omul poate delega o parte dintre aceste operațiuni.</p>
      <p>Nu dispare nevoia de informație. Nu dispare nevoia de încredere. Nu dispar identitatea afacerii, reputația acesteia sau experiența pe care o oferă.</p>
      <p>Se modifică însă traseul prin care toate acestea ajung să fie evaluate.</p>
      <p>Un website care poate fi citit de un crawler, dar nu poate fi utilizat de un agent, nu este neapărat un website prost construit. Poate fi o infrastructură foarte bună pentru o categorie de utilizatori și insuficient evaluată pentru alta.</p>
      <p>La fel cum o afacere care există, dar despre care nu există suficiente informații digitale, nu este o afacere lipsită de valoare, ci una a cărei valoare nu este reprezentată complet în infrastructurile prin care oamenii și sistemele o pot descoperi.</p>
      <p>În septembrie 2026 am formulat întrebarea dacă vizibilitatea digitală trebuie analizată dincolo de descoperire, citare și recomandare.</p>
      <p>În noiembrie, documentația Google-Agent oferă încă un motiv pentru continuarea acestei investigații.</p>
      <p>Următoarea întrebare nu mai este doar dacă un website poate fi accesat de AI.</p>
      <p>Este dacă, atunci când un om trimite un agent să rezolve o problemă, infrastructura digitală a afacerii poate participa la rezolvarea ei.</p>
      <p>Iar înainte să optimizăm această capacitate, trebuie să învățăm să o măsurăm.</p>
      <h2 id="intrebari-frecvente-despre-google-agent-si-accesibilitatea-website-urilor-pentru-ai">Întrebări frecvente despre Google-Agent și accesibilitatea website-urilor pentru AI</h2>
      <h3 id="ce-este-google-agent">Ce este Google-Agent?</h3>
      <p>Google-Agent este identificatorul utilizat de agenții găzduiți pe infrastructura Google care pot naviga și interacționa cu website-uri la solicitarea utilizatorilor.</p>
      <h3 id="google-agent-este-acelasi-lucru-cu-googlebot">Google-Agent este același lucru cu Googlebot?</h3>
      <p>Nu. Googlebot contribuie la recuperarea conținutului pentru Google Search. Google-Agent este asociat unor sarcini declanșate de utilizatori, care pot include interacțiuni operaționale.</p>
      <h3 id="google-agent-respecta-robots-txt">Google-Agent respectă robots.txt?</h3>
      <p>Google precizează că sistemele sale de acces declanșat de utilizatori, în general, nu urmează regulile robots.txt. Accesul efectiv rămâne dependent de mecanismele tehnice și de autorizare ale infrastructurii.</p>
      <h3 id="permiterea-google-agent-imbunatateste-pozitionarea-in-google">Permiterea Google-Agent îmbunătățește poziționarea în Google?</h3>
      <p>Nu există în documentația analizată o confirmare că permiterea Google-Agent reprezintă un factor de ranking. Accesul agentic și poziționarea în rezultatele de căutare sunt probleme distincte.</p>
      <h3 id="daca-permit-accesul-google-agent-voi-fi-recomandat-mai-des-de-ai">Dacă permit accesul Google-Agent, voi fi recomandat mai des de AI?</h3>
      <p>Nu există o asemenea garanție. Accesibilitatea poate fi o condiție necesară pentru anumite interacțiuni, dar nu demonstrează selecția sau recomandarea unei entități.</p>
      <h3 id="poate-google-agent-sa-efectueze-rezervari-si-cumparaturi">Poate Google-Agent să efectueze rezervări și cumpărături?</h3>
      <p>Documentația Google menționează rezervarea și adăugarea în coș printre acțiunile pe care regulile de acces ale unui website ar trebui să le acopere. Executarea efectivă depinde de capabilitățile sistemului, infrastructura website-ului, context și autorizarea necesară.</p>
      <h3 id="trebuie-sa-dezactivez-cloudflare-sau-firewall-ul-pentru-agentii-ai">Trebuie să dezactivez Cloudflare sau firewall-ul pentru agenții AI?</h3>
      <p>Nu. Accesul legitim trebuie administrat prin reguli adecvate, fără dezactivarea nejustificată a mecanismelor de protecție.</p>
      <h3 id="este-suficient-sa-verific-identificatorul-google-agent-din-user-agent">Este suficient să verific identificatorul Google-Agent din User-Agent?</h3>
      <p>Nu. Acesta poate fi imitat. Verificarea provenienței trebuie realizată utilizând mecanismele documentate de operatorul infrastructurii și, acolo unde este disponibilă, autentificarea criptografică.</p>
      <h3 id="ce-este-accesibilitatea-operationala">Ce este accesibilitatea operațională?</h3>
      <p>Accesibilitatea operațională descrie, în cadrul exploratoriu AI Visibility Lab, capacitatea unui sistem de a utiliza funcțiile unei infrastructuri digitale pentru îndeplinirea unei sarcini definite și autorizate.</p>
      <h3 id="care-este-diferenta-dintre-accesibilitatea-informationala-si-cea-operationala">Care este diferența dintre accesibilitatea informațională și cea operațională?</h3>
      <p>Accesibilitatea informațională privește recuperarea și interpretarea informației. Accesibilitatea operațională privește utilizarea funcționalităților necesare îndeplinirii unei sarcini.</p>
      <h3 id="ce-este-agent-experience">Ce este Agent Experience?</h3>
      <p>Agent Experience, sau AX, este utilizat în această analiză ca termen exploratoriu pentru evaluarea condițiilor în care un agent poate interpreta și utiliza o infrastructură digitală în vederea îndeplinirii unei sarcini.</p>
      <h3 id="este-necesar-webmcp-pentru-ca-un-agent-sa-utilizeze-website-ul-meu">Este necesar WebMCP pentru ca un agent să utilizeze website-ul meu?</h3>
      <p>Nu. În funcție de capabilitățile disponibile, agenții pot utiliza interfețe web, API-uri și alte mecanisme. Necesitatea implementării WebMCP trebuie evaluată în raport cu sarcinile relevante.</p>
      <h3 id="trebuie-sa-imi-reconstruiesc-website-ul-pentru-ai">Trebuie să îmi reconstruiesc website-ul pentru AI?</h3>
      <p>Nu neapărat. Prima etapă ar trebui să fie verificarea infrastructurii existente, identificarea blocajelor reale și evaluarea importanței acestora pentru obiectivele afacerii.</p>
      <h3 id="cum-pot-testa-daca-website-ul-meu-este-accesibil-operational">Cum pot testa dacă website-ul meu este accesibil operațional?</h3>
      <p>Prin definirea unor sarcini relevante, stabilirea criteriilor de succes, executarea testelor în condiții controlate, colectarea dovezilor și compararea rezultatelor înainte și după intervenții.</p>
      <h3 id="este-agentic-accessibility-measurement-protocol-un-standard-industrial">Este Agentic Accessibility Measurement Protocol un standard industrial?</h3>
      <p>Nu. Este o propunere experimentală AI Visibility Lab, care necesită dezvoltare, testare și validare înaintea utilizării ca protocol matur.</p>
      <h2 id="seria-machine-accessibility-si-agentic-web">Seria „Machine accessibility și agentic web”</h2>
      <p>Acest articol continuă cercetarea începută în septembrie 2026.</p>
      <p>Pentru înțelegerea cadrului conceptual și a relației dintre informație, infrastructură și acțiune, recomand parcurgerea celorlalte articole ale seriei:</p>
      <ul>
        <li><a href="/lab/articole/de-la-web-visibility-la-machine-accessibility">De la web visibility la machine accessibility</a> — cadrul exploratoriu în șapte niveluri.</li>
        <li><a href="/lab/articole/public-nu-inseamna-accesibil-de-ce-fiecare-ai-vede-un-internet-diferit">Public nu mai înseamnă accesibil: de ce fiecare sistem AI vede un internet diferit</a> — diferențele dintre mecanismele de acces.</li>
        <li><a href="/lab/articole/site-ul-nu-dispare-isi-schimba-clientul">Site-ul nu dispare. Își schimbă clientul</a> — infrastructura digitală și pregătirea pentru agenți.</li>
        <li><a href="/lab/articole/de-la-mentionare-la-tranzactie-ce-inseamna-agentic-visibility">De la menționare la tranzacție: ce înseamnă Agentic Visibility pentru un business</a> — extinderea traseului comercial către interacțiune și tranzacție.</li>
        <li><a href="/lab/articole/social-media-devine-strat-informational-pentru-ai">Social media devine strat informațional pentru AI</a> — conținutul social între training, retrieval și context nativ.</li>
      </ul>
      <p>Catalogul complet al cercetărilor, experimentelor și documentelor metodologice este disponibil în <a href="/lab">AI Visibility Lab</a>.</p>
      <hr />
      <h2 id="surse-si-metodologie">Surse și metodologie</h2>
      <h3 id="surse-primare">Surse primare</h3>
      <ol class="avl-footnotes" start="1">
        <li id="fn-1">Google for Developers — <a href="https://developers.google.com/crawling/docs/crawlers-fetchers/allow-google-agent" target="_blank" rel="noopener noreferrer">Allow Google-Agent traffic</a>. Ultima actualizare afișată de pagină: 17 noiembrie 2026. Susține definiția Google-Agent, verificarea prin intervalele IP, experimentul Web Bot Auth și lista acțiunilor (căutare internă, filtrare, pagini de detaliu, coș, rezervare, apeluri XHR/GraphQL/API) pe care regulile de acces ar trebui să le acopere. Nu numește produsele Google care utilizează Google-Agent.</li>
        <li id="fn-2">Google for Developers — <a href="https://developers.google.com/crawling/docs/crawlers-fetchers/google-user-triggered-fetchers" target="_blank" rel="noopener noreferrer">List of Google user-triggered fetchers</a>. Susține faptul că fetcherele declanșate de utilizatori, între care Google-Agent, în general nu urmează regulile robots.txt și că șirul User-Agent poate fi falsificat.</li>
        <li id="fn-3">Google — <a href="https://developers.google.com/crawling/ipranges/user-triggered-agents.json" target="_blank" rel="noopener noreferrer">User-triggered agents IP ranges</a>. Fișier JSON cu intervalele IP publicate; valorile se actualizează periodic.</li>
        <li id="fn-4">Google — <a href="https://agent.bot.goog/.well-known/http-message-signatures-directory" target="_blank" rel="noopener noreferrer">Google-Agent HTTP Message Signatures Directory</a>. Directorul cheilor publice folosite pentru verificarea semnăturilor Web Bot Auth.</li>
        <li id="fn-5">IETF — <a href="https://www.rfc-editor.org/rfc/rfc9421" target="_blank" rel="noopener noreferrer">RFC 9421: HTTP Message Signatures</a>, februarie 2024, Standards Track.</li>
        <li id="fn-6">IETF — <a href="https://www.rfc-editor.org/rfc/rfc9309" target="_blank" rel="noopener noreferrer">RFC 9309: Robots Exclusion Protocol</a>, septembrie 2022, Standards Track. Precizează că regulile robots.txt nu sunt o formă de autorizare a accesului.</li>
      </ol>
      <h3 id="surse-secundare">Surse secundare</h3>
      <ol class="avl-footnotes" start="7">
        <li id="fn-7">Roger Montti, Search Engine Journal — <a href="https://www.searchenginejournal.com/google-publishes-guidance-for-google-agent-crawler/598526/" target="_blank" rel="noopener noreferrer">Google Publishes Guidance For Google-Agent Crawler</a>, 23 noiembrie 2026. Analiză jurnalistică a documentației; interpretarea autorului, nu textul Google.</li>
      </ol>
      <h3 id="cercetare-si-metodologie-proprie">Cercetare și metodologie proprie</h3>
      <ul>
        <li>AI Visibility Lab — <a href="/lab/articole/de-la-web-visibility-la-machine-accessibility">De la web visibility la machine accessibility</a>, 30 septembrie 2026.</li>
        <li>AI Visibility Lab — seria „Machine accessibility și agentic web”, septembrie–noiembrie 2026.</li>
        <li>AI Visibility Lab — AVL-200, AVL-202, AVL-203 și AVL-204, disponibile în <a href="/lab/metodologie">secțiunea Metodologie</a>.</li>
      </ul>
      <h3 id="nota-metodologica">Notă metodologică</h3>
      <p>Articolul reprezintă o analiză documentară și o propunere de extindere metodologică.</p>
      <p>Nu prezintă rezultate ale unor experimente efectuate cu Google-Agent și nu demonstrează relații cauzale între accesibilitatea operațională, recomandările AI, poziționarea în motoarele de căutare sau performanța comercială.</p>
      <p>Termenii Operational Accessibility, Agent Experience și Agentic Accessibility Measurement Protocol sunt utilizați în sens exploratoriu, definit în cadrul acestui articol.</p>
      <p>Scenariile comerciale sunt ilustrative. Indicatorii propuși necesită operaționalizare și validare experimentală.</p>
      <h3 id="nota-de-volatilitate">Notă de volatilitate</h3>
      <p>Documentația operatorilor AI, mecanismele de autentificare, intervalele IP, protocoalele de interacțiune și capabilitățile produselor se pot modifica.</p>
      <p>Afirmațiile tehnice reflectă documentația consultată la 24 noiembrie 2026 și reverificată la 29 noiembrie 2026. Actualizările ulterioare vor fi documentate separat, pentru păstrarea trasabilității cercetării.</p>
      <p><em>Articol publicat de AI Visibility Lab, proiect independent de cercetare aplicată și documentare în AI Visibility, GEO și AEO, fondat și coordonat de Alex Matescu. Ultima verificare factuală și a surselor: 29 noiembrie 2026.</em></p>
`;
