import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? 'https://mohamed-boukra.github.io').replace(/\/$/, '');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${base}/en/</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${base}/en/" />
    <xhtml:link rel="alternate" hreflang="fr" href="${base}/fr/" />
  </url>
  <url>
    <loc>${base}/fr/</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${base}/en/" />
    <xhtml:link rel="alternate" hreflang="fr" href="${base}/fr/" />
  </url>
</urlset>
`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
