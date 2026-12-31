import type { NewPost } from "@/data/posts";

export const catMaCostaSaEconomisescPost = {
  slug: "cat-ma-costa-sa-economisesc",
  title: "Cât mă costă să economisesc?",
  subtitle: "La ce renunț atunci când aleg?",
  excerpt:
    "Am reușit să iau cina cu familia, să ies la o plimbare, să citesc, să dorm câteva ore, să mai lucrez puțin la un proiect personal și să stau la povești cu cineva drag. Toate astea în cele trei ore în care am căutat un frigider mai ieftin.",
  metaDescription:
    "Cât valorează trei ore petrecute căutând un frigider mai ieftin? Un eseu despre costul de oportunitate, livrarea gratuită și timpul investit în automatizări.",
  canonicalPath: "/blog/cat-ma-costa-sa-economisesc",
  // Provizoriu: data primei publicări = ziua commit+push (Europe/Bucharest).
  date: "2026-12-22",
  dateModified: "2026-12-22",
  category: "Reflecții",
  articleType: "Eseu",
  about: [
    "Valoarea celei mai bune alternative disponibile",
    "Timpul petrecut căutând reduceri",
    "Alegerea între a plăti un specialist și a învăța o meserie",
    "Frecvența cu care merită repetată o activitate automatizată",
  ],
  schemaKeywords: [
    "cost de oportunitate",
    "economisirea timpului",
    "reduceri",
    "livrare gratuită",
    "automatizarea muncii",
  ],
  focusKeyword: "costul de oportunitate",
  heroImage: {
    src: "/images/blog/cat-ma-costa-sa-economisesc.webp",
    alt: "Un cumpărător citește un bon pe care, sub „Ai economisit 300 lei”, apar momentele pe care le-ar fi putut petrece altfel.",
    width: 1672,
    height: 941,
  },
  ogDescription:
    "Am petrecut trei ore căutând un frigider cu 300 de lei mai ieftin. Când am hotărât că sunt dispus să-mi dau toată seara pentru el?",
  author: { name: "Alex Matescu", slug: "alex-matescu", url: "/despre" },
  featured: false,
  pinterest: {
    "/images/blog/cat-ma-costa-sa-economisesc.webp": {
      fraza:
        "Toate astea în cele trei ore în care am căutat un frigider mai ieftin.",
    },
    "/images/blog/cat-ma-costa-sa-economisesc-cele-trei-ore-de-joi-seara.webp":
      {
        fraza: "Cine îmi cumpără cele trei ore?",
      },
    "/images/blog/cat-ma-costa-sa-economisesc-opt-kilometri-pentru-zece-lei.webp":
      {
        fraza: "Până unde ai merge pentru zece lei?",
      },
    "/images/blog/cat-ma-costa-sa-economisesc-dulapul-pe-care-l-am-construit-singur.webp":
      {
        fraza: "Cât îmi iei să mă lași să fac eu?",
      },
    "/images/blog/cat-ma-costa-sa-economisesc-masinaria-care-economiseste-cinci-minute.webp":
      {
        fraza:
          "Am nevoie de 240 de repetări ca să-mi recuperez cele 20 de ore.",
      },
    "/images/blog/cat-ma-costa-sa-economisesc-in-zece-minute-termin.webp": {
      fraza: "În zece minute termin.",
    },
    "/images/blog/cat-ma-costa-sa-economisesc-la-tine.webp": {
      fraza: "Cred că am să-l sun să-l întreb ce face joi seara.",
    },
  },
  html: `
<nav class="article-toc" aria-labelledby="cuprins">
  <p id="cuprins" class="article-toc-title">Cuprins</p>
  <ol>
    <li><a href="#cine-imi-cumpara-cele-trei-ore">Cine îmi cumpără cele trei ore?</a></li>
    <li><a href="#pana-unde-ai-merge-pentru-zece-lei">Până unde ai merge pentru zece lei?</a></li>
    <li><a href="#mai-ai-de-cumparat-de-30-de-lei">Mai ai de cumpărat de 30 de lei</a></li>
    <li><a href="#cat-imi-iei-sa-ma-lasi-sa-fac-eu">Cât îmi iei să mă lași să fac eu?</a></li>
    <li><a href="#de-cate-ori-am-de-gand-sa-fac-asta">De câte ori am de gând să fac asta?</a></li>
    <li><a href="#ce-faci-joi-seara">Ce faci joi seara?</a></li>
  </ol>
</nav>

<p>Am reușit să iau cina cu familia, să ies la o plimbare, să citesc, să dorm câteva ore, să mai lucrez puțin la un proiect personal și să stau la povești cu cineva drag.</p>
<p>Toate astea în cele trei ore în care am căutat un frigider mai ieftin.</p>
<p>Mă uitam la imaginea pe care am rugat inteligența artificială să mi-o genereze pentru a ilustra <a href="https://delamatescu.ro/blog/acum-ca-putem-ajunge-la-toata-lumea-mai-trebuie-sa-o-facem">o idee despre care am scris de curând</a>. Un om stă la casa de marcat și se uită la un bon fiscal pe care, imediat sub cei 300 de lei pe care comerciantul îl anunță că i-a economisit, apar câteva dintre lucrurile pe care le-ar fi putut face în timpul petrecut căutând reduceri.</p>
<p>Mi-a plăcut tare mult cum a ieșit imaginea. Am stat ceva vreme să mă uit la ea, încercând să-mi dau seama dacă, în eventualitatea în care mi-ar fi dat cineva un asemenea bon, m-aș mai fi bucurat la fel de mult de cei 300 de lei.</p>
<p>După care mi-am dat seama că, în dorința de a-ți arăta cât de ușor ne putem păcăli atunci când calculăm ce am câștigat, era cât pe ce să te păcălesc eu când ți-am arătat ce ai pierdut.</p>
<p>Ți-am adunat acolo cam tot ce mi-a trecut mie prin cap că ți-ar face plăcere să faci într-o seară liberă.</p>
<p>Tu ce-ai fi făcut?</p>
<h2 id="cine-imi-cumpara-cele-trei-ore">Cine îmi cumpără cele trei ore?</h2>
<p>Să presupunem că am de ales între două frigidere identice. Același model, aceleași condiții de livrare, aceeași garanție. Pe unul dintre ele l-am găsit în primele cinci minute, iar pentru a-l găsi pe cel de-al doilea, cu 300 de lei mai ieftin, am mai petrecut trei ore pe internet.</p>
<p>Am economisit, așadar, câte 100 de lei pentru fiecare oră pe care am petrecut-o căutând.</p>
<figure>
  <img src="/images/blog/cat-ma-costa-sa-economisesc-cele-trei-ore-de-joi-seara.webp" alt="La 20:05, un bărbat compară două frigidere. În jur apar cinci feluri în care și-ar putea petrece seara." width="1672" height="941" loading="lazy" decoding="async" />
</figure>
<p>Îmi imaginez că, în funcție de cât câștigi tu într-o oră, ești tentat să-mi spui dacă a meritat sau nu să fac asta. Și eu am fost tentat să fac același lucru. Să-mi împart salariul la numărul de ore lucrate într-o lună și, odată ce am aflat cât valorează o oră din viața mea, să văd cum am ieșit cu frigiderul.</p>
<p>Am însă o mică problemă cu acest calcul.</p>
<p><strong>Cine îmi cumpără mie, la prețul ăsta, cele trei ore de joi seara?</strong></p>
<p>Că eu cu angajatorul meu m-am înțeles pentru altele.</p>
<p>Să zicem însă că mai am trei ore de lucru la un proiect pentru care cineva e dispus să-mi plătească 500 de lei. Dacă vineri dimineață nu-i trimit ce mi-a cerut, îi dă lucrarea altcuiva. Parcă încep să mă grăbesc puțin cu alegerea frigiderului.</p>
<p>La opt fără un sfert mă sună omul să-mi spună că poate aștepta până luni. Sâmbătă dimineață am timp să termin lucrarea.</p>
<p>În câteva minute, fără să mi se modifice salariul și fără ca vreunul dintre cele două magazine să umble la prețul frigiderului, s-ar putea să-mi schimb părerea despre cât de bine mi-am petrecut seara.</p>
<p>Mai am o variantă. S-ar putea ca, odată ce am dat comanda la primul magazin, să mă fi întins pe canapea cu telefonul în mână și, trei ore mai târziu, să fiu în continuare în aceeași poziție, uitându-mă la un domn care restaurează o menghină ruginită.</p>
<p>Mi-ar fi făcut plăcere. Am și eu curiozitățile mele.</p>
<p>Dacă ar fi să refac bonul acela, sub cei 300 de lei aș lăsa loc pentru un singur lucru. Dintre toate variantele pe care le aveam la dispoziție joi seara, pe care aș fi ales-o dacă mă opream din căutat după primele cinci minute?</p>
<p>Valoarea pe care o avea pentru mine cea mai bună alternativă la care am renunțat e ceea ce în economie se numește <em>cost de oportunitate</em>.</p>
<p>Acum, că am lămurit ce-am făcut eu cu seara de joi, aș mai avea o întrebare pentru cel care se grăbește să mă trimită la plimbare cu familia.</p>
<p>Ce crezi că aveam de gând să fac cu cei 300 de lei?</p>
<p>Poate că sâmbătă mi-aș fi dorit să-i scot pe ai mei în oraș. Și uite cum, în timp ce tu îmi arăți pe bon cina în familie pe care am ratat-o joi, eu încerc să-ți explic cum am făcut rost de banii cu care să o plătesc pe cea de sâmbătă.</p>
<h2 id="pana-unde-ai-merge-pentru-zece-lei">Până unde ai merge pentru zece lei?</h2>
<p>La o diferență de 20 de bani pe litru, dacă pun 50 de litri de motorină în mașină, economisesc 10 lei.</p>
<p>Cât de departe e benzinăria?</p>
<p>Îmi place întrebarea asta pentru că, dacă îți răspund că e la opt kilometri de mine, încă nu știi mare lucru despre cât mă costă să ajung la ea.</p>
<p>Poate că mâine dimineață, în drum spre serviciu, trec prin fața ei. Sau poate că, din locul în care mă aflu acum, trebuie să conduc opt kilometri până acolo și încă opt înapoi, până în dreptul benzinăriei la care aș fi putut alimenta de la bun început.</p>
<p>La un consum ipotetic de 7,5 litri la suta de kilometri și un preț de 8 lei pe litru, am consumat motorină de 9 lei și 60 de bani ca să o cumpăr cu 10 lei mai ieftin.</p>
<p>Mi-au rămas 40 de bani și încă n-am apucat să-ți spun cât am stat la coadă.</p>
<p>Acum, dacă tot m-am urcat în mașină și am plecat, dă-mi voie să mai schimb un detaliu. La două străzi de benzinăria aceea locuiește un prieten căruia îi tot spun, de vreo jumătate de an, că trec pe la el când mai am drum prin zonă.</p>
<p>E drept că puteam să mă duc și fără să mi se ieftinească motorina.</p>
<p>Mă amuză însă ușurința cu care îmi pot justifica un drum de șaisprezece kilometri pentru zece lei și cât de greu îmi vine să fac același drum de dragul unui om de care spun că mi-e dor.</p>
<figure>
  <img src="/images/blog/cat-ma-costa-sa-economisesc-opt-kilometri-pentru-zece-lei.webp" alt="O bancnotă de 10 lei se destramă pe drumul spre benzinărie. Prin fereastra unei case se vede un bărbat lângă un scaun gol." width="1672" height="941" loading="lazy" decoding="async" />
</figure>
<h2 id="mai-ai-de-cumparat-de-30-de-lei">Mai ai de cumpărat de 30 de lei</h2>
<p>Am în coș produse în valoare de 170 de lei. Transportul mă costă 15 lei. Dacă mai cumpăr ceva de 30 de lei, magazinul îmi livrează gratuit comanda.</p>
<p>Ce anume aș mai putea să-mi cumpăr eu de 30 de lei?</p>
<p>Mi se pare extraordinar cât de repede am acceptat să rezolv problema asta, având în vedere că, în urmă cu câteva secunde, terminasem de făcut cumpărăturile.</p>
<p>Dacă găsesc detergentul pe care urma să-l cumpăr mâine cu aceiași bani, am scăpat și de plata transportului, și de un drum la magazin. Dacă îmi cumpăr, în schimb, un obiect căruia sper să-i găsesc eu o întrebuințare la un moment dat, am plătit 200 de lei ca să evit să plătesc 185.</p>
<p>Dintre toate variantele pe care le-am luat în calcul, cel mai greu pare să-mi fie să mă împac cu ideea de a-i da 15 lei unui om ca să-mi aducă până la ușă niște lucruri pe care, în lipsa lui, ar fi trebuit să mă duc să mi le aduc singur.</p>
<p>Pentru încă un obiect am găsit destul de repede 30.</p>
<h2 id="cat-imi-iei-sa-ma-lasi-sa-fac-eu">Cât îmi iei să mă lași să fac eu?</h2>
<p>Îmi imaginez că, dacă te-aș chema la mine acasă să-mi montezi un dulap și, în timp ce tu îți scoți sculele, ți-aș spune că mi-ar plăcea să mă lași pe mine să-l montez și să stai lângă mine să-mi explici ce am de făcut, ai avea toate motivele să-mi ceri mai mulți bani.</p>
<p>În primul rând, pentru că o să pleci de la mine mult mai târziu decât ți-ai propus.</p>
<p>S-ar putea însă ca eu să fiu mai dispus să-ți plătesc suma asta decât pe cea pe care mi-ai cerut-o inițial. Mai am două dulapuri de montat. Sau poate că n-am niciunul și mi-ar plăcea măcar o dată să deschid ușile unui dulap făcut de mine și să le găsesc la aceeași înălțime.</p>
<p>Când îți cer o ofertă pentru montaj, mi-e destul de clar pentru ce îți dau banii. Când mă apuc să fac eu treaba în locul tău, îmi vine foarte ușor să trec la economii toată suma pe care mi-ai cerut-o și să uit că, pentru a putea duce la bun sfârșit activitatea, am fost nevoit să-mi cumpăr câteva dintre sculele pe care tocmai te-am rugat să le bagi înapoi în geantă.</p>
<p>După care, la fel de ușor, aș putea să mă uit la cât m-au costat sculele, să adaug cele două zile de weekend și să ajung la concluzia că am făcut o prostie.</p>
<p>Depinde și ce anume mi-am dorit să știu să fac luni dimineață.</p>
<figure>
  <img src="/images/blog/cat-ma-costa-sa-economisesc-dulapul-pe-care-l-am-construit-singur.webp" alt="Un tâmplar îi arată unui bărbat cum să regleze o balama. În fundal, același bărbat montează singur un alt dulap." width="1672" height="941" loading="lazy" decoding="async" />
</figure>
<p>Îți povestesc toate astea despre dulapuri pentru că mi-e ceva mai ușor să observ ce fac atunci când îmi imaginez că am o șurubelniță în mână decât atunci când stau cu mâinile pe tastatură.</p>
<h2 id="de-cate-ori-am-de-gand-sa-fac-asta">De câte ori am de gând să fac asta?</h2>
<p>Am povestit <a href="https://delamatescu.ro/blog/ce-bine-se-vinde-inteligenta-artificiala">cum am încercat să automatizez o parte din activitatea pe care o desfășor în AI Visibility Lab</a>. În cadrul experimentului <em>Tabula Rasa</em> mă interesează, printre altele, ce rezultate îmi apar atunci când fac anumite căutări pe Google și pe Bing. Peste câteva luni vreau să pot vedea și să-ți pot arăta și ție ce anume mi-a apărut pe ecran la momentul respectiv.</p>
<p>După ce am petrecut o bună bucată de vreme explicându-i unui agent cum să facă acele căutări și cum să salveze capturile de ecran, <a href="/blog/ce-bine-se-vinde-inteligenta-artificiala">m-am lovit de restricțiile privind interogările automate</a>. Am rămas, deocamdată, la varianta în care fac eu căutările și capturile, iar de acolo încolo îi pot da agentului să prelucreze imaginile și să mă ajute cu organizarea și analiza rezultatelor.</p>
<p>În timp ce încercam să-mi dau seama cum aș putea face să funcționeze automatizarea, puteam foarte bine să deschid browserul, să fac acele căutări și să-mi văd mai departe de treabă.</p>
<p>Ce argument crezi că mi-aș fi adus dacă m-ai fi întrerupt să-mi spui asta?</p>
<p>„Păi da, dar data viitoare?”</p>
<p>Hai să presupunem, de dragul calculului, că aș investi 20 de ore ca să automatizez o activitate care îmi ia de fiecare dată câte cinci minute. Să mai presupunem și că, după cele 20 de ore, funcționează impecabil, că n-am nimic de verificat și că, din momentul acela, nu mai am de intervenit vreodată.</p>
<p>Am nevoie de 240 de repetări ca să-mi recuperez cele 20 de ore. Dacă fac asta o dată pe săptămână, ne auzim peste mai bine de patru ani și jumătate. Dacă fac același lucru de zece ori pe zi, în a douăzeci și cincea zi de lucru încep să câștig timp.</p>
<p>În ambele cazuri, demonstrația pe care ți-aș putea-o face într-un clip de treizeci de secunde ar arăta la fel.</p>
<figure>
  <img src="/images/blog/cat-ma-costa-sa-economisesc-masinaria-care-economiseste-cinci-minute.webp" alt="Un braț robotic apasă Enter. Lângă instalația marcată „20 h”, un ecran afișează rezultate de căutare și un cronometru arată „5 min”." width="1672" height="941" loading="lazy" decoding="async" />
</figure>
<p>Mai e o socoteală pe care aș avea-o de făcut în cazul meu. Dacă, în același exemplu, agentul mi-ar economisi trei dintre cele cinci minute ocupându-se de ce se întâmplă după ce am făcut capturile, câte minute mai am la dispoziție să economisesc prin automatizarea căutării propriu-zise?</p>
<p>Două.</p>
<p>Dacă de aici încolo mai am de lucru 20 de ore pentru a scăpa și de cele două minute, tocmai am ajuns la 600 de repetări.</p>
<p>Și cu toate astea, dacă m-ai întreba dacă aș mai petrece o seară încercând să înțeleg ce poate face agentul respectiv, în ce condiții și unde se oprește, sunt șanse destul de mari să-ți spun că da. Cu atât mai mult cu cât, prin activitatea pe care mi-am propus să o desfășor, s-ar putea să ajung să-i explic altcuiva tocmai lucrurile astea.</p>
<p>Mi-ar prinde bine, totuși, să mă aud spunând, înainte de a mă apuca de treabă, că în seara asta am de gând să învăț ceva.</p>
<p>Altfel, există riscul ca, de fiecare dată când nu-mi iese câte o automatizare cu care mi-am propus să economisesc timp, să descopăr, la finalul serii, că am avut de fapt în plan să studiez.</p>
<h2 id="ce-faci-joi-seara">Ce faci joi seara?</h2>
<p>Am lăsat pentru sfârșit un amănunt din povestea cu frigiderul.</p>
<p>Ți-am spus că am avut de ales între două frigidere identice, dintre care unul era cu 300 de lei mai ieftin. În situația asta, inclusiv mie mi-ar fi fost destul de ușor să aleg.</p>
<p>Numai că joi, la ora opt și cinci minute, când am găsit primul frigider, eu habar n-aveam că există undeva un al doilea, mai ieftin cu 300 de lei. Cu atât mai puțin că aveam să-l găsesc la unsprezece și cinci.</p>
<p>La opt și cinci am zis să mă mai uit puțin.</p>
<p>La opt și douăzeci am găsit același model cu 50 de lei mai ieftin, dar nu-mi era foarte clar dacă mi-l aduc până în casă. Până să mă lămuresc, am mai găsit un model. Am vrut să văd ce are în plus. Pe la nouă, dacă tot citisem atâtea despre frigidere, mi s-a părut că ar fi păcat să mă opresc tocmai acum.</p>
<p>Nu-mi aduc aminte să fi hotărât, în vreunul dintre momentele astea, că sunt dispus să-mi petrec următoarele trei ore căutând un frigider.</p>
<p>Mă gândesc că, dacă m-ar fi sunat miercuri prietenul acela care locuiește la două străzi de benzinărie și m-ar fi întrebat ce fac joi seara, i-aș fi spus că n-am nimic în plan.</p>
<p>Dacă m-ar fi sunat joi, de la opt și un sfert încolo, din sfert în sfert de oră, să mă întrebe dacă mai durează mult, de fiecare dată aș fi avut toate motivele să-i răspund, cât se poate de sincer, că în zece minute termin.</p>
<p>Și uite cum, la sfârșitul serii, am putut să-ți spun la leu cât am economisit și mi-a fost aproape imposibil să-ți spun în ce moment am hotărât să renunț la seara respectivă.</p>
<figure>
  <img src="/images/blog/cat-ma-costa-sa-economisesc-in-zece-minute-termin.webp" alt="La 23:05, bărbatul compară aceleași frigidere. În camera întunecată se disting masa goală, cartea închisă și desenul neatins." width="1672" height="941" loading="lazy" decoding="async" />
</figure>
<p>Mai e ceva ce n-am trecut pe bonul acela. Pentru seara pe care tot zic că am s-o petrec cu prietenul meu trebuie să ne potrivim amândoi. Frigiderul pot să-l caut și la două noaptea.</p>
<p>Cred că am să-l sun să-l întreb ce face joi seara.</p>
<p>— De ce? Ai drum pe-aici?</p>
<p>— Da.</p>
<p>— Unde?</p>
<p>— La tine.</p>
<figure>
  <img src="/images/blog/cat-ma-costa-sa-economisesc-la-tine.webp" alt="Doi prieteni se întâlnesc la ușa verde. Mașina e parcată lângă casă, iar prin fereastră se văd două cești de cafea." width="1672" height="941" loading="lazy" decoding="async" />
</figure>
`,
} satisfies NewPost;
