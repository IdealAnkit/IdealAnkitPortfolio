// Draws the landscape as repeating strips, 1800 units wide. Every strip joins to itself without a seam.
const W = 1800;
export const STRIP = W;

const rnd = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};
const n = (v: number) => Math.round(v * 10) / 10;

/** Ground line made of waves that repeat exactly once per strip. */
const ridge = (y: number, waves: [number, number, number][], h: number, step = 30) => {
  let d = `M0 ${h}`;
  for (let x = 0; x <= W; x += step) {
    const v = waves.reduce((s, [f, a, p]) => s + a * Math.sin((x / W) * Math.PI * 2 * f + p), y);
    d += `L${x} ${n(v)}`;
  }
  return d + `L${W} ${h}Z`;
};

const palm = (x: number, y: number, h: number, c: string, lean = 6) => {
  const tx = x + lean, ty = y - h, r = h * 0.36;
  const leaf = [-168, -140, -105, -75, -40, -12].map((a) => {
    const t = (a * Math.PI) / 180, ex = tx + Math.cos(t) * r, ey = ty + Math.sin(t) * r * 0.7 + r * 0.32;
    const mx = tx + Math.cos(t) * r * 0.6, my = ty + Math.sin(t) * r * 0.95;
    return `M${n(tx)} ${n(ty)}Q${n(mx)} ${n(my - r * 0.16)} ${n(ex)} ${n(ey)}Q${n(mx)} ${n(my + r * 0.12)} ${n(tx)} ${n(ty + 3)}`;
  }).join('');
  return `<path d="M${n(x - h * 0.02)} ${y}Q${n(x)} ${n(y - h * 0.5)} ${n(tx - 1)} ${n(ty)}L${n(tx + 1.6)} ${n(ty)}Q${n(x + h * 0.04)} ${n(y - h * 0.5)} ${n(x + h * 0.03)} ${y}Z${leaf}" fill="${c}"/>`;
};

const tree = (x: number, y: number, r: number, c: string, shade: string) =>
  `<path d="M${n(x - r * 0.08)} ${y}l${n(r * 0.03)} ${n(-r * 0.9)}h${n(r * 0.12)}l${n(r * 0.05)} ${n(r * 0.9)}z" fill="${shade}"/>` +
  `<path d="M${n(x - r)} ${n(y - r * 0.75)}a${n(r * 0.42)} ${n(r * 0.42)} 0 0 1 ${n(r * 0.3)} ${n(-r * 0.62)}a${n(r * 0.55)} ${n(r * 0.55)} 0 0 1 ${n(r * 1.05)} ${n(-r * 0.12)}a${n(r * 0.44)} ${n(r * 0.44)} 0 0 1 ${n(r * 0.62)} ${n(r * 0.76)}z" fill="${c}"/>` +
  `<path d="M${n(x - r * 0.2)} ${n(y - r * 0.74)}a${n(r * 0.6)} ${n(r * 0.5)} 0 0 0 ${n(r * 0.92)} ${n(-r * 0.62)}a${n(r * 0.44)} ${n(r * 0.44)} 0 0 1 ${n(r * 0.24)} ${n(r * 0.62)}z" fill="${shade}" opacity=".55"/>`;

const hut = (x: number, y: number, s: number) =>
  `<path d="M${x} ${y}v${n(-22 * s)}h${n(54 * s)}v${n(22 * s)}z" fill="var(--hut)"/><path d="M${n(x + 34 * s)} ${y}v${n(-22 * s)}h${n(20 * s)}v${n(22 * s)}z" fill="#0002"/>` +
  `<path d="M${n(x + 13 * s)} ${y}v${n(-15 * s)}h${n(10 * s)}v${n(15 * s)}z" fill="var(--pane)"/>` +
  `<path d="M${n(x - 7 * s)} ${n(y - 19 * s)}Q${n(x + 6 * s)} ${n(y - 40 * s)} ${n(x + 27 * s)} ${n(y - 45 * s)}Q${n(x + 48 * s)} ${n(y - 40 * s)} ${n(x + 61 * s)} ${n(y - 19 * s)}z" fill="var(--thatch)"/>`;

