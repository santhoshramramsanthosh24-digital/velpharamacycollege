import type { APIRoute } from 'astro';

const ROUTES = [
  '/',
  '/about-us',
  '/leadership',
  '/courses',
  '/faculties',
  '/facilities',
  '/highlights',
  '/student-corner',
  '/anti-ragging',
  '/contact-us',
  '/enquiry',
];

export const GET: APIRoute = () => {
  const baseUrl = 'https://velpharmacycollege.com';
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = ROUTES.map(
    (r) => `  <url>
    <loc>${baseUrl}${r}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${r === '/' ? '1.0' : '0.8'}</priority>
  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
