import { ARTICLES, findArticle } from "./content/articles.js";
import { POLICY_PAGE, SALE_PAGE, STATIC_PAGES, findStaticPage } from "./content/pages.js";
import { SITE, plainText } from "./site.js";

export const NOT_FOUND_PATH = "/404";
export const ROUTES = [
  "/",
  ...ARTICLES.map((a) => `/${a.slug}`),
  ...STATIC_PAGES.map((p) => p.path),
];

// sitemap.xml: her rota ve son içerik güncellemesi (lastmod)
export const SITEMAP = [
  { path: "/", lastmod: SITE.updatedISO },
  ...ARTICLES.map((a) => ({ path: `/${a.slug}`, lastmod: a.updated })),
  ...STATIC_PAGES.map((p) => ({ path: p.path, lastmod: p.updated })),
];

const HOME = {
  title: "Varikosel Rehberi: Belirtiler, Tanı, Tedavi ve Kısırlık",
  description:
    "Varikosel nedir, belirtileri nelerdir, nasıl teşhis ve tedavi edilir? Uluslararası üroloji kılavuzlarına dayanan sade ve kaynaklı Türkçe rehber.",
  published: "2026-11-07",
};

// Paylaşım görselleri (public/, 1200x630 PNG). Sosyal ağlar ve WhatsApp SVG
// göstermediği için PNG kullanılır. Satış sayfasının ayrı bir görseli var.
const OG_IMAGE = {
  path: "/og.png",
  alt: "varikosel.net: kaynaklı Türkçe varikosel rehberi",
};
const OG_IMAGE_SALE = {
  path: "/og-satilik.png",
  alt: "varikosel.net ve varikosel.tr alan adları satılık",
};

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function jsonLd(obj) {
  return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;
}

const ORGANIZATION_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;
const POLICY_URL = `${SITE.url}${POLICY_PAGE.path}`;

const ORGANIZATION = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE.name,
  url: `${SITE.url}/`,
  publishingPrinciples: POLICY_URL,
};

const WEBSITE = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE.name,
  url: `${SITE.url}/`,
  inLanguage: "tr-TR",
  description: HOME.description,
  publisher: { "@id": ORGANIZATION_ID },
};

// Hastalığın kimliği. Her rehber sayfasında aynı @id ile anılır; kodlar ve
// sameAs bağlantıları arama motorlarının ve yapay zekâ sistemlerinin konuyu
// doğru varlıkla eşleştirmesine yardım eder.
const CONDITION = {
  "@type": "MedicalCondition",
  "@id": `${SITE.url}/#varikosel`,
  name: "Varikosel",
  alternateName: "Varicocele",
  code: [
    { "@type": "MedicalCode", code: "I86.1", codingSystem: "ICD-10" },
    { "@type": "MedicalCode", code: "D014646", codingSystem: "MeSH" },
  ],
  sameAs: [
    "https://www.wikidata.org/wiki/Q549229",
    "https://tr.wikipedia.org/wiki/Varikosel",
  ],
};

const named = (type) => (name) => ({ "@type": type, name });

// Sayfada görünen bilgilerin (article.condition) MedicalCondition karşılığı.
// article.aboutCondition (isteğe bağlı): sayfa varikosel dışında bir durumu
// anlatıyorsa (örneğin kadınlarda pelvik konjesyon sendromu) temel düğüm odur;
// varikosel o zaman sayfada "mentions" olarak geçer.
function conditionFor(article) {
  const f = article.condition ?? {};
  const node = article.aboutCondition
    ? { "@type": "MedicalCondition", ...article.aboutCondition }
    : { ...CONDITION };
  if (f.associatedAnatomy) {
    node.associatedAnatomy = named("AnatomicalStructure")(f.associatedAnatomy);
  }
  if (f.signOrSymptom) node.signOrSymptom = f.signOrSymptom.map(named("MedicalSymptom"));
  if (f.riskFactor) node.riskFactor = f.riskFactor.map(named("MedicalRiskFactor"));
  if (f.typicalTest) node.typicalTest = f.typicalTest.map(named("MedicalTest"));
  if (f.possibleTreatment) {
    node.possibleTreatment = f.possibleTreatment.map(named("MedicalTherapy"));
  }
  if (f.possibleComplication) node.possibleComplication = f.possibleComplication;
  return node;
}

