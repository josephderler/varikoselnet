import { SITE } from "../site.js";

// showDetails: satış sayfasına (/satilik) giden "Ayrıntılar" bağlantısını da gösterir.
export default function SaleCta({ compact = false, showDetails = false }) {
  return (
    <section
      aria-labelledby="satilik-baslik"
      className={`rounded-md border border-border bg-card ${compact ? "p-6" : "p-8 md:p-10"}`}
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-muted-foreground">Alan adları satılık</p>
          <h2
            id="satilik-baslik"
            className={`mt-1 font-serif font-medium tracking-tight text-foreground ${compact ? "text-2xl" : "text-3xl"}`}
          >
            varikosel.net ve varikosel.tr sizin olabilir
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Fiyat teklifle belirlenir. Teklifinizi WhatsApp üzerinden{" "}
            {SITE.whatsappHandle} hesabına iletin.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 self-start sm:flex-row sm:items-center md:self-auto">
          {showDetails ? (
            <a
              href="/satilik"
              className="rounded-md border border-border bg-background px-5 py-3 text-center text-[15px] font-semibold text-foreground transition-colors hover:border-muted-foreground"
            >
              Ayrıntılar
            </a>
          ) : null}
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-primary px-5 py-3 text-center text-[15px] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            WhatsApp ile teklif ver
          </a>
        </div>
      </div>
    </section>
  );
}
