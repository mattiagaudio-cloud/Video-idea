// "Carta rifiutata. Alla cassa del supermercato... con la fila dietro." — wolf 2D v2: the hook opens tight on the POS going red
// (flash + shake + RIFIUTATA burst), pulls back to the shocked wolf and the huffing queue; wallet close-up with a lonely 10 € note
// and moths; the normal one walks away leaving the shopping on the belt; "La persona furba, invece" sparkle/bulb, Buddy, zoomed card
// payment, bonus; shopping saved + friends' codes; same queue, but now he smiles (shades, applause) → code.
import { clamp, lerp, back, X, A, tag, GREEN, RED } from './kit.js';
import { figure, ease, coinRain2, rr, pos, walletShape, note10, INK } from './flat.js';
import { friends, stamp } from './shots.js';
import { run } from './tpl2.js';
import { wolf, burst, flash, sparkles, sweat, rays } from './fx.js';
const h = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const ITEMS = [['#e0662a', 70, 120, 'CORN'], ['#f2f2f2', 56, 110, 'LATTE'], ['#2f8a4a', 40, 130, ''], ['#d22b2b', 60, 56, ''], ['#c79a4a', 110, 70, 'PANE'], ['#3a6fd8', 60, 100, 'PASTA'], ['#f0c33c', 80, 54, 'BURRO']];
function market(t, dim = 0) { X.fillStyle = '#e9edf2'; X.fillRect(-600, -600, 2300, 3200); X.fillStyle = '#d5dbe3'; X.fillRect(-600, 1500, 2300, 1200);
  X.strokeStyle = 'rgba(0,0,0,.06)'; X.lineWidth = 4; for (let x = -600; x < 1700; x += 120) { X.beginPath(); X.moveTo(x, 1500); X.lineTo(x - 200, 2700); X.stroke(); }
  for (let k = 0; k < 4; k++) { const x = -200 + k * 420; rr(x, -260, 260, 34, 10, '#fff', 4); X.fillStyle = 'rgba(255,255,230,.5)'; X.fillRect(x + 10, -226, 240, 8); }
  rr(-120, -120, 560, 120, 16, '#e0232c', 6); X.fillStyle = '#fff'; X.font = "78px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('MARKET', 160, -58);
  for (let r = 0; r < 4; r++) { const y = 120 + r * 300; rr(-500, y + 230, 2100, 26, 6, '#9aa3b2', 4); for (let k = 0; k < 26; k++) { const x = -480 + k * 80, hh = 120 + h(k + r * 30) * 100, c = ['#e0662a', '#3a6fd8', '#2f8a4a', '#f0c33c', '#d22b2b', '#9b59b6', '#f2f2f2'][Math.floor(h(k * 3 + r) * 7)]; rr(x, y + 230 - hh, 66, hh, 8, c, 4); X.fillStyle = 'rgba(255,255,255,.35)'; X.fillRect(x + 8, y + 240 - hh, 14, hh - 30); } }
  if (dim) { X.fillStyle = `rgba(10,10,20,${dim})`; X.fillRect(-600, -600, 2300, 3200); } }
function counter(t, gone = 0, keep = 9) { rr(600, 1290, 700, 520, 20, '#3a3e47'); rr(600, 1250, 700, 60, 14, '#c9ccd2', 5); X.fillStyle = '#121214'; X.fillRect(606, 1256, 690, 30); X.fillStyle = '#26262b'; for (let x = 606 + ((t * 60) % 40); x < 1296; x += 40) X.fillRect(x, 1256, 6, 30);
  ITEMS.forEach(([c, w, hh, l], k) => { if (k >= keep) return; const x = 640 + k * 92 + (k % 2 ? gone * 700 : 0); if (x > 1150) return; rr(x, 1256 - hh, w, hh, 8, c, 5); if (l) { X.fillStyle = c === '#f2f2f2' ? '#3a6fd8' : '#fff'; X.font = "20px 'Lilita One'"; X.textAlign = 'center'; X.fillText(l, x + w / 2, 1256 - hh / 2); } });
  X.fillStyle = '#2a2a2e'; X.fillRect(838, 1060, 16, 190); }
