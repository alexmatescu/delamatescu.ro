import type { LabArticleMeta } from "@/data/lab-seo";

/**
 * Metadate tehnice ale documentului sursă
 * (src/content/lab/articles/43.cine-ii-da-voie-agentului-sa-actioneze.md).
 * Folosite doar pentru SEO/structured data — nu sunt afișate în conținutul paginii.
 */
export const agentulVoieMeta: LabArticleMeta = {
  title:
    "Cine îi dă voie agentului să acționeze? De la autorizațiile imperiale la autonomia AI",
  seoTitle: "Cine îi dă voie agentului să acționeze?",
  description:
    "Cine dă dreptul de a acționa și cine răspunde: de la tăblițele de autoritate mongole și o fraudă prin telegraf din 1834 la permisiunile agenților AI.",
  canonical:
    "https://delamatescu.ro/lab/articole/cine-ii-da-voie-agentului-sa-actioneze",
  category: "AI Ecosystem",
  articleType: "Analiză",
  datePublished: "2027-01-02T21:15:04+02:00",
  dateModified: "2027-01-02",
  lastReviewed: "2027-01-02",
  image: {
    url: "https://delamatescu.ro/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-coperta-paiza-accesul-se-decide.webp",
    alt: "Un mesager prezintă o paiza unui om de la intrarea unui popas; în fundal, un îngrijitor ține un cal pregătit.",
  },
  about: [
    {
      name: "autorizare și permisiuni pentru agenți AI",
    },
    {
      name: "securitatea sistemelor cu modele de limbaj",
    },
    {
      name: "răspundere și guvernanță",
    },
  ],
  keywords: [
    "paiza",
    "tăblițe de autoritate",
    "Imperiul Mongol",
    "telegraful Chappe",
    "frauda fraților Blanc",
    "prompt injection",
    "least privilege",
    "autorizare",
    "agenți AI",
    "răspundere",
  ],
  citations: [
    {
      name: "The Metropolitan Museum of Art, Safe Conduct Pass (Paiza) with Inscription in Phakpa Script, China, dinastia Yuan, sfârșitul secolului al XIII-lea, fier cu încrustații de argint, nr. de inventar 1993.256",
      url: "https://www.metmuseum.org/art/collection/search/39624",
    },
    {
      name: "Christopher P. Atwood, Mongol Messenger's Badge (Paiza or Gerege) in Pakpa Script: Signs of Authority in the Mongol Empire, Project Himalayan Art, Rubin Museum of Art, 2023",
      url: "https://rubinmuseum.org/projecthimalayanart/essays/mongol-messengers-badge-paiza-or-gerege-in-pakpa-script/",
    },
    {
      name: "Márton Vér, The postal system of the Mongol Empire in northeastern Turkestan, teză de doctorat, Universitatea din Szeged, 2016, pp. 46–49 și 281",
      url: "https://doktori.bibl.u-szeged.hu/id/eprint/2926/19/Marton.Ver..PDF",
    },
    {
      name: "Marco Polo, The Travels of Marco Polo, vol. 1, cartea a II-a, cap. VII și XXVI, traducere Henry Yule, ediția Henri Cordier",
      url: "https://www.gutenberg.org/ebooks/10636",
    },
    {
      name: "Guillaume de Rubrouck, relatarea călătoriei din 1253–1255, în The Journey of William of Rubruck to the Eastern Parts of the World, 1253–55, traducere W. W. Rockhill, Hakluyt Society, 1900, pp. 178–181",
      url: "https://archive.org/details/journeywilliamr00rockgoog",
    },
    {
      name: "Anne Kolb, „Transport in Thracia”, în Proceedings of the First International Roman and Late Antique Thrace Conference, Bulletin of the National Archaeological Institute XLIV, Sofia, 2018, pp. 269–278 (aici pp. 274–275)",
      url: "https://www.academia.edu/38242965/Transport_in_Thracia",
    },
    {
      name: "M. Jones, D. Hardt, The OAuth 2.0 Authorization Framework: Bearer Token Usage, RFC 6750, IETF, octombrie 2012, rezumatul, §1.2 și §3.1 (eroarea insufficient_scope)",
      url: "https://www.rfc-editor.org/rfc/rfc6750.txt",
    },
    {
      name: "Model Context Protocol, Specification, versiunea 2026-07-28, secțiunea Authorization (Protocol Requirements, Scope Selection Strategy, Token Audience Binding and Validation, Scope Challenge Handling)",
      url: "https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization",
    },
    {
      name: "NIST, Computer Security Resource Center, Glossary: least privilege, definiția după NIST SP 800-12 Rev. 1 și CNSSI 4009-2022",
      url: "https://csrc.nist.gov/glossary/term/least_privilege",
    },
    {
      name: "Anthropic, Computer use tool, documentația platformei, secțiunea Security considerations",
      url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool",
    },
    {
      name: "Warren Weaver, The Mathematics of Communication, Scientific American 181(1), iulie 1949, pp. 11–15, aici p. 11",
      url: "https://mt-archive.net/50/SciAm-1949-Weaver.pdf",
    },
    {
      name: "Maxime Du Camp, Le Télégraphe et l'administration télégraphique, Revue des Deux Mondes, perioada a 2-a, tomul 68, 1867, pp. 457–497",
      url: "https://fr.wikisource.org/wiki/Le_T%C3%A9l%C3%A9graphe_et_l%E2%80%99administration_t%C3%A9l%C3%A9graphique",
    },
    {
      name: "Musée de La Poste, Postes, télégraphes et téléphones, fișă pedagogică",
      url: "https://boutique.museedelaposte-lcl.net.extra.laposte.fr/system/files/fp_postes-telegraphes-telephones.pdf",
    },
    {
      name: "OWASP Gen AI Security Project, LLM01:2025 Prompt Injection, din OWASP Top 10 for LLM Applications 2025",
      url: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/",
    },
    {
      name: "Kai Greshake, Sahar Abdelnabi, Shailesh Mishra, Christoph Endres, Thorsten Holz, Mario Fritz, Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection, arXiv:2302.",
      url: "https://arxiv.org/abs/2302.12173",
    },
    {
      name: "OWASP Gen AI Security Project, LLM06:2025 Excessive Agency, din OWASP Top 10 for LLM Applications 2025",
      url: "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/",
    },
    {
      name: "Anthropic, Detecting and countering misuse of AI: September 2026, raport de securitate",
      url: "https://www.anthropic.com/threat-intelligence-report-september-2026",
    },
    {
      name: "Civil Resolution Tribunal (Columbia Britanică), Moffatt v. Air Canada, 2024 BCCRT 149, 14 februarie 2024, §27",
      url: "https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do",
    },
    {
      name: "Suetonius, Viața lui Augustus 49.3, traducere Loeb Classical Library (1913)",
      url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Augustus*.html",
    },
  ],
  faq: [],
  pinterest: {
    "/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-coperta-paiza-accesul-se-decide.webp":
      { fraza: "Cine i-a dat-o? Ce îi permitea și ce nu?" },
    "/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-cheia-drepturile-si-mandatul.svg":
      { fraza: "Accesul la cont nu stabilește însă și limitele mandatului." },
    "/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-01-tours-marturisirea-lui-lucas.webp":
      { fraza: "frauda nu a fost prinsă de controalele rețelei" },
    "/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-02-paris-renta-si-manusile-albe.webp":
      { fraza: "dacă urca, mănuși albe sau un fular" },
    "/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-03-tours-guibout-telegraful-chappe.webp":
      { fraza: "Guibout nu a fost păcălit, ci cumpărat." },
    "/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-instructiunea-si-controlul-actiunii.svg":
      {
        fraza:
          "Ce are voie sistemul să facă trebuie stabilit și aplicat înainte.",
      },
  },
};

