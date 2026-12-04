// "Ho fatto guadagnare 80 euro a tutta la mia squadra di calcetto" — five-a-side pitch at night: the team celebrates with +80 € tags from frame 0; then Buddy, the group chat, 4 × 50 = 200 €.
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, NPC, person, tag, confetti, codeCard, vignette } from './kit.js';
import { phoneHow, codeEnd } from './common.js';
import { calc } from './ps5kit.js';
const FEET = 1600, JER = { top: TU.top, top2: TU.top2 };
const MATES = [{ ...FR[0], ...JER }, { ...FR[1], ...JER }, { ...FR[2], ...JER }, { ...NPC[0], ...JER }];
const POS = [[130, 1430, .8], [950, 1430, .8], [290, 1620, .95], [790, 1620, .95]];
let BG; function pitch() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 900); sky.addColorStop(0, '#0b1030'); sky.addColorStop(1, '#27306a'); g.fillStyle = sky; g.fillRect(0, 0, W, 900);
  g.fillStyle = '#fff'; for (let k = 0; k < 30; k++) g.fillRect(hash(k) * W, 300 + hash(k + 9) * 500, 3, 3);
  for (const x of [80, 1000]) { g.fillStyle = '#3a3f4c'; g.fillRect(x - 8, 360, 16, 560); g.fillStyle = '#fff8d0'; g.fillRect(x - 60, 330, 120, 50); const lg = g.createRadialGradient(x, 360, 10, x, 360, 260); lg.addColorStop(0, 'rgba(255,250,210,.6)'); lg.addColorStop(1, 'rgba(255,250,210,0)'); g.fillStyle = lg; g.fillRect(x - 260, 100, 520, 520); }
  g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 3; for (let x = -40; x < W + 40; x += 40) { g.beginPath(); g.moveTo(x, 700); g.lineTo(x, 960); g.stroke(); } g.beginPath(); for (let y = 700; y < 960; y += 40) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke();
  g.fillStyle = '#2f9a4a'; g.fillRect(0, 940, W, 1000); g.fillStyle = '#36a852'; for (let y = 940; y < H; y += 120) g.fillRect(0, y, W, 60);
  g.strokeStyle = '#ffffff'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 1120); g.lineTo(W, 1120); g.stroke(); g.beginPath(); g.ellipse(540, 1120, 260, 70, 0, 0, TAU); g.stroke();
  g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.strokeRect(390, 800, 300, 150); g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 2; for (let x = 400; x < 690; x += 20) { g.beginPath(); g.moveTo(x, 805); g.lineTo(x, 945); g.stroke(); } return c; }
