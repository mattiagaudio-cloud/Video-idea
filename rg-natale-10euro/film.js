// Trucco: dopo i regali di Natale restano 10 € → 50 € — wolf, 20 s, 50 € in the first line, code on screen, comment CTA. The bank is never named.
import { clamp, lerp, back, X, A, tag, GREEN, RED } from './kit.js';
import { ease, rr, INK, coinRain2, walletShape } from './flat.js';
import { stamp } from './shots.js';
import { run } from './trucco.js';
import { wolf, sparkles, rays } from './fx.js';
const h = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function sky(a, b) { const g = X.createLinearGradient(0, -200, 0, 1800); g.addColorStop(0, a); g.addColorStop(1, b); X.fillStyle = g; X.fillRect(-900, -900, 2900, 3600); }
function floor(c, y = 1800) { X.fillStyle = c; X.fillRect(-900, y, 2900, 900); X.fillStyle = 'rgba(0,0,0,.15)'; X.fillRect(-900, y, 2900, 16); }
function mathCard(t, t0, rows, res, resCol = '#16a34a') { const a = clamp((t - t0) / .35); if (a <= 0) return; const k = back(a, 1.8); X.save(); X.translate(700, 900); X.rotate(.03); X.scale(k, k);
  rr(-300, -230, 600, 460, 36, '#ffffff', 7); X.textBaseline = 'middle'; rows.forEach(([l, v, c], i) => { if (t < t0 + .15 + i * .35) return; X.textAlign = 'left'; X.fillStyle = '#5a5a66'; X.font = "46px 'Lilita One'"; X.fillText(l, -250, -140 + i * 100); X.textAlign = 'right'; X.fillStyle = c; X.font = "60px 'Anton'"; X.fillText(v, 250, -140 + i * 100); });
  if (t > t0 + .15 + rows.length * .35) { X.strokeStyle = INK; X.lineWidth = 6; X.beginPath(); X.moveTo(-250, -140 + rows.length * 100 - 50); X.lineTo(250, -140 + rows.length * 100 - 50); X.stroke(); X.textAlign = 'center'; X.fillStyle = resCol; X.font = "84px 'Anton'"; X.fillText(res, 0, -140 + rows.length * 100 + 20); }
  X.restore(); }
function payoffWolf(t, T, L) { const t0 = L[3].t0; wolf(240, 1800, .9, { t, armR: [150, 20, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1, shades: t > t0 + .6 }, hop: .3 * Math.abs(Math.sin(t * 6)) * clamp((t - t0) / .3) }); rays(700, 900, .35, t, '255,220,120'); sparkles(t, t0 + .3, 700, 900, 340, 300, 8, .8, 5); }

function gift(x, y, w, hh, c, rb) { rr(x - w / 2, y - hh, w, hh, 10, c, 6); X.fillStyle = rb; X.fillRect(x - 12, y - hh, 24, hh); X.fillRect(x - w / 2, y - hh / 2 - 12, w, 24); X.strokeStyle = rb; X.lineWidth = 10; X.beginPath(); X.ellipse(x - 26, y - hh - 16, 26, 16, -.4, 0, 7); X.ellipse(x + 26, y - hh - 16, 26, 16, .4, 0, 7); X.stroke(); }
function tree(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s, s); rr(-30, -120, 60, 120, 6, '#6b4226', 5); [[0, 300, 260], [-140, 230, 210], [-260, 170, 160]].forEach(([dy, w, hh], k) => { X.fillStyle = ['#1f7a3e', '#228b45', '#26994c'][k]; X.beginPath(); X.moveTo(-w, -120 + dy - 240 - k * 60); X.lineTo(w, -120 + dy - 240 - k * 60); X.lineTo(0, -120 + dy - 240 - k * 60 - hh * 1.6); X.closePath(); X.fill(); X.lineWidth = 6; X.strokeStyle = '#123'; X.stroke(); });
  for (let k = 0; k < 22; k++) { const u = h(k), v = h(k + 9), yy = -200 - v * 700, w = (1 - (-yy - 200) / 800) * 260, xx = (u - .5) * 2 * w; const on = Math.sin(t * 5 + k * 1.7) > 0; X.fillStyle = on ? ['#ffd23a', '#ff4d6d', '#5cc8ff', '#fff'][k % 4] : 'rgba(255,255,255,.25)'; X.beginPath(); X.arc(xx, yy, 13, 0, 7); X.fill(); }
  X.fillStyle = '#ffd23a'; X.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 26 : 60, an = -Math.PI / 2 + k * Math.PI / 5; X.lineTo(Math.cos(an) * r, -1050 + Math.sin(an) * r); } X.closePath(); X.fill(); X.restore(); }
