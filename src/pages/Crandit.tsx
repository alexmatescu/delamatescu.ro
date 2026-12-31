import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import Seo from "@/components/Seo";

export const CRANDIT_UNIVERS_SEO = {
  title: "Universul CRANDIT — Ce facem cu ceea ce învățăm?",
  description:
    "Descoperă filosofia CRANDIT, cele șapte principii din cartea lui Alex Matescu și planurile pentru atelierele din Sibiu, educație și programe digitale.",
  canonical: "https://delamatescu.ro/crandit",
  imageUrl: "https://delamatescu.ro/images/blog/crandit-cover.webp",
};

const principii = [
  {
    lege: "Costurile",
    instrument: "Claritatea",
    intrebare:
      "Ce vreau, mai exact, și la ce sunt dispus să renunț pentru asta?",
  },
  {
    lege: "Răbdarea",
    instrument: "Repetiția",
    intrebare:
      "Ce pot continua să fac și în zilele în care încă nu văd niciun rezultat?",
  },
  {
    lege: "Asimetria",
    instrument: "Acțiunea",
    intrebare:
      "Ce sunt dispus să ofer la început, când încă primesc atât de puțin în schimb?",
  },
  {
    lege: "Norocul",
    instrument: "Navigarea",
    intrebare:
      "Unde aș putea ajunge mâine ca să am șansa de a întâlni o oportunitate pe care astăzi n-o văd?",
  },
  {
    lege: "Direcția",
    instrument: "Disciplina",
    intrebare:
      "Care dintre lucrurile care mi-au ocupat ziua m-a apropiat de ceea ce îmi doresc?",
  },
  {
    lege: "Identitatea",
    instrument: "Integritatea",
    intrebare:
      "Dacă mi-ar reuși ce mi-am propus, ce mi-ar plăcea să rămână neschimbat la mine?",
  },
  {
    lege: "Timpul",
    instrument: "Toposul",
    intrebare: "Cât timp îi dau acestei încercări, unde și alături de cine?",
  },
];

const planuri = [
  {
    an: "2027 · Cartea și primele întâlniri",
    intro: null,
    directii: [
      {
        nume: "CRANDIT Books",
        text: (
          <>
            Îmi propun să lansez{" "}
            <em>CRANDIT — Mitul succesului peste noapte</em> în română și în
            engleză.
          </>
        ),
      },
      {
        nume: "CRANDIT Community",
        text: "După maraton, vreau să organizez la Sibiu primele ateliere în care să lucrăm împreună pornind de la situații din viața participanților.",
      },
      {
        nume: "CRANDIT Experience",
        text: "Pentru toamnă pregătesc primele evenimente în care vom putea încerca exercițiile, compara experiențele și discuta ce a funcționat pentru fiecare.",
      },
    ],
  },
  {
    an: "2028 · În școli, în echipe și în practica de zi cu zi",
    intro:
      "Pentru 2028 îmi propun să extind evenimentele și să dezvolt încă trei direcții.",
    directii: [
      {
        nume: "CRANDIT Education",
        text: "Exerciții și materiale pe care copiii, adolescenții și profesorii să le poată folosi împreună.",
      },
      {
        nume: "CRANDIT Corporate",
        text: "Programe în care echipele să lucreze pe decizii și dificultăți din propria activitate.",
      },
      {
        nume: "CRANDIT Digital",
        text: "Instrumente prin care să poți relua un exercițiu, să urmărești ce ai încercat și să revii la propriile observații.",
      },
    ],
  },
];

const linkAuriu =
  "text-[#c9a86c] underline underline-offset-4 decoration-[#c9a86c]/40 hover:decoration-[#c9a86c]";

const Titlu = ({ children }: { children: ReactNode }) => (
  <h2 className="font-trajan text-2xl md:text-3xl text-[#c9a86c] text-balance leading-snug mb-8">
    {children}
  </h2>
);

const Sectiune = ({ children, id }: { children: ReactNode; id?: string }) => (
  <section
    id={id}
    className="container-prose scroll-mt-24 border-t border-[#c9a86c]/15 py-14 md:py-20 space-y-5"
  >
    {children}
  </section>
);

/** Prima literă a fiecărui cuvânt din pereche, evidențiată. */
const CuInitiala = ({ cuvant }: { cuvant: string }) => (
  <>
    <span className="text-[#c9a86c] text-[1.35em]">{cuvant[0]}</span>
    {cuvant.slice(1)}
  </>
);

