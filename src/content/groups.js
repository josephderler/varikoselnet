// Rehber sayfalarının konu grupları. Ana sayfadaki konu kartları ve telefon
// menüsü aynı grupları ve aynı sırayı kullanır. Gruplar üç sayfalıktır (üç
// sütunlu ızgara dolar); iki sayfalık grup ana sayfada iki geniş sütunla
// gösterilir (Home.jsx). Sık sorulan sorular ayrıca bağlanır.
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
    title: "Tedavi yöntemleri",
    slugs: ["varikosel-tedavisi", "varikosel-ameliyati", "varikosel-embolizasyonu"],
  },
  {
    title: "Tedaviden sonra ve kısırlık",
    slugs: ["varikosel-ameliyati-sonrasi", "varikosel-ve-kisirlik"],
  },
  {
    title: "Özel durumlar",
    slugs: ["ergenlerde-varikosel", "kadinlarda-varikosel", "varikosel-askerlik-polis-pilot"],
  },
];
