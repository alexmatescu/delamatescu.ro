---
document_id: "PLAN-STD-DOC / E0.1"
title: "Inventarul ieșirilor — documentele produse de Ichnometria și AI Visibility Lab"
version: "0.1.0"
status: "Aprobat împreună cu STANDARD.md (E0.4)"
language: "ro-RO"
date_created: "2026-12-21"
date_modified: "2026-12-21"
plan: "PLAN-STANDARD-DOCUMENTE.md v0.2.0, pasul E0.1"
base_commits:
  delamatescu.ro: "ee81245"
  ichnometria.ro: "6150dfc"
---

# Inventarul ieșirilor (E0.1)

Inventarul cerut de SRC-01 §5, pe coloanele: document, declanșator, destinatar, sursă de date, generator, format, loc de stocare, exemplu, responsabil. Ultima coloană, **Familia**, leagă fiecare ieșire de familiile de documente din SRC-01 §1 și din machetele SRC-02.

Familiile:

| Cod | Familia | Identitatea principală (D-03, SRC-01 §1) | Macheta |
|---|---|---|---|
| F-INV | Invitație, ghid, chestionar, confirmare | Ichnometria | SRC-02 p. 2 |
| F-COM | Ofertă, contract, anexă, document administrativ | Ichnometria | SRC-02 p. 3–5 |
| F-RAP | Raport pentru client (audit, fișă completată, monitorizare) | Ichnometria; AVL ca referință metodologică | SRC-02 p. 6 |
| F-JUR | Document juridic (LEGAL-*) | Ichnometria | — (nu are machetă proprie; se aplică regulile comune) |
| F-MET | Standard, protocol, articol, experiment sau studiu public al laboratorului | AI Visibility Lab | SRC-02 p. 7 |
| F-SAB | Șablon sau fișă de lucru descărcabilă | marca sub care e publicat | SRC-02 p. 8 |
| F-DAT | Dovezi brute, CSV, JSON, capturi | identificare în index sau README; schema existentă se păstrează | — |
| F-AUT | E-mail de autentificare (Cloud Auth) | Ichnometria | — |

Responsabilul: **Alex** (Alex Matescu) pentru toate ieșirile. Coloana spune în plus cine declanșează ieșirea (clientul, adminul, sistemul, agentul local).

Prescurtări pentru locul de stocare: **bucket privat** = Supabase Storage, fără linkuri semnate (AGENTS.md Ichnometria, regula „Private files”); **Drive** = copia de rezervă din Google Workspace (F-32).

## 1. Ichnometria (ichnometria.ro)

### 1.1 E-mailuri

Toate trec prin `sendWorkspaceMail` (Gmail, `src/lib/mail.server.ts`, dry-run fără `MAIL_DELIVERY=live`), cu excepția celor marcate „Lovable” (e-mailurile aplicației Lovable, `src/lib/email-templates/`) și a celor de autentificare (Cloud Auth). Aspectul comun: `src/lib/mail-layout.ts` și `src/lib/MailSignature.tsx` (commit `bb1b388`, 18 decembrie 2026).

