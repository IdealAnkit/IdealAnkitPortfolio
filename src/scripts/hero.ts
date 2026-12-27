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
const hush = () => { speechSynthesis?.cancel(); announce.setAttribute('aria-pressed', 'false'); caption.textContent = ''; };
announce.addEventListener('click', () => {
  if (announce.getAttribute('aria-pressed') === 'true') return hush();
  announce.setAttribute('aria-pressed', 'true');
  [659, 523, 587, 392].forEach((f, i) => tone(f, i * 0.42, 0.6, 'sine', 0.14));
  const say = (i: number) => {
    if (announce.getAttribute('aria-pressed') !== 'true') return;
    if (i >= lines.length) return hush();
    const [lang, text] = lines[i];
    caption.lang = lang;
    caption.textContent = text.replace('A I', 'AI');
    const voice = window.speechSynthesis?.getVoices().find((v) => v.lang.replace('_', '-').startsWith(lang.slice(0, 2)) && (lang !== 'en-IN' || v.lang.includes('IN')))
      ?? window.speechSynthesis?.getVoices().find((v) => v.lang.startsWith(lang.slice(0, 2)));
    if (!voice) { setTimeout(() => say(i + 1), 4200); return; }
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice; u.lang = voice.lang; u.rate = 0.92;
    let done = false;
    const next = () => { if (!done) { done = true; setTimeout(() => say(i + 1), 350); } };
    u.onend = next; u.onerror = next;
    setTimeout(next, 14000);
    speechSynthesis.speak(u);
  };
  setTimeout(() => say(0), 1900);
});
addEventListener('pagehide', hush);
