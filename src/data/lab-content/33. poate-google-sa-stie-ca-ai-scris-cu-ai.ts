import type { LabArticleMeta } from "@/data/lab-seo";

/**
 * Metadate tehnice ale documentului sursă
 * (src/content/lab/articles/33.poate-google-sa-stie-ca-ai-scris-cu-ai.md).
 * Folosite doar pentru SEO/structured data — nu sunt afișate în conținutul paginii.
 */
export const poateGoogleSaStieMeta: LabArticleMeta = {
  title:
    "Poate Google să știe că ai scris cu AI? Și ce ai promis omului care te plătește?",
  seoTitle: "Poate Google să știe că ai scris cu AI?",
  description:
    "Ce poate dovedi un filigran AI, cum tratează Google articolele generate și ce poate cere un client care plătește pentru analiza sau scrisul tău.",
  canonical:
    "https://delamatescu.ro/lab/articole/poate-google-sa-stie-ca-ai-scris-cu-ai",
  category: "AI Ecosystem",
  articleType: "Analiză",
  datePublished: "2026-12-07T14:08:00+02:00",
  dateModified: "2026-12-07",
  lastReviewed: "2026-12-07",
  image: {
    url: "https://delamatescu.ro/images/lab/poate-google-sa-stie-ca-ai-scris-cu-ai/unde-era-avionul.webp",
    alt: "Pe telefon, un tânăr pare să zboare deasupra norilor. În dreapta, marginea cabinei și suportul metalic al fundalului dezvăluie studioul.",
    name: "Unde era avionul?",
    caption:
      "Unde ai fi spus că se află tânărul dacă vedeai doar ecranul telefonului? Ilustrație editorială generată cu AI.",
    width: 1672,
    height: 941,
  },
  keywords: [
    "conținut generat cu AI",
    "filigran AI",
    "textGrain",
    "C2PA",
    "proveniență digitală",
    "Google Search",
    "Articolul 50 AI Act",
    "transparență editorială",
  ],
  mentions: [{ name: "George Buhnici", url: "https://buhnici.ro" }],
  citations: [
    {
      name: "George Buhnici — Bogații invizibili: flexul e gratis, averea nu (buhnici.ro, 18 noiembrie 2026)",
      url: "https://buhnici.ro/blogs/money/bogatii-invizibili-flex-gratis-avere-followthemoney",
    },
    {
      name: "Bogații pe care nu-i vezi: flexul e gratis, averea nu | #FollowTheMoney",
      url: "https://www.youtube.com/watch?v=jRirMogPmkY",
      type: "VideoObject",
      author: "George Buhnici",
    },
    {
      name: "App Store — larp – fake flex app",
      url: "https://apps.apple.com/gb/app/larp-fake-flex-app/id6779339945",
    },
    {
      name: "Apple Support — Use Apple Reference Image to capture photos and verify they were taken on iPhone 18 Pro or iPhone 18 Pro Max",
      url: "https://support.apple.com/en-ie/128064",
    },
    {
      name: "OpenAI Help Center — Provenance signals in content processed by OpenAI tools",
      url: "https://help.openai.com/en/articles/8912793-provenance-signals-in-content-processed-by-openai-tools",
    },
    {
      name: "OpenAI for Developers — Content provenance",
      url: "https://developers.openai.com/api/docs/guides/content-provenance",
    },
    {
      name: "Regulamentul (UE) 2024/1689 privind inteligența artificială, Articolul 50 (EUR-Lex)",
      url: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32024R1689",
    },
    {
      name: "ANCOM — Obligații de transparență – Articolul 50",
      url: "https://www.ancom.ro/ai/obligatii-de-transparenta-articolul-50/",
    },
    {
      name: "Google Search Central — Google Search's guidance on using generative AI content on your website",
      url: "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content",
    },
    {
      name: "Google Search Central — Spam policies for Google web search",
      url: "https://developers.google.com/search/docs/essentials/spam-policies",
    },
    {
      name: "Si Quan Ong, Ahrefs — AI-Generated Content Does Not Hurt Your Google Rankings (7 iulie 2025)",
      url: "https://ahrefs.com/blog/ai-generated-content-does-not-hurt-your-google-rankings/",
    },
    {
      name: "Gilardi et al. — Quality perceptions and intended engagement in response to AI-generated and AI-assisted news (Scientific Reports, 2026)",
      url: "https://www.nature.com/articles/s41598-026-58743-0",
    },
  ],
  faq: [],
};

