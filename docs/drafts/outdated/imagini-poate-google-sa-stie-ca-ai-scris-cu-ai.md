---
document: "Fișă editorială pentru integrarea imaginilor"
article_slug: "poate-google-sa-stie-ca-ai-scris-cu-ai"
section: "AI Visibility Lab"
series: "Urmele digitale"
language: "ro"
updated: "2026-12-07"
images:
  - role: cover
    name: "Unde era avionul?"
    source_file: "Iluzia avionului, demascată în studio.png"
    suggested_web_file: "unde-era-avionul.webp"
    alt: "Pe telefon, un tânăr pare să zboare deasupra norilor. În dreapta, marginea cabinei și suportul metalic al fundalului dezvăluie studioul."
    caption: "Unde ai fi spus că se află tânărul dacă vedeai doar ecranul telefonului?"
    credit_text: "Ilustrație editorială generată cu AI."
    social_image: true
  - role: inline
    name: "Ce ai verificat, de fapt?"
    source_file: "ce-ai-verificat-de-fapt.png"
    suggested_web_file: "ce-ai-verificat-de-fapt.png"
    source_width: 1800
    source_height: 1010
    alt: "Tabel cu trei exemple de dovezi: o captură verificată, un filigran într-un pasaj și o scădere de afișări. Fiecare lasă o întrebare deschisă."
    caption: "Ce poți susține din ceea ce ai verificat și ce ar mai trebui să afli?"
    social_image: false
  - role: inline
    name: "Alex, îmi arăți căutarea?"
    source_file: "alex-imi-arati-cautarea.png"
    suggested_web_file: "alex-imi-arati-cautarea.png"
    source_width: 1800
    source_height: 1050
    alt: "Două trasee pornesc de la cererea clientului. O căutare executată produce răspunsuri datate. O estimare produce ipoteze de verificat."
    caption: "Ce ar trebui să-i pot arăta clientului depinde de întrebarea pentru care m-a plătit."
    social_image: false
---

# Cele trei imagini ale articolului

Articolul începe cu o fotografie care poate induce privitorul în eroare și se încheie cu un client care cere să vadă dovada muncii. Cele trei imagini urmăresc acest parcurs. Câmpurile din antet conțin textele de publicare. Numele propuse pentru web se adaptează la convențiile proiectului.

## 1. Coperta · Unde era avionul?

**Amplasare.** În locul rezervat copertei de șablonul Lab, înainte de primul paragraf despre George Buhnici.

**Descriere.** Telefonul din prim-plan încadrează tânărul, fotoliul crem și hubloul la apus. Cadrul mai larg lasă la vedere marginea din placaj a cabinei, podeaua studioului și piciorul pe care stă panoul cu nori. Personajul este fictiv. Episodul lui Buhnici este sursa exemplului povestit în articol.

**Recomandare.** Afișează legenda și creditul de proveniență împreună. Folosește coperta și pentru previzualizarea articolului pe Facebook și LinkedIn. Verifică decuparea pe mobil și în previzualizarea socială: telefonul din stânga și suportul din dreapta trebuie să rămână ambele vizibile. Măsoară dimensiunile fișierului exportat înainte de completarea câmpurilor de lățime și înălțime.

[Imaginea-sursă]poate-google-sa-stie-ca-ai-scris-cu-ai.png

## 2. Diagrama · Ce ai verificat, de fapt?

**Amplasare.** La finalul secțiunii „Dacă Google poate identifica un semnal, îmi penalizează articolul?”, după paragraful care începe cu „Dacă o agenție îmi arată mâine o scădere în Search Console”.

**Descriere și echivalent accesibil.** Cele trei rânduri sunt comparații independente. Pentru publicarea pe mobil, tabelul poate fi randat în HTML sau sub formă de carduri cu aceleași antete. PNG-ul poate fi descărcat separat.

| Ce ai în față | Ce poți susține | Ce rămâne de verificat |
|---|---|---|
| O fotografie cu proveniență verificată | Poți verifica originea capturii. | Avionul era în zbor, la sol sau într-un decor? |
| Un filigran detectat într-un pasaj | Ai un indiciu despre proveniența pasajului examinat. | Cine a făcut cercetarea și cine a verificat afirmațiile? |
| O scădere de afișări în Search Console | Pagina a avut mai puține afișări în perioada comparată. | Ce dovadă leagă scăderea de folosirea AI? |

[Diagrama-sursă]ce-ai-verificat-de-fapt.png

## 3. Diagrama · Alex, îmi arăți căutarea?

**Amplasare.** În secțiunea „Ce a cumpărat omul care m-a plătit?”, imediat după fraza „îmi lipsește tocmai lucrul pentru care m-a plătit”. Paragraful despre preț urmează sub diagramă.

**Descriere și echivalent accesibil.** Diagrama pornește de la întrebarea „Ce am convenit să afle clientul?”. Pe mobil, cele două ramuri pot fi afișate una sub alta, în această ordine.

1. **Ce apare la căutare?** Rulez căutările convenite. Păstrez întrebările, răspunsurile și data fiecărei rulări. Îi arăt clientului ce a apărut și pe ce îmi bazez concluzia.
2. **Ce merită căutat?** Formulez cu AI ipoteze despre ce ar putea apărea. Notez presupunerile și întrebările prin care le putem testa. Îi arăt clientului ce propun să verificăm și de ce.

**Distribuire.** Această diagramă poate însoți separat o postare Ichnometria despre ce primește clientul când comandă o analiză. Pentru distribuirea articolului integral, imaginea principală rămâne coperta.

[Diagrama-sursă]alex-imi-arati-cautarea.png

## Integrare în Claude Code

- Preia cele trei fișiere-sursă și integrează-le în directorul de imagini al articolului, conform structurii existente din Lab. Linkurile de mai sus identifică originalele pentru editor. În pagina publică folosește URL-urile activelor servite de site.
- Mapează coperta în câmpul de imagine principală al șablonului și în nodul existent `Article.image` ca `ImageObject`. Completează `url`, `name`, `caption`, `width` și `height` după export. Păstrează creditul vizibil al ilustrației. Pentru diagrame folosește legendele și textele alternative proprii.
- Pentru distribuire, setează `og:image`, `og:image:alt`, `twitter:image`, `twitter:image:alt` și `twitter:card: summary_large_image` pe baza copertei. URL-urile sociale trebuie să fie absolute și să indice fișierul final.
- Verifică pagina randată la lățime de telefon și pe desktop. Asigură citirea integrală a diagramelor prin tabelul și lista de mai sus dacă imaginea devine prea mică. Verifică ordinea figurilor, textele alternative și încărcarea celor trei active.
