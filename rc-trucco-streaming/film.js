// Trucco della spesa: streaming — wolf, 20 s, 50 € in the first line, code on screen, comment CTA. The bank is never named.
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

function tv(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s, s); rr(-330, -520, 660, 400, 26, '#101014', 10); const g = X.createLinearGradient(0, -500, 0, -140); g.addColorStop(0, '#2b1055'); g.addColorStop(1, '#7b2ff7'); rr(-300, -490, 600, 340, 14, g, 0);
  X.fillStyle = '#fff'; X.beginPath(); X.moveTo(-40, -380); X.lineTo(60, -320); X.lineTo(-40, -260); X.closePath(); X.fill(); X.fillStyle = 'rgba(255,255,255,.3)'; X.fillRect(-260, -190, 520, 10); X.fillStyle = '#fe2c55'; X.fillRect(-260, -190, 200 + (t * 40) % 300, 10);
  rr(-30, -120, 60, 80, 0, '#101014', 0); rr(-160, -50, 320, 30, 12, '#101014', 0); X.restore(); }
function room(t) { sky('#1d1636', '#3a2a5e'); rr(-200, 1320, 1480, 120, 30, '#5b3fa0', 6); rr(-200, 1440, 1480, 380, 40, '#4a3388', 6); X.fillStyle = 'rgba(160,110,255,.18)'; X.beginPath(); X.arc(760, 1100, 500, 0, 7); X.fill(); floor('#2a2046'); }

run({
  KEY: /^(benzina|spesa|streaming|abbonamento|ordine|online|palestra|treno|feste|cinquanta|banca|codice|amico|carta|guadagnare|pagata|pagato|pagati|tasca|quaranta|venti|trenta|mesi|ritorno|altri|INFO|commenti)$/i,
  label: 'STREAMING', labelCol: '#8b2cf5', row: 'Abbonamento', total: '13,99 €',
  ctx: t => room(t), obj: (t, s) => tv(760, 1320, 1, t),
  payoff: (t, { T, L }) => { payoffWolf(t, T, L); mathCard(t, L[3].t0 + .1, [['Abbonamento', '-13,99 €', '#e0232c'], ['Codice amico', '+50 €', '#16a34a']], '≈ 4 MESI PAGATI'); },
});
