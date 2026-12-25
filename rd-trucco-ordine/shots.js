// Shots shared by the wolf videos (world coords 1080x1920): the smart one opens Buddy with a friend code, pays a ≥10 € purchase
// with the Buddy card, "E sai cosa succede dopo?" finger pose, friends lighting up. Also paper documents (bill, fine) and car.
import { clamp, lerp, back, X } from './kit.js';
import { figure, phone, codeScreen, buddyHeader, pos, cardShape, rr, ease, INK } from './flat.js';
export const CODE = 'B2601M2FCQ7OBC';
export function furbaPhone(t, tApr, tCod) { const ch = 1 - ease(clamp((t - tApr + .2) / .4)), pt = ease(clamp((t - tApr + .2) / .35)), ph = ease(clamp((t - tApr + .3) / .45));
  if (ph > 0) phone(lerp(1300, 830, ph), 1000 + Math.sin(t * 1.4) * 6, .78, (w, h) => codeScreen(w, h, t, tCod, CODE), -.04);
  figure('wolf', 400, 1800, .95, { t, armR: pt > 0 ? [lerp(-5, 82, pt), lerp(195, 4, pt), pt > .5 ? 'point' : 'fist'] : [-5, 195, 'fist'], armL: [10, -100 * ch, 'open'], face: {}, tilt: lerp(-6, 0, pt) }); }
export function payShot(t, tReach, tOk, label = 'ACQUISTO') { const ok = t > tOk; pos(850, 980, 1, ok ? 'ok' : 'wait', '10,00 €', label); X.fillStyle = '#2a2a2e'; X.fillRect(842, 1210, 16, 600);
  const reach = ease(clamp((t - tReach) / .45)) * (1 - ease(clamp((t - tOk - .1) / .3)));
  figure('wolf', 360, 1800, .95, { t, armR: [lerp(8, 76, reach), lerp(6, 4, reach), 'fist'], armL: [8, 6, 'open'], face: ok ? { grin: 1 } : {}, hold: reach > .05 ? () => { X.rotate(-1.4); X.translate(0, 70); cardShape('buddy', .8); } : null });
  if (ok) { const r = clamp((t - tOk) / .6); X.strokeStyle = `rgba(34,180,98,${1 - r})`; X.lineWidth = 10; X.beginPath(); X.arc(850, 880, 120 + r * 160, 0, 7); X.stroke(); } }
export function saiShot(t, tWide) { figure('wolf', 540, 1800, .95, { t, armR: [28, 148, 'point'], armL: [8, 6, 'open'], face: t > tWide ? { wide: 1 } : {}, tilt: -3 }); }
export function invite(w, h) { buddyHeader(w, 'La banca ???'); X.fillStyle = '#1d1d24'; X.font = "36px 'Lilita One'"; X.textAlign = 'left'; X.fillText('Invita amici', 30, 210); X.font = "22px 'Lilita One'"; X.fillStyle = '#6a6a78'; X.fillText('Il tuo codice', 30, 280); X.fillStyle = '#1d1d24'; X.font = "700 28px 'JB Mono'"; X.fillText(CODE, 34, 330);
  X.fillStyle = '#16a34a'; X.beginPath(); X.roundRect(30, 390, w - 60, 80, 40); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.font = "34px 'Lilita One'"; X.fillText('CONDIVIDI', w / 2, 432); }