const temple = (x: number, y: number, s: number, c: string) =>
  `<path d="M${x} ${y}v${n(-24 * s)}h${n(8 * s)}Q${n(x + 11 * s)} ${n(y - 74 * s)} ${n(x + 24 * s)} ${n(y - 92 * s)}Q${n(x + 37 * s)} ${n(y - 74 * s)} ${n(x + 40 * s)} ${n(y - 24 * s)}h${n(26 * s)}v${n(24 * s)}zM${n(x + 23 * s)} ${n(y - 90 * s)}v${n(-20 * s)}l${n(13 * s)} ${n(5 * s)}l${n(-11 * s)} ${n(5 * s)}v${n(10 * s)}z" fill="${c}"/>`;

const tank = (x: number, y: number, s: number, c: string) =>
  `<path d="M${n(x + 6 * s)} ${y}l${n(4 * s)} ${n(-66 * s)}h${n(4 * s)}l${n(-2 * s)} ${n(66 * s)}zM${n(x + 34 * s)} ${y}l${n(-4 * s)} ${n(-66 * s)}h${n(-4 * s)}l${n(2 * s)} ${n(66 * s)}zM${n(x + 9 * s)} ${n(y - 32 * s)}h${n(22 * s)}v${n(3 * s)}h${n(-22 * s)}zM${x} ${n(y - 66 * s)}h${n(40 * s)}v${n(-22 * s)}q${n(-20 * s)} ${n(-16 * s)} ${n(-40 * s)} 0z" fill="${c}"/>`;

const kiln = (x: number, y: number, h: number, c: string) =>
  `<path d="M${x} ${y}l${n(h * 0.045)} ${-h}h${n(h * 0.07)}l${n(h * 0.045)} ${h}z" fill="${c}"/><path d="M${n(x - h * 0.5)} ${y}v${n(-h * 0.13)}h${n(h * 1.15)}v${n(h * 0.13)}z" fill="${c}"/>`;

/** The Golghar in Patna: a beehive dome with a stair running round it. */
const golghar = (x: number, y: number, s: number) =>
  `<path d="M${x} ${y}C${n(x + 2 * s)} ${n(y - 62 * s)} ${n(x + 30 * s)} ${n(y - 104 * s)} ${n(x + 70 * s)} ${n(y - 108 * s)}C${n(x + 110 * s)} ${n(y - 104 * s)} ${n(x + 138 * s)} ${n(y - 62 * s)} ${n(x + 140 * s)} ${y}z" fill="var(--mid)"/>` +
  `<path d="M${n(x + 78 * s)} ${n(y - 108 * s)}C${n(x + 114 * s)} ${n(y - 102 * s)} ${n(x + 138 * s)} ${n(y - 62 * s)} ${n(x + 140 * s)} ${y}h${n(-38 * s)}C${n(x + 104 * s)} ${n(y - 50 * s)} ${n(x + 98 * s)} ${n(y - 86 * s)} ${n(x + 78 * s)} ${n(y - 108 * s)}z" fill="var(--mid-b)"/>` +
  `<path d="M${n(x + 6 * s)} ${n(y - 26 * s)}Q${n(x + 50 * s)} ${n(y - 34 * s)} ${n(x + 64 * s)} ${n(y - 107 * s)}" stroke="var(--mid-b)" stroke-width="${n(4 * s)}" fill="none"/>` +
  `<path d="M${n(x + 61 * s)} ${n(y - 106 * s)}h${n(18 * s)}v${n(-9 * s)}h${n(-18 * s)}zM${n(x + 60 * s)} ${y}v${n(-22 * s)}a${n(10 * s)} ${n(10 * s)} 0 0 1 ${n(20 * s)} 0v${n(22 * s)}z" fill="var(--mid-b)"/>`;

/** Long steel bridge over the Ganga. */
const bridge = (x: number, y: number, spans: number) => {
  const w = 92, h = 34;
  let o = `<path d="M${x} ${y - 26}h${w * spans}v7h${-w * spans}z" fill="var(--mid-b)"/>`;
  let d = '';
  for (let i = 0; i < spans; i++) {
    const a = x + i * w;
    d += `M${a} ${y - 26}l14 ${-h}h${w - 28}l14 ${h}M${a + 14} ${y - 26 - h}l21 ${h}l11 ${-h}l11 ${h}l21 ${-h}`;
  }
  o += `<path d="${d}" stroke="var(--mid-b)" stroke-width="3.4" fill="none"/>`;
  for (let i = 0; i <= spans; i++) o += `<path d="M${x + i * w - 6} ${y - 20}h12l3 40h-18z" fill="var(--mid-b)"/>`;
  return o;
};

