// Matteo vs Sofia — whiteboard animation: a hand with a marker draws everything live; red for money spent, green for money made.
import { clamp, lerp, seg, eo, ei, back, hash, TAU } from '/core/lib.js';
import { chunks, captions } from './tkcap.js';
const W = 1080, H = 1920, CODE = 'B2601M2FCQ7OBC';
const cv = document.getElementById('c'); cv.width = innerWidth || W; cv.height = innerHeight || H;
const SC = cv.width / W, X = cv.getContext('2d');
const INK = '#1d1d22', RED = '#e0322f', GREEN = '#17a34a', BLUE = '#2a5bd7', MK = "'Permanent Marker'";
const A = (t, t0, d = .3) => seg(t, t0, t0 + d);
const wt = (l, re, k = 0) => { const m = l.words.filter(w => re.test(w.w)); return (m[k] || m[0] || l.words[0]).t0; };

// ———— strokes that draw on ————
let PEN = null;                                   // the tip of the stroke being drawn this frame (for the hand)
const plen = p => { let s = 0; for (let i = 1; i < p.length; i++) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return s; };
function stroke(pts, k, col = INK, w = 8) {
  if (k <= 0) return; const L = plen(pts), lim = L * clamp(k); let acc = 0;
  X.save(); X.strokeStyle = col; X.lineWidth = w; X.lineCap = 'round'; X.lineJoin = 'round'; X.beginPath(); X.moveTo(...pts[0]);
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc + d >= lim) { const u = (lim - acc) / d, p = [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; X.lineTo(...p); if (k < 1) PEN = p; break; } acc += d; X.lineTo(...pts[i]); }
  X.stroke(); X.restore();
}
const circ = (x, y, r, n = 40, a0 = -Math.PI / 2, wob = 0) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + i / n * TAU, rr = r * (1 + wob * Math.sin(i * 1.7)); return [x + Math.cos(a) * rr, y + Math.sin(a) * rr]; });
const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y - 2]];
// handwritten text revealed left → right, as if written
function write(txt, x, y, px, k, col = INK, align = 'center') {
  if (k <= 0) return; X.save(); X.font = `${px}px ${MK}`; X.textAlign = align; X.textBaseline = 'middle'; const w = X.measureText(txt).width, x0 = align === 'center' ? x - w / 2 : x;
  X.beginPath(); X.rect(x0 - 10, y - px, (w + 20) * clamp(k), px * 2); X.clip(); X.fillStyle = col; X.fillText(txt, x, y); X.restore(); if (k < 1) PEN = [x0 + w * clamp(k), y + px * .3];
}
// a doodled person: m = 'M' (short spiky hair) or 'S' (ponytail); mood -1 sad .. 1 happy; arms up
function person(x, y, s, k, o = {}) {
  const P = (pts) => pts.map(([a, b]) => [x + a * s, y + b * s]), kk = i => clamp(k * 6 - i);
  stroke(circ(x, y - 300 * s, 62 * s), kk(0), o.col || INK, 8);
  stroke(P([[0, -238], [0, -90]]), kk(1)); stroke(P([[-55, 0], [0, -90], [55, 0]]), kk(2));
  const up = o.up; stroke(P(up ? [[-90, -330], [0, -200], [90, -330]] : [[-70, -110], [0, -200], [70, -110]]), kk(3));
  if (o.hair === 'M') stroke(P([[-60, -330], [-40, -380], [-15, -350], [5, -392], [25, -352], [52, -380], [62, -325]]), kk(4));
  if (o.hair === 'S') { stroke(P([[-62, -320], [-30, -365], [30, -365], [62, -320]]), kk(4)); stroke(P([[58, -340], [100, -320], [110, -270], [92, -240]]), kk(4.5)); }
  if (k > .85) { X.fillStyle = INK; for (const sd of [-1, 1]) { X.beginPath(); X.arc(x + sd * 22 * s, y - 310 * s, 6 * s, 0, TAU); X.fill(); }
    const md = o.mood || 0; X.strokeStyle = INK; X.lineWidth = 6; X.lineCap = 'round'; X.beginPath(); X.moveTo(x - 24 * s, y - 272 * s - md * 4 * s); X.quadraticCurveTo(x, y - 272 * s + md * 18 * s, x + 24 * s, y - 272 * s - md * 4 * s); X.stroke(); }
}
function gtaBox(x, y, s, k, col = INK) { stroke(rect(x - 90 * s, y - 120 * s, 180 * s, 240 * s), clamp(k * 2), col, 8); write('GTA 6', x, y - 50 * s, 58 * s, clamp(k * 2 - 1), col); stroke(circ(x, y + 60 * s, 40 * s, 30, Math.PI, 0).slice(0, 16), clamp(k * 2 - 1), RED, 6); }
function coin(x, y, r, k, col = GREEN, label = '€') { stroke(circ(x, y, r), k, col, 7); if (k >= 1) write(label, x, y + 2, r * 1.1, 1, col); }
function arrow(x0, y0, x1, y1, k, col = INK) { stroke([[x0, y0], [x1, y1]], k, col, 7); if (k >= 1) { const a = Math.atan2(y1 - y0, x1 - x0); stroke([[x1 - 30 * Math.cos(a - .5), y1 - 30 * Math.sin(a - .5)], [x1, y1], [x1 - 30 * Math.cos(a + .5), y1 - 30 * Math.sin(a + .5)]], 1, col, 7); } }
function phone(x, y, k) { stroke(rect(x - 85, y - 160, 170, 320), clamp(k * 2), INK, 8); write('B', x, y - 10, 110, clamp(k * 2 - 1), BLUE); }
function ring(x, y, rx, k, col) { stroke(circ(x, y, rx, 50, -2, .05).map(([a, b]) => [a, y + (b - y) * .55]), k, col, 7); }

