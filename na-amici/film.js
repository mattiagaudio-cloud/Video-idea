// "C'è una banca che ti paga per avere amici." — spotlight stage: friends around you wear dangling price tags "50 €"; Buddy coin reveal; sign-up phone; group chat where every "fatto!" pays 50 €; 100 friends = 5.000 € until 20 January.
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, NPC, GIRL, person, tag, coin, confetti, codeCard, vignette, bigPhone, CODE } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, studio, neon, euro, coinRain, bCoin, calendar, phoneSteps, avatar, grid100, bar, punch } from './promo.js';
const PALS = [...FR, ...NPC, GIRL, { ...FR[0], top: '#4cc3ff', top2: '#2fa2dc' }, { ...NPC[1], top: '#8ad86b', top2: '#6cba4f' }, { ...FR[1], top: '#9b7cf0', top2: '#7c5fd4' }];
const CROWD = [[110, 1500, .72], [270, 1440, .62], [810, 1440, .62], [970, 1500, .72], [190, 1700, .85], [890, 1700, .85]];
const NAMES = ['Giulia', 'Marco', 'Sara', 'Luca', 'Ale'];
// a price tag hanging on a string from a point, swinging
function priceTag(x, y, t, k, gold, a = 1) { if (a <= 0) return; const sw = Math.sin(t * 3 + k * 1.7) * .25; X.save(); X.translate(x, y); X.rotate(sw); X.strokeStyle = '#2a2233'; X.lineWidth = 3; X.beginPath(); X.moveTo(0, 0); X.lineTo(0, 40); X.stroke();
  const s = back(clamp(a), 2.4); X.translate(0, 40); X.scale(s, s); if (gold) { X.shadowColor = GOLD; X.shadowBlur = 30; } fillO(() => { X.moveTo(-20, 0); X.lineTo(20, 0); X.lineTo(60, 30); X.lineTo(60, 92); X.lineTo(-60, 92); X.lineTo(-60, 30); X.closePath(); }, gold ? GOLD : '#ffffff', 5); X.shadowBlur = 0;
  fillO(() => X.arc(0, 16, 7, 0, TAU), '#2a2233', 0); txt('50 €', 0, 60, 38, gold ? OUT : RED); X.restore(); }
