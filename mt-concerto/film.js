// "Il biglietto del concerto me l'ha pagato Buddy" — concert venue at night: spotlights, marquee, queue; hook = stamped ticket on frame 0.
import { clamp, lerp, seg, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, NPC, person, bubble, tag, confetti, codeCard, vignette } from './kit.js';
import { phoneHow, phoneBonus, ticket, planes, coinsTo, codeEnd } from './common.js';
const FEET = 1400;
let BG; function venue() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 900); sky.addColorStop(0, '#0d0b24'); sky.addColorStop(1, '#3b1f5c'); g.fillStyle = sky; g.fillRect(0, 0, W, 1300);
  g.fillStyle = '#251a3a'; g.fillRect(60, 520, 960, 720); g.fillStyle = '#2f2248'; for (let x = 60; x < 1020; x += 80) g.fillRect(x, 520, 6, 720);
  g.fillStyle = '#16102a'; g.fillRect(300, 900, 480, 340); g.fillStyle = '#ff5d8f'; g.globalAlpha = .25; g.fillRect(300, 900, 480, 340); g.globalAlpha = 1;
  g.fillStyle = '#ffd23a'; g.fillRect(110, 820, 160, 230); g.fillRect(810, 820, 160, 230); g.fillStyle = '#2b2440'; g.font = "40px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NEON', 190, 900); g.fillText('CATS', 190, 950); g.fillText('LIVE', 890, 900); g.fillText('TOUR', 890, 950);
  g.fillStyle = '#c9ccd4'; g.fillRect(0, 1240, W, 230); g.fillStyle = '#9aa0ad'; g.fillRect(0, 1460, W, 26); g.fillStyle = '#2a2b36'; g.fillRect(0, 1486, W, 440); return c; }
function marquee(t) { fillO(() => X.roundRect(160, 640, 760, 150, 20), '#e94f5c'); for (let k = 0; k < 26; k++) { const on = (Math.floor(t * 7) + k) % 3 === 0; X.fillStyle = on ? '#fff6c2' : '#ffb02e'; X.beginPath(); X.arc(178 + k * 28.6, 654, 7, 0, TAU); X.arc(178 + k * 28.6, 776, 7, 0, TAU); X.fill(); } txt('LIVE STASERA', 540, 718, 84, '#ffffff'); }
function beams(t) { X.save(); X.globalCompositeOperation = 'lighter'; [[200, '#7fe0ff', 0], [540, '#ff5d8f', 1.5], [880, '#ffd23a', 3]].forEach(([x, c, o]) => { const a = Math.sin(t * .8 + o) * .5; X.save(); X.translate(x, 540); X.rotate(a); const g = X.createLinearGradient(0, 0, 0, -700); g.addColorStop(0, c + '66'); g.addColorStop(1, c + '00'); X.fillStyle = g; X.beginPath(); X.moveTo(-14, 0); X.lineTo(14, 0); X.lineTo(110, -700); X.lineTo(-110, -700); X.fill(); X.restore(); }); X.restore(); }
function barrier() { X.strokeStyle = '#b8bcc6'; X.lineWidth = 8; for (const x0 of [40, 700]) { X.beginPath(); X.moveTo(x0, 1300); X.lineTo(x0 + 340, 1300); X.stroke(); for (let x = x0; x <= x0 + 340; x += 85) { X.beginPath(); X.moveTo(x, 1300); X.lineTo(x, 1360); X.stroke(); } } }
function queue(t) { [[640, 0], [720, 1], [800, 2], [880, 0]].forEach(([x, k], i) => person({ x, y: 1290, s: .5, dir: -1, pal: NPC[k], smile: .8, jump: Math.abs(Math.sin(t * 3 + i)) * 6 }, t)); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; if (!BG) BG = venue(); X.drawImage(BG, 0, 0); beams(t); marquee(t); queue(t); barrier();
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const t80 = wt(L[3], /ottanta/i), tb = wt(L[0], /buddy/i), friends = i >= 4;
    person({ x: friends ? 540 : 330, y: FEET, s: 1, dir: 1, pal: TU, mood: i === 1 ? 'sus' : i >= 3 || i === 0 ? 'happy' : 'ok', smile: i === 1 ? -.5 : 1, hold: i === 2 || i === 4 ? 'phone' : null, hF: i === 2 || i === 4 ? [70, -330] : i === 0 || i === 3 ? [110, -430] : undefined, hB: i === 0 || (i === 3 && t > t80) ? [-80, -420] : undefined, jump: (i === 0 && t > .3) || (i === 3 && t > t80) ? Math.abs(Math.sin(t * 8)) * 22 : 0, lookCam: i === 0 || i === 6 }, t);
    if (i === 0) { ticket(540, 640, .95, A(t, -.3, .3), 'CONCERTO', 'INGRESSO · STASERA', '75 €', A(t, .25, .3)); tag('+80 €', 820, 880, A(t, wt(l, /ottanta/i) - .1, .3), GREEN, 80); confetti(t, .4, 30); }
    if (i === 1) { const tc = wt(l, /settantacinque/i), tz = wt(l, /zero/i); ticket(540, 620, .8, 1, 'CONCERTO', 'INGRESSO · STASERA', '75 €', 0); tag('IO: 0 €', 700, 980, A(t, tz - .1, .3), RED, 72); if (t > tc) { X.strokeStyle = RED; X.lineWidth = 0; } }
    if (i === 2) phoneHow(t, l, A(t, l.t0 - .1, .4));
    if (i === 3) { phoneBonus(t, t80, 1 - A(t, wt(l, /biglietto/i) - .3, .3)); if (t > wt(l, /biglietto/i) - .3) ticket(540, 640, .9, A(t, wt(l, /biglietto/i) - .3, .3), 'CONCERTO', 'INGRESSO · STASERA', '75 €', A(t, wt(l, /preso/i) - .1, .3)); confetti(t, t80); }
    if (friends && i < 6) { const ta = wt(L[4], /amici/i); [[170, 0, -1], [330, 1, -1], [770, 2, 1], [920, 0, 1]].forEach(([x, k, from], j) => { const u = eo(A(t, ta - .4 + j * .2, 1)), sx = x + from * 600 * (1 - u); person({ x: sx, y: FEET + 10, s: .8, dir: -from, pal: j === 3 ? NPC[1] : FR[k], walk: u < 1 ? sx / 30 : undefined, mood: i >= 5 ? 'happy' : 'ok', smile: 1 }, t); });
      if (i === 4) planes(t, wt(L[4], /codice/i), 600, 1050, [170, 330, 770, 920], 1000);
      if (i === 5) { const tc = wt(l, /cinquanta/i); [170, 330, 770, 920].forEach((x, j) => tag('+50 €', x, 880, A(t, tc + j * .2, .25), GREEN, 44)); coinsTo(t, tc, [170, 330, 770, 920], 900, 560, 980); } }
    if (i >= 4 && i <= 5) codeCard(560, 345, .5, 1, t);
    if (i === 6) codeEnd(t, l, codeCard);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'pop' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  EV.push({ t: .25, type: 'snap' }); at(0, /ottanta/i, 'cash'); at(1, /zero/i, 'boing'); at(2, /codice/i, 'ding', 1); at(2, /acquisto/i, 'pop'); at(2, /dieci/i, 'ding'); at(3, /ottanta/i, 'cash'); at(3, /preso/i, 'snap');
  for (let k = 0; k < 4; k++) at(4, /codice/i, 'pop', k * .3 + .5); for (let k = 0; k < 4; k++) at(5, /cinquanta/i, 'coin', k * .2); at(6, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
