// "Primo appuntamento. Arriva il conto: sessanta euro." — wolf v2: candle-lit restaurant, string lights, the waiter slides the bill
// in, the receipt pops up 60 € (shake); she stares at him (eyes, heartbeat, "?"); the normal one says "facciamo alla romana?" and she
// walks out (broken heart shatters); "La persona furba, invece" → Buddy, card on the POS (60 €), bonus; the next date is already paid
// + friends; same bill, but he gets the second date (heart eyes, hearts) → "Vuoi il tutorial completo? Scrivimi."
import { clamp, lerp, back, A, X, tag, GREEN, RED, bubble } from './kit.js';
import { figure, ease, rr, INK, coinRain2 } from './flat.js';
import { friends, stamp, paper } from './shots.js';
import { run } from './tpl2.js';
import { wolf, burst, flash, sparkles, sweat, rays, dmEnd } from './fx.js';
const h = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function heartPath(x, y, r) { X.beginPath(); X.moveTo(x, y + r * .9); X.bezierCurveTo(x - r * 1.6, y - r * .1, x - r * .8, y - r * 1.3, x, y - r * .45); X.bezierCurveTo(x + r * .8, y - r * 1.3, x + r * 1.6, y - r * .1, x, y + r * .9); X.closePath(); }
function heart(x, y, r, col = '#ff3b6b', lw = 6) { heartPath(x, y, r); X.fillStyle = col; X.fill(); X.lineWidth = lw; X.strokeStyle = INK; X.stroke(); X.fillStyle = 'rgba(255,255,255,.5)'; X.beginPath(); X.ellipse(x - r * .45, y - r * .45, r * .18, r * .12, -.6, 0, 7); X.fill(); }
function brokenHeart(x, y, r, sp) { [-1, 1].forEach(d => { X.save(); X.translate(d * sp * 120, sp * sp * 260); X.rotate(d * sp * .5); X.save(); X.beginPath();
  const z = [[0, -r * .45], [-r * .15 * d, -r * .1], [r * .12 * d, r * .2], [-r * .05 * d, r * .5], [0, r * .9]]; X.moveTo(x + d * r * 2, y - r * 2); z.forEach(([a, b]) => X.lineTo(x + a, y + b)); X.lineTo(x + d * r * 2, y + r * 2); X.closePath(); X.clip(); heart(x, y, r, '#ff3b6b'); X.restore(); X.restore(); }); }
