// "Apri il frigo... e dentro c'è solo un limone." — wolf v2: dark kitchen at night, the fridge door swings open with a cold light
// burst, crickets, zoom on a lonely wobbling lemon; calendar with payday ten days away; the normal one orders delivery every night
// (bags pile up, notifications) until his balance hits 0 €; "La persona furba, invece" bulb/sparkles, Buddy, card on the POS,
// bonus; 50 € = fridge full for a week + friends; same fridge, but this time it's full → "Vuoi il tutorial completo? Scrivimi."
import { clamp, lerp, back, X, A, tag, GREEN, RED } from './kit.js';
import { figure, ease, rr, INK, phone, coinRain2 } from './flat.js';
import { friends, stamp } from './shots.js';
import { run } from './tpl2.js';
import { wolf, burst, flash, sparkles, sweat, rays, dmEnd } from './fx.js';
const h = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function kitchen(t, night = 1) { X.fillStyle = night ? '#2a3346' : '#e9e2d4'; X.fillRect(-900, -900, 2900, 3600);
  X.strokeStyle = night ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.06)'; X.lineWidth = 4; for (let x = -900; x < 2000; x += 110) { X.beginPath(); X.moveTo(x, 900); X.lineTo(x, 1500); X.stroke(); } for (let y = 900; y < 1500; y += 110) { X.beginPath(); X.moveTo(-900, y); X.lineTo(2000, y); X.stroke(); }
  rr(-200, 300, 380, 420, 10, night ? '#0f1426' : '#9fd0f0', 7); X.fillStyle = night ? '#f4efd0' : '#ffe27a'; X.beginPath(); X.arc(night ? 60 : -40, 420, 44, 0, 7); X.fill(); X.fillStyle = '#f4f4f4'; X.fillRect(-18, 300, 16, 420); X.fillRect(-200, 500, 380, 14);
  rr(-900, 1460, 1400, 50, 6, night ? '#5a4a3a' : '#b98a55', 5); X.fillStyle = night ? '#3a3040' : '#8a6a4a'; X.fillRect(-900, 1510, 1400, 290); X.fillStyle = night ? '#1e1a26' : '#c9bfae'; X.fillRect(-900, 1800, 2900, 800);
  X.strokeStyle = INK; X.lineWidth = 8; X.beginPath(); X.moveTo(300, -900); X.lineTo(300, 120); X.stroke(); X.fillStyle = night ? '#3a3f4c' : '#e0533d'; X.beginPath(); X.moveTo(220, 200); X.lineTo(380, 200); X.lineTo(340, 120); X.lineTo(260, 120); X.closePath(); X.fill(); X.stroke(); }
const FOOD = [['#e0662a', 70, 90], ['#f2f2f2', 56, 120], ['#2f8a4a', 60, 70], ['#d22b2b', 80, 60], ['#f0c33c', 70, 80], ['#3a6fd8', 60, 100], ['#9b59b6', 50, 70], ['#c79a4a', 90, 60]];
function fridge(x, y, open, content, t, glow = 1) { const W2 = 190, H = 1000; X.save(); X.translate(x, y);
  rr(-W2, -H, W2 * 2, H, 26, '#eef1f5', 7);
  if (open > 0) { rr(-W2 + 18, -H + 18, W2 * 2 - 36, H - 36, 16, '#dff3ff', 5); const g = X.createRadialGradient(0, -H * .6, 20, 0, -H * .5, 500); g.addColorStop(0, `rgba(255,255,255,${.9 * glow})`); g.addColorStop(1, 'rgba(200,235,255,0)'); X.fillStyle = g; X.fillRect(-W2 + 18, -H + 18, W2 * 2 - 36, H - 36);
    for (let k = 1; k < 4; k++) { X.fillStyle = 'rgba(160,200,230,.9)'; X.fillRect(-W2 + 18, -H + k * 240, W2 * 2 - 36, 10); }
    if (content === 'lemon') { const wob = Math.sin(t * 9) * .12; X.save(); X.translate(0, -H + 2 * 240 - 38); X.rotate(wob); X.fillStyle = '#f7e03c'; X.beginPath(); X.ellipse(0, 0, 50, 36, 0, 0, 7); X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke(); X.beginPath(); X.ellipse(52, 0, 10, 8, 0, 0, 7); X.fill(); X.stroke(); X.restore(); }
    if (content === 'full') for (let r = 0; r < 4; r++) { let xx = -W2 + 30; for (let k = 0; k < 6 && xx < W2 - 60; k++) { const [c, w, hh] = FOOD[(k + r * 3) % FOOD.length]; rr(xx, -H + (r + 1) * 240 - hh, w * .9, hh, 10, c, 4); xx += w * .9 + 6; } } }
  // door: hinged on the right, squashes as it opens
  const dw = W2 * 2 * Math.cos(open * 1.35); X.save(); X.translate(W2, 0); rr(-dw, -H, dw, H, 26, '#f7f9fb', 7); if (dw > 60) rr(-dw + 30, -H * .62, 18, 220, 9, '#b8bec8', 4); X.restore(); X.restore();
  if (open > .2 && glow) { X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x, y - 600, 50, x, y - 500, 900); g.addColorStop(0, `rgba(190,230,255,${.35 * open * glow})`); g.addColorStop(1, 'rgba(190,230,255,0)'); X.fillStyle = g; X.fillRect(x - 900, y - 1500, 1800, 1800); X.restore(); } }