export const poateGoogleSaStieHtml = `
      <p><a href="/despre" rel="author">Alex Matescu</a> · Fondator și coordonator <a href="/lab">AI Visibility Lab</a></p>
      <p>Ultima verificare factuală: <time datetime="2026-12-07">7 decembrie 2026</time></p>

      <figure>
        <img src="/images/lab/poate-google-sa-stie-ca-ai-scris-cu-ai/unde-era-avionul.webp" alt="Pe telefon, un tânăr pare să zboare deasupra norilor. În dreapta, marginea cabinei și suportul metalic al fundalului dezvăluie studioul." width="1672" height="941" loading="eager" />
        <figcaption>Unde ai fi spus că se află tânărul dacă vedeai doar ecranul telefonului? <em>Ilustrație editorială generată cu AI.</em></figcaption>
      </figure>

      <nav class="article-toc" aria-labelledby="cuprins">
        <p id="cuprins" class="article-toc-title">Cuprins</p>
        <ol>
          <li><a href="#daca-poza-e-autentica-unde-era-avionul">Dacă poza e autentică, unde era avionul?</a></li>
          <li><a href="#ce-urme-poate-lasa-ai-intr-un-text">Ce urme poate lăsa AI într-un text?</a></li>
          <li><a href="#daca-google-poate-identifica-un-semnal-imi-penalizeaza-articolul">Dacă Google poate identifica un semnal, îmi penalizează articolul?</a></li>
          <li><a href="#din-ce-parte-a-ecranului-ma-uit">Din ce parte a ecranului mă uit?</a></li>
          <li><a href="#ce-a-cumparat-omul-care-m-a-platit">Ce a cumpărat omul care m-a plătit?</a></li>
          <li><a href="#surse-si-metodologie">Surse și metodologie</a>
            <ol>
              <li><a href="#cum-a-fost-scris-acest-articol">Cum a fost scris acest articol</a></li>
              <li><a href="#nota-de-volatilitate">Notă de volatilitate</a></li>
            </ol>
          </li>
        </ol>
      </nav>

      <p>George Buhnici are o poză cu el într-un avion privat, în drum spre Mykonos. Dacă mi-ar fi trecut prin fața ochilor în timp ce derulam pe telefon, probabil m-aș fi întrebat ce caută Buhnici în Mykonos. Că a plecat acolo aș fi luat deja de bun. În materialul lui din seria <em>#FollowTheMoney</em> povestește însă că imaginea a fost făcută din studio. I-au ajuns două selfie-uri și o propoziție scrisă într-un model de imagini. Iar poza, spune el, n-o va posta niciodată.<sup><a href="#fn-1">1</a></sup><sup><a href="#fn-2">2</a></sup></p>
      <p>Există și aplicații în care alegi direct ce viață vrei să apară în poză. În <em>larp</em>, de exemplu, poți să te așezi în cabina unui avion privat sau la o piscină cu vedere spre Burj Khalifa. Poți să-ți pui și un ceas plin de diamante la mână. Mi se pare interesant cât de puțin mai are de făcut cel care postează. Îmi arată încheietura mâinii și hubloul. De unde are bani, cu ce se ocupă și cât de bine îi merge sunt lucruri pe care le pot inventa și singur, în timp ce mă uit la el.<sup><a href="#fn-3">3</a></sup></p>

      <h2 id="daca-poza-e-autentica-unde-era-avionul">Dacă poza e autentică, unde era avionul?</h2>
      <p>Pe iPhone 18 Pro și Pro Max există un mod de fotografiere numit <em>Apple Reference Image</em>. Îl activezi și alegi să fotografiezi în acel mod. Pe lângă poza obișnuită, telefonul păstrează datele originale semnate digital de senzorul camerei principale. Le poți compara cu poza obișnuită ca să vezi dacă aceasta a fost editată sau modificată. Cuvântul care contează aici este „semnate”. Criptarea protejează accesul la date. Semnătura permite verificarea provenienței și a integrității datelor semnate. În UE, deci și în România, modul nu e disponibil în aplicația Camera. Aici imaginile de referință pot fi doar developate și vizualizate.<sup><a href="#fn-4">4</a></sup></p>
      <p>Acum să zicem că tânărul din poză chiar s-a așezat pe scaunul acela și cineva l-a fotografiat. Am verificat captura. Bun. Dar dacă avionul era la sol? Dacă scaunul și hubloul făceau parte dintr-un decor închiriat pentru o oră? Aș avea o fotografie cu proveniență verificabilă și tot aș putea să mă înșel în privința vacanței. Mă întreb dacă nu facem ceva asemănător când vedem un articol, ni se pare că recunoaștem vocea unui model și credem că am aflat, dintr-odată, și cine l-a scris, și cât a muncit, și ce va face Google cu el.</p>

      <h2 id="ce-urme-poate-lasa-ai-intr-un-text">Ce urme poate lăsa AI într-un text?</h2>
      <p>Într-un articol pot exista indicii de natură diferită. Un detector obișnuit citește un pasaj și estimează, după tiparele de limbaj, cât de mult seamănă cu textele generate. Un alt mecanism intervine chiar în timpul scrierii. OpenAI descrie pentru ChatGPT în UE un filigran numit <em>textGrain</em>. Atunci când modelul are mai multe formulări posibile, alegerile lui pot forma, de-a lungul pasajului, un tipar pe care un detector îl poate căuta ulterior. Accesul la detectorul de text se aprobă separat și, deocamdată, OpenAI spune că lucrează cu un grup restrâns de cercetători. Fiind în formulare, semnalul se poate păstra și când copiezi paragraful pe blog. O parafrazare serioasă sau o traducere îl pot face însă nedetectabil. Detectarea are limite și când pasajul e scurt sau lasă puțin loc pentru variație, cum e un răspuns foarte factual.<sup><a href="#fn-5">5</a></sup></p>
      <p>Mai există și semnarea informațiilor despre proveniența unui fișier, prin standardul C2PA. De exemplu, un PDF exportat din ChatGPT poate purta un marcaj care arată că a trecut printr-un instrument OpenAI. Inclusiv un document încărcat și exportat fără să-i fie schimbat conținutul poate primi un asemenea marcaj. OpenAI precizează că semnalul arată doar că instrumentul a procesat fișierul, nu dacă sau cât a generat ori a editat din conținut. Dacă aș spune apoi că AI a scris fiecare pagină, aș adăuga eu la dovadă exact partea care mă interesează.<sup><a href="#fn-6">6</a></sup></p>
      <p>Distincția contează și în România. Articolul 50 din Regulamentul european privind inteligența artificială, aplicabil din 2 august 2026, stabilește obligații diferite pentru furnizorul instrumentului și pentru cel care îl folosește ca să publice. Furnizorii vizați trebuie să facă rezultatele sintetice detectabile și să le marcheze într-un format care poate fi citit de mașină, în limitele fezabilității tehnice și cu excepțiile prevăzute pentru anumite funcții de editare. Pentru cel care publică, obligația relevantă aici privește textul generat sau manipulat cu AI în scopul informării publicului asupra unor chestiuni de interes public. Regulamentul prevede o excepție când textul a trecut prin revizuire umană sau control editorial și o persoană fizică ori juridică își asumă răspunderea editorială pentru publicare. Așadar, simplul fapt că un text apare pe un blog nu rezolvă întrebarea despre obligația de informare. Contează scopul publicării, revizuirea efectivă și cine răspunde pentru rezultat.<sup><a href="#fn-7">7</a></sup><sup><a href="#fn-8">8</a></sup></p>

      <h2 id="daca-google-poate-identifica-un-semnal-imi-penalizeaza-articolul">Dacă Google poate identifica un semnal, îmi penalizează articolul?</h2>
      <p>Ghidul Google pentru conținutul generat cu AI nu interzice folosirea AI. Spune că poate fi utilă la documentare și la structurarea unui conținut original și cere ca rezultatul să respecte regulile de bază ale căutării și politicile privind spamul. Acestea tratează drept abuz producerea la scară a unor pagini al căror scop principal este manipularea clasamentului și care oferă puțină sau nicio valoare cititorului, indiferent cum au fost create. În politica publică nu apare o regulă prin care identificarea unui filigran într-un articol să ducă automat la retrogradarea blogului. Și faptul că un furnizor dispune de un detector pentru propriul marcaj lasă deschisă întrebarea dacă Google îl poate verifica sau îl folosește în clasare.<sup><a href="#fn-9">9</a></sup><sup><a href="#fn-10">10</a></sup></p>
      <p>Într-o analiză publicată de Ahrefs în iulie 2025, pe aproximativ 600.000 de pagini care ajunseseră în primele 20 de rezultate Google, detectorul companiei a clasificat 4,6% dintre ele ca integral generate cu AI. Corelația dintre proporția estimată de text AI și poziția ocupată a fost de 0,011, adică practic zero. E un studiu al unei companii care vinde instrumente SEO, iar clasificarea depinde de propriul ei detector, care poate greși. Dacă tocmai ai publicat primul articol pe site-ul firmei, cifra asta îți spune ceva destul de modest. În top se găsesc și asemenea pagini. Șansele articolului tău de a ajunge acolo rămân necunoscute, fiindcă paginile care au rămas în afara topului lipseau din comparație.<sup><a href="#fn-11">11</a></sup></p>
      <p>Nici cititorul și motorul de căutare nu evaluează același lucru. Într-un experiment cu 599 de participanți din Elveția germanofonă, oamenii au citit fragmente de știri înainte să afle cum fuseseră produse. Au evaluat similar credibilitatea, lizibilitatea și expertiza percepută pentru fragmente scrise de jurnaliști, asistate de AI sau generate integral cu AI. Pentru cine scrie eseuri în română rămâne, totuși, o întrebare pe care studiul nu a măsurat-o. Câți dintre cititori se întorc fiindcă vor să vadă ce mai ai <em>tu</em> de spus?<sup><a href="#fn-12">12</a></sup></p>
      <p>Dacă o agenție îmi arată mâine o scădere în Search Console și îmi spune că Google și-a dat seama că am scris cu AI, aș vrea să văd <a href="/lab/articole/cum-alegi-furnizorul-de-servicii-seo-geo-aeo">ce leagă cele două observații</a>. Ce pagini au pierdut vizibilitate? Pentru ce căutări? Ce s-a întâmplat în același interval cu articolele redactate de oameni? Dacă aș accepta explicația doar fiindcă se potrivește cu graficul, aș face cu traficul cam ce făcusem deja cu vacanța lui Buhnici.</p>
      <figure>
        <img src="/images/lab/poate-google-sa-stie-ca-ai-scris-cu-ai/ce-ai-verificat-de-fapt.webp" alt="Tabel cu trei exemple de dovezi: o captură verificată, un filigran într-un pasaj și o scădere de afișări. Fiecare lasă o întrebare deschisă." width="1800" height="918" loading="lazy" />
        <figcaption>Ce poți susține din ceea ce ai verificat și ce ar mai trebui să afli?</figcaption>
      </figure>
      <details>
        <summary>Textul diagramei „Ce ai verificat, de fapt?”</summary>
        <table>
          <thead><tr><th>Ce ai în față</th><th>Ce poți susține</th><th>Ce rămâne de verificat</th></tr></thead>
          <tbody>
            <tr><td>O fotografie cu proveniență verificată</td><td>Poți verifica originea capturii.</td><td>Avionul era în zbor, la sol sau într-un decor?</td></tr>
            <tr><td>Un filigran detectat într-un pasaj</td><td>Ai un indiciu despre proveniența pasajului examinat.</td><td>Cine a făcut cercetarea și cine a verificat afirmațiile?</td></tr>
            <tr><td>O scădere de afișări în Search Console</td><td>Pagina a avut mai puține afișări în perioada comparată.</td><td>Ce dovadă leagă scăderea de folosirea AI?</td></tr>
          </tbody>
        </table>
      </details>

      <h2 id="din-ce-parte-a-ecranului-ma-uit">Din ce parte a ecranului mă uit?</h2>
      <p>Când deschid ChatGPT ca să lucrez la ceva pentru Ichnometria, îl deschid și cu speranța că mă va ajuta să-mi cresc afacerea. Să zicem că, după o discuție cu un client, am de pus în ordine niște notițe. Am stat de vorbă cu omul, am revenit unde mi s-a părut că am înțeles lucruri diferite, iar acum am de mutat informația din notițe într-o fișă și din fișă într-un e-mail. Mai ales dacă e a cincea oară săptămâna asta când fac același lucru, înțeleg foarte bine tentația de a scurta procesul. Înțeleg ceva mai greu de ce aș socoti ora economisită drept creștere a afacerii, dacă mi-o petrec după aceea încercând încă trei aplicații care promit să-mi economisească timp.</p>
      <p>Cineva care alege să lucreze fără AI poate citi e-mailul și poate spune că și el ar fi putut apăsa un buton. Poate că putea. Dar poate că în e-mail a găsit o promisiune pe care eu nu i-am făcut-o în discuție. Din partea mea de ecran se vede o sarcină repetitivă care îmi consumă timp și nervi. Din partea lui se vede că marți am stabilit ceva, iar miercuri i-am trimis altceva în scris. Mi-ar fi tare comod să pun supărarea lui pe seama faptului că judecă tehnologia. Între timp, omul încă așteaptă să afle ce am convenit.</p>
      <p>Am mai scris despre felul în care judecăm ce face o tehnologie cu noi în <a href="/blog/nu-ne-am-pierdut-memoria-am-uitat-sa-privim-contextul">„Nu ne-am pierdut memoria. Am uitat să privim contextul.”</a> și despre ce mi se întâmplă când încep s-o folosesc în propria muncă în <a href="/blog/ai-schimba-lumea-eu-ce-fac-intre-timp">„AI schimbă lumea. Eu ce fac între timp?”</a>. De data asta mă interesează omul care vede doar rezultatul. Cu atât mai mult dacă m-a și plătit pentru el.</p>

      <h2 id="ce-a-cumparat-omul-care-m-a-platit">Ce a cumpărat omul care m-a plătit?</h2>
      <p>Să zicem că un antreprenor din Sibiu îmi cere să aflu ce răspuns primește cineva care caută cu ajutorul AI un serviciu ca al lui. La sfârșit primește un raport. Îl deschide și citește că firma lui apare mai rar decât cea a unui concurent. Poate că, pe baza a ce am scris eu acolo, luna viitoare își mută o parte din buget. În locul lui, cred că prima mea întrebare ar fi una destul de simplă. „Alex, tu chiar ai făcut căutările astea? Poți să-mi arăți ce ai întrebat și ce ți-a răspuns?”</p>
      <p>Dacă am făcut căutările, am păstrat răspunsurile și am folosit AI ca să le pun într-o formă mai ușor de citit, îi pot arăta omului de unde am plecat. Putem chiar să ne uităm împreună la un răspuns și el să observe ceva ce mie mi-a scăpat. Dacă i-am descris unui model firma și l-am rugat să scrie cum <em>probabil</em> apare ea în căutări, aș putea obține un raport la fel de îngrijit. Numai că în ziua în care clientul îmi cere să-i arăt căutarea, îmi lipsește tocmai lucrul pentru care m-a plătit.</p>
      <figure>
        <img src="/images/lab/poate-google-sa-stie-ca-ai-scris-cu-ai/alex-imi-arati-cautarea.webp" alt="Două trasee pornesc de la cererea clientului. O căutare executată produce răspunsuri datate. O estimare produce ipoteze de verificat." width="1800" height="964" loading="lazy" />
        <figcaption>Ce ar trebui să-i pot arăta clientului depinde de întrebarea pentru care m-a plătit.</figcaption>
      </figure>
      <details>
        <summary>Textul diagramei „Alex, îmi arăți căutarea?”</summary>
        <p>Punctul de plecare: Ce am convenit să afle clientul?</p>
        <ol>
          <li><strong>Ce apare la căutare?</strong> Rulez căutările convenite. Păstrez întrebările, răspunsurile și data fiecărei rulări. Îi arăt clientului ce a apărut și pe ce îmi bazez concluzia.</li>
          <li><strong>Ce merită căutat?</strong> Formulez cu AI ipoteze despre ce ar putea apărea. Notez presupunerile și întrebările prin care le putem testa. Îi arăt clientului ce propun să verificăm și de ce.</li>
        </ol>
      </details>
      <p>Mai rămâne și întrebarea pe care, dacă sunt sincer, mi-ar conveni mai puțin s-o aud. „Bine, Alex, dar dacă ție ți-a luat două ore în loc de opt, eu pentru ce am plătit?” Dacă ne-am înțeles la un tarif pe oră, răspunsul meu ar trebui să încapă pe factură: două ore. Dacă ne-am înțeles la un preț pentru o analiză, pot să termin mai repede și omul să primească tot ce i-am promis. Iar dacă m-a ales fiindcă i-am spus că voi scrie eu personal articolul în care își spune povestea, atunci și felul în care l-am scris face parte din ce a cumpărat. Ar fi cam târziu să-i explic abia la livrare că eu am înțeles altceva prin „scriu eu”.</p>
      <p>Cred că aici am și eu ceva de învățat. Când spun „mă ocup eu”, pentru mine poate fi limpede că voi folosi instrumentele pe care le am la îndemână. Omul din fața mea poate înțelege, la fel de sincer, că tocmai i-am promis câteva ore din atenția mea. Și poate chiar de atenția aia avea nevoie. Mi se pare mai cinstit să lămurim asta cât încă poate alege dacă vrea să lucreze cu mine.</p>
      <p>Un marcaj într-un document i-ar putea spune că la redactare a intervenit AI. Întrebarea „Alex, tu chiar ai făcut căutările astea?” tot mie trebuie să mi-o pună. Iar eu ar trebui să pot deschide căutarea și să i-o arăt.</p>

      <hr />
      <h2 id="surse-si-metodologie">Surse și metodologie</h2>
      <ol class="avl-footnotes">
        <li id="fn-1">George Buhnici — <a href="https://buhnici.ro/blogs/money/bogatii-invizibili-flex-gratis-avere-followthemoney" target="_blank" rel="noopener noreferrer">Bogații invizibili: flexul e gratis, averea nu</a>, buhnici.ro, 18 noiembrie 2026. Susține relatarea despre imaginea din avion (făcută din studio, din două selfie-uri și o propoziție într-un model de imagini) și faptul că autorul nu o va posta.</li>
        <li id="fn-2">George Buhnici — <a href="https://www.youtube.com/watch?v=jRirMogPmkY" target="_blank" rel="noopener noreferrer">Bogații pe care nu-i vezi: flexul e gratis, averea nu | #FollowTheMoney</a>, YouTube. Episodul video al aceluiași material.</li>
        <li id="fn-3">App Store — <a href="https://apps.apple.com/gb/app/larp-fake-flex-app/id6779339945" target="_blank" rel="noopener noreferrer">larp – fake flex app</a>, dezvoltator Esteban Giorgetti. Descrierea aplicației: presetări pentru cabina unui avion privat, o piscină cu vedere spre Burj Khalifa și accesorii cu diamante. Funcțiile premium sunt cu plată.</li>
        <li id="fn-4">Apple Support — <a href="https://support.apple.com/en-ie/128064" target="_blank" rel="noopener noreferrer">Use Apple Reference Image to capture photos and verify they were taken on iPhone 18 Pro or iPhone 18 Pro Max</a>, 18 septembrie 2026. Susține modul de captură, semnarea datelor senzorului camerei principale și indisponibilitatea modului în aplicația Camera în UE.</li>
        <li id="fn-5">OpenAI Help Center — <a href="https://help.openai.com/en/articles/8912793-provenance-signals-in-content-processed-by-openai-tools" target="_blank" rel="noopener noreferrer">Provenance signals in content processed by OpenAI tools</a>. Susține filigranul textGrain pentru textul ChatGPT din UE, rezistența la copiere, limitele la text scurt, factual, parafrazat sau tradus și accesul aprobat separat la detector.</li>
        <li id="fn-6">OpenAI for Developers — <a href="https://developers.openai.com/api/docs/guides/content-provenance" target="_blank" rel="noopener noreferrer">Content provenance</a>. Susține marcajul C2PA al PDF-urilor exportate, inclusiv al celor încărcate și descărcate fără modificări, și precizarea că semnalul nu arată dacă sau cât a generat instrumentul.</li>
        <li id="fn-7">EUR-Lex — <a href="https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32024R1689" target="_blank" rel="noopener noreferrer">Regulamentul (UE) 2024/1689 privind inteligența artificială</a>, Articolul 50 alineatele (2) și (4). Textul articolului a fost verificat pe o copie publică a textului oficial.</li>
        <li id="fn-8">ANCOM — <a href="https://www.ancom.ro/ai/obligatii-de-transparenta-articolul-50/" target="_blank" rel="noopener noreferrer">Obligații de transparență – Articolul 50</a>. Explicația autorității române privind obligațiile de marcare și etichetare și aplicabilitatea lor din 2 august 2026.</li>
        <li id="fn-9">Google Search Central — <a href="https://developers.google.com/search/docs/fundamentals/using-gen-ai-content" target="_blank" rel="noopener noreferrer">Google Search's guidance on using generative AI content on your website</a>.</li>
        <li id="fn-10">Google Search Central — <a href="https://developers.google.com/search/docs/essentials/spam-policies" target="_blank" rel="noopener noreferrer">Spam policies for Google web search</a>, secțiunea „Scaled content abuse”. Pagina nu menționează filigranele AI.</li>
        <li id="fn-11">Si Quan Ong, Ahrefs — <a href="https://ahrefs.com/blog/ai-generated-content-does-not-hurt-your-google-rankings/" target="_blank" rel="noopener noreferrer">AI-Generated Content Does Not Hurt Your Google Rankings</a>, 7 iulie 2025. Studiu comercial: 100.000 de cuvinte-cheie, primele 20 de URL-uri pentru fiecare, clasificate cu detectorul Ahrefs; fără comparație cu paginile din afara topului. Relatat de <a href="https://www.searchenginejournal.com/ahrefs-study-finds-no-evidence-google-penalizes-ai-content/550656/" target="_blank" rel="noopener noreferrer">Search Engine Journal</a>, 8 iulie 2025.</li>
        <li id="fn-12">Gilardi et al. — <a href="https://www.nature.com/articles/s41598-026-58743-0" target="_blank" rel="noopener noreferrer">Quality perceptions and intended engagement in response to AI-generated and AI-assisted news</a>, Scientific Reports, 2026. Experiment cu 599 de participanți din Elveția germanofonă; publicat inițial ca preprint pe arXiv (2409.03500).</li>
      </ol>
      <h3 id="cum-a-fost-scris-acest-articol">Cum a fost scris acest articol</h3>
      <p>Ideea, exemplele, perspectiva și feedbackul îi aparțin lui Alex Matescu. Redactarea draftului a fost asistată de ChatGPT. Verificarea surselor și integrarea în site au fost făcute cu Claude Code, iar corecturile rezultate din verificare se regăsesc în text. Coperta este o ilustrație generată cu AI. Textul final a fost revizuit și aprobat pentru publicare de autor.</p>
      <h3 id="nota-de-volatilitate">Notă de volatilitate</h3>
      <p>Documentația OpenAI și Apple, politicile Google și modul de aplicare a Articolului 50 se pot schimba. Afirmațiile reflectă sursele consultate la 7 decembrie 2026.</p>
      <p><em>Articol publicat de AI Visibility Lab, proiect independent de cercetare aplicată și documentare în AI Visibility, GEO și AEO, fondat și coordonat de Alex Matescu. Ultima verificare factuală și a surselor: 7 decembrie 2026.</em></p>
`;
