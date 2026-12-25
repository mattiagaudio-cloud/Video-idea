// Trucco della spesa: torni a casa — wolf, 20 s, 50 € in the first line, code on screen, comment CTA. The bank is never named.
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

function train(x, y, s, t) { X.save(); X.translate(x + lerp(500, 0, ease(clamp(t / 1.2))), y); X.scale(s, s); rr(-300, -760, 600, 700, 120, '#e0232c', 9); rr(-240, -660, 480, 240, 40, '#bfe3f7', 7); rr(-300, -360, 600, 60, 0, '#ffffff', 0); X.fillStyle = '#ffd23a'; [-1, 1].forEach(d => { X.beginPath(); X.arc(d * 170, -200, 36, 0, 7); X.fill(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke(); }); rr(-320, -80, 640, 60, 20, '#3a3f4c', 0); X.restore(); }
function platform(t) { sky('#9fc8ea', '#e6f1fa'); rr(-100, 300, 560, 140, 16, '#1d3a6e', 6); X.fillStyle = '#fff'; X.font = "70px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('BINARIO 3', 180, 372); X.fillStyle = '#c7cdd4'; X.fillRect(-900, 1640, 2900, 30); floor('#8c939c'); }

run({
  KEY: /^(benzina|spesa|streaming|abbonamento|ordine|online|palestra|treno|feste|cinquanta|banca|codice|amico|carta|guadagnare|pagata|pagato|pagati|tasca|quaranta|venti|trenta|mesi|ritorno|altri|INFO|commenti)$/i,
  label: 'TRENO PER LE FESTE', labelCol: '#2f6fd6', row: 'Biglietto treno', total: '25,00 €',
  ctx: t => platform(t), obj: (t, s) => train(760, 1820, .85, t),
  payoff: (t, { T, L }) => { payoffWolf(t, T, L); mathCard(t, L[3].t0 + .1, [['Biglietto', '-25 €', '#e0232c'], ['Codice amico', '+50 €', '#16a34a']], 'ANCHE IL RITORNO'); },
});
