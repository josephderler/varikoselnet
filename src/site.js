const TR_MONTHS = [
  "Ocak",
  "Şubat",
  "Mart",
  "Nisan",
  "Mayıs",
  "Haziran",
  "Temmuz",
  "Ağustos",
  "Eylül",
  "Ekim",
  "Kasım",
  "Aralık",
];

// "2026-11-07" -> "7 Kasım 2026". Intl yerine sabit tablo: sunucuda üretilen
// HTML ile tarayıcıdaki hydration çıktısı her ortamda aynı kalır.
export function formatTrDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${TR_MONTHS[m - 1]} ${y}`;
}

const SITE_UPDATED_ISO = "2026-12-17";

export const SITE = {
  domain: "varikosel.net",
  url: "https://varikosel.net",
  name: "varikosel.net",
  // Site geneli tarih (ana sayfa, footer). Rehber sayfalarının yayın ve
  // güncelleme tarihleri src/content/articles.js içinde sayfa başına tutulur.
  updatedISO: SITE_UPDATED_ISO,
  updatedText: formatTrDate(SITE_UPDATED_ISO),
  // IndexNow anahtarı (Bing, Yandex ve diğer IndexNow motorları). Gizli değildir:
  // build sırasında dist/<anahtar>.txt olarak yayınlanır; scripts/indexnow.mjs kullanır.
  indexNowKey: "52aee0fe1ca76d72f666e34ec23e8c5f",
  // Satılık alan adları (sitede birlikte gösterilir)
  domainsForSale: ["varikosel.net", "varikosel.tr"],
  whatsappHandle: "@heryerdeyim",
  whatsappUrl:
    "https://wa.me/@heryerdeyim?text=" +
    encodeURIComponent(
      "Merhaba, varikosel.net / varikosel.tr alan adları için teklif vermek istiyorum.",
    ),
  // Hata bildirimi (Yayın ilkeleri sayfası) ayrı bir WhatsApp hesabına gider;
  // satış teklifleri yukarıdaki whatsappHandle hesabında kalır.
  whatsappReportHandle: "@yuuussuuff",
  whatsappReportUrl:
    "https://wa.me/@yuuussuuff?text=" +
    encodeURIComponent("Merhaba, varikosel.net'te bir hata bildirmek istiyorum: "),
};

export const SOURCES = {
  medlineplus: {
    label: "MedlinePlus (ABD Ulusal Tıp Kütüphanesi): Varicocele",
    url: "https://medlineplus.gov/ency/article/001284.htm",
  },
  eauSrh: {
    label:
      "Avrupa Üroloji Derneği (EAU): Cinsel ve Üreme Sağlığı Kılavuzu",
    url: "https://uroweb.org/guidelines/sexual-and-reproductive-health",
  },
  eauPaed: {
    label: "Avrupa Üroloji Derneği (EAU): Çocuk Ürolojisi Kılavuzu",
    url: "https://uroweb.org/guidelines/paediatric-urology",
  },
  aua: {
    label:
      "Amerikan Üroloji Derneği (AUA/ASRM): Erkek İnfertilitesi Kılavuzu (2020, 2024 güncellemesi)",
    url: "https://www.auanet.org/guidelines-and-quality/guidelines/male-infertility",
  },
};

export function slugify(text) {
  const map = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", İ: "i" };
  return text
    .replace(/[çğıöşüİ]/g, (c) => map[c])
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
