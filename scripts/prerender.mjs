// Build sonrası her rota için statik HTML üretir; sitemap.xml, robots.txt ve
// IndexNow anahtar dosyasını yazar.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const dist = path.join(root, "dist");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

if (!template.includes("<!--app-head-->") || !template.includes("<!--app-html-->")) {
  throw new Error("index.html şablon işaretleri bulunamadı");
}

const { render, buildHead, ROUTES, SITEMAP, NOT_FOUND_PATH, SITE } = await import(
  pathToFileURL(path.join(root, ".ssr", "entry-server.js")).href
);

const SITE_URL = SITE.url;
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 155;

function page(route) {
  return template
    .replace("<!--app-head-->", buildHead(route))
    .replace("<!--app-html-->", render(route));
}

function decodeAttr(s) {
  return s
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

// Arama sonucunda kesilmeyi önlemek için uzunluk uyarısı (build'i durdurmaz).
function checkHead(route, html) {
  const title = decodeAttr((html.match(/<title>([^<]*)<\/title>/) || [])[1] || "");
  const desc = decodeAttr((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
  if (title.length > TITLE_MAX) {
    console.warn(`UYARI ${route}: title ${title.length} karakter (en fazla ${TITLE_MAX})`);
  }
  if (desc.length > DESCRIPTION_MAX) {
    console.warn(`UYARI ${route}: description ${desc.length} karakter (en fazla ${DESCRIPTION_MAX})`);
  }
}

for (const route of ROUTES) {
  const file = route === "/" ? "index.html" : `${route.slice(1)}.html`;
  const html = page(route);
  checkHead(route, html);
  fs.writeFileSync(path.join(dist, file), html);
  console.log("prerender", route, "->", file);
}

fs.writeFileSync(path.join(dist, "404.html"), page(NOT_FOUND_PATH));
console.log("prerender 404 -> 404.html");

const urls = SITEMAP.map(({ path: r, lastmod }) => {
  const loc = r === "/" ? `${SITE_URL}/` : `${SITE_URL}${r}`;
  return `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`;
}).join("\n");

fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
fs.writeFileSync(
  path.join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
);
console.log("sitemap.xml + robots.txt yazıldı");

// IndexNow anahtar dosyası: https://<alan adı>/<anahtar>.txt, içeriği anahtarın kendisi.
const key = SITE.indexNowKey;
if (!/^[a-zA-Z0-9-]{8,128}$/.test(key || "")) {
  throw new Error("SITE.indexNowKey geçersiz (8-128 karakter: harf, rakam, tire)");
}
fs.writeFileSync(path.join(dist, `${key}.txt`), key);
console.log(`IndexNow anahtar dosyası yazıldı -> ${key}.txt`);
