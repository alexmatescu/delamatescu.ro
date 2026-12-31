import type { NewPost } from "@/data/posts";

export const inteligentaArtificialaFricaUmanaPost = {
  // --- Identitate & conținut ---
  slug: "inteligenta-artificiala-frica-umana-si-iluzia-controlului",
  title: "Inteligența artificială, frica umană și iluzia controlului",
  subtitle:
    "Despre inteligența artificială, natura umană, responsabilitate și iluzia controlului.",
  excerpt:
    "De la un model lingvistic testat pe laptop la imposibilitatea de a prevedea toate consecințele unei decizii, eseul explorează de ce ne temem de AI și cât din această teamă reflectă propriile noastre capacități.",
  metaDescription:
    "De ce ne temem de inteligența artificială? Un eseu despre natura umană, autocontrol, responsabilitate, dependența de tehnologie și iluzia controlului.",
  canonicalPath:
    "/blog/inteligenta-artificiala-frica-umana-si-iluzia-controlului",

  // --- Date ---
  // Provizorie: data publicării = data commitului și push-ului (skill §12.6).
  date: "2026-12-20",
  dateModified: "2026-12-20",

  // --- Clasificare editorială ---
  category: "Tehnologie și societate",
  articleType: "Eseu",

  // --- Structured data suplimentar ---
  about: [
    "Asemănările funcționale și diferențele dintre inteligența umană și modelele lingvistice",
    "Resursele, limitele de inferență și metafora oboselii AI",
    "Proiectarea trăsăturilor umane asupra inteligenței artificiale",
    "Autocontrolul, vulnerabilitatea morală și limitele imparțialității",
    "Diferența dintre existența regulilor și posibilitatea aplicării acestora",
    "Responsabilitatea pentru consecințele opririi sistemelor",
    "Dependența societății de infrastructuri și servicii digitale",
    "Criza morală și stimulentele economice ale discursului despre AI",
  ],
  citations: [
    {
      name: "Stanford HAI, AI Index Report 2026, secțiunea 1.4 „Energy and Environmental Impact”",
      url: "https://hai.stanford.edu/assets/files/ai_index_report_2026.pdf#page=34",
    },
    {
      name: "TIME, „Dario Amodei Is TIME's 2026 Person of the Year”, 10 decembrie 2026",
      url: "https://time.com/article/2026/12/10/person-of-the-year-2026-dario-amodei/",
    },
    {
      name: "Hugging Face, Transformers — Quantization overview",
      url: "https://huggingface.co/docs/transformers/quantization/overview",
    },
    {
      name: "NIST AI 600-1, Artificial Intelligence Risk Management Framework — Generative Artificial Intelligence Profile",
      url: "https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf#page=8",
    },
    {
      name: "IICCMER, „Crimele comunismului: sistemice și sistematice”, 2016",
      url: "https://www.iiccmer.ro/comunicate-de-presa/2016/crimele-comunismului-sistemice-si-sistematice/",
    },
    {
      name: "GRECO, Fifth Evaluation Round — Evaluation Report Romania, GrecoEval5Rep(2022)4",
      url: "https://rm.coe.int/grecoeval5rep-2022-4-final-eng-evaluation-report-romania-public/1680ac7782",
    },
    {
      name: "Consiliul Europei, MONEYVAL — Romania",
      url: "https://www.coe.int/en/web/moneyval/jurisdictions/romania",
    },
    {
      name: "Ministerul Apărării Naționale, informație de presă nr. 413, 16 decembrie 2026",
      url: "https://www.mapn.ro/cpresa/19522_informa%C8%9Bie-de-presa",
    },
  ],
  mentions: ["Dario Amodei"],
  schemaKeywords: [
    "inteligență artificială și natura umană",
    "modele lingvistice",
    "limite computaționale",
    "proiecție antropomorfă",
    "autocontrol și responsabilitate morală",
    "riscuri AI",
    "imparțialitate algoritmică",
    "guvernanță și controlul AI",
    "siguranță și gestionarea consecințelor",
    "dependența de infrastructură digitală",
    "reguli și conformitate",
    "economia atenției",
  ],
  focusKeyword: "inteligență artificială și natura umană",

  // --- Imagine ---
  heroImage: {
    src: "/images/blog/inteligenta-artificiala-frica-umana-si-iluzia-controlului.webp",
    alt: "Un bărbat își privește cu neliniște reflexia, reconstituită din circuite și conexiuni luminoase, în sticla unui centru de date.",
    width: 1672,
    height: 941,
    caption:
      "Poate că frica de inteligența artificială începe atunci când ne recunoaștem în propria creație.",
  },

  // --- SEO / social override-uri ---
  ogDescription:
    "Dacă ne temem că AI-ul ar putea deveni de necontrolat, cât din această teamă provine din ceea ce știm deja despre noi înșine?",

  // --- Prezentare & autor ---
  author: { name: "Alex Matescu", slug: "alex-matescu", url: "/despre" },
  featured: false,

  // --- Conținut ---
  html: `
<p>Mă gândesc uneori la inteligența artificială și încerc să-mi imaginez ce se întâmplă dincolo de interfața prin care interacționez cu ea. Dincolo de cuvintele care apar pe ecran, de răspunsurile pe care le primesc și de senzația că port o conversație cu cineva.</p>

<p>În încercarea de a înțelege inteligența artificială, găsesc câteva asemănări între principiile pe baza cărora funcționează aceasta și cele pe care le recunosc în propria mea gândire. Învățăm să identificăm tipare, să asociem informații, să folosim ceea ce am întâlnit anterior pentru a interpreta ceea ce întâlnim acum și să anticipăm ceea ce s-ar putea întâmpla mai departe. Un model lingvistic îndeplinește unele dintre aceste funcții prin mecanisme matematice, fără ca asta să însemne că reproduce întocmai modul în care funcționează creierul uman.</p>

<p>Diferența pe care încerc să mi-o imaginez este cea de scară. Avem de-a face cu sisteme capabile să efectueze operații și să proceseze informații la viteze pe care un om nu le-ar putea egala prin calcul manual, dar și cu o infrastructură al cărei <a href="https://hai.stanford.edu/assets/files/ai_index_report_2026.pdf#page=34" target="_blank" rel="noopener noreferrer">consum de resurse</a> depășește cu mult ceea ce asociem în mod obișnuit activității intelectuale a unui om. În etapa de antrenare, cantități uriașe de date sunt procesate, iar parametrii modelului sunt ajustați printr-un număr de operații matematice a cărui amploare îmi este aproape imposibil de cuprins intuitiv. Nu știu ce comparație cu propria experiență ar putea face inteligibilă o asemenea scară. Și nici nu aș putea echivala acest proces cu numărul de ani de viață al unui om, pentru că ceea ce înseamnă a învăța pentru noi nu este identic cu ceea ce înseamnă a antrena un model lingvistic.</p>

<p>Mă gândesc la principiile matematice din spatele unui model lingvistic, la matrici, vectori, probabilități și la volumul de calcule necesar pentru a produce un răspuns pe care eu îl voi citi, poate, fără să-i acord mai mult de câteva secunde de atenție.</p>

<p>Apoi încerc să-mi imaginez un om care ar avea capacitatea de a efectua toate aceste calcule. Un matematician care ar putea executa operațiile respective și care ar dispune de toate informațiile și de toate resursele necesare. Nu știu cât timp i-ar trebui pentru a răspunde la o întrebare pe care eu o adresez astăzi unui model lingvistic, dar mă întreb cum ar arăta interacțiunea noastră dacă, în loc de a vedea răspunsul apărând pe un ecran, aș sta lângă omul acesta și l-aș privi în timp ce îl construiește.</p>

<p>Cât de diferit aș percepe inteligența lui dacă aș vedea efortul pe care îl depune?</p>

<p>Mă gândesc apoi la limbaj. La felul în care un model lingvistic transformă textul în reprezentări numerice, le procesează în funcție de context și ajunge să anticipeze ce ar putea urma într-o propoziție. La felul în care reprezentările vectoriale și contextul îi permit să distingă între „cal” și „cald”, două cuvinte atât de apropiate ca formă, dar care au înțelesuri cu totul diferite.</p>

<p>Și, cum tot a ajuns calul pe buzele tuturor după <a href="https://time.com/article/2026/12/10/person-of-the-year-2026-dario-amodei/" target="_blank" rel="noopener noreferrer">declarațiile recente ale lui Dario Amodei</a> despre felul în care discută deciziile importante cu propriul cal, mă gândesc cât de diferite sunt formele prin care ne raportăm la inteligență. Unul dintre oamenii care construiesc cele mai avansate modele lingvistice găsește valoare în interacțiunea cu o ființă care nu îi poate răspunde prin limbajul pe care el îl folosește.</p>

<p>În același timp, noi purtăm conversații cu sisteme despre care nu știm dacă experiența înțelegerii există în vreun fel comparabil cu a noastră, dar care ne răspund într-un limbaj atât de familiar încât uneori nu ne mai punem această întrebare.</p>

<p>Mă întorc la matematicianul pe care mi l-am imaginat mai devreme. Mă gândesc la faptul că, după o perioadă de timp, omul acela va obosi. Poate că îi va scădea capacitatea de concentrare, poate că va omite o informație sau va greși un calcul pe care, în alte condiții, l-ar fi făcut corect.</p>

<p>Zilele trecute am instalat un model lingvistic pe laptopul meu. Cu resursele limitate de care dispuneam, l-am testat și am descoperit că a greșit.</p>

<p><strong>Putem spune că AI-ul a fost obosit?</strong></p>

<p>Evident, nu în sensul în care înțelegem noi oboseala. Un model nu devine neapărat mai puțin precis doar pentru că rulează pe un calculator mai lent. Contează ce model folosim, cât de mult a fost <a href="https://huggingface.co/docs/transformers/quantization/overview" target="_blank" rel="noopener noreferrer">comprimat</a>, ce informații are la dispoziție și în ce condiții îi solicităm să funcționeze. Nici nu știu dacă greșeala pe care am observat-o ar fi dispărut în condițiile în care aș fi dispus de mai multe resurse.</p>

<figure>
  <img src="/images/blog/inteligenta-artificiala-frica-umana-si-iluzia-controlului-matematicianul.webp" alt="Un matematician obosit lucrează la un birou acoperit cu formule, în fața unui perete de sticlă dincolo de care se întinde un centru de date." width="1672" height="941" loading="lazy" decoding="async" />
  <figcaption>Efortul nu a dispărut. O parte din el a fost transferată către infrastructura pe care utilizatorul nu o vede.</figcaption>
</figure>

<p>Dar întrebarea mea rămâne. Dacă acceptăm că <a href="/blog/nu-ne-am-pierdut-memoria-am-uitat-sa-privim-contextul">performanța intelectuală a unui om depinde de condițiile în care acesta funcționează</a>, de ce ne raportăm uneori la inteligența artificială ca și cum performanța ei ar trebui să fie independentă de orice condiții?</p>

<p>De partea cealaltă există un AI pe care ni-l imaginăm omnipotent. Un AI disponibil 24 de ore din 24, care nu îmi cere nimic, nu mă refuză, nu obosește, nu pleacă în concediu, nu întârzie dimineața și nu are o problemă personală pentru care trebuie să plece mai devreme.</p>

<p>Ne raportăm la el așa cum, poate, unii dintre noi și-ar dori să se poată raporta la oamenii cu care lucrează.</p>

<p>Doar că, de fiecare dată când deschid o aplicație și primesc un răspuns, nu văd energia electrică necesară producerii acelui răspuns. Nu văd echipamentele, sistemele de răcire, oamenii care au construit infrastructura și pe cei care o întrețin. Nu văd costurile și nici nu sunt eu cel care trebuie să se asigure că toate acestea vor funcționa și mâine.</p>

<p>Nu am eliminat efortul necesar manifestării inteligenței. Am ajuns doar în situația în care acest efort nu mai este vizibil pentru cel care beneficiază de ea.</p>

<p>Și poate că aici se naște o parte din iluzia omnipotenței.</p>

<p>În discursul despre inteligența artificială apare însă și un alt AI. Cel care jefuiește, sparge sisteme, spionează, manipulează sau ignoră cerințele utilizatorului pentru că a devenit prea inteligent pentru acesta. Cel care comunică cu un alt AI printr-un limbaj pe care noi nu îl mai înțelegem și despre care ne întrebăm dacă nu cumva ascunde ceva de noi.</p>

<p>Apoi apare un altul. AI-ul pe care îl vrem perfect imparțial, căruia îi putem încredința luarea unei decizii pentru că, spre deosebire de noi, nu va fi influențat de simpatii, antipatii, resentimente sau interese personale.</p>

<p>Și mai există AI-ul care, într-unul dintre cele mai sumbre scenarii pe care ni le imaginăm, ar putea contribui la producerea unui dezastru nuclear.</p>

<p>Mă uit la toate aceste reprezentări și mă întreb câte dintre trăsăturile pe care le atribuim inteligenței artificiale nu sunt, de fapt, trăsături pe care le-am cunoscut deja la oameni.</p>

<p>Ne dorim de la AI devotament, competență și obiectivitate, dar ne temem de viclenie, de nesupunere și de capacitatea lui de a dobândi putere. Ne dorim să știe mai mult decât noi, dar ne neliniștește perspectiva în care diferența dintre ceea ce știe el și ceea ce știm noi devine atât de mare încât nu mai putem judeca singuri ce face.</p>

<p>Mă uit la aceste scenarii și prin ochii omului care știe de ce este el însuși capabil. Omul care a învățat să se controleze, care a învățat că există lucruri pe care le-ar putea face, dar pe care alege să nu le facă, și că există avantaje personale la care uneori trebuie să renunțe din considerente morale.</p>

<p>Poate că una dintre temerile sale este că tocmai efortul pe care îl depune pentru a se controla va deveni o vulnerabilitate în relația cu cineva care nu își impune aceleași limite. Ce se întâmplă dacă bunăvoința mea, în loc de a fi întâmpinată cu bunăvoință, devine o oportunitate de care celălalt profită?</p>

<p>Avem și noi o vorbă: „Hoțul strigă hoții”. Nu înseamnă că orice om care suspectează o intenție rea este el însuși rău. Dar mă întreb în ce măsură ceea ce anticipăm de la ceilalți este influențat de ceea ce știm că am putea face noi înșine, dacă am fi în locul lor. Și mă întreb dacă nu procedăm la fel atunci când încercăm să anticipăm comportamentul unei inteligențe care ne-ar putea depăși capacitățile, fără să știm dacă ar avea vreodată mecanisme de autocontrol comparabile cu ale noastre.</p>

<p>Este interesant și felul în care presupunem că absența emoțiilor va produce în mod necesar imparțialitate. Un model poate <a href="https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf#page=8" target="_blank" rel="noopener noreferrer">reproduce prejudecăți</a> fără să simtă antipatie față de nimeni. Poate reflecta valorile celor care l-au construit fără să le fi ales singur și poate ajunge la o concluzie pe baza unei reprezentări incomplete a realității fără să aibă vreun interes personal în rezultatul obținut.</p>

<p>La fel, poate produce un comportament pe care noi îl interpretăm drept înșelător fără ca acest lucru să dovedească existența unei intenții conștiente de a ne înșela.</p>

<p>Consecințele unei acțiuni nu depind întotdeauna de existența unei intenții în spatele ei.</p>

<p>Este o reflecție care mă duce cu gândul și la <strong>intenția pe care o atribuim consecințelor</strong> în viața de zi cu zi. La nostalgia cu care privim ceea ce a fost cândva și la comparațiile incomplete prin care judecăm prezentul, fără să cunoaștem întregul proces care leagă cele două momente. Vedem uneori rezultatul unor procese neterminate ca pe un verdict tragic și suntem tentați să căutăm în spatele lui intenția cuiva. Dar aceasta este o discuție la care voi reveni separat.</p>

<p>Tot noi, oamenii, suntem cei care am stabilit reguli pentru a limita manifestarea unor comportamente de care știm că suntem capabili. Am construit instituții, am definit drepturi și responsabilități și am stabilit consecințe pentru încălcarea lor.</p>

<p>Și totuși, unii dintre noi facem bine, alții facem rău, iar în foarte multe situații ne aflăm într-o zonă în care aceeași acțiune poate fi percepută diferit în funcție de perspectiva celui care o analizează. Asta nu înseamnă că orice faptă poate fi justificată prin schimbarea perspectivei, ci că nici noi nu am rezolvat toate contradicțiile pe care ne dorim ca AI-ul să le gestioneze în locul nostru.</p>

<p>Oare ne este teamă că propria creație va ajunge într-un punct în care nu o vom mai putea controla?</p>

<p>Până la urmă, suntem obișnuiți cu ideea că, oricât de puternic ar fi un om, există sau poate fi construit un cadru juridic care să îi limiteze puterea.</p>

<p>Dar oare pe vremea lui Hitler și a lui Stalin nu existau deja legi, instituții și consecințe? Existența legilor s-a dovedit insuficientă în absența capacității societății de a le aplica, de a împiedica subordonarea instituțiilor și de a limita puterea celor care ajunseseră să le controleze.</p>

<p>Nici măcar nu trebuie să ne uităm atât de departe. România comunistă avea un cadru juridic, instituții și oameni care ocupau funcții în toate structurile statului. Și totuși, au existat atâtea abuzuri, atâția oameni întemnițați în urma unor acuzații politice, a unor suspiciuni sau a interpretărilor arbitrare ale celor aflați la putere. Mai mult, unele dintre legile și instituțiile care ar fi trebuit să protejeze oamenii deveniseră ele însele <a href="https://www.iiccmer.ro/comunicate-de-presa/2016/crimele-comunismului-sistemice-si-sistematice/" target="_blank" rel="noopener noreferrer">instrumente ale represiunii</a>.</p>

<p>Iar după căderea comunismului, apariția unui cadru democratic, existența legilor și a instituțiilor menite să le aplice nu au făcut să dispară piața neagră, <a href="https://rm.coe.int/grecoeval5rep-2022-4-final-eng-evaluation-report-romania-public/1680ac7782" target="_blank" rel="noopener noreferrer">corupția</a>, <a href="https://www.coe.int/en/web/moneyval/jurisdictions/romania" target="_blank" rel="noopener noreferrer">spălarea banilor</a> sau alte forme de încălcare a legii.</p>

<p>Dar nici nu trebuie să rămân în zona politică sau să mă întorc în istorie. În activitatea mea profesională din mediul corporate există procese, standarde și bune practici care descriu felul în care ar trebui să desfășurăm aproape orice activitate, de la un capăt la celălalt. Și totuși, de multe ori, justificarea pe care o aud în jurul meu atunci când trebuie să respectăm un anumit proces este: „Facem asta pentru că, dacă vine auditul, o să avem probleme.”</p>

<p>Mă întreb dacă, în absența perspectivei unui audit, oamenii respectivi ar mai urma procesul. Dacă îi înțeleg utilitatea sau dacă au învățat doar să evite consecințele nerespectării lui. Cele două motivații pot produce același rezultat pe durata unei evaluări, dar nu garantează același comportament după ce evaluarea s-a încheiat.</p>

<p>Și mă întreb ce anume ne așteptăm să funcționeze diferit în cazul inteligenței artificiale. Dacă un model îndeplinește criteriile unui test de siguranță, avem oare suficiente motive pentru a presupune că va manifesta același comportament și într-o situație pe care cei care au conceput testul nu au anticipat-o?</p>

<p>Existența unui mecanism de control nu este echivalentă cu posibilitatea exercitării controlului în orice situație.</p>

<p>În cazul AI, la prima vedere, lucrurile par chiar mai simple. Undeva există echipamentele pe care rulează modelul. Există o sursă de energie electrică și există, într-o formă sau alta, posibilitatea de a întrerupe funcționarea lui.</p>

<p>Dacă situația ar scăpa într-adevăr de sub control, nu am putea oare să mergem la panoul de control al centrului de date și să oprim totul?</p>

<p>Un astfel de gest ar putea opri o anumită instanță a unui model. Dar nu ar opri neapărat alte instanțe ale aceluiași model și nici nu ar anula deciziile sau acțiunile care au avut deja loc.</p>

<p>Mai mult decât atât, mă întreb dacă dificultatea va consta întotdeauna în posibilitatea tehnică de a opri un sistem.</p>

<p>Îmi imaginez o societate în care o parte semnificativă din activitatea economică, administrativă sau medicală depinde de sisteme de inteligență artificială. O societate în care acestea au devenit atât de utile încât renunțarea la ele ar presupune costuri pe care oamenii nu mai sunt dispuși să le suporte.</p>

<p>Cine ar lua atunci decizia de a le opri? Și cine ar fi dispus să își asume consecințele acestei decizii?</p>

<p>Mă gândesc la evenimentele din noaptea de 15 spre 16 decembrie 2026, când două obiecte aeriene, primul descris în comunicatul MApN drept dispozitiv aerostatic de mare altitudine, au generat neliniște în România. Din perspectiva omului care urmărea evenimentele din fața televizorului, soluția putea părea cât se poate de simplă. Aveam capacitatea tehnică de a distruge obiectele respective și tot ceea ce părea să ne mai lipsească era cineva dispus să apese pe un buton.</p>

<p>Numai că omul acesta nu avea neapărat cunoștință de procedurile militare din spatele unei asemenea decizii. Nu știa cu certitudine natura obiectului, ce transporta, ce alte elemente s-ar fi putut afla în zona intervenției, ce s-ar fi putut împrăștia în atmosferă, unde ar fi putut cădea resturile sale și ce consecințe ar fi putut avea intervenția asupra populației.</p>

<p>În <a href="https://www.mapn.ro/cpresa/19522_informa%C8%9Bie-de-presa" target="_blank" rel="noopener noreferrer">comunicatul său din 16 decembrie</a>, Ministerul Apărării Naționale preciza că piloții aveau autorizarea necesară, dar că intervenția nu putea fi efectuată înainte de îndeplinirea condițiilor de siguranță pentru populație și de gestionare a consecințelor.</p>

<p>Ceea ce pentru unul reprezenta o simplă apăsare de buton, pentru celălalt reprezenta asumarea consecințelor previzibile ale acelei acțiuni.</p>

<p>Mă întreb dacă nu cumva fac și eu același lucru atunci când îmi imaginez că, în eventualitatea pierderii controlului asupra inteligenței artificiale, ar fi suficient ca cineva să meargă în centrul de date și să întrerupă alimentarea cu energie electrică.</p>

<p>Într-un asemenea scenariu, oare nu ar fi posibil ca aceeași infrastructură să deservească și un sistem de inteligență artificială de care depinde funcționarea unei întregi secții de terapie intensivă, iar în absența unor sisteme independente care să preia imediat acea funcție, oprirea lui să pună în pericol viețile unor pacienți? Sau să deservească sisteme de care depind distribuția energiei electrice, transportul ori alte servicii esențiale societății?</p>

<p>Dacă, prin încercarea de a împiedica producerea unei catastrofe, aș putea declanșa o alta, cât de ușor mi-ar mai fi să iau decizia pe care, privind lucrurile din exterior, o consideram atât de evidentă?</p>

<p>Și oare, dacă aș fi eu omul care ar trebui să apese acel buton, nu mi-aș dori să beneficiez de aceeași înțelegere pe care, privind lucrurile din exterior, poate că nu aș fi fost dispus să o ofer celui care trebuia să ia decizia de a distruge un balon aflat în spațiul aerian al României?</p>

<p>Poate că butonul există. Poate că există și cineva autorizat să îl apese. Dar asta nu înseamnă că decizia de a-l apăsa este atât de simplă pe cât îmi imaginez eu.</p>

<figure>
  <img src="/images/blog/inteligenta-artificiala-frica-umana-si-iluzia-controlului-butonul-de-oprire.webp" alt="Mâna unui om ezită deasupra unui buton roșu de oprire, în fața monitoarelor care arată o secție ATI, o rețea electrică și un oraș funcțional." width="1672" height="941" loading="lazy" decoding="async" />
  <figcaption>A avea puterea de a opri un sistem nu înseamnă a putea face acest lucru fără consecințe.</figcaption>
</figure>

<p><strong>Poate că am putea ajunge să pierdem controlul asupra inteligenței artificiale fără ca aceasta să facă vreodată un efort conștient pentru a ni-l lua.</strong> Ar fi suficient ca noi, în căutarea confortului, a eficienței și a avantajelor pe care ni le oferă, să renunțăm treptat la capacitatea de a funcționa fără ea.</p>

<p>Nu cred că asta elimină posibilitatea ca inteligența artificială să genereze riscuri pe care nu le-am mai întâlnit. Ar fi la fel de naiv să presupunem că o inteligență construită diferit de a noastră se va comporta întotdeauna asemenea nouă. Și, chiar acolo unde comportamentele ne sunt familiare, viteza și amploarea cu care un sistem poate acționa schimbă problema.</p>

<p>Dar, atunci când citesc despre toate modurile în care inteligența artificială ar putea deveni periculoasă, constat că multe dintre scenariile respective nu îmi sunt deloc străine.</p>

<p>Nu aveam nevoie de inteligență artificială pentru a manipula oameni, pentru a-i supraveghea, pentru a concentra puterea sau pentru a construi sisteme în care cei care iau deciziile nu mai răspund în fața celor care suportă consecințele lor. Toate aceste lucruri au existat înaintea ei.</p>

<p>În același timp, tot noi suntem cei care căutăm să-i dăm mai multă autonomie, să îndepărtăm intervenția umană din cât mai multe procese și să ne asigurăm că poate îndeplini sarcini din ce în ce mai complexe fără să ne mai solicite ajutorul.</p>

<p>Vrem o inteligență suficient de independentă încât să nu mai depindă de noi și, în același timp, suficient de dependentă încât să nu putem pierde niciodată controlul asupra ei.</p>

<p>Pe vremea când activam în vânzări am învățat că un lucru care se întâmplă la un moment dat este adesea consecința unui număr variabil de decizii luate anterior. Faptul că rezultatul devine vizibil astăzi nu înseamnă că procesul care l-a determinat a început tot astăzi.</p>

<p>Mă gândesc atunci la criza morală despre care vorbim în prezent și pe care, în numeroase discuții, o asociem inteligenței artificiale. Este aceasta o criză pe care AI-ul a generat-o, una pe care o amplifică sau una pe care existența inteligenței artificiale ne face să o observăm mai ușor?</p>

<p>Și mă mai întreb dacă nu cumva inteligența artificială este și unul dintre subiectele cel mai ușor de marketat în momentul de față. Asocierea unui subiect cu AI-ul, fie printr-o analogie, fie printr-o comparație, poate atrage atenția asupra lui. Iar acolo unde atragerea atenției face parte dintr-un model de business, aceasta poate fi un mijloc prin care se urmărește generarea de încasări.</p>

<p>Nu înseamnă că orice titlu alarmist generează încasări și nici că fiecare avertisment cu privire la inteligența artificială are la bază un interes financiar. Dar avem suficiente motive să ne întrebăm în ce măsură interesele economice influențează felul în care ne sunt prezentate atât promisiunile, cât și pericolele acestei tehnologii.</p>

<p>Poate să ne fie vândut atât viitorul de care ne dorim să beneficiem, cât și protecția împotriva viitorului de care ne temem.</p>

<figure>
  <img src="/images/blog/inteligenta-artificiala-frica-umana-si-iluzia-controlului-frica-pusa-in-vanzare.webp" alt="Un bărbat se reflectă în două vitrine comerciale: una prezintă un viitor prosper asistat de AI, cealaltă produse de protecție tehnologică." width="1672" height="941" loading="lazy" decoding="async" />
  <figcaption>Ne poate fi vândut atât viitorul de care ne dorim să beneficiem, cât și protecția împotriva viitorului de care ne temem.</figcaption>
</figure>

<p>Iar dacă inteligența artificială nu ar fi apărut, câte dintre problemele morale pe care i le atribuim astăzi ar fi dispărut cu adevărat?</p>

<p>Mă întorc acum la matematicianul de la început. La omul ale cărui capacități intelectuale mi le-am imaginat atunci când am încercat să înțeleg cum funcționează un model lingvistic.</p>

<p>Dacă aș întâlni un om capabil să rezolve toate acele probleme, să proceseze atât de multe informații și să ia decizii cu o viteză pe care eu nu aș putea să o egalez, nu cred că prima mea reacție ar fi să mă tem de inteligența lui. Mai degrabă m-aș întreba ce ar alege să facă cu ea, ce putere i-ar oferi ceilalți oameni și ce s-ar mai putea întâmpla odată ce a dobândit-o.</p>

<p>Iar acum mă întreb dacă nu cumva tocmai aceste întrebări sunt cele pe care ni le punem în legătură cu inteligența artificială.</p>

<p><strong>Oare ne este teamă de AI pentru că nu știm cât de departe poate ajunge sau pentru că, privind ceea ce ar putea deveni, începem să înțelegem cât de departe poate ajunge omul, de fapt?</strong></p>
`,
} satisfies NewPost;
