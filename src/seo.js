import { ARTICLES, findArticle } from "./content/articles.js";
import { SITE } from "./site.js";

export const NOT_FOUND_PATH = "/404";
export const ROUTES = ["/", ...ARTICLES.map((a) => `/${a.slug}`)];

// sitemap.xml: her rota ve son içerik güncellemesi (lastmod)
export const SITEMAP = [
  { path: "/", lastmod: SITE.updatedISO },
  ...ARTICLES.map((a) => ({ path: `/${a.slug}`, lastmod: a.updated })),
];

const HOME = {
  title: "varikosel.net ve varikosel.tr satılık · Varikosel bilgi rehberi",
  description:
    "varikosel.net ve varikosel.tr alan adları satılıktır, teklifinizi WhatsApp ile iletin. Varikosel nedir, belirtileri, tanısı ve tedavisi hakkında kaynaklı, sade bilgilendirme.",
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

const ORGANIZATION = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE.name,
  url: `${SITE.url}/`,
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
function conditionFor(article) {
  const f = article.condition ?? {};
  const node = { ...CONDITION };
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

export function buildHead(path) {
  if (path === NOT_FOUND_PATH) {
    return [
      "<title>Sayfa bulunamadı · varikosel.net</title>",
      '<meta name="robots" content="noindex" />',
    ].join("\n    ");
  }

  const article = path === "/" ? null : findArticle(path.slice(1));
  // Site adı arama sonucunda başlığın üstünde ayrıca görünür; rehber
  // başlıklarına " · varikosel.net" eklenmez (kesilmeyi önler).
  const title = article ? article.title : HOME.title;
  const description = article ? article.description : HOME.description;
  const canonical = article ? `${SITE.url}/${article.slug}` : `${SITE.url}/`;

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
    '<meta name="twitter:card" content="summary" />',
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
  ];
  if (article) {
    tags.push(
      `<meta property="article:published_time" content="${article.published}" />`,
      `<meta property="article:modified_time" content="${article.updated}" />`,
    );
  }

  const graph = [ORGANIZATION, WEBSITE];
  if (article) {
    // Hekim kontrolü yapılmadığı için reviewedBy / lastReviewed EKLENMEZ
    // (kullanıcı kararı, 2026-12-17). Yapılmamış bir kontrolü işaretlemek yanıltıcıdır.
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
      datePublished: article.published,
      dateModified: article.updated,
      about: conditionFor(article),
    });
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana sayfa", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: article.navTitle, item: canonical },
      ],
    });
    const faq = article.blocks.find((b) => b.type === "faq");
    if (faq) {
      graph.push({
        "@type": "FAQPage",
        mainEntity: faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      });
    }
  }
  tags.push(jsonLd({ "@context": "https://schema.org", "@graph": graph }));
  return tags.join("\n    ");
}