function room(t) { const g = X.createLinearGradient(0, -200, 0, 1800); g.addColorStop(0, '#1b2350'); g.addColorStop(1, '#3a2a5e'); X.fillStyle = g; X.fillRect(-900, -900, 2900, 3600);
  rr(80, 300, 380, 460, 14, '#0b1030', 10); X.strokeStyle = '#e9e2d0'; X.lineWidth = 10; X.beginPath(); X.moveTo(270, 300); X.lineTo(270, 760); X.moveTo(80, 530); X.lineTo(460, 530); X.stroke();
  X.fillStyle = '#fff'; for (let k = 0; k < 26; k++) { const x = 90 + h(k) * 360, y = 310 + ((h(k + 4) * 450 + t * 60 * (.5 + h(k))) % 450); X.beginPath(); X.arc(x, y, 4 + h(k) * 3, 0, 7); X.fill(); }
  X.strokeStyle = '#2f8a4a'; X.lineWidth = 14; X.beginPath(); for (let x = -100; x < 1200; x += 20) X.lineTo(x, 200 + Math.sin(x / 60) * 14); X.stroke(); for (let k = 0; k < 14; k++) { X.fillStyle = Math.sin(t * 4 + k) > 0 ? ['#ff4d6d', '#ffd23a', '#5cc8ff'][k % 3] : '#555'; X.beginPath(); X.arc(-60 + k * 90, 214 + Math.sin((-60 + k * 90) / 60) * 14, 12, 0, 7); X.fill(); }
  tree(860, 1800, .95, t); gift(700, 1800, 170, 140, '#e0232c', '#ffd23a'); gift(900, 1800, 150, 110, '#2f6fd6', '#fff'); gift(1040, 1800, 130, 170, '#16a34a', '#ff4d6d'); gift(790, 1690, 110, 90, '#8b2cf5', '#ffd23a');
  X.fillStyle = '#6e4a32'; X.fillRect(-900, 1800, 2900, 900); X.fillStyle = 'rgba(0,0,0,.2)'; X.fillRect(-900, 1800, 2900, 16); }
function purse(t, T) { const a = ease(clamp((t - .9) / .4)); if (a <= 0) return; X.save(); X.translate(640, 1080); X.rotate(-.05); X.scale(1.4 * back(a, 1.8), 1.4 * back(a, 1.8)); walletShape(1, clamp((t - 2.6) / .5)); X.restore(); }
run({
  KEY: /^(regali|Natale|dieci|salvato|benzina|spesa|streaming|abbonamento|ordine|online|palestra|treno|feste|cinquanta|banca|codice|amico|carta|guadagnare|pagata|pagato|pagati|tasca|quaranta|venti|trenta|mesi|ritorno|altri|INFO|commenti)$/i,
  label: 'DOPO I REGALI DI NATALE…', labelCol: '#c4122f', row: 'Acquisto', total: '10,00 €',
  ctx: t => room(t), obj: (t, s) => purse(t),
  payoff: (t, { T, L }) => { payoffWolf(t, T, L); mathCard(t, L[3].t0 + .1, [['Ultimi 10 €', '-10 €', '#e0232c'], ['Codice amico', '+50 €', '#16a34a']], '+40 €'); },
});
