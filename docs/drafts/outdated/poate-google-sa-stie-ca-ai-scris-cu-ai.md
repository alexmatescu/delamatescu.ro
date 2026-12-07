---
title: "Poate Google să știe că ai scris cu AI? Și ce ai promis omului care te plătește?"
seo_title: "Poate Google să detecteze și să penalizeze articolele AI?"
description: "Ce poate dovedi un filigran AI, cum tratează Google articolele generate și ce poate cere un client care plătește pentru analiza sau scrisul tău."
slug: "poate-google-sa-stie-ca-ai-scris-cu-ai"
author: "Alex Matescu"
mentions:
  - "@type": "Person"
    name: "George Buhnici"
citation:
  - "@type": "VideoObject"
    name: "Bogații pe care nu-i vezi: flexul e gratis, averea nu | #FollowTheMoney"
    url: "https://www.youtube.com/watch?v=jRirMogPmkY"
    author:
      "@type": "Person"
      name: "George Buhnici"
language: "ro"
section: "AI Visibility Lab"
series: "Urmele digitale"
status: "draft"
draft_date: "2026-12-02"
tags: ["proveniență digitală", "conținut generat cu AI", "Google Search", "transparență editorială"]
---

# Poate Google să știe că ai scris cu AI? Și ce ai promis omului care te plătește?

