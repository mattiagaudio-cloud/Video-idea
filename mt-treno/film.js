// "Il treno per tornare a casa a Natale me l'ha pagato Buddy" — railway platform in December: departures board, clock, train; hook = stamped train ticket on frame 0.
import { clamp, lerp, seg, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, NPC, person, bubble, tag, confetti, codeCard, vignette } from './kit.js';
import { phoneHow, phoneBonus, ticket, planes, coinsTo, codeEnd } from './common.js';
const FEET = 1330;
let BG; function station() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  g.fillStyle = '#d9e2ef'; g.fillRect(0, 0, W, 1300); const sky = g.createLinearGradient(0, 300, 0, 900); sky.addColorStop(0, '#9fb8dc'); sky.addColorStop(1, '#e6eef8'); g.fillStyle = sky; g.fillRect(0, 300, W, 600);
  g.strokeStyle = '#5a6478'; g.lineWidth = 14; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(135 + k * 270, 900, 135, Math.PI, 0); g.stroke(); } g.fillStyle = '#5a6478'; g.fillRect(0, 290, W, 24); for (let k = 0; k <= 4; k++) g.fillRect(k * 270 - 8, 300, 16, 1000);
  g.fillStyle = '#c4ccd8'; g.fillRect(0, 900, W, 320); g.fillStyle = '#b3bcca'; g.fillRect(0, 1140, W, 80);
  g.fillStyle = '#9aa3b2'; g.fillRect(0, 1220, W, 40); g.fillStyle = '#ffd23a'; g.fillRect(0, 1262, W, 14); g.fillStyle = '#d3d8e0'; g.fillRect(0, 1276, W, 230); g.fillStyle = '#6a6f7c'; g.fillRect(0, 1506, W, 420); g.fillStyle = '#4a4f5c'; for (let y = 1560; y < H; y += 90) g.fillRect(0, y, W, 14);
  return c; }
function board(t) { fillO(() => X.roundRect(160, 470, 760, 300, 18), '#1d2333'); txt('PARTENZE', 540, 512, 40, '#ffd23a'); const R = [['18:40', 'NAPOLI C.LE', '7'], ['19:05', 'BARI C.LE', '3'], ['19:20', 'PALERMO', '5'], ['19:45', 'REGGIO C.', '9']];
  R.forEach(([h, d, b], k) => { const y = 570 + k * 52; X.font = "700 32px 'JB Mono'"; X.textAlign = 'left'; X.fillStyle = '#ffd23a'; X.fillText(h, 190, y); X.fillStyle = '#ffffff'; const flip = Math.floor(t * 10 + k * 3) % 40 < 2; X.fillText(flip ? '··········' : d, 330, y); X.textAlign = 'right'; X.fillStyle = '#7fe0ff'; X.fillText(b, 890, y); }); }
function clock(t) { X.save(); X.translate(540, 380); fillO(() => X.arc(0, 0, 62, 0, TAU), '#ffffff', 7); X.strokeStyle = OUT; X.lineCap = 'round'; const m = t * .9, h = 6.5 + t / 60; X.lineWidth = 7; X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.sin(h / 12 * TAU) * 30, -Math.cos(h / 12 * TAU) * 30); X.stroke(); X.lineWidth = 5; X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.sin(m) * 46, -Math.cos(m) * 46); X.stroke(); X.restore(); }
function train(x) { X.save(); X.translate(x, 0); for (let c = 0; c < 3; c++) { const cx = c * 760; fillO(() => X.roundRect(cx, 900, 740, 330, c === 0 ? [160, 30, 30, 30] : 30), '#e94f5c', 7); X.fillStyle = '#ffffff'; X.fillRect(cx + 10, 1120, 720, 30); for (let w = 0; w < 5; w++) fillO(() => X.roundRect(cx + 90 + w * 125, 960, 96, 100, 16), '#bfe6ff', 5); for (const wx of [cx + 120, cx + 620]) fillO(() => X.arc(wx, 1230, 30, 0, TAU), '#2a2a33', 5); } X.restore(); }
function suitcase(x, y, s, col, gifts = 0) { X.save(); X.translate(x, y); X.scale(s, s); fillO(() => X.roundRect(-60, -150, 120, 150, 16), col); X.strokeStyle = OUT; X.lineWidth = 6; X.beginPath(); X.moveTo(-24, -150); X.lineTo(-24, -190); X.lineTo(24, -190); X.lineTo(24, -150); X.stroke(); for (const wx of [-40, 40]) fillO(() => X.arc(wx, 4, 10, 0, TAU), '#2a2a33', 4);
  if (gifts > 0) { const k = back(clamp(gifts), 2.4); X.save(); X.translate(0, -150); X.scale(k, k); [['#ffd23a', -30, 0], ['#4cc3ff', 30, 0], ['#ff5d8f', 0, -60]].forEach(([c, gx, gy]) => { fillO(() => X.roundRect(gx - 34, gy - 60, 68, 60, 6), c, 5); X.fillStyle = '#ffffff'; X.fillRect(gx - 6, gy - 60, 12, 60); }); X.restore(); } X.restore(); }