function ball(x, y, r, rot) { X.save(); X.translate(x, y); X.rotate(rot); fillO(() => X.arc(0, 0, r, 0, TAU), '#ffffff', 5); X.fillStyle = OUT; X.beginPath(); for (let k = 0; k < 5; k++) { const a = k * TAU / 5 - Math.PI / 2; X.lineTo(Math.cos(a) * r * .38, Math.sin(a) * r * .38); } X.fill(); X.restore(); }
function team(t, tags, sit) { POS.forEach(([x, y, s], k) => { const jump = sit ? 0 : Math.abs(Math.sin(t * 7 + k * 1.7)) * 20 * s;
  person({ x, y, s, dir: x < 540 ? 1 : -1, pal: MATES[k], mood: 'happy', smile: 1, hF: sit ? [70, -330] : [150, -470], hB: sit ? undefined : [-150, -470], hold: sit ? 'phone' : null, jump }, t);
  if (tags !== null) tag('+80 €', x, y - 600 * s, A(t, tags + k * .1, .25), GREEN, 44); }); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; if (!BG) BG = pitch(); X.drawImage(BG, 0, 0);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const tb = wt(L[2], /buddy/i), t200 = wt(L[1], /duecento/i);
    if (i <= 1 || i === 6) { team(t, i <= 1 ? -.6 : null, i === 6); ball(540 + Math.sin(t * 2) * 40, 1590 - Math.abs(Math.sin(t * 5)) * 120, 46, t * 4);
      person({ x: 540, y: 1500, s: 1.1, dir: 1, pal: TU, mood: i === 1 ? 'wide' : 'happy', smile: 1, hold: i === 6 ? 'phone' : null, hF: i === 6 ? [70, -330] : [150, -470], hB: i === 6 ? undefined : [-150, -470], jump: i === 6 ? 0 : Math.abs(Math.sin(t * 6)) * 18, lookCam: true }, t);
      if (i <= 1) { tag('+80 € A TESTA', 540, 620, A(t, -.4, .3), '#ffd23a', 64, OUT); confetti(t, 0, 36); }
      if (i === 1) { tag('E A ME: +200 €', 540, 760, A(t, t200 - .15, .3), GREEN, 70); if (t > t200) confetti(t, t200, 40); }
      if (i === 6) codeEnd(t, l, codeCard); }
    else { // bench at the side of the pitch
      fillO(() => X.roundRect(80, 1440, 920, 40, 10), '#a8754f', 5); for (const x of [140, 940]) fillO(() => X.rect(x - 10, 1480, 20, 120), '#3a3f4c', 4);
      person({ x: 330, y: FEET, s: 1.25, dir: 1, pal: TU, mood: i === 2 && t < tb ? 'sus' : 'happy', smile: 1, hold: i >= 3 ? 'phone' : null, hF: i >= 3 ? [70, -330] : [110, -300], lookCam: i === 2 && t > tb - .2 }, t);
      ball(800, 1560, 44, 0);
      if (i === 2) { const k = back(A(t, tb - .2, .35), 2.6); if (k > 0) { X.save(); X.translate(620, 680); X.scale(k, k); fillO(() => X.arc(0, 0, 110, 0, TAU), '#ffd23a', 7); txt('B', 0, 8, 140, OUT); X.restore(); } tag('BUDDY', 620, 840, A(t, tb, .3), OUT, 56, '#ffd23a'); tag('IL TRUCCO?', 620, 520, A(t, l.t0, .3), '#ffffff', 50, OUT); }
      if (i === 3) { const t80 = wt(l, /ottanta/i); phoneHow(t, l, A(t, l.t0 - .1, .4) * (1 - A(t, t80 - .2, .3))); tag('+80 €', 600, 700, A(t, t80 - .1, .3), GREEN, 140); tag('BENVENUTO', 600, 840, A(t, t80 + .1, .3), '#ffffff', 50, OUT); if (t > t80) confetti(t, t80, 30); }
      if (i === 4) { const tg = wt(l, /gruppo/i), ta = wt(l, /ottanta/i), tc = wt(l, /cinquanta/i), a = A(t, l.t0 - .1, .35); if (a > 0) { const k = back(clamp(a), 2.2); X.save(); X.translate(540, 820); X.scale(k, k);
          fillO(() => X.roundRect(-400, -300, 800, 600, 36), '#e9f6ee', 7); X.fillStyle = '#1f8a55'; X.beginPath(); X.roundRect(-400, -300, 800, 96, [36, 36, 0, 0]); X.fill(); txt('⚽ CALCETTO GIOVEDÌ', 0, -250, 44, '#fff');
          const mb = A(t, tg - .2, .3); if (mb > 0) { X.globalAlpha = clamp(mb * 2); fillO(() => X.roundRect(-40, -180, 410, 110, 22), '#c9f1d4', 4); txt('Il mio codice:', 165, -150, 28, '#4b7a5c'); txt('B2601M2FCQ7OBC', 165, -105, 34, OUT, 'JB Mono'); X.globalAlpha = 1; }
          for (let j = 0; j < 4; j++) { const x = -270 + j * 180, y = 60, p = back(A(t, ta - .3 + j * .15, .25), 2.4); if (p <= 0) continue; X.save(); X.translate(x, y); X.scale(p, p); fillO(() => X.arc(0, 0, 60, 0, TAU), MATES[j].top, 5); fillO(() => X.arc(0, -8, 28, 0, TAU), MATES[j].skin, 4); X.restore();
            txt('+80 lui', x, y + 92, 30, '#4a6cf7'); if (t > tc - .1 + j * .15) txt('+50 a me', x, y + 132, 30, GREEN); }
          X.restore(); } }
      if (i === 5) { const tq = wt(l, /quattro/i), td = wt(l, /duecento/i), tp = wt(l, /campo/i);
        calc(t, A(t, l.t0 - .1, .35) * (1 - A(t, tp - .5, .3)), [['4 compagni × 50 €', '', OUT, A(t, tq - .1, .3)], ['A ME', '200 €', GREEN, A(t, td - .1, .3)]]);
        tag('PROSSIMO CAMPO: OFFRO IO', 560, 760, A(t, tp - .3, .3), GREEN, 58); if (t > tp) confetti(t, tp, 30); } }
    if (i >= 3 && i <= 5) codeCard(560, 345, .5, 1, t);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'cash' }, { t: .05, type: 'pop' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /squadra/i, 'ding'); at(1, /duecento/i, 'cash'); at(2, /trucco/i, 'boing'); at(2, /buddy/i, 'snap'); at(3, /codice/i, 'ding', 1); at(3, /acquisto/i, 'pop'); at(3, /ottanta/i, 'cash');
  at(4, /gruppo/i, 'pop'); for (let j = 0; j < 4; j++) at(4, /ottanta/i, 'pop', -.3 + j * .15); for (let j = 0; j < 4; j++) at(4, /cinquanta/i, 'coin', j * .15); at(5, /quattro/i, 'pop'); at(5, /duecento/i, 'cash'); at(5, /campo/i, 'ding'); at(6, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
