// "Hai trovato un volo a dieci euro... ma al gate ti fermano." — wolf v2: airport gate, plane taxiing past the window, the wolf
// struts in with a 10 € boarding pass until the gate agent stops him (ALT!, shake); the suitcase won't fit the sizer (50 €!);
// the normal one piles on three hoodies and two jackets and melts; "La persona furba, invece" → Buddy, flight paid by card on the
// POS, bonus; 50 € = bag paid + friends; same flight, he boards cool, the normal one sweats → "Vuoi il tutorial completo? Scrivimi."
import { clamp, lerp, back, X, A, tag, GREEN, RED } from './kit.js';
import { figure, ease, rr, INK, coinRain2 } from './flat.js';
import { friends, stamp } from './shots.js';
import { run } from './tpl2.js';
import { wolf, burst, flash, sparkles, sweat, rays, speedLines, dmEnd } from './fx.js';
const h = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function plane(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = '#f4f6fa'; X.strokeStyle = INK; X.lineWidth = 6;
  X.beginPath(); X.moveTo(-300, -20); X.quadraticCurveTo(-330, 30, -260, 40); X.lineTo(260, 40); X.quadraticCurveTo(330, 20, 300, -20); X.quadraticCurveTo(250, -50, -280, -40); X.closePath(); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-260, -30); X.lineTo(-300, -130); X.lineTo(-230, -130); X.lineTo(-180, -30); X.closePath(); X.fillStyle = '#f4c518'; X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-40, 20); X.lineTo(60, 120); X.lineTo(120, 120); X.lineTo(60, 20); X.closePath(); X.fillStyle = '#dfe4ec'; X.fill(); X.stroke();
  X.fillStyle = '#3a6fd8'; for (let k = 0; k < 9; k++) { X.beginPath(); X.arc(-180 + k * 50, -8, 11, 0, 7); X.fill(); } X.fillStyle = '#f4c518'; X.fillRect(-260, 18, 520, 10); X.restore(); }
function airport(t, px = null) { X.fillStyle = '#dfe7ef'; X.fillRect(-900, -900, 2900, 3600);
  const g = X.createLinearGradient(0, 200, 0, 1200); g.addColorStop(0, '#5fb3ee'); g.addColorStop(1, '#bfe4fb'); X.fillStyle = g; X.fillRect(-900, 200, 2900, 1000);
  X.fillStyle = 'rgba(255,255,255,.8)'; for (let k = 0; k < 5; k++) { const cx = ((h(k) * 2600 - t * 30) % 2600) - 700; X.beginPath(); X.ellipse(cx, 320 + h(k + 3) * 300, 120, 34, 0, 0, 7); X.fill(); }
  X.fillStyle = '#7c8a99'; X.fillRect(-900, 1050, 2900, 150); plane(px === null ? lerp(1500, -500, (t * .12) % 1) : px, 1000, 1.1);
  X.fillStyle = '#3a4250'; for (let x = -900; x < 2000; x += 300) X.fillRect(x, 200, 26, 1000); X.fillRect(-900, 180, 2900, 40); X.fillRect(-900, 1190, 2900, 30);
  rr(80, -20, 920, 160, 14, '#1d1d24', 6); X.fillStyle = '#f4c518'; X.font = "54px 'JB Mono'"; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText('GATE B12  IMBARCO', 120, 60);
  X.fillStyle = '#c9d2dc'; X.fillRect(-900, 1220, 2900, 1400); X.strokeStyle = 'rgba(0,0,0,.08)'; X.lineWidth = 4; for (let x = -900; x < 2000; x += 160) { X.beginPath(); X.moveTo(x, 1220); X.lineTo(x * 1.3 - 160, 2000); X.stroke(); } }
function suitcase(x, y, s, rot = 0, bulge = 0, col = '#e0532d') { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s * (1 + bulge * .08), s * (1 - bulge * .04));
  rr(-50, -330, 100, 40, 12, '#3a3f4c', 6); rr(-170, -300, 340, 300, 40, col, 7); X.strokeStyle = 'rgba(0,0,0,.25)'; X.lineWidth = 8; [-90, 0, 90].forEach(k => { X.beginPath(); X.moveTo(k, -280); X.lineTo(k, -20); X.stroke(); });
  rr(-150, -250, 80, 60, 10, '#f4c518', 4); rr(40, -120, 90, 70, 30, '#3fb6a8', 4); [-110, 110].forEach(k => { X.fillStyle = INK; X.beginPath(); X.arc(k, 10, 18, 0, 7); X.fill(); }); X.restore(); }
