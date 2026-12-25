import type { APIRoute } from 'astro';
import { site } from '../data/site';

const paths = ['/', '/tjanster/', ...site.services.map((s) => `/tjanster/${s.slug}/`), '/butik-lager/', '/om-oss/', '/miljo/', '/kontakt/'];

export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
      .map((p) => `  <url><loc>${new URL(p, site.url).href}</loc></url>`)
      .join('\n')}\n</urlset>\n`,
    { headers: { 'content-type': 'application/xml' } },
  );
