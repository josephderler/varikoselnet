import SaleCta from "../components/SaleCta.jsx";
import { ARTICLES } from "../content/articles.js";
import { GUIDE_GROUPS } from "../content/groups.js";
import { POLICY_PAGE } from "../content/pages.js";
import { SOURCES } from "../site.js";

// Rehber öncelikli ana sayfa. Alan adı satışı /satilik sayfasında; burada
// yalnızca sayfa sonunda kısa bir kutu olarak yer alır. Konu grupları
// src/content/groups.js içinde (telefon menüsüyle ortak).

// Arama önerilerinde en sık geçen sorular; her biri yanıtın bulunduğu bölüme gider.
const QUESTIONS = [
  {
    q: "Varikosel kendiliğinden geçer mi?",
    href: "/sik-sorulan-sorular#varikosel-kendiliginden-gecer-mi",
  },
  {
    q: "Varikosel kısırlık yapar mı?",
    href: "/varikosel-ve-kisirlik#her-varikosel-kisirlik-yapar-mi",
  },
  { q: "Varikosel kaç derecedir?", href: "/varikosel-dereceleri#muayeneye-gore-dereceler" },
  {
    q: "Varikosel kaç mm olursa ameliyat gerekir?",
    href: "/varikosel-dereceleri#kac-mm-olursa-ameliyat-gerekir",
  },
  {
    q: "Varikosel ağrısı nereye vurur?",
    href: "/varikosel-agrisi#varikosel-agrisi-nereye-vurur",
  },
  {
    q: "Varikosel ağrısına evde ne iyi gelir?",
    href: "/varikosel-agrisi#evde-ne-iyi-gelir",
  },
  {
    q: "Varikosel bitkisel yöntemlerle geçer mi?",
    href: "/varikosel-bitkisel-tedavi#bitkisel-kurler-ve-kremler",
  },
  {
    q: "Varikosel mi, fıtık mı, nasıl anlaşılır?",
    href: "/varikosel-fitik-hidrosel-farki#varikosel-mi-fitik-mi",
  },
  {
    q: "Varikosel ameliyatı şart mı?",
    href: "/sik-sorulan-sorular#varikosel-ameliyati-sart-mi",
  },
  {
    q: "Varikosel ameliyatı kaç saat sürer?",
    href: "/varikosel-ameliyati#varikosel-ameliyati-kac-saat-surer",
  },
  {
    q: "Varikosel ameliyatsız tedavi edilir mi?",
    href: "/varikosel-embolizasyonu#embolizasyon-nedir",
  },
  {
    q: "Ameliyattan sonra ne zaman işe ve spora dönülür?",
    href: "/varikosel-ameliyati-sonrasi#iyilesme-takvimi",
  },
  {
    q: "Ameliyattan sonra damarlar ne zaman kaybolur?",
    href: "/varikosel-ameliyati-sonrasi#damarlar-ne-zaman-kaybolur",
  },
  {
    q: "Varikosel ameliyatından sonra ne zaman hamile kalınır?",
    href: "/varikosel-ve-kisirlik#ameliyattan-sonra-ne-zaman-hamile-kalinir",
  },
  {
    q: "Tüp bebekten önce varikosel ameliyatı gerekir mi?",
    href: "/varikosel-ve-kisirlik#tup-bebekten-once-varikosel-tedavisi",
  },
  {
    q: "Kadınlarda varikosel olur mu?",
    href: "/kadinlarda-varikosel#kadinlarda-varikosel-denen-durum-nedir",
  },
  {
    q: "Varikosel askerliğe engel mi?",
    href: "/varikosel-askerlik-polis-pilot#varikosel-askerlige-engel-mi",
  },
  {
    q: "Varikosel polisliğe engel mi?",
    href: "/varikosel-askerlik-polis-pilot#varikosel-polislige-engel-mi",
  },
];

const SHORT_ANSWER_SOURCES = ["eauSrh", "medlineplus"];

const LINK = "font-semibold text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary";

