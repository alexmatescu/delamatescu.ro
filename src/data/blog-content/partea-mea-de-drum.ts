import type { NewPost } from "@/data/posts";

export const parteaMeaDeDrumPost = {
  // --- Identitate & conținut ---
  slug: "partea-mea-de-drum",
  title: "Partea mea de drum",
  subtitle:
    "Despre responsabilitatea de a deveni, într-o lume care învață să se conducă singură.",
  excerpt:
    "Pornind de la conducerea preventivă și de la distanța de siguranță pe care o datorăm inteligenței artificiale, un eseu despre responsabilitatea care nu înseamnă vină, despre delegarea care nu ne scutește de consecințe și despre omul pe care trebuie să-l devin pentru ca lucrurile pe care mi le doresc să poată ajunge la mine.",
  metaDescription:
    "Un eseu despre responsabilitate, inteligență artificială, maturizare și drumul dintre omul care suntem și lucrurile pe care ni le dorim.",
  canonicalPath: "/blog/partea-mea-de-drum",

  // --- Date ---
  // Provizorie: data publicării = data commitului și push-ului (skill §12.6).
  date: "2026-12-20",
  dateModified: "2026-12-20",

  // --- Clasificare editorială ---
  category: "Filosofie și dezvoltare personală",
  articleType: "Eseu",

  // --- Structured data suplimentar ---
  about: [
    "Responsabilitatea individuală în utilizarea AI",
    "Diferența dintre responsabilitate și vină",
    "Delegarea efortului și asumarea consecințelor",
    "Maturizarea și relația cu trecutul",
    "Devenirea individuală și oportunitățile",
    "Discernământul în luarea deciziilor",
  ],
  schemaKeywords: [
    "responsabilitate personală",
    "inteligență artificială",
    "conducere preventivă",
    "maturizare",
    "dezvoltare personală",
    "devenire",
    "discernământ",
    "autonomie",
    "oportunități",
  ],
  focusKeyword: "responsabilitate personală",

  // --- Imagine ---
  heroImage: {
    src: "/images/blog/partea-mea-de-drum.webp",
    alt: "Un bărbat merge pe un drum îngust care șerpuiește printr-o vale cu ceață, spre răsărit.",
    width: 1672,
    height: 941,
    caption: "Unele întâlniri devin posibile prin omul care alegem să devenim.",
  },

  // --- SEO / social override-uri ---
  ogDescription:
    "Ceea ce îmi doresc nu trebuie doar să mă aștepte la destinație. Trebuie să devin omul care îi face posibil drumul către mine.",

  // --- Prezentare & autor ---
  author: { name: "Alex Matescu", slug: "alex-matescu", url: "/despre" },
  featured: false,

  // --- Conținut ---
  html: `
<nav class="article-toc" aria-labelledby="cuprins">
  <p id="cuprins" class="article-toc-title">Cuprins</p>
  <ol>
    <li><a href="#conducerea-preventiva">Conducerea preventivă</a></li>
    <li><a href="#distanta-de-siguranta-fata-de-inteligenta-artificiala">Distanța de siguranță față de inteligența artificială</a></li>
    <li><a href="#de-la-masina-autonoma-la-viata-autonoma">De la mașina autonomă la viața autonomă</a></li>
    <li><a href="#prea-ocupati-sa-invatam-sa-fim-adulti">Prea ocupați să învățăm să fim adulți</a></li>
    <li><a href="#de-ce-are-nevoie-dorinta-mea-de-la-mine">De ce are nevoie dorința mea de la mine?</a></li>
    <li><a href="#drumul-parcurs-din-ambele-directii">Drumul parcurs din ambele direcții</a></li>
    <li><a href="#usile-care-trebuie-sa-se-inchida">Ușile care trebuie să se închidă</a></li>
    <li><a href="#responsabilitate-fara-iluzia-controlului">Responsabilitate fără iluzia controlului</a></li>
    <li><a href="#cine-conduce-de-fapt">Cine conduce, de fapt?</a></li>
    <li><a href="#partea-mea-de-drum">Partea mea de drum</a></li>
  </ol>
</nav>

<p>Ceea ce îmi doresc nu trebuie doar să mă aștepte la destinație. Trebuie să devin omul care îi face posibil drumul către mine.</p>

<p>Îmi place să îmi imaginez că între mine și lucrurile pe care mi le doresc există un drum care poate fi parcurs din ambele direcții. Un drum pe care nu sunt singurul care înaintează, dar pe care nimeni nu poate parcurge în locul meu partea care îmi aparține.</p>

<p>Pentru mult timp, am privit lucrurile pe care mi le doream ca pe niște destinații fixe. Undeva, în viitor, ele existau într-o formă aproape finală, așteptând ca eu să ajung la ele. Tot ce trebuia să fac era să descopăr traseul potrivit.</p>

<p>Astăzi, încep să mă întreb dacă nu cumva și destinațiile se construiesc pe măsură ce ne deplasăm către ele. Dacă nu cumva ceea ce ne dorim are nevoie de anumite lucruri din partea noastră pentru a putea, la rândul său, să înainteze către noi.</p>

<p>Și dacă o parte dintre lucrurile pe care le așteptăm nu întârzie pentru că viața refuză să ni le ofere, ci pentru că noi încă nu am făcut posibilă întâlnirea cu ele.</p>

<h2 id="conducerea-preventiva">Conducerea preventivă</h2>

<p>Mi se pare interesantă responsabilitatea pe care o avem atunci când conducem o mașină.</p>

<p>Suntem învățați să respectăm regulile de circulație, dar și să ne asigurăm chiar și atunci când avem prioritate. Să fim atenți în toate direcțiile, să anticipăm comportamentul celorlalți participanți la trafic și să păstrăm o distanță suficientă față de mașina din fața noastră.</p>

<p>Nu pentru că suntem responsabili pentru comportamentul celorlalți, ci pentru că suntem responsabili pentru propriul comportament într-o lume în care nu suntem singuri.</p>

<p>Mașina din fața mea poate frâna brusc. Șoferul ei poate fi neatent, poate lua o decizie neinspirată sau poate reacționa la un pericol pe care eu nu îl văd. Indiferent de motivul pentru care a frânat, eu am responsabilitatea de a păstra o distanță care să îmi permită să reacționez.</p>

<figure>
  <img src="/images/blog/partea-mea-de-drum-drumul-dintre-om-si-tehnologie.webp" alt="Un șofer ține mâinile pe volan pe un drum de țară, la răsărit, și păstrează distanța față de mașina din față, în caroseria căreia se întrevăd discret circuite electronice." width="1672" height="941" loading="lazy" decoding="async" />
  <figcaption>Suntem responsabili pentru propriul comportament într-o lume în care nu suntem singuri.</figcaption>
</figure>

<p>Nu este responsabilitatea lui să se asigure că eu păstrez acea distanță.</p>

<p>Există o diferență între responsabilitatea pentru apariția unei situații și responsabilitatea pentru felul în care ne raportăm la ea.</p>

<p>Este o diferență pe care o înțelegem relativ ușor în trafic, dar pe care mi se pare că o înțelegem mult mai greu atunci când vine vorba despre propriile vieți.</p>

<p>Faptul că altcineva a greșit nu înseamnă că eu nu mai am nimic de făcut. Faptul că am avut dreptate nu mă protejează de consecințe. Iar faptul că pot identifica persoana responsabilă pentru apariția unui obstacol nu face ca obstacolul să dispară din drumul meu.</p>

<p>Poate că am putea învăța să ne conducem preventiv și viețile, nu doar mașinile.</p>

<h2 id="distanta-de-siguranta-fata-de-inteligenta-artificiala">Distanța de siguranță față de inteligența artificială</h2>

<figure>
  <img src="/images/blog/partea-mea-de-drum-distanta-de-siguranta.webp" alt="Din interiorul unei mașini, un șofer ține volanul cu ambele mâini și urmărește, la distanță, o mașină ale cărei circuite electronice sunt vizibile prin caroserie, pe un drum de munte la apus." width="1672" height="941" loading="lazy" decoding="async" />
  <figcaption>Distanța critică dintre informația primită și informația asumată.</figcaption>
</figure>

<p>Aceeași metaforă mi se pare potrivită pentru felul în care lucrăm cu inteligența artificială.</p>

<p>Vorbim despre halucinațiile acesteia, despre informațiile inventate, despre greșelile pe care le face și despre încrederea pe care o putem avea în rezultatele sale.</p>

<p>Dar cât de mult vorbim despre responsabilitatea noastră, odată ce cunoaștem toate aceste lucruri?</p>

<p>Inteligența artificială poate genera o analiză, poate redacta un articol, poate interpreta informații sau poate formula o recomandare. Dar eu sunt omul care alege să prezinte rezultatul muncii sale. Eu decid dacă îl public, dacă îl transmit mai departe sau dacă iau o decizie pe baza lui.</p>

<p>În relația cu inteligența artificială, echivalentul distanței de siguranță din trafic este distanța critică dintre informația primită și informația asumată.</p>

<p>Nu înseamnă că trebuie să refac integral fiecare lucru pe care îl deleg. Conducerea preventivă nu înseamnă să circul permanent cu zece kilometri pe oră, ci să îmi adaptez comportamentul la condițiile în care mă aflu și la consecințele posibile ale unei greșeli.</p>

<p>La fel, nivelul de verificare a rezultatelor inteligenței artificiale ar trebui să fie proporțional cu impactul pe care acestea îl pot avea.</p>

<p>Ceea ce mi se pare însă paradoxal este că, pe măsură ce inteligența artificială devine mai performantă, există riscul ca noi să devenim mai puțin vigilenți.</p>

<p>Așa cum un șofer care a parcurs mii de kilometri fără incidente poate începe să reducă distanța față de mașina din fața sa, și noi putem ajunge să confundăm experiențele pozitive anterioare cu garanția că următoarea experiență va fi la fel.</p>

<p>O sută de răspunsuri corecte nu garantează corectitudinea celui de-al o sută unulea. Mai mult, faptul că nu am identificat greșeli în cele o sută de răspunsuri anterioare nu înseamnă neapărat că acestea nu au existat.</p>

<p>Pot delega producerea unui rezultat, dar faptul că am delegat producerea lui nu mă absolvă automat de responsabilitatea pentru utilizarea sa.</p>

<p>Inteligența artificială poate fi autorul unei greșeli. Dar eu pot fi autorul consecințelor ei.</p>

<h2 id="de-la-masina-autonoma-la-viata-autonoma">De la mașina autonomă la viața autonomă</h2>

<p>Dezvoltăm mașini care să se conducă singure, instrumente care să gândească alături de noi și sisteme care să ia decizii în locul nostru.</p>

<p>Și mă întreb dacă nu cumva, undeva pe parcurs, am început să ne dorim ca și viețile noastre să se conducă singure.</p>

<figure>
  <img src="/images/blog/partea-mea-de-drum-pasager.webp" alt="Un bărbat privește drumul de pe scaunul pasagerului, lângă locul gol al șoferului." width="1672" height="941" loading="lazy" decoding="async" />
  <figcaption>Să beneficiez de conducere asistată, fără să devin pasager în propria viață.</figcaption>
</figure>

<p>Să ajungem la destinație fără să fim atenți la drum. Să evităm obstacolele fără să învățăm să le identificăm. Să fim scutiți de disconfortul deciziilor, de incertitudinea alegerilor și de consecințele greșelilor.</p>

<p>Iar la destinație să coborâm din mașină și să ne asumăm laurii reușitei.</p>

<p>Există ceva contradictoriu în felul în care ne raportăm uneori la succes și la eșec. Atunci când lucrurile merg bine, suntem tentați să ne identificăm cu rezultatul. Atunci când lucrurile merg prost, suntem tentați să ne identificăm cu circumstanțele.</p>

<p>Succesul este al nostru. Eșecul este al contextului.</p>

<p>Nu cred că inteligența artificială a creat acest comportament. Cred că tehnologia ne oferă o oglindă în care putem vedea mai clar un comportament pe care îl aveam deja.</p>

<p>Și poate că adevărata întrebare nu este dacă inteligența artificială va ajunge să ne conducă viețile, ci cât de mult ne dorim deja ca altcineva sau altceva să o facă.</p>

<h2 id="prea-ocupati-sa-invatam-sa-fim-adulti">Prea ocupați să învățăm să fim adulți</h2>

<p>Dăm vina pe societate pentru că nu ne-a învățat să fim adulți în propriile vieți.</p>

<p>Pe părinți pentru ceea ce nu ne-au transmis. Pe școală pentru ceea ce nu ne-a predat. Pe sistem pentru oportunitățile pe care nu ni le-a oferit. Pe generațiile anterioare pentru problemele pe care ni le-au lăsat moștenire.</p>

<p>Și, în multe dintre aceste situații, avem dreptate.</p>

<p>Dar mă întreb ce facem după ce descoperim că avem dreptate.</p>

<p>Pentru că identificarea originii unei probleme și rezolvarea ei sunt două lucruri diferite. Putem înțelege de ce nu am învățat să facem un anumit lucru fără ca această înțelegere să ne ofere automat capacitatea de a-l face.</p>

<p>Ajungem astfel într-o situație paradoxală: suntem adulți, dar suntem prea ocupați să învățăm să fim adulți.</p>

<p>Încercăm să recuperăm ceea ce considerăm că ar fi trebuit să învățăm în copilărie, să înțelegem ceea ce ni s-a întâmplat, să reparăm ceea ce nu a fost construit în noi și să ne pregătim pentru viața pe care ne dorim să o trăim.</p>

<p>Uneori, această preocupare ajunge să ne ocupe aproape întregul timp.</p>

<p>Iar viața pe care ne pregătim să o trăim se desfășoară între timp.</p>

<p>Mă întreb dacă, urmând aceeași mantră mentală, nu riscăm să ne trezim peste câteva decenii spunând că suntem prea bătrâni pentru a mai face ceea ce ne doream.</p>

<p>Mai întâi, nu ne-a pregătit nimeni.</p>

<p>Apoi, am fost prea ocupați să ne pregătim singuri.</p>

<p>În cele din urmă, vom considera că nu mai avem suficient timp pentru a folosi ceea ce am învățat.</p>

<p>Nu cred că soluția este să renunțăm la înțelegerea trecutului sau la procesul de vindecare. Cred că avem nevoie să învățăm să construim viitorul în paralel cu ele.</p>

<p>Putem fi, în același timp, oameni care încă învață să trăiască și oameni care își trăiesc viața.</p>

<p>Nu trebuie să terminăm de devenit pentru a începe să existăm.</p>

<h2 id="de-ce-are-nevoie-dorinta-mea-de-la-mine">De ce are nevoie dorința mea de la mine?</h2>

<p>Trăim într-o lume în care avem acces la instrumente, informații și posibilități de învățare greu de imaginat pentru generațiile anterioare.</p>

<p>Și totuși, continuăm uneori să ne evaluăm posibilitățile viitoare prin prisma capacităților noastre prezente.</p>

<p>Spunem că nu putem face un lucru pentru că nu știm să îl facem, de parcă absența unei competențe ar reprezenta dovada imposibilității de a o dobândi.</p>

<p>Dar una dintre cele mai importante capacități cu care suntem înzestrați este tocmai capacitatea de a învăța. Avem un creier capabil să se adapteze, să formeze conexiuni noi și să își modifice comportamentul prin experiență și exercițiu.</p>

<p>Nu înseamnă că putem face orice doar pentru că ne dorim suficient de mult. Există limite, circumstanțe și inegalități de oportunitate pe care dorința noastră nu le poate anula.</p>

<p>Dar există și o diferență considerabilă între ceea ce nu putem face și ceea ce încă nu am învățat să facem.</p>

<p>Poate că, atunci când descopăr ceva ce îmi doresc, ar trebui să încetez pentru o vreme să mă întreb ce trebuie să facă lumea pentru ca eu să obțin acel lucru și să încep să mă întreb de ce are nevoie acel lucru de la mine.</p>

<p>Ce trebuie să învăț?</p>

<p>Ce capacități trebuie să dezvolt?</p>

<p>Ce obiceiuri trebuie să schimb?</p>

<p>La ce trebuie să renunț?</p>

<p>Ce disconfort trebuie să învăț să tolerez?</p>

<p>Cine trebuie să devin pentru ca lucrul pe care mi-l doresc să poată exista în viața mea?</p>

<p>Mi se pare că ne-am obișnuit să evaluăm dorințele prin ceea ce ne-ar oferi dacă s-ar împlini, dar mult mai rar prin ceea ce ne solicită pentru a deveni posibile.</p>

<p>Ne imaginăm cum ar arăta viața noastră dacă am avea ceea ce ne dorim. Mai rar ne imaginăm cum ar trebui să arătăm noi pentru ca acea viață să poată exista și, mai ales, să poată fi susținută.</p>

<p>Poate că unele dintre lucrurile pe care mi le doresc nu au nevoie de mai multă dorință din partea mea.</p>

<p>Au nevoie de o altă versiune a mea.</p>

<h2 id="drumul-parcurs-din-ambele-directii">Drumul parcurs din ambele direcții</h2>

<p>Îmi imaginez că între mine și ceea ce îmi doresc există o distanță.</p>

<p>Dar nu cred că această distanță este fixă.</p>

<p>Prin fiecare lucru pe care îl învăț, prin fiecare experiență pe care o acumulez, prin fiecare conversație pe care o inițiez și prin fiecare decizie pe care o iau, modific ceva în realitatea în care exist.</p>

<p>Cunosc oameni pe care altfel nu i-aș fi cunoscut. Descopăr oportunități despre care altfel nu aș fi aflat. Dobândesc capacități care îmi permit să observ posibilități pe lângă care, în trecut, aș fi trecut fără să le recunosc.</p>

<p>În acest sens, îmi place să cred că și ceea ce îmi doresc înaintează către mine.</p>

<p>Nu pentru că universul ar avea obligația să îmi răspundă dorințelor. Nu pentru că simplul fapt că îmi imaginez ceva îl determină să se materializeze.</p>

<p>Ci pentru că acțiunile mele schimbă condițiile în care întâlnirea cu acel lucru poate avea loc.</p>

<p>Uneori, oportunitatea apare pentru că am avut o conversație pe care nu aș fi avut-o dacă nu aș fi început să învăț ceva nou.</p>

<p>Alteori, apare pentru că cineva a observat o muncă pe care am făcut-o fără să știu cine o va observa.</p>

<p>Și poate că alteori oportunitatea exista deja, dar eu nu eram încă omul capabil să o recunoască sau să o valorifice.</p>

<p>Există o diferență între apariția unei oportunități și capacitatea de a o transforma în ceva.</p>

<p>Poate că lucrurile pe care ni le dorim nu trebuie întotdeauna căutate mai departe. Uneori, trebuie să dezvoltăm în noi capacitatea de a ne întâlni cu ele.</p>

<p>Nu știu cât din drumul dintre mine și ceea ce îmi doresc va trebui să parcurg eu. Nu știu nici unde va avea loc întâlnirea sau dacă lucrul pe care îl voi întâlni va mai semăna cu cel pe care mi l-am imaginat la început.</p>

<p>Dar știu că există o parte de drum pe care am responsabilitatea să o parcurg.</p>

<h2 id="usile-care-trebuie-sa-se-inchida">Ușile care trebuie să se închidă</h2>

<figure>
  <img src="/images/blog/partea-mea-de-drum-arhitectura-alegerilor.webp" alt="Un bărbat traversează un coridor boltit cu uși deschise și închise, către un peisaj luminat de soare." width="1672" height="941" loading="lazy" decoding="async" />
  <figcaption>Nu toate ușile închise sunt nedreptăți. Nu toate ușile deschise sunt oportunități.</figcaption>
</figure>

<p>Suntem obișnuiți să spunem că atunci când o ușă se închide, alta se deschide.</p>

<p>Dar poate că ne concentrăm prea mult asupra promisiunii că o altă ușă se va deschide și prea puțin asupra necesității ca prima să se închidă.</p>

<p>Există uși în fața cărora petrecem ani întregi, nu pentru că dincolo de ele se află ceea ce ne dorim, ci pentru că am investit atât de mult în încercarea de a le deschide încât ni se pare că renunțarea ar transforma întregul efort anterior într-o pierdere.</p>

<p>Continuăm să batem la ele.</p>

<p>Continuăm să ne imaginăm cum ar arăta viața noastră dacă s-ar deschide.</p>

<p>Și, în tot acest timp, confundăm așteptarea cu perseverența.</p>

<p>Poate că unele uși trebuie să se închidă pentru ca noi să ne putem desprinde de ele. Poate că trebuie să descoperim coridoare despre a căror existență nu știam tocmai pentru că eram prea preocupați de o singură intrare.</p>

<p>Nu toate ușile închise sunt nedreptăți. Nu toate ușile deschise sunt oportunități.</p>

<p>Iar faptul că o ușă se deschide nu înseamnă că avem obligația de a trece prin ea.</p>

<p>Pe drumul către ceea ce îmi doresc vor trebui deschise anumite uși și închise altele. Unele se vor închide fără acordul meu. Pe altele va trebui să învăț să le închid eu.</p>

<p>Pentru că fiecare direcție în care aleg să îmi consum timpul reprezintă, într-o anumită măsură, și o renunțare la celelalte direcții în care aș fi putut să îl consum.</p>

<p>Și poate că maturitatea presupune inclusiv să învăț să închid uși care ar putea rămâne deschise, dar prin care nu mai am niciun motiv să trec.</p>

<p>Nu am nevoie ca toate drumurile să îmi fie accesibile simultan. Am nevoie să le recunosc pe cele pe care merită să le parcurg.</p>

<h2 id="responsabilitate-fara-iluzia-controlului">Responsabilitate fără iluzia controlului</h2>

<p>Asumarea responsabilității pentru propria viață nu înseamnă să îmi atribui vina pentru tot ceea ce mi se întâmplă.</p>

<p>Nu înseamnă nici să trăiesc cu iluzia că pot controla toate circumstanțele, toate întâlnirile, toate rezultatele și toate deciziile celor din jurul meu.</p>

<p>Ar fi, probabil, o altă formă de imaturitate.</p>

<p>Nu sunt responsabil pentru tot ceea ce întâlnesc pe drum. Nu sunt responsabil pentru toate ușile care mi se închid și nici pentru toate greșelile pe care le fac ceilalți.</p>

<p>Pot însă să îmi asum responsabilitatea pentru alegerile pe care le am la dispoziție, chiar și atunci când ele sunt mai puține decât mi-aș fi dorit.</p>

<p>Pot să recunosc că altcineva a contribuit la dificultatea în care mă aflu fără să îi încredințez și responsabilitatea exclusivă pentru ieșirea mea din acea dificultate.</p>

<p>Pot să accept că trecutul explică anumite lucruri despre mine fără să îi ofer dreptul de a decide toate lucrurile despre viitorul meu.</p>

<p>Responsabilitatea nu începe acolo unde dobândesc controlul asupra întregii vieți, ci acolo unde încep să folosesc partea de control pe care o am deja.</p>

<h2 id="cine-conduce-de-fapt">Cine conduce, de fapt?</h2>

<p>Poate că adevărata provocare a erei inteligenței artificiale nu este să descoperim cât de multe lucruri putem delega, ci să înțelegem ce lucruri nu ar trebui să delegăm niciodată.</p>

<p>Putem delega efortul unor sarcini. Putem primi ajutor. Putem folosi tehnologia pentru a ne extinde capacitățile și pentru a ajunge în locuri în care, singuri, am fi ajuns mult mai greu.</p>

<p>Nu cred că există vreun merit în a face totul singur doar pentru a putea spune că am făcut totul singur.</p>

<p>Dar există o diferență între a primi ajutor pentru a-mi parcurge drumul și a aștepta ca altcineva să îmi trăiască viața.</p>

<p>O mașină autonomă mă poate conduce la o destinație. Inteligența artificială mă poate ajuta să identific traseul, să anticipez obstacolele și să descopăr alternative pe care singur nu le-aș fi observat.</p>

<p>Dar destinația trebuie să aibă o semnificație pentru mine.</p>

<p>Iar dacă nu știu unde vreau să ajung, nici cel mai performant sistem de navigație nu îmi poate garanta că mă va conduce în locul potrivit.</p>

<p>Poate că nu trebuie să fiu întotdeauna omul care ține mâinile pe volan.</p>

<p>Dar trebuie să rămân omul care înțelege de ce se deplasează, în ce direcție o face și ce este dispus să își asume pe parcurs.</p>

<p>Să beneficiez de conducere asistată, fără să devin pasager în propria viață.</p>

<h2 id="partea-mea-de-drum">Partea mea de drum</h2>

<p>Nu știu câte dintre lucrurile pe care mi le doresc vor deveni realitate. Nu știu câte uși se vor deschide, câte se vor închide și câte destinații își vor schimba forma pe măsură ce mă apropii de ele.</p>

<p>Poate că unele dintre dorințele mele vor dispărea tocmai prin procesul de a deveni omul capabil să le îndeplinească. Poate că, învățând ceea ce presupun, voi descoperi că îmi doream mai degrabă imaginea lor decât realitatea lor.</p>

<p>Și poate că acesta este tot un rezultat al drumului, nu un eșec al lui.</p>

<p>Ceea ce nu vreau însă este să ajung într-un moment al vieții în care să privesc în urmă și să descopăr că am petrecut mai mult timp explicând de ce nu am putut pleca decât încercând să mă deplasez.</p>

<p>Că am așteptat să fiu pregătit.</p>

<p>Că am așteptat să se schimbe societatea.</p>

<p>Că am așteptat să se deschidă o anumită ușă.</p>

<p>Că am așteptat ca viața să învețe să se conducă singură către ceea ce îmi doream.</p>

<p>Nu pot cere lucrurilor pe care mi le doresc să parcurgă întreaga distanță dintre noi și nici nu pot pretinde că simpla mea deplasare îmi garantează întâlnirea cu ele.</p>

<p>Pot însă să le fac loc în viața mea prin omul care devin.</p>

<p>Să învăț ceea ce încă nu știu. Să construiesc ceea ce încă nu există. Să deschid ușile pe care le pot deschide și să mă desprind de cele în fața cărora nu mai am niciun motiv să aștept.</p>

<p>Ceea ce îmi doresc nu trebuie doar să mă aștepte la destinație. Trebuie să devin omul care îi face posibil drumul către mine.</p>

<p>Iar dacă undeva, pe parcurs, ne vom întâlni, vreau să știu că nu am petrecut întreaga viață așteptând acea întâlnire.</p>

<p><strong>Vreau să știu că mi-am parcurs partea mea de drum.</strong></p>

`,
} satisfies NewPost;
