// "Il bagarino voleva 1.290 € per una PS5. Io l'ho pagata con un codice." — outside the electronics store: the scalper's price vs. the Buddy code, then the 630 € math.
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, NPC, person, bubble, tag, confetti, codeCard, vignette } from './kit.js';
import { phoneHow, codeEnd } from './common.js';
import { FEET, SCALP, store, consoleBox, shelves, queue, calc } from './ps5kit.js';
const PALS = [...FR, ...NPC, { ...FR[0], top: '#ffd23a' }, { ...FR[1], top: '#ff8f6b' }, { ...FR[2], top: '#9b7cf0' }, { ...NPC[0], top: '#4cc3ff' }, { ...NPC[1], top: '#8ad86b' }];
let BG;
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; if (!BG) BG = store(); X.drawImage(BG, 0, 0); shelves(t, 0); queue(t);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const tc = wt(L[1], /codice/i), tb = wt(L[2], /buddy/i), t80 = wt(L[2], /ottanta/i);
    const scalp = i <= 1 || i === 5, sad = i >= 1 && (i > 1 || t > tc - .2);
    if (scalp) { person({ x: 800, y: FEET, s: 1, dir: -1, pal: SCALP, smile: sad ? -.6 : .9, mood: sad ? 'sus' : 'ok', hF: [120, -300] }, t);
      consoleBox(730, FEET - 330, .6, i === 5 ? 1 : A(t, -.4, .3), 'PS5');
      tag(sad ? '1.290 € ✗' : '1.290 €', 730, FEET - 530, A(t, -.3, .3), RED, 80);
      if (i === 0) bubble('E NON TRATTO.', 660, 620, A(t, wt(L[0], /bagarino/i) + .6, .3), 760, 820, 56); }
    person({ x: 330, y: FEET, s: 1, dir: 1, pal: TU, mood: i === 0 ? 'sus' : 'happy', smile: i === 0 ? -.4 : 1, hold: i >= 1 && i <= 4 || i === 5 ? 'phone' : null, hF: i >= 1 ? [70, -330] : [100, -300], lookCam: i === 1 || i === 5 }, t);
    if (i === 0) tag('PS5 = ESAURITA', 330, 700, A(t, wt(L[0], /PS5/i) - .2, .3), OUT, 46, '#fff');
    if (i === 1) { const a = A(t, tc - .25, .35); if (a > 0) { const k = back(clamp(a), 2.4); X.save(); X.translate(0, 0); codeCard(400, 600, .9 * k, 1, t); X.restore(); } }
    if (i === 2) { const kb = A(t, tb - .2, .35) * (1 - A(t, wt(l, /amico/i) - .3, .25)); if (kb > 0) { const k = back(clamp(kb), 2.6); X.save(); X.translate(540, 700); X.scale(k, k); fillO(() => X.arc(0, 0, 110, 0, TAU), '#ffd23a', 7); txt('B', 0, 8, 140, OUT); X.restore(); tag('BUDDY', 540, 850, kb, OUT, 56, '#ffd23a'); }
      phoneHow(t, l, A(t, wt(l, /amico/i) - .1, .4) * (1 - A(t, t80 - .2, .3))); tag('+80 €', 540, 760, A(t, t80 - .1, .3), GREEN, 140); tag('BENVENUTO', 540, 900, A(t, t80 + .1, .3), '#ffffff', 50, OUT); if (t > t80) confetti(t, t80, 30); }
    if (i === 3) { const ta = wt(l, /ottanta/i), tf = wt(l, /cinquanta/i); fillO(() => X.roundRect(110, 560, 860, 500, 36), '#ffffff', 7); txt('OGNI AMICO CHE SI ISCRIVE', 540, 610, 38, '#8a7f9c');
      for (let k = 0; k < 11; k++) { const a = back(A(t, wt(l, /amici/i) + k * .12, .25), 2.4); if (a <= 0) continue; const x = 210 + (k % 6) * 132, y = 720 + Math.floor(k / 6) * 160; X.save(); X.translate(x, y); X.scale(a, a); fillO(() => X.arc(0, 0, 54, 0, TAU), PALS[k % PALS.length].top, 5); fillO(() => X.arc(0, -8, 24, 0, TAU), PALS[k % PALS.length].skin, 4); X.restore();
        if (t > ta - .1) txt('+80 lui', x, y + 70, 24, '#4a6cf7'); if (t > tf - .1) txt('+50 a te', x, y + 98, 24, GREEN); } }
    if (i === 4) { const tu = wt(l, /undici/i), tbn = wt(l, /benvenuto/i), tt = wt(l, /seicentotrenta/i), ts = wt(l, /digital/i) - .4;
      calc(t, A(t, l.t0 - .1, .35), [['11 amici × 50 €', '550 €', OUT, A(t, tu - .1, .3)], ['Benvenuto', '80 €', OUT, A(t, tbn - .2, .3)], ['TOTALE', '630 €', GREEN, A(t, tt - .1, .3)]]);
      consoleBox(800, 1240, .6, A(t, ts - .3, .3)); tag('PS5 DIGITAL 599,99 €', 740, 1050, A(t, ts - .2, .3), '#ffffff', 46, OUT); if (t > ts + .4) tag('PAGATA ✓', 800, 1400, A(t, ts + .4, .3), GREEN, 50); }
    if (i >= 2 && i <= 4) codeCard(560, 345, .5, 1, t);
    if (i === 5) codeEnd(t, l, codeCard);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'boing' }, { t: .05, type: 'pop' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /bagarino/i, 'snap', .6); at(1, /codice/i, 'ding'); at(2, /buddy/i, 'pop'); at(2, /acquisto/i, 'pop'); at(2, /ottanta/i, 'cash');
  for (let k = 0; k < 11; k++) at(3, /amici/i, 'pop', k * .12); at(3, /cinquanta/i, 'cash'); at(4, /undici/i, 'pop'); at(4, /benvenuto/i, 'pop'); at(4, /seicentotrenta/i, 'cash'); at(5, /bagarino/i, 'boing'); at(5, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