function breadcrumb(name, url) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ana sayfa", item: `${SITE.url}/` },
      { "@type": "ListItem", position: 2, name, item: url },
    ],
  };
}

export function buildHead(path) {
  if (path === NOT_FOUND_PATH) {
    return [
      "<title>Sayfa bulunamadı · varikosel.net</title>",
      '<meta name="robots" content="noindex" />',
    ].join("\n    ");
  }

  const isHome = path === "/";
  const staticPage = isHome ? null : findStaticPage(path);
  const article = isHome || staticPage ? null : findArticle(path.slice(1));
  // Site adı arama sonucunda başlığın üstünde ayrıca görünür; başlıklara
  // " · varikosel.net" eklenmez (kesilmeyi önler).
  const meta = article ?? staticPage ?? HOME;
  const og = staticPage === SALE_PAGE ? OG_IMAGE_SALE : OG_IMAGE;
  const title = meta.title;
  const description = meta.description;
  const canonical = article
    ? `${SITE.url}/${article.slug}`
    : staticPage
      ? `${SITE.url}${staticPage.path}`
      : `${SITE.url}/`;

  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    '<meta name="robots" content="index, follow, max-image-preview:large" />',
    `<meta property="og:type" content="${article ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="${SITE.name}" />`,
    '<meta property="og:locale" content="tr_TR" />',
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${SITE.url}${og.path}" />`,
    '<meta property="og:image:type" content="image/png" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${esc(og.alt)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${SITE.url}${og.path}" />`,
    `<meta name="twitter:image:alt" content="${esc(og.alt)}" />`,
  ];
  if (isHome && SITE.yandexVerification) {
    tags.push(`<meta name="yandex-verification" content="${SITE.yandexVerification}" />`);
  }
  if (article) {
    tags.push(
      `<meta property="article:published_time" content="${article.published}" />`,
      `<meta property="article:modified_time" content="${article.updated}" />`,
    );
  }

  const graph = [ORGANIZATION, WEBSITE];
  // Hekim kontrolü yapılmadığı için reviewedBy / lastReviewed EKLENMEZ
  // (kullanıcı kararı, 2026-12-17). Yapılmamış bir kontrolü işaretlemek yanıltıcıdır.
  if (isHome) {
    graph.push({
      "@type": "MedicalWebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: title,
      description,
      inLanguage: "tr-TR",
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORGANIZATION_ID },
      publishingPrinciples: POLICY_URL,
      datePublished: HOME.published,
      dateModified: SITE.updatedISO,
      about: CONDITION,
    });
  } else if (staticPage) {
    graph.push({
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: title,
      description,
      inLanguage: "tr-TR",
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORGANIZATION_ID },
      datePublished: staticPage.published,
      dateModified: staticPage.updated,
    });
    // Görünür konum çubuğu yalnızca yayın ilkeleri sayfasında var.
    if (staticPage === POLICY_PAGE) graph.push(breadcrumb(staticPage.navTitle, canonical));
  } else if (article) {
    graph.push({
      "@type": "MedicalWebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: article.title,
      headline: article.h1,
      description,
      inLanguage: "tr-TR",
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORGANIZATION_ID },
      publishingPrinciples: POLICY_URL,
      datePublished: article.published,
      dateModified: article.updated,
      about: conditionFor(article),
      ...(article.aboutCondition ? { mentions: CONDITION } : {}),
    });
    graph.push(breadcrumb(article.navTitle, canonical));
    const faq = article.blocks.find((b) => b.type === "faq");
    if (faq) {
      graph.push({
        "@type": "FAQPage",
        mainEntity: faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
        })),
      });
    }
  }
  tags.push(jsonLd({ "@context": "https://schema.org", "@graph": graph }));
  return tags.join("\n    ");
}
