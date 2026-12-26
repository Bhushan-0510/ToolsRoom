import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { categories } from "../src/registry/categories.js";
import { tools } from "../src/registry/tools.js";
import { validateRegistry } from "../src/registry/validate.js";
import { siteConfig } from "../src/site.config.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outDir = path.join(rootDir, "build", "client");

if (!fs.existsSync(outDir)) {
  console.error(`[generate-seo] Build output not found at ${outDir}`);
  process.exit(1);
}

const baseUrl = siteConfig.baseUrl;
const isLocalhost = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(baseUrl);

if (isLocalhost && (process.env.VERCEL_ENV === "production" || process.env.STRICT_SEO === "1")) {
  console.error(
    `[generate-seo] Production build aborted: VITE_SITE_URL is still "${baseUrl}". Set a public https:// URL.`
  );
  process.exit(1);
}

if (isLocalhost) {
  console.warn(
    `[generate-seo] WARNING: VITE_SITE_URL is "${baseUrl}". Set VITE_SITE_URL to your production domain before deploying.`
  );
}

const { valid } = validateRegistry(tools, categories);
const activeTools = valid.filter((t) => t.isActive);

const urls = [
  { loc: `${baseUrl}/`, priority: "1.0" },
  { loc: `${baseUrl}/tools`, priority: "0.9" },
  { loc: `${baseUrl}/about`, priority: "0.5" },
  { loc: `${baseUrl}/privacy`, priority: "0.5" },
  { loc: `${baseUrl}/contact`, priority: "0.5" },
  ...categories.map((c) => ({
    loc: `${baseUrl}/category/${c.id}`,
    priority: "0.8",
  })),
  ...activeTools.map((t) => ({
    loc: `${baseUrl}${t.route}`,
    lastmod: t.dateAdded,
    priority: "0.9",
  })),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ""}
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;

fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemapXml, "utf8");
fs.writeFileSync(path.join(outDir, "robots.txt"), robotsTxt, "utf8");

// Ensure a real top-level 404.html exists for Vercel static 404 responses
const prerendered404 = path.join(outDir, "404", "index.html");
const target404 = path.join(outDir, "404.html");
if (fs.existsSync(prerendered404)) {
  fs.copyFileSync(prerendered404, target404);
}

console.log(
  `[generate-seo] Generated sitemap.xml (${urls.length} URLs), robots.txt, and 404.html in build/client.`
);