function hearts(t, t0, x, y, n = 8, spread = 400) { if (t < t0) return; for (let k = 0; k < n; k++) { const u = ((t - t0) * .5 + h(k)) % 1; X.globalAlpha = Math.sin(u * Math.PI); heart(x + (h(k + 4) - .5) * spread + Math.sin(t * 2 + k) * 30, y - u * 700, 22 + h(k + 9) * 26, k % 3 ? '#ff3b6b' : '#ff8fb1', 4); } X.globalAlpha = 1; }
function restaurant(t, warm = 1) {
  const g = X.createLinearGradient(0, -200, 0, 1500); g.addColorStop(0, '#3d0f18'); g.addColorStop(1, warm ? '#8e2a30' : '#5a3a42'); X.fillStyle = g; X.fillRect(-900, -900, 2900, 3600);
  X.fillStyle = 'rgba(0,0,0,.12)'; for (let x = -900; x < 2000; x += 90) X.fillRect(x, -900, 40, 2100);
  rr(-900, 1120, 2900, 400, 0, '#3a1a14', 0); X.fillStyle = '#5a2a1c'; X.fillRect(-900, 1110, 2900, 22);
  // painting
  X.save(); X.translate(540, 560); rr(-190, -140, 380, 280, 8, '#d4a017', 7); rr(-160, -110, 320, 220, 4, '#1c2a52', 4); X.fillStyle = '#f4efd0'; X.beginPath(); X.arc(70, -40, 34, 0, 7); X.fill();
  X.fillStyle = '#10182e'; X.beginPath(); X.moveTo(-160, 110); X.lineTo(-60, 0); X.lineTo(20, 60); X.lineTo(90, 10); X.lineTo(160, 110); X.fill(); X.restore();
  // string lights
  X.strokeStyle = '#1a0a0a'; X.lineWidth = 4; X.beginPath(); for (let x = -120; x <= 1200; x += 20) { const y = 170 + Math.sin(((x + 120) / 660) * Math.PI) ** 2 * 120; x === -120 ? X.moveTo(x, y) : X.lineTo(x, y); } X.stroke();
  X.save(); X.globalCompositeOperation = 'lighter'; for (let k = 0, x = -100; x < 1200; x += 80, k++) { const y = 186 + Math.sin(((x + 120) / 660) * Math.PI) ** 2 * 120, tw = .7 + .3 * Math.sin(t * 3 + k * 1.7);
    const gg = X.createRadialGradient(x, y, 2, x, y, 70); gg.addColorStop(0, `rgba(255,210,120,${.75 * tw})`); gg.addColorStop(1, 'rgba(255,170,80,0)'); X.fillStyle = gg; X.fillRect(x - 70, y - 70, 140, 140);
    X.fillStyle = `rgba(255,235,180,${tw})`; X.beginPath(); X.arc(x, y, 11, 0, 7); X.fill(); }
  for (let k = 0; k < 9; k++) { X.fillStyle = `rgba(255,190,110,${.06 + .04 * Math.sin(t + k)})`; X.beginPath(); X.arc(h(k) * 1080, 300 + h(k + 2) * 700, 40 + h(k + 5) * 70, 0, 7); X.fill(); } X.restore(); }
function glass(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); X.lineWidth = 5; X.strokeStyle = INK; X.fillStyle = 'rgba(255,255,255,.35)';
  X.beginPath(); X.moveTo(-38, -150); X.quadraticCurveTo(-42, -70, 0, -62); X.quadraticCurveTo(42, -70, 38, -150); X.closePath(); X.fill(); X.stroke();
  X.fillStyle = '#8a1022'; X.beginPath(); X.moveTo(-36, -115); X.quadraticCurveTo(-38, -72, 0, -66); X.quadraticCurveTo(38, -72, 36, -115); X.closePath(); X.fill();
  X.beginPath(); X.moveTo(0, -62); X.lineTo(0, -8); X.stroke(); X.beginPath(); X.ellipse(0, -4, 30, 8, 0, 0, 7); X.fillStyle = 'rgba(255,255,255,.5)'; X.fill(); X.stroke(); X.restore(); }
function candle(x, y, t) { rr(x - 20, y - 120, 40, 120, 6, '#f8f1dc', 5); const f = 1 + Math.sin(t * 17) * .08 + Math.sin(t * 7.3) * .06;
  X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x, y - 150, 5, x, y - 150, 330 * f); g.addColorStop(0, 'rgba(255,200,110,.55)'); g.addColorStop(1, 'rgba(255,140,60,0)'); X.fillStyle = g; X.fillRect(x - 340, y - 490, 680, 680); X.restore();
  X.fillStyle = '#ffb02e'; X.beginPath(); X.ellipse(x, y - 150, 14, 30 * f, Math.sin(t * 5) * .1, 0, 7); X.fill(); X.fillStyle = '#fff6c8'; X.beginPath(); X.ellipse(x, y - 142, 6, 14 * f, 0, 0, 7); X.fill(); }
