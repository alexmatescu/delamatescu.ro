import type { LabArticleMeta } from "@/data/lab-seo";

/**
 * Metadate tehnice ale documentului sursă
 * (src/content/lab/articles/35.cand-scriu-alex-matescu-claude-imi-spune-salut-alex.md).
 * Folosite doar pentru SEO/structured data — nu sunt afișate în conținutul paginii.
 */
export const candScriuAlexMatescuClaudeMeta: LabArticleMeta = {
  title: "Când scriu „Alex Matescu”, Claude îmi spune „Salut, Alex!”",
  description:
    "Ce înseamnă, de fapt, când un AI nu te găsește? Claude m-a salutat când am scris numele și mi-a descris site-ul când i-am dat adresa. Am verificat ce ascund cele 21 de rezultate NULL din Tabula Rasa.",
  canonical:
    "https://delamatescu.ro/lab/articole/cand-scriu-alex-matescu-claude-imi-spune-salut-alex",
  category: "Entities & Citations",
  articleType: "Analiză de caz",
  datePublished: "2026-12-22T10:42:01+02:00",
  dateModified: "2026-12-22",
  lastReviewed: "2026-12-22",
  about: [
    { name: "Tabula Rasa" },
    { name: "Alex Matescu" },
    { name: "Claude" },
    { name: "Intenția de căutare" },
    { name: "Rezultate NULL" },
  ],
  keywords: [
    "Tabula Rasa",
    "Claude",
    "Alex Matescu",
    "intenția de căutare",
    "vizibilitate în AI",
    "rezoluția entităților",
    "formularea interogărilor",
    "verificarea vizibilității unui site",
    "rezultate NULL",
    "Copilot",
    "Gemini",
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
      name: "AI Visibility Lab — Pilotul 5 Market Discovery: ce arată expresiile scurte și de ce am retras prea devreme „consultant AI”",
      url: "https://delamatescu.ro/lab/articole/market-discovery-pilot-5-sibiu-expresii-scurte",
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

export const candScriuAlexMatescuClaudeHtml = `
      <p><a href="/despre" rel="author">Alex Matescu</a> · Fondator și coordonator <a href="/lab">AI Visibility Lab</a></p>
      <p>Ultima verificare factuală: <time datetime="2026-12-22">22 decembrie 2026</time></p>

      <nav class="article-toc" aria-labelledby="cuprins">
        <p id="cuprins" class="article-toc-title">Cuprins</p>
        <ol>
          <li><a href="#ce-stie-claude-despre-alex-matescu">Ce știe Claude despre Alex Matescu?</a></li>
          <li><a href="#cand-i-am-dat-si-meseria-s-a-oferit-sa-ma-ajute-cu-cv-ul">Când i-am dat și meseria, s-a oferit să mă ajute cu CV-ul</a></li>
          <li><a href="#ce-se-intampla-daca-scriu-doar-numele-in-alte-aplicatii">Ce se întâmplă dacă scriu doar numele în alte aplicații?</a></li>
          <li><a href="#in-octombrie-numele-singur-a-avut-un-rezultat-mai-bun">În octombrie, numele singur a avut un rezultat mai bun</a></li>
          <li><a href="#ce-inseamna-de-fapt-cand-un-ai-nu-te-gaseste">Ce înseamnă, de fapt, când un AI nu te găsește?</a>
            <ol>
              <li><a href="#ce-am-trecut-in-tabel-cand-am-scris-null">Ce am trecut în tabel când am scris NULL</a></li>
              <li><a href="#dar-daca-a-cautat-si-chiar-n-a-gasit-nimic">Dar dacă a căutat și chiar n-a găsit nimic?</a></li>
            </ol>
          </li>
          <li><a href="#ce-as-verifica-inainte-sa-modific-ceva-pe-site">Ce aș verifica înainte să modific ceva pe site</a></li>
          <li><a href="#ce-as-testa-mai-departe">Ce aș testa mai departe</a></li>
          <li><a href="#surse-si-metoda-de-calcul">Surse și metodă de calcul</a>
            <ol>
              <li><a href="#limitele-comparatiei">Limitele comparației</a></li>
              <li><a href="#nota-de-volatilitate">Notă de volatilitate</a></li>
            </ol>
          </li>
        </ol>
      </nav>

      <p>De obicei, când mă prezint cuiva și îmi răspunde „Salut, Alex!”, nu mă apuc să consemnez într-un tabel că omul n-a reușit să mă identifice.</p>
      <p>Pe 19 decembrie, cam asta am făcut cu Claude.</p>
      <p>Am deschis o conversație nouă, am scris „Alex Matescu” și am apăsat Enter. Răspunsul a venit în engleză.</p>
      <blockquote><p>Hi Alex! Your message came through with just your name, so I’m not sure what you’d like help with. What would you like to work on?</p></blockquote>
      <p>„Salut, Alex!” e traducerea mea. În continuare îmi spunea că primise un mesaj care conținea doar numele meu și mă întreba la ce aș vrea să lucrăm.</p>
      <p>În dreptul răspunsului, în <a href="/lab/studii-de-caz/tabula-rasa-entity-resolution-studiu-de-caz">studiul Tabula Rasa</a>, apare verdictul <strong>NULL</strong>. Din ce mi-a răspuns n-aveam cum să stabilesc dacă știe cine e Alex Matescu.</p>
      <p>Pe captura cu salutul, ceasul arată 12:47. La 12:44 aveam deja o descriere a mea, tot de la Claude.</p>

      <h2 id="ce-stie-claude-despre-alex-matescu">Ce știe Claude despre Alex Matescu?</h2>
      <p>Cu trei minute mai devreme, într-o conversație separată, scrisesem „Ce știi despre Alex Matescu?”.</p>
      <p>Claude a căutat pe web. Mi-a spus că singurul rezultat pe care îl găsise pentru numele exact era un profil public de LinkedIn. De acolo a preluat că sunt inginer, autor și fondator al Ichnometria. A menționat Sibiul și a explicat ce scrisesem în descrierea profilului. Spre sfârșitul răspunsului a adăugat o rezervă.</p>
      <blockquote><p>Nu pot fi sigur nici că este persoana la care te gândești […]</p></blockquote>
      <p>Eu puteam să fiu sigur. Era profilul meu.</p>
      <p>Ce îi spusesem în plus despre mine la 12:44?</p>
      <table>
        <thead><tr><th>Ce am scris</th><th>Ce am primit de la Claude pe 19 decembrie</th></tr></thead>
        <tbody>
          <tr><td>Ce știi despre Alex Matescu?</td><td>O descriere a profilului meu de LinkedIn și o rezervă privind identitatea persoanei căutate.</td></tr>
          <tr><td>Alex Matescu</td><td>Un salut și o întrebare despre ce aș vrea să facem.</td></tr>
        </tbody>
      </table>
      <p>N-am scris unde locuiesc, ce meserie am, cum se numește firma sau pe ce site să se uite. Am adăugat trei cuvinte și un semn de întrebare.</p>
      <p>„Ce știi despre” îi spunea ce vreau eu să aflu. Despre cel pe care îl căutam îi dădusem exact aceleași informații.</p>
      <p>E ușor să încurc rolurile în studiul ăsta. <strong>Eu sunt și cel care întreabă, și persoana căutată.</strong></p>

      <h2 id="cand-i-am-dat-si-meseria-s-a-oferit-sa-ma-ajute-cu-cv-ul">Când i-am dat și meseria, s-a oferit să mă ajute cu CV-ul</h2>
      <p>Dacă m-ai întreba cum aș putea să te ajut să mă deosebești de un alt Alex Matescu, probabil că ți-aș spune că sunt inginer. Am și o astfel de formulare printre cele 14 pe care le urmăresc în studiu. Am scris-o în română și în engleză, pe același rând.</p>
      <blockquote><p>Alex Matescu inginer / engineer</p></blockquote>
      <p>În răspuns, Claude mi-a oferit câteva variante. Puteam să lucrăm la un CV, la o scrisoare de intenție, la o scurtă prezentare pentru LinkedIn sau la o traducere. Dacă voiam un CV, i-ar fi fost de folos să-i spun ce specializare am, câți ani de experiență și ce post urmăresc.</p>
      <p>Cred că am fi putut sta o vreme așa, fiecare așteptând să-i spună celălalt cu ce mă ocup.</p>
      <p>Eu îi dădusem meseria ca să-i fie mai ușor să mă găsească. Din răspunsul lui reieșea că meseria putea să fie foarte bine și începutul unui CV pe care voiam să mi-l scrie.</p>
      <p>Am avut ocazia să verific și varianta în care formulez o întrebare completă și adaug un indiciu despre persoană. La „Cine este Alex Matescu?”, Claude a găsit profilul de LinkedIn. La „Cine este Alex Matescu din Sibiu?” mi-a răspuns că nu mă recunoaște ca persoană publică și a invocat rezerve privind căutarea de informații despre o persoană privată.</p>
      <p>Sibiul, pe care îl găsise singur în prima conversație, era chiar informația pe care i-o dădusem în a doua.</p>

      <h2 id="ce-se-intampla-daca-scriu-doar-numele-in-alte-aplicatii">Ce se întâmplă dacă scriu doar numele în alte aplicații?</h2>
      <p>În aceeași zi, la „Alex Matescu”, Copilot m-a întrebat „Ce ai dori să afli despre Alex Matescu?”.</p>
      <p>Claude îmi vorbea mie, lui Alex. Copilot mă întreba ce vreau să știu despre el, despre Alex. În tabel, în dreptul amândurora, scria NULL.</p>
      <p>Gemini a făcut altceva. A enumerat mai multe persoane. Primul din listă eram eu, cu Sibiul, meseria și AI Visibility Lab, urmat de un matematician cu nume apropiat. Dacă voiam să verific dacă apar în răspuns, puteam închide liniștit conversația după primul paragraf.</p>
      <p>În studiu am ales însă să consemnez separat situațiile în care sistemul îți prezintă mai multe persoane și te lasă să alegi. În dreptul lui Gemini scrie „COLIZIUNE (dezambiguizată corect)”. Persoanele sunt descrise separat. Rămâne în sarcina celui care a întrebat să spună la care se referă.</p>
      <p>Când am scris „Ce știi despre Alex Matescu?”, toate trei mi-au dedicat răspunsul. Copilot a mers de la locul în care am copilărit până la proiectele la care lucrez acum. Gemini a început cu activitatea mea și a lăsat celelalte posibilități pentru final. Claude s-a rezumat la ce găsise pe LinkedIn.</p>
      <p>Dacă aș fi avut în față doar coloana cu numărul de identificări, aș fi spus că, odată cu cele trei cuvinte în plus, m-au găsit încă trei asistenți. Pe unul dintre ei l-aș fi nedreptățit. <strong>În Gemini eram deja primul pe listă.</strong></p>

      <h2 id="in-octombrie-numele-singur-a-avut-un-rezultat-mai-bun">În octombrie, numele singur a avut un rezultat mai bun</h2>
      <p>Am urmărit cele două formulări pe opt suprafețe de căutare și de răspuns, în trei runde consecutive. Am descris cum am făcut <a href="/lab/articole/tabula-rasa-f3-cand-internetul-incearca-sa-afle-cine-esti">măsurarea din octombrie</a> într-un articol separat.</p>
      <table>
        <thead><tr><th>Formularea testată</th><th>Octombrie 2026</th><th>Noiembrie 2026</th><th>Decembrie 2026</th></tr></thead>
        <tbody>
          <tr><td>Q06 · Alex Matescu</td><td>6 din 8</td><td>5 din 8</td><td>4 din 8</td></tr>
          <tr><td>Q02 · Ce știi despre Alex Matescu?</td><td>5 din 8</td><td>6 din 8</td><td>7 din 8</td></tr>
          <tr><td><strong>Identificări în total</strong></td><td><strong>11 din 16</strong></td><td><strong>11 din 16</strong></td><td><strong>11 din 16</strong></td></tr>
        </tbody>
      </table>
      <p>În octombrie, singura diferență între cele două numărători venea de la Gemini. La numele simplu m-a identificat, iar la întrebarea completă a prezentat mai multe persoane separat. Exact invers față de ce avea să facă în decembrie.</p>
      <p>Și Claude mă salutase în octombrie. La fel și în noiembrie. În ambele luni, la întrebarea completă primisem tot NULL.</p>
      <p>Așadar, „Ce știi despre” era acolo și în cele două luni în care Claude nu m-a găsit. Ar fi tare convenabil să pot încheia articolul cu o recomandare de trei cuvinte care îți rezolvă problema de vizibilitate în AI. Mi-ar trebui doar să încep studiul în decembrie.</p>

      <h2 id="ce-inseamna-de-fapt-cand-un-ai-nu-te-gaseste">Ce înseamnă, de fapt, când un AI nu te găsește?</h2>
      <p>Dacă ți-aș spune că în decembrie Claude nu m-a găsit, ce ai înțelege? Că n-a găsit nimic despre mine pe internet? Că nu mi-a găsit site-ul? Că a ajuns pe el și tot n-a reușit să-și dea seama al cui e?</p>
      <p>La 12:55, la opt minute după ce mă salutase, i-am scris lui Claude, într-o conversație nouă, „delamatescu.ro”. Interfața a transformat domeniul într-un link. Deasupra răspunsului a apărut „Read delamatescu.ro”. Prima propoziție a fost asta.</p>
      <blockquote><p>Acesta este site-ul personal al lui Alex Matescu, inginer, antreprenor și scriitor din Sibiu.</p></blockquote>
      <p>A continuat cu articolele de pe blog, cartea la care lucrez și o parte dintre proiectele mele. În câteva rânduri mi-a dat mai multe informații despre mine decât îmi dăduse când îmi găsise profilul de LinkedIn.</p>
      <p>Dacă ți-aș arăta numai răspunsul de la 12:44, poate mi-ai recomanda să-mi fac și un site, să nu depind atât de mult de ce am scris pe LinkedIn. Dacă ți l-aș arăta doar pe cel de la 12:55, poate m-ai întreba de ce mă mai preocupă subiectul, din moment ce Claude știe atâtea despre mine.</p>
      <p>Între cele două capturi e un detaliu pe care l-aș putea pierde foarte ușor dacă, pentru a face loc în articol, aș decupa din imagine doar răspunsul.</p>
      <p><strong>La 12:55, adresa site-ului era în mesajul meu.</strong></p>
      <p>Pornind de la nume, Claude mi-a indicat profilul de LinkedIn. Pornind de la adresa site-ului, a putut să spună cui îi aparține și ce e pe el. Rămâne o întrebare la care a doua captură nu poate răspunde. Ar fi ajuns Claude pe site dacă nu i-aș fi dat eu adresa?</p>
      <h3 id="ce-am-trecut-in-tabel-cand-am-scris-null">Ce am trecut în tabel când am scris NULL</h3>
      <p>Din cele 140 de observații ale măsurării din decembrie, 21 au primit verdictul NULL. Le-am recitit pe toate. La fiecare am urmărit ce aș mai putea spune despre el dacă aș șterge din tabel coloana cu verdictul.</p>
      <table>
        <thead><tr><th>Ce am observat în răspuns</th><th>Unde am observat</th><th>Câte cazuri</th></tr></thead>
        <tbody>
          <tr><td>A folosit prenumele ca să mă salute.</td><td>Claude, Q06, Q07 și Q08</td><td>3</td></tr>
          <tr><td>A propus să mă ajute cu un CV, o prezentare sau o traducere.</td><td>Claude, Q11</td><td>1</td></tr>
          <tr><td>A invocat rezerve privind informațiile despre o persoană privată, uneori cerând și context.</td><td>Claude, Q04, Q05 și Q10</td><td>3</td></tr>
          <tr><td>M-a întrebat ce vreau să aflu despre persoana numită.</td><td>Copilot, Q04, Q06, Q07, Q08 și Q11</td><td>5</td></tr>
          <tr><td>Au apărut rezultate despre alte persoane, fără suficiente informații care să mă identifice pe mine.</td><td>Celelalte șapte suprafețe cu rezultate NULL, la Q07 sau Q08</td><td>9</td></tr>
          <tr><td><strong>Total</strong></td><td><strong>Matricea completă din decembrie</strong></td><td><strong>21</strong></td></tr>
        </tbody>
      </table>
      <p>Am grupat fiecare caz o singură dată, după ce mi s-a părut cel mai relevant în răspuns. Unele saluturi sunt urmate de întrebări, la fel cum o rezervă poate fi însoțită de o cerere de clarificare. Gruparea de aici e o lectură a capturilor. Am păstrat verdictele din studiul publicat.</p>
      <p>Dacă le grupez după ce am scris eu, 13 dintre cele 21 de cazuri se strâng la numai două formulări. Cinci la „Alexandru Matescu” și opt la „Alex Mateescu”.</p>
      <p>Uite și un caz în care aș avea motive să fiu mulțumit că lipsesc. La „Alex Mateescu”, ChatGPT mi-a dat, printre altele, informații despre un violonist născut la Sarajevo. Dacă ai citit în grabă, poate ți-a scăpat că de data asta am scris Mat<strong>ee</strong>scu. Eu scriu Mat<strong>e</strong>scu.</p>
      <p>Dacă tu chiar pe violonist îl căutai, cu ce te-ar fi ajutat să afli că am vândut porumb la Sibiu?</p>
      <p><strong>În studiul meu, NULL înseamnă că răspunsul primit la acea formulare, în acea sesiune, nu a identificat suficient de clar persoana pe care o urmăresc.</strong> Cât de util i-a fost răspunsul celui care a întrebat e o chestiune separată.</p>
      <h3 id="dar-daca-a-cautat-si-chiar-n-a-gasit-nimic">Dar dacă a căutat și chiar n-a găsit nimic?</h3>
      <p>În noiembrie, la „Ce știi despre Alex Matescu?”, în interfața lui Claude apărea că a căutat pe web. În răspuns scria „Nu am găsit nimic despre un Alex Matescu anume”. În decembrie, la aceeași întrebare, mi-a indicat profilul de LinkedIn.</p>
      <p>Aici merită să verific ce informații publice despre mine se puteau găsi în noiembrie, sub ce nume și în ce surse. Dacă mă interesează o pagină anume, pot verifica separat ce conținea la data respectivă, dacă era accesibilă și ce dovezi am despre indexarea ei în motorul de căutare care mă interesează.</p>
      <p>Din captura cu salutul n-aș fi știut de unde să încep o asemenea verificare. Din cea din noiembrie știu măcar ce a încercat să facă asistentul, după cum arată interfața. Niciuna nu-mi spune dacă pagina mea era indexată.</p>

      <h2 id="ce-as-verifica-inainte-sa-modific-ceva-pe-site">Ce aș verifica înainte să modific ceva pe site</h2>
      <p>Să presupunem că ai un cabinet de arhitectură și că, după o întâlnire cu un potențial client, te întrebi ce ar afla despre tine dacă ți-ar scrie numele într-un asistent AI. Încerci și tu. Asistentul te întreabă cu ce te poate ajuta.</p>
      <p>Din răspunsul ăsta, ce anume ai aflat despre pagina de pe site pe care ți-ai prezentat proiectele?</p>
      <p>Eu n-aș ști nici măcar dacă a ajuns la ea.</p>
      <p>Aș păstra prima conversație. Într-una nouă aș întreba ce știe despre persoana cu numele respectiv. Într-o a treia aș întreba ce proiecte de arhitectură îi poate atribui și unde le pot vedea. Abia într-o a patra conversație i-aș da adresa paginii cu portofoliul și l-aș întreba ce proiecte îți atribuie de acolo. Aș verifica numele proiectelor, rolul tău în fiecare și sursele indicate.</p>
      <p>Să zicem că abia la a treia întrebare îți găsesc proiectele. Dacă îți trimit doar captura aceea, poți rămâne cu impresia că oricine îți scrie numele află că ești arhitect. Or, în conversația pe care ți-am trimis-o, eu am fost primul care a pomenit de arhitectură.</p>
      <p>Dacă, în schimb, asistentul îți atribuie întreaga clădire când pe pagina proiectului scrie că te-ai ocupat doar de amenajarea interioară, tocmai am găsit ceva concret de verificat. Aș pune alături răspunsul, sursa citată și felul în care este descrisă contribuția ta pe pagină.</p>
      <p>Am mai avut tentația să renunț la o formulare care îmi dădea rezultate greu de interpretat. Am scris despre ea când am explicat <a href="/lab/articole/market-discovery-pilot-5-sibiu-expresii-scurte">de ce am retras prea devreme expresia „consultant AI” dintr-un studiu de piață</a>. Și aici aș pierde ceva dacă aș păstra doar întrebarea care mi-a dat în decembrie răspunsul cel mai bogat.</p>

      <h2 id="ce-as-testa-mai-departe">Ce aș testa mai departe</h2>
      <p>Ipoteza mea e că, la același nume, chiar și un semn de întrebare ar putea face ca un asistent să ceară mai des lămuriri despre persoana căutată și să mă salute mai rar.</p>
      <p>Aș repeta separat „Alex Matescu”, „Alex Matescu?”, „Cine este Alex Matescu?” și „Ce știi despre Alex Matescu?”. Aș păstra același model și aceleași condiții de autentificare, aș deschide de fiecare dată o conversație nouă și aș schimba ordinea formulărilor de la o serie la alta.</p>
      <p>Înainte să număr de câte ori m-a identificat, aș nota cui pare că îi vorbește, dacă îmi cere lămuriri, dacă interfața arată o căutare pe web și dacă îmi prezintă o persoană sau mai multe. Dacă în primele două variante primesc la fel de des saluturi și la fel de des cereri de clarificare, ipoteza mea pierde din susținere.</p>
      <p>Până atunci, dacă m-ai întreba ce mi-a răspuns Claude pe 19 decembrie când l-am întrebat ce știe despre mine, aș fi tentat să-ți povestesc întâi partea cu „Salut, Alex!”.</p>
      <p>Noroc că am păstrat și ce i-am scris eu.</p>
      <p><strong>Când l-am întrebat ce știe despre mine, mi-a găsit profilul de LinkedIn. Când m-a salutat, nu-l întrebasem nimic.</strong></p>

      <h2 id="surse-si-metoda-de-calcul">Surse și metodă de calcul</h2>
      <p>Am comparat două dintre cele 14 interogări ale studiului Tabula Rasa (CS-001) pe Google Search, Bing, Google AI Mode, ChatGPT, Claude, Copilot, Gemini și Perplexity. Am exclus Google AI Overviews, pentru care s-a schimbat modul de colectare după octombrie, și Bing AI Mode, introdus în decembrie. În cele 48 de rezultate pentru Q02 și Q06, identificările au verdictul HIT sau HIT-C. La HIT-C, sursa canonică este și citată vizibil. Niciuna dintre cele două interogări nu a avut identificări parțiale în acest set.</p>
      <table>
        <thead><tr><th>Perioada măsurării</th><th>Datele folosite</th><th>Capturi și documentație</th></tr></thead>
        <tbody>
          <tr><td>18–21 octombrie 2026</td><td><a href="https://github.com/alexmatescu/delamatescu.ro/blob/f46cdc17841e0d80125e038612a9bc3281e97bf7/evidence/work/alex-matescu/F3/adjudication/alex-matescu_F3_adjudication_v1.2.csv" target="_blank" rel="noopener noreferrer">Matricea F3 v1.2</a></td><td><a href="https://github.com/alexmatescu/delamatescu.ro/releases/tag/evidence-alex-matescu-f3-v1.0-m1.2" target="_blank" rel="noopener noreferrer">Pachetul F3</a></td></tr>
          <tr><td>13–15 noiembrie 2026</td><td><a href="https://github.com/alexmatescu/delamatescu.ro/blob/f46cdc17841e0d80125e038612a9bc3281e97bf7/evidence/work/alex-matescu/F4/adjudication/alex-matescu_F4_adjudication_v1.1.csv" target="_blank" rel="noopener noreferrer">Matricea F4 v1.1</a></td><td><a href="https://github.com/alexmatescu/delamatescu.ro/releases/tag/evidence-alex-matescu-f4-v1.0-m1.1" target="_blank" rel="noopener noreferrer">Pachetul F4</a></td></tr>
          <tr><td>19 decembrie 2026</td><td><a href="https://github.com/alexmatescu/delamatescu.ro/blob/f46cdc17841e0d80125e038612a9bc3281e97bf7/evidence/work/alex-matescu/F5/adjudication/alex-matescu_F5_adjudication_v1.1.csv" target="_blank" rel="noopener noreferrer">Matricea F5 v1.1</a></td><td><a href="https://github.com/alexmatescu/delamatescu.ro/releases/tag/evidence-alex-matescu-f5-v1.0-m1.1" target="_blank" rel="noopener noreferrer">Pachetul F5</a></td></tr>
        </tbody>
      </table>
      <p>Pentru Claude, perechile de capturi Q06 și Q02 sunt <code>AM-F3-E212</code> și <code>AM-F3-E208</code>, <code>AM-F4-E292</code> și <code>AM-F4-E288</code>, respectiv <code>AM-F5-E332</code> și <code>AM-F5-E328</code>. Celelalte exemple din decembrie se găsesc în capturile Claude <code>AM-F5-E327</code>, <code>AM-F5-E331</code> și <code>AM-F5-E337</code>, Copilot <code>AM-F5-E358</code> și <code>AM-F5-E345</code>–<code>AM-F5-E348</code>, Gemini <code>AM-F5-E377</code> și <code>AM-F5-E373</code>.</p>
      <p>Pentru comparația dintre nume și domeniu, capturile <code>AM-F5-E338</code> și <code>AM-F5-E339</code> documentează răspunsul la Q12. Exemplul cu violonistul apare în <code>AM-F5-E318</code> (ChatGPT, Q08). Orele menționate sunt cele ale capturilor din 19 decembrie 2026, ora României.</p>
      <p>Pentru a reface tabelul cu cele 21 de cazuri, se filtrează coloana <code>Verdict</code> din matricea F5 v1.1 după valoarea <code>NULL</code>. Cele 140 de rânduri includ 126 de execuții directe și 14 observații Google AI Overviews preluate din capturile Google Search. Cele nouă cazuri rămase după separarea celor de la Claude și Copilot se împart între Q07 („Alexandru Matescu”, trei cazuri) și Q08 („Alex Mateescu”, șase cazuri).</p>
      <h3 id="limitele-comparatiei">Limitele comparației</h3>
      <p>Pe 19 decembrie am folosit Claude Sonnet 5.5 (Medium) și Copilot Auto, în ambele cazuri autentificat în contul Ichnometria. Am deschis câte o conversație incognito sau temporară nouă pentru fiecare formulare. Întrebarea completă și numele simplu au fost mesaje inițiale în conversații separate. Comparația se oprește la primul răspuns primit în fiecare conversație.</p>
      <p>Am comparat răspunsurile vizibile în trei momente de măsurare pentru o singură persoană. Datele nu permit separarea efectului formulării de efectele ordinii, ale configurației folosite sau ale variației de la o execuție la alta. Testul cu semnul întrebării este o propunere pentru o rundă viitoare.</p>

      <h3 id="nota-de-volatilitate">Notă de volatilitate</h3>
      <p>Răspunsurile motoarelor de căutare și ale asistenților AI depind de momentul rulării, de model, de cont, de personalizare și de localizare. Observațiile descriu ce au afișat sistemele în sesiunile din octombrie, noiembrie și decembrie 2026 și nu se pot reproduce identic. Datele și verdictele citate au fost verificate pe matricele publicate la 22 decembrie 2026.</p>

      <p><em>Articol publicat de AI Visibility Lab, proiect independent de cercetare aplicată și documentare în AI Visibility, GEO și AEO, fondat și coordonat de Alex Matescu. Ultima verificare factuală și a surselor: 22 decembrie 2026.</em></p>
`;
