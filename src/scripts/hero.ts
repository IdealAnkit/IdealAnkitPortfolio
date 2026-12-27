// The moving landscape runs on CSS animations. This file only changes how fast they play.
const hero = document.getElementById('hero')!;
const throttle = document.getElementById('throttle') as HTMLInputElement;
const speed = document.getElementById('speed')!;
const train = document.getElementById('train')!;
const caption = document.getElementById('caption')!;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

let anims: Animation[] = [];
const collect = () => { anims = hero.getAnimations({ subtree: true }).filter((a) => (a as CSSAnimation).animationName !== 'arrive'); };
collect();

let rate = calm.matches ? 0 : 1;
let push = 0; // extra speed from scrolling
let lastY = scrollY;
let frame = 0;
let visible = true;

const target = () => Number(throttle.value) / 60 + push;
const step = () => {
  frame = 0;
  push *= 0.9;
  if (Math.abs(push) < 0.02) push = 0;
  const goal = target();
  rate += (goal - rate) * 0.06;
  if (Math.abs(goal - rate) < 0.004) rate = goal;
  for (const a of anims) a.playbackRate = Math.max(0, rate);
  if (visible && (rate !== goal || push)) frame = requestAnimationFrame(step);
};
const wake = () => { if (!frame && visible) frame = requestAnimationFrame(step); };

throttle.addEventListener('input', () => {
  speed.textContent = throttle.value === '0' ? 'Stopped' : `${throttle.value} km/h`;
  if (calm.matches) { hero.querySelectorAll<HTMLElement>('.lay, .train svg, .wheel').forEach((el) => (el.style.animationPlayState = 'running')); collect(); }
  wake();
});
if (calm.matches) { throttle.value = '0'; speed.textContent = 'Stopped'; }

addEventListener('scroll', () => {
  const y = scrollY;
  if (y > innerHeight * 1.3) { lastY = y; return; }
  if (!calm.matches) {
    push = Math.min(2.4, push + Math.max(0, y - lastY) / 120);
    train.style.transform = `translate3d(${Math.max(0, y) * 0.7}px,0,0)`;
    wake();
  }
  lastY = y;
}, { passive: true });

new IntersectionObserver(([e]) => {
  visible = e.isIntersecting;
  for (const a of anims) visible ? a.play() : a.pause();
  if (visible) wake();
}).observe(hero);

/* Sound: made in the browser, only after a click. */
let ctx: AudioContext | undefined;
const audio = () => (ctx ??= new AudioContext());
const tone = (f: number, at: number, len: number, type: OscillatorType, vol: number) => {
  const c = audio(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
  o.type = type;
  o.frequency.value = f;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.05);
  g.gain.setValueAtTime(vol, t + len - 0.12);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + len + 0.02);
};

document.getElementById('horn')!.addEventListener('click', () => {
  for (const f of [311, 370, 466]) { tone(f, 0, 0.42, 'sawtooth', 0.035); tone(f, 0.55, 1.05, 'sawtooth', 0.035); }
});

const announce = document.getElementById('announce') as HTMLButtonElement;
const lines: [string, string][] = [
  ['hi-IN', 'यात्रीगण कृपया ध्यान दें। अंकित एक्सप्रेस आपका स्वागत करती है।'],
  ['en-IN', 'May I have your attention please. This is the Ankit Express, carrying web apps, mobile apps and A I projects. Next stop: projects.'],
];
let turn = 0; // goes up on every start and stop, so an old announcement can never change a newer one
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
const show = ([lang, text]: [string, string]) => {
  caption.lang = lang; caption.textContent = text.replace('A I', 'AI');
  // On short screens the words can end up under the menu bar. Move the page only if the visitor is still here.
  const b = announce.getBoundingClientRect();
  if (b.bottom > 0 && b.top < innerHeight) caption.scrollIntoView({ block: 'nearest' });
};
const hush = () => { turn++; window.speechSynthesis?.cancel(); announce.setAttribute('aria-pressed', 'false'); caption.textContent = ''; };

// Browsers load their voices in the background, and only after a page first asks. Ask now, so they are ready for the first tap.
window.speechSynthesis?.getVoices();

/** The best voice for a language. Waits a little if the list has not arrived yet. */
const findVoice = async (lang: string, since: number) => {
  for (;;) {
    const all = window.speechSynthesis?.getVoices() ?? [];
    const same = all.filter((v) => v.lang.slice(0, 2) === lang.slice(0, 2));
    const waited = performance.now() - since;
    if (same.length || !window.speechSynthesis || waited > (all.length ? 3000 : 6000)) {
      return { voice: same.find((v) => v.lang.endsWith('IN')) ?? same[0], listed: all.length > 0 };
    }
    await wait(100);
  }
};

let saying: SpeechSynthesisUtterance | undefined; // kept here, or Chrome may throw it away half-way and never report the end
/** Speaks one line. Some phones report "finished" at once or never, so the text on screen does not depend on it. */
const speak = async ([lang, text]: [string, string], mine: number, since: number) => {
  const { voice, listed } = await findVoice(lang, since);
  // A phone that lists its voices but has none for this language would only mumble. The words are on screen anyway.
  if (mine !== turn || !window.speechSynthesis || (listed && !voice)) return;
  const u = saying = new SpeechSynthesisUtterance(text);
  if (voice) u.voice = voice;
  u.lang = voice?.lang ?? lang; u.rate = 0.92;
  await new Promise<void>((done) => {
    u.onend = u.onerror = () => done();
    setTimeout(done, 16000);
    speechSynthesis.speak(u);
  });
};

announce.addEventListener('click', async () => {
  if (announce.getAttribute('aria-pressed') === 'true') return hush();
  const mine = ++turn, since = performance.now();
  announce.setAttribute('aria-pressed', 'true');
  show(lines[0]); // the words appear at once, the voice follows after the chime
  try { [659, 523, 587, 392].forEach((f, i) => tone(f, i * 0.42, 0.6, 'sine', 0.14)); } catch { /* no sound on this device */ }
  if (/iPhone|iPad|iPod/.test(navigator.userAgent) && window.speechSynthesis) {
    const u = new SpeechSynthesisUtterance(' '); // iPhones allow speech only if it first starts inside the tap itself
    u.volume = 0; speechSynthesis.speak(u);
  }
  await wait(1900);
  for (const line of lines) {
    if (mine !== turn) return;
    show(line);
    await Promise.all([speak(line, mine, since), wait(1800 + line[1].length * 55)]); // at least long enough to read it
  }
  await wait(1500);
  if (mine === turn) hush();
});
addEventListener('pagehide', hush);
