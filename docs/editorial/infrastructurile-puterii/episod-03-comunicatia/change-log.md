# Episodul 3 — Jurnal de modificări

Cea mai recentă versiune sus.

## v0.9.1 · 2026-12-12 (seara) · deciziile lui Alex (mod RESUME)

Aplică două decizii din `STATUS.md` §3 („Deciziile lui Alex, 2026-12-12 (seara)”). Fără cercetare nouă. O singură reverificare la sursă: „Carnot monte à la tribune”, *Archives parlementaires* t. XCVI p. 111 (Persée), confirmat.

- **D1. Deschidere strict documentară.**
  - Am scos paragraful reconstruit (operatorul la lunetă) și fraza de marcare („Scena e reconstruită…”). Articolul începe direct cu procesul-verbal din 30 august 1794.
  - Descrierea aparatului (bârna și brațele, lunetele, manivela, valabilitatea la verticală/orizontală) s-a mutat în S1, ca descriere atribuită surselor [4][5][6], fără personaj. Matricea dădea mecanismul în proprietatea E3, așa că trebuia păstrat.
  - Afirmația-axă a episodului (operatorii care nu cunoșteau valoarea semnelor, Du Camp) a rămas în deschidere, ca al treilea paragraf, după document. Metafora dominantă („Omul copiază o formă. Sensul ei stă în altă parte.”) e păstrată.
  - Metodologia: fraza despre scena reconstruită e înlocuită cu una despre procesul-verbal.
- **D2. Frauda fraților Blanc redusă la argument** (de la ~280 la ~95 de cuvinte, cu tot cu fraza despre bursă).
  - Rămân: motivul (cursul Bursei ajungea la Bordeaux cu diligența), cine, când, operatorul cumpărat de la Tours, semnul strecurat în depeșe și mecanismul (operatorii nu-l puteau deosebi, pentru că nu înțelegeau niciunul), plus puntea spre E5.
  - Scoase și rezervate pentru E5 (MATRICE §G2): codul obiectelor trimise prin poștă (mănuși, ciorapi, fular), semnalul „eroare” și corectura care nu oprea nimic, operatorul turnului Saint-Michel, cele 121 de treceri, absolvirea din martie 1837 și legea monopolului din 1837.
  - Precizie nouă: v0.9.0 spunea „semnal fals”. Semnul purta însă o informație reală despre rentă; fals era doar ca parte a depeșei. Formularea e acum „Semnul nu aparținea depeșei”.
- **`claims.csv`:**
  - C-E3-001…004 mutate în S1, cu formulări noi;
  - C-E3-005 și C-E3-006 cu formulări noi;
  - C-E3-010 (scena) eliminat;
  - C-E3-060 nuanțat (redus);
  - C-E3-061, 062, 063 eliminate din E3 și rezervate pentru E5.
  - Rămân 78 de rânduri, 19 coloane.
- **Lungime:** 2.871 de cuvinte de proză (v0.9.0: 3.047 cu același script; 3.055 raportat anterior, cu o metodă care dădea +8). Acum e în intervalul 2.300–3.000.
- **Note:** tot 21, toate folosite. Trimiteri: 75 (de la 77). Nota [4] (Du Camp): 12 (de la 14), 16%.

## v0.9.0 · 2026-12-12 · prima versiune completă (mod EPISODE 3)

Draft integral, cu deschidere, 8 secțiuni, puntea spre E4 și 21 de note. Are 3.055 de cuvinte de proză.

### A. Corecturi în urma verificării factuale (Faza 3, față de prima redactare)

