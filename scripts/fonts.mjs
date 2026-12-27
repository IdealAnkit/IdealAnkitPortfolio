// Makes small font files with only the letters this site uses. Run: node scripts/fonts.mjs
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import subsetFont from 'subset-font';

const files = [path.join('src', 'pages', 'hi.astro'), path.join('src', 'data', 'site.ts')];
const everywhere = 'हिन्दी में पढ़ें पूछताछ शुभ यात्रा ₹'; // Hindi used on the English pages
const text = (await Promise.all(files.map((f) => readFile(f, 'utf8')))).join('');
const deva = [...new Set(text)].filter((c) => (c >= '\u0900' && c <= '\u097F') || c === '₹' || c === '।' || c === '\u200d').join('');

let ascii = '';
for (let i = 32; i < 127; i++) ascii += String.fromCharCode(i);
const latin = ascii + '\u00a0©·×–—‘’“”•…°é→←↑↓↗−';

await mkdir('public/fonts', { recursive: true });
const src = (n) => readFile(`node_modules/@fontsource-variable/${n}`);
const a = await subsetFont(await src('anek-latin/files/anek-latin-latin-wdth-normal.woff2'), latin, {
  targetFormat: 'woff2', variationAxes: { wght: { min: 400, max: 800, default: 400 }, wdth: { min: 75, max: 125, default: 100 } },
});
await writeFile('public/fonts/anek-latin.woff2', a);
const hindi = await src('anek-devanagari/files/anek-devanagari-devanagari-wght-normal.woff2');
const make = async (file, letters, wght) => {
  const out = await subsetFont(hindi, letters, { targetFormat: 'woff2', variationAxes: { wght } });
  await writeFile(`public/fonts/${file}.woff2`, out);
  return `${file} ${out.length}`;
};
console.log('latin', a.length);
// The name is on every page, so it gets its own tiny file.
console.log(await make('hindi-name', 'अंकित कुमार', { min: 400, max: 800, default: 400 }));
console.log(await make('hindi-ui', everywhere, 700));
// The spoken announcement on the home page. Browsers fetch this file only when the text appears.
const said = [...new Set(await readFile('src/scripts/hero.ts', 'utf8'))].filter((c) => c >= '\u0900' && c <= '\u097F').join('');
console.log(await make('hindi-say', said, 600));
console.log(await make('hindi-500', deva, 500));
console.log(await make('hindi-700', deva, 700));