export default function Home() {
  const bySlug = Object.fromEntries(ARTICLES.map((a) => [a.slug, a]));

  return (
    <main>
      <section className="mx-auto max-w-6xl px-5 pt-28 md:pt-32">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-muted-foreground">Kaynaklı Türkçe rehber</p>
          <h1 className="mt-2 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-foreground sm:text-5xl">
            Varikosel rehberi
          </h1>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Belirtiler ve ağrı, dereceler ve Doppler ultrason, ameliyat ve
            embolizasyon, ilaçlar ve bitkisel yöntemler, spor ve kısırlık:
            uluslararası üroloji kılavuzlarına ve bilimsel çalışmalara dayanan
            sade bilgiler.
          </p>

          <div className="mt-8 rounded-md border border-l-4 border-border border-l-primary bg-card px-6 py-5">
            <p className="text-sm font-semibold text-foreground">Kısa yanıt</p>
            <p className="mt-2 text-[17px] leading-relaxed text-foreground">
              Varikosel, testisleri saran toplardamarların genişlemesidir ve
              erkeklerin yaklaşık yüzde 15'inde görülür. Çoğu zaman zararsızdır ve
              tedavi gerektirmez. Ağrı, testiste küçülme ya da sperm değerlerinde
              bozulma varsa tedavi seçenekleri bir üroloji uzmanıyla değerlendirilir.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Kaynak:{" "}
              {SHORT_ANSWER_SOURCES.map((k, i) => (
                <span key={k}>
                  {i > 0 ? " · " : null}
                  <a
                    href={SOURCES[k].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {SOURCES[k].label}
                  </a>
                </span>
              ))}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="/varikosel-nedir"
              className="rounded-md bg-primary px-5 py-3 text-center text-[15px] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Rehbere başla
            </a>
            <a
              href="/sik-sorulan-sorular"
              className="rounded-md border border-border px-5 py-3 text-center text-[15px] font-semibold text-foreground transition-colors hover:bg-card"
            >
              Sık sorulan sorular
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="rehber" className="mx-auto max-w-6xl px-5 pt-16 md:pt-20">
        <h2 id="rehber" className="scroll-mt-24 font-serif text-3xl font-medium tracking-tight text-foreground">
          Rehberdeki konular
        </h2>
        {GUIDE_GROUPS.map((g) => (
          <div key={g.title} className="mt-8 border-t border-border pt-5">
            <h3 className="text-[15px] font-semibold text-foreground">{g.title}</h3>
            <ul className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {g.slugs
                .map((s) => bySlug[s])
                .filter(Boolean)
                .map((a) => (
                  <li key={a.slug}>
                    <a href={`/${a.slug}`} className="group block">
                      <span className="block font-serif text-lg font-medium text-primary underline-offset-4 group-hover:underline">
                        {a.navTitle}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                        {a.summary}
                      </span>
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </section>

      <section aria-labelledby="sorular" className="mx-auto max-w-6xl px-5 pt-16 md:pt-20">
        <h2 id="sorular" className="font-serif text-3xl font-medium tracking-tight text-foreground">
          En çok sorulanlar
        </h2>
        <ul className="mt-6 grid border-b border-border md:grid-cols-2 md:gap-x-10">
          {QUESTIONS.map((x) => (
            <li key={x.href} className="border-t border-border">
              <a
                href={x.href}
                className="block py-3.5 text-[16px] text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
              >
                {x.q}
              </a>
            </li>
          ))}
        </ul>
        <a href="/sik-sorulan-sorular" className={`mt-5 inline-block text-sm ${LINK}`}>
          Bütün sık sorulan sorular
        </a>
      </section>

      <section aria-labelledby="nasil" className="mx-auto max-w-6xl px-5 pt-16 md:pt-20">
        <div className="max-w-3xl border-t border-border pt-8">
          <h2 id="nasil" className="font-serif text-2xl font-medium text-foreground">
            Bu rehber nasıl hazırlanıyor?
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Bu sayfalar bir hastane, klinik ya da hekim tarafından yazılmamıştır.
            Başta Avrupa ve Amerikan üroloji derneklerinin kılavuzları olmak üzere
            hasta bilgilendirme metinlerinin ve bilimsel çalışmaların sade bir
            Türkçe özetidir. Her sayfanın sonunda kullanılan kaynaklar listelenir.
          </p>
          <a href={POLICY_PAGE.path} className={`mt-4 inline-block text-sm ${LINK}`}>
            Yayın ilkelerini oku
          </a>
          <p className="mt-6 text-xs text-muted-foreground">
            Bu bilgiler genel bilgilendirme amaçlıdır ve tıbbi tanı ya da tedavinin
            yerine geçmez.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 pt-16 md:pt-20">
        <SaleCta compact showDetails />
      </div>
    </main>
  );
}
