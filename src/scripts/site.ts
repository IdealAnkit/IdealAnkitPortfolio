const root = document.documentElement;

/* Day and night */
document.getElementById('theme')?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch {}
});

/* Phone menu */
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
const setMenu = (open: boolean) => { menu?.classList.toggle('open', open); burger?.setAttribute('aria-expanded', String(open)); };
burger?.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
menu?.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* Clock in India */
const clock = document.getElementById('ist') as HTMLTimeElement | null;
if (clock) {
  const fmt = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', hour: 'numeric', minute: '2-digit' });
  const tick = () => { clock.textContent = fmt.format(new Date()); };
  tick();
  setInterval(tick, 20000);
}

/* Slide in on scroll */
const rise = document.querySelectorAll('.rise');
if (rise.length) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  rise.forEach((el) => io.observe(el));
}
