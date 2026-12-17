import Sparkles from "../components/Sparkles.jsx";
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

export default function Home() {
  const bySlug = Object.fromEntries(ARTICLES.map((a) => [a.slug, a]));

  return (
    <main>
      <section className="relative isolate overflow-hidden pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] [mask-image:radial-gradient(60%_60%_at_50%_0%,black,transparent)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,color-mix(in_oklch,var(--color-primary)_40%,transparent),transparent_70%)] opacity-40" />
          <Sparkles density={3} size={1.3} />
        </div>

        <div className="anim-fade-up mx-auto max-w-6xl px-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
            Kaynaklı Türkçe rehber
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-5xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-6xl">
            Varikosel rehberi
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Belirtiler ve ağrı, dereceler ve Doppler ultrason, ameliyat ve
            embolizasyon, ilaçlar ve bitkisel yöntemler, spor ve kısırlık:
            uluslararası üroloji kılavuzlarına ve bilimsel çalışmalara dayanan
            sade bilgiler.
          </p>

          <div className="mt-8 max-w-3xl rounded-2xl border border-primary/30 bg-card/70 p-6 backdrop-blur-sm">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
              Kısa yanıt
            </p>
            <p className="mt-3 text-lg leading-relaxed text-foreground">
              Varikosel, testisleri saran toplardamarların genişlemesidir ve
              erkeklerin yaklaşık yüzde 15'inde görülür. Çoğu zaman zararsızdır ve
              tedavi gerektirmez. Ağrı, testiste küçülme ya da sperm değerlerinde
              bozulma varsa tedavi seçenekleri bir üroloji uzmanıyla değerlendirilir.
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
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
              className="rounded-full bg-primary px-6 py-3 text-center text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Rehbere başla
            </a>
            <a
              href="/sik-sorulan-sorular"
              className="rounded-full border border-border px-6 py-3 text-center text-sm font-medium text-foreground transition hover:bg-card"
            >
              Sık sorulan sorular
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="rehber" className="mx-auto max-w-6xl px-5 pt-20">
        <h2 id="rehber" className="scroll-mt-24 font-serif text-3xl font-medium tracking-tight text-foreground md:text-4xl">
          Rehberdeki konular
        </h2>
        {GUIDE_GROUPS.map((g) => (
          <div key={g.title} className="mt-10">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              {g.title}
            </h3>
            <ul
              className={
                g.slugs.length === 2
                  ? "mt-4 grid gap-4 sm:grid-cols-2"
                  : "mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              }
            >
              {g.slugs
                .map((s) => bySlug[s])
                .filter(Boolean)
                .map((a) => (
                  <li key={a.slug}>
                    <a
                      href={`/${a.slug}`}
                      className="group block h-full rounded-2xl border border-border bg-card/60 p-6 transition hover:border-primary/50"
                    >
                      <span className="block font-serif text-xl font-medium text-foreground">
                        {a.navTitle}
                      </span>
                      <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                        {a.summary}
                      </span>
                      <span className="mt-4 inline-block text-sm text-primary">
                        Oku <span aria-hidden="true">→</span>
                      </span>
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </section>

      <section aria-labelledby="sorular" className="mx-auto max-w-6xl px-5 pt-20">
        <h2 id="sorular" className="font-serif text-3xl font-medium tracking-tight text-foreground md:text-4xl">
          En çok sorulanlar
        </h2>
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {QUESTIONS.map((x) => (
            <li key={x.href}>
              <a
                href={x.href}
                className="flex h-full items-center justify-between gap-4 rounded-xl border border-border bg-card/60 px-5 py-4 text-foreground transition hover:border-primary/50"
              >
                <span>{x.q}</span>
                <span aria-hidden="true" className="text-primary">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href="/sik-sorulan-sorular"
          className="mt-6 inline-block text-sm text-primary underline-offset-4 hover:underline"
        >
          Bütün sık sorulan sorular <span aria-hidden="true">→</span>
        </a>
      </section>

      <section aria-labelledby="nasil" className="mx-auto max-w-6xl px-5 pt-20">
        <div className="rounded-2xl border border-border bg-card/60 p-6 md:p-8">
          <h2 id="nasil" className="font-serif text-2xl font-medium text-foreground">
            Bu rehber nasıl hazırlanıyor?
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
            Bu sayfalar bir hastane, klinik ya da hekim tarafından yazılmamıştır.
            Başta Avrupa ve Amerikan üroloji derneklerinin kılavuzları olmak üzere
            hasta bilgilendirme metinlerinin ve bilimsel çalışmaların sade bir
            Türkçe özetidir. Her sayfanın sonunda kullanılan kaynaklar listelenir.
          </p>
          <a
            href={POLICY_PAGE.path}
            className="mt-4 inline-block text-sm text-primary underline-offset-4 hover:underline"
          >
            Yayın ilkelerini oku <span aria-hidden="true">→</span>
          </a>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          Bu bilgiler genel bilgilendirme amaçlıdır ve tıbbi tanı ya da tedavinin
          yerine geçmez.
        </p>
      </section>

      <div className="mx-auto max-w-6xl px-5 pt-20">
        <SaleCta compact showDetails />
      </div>
    </main>
  );
}