| # | Document | Declanșator | Destinatar | Sursa datelor | Generator | Format | Stocare | Exemplu | Familia |
|---|---|---|---|---|---|---|---|---|---|
| I-01 | Invitație în portal, cu LEGAL-007 atașat | adminul, „Client nou” (`onboardClient`) | clientul | invitația (token hash-uit, expirare), LEGAL-007 activ verificat prin SHA-256 | `src/lib/onboarding.functions.ts:170`, șablon `EMAIL-INV-ONB` (`legal-onboarding-email.ts`) | e-mail HTML + text, PDF atașat | `legal_communications` (fără token sau link) | previzualizare Lovable | F-INV |
| I-02 | Fișa trimisă spre revizuire (doar linkul) | adminul trimite fișa | membrii clientului | `entity_sheets` | `sendSheetReviewMail`, `src/lib/notification-mail.server.ts:40` | e-mail | — | test `notification-mails.test.ts` | F-INV |
| I-03 | Oferta emisă | adminul emite oferta | adresa canonică a clientului | `project_offers` (înghețată la emitere) | `sendOfferIssuedMail`, `notification-mail.server.ts:58` | e-mail | — | test | F-COM |
| I-04 | Acțiunea clientului (chestionar trimis, fișă confirmată) | clientul | proprietarul (`ownerEmail`) | numele entității, versiunea fișei, decizia, numărul de câmpuri contestate | `sendOwnerClientActionMail`, `notification-mail.server.ts:81` | e-mail cu text fix | — | test | F-INV (intern) |
| I-05 | Pachetul contractual confirmat | clientul confirmă oferta | adresa canonică a clientului | oferta înghețată + confirmarea | `sendContractPackage`, `src/lib/commercial-mail.server.ts:34` | e-mail + PDF (I-21) | — | — | F-COM |
| I-06 | Copia chestionarului trimis | clientul trimite chestionarul | adresa care a acționat | `response_snapshots` + anexa de clarificări | `sendQuestionnaireCopy`, `src/lib/document-copies.server.ts:140` | e-mail + PDF (I-24), cu SHA-256 | `entity-files/<entityId>/copie-…pdf`, `client_document_copies` | — | F-INV |
| I-07 | Copia fișei confirmate | clientul confirmă fișa | adresa care a acționat | versiunea confirmată + `sheet_confirmations` | `sendSheetCopy`, `document-copies.server.ts:186` | e-mail + PDF (I-24), cu SHA-256 | ca I-06 | — | F-INV |
| I-08 | Informarea DPN emisă | adminul emite DPN | clientul; copie internă proprietarului | `privacy-notice.ts` (versiunea curentă), ID `ICH-DPN-AAAA-NNNN` | `src/lib/privacy.server.ts:318` și `:327` | e-mail + PDF (I-23) | bucket privat `privacy-documents` | `~/Downloads/ICH-DPN-2026-0008_DPN-v1.0.pdf` | F-JUR |
| I-09 | Confirmarea comenzii de audit, cu chitanța Stripe | plata confirmată de Stripe | cumpărătorul | comanda înghețată, chitanța Stripe | `src/lib/audit-confirmation-mail.server.ts:105` (coada `audit_confirmation_mail`) | e-mail + PDF Stripe | — | test | F-COM |
| I-10 | Raportul auditului tehnic | executorul local postează raportul | cumpărătorul | raportul AVL-203 (I-30) | `src/lib/technical-audit.server.ts:256` (`auditReportMail`) | e-mail + PDF, cu SHA-256 | bucket privat `audit-reports` | — | F-RAP |
| I-11 | Comandă de audit de revizuit | rulare invalidă, refuz, plan respins | proprietarul | starea comenzii | `technical-audit.server.ts:271` | e-mail cu text fix | — | — | intern |
| I-12 | Rambursarea auditului | rambursare | cumpărătorul | comanda | `src/lib/audit-refund-mail.server.ts:109` | e-mail | — | test | F-COM |
| I-13 | Monitorizarea auditului | `audit-monitor` | proprietarul | starea executorului | `src/lib/audit-monitor.server.ts:133` | e-mail | — | — | intern |
| I-14 | Notificare de contact sau cerere de serviciu | formularul de contact sau de serviciu | proprietarul | `contact_submissions` | Lovable, șablon `contact-notification` | e-mail | — | previzualizare Lovable | intern |
| I-15 | Confirmarea pentru vizitator | formularul de contact sau de serviciu | vizitatorul | ca I-14 | Lovable, `visitor-confirmation` | e-mail | — | test `visitor-confirmation.test.tsx` | F-INV |
| I-16 | Confirmarea abonării la newsletter (double opt-in) | bifa de newsletter | abonatul | `newsletter_subscribers` | Lovable, `newsletter-confirmation` | e-mail | — | test | F-INV |
| I-17 | Confirmarea programării | programarea | vizitatorul | `src/lib/booking.server.ts` | Lovable, `booking-confirmation` | e-mail | — | test | F-INV |
| I-18 | Cererea de garanție | clientul cere garanția | proprietarul (`ownerEmail`) | `src/content/guarantee.ts` | `src/lib/guarantee.functions.ts:57`, prin șablonul Lovable `contact-notification` | e-mail | — | — | intern |
| I-19 | E-mailurile de autentificare (înscriere, link magic, recuperare, schimbarea adresei, reautentificare, invitație Cloud Auth) | contul | utilizatorul | Cloud Auth | `src/lib/email-templates/signup.tsx`, `magic-link.tsx`, `recovery.tsx`, `email-change.tsx`, `reauthentication.tsx`, `invite.tsx` | e-mail | — | previzualizare Lovable | F-AUT |

### 1.2 PDF-uri