function table(t, bill = 0, x0 = 460) { X.fillStyle = '#fffaf2'; X.fillRect(-900, 1430, 2900, 70); X.fillStyle = '#efe4d2'; X.fillRect(-900, 1500, 2900, 600); X.strokeStyle = 'rgba(120,80,50,.18)'; X.lineWidth = 5; for (let x = -60; x < 1200; x += 120) { X.beginPath(); X.moveTo(x, 1510); X.quadraticCurveTo(x + 20, 1700, x - 10, 1920); X.stroke(); }
  X.strokeStyle = INK; X.lineWidth = 6; X.beginPath(); X.moveTo(-900, 1430); X.lineTo(2000, 1430); X.stroke();
  glass(340, 1470); glass(770, 1470); candle(560, 1470, t);
  rr(640, 1370, 22, 100, 8, 'rgba(180,220,200,.7)', 4); X.strokeStyle = '#2f8a4a'; X.lineWidth = 5; X.beginPath(); X.moveTo(651, 1372); X.lineTo(656, 1300); X.stroke(); X.fillStyle = '#d0213c'; X.beginPath(); X.arc(656, 1290, 20, 0, 7); X.fill(); X.lineWidth = 4; X.strokeStyle = INK; X.stroke();
  if (bill > 0) { const bx = lerp(1300, x0, ease(clamp(bill))); X.save(); X.translate(bx, 1480); X.rotate(-.06); rr(-110, -32, 220, 64, 10, '#1a1416', 5); X.fillStyle = '#d4a017'; X.font = "30px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('CONTO', 0, 2); X.restore();
    if (bill < 1) { const hx = bx + 120; rr(hx, 1440, 1400, 70, 30, '#fff', 5); X.fillStyle = '#e9d9c4'; X.beginPath(); X.ellipse(hx + 10, 1478, 40, 30, 0, 0, 7); X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke(); } } }
// the date: grey figure + long hair, dress neckline, eyes and lips
function date(x, y, s, t, P = {}) { const sit = P.sit || 0, hipY = lerp(-640, -250, sit), shY = hipY - 360, hx = x, hy = y + s * (shY - 126);
  X.fillStyle = '#3b2418'; X.beginPath(); X.ellipse(hx, hy + 30 * s, 112 * s, 140 * s, 0, 0, 7); X.fill(); X.beginPath(); X.roundRect(hx - 112 * s, hy + 20 * s, 224 * s, 200 * s, [0, 0, 60 * s, 60 * s]); X.fill();
  figure('gray', x, y, s, { t, sit, walk: P.walk, armR: P.armR, armL: P.armL });
  X.save(); X.translate(hx, y + s * shY); X.scale(s, s); X.fillStyle = '#d6456a'; X.beginPath(); X.moveTo(-96, 30); X.quadraticCurveTo(-50, 0, 0, 40); X.quadraticCurveTo(50, 0, 96, 30); X.lineTo(100, hipY - shY + 60); X.lineTo(-100, hipY - shY + 60); X.closePath(); X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke(); X.restore();
  X.save(); X.translate(hx, hy); X.scale(s, s); X.fillStyle = '#3b2418'; X.beginPath(); X.ellipse(0, -80, 92, 52, 0, Math.PI, 0); X.fill(); X.beginPath(); X.ellipse(-30, -70, 70, 34, -.3, 0, 7); X.fill();
  X.fillStyle = '#ff5a8a'; X.beginPath(); X.ellipse(70, -108, 24, 14, .5, 0, 7); X.fill(); X.beginPath(); X.ellipse(96, -92, 24, 14, -.4, 0, 7); X.fill();
  const f = P.face || 'smile', lk = P.look || 0, blink = (t % 3.1) < .1 && f !== 'stare';
  if (f === 'love') { heart(-32, 0, 22, '#ff3b6b', 4); heart(32, 0, 22, '#ff3b6b', 4); }
  else [-1, 1].forEach(d => { X.fillStyle = '#fff'; X.beginPath(); X.ellipse(d * 32, 0, f === 'stare' ? 24 : 18, blink ? 3 : (f === 'stare' ? 28 : 22), 0, 0, 7); X.fill(); X.lineWidth = 4; X.strokeStyle = INK; X.stroke();
    if (!blink) { X.fillStyle = INK; X.beginPath(); X.arc(d * 32 + lk * 9, 4, f === 'stare' ? 8 : 10, 0, 7); X.fill(); }
    if (f === 'angry') { X.lineWidth = 8; X.beginPath(); X.moveTo(d * 58, -36); X.lineTo(d * 12, -20); X.stroke(); }
    if (f === 'stare') { X.lineWidth = 6; X.beginPath(); X.moveTo(d * 56, -38); X.lineTo(d * 12, -34); X.stroke(); } });
  X.strokeStyle = '#c0133a'; X.lineWidth = 7; X.beginPath(); if (f === 'angry' || f === 'stare') { X.moveTo(-18, 52); X.lineTo(18, 52); } else X.arc(0, 38, 20, .3, Math.PI - .3); X.stroke(); X.restore(); }