function calendar(t, t0, tX) { const a = clamp((t - t0) / .3); if (a <= 0) return; X.save(); X.translate(640, 900); X.scale(back(a, 1.8), back(a, 1.8)); rr(-330, -360, 660, 720, 24, '#fbfbf6', 7); rr(-330, -360, 660, 120, [24, 24, 0, 0], '#d02828', 7);
  X.fillStyle = '#fff'; X.font = "64px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('DICEMBRE', 0, -300);
  for (let d = 1; d <= 28; d++) { const c = (d - 1) % 7, r = Math.floor((d - 1) / 7), xx = -270 + c * 90, yy = -170 + r * 110; X.fillStyle = '#2a2233'; X.font = "44px 'Lilita One'"; X.fillText(String(d), xx, yy);
    if (d < 18 && t > tX + d * .03) { X.strokeStyle = '#d02828'; X.lineWidth = 7; X.beginPath(); X.moveTo(xx - 26, yy - 26); X.lineTo(xx + 26, yy + 26); X.moveTo(xx + 26, yy - 26); X.lineTo(xx - 26, yy + 26); X.stroke(); }
    if (d === 27) { X.strokeStyle = '#16a34a'; X.lineWidth = 8; X.beginPath(); X.arc(xx, yy, 42, 0, 7); X.stroke(); } }
  X.fillStyle = '#16a34a'; X.font = "40px 'Anton'"; X.fillText('STIPENDIO →', 0, 300); X.restore(); }