const boat = (x: number, y: number) =>
  `<path d="M${x} ${y}q26 12 62 0l-6 9q-26 5-50 0zM${x + 28} ${y + 3}v-40l24 32z" fill="var(--hut)"/>`;

export const farStrip = () => {
  const r = rnd(7);
  let o = `<path d="${ridge(218, [[1, 10, 0.4], [3, 7, 1.2], [7, 4, 2]], 300)}" fill="var(--far)"/>`;
  for (let x = 60; x < W - 60; x += 70 + r() * 120) o += palm(n(x), 226, 46 + r() * 34, 'var(--far)', r() * 12 - 6);
  return o + temple(300, 226, 0.9, 'var(--far)') + tank(980, 226, 0.95, 'var(--far)') + temple(1390, 224, 0.7, 'var(--far)') + kiln(640, 228, 104, 'var(--far)');
};

export const midStrip = () => {
  const r = rnd(21);
  let o = '';
  o += `<path d="${ridge(238, [[2, 5, 1], [5, 3, 0]], 300)}" fill="var(--mid)"/>`;
  o += golghar(150, 244, 1.18);
  o += kiln(470, 244, 140, 'var(--mid-b)');
  for (const x of [392, 560, 600, 1560, 1640, 1700]) o += tree(x, 246, 26 + r() * 14, 'var(--mid)', 'var(--mid-b)');
  o += `<path d="M700 236h800q-20 34-60 64h-690q-30-30-50-64z" fill="var(--river)"/><path d="M790 262h120M1010 254h90M1180 270h140M880 284h70M1090 288h110" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>`;
  o += bridge(690, 240, 9) + boat(850, 264) + boat(1250, 278);
  o += palm(640, 246, 92, 'var(--mid-b)', -8) + palm(1540, 246, 104, 'var(--mid-b)', 9) + palm(1580, 246, 80, 'var(--mid-b)', -6) + palm(80, 246, 96, 'var(--mid-b)', 7);
  return o;
};

export const nearStrip = () => {
  const r = rnd(99);
  let o = `<path d="${ridge(252, [[2, 4, 0], [9, 2, 1]], 300)}" fill="var(--near)"/>`;
  const trees = [40, 96, 330, 380, 455, 700, 762, 1010, 1210, 1262, 1330, 1580, 1660, 1735];
  for (const x of trees) o += tree(x, 262, 34 + r() * 26, 'var(--near)', 'var(--near-b)');
  o += palm(250, 262, 150, 'var(--near-b)', 12) + palm(900, 262, 168, 'var(--near-b)', -12) + palm(944, 262, 128, 'var(--near-b)', 10) + palm(1480, 262, 156, 'var(--near-b)', 9);
  o += hut(150, 266, 1.1) + hut(560, 267, 1.2) + hut(640, 266, 0.95) + hut(1090, 267, 1.15) + hut(1410, 266, 1);
  o += `<path d="M822 267q2-30 22-34q20 4 22 34z" fill="var(--hut)"/><path d="M843 233q22 4 23 34h-14q0-24-9-34z" fill="#0002"/>`;
  return o;
};

export const fieldStrip = () => {
  let o = `<path d="M0 0h${W}v120H0z" fill="var(--field)"/>`;
  // plots of paddy, drawn as slanted blocks so the ground seems to turn as it passes
  for (let i = 0; i < 9; i++) {
    const x = i * 200;
    o += `<path d="M${x + 10} 0h110l-52 120H${x - 98}z" fill="var(--field-b)"/>`;
    if (i % 3 === 1) o += `<path d="M${x + 130} 8h52l-34 62h-52z" fill="var(--river)" opacity=".85"/><path d="M${x + 122} 40h30" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>`;
  }
  let g = '';
  for (let x = 8; x < W; x += 26) g += `M${x} 22l-3-12M${x} 22l1-14M${x} 22l5-11M${x + 12} 58l-4-15M${x + 12} 58l1-18M${x + 12} 58l6-14`;
  return o + `<path d="${g}" stroke="var(--near)" stroke-width="2.6" stroke-linecap="round" opacity=".75"/><path d="M${W - 98} 0h0l-0 0z"/>`;
};

