import Hero from "../components/Hero.jsx";
import SaleCta from "../components/SaleCta.jsx";

// Alan adı satış sayfası (önceki ana sayfanın satış bölümleri).
const REASONS = [
  {
    title: "Tam eşleşen isim",
    text: "Varikosel, hastalığın Türkçedeki adının kendisidir. Hastalar ve aileleri bilgi ararken bu kelimeyi yazar.",
  },
  {
    title: "İki uzantı: .net ve .tr",
    text: "Tek kelime, yazımı kolay. Yaygın .net uzantısının yanında Türkiye'ye özel .tr uzantısı da satışta.",
  },
  {
    title: "Kimler için uygun?",
    text: "Üroloji ve androloji klinikleri, girişimsel radyoloji merkezleri, hastaneler ve sağlık içerik yayıncıları.",
  },
];

export default function SalePage() {
  return (
    <main>
      <Hero />

      <section aria-labelledby="neden" className="mx-auto max-w-6xl px-5 pt-16 md:pt-20">
        <h2 id="neden" className="font-serif text-3xl font-medium tracking-tight text-foreground">
          Neden varikosel.net ve varikosel.tr?
        </h2>
        <ul className="mt-6 grid gap-x-10 gap-y-6 border-t border-border pt-6 md:grid-cols-3">
          {REASONS.map((r) => (
            <li key={r.title}>
              <h3 className="font-semibold text-foreground">{r.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{r.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mx-auto max-w-6xl px-5 pt-16 md:pt-20">
        <SaleCta />
      </div>
    </main>
  );
}
