import { abs } from '../lib/url';
import { allPages } from '../lib/pages';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
export const GET = async () => {
  const alt = `<xhtml:link rel="alternate" hreflang="en-IN" href="${abs('/')}"/><xhtml:link rel="alternate" hreflang="hi-IN" href="${abs('/hi/')}"/><xhtml:link rel="alternate" hreflang="x-default" href="${abs('/')}"/>`;
  const urls = (await allPages()).map((p) => `<url><loc>${abs(p.path)}</loc><lastmod>${p.modified}</lastmod>${p.path === '/' || p.path === '/hi/' ? alt : ''}${p.image ? `<image:image><image:loc>${esc(abs(p.image))}</image:loc></image:image>` : ''}</url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
