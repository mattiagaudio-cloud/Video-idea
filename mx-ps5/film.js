// "La mia PS5 me l'hanno pagata 11 amici" — opens on the payoff (console held up, 11 friends cheering), then the scalper, then the Buddy math.
import { clamp, lerp, seg, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, NPC, person, tag, coin, confetti, codeCard, vignette } from './kit.js';
import { phoneHow, codeEnd } from './common.js';
import { FEET, SCALP, store, consoleBox, shelves, queue, calc } from './ps5kit.js';
const PALS = [...FR, ...NPC, { ...FR[0], top: '#ffd23a', top2: '#e0b520' }, { ...FR[1], top: '#ff8f6b', top2: '#e0704f' }, { ...FR[2], top: '#9b7cf0', top2: '#7c5fd4' }, { ...NPC[0], top: '#4cc3ff', top2: '#2fa2dc' }, { ...NPC[1], top: '#8ad86b', top2: '#6cba4f' }];
// 11 friends around the hero: back row (small) and front row
const CROWD = [[90, 1300, .62], [215, 1290, .62], [340, 1285, .62], [740, 1285, .62], [865, 1290, .62], [990, 1300, .62], [120, 1470, .78], [270, 1480, .78], [810, 1480, .78], [960, 1470, .78], [540, 1520, .5]];
let LR; function living() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  g.fillStyle = '#3b3560'; g.fillRect(0, 0, W, 1250); g.fillStyle = '#433c6b'; for (let x = 0; x < W; x += 120) g.fillRect(x, 0, 60, 1250);
  g.fillStyle = '#5a4a3a'; g.fillRect(0, 1250, W, 680); g.fillStyle = '#4d3f31'; for (let y = 1250; y < H; y += 70) g.fillRect(0, y, W, 5);
  g.fillStyle = '#e94f5c'; g.beginPath(); g.ellipse(540, 1480, 470, 120, 0, 0, TAU); g.fill(); g.fillStyle = '#ff6f7a'; g.beginPath(); g.ellipse(540, 1480, 380, 90, 0, 0, TAU); g.fill();
  g.fillStyle = '#2a2233'; g.fillRect(250, 1050, 580, 120); g.fillStyle = '#1d1828'; g.fillRect(270, 1070, 540, 80); return c; }
function tv(t, on) { fillO(() => X.roundRect(200, 560, 680, 420, 20), '#14121c'); X.save(); X.beginPath(); X.rect(222, 582, 636, 376); X.clip();
  const g = X.createLinearGradient(0, 582, 0, 958); g.addColorStop(0, on ? '#ff8a6b' : '#202030'); g.addColorStop(1, on ? '#7a3f9a' : '#151522'); X.fillStyle = g; X.fillRect(222, 582, 636, 376);
  if (on) { X.fillStyle = '#ffd56b'; X.beginPath(); X.arc(540, 820, 70, 0, TAU); X.fill(); X.fillStyle = '#2a1840'; for (let k = 0; k < 9; k++) { const h = 80 + hash(k) * 140; X.fillRect(222 + k * 72, 958 - h, 60, h); } X.fillStyle = '#1b5e3a'; for (const px of [300, 780]) { X.fillRect(px, 820, 10, 140); X.beginPath(); X.ellipse(px, 820, 50, 16, -.3, 0, TAU); X.ellipse(px + 10, 815, 50, 16, .4, 0, TAU); X.fill(); }
    const cx = 222 + ((t * 160) % 760) - 60; X.fillStyle = '#ff5d8f'; X.beginPath(); X.roundRect(cx, 920, 90, 28, 8); X.fill(); }
  X.restore(); X.fillStyle = 'rgba(255,255,255,.08)'; X.beginPath(); X.moveTo(240, 590); X.lineTo(420, 590); X.lineTo(300, 950); X.lineTo(240, 950); X.fill(); }
