export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70svh] max-w-3xl flex-col items-start justify-center px-5 pt-24">
      <p className="text-sm font-semibold text-muted-foreground">Hata 404</p>
      <h1 className="mt-2 font-serif text-4xl font-medium text-foreground">
        Aradığınız sayfa bulunamadı
      </h1>
      <p className="mt-4 text-muted-foreground">
        Sayfa taşınmış ya da hiç var olmamış olabilir.
      </p>
      <a
        href="/"
        className="mt-8 rounded-md border border-border px-5 py-2.5 text-[15px] font-semibold text-foreground transition-colors hover:bg-card"
      >
        Ana sayfaya dön
      </a>
    </main>
  );
}
