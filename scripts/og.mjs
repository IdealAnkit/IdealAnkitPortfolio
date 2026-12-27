// Draws the share image for every page (1200 x 630) and the site icons. Needs Google Chrome.
// Run after changing titles: npm run og
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { midStrip, nearStrip, trainSvg, STRIP } from '../src/lib/scenery.ts';
import { projects } from '../src/data/projects.ts';

const b64 = async (f, t) => `data:${t};base64,${(await readFile(f)).toString('base64')}`;
const font = await b64('public/fonts/anek-latin.woff2', 'font/woff2');
const deva = await b64('public/fonts/hindi-700.woff2', 'font/woff2');
const me = await b64('src/assets/ankit-cut.webp', 'image/webp');
const css = (await readFile('src/styles/global.css', 'utf8')).match(/:root \{[\s\S]*?\n\}/)[0];

const posts = await Promise.all((await readdir('src/content/blog')).map(async (f) => {
  const t = await readFile('src/content/blog/' + f, 'utf8');
  return { name: f.replace('.md', ''), kind: 'maroon', title: t.match(/^title: "(.*)"/m)[1], sub: 'Article by Ankit Kumar' };
}));
const cards = [
  { name: 'home', kind: 'yellow', hi: 'अंकित कुमार', title: 'Ankit Kumar', sub: 'Software Developer & AI Engineer', photo: true },
  { name: 'about', kind: 'yellow', title: 'About Ankit Kumar', sub: 'Software developer from Bihar, India', photo: true },
  { name: 'resume', kind: 'yellow', title: 'Ankit Kumar: Resume', sub: 'Full-stack, mobile and AI', photo: true },
  { name: 'contact', kind: 'maroon', title: 'Contact Ankit Kumar', sub: 'Email, WhatsApp, LinkedIn', photo: true },
  { name: 'hi', kind: 'yellow', title: 'अंकित कुमार', sub: 'सॉफ़्टवेयर डेवलपर और AI इंजीनियर', photo: true },
  { name: 'projects', kind: 'blue', title: `${projects.length} projects, ${projects.filter((p) => p.live).length} running live`, sub: 'Built by Ankit Kumar' },
  { name: 'services', kind: 'green', title: 'Websites, web apps, AI and mobile', sub: 'Services and prices by Ankit Kumar' },
  { name: 'blog', kind: 'maroon', title: 'AI, machine learning and web development', sub: 'Articles by Ankit Kumar' },
  ...await Promise.all(projects.map(async (p) => ({ name: p.slug, kind: 'blue', title: p.title, sub: p.board, live: !!p.live, shot: p.image ? await b64('src/assets/projects/' + p.image, p.image.endsWith('png') ? 'image/png' : 'image/jpeg') : undefined }))),
  ...posts,
];
const bg = { yellow: 'linear-gradient(#ffc21a,#ffd766)', blue: '#1b3fa0', maroon: '#7a1c2e', green: '#0b6b4f' };
const strip = (s, h, b, x) => `<svg style="position:absolute;left:${x}px;bottom:${b}px;height:${h}px;width:${h * 12}px" viewBox="0 0 ${STRIP * 2} 300"><g>${s}</g><g transform="translate(${STRIP})">${s}</g></svg>`;
const html = (c, i) => {
  const dark = c.kind !== 'yellow';
  const n = c.title.length, wide = !c.photo && !c.shot;
  const size = wide ? (n < 16 ? 176 : n < 32 ? 138 : n < 56 ? 112 : 88) : n < 14 ? 150 : n < 26 ? 104 : 80;
  return `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Anek;src:url(${font});font-weight:400 800;font-stretch:75% 125%}@font-face{font-family:Deva;src:url(${deva});font-weight:400 800}
${css} *{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative;background:${bg[c.kind]};color:${dark ? '#fff' : '#15130c'};font-family:Anek,Deva}
.t{position:absolute;left:64px;top:52px;width:${c.photo ? 720 : c.shot ? 560 : 850}px}
h1{font-size:${size}px;line-height:${/[\u0900-\u097f]/.test(c.title) ? 1.25 : 0.98};font-weight:800;font-stretch:84%;letter-spacing:-.02em;text-wrap:balance}
.hi{font-size:64px;font-weight:700;line-height:1.2}p{font-size:36px;font-weight:600;margin-top:14px;line-height:1.15}
.url{position:absolute;right:52px;top:44px;background:#ffc629;color:#15130c;border:4px solid #15130c;border-radius:10px;padding:10px 20px 4px;font-size:28px;font-weight:800}
.me{position:absolute;right:70px;bottom:92px;height:440px}.shot{position:absolute;right:52px;top:124px;width:500px;height:312px;object-fit:cover;object-position:top;border:10px solid #15130c;border-radius:26px}
.lamp{display:inline-block;margin-top:20px;background:#0f8a55;color:#fff;border-radius:8px;padding:8px 20px 2px;font-size:28px;font-weight:800}
.rail{position:absolute;left:0;right:0;bottom:0;height:30px;background:#15130c}.g{position:absolute;left:0;right:0;bottom:30px;height:34px;background:#2c9a63}
.train{position:absolute;right:54px;bottom:29px;height:92px;width:${92 * 2224 / 134}px;overflow:visible}</style>
${dark ? '' : strip(midStrip(), 170, 48, -(i * 230) % 1200)}${strip(nearStrip(), 120, 44, -(i * 310) % 900)}
${c.photo ? `<img class="me" src="${me}">` : ''}<div class="g"></div><div class="rail"></div>
<svg class="train" viewBox="0 0 2224 134">${trainSvg()}</svg>
<div class="t">${c.hi ? `<div class="hi">${c.hi}</div>` : ''}<h1>${c.title}</h1><p>${c.sub}</p>${c.live ? '<span class="lamp">Live</span>' : ''}</div>
${c.shot ? `<img class="shot" src="${c.shot}">` : ''}<div class="url">idealankit.me</div>`;
};

