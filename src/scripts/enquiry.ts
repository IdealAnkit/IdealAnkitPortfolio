// Enquiry counter: finds the best written answer. No AI model and no server.
type A = { q: string; a: string; w: string; h: string; c: string };
const list: A[] = JSON.parse(document.getElementById('answers')!.textContent!);
const slip = document.getElementById('slip')!;
const form = document.getElementById('ask') as HTMLFormElement;
const input = document.getElementById('q') as HTMLInputElement;

const STOP = new Set('a an the is are was were be do does did you your yours he his she her they their him me my i we us of in on at to for from with and or can could would will should have has had how what which who when that this it about any some tell please ankit kumar'.split(' '));
const words = (s: string) => s.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{M}\p{N}+#.]+/gu, ' ').split(' ').map((w) => w.replace(/^\.+|\.+$/g, '')).filter(Boolean);
const stem = (w: string) => (w.length > 4 ? w.replace(/(ing|ies|es|s|ed)$/, '') : w);

const index = list.map((x) => ({ key: new Set(words(x.w).map(stem)), title: new Set(words(x.q).map(stem)), body: new Set(words(x.a).map(stem)) }));
const df = (w: string) => index.filter((d) => d.key.has(w) || d.title.has(w) || d.body.has(w)).length || 1;

const find = (text: string) => {
  const all = words(text);
  const asked = all.filter((w) => !STOP.has(w)).map(stem);
  if (!asked.length) return /who|ankit|kaun|कौन/.test(all.join(' ')) ? 0 : -1;
  let best = -1, top = 0;
  index.forEach((d, i) => {
    let s = 0;
    for (const w of asked) {
      const idf = Math.log(1 + index.length / df(w));
      if (d.key.has(w)) s += 3 * idf;
      if (d.title.has(w)) s += 2 * idf;
      if (d.body.has(w)) s += idf;
      if (w.length > 3 && [...d.key].some((k) => k !== w && (k.startsWith(w) || w.startsWith(k)) && k.length > 3)) s += 1.2 * idf;
    }
    if (s > top) { top = s; best = i; }
  });
  return top > 2.2 ? best : -1;
};

const el = (tag: string, cls: string, text: string) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  e.textContent = text;
  const scope = [...slip.attributes].find((a) => a.name.startsWith('data-astro-cid'))?.name;
  if (scope) e.setAttribute(scope, '');
  return e;
};
const print = (i: number, asked?: string) => {
  const x = list[i];
  const link = el('a', '', x ? x.c : 'Email Ankit') as HTMLAnchorElement;
  link.href = x ? x.h : 'mailto:mrankitkumar1530@gmail.com?subject=' + encodeURIComponent(asked ?? 'A question');
  slip.replaceChildren(
    el('p', 'sq', x ? x.q : asked ?? ''),
    el('p', 'sa', x ? x.a : 'There is no written answer for that yet. Send the question by email and Ankit will reply in person.'),
    link,
  );
  slip.classList.remove('new');
  void slip.offsetWidth;
  slip.classList.add('new');
  if (innerWidth < 900) slip.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
};
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) { input.focus(); return; }
  print(find(text), text);
});
document.querySelectorAll<HTMLButtonElement>('[data-q]').forEach((b) => b.addEventListener('click', () => { input.value = b.textContent!; print(Number(b.dataset.q)); }));