const Crandit = () => (
  <div className="bg-[#151515] text-[#f5f0e8]/85 text-[1.0625rem] leading-[1.8]">
    <Seo
      title={CRANDIT_UNIVERS_SEO.title}
      description={CRANDIT_UNIVERS_SEO.description}
      canonicalUrl={CRANDIT_UNIVERS_SEO.canonical}
      imageUrl={CRANDIT_UNIVERS_SEO.imageUrl}
      // JSON-LD e randat server-side de head()-ul rutei (@/routes/_site/crandit).
    />

    <header className="container-prose pt-20 md:pt-32 pb-14 md:pb-20 space-y-5">
      <p className="text-xs uppercase tracking-[0.22em] text-[#c9a86c]">
        CRANDIT · Fondat de Alex Matescu
      </p>
      <h1 className="font-trajan text-3xl md:text-5xl text-[#c9a86c] text-balance leading-tight pb-5">
        Ce facem cu ceea ce învățăm?
      </h1>
      <p>
        Mi-ar plăcea ca, peste câțiva ani, să întâlnesc un om care folosește
        ceva din cartea mea și care, întrebat dacă a citit-o, să-mi spună că n-a
        auzit în viața lui de ea.
      </p>
      <p>L-aș întreba de unde a învățat atunci să facă lucrul acela.</p>
      <p>
        Să presupunem că mi-ar spune că de la fiica lui. Iar ea, de la un
        profesor care, într-o după-amiază, a rămas cu câțiva elevi după ore să
        vadă împreună cât îi costă să facă toate lucrurile despre care spun că
        n-au timp să le facă.
      </p>
      <p>
        Ei bine, mi-ar plăcea să-l cunosc și pe profesor. Sunt curios ce a
        păstrat din ce am scris eu, ce a schimbat și, mai ales, ce au avut de
        adăugat copiii.
      </p>
      <p>Pentru astfel de întâlniri vreau să construiesc CRANDIT.</p>
      <p className="flex flex-wrap gap-x-8 gap-y-3 pt-4">
        <Link to="/carte" className={linkAuriu}>
          Descoperă cartea
        </Link>
        <a href="#ce-pregatesc" className={linkAuriu}>
          Vezi ce pregătesc
        </a>
      </p>
    </header>

    <Sectiune>
      <Titlu>Ce este CRANDIT?</Titlu>
      <p>
        CRANDIT este un proiect educațional pe care l-am început odată cu
        scrierea cărții <em>CRANDIT — Mitul succesului peste noapte</em>.
        Misiunea lui este să contribuie la educarea, creșterea și dezvoltarea
        oamenilor.
      </p>
      <p>
        Pentru mine, CRANDIT este o <strong>filosofie de viață</strong> prin
        întrebările pe care am ajuns să mi le pun înainte de a hotărî ce merită
        să urmăresc și cât sunt dispus să plătesc pentru asta.
      </p>
      <p>
        Am așezat aceste întrebări într-un{" "}
        <strong>sistem de principii pentru dezvoltare personală</strong>. Cele
        șapte litere ale numelui mă ajută să le țin minte.
      </p>
      <p>
        Din felul în care le încerc în viața de zi cu zi se conturează și o{" "}
        <strong>metodologie de învățare și acțiune</strong>. Aleg o situație
        concretă, încerc ceva, mă uit la ce s-a întâmplat și hotărăsc ce merită
        să repet sau să schimb. Uneori înțeleg ce am învățat abia când încerc
        să-i explic altcuiva.
      </p>
    </Sectiune>

    <Sectiune>
      <Titlu>Șapte întrebări pe care le poți lua cu tine</Titlu>
      <p>
        Gândește-te la un lucru pe care tot spui că vrei să-l faci. Păstrează-l
        în minte cât citești întrebările.
      </p>
      <ul className="pt-4 divide-y divide-[#c9a86c]/10">
        {principii.map((p) => (
          <li key={p.lege} className="py-5">
            <strong className="block font-trajan text-[#f5f0e8]">
              <CuInitiala cuvant={p.lege} /> și{" "}
              <CuInitiala cuvant={p.instrument} />
            </strong>
            {p.intrebare}
          </li>
        ))}
      </ul>
    </Sectiune>

    <Sectiune>
      <div className="border border-[#c9a86c]/30 bg-[#1a1a1a] p-6 md:p-10 space-y-5">
        <Titlu>Cât mă costă o jumătate de oră de lectură?</Titlu>
        <p>
          Să zicem că vreau să citesc în fiecare seară câte o jumătate de oră.
          Dacă am pus cartea pe noptieră și m-am culcat cu o jumătate de oră mai
          târziu, am aflat destul de repede de unde am luat timpul pentru citit.
        </p>
        <p>Din somn.</p>
        <p>
          Dacă fac asta o săptămână, duminică pot să număr paginile citite.
          Mi-ar prinde bine să mă întreb și de câte ori am avut răbdare să
          ascult ce îmi povestea omul de lângă mine dimineața, la cafea.
        </p>
        <p>
          Încearcă și tu, cu lucrul la care te-ai gândit mai devreme. Scrie de
          unde vei lua timpul de care ai nevoie și cine, în afară de tine, va
          simți schimbarea. Revino peste o săptămână la ce ai scris. Cât de bine
          ai socotit?
        </p>
      </div>
    </Sectiune>

    <Sectiune>
      <Titlu>Ce înțeleg printr-un viitor mai educat și mai sănătos</Titlu>
      <p>
        Când spun „mai sănătos”, mă gândesc la sănătatea noastră{" "}
        <strong>
          mintală, fizică, relațională, financiară, socială și culturală
        </strong>
        .
      </p>
      <p>
        Mă gândesc la felul în care trăim cu propriile gânduri, ne îngrijim
        corpul, ne purtăm cu oamenii apropiați și ne gospodărim banii. Mă
        interesează în egală măsură ce facem pentru comunitățile din care facem
        parte și cum alegem ce păstrăm, ce punem sub semnul întrebării și ce dăm
        mai departe din cultura în care am crescut.
      </p>
      <p>
        Îmi doresc ca oamenii care descoperă CRANDIT să poată pune în practică
        ceea ce învață și să-i ajute, la rândul lor, pe alții să facă același
        lucru.
      </p>
    </Sectiune>

    <Sectiune id="ce-pregatesc">
      <Titlu>Ce pregătesc</Titlu>
      {planuri.map((etapa) => (
        <div key={etapa.an} className="space-y-5 pb-6">
          <h3 className="font-trajan text-lg text-[#c9a86c]">{etapa.an}</h3>
          {etapa.intro && <p>{etapa.intro}</p>}
          {etapa.directii.map((d) => (
            <p key={d.nume}>
              <strong className="text-[#f5f0e8]">{d.nume}</strong> — {d.text}
            </p>
          ))}
        </div>
      ))}
    </Sectiune>

    <Sectiune>
      <Titlu>Primii 50 de cititori</Titlu>
      <p>
        Am rezervat primele 50 de exemplare ale ediției de prepublicare pentru
        oamenii de la care vreau să aflu ce a ajuns la ei din ce am vrut eu să
        spun. Ei vor forma <strong>CRANDIT Founding Circle — Primii 50</strong>.
      </p>
      {/* După distribuirea exemplarelor și după 31 mai 2027 textul se actualizează. */}
      <p>
        În pachet vei găsi două invitații. Una este să-mi scrii ce părere ai
        despre carte. Cealaltă este să descoperi ce pregătesc mai departe și,
        dacă dorești, să stăm de vorbă între patru ochi.
      </p>
      <p>
        Aceste conversații individuale vor avea loc exclusiv în aprilie și mai
        2027, telefonic sau online. Dacă ești din Sibiu, putem lua cina
        împreună, doar noi doi. Poți alege oricare dintre invitații, pe amândouă
        sau poți păstra cartea pentru tine.
      </p>
    </Sectiune>

    <Sectiune>
      <Titlu>Înapoi la profesorul de la început</Titlu>
      <p>
        Mi-ar plăcea ca, într-o bună zi, profesorul acela să poată organiza
        singur un atelier CRANDIT, folosind metodologia și instrumentele pe care
        le dezvolt. Să aleagă un exercițiu potrivit pentru elevii lui și să știe
        ce să facă mai departe când unul dintre ei îi dă un răspuns pe care eu
        nu l-am prevăzut.
      </p>
      <p>Asta înțeleg prin a deveni un multiplicator al filosofiei CRANDIT.</p>
      <p>
        Iar dacă într-o seară un copil ajunge acasă și își întreabă tatăl „Tată,
        tu de unde ai luat timpul pentru asta?”, tare mi-ar plăcea să aflu ce
        i-a răspuns.
      </p>
      <p className="italic pt-4">
        Alex Matescu
        <br />
        Fondator CRANDIT
      </p>
      <p className="flex flex-wrap gap-x-8 gap-y-3 pt-4">
        <Link to="/carte" className={linkAuriu}>
          Descoperă cartea
        </Link>
        <Link to="/contact" className={linkAuriu}>
          Scrie-mi despre o idee de colaborare
        </Link>
      </p>
    </Sectiune>
  </div>
);

export default Crandit;
