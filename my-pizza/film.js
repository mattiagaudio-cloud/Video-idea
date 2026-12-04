// "Ho speso dieci euro in pizza. Me ne hanno ridati ottanta." — pizza al taglio shop; two bank notifications (−10 / +80) open the film, then Buddy.
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, NPC, person, tag, confetti, codeCard, vignette } from './kit.js';
import { phoneHow, planes, codeEnd } from './common.js';
const FEET = 1640, CHEF = { ...NPC[1], top: '#ffffff', top2: '#e6e6ee', wear: undefined };
let BG; function shop() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  g.fillStyle = '#f3d9a8'; g.fillRect(0, 0, W, 1460); g.fillStyle = '#e9c98f'; for (let y = 0; y < 1460; y += 60) for (let x = (y / 60 % 2) * 60; x < W; x += 120) g.fillRect(x, y, 60, 60);
  g.fillStyle = '#c0392b'; g.fillRect(0, 430, W, 110); g.fillStyle = '#fff'; g.font = "84px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PIZZA AL TAGLIO', 540, 488);
  for (let k = 0; k < 9; k++) { g.fillStyle = k % 2 ? '#fff' : '#2f8f4e'; g.beginPath(); g.moveTo(k * 120, 540); g.lineTo(k * 120 + 120, 540); g.lineTo(k * 120 + 60, 600); g.fill(); }
  g.fillStyle = '#3a2a22'; g.fillRect(0, 1460, W, 500); g.fillStyle = '#4a372c'; for (let x = 0; x < W; x += 90) g.fillRect(x, 1460, 4, 500); return c; }
function counterP() { fillO(() => X.roundRect(560, 1080, 560, 360, 14), '#8b5a3c'); X.fillStyle = '#a06a48'; X.fillRect(562, 1086, 556, 40); rr(580, 1000, 500, 90, 10, 'rgba(200,230,255,.55)');
  [[640, '#e94f3c'], [780, '#f0c24a'], [920, '#7bb35a']].forEach(([x, c]) => { fillO(() => X.roundRect(x - 60, 1040, 120, 40, 6), '#d89a4a', 4); X.fillStyle = c; X.fillRect(x - 52, 1044, 104, 20); for (let k = 0; k < 4; k++) { X.fillStyle = '#fff2c8'; X.beginPath(); X.arc(x - 38 + k * 25, 1052, 6, 0, TAU); X.fill(); } }); }
