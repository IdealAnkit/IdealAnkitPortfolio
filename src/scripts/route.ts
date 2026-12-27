// Draws the route between the stops and moves the small train along it while you scroll.
const map = document.querySelector<HTMLElement>('.route .map')!;
const svg = map.querySelector<SVGSVGElement>('.track')!;
const [base, done] = [...svg.querySelectorAll<SVGPathElement>('path')];
const car = map.querySelector<SVGGElement>('.car')!;
const dots = [...map.querySelectorAll<HTMLElement>('.dot')];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let len = 0;
let table: number[] = []; // y position for each step along the path
const N = 400;

const build = () => {
  const o = map.getBoundingClientRect();
  const pts = dots.map((d) => { const r = d.getBoundingClientRect(); return [r.left - o.left + r.width / 2, r.top - o.top + r.height / 2]; });
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    if (Math.abs(x1 - x0) < 4) { d += `L${x1} ${y1}`; continue; }
    const r = 26, my = y1 - 50, s = Math.sign(x1 - x0);
    d += `L${x0} ${my - r}Q${x0} ${my} ${x0 + s * r} ${my}L${x1 - s * r} ${my}Q${x1} ${my} ${x1} ${my + r}L${x1} ${y1}`;
  }
  base.setAttribute('d', d);
  done.setAttribute('d', d);
  len = base.getTotalLength();
  done.style.strokeDasharray = String(len);
  // The path sometimes runs level, so keep a running maximum of y to look up progress.
  table = Array.from({ length: N + 1 }, (_, i) => base.getPointAtLength((len * i) / N).y + i * 0.02);
  move();
};
let shown = 0, frame = 0;
const goal = () => {
  if (calm.matches) return 1;
  const y = innerHeight * 0.62 - map.getBoundingClientRect().top;
  let i = table.findIndex((v) => v > y);
  if (i < 0) i = N;
  return i / N;
};
const paint = () => {
  done.style.strokeDashoffset = String(len * (1 - shown));
  const at = len * shown;
  const a = base.getPointAtLength(at), b = base.getPointAtLength(Math.min(len, at + 6)), c = base.getPointAtLength(Math.max(0, at - 6));
  const deg = (Math.atan2(b.y - c.y, b.x - c.x) * 180) / Math.PI - 90;
  car.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${deg})`);
};
const move = () => {
  frame = 0;
  const g = goal();
  shown += (g - shown) * 0.12;
  if (Math.abs(g - shown) < 0.0008) shown = g;
  paint();
  if (shown !== g) frame = requestAnimationFrame(move);
};
const wake = () => { if (!frame) frame = requestAnimationFrame(move); };
build();
document.fonts?.ready.then(build);
new ResizeObserver(build).observe(map);
addEventListener('scroll', wake, { passive: true });