function snowOut(t) { X.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 40; i++) { const x = hash(i) * W, y = 320 + (hash(i + 4) * 580 + t * (40 + hash(i + 2) * 50)) % 580; X.beginPath(); X.arc(x, y, 2 + hash(i + 6) * 3, 0, TAU); X.fill(); } }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; if (!BG) BG = station(); X.drawImage(BG, 0, 0); snowOut(t);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const t80 = wt(L[3], /ottanta/i), arrive = eo(A(t, L[3].t0 - .4, 2.2)), leave = A(t, L[6].t0, 3);
    if (arrive > 0) train(lerp(1200, -40, arrive) - ei(leave) * 2600); board(t); clock(t);
    [[60, 0], [-45, 2]].forEach(([v, k], j) => { const span = 1500, x = ((t * v + j * 650) % span + span) % span - 210; person({ x, y: 1250, s: .5, dir: Math.sign(v), walk: t * 7 + k, pal: NPC[k], hold: 'bag' }, t); });
    const room = i >= 4 && i <= 5;
    suitcase(room ? 640 : 540, FEET, 1, '#4cc3ff', i === 5 ? A(t, wt(L[5], /regali/i) - .2, .3) : 0);
    person({ x: room ? 520 : 400, y: FEET, s: 1, dir: 1, pal: TU, mood: i === 1 ? 'sus' : i === 0 || i >= 3 ? 'happy' : 'ok', smile: i === 1 ? -.4 : 1, hold: i === 2 || i === 4 ? 'phone' : null, hF: i === 2 || i === 4 ? [70, -330] : [110, -250], jump: i === 3 && t > t80 ? Math.abs(Math.sin((t - t80) * 8)) * 20 : 0, lookCam: i === 6 }, t);
    if (room) { const ta = wt(L[4], /coinquilini/i); [[170, 0, -1], [880, 1, 1], [330, 2, -1]].forEach(([x, k, from], j) => { const u = eo(A(t, ta - .5 + j * .2, 1)), sx = x + from * 600 * (1 - u); suitcase(sx + 70 * -from, FEET + 20, .7, ['#ff8fb1', '#8ad86b', '#ffd23a'][j]); person({ x: sx, y: FEET + 20, s: .8, dir: -from, pal: FR[k], walk: u < 1 ? sx / 30 : undefined, mood: 'happy', smile: 1 }, t); });
      if (i === 4) { planes(t, ta, 600, 1000, [170, 330, 880], 1000); const tc = wt(L[4], /cinquanta/i); [170, 330, 880].forEach((x, j) => tag('+50 €', x, 880, A(t, tc + j * .2, .25), GREEN, 44)); coinsTo(t, tc, [170, 330, 880], 900, 540, 980); } }
    if (i === 0) ticket(540, 1060 - 400, .95, A(t, -.3, .3), 'TRENO', 'ROMA → CASA · 23 DIC', '80 €', A(t, .25, .3));
    if (i === 1) { tag('FUORISEDE', 540, 700, A(t, wt(l, /fuorisede/i) - .1, .3), '#ffffff', 64, OUT); tag('SUL CONTO: 4,20 €', 700, 900, A(t, wt(l, /conto/i) - .1, .3), RED, 56); }
    if (i === 2) phoneHow(t, l, A(t, l.t0 - .1, .4));
    if (i === 3) { const tp = wt(l, /biglietto/i); phoneBonus(t, t80, 1 - A(t, tp - .3, .3)); if (t > tp - .3) ticket(540, 640, .9, A(t, tp - .3, .3), 'TRENO', 'ROMA → CASA · 23 DIC', '80 €', A(t, wt(l, /pagato/i) - .1, .3)); confetti(t, t80); }
    if (i === 5) { tag('+ REGALI', 760, 760, A(t, wt(l, /regali/i) - .1, .3), GREEN, 64); confetti(t, wt(l, /regali/i), 30); }
    if (i >= 4 && i <= 5) codeCard(560, 345, .5, 1, t);
    if (i === 6) codeEnd(t, l, codeCard);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const ei = u => u * u * (3 - 2 * u);
  const EV = [{ t: 0, type: 'pop' }, { t: .25, type: 'snap' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /ottanta/i, 'cash'); at(1, /fuorisede/i, 'pop'); at(1, /conto/i, 'boing'); at(2, /codice/i, 'ding', 1); at(2, /acquisto/i, 'pop'); at(2, /dieci/i, 'ding'); at(3, /ottanta/i, 'cash'); at(3, /pagato/i, 'snap');
  for (let k = 0; k < 3; k++) at(4, /coinquilini/i, 'pop', k * .3 + .5); for (let k = 0; k < 3; k++) at(4, /cinquanta/i, 'coin', k * .2); at(5, /regali/i, 'ding'); at(6, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