export const agentulVoieHtml = `
<p><a href="/despre" rel="author">Alex Matescu</a> · Fondator și coordonator <a href="/lab">AI Visibility Lab</a></p>
<p>Ultima verificare factuală: <time datetime="2027-01-02">2 ianuarie 2027</time></p>
<figure>
  <img src="/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-coperta-paiza-accesul-se-decide.webp" alt="Un mesager prezintă o paiza unui om de la intrarea unui popas; în fundal, un îngrijitor ține un cal pregătit." />
  <figcaption>Ilustrație conceptuală, generată cu AI, a prezentării unui semn de autoritate la un popas al rețelei mongole. Nu reprezintă o procedură documentată sau un exemplar muzeal reprodus fidel.</figcaption>
</figure>
<p><em>Documentare încheiată la 13 decembrie 2026, text revizuit ultima dată la 2 ianuarie 2027. Analiză editorială bazată pe obiecte muzeale, relatări de călători, cercetare istorică, o decizie judiciară, standarde și documentație tehnică publică; nu este un experiment al AI Visibility Lab.</em></p>
<nav class="article-toc" aria-labelledby="cuprins">
<p id="cuprins" class="article-toc-title">Cuprins</p>
<ol>
<li><a href="#tablita-nu-dadea-un-singur-drept">Tăblița nu dădea un singur drept</a></li>
<li><a href="#cine-avea-voie-sa-ceara-caii">Cine avea voie să ceară caii</a></li>
<li><a href="#o-cheie-care-deschide-numai-anumite-usi">O cheie care deschide numai anumite uși</a></li>
<li><a href="#de-la-a-propune-la-a-face">De la a propune la a face</a></li>
<li><a href="#manusile-cenusii-de-la-tours">Mănușile cenușii de la Tours</a></li>
<li><a href="#cand-eroarea-devine-fapta">Când eroarea devine faptă</a></li>
<li><a href="#aceeasi-autorizatie-doua-misiuni">Aceeași autorizație, două misiuni</a></li>
<li><a href="#lantul-raspunderii">Lanțul răspunderii</a></li>
<li><a href="#cand-drumul-traieste-mai-mult-decat-regulile">Când drumul trăiește mai mult decât regulile</a></li>
<li><a href="#cum-se-recunoaste-administrarea-responsabila">Cum se recunoaște administrarea responsabilă</a></li>
<li><a href="#curierul-si-cheia">Curierul și cheia</a></li>
<li><a href="#surse-si-metodologie">Surse și metodologie</a><ol>
<li><a href="#nota-de-volatilitate">Notă de volatilitate</a></li></ol></li>
<li><a href="#istoricul-versiunilor">Istoricul versiunilor</a></li>
</ol>
</nav>

<p>Placa e rotundă, de fier, înaltă de 18 centimetri, cu literele decupate prin metal și umplute cu argint, așa că ies în relief pe ambele fețe, iar pe spate inscripția apare în oglindă. Sunt scrise într-un alfabet creat la curtea lui Kublai Han de un călugăr tibetan, Phakpa, ca să poată fi scrise cu el toate limbile imperiului. Obiectul, datat spre sfârșitul secolului al XIII-lea, se află în colecția Muzeului Metropolitan de Artă din New York, iar fișa muzeului traduce inscripția astfel: „Prin puterea Cerului Veșnic, un edict al Împăratului [Hanului]. Cine nu are respect va fi vinovat.” <sup><a href="#fn-1">1</a></sup><sup><a href="#fn-2">2</a></sup></p>
<p>Inscripția nu numește pe nimeni și nu spune cine poartă placa, unde merge sau de ce, ci doar de unde vine puterea și ce pățește cine nu o recunoaște. Istoricul Christopher Atwood, care a scris despre acest obiect, explică ce însemna el pe drum: tăblițele de acest tip erau date mesagerilor și le dădeau dreptul la adăpost, hrană, cai proaspeți și escortă, de la o stație la alta a rețelei de poștă. În imperiu erau cunoscute mai ales ca <em>paiza</em>, lectura persană a cuvântului chinezesc pentru „tăbliță”, iar numele mongol, <em>gerege</em>, „ceea ce dă mărturie”, apare doar în textele scrise în mongolă. <sup><a href="#fn-2">2</a></sup></p>
<p>Pe tăblițele mongole păstrate ale demnitarilor, formula de încheiere mergea mai departe: cine nu respecta decretul „va fi pedepsit, va muri”. Atwood arată că, în reformele lui Kublai, inscripția a fost simplificată și nu mai spune „va muri”. <sup><a href="#fn-2">2</a></sup></p>
<p>Să ne oprim la poarta unei stații, în clipa în care cineva arată o asemenea tăbliță și cere un cal. Cine i-a dat-o? Ce îi permitea și ce nu? Cine răspundea dacă o folosea greșit? Aceleași întrebări se pun astăzi despre un program căruia îi dăm voie să trimită un mesaj, să facă o rezervare sau o plată în numele nostru, și le urmăresc mai departe în trei cazuri: tăblița arată cum era recunoscută o autorizare și unde se oprea ea, frauda de la Tours arată ce se întâmplă când un participant al rețelei e cumpărat, iar asistentul de e-mail din scenariul OWASP arată ce poate face o permisiune mai largă decât sarcina.</p>
<h2 id="tablita-nu-dadea-un-singur-drept">Tăblița nu dădea un singur drept</h2>
<p>Nu toate tăblițele deschideau aceleași uși. Istoricul chinez Dang Baohai, care a studiat exemplarele păstrate, distinge trei feluri: tăblițele de poștă, care permiteau folosirea rețelei, tăblițele deținătorilor de funcții, mai ales ale comandanților militari, și tăblițele pentru patrulă și pentru drumurile de noapte. <sup><a href="#fn-3">3</a></sup> Potrivit lui Atwood, tăblița de mesager trebuia folosită numai pe drumurile poștei. Cea de rang mai înalt, dată comandanților, conducătorilor locali, supraveghetorilor numiți de mongoli, dar și negustorilor care lucrau cu bani ai casei imperiale și clericilor religiilor recunoscute, dădea dreptul de a cere bunuri și servicii de la oricine, nu doar de la stații. Venea însoțită de un decret cu sigiliu roșu, care spunea de ce primise posesorul tăblița și cât de departe mergea puterea ei. <sup><a href="#fn-2">2</a></sup></p>
<p>Marco Polo descrie același sistem din afară: căpitanii de o sută și de o mie aveau tăblițe de argint sau de aur, comandantul de zece mii una cu cap de leu, iar toți primeau și împuterniciri scrise, „cu toate puterile și privilegiile lor”. Cei mai mari baroni primeau o tăbliță cu gerfalconi, cu care puteau lua, pentru un mesager al lor, caii oricui, „fie el chiar rege”. <sup><a href="#fn-4">4</a></sup> În alt capitol, Polo pune tăblița cu gerfalcon la curierii urgenți, care, dacă le cădea calul, puteau da jos de pe cal pe oricine întâlneau pe drum. „Nimeni nu îndrăznește să refuze.” <sup><a href="#fn-4">4</a></sup> Potrivit lui Atwood, Kublai a creat în 1261 o treaptă nouă, pentru poșta de urgență, marcată nu cu un cap de tigru, ci cu un gerfalcon. <sup><a href="#fn-2">2</a></sup> Asemenea tăblițe sunt cunoscute numai din izvoare scrise, pentru că niciuna nu s-a păstrat. <sup><a href="#fn-3">3</a></sup></p>
<p>Tăblița nici nu era întotdeauna necesară, cum am văzut în primul episod, nici nu ajungea de una singură. Potrivit unor reglementări chinezești ale poștei, păstrate într-o mare compilație de la începutul dinastiei Ming și citate de istoricul Márton Vér, cine folosea poșta avea nevoie și de tăbliță, și de o autorizație scrisă. Actele erau emise la niveluri diferite: ordinele locale de aprovizionare, în uigură, erau valabile pe o arie mică și adesea pentru o singură ocazie, iar decretele mongole emise la vârf, pentru teritorii întregi. Vér vorbește despre un sistem de autorizări „foarte complex”. <sup><a href="#fn-3">3</a></sup></p>
<p>Iar semnul de autoritate funcționa doar acolo unde era recunoscut. Potrivit lui Dang, tăblițele rotunde scrise în alfabetul lui Phakpa erau folosite numai în teritoriile dinastiei Yuan, pentru că celelalte hanate mongole nu acceptau acest alfabet. <sup><a href="#fn-3">3</a></sup> Franciscanul Guillaume de Rubrouck, aflat în 1254 la curtea marelui han Möngke, povestește un caz care arată o altă limită. Un cleric din Acra, care își spunea Raymond, dar se numea de fapt Theodulus, se prezentase la han drept om care poate duce soli la regele Franței și la papă. Möngke i-a dat un sol, iar solului i-a dat „bula” lui, o placă de aur pe care era scris ordinul hanului: „Cine o poartă poate porunci ce vrea, și se va face fără întârziere.” Ajuns la Vatatzes, împăratul bizantin de la Niceea, Theodulus a fost întrebat dacă are scrisori de la papă, de vreme ce conducea soli, și, cum n-avea, Vatatzes l-a aruncat în închisoare și i-a luat tot ce strânsese. Solul a murit acolo, iar placa a fost trimisă înapoi hanului. <sup><a href="#fn-5">5</a></sup> Relatarea nu spune ce greutate a avut placa la Niceea, ci doar că semnul dat solului nu a ținut locul scrisorilor pe care Vatatzes i le cerea lui Theodulus. Un semn de autoritate nu dovedea toate calitățile invocate de cei care călătoreau cu purtătorul lui.</p>
<h2 id="cine-avea-voie-sa-ceara-caii">Cine avea voie să ceară caii</h2>
<p>Regulile existau, dar erau încălcate din primele decenii. Istoricul Adam Silverstein a descris trei abuzuri care au dus la reformele marelui han Möngke din 1251, valabile, observă Vér, pentru toată existența rețelei: tăblițele emise de conducătorii anteriori rămâneau în uz, așa că tot mai mulți oameni fără drept foloseau poșta și o blocau, animalele și hrana erau luate de la localnici și de la călătorii obișnuiți, iar negustorii foloseau rețeaua peste măsură. <sup><a href="#fn-3">3</a></sup> În teorie, scrie Atwood, toate tăblițele se retrăgeau la moartea unui mare han și la urcarea pe tron a altuia, însă în practică regula era adesea ignorată. <sup><a href="#fn-2">2</a></sup></p>
<p>Möngke a răspuns prin restrângere: le-a luat tăblițele asociațiilor de negustori, a limitat folosirea poștei la prinți și la înalți demnitari, numai în misiuni oficiale, cu un număr fix de cai și de provizii, și le-a interzis să părăsească drumurile poștei ca să intre în sate sau orașe unde nu aveau treabă oficială. <sup><a href="#fn-3">3</a></sup> Măsuri asemănătoare au revenit sub Kublai și, în Iranul mongol, sub Ghazan, care a limitat și el numărul tăblițelor valabile. Vér trage o concluzie simplă: faptul că restrângerea accesului revine mereu printre scopurile reformelor arată că regulile nu erau întotdeauna respectate. <sup><a href="#fn-3">3</a></sup></p>
<p>Problema nu era mongolă, pentru că, cu peste o mie de ani înainte, cine folosea transportul de stat roman avea nevoie de un permis, numit <em>diploma</em>. Istorica Anne Kolb arată că abuzurile veneau mai ales de la călători, care cereau mai multe mijloace de transport decât le dădea permisul sau servicii care nu li se cuveneau, iar împărații au răspuns, se pare, reluând la intervale regulate aceleași reguli. În anul 132, Hadrian a aflat la Maroneia, în Tracia, că unii călători cereau cazare gratuită în oraș, iar edictul lui le amintea că hanurile din oraș nu se aflau pe drumul public, singurul traseu autorizat, și că trebuiau să folosească stațiile din afara orașului. <sup><a href="#fn-6">6</a></sup> Peste un mileniu, Möngke avea să le interzică solilor mongoli să intre în satele din afara drumului poștei.</p>
<p>Existau și forme de control, pentru că într-o versiune a textului lui Polo, la fiecare post al alergătorilor un grefier notează ora sosirii și a plecării fiecărui curier, iar alți funcționari fac inspecții lunare și îi pedepsesc pe alergătorii care și-au făcut prost treaba. <sup><a href="#fn-4">4</a></sup> Privilegiul avea și un revers: decretele de scutire, date mai ales comunităților religioase, îi apărau pe posesori de rechizițiile celorlalți. Atwood le numește, alături de tăblițe, monumente ale privilegiilor clasei conducătoare: dreptul de a cere de la alții și dreptul de a nu da nimic. <sup><a href="#fn-2">2</a></sup></p>
<h2 id="o-cheie-care-deschide-numai-anumite-usi">O cheie care deschide numai anumite uși</h2>
<p>Un sistem informatic pune două întrebări diferite: prima, cine ești, ține de <em>autentificare</em>, iar a doua, ce ai voie să faci, ține de <em>autorizare</em>. Un program care lucrează în numele unui om, cum e un agent AI, primește adesea dreptul de acces sub forma unui <em>token</em>, un șir de caractere pe care îl prezintă serviciului la fiecare cerere, ca pe o cheie.</p>
<p>Un standard al internetului din 2012 definește „tokenul la purtător” (<em>bearer token</em>) printr-o singură proprietate: oricine îl are îl poate folosi, la fel ca oricine altcineva care îl are, fără să dovedească faptul că deține o cheie criptografică. De aceea, adaugă standardul, un asemenea token trebuie protejat de dezvăluire. <sup><a href="#fn-7">7</a></sup> Rubrouck ar fi recunoscut ideea: „Cine o poartă poate porunci ce vrea.” <sup><a href="#fn-5">5</a></sup></p>
<p>Asemănările merg mai departe, ca funcție, nu ca mecanism. Specificația Model Context Protocol (MCP), unul dintre protocoalele prin care aplicațiile AI se conectează la instrumente și la date, prevede, pentru conexiunile prin HTTP la serverele care cer autorizare (opțională în protocol), tokenuri cu <em>domenii de acces</em> (în engleză, <em>scopes</em>), astfel că un token poate permite, de pildă, doar citirea unor fișiere. Specificația le recomandă aplicațiilor să solicite numai domeniile necesare operației și le obligă pe servere să verifice că tokenul a fost emis anume pentru ele, iar dacă tokenului îi lipsesc domeniile cerute de o operație, serverul ar trebui să refuze cererea. <sup><a href="#fn-8">8</a></sup> Este principiul pe care institutul american de standarde NIST îl numește <em>least privilege</em>, privilegiul minim: un sistem trebuie să restrângă drepturile utilizatorilor, „sau ale proceselor care acționează în numele utilizatorilor”, la minimul necesar sarcinii. <sup><a href="#fn-9">9</a></sup></p>
<p>Tăblița de poștă, bună doar pe drumurile poștei, seamănă cu un domeniu de acces restrâns. Tăblița scrisă într-un alfabet pe care celelalte hanate nu-l acceptau seamănă cu un token valabil doar la serviciul pentru care a fost emis. Tăblițele domniilor anterioare, rămase în circulație, seamănă cu cheile pe care nu le-a revocat nimeni.</p>
<p>Analogia are însă limite clare. Tăblița era verificată de oameni, la stație, care o puteau cântări, puteau refuza sau raporta, pe când un token e verificat de un program, în două trepte: dacă e valid și dacă drepturile asociate lui permit operația cerută. Standardul din 2012 are un răspuns anume pentru cererea care „are nevoie de privilegii mai mari” decât cele date de token. <sup><a href="#fn-7">7</a></sup> Tăblița nu autentifica pe nimeni în sens criptografic: cine o avea în mână părea îndreptățit, iar puterea ei exactă o stabileau decretele și autorizațiile scrise care o însoțeau. <sup><a href="#fn-2">2</a></sup><sup><a href="#fn-3">3</a></sup> Mai ales, purtătorul ei era un om care hotăra singur ce face cu ea, în timp ce un agent acționează pe baza unor instrucțiuni pe care le interpretează, iar instrucțiunile, cum vom vedea, nu vin întotdeauna de la cine credem.</p>
<h2 id="de-la-a-propune-la-a-face">De la a propune la a face</h2>
<p>Să luăm un exemplu ipotetic. Cineva îi cere unui agent să-i găsească o cameră de hotel pentru o conferință, să compare prețurile și să rezerve varianta cea mai potrivită. Căutarea și comparația produc informație, o listă, un tabel sau o recomandare, pe care omul o poate citi și respinge, însă rezervarea și plata sunt altceva, pentru că schimbă ceva în lume, pentru hotel, pentru bancă, pentru cel care plătește. Ca agentul să ajungă până acolo, trebuie îndeplinite condiții precise: instrumentele potrivite conectate, acces la un cont și la un mijloc de plată, o interfață care permite operația. Nu orice asistent AI face așa ceva și nu în orice aplicație. Lanțul de mecanisme prin care un sistem trece de la recomandare la tranzacție a fost analizat separat în <a href="/lab/articole/de-la-mentionare-la-tranzactie-ce-inseamna-agentic-visibility">De la menționare la tranzacție</a>.</p>
<p>Cel puțin un furnizor trage linia în același loc. Documentația Anthropic pentru instrumentul care îi permite modelului să folosească un calculator recomandă ca un om să confirme deciziile care pot avea „consecințe semnificative în lumea reală” și sarcinile care cer consimțământ explicit, precum finalizarea unei tranzacții financiare sau acceptarea unor termeni și condiții. <sup><a href="#fn-10">10</a></sup></p>
<p>Accesul la cont nu stabilește însă și limitele mandatului. În exemplul nostru, verificările sunt trei: tokenul e valid pentru serviciul de rezervări, drepturile lui permit rezervarea, nu doar citirea ofertelor, iar rezervarea respectă perioada, bugetul și condițiile cerute de om. Dacă una nu trece, agentul se oprește sau cere lămuriri, iar confirmarea, când e cerută, trebuie să privească rezervarea concretă, cu hotelul, datele, prețul și condițiile ei, nu un „da” general. A treia verificare ține de exemplul nostru, nu de vreun standard.</p>
<figure>
  <img loading="lazy" src="/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-cheia-drepturile-si-mandatul.svg" alt="Trei verificări pentru o rezervare: token valid pentru serviciu, drepturi pentru rezervare și respectarea perioadei, bugetului și condițiilor cerute. O verificare nereușită oprește execuția sau cere clarificare." />
  <figcaption>Exemplu ipotetic. Validitatea accesului, dreptul de a executa operația și limitele cererii sunt verificări distincte. Confirmarea, când este necesară, privește rezervarea concretă.</figcaption>
</figure>
<p>Al treilea și al patrulea episod au urmat cele trei niveluri ale comunicării descrise de Warren Weaver în 1949, până la ultimul, al efectului: mesajul înțeles produce sau nu ce voia expeditorul? <sup><a href="#fn-11">11</a></sup> Pentru un agent, comportamentul nu mai e al unui om care a citit un mesaj, ci operația executată chiar de sistem. Aici se oprește însă cadrul lui Weaver, care măsoară efectul față de ce a dorit expeditorul și nu întreabă dacă expeditorul avea dreptul să-l dorească, dacă instrucțiunea venea într-adevăr de la el și nici cine răspunde când comportamentul țintește pe altcineva. Acestea nu mai sunt probleme de comunicare, ci de autoritate.</p>
<h2 id="manusile-cenusii-de-la-tours">Mănușile cenușii de la Tours</h2>
<p>Al treilea episod al seriei a pomenit în trecere frauda fraților Blanc, ca exemplu de semn străin strecurat într-o rețea care nu înțelegea ce transmite, însă detaliile ei arată mai mult decât atât.</p>
<p>Descrierea completă e a jurnalistului Maxime Du Camp, într-un articol din 1867. În mai 1836, directorul telegrafului din Tours a fost informat că Guibout și Lucas, operatorii postului nr. 4, aflat pe clădirea primăriei, foloseau semnalele pe ascuns, iar în timpul anchetei Lucas, bolnav și aproape de moarte, a mărturisit tot. <sup><a href="#fn-12">12</a></sup> În scena imaginată aici, telegraful se vede prin fereastră, între Lucas și omul care îi ascultă mărturisirea.</p>
<figure>
  <img loading="lazy" src="/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-01-tours-marturisirea-lui-lucas.webp" alt="Lucas, sprijinit pe perne, vorbește cu un bărbat care ține o pană deasupra unui carnet. La fereastră se vede un telegraf optic." />
  <figcaption>Tours, mai 1836. Potrivit lui Du Camp, Lucas a mărturisit în timpul anchetei că semnalele erau folosite pe ascuns. <sup><a href="#fn-12">12</a></sup> Scenă imaginată cu AI (ChatGPT), în scop ilustrativ.</figcaption>
</figure>
<p>Mecanismul era acesta: un agent al fraților François și Joseph Blanc, speculanți la bursă din Bordeaux, urmărea la Paris cursul rentei de 3% și, dacă renta scădea, îi trimitea lui Guibout prin poștă o pereche de mănuși sau de ciorapi cenușii, iar dacă urca, mănuși albe sau un fular. <sup><a href="#fn-12">12</a></sup> În ilustrație, vestea că renta a crescut stă pe hârtia de împachetat, gata de trimis la Tours.</p>
<figure>
  <img loading="lazy" src="/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-02-paris-renta-si-manusile-albe.webp" alt="Un bărbat consultă o foaie cu cotații lângă o pereche de mănuși albe pe hârtie de împachetat. Afară se vede o diligență." />
  <figcaption>Paris. O pereche de mănuși albe îi transmitea lui Guibout că renta crescuse. <sup><a href="#fn-12">12</a></sup> Scenă imaginată cu AI (ChatGPT), în scop ilustrativ. Cotațiile sunt fictive.</figcaption>
</figure>
<p>Imediat după sosirea diligenței poștale de la Paris, Guibout introducea în prima depeșă oficială spre Bordeaux un semnal fals convenit, apoi transmitea semnalul pentru „eroare”. <sup><a href="#fn-12">12</a></sup> În ilustrația postului de la Tours, mănușile au ajuns pe masa lui Guibout. De aici, vestea își continua drumul prin mișcarea brațelor telegrafului.</p>
<figure>
  <img loading="lazy" src="/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-03-tours-guibout-telegraful-chappe.webp" alt="Guibout acționează o manivelă sub brațele telegrafului optic. Pe masă se văd mănușile albe și registrul de semnale." />
  <figcaption>Tours, postul nr. 4. Guibout introducea semnalul convenit într-o depeșă oficială, apoi anunța o eroare. <sup><a href="#fn-12">12</a></sup> Scenă imaginată cu AI (ChatGPT), în scop ilustrativ. Poziția brațelor este orientativă.</figcaption>
</figure>
<p>Semnalul fals mergea totuși până la capătul liniei, repetat din post în post, iar la Bordeaux directorul îl scotea din depeșă, numai că acolo operatorul turnului Saint-Michel îl citise deja și îl comunicase unui funcționar al fraților Blanc. <sup><a href="#fn-12">12</a></sup> Între 22 august 1834 și 25 august 1836, frații au primit semnalul de 121 de ori, iar Guibout primea 300 de franci pe lună și 50 pentru fiecare semnal fals, într-o vreme în care câștiga un franc și jumătate pe zi. <sup><a href="#fn-12">12</a></sup> Muzeul Poștei din Paris confirmă, în linii mari, frauda și legea care i-a urmat. <sup><a href="#fn-13">13</a></sup></p>
<p>Două lucruri din acest mecanism au supraviețuit telegrafului. Primul: corectura de la capăt nu a oprit propagarea, pentru că depeșa ajungea curată la destinatarul oficial, dar cine citise semnalul înaintea punctului de control acționase deja. Al doilea: frauda se ascundea chiar în procedura de corectare a rețelei, unde un semnal urmat de „eroare” arăta ca o greșeală obișnuită de operator. Iar după relatarea lui Du Camp, frauda nu a fost prinsă de controalele rețelei, ci după aproape doi ani, printr-o informare și o mărturisire.</p>
<p>Analogia cu ce se numește astăzi <em>prompt injection</em>, injectarea de instrucțiuni, trebuie trasă cu grijă, pentru că Guibout nu a fost păcălit, ci cumpărat. Era un participant compromis, care primea instrucțiunile pe un canal paralel, prin poștă, și le executa știind ce face, pe când într-un atac de tip prompt injection sistemul nu e mituit, ci indus în eroare de un conținut străin. Proiectul de securitate OWASP, care publică o listă a principalelor riscuri pentru aplicațiile cu modele de limbaj, descrie varianta indirectă: modelul primește conținut din surse externe, cum ar fi pagini web sau fișiere, iar datele din acel conținut îi schimbă comportamentul în moduri neprevăzute. <sup><a href="#fn-14">14</a></sup> Cercetătorii care au demonstrat în 2023 atacuri de acest fel asupra unor aplicații reale au rezumat problema așa: aplicațiile care integrează modele de limbaj „estompează linia dintre date și instrucțiuni”. <sup><a href="#fn-15">15</a></sup> Documentația Anthropic citată mai sus o spune la fel de direct: în anumite situații, modelul urmează comenzi găsite în conținut, chiar când acestea contrazic instrucțiunile utilizatorului. <sup><a href="#fn-10">10</a></sup></p>
<p>Cazul Blanc seamănă mai mult cu o altă cauză din lista OWASP: un agent compromis, într-un sistem în care mai mulți agenți colaborează. <sup><a href="#fn-16">16</a></sup> Pentru ambele, cazul de la Tours arată ce se poate întâmpla când un participant compromis introduce un semnal pe care stațiile următoare îl retransmit, iar corectura vine după ce informația a fost deja citită. Cât de departe ajunge semnalul într-un sistem AI depinde de drepturile componentei compromise și de controalele de după ea.</p>
<h2 id="cand-eroarea-devine-fapta">Când eroarea devine faptă</h2>
<p>OWASP descrie, ca exemplu, un asistent personal care are acces la căsuța de e-mail a unui om ca să-i rezume mesajele primite, printr-o extensie aleasă de dezvoltator care poate și să trimită mesaje, iar un e-mail construit cu rea-intenție îi cere modelului să caute în căsuță informații sensibile și să le trimită atacatorului. <sup><a href="#fn-16">16</a></sup> Scenariul e ilustrativ, nu un incident raportat, dar arată cum se compun două probleme: o instrucțiune străină și o permisiune de care sarcina nu avea nevoie.</p>
<p>OWASP numește a doua problemă <em>excessive agency</em>, o putere de acțiune excesivă, și îi găsește trei rădăcini: funcții de prisos, permisiuni de prisos și autonomie de prisos. Important e că definiția nu depinde de cauză, pentru că vulnerabilitatea e cea care permite acțiuni dăunătoare ca răspuns la rezultate neașteptate, ambigue sau manipulate ale modelului, „indiferent ce anume” îl face să funcționeze greșit, fie o halucinație, o instrucțiune injectată sau un agent compromis. <sup><a href="#fn-16">16</a></sup></p>
<p>Aici se leagă firul seriei. Episodul anterior a arătat că, doar din răspunsul greșit, nu putem stabili întotdeauna unde a apărut eroarea: la sursă, la recuperare, la asociere, la interpretare sau în mai multe locuri deodată. Când răspunsul devine faptă, o verificare făcută abia după execuție poate veni prea târziu ca să prevină efectul. Ce are voie sistemul să facă trebuie stabilit și aplicat înainte. Măsurile propuse de OWASP pentru exemplul cu e-mailul sunt de acest tip și se aleg sau se combină după aplicație: o extensie care doar citește, deci fără funcția de trimitere; un token care permite doar citirea, deci serviciul refuză trimiterea; iar dacă aplicația redactează mesaje, utilizatorul verifică fiecare mesaj și apasă singur „trimite” sau îl respinge. <sup><a href="#fn-16">16</a></sup> Nu sunt etapele aceluiași drum: dacă funcția de trimitere lipsește, nu are nimeni ce confirma.</p>
<figure>
  <img loading="lazy" src="/images/lab/cine-ii-da-voie-agentului-sa-actioneze/e5-instructiunea-si-controlul-actiunii.svg" alt="Utilizatorul cere un rezumat al mesajelor, dar un e-mail conține o cerere străină de trimitere a datelor. Funcțiile limitate, permisiunile de citire și verificarea umană pot opri acțiunea propusă." />
  <figcaption>Schemă conceptuală după exemplul OWASP privind Excessive Agency. Controalele se aleg și se combină în funcție de aplicație. Nu reprezintă un incident real sau o garanție de securitate completă.</figcaption>
</figure>
<h2 id="aceeasi-autorizatie-doua-misiuni">Aceeași autorizație, două misiuni</h2>
<p>Rubrouck consemnează și ce i-a cerut Möngke solului pe care îl trimitea cu Theodulus: potrivit lui, interpretul de la acea audiență l-a auzit pe han spunând: „Mergi cu omul acesta; cercetează bine drumurile, țara, orașele, oamenii și armele lor.” <sup><a href="#fn-5">5</a></sup> Sub aceeași placă de aur, misiunea diplomatică era și una de recunoaștere, iar tăblițele însele serveau deopotrivă mesagerilor poștei și comandanților militari. <sup><a href="#fn-2">2</a></sup></p>
<p>Dualitatea nu ține de obiect, ci de cine îl emite și de cine îl folosește. Aceleași proprietăți care fac un agent util, capacitatea de a lucra mulți pași fără supraveghere, în paralel, păstrând contextul, reduc și costul unor activități abuzive. Raportul de securitate publicat de Anthropic în septembrie 2026, analizat în <a href="/lab/articole/ai-oglinda-amplificator-intentie-context-anthropic">AI ca oglindă și amplificator</a>, descrie operațiuni cibernetice în care recunoașterea, exploatarea, construirea instrumentelor și prelucrarea datelor erau delegate modelelor, în paralel. Același raport notează că oamenii au păstrat deciziile care contau cel mai mult pentru ei, de la alegerea țintelor la valorificarea rezultatelor. <sup><a href="#fn-17">17</a></sup> Infrastructura nu alege între cele două folosiri. Cine autorizează poate măcar să le limiteze.</p>
<h2 id="lantul-raspunderii">Lanțul răspunderii</h2>
<p>Când un agent face ceva greșit, întrebarea „cine e de vină?” ascunde mai multe întrebări:</p>
<ul>
<li><strong>capacitatea:</strong> ce poate face sistemul din punct de vedere tehnic, așa cum l-au construit cei care l-au realizat?</li>
<li><strong>autorizarea:</strong> cine i-a dat voie să facă operația?</li>
<li><strong>execuția:</strong> ce componentă a executat-o efectiv?</li>
<li><strong>controlul:</strong> cine o putea opri, corecta sau anula?</li>
</ul>
<p>Apoi, separat, vine ce răspundere au organizațiile implicate față de clienți și ce spune legea, care diferă de la o țară la alta. Delegarea execuției mută operația, dar nu mută de la sine răspunderea.</p>
<p>Procesul de la Tours arată cât de ușor se pot pierde faptele printre aceste distincții. În martie 1837, juriul curții cu jurați a primit trei întrebări despre Guibout. A transmis alte semnale decât cele ale administrației? Da. A primit daruri ca să le transmită? Da. Transmițându-le, a făcut un act al funcției sale? Nu. Prin acest ultim răspuns, acuzații nu au fost achitați, ci absolviți. Faptele erau recunoscute, dar, în relatarea lui Du Camp, răspunsul juriului le scotea de sub articolele 177 și 179 din Codul penal, invocate în proces. Cazul, scrie el, „nu fusese prevăzut de lege”. <sup><a href="#fn-12">12</a></sup></p>
<p>Ministerul trăsese deja concluzia. În ianuarie 1837, ministrul de interne, Gasparin, prezenta Camerei o lege care rezerva telegraful guvernului: „Suntem siliți să cerem legislației mai mult decât înaintașii noștri, pentru că cerem mai puțin arbitrariului.” Legea, adoptată în același an, pedepsea cu închisoare și amendă pe oricine transmitea „fără autorizație semnale dintr-un loc în altul”, cu telegraful sau prin orice alt mijloc. <sup><a href="#fn-12">12</a></sup><sup><a href="#fn-13">13</a></sup> Regula despre cine are voie să transmită a venit după abuz, nu înaintea lui.</p>
<p>O decizie recentă arată cum a privit un tribunal încercarea de a pune distanță între o companie și sistemul ei automat. În 2024, un tribunal pentru litigii mici din Columbia Britanică, în Canada, a judecat plângerea unui client căruia chatbotul de pe site-ul Air Canada îi spusese că poate cere retroactiv tariful redus pentru deces în familie, deși compania nu permitea asta. Air Canada a susținut că nu poate răspunde pentru informațiile date de unul dintre agenții sau reprezentanții săi, inclusiv de un chatbot, iar tribunalul a numit argumentul „o susținere remarcabilă”: chatbotul era doar o parte a site-ului, iar compania răspundea pentru toate informațiile de pe el, fie că veneau dintr-o pagină statică, fie dintr-un chatbot. <sup><a href="#fn-18">18</a></sup> Decizia privește o singură jurisdicție, o sumă mică și o informație greșită, nu o acțiune executată de un agent, așa că nu e o regulă universală. Arată însă cât de puțin a cântărit, în acest caz, argumentul „nu noi, ci programul”.</p>
<h2 id="cand-drumul-traieste-mai-mult-decat-regulile">Când drumul trăiește mai mult decât regulile</h2>
<p>Regula retragerii tăblițelor presupunea un mare han care să le retragă și unul nou care să emită altele. Fragmentarea imperiului începuse mai devreme, cum am văzut în primul episod, dar după 1260, când pretenția lui Kublai la titlul de mare han a fost contestată, imperiul s-a împărțit, în fapt, în patru regimuri independente. <sup><a href="#fn-2">2</a></sup> Tăblițele în alfabetul lui Phakpa, cum am văzut, erau folosite doar în teritoriile lui Kublai. <sup><a href="#fn-3">3</a></sup> Semnul de autoritate s-a fragmentat odată cu ordinea politică ce îl făcea recunoscut. Rețeaua de stații a supraviețuit în statele succesoare, dar autoritatea care o controla nu mai era aceeași peste tot.</p>
<p>Ar fi greșit să explicăm sfârșitul imperiului prin tăblițe sau prin poștă, pentru că, așa cum arată primul episod și, din unghiul conducerii și al succesiunii, <a href="/blog/anatomia-declinului-ep-3-mongolii-si">Anatomia declinului</a>, cauzele au fost multe și diferite de la un hanat la altul. Merită însă despărțite două feluri de instituții. Cele administrative, adică regulile poștei, retragerea tăblițelor, inspecțiile, au fost refăcute de mai multe ori, de Möngke, de Kublai, de Ghazan, pe când cele politice, care hotărau cine e mare han și deci cine poate emite semnul suprem de autoritate, nu au mai funcționat pentru întregul imperiu ca înainte. Drumurile au rămas, iar cine are dreptul să le folosească a devenit o întrebare cu mai multe răspunsuri.</p>
<h2 id="cum-se-recunoaste-administrarea-responsabila">Cum se recunoaște administrarea responsabilă</h2>
<p>Nicio măsură nu rezolvă singură problema, iar OWASP admite că, din cauza felului în care funcționează modelele generative, nu e clar dacă există metode sigure de prevenire a injectării de instrucțiuni. <sup><a href="#fn-14">14</a></sup> Consecințele se pot totuși limita, iar documentele citate în acest episod converg spre câteva practici, dintre care unele seamănă, ca funcție, cu ce au încercat administratorii poștei mongole, dar se deosebesc de ele prin scară și prin faptul că sunt verificate de programe, nu de oameni la poarta stației.</p>
<p>Permisiunile trebuie să fie pe măsura sarcinii: un agent care citește nu are nevoie de dreptul de a șterge sau de a trimite, iar domeniile de acces cerute trebuie să fie cele minime. <sup><a href="#fn-8">8</a></sup><sup><a href="#fn-16">16</a></sup> Decizia dacă o acțiune e permisă sau nu trebuie luată în sistemele care o execută, nu lăsată pe seama modelului. <sup><a href="#fn-16">16</a></sup> Conținutul venit din surse externe trebuie separat de instrucțiunile utilizatorului și marcat ca neverificat. <sup><a href="#fn-14">14</a></sup> Acțiunile cu efecte importante, de la o plată la un mesaj trimis în numele cuiva, cer confirmarea unui om, pentru acțiunea concretă, nu pentru sarcină în general. <sup><a href="#fn-10">10</a></sup><sup><a href="#fn-14">14</a></sup><sup><a href="#fn-16">16</a></sup> Grefierul lui Polo nota ora fiecărei sosiri. Echivalentul de azi e jurnalul de execuție, care arată ce a făcut agentul, când și cu ce drept. OWASP spune deschis că jurnalele și limitarea numărului de acțiuni nu previn abuzul, dar îi reduc paguba și dau timp ca el să fie observat. <sup><a href="#fn-16">16</a></sup> Cheile vechi trebuie retrase: regula mongolă care cerea retragerea tăblițelor la fiecare schimbare de domnie era bună, numai că nu se aplica. <sup><a href="#fn-2">2</a></sup></p>
<p>Și trebuie să existe cineva care poate fi întrebat. Augustus voia, potrivit lui Suetonius, un mesager care să poată răspunde la întrebări despre depeșa pe care o aducea. <sup><a href="#fn-19">19</a></sup> După ce un agent a acționat, programul nu poate răspunde în locul celor care l-au pus să acționeze. Cineva trebuie să poată explica ce i s-a permis, de cine și de ce.</p>
<h2 id="curierul-si-cheia">Curierul și cheia</h2>
<p>În primul episod al seriei, un curier se apropia de o stație, cu clopoței la brâu. Dacă ducea o depeșă urgentă, putea avea la el tăblița cu gerfalcon, iar cu ea putea da jos de pe cal pe oricine întâlnea. <sup><a href="#fn-4">4</a></sup> Puterea lui era mare și îngustă, pentru că el nu stabilea ce scrie în depeșă și nici ce se hotăra pe baza ei, emitentul și destinatarul având alte roluri și alte responsabilități, dar nici executanții nu stăteau în afara regulilor: la posturile alergătorilor, scrie Polo, cei care își făceau prost treaba erau pedepsiți. <sup><a href="#fn-4">4</a></sup></p>
<p>Un agent AI care primește un token poartă o cheie asemănătoare. După cum e configurat, sistemul din care face parte poate face și ce curierul nu făcea: citește, interpretează, combină și execută. Aceste puteri nu vin doar din token, ci din instrumentele și drepturile pe care i le dă cineva. Între cei doi stă întrebarea care a străbătut seria: crește capacitatea de a administra responsabil aceste infrastructuri în același ritm în care crește puterea lor de a produce schimbări?</p>
<p>Cazurile din acest episod nu dau un răspuns liniștitor, dar nici unul fatalist. Capacitatea de a administra nu a crescut de la sine, ci a fost construită, de obicei după abuz și de mai multe ori. Möngke a reformat poșta în 1251, după ce tăblițele vechi umpluseră drumurile, iar Kublai și Ghazan au reluat aceleași restricții, Hadrian a reamintit regulile generale după plângeri, iar ministerul francez a cerut o lege după frauda de la Tours. Diferența de astăzi e că nu mai pornim de la zero, pentru că privilegiul minim, domeniile de acces, jurnalele, confirmările și revocarea există deja ca principii și ca standarde. Ce nu există de la sine este hotărârea de a le aplica înaintea abuzului, nu după el, și de a numi de fiecare dată un om sau o organizație care răspunde.</p>
<p>Infrastructurile au extins mereu ce poate face o societate. Cine are voie să folosească această putere, în ce limite și cu ce răspundere rămâne, de fiecare dată, o decizie a oamenilor.</p>
<h2 id="surse-si-metodologie">Surse și metodologie</h2>
<p>Articolul este o analiză editorială, nu o cercetare istorică originală și nici un experiment al AI Visibility Lab. Pentru partea istorică au fost preferate sursele primare în traduceri academice (Marco Polo, Rubrouck, Suetonius), o fișă muzeală, eseul unui istoric al Imperiului Mongol despre același obiect, o teză de doctorat care sintetizează istoriografia poștei mongole și un studiu despre transportul de stat roman. Relatările de călător sunt tratate ca mărturii, nu ca descrieri neutre: Rubrouck redă povestea lui Theodulus din auzite, iar Polo atribuie tăblița cu gerfalcon, în două capitole, unor posesori diferiți. Afirmațiile pe care o sinteză le preia de la alți autori (Dang, Silverstein, Allsen, Morgan) sunt atribuite acelei sinteze. Detaliile fraudei fraților Blanc provin dintr-o singură descriere amănunțită, a lui Maxime Du Camp (1867), un text jurnalistic apropiat de epocă, confirmat în linii mari de Muzeul Poștei din Paris; relatările presei judiciare din 1837 nu au putut fi consultate. Pentru partea tehnică au fost folosite un standard al internetului, o specificație de protocol, un glosar NIST, lista de riscuri OWASP, un studiu academic, documentația și un raport de securitate ale unui furnizor; recomandările OWASP sunt bune practici, nu obligații legale, iar documentația și raportul furnizorului descriu propriul produs și investigațiile proprii. Decizia Air Canada e citată ca exemplu dintr-o singură jurisdicție, nu ca regulă generală, iar articolul nu oferă consultanță juridică. Exemplul cu rezervarea la hotel e ipotetic. Citatele din engleză și franceză sunt traduse de autor. Sursele au fost consultate la 12 și 13 decembrie 2026.</p>
<ol class="avl-footnotes">
<li id="fn-1"><strong>The Metropolitan Museum of Art</strong>, <em>Safe Conduct Pass (Paiza) with Inscription in Phakpa Script</em>, China, dinastia Yuan, sfârșitul secolului al XIII-lea, fier cu încrustații de argint, nr. de inventar 1993.256, <a href="https://www.metmuseum.org/art/collection/search/39624" target="_blank" rel="noopener noreferrer">fișa obiectului</a>, consultată prin <a href="https://web.archive.org/web/20260315061327/https://www.metmuseum.org/art/collection/search/39624" target="_blank" rel="noopener noreferrer">instantaneul Internet Archive din 15 martie 2026</a> (pagina originală refuză clienții automați); metadatele, prin API-ul public al muzeului.</li>
<li id="fn-2"><strong>Christopher P. Atwood</strong>, <em>Mongol Messenger's Badge (Paiza or Gerege) in Pakpa Script: Signs of Authority in the Mongol Empire</em>, Project Himalayan Art, Rubin Museum of Art, 2023, <a href="https://rubinmuseum.org/projecthimalayanart/essays/mongol-messengers-badge-paiza-or-gerege-in-pakpa-script/" target="_blank" rel="noopener noreferrer">eseul</a>. Eseul datează obiectul la sfârșitul secolului al XIII-lea sau începutul secolului al XIV-lea. Afirmația despre împărțirea imperiului după 1260 provine din glosarul care însoțește eseul pe aceeași pagină.</li>
<li id="fn-3"><strong>Márton Vér</strong>, <em>The postal system of the Mongol Empire in northeastern Turkestan</em>, teză de doctorat, Universitatea din Szeged, 2016, pp. 46–49 și 281, <a href="https://doktori.bibl.u-szeged.hu/id/eprint/2926/19/Marton.Ver..PDF" target="_blank" rel="noopener noreferrer">PDF</a>. Sinteză a istoriografiei; clasificarea tăblițelor e a lui Dang Baohai (2001), abuzurile din 1251 sunt descrise după Adam Silverstein (2007), reformele lui Möngke după Thomas Allsen (1987) și David Morgan (2000), iar autorizația scrisă după Francis W. Cleaves (1960–1961), care traduce pasaje despre poștă din enciclopedia <em>Yongle dadian</em> (începutul secolului al XV-lea), toți citați de Vér.</li>
<li id="fn-4"><strong>Marco Polo</strong>, <em>The Travels of Marco Polo</em>, vol. 1, cartea a II-a, cap. VII și XXVI, traducere Henry Yule, ediția Henri Cordier, <a href="https://www.gutenberg.org/ebooks/10636" target="_blank" rel="noopener noreferrer">Project Gutenberg</a>. Relatare de călător; pasajul despre grefier și inspecții e unul dintre cele pe care ediția Yule le dă între paranteze, din versiunea Ramusio.</li>
<li id="fn-5"><strong>Guillaume de Rubrouck</strong>, relatarea călătoriei din 1253–1255, în <em>The Journey of William of Rubruck to the Eastern Parts of the World, 1253–55</em>, traducere W. W. Rockhill, Hakluyt Society, 1900, pp. 178–181, <a href="https://archive.org/details/journeywilliamr00rockgoog" target="_blank" rel="noopener noreferrer">Internet Archive</a>. Povestea lui Theodulus e relatată din auzite.</li>
<li id="fn-6"><strong>Anne Kolb</strong>, „Transport in Thracia”, în <em>Proceedings of the First International Roman and Late Antique Thrace Conference</em>, Bulletin of the National Archaeological Institute XLIV, Sofia, 2018, pp. 269–278 (aici pp. 274–275), <a href="https://www.academia.edu/38242965/Transport_in_Thracia" target="_blank" rel="noopener noreferrer">Academia.edu</a>. Edictul lui Hadrian e citat de autoare după edițiile epigrafice.</li>
<li id="fn-7"><strong>M. Jones, D. Hardt</strong>, <em>The OAuth 2.0 Authorization Framework: Bearer Token Usage</em>, RFC 6750, IETF, octombrie 2012, rezumatul, §1.2 și §3.1 (eroarea <code>insufficient_scope</code>), <a href="https://www.rfc-editor.org/rfc/rfc6750.txt" target="_blank" rel="noopener noreferrer">textul</a>.</li>
<li id="fn-8"><strong>Model Context Protocol</strong>, <em>Specification</em>, versiunea 2026-07-28, secțiunea <em>Authorization</em> (<em>Protocol Requirements</em>, <em>Scope Selection Strategy</em>, <em>Token Audience Binding and Validation</em>, <em>Scope Challenge Handling</em>), <a href="https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization" target="_blank" rel="noopener noreferrer">pagina</a>.</li>
<li id="fn-9"><strong>NIST, Computer Security Resource Center</strong>, <em>Glossary: least privilege</em>, definiția după NIST SP 800-12 Rev. 1 și CNSSI 4009-2022, <a href="https://csrc.nist.gov/glossary/term/least_privilege" target="_blank" rel="noopener noreferrer">pagina</a>.</li>
<li id="fn-10"><strong>Anthropic</strong>, <em>Computer use tool</em>, documentația platformei, secțiunea <em>Security considerations</em>, <a href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool" target="_blank" rel="noopener noreferrer">pagina</a>, consultată la 12 decembrie 2026. Documentația furnizorului despre propriul produs.</li>
<li id="fn-11"><strong>Warren Weaver</strong>, <em>The Mathematics of Communication</em>, Scientific American 181(1), iulie 1949, pp. 11–15, aici p. 11, <a href="https://mt-archive.net/50/SciAm-1949-Weaver.pdf" target="_blank" rel="noopener noreferrer">PDF</a>.</li>
<li id="fn-12"><strong>Maxime Du Camp</strong>, <em>Le Télégraphe et l'administration télégraphique</em>, <em>Revue des Deux Mondes</em>, perioada a 2-a, tomul 68, 1867, pp. 457–497, <a href="https://fr.wikisource.org/wiki/Le_T%C3%A9l%C3%A9graphe_et_l%E2%80%99administration_t%C3%A9l%C3%A9graphique" target="_blank" rel="noopener noreferrer">Wikisource</a>. Text jurnalistic din epocă, singura descriere amănunțită a fraudei consultată.</li>
<li id="fn-13"><strong>Musée de La Poste</strong>, <em>Postes, télégraphes et téléphones</em>, fișă pedagogică, <a href="https://boutique.museedelaposte-lcl.net.extra.laposte.fr/system/files/fp_postes-telegraphes-telephones.pdf" target="_blank" rel="noopener noreferrer">PDF</a>. Fișa dă pentru amendă alt minim decât Du Camp; articolul nu folosește suma.</li>
<li id="fn-14"><strong>OWASP Gen AI Security Project</strong>, <em>LLM01:2025 Prompt Injection</em>, din <em>OWASP Top 10 for LLM Applications 2025</em>, <a href="https://genai.owasp.org/llmrisk/llm01-prompt-injection/" target="_blank" rel="noopener noreferrer">pagina</a>. Bune practici, nu standard legal.</li>
<li id="fn-15"><strong>Kai Greshake, Sahar Abdelnabi, Shailesh Mishra, Christoph Endres, Thorsten Holz, Mario Fritz</strong>, <em>Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection</em>, arXiv:2302.12173, versiunea 2, 5 mai 2023, <a href="https://arxiv.org/abs/2302.12173" target="_blank" rel="noopener noreferrer">rezumat</a>.</li>
<li id="fn-16"><strong>OWASP Gen AI Security Project</strong>, <em>LLM06:2025 Excessive Agency</em>, din <em>OWASP Top 10 for LLM Applications 2025</em>, <a href="https://genai.owasp.org/llmrisk/llm062025-excessive-agency/" target="_blank" rel="noopener noreferrer">pagina</a>. Bune practici, nu standard legal; scenariul cu e-mailul e ilustrativ.</li>
<li id="fn-17"><strong>Anthropic</strong>, <em>Detecting and countering misuse of AI: September 2026</em>, raport de securitate, <a href="https://www.anthropic.com/threat-intelligence-report-september-2026" target="_blank" rel="noopener noreferrer">pagina</a>, secțiunea de concluzii despre operațiunile cibernetice. Investigație a furnizorului despre folosirea abuzivă a propriului model.</li>
<li id="fn-18"><strong>Civil Resolution Tribunal (Columbia Britanică)</strong>, <em>Moffatt v. Air Canada</em>, 2024 BCCRT 149, 14 februarie 2024, §27, <a href="https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do" target="_blank" rel="noopener noreferrer">decizia</a>. Tribunal pentru litigii mici; decizie citată ilustrativ, care nu stabilește o regulă universală privind agenții AI.</li>
<li id="fn-19"><strong>Suetonius</strong>, <em>Viața lui Augustus</em> 49.3, traducere Loeb Classical Library (1913), <a href="https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Augustus*.html" target="_blank" rel="noopener noreferrer">LacusCurtius</a>.</li>
</ol>
<h3 id="nota-de-volatilitate">Notă de volatilitate</h3>
<p>Partea istorică se bazează pe obiecte muzeale, relatări de călători și interpretări istoriografice relativ stabile, dar datarea și clasificarea tăblițelor pot fi revizuite odată cu noi studii. Partea tehnică descrie standarde, specificații, liste de riscuri și documentații care se schimbă des: versiunea Model Context Protocol, ediția OWASP Top 10 pentru aplicațiile cu modele de limbaj, documentația și raportul furnizorului au fost verificate la 13 decembrie 2026. Decizia judiciară citată ține de o singură jurisdicție și poate fi nuanțată de decizii ulterioare.</p>
<h2 id="istoricul-versiunilor">Istoricul versiunilor</h2>
<table>
  <thead><tr><th>Versiune</th><th>Dată</th><th>Modificări</th></tr></thead>
  <tbody>
    <tr><td>1.0</td><td>2 ianuarie 2027</td><td>Publicare inițială.</td></tr>
    <tr><td>1.1</td><td>2 ianuarie 2027</td><td>Precizări după studiul lui Anne Kolb: stațiile pe care trebuiau să le folosească călătorii erau în afara orașului, iar reluarea regulilor de către împărați este prezentată cu rezerva autoarei.</td></tr>
  </tbody>
</table>

<p><em>Articol publicat de AI Visibility Lab, proiect independent de cercetare aplicată și documentare în AI Visibility, GEO și AEO, fondat și coordonat de Alex Matescu. Ultima verificare factuală și a surselor: 2 ianuarie 2027.</em></p>
`;
