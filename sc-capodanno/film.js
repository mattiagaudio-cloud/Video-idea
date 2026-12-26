// Trucco: il cenone di Capodanno — wolf, 20 s, 50 € in the first line, code on screen, comment CTA. The bank is never named.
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

function table(t) { X.fillStyle = '#fff6e6'; X.fillRect(-900, 1500, 2900, 70); X.fillStyle = '#7a1630'; X.fillRect(-900, 1570, 2900, 600); X.strokeStyle = INK; X.lineWidth = 6; X.beginPath(); X.moveTo(-900, 1500); X.lineTo(2000, 1500); X.stroke();
  // plates + glasses + bottle
  [[620, 1540], [900, 1540]].forEach(([x, y]) => { X.fillStyle = '#ffffff'; X.beginPath(); X.ellipse(x, y, 120, 34, 0, 0, 7); X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke(); X.fillStyle = '#e8b44c'; X.beginPath(); X.ellipse(x, y - 8, 70, 18, 0, 0, 7); X.fill(); });
  rr(740, 1290, 60, 220, 18, '#1f5a2e', 6); rr(752, 1230, 36, 80, 10, '#d4a017', 5); X.fillStyle = '#f4efd0'; X.fillRect(746, 1380, 48, 60);
  [[560, 1500], [980, 1500]].forEach(([x, y]) => { X.fillStyle = 'rgba(255,255,255,.4)'; X.beginPath(); X.moveTo(x - 26, y - 150); X.lineTo(x + 26, y - 150); X.lineTo(x + 18, y - 60); X.lineTo(x - 18, y - 60); X.closePath(); X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke();
    X.fillStyle = 'rgba(255,215,90,.85)'; X.fillRect(x - 20, y - 130, 40, 60); X.beginPath(); X.moveTo(x, y - 60); X.lineTo(x, y - 10); X.stroke(); }); }
function fireworks(t) { for (let k = 0; k < 5; k++) { const p = ((t * .45 + h(k)) % 1), x = 120 + h(k + 3) * 840, y = 180 + h(k + 7) * 380, r = p * 190, col = ['#ffd23a', '#ff4d6d', '#5cc8ff', '#7cff8a', '#ffffff'][k];
  X.globalAlpha = 1 - p; X.strokeStyle = col; X.lineWidth = 7; for (let a = 0; a < 14; a++) { const an = a / 14 * 6.283; X.beginPath(); X.moveTo(x + Math.cos(an) * r * .4, y + Math.sin(an) * r * .4); X.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); X.stroke(); } } X.globalAlpha = 1; }
function night(t) { sky('#0b1030', '#3a1d5c'); X.fillStyle = '#fff'; for (let k = 0; k < 40; k++) { X.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * 2 + k)); X.beginPath(); X.arc(h(k) * 1080, h(k + 50) * 900, 2 + h(k + 9) * 3, 0, 7); X.fill(); } X.globalAlpha = 1; fireworks(t);
  rr(-100, 1000, 600, 160, 20, '#1b1440', 0); X.fillStyle = '#ffd23a'; X.font = "96px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('2027', 200, 1080); X.fillStyle = '#2a1f4a'; X.fillRect(-900, 1200, 2900, 400); table(t); }
run({
  KEY: /^(cenone|Capodanno|Buddy|UniCredit|fuochi|benzina|spesa|streaming|abbonamento|ordine|online|palestra|treno|feste|cinquanta|banca|codice|amico|carta|guadagnare|pagata|pagato|pagati|tasca|quaranta|venti|trenta|mesi|ritorno|altri|INFO|commenti)$/i,
  label: 'CENONE DI CAPODANNO', labelCol: '#8b2cf5', row: 'Cenone', total: '30,00 €', posLabel: 'CENONE',
  ctx: t => night(t), obj: (t, s) => {},
  payoff: (t, { T, L }) => { payoffWolf(t, T, L); mathCard(t, L[3].t0 + .1, [['Cenone', '-30 €', '#e0232c'], ['Codice amico', '+50 €', '#16a34a']], '+20 € 🎆'); },
});
