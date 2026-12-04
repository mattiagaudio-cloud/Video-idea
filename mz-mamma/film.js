// "Mia madre pensa che la PS5 l'abbia rubata" — living room: mom, arms crossed, stares at the new console; the son explains Buddy and the 630 € math.
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, GIRL, FR, NPC, person, bubble, tag, confetti, codeCard, vignette } from './kit.js';
import { phoneHow, heart, codeEnd } from './common.js';
import { consoleBox, calc } from './ps5kit.js';
const FEET = 1640, MOM = { ...GIRL, hair: '#4a2e22', top: '#e0566a', top2: '#c04356', pants: '#3a3f5c', pants2: '#2e3249', shoes: '#3a2a22' };
const PALS = [...FR, ...NPC, { ...FR[0], top: '#ffd23a' }, { ...FR[1], top: '#ff8f6b' }, { ...FR[2], top: '#9b7cf0' }, { ...NPC[0], top: '#4cc3ff' }, { ...NPC[1], top: '#8ad86b' }];
let BG; function room() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  g.fillStyle = '#f0e2c8'; g.fillRect(0, 0, W, 1450); g.fillStyle = '#e6d4b4'; for (let x = 0; x < W; x += 120) g.fillRect(x, 0, 60, 1450);
  g.fillStyle = '#ffffff'; g.fillRect(60, 560, 260, 300); g.fillStyle = '#9fd4ff'; g.fillRect(76, 576, 228, 268); g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.beginPath(); g.moveTo(190, 576); g.lineTo(190, 844); g.stroke();
  g.fillStyle = '#a8754f'; g.fillRect(760, 620, 220, 160); g.fillStyle = '#ffe9a8'; g.fillRect(776, 636, 188, 128); g.fillStyle = '#e0566a'; g.beginPath(); g.arc(870, 700, 40, 0, TAU); g.fill();
  g.fillStyle = '#6d9c6a'; g.fillRect(0, 1060, W, 10); g.fillStyle = '#4f8a5a'; g.beginPath(); g.roundRect(360, 1080, 560, 180, 30); g.fill(); g.fillStyle = '#5f9c69'; g.beginPath(); g.roundRect(330, 1180, 620, 160, 30); g.fill();
  g.fillStyle = '#8b5a3c'; g.fillRect(0, 1450, W, 500); g.fillStyle = '#7b4e33'; for (let x = 0; x < W; x += 90) g.fillRect(x, 1450, 4, 500); return c; }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; if (!BG) BG = room(); X.drawImage(BG, 0, 0);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const tr = wt(L[0], /rubata/i), tb = wt(L[1], /buddy/i), tbank = wt(L[1], /banca/i);
    const momMood = i === 0 ? 'sus' : i === 1 ? 'wide' : 'happy', crossed = i === 0;
    const showPeople = i <= 1 || i === 5;
    if (showPeople) {
      person({ x: 800, y: FEET, s: 1.1, dir: -1, pal: MOM, mood: momMood, smile: i === 5 ? 1 : -.5, hF: crossed ? [30, -330] : i === 5 ? [70, -330] : [90, -300], hB: crossed ? [40, -320] : undefined, hold: i === 5 ? 'phone' : null }, t);
      person({ x: 300, y: FEET, s: 1.15, dir: 1, pal: TU, mood: i === 0 ? 'sus' : 'happy', smile: i === 0 ? .2 : 1, hF: [120, -360], hB: [-40, -360], lookCam: i >= 1, hold: null }, t);
      if (i <= 1) consoleBox(420, FEET - 400, .7, A(t, -.4, .3));
      if (i === 0) { bubble('L\'HAI RUBATA?!', 700, 760, A(t, -.4, .3), 790, 1000, 60); tag('NUOVA PS5', 420, FEET - 660, A(t, tr - .2, .3), RED, 46); }
      if (i === 1) { tag('ME L\'HA PAGATA UNA BANCA', 540, 640, A(t, tbank - .2, .3), '#ffffff', 50, OUT);
        if (t > tb - .2) { const k = back(A(t, tb - .2, .35), 2.6); X.save(); X.translate(540, 820); X.scale(k, k); fillO(() => X.arc(0, 0, 100, 0, TAU), '#ffd23a', 7); txt('B', 0, 8, 130, OUT); X.restore(); tag('BUDDY', 540, 960, A(t, tb, .3), OUT, 54, '#ffd23a'); } }
      if (i === 5) { const tt = wt(l, /tranquilla/i); for (let k = 0; k < 6; k++) { const u = ((t - tt) * .5 + k / 6) % 1; if (t < tt) break; X.globalAlpha = 1 - u; heart(700 + hash(k) * 200, 1000 - u * 300, 20); X.globalAlpha = 1; } codeEnd(t, l, codeCard); }
    } else {
      person({ x: 330, y: FEET, s: 1.2, dir: 1, pal: TU, mood: 'happy', smile: 1, hold: 'phone', hF: [70, -330] }, t);
      if (i === 2) { const t80 = wt(l, /ottanta/i); phoneHow(t, l, A(t, l.t0 - .1, .4) * (1 - A(t, t80 - .2, .3))); tag('+80 €', 600, 700, A(t, t80 - .1, .3), GREEN, 140); tag('BENVENUTO', 600, 840, A(t, t80 + .1, .3), '#ffffff', 50, OUT); if (t > t80) confetti(t, t80, 30); }
      if (i === 3) { const ta = wt(l, /ottanta/i), tc = wt(l, /cinquanta/i); fillO(() => X.roundRect(110, 560, 860, 500, 36), '#ffffff', 7); txt('OGNI AMICO CHE SI ISCRIVE', 540, 610, 38, '#8a7f9c');
        for (let k = 0; k < 11; k++) { const a = back(A(t, wt(l, /codice/i) + k * .12, .25), 2.4); if (a <= 0) continue; const x = 210 + (k % 6) * 132, y = 720 + Math.floor(k / 6) * 160; X.save(); X.translate(x, y); X.scale(a, a); fillO(() => X.arc(0, 0, 54, 0, TAU), PALS[k % PALS.length].top, 5); fillO(() => X.arc(0, -8, 24, 0, TAU), PALS[k % PALS.length].skin, 4); X.restore();
          if (t > ta - .1) txt('+80 lui', x, y + 70, 24, '#4a6cf7'); if (t > tc - .1) txt('+50 a te', x, y + 98, 24, GREEN); } }
      if (i === 4) { const tu = wt(l, /undici/i), tbn = wt(l, /benvenuto/i), tt = wt(l, /seicentotrenta/i), ts = wt(l, /costa/i) + .3;
        calc(t, A(t, l.t0 - .1, .35), [['11 amici × 50 €', '550 €', OUT, A(t, tu - .1, .3)], ['Benvenuto', '80 €', OUT, A(t, tbn - .2, .3)], ['TOTALE', '630 €', GREEN, A(t, tt - .1, .3)]]);
        consoleBox(800, 1300, .6, A(t, ts - .3, .3)); tag('PS5 DIGITAL 599,99 €', 740, 1100, A(t, ts - .2, .3), '#ffffff', 46, OUT); if (t > ts + .3) tag('PAGATA ✓', 800, 1470, A(t, ts + .3, .3), GREEN, 50); } }
    if (i >= 2 && i <= 4) codeCard(560, 345, .5, 1, t);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'boing' }, { t: .05, type: 'pop' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /rubata/i, 'snap'); at(1, /banca/i, 'pop'); at(1, /buddy/i, 'ding'); at(2, /codice/i, 'ding', 1); at(2, /acquisto/i, 'pop'); at(2, /ottanta/i, 'cash');
  for (let k = 0; k < 11; k++) at(3, /codice/i, 'pop', k * .12); at(3, /cinquanta/i, 'cash'); at(4, /undici/i, 'pop'); at(4, /benvenuto/i, 'pop'); at(4, /seicentotrenta/i, 'cash'); at(5, /tranquilla/i, 'ding'); at(5, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
