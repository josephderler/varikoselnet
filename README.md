# varikosel.net

"Bu alan adı satılık" sayfası ve varikosel bilgilendirme rehberi.
Vite + React + Tailwind 4. Build sırasında her sayfa statik HTML olarak üretilir
(arama motorları içeriği JavaScript beklemeden okur).

## Komutlar

```bash
npm install
npm run dev      # geliştirme
npm run build    # dist/ içine statik site + sitemap.xml + robots.txt
npm run preview  # build çıktısını yerelde aç
```

## Yapı

- `src/content/articles.js` — tüm bilgilendirme sayfalarının metni. Yeni sayfa eklemek
  için diziye bir nesne ekle; rota, sitemap, menü ve ana sayfa kartı otomatik oluşur.
  Her sayfanın `published` / `updated` tarihi burada; `updated` yalnızca metin gerçekten
  değişince ilerletilir (sayfadaki tarih, JSON-LD ve sitemap `lastmod` buradan okunur).
- `src/content/pages.js` — rehber dışı sayfalar (`/yayin-ilkeleri`, `/satilik`): yol, başlık,
  açıklama ve tarihler. Ana sayfa rehber önceliklidir; alan adı satışı `/satilik` sayfasındadır.
- `src/site.js` — alan adı, WhatsApp linkleri (satış ve hata bildirimi: @yuuussuuff), kaynak
  listesi, site geneli tarih, IndexNow anahtarı.
- `src/seo.js` — title, description, canonical, Open Graph ve JSON-LD (MedicalCondition kimliği:
  ICD-10 I86.1, MeSH D014646, Wikidata Q549229).
- `scripts/prerender.mjs` — build sonrası HTML, `404.html`, `sitemap.xml`, `robots.txt`,
  IndexNow anahtar dosyası; uzun title / description için uyarı.
- `scripts/indexnow.mjs` — yayından sonra URL'leri IndexNow'a (Bing, Yandex) bildirir.
- `vercel.json` — alan adının önceki sitesinden kalan adresler için 308 yönlendirmeleri.
- `src/index.css` — sade beyaz tema: renkler ve yazı tipleri tek yerde (`@theme`). Şematik
  görseller (`public/gorseller/*.svg`) ve paylaşım görselleri (`og.png`, `og-satilik.png`)
  aynı renklerle çizilir.

## Vercel

Repo Vercel'e bağlanınca ayar gerekmez (`vercel.json` build komutunu ve `dist`
klasörünü belirtir). Alan adı: Vercel → Project → Settings → Domains → `varikosel.net`
ekle, `www.varikosel.net` için ana alan adına yönlendirme seç ve Vercel'in verdiği
DNS kayıtlarını alan adı firmasında gir.

## Google'a tanıtma (yayından sonra)

1. https://search.google.com/search-console → Mülk ekle → "Alan" türü → `varikosel.net`.
2. Verilen TXT kaydını alan adının DNS ayarlarına ekle, doğrula.
3. Sol menü "Site haritaları" → `sitemap.xml` gönder.
4. "URL denetimi" → ana sayfa ve birkaç rehber sayfası için "Dizine eklenmeyi iste".

Bir rehber sayfasının metni değişince o sayfanın `updated` tarihini ilerlet; ana sayfa
değişince `src/site.js` içindeki `SITE_UPDATED_ISO` değerini.

Ana adres `https://varikosel.net` (www'siz). Vercel → Settings → Domains'te
`www.varikosel.net`, `varikosel.net`'e 308 ile yönlenmeli; tersi canonical ile çelişir ve
Search Console'da "Yönlendirmeli sayfa" hatası üretir.

## Bing ve Yandex (IndexNow)

Yayın bittikten sonra:

```bash
npm run indexnow             # canlı sitemap.xml'deki tüm URL'ler
npm run indexnow -- --dry-run
```

Betik önce `https://varikosel.net/<anahtar>.txt` dosyasının yönlendirmesiz açıldığını
kontrol eder; ana adres yönleniyorsa göndermez.
