import { SITE } from "../site.js";

// Satış sayfasının giriş bölümü: satılık alan adları ayrı satırlarda (soluk),
// en altta "satılık" (koyu). Süs, parıltı ya da hareketli yazı yok.
export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-28 md:pt-36">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold text-muted-foreground">
          İki alan adı satışta · Teklife açık
        </p>
        <h1 className="mt-3 font-serif text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
          {SITE.domainsForSale.map((d) => (
            <span key={d} className="block text-muted-foreground">
              {d}{" "}
            </span>
          ))}
          <span className="block text-foreground">satılık</span>
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Hastalığın adıyla birebir eşleşen iki alan adı: .net ve Türkiye'ye özel
          .tr uzantısı. Üroloji ve androloji klinikleri, hastaneler ve sağlık
          yayıncıları için. Fiyat sabit değildir, teklifinizi WhatsApp üzerinden
          iletin.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-primary px-5 py-3 text-center text-[15px] font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            WhatsApp ile teklif ver
          </a>
          <a
            href="/"
            className="rounded-md border border-border px-5 py-3 text-center text-[15px] font-semibold text-foreground transition-colors hover:bg-card"
          >
            Varikosel rehberini oku
          </a>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">WhatsApp: {SITE.whatsappHandle}</p>
      </div>
    </section>
  );
}
