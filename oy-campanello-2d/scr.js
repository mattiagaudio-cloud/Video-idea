// Phone screens for the 3:30 doorbell story, drawn into any 2D context g at 360x740 (scaled by the caller):
// lock screen with the doorbell notification, live doorbell feed of an empty landing, event history with "Persona rilevata · Cucina",
// and the note found on the kitchen table. Shared by the 2D and the three.js versions.
const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const h1 = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const CODE = 'B2601M2FCQ7OBC';
function status(g, w) { g.fillStyle = '#fff'; g.font = "20px 'Lilita One'"; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('3:30', 30, 30); rr(g, w - 64, 22, 34, 16, 4, '#fff'); for (let k = 0; k < 4; k++) rr(g, w - 120 + k * 9, 34 - k * 4, 6, 6 + k * 4, 1, '#fff'); }
export function lockScr(g, w, h, t, tn) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a2d63'); gr.addColorStop(1, '#151027'); g.fillStyle = gr; g.fillRect(0, 0, w, h); status(g, w);
  g.fillStyle = '#e9e4ff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = "24px 'Lilita One'"; g.fillText('venerdì 18 dicembre', w / 2, 110); g.fillStyle = '#fff'; g.font = "120px 'Lilita One'"; g.fillText('3:30', w / 2, 205);
  if (t > tn) { const u = Math.min(1, (t - tn) / .3), y = 290 - (1 - u) * 40; g.globalAlpha *= u; rr(g, 16, y, w - 32, 112, 24, 'rgba(120,110,170,.38)');
    g.fillStyle = '#2f6fed'; g.beginPath(); g.arc(52, y + 36, 18, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.arc(52, y + 36, 8, 0, 7); g.stroke();
    g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = "22px 'Lilita One'"; g.fillText('CAMPANELLO', 82, y + 30); g.fillStyle = '#c9c3e6'; g.font = "17px 'Lilita One'"; g.textAlign = 'right'; g.fillText('ora', w - 34, y + 30);
    g.textAlign = 'left'; g.fillStyle = '#f2efff'; g.font = "20px 'Lilita One'"; g.fillText('Movimento rilevato alla', 34, y + 66); g.fillText('porta d\'ingresso.', 34, y + 92); g.globalAlpha = 1; } }
function appHdr(g, w, title) { g.fillStyle = '#121019'; g.fillRect(0, 0, w, 740); status(g, w); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = "30px 'Lilita One'"; g.fillText(title, w / 2, 90); g.font = "16px 'Lilita One'"; g.fillStyle = '#8c86a3'; g.fillText('Campanello · batteria 82%', w / 2, 120); g.font = "30px 'Lilita One'"; g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText('‹', 22, 90); }
// empty apartment landing seen by the doorbell (grayscale, flicker, noise)
export function feed(g, x, y, w, h, t, ghost = 0) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); const fl = .85 + .15 * (Math.sin(t * 37) > .92 ? -1 : 1) * (h1(Math.floor(t * 12)) > .8 ? 1 : 0);
  const cx = x + w / 2, cy = y + h * .48, bw = w * .34, bh = h * .44; g.fillStyle = `rgb(${46 * fl},${46 * fl},${50 * fl})`; g.fillRect(x, y, w, h);
  g.fillStyle = `rgb(${70 * fl},${70 * fl},${74 * fl})`; g.beginPath(); g.moveTo(x, y + h); g.lineTo(cx - bw / 2, cy + bh / 2); g.lineTo(cx + bw / 2, cy + bh / 2); g.lineTo(x + w, y + h); g.fill();
  g.fillStyle = `rgb(${92 * fl},${92 * fl},${96 * fl})`; g.fillRect(cx - bw / 2, cy - bh / 2, bw, bh); g.fillStyle = `rgb(${120 * fl},${120 * fl},${124 * fl})`; g.fillRect(cx - bw * .22, cy - bh * .36, bw * .44, bh * .86);
  g.strokeStyle = `rgba(30,30,34,.8)`; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy - bh * .36); g.lineTo(cx, cy + bh * .5); g.stroke(); g.strokeRect(cx - bw * .22, cy - bh * .36, bw * .44, bh * .86);
  g.strokeStyle = `rgba(150,150,154,${.7 * fl})`; g.lineWidth = 3; for (let k = 0; k < 7; k++) { const u = k / 6; g.beginPath(); g.moveTo(x + w * (.78 + u * .2), y + h * (.36 + u * .4)); g.lineTo(x + w * (.78 + u * .2), y + h * (.5 + u * .4)); g.stroke(); }
  g.beginPath(); g.moveTo(x + w * .78, y + h * .36); g.lineTo(x + w, y + h * .76); g.stroke();
  g.fillStyle = `rgba(200,200,190,${.5 * fl})`; g.beginPath(); g.ellipse(cx, y + h * .1, 22, 6, 0, 0, 7); g.fill();
  if (ghost > 0) { g.globalAlpha = ghost * .35; g.fillStyle = '#000'; g.beginPath(); g.ellipse(cx + bw * .1, cy - bh * .05, 18, 26, 0, 0, 7); g.fill(); g.fillRect(cx + bw * .1 - 24, cy + bh * .02, 48, 70); g.globalAlpha = 1; }
  for (let k = 0; k < 140; k++) { g.fillStyle = `rgba(255,255,255,${h1(k + Math.floor(t * 24) * 7) * .12})`; g.fillRect(x + h1(k * 3 + Math.floor(t * 24)) * w, y + h1(k * 7 + Math.floor(t * 24)) * h, 2, 2); }
  const vg = g.createRadialGradient(cx, cy, 20, cx, cy, w * .8); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.6)'); g.fillStyle = vg; g.fillRect(x, y, w, h); g.restore(); }
