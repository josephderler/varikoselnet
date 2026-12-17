import ArticleBody from "../components/ArticleBody.jsx";
import SaleCta from "../components/SaleCta.jsx";
import { ARTICLES } from "../content/articles.js";
import { SOURCES, formatTrDate, plainText, slugify } from "../site.js";

function readingMinutes(article) {
  const text = article.blocks
    .map((b) =>
      b.text ??
      (b.items
        ? b.items.map((x) => (typeof x === "string" ? x : `${x.q} ${x.a}`)).join(" ")
        : (b.rows ?? []).flat().join(" ")),
    )
    .join(" ");
  return Math.max(1, Math.round(plainText(text).split(/\s+/).length / 180));
}

export default function Article({ article }) {
  const headings = article.blocks.filter((b) => b.type === "h2");
  const related = article.related
    .map((s) => ARTICLES.find((a) => a.slug === s))
    .filter(Boolean);

  return (
    <main className="mx-auto max-w-3xl px-5 pb-8 pt-24 md:pt-28">
      <nav aria-label="Konum" className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <a href="/" className="underline-offset-4 hover:text-foreground hover:underline">
              Ana sayfa
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            {article.navTitle}
          </li>
        </ol>
      </nav>

      <article className="mt-6">
        <header>
          <h1 className="text-balance font-serif text-4xl font-medium leading-tight tracking-tight text-foreground md:text-[44px]">
            {article.h1}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {article.lead}
          </p>
          <p className="mt-4 text-[13px] text-muted-foreground">
            Son güncelleme:{" "}
            <time dateTime={article.updated}>{formatTrDate(article.updated)}</time> · Okuma
            süresi yaklaşık {readingMinutes(article)} dakika
          </p>
        </header>

        {headings.length >= 3 ? (
          <nav aria-label="Bu sayfada" className="mt-8 border-l-2 border-border pl-5">
            <p className="text-sm font-semibold text-foreground">Bu sayfada</p>
            <ul className="mt-2 grid gap-1.5 text-[15px]">
              {headings.map((h) => (
                <li key={h.text}>
                  <a
                    href={`#${slugify(h.text)}`}
                    className="text-primary underline-offset-4 hover:underline"
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <ArticleBody blocks={article.blocks} />

        <aside
          role="note"
          className="mt-12 rounded-md border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground"
        >
          <strong className="text-foreground">Tıbbi bilgilendirme notu: </strong>
          Bu sayfa genel bilgilendirme amaçlıdır ve tıbbi tanı ya da tedavinin
          yerine geçmez. İçerik, aşağıdaki kaynaklardaki genel bilgilerin sade bir
          özetidir ve kişiye özel bir hekim değerlendirmesi değildir. Şikayetleriniz
          için bir üroloji uzmanına başvurun. İçeriğin nasıl hazırlandığını{" "}
          <a
            href="/yayin-ilkeleri"
            className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
          >
            yayın ilkelerinde
          </a>{" "}
          anlatıyoruz.
        </aside>

        <section aria-labelledby="kaynaklar" className="mt-8 border-t border-border pt-6">
          <h2 id="kaynaklar" className="text-sm font-semibold text-foreground">
            Kaynaklar
          </h2>
          <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
            {article.sources.map((k) => (
              <li key={k}>
                <a
                  href={SOURCES[k].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:text-foreground hover:underline"
                >
                  {SOURCES[k].label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </article>

      <div className="mt-14">
        <SaleCta compact />
      </div>

      {related.length ? (
        <section aria-labelledby="ilgili" className="mt-14">
          <h2 id="ilgili" className="font-serif text-2xl font-medium text-foreground">
            İlgili konular
          </h2>
          <ul className="mt-5 grid gap-x-8 gap-y-5 border-t border-border pt-5 sm:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <a href={`/${r.slug}`} className="group block">
                  <span className="block font-serif text-lg font-medium text-primary underline-offset-4 group-hover:underline">
                    {r.navTitle}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                    {r.summary}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  );
}
