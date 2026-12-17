// Rehber sayfalarının konu grupları. Ana sayfadaki konu kartları ve telefon
// menüsü aynı grupları ve aynı sırayı kullanır. Her grupta üç sayfa durur
// (üç sütunlu ızgarada boşluk kalmasın); sık sorulan sorular ayrıca bağlanır.
export const GUIDE_GROUPS = [
  {
    title: "Temel bilgiler",
    slugs: ["varikosel-nedir", "varikosel-belirtileri", "varikosel-nedenleri"],
  },
  {
    title: "Ağrı, spor ve bitkisel yöntemler",
    slugs: ["varikosel-agrisi", "varikosel-ve-spor", "varikosel-bitkisel-tedavi"],
  },
  {
    title: "Tanı ve ayırt etme",
    slugs: ["varikosel-tanisi", "varikosel-dereceleri", "varikosel-fitik-hidrosel-farki"],
  },
  {
    title: "Tedavi ve ameliyat",
    slugs: ["varikosel-tedavisi", "varikosel-ameliyati", "varikosel-ameliyati-sonrasi"],
  },
  {
    title: "Özel durumlar",
    slugs: ["varikosel-ve-kisirlik", "ergenlerde-varikosel", "varikosel-askerlik-polis-pilot"],
  },
];
