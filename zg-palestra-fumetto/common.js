// Shared beats for the mt-* videos: the Buddy phone (code, card, ≥10 €), the +80 € screen, a ticket with a "PAGATO DA BUDDY" stamp, paper planes, hearts.
import { clamp, lerp, seg, eo, back, TAU, X, W, H, CODE, A, wt, OUT, GREEN, RED, fillO, rr, txt, coin, bigPhone, tag } from './kit.js';
export function phoneHow(t, l, a) { const tc = wt(l, /codice/i), ta = wt(l, /acquisto/i), td = wt(l, /dieci/i);
  bigPhone(a, () => { txt('Codice amico', -60, -190, 36, '#8a7f9c'); fillO(() => X.roundRect(-180, -160, 360, 76, 16), '#fff', 4); X.font = "700 30px 'JB Mono'"; X.fillStyle = OUT; X.textAlign = 'center'; X.fillText(CODE.slice(0, Math.floor(clamp((t - tc) * 5) * CODE.length)), -12, -120);
    if (t > tc + 1) { fillO(() => X.arc(150, -122, 22, 0, TAU), GREEN, 0); txt('✓', 150, -120, 30, '#fff'); }
    if (t > ta - .2) { const k = back(A(t, ta - .2, .3), 2); X.save(); X.translate(0, 60); X.scale(k, k); X.rotate(-.08); fillO(() => X.roundRect(-150, -90, 300, 180, 20), '#4a6cf7', 5); rr(-112, -40, 56, 42, 8, '#ffd23a'); X.restore(); }
    if (t > td - .2) { const k = back(A(t, td - .2, .3), 2); X.save(); X.translate(0, 260); X.scale(k, k); fillO(() => X.roundRect(-180, -50, 360, 100, 20), '#e9fbef', 4); txt('Acquisto ≥ 10 €', -20, 4, 40, OUT); fillO(() => X.arc(140, 0, 24, 0, TAU), GREEN, 0); txt('✓', 140, 3, 32, '#fff'); X.restore(); } }); }
export function phoneBonus(t, t80, a) { bigPhone(a, () => { txt('Bonus di benvenuto', 0, -150, 40, '#8a7f9c'); const k = back(A(t, t80 - .1, .35), 2.4); X.save(); X.scale(k, k); txt('+80,00 €', 0, 0, 96, GREEN); X.restore(); if (t > t80) for (let j = 0; j < 7; j++) { const u = ((t - t80) * .8 + j / 7) % 1; coin(-150 + j * 50, 140 + u * 220, 22, t * 8 + j); } }); }
// a ticket: title, price; stamp (0..1) slams "PAGATO DA BUDDY" on it
export function ticket(x, y, s, a, title, sub, price, stamp, rot = -.06) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(rot);
  X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.roundRect(-322, -142, 660, 300, 26); X.fill();
  fillO(() => { X.moveTo(-330, -150); X.lineTo(330, -150); X.lineTo(330, -30); X.arc(330, 0, 30, -Math.PI / 2, Math.PI / 2, true); X.lineTo(330, 150); X.lineTo(-330, 150); X.lineTo(-330, 30); X.arc(-330, 0, 30, Math.PI / 2, -Math.PI / 2, true); X.closePath(); }, '#ffe9a8', 7);
  X.strokeStyle = '#d9b860'; X.setLineDash([12, 10]); X.lineWidth = 5; X.beginPath(); X.moveTo(150, -140); X.lineTo(150, 140); X.stroke(); X.setLineDash([]);
  txt(title, -90, -60, 58, OUT); txt(sub, -90, 10, 34, '#8a6a3a'); txt(price, 240, 0, 64, RED);
  if (stamp > 0) { const q = clamp(stamp), sc = lerp(2.4, 1, eo(q)); X.save(); X.translate(-40, 80); X.rotate(-.16); X.scale(sc, sc); X.globalAlpha = Math.min(1, q * 2); X.strokeStyle = GREEN; X.lineWidth = 9; X.beginPath(); X.roundRect(-250, -46, 500, 92, 16); X.stroke(); txt('PAGATO DA BUDDY', 0, 4, 54, GREEN); X.restore(); }
  X.restore(); }
// paper planes from (x0,y0) to each target x (at height y)
export function planes(t, t0, x0, y0, xs, y) { xs.forEach((x1, k) => { const u = seg(t, t0 + k * .3, t0 + k * .3 + .7); if (u <= 0 || u >= 1) return; X.save(); X.translate(lerp(x0, x1, u), lerp(y0, y, u) - Math.sin(u * Math.PI) * 180); X.rotate((x1 > x0 ? 1 : -1) * -.3); X.scale(x1 > x0 ? 1 : -1, 1); fillO(() => { X.moveTo(-30, 0); X.lineTo(30, -16); X.lineTo(-8, 18); X.closePath(); }, '#ffffff', 4); X.restore(); }); }
export function heart(x, y, r, col = '#ff5d8f') { X.save(); X.translate(x, y); X.scale(r / 30, r / 30); fillO(() => { X.moveTo(0, 26); X.bezierCurveTo(-40, -4, -26, -36, 0, -16); X.bezierCurveTo(26, -36, 40, -4, 0, 26); }, col, 4); X.restore(); }
export function coinsTo(t, t0, xs, y0, x1, y1) { xs.forEach((x, k) => { const v = seg(t, t0 + k * .25, t0 + k * .25 + .6); if (v > 0 && v < 1) coin(lerp(x, x1, v), lerp(y0, y1, v) - Math.sin(v * Math.PI) * 120, 24, t * 9); }); }
export function codeEnd(t, l, codeCard) { X.fillStyle = 'rgba(15,10,30,.4)'; X.fillRect(0, 0, W, H); codeCard(540, 760, 1, A(t, l.t0, .35), t, l.t0 + .1); tag('LINK IN BIO ↑', 540, 1000, A(t, wt(l, /link/i) - .1, .3), GREEN, 84); }
