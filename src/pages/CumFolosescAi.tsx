import Seo from "@/components/Seo";

/** Politica de transparență privind folosirea AI (decizia lui Alex, 2026-12-20). Textul se editează aici. */
const html = `
<p>Scriu despre inteligența artificială, o studiez în AI Visibility Lab și lucrez cu ea zilnic. Mi se pare firesc să spun deschis și cum o folosesc pe site-ul acesta: ce face ea, ce fac eu și cine răspunde pentru ceea ce publicăm.</p>
<p>Pe scurt: <strong>ideile, experiențele și concluziile sunt ale mele. AI-ul mă ajută să le redactez, să le verific și să le public. Ilustrațiile articolelor sunt generate cu AI, după conceptele mele.</strong></p>
<h2>Ce rămâne al meu</h2>
<p>Subiectele, întrebările de la care pornesc, experiențele pe care le povestesc și opiniile pe care le susțin îmi aparțin. Când scriu „am observat”, „am încercat” sau „am trăit”, descriu ceva ce mi s-a întâmplat mie, nu o experiență pe care un model lingvistic a formulat-o în locul meu.</p>
<p>Tot eu decid ce se publică, în ce formă și când. Niciun text nu ajunge pe site fără să-l fi citit și asumat.</p>
<h2>Cum folosesc AI la texte</h2>
<p>Folosesc mai multe instrumente de inteligență artificială: ChatGPT, Codex și Dot (OpenAI), Claude și Claude Code (Anthropic). Le folosesc în aproape toate etapele scrisului:</p>
<ul><li><strong>cercetare și documentare</strong>: explorarea unui subiect, găsirea surselor primare și a lucrărilor relevante. Sursa o citesc și o verific eu: un răspuns generat nu este, pentru mine, o sursă;</li><li><strong>prima versiune</strong>: pornind de la notele, ideile și experiențele mele, un model poate scrie o primă formă a textului. O citesc, o rescriu acolo unde nu mă reprezintă și decid ce rămâne;</li><li><strong>structurare și corectură</strong>: ordinea ideilor, claritatea, greșelile de exprimare și formulările alternative, pe care le accept, le modific sau le resping;</li><li><strong>verificare</strong>: identificarea afirmațiilor care au nevoie de o sursă și confruntarea lor cu sursele;</li><li><strong>publicare</strong>: metadate, date structurate, verificări tehnice și integrarea articolului în site.</li></ul>
<p>Ce nu las în seama AI-ului: să inventeze experiențe, citate, cifre sau surse și să decidă ce cred eu despre un subiect.</p>
<p>Modelele de limbaj greșesc, uneori convingător. De aceea, răspunderea pentru fiecare afirmație publicată aici rămâne a mea, indiferent cine a propus formularea.</p>
<h2>Imaginile</h2>
<p>Ilustrațiile articolelor sunt generate cu inteligență artificială (ChatGPT, OpenAI), pornind de la conceptele și descrierile mele. Sunt imagini simbolice, gândite să însoțească ideea unui text:</p>
<ul><li>nu sunt fotografii;</li><li>persoanele din ele nu sunt oameni reali;</li><li>nu documentează evenimente, locuri sau incidente reale, chiar și atunci când textul vorbește despre un eveniment real.</li></ul>
<p>La finalul fiecărui articol scrie dacă textul și ilustrațiile au fost realizate cu AI.</p>
<h2>AI Visibility Lab</h2>
<p>În AI Visibility Lab, inteligența artificială nu este doar un instrument, ci și obiectul cercetării: măsor felul în care sistemele AI descriu, citează și recomandă entități.</p>
<p>Capturile din pachetele de dovezi sunt capturi reale ale răspunsurilor primite de la aceste sisteme, făcute de mine. Conținutul lor nu este modificat: înainte de sigilare le convertesc doar în format WebP, apoi le public cu sume de control. Pentru prelucrarea lor (conversia formatului, recunoașterea textului din capturi, inventare) folosesc instrumente automate, inclusiv AI. Rezultatele prelucrării le verific înainte de a le folosi în rapoarte. Metodologia și limitele fiecărei măsurători sunt descrise în documentele laboratorului.</p>
<h2>Arhiva blogului</h2>
<p>Blogul are articole începând din 2014. Până la jumătatea anului 2025 le-am scris fără asistență AI. Articolele scrise de atunci încoace indică la final că textul a fost redactat cu asistență AI.</p>
<h2>Dacă găsești o greșeală</h2>
<p>Dacă un text conține o eroare, o sursă greșit înțeleasă sau o imagine care poate induce în eroare, scrie-mi prin <a href="/contact">pagina de contact</a>. Corecturile materiale le fac în articol și actualizez data modificării.</p>
<p><em>Ultima actualizare: 20 decembrie 2026.</em></p>
`;

const CumFolosescAi = () => (
  <>
    <Seo
      title="Cum folosesc inteligența artificială — Alex Matescu"
      description="Ce face AI-ul și ce fac eu pe delamatescu.ro: cum folosesc ChatGPT, Codex, Claude, Claude Code și Dot la texte, cum sunt generate ilustrațiile și cine răspunde pentru ce se publică."
      ogType="website"
    />
    <section className="container-prose pt-20 md:pt-32 pb-24">
      <p className="eyebrow mb-8">Transparență</p>
      <h1 className="font-serif text-4xl md:text-6xl leading-[1.05] tracking-tight text-balance">
        Cum folosesc inteligența artificială
      </h1>
      <div
        className="prose-editorial mt-12"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  </>
);

export default CumFolosescAi;