- **F1** Nota 3: URL-ul generic al colecției Persée a fost înlocuit cu URL-ul paginii exacte (t. C, pp. 126–127).
- **F2** Deschiderea: curierul extraordinar spre Nord-Libre e trimis de omul lui Chappe de la Lille, nu „la cererea lui” într-o formulare ambiguă. Trimiterea [4] a fost adăugată la descrierea aparatului.
- **F3** S6: „Decretul a ajuns la armata din nord” a devenit „a ajuns la Lille”. Sursa confirmă doar Lille.
- **F4** S2: biografia lui Garcilaso e acum susținută de introducerea lui Markham la vol. I (mama, prințesă incașă; tatăl, conchistador; ediția de la Lisabona, 1609). Am adăugat referința în nota 10.
- **F5** S2: „nu duceau doar o scrisoare” (care sugera că purtau și scrisori) a devenit „nu purtau un obiect, ci mesajul însuși”.
- **F6** S2: am refăcut traducerea citatului din Polibiu („Cretani o sută au dezertat”), cu contrastul explicit față de fraza neprescurtată.
- **F7** S4: mesajul din 1844 apare acum în original, cu traducere aproximativă și cu precizarea că e un verset biblic.
- **F8** S4: „de 98 de cuvinte” a devenit „de aproape o sută de cuvinte”, pentru că versiunile diferă cu un cuvânt. Trimiterea mai departe a textului neterminat e acum descrisă ca greșeală.
- **F9** S4: creșterea debitului din 1866 e atribuită și condensatoarelor, nu doar obișnuinței operatorilor (Bright).
- **F10** Tabelul din S5:
  - disponibilitatea chasqui era „zi și noapte”, afirmație nesusținută exact; acum e atribuită lui Cieza: „nici furtunile nu le opreau”;
  - fiabilitatea pentru 1866 e acum semnalele „pline și puternice”;
  - reziliența chasqui e acum după Garcilaso (alergători suplimentari);
  - reziliența 1858: „un singur cablu”;
  - securitatea 1858 e acum atribuită jurnalelor;
  - securitatea 1866 e acum „nedocumentat în sursele consultate”, în locul unei generalizări.
- **F11** Frauda Blanc:
  - codul obiectelor e descris exact: ciorapi sau mănuși cenușii la scădere, mănuși albe sau fular la creștere, pentru renta de 3%;
  - la Bordeaux, semnalul îl comunica operatorul turnului Saint-Michel, nu „un om al fraților Blanc” care privea turnul.
- **F12** S7: definiția agentului e reformulată (vezi R1).
- **F13** S8: am scos superlativul „pentru prima dată” despre telegraf. Fraza spune acum că semnalul „putea ajunge întreg”.
- **F14** S1: „rezervată statului” a devenit „Publicul larg nu avea acces la ea”. Muzeul notează și deschiderea pentru comerț și loterie.
- **F15** S3: René Chappe a ascuns vocabularul „înainte să plece din Paris”, cum scrie sursa, nu „din clădirea administrației”.
- **F16** S6: buletinul AP a apărut ca „acordul cu China”, nu ca „tratatul”. Ulterior l-am scos pentru lungime (C).
- **F17** S3: am reformulat fraza despre turnurile fără vocabular, ca să nu sugereze un efect documentat al gestului din 1830.

### B. Corecturi în urma auditului anti-repetiție (față de E1 v0.9.2, E2 v0.9.0, LAB-16)

- **R1** Definiția agentului din E1 („un program care duce la capăt o sarcină în mai mulți pași, alegând singur o parte dintre ei”) era reluată aproape identic. Am reformulat-o funcțional, cu accent pe instrumente.
- **R2** MCP: E1 folosise pagina despre consimțământ. E3 folosește pagina *Transports* și un alt aspect (transportul fără sens).
- **R3** Cemri: E1 folosise taxonomia generală. E3 folosește doar exemplul concret din figura 3.
- **R4** Finalul E2 („douăzeci de cuvinte traversau Atlanticul fără ca vreun om să-l traverseze”) nu e reluat. Deschiderea E3 folosește o formulare diferită („Vestea a străbătut peste două sute de kilometri fără ca vreun om să-i străbată”), pe alt caz (Chappe, nu cablul). Tarifele cablului și economia Pony Express nu apar.

### C. Tăieturi pentru lungime (de la 3.155 la 3.055)

- Buletinul AP din 1858 (~30 de cuvinte), mutat în IDEI-NEUTILIZATE.
- Fraza lui Abraham Chappe despre construirea liniei „ca o luptă continuă cu obstacole” (~20).
- Pasajul despre Polibiu, comprimat (~15).
- Morse: propoziția despre înregistrarea mesajelor (~20).
- Fraze de legătură redundante în S3, S5, S6 și S7 (~25).

### D. Material scos sau neintrodus, cu destinație

- Holzmann 1991 (0,5 biți/s; 556 de stații): neintrodus, pentru că cifrele sunt incerte chiar după autor. Rândul C-E3-076.
- Garcilaso, viteza focurilor (2–3 ore pentru 500–600 de leghe): neintrodus, superlativ neverificabil. Rândul C-E3-077.
- Funcționarii lui Villèle care notau semnalele la fiecare 12 posturi; pierderile liniei Morse în 1845; plata lui Guibout; „Send faster” și cele 732 de mesaje (parțial folosite); finanțarea prin loterie; culorile khipu după Garcilaso (pentru E4). Toate sunt în `IDEI-NEUTILIZATE.md` (IN-E3-01…).
