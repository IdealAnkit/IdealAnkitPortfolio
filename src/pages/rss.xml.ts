import { getCollection } from 'astro:content';
import { abs } from '../lib/url';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const GET = async () => {
  const posts = (await getCollection('blog')).sort((a, b) => +b.data.date - +a.data.date);
  const items = posts.map((p) => `<item><title>${esc(p.data.title)}</title><link>${abs(`/blog/${p.id}/`)}</link><guid>${abs(`/blog/${p.id}/`)}</guid><pubDate>${p.data.date.toUTCString()}</pubDate><description>${esc(p.data.description)}</description>${p.data.tags.map((t) => `<category>${esc(t)}</category>`).join('')}</item>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Writing by Ankit Kumar</title><link>${abs('/blog/')}</link><atom:link href="${abs('/rss.xml')}" rel="self" type="application/rss+xml"/><description>Articles on AI, machine learning and web development by Ankit Kumar (IdealAnkit).</description><language>en-in</language>\n${items.join('\n')}\n</channel></rss>\n`, { headers: { 'Content-Type': 'application/rss+xml' } });
};
