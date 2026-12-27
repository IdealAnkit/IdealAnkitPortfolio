// Contact form. The ticket copies what you type; the form posts to a Google Sheet through Apps Script.
const form = document.getElementById('ticket-form') as HTMLFormElement;
const $ = (id: string) => document.getElementById(id)!;
const state = $('f-state');
const ticket = $('ticket');
const f = (n: string) => form.elements.namedItem(n) as HTMLInputElement;

const hash = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const draw = () => {
  $('t-from').textContent = f('name').value.trim() || 'Your name';
  $('t-topic').textContent = f('subject').value;
  $('t-msg').textContent = f('message').value.trim() || 'Your message will appear here.';
  let h = hash(f('name').value + f('email').value + f('message').value);
  const digits = String(h).padStart(10, '0').slice(0, 10);
  $('t-pnr').textContent = `PNR ${digits.slice(0, 3)} ${digits.slice(3)}`;
  let y = 0, css: string[] = [];
  while (y < 100) { h = Math.imul(h ^ (h >>> 13), 1540483477) >>> 0; const a = 1 + (h % 3), b = 1 + ((h >> 4) % 2); css.push(`#15130c ${y}% ${y + a}%`, `transparent ${y + a}% ${y + a + b}%`); y += a + b; }
  $('t-bars').style.background = `linear-gradient(${css.join(',')})`;
};
$('t-date').textContent = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date());
form.addEventListener('input', () => { ticket.classList.remove('sent'); state.textContent = ''; draw(); });
draw();

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (f('website').value) return; // filled in only by spam robots
  const button = form.querySelector('button')!;
  button.disabled = true;
  state.textContent = 'Sending your ticket…';
  const body = new FormData();
  body.append('date', new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }));
  for (const n of ['name', 'email', 'subject', 'message']) body.append(n, f(n).value.trim());
  try {
    await fetch(form.dataset.url!, { method: 'POST', mode: 'no-cors', body });
    draw();
    ticket.classList.add('sent');
    state.textContent = 'Your ticket is on its way. If you do not hear back in two days, please email or use WhatsApp.';
    form.reset();
  } catch {
    state.textContent = 'The ticket could not be sent. Please check your connection, or email mrankitkumar1530@gmail.com.';
  } finally {
    button.disabled = false;
  }
});