| # | Document | Declanșator | Destinatar | Sursa datelor | Generator | Format | Stocare | Exemplu | Familia |
|---|---|---|---|---|---|---|---|---|---|
| I-20 | Documentele juridice LEGAL-001…011 | o versiune nouă (`npm run legal:pdf`) | public, clientul (prin portal și e-mail) | `src/content/legal/registry.ts` + Markdown din `src/content/legal/documents` | `src/lib/legal-pdf.ts` | PDF, o dată pe versiune | `public/documente/` + `src/content/legal/artifacts.json` (SHA-256, octeți, data) | `public/documente/ichnometria-informare-onboarding-LEGAL-007-v2.3.pdf` | F-JUR |
| I-21 | Pachetul contractual: oferta (document separat) și contractul completat (LEGAL-009 sau LEGAL-011) cu Anexa 1 și înregistrarea confirmării | emiterea ofertei; confirmarea | clientul | oferta înghețată; amprenta pachetului canonic fixată la emitere | `src/lib/contract-pdf.ts` (`offerPdfFileName`, `contractPdfFileName`) | PDF | generat din datele înghețate (același pachet dă același text) | numai în teste; nicio ofertă reală emisă (D-02) | F-COM |
| I-22 | Informarea DPN (inițială și confirmată) | emiterea DPN; confirmarea clientului | clientul | `privacy-notice.ts`, `ICH-DPN-AAAA-NNNN` | `src/lib/privacy-pdf.ts` | PDF imutabil | bucket privat `privacy-documents` | `ICH-DPN-2026-0008_DPN-v1.0.pdf` | F-JUR |
| I-23 | Exportul chestionarului și al fișei entității | clic pe „Export PDF” în portal sau admin | clientul sau adminul | chestionarul; fișa (versiunea fișei din baza de date) | `src/lib/export-pdf.ts:145` și `:198` | PDF descărcat în browser (`chestionar-<entitate>.pdf`, `fisa-<entitate>-v<n>.pdf`) | nu se stochează | — | F-INV / F-RAP |
| I-24 | Copiile chestionarului și ale fișei (I-06, I-07) | ca I-06, I-07 | ca I-06, I-07 | date înghețate | `src/lib/document-copies.server.ts` | PDF, SHA-256 în `client_document_copies` | `entity-files`, listat în `/portal/documente` | — | F-INV |
| I-25 | Harta de calibrare a afacerii (simulatorul gratuit) | vizitatorul, la final | vizitatorul | proiecția educațională a raportului (fără prețuri, fără date de contact) | `src/lib/simulator/pdf.ts` | PDF descărcat în browser (`harta-de-calibrare-<dată>.pdf`) | nu se stochează; nimic nu părăsește browserul | — | F-SAB |

### 1.3 Raportul auditului tehnic

| # | Document | Declanșator | Destinatar | Sursa datelor | Generator | Format | Stocare | Exemplu | Familia |
|---|---|---|---|---|---|---|---|---|---|
| I-30 | Raportul AVL-203 pentru client | comanda plătită, preluată de executorul local (`tools/audit-executor`, launchd la 2 minute) | cumpărătorul | planul de măsurare înghețat cu SHA-256, rularea AVL-203 | copia locală a instrumentului (`.claude/skills/verificare-tehnica-avl203`, `client.py`, Chrome) | PDF (`Ichnometria-audit-tehnic-<host>-<dată>.pdf`, `technical-audit-orders.ts:408`) | bucket privat `audit-reports`, fără suprascriere; dovezile în `evidence/` (ignorat de git) | — | F-RAP |

### 1.4 Pagini web cu rol de document

| # | Document | Sursa datelor | Generator | Familia |
|---|---|---|---|---|
| I-40 | Paginile juridice publice (`/legal`, `/confidentialitate`, `/cookies`, `/termeni-si-conditii`, `/legal/versiuni/<ID>/<versiune>`) | registrul LEGAL + Markdown | același parser ca PDF-ul (`src/content/legal/markdown.ts`) | F-JUR |
| I-41 | `/portal/documente` (lista copiilor și a documentelor primite) | `client_document_copies`, `legal_communications` | portal | F-INV |
| I-42 | `/metoda/documentatie` (harta documentelor AVL aplicate) | `src/content/docs.ts` (versiuni copiate de mână, C-12) | site | F-MET (prezentare Ichnometria) |
| I-43 | Registrul documentelor juridice (`docs/legal/LEGAL_DOCUMENT_REGISTER.md`) | registrul LEGAL | `npm run legal:register` (generat) | intern |

### 1.5 Documente manuale și de la terți

| # | Document | Unde | Observație | Familia |
|---|---|---|---|---|
| I-50 | Modelul ofertei și al contractului (draft de lucru) | `docs/legal/drafts/model-oferta-si-contract.md` | text-sursă pentru LEGAL-009/010/011; nu e o ieșire către client | F-COM (sursă) |
| I-51 | Dosarul pentru avocat | `docs/legal/dosar-avocat.md`, `reconciliere-dosar-avocat-2026-12-07.md` | documente interne; nu au ajuns încă la avocat (D-07) | intern |
| I-52 | Actele societății și contractul de comodat | `~/Documents/ICHNOMETRIA SRL/` | documente de la terți: originalele se păstrează (SRC-01 §3) | în afara standardului |
| I-53 | Factura (seria fiscală) | în afara site-ului (O-A9) | numărul se tastează exact ca pe factura reală | în afara standardului |

