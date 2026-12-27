// Skills train: windows show where a skill was used; on wide screens the page scroll drives the train.
const box = document.getElementById('skills')!;
const rake = box.querySelector<HTMLElement>('.rake')!;
const line = box.querySelector<HTMLElement>('.line')!;
const plate = document.getElementById('plate')!;
const names: Record<string, { t: string; u: string }> = JSON.parse(document.getElementById('names')!.textContent!);
const buttons = [...box.querySelectorAll<HTMLButtonElement>('.coach button')];

const pick = (b: HTMLButtonElement) => {
  if (b.getAttribute('aria-pressed') === 'true') return;
  buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  const strong = document.createElement('strong');
  strong.textContent = b.firstChild!.textContent;
  const note = document.createElement('span');
  note.className = 'note';
  note.textContent = b.dataset.note!;
  const links = document.createElement('span');
  links.className = 'in';
  for (const s of (b.dataset.in ?? '').split(' ').filter(Boolean)) {
    const a = document.createElement('a');
    a.href = names[s].u;
    a.textContent = names[s].t;
    links.append(a);
  }
  // Astro scopes styles with a data attribute, so carry it over to the new elements.
  const scope = [...plate.attributes].find((a) => a.name.startsWith('data-astro-cid'))?.name;
  if (scope) for (const el of [strong, note, links]) el.setAttribute(scope, '');
  plate.replaceChildren(strong, note, links);
};
buttons.forEach((b) => {
  b.addEventListener('click', () => pick(b));
  b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pick(b); });
});

const wide = matchMedia('(min-width: 1000px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)');
let far = 0;
let queued = false;
const draw = () => {
  queued = false;
  if (!far) return;
  const top = box.getBoundingClientRect().top;
  const x = Math.min(far, Math.max(0, -top));
  line.style.transform = `translate3d(${-x}px,0,0)`;
};
const setup = () => {
  box.classList.toggle('driven', wide.matches);
  box.style.height = '';
  line.style.transform = '';
  far = 0;
  if (!wide.matches) return;
  far = Math.max(0, line.scrollWidth - innerWidth);
  box.style.height = `${Math.max(innerHeight, 640) + far}px`;
  draw();
};
setup();
document.fonts?.ready.then(setup);
addEventListener('resize', setup);
wide.addEventListener('change', setup);
addEventListener('scroll', () => { if (far && !queued) { queued = true; requestAnimationFrame(draw); } }, { passive: true });

// Tabbing to a window that is off screen scrolls the train to it.
box.addEventListener('focusin', (e) => {
  const coach = (e.target as HTMLElement).closest<HTMLElement>('.coach');
  if (!coach || !far) return;
  const r = coach.getBoundingClientRect();
  if (r.left >= 0 && r.right <= innerWidth) return;
  rake.scrollLeft = 0;
  scrollTo({ top: scrollY + box.getBoundingClientRect().top + Math.min(far, coach.offsetLeft - 120), behavior: 'instant' as ScrollBehavior });
});