function bag(x, y) { rr(x - 90, y - 190, 180, 190, 14, '#e9dcc0', 6); [['#e0662a', -50, 80], ['#2f8a4a', 0, 110], ['#c79a4a', 45, 70]].forEach(([c, dx, hh]) => rr(x + dx - 24, y - 190 - hh + 30, 48, hh, 8, c, 5)); X.strokeStyle = INK; X.lineWidth = 6; X.beginPath(); X.arc(x, y - 190, 50, Math.PI, 0); X.stroke(); }
function queue(t, mood, x0 = -150) { [[x0, 1820, .78], [x0 - 190, 1800, .74], [x0 - 360, 1790, .7]].forEach(([x, y, s], k) => { figure('gray', x, y, s, { t: t + k, armR: mood === 'clap' ? [150 + Math.sin(t * 14 + k) * 12, 40, 'open'] : [42, -84, 'fist'], armL: mood === 'clap' ? [150 + Math.sin(t * 14 + k + 1) * 12, 40, 'open'] : [8, 6, 'open'] });
  if (mood === 'huff') { const u = ((t + k * .3) % 1.1) / 1.1; X.save(); X.globalAlpha = .85 * (1 - u); X.fillStyle = '#fff'; X.beginPath(); X.arc(x + 70 + u * 60, y - 1000 * s - u * 40, 18 + u * 26, 0, 7); X.fill(); X.restore(); } }); }
function moths(t, t0, x, y) { if (t < t0) return; for (let k = 0; k < 3; k++) { const u = t - t0 - k * .25; if (u < 0) continue; const px = x + Math.sin(u * 3 + k) * 120 + (k - 1) * 90, py = y - u * 260; X.save(); X.translate(px, py); const f = Math.abs(Math.sin(u * 22)); X.fillStyle = '#b9a98f'; X.strokeStyle = INK; X.lineWidth = 4;
  [-1, 1].forEach(d => { X.beginPath(); X.ellipse(d * 26, 0, 26, 18 * f + 4, d * .4, 0, 7); X.fill(); X.stroke(); }); X.fillStyle = '#6a5a48'; X.beginPath(); X.ellipse(0, 0, 8, 18, 0, 0, 7); X.fill(); X.restore(); } }