George Buhnici are o poză cu el într-un avion privat, în drum spre Mykonos. Dacă mi-ar fi trecut prin fața ochilor în timp ce derulam pe telefon, probabil m-aș fi întrebat ce caută Buhnici în Mykonos. Că a plecat acolo aș fi luat deja de bun. În episodul lui din seria *Follow the Money*, povestește însă că era în studio. Pentru imagine i-au ajuns două selfie-uri și o propoziție. [Episodul și relatarea lui George Buhnici](https://buhnici.ro/blogs/money/bogatii-invizibili-flex-gratis-avere-followthemoney)

Există și aplicații în care alegi direct ce viață vrei să apară în poză. În *larp*, de exemplu, poți să te așezi lângă hubloul unui avion privat sau la o piscină cu vedere spre Burj Khalifa. Poți să-ți pui și un ceas cu diamante la mână. Mi se pare interesant cât de puțin mai are de făcut cel care postează. Îmi arată încheietura mâinii și hubloul. De unde are bani, cu ce se ocupă și cât de bine îi merge sunt lucruri pe care le pot inventa și singur, în timp ce mă uit la el. [Descrierea aplicației în App Store](https://apps.apple.com/gb/app/larp-fake-flex-app/id6779339945)

## Dacă poza e autentică, unde era avionul?

Pe iPhone 18 Pro și Pro Max există un mod de fotografiere numit *Apple Reference Image*. Îl activezi și alegi să fotografiezi în acel mod. Pe lângă poza obișnuită, telefonul păstrează datele originale semnate digital de senzorul camerei principale. Asta permite verificarea originii capturii. Cuvântul care contează aici este „semnate”. Criptarea protejează accesul la date. Semnătura permite verificarea provenienței și a integrității datelor semnate. [Documentația Apple](https://support.apple.com/en-ie/128064)

Acum să zicem că tânărul din poză chiar s-a așezat pe scaunul acela și cineva l-a fotografiat. Am verificat captura. Bun. Dar dacă avionul era la sol? Dacă scaunul și hubloul făceau parte dintr-un decor închiriat pentru o oră? Aș avea o fotografie cu proveniență verificabilă și tot aș putea să mă înșel în privința vacanței. Mă întreb dacă nu facem ceva asemănător când vedem un articol, ni se pare că recunoaștem vocea unui model și credem că am aflat, dintr-odată, și cine l-a scris, și cât a muncit, și ce va face Google cu el.

## Ce urme poate lăsa AI într-un text?

Într-un articol pot exista indicii de natură diferită. Un detector obișnuit citește un pasaj și estimează, după tiparele de limbaj, cât de mult seamănă cu textele generate. Un alt mecanism intervine chiar în timpul scrierii. OpenAI descrie pentru ChatGPT în UE un filigran numit *textGrain*. Atunci când modelul are mai multe formulări posibile, alegerile lui pot forma, de-a lungul pasajului, un tipar pe care un detector autorizat să-l poată căuta ulterior. Fiind în formulare, semnalul se poate păstra și când copiezi paragraful pe blog. Detectarea are limite, mai ales când textul lasă puțin loc pentru variație. [Cum funcționează marcarea textului](https://help.openai.com/en/articles/8912793-provenance-signals-in-content-processed-by-openai-tools)

Mai există și semnarea informațiilor despre proveniența unui fișier, prin standardul C2PA. De exemplu, un PDF poate purta un marcaj care arată că a trecut printr-un instrument OpenAI. Inclusiv un document încărcat și exportat fără să-i fie schimbat conținutul poate primi un asemenea marcaj. Dacă aș spune apoi că AI a scris fiecare pagină, aș adăuga eu la dovadă exact partea care mă interesează. [Ce poate confirma marcajul unui PDF](https://developers.openai.com/api/docs/guides/content-provenance)

Distincția contează și în România. Articolul 50 din Regulamentul european privind inteligența artificială stabilește obligații diferite pentru furnizorul instrumentului și pentru cel care îl folosește ca să publice. Furnizorii vizați trebuie să facă rezultatele sintetice detectabile și să le marcheze într-un format care poate fi citit de mașină, în limitele fezabilității tehnice și cu excepțiile prevăzute pentru anumite funcții de editare. Pentru cel care publică, obligația relevantă aici privește textul generat sau manipulat cu AI în scopul informării publicului asupra unor chestiuni de interes public. Regulamentul prevede o excepție când textul a trecut prin revizuire umană sau control editorial și o persoană fizică ori juridică își asumă răspunderea editorială pentru publicare. Așadar, simplul fapt că un text apare pe un blog nu rezolvă întrebarea despre obligația de informare. Contează scopul publicării, revizuirea efectivă și cine răspunde pentru rezultat. [Articolul 50, EUR-Lex](https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32024R1689) · [Explicația ANCOM](https://www.ancom.ro/ai/obligatii-de-transparenta-articolul-50/)

## Dacă Google poate identifica un semnal, îmi penalizează articolul?

Google spune că utilizarea adecvată a AI este permisă în căutare. Politica sa tratează drept abuz producerea la scară a unor pagini al căror scop principal este manipularea clasamentului și care oferă puțină valoare cititorului. În politica publică nu apare o regulă prin care identificarea unui filigran într-un articol să ducă automat la retrogradarea blogului. Și faptul că un furnizor dispune de un detector pentru propriul marcaj lasă deschisă întrebarea dacă Google îl poate verifica sau îl folosește în clasare. [Ghidul Google pentru conținut generat cu AI](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) · [Politicile Google privind spamul](https://developers.google.com/search/docs/essentials/spam-policies)

Într-o analiză Ahrefs pe aproximativ 600.000 de pagini care ajunseseră în primele 20 de rezultate Google, detectorul companiei a clasificat 4,6% dintre ele ca integral generate cu AI. Corelația dintre proporția estimată de text AI și poziția ocupată era aproape zero. Dacă tocmai ai publicat primul articol pe site-ul firmei, cifra asta îți spune ceva destul de modest. În top se găsesc și asemenea pagini. Șansele articolului tău de a ajunge acolo rămân necunoscute, fiindcă paginile care au rămas în afara topului lipseau din comparație. [Metoda și rezultatele studiului Ahrefs](https://www.searchenginejournal.com/ahrefs-study-finds-no-evidence-google-penalizes-ai-content/550656/)

Nici cititorul și motorul de căutare nu evaluează același lucru. Într-un experiment cu 599 de participanți din Elveția germanofonă, oamenii au citit fragmente de știri înainte să afle cum fuseseră produse. Au evaluat similar credibilitatea, lizibilitatea și expertiza percepută pentru fragmente scrise de jurnaliști, asistate de AI sau generate integral cu AI. Pentru cine scrie eseuri în română rămâne, totuși, o întrebare pe care studiul nu a măsurat-o. Câți dintre cititori se întorc fiindcă vor să vadă ce mai ai *tu* de spus? [Studiul publicat în Scientific Reports](https://www.nature.com/articles/s41598-026-58743-0)

Dacă o agenție îmi arată mâine o scădere în Search Console și îmi spune că Google și-a dat seama că am scris cu AI, aș vrea să văd ce leagă cele două observații. Ce pagini au pierdut vizibilitate? Pentru ce căutări? Ce s-a întâmplat în același interval cu articolele redactate de oameni? Dacă aș accepta explicația doar fiindcă se potrivește cu graficul, aș face cu traficul cam ce făcusem deja cu vacanța lui Buhnici.

## Din ce parte a ecranului mă uit?

Când deschid ChatGPT ca să lucrez la ceva pentru Ichnometria, îl deschid și cu speranța că mă va ajuta să-mi cresc afacerea. Să zicem că, după o discuție cu un client, am de pus în ordine niște notițe. Am stat de vorbă cu omul, am revenit unde mi s-a părut că am înțeles lucruri diferite, iar acum am de mutat informația din notițe într-o fișă și din fișă într-un e-mail. Mai ales dacă e a cincea oară săptămâna asta când fac același lucru, înțeleg foarte bine tentația de a scurta procesul. Înțeleg ceva mai greu de ce aș socoti ora economisită drept creștere a afacerii, dacă mi-o petrec după aceea încercând încă trei aplicații care promit să-mi economisească timp.

Cineva care alege să lucreze fără AI poate citi e-mailul și poate spune că și el ar fi putut apăsa un buton. Poate că putea. Dar poate că în e-mail a găsit o promisiune pe care eu nu i-am făcut-o în discuție. Din partea mea de ecran se vede o sarcină repetitivă care îmi consumă timp și nervi. Din partea lui se vede că marți am stabilit ceva, iar miercuri i-am trimis altceva în scris. Mi-ar fi tare comod să pun supărarea lui pe seama faptului că judecă tehnologia. Între timp, omul încă așteaptă să afle ce am convenit.

Am mai scris despre felul în care judecăm ce face o tehnologie cu noi în [„Nu ne-am pierdut memoria. Am uitat să privim contextul.”](https://delamatescu.ro/blog/nu-ne-am-pierdut-memoria-am-uitat-sa-privim-contextul) și despre ce mi se întâmplă când încep s-o folosesc în propria muncă în [„AI schimbă lumea. Eu ce fac între timp?”](https://delamatescu.ro/blog/ai-schimba-lumea-eu-ce-fac-intre-timp). De data asta mă interesează omul care vede doar rezultatul. Cu atât mai mult dacă m-a și plătit pentru el.

## Ce a cumpărat omul care m-a plătit?

Să zicem că un antreprenor din Sibiu îmi cere să aflu ce răspuns primește cineva care caută cu ajutorul AI un serviciu ca al lui. La sfârșit primește un raport. Îl deschide și citește că firma lui apare mai rar decât cea a unui concurent. Poate că, pe baza a ce am scris eu acolo, luna viitoare își mută o parte din buget. În locul lui, cred că prima mea întrebare ar fi una destul de simplă. „Alex, tu chiar ai făcut căutările astea? Poți să-mi arăți ce ai întrebat și ce ți-a răspuns?”

Dacă am făcut căutările, am păstrat răspunsurile și am folosit AI ca să le pun într-o formă mai ușor de citit, îi pot arăta omului de unde am plecat. Putem chiar să ne uităm împreună la un răspuns și el să observe ceva ce mie mi-a scăpat. Dacă i-am descris unui model firma și l-am rugat să scrie cum *probabil* apare ea în căutări, aș putea obține un raport la fel de îngrijit. Numai că în ziua în care clientul îmi cere să-i arăt căutarea, îmi lipsește tocmai lucrul pentru care m-a plătit.

Mai rămâne și întrebarea pe care, dacă sunt sincer, mi-ar conveni mai puțin s-o aud. „Bine, Alex, dar dacă ție ți-a luat două ore în loc de opt, eu pentru ce am plătit?” Dacă ne-am înțeles la un tarif pe oră, răspunsul meu ar trebui să încapă pe factură: două ore. Dacă ne-am înțeles la un preț pentru o analiză, pot să termin mai repede și omul să primească tot ce i-am promis. Iar dacă m-a ales fiindcă i-am spus că voi scrie eu personal articolul în care își spune povestea, atunci și felul în care l-am scris face parte din ce a cumpărat. Ar fi cam târziu să-i explic abia la livrare că eu am înțeles altceva prin „scriu eu”.

Cred că aici am și eu ceva de învățat. Când spun „mă ocup eu”, pentru mine poate fi limpede că voi folosi instrumentele pe care le am la îndemână. Omul din fața mea poate înțelege, la fel de sincer, că tocmai i-am promis câteva ore din atenția mea. Și poate chiar de atenția aia avea nevoie. Mi se pare mai cinstit să lămurim asta cât încă poate alege dacă vrea să lucreze cu mine.

Un marcaj într-un document i-ar putea spune că la redactare a intervenit AI. Întrebarea „Alex, tu chiar ai făcut căutările astea?” tot mie trebuie să mi-o pună. Iar eu ar trebui să pot deschide căutarea și să i-o arăt.

<!-- HANDOFF PENTRU CLAUDE CODE — EXCLUDE DIN PAGINA RANDATĂ
Mapează mentions și citation din frontmatter în nodul Article/BlogPosting existent din JSON-LD. Păstrează Alex Matescu ca author al articolului și George Buhnici ca author al materialului video citat. Dacă schema de conținut filtrează câmpurile, adaptează maparea și verifică în HTML-ul randat numele, rolurile și URL-ul episodului. Păstrează și eventualele mențiuni sau citări existente.
Integrează articolul ca draft în colecția existentă de articole AI Visibility Lab de pe delamatescu.ro. Inspectează un articol vecin și schema proiectului. Adaptează numele câmpurilor, ruta, canonicalul și metadatele sociale la convențiile existente. Dacă titlul este randat din frontmatter, elimină H1 duplicat. Nu crea o taxonomie sau o secțiune nouă doar pentru acest articol. Data din frontmatter este data draftului. Folosește data publicării efective la lansare.
Păstrează vocea la persoana întâi, caracterul ipotetic al cazului client și al facturării și diferența dintre episodul Buhnici și exemplul separat larp. Verifică linkurile și randarea. Nu adăuga rezultate de audit, cifre de trafic, citate sau imagini fictive prezentate ca dovezi. Proces editorial pentru uzul autorului: ideea, exemplele, perspectiva și feedbackul au fost furnizate de Alex Matescu; redactarea draftului a fost asistată de ChatGPT. Revizuirea finală și aprobarea pentru publicare sunt în așteptare.
Trimitere inversă propusă, numai când noul articol are URL public: în „AI schimbă lumea. Eu ce fac între timp?”, la finalul secțiunii „Cum integrez AI în muncă fără să renunț la judecată”, adaugă: „Mi-a rămas însă o întrebare. Eu știu ce i-am dat instrumentului și ce am verificat după aceea. Cât din munca asta mai vede omul care citește doar textul publicat?” Leagă ultima întrebare de URL-ul canonic real al articolului nou. Pentru eseul despre memorie este suficient linkul existent din acest articol.
-->
