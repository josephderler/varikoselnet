import { POLICY_PAGE } from "../content/pages.js";
import { SITE, SOURCES, formatTrDate } from "../site.js";

// Yayın ilkeleri: içeriğin kim tarafından, hangi kaynaklarla ve nasıl
// hazırlandığını açıkça anlatır (hekim kontrolü yoktur; bu açıkça yazılır).
const H2 = "mt-12 scroll-mt-24 font-serif text-2xl font-medium tracking-tight text-foreground md:text-3xl";
const UL = "mt-4 list-disc space-y-2 pl-5 marker:text-primary";
const LINK = "text-primary underline-offset-4 hover:underline";
const SOURCE_GROUPS = [
  { type: "guideline", title: "Kılavuzlar" },
  { type: "patient", title: "Hasta bilgilendirme metinleri" },
  { type: "study", title: "Bilimsel çalışmalar" },
  { type: "reference", title: "Tıbbi başvuru kaynakları" },
  { type: "regulation", title: "Mevzuat ve resmî kurumlar" },
];

export default function PolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 pb-8 pt-28">
      <nav aria-label="Konum" className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <a href="/" className="hover:text-foreground">
              Ana sayfa
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            {POLICY_PAGE.navTitle}
          </li>
        </ol>
      </nav>

      <article className="mt-8">
        <header>
          <h1 className="font-serif text-4xl font-medium leading-tight tracking-tight text-foreground md:text-5xl">
            Yayın ilkeleri
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            varikosel.net, varikosel hakkında sade ve kaynaklı Türkçe bilgi sunan
            bağımsız bir rehberdir. Bu sayfa içeriğin hangi kaynaklarla, nasıl
            hazırlandığını ve nasıl güncellendiğini anlatır.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            Son güncelleme:{" "}
            <time dateTime={POLICY_PAGE.updated}>{formatTrDate(POLICY_PAGE.updated)}</time>
          </p>
        </header>

        <div className="text-[17px] leading-relaxed text-foreground/85">
          <h2 className={H2}>Bu site nedir, ne değildir?</h2>
          <ul className={UL}>
            <li>
              Bir hastane, klinik ya da hekim sitesi değildir. Muayene, randevu, ilaç
              ya da ürün satmaz; belirli bir hekimi ya da kurumu önermez.
            </li>
            <li>Sitede reklam ya da sponsorlu içerik yoktur.</li>
            <li>
              varikosel.net ve varikosel.tr alan adları{" "}
              <a href="/satilik" className={LINK}>
                satılıktır
              </a>
              . Alan adlarının satışta olması rehberdeki bilgileri etkilemez.
            </li>
          </ul>

          <h2 className={H2}>İçerik nasıl hazırlanıyor?</h2>
          <p className="mt-4">
            Metinler başta uluslararası üroloji kılavuzları olmak üzere aşağıdaki
            kaynaklar esas alınarak hazırlanır. Kılavuzlarla hasta bilgilendirme
            metinleri ayrıştığında kılavuz esas alınır ve fark metinde belirtilir.
          </p>
          {SOURCE_GROUPS.map((g) => (
            <div key={g.type}>
              <h3 className="mt-6 text-base font-semibold text-foreground">{g.title}</h3>
              <ul className={UL}>
                {Object.entries(SOURCES)
                  .filter(([, s]) => s.type === g.type)
                  .map(([k, s]) => (
                    <li key={k}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className={LINK}>
                        {s.label}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
          <p className="mt-4">
            Her sayfanın sonunda o sayfada kullanılan kaynaklar ayrıca listelenir.
            Kaynaklarda karşılığı olmayan tedavi önerileri, ürün tavsiyeleri ya da
            kişisel görüşler eklenmez. Taslakların hazırlanmasında yapay zekâ
            araçlarından yararlanılır.
          </p>
          <p className="mt-4">
            Askerlik ve meslek gibi mevzuatla ilgili bilgiler, Resmî Gazete'de
            yayımlanmış yönetmeliklerin mevzuat.gov.tr'deki güncel metinlerinden
            özetlenir. Bu özetler hukuki danışmanlık değildir; metnin hangi tarihte
            kontrol edildiği ilgili sayfada yazar.
          </p>
          <p className="mt-4">
            Sayfalardaki şematik çizimler bu site için hazırlanmıştır. Ölçekli
            değildir ve yalnızca metni anlatmaya yardım eder.
          </p>
          <p className="mt-4">
            Metinler bir hekim tarafından yazılmamış ve kontrol edilmemiştir. Kişisel
            tanı ve tedavi kararları için bir üroloji uzmanına başvurun.
          </p>

          <h2 className={H2}>Güncelleme</h2>
          <p className="mt-4">
            Her sayfada son güncelleme tarihi yazar. Bu tarih yalnızca metin gerçekten
            değiştiğinde değişir. Kaynak kılavuzlar yenilendiğinde ilgili sayfalar
            yeniden gözden geçirilir.
          </p>

          <h2 className={H2}>Hata bildirimi</h2>
          <p className="mt-4">
            Bir hata ya da eksik görürseniz WhatsApp üzerinden{" "}
            {SITE.whatsappReportHandle} hesabına yazabilirsiniz. Kaynaklarla doğrulanan düzeltmeler ilgili sayfaya
            işlenir ve sayfanın güncelleme tarihi değişir.
          </p>
          <a
            href={SITE.whatsappReportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded-full border border-border px-5 py-2.5 text-sm text-foreground transition hover:bg-card"
          >
            WhatsApp ile hata bildir
          </a>

          <aside
            role="note"
            className="mt-12 rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-[15px] text-amber-100"
          >
            <strong className="font-semibold text-amber-200">Önemli: </strong>
            Bu sitedeki bilgiler genel bilgilendirme amaçlıdır; tanı ya da tedavinin
            yerine geçmez. Ani ve şiddetli testis ağrısı acil bir durumun işareti
            olabilir: beklemeden 112'yi arayın ya da en yakın acil servise başvurun.
          </aside>
        </div>
      </article>
    </main>
  );
}
