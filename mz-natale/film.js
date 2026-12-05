// "Quest'anno a mio fratello regalo una PS5. E non la pago io." — Christmas living room: a giant wrapped gift, the little brother bouncing; Buddy pays, the gift opens at the end.
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, NPC, person, tag, confetti, codeCard, vignette } from './kit.js';
import { phoneHow, codeEnd } from './common.js';
import { consoleBox, calc } from './ps5kit.js';
const FEET = 1640, BRO = { ...FR[2], top: '#4cc3ff', top2: '#2fa2dc', style: 'curly', hair: '#3a2a22' };
const PALS = [...FR, ...NPC, { ...FR[0], top: '#ffd23a' }, { ...FR[1], top: '#ff8f6b' }, { ...FR[2], top: '#9b7cf0' }, { ...NPC[0], top: '#4cc3ff' }, { ...NPC[1], top: '#8ad86b' }];
let BG; function room() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  g.fillStyle = '#7a2a35'; g.fillRect(0, 0, W, 1450); g.fillStyle = '#6d2430'; for (let x = 0; x < W; x += 120) g.fillRect(x, 0, 60, 1450);
  g.fillStyle = '#ffffff'; g.fillRect(640, 560, 340, 330); g.fillStyle = '#1d2a5a'; g.fillRect(656, 576, 308, 298); g.fillStyle = '#fff'; for (let k = 0; k < 26; k++) { g.beginPath(); g.arc(660 + hash(k) * 300, 580 + hash(k + 4) * 290, 3 + hash(k + 9) * 4, 0, TAU); g.fill(); } g.fillRect(656, 840, 308, 34);
  g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.beginPath(); g.moveTo(810, 576); g.lineTo(810, 874); g.moveTo(656, 725); g.lineTo(964, 725); g.stroke();
  // tree
  g.fillStyle = '#6b4226'; g.fillRect(170, 1300, 60, 150); g.fillStyle = '#2f8a4e'; for (let k = 0; k < 4; k++) { const y = 700 + k * 160, w = 120 + k * 70; g.beginPath(); g.moveTo(200, y - 40); g.lineTo(200 + w, y + 180); g.lineTo(200 - w, y + 180); g.closePath(); g.fill(); }
  g.fillStyle = '#ffd23a'; g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 22 : 52; g.lineTo(200 + Math.cos(a) * r, 650 + Math.sin(a) * r); } g.fill();
  g.fillStyle = '#8b5a3c'; g.fillRect(0, 1450, W, 500); g.fillStyle = '#7b4e33'; for (let x = 0; x < W; x += 90) g.fillRect(x, 1450, 4, 500); return c; }
function baubles(t) { [[150, 900, '#ff5d8f'], [260, 1000, '#4cc3ff'], [120, 1160, '#ffd23a'], [300, 1240, '#ff5d8f'], [200, 1080, '#ffffff'], [70, 1320, '#8ad86b'], [330, 1350, '#ffd23a']].forEach(([x, y, c], k) => { X.fillStyle = (Math.floor(t * 3) + k) % 3 ? c : '#fff6c8'; X.beginPath(); X.arc(x, y, 18, 0, TAU); X.fill(); }); }
function gift(x, y, s, lid, label) { X.save(); X.translate(x, y); X.scale(s, s); fillO(() => X.roundRect(-150, -170, 300, 260, 14), '#e0344a', 7); X.fillStyle = '#ffd23a'; X.fillRect(-22, -170, 44, 260);
  if (label) { X.save(); X.translate(110, -40); X.rotate(.2); fillO(() => X.roundRect(-70, -32, 140, 64, 10), '#fff', 4); txt(label, 0, 2, 30, RED); X.restore(); }
  X.save(); X.translate(0, -170 - lid * 380); X.rotate(lid * -.6); fillO(() => X.roundRect(-165, -50, 330, 56, 12), '#ff4b5c', 7); X.fillStyle = '#ffd23a'; X.fillRect(-22, -50, 44, 56);
  for (const sx of [-1, 1]) fillO(() => X.ellipse(sx * 46, -76, 50, 30, sx * .4, 0, TAU), '#ffd23a', 6); fillO(() => X.arc(0, -66, 20, 0, TAU), '#e0b520', 5); X.restore(); X.restore(); }
