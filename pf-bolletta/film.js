// "Il postino ti ha appena rovinato la settimana." — wolf 2D v2: the mailbox bursts open and the red BOLLETTA envelope smacks the
// screen; the bill zooms in with a rolling 120 € total and a SCADENZA VENERDÌ stamp; the normal one switches the heating off and freezes
// under a blanket (snow, BRRR); "La persona furba, invece" sparkle/bulb, Buddy, zoomed card payment, bonus; 50 € covers almost half
// the bill + friends; same bill, but his heating stays on (warm glow, shades) → code.
import { clamp, lerp, back, X, A, tag, GREEN, RED } from './kit.js';
import { figure, ease, rr, INK } from './flat.js';
import { friends, stamp, paper } from './shots.js';
import { run } from './tpl2.js';
import { wolf, burst, flash, sparkles, sweat, rays } from './fx.js';
function mailbox(x, y, s, open, env) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = '#2a2a2e'; X.fillRect(-14, 120, 28, 700); rr(-170, -150, 340, 280, 26, '#3f6a55', 7); rr(-120, -110, 240, 30, 10, '#1a1a1e', 5);
  if (env > 0) { X.save(); X.translate(0, -110 - env * 150); X.rotate(-.15 * env); envelope(); X.restore(); }
  X.save(); X.translate(-170, 130); X.rotate(-open * 1.3); rr(0, -280, 340, 280, 26, '#4c7d66', 7); X.fillStyle = '#e9e9ee'; X.font = "34px 'Lilita One'"; X.textAlign = 'center'; X.fillText('POSTA', 170, -140); X.restore(); X.restore(); }