await mkdir('public/og', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [i, c] of cards.entries()) {
  await page.setContent(html(c, i));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(80);
  const out = await sharp(await page.screenshot()).png({ palette: true, colours: 200, effort: 9 }).toBuffer();
  await writeFile(`public/og/${c.name}.png`, out);
  console.log(c.name, Math.round(out.length / 1024) + ' KB');
}

// Icon: a yellow station board with the first letter of the name in Hindi.
await page.setViewportSize({ width: 512, height: 512 });
const icon = (pad) => `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:Deva;src:url(${deva})}*{margin:0}body{width:512px;height:512px;background:#ffc629;display:grid;place-items:center;overflow:hidden}
div{width:${512 - pad * 2}px;height:${512 - pad * 2}px;box-sizing:border-box;border:${pad ? 24 : 0}px solid #15130c;border-radius:64px;display:grid;place-items:center;font:700 ${pad ? 330 : 400}px/1 Deva;color:#15130c}span{transform:translateY(13%) scale(.92)}</style><div><span>अं</span></div>`;
await page.setContent(icon(28));
await page.evaluate(() => document.fonts.ready);
const big = await page.screenshot();
await browser.close();
for (const [f, s] of [['icon-512', 512], ['icon-192', 192], ['apple-touch-icon', 180], ['favicon-48', 48]]) await sharp(big).resize(s).png({ palette: true }).toFile(`public/${f}.png`);
// favicon.ico holds three PNGs. Google asks for at least 48 x 48.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(big).resize(s).png().toBuffer()));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let at = head.length;
sizes.forEach((s, i) => {
  const o = 6 + 16 * i;
  head[o] = s; head[o + 1] = s;
  head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(pngs[i].length, o + 8); head.writeUInt32LE(at, o + 12);
  at += pngs[i].length;
});
await writeFile('public/favicon.ico', Buffer.concat([head, ...pngs]));