// ———— the hand with the marker, following the pen ————
function hand(p) { if (!p) return; const [x, y] = p; X.save(); X.translate(x, y); X.rotate(-.5);
  X.fillStyle = '#2b2b30'; X.fillRect(-9, -8, 18, 130); X.fillStyle = '#e0322f'; X.fillRect(-9, 90, 18, 30);                         // the marker
  X.fillStyle = '#f2c9a0'; X.strokeStyle = '#8a5a3a'; X.lineWidth = 4;
  X.beginPath(); X.ellipse(10, 120, 62, 48, .3, 0, TAU); X.fill(); X.stroke();                                                       // fist
  X.beginPath(); X.roundRect(-34, 92, 40, 70, 18); X.fill(); X.stroke();                                                             // thumb
  X.beginPath(); X.moveTo(40, 160); X.lineTo(140, 420); X.lineTo(260, 380); X.lineTo(70, 110); X.fill(); X.stroke();                  // wrist + sleeve
  X.fillStyle = '#3a5ea8'; X.beginPath(); X.moveTo(110, 340); X.lineTo(160, 460); X.lineTo(300, 420); X.lineTo(250, 310); X.fill(); X.restore(); }

// ———— pages: one per line ————
const MX = 280, SX = 800, FY = 1250;
const P = [
  (t, l) => { gtaBox(540, 700, 1.25, A(t, -.25, .55)); person(MX, FY, .9, A(t, wt(l, /giorno/i) - .2, .5), { hair: 'M' }); person(SX, FY, .9, A(t, wt(l, /giorno/i) + .1, .5), { hair: 'S' }); },
  (t, l) => { gtaBox(540, 700, 1.25, 1); person(MX, FY, .9, 1, { hair: 'M', mood: t > wt(l, /speso/i) ? -1 : 0 }); person(SX, FY, .9, 1, { hair: 'S', mood: t > wt(l, /guadagnati/i) ? 1 : 0, up: t > wt(l, /centocinq/i) });
      write('−80 €', MX, 1360, 96, A(t, wt(l, /ottanta/i) - .1, .4), RED); write('+150 €', SX, 1360, 96, A(t, wt(l, /centocinq/i) - .1, .45), GREEN); ring(SX, 1360, 190, A(t, wt(l, /centocinq/i) + .4, .4), GREEN); },
  (t, l) => { person(380, FY, 1.15, A(t, l.t0, .6), { hair: 'M', mood: -1 }); write('MATTEO', 380, 1340, 70, A(t, wt(l, /matteo/i), .4)); gtaBox(820, 780, .9, A(t, wt(l, /pagato/i) - .2, .6));
      write('79,99 €', 820, 1000, 70, A(t, wt(l, /prezzo/i) - .1, .4), RED); arrow(560, 900, 700, 820, A(t, wt(l, /pieno/i), .3), RED); },
  (t, l) => { person(700, FY, 1.15, A(t, l.t0, .6), { hair: 'S', mood: 1 }); write('SOFIA', 700, 1340, 70, A(t, wt(l, /sofia/i), .4));
      const kb = A(t, wt(l, /diversa/i) - .3, .6); stroke(circ(700, 720, 60), kb, '#e8a400', 8); stroke([[680, 790], [680, 820], [720, 820], [720, 790]], kb, '#e8a400', 8); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * .5; stroke([[700 + Math.cos(a) * 85, 720 + Math.sin(a) * 85], [700 + Math.cos(a) * 120, 720 + Math.sin(a) * 120]], clamp(kb * 2 - 1), '#e8a400', 6); } },
  (t, l) => { person(300, FY, 1, 1, { hair: 'S', mood: 1 }); phone(760, 900, A(t, wt(l, /buddy/i) - .3, .6)); write('codice amico', 760, 1150, 54, A(t, wt(l, /codice/i), .45), BLUE); arrow(480, 1020, 640, 950, A(t, wt(l, /aperto/i), .3)); },
  (t, l) => { person(260, FY, .9, 1, { hair: 'S', mood: 1 }); write('+80,00 €', 700, 640, 104, A(t, l.t0, .45), GREEN); write('−79,99 €', 700, 800, 104, A(t, wt(l, /settanta/i) - .1, .45), RED); },
  (t, l) => { person(260, FY, .9, 1, { hair: 'S', mood: 1 }); write('+80,00 €', 700, 640, 104, 1, GREEN); write('−79,99 €', 700, 800, 104, 1, RED); stroke([[480, 880], [930, 880]], A(t, l.t0, .3), INK, 9);
      write('0,01 €', 700, 980, 120, A(t, wt(l, /centesimo/i) - .3, .45), GREEN); coin(380, 1000, 40, A(t, wt(l, /centesimo/i), .4), GREEN, '1'); },
  (t, l) => { person(540, FY, .95, 1, { hair: 'S', mood: 1 }); const tc = wt(l, /codice/i), xs = [[160, 760], [540, 560], [920, 760]];
      xs.forEach(([x, y], i) => { person(x, y + 230, .45, A(t, tc + i * .35, .5)); arrow(540, 900, lerp(540, x, .75), lerp(900, y - 30, .75), A(t, tc + i * .35 + .2, .3), BLUE); }); write('3 amici', 540, 1350, 72, A(t, wt(l, /tre/i), .4), BLUE); },
  (t, l) => { person(540, FY, .95, 1, { hair: 'S', mood: 1, up: t > wt(l, /centocinq/i) }); const xs = [[160, 760], [540, 560], [920, 760]];
      xs.forEach(([x, y], i) => { person(x, y + 230, .45, 1); write('+50 €', x, y - 200, 62, A(t, wt(l, /cinquanta/i) + i * .25, .35), GREEN); });
      write('= 150 €', 540, 1360, 110, A(t, wt(l, /centocinq/i) - .1, .45), GREEN); ring(540, 1360, 230, A(t, wt(l, /centocinq/i) + .4, .4), GREEN); },
  (t, l) => { stroke([[540, 560], [540, 1350]], A(t, l.t0, .3), INK, 5); person(MX, FY, .85, 1, { hair: 'M', mood: -1 }); person(SX, FY, .85, 1, { hair: 'S', mood: 1 });
      gtaBox(MX, 760, .6, A(t, wt(l, /gioco/i, 0) - .2, .5)); gtaBox(SX - 90, 760, .6, A(t, wt(l, /gioco/i, 1) - .2, .5)); write('+150 €', SX + 90, 760, 64, A(t, wt(l, /centocinq/i) - .1, .4), GREEN);
      write('MATTEO', MX, 1340, 56, 1); write('SOFIA', SX, 1340, 56, 1); },
  (t, l) => { write('E TU?', 540, 700, 190, A(t, l.t0, .5), BLUE); person(540, FY, 1, A(t, wt(l, /parte/i) - .2, .6), { mood: 0 }); arrow(380, 1000, 200, 900, A(t, wt(l, /parte/i), .3), RED); arrow(700, 1000, 880, 900, A(t, wt(l, /stai/i), .3), GREEN); },
  (t, l) => { stroke(rect(70, 520, 940, 260), A(t, l.t0, .5), INK, 8); X.save(); X.font = "700 80px 'JB Mono'"; X.fillStyle = INK; X.textAlign = 'center'; X.textBaseline = 'middle'; const cw = 60, x0 = 540 - (CODE.length - 1) * cw / 2;
      for (let i = 0; i < CODE.length; i++) { if (t < l.t0 + .3 + i * .07) break; X.fillText(CODE[i], x0 + i * cw, 670); PEN = [x0 + i * cw + 30, 700]; } X.restore(); write('codice amico', 540, 570, 40, A(t, l.t0 + .2, .3), BLUE);
      write('LINK IN BIO', 540, 980, 110, A(t, wt(l, /link/i) - .2, .5), GREEN); arrow(540, 1250, 540, 1080, A(t, wt(l, /bio/i), .3), GREEN); },
];

