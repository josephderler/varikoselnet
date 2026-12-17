import { INLINE_LINK, slugify } from "../site.js";

// Metindeki [metin](/yol) parçalarını site içi bağlantıya çevirir.
function renderInline(text) {
  const re = new RegExp(INLINE_LINK.source, "g");
  const out = [];
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <a
        key={m.index}
        href={m[2]}
        className="text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary"
      >
        {m[1]}
      </a>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out.length === 1 ? out[0] : out;
}

export default function ArticleBody({ blocks }) {
  return (
    <div className="text-[17px] leading-[1.75] text-foreground/90">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return (
              <h2
                key={i}
                id={slugify(b.text)}
                className="mt-12 scroll-mt-24 font-serif text-2xl font-medium leading-snug tracking-tight text-foreground md:text-[28px]"
              >
                {b.text}
              </h2>
            );
          case "h3":
            return (
              <h3
                key={i}
                id={slugify(b.text)}
                className="mt-8 scroll-mt-24 font-serif text-xl font-medium text-foreground"
              >
                {b.text}
              </h3>
            );
          case "p":
            return (
              <p key={i} className="mt-4">
                {renderInline(b.text)}
              </p>
            );
          case "ul":
            return (
              <ul key={i} className="mt-4 list-disc space-y-2 pl-5 marker:text-muted-foreground">
                {b.items.map((it, j) => (
                  <li key={j}>{renderInline(it)}</li>
                ))}
              </ul>
            );
          case "warn":
            return (
              <aside
                key={i}
                role="note"
                className="mt-6 rounded-md border border-amber-300 bg-amber-50 p-4 text-[15px] leading-relaxed text-amber-950"
              >
                <strong className="font-semibold">Dikkat: </strong>
                {renderInline(b.text)}
              </aside>
            );
          case "table":
            // Dar ekranda her satır bir kart olur: sütun başlığı hücrenin üstünde
            // görünür, yatay kaydırma gerekmez. sm ve üstünde normal tablo.
            return (
              <div key={i} className="mt-6 overflow-x-auto rounded-md border border-border">
                <table className="block w-full text-left text-[15px] leading-relaxed sm:table sm:min-w-[520px]">
                  <thead className="hidden bg-card text-foreground sm:table-header-group">
                    <tr>
                      {b.headers.map((h) => (
                        <th key={h} scope="col" className="px-4 py-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="block sm:table-row-group">
                    {b.rows.map((row, r) => (
                      <tr
                        key={r}
                        className="block border-t border-border pb-2 first:border-t-0 sm:table-row sm:pb-0 sm:first:border-t"
                      >
                        {row.map((cell, c) =>
                          c === 0 ? (
                            <th
                              key={c}
                              scope="row"
                              className="block bg-card px-4 py-2 font-semibold text-foreground sm:table-cell sm:bg-transparent sm:py-3 sm:font-medium"
                            >
                              {cell}
                            </th>
                          ) : (
                            <td key={c} className="block px-4 py-1.5 sm:table-cell sm:py-3">
                              <span className="block text-xs font-medium text-muted-foreground sm:hidden">
                                {b.headers[c]}
                              </span>
                              {cell}
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "figure":
            // Şematik çizim (public/gorseller altında SVG). Görselin zemini sayfa
            // zeminiyle aynıdır (beyaz); geniş ekranda 560 px'te kalır ve ortalanır.
            return (
              <figure
                key={i}
                className="mt-8 overflow-hidden rounded-md border border-border bg-background"
              >
                <img
                  src={b.src}
                  alt={b.alt}
                  width={b.width}
                  height={b.height}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto block h-auto w-full max-w-[560px]"
                />
                <figcaption className="border-t border-border bg-card px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                  {renderInline(b.caption)}
                </figcaption>
              </figure>
            );
          case "quote":
            // Mevzuat metninden aynen alıntı; kaynağı altında bağlantılı yazar.
            return (
              <figure key={i} className="mt-6 border-l-4 border-border bg-card px-5 py-4">
                <blockquote cite={b.url} className="text-[16px] leading-relaxed text-foreground">
                  <p>“{b.text}”</p>
                </blockquote>
                <figcaption className="mt-3 text-sm text-muted-foreground">
                  <a
                    href={b.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {b.source}
                  </a>
                </figcaption>
              </figure>
            );
          case "faq":
            return (
              <div key={i} className="mt-4 divide-y divide-border border-y border-border">
                {b.items.map((f, j) => (
                  <div key={j} className="py-6">
                    <h2
                      id={slugify(f.q)}
                      className="scroll-mt-24 font-serif text-xl font-medium text-foreground"
                    >
                      {f.q}
                    </h2>
                    <p className="mt-2">{renderInline(f.a)}</p>
                  </div>
                ))}
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
