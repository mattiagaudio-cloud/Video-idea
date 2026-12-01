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
const FY = 1250;
function codeBox(x, y, s, k, t0, t) { stroke(rect(x - 470 * s, y - 110 * s, 940 * s, 220 * s), k, INK, 8); X.save(); X.font = `700 ${84 * s}px 'JB Mono'`; X.fillStyle = INK; X.textAlign = 'center'; X.textBaseline = 'middle'; const cw = 60 * s, x0 = x - (CODE.length - 1) * cw / 2;
  for (let i = 0; i < CODE.length; i++) { if (t < t0 + i * .04) break; X.fillText(CODE[i], x0 + i * cw, y + 8 * s); if (t < t0 + CODE.length * .04) PEN = [x0 + i * cw + 30 * s, y + 30 * s]; } X.restore(); }
function bookmark(x, y, k) { stroke([[x - 80, y - 130], [x + 80, y - 130], [x + 80, y + 130], [x, y + 60], [x - 80, y + 130], [x - 80, y - 132]], k, BLUE, 10); }
const P = [
  (t, l) => { person(280, FY, .95, A(t, -.3, .45), { hair: 'S', mood: -1 }); write('il tuo amico', 280, 1350, 54, A(t, -.2, .4), INK); gtaBox(280, 640, .8, A(t, -.25, .45)); write('−80 €', 280, 840, 110, A(t, wt(l, /ottanta/i) - .1, .4), RED);
      stroke([[540, 600], [540, 1380]], A(t, l.t0 + .3, .4), INK, 5); },
  (t, l) => { person(280, FY, .95, 1, { hair: 'S', mood: -1 }); write('il tuo amico', 280, 1350, 54, 1, INK); gtaBox(280, 640, .8, 1); write('−80 €', 280, 840, 110, 1, RED); stroke([[540, 600], [540, 1380]], 1, INK, 5);
      person(800, FY, .95, A(t, l.t0 - .1, .45), { hair: 'M', mood: 1 }); write('TU', 800, 1350, 60, A(t, l.t0, .3), BLUE); gtaBox(800, 640, .8, A(t, l.t0, .45)); write('0 €', 800, 840, 130, A(t, wt(l, /zero/i) - .1, .4), GREEN); ring(800, 840, 150, A(t, wt(l, /euro/i), .35), GREEN); },
  (t, l) => { person(540, FY, 1.1, A(t, l.t0, .6), { hair: 'M', mood: 1 }); const kb = A(t, wt(l, /funziona/i) - .3, .6); stroke(circ(540, 720, 60), kb, '#e8a400', 8); stroke([[520, 790], [520, 820], [560, 820], [560, 790]], kb, '#e8a400', 8); },
  (t, l) => { person(280, FY, .95, 1, { hair: 'M', mood: 1 }); phone(740, 930, A(t, wt(l, /buddy/i) - .3, .6)); arrow(440, 1020, 620, 950, A(t, wt(l, /scarichi/i), .3)); if (t > wt(l, /conto/i)) stroke([[690, 1120], [730, 1160], [800, 1080]], A(t, wt(l, /conto/i), .3), GREEN, 12); },
  (t, l) => { person(250, FY, .9, 1, { hair: 'M', mood: 1 }); stroke(rect(560, 620, 400, 640), A(t, l.t0, .4), INK, 8); write('codice amico', 760, 700, 46, A(t, wt(l, /codice/i), .4), BLUE);
      X.save(); X.font = "700 34px 'JB Mono'"; X.fillStyle = INK; X.textAlign = 'center'; const n = Math.floor(clamp((t - wt(l, /metti/i)) / .06, 0, CODE.length)); X.fillText(CODE.slice(0, 7), 760, 800); X.fillText(CODE.slice(7), 760, 850); X.restore();
      if (n < CODE.length) { X.save(); X.fillStyle = '#fbfbf7'; const hide = CODE.length - n; X.fillRect(600, 770, 340, 100); X.font = "700 34px 'JB Mono'"; X.fillStyle = INK; X.textAlign = 'center'; X.fillText(CODE.slice(0, Math.min(7, n)), 760, 800); if (n > 7) X.fillText(CODE.slice(7, n), 760, 850); X.restore(); if (n > 0) PEN = [700 + (n % 7) * 22, 860]; }
      if (t > wt(l, /questo/i) + .3) stroke([[700, 1000], [740, 1040], [820, 960]], A(t, wt(l, /questo/i) + .3, .3), GREEN, 12); },
  (t, l) => { person(280, FY, .95, 1, { hair: 'M', mood: 1 }); const k = A(t, wt(l, /carta/i) - .3, .6); stroke(rect(560, 760, 380, 240), k, INK, 8); stroke(rect(600, 810, 70, 50), clamp(k * 2 - 1), '#e8a400', 6); stroke([[600, 940], [860, 940]], clamp(k * 2 - 1), INK, 6);
      write('min. 10 €', 750, 1130, 90, A(t, wt(l, /dieci/i) - .1, .45), BLUE); arrow(450, 1000, 540, 900, A(t, wt(l, /acquisto/i), .3)); },
  (t, l) => { person(280, FY, .95, 1, { hair: 'M', mood: 1 }); gtaBox(760, 860, 1.1, A(t, wt(l, /gta/i) - .4, .6)); write('79,99 €', 760, 1110, 80, A(t, wt(l, /gta/i) + .1, .4), RED); const k = A(t, wt(l, /primo/i), .5); stroke(rect(440, 640, 180, 110), k, INK, 6); arrow(540, 760, 650, 820, A(t, wt(l, /primo/i) + .4, .3), BLUE); },
  (t, l) => { const to = wt(l, /ottanta/i); person(280, FY, .95, 1, { hair: 'M', mood: 1, up: t > to }); write('+80 €', 720, 760, 190, A(t, to - .1, .45), GREEN); ring(720, 760, 290, A(t, to + .4, .4), GREEN); for (let i = 0; i < 5; i++) coin(620 + i * 50, 1100 - (i % 2) * 40, 40, A(t, wt(l, /benvenuto/i) + i * .08, .25)); },
  (t, l) => { person(260, FY, .9, 1, { hair: 'M', mood: 1 }); write('GTA 6: 79,99 €', 690, 600, 80, A(t, l.t0, .45), RED); write('+80,00 €', 690, 740, 96, A(t, l.t0 + .4, .45), GREEN); stroke([[460, 820], [930, 820]], A(t, wt(l, /zero/i) - .2, .3), INK, 9);
      write('= 0,01 €', 690, 930, 120, A(t, wt(l, /centesimo/i) - .3, .45), GREEN); coin(400, 1000, 40, A(t, wt(l, /centesimo/i), .4), GREEN, '1'); write('GTA = 0 €', 260, 600 - 10, 0, 0); },
  (t, l) => { person(540, FY, .95, 1, { hair: 'M', mood: 1, up: t > wt(l, /cinquanta/i) + .5 }); const xs = [[160, 760], [540, 560], [920, 760]];
      xs.forEach(([x, y], i) => { const ti = wt(l, /inviti/i) + i * .25; person(x, y + 230, .45, A(t, ti, .5)); arrow(540, 900, lerp(540, x, .75), lerp(900, y - 30, .75), A(t, ti + .2, .3), BLUE); write('+50 €', x, y - 200, 62, A(t, wt(l, /cinquanta/i) + i * .25, .35), GREEN); }); },
  (t, l) => { bookmark(540, 820, A(t, l.t0, .6)); write('SALVA', 540, 1100, 140, A(t, wt(l, /salva/i), .4), BLUE); },
  (t, l) => { codeBox(540, 700, 1, A(t, l.t0, .4), l.t0 + .2, t); write('LINK IN BIO', 540, 1000, 110, A(t, wt(l, /link/i) - .2, .5), GREEN); arrow(540, 1250, 540, 1080, A(t, wt(l, /bio/i), .3), GREEN); },
];
function miniCode(t, i) { if (i < 2 || i === 4 || i === 11) return; X.save(); X.font = "700 44px 'JB Mono'"; X.fillStyle = INK; X.textAlign = 'center'; X.fillText(CODE, 540, 1430); X.font = `30px ${MK}`; X.fillStyle = BLUE; X.fillText('codice amico', 540, 1380); X.restore(); }

