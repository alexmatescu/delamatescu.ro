import type { NewPost } from "@/data/posts";

export const ceBineSeVindeInteligentaArtificialaPost = {
  slug: "ce-bine-se-vinde-inteligenta-artificiala",
  title: "Ce bine se vinde inteligența artificială!",
  subtitle:
    "Cine câștigă atunci când dau click și din entuziasm, și din neîncredere?",
  excerpt:
    "Dacă îmi ieșea automatizarea, probabil că scriam un articol. Nu mi-a ieșit și tot am scris unul. Mă întreb cine câștigă din agitația din jurul inteligenței artificiale și ce rămâne după ce ne obișnuim cu ea.",
  metaDescription:
    "Cum aduce inteligența artificială clickuri și vânzări chiar și când ne dezamăgește? Un eseu despre economia atenției, teama de criză și adopția AI.",
  canonicalPath: "/blog/ce-bine-se-vinde-inteligenta-artificiala",
  // Provizoriu: data primei publicări = ziua commit+push (Europe/Bucharest).
  date: "2026-12-21",
  dateModified: "2026-12-21",
  category: "Tehnologie și societate",
  articleType: "Eseu",
  about: [
    "Monetizarea interesului public pentru inteligența artificială",
    "Ciclul atenției publice",
    "Incertitudinea economică și deciziile de consum",
    "Adopția tehnologiei în activitățile cotidiene",
  ],
  citations: [
    {
      name: "Washington State University, Using the term ‘artificial intelligence’ in product descriptions reduces purchase intentions (2024)",
      url: "https://news.wsu.edu/press-release/2024/07/30/using-the-term-artificial-intelligence-in-product-descriptions-reduces-purchase-intentions/",
    },
    {
      name: "Bursa de Valori București, oferta publică inițială Hidroelectrica (12 iulie 2023)",
      url: "https://www.bvb.ro/press/2023/Comunicat%20de%20presa_H2O_IPO_BVB.pdf",
    },
    {
      name: "Bursa de Valori București, prima ședință de tranzacționare a acțiunilor Hidroelectrica (13 iulie 2023)",
      url: "https://m.bvb.ro/press/2023/Comunicat%20de%20presa_Hidroelectrica%20intra%20in%20indicii%20FTSE%20si%20MSCI_13072023.pdf",
    },
    {
      name: "Anthony Downs, Up and Down with Ecology — The Issue-Attention Cycle (1972)",
      url: "https://nationalaffairs.com/public_interest/detail/up-and-down-with-ecologythe-issue-attention-cycle",
    },
    {
      name: "Olivier Coibion și colaboratorii, The Effect of Macroeconomic Uncertainty on Household Spending, American Economic Review (2024)",
      url: "https://doi.org/10.1257/aer.20221167",
    },
    {
      name: "World Health Organization, WHO COVID-19 Global Risk Assessment, version 9 (2026)",
      url: "https://www.who.int/publications/m/item/covid-19-global-risk-assessment--version-9",
    },
    {
      name: "World Health Organization, WHO COVID-19 Global Risk Assessment, version 10 (2026)",
      url: "https://www.who.int/publications/m/item/covid-19-global-risk-assessment--version-10",
    },
  ],
  mentions: ["Anthony Downs"],
  schemaKeywords: [
    "inteligență artificială",
    "economia atenției",
    "hype AI",
    "intenție de cumpărare",
    "incertitudine economică",
    "automatizare",
  ],
  focusKeyword: "inteligența artificială și economia atenției",
  heroImage: {
    src: "/images/blog/ce-bine-se-vinde-inteligenta-artificiala.webp",
    alt: "Un bărbat privește mulțimea de sub literele luminoase AI, între panouri cu grafice bursiere, vizualizări și aprecieri.",
    width: 1672,
    height: 941,
  },
  ogDescription:
    "Aș fi scris despre automatizare dacă îmi ieșea. N-a ieșit și tot am scris. Cine câștigă din curiozitatea noastră față de AI?",
  author: {
    name: "Alex Matescu",
    slug: "alex-matescu",
    url: "/despre",
  },
  featured: false,
  html: `
<nav class="article-toc" aria-labelledby="cuprins">
  <p id="cuprins" class="article-toc-title">Cuprins</p>
  <ol>
    <li><a href="#ce-se-vinde-de-fapt">Ce se vinde, de fapt?</a></li>
    <li><a href="#televizorul">Televizorul</a></li>
    <li><a href="#cand-se-listeaza-o-companie-la-bursa">Când se listează o companie la bursă</a></li>
    <li><a href="#mai-stam-putin-sa-vedem-ce-se-intampla">Mai stăm puțin, să vedem ce se întâmplă</a></li>
    <li><a href="#ce-s-ar-fi-intamplat-daca-ne-vedeam-de-treaba">Ce s-ar fi întâmplat dacă ne vedeam de treabă?</a></li>
    <li><a href="#a-doua-oara">A doua oară</a></li>
  </ol>
</nav>

<p>Zilele trecute am încercat să automatizez una dintre activitățile pe care le fac periodic în cadrul unui experiment din AI Visibility Lab. După ce am petrecut o bună bucată de vreme explicându-i unui agent AI ce are de făcut, am ajuns la concluzia că, deocamdată, o să o fac tot eu.</p>

<p>Și, bineînțeles, m-am gândit că aș putea să scriu un articol despre asta.</p>

<p>Dacă mi-ar fi ieșit automatizarea, ce crezi că aș fi făcut?</p>

<p>Probabil că aș fi scris un articol despre asta.</p>

<p>Mi s-a părut amuzant că, indiferent de rezultatul pe care l-aș fi obținut folosind inteligența artificială, aveam toate șansele să obțin de pe urma ei câteva vizualizări. Mai mult decât atât, nu sunt foarte convins că varianta în care aș fi reușit să fac ce mi-am propus ar fi fost cea mai citită dintre cele două.</p>

<p>Dacă, în schimb, ți-aș fi povestit cum am făcut câteva căutări pe Google și pe Bing și cum am salvat capturile de ecran cu rezultatele obținute, mă îndoiesc că ai fi avut răbdare să citești până aici.</p>

<p>Cam asta era activitatea.</p>

<h2 id="ce-se-vinde-de-fapt">Ce se vinde, de fapt?</h2>

<p>Am din ce în ce mai des impresia că totul se învârte în jurul inteligenței artificiale. Și, cu toate că mă mai încearcă din când în când o stare de saturație, continui să deschid o bună parte dintre materialele care îmi apar în față pe subiectul acesta.</p>

<p>Pe unele le deschid pentru că mi-ar fi de folos să știu cum a reușit omul respectiv să facă ceea ce spune că a făcut. Pe altele, pentru că sunt aproape convins că n-a făcut ce spune că a făcut și sunt curios să văd până unde merge cu explicația.</p>

<p>Omul are o vizualizare de la mine în ambele situații.</p>

<figure>
  <img src="/images/blog/ce-bine-se-vinde-inteligenta-artificiala-industria-entuziasmului-si-a-fricii.webp" alt="Același prezentator apare entuziasmat și alarmat în două clipuri despre AI. Monedele din ambele clipuri cad în același borcan." width="1672" height="941" loading="lazy" decoding="async" />
</figure>

<p>Dacă, urmărindu-l, mă convinge de utilitatea aplicației pe care o promovează, s-ar putea să plătesc un abonament pentru a o folosi. Dacă îmi explică suficient de bine de ce n-aș avea nevoie de trei dintre aplicațiile pentru care plătesc deja, s-ar putea ca, la un moment dat, să-l plătesc pe el să mă ajute să-mi organizez activitatea.</p>

<p>Se poate foarte bine ca, din banii pe care îi economisesc renunțând la niște servicii de inteligență artificială, să plătesc un consultant în inteligență artificială.</p>

<p>Scriu lucrurile acestea și mă gândesc la cât de comod mi-ar fi să continui să vorbesc despre ce fac alții.</p>

<p>Prin Ichnometria, îmi propun să câștig bani ajutând antreprenorii să înțeleagă în ce împrejurări apar afacerile lor în răspunsurile pe care le oferă sistemele de inteligență artificială. Am tot interesul ca un antreprenor să fie curios dacă, atunci când cineva caută un serviciu de felul celui pe care îl oferă el, afacerea lui se regăsește printre recomandări.</p>

<p>Acum, că tot vorbeam despre ce ne determină să dăm click, mă întreb câți antreprenori ar deschide un articol intitulat „Cum verifici dacă ChatGPT îți recomandă afacerea?” și câți ar deschide unul intitulat „Câți clienți pierzi pentru că ChatGPT nu îți recomandă afacerea?”.</p>

<p>Doar că, dacă îl deschide pe al doilea și mă întreabă „Câți?”, eu ce-i răspund?</p>

<p>În experimentul în care am încercat să automatizez căutările despre care îți povesteam la început, una dintre preocupările mele era să pot arăta, inclusiv peste câteva luni, ce anume mi-a apărut pe ecran în momentul în care am făcut o căutare.</p>

<p>De la a putea arăta că, în anumite condiții, numele unei afaceri a lipsit dintr-o listă de recomandări și până la a putea spune că un om ar fi devenit clientul acelei afaceri dacă ar fi găsit-o în lista respectivă, mai am ceva de lucru.</p>

<p>Cât de tentant trebuie să fie, totuși, să pun al doilea titlu și să scriu articolul pe care l-am promis în primul.</p>

<h2 id="televizorul">Televizorul</h2>

<p>Am dat peste <a href="https://news.wsu.edu/press-release/2024/07/30/using-the-term-artificial-intelligence-in-product-descriptions-reduces-purchase-intentions/" target="_blank" rel="noopener noreferrer">un experiment</a> în care participanții au fost împărțiți în două grupuri și au citit descrierea unui televizor. Singura diferență era că, în una dintre descrieri, apărea și sintagma „inteligență artificială”. Cei care au citit această variantă s-au declarat mai puțin dispuși să cumpere televizorul.</p>

<p>Mi-am imaginat că, înainte de a mă hotărî ce televizor să cumpăr, mă uit pe YouTube la un individ care îmi explică de ce n-are niciun rost să dau bani în plus pe un televizor cu inteligență artificială. Îi dau dreptate și, din linkul pe care mi-l lasă în descriere, îl comand pe cel pe care mi-l recomandă el. Dacă linkul e unul de afiliere, omul încasează și un comision.</p>

<p>Cât de bine s-a vândut inteligența artificială în situația asta?</p>

<p>Depinde pe cine întrebi. Pe cel care a încercat să-mi vândă primul televizor sau pe cel care mi-a explicat de ce să nu-l cumpăr?</p>

<h2 id="cand-se-listeaza-o-companie-la-bursa">Când se listează o companie la bursă</h2>

<p>Încercând să-mi explic isteria din jurul inteligenței artificiale, m-am gândit la interesul care se creează în jurul unor companii înainte de listarea la bursă. Se fac evaluări, se discută cât ar putea să valoreze o acțiune, la ce preț ar fi dispus fiecare să cumpere și cât ar putea să câștige dacă ar vinde chiar în prima zi de tranzacționare.</p>

<p>La listarea Hidroelectrica, în iulie 2023, <a href="https://www.bvb.ro/press/2023/Comunicat%20de%20presa_H2O_IPO_BVB.pdf" target="_blank" rel="noopener noreferrer">prețul de ofertă a fost de 104 lei pe acțiune</a>. În prima zi de tranzacționare, prețul a ajuns până la 115,20 lei, iar <a href="https://m.bvb.ro/press/2023/Comunicat%20de%20presa_Hidroelectrica%20intra%20in%20indicii%20FTSE%20si%20MSCI_13072023.pdf" target="_blank" rel="noopener noreferrer">la închiderea ședinței era de 110 lei</a>.</p>

<p>Prima mea tendință a fost să-mi imaginez un grafic în care, după agitația de la început, lucrurile se mai liniștesc și prețul se stabilizează undeva, urmând să fluctueze în funcție de o mulțime de factori.</p>

<p>Doar că, încercând să fac aceeași reprezentare pentru inteligența artificială, mi-am dat seama că uitasem să stabilesc ce măsor pe verticală.</p>

<p>Cât de mult se vorbește despre ea? Câți oameni o folosesc? Cât sunt dispuși să plătească pentru a o folosi? Cât câștigă de pe urma ei?</p>

<p>Mi se pare foarte posibil ca, în perioada în care eu voi folosi cel mai mult inteligența artificială, să scriu cel mai puțin despre ea.</p>

<p>Și la bursă, după o vreme, s-ar putea ca singurul lucru care s-a stabilizat să fie frecvența cu care deschid eu aplicația să văd cât mai valorează acțiunile pe care le-am cumpărat.</p>

<p>În 1972, Anthony Downs <a href="https://nationalaffairs.com/public_interest/detail/up-and-down-with-ecologythe-issue-attention-cycle" target="_blank" rel="noopener noreferrer">scria despre felul în care un subiect ajunge în centrul atenției publice</a> și iese treptat de acolo, deși problema care a stârnit interesul oamenilor poate să fi rămas în mare parte nerezolvată.</p>

<figure>
  <img src="/images/blog/ce-bine-se-vinde-inteligenta-artificiala-caruselul-atentiei.webp" alt="Mulțimea fotografiază literele AI în lumina reflectoarelor. Pe același carusel se văd un virus, o pușculiță crăpată și un taur bursier." width="1672" height="941" loading="lazy" decoding="async" />
  <figcaption>Faptul că s-au mutat reflectoarele nu înseamnă că a dispărut ceea ce luminau.</figcaption>
</figure>

<p>Pe mine mă mai preocupă ceva. Ce se întâmplă cu problema respectivă în perioada în care suntem cu toții atât de atenți la ea?</p>

<h2 id="mai-stam-putin-sa-vedem-ce-se-intampla">Mai stăm puțin, să vedem ce se întâmplă</h2>

<p>Să presupunem că am de gând să schimb mobila din bucătărie. Am banii, am discutat cu omul care urmează să o facă, mi-a făcut o ofertă și așteaptă să-l sun să vină să ia măsurătorile.</p>

<p>Între timp, tot aud că urmează o criză economică. Citesc că industria în care lucrez va fi afectată și încă nu știe nimeni să-mi spună dacă la noi în companie se vor face disponibilizări.</p>

<p>Parcă mai merge și mobila asta un an.</p>

<p>Dacă se întâmplă să fim mai mulți cei cărora începe să le placă din nou mobila pe care o au în bucătărie, omul care aștepta să-l sun are acum o problemă. Se gândea să mai angajeze pe cineva și, uitându-se la câte comenzi are pentru lunile următoare, se hotărăște să mai stea puțin, să vadă ce se întâmplă.</p>

<p>Mă întreb ce răspuns i-ar da unui angajat de-ai lui dacă acesta l-ar întreba cât de sigur îi este locul de muncă.</p>

<p><strong>La mine în bucătărie nu s-a schimbat nimic. În atelierul lui, da.</strong></p>

<figure>
  <img src="/images/blog/ce-bine-se-vinde-inteligenta-artificiala-efectul-de-domino.webp" alt="Un șir de piese de domino trece pe lângă un portofel, o bucătărie și un atelier și revine la televizorul care anunță criza." width="1672" height="941" loading="lazy" decoding="async" />
</figure>

<p><a href="https://doi.org/10.1257/aer.20221167" target="_blank" rel="noopener noreferrer">Un studiu publicat în <em>American Economic Review</em></a> a urmărit ce se întâmplă cu cheltuielile unor familii atunci când, prin informațiile primite, li se modifică gradul de incertitudine cu privire la evoluția economiei. Chiar și la așteptări comparabile privind creșterea economică, familiile care au devenit mai nesigure au cheltuit mai puțin în lunile următoare.</p>

<p>În ce măsură contribuim, așadar, la apariția sau la adâncirea unei crize economice încercând fiecare dintre noi să ne ferim de consecințele ei?</p>

<p>Dacă mi-am pierdut deja locul de muncă și din banii puși deoparte pentru mobilă îmi plătesc ratele, poate să se oprească mâine toată presa din vorbit despre criză. Eu tot n-o să comand mobila. Mă gândesc însă la perioada aceea în care eu încă am salariul întreg, iar omul din atelier încă are de lucru.</p>

<p>Cât contează, în perioada asta, că se mai răresc știrile despre criză? Cât contează că oamenii aflați la conducerea unora dintre cele mai urmărite companii încep să aibă un discurs liniștitor?</p>

<p>Dacă mâine conducerea companiei în care lucrez anunță că are suficiente comenzi pentru anul următor, s-ar putea să pun mâna pe telefon și să-l chem pe om să-mi măsoare bucătăria. El va putea să-i spună angajatului său că tocmai a mai primit o comandă.</p>

<p>Mie mi-a fost suficient să aud că sunt comenzi. Lui a trebuit să-i fac una.</p>

<p>Și mai e ceva ce n-am de unde să știu ascultând anunțul respectiv. Oare câți dintre clienții companiei în care lucrez au auzit, la rândul lor, ceva care i-a liniștit suficient cât să ne dea de lucru?</p>

<h2 id="ce-s-ar-fi-intamplat-daca-ne-vedeam-de-treaba">Ce s-ar fi întâmplat dacă ne vedeam de treabă?</h2>

<p>Gândindu-mă la felul în care reacționăm când foarte mulți dintre noi suntem preocupați, în același timp, de același lucru, mi-am amintit de primele luni ale anului 2020.</p>

<p>Unul dintre lucrurile pe care le-am înțeles atunci în legătură cu măsurile de prevenție a fost că, în situația în care aș fi avut nevoie de îngrijiri medicale, pentru mine ar fi contat foarte mult câți alți oameni ar fi avut nevoie de aceleași îngrijiri în aceeași zi cu mine.</p>

<p>Și mi-ar fi fost destul de greu să mă consolez cu informația că spitalul în care n-aș fi găsit un loc avea să dispună de suficiente locuri peste trei săptămâni.</p>

<p>Aud și astăzi despre oameni diagnosticați cu COVID-19. Vestea că un cunoscut are COVID îmi stârnește cu totul alte reacții decât mi-ar fi stârnit în martie 2020. Între timp, pe lângă faptul că m-am obișnuit eu cu existența bolii, <a href="https://www.who.int/publications/m/item/covid-19-global-risk-assessment--version-9" target="_blank" rel="noopener noreferrer">s-au schimbat imunitatea populației și felul în care sunt îngrijiți pacienții</a>, iar <a href="https://www.who.int/publications/m/item/covid-19-global-risk-assessment--version-10" target="_blank" rel="noopener noreferrer">virusul continuă să circule</a>.</p>

<p>Aici am dat de o încurcătură în încercarea mea de a găsi un tipar.</p>

<p>În exemplul cu mobila, luând în serios avertismentul că s-ar putea să urmeze o perioadă în care oamenii vor avea mai puțin de lucru, am contribuit la reducerea volumului de lucru al cuiva.</p>

<p>În cazul spitalului, dacă luam în serios avertismentul că s-ar putea să ajungem prea mulți acolo în același timp și îmi limitam contactele cu alți oameni, puteam contribui tocmai la evitarea acelei situații.</p>

<p>În primul caz, dacă omul rămâne fără comenzi, îmi vine foarte ușor să spun că am avut dreptate să fiu precaut. În al doilea, dacă găsesc loc în spital, aș putea la fel de ușor să mă întreb pentru ce ne-am agitat atât.</p>

<p>În ambele situații îmi scapă din vedere că, din momentul în care am aflat ce s-ar putea întâmpla, am început să mă comport altfel.</p>

<h2 id="a-doua-oara">A doua oară</h2>

<p>Revenind la inteligența artificială, mă gândesc că o parte din agitația pe care o observ în jurul meu s-ar putea să facă parte chiar din procesul prin care ajungem să folosim această tehnologie.</p>

<p>Eu, de exemplu, de unde am căpătat convingerea că aș putea să las un agent să facă în locul meu acele căutări pe internet?</p>

<p>Îl mai văzusem făcând lucruri asemănătoare. Pe unele le făcuse chiar pentru mine. Am încercat, am dat de niște limitări și am început să mă uit mai atent la <a href="/blog/cat-ma-costa-sa-economisesc">cât timp îmi ia fiecare dintre activitățile</a> pe care voiam să i le deleg. Pot să fac eu căutările și să-i las lui o bună parte din munca de după, de la organizarea capturilor până la centralizarea rezultatelor.</p>

<p>E foarte posibil ca, în lipsa entuziasmului cu care am urmărit ce le-a ieșit altora, să nu mă fi apucat prea curând să văd ce pot face eu.</p>

<p>Ce nu prea am cum să văd, uitându-mă la o demonstrație de câteva minute, e de câte ori a încercat omul până i-a ieșit. Și, mai ales, de câte ori i-a mai ieșit după ce a oprit înregistrarea.</p>

<p>Dacă mâine reușesc să automatizez întreaga activitate, probabil că o să înregistrez ecranul și o să-ți arăt și ție cum am făcut. O să fiu curios câți oameni s-au uitat la înregistrare, ce părere au și, de ce să nu recunosc, dacă vreunul dintre ei ar avea nevoie de ajutorul meu.</p>

<p>Data următoare când o să am de făcut exact același lucru, mă îndoiesc că o să mai înregistrez ceva.</p>

<p>De altfel, mi-ar plăcea să nu mai fie nevoie nici măcar să stau în fața calculatorului să mă uit cum lucrează.</p>

<p>După atâta timp în care am urmărit ce face inteligența artificială, cred că, pentru a-mi da seama dacă a meritat tot efortul, o să fiu mult mai curios să aflu ce-am făcut eu în timpul ăla.</p>

<p>Poate că eram în bucătărie și țineam de celălalt capăt al ruletei.</p>

<figure>
  <img src="/images/blog/ce-bine-se-vinde-inteligenta-artificiala-celalalt-capat-al-ruletei.webp" alt="Doi bărbați măsoară un blat de bucătărie. Prin ușa deschisă se văd un laptop pornit și un scaun gol." width="1672" height="941" loading="lazy" decoding="async" />
</figure>
`,
} satisfies NewPost;
