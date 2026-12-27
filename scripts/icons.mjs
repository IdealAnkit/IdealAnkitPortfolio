// Makes the site icons from the portrait. Run after changing the photo: npm run icons
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const YELLOW = '#ffc629';
// The part of src/assets/ankit-cut.webp (1300 x 1294) that shows the head, after adding 200 pixels on top.
const HEAD = { left: 257, top: 130, width: 880, height: 880 };

const tall = await sharp('src/assets/ankit-cut.webp').flatten({ background: YELLOW }).extend({ top: 200, background: YELLOW }).png().toBuffer();
const square = await sharp(tall).extract(HEAD).resize(512).png().toBuffer();
const circle = Buffer.from('<svg width="512" height="512"><circle cx="256" cy="256" r="256"/></svg>');
const round = await sharp(square).composite([{ input: circle, blend: 'dest-in' }]).png().toBuffer();
const small = (s) => sharp(round).resize(s).sharpen({ sigma: 0.6 }).png().toBuffer();

// Phones cut their own shape, so they get the square one. Browsers and Google get the round one.
await sharp(square).png({ palette: true, quality: 90 }).toFile('public/icon-512.png');
await sharp(square).resize(180).png({ palette: true, quality: 90 }).toFile('public/apple-touch-icon.png');
await sharp(round).resize(192).png({ palette: true, quality: 90 }).toFile('public/icon-192.png');
await writeFile('public/favicon-48.png', await small(48));

// favicon.ico holds three PNGs. Google asks for at least 48 x 48.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map(small));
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
