// Trucco della spesa: benzina — wolf, 20 s, 50 € in the first line, code on screen, comment CTA. The bank is never named.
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

function pump(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s, s); rr(-150, -620, 300, 620, 30, '#d92b2b', 8); rr(-110, -560, 220, 180, 16, '#101418', 6); X.fillStyle = '#ffd23a'; X.font = "92px 'JB Mono'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText((Math.min(10, t * 4)).toFixed(2), 0, -470);
  rr(-90, -330, 180, 70, 14, '#ffffff', 6); X.fillStyle = '#1d1d24'; X.font = "40px 'Lilita One'"; X.fillText('SELF 1,85', 0, -295); X.strokeStyle = '#1d1d24'; X.lineWidth = 18; X.beginPath(); X.moveTo(150, -360); X.quadraticCurveTo(260, -300, 230, -120); X.stroke(); rr(200, -150, 70, 120, 14, '#1d1d24', 0); X.restore(); }
function station(t) { sky('#4aa3df', '#bfe3f7'); X.fillStyle = '#e9e9ee'; X.fillRect(-900, 280, 2900, 120); X.fillStyle = '#d92b2b'; X.fillRect(-900, 380, 2900, 40); X.fillStyle = '#8a8f99'; [80, 1000].forEach(x => X.fillRect(x - 25, 420, 50, 1400)); floor('#6d717a'); }

run({
  KEY: /^(benzina|spesa|streaming|abbonamento|ordine|online|palestra|treno|feste|cinquanta|banca|codice|amico|carta|guadagnare|pagata|pagato|pagati|tasca|quaranta|venti|trenta|mesi|ritorno|altri|INFO|commenti)$/i,
  label: 'BENZINA', labelCol: '#d92b2b', row: 'Benzina', total: '10,00 €',
  ctx: t => station(t), obj: (t, s) => pump(800, 1800, 1.35, t),
  payoff: (t, { T, L }) => { payoffWolf(t, T, L); mathCard(t, L[3].t0 + .1, [['Benzina', '-10 €', '#e0232c'], ['Codice amico', '+50 €', '#16a34a']], '+40 €'); },
});