export function liveScr(g, w, h, t, ok = 1) { appHdr(g, w, 'Ingresso'); feed(g, 0, 150, w, 260, t);
  g.fillStyle = '#fff'; g.font = "700 15px 'JB Mono'"; g.textAlign = 'left'; g.fillText('18/12/2026 03:31:' + String(14 + Math.floor(t) % 40).padStart(2, '0'), 14, 172); rr(g, w - 64, 160, 50, 22, 6, '#e5484d'); g.fillStyle = '#fff'; g.font = "15px 'Lilita One'"; g.textAlign = 'center'; g.fillText('LIVE', w - 39, 172);
  rr(g, 16, 436, w - 32, 54, 14, '#1f1c2b'); g.fillStyle = ok ? '#30a46c' : '#e5484d'; g.beginPath(); g.arc(40, 463, 7, 0, 7); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'left'; g.font = "20px 'Lilita One'"; g.fillText(ok ? 'Nessun movimento' : 'Movimento rilevato', 56, 464);
  [['Parla', '#2a2737'], ['Sirena', '#2a2737'], ['Registra', '#2a2737']].forEach(([s, c], k) => { const x = 70 + k * 110; g.fillStyle = c; g.beginPath(); g.arc(x, 560, 32, 0, 7); g.fill(); g.fillStyle = k === 2 ? '#e5484d' : '#fff'; g.beginPath(); g.arc(x, 560, 7, 0, 7); g.fill(); g.fillStyle = '#8c86a3'; g.font = "15px 'Lilita One'"; g.textAlign = 'center'; g.fillText(s, x, 614); }); }
export function histScr(g, w, h, t, hl) { appHdr(g, w, 'Ingresso'); g.fillStyle = '#fff'; g.textAlign = 'left'; g.font = "22px 'Lilita One'"; g.fillText('Cronologia · Oggi', 18, 170);
  [['Movimento', '03:30 · Ingresso'], ['Persona rilevata', '03:28 · Cucina'], ['Movimento', '01:12 · Ingresso'], ['Movimento', '23:47 · Ingresso']].forEach(([a, b], k) => { const y = 196 + k * 92, red = k === 1 && hl > 0;
    rr(g, 12, y, w - 24, 80, 12, red ? `rgba(229,72,77,${.25 + .2 * Math.sin(t * 10)})` : '#1f1c2b'); if (red) { g.strokeStyle = '#e5484d'; g.lineWidth = 3; g.beginPath(); g.roundRect(12, y, w - 24, 80, 12); g.stroke(); }
    feed(g, 22, y + 10, 84, 60, t * .2 + k, k === 1 ? 1 : 0); g.fillStyle = red ? '#ff6b6b' : '#fff'; g.font = "21px 'Lilita One'"; g.textAlign = 'left'; g.fillText(a, 120, y + 32); g.fillStyle = red ? '#ffb3b3' : '#8c86a3'; g.font = "16px 'Lilita One'"; g.fillText(b, 120, y + 58);
    g.fillStyle = '#6a6480'; g.textAlign = 'right'; g.fillText('›', w - 26, y + 44); }); }
// the note on the kitchen table; ts = [t of each line]; slip in 0..1 reveals the last line
export function noteDraw(g, w, h, t, ts, last) { g.fillStyle = '#efe8d6'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(80,110,170,.25)'; g.lineWidth = 2; for (let y = 90; y < h; y += 46) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.strokeStyle = 'rgba(200,60,60,.35)'; g.beginPath(); g.moveTo(46, 0); g.lineTo(46, h); g.stroke();
  const L = ['Apri un conto Buddy', 'con un codice amico.', 'Fai un acquisto', 'di almeno 10 €', 'con la carta Buddy.', '= 50 € di bonus.'];
  g.textAlign = 'left'; g.textBaseline = 'alphabetic'; L.forEach((s, k) => { if (t < ts[k]) return; g.globalAlpha = Math.min(1, (t - ts[k]) / .25); g.fillStyle = k === 5 ? '#b3121c' : '#1c1a24'; g.font = (k === 5 ? 40 : 34) + "px 'Lilita One'"; g.fillText(s, 60, 82 + k * 46 + (k === 5 ? 18 : 0)); g.globalAlpha = 1; });
  if (last > 0) { g.globalAlpha = Math.min(1, last); g.fillStyle = '#1c1a24'; g.font = "26px 'Lilita One'"; g.fillText('Il codice è già', 60, h - 78); g.fillText('sul tuo schermo.', 60, h - 44); g.globalAlpha = 1; } }