export function friends(t, FT, n, spots) { spots.forEach(([x, y], k) => { if (k >= n) return; const lit = t > FT(k), j = back(clamp((t - FT(k)) / .35), 2);
  if (lit) { X.strokeStyle = '#f4c518'; X.lineWidth = 12; X.beginPath(); X.ellipse(x, y + 10, 130 * j, 30 * j, 0, 0, 7); X.stroke(); } figure('gray', x, y, .7, { t, armR: lit ? [lerp(8, 160, j), 10, 'open'] : [8, 6, 'open'], armL: [8, 6, 'open'] });
  if (lit) { X.save(); X.translate(x, y - 1050); X.scale(j, j); rr(-90, -40, 180, 80, 40, '#22b462', 5); X.fillStyle = '#fff'; X.font = "44px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('+50 €', 0, 3); X.restore(); } }); }
export function stamp(s, x, y, a, col, rot = -.12, px = 110) { if (a <= 0) return; const k = lerp(2.2, 1, ease(clamp(a))); X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k); X.globalAlpha = clamp(a * 2); X.font = `${px}px 'Anton'`; X.textAlign = 'center'; X.textBaseline = 'middle';
  const w = X.measureText(s).width + 70; X.strokeStyle = col; X.lineWidth = 12; X.beginPath(); X.roundRect(-w / 2, -px * .7, w, px * 1.4, 18); X.stroke(); X.fillStyle = col; X.fillText(s, 0, 6); X.restore(); }
export function paper(x, y, s, rot, title, rows, total, foot) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.fillStyle = 'rgba(0,0,0,.25)'; X.fillRect(-300, -400, 620, 830); rr(-310, -410, 620, 820, 10, '#fbfbf6', 6);
  X.fillStyle = '#1d1d24'; X.textAlign = 'left'; X.textBaseline = 'middle'; X.font = "64px 'Anton'"; X.fillText(title, -260, -320); X.fillStyle = '#c9c9d2'; X.fillRect(-260, -270, 520, 6);
  rows.forEach(([a, b], k) => { X.fillStyle = '#55556a'; X.font = "30px 'Lilita One'"; X.fillText(a, -260, -200 + k * 64); X.textAlign = 'right'; X.fillStyle = '#1d1d24'; X.fillText(b, 260, -200 + k * 64); X.textAlign = 'left'; });
  X.fillStyle = '#f3e3e3'; X.fillRect(-270, 120, 540, 120); X.fillStyle = '#c4121c'; X.font = "40px 'Anton'"; X.fillText('TOTALE', -240, 180); X.textAlign = 'right'; X.font = "76px 'Anton'"; X.fillText(total, 250, 180);
  X.textAlign = 'center'; X.fillStyle = '#55556a'; X.font = "28px 'Lilita One'"; X.fillText(foot, 0, 320); X.restore(); }
export function car(x, y, s, col = '#c8312b') { X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); X.moveTo(-430, -60); X.lineTo(-420, -170); X.quadraticCurveTo(-400, -200, -330, -205); X.lineTo(-200, -210); X.lineTo(-120, -330); X.quadraticCurveTo(-100, -350, -60, -350); X.lineTo(170, -350); X.quadraticCurveTo(220, -350, 250, -310); X.lineTo(330, -210); X.quadraticCurveTo(430, -200, 440, -150); X.lineTo(445, -60); X.closePath();
  X.fillStyle = col; X.fill(); X.lineWidth = 7; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
  X.beginPath(); X.moveTo(-180, -215); X.lineTo(-110, -320); X.lineTo(20, -320); X.lineTo(20, -215); X.closePath(); X.fillStyle = '#9fc4e0'; X.fill(); X.stroke(); X.beginPath(); X.moveTo(45, -215); X.lineTo(45, -320); X.lineTo(170, -320); X.quadraticCurveTo(200, -320, 220, -300); X.lineTo(290, -215); X.closePath(); X.fill(); X.stroke();
  [-260, 270].forEach(wx => { X.beginPath(); X.arc(wx, -50, 78, 0, 7); X.fillStyle = '#1a1a1e'; X.fill(); X.stroke(); X.beginPath(); X.arc(wx, -50, 36, 0, 7); X.fillStyle = '#b8bcc4'; X.fill(); X.stroke(); });
  X.fillStyle = '#ffe9a0'; X.beginPath(); X.ellipse(420, -150, 18, 26, 0, 0, 7); X.fill(); X.stroke(); X.restore(); }
