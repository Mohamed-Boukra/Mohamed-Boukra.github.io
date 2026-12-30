import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? 'https://mohamedboukra.cv').replace(/\/$/, '');
  const paths = ['/', '/explore/certificates/'];
  const urls = paths.flatMap((p) =>
    ['en', 'fr'].map(
      (lang) => `  <url>
    <loc>${base}/${lang}${p}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${base}/en${p}" />
    <xhtml:link rel="alternate" hreflang="fr" href="${base}/fr${p}" />
  </url>`
    )
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