function rays(t, x, y, a) { if (a <= 0) return; X.save(); X.translate(x, y); X.rotate(t * .4); X.globalAlpha = .35 * clamp(a); X.fillStyle = '#ffe27a'; for (let k = 0; k < 12; k++) { X.rotate(TAU / 12); X.beginPath(); X.moveTo(0, 0); X.lineTo(-40, -420); X.lineTo(40, -420); X.closePath(); X.fill(); } X.restore(); }
function crowd(t, a, tags = 0, play = false) { CROWD.forEach(([x, y, s], k) => { const p = A(t, -.8 + k * .05, .25) * a; if (p <= 0) return; const jump = play ? 0 : Math.abs(Math.sin(t * 7 + k * 1.3)) * 18 * s;
  person({ x, y, s: s * back(clamp(p), 2), dir: x < 540 ? 1 : -1, pal: PALS[k % PALS.length], mood: 'happy', smile: 1, hF: play ? [70, -330] : [70, -520], hB: play ? undefined : [-70, -520], hold: play ? 'phone' : null, jump }, t);
  if (tags > 0) tag('+80 €', x, y - 470 * s, A(t, tags + k * .08, .2), GREEN, 34); }); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1;
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const home = i <= 1 || i === 6;
    if (home) { if (!LR) LR = living(); X.drawImage(LR, 0, 0); tv(t, i === 6 || t > .3); rays(t, 540, 760, i <= 1 ? 1 : 0);
      if (i <= 1) { const tu = wt(L[0], /undici/i), tg = wt(L[1], /guadagnato/i);
        person({ x: 540, y: 1400, s: 1.05, dir: 1, pal: TU, mood: 'happy', smile: 1, hF: [70, -470], hB: [-50, -470], jump: Math.abs(Math.sin(t * 6)) * 16, lookCam: true }, t);
        consoleBox(552, 830 - Math.abs(Math.sin(t * 6)) * 16, .85, A(t, -.3, .3)); crowd(t, 1, i === 1 ? tg - .3 : 0); confetti(t, 0, 40);
        tag('PAGATA DA 11 AMICI', 540, 560, A(t, tu - .1, .3), '#ffd23a', 62, OUT); }
      if (i === 6) { person({ x: 540, y: 1400, s: 1, dir: 1, pal: TU, mood: 'happy', smile: 1, hold: 'phone', hF: [70, -330] }, t); crowd(t, 1, 0, true); codeEnd(t, l, codeCard); } }
    else { if (!BG) BG = store(); X.drawImage(BG, 0, 0); shelves(t, 0); queue(t);
      const tb = wt(L[2], /buddy/i);
      if (i === 2) { person({ x: 800, y: FEET, s: 1, dir: -1, pal: SCALP, smile: .9, hF: [120, -300] }, t); consoleBox(730, FEET - 330, .6, 1, 'PS5 PRO'); tag(t > tb - .3 ? '1.290 € ✗' : '1.290 €', 730, FEET - 520, A(t, l.t0, .3), RED, 60); }
      person({ x: 330, y: FEET, s: 1, dir: 1, pal: TU, mood: i === 2 && t < tb ? 'sus' : 'happy', smile: 1, hold: i >= 3 ? 'phone' : null, hF: i >= 3 ? [70, -330] : [100, -300], lookCam: i === 2 && t > tb - .2 }, t);
      if (i === 2 && t > tb - .2) { const k = back(A(t, tb - .2, .35), 2.6); X.save(); X.translate(330, 700); X.scale(k, k); fillO(() => X.arc(0, 0, 90, 0, TAU), '#ffd23a', 7); txt('B', 0, 6, 110, OUT); X.restore(); tag('BUDDY', 330, 830, A(t, tb, .3), OUT, 46, '#ffd23a'); }
      if (i === 3) { const t80 = wt(l, /ottanta/i); phoneHow(t, l, A(t, l.t0 - .1, .4) * (1 - A(t, t80 - .2, .3))); tag('+80 €', 540, 760, A(t, t80 - .1, .3), GREEN, 140); if (t > t80) confetti(t, t80, 30); }
      if (i === 4) { const ta = wt(l, /ottanta/i), tc = wt(l, /cinquanta/i); fillO(() => X.roundRect(110, 560, 860, 500, 36), '#ffffff', 7); txt('OGNI AMICO CHE SI ISCRIVE', 540, 610, 38, '#8a7f9c');
        for (let k = 0; k < 11; k++) { const a = back(A(t, l.t0 + .2 + k * .12, .25), 2.4); if (a <= 0) continue; const x = 210 + (k % 6) * 132, y = 720 + Math.floor(k / 6) * 160; X.save(); X.translate(x, y); X.scale(a, a); fillO(() => X.arc(0, 0, 54, 0, TAU), PALS[k % PALS.length].top, 5); fillO(() => X.arc(0, -8, 24, 0, TAU), PALS[k % PALS.length].skin, 4); X.restore();
          if (t > ta - .1) txt('+80 lui', x, y + 70, 24, '#4a6cf7'); if (t > tc - .1) txt('+50 a te', x, y + 98, 24, GREEN); } }
      if (i === 5) { const tu = wt(l, /undici/i), to = wt(l, /ottanta/i), tt = wt(l, /seicentotrenta/i), ts = wt(l, /costa/i) + .3;
        calc(t, A(t, l.t0 - .1, .35), [['11 amici × 50 €', '550 €', OUT, A(t, tu - .1, .3)], ['I tuoi', '80 €', OUT, A(t, to - .2, .3)], ['TOTALE', '630 €', GREEN, A(t, tt - .1, .3)]]);
        consoleBox(800, 1240, .6, A(t, ts - .3, .3)); tag('PS5 DIGITAL 599,99 €', 760, 1050, A(t, ts - .2, .3), '#ffffff', 46, OUT); if (t > ts + .3) tag('PAGATA ✓', 800, 1400, A(t, ts + .3, .3), GREEN, 50); } }
    if (i >= 3 && i <= 5) codeCard(560, 345, .5, 1, t);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'cash' }, { t: .05, type: 'pop' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /undici/i, 'ding'); for (let k = 0; k < 6; k++) at(1, /guadagnato/i, 'coin', -.3 + k * .12); at(2, /bagarini/i, 'boing'); at(2, /buddy/i, 'snap'); at(3, /codice/i, 'ding', 1); at(3, /acquisto/i, 'pop'); at(3, /ottanta/i, 'cash');
  for (let k = 0; k < 11; k++) EV.push({ t: L[4].t0 + .2 + k * .12, type: 'pop' }); at(4, /cinquanta/i, 'cash'); at(5, /undici/i, 'pop'); at(5, /ottanta/i, 'pop'); at(5, /seicentotrenta/i, 'cash'); at(6, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
let BG;