// ———— board, wipes, compose ————
const board = (() => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.fillStyle = '#fbfbf7'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(120,130,140,${.02 + hash(i) * .03})`; g.beginPath(); g.ellipse(hash(i + 1) * W, hash(i + 2) * H, 80 + hash(i + 3) * 200, 20 + hash(i + 4) * 50, hash(i) * 3, 0, TAU); g.fill(); }
  g.fillStyle = '#c9ccd2'; g.fillRect(0, 0, W, 14); g.fillRect(0, H - 14, W, 14); return c; })();
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.drawImage(board, 0, 0); PEN = null;
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    P[i](t, L[i]);
    // the eraser wipe between pages (a quick swipe across)
    const w = seg(t, L[i].t0 - .15, L[i].t0 + .05); if (i && w > 0 && w < 1 && ![8].includes(i)) { X.fillStyle = 'rgba(251,251,247,.9)'; X.fillRect(0, 0, W * (1 - w), H); }
    miniCode(t, i); hand(PEN);
    captions(X, t, CH, { y: 230 });
  }
  const EV = [{ t: 0, type: 'thump' }]; L.forEach((l, k) => { if (k && k !== 8) EV.push({ t: l.t0 - .15, type: 'whoosh' }); for (let j = 0; j < Math.min(6, l.words.length); j++) EV.push({ t: l.words[j].t0, type: 'pencil', v: .6 }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /ottanta/i, 'thump'); at(1, /zero/i, 'ding'); at(3, /conto/i, 'ding'); at(4, /questo/i, 'ding', .3); at(5, /dieci/i, 'ding'); at(7, /ottanta/i, 'coin'); at(7, /benvenuto/i, 'coin'); at(8, /centesimo/i, 'coin'); for (let i = 0; i < 3; i++) at(9, /cinquanta/i, 'coin', i * .25); at(10, /salva/i, 'pop');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Permanent Marker'", "40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
