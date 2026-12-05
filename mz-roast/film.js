// Roast meme: a grumpy piggy bank insults the viewer ("Ehi, morto di fame. Ancora senza PS5?") and tells them to use Buddy.
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, FR, NPC, tag, confetti, codeCard, vignette, talking } from './kit.js';
import { phoneHow, codeEnd } from './common.js';
import { consoleBox, calc } from './ps5kit.js';
const PALS = [...FR, ...NPC, { ...FR[0], top: '#ffd23a' }, { ...FR[1], top: '#ff8f6b' }, { ...FR[2], top: '#9b7cf0' }, { ...NPC[0], top: '#4cc3ff' }, { ...NPC[1], top: '#8ad86b' }];
const PINK = '#ff9fb8', PINK2 = '#f07f9c';
let BG; function room() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  g.fillStyle = '#1b1830'; g.fillRect(0, 0, W, H); const sp = g.createRadialGradient(540, 1250, 60, 540, 1250, 720); sp.addColorStop(0, 'rgba(255,230,160,.55)'); sp.addColorStop(1, 'rgba(255,230,160,0)'); g.fillStyle = sp; g.fillRect(0, 300, W, 1620);
  g.fillStyle = '#8b5a3c'; g.fillRect(0, 1560, W, 400); g.fillStyle = '#a06a48'; g.fillRect(0, 1560, W, 30); return c; }
// the piggy: centre x,y; mood 'mad'|'sus'|'smug'; talk 0..1; point = trotter towards camera 0..1
function piggy(t, x, y, s, mood, talk, point) { X.save(); X.translate(x, y + Math.sin(t * 3) * 6 - talk * 6); X.scale(s, s);
  for (const lx of [-150, -60, 60, 150]) fillO(() => X.roundRect(lx - 30, 120, 60, 110, 18), PINK2, 6);
  fillO(() => X.ellipse(0, 0, 300, 230, 0, 0, TAU), PINK, 7); X.fillStyle = 'rgba(255,255,255,.25)'; X.beginPath(); X.ellipse(-90, -110, 110, 50, -.3, 0, TAU); X.fill();
  fillO(() => X.roundRect(-70, -238, 140, 26, 12), OUT, 0);
  for (const sx of [-1, 1]) fillO(() => { X.moveTo(sx * 130, -170); X.lineTo(sx * 220, -280); X.lineTo(sx * 230, -150); X.closePath(); }, PINK2, 6);
  // eyes + brows
  for (const sx of [-1, 1]) { const ex = sx * 95, ey = -60; fillO(() => X.ellipse(ex, ey, 34, mood === 'sus' ? 16 : 30, 0, 0, TAU), '#fff', 6); X.fillStyle = OUT; X.beginPath(); X.arc(ex + sx * -4, ey + 4, 13, 0, TAU); X.fill();
    X.strokeStyle = OUT; X.lineWidth = 14; X.lineCap = 'round'; X.beginPath(); const inn = mood === 'mad' ? -26 : mood === 'sus' ? -34 : (sx < 0 ? -66 : -50), out = mood === 'mad' ? -70 : mood === 'sus' ? -46 : (sx < 0 ? -80 : -50); X.moveTo(ex - sx * 44, ey + inn); X.lineTo(ex + sx * 44, ey + out); X.stroke(); }
  // snout + mouth
  fillO(() => X.ellipse(0, 40, 92, 62, 0, 0, TAU), PINK2, 6); X.fillStyle = OUT; for (const sx of [-1, 1]) { X.beginPath(); X.ellipse(sx * 30, 40, 13, 22, 0, 0, TAU); X.fill(); }
  const op = clamp(talk); if (op > .05) fillO(() => X.ellipse(0, 140, 60, 8 + op * 34, 0, 0, TAU), '#7a2433', 6); else { X.strokeStyle = OUT; X.lineWidth = 9; X.beginPath(); if (mood === 'smug') { X.moveTo(-50, 130); X.quadraticCurveTo(20, 170, 60, 118); } else { X.moveTo(-50, 150); X.quadraticCurveTo(0, 120, 50, 150); } X.stroke(); }
  // pointing trotter
  if (point > 0) { const k = eo(clamp(point)); X.save(); X.translate(250, 40); X.scale(1 + k * .9, 1 + k * .9); fillO(() => X.ellipse(0, 0, 60, 50, 0, 0, TAU), PINK, 6); fillO(() => X.roundRect(-14, -50, 28, 30, 10), '#b8566f', 0); X.restore(); }
  X.restore(); }
