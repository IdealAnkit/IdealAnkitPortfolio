// Checks the built site: broken links, titles, descriptions, headings, images, structured data. Run: npm run check
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const base = process.env.SITE_BASE ? `/${process.env.SITE_BASE}` : '';
const site = 'https://idealankit.me';
const walk = async (d) => (await Promise.all((await readdir(d, { withFileTypes: true })).map((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])))).flat();
const files = await walk('dist');
const have = new Set(files.map((f) => '/' + path.relative('dist', f).replaceAll('\\', '/')));
const pages = files.filter((f) => f.endsWith('.html'));
const bad = [];
const titles = new Map(), texts = new Map(), ids = new Map();
const plain = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"');
const read = Object.fromEntries(await Promise.all(pages.map(async (f) => ['/' + path.relative('dist', f).replaceAll('\\', '/'), await readFile(f, 'utf8')])));
for (const [name, html] of Object.entries(read)) ids.set(name, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));

const resolve = (url, from) => {
  let u = plain(url);
  if (u.startsWith(site)) u = base + u.slice(site.length);
  if (/^(https?:|mailto:|tel:|data:)/.test(u)) return;
  const [full, hash] = u.split('#');
  const p = full.split('?')[0]; // "?v=2" only tells browsers that a file changed
  let file = p ? (p.startsWith(base + '/') ? p.slice(base.length) : null) : from;
  if (file === null) return bad.push(`${from}: link leaves the site folder: ${u}`);
  if (file.endsWith('/')) file += 'index.html';
  if (!have.has(decodeURI(file))) return bad.push(`${from}: missing ${u}`);
  if (hash && ids.has(file) && !ids.get(file).has(hash) && !['person', 'website'].includes(hash)) bad.push(`${from}: no #${hash} on ${p || 'this page'}`);
};

for (const [name, html] of Object.entries(read)) {
  const get = (re) => plain(html.match(re)?.[1] ?? '');
  const title = get(/<title>([^<]*)/), text = get(/<meta name="description" content="([^"]*)/);
  if (!title || title.length > 75) bad.push(`${name}: title has ${title.length} letters`);
  if (text.length < 60 || text.length > 170) bad.push(`${name}: description has ${text.length} letters`);
  if (titles.has(title)) bad.push(`${name}: same title as ${titles.get(title)}`);
  if (texts.has(text)) bad.push(`${name}: same description as ${texts.get(text)}`);
  titles.set(title, name); texts.set(text, name);
  const h1 = [...html.matchAll(/<h1[\s>]/g)].length;
  if (h1 !== 1) bad.push(`${name}: ${h1} h1 headings`);
  let last = 1;
  for (const m of html.matchAll(/<h([1-6])[\s>]/g)) { if (+m[1] > last + 1) bad.push(`${name}: jumps from h${last} to h${m[1]}`); last = +m[1]; }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt=/.test(m[0])) bad.push(`${name}: image without alt`);
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) resolve(m[1], name);
  for (const m of html.matchAll(/\ssrcset="([^"]+)"/g)) m[1].split(',').forEach((s) => resolve(s.trim().split(' ')[0], name));
  resolve(get(/property="og:image" content="([^"]*)/), name);
  const all = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const twice = all.filter((x, i) => all.indexOf(x) !== i);
  if (twice.length) bad.push(`${name}: repeated id ${[...new Set(twice)].join(', ')}`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const graph = JSON.parse(m[1])['@graph'];
      const known = new Set(graph.map((n) => n['@id']).filter(Boolean));
      JSON.stringify(graph, (k, v) => { if (v && typeof v === 'object' && Object.keys(v).length === 1 && v['@id'] && !known.has(v['@id'])) bad.push(`${name}: structured data points to unknown ${v['@id']}`); return v; });
    } catch (e) { bad.push(`${name}: structured data is not valid: ${e.message}`); }
  }
}
if (!base) for (const m of (await readFile('dist/sitemap.xml', 'utf8')).matchAll(/<(?:image:)?loc>([^<]+)/g)) resolve(m[1], 'sitemap.xml');
for (const m of (await readFile('dist/llms.txt', 'utf8')).matchAll(/\]\((https:\/\/idealankit\.in[^)]*)/g)) resolve(m[1], 'llms.txt');
const size = (await Promise.all(files.map((f) => stat(f)))).reduce((s, x) => s + x.size, 0);
console.log(`${pages.length} pages, ${files.length} files, ${(size / 1048576).toFixed(1)} MB`);
if (bad.length) { console.log([...new Set(bad)].join('\n')); process.exit(1); }
console.log('Everything is fine.');
