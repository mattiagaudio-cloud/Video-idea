// "Fino a 5.000 € entro il 20 gennaio?" — neon studio: a glowing 5.000 € counter, coins raining, a calendar page; Buddy coin reveal; sign-up on the phone (+50 €); a network of friends paying 50 € each; a 10×10 grid filling to 100 friends = 5.000 €.
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, NPC, GIRL, person, tag, coin, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, studio, neon, euro, coinRain, bCoin, calendar, phoneSteps, avatar, grid100, bar, punch } from './promo.js';
const PALS = [...FR, ...NPC, GIRL, { ...FR[0], top: '#4cc3ff', top2: '#2fa2dc' }, { ...NPC[1], top: '#8ad86b', top2: '#6cba4f' }, { ...FR[1], top: '#9b7cf0', top2: '#7c5fd4' }];
const FEET = 1660;

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { cinq: wt(L[0], /cinquemila/i), gen: wt(L[0], /gennaio/i), si: wt(L[1], /sì/i), b: wt(L[1], /buddy/i), tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i),
    inv: wt(L[3], /inviti/i), c1: wt(L[3], /cinquanta/i), c2: wt(L[3], /e cinquanta|lui/i), cento: wt(L[4], /cento/i), k5: wt(L[4], /cinquemila/i), g2: wt(L[4], /venti/i), y27: wt(L[4], /duemila/i) };
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1;
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    studio(t); X.save(); punch(t, [0, T.cinq, T.b, T.t50, T.k5]);
    if (i <= 1) {
      const rise = i === 1 ? eo(A(t, T.si - .1, .5)) : 0, flick = t > .08 && t < .5 ? (Math.floor(t * 30) % 3 === 0 ? .7 : 0) : 0;
      coinRain(t, 18, .9, -100, 1500);
      neon('FINO A', 540, lerp(560, 470, rise), 70, '#ffffff', 1 - rise * .3, flick);
      neon('5.000 €', 540, lerp(720, 620, rise), lerp(230, 150, rise), GOLD, 1, flick);
      calendar(800, lerp(1060, 1120, rise), .95, A(t, T.gen - .4, .35), .08, i === 0 ? A(t, T.gen, .4) : 1);
      person({ x: 260, y: FEET, s: 1.1, dir: 1, pal: TU, mood: i === 0 ? 'wide' : 'happy', smile: 1, hF: [110, -540], hB: i === 1 ? [-110, -540] : undefined, lookCam: true, jump: i === 1 && t > T.b ? Math.abs(Math.sin(t * 8)) * 22 : 0 }, t);
      if (i === 0) tag('??', 420, 960, A(t, T.gen + .1, .25), RED, 70);
      if (i === 1) { bCoin(560, 920, 150, TAU * 2 * eo(A(t, T.b - .25, 1.1)), A(t, T.b - .25, .4)); tag('BUDDY', 560, 1120, A(t, T.b + .1, .3), OUT, 64, GOLD); if (t > T.b) confetti(t, T.b, 40); }
    } else if (i === 2) {
      neon('PASSO 1', 540, 470, 64, '#ffffff', A(t, l.t0 - .1, .3)); phoneSteps(t, l, A(t, l.t0, .4), T.tc, T.tt, T.t50); if (t > T.t50) confetti(t, T.t50, 30);
    } else if (i === 3) {
      // the friend network: you in the centre, friends pop around, coins fly both ways
      const cx = 540, cy = 980; neon('PASSO 2', 540, 470, 64, '#ffffff', A(t, l.t0 - .1, .3));
      const n = 8, start = T.inv, step = Math.max(.25, (T.c1 - start) / n);
      for (let k = 0; k < n; k++) { const ang = -Math.PI / 2 + k * TAU / n, R = 330, x = cx + Math.cos(ang) * R, y = cy + Math.sin(ang) * R * .9, ap = A(t, start + k * step, .3);
        if (ap <= 0) continue; X.strokeStyle = 'rgba(255,210,58,.5)'; X.lineWidth = 6; X.setLineDash([14, 12]); X.lineDashOffset = -t * 60; X.beginPath(); X.moveTo(cx, cy); X.lineTo(x, y); X.stroke(); X.setLineDash([]);
        avatar(x, y, 62, PALS[k % PALS.length], ap);
        const u = ((t - (start + k * step)) * 1.2) % 1; if (t > T.c1 - .1) { coin(lerp(x, cx, u), lerp(y, cy, u), 18, t * 8 + k); }
        if (t > T.c1 - .1) tag('+50 €', x, y - 92, A(t, T.c2 + k * .05, .2), '#4a6cf7', 30); }
      avatar(cx, cy, 100, TU, 1); tag('TU', cx, cy + 130, 1, GOLD, 40, OUT);
      const got = t < T.c1 ? 0 : Math.min(n, Math.floor((t - T.c1) / .15) + 1) * 50; tag(`+${got} €`, 540, 1450, A(t, T.c1 - .1, .3), GREEN, 70);
    } else if (i === 4) {
      const f = eo(A(t, T.cento - .1, Math.max(.6, T.k5 - T.cento + .3))), n = Math.round(f * 100);
      neon(euro(n * 50), 540, 520, 150, GOLD, 1); grid100(180, 700, 80, n, PALS, t);
      // grid is 10 cells wide from x=360: shift so it is centred
      bar(140, 1520, 800, 70, f, GOLD, `${n} / 100 AMICI`);
      if (t > T.k5) confetti(t, T.k5, 40);
      const ca = A(t, T.g2 - .3, .35); if (ca > 0) { X.fillStyle = `rgba(10,6,30,${.55 * clamp(ca)})`; X.fillRect(0, 0, W, H); calendar(540, 1000, 1.5, ca, -.04, A(t, T.y27 - .2, .6)); tag('ULTIMO GIORNO', 540, 1330, A(t, T.y27 - .1, .3), RED, 60); }
    } else {
      coinRain(t, 10, .5, -100, 1500); neon('5.000 €', 540, 620, 150, GOLD, .5); codeEnd(t, l, codeCard);
    }
    X.restore();
    if (i >= 2 && i <= 4) codeCard(560, 345, .5, 1, t);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'cash' }, { t: .05, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(T.cinq, 'boing'); at(T.gen - .3, 'pop'); at(T.gen, 'snap'); at(T.b - .2, 'cash'); at(T.b, 'ding'); at(T.tc + 1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash');
  for (let k = 0; k < 8; k++) at(T.inv + k * Math.max(.25, (T.c1 - T.inv) / 8), 'pop'); for (let k = 0; k < 8; k++) at(T.c1 + k * .15, 'coin'); at(T.cento, 'whoosh'); for (let k = 0; k < 10; k++) at(T.cento + k * (T.k5 - T.cento + .3) / 10, 'coin'); at(T.k5, 'cash'); at(T.g2 - .3, 'pop'); at(T.y27, 'snap'); at(wt(L[5], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
