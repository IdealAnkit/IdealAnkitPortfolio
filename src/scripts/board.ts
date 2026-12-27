// Departures board: filter, letter-flip effect and the preview window.
const rows = [...document.querySelectorAll<HTMLLIElement>('.board li[data-i]')];
const views = [...document.querySelectorAll<HTMLElement>('.board .view')];
const peek = document.getElementById('peek');
const peeks: string[] = JSON.parse(document.getElementById('peeks')?.textContent ?? '[]');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const SET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

const flip = (el: HTMLElement, delay: number) => {
  const text = (el.dataset.text ??= el.textContent!.trim());
  if (calm.matches) return;
  const start = performance.now() + delay;
  const run = 260 + text.length * 26;
  // Fix the size first, so changing letters never move the page.
  el.classList.add('go');
  el.setAttribute('aria-hidden', 'true');
  const tick = (now: number) => {
    const t = now - start;
    if (t >= run) { el.textContent = text; el.classList.remove('go'); el.removeAttribute('aria-hidden'); return; }
    if (t > 0 && Math.random() > 0.35) {
      const settled = Math.max(0, Math.floor(((t - 160) / (run - 160)) * text.length));
      let out = text.slice(0, settled);
      for (let i = settled; i < text.length; i++) out += text[i] === ' ' ? ' ' : SET[(Math.random() * SET.length) | 0];
      el.textContent = out;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const flipRows = (list: HTMLLIElement[]) => list.forEach((r, i) => r.querySelectorAll<HTMLElement>('[data-flap]').forEach((c, j) => flip(c, i * 55 + j * 40)));

const show = (i: number) => {
  views.forEach((v, k) => v.classList.toggle('on', k === i));
  if (peek) peek.textContent = peeks[i] ?? '';
};
rows.forEach((r) => {
  const i = Number(r.dataset.i);
  r.addEventListener('pointerenter', () => show(i));
  r.querySelector('a')!.addEventListener('focus', () => show(i));
});

document.querySelectorAll<HTMLButtonElement>('.board .filters button').forEach((b) =>
  b.addEventListener('click', () => {
    document.querySelectorAll('.board .filters button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const kind = b.dataset.kind!;
    const on = rows.filter((r) => { const ok = kind === 'all' || r.dataset.kinds!.split(' ').includes(kind); r.hidden = !ok; return ok; });
    flipRows(on);
    if (on[0]) show(Number(on[0].dataset.i));
  }),
);

const panel = document.querySelector('.board .panel');
if (panel) {
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); flipRows(rows); } }, { threshold: 0.2 });
  io.observe(panel);
}