// ———— board, wipes, compose ————
const board = (() => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.fillStyle = '#fbfbf7'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(120,130,140,${.02 + hash(i) * .03})`; g.beginPath(); g.ellipse(hash(i + 1) * W, hash(i + 2) * H, 80 + hash(i + 3) * 200, 20 + hash(i + 4) * 50, hash(i) * 3, 0, TAU); g.fill(); }
  g.fillStyle = '#c9ccd2'; g.fillRect(0, 0, W, 14); g.fillRect(0, H - 14, W, 14); return c; })();
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.drawImage(board, 0, 0); PEN = null;
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    const keep = [0, 1].includes(i) || [5, 6].includes(i) || [7, 8].includes(i);       // pages that build on the previous one
    P[i](t, L[i]);
    // the eraser wipe between pages (a quick swipe across)
    const w = seg(t, L[i].t0 - .15, L[i].t0 + .05); if (i && w > 0 && w < 1 && ![1, 6, 8].includes(i)) { X.fillStyle = 'rgba(251,251,247,.9)'; X.fillRect(0, 0, W * (1 - w), H); }
    hand(PEN);
    captions(X, t, CH, { y: 230 });
  }
  const EV = []; L.forEach((l, k) => { if (k && ![1, 6, 8].includes(k)) EV.push({ t: l.t0 - .15, type: 'whoosh' }); for (let j = 0; j < Math.min(6, l.words.length); j++) EV.push({ t: l.words[j].t0, type: 'pencil', v: .6 }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(1, /ottanta/i, 'thump'); at(1, /centocinq/i, 'ding'); at(5, /ottanta/i, 'coin'); at(6, /centesimo/i, 'coin'); for (let i = 0; i < 3; i++) at(8, /cinquanta/i, 'coin', i * .25); at(8, /centocinq/i, 'ding'); at(10, /tu/i, 'pop');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Permanent Marker'", "40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
