import type { APIRoute } from 'astro';
import { doctorPath, getArticles, searchDoctors } from '../lib/api';
import { absUrl } from '../lib/organization';

/**
 * Sitemap de las páginas que se generan bajo demanda (ISR) y por eso no entran en el sitemap estático:
 * perfiles del directorio y artículos del blog (/blog, /maternidad y la UCI ya están en el sitemap estático).
 * Queda en caché como el resto de las páginas ISR; si el API falla, Vercel sigue sirviendo la última versión.
 */
export const prerender = false;

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const lastmod = (date?: string) => {
  const d = date ? new Date(date) : null;
  return d && !isNaN(d.valueOf()) ? d.toISOString().slice(0, 10) : null;
};

export const GET: APIRoute = async () => {
  const [doctors, articles] = await Promise.all([searchDoctors({ per_page: 1000 }), getArticles()]);

  const urls: { loc: string; lastmod?: string | null }[] = [
    ...articles.map((a: any) => ({ loc: absUrl(`/blog/${a.slug}`), lastmod: lastmod(a.updated_at || a.created_at) })),
    ...doctors.map((doc: any) => ({ loc: absUrl(doctorPath(doc)) })),
  ];

  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls
      .map((u) => `  <url><loc>${escapeXml(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
      .join('\n') +
    '\n</urlset>\n';

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