function chat(t, l, a, tc) { bigPhone(a, () => {
  X.fillStyle = '#e9f6ee'; X.fillRect(-212, -242, 424, 650); txt('AMICI 🍕', 40, -210, 30, '#1f8a55');
  const ms = A(t, tc - .3, .3); if (ms > 0) { X.globalAlpha = clamp(ms * 2); fillO(() => X.roundRect(-30, -180, 225, 96, 20), '#c9f1d4', 4); txt('Il mio codice 👇', 82, -155, 22, '#4b7a5c'); X.font = "700 21px 'JB Mono'"; X.fillStyle = OUT; X.textAlign = 'center'; X.fillText(CODE, 82, -115); X.globalAlpha = 1; }
  const t0 = wt(l, /ogni/i); NAMES.forEach((nm, k) => { const ap = A(t, t0 + k * .45, .25); if (ap <= 0) return; const y = -50 + k * 78; X.globalAlpha = clamp(ap * 2); avatar(-176, y + 22, 22, PALS[k], 1); fillO(() => X.roundRect(-145, y, 250, 52, 18), '#ffffff', 3); X.textAlign = 'left'; X.textBaseline = 'middle'; X.font = "24px 'Lilita One'"; X.fillStyle = '#8a7f9c'; X.fillText(nm, -130, y + 15); X.fillStyle = OUT; X.fillText('Fatto! ✅', -130, y + 38); X.globalAlpha = 1;
    const k2 = back(A(t, t0 + k * .45 + .2, .25), 2.4); if (k2 > 0) { X.save(); X.translate(160, y + 26); X.scale(k2, k2); fillO(() => X.roundRect(-44, -20, 88, 40, 14), GREEN, 3); txt('+50 €', 0, 2, 24, '#fff'); X.restore(); } }); }); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { paga: wt(L[0], /paga/i), am: wt(L[0], /amici/i), c50: wt(L[1], /cinquanta/i), b: wt(L[1], /buddy/i), tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i),
    cod3: wt(L[3], /codice/i), alt: wt(L[3], /altri/i), cento: wt(L[4], /cento/i), k5: wt(L[4], /cinquemila/i), solo: wt(L[4], /solo/i), g20: wt(L[4], /venti/i) };
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1;
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    studio(t, '#2a0c24', '#a3306a', '#ff7ab8'); X.save(); punch(t, [0, T.am, T.c50, T.b, T.t50, T.k5]);
    if (i <= 1) {
      const sp = X.createRadialGradient(540, 1300, 40, 540, 1300, 600); sp.addColorStop(0, 'rgba(255,240,200,.45)'); sp.addColorStop(1, 'rgba(255,240,200,0)'); X.fillStyle = sp; X.fillRect(0, 500, W, 1420);
      const gold = i === 1 && t > T.c50 - .1;
      CROWD.forEach(([x, y, s], k) => { person({ x, y, s, dir: x < 540 ? 1 : -1, pal: PALS[k], mood: 'happy', smile: 1, hF: [80, -300], jump: Math.abs(Math.sin(t * 5 + k)) * 10 * s }, t); priceTag(x + (x < 540 ? 1 : -1) * 10 * s, y - 380 * s, t, k, gold, A(t, -.4 + k * .06, .3)); });
      person({ x: 540, y: 1620, s: 1.1, dir: 1, pal: TU, mood: i === 0 ? 'happy' : 'happy', smile: 1, hF: [190, -420], hB: [-190, -420], lookCam: true }, t);
      if (i === 0) neon('AMICI = SOLDI?', 540, 560, 96, '#ffffff', A(t, -.4, .3));
      if (i === 1) { neon('50 € L\'UNO', 540, 520, 110, GOLD, A(t, T.c50 - .2, .3) * (1 - A(t, T.b - .5, .3))); bCoin(540, 640, 140, TAU * 2 * eo(A(t, T.b - .25, 1.1)), A(t, T.b - .25, .4)); tag('BUDDY', 540, 830, A(t, T.b + .1, .3), OUT, 64, GOLD); if (t > T.b) confetti(t, T.b, 40); }
    } else if (i === 2) {
      neon('PASSO 1', 540, 470, 64, '#ffffff', A(t, l.t0 - .1, .3)); phoneSteps(t, l, A(t, l.t0, .4), T.tc, T.tt, T.t50); if (t > T.t50) confetti(t, T.t50, 30);
    } else if (i === 3) {
      neon('PASSO 2', 540, 470, 64, '#ffffff', A(t, l.t0 - .1, .3)); chat(t, l, A(t, l.t0, .4), T.cod3);
      if (t > T.alt - .2) { tag('+50 € A TE PER OGNI AMICO', 540, 1490, A(t, T.alt - .2, .3), GOLD, 46, OUT); coinRain(t, 10, A(t, T.alt, .3), 1450, 1920); }
    } else if (i === 4) {
      const f = eo(A(t, T.cento - .1, Math.max(.6, T.k5 - T.cento + .3))), n = Math.round(f * 100);
      neon(euro(n * 50), 540, 520, 150, GOLD, 1); grid100(180, 700, 80, n, PALS, t); bar(140, 1520, 800, 70, f, GOLD, `${n} / 100 AMICI`); if (t > T.k5) confetti(t, T.k5, 40);
      const ca = A(t, T.solo - .3, .35); if (ca > 0) { X.fillStyle = `rgba(30,6,24,${.55 * clamp(ca)})`; X.fillRect(0, 0, W, H); tag('SOLO FINO AL', 540, 700, ca, RED, 64); calendar(540, 1050, 1.5, A(t, T.solo - .1, .35), -.04, A(t, T.g20 - .1, .6)); }
    } else { coinRain(t, 10, .5, -100, 1500); codeEnd(t, l, codeCard); }
    X.restore();
    if (i >= 2 && i <= 4) codeCard(560, 345, .5, 1, t);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'pop' }, { t: .1, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  for (let k = 0; k < 6; k++) at(-.2 + k * .06 + .3, 'pop'); at(T.paga, 'boing'); at(T.c50, 'cash'); at(T.b - .2, 'cash'); at(T.b, 'ding'); at(T.tc + 1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash');
  at(T.cod3 - .3, 'pop'); const t0 = wt(L[3], /ogni/i); for (let k = 0; k < 5; k++) { at(t0 + k * .45, 'pop'); at(t0 + k * .45 + .2, 'coin'); } at(T.alt, 'cash');
  at(T.cento, 'whoosh'); for (let k = 0; k < 10; k++) at(T.cento + k * (T.k5 - T.cento + .3) / 10, 'coin'); at(T.k5, 'cash'); at(T.solo - .3, 'snap'); at(T.g20, 'pop'); at(wt(L[5], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