function heartbeat(t, a) { if (a <= 0) return; const p = Math.max(0, Math.sin(t * 9)) ** 6; X.fillStyle = `rgba(160,0,30,${a * (.18 + .22 * p)})`; X.fillRect(-900, -900, 2900, 3600); }
const ROWS = [['2x Antipasto', '14,00 €'], ['2x Primo', '24,00 €'], ['Vino', '16,00 €'], ['2x Dolce', '6,00 €']];
run({
  KEY: /^(appuntamento|conto|sessanta|guarda|vedere|normale|romana|rivede|furba|Buddy|codice|amico|paga|cena|carta|succede|cinquanta|bonus|prossimo|pagato|secondo|tutorial|scrivimi)$/i,
  A3: { acq: /paga/, die: /cena/, cb: /carta/ },
  W: { pri: [0, /Primo/], arr: [0, /Arriva/], con: [0, /conto/], ses: [0, /sessanta/], gua: [1, /guarda/], ved: [1, /vedere/], fai: [1, /fai/], dic: [2, /dice/], fac: [2, /facciamo/], rom: [2, /romana/], non: [2, /^non/], riv: [2, /rivede/],
    pro: [5, /prossimo/], pag: [5, /pagato/], ami: [5, /amico/], ste: [6, /Stesso/], lui: [6, /lui/], sec: [6, /secondo/], hal: [6, /ha\./] },
  posLabel: 'CENA', row1: 'Cena', posTotal: '60,00 €', dark56: 0,
  setup(c) { const { T } = c; c.FT = k => T.ami - .05 + k * .45; },
  shakes: ({ T }) => [[0, 12, .3], [T.ses - .05, 26, .5], [T.riv - .05, 16, .4]],
  cams: {
    0: (t, { T }) => t < T.ses - .1 ? [lerp(540, 520, ease(clamp(t / 2))), lerp(1150, 1250, ease(clamp(t / T.ses))), lerp(1.25, 1.05, ease(clamp(t / .6))) + .1 * ease(clamp((t - T.arr) / 1))] : [540, 1000, lerp(1.0, 1.12, ease(clamp((t - T.ses) / .8)))],
    1: (t, { C }) => [lerp(760, 790, ease(clamp((t - C.c1) / 1.8))), lerp(1150, 1080, ease(clamp((t - C.c1) / 1.8))), lerp(1.45, 1.9, ease(clamp((t - C.c1) / 1.8)))],
    2: (t, { T, C }) => t < T.rom + .4 ? [lerp(560, 400, ease(clamp((t - T.fac + .3) / .5))), 1200, lerp(1.0, 1.15, ease(clamp((t - C.c2) / 1.2)))] : [560, 1150, lerp(1.15, 1.0, ease(clamp((t - T.rom - .4) / .4)))],
    5: (t, { T }) => t < T.ami - .3 ? [540, 1150, lerp(1.0, 1.1, ease(clamp((t - T.pro) / 1.5)))] : [540, 1080, .8],
    6: (t, { T, C }) => t < T.sec - .2 ? [lerp(560, 540, ease(clamp((t - C.c6) / 2))), 1200, lerp(1.05, 1.0, ease(clamp((t - C.c6) / 2)))] : [620, 1150, lerp(1.0, 1.15, ease(clamp((t - T.sec + .2) / .5)))] },
  s0(t, { T }) { restaurant(t); const shk = t > T.ses - .05;
    date(800, 1700, .82, t, { sit: 1, face: shk ? 'stare' : 'smile', look: shk ? -1 : 0, armR: [12, 20, 'open'], armL: [12, 20, 'open'] });
    wolf(290, 1700, .82, { t, sit: 1, armR: [shk ? 130 : 40, shk ? 40 : 60, 'open'], armL: [shk ? 120 : 20, shk ? 50 : 60, 'open'], face: shk ? { shock: 1, wide: 1 } : { grin: 1 }, tilt: shk ? -6 : 0 }); if (shk) sweat(400, 1000, t);
    table(t, clamp((t - T.arr + .1) / .4) + (t > T.ses ? 1 : 0), 470); hearts(t, 0, 540, 1100, 6, 700);
    if (t < .25) flash(1 - t / .25, '255,200,150');
    if (shk) { const a = clamp((t - T.ses + .05) / .25); X.save(); X.translate(540, lerp(1500, 900, ease(a))); X.rotate(lerp(.3, -.04, ease(a)) + Math.sin(t * 30) * .004); X.scale(lerp(.2, 1.15, back(a, 1.6)), lerp(.2, 1.15, back(a, 1.6)));
      paper(0, 0, 1, 0, 'RISTORANTE', ROWS, '60,00 €', 'Grazie e arrivederci!'); X.restore(); if (t > T.ses + .1) burst(820, 520, (t - T.ses - .1) / .25, '60 €!', '#ffd23a', '#e0232c', 210, -.12); } },
  s1(t, { T, C }) { restaurant(t); heartbeat(t, clamp((t - C.c1) / .4));
    wolf(290, 1700, .82, { t, sit: 1, armR: [12, 20, 'open'], face: { wide: 1 }, tilt: 8 }); sweat(400, 1000, t);
    date(800, 1700, .82, t, { sit: 1, face: 'stare', look: -1, armR: [12, 20, 'open'], armL: [12, 20, 'open'] }); table(t, 1, 470);
    if (t > T.ved - .15) bubble('...?', 960, 860, A(t, T.ved - .15, .25), 870, 940, 54); },
  s2(t, { T }) { restaurant(t, 0); const gone = t > T.rom + .4, w = ease(clamp((t - T.rom - .4) / 1.3));
    if (!gone || w < 1) date(lerp(800, 1350, w), gone ? 1800 : 1700, .82, t, { sit: gone ? 0 : 1, walk: gone ? t * 8 : undefined, face: t > T.rom - .05 ? 'angry' : 'smile', look: -1, armR: [12, 20, 'open'], armL: [12, 20, 'open'] });
    figure('gray', 290, 1700, .82, { t, sit: 1, armR: t > T.fac - .1 && !gone ? [55, -50, 'open'] : [12, 20, 'open'], armL: [12, 20, 'open'], tilt: gone ? 8 : 0 }); table(t, 1, 470);
    if (t > T.fac - .15 && t < T.rom + .6) bubble('FACCIAMO ALLA ROMANA?', 470, 620, A(t, T.fac - .15, .25) * (1 - clamp((t - T.rom - .35) / .25)), 330, 760, 52);
    if (gone) { const a = clamp((t - T.rom - .45) / .3); X.save(); X.translate(0, 0); X.globalAlpha = 1 - clamp((t - T.riv - 1) / .4); brokenHeart(560, 760, 120 * back(a, 2), clamp((t - T.riv + .05) / .6)); X.restore(); X.globalAlpha = 1; } },
  s5(t, { FT, T }) { restaurant(t); if (t < T.ami - .3) { wolf(300, 1800, .9, { t, armR: [80, 6, 'point'], face: { grin: 1 }, gest: .4 });
      const a = clamp((t - T.pro + .3) / .3); if (a > 0) { X.save(); X.translate(760, 1000); X.rotate(.05); X.scale(back(a, 2), back(a, 2)); rr(-230, -150, 460, 300, 26, '#fbfbf6', 7); rr(-230, -150, 460, 80, [26, 26, 0, 0], '#d6456a', 7); X.fillStyle = '#fff'; X.font = "46px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('2° APPUNTAMENTO', 0, -110);
        X.fillStyle = '#1d1d24'; X.font = "40px 'Lilita One'"; X.fillText('Cena per due', 0, -20); X.fillText('Sabato 21:00', 0, 40); X.restore(); heart(980, 800, 40); }
      if (t > T.pag) { stamp('PAGATO', 760, 1080, A(t, T.pag, .25), '#16a34a', -.15, 110); sparkles(t, T.pag, 760, 1000, 260, 200, 12, 1, 4); } }
    else { friends(t, FT, 2, [[170, 1500], [910, 1500]]); wolf(540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) }, hop: t > FT(1) ? .5 : 0 }); } },
  s6(t, { T }) { restaurant(t); const won = t > T.sec - .2;
    date(800, 1700, .82, t, { sit: 1, face: won ? 'love' : 'smile', armR: [12, 20, 'open'], armL: [12, 20, 'open'] });
    wolf(290, 1700, .82, { t, sit: 1, armR: won ? [150, 20, 'fist'] : [12, 20, 'open'], face: { grin: 1, shades: t > T.lui - .1 }, gest: .2 }); table(t, 1, 470);
    if (won) { rays(560, 1000, clamp((t - T.sec + .2) / .3) * .55, t, '255,150,190'); hearts(t, T.sec - .3, 560, 1300, 14, 900); sparkles(t, T.sec - .2, 560, 1000, 400, 400, 14); coinRain2(t, T.sec - .1, 10); } },
  over(t, i, { T, FT }) {
    if (i === 0 && t < T.ses - .05) tag('PRIMO APPUNTAMENTO', 540, 300, A(t, .1, .3), '#d6456a', 70);
    if (i === 1 && t > T.gua - .1) tag('TI STA GUARDANDO', 540, 300, A(t, T.gua - .1, .3), RED, 76);
    if (i === 2 && t > T.riv - .05) stamp('NON LA RIVEDE PIÙ', 540, 330, A(t, T.riv - .05, .25), RED, -.08, 84);
    if (i === 5 && t > FT(0)) tag('+50 € PER AMICO', 540, 300, A(t, FT(0), .3), GREEN, 84);
    if (i === 6 && t > T.sec - .2) stamp('2° APPUNTAMENTO ✓', 540, 340, A(t, T.sec - .2, .25), '#16a34a', -.06, 96); },
  end: (t, c) => dmEnd(t, c.t0),
  capY: (t, i) => i <= 2 || i === 5 || i === 6 ? 1600 : null,
  ev(at, { T, FT }) { at(0, 'boom'); at(.05, 'shine'); at(T.arr - .1, 'swoosh'); at(T.arr + .3, 'tap'); at(T.ses - .1, 'riser'); at(T.ses - .05, 'crash'); at(T.ses + .1, 'boing');
    for (let k = 0; k < 4; k++) at(T.gua - .1 + k * .35, 'thump'); at(T.ved - .15, 'pop');
    at(T.fac - .15, 'pop'); at(T.rom - .05, 'buzz'); at(T.rom + .45, 'step'); at(T.rom + .8, 'step'); at(T.riv - .05, 'shatter'); at(T.riv, 'fail');
    at(T.pro - .3, 'swoosh'); at(T.pag, 'stamp'); at(T.pag + .1, 'ok'); [0, 1].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); });
    at(T.lui - .1, 'snap'); at(T.sec - .2, 'shine'); at(T.sec, 'cash'); at(T.sec + .3, 'boing'); }
});