function sizer(x, y, a = 1) { X.save(); X.translate(x, y); X.strokeStyle = '#6a7380'; X.lineWidth = 18; X.strokeRect(-150, -360, 300, 360); X.strokeStyle = '#b8c0cc'; X.lineWidth = 6; X.strokeRect(-150, -360, 300, 360);
  rr(-90, -440, 180, 70, 12, '#d02828', 5); X.fillStyle = '#fff'; X.font = "44px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('MAX', 0, -404); X.restore(); }
function pass(x, y, s, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-150, -70, 300, 140, 14, '#fff', 5); rr(-150, -70, 300, 44, [14, 14, 0, 0], '#3a6fd8', 5);
  X.fillStyle = '#fff'; X.font = "26px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('BOARDING PASS', 0, -47); X.fillStyle = '#16a34a'; X.font = "64px 'Anton'"; X.fillText('10 €', 0, 26); X.restore(); }
function agent(x, y, s, t, stop) { figure('gray', x, y, s, { t, armR: stop ? [150, -40, 'open'] : [8, 6, 'open'], armL: [8, 6, 'open'] });
  X.save(); X.translate(x, y - s * 1126); X.scale(s, s); rr(-90, -120, 180, 50, 16, '#1c2a52', 5); rr(-100, -80, 200, 18, 8, '#1c2a52', 4); X.fillStyle = '#f4c518'; X.beginPath(); X.arc(0, -96, 12, 0, 7); X.fill(); X.restore(); }
const LAYERS = ['#e0532d', '#3a8ef6', '#2fa35a', '#1d1d24', '#f4c518'];
function puffy(x, y, s, t, n, sw = 0) { const fat = Math.min(5, n); figure('gray', x, y, s, { t, armR: [lerp(8, 50, fat / 5), 10, 'open'], armL: [lerp(8, 50, fat / 5), 10, 'open'], tilt: sw * Math.sin(t * 9) * 4 });
  X.save(); X.translate(x, y); X.scale(s, s); const nl = Math.ceil(fat); for (let k = nl - 1; k >= 0; k--) { const g = clamp(fat - k), w = 220 + k * 50 * back(g, 2), top = -1010 - k * 10;
    X.beginPath(); X.roundRect(-w / 2, top, w, 470 + k * 12, [80 + k * 12, 80 + k * 12, 50, 50]); X.fillStyle = LAYERS[k]; X.fill(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke();
    if (k >= 3) { X.strokeStyle = 'rgba(255,255,255,.5)'; X.lineWidth = 5; X.beginPath(); X.moveTo(0, top + 20); X.lineTo(0, top + 460); X.stroke(); } }
  if (fat >= 4) { X.fillStyle = LAYERS[0]; X.beginPath(); X.roundRect(-90, -1250, 180, 60, 30); X.fill(); X.stroke(); } X.restore(); }
function heatWaves(x, y, t, a) { if (a <= 0) return; X.strokeStyle = `rgba(255,120,40,${.6 * a})`; X.lineWidth = 7; for (let k = 0; k < 3; k++) { X.beginPath(); for (let j = 0; j <= 10; j++) { const yy = y - j * 18 - ((t * 120 + k * 40) % 60); X.lineTo(x - 140 + k * 140 + Math.sin(j + t * 8) * 12, yy); } X.stroke(); } }
run({
  KEY: /^(volo|dieci|euro\.\.\.|gate|fermano|bagaglio|grande|cinquanta|normale|felpe|giubbotti|pagare|furba|Buddy|codice|amico|carta|succede|bonus|pagato|aereo|sudare|tutorial|scrivimi)$/i,
  A3: { acq: /paga/, die: /dieci/, cb: /carta/ },
  W: { vol: [0, /volo/], die0: [0, /dieci/], gat: [0, /gate/], fer: [0, /fermano/], bag: [1, /bagaglio/], gra: [1, /grande/], cin1: [1, /cinquanta/], met: [2, /mette/], tre: [2, /tre/], gub: [2, /giubbotti/], pag2: [2, /pagare/],
    bag5: [5, /bagaglio/], pag5: [5, /pagato/], ami: [5, /amico/], ste: [6, /Stesso/], sal: [6, /sale/], sud: [6, /sudare/] },
  posLabel: 'VOLO', row1: 'Volo', dark56: 0,
  setup(c) { const { T } = c; c.FT = k => T.ami - .05 + k * .45; },
  shakes: ({ T }) => [[0, 12, .3], [T.fer - .05, 24, .45], [T.cin1 - .05, 18, .4]],
  cams: {
    0: (t, { T }) => t < T.fer - .15 ? [lerp(420, 560, ease(clamp(t / T.fer))), 1150, lerp(1.3, 1.05, ease(clamp(t / .7)))] : [640, 1100, lerp(1.05, 1.2, ease(clamp((t - T.fer + .15) / .3)))],
    1: (t, { T, C }) => t < T.cin1 - .1 ? [620, 1350, lerp(1.25, 1.35, ease(clamp((t - C.c1) / 1.2)))] : [600, 1200, lerp(1.35, 1.05, ease(clamp((t - T.cin1 + .1) / .3)))],
    2: (t, { C }) => [540, lerp(1200, 1080, ease(clamp((t - C.c2) / 3))), lerp(1.0, 1.15, ease(clamp((t - C.c2) / 3)))],
    5: (t, { T }) => t < T.ami - .3 ? [540, 1250, lerp(1.0, 1.1, ease(clamp((t - T.bag5) / 1.2)))] : [540, 1080, .8],
    6: (t, { C }) => [lerp(480, 600, ease(clamp((t - C.c6) / 3))), 1200, lerp(1.08, 1.0, ease(clamp((t - C.c6) / 3)))] },
  s0(t, { T }) { airport(t); const stop = t > T.fer - .1, w = ease(clamp(t / (T.fer - .1)));
    wolf(lerp(120, 400, w), 1820, .82, { t, walk: !stop ? t * 8 : undefined, armR: stop ? [150, 30, 'open'] : [120, 40, 'open'], armL: stop ? [140, 30, 'open'] : [8, 6, 'fist'], face: stop ? { shock: 1, wide: 1 } : { grin: 1 }, tilt: stop ? -8 : 0,
      hold: stop ? undefined : () => pass(0, -60, .7, -.3) });
    suitcase(lerp(-40, 240, w) + (stop ? -20 : 0), 1830, .55, stop ? -.1 : 0);
    if (t > T.gat - .4) agent(lerp(1300, 880, ease(clamp((t - T.gat + .4) / .35))), 1820, .85, t, stop);
    if (t < .2) flash(1 - t / .2, '255,240,200'); if (stop) { flash(.45 * clamp(1 - (t - T.fer) / .3), '255,40,60'); burst(820, 500, (t - T.fer) / .25, 'ALT!', '#ffd23a', '#e0232c', 220, -.1); } },
  s1(t, { T, C }) { airport(t, -600); sizer(640, 1820); const push = ease(clamp((t - C.c1) / .4)), stuck = t > T.gra - .1, wob = stuck ? Math.sin(t * 30) * .06 * clamp(1 - (t - T.gra) / 1.2) : 0;
    suitcase(lerp(1200, 680, push), lerp(1830, stuck ? 1560 : 1830, ease(clamp((t - T.gra + .3) / .25))), .9, wob, stuck ? 1 : 0);
    if (stuck) { X.strokeStyle = '#ff2b3b'; X.lineWidth = 30; X.lineCap = 'round'; const c = clamp((t - T.gra) / .15); X.beginPath(); X.moveTo(500, 1160); X.lineTo(lerp(500, 780, c), lerp(1160, 1440, c)); X.moveTo(780, 1160); X.lineTo(lerp(780, 500, c), lerp(1160, 1440, c)); X.stroke(); X.lineCap = 'butt'; }
    if (t > T.cin1 - .05) burst(640, 760, (t - T.cin1 + .05) / .25, '50 €!', '#ffd23a', '#e0232c', 230, -.12); },
  s2(t, { T }) { airport(t, -600); const n = clamp((t - T.tre + .2) / .7) * 3 + clamp((t - T.gub + .1) / .5) * 2; puffy(540, 1820, .9, t, n, n > 4);
    if (n > 3) { sweat(380, 700, t); sweat(640, 680, t + .4); heatWaves(540, 640, t, clamp(n - 3)); }
    if (t > T.tre - .2) [0, 1, 2].forEach(k => { if (t > T.tre - .2 + k * .22) tag('+1 FELPA', 160 + (k % 2) * 760, 900 + k * 150, A(t, T.tre - .2 + k * .22, .2) * (1 - clamp((t - T.gub) / .2)), LAYERS[k], 44); }); },
  s5(t, { FT, T }) { airport(t); if (t < T.ami - .3) { suitcase(640, 1480, 1.1, 0); wolf(220, 1820, .8, { t, armR: [80, 6, 'point'], face: { grin: 1 }, gest: .4 });
      if (t > T.pag5 - .1) { stamp('PAGATO', 640, 1300, A(t, T.pag5 - .1, .25), '#16a34a', -.15, 100); sparkles(t, T.pag5 - .1, 640, 1300, 260, 200, 12, 1, 4); rays(640, 1300, clamp((t - T.pag5) / .3) * .4, t, '80,220,140'); } }
    else { friends(t, FT, 2, [[170, 1500], [910, 1500]]); wolf(540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) }, hop: t > FT(1) ? .5 : 0 }); } },
  s6(t, { T, C }) { airport(t, lerp(900, 400, ease(clamp((t - C.c6) / 2)))); const w = ease(clamp((t - C.c6) / 2.6));
    puffy(900, 1820, .7, t, 5, 1); sweat(780, 1000, t); heatWaves(900, 960, t, 1);
    wolf(lerp(150, 480, w), 1820, .82, { t, walk: w < 1 ? t * 8 : undefined, armR: [20, 10, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1, shades: t > T.lui - .1 || t > T.sal - .2 }, tilt: -2 });
    suitcase(lerp(260, 590, w), 1830, .5, .05);
    if (t > T.sud - .2) { sparkles(t, T.sud - .2, 400, 1200, 300, 400, 12); speedLines(400, 1100, .4 * clamp((t - T.sud) / .3), t, 30, '160,220,255'); coinRain2(t, T.sud - .1, 10); } },
  over(t, i, { T, FT }) {
    if (i === 0 && t > T.die0 - .05 && t < T.fer - .1) tag('VOLO A 10 €', 540, 300, A(t, T.die0 - .05, .25), GREEN, 84);
    if (i === 1 && t > T.cin1 - .05) tag('BAGAGLIO EXTRA', 540, 300, A(t, T.cin1 - .05, .25), RED, 84);
    if (i === 2 && t > T.pag2 - .2) tag('3 FELPE + 2 GIUBBOTTI', 540, 300, A(t, T.pag2 - .2, .3), RED, 66);
    if (i === 5 && t > FT(0)) tag('+50 € PER AMICO', 540, 300, A(t, FT(0), .3), GREEN, 84);
    if (i === 6 && t > T.sud - .2) stamp('SENZA SUDARE', 540, 340, A(t, T.sud - .2, .25), '#16a34a', -.06, 110); },
  end: (t, c) => dmEnd(t, c.t0),
  capY: (t, i) => i <= 2 || i === 5 || i === 6 ? 1600 : null,
  ev(at, { T, FT }) { at(0, 'zap'); at(.05, 'engine'); at(T.die0 - .05, 'coin'); at(T.gat - .4, 'step'); at(T.gat - .2, 'step'); at(T.fer - .1, 'whistle'); at(T.fer - .05, 'crash');
    at(T.bag - .1, 'swoosh'); at(T.gra - .1, 'thud'); at(T.gra, 'buzz'); at(T.cin1 - .05, 'boom');
    [0, 1, 2].forEach(k => at(T.tre - .2 + k * .22, 'pop')); at(T.gub - .1, 'boing'); at(T.gub + .2, 'boing'); at(T.pag2 - .2, 'fail');
    at(T.bag5 - .2, 'swoosh'); at(T.pag5 - .1, 'stamp'); at(T.pag5, 'ok'); [0, 1].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); });
    at(T.ste - .05, 'engine'); at(T.sal - .2, 'snap'); at(T.sud - .2, 'shine'); at(T.sud, 'cash'); }
});
