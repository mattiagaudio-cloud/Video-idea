// Trucco della spesa: ordine online — wolf, 20 s, 50 € in the first line, code on screen, comment CTA. The bank is never named.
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

function box(x, y, s, t) { X.save(); X.translate(x, y + Math.sin(t * 3) * 8); X.scale(s, s); X.fillStyle = '#c8955a'; X.beginPath(); X.moveTo(-260, -420); X.lineTo(260, -420); X.lineTo(260, 0); X.lineTo(-260, 0); X.closePath(); X.fill(); X.lineWidth = 8; X.strokeStyle = INK; X.stroke();
  X.fillStyle = '#e0b37a'; X.beginPath(); X.moveTo(-260, -420); X.lineTo(-180, -500); X.lineTo(340, -500); X.lineTo(260, -420); X.closePath(); X.fill(); X.stroke(); X.fillStyle = '#d8c39a'; X.fillRect(-40, -420, 80, 420); X.strokeRect(-40, -420, 80, 420);
  rr(80, -330, 150, 100, 8, '#ffffff', 5); X.fillStyle = '#1d1d24'; for (let k = 0; k < 6; k++) X.fillRect(95 + k * 22, -315, 10, 60); X.restore(); }
function hall(t) { sky('#fff1e3', '#ffd9b5'); rr(-100, 500, 500, 1300, 0, '#8a5a3a', 8); X.fillStyle = '#d9a066'; X.beginPath(); X.arc(320, 1150, 20, 0, 7); X.fill(); floor('#b98a60'); }

run({
  KEY: /^(benzina|spesa|streaming|abbonamento|ordine|online|palestra|treno|feste|cinquanta|banca|codice|amico|carta|guadagnare|pagata|pagato|pagati|tasca|quaranta|venti|trenta|mesi|ritorno|altri|INFO|commenti)$/i,
  label: 'ORDINE ONLINE', labelCol: '#ff7a2f', row: 'Ordine online', total: '20,00 €',
  ctx: t => hall(t), obj: (t, s) => box(760, 1800, 1, t),
  payoff: (t, { T, L }) => { payoffWolf(t, T, L); mathCard(t, L[3].t0 + .1, [['Ordine', '-20 €', '#e0232c'], ['Codice amico', '+50 €', '#16a34a']], '+30 €'); },
});