/** Overhead masts and kilometre stones. */
export const mastStrip = () => {
  let o = '';
  for (let i = 0; i < 4; i++) {
    const x = 200 + i * 450;
    o += `<path d="M${x} 300V24h9v276zM${x + 4} 44h92v5h-92zM${x + 4} 78l84-32 2 4-84 32zM${x + 88} 48v30h4V48z" fill="var(--bed)"/>`;
  }
  return o;
};

const wheel = (x: number) =>
  `<g transform="translate(${x} 92)"><g class="wheel"><circle r="11.5" fill="#23262f"/><circle r="8" fill="#8d95a8"/><path d="M-8 0H8M0-8V8" stroke="#23262f" stroke-width="2.4"/><circle r="2.6" fill="#23262f"/></g></g>`;
const bogie = (x: number) => `<path d="M${x - 34} 82h68l-6 9h-56z" fill="#23262f"/>` + wheel(x - 19) + wheel(x + 19);

const coachSvg = (x: number, code: string) => {
  let win = '';
  for (let i = 0; i < 7; i++) win += `<rect x="${x + 62 + i * 46}" y="28" width="35" height="24" rx="6" fill="var(--pane)"/><path d="M${x + 68 + i * 46} 47l11-16h7l-11 16z" fill="#fff" opacity=".18"/>`;
  return `<g>${bogie(x + 78)}${bogie(x + 362)}<path d="M${x + 4} 14q0-8 8-8h416q8 0 8 8v70H${x + 4}z" fill="var(--body-a)"/><path d="M${x + 4} 62h432v22H${x + 4}z" fill="#1b3fa0"/><path d="M${x + 4} 57h432v5H${x + 4}z" fill="#ffc629"/><path d="M${x + 4} 6h432v6H${x + 4}z" fill="var(--body-b)" opacity=".8"/>${win}<path d="M${x + 18} 24h28v58h-28zM${x + 394} 24h28v58h-28z" fill="none" stroke="#1b3fa0" stroke-width="2.4"/><path d="M${x + 24} 30h16v18h-16zM${x + 400} 30h16v18h-16z" fill="var(--pane)"/><text x="${x + 220}" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" letter-spacing="1">${code}</text><path d="M${x + 436} 22h8v56h-8z" fill="#23262f"/></g>`;
};

/** Front of the train, pointing right. */
const engine = (x: number) =>
  `<g>${bogie(x + 78)}${bogie(x + 318)}<path d="M${x + 4} 14q0-8 8-8h292C${x + 372} 8 ${x + 420} 44 ${x + 440} 70q8 14-12 14H${x + 4}z" fill="var(--body-a)"/>` +
  `<path d="M${x + 4} 62h426q7 5 9 8q8 14-11 14H${x + 4}z" fill="#1b3fa0"/><path d="M${x + 4} 57h419l6 5H${x + 4}z" fill="#ffc629"/><path d="M${x + 4} 6h300q26 1 46 8l-6 1q-20-3-44-3H${x + 4}z" fill="var(--body-b)" opacity=".8"/>` +
  `<path d="M${x + 334} 18q40 12 68 36h-58q-10 0-14-10z" fill="#15192b"/><path d="M${x + 346} 24q26 9 42 22l-12 0q-16-13-32-18z" fill="#fff" opacity=".25"/>` +
  `<rect x="${x + 290}" y="24" width="28" height="24" rx="6" fill="var(--pane)"/><path d="M${x + 18} 24h28v58h-28z" fill="none" stroke="#1b3fa0" stroke-width="2.4"/><path d="M${x + 24} 30h16v18h-16z" fill="var(--pane)"/>` +
  [62, 108, 154, 200, 246].map((d) => `<rect x="${x + d}" y="28" width="35" height="24" rx="6" fill="var(--pane)"/>`).join('') +
  `<ellipse cx="${x + 424}" cy="68" rx="8" ry="4.6" fill="#fff6cf" transform="rotate(38 ${x + 424} 68)"/><text x="${x + 220}" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" letter-spacing="1">ANKIT EXPRESS</text>` +
  `<path d="M${x + 150} 6l16-16-16-12M${x + 138} -23h40" stroke="#23262f" stroke-width="3" fill="none"/></g>`;

export const trainSvg = () => coachSvg(0, 'DEPLOYMENT') + coachSvg(444, 'DATABASES') + coachSvg(888, 'BACKEND') + coachSvg(1332, 'GENERATIVE AI') + engine(1776);