function balance(x, y, a) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(k, k); X.rotate(-.04); fillO(() => X.roundRect(-250, -90, 500, 180, 30), '#fff', 7); txt('IL TUO SALDO', 0, -42, 34, '#8a7f9c'); txt('4,00 €', 0, 28, 96, RED); X.restore(); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; if (!BG) BG = room(); X.drawImage(BG, 0, 0);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const tps = wt(L[0], /ps5/i), tb = wt(L[1], /buddy/i), tdub = wt(L[4], /dubito/i), tsm = wt(L[5], /smettila/i);
    const big = i <= 1 || i === 5, tk = talking(t, l);
    const mood = i === 4 && t > tdub - .2 ? 'sus' : i === 1 && t > tb ? 'smug' : 'mad';
    const point = i === 0 ? A(t, -.4, .3) * (1 - A(t, tps - .3, .3)) : i === 5 ? A(t, tsm - .2, .3) : 0;
    if (big) piggy(t, 520, 1240, 1.15, mood, tk, point); else piggy(t, 540, 1470, .7, mood, tk, 0);
    if (i === 0) { balance(540, 560, A(t, -.4, .3)); tag('MORTO DI FAME', 540, 760, A(t, wt(l, /morto/i) - .1, .3), RED, 58); if (t > tps - .3) { consoleBox(820, 780, .5, A(t, tps - .3, .3)); tag('?', 820, 630, A(t, tps, .3), OUT, 70, '#ffd23a'); } }
    if (i === 1) { const k = back(A(t, tb - .2, .35), 2.6); if (k > 0) { X.save(); X.translate(540, 620); X.scale(k, k); fillO(() => X.arc(0, 0, 110, 0, TAU), '#ffd23a', 7); txt('B', 0, 8, 140, OUT); X.restore(); } tag('USA BUDDY, GENIO', 540, 790, A(t, tb, .3), OUT, 60, '#ffd23a'); }
    if (i === 2) { const t80 = wt(l, /ottanta/i), ta = wt(l, /anche/i); phoneHow(t, l, A(t, l.t0 - .1, .4) * (1 - A(t, t80 - .2, .3))); tag('+80 €', 540, 700, A(t, t80 - .1, .3), GREEN, 140); tag('SÌ, ANCHE A TE', 540, 860, A(t, ta - .1, .3), '#ffffff', 56, OUT); if (t > t80) confetti(t, t80, 30); }
    if (i === 3) { const tq = wt(l, /quattro/i), ta = wt(l, /ottanta/i), tc = wt(l, /cinquanta/i); fillO(() => X.roundRect(90, 560, 900, 560, 36), '#ffffff', 7); txt('I TUOI AMICI', 540, 615, 40, '#8a7f9c');
      for (let k = 0; k < 4; k++) { const a = back(A(t, tq - .2 + k * .18, .25), 2.4); if (a <= 0) continue; const x = 220 + k * 213, y = 760; X.save(); X.translate(x, y); X.scale(a, a); fillO(() => X.arc(0, 0, 76, 0, TAU), PALS[k].top, 6); fillO(() => X.arc(0, -10, 34, 0, TAU), PALS[k].skin, 5); X.restore();
        tag(`SFIGATO #${k + 1}`, x, y + 112, a, RED, 26); if (t > ta - .1) txt('+80 lui', x, y + 180, 34, '#4a6cf7'); if (t > tc - .1) txt('+50 a te', x, y + 228, 34, GREEN); } }
    if (i === 4) { const tu = wt(l, /undici/i), tp = wt(l, /pagata/i); calc(t, A(t, l.t0 - .1, .35) * (1 - A(t, wt(l, /ce/i) - .3, .3)), [['11 amici × 50 €', '550 €', OUT, A(t, tu - .1, .3)], ['Benvenuto', '80 €', OUT, A(t, tu + .3, .3)], ['TOTALE', '630 €', GREEN, A(t, tp - .2, .3)]]);
      tag('11 AMICI? TU?', 540, 700, A(t, wt(l, /trovarne/i) - .2, .3), '#ffffff', 70, OUT); tag('NE DUBITO.', 540, 860, A(t, tdub - .1, .3), RED, 70); }
    if (i === 5) { codeEnd(t, l, codeCard); tag('SMETTILA DI SCROLLARE', 540, 1150 - 0, A(t, tsm - .1, .3), RED, 56); }
    if (i >= 2 && i <= 4) codeCard(560, 345, .5, 1, t);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'boing' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /morto/i, 'snap'); at(0, /ps5/i, 'pop'); at(1, /buddy/i, 'ding'); at(2, /codice/i, 'ding', 1); at(2, /acquisto/i, 'pop'); at(2, /ottanta/i, 'cash'); at(2, /anche/i, 'boing');
  for (let k = 0; k < 4; k++) at(3, /quattro/i, 'pop', -.2 + k * .18); at(3, /cinquanta/i, 'cash'); at(4, /undici/i, 'pop'); at(4, /pagata/i, 'cash'); at(4, /dubito/i, 'boing'); at(5, /link/i, 'ding'); at(5, /smettila/i, 'snap');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
