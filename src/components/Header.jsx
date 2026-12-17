import { useEffect, useRef } from "react";
import { ARTICLES } from "../content/articles.js";
import { GUIDE_GROUPS } from "../content/groups.js";
import { POLICY_PAGE, SALE_PAGE } from "../content/pages.js";
import { SITE } from "../site.js";

const NAV = [
  { href: "/varikosel-nedir", label: "Varikosel nedir?" },
  { href: "/varikosel-belirtileri", label: "Belirtiler" },
  { href: "/varikosel-tedavisi", label: "Tedavi" },
  { href: "/sik-sorulan-sorular", label: "SSS" },
];

const BY_SLUG = Object.fromEntries(ARTICLES.map((a) => [a.slug, a]));

// Telefon menüsündeki gruplar: ana sayfadaki konu grupları + diğer sayfalar.
const MENU_GROUPS = [
  ...GUIDE_GROUPS.map((g) => ({
    title: g.title,
    links: g.slugs
      .map((s) => BY_SLUG[s])
      .filter(Boolean)
      .map((a) => ({ href: `/${a.slug}`, label: a.navTitle })),
  })),
  {
    title: "Diğer sayfalar",
    links: [
      { href: "/sik-sorulan-sorular", label: "Sık sorulan sorular" },
      { href: POLICY_PAGE.path, label: POLICY_PAGE.navTitle },
      { href: SALE_PAGE.path, label: SALE_PAGE.navTitle },
    ],
  },
];

// Telefonda (md altı) bütün sayfaları gruplar hâlinde gösteren menü.
// <details> üzerine kurulu: JavaScript yüklenmeden de açılıp kapanır.
// Hydration sonrası Escape tuşu menüyü kapatır ve odağı menü düğmesine
// döndürür; odak klavyeyle menünün dışına geçerse menü kapanır.
function MobileMenu({ path }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape" && el.open) {
        el.open = false;
        el.querySelector("summary")?.focus();
      }
    };
    const onFocusOut = (e) => {
      if (el.open && e.relatedTarget && !el.contains(e.relatedTarget)) el.open = false;
    };
    document.addEventListener("keydown", onKey);
    el.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("keydown", onKey);
      el.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  // Sayfa içi bağlantıda ve geri tuşuyla dönüldüğünde menü kapalı kalsın.
  const close = () => {
    if (ref.current) ref.current.open = false;
  };

  return (
    <details ref={ref} className="group md:hidden">
      <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full border border-border text-foreground transition hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
        <span className="sr-only">Menü</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="size-5 group-open:hidden"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="hidden size-5 group-open:block"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </summary>
      <nav
        aria-label="Ana menü"
        className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-border bg-background px-5 pb-12"
      >
        {MENU_GROUPS.map((g) => (
          <div key={g.title} className="mt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              {g.title}
            </p>
            <ul className="mt-2">
              {g.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={close}
                    aria-current={l.href === path ? "page" : undefined}
                    className="block rounded-lg px-3 py-2.5 text-[15px] text-foreground transition hover:bg-card aria-[current=page]:text-primary"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </details>
  );
}

export default function Header({ path = "/" }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <div className="flex items-center gap-2">
          <a href="/" aria-label="varikosel.net ana sayfa">
            <span className="font-serif text-lg font-semibold tracking-tight text-foreground">
              varikosel<span className="text-primary">.net</span>
            </span>
          </a>
          <a
            href="/satilik"
            className="hidden rounded-full border border-primary/40 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-primary transition hover:bg-primary/10 sm:inline"
          >
            satılık
          </a>
        </div>
        <nav aria-label="Ana menü" className="hidden md:block">
          <ul className="flex items-center gap-6 text-sm text-muted-foreground">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  aria-current={n.href === path ? "page" : undefined}
                  className="transition hover:text-foreground aria-[current=page]:text-foreground"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Teklif ver
          </a>
          <MobileMenu path={path} />
        </div>
      </div>
    </header>
  );
}
