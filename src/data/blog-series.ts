/**
 * Seriile de pe blog, în ordinea de lectură. Un articol aparține cel mult unei
 * serii. La un episod nou, slug-ul se
 * adaugă de skill-ul publica-articol-blog (§24.1).
 */
export type BlogSeries = { title: string; slugs: string[] };

export const blogSeries: BlogSeries[] = [
  {
    title: "Anatomia declinului",
    slugs: [
      "anatomia-declinului-cum-imperiile-cad",
      "anatomia-declinului-ep-1-roma-marcus",
      "anatomia-declinului-ep-2-alexandru-cel",
      "anatomia-declinului-ep-3-mongolii-si",
      "anatomia-declinului-ep-4-imperiul",
      "anatomia-declinului-ep-5-carol-quintul",
      "anatomia-declinului-ep-6-imperiul-mogul",
      "anatomia-declinului-ep-7-dinastia-qing",
      "anatomia-declinului-ep-8-uniunea",
      "anatomia-declinului-ep-9-gloria",
      "anatomia-declinului-ep-10-epoca",
      "anatomia-declinului-interludiu-de-la",
      "epilogul-seriei-anatomia-declinului",
    ],
  },
  {
    title: "Treptele învățării",
    slugs: [
      "cum-invatam-cu-adevarat-si-de-ce-nu-e",
      "nu-stii-ca-nu-stii-despre-inceputul",
      "stii-ca-nu-stii-prima-victorie",
      "stii-ca-stii-despre-incredere-curba",
      "nu-stii-ca-stii-despre-maiestrie",
      "spirala-invatarii-arta-de-te-reinventa",
    ],
  },
  {
    title: "Despre râs",
    slugs: [
      "rasul-nu-e-umor-e-supravietuire-sociala",
      "rasul-ca-bilet-de-intrare-in-grup-sau",
      "rasul-ca-neutralizare-vinovatiei-sau-ca",
      "rasul-de-evitare-conflictului-de-ce",
      "cand-rasul-nu-cauta-aprobarea-ci",
    ],
  },
  {
    title: "Ritualuri și tradiții",
    slugs: [
      "ritualuri-traditii-si-identitate-ce",
      "de-ce-pentru-romani-traditiile-au-fost",
      "despre-reintregire-acasa-si-sensul",
    ],
  },
];