run({
  KEY: /^(rifiutata|cassa|supermercato|fila|portafoglio|dieci|normale|spesa|nastro|furba|Buddy|codice|amico|paga|carta|succede|cinquanta|bonus|salva|sorride|link)$/i,
  A3: { acq: /paga/, die: /dieci/, cb: /carta/ },
  row1: 'Spesa', posLabel: 'SPESA',
  W: { rif: [0, /rifiutata/], cas: [0, /cassa/], fil: [0, /fila/], por: [1, /portafoglio/], die1: [1, /dieci/], las: [2, /lascia/], va: [2, /va\./], sal: [5, /salva/], ami: [5, /amico/], alt: [5, /altri/], ste: [6, /Stessa/], sor: [6, /sorride/] },
  setup(c) { const { T } = c; c.FT = k => T.ami - .05 + k * .45; },
  shakes: ({ T }) => [[T.rif - .05, 30, .5], [T.die1 - .05, 8]],
  cams: {
    0: (t, { T }) => { if (t < T.cas - .1) return [850, 1000, lerp(1.9, 1.75, ease(clamp(t / 1.2)))]; const u = ease(clamp((t - T.cas + .1) / .6)), v = ease(clamp((t - T.fil + .2) / .6)); return [lerp(lerp(850, 600, u), 320, v), lerp(1000, 1080, v), lerp(lerp(1.75, 1.05, u), .86, v)]; },
    1: (t, { C }) => [540, 1000, lerp(1.0, 1.12, ease(clamp((t - C.c1) / 2)))],
    2: (t, { C }) => [lerp(620, 480, ease(clamp((t - C.c2) / 3))), 1060, 1.02],
    5: (t, { T }) => t < T.ami - .3 ? [600, 1020, 1.05] : [540, lerp(1020, 1080, ease(clamp((t - T.ami + .3) / .8))), lerp(1.05, .78, ease(clamp((t - T.ami + .3) / .8)))],
    6: (t, { C }) => [lerp(700, 420, ease(clamp((t - C.c6) / 2.5))), 1040, lerp(1.0, .9, ease(clamp((t - C.c6) / 2.5)))] },
  s0(t, { T }) { market(t); counter(t); const no = t > T.rif - .05; pos(850, 1100, .8, no ? 'no' : 'wait', '23,40 €', 'SPESA');
    if (t > T.fil - .3) queue(t, 'huff', 110);
    wolf(400, 1800, .95, { t, armR: [60, 34, 'open'], face: no ? { shock: t < T.rif + .8, wide: 1 } : {}, tilt: no ? -6 : 0, hold: () => { X.rotate(-1.4); X.translate(0, 70); cardShape0(); } });
    if (no) { sweat(540, 760, t); burst(860, 700, (t - T.rif + .05) / .25, 'NO!', '#ffd23a', '#e0232c', 220, .12); flash(.45 * clamp(1 - (t - T.rif + .05) / .25), '255,40,40'); } },
  s1(t, { T, C }) { market(t, .35); wolf(250, 1900, 1.05, { t, armR: [40, 60, 'open'], face: { sad: 1 }, tilt: 8, gest: .3 }); sweat(380, 760, t);
    const a = clamp((t - C.c1) / .3), op = ease(clamp((t - T.por + .1) / .35)), up = ease(clamp((t - T.die1 + .15) / .4)); X.save(); X.translate(640, 1150); X.scale(back(a, 1.8) * 1.7, back(a, 1.8) * 1.7); walletShape(op, up); X.restore();
    moths(t, T.die1 + .25, 640, 1000); },
  s2(t, { T, C }) { market(t, .25); const gone = t > T.las - .1, w = ease(clamp((t - T.va + .3) / 1.4)); counter(t);
    figure('gray', lerp(330, -300, w), 1800, .95, { t, walk: w > 0 && w < 1 ? t * 9 : undefined, armR: gone ? [8, 6, 'open'] : [60, 40, 'open'], armL: [8, 6, 'open'], tilt: 6 });
    if (gone) stampW(t, T.las - .1); },
  s5(t, { FT, T }) { market(t); if (t < T.ami - .3) { counter(t, 0, 0); pos(850, 1100, .8, 'ok', '23,40 €'); bag(700, 1250); bag(980, 1250); wolf(330, 1800, .95, { t, armR: [60, 40, 'open'], armL: [42, -84, 'fist'], face: { grin: 1 }, gest: .4 }); sparkles(t, L5t0(T), 840, 1100, 260, 200, 8, 1, 4); }
    else { friends(t, FT, 2, [[170, 1500], [910, 1500]]); wolf(540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) }, hop: t > FT(1) ? .5 : 0 }); } },
  s6(t, { T }) { market(t); counter(t, 0, 0); bag(700, 1250); pos(850, 1100, .8, 'ok', '23,40 €', 'SPESA'); queue(t, t > T.sor - .1 ? 'clap' : 'huff', 120);
    wolf(440, 1800, .95, { t, armR: [60, 40, 'open'], armL: [42, -84, 'fist'], face: { grin: 1, shades: t > T.sor - .1 }, gest: .3 });
    if (t > T.sor - .1) { rays(440, 760, clamp((t - T.sor) / .3) * .7, t); coinRain2(t, T.sor - .1, 14); sparkles(t, T.sor, 440, 1100, 300, 600, 10); } },
  over(t, i, { T, FT }) {
    if (i === 0 && t > T.rif - .05) tag('CARTA RIFIUTATA', 540, 300, A(t, T.rif - .05, .25), RED, 84);
    if (i === 1 && t > T.die1 - .15) tag('SOLO 10 €', 540, 300, A(t, T.die1 - .15, .3), '#2b2b33', 90);
    if (i === 5 && t < T.ami - .3) tag('SPESA SALVA', 540, 300, A(t, T.sal - .1, .3), GREEN, 90);
    if (i === 5 && t > FT(0)) { tag('+50 € PER AMICO', 540, 300, A(t, FT(0), .3), GREEN, 90); }
    if (i === 6 && t > T.sor - .1) stamp('SORRIDE LUI', 540, 330, A(t, T.sor - .1, .25), '#16a34a', -.06, 104); },
  capY: (t, i) => i === 0 || i === 1 || i === 6 || i === 5 ? 1560 : null,
  ev(at, { T, FT }) { at(T.rif - .05, 'buzz'); at(T.rif - .02, 'crash'); at(T.cas - .1, 'whoosh'); at(T.fil - .2, 'pop'); at(T.por - .1, 'pop'); at(T.die1 - .15, 'thud');
    at(T.las - .1, 'thud'); at(T.va - .3, 'whoosh'); at(T.sal - .1, 'ding'); [0, 1].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.sor - .1, 'cash'); at(T.sor, 'shine'); }
});
function cardShape0() { rr(-85, -54, 170, 108, 12, '#9aa3b2', 5); X.fillStyle = '#d8b25a'; X.fillRect(-62, -10, 30, 22); }
function L5t0(T) { return T.sal - .2; }
function stampW(t, t0) { stamp('SPESA ABBANDONATA', 540, 330, A(t, t0, .25), '#e0232c', -.06, 96); }