## 2. AI Visibility Lab (delamatescu.ro)

| # | Document | Declanșator | Destinatar | Sursa datelor | Generator | Format | Stocare | Exemplu | Familia |
|---|---|---|---|---|---|---|---|---|---|
| D-01 | Documentele normative AVL (AVL-001…501, AVL-MKT-001) | publicarea sau actualizarea | public | `src/content/lab/AVL/*.md` (frontmatter, C-09) | `src/data/lab-content/avl-*.ts` scrise de mână (C-13); skill-ul `publica-document-metodologic` | pagină web `/lab/metodologie/*` | git, site | `/lab/metodologie/fisa-entitatii` | F-MET |
| D-02 | Studiile de caz (CS-001, CS-002) | o fază nouă sau o corectură | public | `src/content/studii de caz/**` | skill-ul `publica-studiu-de-caz` | pagină web | git, site | `/lab/studii-de-caz/tabula-rasa-entity-resolution-studiu-de-caz` (v1.6.0, F5) | F-MET |
| D-03 | Articolele Lab (LAB-*) | publicarea | public | `src/content/lab/articles/*.md` | skill-ul `publica-articol-lab` | pagină web | git, site | — | F-MET |
| D-04 | Raportul AVL-203 pentru client (original) | rularea agentului | proprietarul site-ului verificat | rularea AVL-203 | `.claude/skills/verificare-tehnica-avl203/scripts/avl203/client.py` (`client-report`) | `client-report.html` + `client-report.pdf` (Chrome); varianta `--exemplu-public` | `evidence/` (ignorat de git) | CS-002 (delamatescu.ro) | F-RAP |
| D-05 | Raportul tehnic AVL-203 | rularea agentului | intern | rularea AVL-203 | `avl203_cli.py report` | `report.md`, `report.json` | `evidence/` | — | F-DAT |
| D-06 | Pachetele de dovezi (studii pe entitatea Alex Matescu) | o rulare T0/Fn | public | capturile brute | skill-ul `evidence-release` | README, index, CSV, `CHECKSUMS`, `VERIFICATION`, GitHub Release | GitHub Releases | `evidence-alex-matescu-f5-v1.0` | F-DAT |
| D-07 | Pachetele Market Discovery (MKT-RO-AIV) | o rulare Discovery | public | capturile brute | skill-ul `mkt-evidence-package` | CSV-uri, registrul de observații, `CHECKSUMS`, `VERIFICATION` | GitHub Releases | releaseurile PILOT-3…5 | F-DAT |
| D-08 | Fișa entității completată | completarea fișei pentru o entitate | public | AVL-205 | manual | Markdown | `docs/fise-entitate/FE-delamatescu-ro-v1.md` | `FE-delamatescu-ro-v1` | F-RAP (aplicare proprie) |
| D-09 | Fișierul `llms.txt` | publicări | public, agenți | scris de mână | manual | text | `public/llms.txt` | — | în afara standardului (index tehnic) |

## 3. Ce reiese din inventar

1. **Ieșiri inventariate:** 34 de rânduri în Ichnometria (19 tipuri de e-mail, 6 familii de PDF, raportul de audit, 4 pagini cu rol de document, 4 documente manuale sau de la terți) și 9 în AI Visibility Lab.
2. **Ieșiri care intră în pilot (E3, E4):** I-21 (dosarul ofertă–contract–anexă), I-30 și D-04 (raportul pentru client) și ghidul de portal, care încă nu există (C-18).
3. **Ieșiri care nu se schimbă vizual prin acest plan:** F-DAT (D-05, D-06, D-07: se păstrează schema existentă, SRC-01 §1), F-AUT (I-19: aspectul îl dă Cloud Auth; se verifică numai textul și semnătura în E5.2), documentele de la terți (I-52, I-53).
4. **Ieșiri care consumă versiuni AVL:** I-23 și I-24 (fișa, AVL-205), I-30 (AVL-203, AVL-204), I-42 (toate), D-01 (toate). Ele sunt țintele E1.3, E3.2 și E4.3.
5. **Repo-ul `~/ichnometria-catalog`** este o clonă mai veche a aceluiași GitHub (`alexmatescu/ichnometria.ro`), pe ramura `catalog-comercial`, al cărei ultim commit (`11211bc`, 14 decembrie 2026) e deja în istoria `ichnometria.ro`. Rămâne în afara planului.
6. **Nu există modele editabile** (DOCX, XLSX, prezentări) generate din cod în niciunul dintre proiecte. Șabloanele AVL-205 au fost mutate pe 12 decembrie 2026 în arhiva Ichnometria. E5.3 pornește de la zero.
