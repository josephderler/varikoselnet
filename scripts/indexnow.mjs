// IndexNow: canlı sitedeki URL'leri Bing, Yandex ve diğer IndexNow motorlarına bildirir.
//
// Yayından SONRA çalıştırın; anahtar dosyası canlı sitede yönlendirmesiz açılmalıdır.
//   npm run indexnow                                           -> canlı sitemap.xml'deki tüm URL'ler
//   npm run indexnow -- /varikosel-nedir /sik-sorulan-sorular  -> yalnız verilen yollar
//   npm run indexnow -- --dry-run                              -> göndermeden listeyi gösterir
import { SITE } from "../src/site.js";

const ENDPOINT = "https://api.indexnow.org/indexnow";
const key = SITE.indexNowKey;
const origin = SITE.url;
const host = new URL(origin).host;
const keyLocation = `${origin}/${key}.txt`;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const paths = args.filter((a) => a.startsWith("/"));

function fail(message) {
  console.error(`HATA: ${message}`);
  process.exit(1);
}

function getNoRedirect(url) {
  return fetch(url, {
    redirect: "manual",
    headers: { "User-Agent": "varikosel-indexnow/1.0" },
  });
}

// 1) Anahtar dosyası, yönlendirme olmadan 200 dönmeli ve anahtarı içermeli.
const keyRes = await getNoRedirect(keyLocation);
if (keyRes.status !== 200) {
  const location = keyRes.headers.get("location");
  fail(
    `${keyLocation} -> HTTP ${keyRes.status}${location ? ` (yönlendirme: ${location})` : ""}. ` +
      "Ana adres başka bir adrese yönleniyorsa önce Vercel Domains ayarını düzeltin; yayın sürüyorsa biraz bekleyin.",
  );
}
if ((await keyRes.text()).trim() !== key) {
  fail(`${keyLocation} içeriği anahtarla eşleşmiyor.`);
}

// 2) URL listesi: verilen yollar ya da canlı sitemap.xml
let urlList;
if (paths.length) {
  urlList = paths.map((p) => (p === "/" ? `${origin}/` : `${origin}${p}`));
} else {
  const sitemapUrl = `${origin}/sitemap.xml`;
  const sitemapRes = await getNoRedirect(sitemapUrl);
  if (sitemapRes.status !== 200) fail(`${sitemapUrl} -> HTTP ${sitemapRes.status}`);
  const xml = await sitemapRes.text();
  urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}
urlList = [...new Set(urlList)].filter((u) => u.startsWith(`${origin}/`));
if (!urlList.length) fail("Gönderilecek URL yok.");

console.log(`${urlList.length} URL:`);
for (const u of urlList) console.log(`  ${u}`);
if (dryRun) {
  console.log("--dry-run: gönderilmedi.");
  process.exit(0);
}

// 3) Gönder
const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
});
const MEANING = {
  200: "Tamam: URL'ler alındı.",
  202: "Kabul edildi: anahtar doğrulaması sürüyor.",
  400: "Hatalı istek.",
  403: "Anahtar geçersiz ya da anahtar dosyası bulunamadı.",
  422: "URL'ler bu alan adına ait değil ya da anahtar uyuşmuyor.",
  429: "Çok fazla istek; daha sonra tekrar deneyin.",
};
console.log(`IndexNow yanıtı: HTTP ${res.status} ${MEANING[res.status] ?? ""}`.trim());
if (res.status !== 200 && res.status !== 202) process.exit(1);
