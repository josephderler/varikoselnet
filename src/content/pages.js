// Rehber dışındaki sabit sayfalar: yol, başlık, açıklama ve tarihler.
// title en fazla 60, description en fazla 155 karakter (build uyarı verir).

export const SALE_PAGE = {
  path: "/satilik",
  navTitle: "Alan adları satılık",
  title: "varikosel.net ve varikosel.tr Alan Adları Satılık",
  description:
    "varikosel.net ve varikosel.tr alan adları satılık. Fiyat teklifle belirlenir; teklifinizi WhatsApp üzerinden iletin.",
  published: "2026-12-17",
  updated: "2026-12-17",
};

export const POLICY_PAGE = {
  path: "/yayin-ilkeleri",
  navTitle: "Yayın ilkeleri",
  title: "Yayın İlkeleri: Bu Rehber Nasıl Hazırlanıyor?",
  description:
    "varikosel.net'teki bilgilerin hangi kaynaklardan ve nasıl hazırlandığı, hekim kontrolü, güncelleme ve hata bildirimi hakkında açık bilgi.",
  published: "2026-12-17",
  updated: "2026-12-17",
};

export const STATIC_PAGES = [POLICY_PAGE, SALE_PAGE];

export function findStaticPage(path) {
  return STATIC_PAGES.find((p) => p.path === path);
}
