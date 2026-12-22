import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
// src/pages/sitemap.xml.ts
var sitemap_xml_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var ROUTES = [
	"/",
	"/about-us",
	"/leadership",
	"/courses",
	"/faculties",
	"/facilities",
	"/highlights",
	"/student-corner",
	"/anti-ragging",
	"/contact-us",
	"/enquiry"
];
var GET = () => {
	const baseUrl = "https://velpharmacycollege.com";
	const lastmod = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url>
    <loc>${baseUrl}${r}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r === "/" ? "weekly" : "monthly"}</changefreq>
    <priority>${r === "/" ? "1.0" : "0.8"}</priority>
  </url>`).join("\n")}
</urlset>`;
	return new Response(xml, {
		status: 200,
		headers: { "Content-Type": "application/xml; charset=utf-8" }
	});
};
// \0virtual:astro:page:src/pages/sitemap.xml@_@ts
var page = () => sitemap_xml_exports;
export { page };