function snow(t) { X.fillStyle = 'rgba(255,255,255,.8)'; for (let k = 0; k < 30; k++) { const x = (hash(k) * W + Math.sin(t + k) * 30) % W, y = (hash(k + 3) * 1450 + t * 90) % 1450; X.beginPath(); X.arc(x, y, 4, 0, TAU); X.fill(); } }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; if (!BG) BG = room(); X.drawImage(BG, 0, 0); baubles(t); snow(t);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const tnon = wt(L[0], /pago/i), tb = wt(L[1], /buddy/i), tfr = wt(L[5], /fratellino/i), tam = wt(L[5], /amici/i), tcod = wt(L[5], /codice/i);
    const home = i <= 1 || i === 5;
    if (home) { const open = i === 5 ? eo(A(t, tfr + .3, .6)) : 0, hop = Math.abs(Math.sin(t * 7)) * 24;
      person({ x: 820, y: FEET, s: .78, dir: -1, pal: BRO, mood: open > .5 ? 'wide' : 'happy', smile: 1, hF: [150, -470], hB: [-150, -470], jump: hop }, t);
      person({ x: 300, y: FEET, s: 1.12, dir: 1, pal: TU, mood: 'happy', smile: 1, lookCam: true, hF: [130, -300] }, t);
      gift(560, FEET - 60, .9, open, 'PS5'); if (open > .3) consoleBox(560, FEET - 330, .6, A(t, tfr + .5, .3));
      if (i === 0) { tag('PER MIO FRATELLO', 640, 960, A(t, -.4, .3), '#ffffff', 48, OUT); tag('E NON LA PAGO IO', 540, 640, A(t, tnon - .2, .3), RED, 66); }
      if (i === 1) { const k = back(A(t, tb - .2, .35), 2.6); if (k > 0) { X.save(); X.translate(540, 680); X.scale(k, k); fillO(() => X.arc(0, 0, 110, 0, TAU), '#ffd23a', 7); txt('B', 0, 8, 140, OUT); X.restore(); } tag('LA PAGA BUDDY', 540, 840, A(t, tb, .3), OUT, 58, '#ffd23a'); }
      if (i === 5) { if (t > tfr + .3) confetti(t, tfr + .3, 40); tag('GRAZIE AMICI ❤', 560, 980, A(t, tam - .2, .3) * (1 - A(t, tcod - .3, .2)), GREEN, 58); if (t > tcod - .1) codeEnd(t, { ...l, t0: tcod - .1 }, codeCard); } }
    else {
      person({ x: 300, y: FEET, s: 1.12, dir: 1, pal: TU, mood: 'happy', smile: 1, hold: 'phone', hF: [70, -330] }, t); gift(800, FEET - 60, .6, 0, 'PS5');
      if (i === 2) { const t80 = wt(l, /ottanta/i); phoneHow(t, l, A(t, l.t0 - .1, .4) * (1 - A(t, t80 - .2, .3))); tag('+80 €', 600, 700, A(t, t80 - .1, .3), GREEN, 140); tag('BENVENUTO', 600, 840, A(t, t80 + .1, .3), '#ffffff', 50, OUT); if (t > t80) confetti(t, t80, 30); }
      if (i === 3) { const ta = wt(l, /ottanta/i), tc = wt(l, /cinquanta/i); fillO(() => X.roundRect(110, 560, 860, 500, 36), '#ffffff', 7); txt('OGNI AMICO CHE SI ISCRIVE', 540, 610, 38, '#8a7f9c');
        for (let k = 0; k < 11; k++) { const a = back(A(t, wt(l, /codice/i) + k * .12, .25), 2.4); if (a <= 0) continue; const x = 210 + (k % 6) * 132, y = 720 + Math.floor(k / 6) * 160; X.save(); X.translate(x, y); X.scale(a, a); fillO(() => X.arc(0, 0, 54, 0, TAU), PALS[k % PALS.length].top, 5); fillO(() => X.arc(0, -8, 24, 0, TAU), PALS[k % PALS.length].skin, 4); X.restore();
          if (t > ta - .1) txt('+80 lui', x, y + 70, 24, '#4a6cf7'); if (t > tc - .1) txt('+50 a te', x, y + 98, 24, GREEN); } }
      if (i === 4) { const tu = wt(l, /undici/i), tbn = wt(l, /benvenuto/i), tt = wt(l, /seicentotrenta/i), ts = wt(l, /costa/i) + .3;
        calc(t, A(t, l.t0 - .1, .35), [['11 amici × 50 €', '550 €', OUT, A(t, tu - .1, .3)], ['Benvenuto', '80 €', OUT, A(t, tbn - .2, .3)], ['TOTALE', '630 €', GREEN, A(t, tt - .1, .3)]]);
        tag('PS5 DIGITAL 599,99 €', 700, 1110, A(t, ts - .2, .3), '#ffffff', 46, OUT); if (t > ts + .3) { tag('REGALO PAGATO ✓', 760, 1230, A(t, ts + .3, .3), GREEN, 52); confetti(t, ts + .3, 30); } } }
    if (i >= 2 && i <= 4) codeCard(560, 345, .5, 1, t);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'ding' }, { t: .1, type: 'pop' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /ps5/i, 'pop'); at(0, /pago/i, 'boing'); at(1, /buddy/i, 'ding'); at(2, /codice/i, 'ding', 1); at(2, /acquisto/i, 'pop'); at(2, /ottanta/i, 'cash');
  for (let k = 0; k < 11; k++) at(3, /codice/i, 'pop', k * .12); at(3, /cinquanta/i, 'cash'); at(4, /undici/i, 'pop'); at(4, /benvenuto/i, 'pop'); at(4, /seicentotrenta/i, 'cash'); at(4, /costa/i, 'ding', .6);
  at(5, /fratellino/i, 'snap', .3); at(5, /fratellino/i, 'cash', .5); at(5, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
