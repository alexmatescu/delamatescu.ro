import type { NewPost } from "@/data/posts";

export const vremOAltaLumePost = {
  // --- Identitate & conținut ---
  slug: "vrem-o-alta-lume-ce-parte-din-ea-suntem-dispusi-sa-construim",
  title: "Vrem o altă lume. Ce parte din ea suntem dispuși să construim?",
  subtitle:
    "Despre libertate, mitul ideii originale, succesul pe care îl admirăm și responsabilitățile prin care construim o societate.",
  excerpt:
    "Am căutat în business promisiunea libertății și am crezut că, pentru a reuși, trebuie să inventez ceva nemaivăzut. Pornind de la lucruri înțelese în terapie și de la un podcast cu Dumitru Borțun, mă întreb ce admirăm în succesul altora și ce suntem dispuși să construim noi înșine.",
  metaDescription:
    "Eseu despre libertate, antreprenoriat și responsabilitate: ce admirăm în succesul altora și ce parte din societatea pe care o vrem suntem dispuși să construim?",
  canonicalPath:
    "/blog/vrem-o-alta-lume-ce-parte-din-ea-suntem-dispusi-sa-construim",

  // --- Date ---
  // Provizorie: data publicării = data commitului și push-ului (skill §12.6).
  date: "2026-12-12",
  dateModified: "2026-12-12",

  // --- Clasificare editorială ---
  category: "Reflecții",
  articleType: "Eseu",

  // --- Structured data suplimentar ---
  about: [
    "Dorința de libertate și motivația de a construi un business",
    "Convingerea că succesul cere o idee complet originală",
    "Statutul material și criteriile după care evaluăm reușita",
    "Participarea civică și așteptarea schimbării de la ceilalți",
    "Consumul, spațiul urban și contribuția la comunitate",
    "Responsabilitatea socială și respectarea regulilor",
  ],
  // Persoană menționată și participant la podcastul care a pornit reflecția;
  // nu e coautor și nu susține concluziile autorului.
  mentions: ["Dumitru Borțun"],
  citations: [
    {
      name: "Teodor Cătăniciu, „Dumitru Borțun: De Ce Țin Unii Români Cu Rușii | Dialog Liber #120”, YouTube",
      url: "https://www.youtube.com/watch?v=yWhgXEHjpJw",
    },
  ],
  schemaKeywords: [
    "libertate și responsabilitate",
    "motivația antreprenorială",
    "mitul ideii originale",
    "statut social",
    "responsabilitate civică",
    "respectarea legii",
    "muncă nedeclarată",
    "Dumitru Borțun",
  ],
  focusKeyword: "libertate și responsabilitate",

  // --- Imagine ---
  // Ilustrații simbolice generate cu AI (OpenAI), concept editorial Alex Matescu.
  heroImage: {
    src: "/images/blog/vitrina-succesului.webp",
    alt: "Un bărbat privește o mașină expusă într-un showroom; în vitrină se reflectă silueta lui, clădirile și trecătorii de pe stradă.",
    width: 1672,
    height: 941,
    caption:
      "Îmi doresc ceea ce privesc sau omul care cred că aș deveni dacă aș avea acel lucru?",
  },

  // --- SEO / social override-uri ---
  // `title` are 62 de caractere: <title> scurtat la 49, fără sufix de brand.
  seoTitle: "Vrem o altă lume. Ce suntem dispuși să construim?",
  // Preview social: deschide tensiunea personală, distinct de meta description.
  ogDescription:
    "Căutam libertate și o idee nemaivăzută. Astăzi mă întreb și ce valoare construiesc, ce fel de succes admir și ce responsabilități sunt dispus să îmi asum.",

  // --- Prezentare & autor ---
  author: { name: "Alex Matescu", slug: "alex-matescu", url: "/despre" },
  featured: false,

  // --- Conținut ---
  html: `
<nav class="article-toc" aria-labelledby="cuprins">
  <p id="cuprins" class="article-toc-title">Cuprins</p>
  <ol>
    <li><a href="#cum-am-invatat-sa-recunosc-reusita">Cum am învățat să recunosc reușita</a></li>
    <li><a href="#schimbarea-pe-care-o-asteptam-de-la-ceilalti">Schimbarea pe care o așteptăm de la ceilalți</a></li>
    <li><a href="#ce-facem-cu-eroii-pe-care-ii-admiram">Ce facem cu eroii pe care îi admirăm?</a></li>
    <li><a href="#orasul-prin-care-trecem-ca-niste-clienti">Orașul prin care trecem ca niște clienți</a></li>
    <li><a href="#ce-numim-a-te-descurca">Ce numim „a te descurca”?</a></li>
    <li><a href="#progresul-pe-care-il-pretind-si-comportamentul-meu">Progresul pe care îl pretind și comportamentul meu</a></li>
    <li><a href="#ce-parte-accept-sa-construiesc-eu">Ce parte accept să construiesc eu?</a></li>
  </ol>
</nav>

<p>Ascultând <a href="https://www.youtube.com/watch?v=yWhgXEHjpJw" target="_blank" rel="noopener noreferrer">un podcast cu Dumitru Borțun</a>, m-am întors la câteva lucruri despre mine pe care începusem să le înțeleg în terapie. Discuția a făcut legături între idei pe care le mai privisem separat și m-a adus din nou în fața propriilor motive.</p>

<p>Multă vreme mi-am spus că vreau să fac business. Că îmi trebuie o idee bună, o oportunitate, ceva care să funcționeze. Am căutat, am început proiecte, m-am entuziasmat. În spatele fiecărei posibilități exista promisiunea unei vieți în care să pot decide singur ce fac cu timpul meu.</p>

<p>Dar exista și o condiție pe care mi-o impuneam: ideea trebuia să fie originală. Trebuia să reinventez roata, să descopăr ceva ce nu mai fusese făcut, să văd ceea ce nimeni altcineva nu văzuse. Așa îmi imaginam că procedează geniile și oamenii cu adevărat de succes. Iar dacă voiam să ajung printre ei, presupuneam că trebuia să urmez același drum.</p>

<p>În felul acesta, puneam două poveri pe fiecare idee: să îmi ofere libertatea și să îmi confirme că sunt capabil de ceva excepțional. O activitate deja existentă, făcută bine și utilă unor oameni reali, risca să mi se pară insuficientă. Puteam să o resping înainte să mă întreb dacă aș fi putut construi ceva valoros prin ea, doar pentru că nu îndeplinea condiția de a fi nemaivăzută.</p>

<p>În terapie am început să înțeleg cât de mult venea dorința mea de a face business din nevoia de libertate. Voiam autonomie financiară și operațională. Voiam să nu mai depind de programul, prioritățile și aprobările altcuiva.</p>

<p>A durat până să mă simt confortabil cu această explicație a propriilor ambiții. Să o înțeleg nu a însemnat să o și accept imediat. Și nici acceptarea nu a închis definitiv subiectul. Mai sunt momente în care revin la același tipar: caut ideea aceea care să îmi schimbe viața și simt din nou că, pentru a merita construită, ar trebui să fie cu totul originală.</p>

<p>Aveam un răspuns destul de clar la întrebarea „ce vreau să îmi ofere mie o afacere?”. Răspunsul la întrebarea „ce le-ar oferi afacerea mea celorlalți?” a venit mai greu. Uneori eram atât de preocupat de originalitatea ideii și de viața pe care mi-o promitea, încât întrebarea despre utilitatea ei rămânea în plan secund.</p>

<p>Nu cred că această motivație mă descalifică. Dorința de a-ți conduce propria viață este legitimă. Dar încerc să recunosc momentele în care confund intensitatea unei dorințe personale cu valoarea unei idei pentru piață. Faptul că eu am mare nevoie ca ceva să funcționeze nu înseamnă că altcineva are nevoie de acel lucru. Iar faptul că o idee nu este nouă nu o împiedică să fie utilă.</p>

<p>Eu căutam libertate. Piața nu avea nicio obligație să mi-o furnizeze.</p>

<h2 id="cum-am-invatat-sa-recunosc-reusita">Cum am învățat să recunosc reușita</h2>

<p>Când încerc să înțeleg de unde vine această foame de reușită, ajung și la felul în care am învățat să o recunosc.</p>

<p>Am crescut într-un mediu în care mașina scumpă și casa mare erau dovezi ușor de acceptat că un om „a făcut ceva în viață”. Erau vizibile. Puteau fi arătate, comparate și discutate. Caracterul, competența, o muncă făcută temeinic sau o realizare profesională aveau nevoie de explicații. Mașina se explica singură.</p>

<p>Nu îmi amintesc să fi existat aceeași curiozitate pentru felul în care se obținuseră toate acestea. Ce construise omul respectiv? Cui îi era util? Cum se purta cu cei care depindeau de el? Ce compromisuri făcuse și cine suportase costul lor?</p>

<p>Rezultatul părea să răspundă în locul lui.</p>

<p>Mă întreb cât din această scară a valorilor am păstrat chiar și după ce am început să o critic. Poți disprețui ostentația și totuși să îți dorești o reușită suficient de vizibilă încât să fie recunoscută tocmai de oamenii care te-au învățat să o măsori astfel.</p>

<p>Poți să visezi la independență și să continui să depinzi de verdictul lor.</p>

<p>Dacă vreau să fiu liber, trebuie să mă întreb și cât de liber sunt să duc o viață bună pe care acești oameni nu ar considera-o impresionantă.</p>

<h2 id="schimbarea-pe-care-o-asteptam-de-la-ceilalti">Schimbarea pe care o așteptăm de la ceilalți</h2>

<p>De aici, gândul meu se mută spre felul în care vorbim despre schimbarea societății.</p>

<p>Recunosc tentația de a o aștepta ca pe ceva ce trebuie să se întâmple în afara mea. Să apară oameni competenți. Să funcționeze instituțiile. Să se schimbe mentalitățile. Să existe condiții mai bune, în care și eu să îmi pot vedea liniștit de viață.</p>

<p>Toate acestea sunt așteptări legitime. Problema începe când contribuția mea rămâne permanent programată după contribuția celorlalți.</p>

<p>Mă voi implica atunci când voi avea cu cine. Voi respecta regula când o vor respecta și ceilalți. Voi avea grijă de spațiul comun când cineva îl va pune la punct. Voi face lucrurile corect când sistemul va merita corectitudinea mea.</p>

<p>În această logică, fiecare își poate găsi un motiv rezonabil pentru a mai aștepta.</p>

<p>Nu pot spune că așa suntem „noi, românii”, ca și cum aș fi descris o însușire comună tuturor. Ar însemna să îi șterg tocmai pe cei care fac lucrurile pe care eu le aștept: oameni care construiesc, predau, îngrijesc, protestează, repară și își respectă obligațiile fără să primească prea multă atenție.</p>

<p>Dar pot recunoaște acest mod de a gândi în conversațiile din jurul meu. Și îl pot căuta în propriile alegeri, înainte de a-l folosi ca acuzație împotriva unei țări.</p>

<h2 id="ce-facem-cu-eroii-pe-care-ii-admiram">Ce facem cu eroii pe care îi admirăm?</h2>

<p>Există o contradicție care mă preocupă în felul în care ne raportăm la eroi.</p>

<p>Ne asumăm cu ușurință curajul celor dinaintea noastră. Vorbim despre sacrificiile lor, despre demnitatea lor, despre ceea ce „am făcut” în istorie. Apartenența ne permite să folosim un plural în care intrăm fără să fi participat la faptele respective.</p>

<p>Este firesc să simțim recunoștință și să ne recunoaștem într-o istorie comună. Beneficiem de lucruri pentru care alții au muncit sau au suferit. Însă moștenirea unui rezultat nu ne transferă automat și meritul celor care l-au făcut posibil.</p>

<p>Curajul lor nu răspunde întrebărilor despre lașitățile mele. Sacrificiul lor nu ține locul responsabilităților pe care eu le evit.</p>

<p>Mă întreb ce se întâmplă cu admirația noastră după ce se termină discursul festiv. Unde se vede ea într-o zi obișnuită? În felul în care reacționăm la un abuz? În disponibilitatea de a suporta un inconvenient pentru a apăra un principiu? În modul în care ne tratăm angajații, vecinii sau oamenii care nu ne pot oferi nimic?</p>

<p>Este comod să ai eroi care au făcut deja tot ceea ce admiri. Mai greu este să accepți că admirația ar putea să îți ceară și ție ceva.</p>

<figure>
  <img src="/images/blog/admiratie-si-responsabilitate.webp" alt="Un bărbat adună un ambalaj de lângă o bancă; în fundal se văd trecători și un monument cu coroane de flori la bază." width="1672" height="941" loading="lazy" decoding="async" />
  <figcaption>Ce rămâne din admirația noastră după ce se termină discursul festiv?</figcaption>
</figure>

<h2 id="orasul-prin-care-trecem-ca-niste-clienti">Orașul prin care trecem ca niște clienți</h2>

<p>Mă uit apoi la arterele comerciale pe care le străbat și observ cât de des îmi apar în față bănci, case de pariuri, farmacii și magazine. Este o impresie de trecător, nu un inventar al orașelor României. Dar mă face să mă întreb ce fel de viață se conturează din această succesiune de vitrine.</p>

<p>Bani, cumpărături, sănătate, promisiuni de câștig.</p>

<p>Fiecare dintre aceste activități are rosturi și consecințe diferite. O farmacie răspunde unor nevoi care nu pot fi puse în aceeași categorie cu oferta unei case de pariuri. Iar existența unui magazin nu spune nimic rău, în sine, despre cei care îi trec pragul.</p>

<p>Nici strada comercială nu este o radiografie completă a valorilor unei comunități. Ea arată și cine își permite chiria, ce activități pot susține un spațiu central și ce fel de dezvoltare este încurajată sau permisă.</p>

<p>Totuși, rămân cu o întrebare: unde sunt locurile în care putem face ceva împreună fără ca rolul nostru principal să fie acela de cumpărător?</p>

<p>Cât de accesibile sunt spațiile în care putem învăța, crea, discuta sau contribui? Cât de ușor este să găsești o comunitate în care să lucrezi la ceva care te depășește?</p>

<p>Mă preocupă posibilitatea de a ne obișnui atât de mult cu rolul de consumator încât să îl ducem și în relația cu societatea. Să așteptăm educație, administrație, cultură și schimbare ca pe niște servicii livrate. Să evaluăm permanent ceea ce primim și să ne întrebăm tot mai rar ce putem produce împreună.</p>

<h2 id="ce-numim-a-te-descurca">Ce numim „a te descurca”?</h2>

<p>Aceeași întrebare despre contribuție devine și mai incomodă când ajunge la bani și la respectarea legii.</p>

<p>Ce admirăm atunci când spunem despre cineva că s-a descurcat?</p>

<p>O afacere construită prin muncă și competență? Un risc asumat? Sau capacitatea de a obține avantaje prin obligații evitate, venituri ascunse și oameni ținuți fără protecția pe care ar fi trebuit să o aibă?</p>

<p>Nu orice avere este suspectă. Dar nici averea nu poate servi drept certificat de competență și respectabilitate.</p>

<p>Când succesul se sprijină pe muncă nedeclarată, tranzacții ascunse ori alte activități desfășurate prin încălcarea legii, fotografia lui este incompletă. În afara cadrului rămân obligațiile neîndeplinite și cei care suportă consecințele. Rămâne și cel care încearcă să facă aceeași activitate respectând regulile și care trebuie să concureze cu avantajul obținut prin ocolirea lor.</p>

<p>Mă neliniștește ușurința cu care putem numi această diferență „istețime”.</p>

<p>Cel care declară este fraier. Cel care plătește nu știe să se descurce. Cel care cere un document complică lucrurile. În astfel de judecăți, corectitudinea ajunge să pară o lipsă de pricepere.</p>

<p>Înțeleg furia față de un stat care risipește, abuzează sau își tratează cetățenii cu dispreț. Instituțiile trebuie să răspundă pentru ceea ce fac. Legile pot fi criticate și schimbate. A cere respectarea regulilor nu înseamnă a considera orice regulă bună și orice autoritate legitimă în toate acțiunile sale.</p>

<p>Dar între contestarea unei reguli și încălcarea ei pentru avantaj personal există o diferență pe care nemulțumirea nu o șterge.</p>

<p>Dacă orice eșec al statului îmi permite orice excepție convenabilă, mi-am construit o justificare care nu mai poate expira. Voi găsi mereu ceva care funcționează suficient de prost încât să îmi declar propria abatere acceptabilă.</p>

<p>Și atunci trebuie să mă întreb dacă vreau o regulă mai bună sau doar un motiv pentru care regula să nu mi se aplice.</p>

<h2 id="progresul-pe-care-il-pretind-si-comportamentul-meu">Progresul pe care îl pretind și comportamentul meu</h2>

<p>Îmi vine ușor să numesc toate acestea înapoiere. Mai greu îmi este să spun exact în ce constă progresul pe care îl pretind.</p>

<p>Accesul la produse moderne nu rezolvă această întrebare. Pot avea tehnologie nouă și așteptări vechi despre putere, privilegii și relația cu ceilalți. Pot vorbi despre merit și să caut o intervenție când competiția nu mă avantajează. Pot cere instituții imparțiale și să sper la tratament special pentru mine.</p>

<p>Aici critica socială mă obligă să mă întorc de unde am plecat.</p>

<p>Ce fel de antreprenor vreau să fiu? Am inclus în calculele libertății mele salariile plătite corect, obligațiile asumate, promisiunile respectate și costul de a repara o greșeală? Îmi doresc o afacere care funcționează în aceste condiții sau doar venitul pe care sper să îl obțin din ea?</p>

<p>Sunt întrebări mai puțin plăcute decât alegerea unei idei sau imaginarea succesului. Dar răspunsurile lor spun mai mult despre ceea ce aș construi.</p>

<figure>
  <img src="/images/blog/un-loc-la-masa-pe-care-o-construim.webp" alt="Trei persoane repară împreună o masă din lemn într-o curte; în prim-plan, un scaun gol are o pereche de mănuși pe șezut." width="1672" height="941" loading="lazy" decoding="async" />
  <figcaption>Ce parte din lumea pe care o vreau accept să construiesc eu?</figcaption>
</figure>

<h2 id="ce-parte-accept-sa-construiesc-eu">Ce parte accept să construiesc eu?</h2>

<p>Nu vreau să înlocuiesc acum visul de libertate cu obligația de a salva societatea. Ar fi încă o povară prea mare pusă pe un proiect și încă o poveste măgulitoare despre mine.</p>

<p>Vreau doar să înțeleg mai bine legătura dintre viața pe care o cer și comportamentele prin care particip la ea.</p>

<p>Pot să îmi doresc prosperitate și să întreb ce valoare produc. Pot să admir un erou și să mă uit la responsabilitatea pe care o evit astăzi. Pot să critic statul și să verific dacă propria corectitudine depinde mereu de existența unui control. Pot să îmi doresc un oraș diferit și să caut un loc concret în care contribuția mea ar conta.</p>

<p>Încep să cred că libertatea pe care o caut are nevoie și de această clarificare: ce sunt dispus să susțin, să respect și să construiesc atunci când voi avea mai multă putere de decizie?</p>

<p>Pentru că îmi doresc în continuare o altă viață. Îmi doresc și o altă societate.</p>

<p>Întrebarea pe care nu mai vreau să o amân este ce parte din ele accept să construiesc eu, înainte de a avea garanția că ceilalți vor face la fel.</p>

<p><em>Imagini: ilustrații simbolice generate cu AI (OpenAI), concept editorial Alex Matescu.</em></p>
`,
} satisfies NewPost;