function bags(t, t0, n0, x, y) { const n = Math.min(9, Math.floor(clamp((t - t0) / 3) * 9) + n0); for (let k = 0; k < n; k++) { const xx = x + (k % 3) * 130 - 130, yy = y - Math.floor(k / 3) * 150, j = back(clamp((t - t0 - k * .3) / .25), 2); X.save(); X.translate(xx, yy); X.scale(j, j); rr(-55, -130, 110, 130, 10, k % 2 ? '#e94f5c' : '#3fb6a8', 5); X.fillStyle = '#fff'; X.font = "28px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('FOOD', 0, -60); X.restore(); } }
function sofa(x, y) { rr(x - 330, y - 300, 660, 200, 50, '#6b4ea8', 7); rr(x - 370, y - 200, 740, 200, 46, '#7d5fc0', 7); rr(x - 360, y, 50, 60, 10, '#2a2233', 4); rr(x + 310, y, 50, 60, 10, '#2a2233', 4); }
function balance(w, hh, t, t0) { X.fillStyle = '#f4f4f6'; X.fillRect(0, 0, w, hh); X.fillStyle = '#1d1d24'; X.fillRect(0, 0, w, 130); X.fillStyle = '#fff'; X.font = "34px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('Saldo', w / 2, 80);
  const v = Math.max(0, Math.round(lerp(312, 0, clamp((t - t0) / .45)))); X.fillStyle = v ? '#1d1d24' : '#d02828'; X.font = "700 64px 'JB Mono'"; X.fillText(v + ',00 €', w / 2, 290);
  for (let k = 0; k < 5; k++) { X.fillStyle = '#e4e4ea'; X.fillRect(30, 400 + k * 52, w - 60, 40); X.fillStyle = '#d02828'; X.font = "24px 'Lilita One'"; X.textAlign = 'right'; X.fillText('-' + (18 + k * 3) + ',90 €', w - 46, 420 + k * 52); X.textAlign = 'left'; X.fillStyle = '#55556a'; X.fillText('Delivery', 46, 420 + k * 52); X.textAlign = 'center'; } }
function crickets(t, a) { if (a <= 0) return; X.fillStyle = `rgba(255,255,255,${.7 * a})`; X.font = "52px 'Lilita One'"; X.textAlign = 'center'; [[150, 1650], [930, 1700]].forEach(([x, y], k) => { const u = (t * 1.6 + k * .5) % 1; X.globalAlpha = a * (1 - u); X.fillText('cri cri', x, y - u * 60); }); X.globalAlpha = 1; }
run({
  KEY: /^(frigo|limone|stipendio|dieci|giorni|normale|delivery|sere|verde|furba|Buddy|codice|amico|spesa|carta|succede|cinquanta|bonus|pieno|settimana|mangiare|tutorial|scrivimi)$/i,
  A3: { acq: /spesa/, die: /dieci/, cb: /carta/ },
  W: { fri: [0, /frigo/], den: [0, /dentro/], lim: [0, /limone/], sti: [1, /stipendio/], die1: [1, /dieci/], gio: [1, /giorni/], del: [2, /delivery/], ser: [2, /sere/], ver: [2, /verde/],
    pie: [5, /pieno/], ami: [5, /amico/], ste: [6, /Stesso/], apr6: [6, /apri/], man: [6, /mangiare/] },
  posLabel: 'SPESA', row1: 'Spesa', dark56: 0,
  setup(c) { const { T } = c; c.FT = k => T.ami - .05 + k * .45; },
  shakes: ({ T }) => [[T.fri - .05, 18, .4], [T.lim - .05, 12], [T.ver - .05, 16]],
  cams: {
    0: (t, { T }) => t < T.lim - .15 ? [lerp(520, 620, ease(clamp(t / T.lim))), 1150, lerp(1.0, 1.1, ease(clamp(t / T.lim)))] : [700, lerp(1150, 1100, ease(clamp((t - T.lim + .15) / .3))), lerp(1.1, 1.9, ease(clamp((t - T.lim + .15) / .3)))],
    1: (t, { C }) => [580, 1000, lerp(1.0, 1.08, ease(clamp((t - C.c1) / 2)))],
    2: (t, { T, C }) => t < T.ver - .25 ? [560, 1200, lerp(1.0, 1.06, ease(clamp((t - C.c2) / 3)))] : [700, 1000, lerp(1.06, 1.3, ease(clamp((t - T.ver + .25) / .3)))],
    5: (t, { T }) => t < T.ami - .3 ? [680, 1250, lerp(1.0, 1.15, ease(clamp((t - T.pie + .3) / .6)))] : [540, 1080, .8],
    6: (t, { C }) => [lerp(640, 560, ease(clamp((t - C.c6) / 3))), 1200, lerp(1.0, .92, ease(clamp((t - C.c6) / 3)))] },
  s0(t, { T }) { kitchen(t); const op = ease(clamp((t - T.fri + .1) / .35)); fridge(700, 1800, op, 'lemon', t, op);
    const lim = t > T.lim - .05; wolf(300, 1800, .9, { t, armR: lim ? [150, 30, 'open'] : [lerp(40, 80, op), 20, 'open'], armL: lim ? [140, 30, 'open'] : undefined, face: lim ? { shock: 1, wide: 1 } : { wide: op > .5 }, tilt: lim ? -6 : 0 }); if (lim) sweat(420, 800, t);
    crickets(t, clamp((t - T.lim) / .3)); if (op > 0 && op < 1) flash(.4 * (1 - op), '200,235,255'); },
  s1(t, { T, C }) { kitchen(t); X.fillStyle = 'rgba(10,10,30,.35)'; X.fillRect(-900, -900, 2900, 3600); wolf(200, 1900, 1.0, { t, armR: [40, 60, 'open'], face: { sad: 1 }, tilt: 8 }); sweat(320, 820, t); calendar(t, C.c1 + .05, T.die1 - .4); },
  s2(t, { T }) { kitchen(t); sofa(600, 1760); const broke = t > T.ver - .25;
    figure('gray', 600, 1700, .85, { t, sit: 1, armR: [62, -110, 'fist'], armL: [62, -110, 'fist'], tilt: broke ? 10 : 0, hold: () => { X.rotate(-1.4); X.scale(.3, .3); phone(0, 0, 1, (w, hh) => { X.fillStyle = '#e94f5c'; X.fillRect(0, 0, w, hh); }); } });
    bags(t, T.del - .1, 1, 980, 1800); if (t > T.del) [0, 1, 2].forEach(k => { const t0 = T.del + k * .7; if (t > t0) tag('Ordine in arrivo', 340, 700 + k * 120, A(t, t0, .25) * (1 - clamp((t - t0 - 1.2) / .3)), '#1d1d24', 40); });
    if (broke) { phone(700, 1000, .95, (w, hh) => balance(w, hh, t, T.ver - .25), -.05); if (t > T.ver + .2) burst(860, 640, (t - T.ver - .2) / .25, '0 €', '#fff', '#d02828', 160, .12); } },
  s5(t, { FT, T }) { kitchen(t, 0); if (t < T.ami - .3) { const op = ease(clamp((t - T.pie + .5) / .35)); fridge(700, 1800, op, 'full', t, op); wolf(300, 1800, .9, { t, armR: [80, 6, 'point'], face: { grin: 1 }, gest: .4 }); if (t > T.pie) { rays(700, 1300, clamp((t - T.pie) / .3) * .5, t, '200,235,255'); sparkles(t, T.pie, 700, 1300, 260, 420, 12, 1, 4); } }
    else { friends(t, FT, 2, [[170, 1500], [910, 1500]]); wolf(540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) }, hop: t > FT(1) ? .5 : 0 }); } },
  s6(t, { T }) { kitchen(t); const op = ease(clamp((t - T.apr6 + .2) / .35)); fridge(720, 1800, op, 'full', t, op);
    wolf(330, 1800, .9, { t, armR: [70, 120, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1, shades: t > T.man - .2 }, gest: .3, hold: () => { X.rotate(-.3); rr(-60, -50, 120, 70, 14, '#e8b04a', 5); rr(-60, -24, 120, 18, 6, '#3fa34d', 0); } });
    if (t > T.man - .2) { rays(720, 1300, clamp((t - T.man) / .3) * .6, t); sparkles(t, T.man - .2, 720, 1300, 300, 500, 12); coinRain2(t, T.man - .1, 10); } },
  over(t, i, { T, FT }) {
    if (i === 0 && t > T.lim - .05) tag('SOLO UN LIMONE', 540, 300, A(t, T.lim - .05, .25), '#d4a017', 84);
    if (i === 1 && t > T.gio - .2) tag('-10 GIORNI', 540, 260, A(t, T.gio - .2, .3), RED, 96);
    if (i === 2 && t > T.ver - .05) tag('AL VERDE A METÀ MESE', 540, 300, A(t, T.ver - .05, .3), RED, 70);
    if (i === 5 && t < T.ami - .3 && t > T.pie - .2) tag('FRIGO PIENO 7 GIORNI', 540, 300, A(t, T.pie - .2, .3), GREEN, 72);
    if (i === 5 && t > FT(0)) tag('+50 € PER AMICO', 540, 300, A(t, FT(0), .3), GREEN, 84);
    if (i === 6 && t > T.man - .2) stamp('FRIGO PIENO', 540, 340, A(t, T.man - .2, .25), '#16a34a', -.06, 120); },
  end: (t, c) => dmEnd(t, c.t0),
  capY: (t, i) => i <= 2 || i === 5 || i === 6 ? 1560 : null,
  ev(at, { T, FT }) { at(0, 'hum'); at(T.fri - .1, 'swoosh'); at(T.fri - .05, 'boom'); at(T.fri, 'shine'); at(T.lim - .05, 'boing'); at(T.lim + .3, 'tick'); at(T.lim + .6, 'tick'); at(T.lim + .9, 'tick');
    at(T.sti - .1, 'pop'); for (let d = 0; d < 6; d++) at(T.die1 - .4 + d * .1, 'pencil'); at(T.gio - .2, 'stamp');
    for (let k = 0; k < 3; k++) at(T.del + k * .7, 'notif'); at(T.ver - .25, 'fail'); at(T.ver + .2, 'boom');
    at(T.pie - .5, 'swoosh'); at(T.pie, 'fanfare'); [0, 1].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.apr6 - .2, 'swoosh'); at(T.man - .2, 'shine'); at(T.man, 'cash'); }
});