function box(x, y) { fillO(() => X.roundRect(x - 90, y - 26, 180, 52, 6), '#f4e4c4', 5); txt('PIZZA', x, y + 2, 30, RED); }
function notif(y, a, title, sub, amount, col, logo) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(540, y); X.scale(k, k); X.fillStyle = 'rgba(0,0,0,.2)'; X.beginPath(); X.roundRect(-402, -62, 820, 140, 30); X.fill(); fillO(() => X.roundRect(-410, -70, 820, 140, 30), '#ffffff', 6);
  fillO(() => X.roundRect(-380, -42, 84, 84, 20), logo === 'B' ? '#ffd23a' : '#8a7f9c', 4); txt(logo, -338, 3, logo === 'B' ? 58 : 40, logo === 'B' ? OUT : '#fff');
  X.textAlign = 'left'; X.textBaseline = 'middle'; X.font = "40px 'Lilita One'"; X.fillStyle = OUT; X.fillText(title, -270, -18); X.font = "30px 'Lilita One'"; X.fillStyle = '#8a7f9c'; X.fillText(sub, -270, 24);
  X.textAlign = 'right'; X.font = "58px 'Lilita One'"; X.fillStyle = col; X.fillText(amount, 380, 2); X.restore(); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; if (!BG) BG = shop(); X.drawImage(BG, 0, 0);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const tr = wt(L[0], /ridati/i), tb = wt(L[1], /buddy/i), t80 = wt(L[2], /ottanta/i);
    X.save(); X.translate(0, 200); person({ x: 870, y: 1240, s: .95, dir: -1, pal: CHEF, smile: .8, hF: [80, -260] }, t); counterP(); box(820, 1110); X.restore();
    const up = (i === 0 && t > tr) || (i === 2 && t > t80);
    person({ x: 300, y: FEET, s: 1.3, dir: 1, pal: TU, mood: i === 0 && t > tr ? 'wide' : i === 1 && t < tb ? 'sus' : 'happy', smile: 1, hold: i <= 3 ? 'phone' : null, hF: i <= 3 ? [70, -330] : undefined, jump: up ? Math.abs(Math.sin(t * 8)) * 18 : 0, lookCam: i === 1 && t > tb - .2 || i === 4 }, t);
    if (i === 0) { notif(640, A(t, -.4, .3), 'Pizzeria', 'Pagamento con carta', '−10,00 €', RED, '🍕'); notif(820, A(t, tr - .15, .3), 'Accredito', 'Ricevuto adesso', '+80,00 €', GREEN, '€'); if (t > tr) confetti(t, tr, 30); }
    if (i === 1) { const tn = wt(l, /niente/i); notif(640, 1 - A(t, tb - .5, .3), 'Accredito', 'Ricevuto adesso', '+80,00 €', GREEN, '€'); tag('NON È UNA VINCITA', 540, 820, A(t, tn - .3, .3) * (1 - A(t, tb - .5, .3)), RED, 54);
      if (t > tb - .2) { const k = back(A(t, tb - .2, .35), 2.6); X.save(); X.translate(600, 640); X.scale(k, k); fillO(() => X.arc(0, 0, 110, 0, TAU), '#ffd23a', 7); txt('B', 0, 8, 140, OUT); X.restore(); tag('BUDDY', 600, 800, A(t, tb, .3), OUT, 56, '#ffd23a'); tag('+ CODICE AMICO', 600, 900, A(t, wt(l, /codice/i) - .1, .3), '#ffffff', 44, OUT); } }
    if (i === 2) { phoneHow(t, l, A(t, l.t0 - .1, .4) * (1 - A(t, t80 - .2, .3))); tag('+80 €', 600, 700, A(t, t80 - .1, .3), GREEN, 140); tag('BENVENUTO', 600, 840, A(t, t80 + .1, .3), '#ffffff', 50, OUT); if (t > t80) confetti(t, t80, 30); }
    if (i === 3) { const tc = wt(l, /codice/i), ta = wt(l, /ottanta/i), tf = wt(l, /cinquanta/i);
      [200, 540, 880].forEach((x, k) => { const a = back(A(t, tc - .2 + k * .2, .3), 2.4); if (a > 0) { X.save(); X.translate(x, 660); X.scale(a, a); fillO(() => X.arc(0, 0, 80, 0, TAU), FR[k].top, 7); fillO(() => X.arc(0, -10, 36, 0, TAU), FR[k].skin, 5); X.restore(); }
        tag('+80 € a lui', x, 790, A(t, ta + k * .15, .25), '#4a6cf7', 34); tag('+50 € a te', x, 870, A(t, tf + k * .2, .25), GREEN, 34); });
      planes(t, tc + .1, 380, 1200, [200, 540, 880], 660); codeCard(560, 345, .5, 1, t); }
    if (i === 4) codeEnd(t, l, codeCard);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'pop' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /dieci/i, 'boing'); at(0, /ridati/i, 'cash'); at(1, /niente/i, 'snap'); at(1, /buddy/i, 'ding'); at(2, /acquisto/i, 'pop'); at(2, /carta/i, 'ding'); at(2, /ottanta/i, 'cash');
  for (let k = 0; k < 3; k++) at(3, /codice/i, 'pop', k * .2); for (let k = 0; k < 3; k++) at(3, /cinquanta/i, 'coin', k * .2); at(4, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