function envelope() { rr(-150, -90, 300, 180, 8, '#f4f1e8', 6); X.strokeStyle = INK; X.lineWidth = 4; X.beginPath(); X.moveTo(-150, -90); X.lineTo(0, 10); X.lineTo(150, -90); X.stroke(); X.fillStyle = '#c4121c'; X.font = "40px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('BOLLETTA', 0, 50); }
function radiator(x, y, off, t = 0) { for (let k = 0; k < 6; k++) rr(x + k * 46, y - 300, 40, 300, 14, off ? '#c9d3e0' : '#f0d6c4', 5); X.fillStyle = '#2a2a2e'; X.fillRect(x - 10, y - 30, 290, 14); rr(x + 290, y - 120, 60, 60, 30, off ? '#c4121c' : '#22b462', 5); X.fillStyle = '#fff'; X.font = "22px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(off ? 'OFF' : 'ON', x + 320, y - 90);
  if (!off) { X.strokeStyle = 'rgba(255,140,60,.55)'; X.lineWidth = 8; for (let k = 0; k < 4; k++) { const u = (t * .8 + k * .25) % 1; X.globalAlpha = 1 - u; X.beginPath(); for (let j = 0; j <= 10; j++) { const yy = y - 320 - u * 260 - j * 14, xx = x + 40 + k * 70 + Math.sin(j * .8 + t * 4 + k) * 14; j ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.stroke(); } X.globalAlpha = 1; } }
function blanketGuy(t, x, y, shiver) { const j = Math.sin(t * 40) * 4 * shiver; figure('gray', x + j, y, .95, { t, sit: 1, armR: [30, -40, 'open'], armL: [30, -40, 'open'], tilt: j * .5 });
  X.save(); X.translate(x + j, y); X.beginPath(); X.moveTo(-260, 0); X.quadraticCurveTo(-300, -300, -160, -540); X.quadraticCurveTo(0, -620, 160, -540); X.quadraticCurveTo(300, -300, 260, 0); X.closePath(); X.fillStyle = '#5a6fa8'; X.fill(); X.lineWidth = 7; X.strokeStyle = INK; X.stroke();
  X.strokeStyle = 'rgba(255,255,255,.25)'; X.lineWidth = 10; for (let k = -2; k <= 2; k++) { X.beginPath(); X.moveTo(k * 90, -560 + Math.abs(k) * 30); X.lineTo(k * 110, 0); X.stroke(); } X.restore(); }
function snow(t, a, x0 = -100, w = 1300) { if (a <= 0) return; X.fillStyle = `rgba(255,255,255,${.85 * a})`; for (let k = 0; k < 60; k++) { const h = Math.sin(k * 12.9) * .5 + .5, h2 = Math.sin(k * 78.2) * .5 + .5; const x = x0 + (h * w + Math.sin(t + k) * 40) % w, y = (h2 * 2300 + t * (80 + h * 90)) % 2300 - 200; X.beginPath(); X.arc(x, y, 5 + h2 * 7, 0, 7); X.fill(); } }
function street(t) { const g = X.createLinearGradient(0, -400, 0, 2400); g.addColorStop(0, '#9fc3e8'); g.addColorStop(1, '#e6eef6'); X.fillStyle = g; X.fillRect(-800, -800, 2700, 3400);
  for (let k = 0; k < 4; k++) { const x = -300 + k * 420; rr(x, 300 - k % 2 * 120, 360, 1400, 10, ['#e9c9a8', '#d8b0a0', '#c7d0dc', '#e8dcb2'][k], 5); for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) rr(x + 50 + c * 160, 400 - k % 2 * 120 + r * 220, 100, 140, 8, '#bcd8ee', 4); }
  X.fillStyle = '#b9bcc4'; X.fillRect(-800, 1800, 2700, 800); X.fillStyle = '#d2d5db'; X.fillRect(-800, 1790, 2700, 30); }
function room(t, cold, warm = 0) { X.fillStyle = cold ? '#c8d2de' : '#f1dcc4'; X.fillRect(-800, -800, 2700, 3400); X.fillStyle = cold ? '#9aa6b6' : '#c99a6e'; X.fillRect(-800, 1800, 2700, 900);
  X.fillStyle = cold ? '#b5c0ce' : '#e6c9a8'; for (let x = -800; x < 1900; x += 90) X.fillRect(x, -800, 40, 2600);
  rr(620, 300, 420, 560, 12, '#3b4f72', 8); X.save(); X.beginPath(); X.rect(640, 320, 380, 520); X.clip(); X.fillStyle = '#26365a'; X.fillRect(640, 320, 380, 520); snow(t, 1, 640, 380); X.restore(); X.fillStyle = '#f4f4f4'; X.fillRect(822, 320, 16, 520); X.fillRect(640, 572, 380, 16);
  if (warm > 0) { const g = X.createRadialGradient(300, 1500, 100, 300, 1500, 1300); g.addColorStop(0, `rgba(255,150,60,${.35 * warm})`); g.addColorStop(1, 'rgba(255,150,60,0)'); X.fillStyle = g; X.fillRect(-800, -800, 2700, 3400); }
  if (cold) { X.fillStyle = 'rgba(120,170,255,.16)'; X.fillRect(-800, -800, 2700, 3400); } }
const billRows = n => [['Energia', '78,40 €'], ['Trasporto', '24,10 €'], ['Oneri', '17,50 €']].slice(0, n);
run({
  KEY: /^(postino|rovinato|settimana|bolletta|luce|centoventi|scadenza|venerdì|normale|spegne|riscaldamento|l'inverno|coperta|furba|Buddy|codice|amico|acquisto|dieci|carta|succede|cinquanta|bonus|mezza|acceso|link)$/i,
  W: { pos: [0, /postino/], rov: [0, /rovinato/], set: [0, /settimana/], bol: [1, /Bolletta/], cen: [1, /centoventi/], sca: [1, /Scadenza/], ven: [1, /venerdì/], spe: [2, /spegne/], inv: [2, /inverno/], cop: [2, /coperta/],
    mez: [5, /mezza/], ami: [5, /amico/], ste: [6, /Stessa/], acc: [6, /acceso/], ris: [6, /riscaldamento/] },
  row1: 'Acquisto', setup(c) { const { T } = c; c.FT = k => T.ami - .05 + k * .45; },
  shakes: ({ T }) => [[T.rov - .05, 28, .5], [T.ven - .05, 14], [T.spe, 8]],
  cams: {
    0: (t, { T }) => { const u = ease(clamp((t - T.rov + .1) / .35)); return [lerp(560, 540, u), lerp(1050, 950, u), lerp(1.0, 1.15, u)]; },
    1: (t, { T, C }) => [540, 1000, lerp(.95, 1.25, ease(clamp((t - C.c1) / 2.5))) * (t > T.ven - .05 ? 1.05 : 1)],
    2: (t, { C }) => [lerp(520, 460, ease(clamp((t - C.c2) / 3))), 1150, lerp(1.0, 1.1, ease(clamp((t - C.c2) / 3)))],
    5: (t, { T }) => t < T.ami - .3 ? [540, 1000, lerp(1.0, 1.15, ease(clamp((t - T.mez + .5) / 1.5)))] : [540, 1080, .8],
    6: (t, { C }) => [lerp(560, 460, ease(clamp((t - C.c6) / 2.5))), 1100, lerp(1.05, .95, ease(clamp((t - C.c6) / 2.5)))] },
  s0(t, { T }) { street(t); const op = ease(clamp((t - T.rov + .3) / .3)), env = ease(clamp((t - T.rov + .15) / .35)); mailbox(780, 1000, .95, op, env);
    const hit = t > T.rov - .05; wolf(250, 1800, .95, { t, armR: hit ? [150, 30, 'open'] : [60, 40, 'open'], armL: hit ? [140, 30, 'open'] : undefined, face: hit ? { shock: 1, wide: 1 } : {}, tilt: hit ? -8 : 0, lean: hit ? -4 : 0 });
    if (hit) { sweat(370, 760, t); burst(780, 560, (t - T.rov) / .25, 'NOOO!', '#ffd23a', '#e0232c', 240, -.1); flash(.5 * clamp(1 - (t - T.rov + .05) / .25), '255,40,40'); }
    if (t > T.set - .1) { const u = clamp((t - T.set + .1) / .3); X.save(); X.translate(760, 520); X.scale(lerp(.3, 1.3, back(u, 2)), lerp(.3, 1.3, back(u, 2))); X.rotate(.1 - u * .2); envelope(); X.restore(); } },
  s1(t, { T, C }) { street(t); X.fillStyle = 'rgba(20,20,30,.45)'; X.fillRect(-800, -800, 2700, 3400);
    const a = clamp((t - C.c1) / .35), n = t > T.cen - .1 ? Math.round(120 * clamp((t - T.cen + .1) / .5)) : 0; X.save(); X.translate(540, 980); X.scale(back(a, 1.8), back(a, 1.8));
    paper(0, 0, 1.25, -.03 + Math.sin(t * 6) * .006 * (t > T.ven ? 4 : 1), 'BOLLETTA LUCE', billRows(n ? 3 : 1), n ? n + ',00 €' : '??? €', 'Scadenza: VENERDÌ'); X.restore();
    if (t > T.ven - .05) { stamp('SCADENZA VENERDÌ', 540, 1560, A(t, T.ven - .05, .25), '#e0232c', -.1, 100); flash(.35 * clamp(1 - (t - T.ven) / .2), '255,40,40'); } },
  s2(t, { T, C }) { const off = t > T.spe; room(t, off); X.save(); X.translate(-80, 0); radiator(40, 1790, off); blanketGuy(t, 700, 1800, t > T.inv - .2 ? 1 : 0);
    if (off) { X.fillStyle = 'rgba(255,255,255,.08)'; X.fillRect(-800, -800, 2700, 3400); burst(210, 1380, (t - T.spe) / .2, 'CLICK', '#fff', '#1d1d24', 130, -.15); }
    if (t > T.cop - .2) burst(780, 820, (t - T.cop + .2) / .25, 'BRRR', '#bfe3ff', '#1e4fa8', 190, .12); X.restore(); },
  s5(t, { T, FT }) { if (t < T.ami - .3) { room(t, 0, 1); radiator(80, 1790, 0, t); X.save(); X.translate(540, 980); paper(0, 0, 1.1, -.03, 'BOLLETTA LUCE', billRows(3), '120,00 €', 'Scadenza: VENERDÌ');
      const c = ease(clamp((t - T.mez + .2) / .4)); if (c > 0) { X.save(); X.beginPath(); X.rect(-341, -451, 682 * .42 * c, 902); X.clip(); X.fillStyle = 'rgba(34,180,98,.85)'; X.fillRect(-341, -451, 682, 902); X.fillStyle = '#fff'; X.font = "120px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('-50', -200, 0); X.restore(); sparkles(t, T.mez, -200, 0, 200, 400, 8, 1, 3); } X.restore(); }
    else { room(t, 0, 1); friends(t, FT, 2, [[170, 1500], [910, 1500]]); wolf(540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) }, hop: t > FT(1) ? .5 : 0 }); } },
  s6(t, { T }) { const on = t > T.ris - .1; room(t, 0, on ? 1 : .3); radiator(130, 1790, 0, t); X.save(); X.translate(860, 1050); X.rotate(.08); X.scale(.45, .45); paper(0, 0, 1, 0, 'BOLLETTA LUCE', billRows(3), '120,00 €', 'Scadenza: VENERDÌ'); X.restore();
    wolf(560, 1800, .95, { t, sit: 0, armR: [42, -84, 'fist'], armL: [150, 30, 'open'], face: { grin: 1, shades: t > T.acc - .2 }, gest: .3, lean: -3 });
    if (t > T.acc - .2) { rays(560, 760, clamp((t - T.acc) / .3) * .6, t, '255,170,80'); sparkles(t, T.acc - .2, 560, 1100, 300, 600, 10); } },
  over(t, i, { T, FT }) {
    if (i === 1 && t > T.cen - .1) tag('120 €', 540, 300, A(t, T.cen - .1, .3), RED, 110);
    if (i === 2 && t > T.spe) tag('RISCALDAMENTO OFF', 540, 300, A(t, T.spe, .3), '#1e4fa8', 76);
    if (i === 5 && t < T.ami - .3 && t > T.mez - .2) tag('QUASI MEZZA BOLLETTA', 540, 300, A(t, T.mez - .2, .3), GREEN, 72);
    if (i === 5 && t > FT(0)) tag('+50 € PER AMICO', 540, 300, A(t, FT(0), .3), GREEN, 84);
    if (i === 6 && t > T.acc - .2) stamp('ACCESO', 540, 330, A(t, T.acc - .2, .25), '#e8741c', -.06, 130); },
  capY: (t, i) => i === 1 || i === 5 ? 1780 : i === 0 || i === 6 || i === 2 ? 1560 : null,
  ev(at, { T, FT }) { at(T.rov - .3, 'riser'); at(T.rov - .05, 'crash'); at(T.rov, 'buzz'); at(T.set - .1, 'pop'); at(T.cen - .1, 'click'); at(T.cen + .4, 'thud'); at(T.ven - .05, 'boom');
    at(T.spe, 'click'); at(T.cop - .2, 'buzz'); at(T.mez - .2, 'ding'); [0, 1].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.ris - .1, 'click'); at(T.acc - .2, 'shine'); at(T.acc, 'cash'); }
});
