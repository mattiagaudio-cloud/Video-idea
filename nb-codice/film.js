// "Questo codice vale cinquanta euro." — emerald vault studio: the code glows like treasure; it becomes a golden key that opens a safe (+50 €); then your own key multiplies and opens a safe for every friend; up to 100 friends = 5.000 € until 20 January.
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, NPC, GIRL, tag, coin, confetti, codeCard, vignette, CODE } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, studio, neon, euro, coinRain, bCoin, calendar, avatar, grid100, bar, punch } from './promo.js';
const PALS = [...FR, ...NPC, GIRL, { ...FR[0], top: '#4cc3ff', top2: '#2fa2dc' }, { ...NPC[1], top: '#8ad86b', top2: '#6cba4f' }, { ...FR[1], top: '#9b7cf0', top2: '#7c5fd4' }];
function glowCard(x, y, s, a, t, label) { if (a <= 0) return; X.save(); X.shadowColor = GOLD; X.shadowBlur = 70 + Math.sin(t * 4) * 20; X.fillStyle = 'rgba(255,210,58,.25)'; X.beginPath(); X.roundRect(x - 500 * s, y - 125 * s, 1000 * s, 250 * s, 34 * s); X.fill(); X.restore(); codeCard(x, y, s, a, t); if (label) tag(label, x, y - 150 * s, a, GOLD, 34 * s * 1.4, OUT); }
// golden key; ang = rotation
function key(x, y, s, ang, a = 1, label) { if (a <= 0) return; X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s); X.shadowColor = GOLD; X.shadowBlur = 30; fillO(() => { X.arc(-120, 0, 70, 0, TAU); }, '#ffc23a', 8); X.shadowBlur = 0; X.fillStyle = '#ffe07a'; X.beginPath(); X.arc(-120, 0, 30, 0, TAU); X.fill(); X.fillStyle = 'rgba(0,0,0,0)';
  fillO(() => X.rect(-56, -20, 220, 40), '#ffc23a', 8); fillO(() => X.rect(110, 18, 26, 46), '#ffc23a', 6); fillO(() => X.rect(146, 18, 18, 32), '#ffc23a', 6); txt('B', -120, 4, 50, OUT); X.restore(); if (label) tag(label, x, y + 100 * s, a, '#ffffff', 46, OUT); }
// safe; open 0..1 swings the door (hinge left); glow inside
function safe(x, y, s, open, spin, inside, a = 1) { if (a <= 0) return; const k = back(clamp(a), 2); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  fillO(() => X.roundRect(-230, -230, 460, 460, 36), '#5d6577', 9); fillO(() => X.roundRect(-196, -196, 392, 392, 26), '#2a2f3a', 6);
  if (open > 0) { const g = X.createRadialGradient(0, 0, 10, 0, 0, 200); g.addColorStop(0, 'rgba(255,235,150,1)'); g.addColorStop(1, 'rgba(255,190,40,.6)'); X.fillStyle = g; X.fillRect(-190, -190, 380, 380); if (inside) txt(inside, 0, 10, 110, '#1f6f3a'); }
  const w = Math.cos(open * Math.PI * .5); if (w > .02) { X.save(); X.translate(-196, 0); X.scale(w, 1); X.translate(196, 0); fillO(() => X.roundRect(-196, -196, 392, 392, 26), '#8a93a8', 7); X.fillStyle = 'rgba(255,255,255,.15)'; X.fillRect(-180, -180, 360, 40);
    X.save(); X.rotate(spin); fillO(() => X.arc(0, 0, 92, 0, TAU), '#c9cfdc', 7); for (let k = 0; k < 6; k++) { X.rotate(TAU / 6); fillO(() => X.roundRect(-10, -150, 20, 70, 8), '#c9cfdc', 5); } fillO(() => X.arc(0, 0, 30, 0, TAU), '#5d6577', 5); X.restore();
    fillO(() => X.roundRect(110, -30, 40, 60, 10), '#2a2f3a', 4); X.restore(); }
  X.restore(); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { vale: wt(L[0], /vale/i), c50: wt(L[0], /cinquanta/i), b: wt(L[1], /buddy/i), cop: wt(L[1], /copialo/i), tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i),
    ric: wt(L[3], /ricevi/i), ogni: wt(L[3], /ogni/i), p50: wt(L[3], /cinquanta/i), alt: wt(L[3], /altri/i), cento: wt(L[4], /cento/i), k5: wt(L[4], /cinquemila/i), g20: wt(L[4], /venti/i) };
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1;
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    studio(t, '#04140e', '#0f5a3c', '#3cffa0'); X.save(); punch(t, [0, T.c50, T.b, T.t50, T.alt, T.k5]);
    if (i === 0) {
      coinRain(t, 12, .7, -100, 1600); glowCard(540, 820, 1, A(t, -.4, .35), t);
      neon('= 50 €', 540, 1120, 200, GOLD, A(t, -.2, .3)); if (t > T.c50) confetti(t, T.c50, 40);
    } else if (i === 1) {
      const up = eo(A(t, l.t0 - .1, .5)); glowCard(540, lerp(820, 620, up), lerp(1, .85, up), 1, t);
      bCoin(540, 1050, 130, TAU * 2 * eo(A(t, T.b - .25, 1.1)), A(t, T.b - .25, .4)); tag('CODICE AMICO BUDDY', 540, 1230, A(t, T.b, .3), OUT, 50, GOLD);
      tag('COPIALO 📋', 540, 1400, A(t, T.cop - .1, .3), GREEN, 64);
    } else if (i === 2) {
      const ki = eo(A(t, T.tc - .2, .6)), open = eo(A(t, T.t50 - .2, .5)), spin = eo(A(t, T.tt - .2, 1.2)) * TAU * 1.5;
      neon('PASSO 1', 540, 470, 64, '#ffffff', A(t, l.t0 - .1, .3));
      safe(540, 980, 1, open, spin, '+50 €', A(t, l.t0 - .1, .35));
      if (open < .2) key(lerp(-200, 360, ki), 980, .9 * (1 - open * 5), 0, A(t, T.tc - .2, .2), ki < .9 ? null : null);
      tag('TRANSAZIONE ≥ 10 €', 540, 1310, A(t, T.tt - .1, .3), '#ffffff', 46, OUT); tag('ENTRO 30 GIORNI', 540, 1400, A(t, T.tt + .4, .3), '#ffffff', 34, OUT);
      if (t > T.t50) { confetti(t, T.t50, 40); coinRain(t, 12, A(t, T.t50, .3), 600, 1500); }
    } else if (i === 3) {
      neon('PASSO 2', 540, 470, 64, '#ffffff', A(t, l.t0 - .1, .3));
      const mk = A(t, T.ric - .1, .35), split = eo(A(t, T.ogni - .2, .7));
      if (split < 1) key(540, 760, 1.1, -.15 + Math.sin(t * 2) * .05, mk * (1 - split), 'IL TUO CODICE');
      for (let k = 0; k < 6; k++) { const c = k % 3, r = Math.floor(k / 3), sx = 220 + c * 320, sy = 900 + r * 400, op = eo(A(t, T.p50 - .3 + k * .12, .4));
        if (split > 0) { safe(sx, sy, .5, op, 0, null, split); avatar(sx, sy - 150, 40, PALS[k], split); if (op < .2) key(lerp(540, sx - 120, split), lerp(760, sy, split), .4, 0, split); }
        if (op > .5) { tag('+50 €', sx, sy + 10, A(t, T.p50 - .1 + k * .12, .25), GREEN, 40); const u = ((t - T.alt) * 1.2 + k / 6) % 1; if (t > T.alt) coin(lerp(sx, 540, u), lerp(sy, 1680, u), 20, t * 8 + k); } }
      if (t > T.alt - .2) tag('+50 € A TE PER OGNUNO', 540, 1700, A(t, T.alt - .2, .3), GOLD, 46, OUT);
    } else if (i === 4) {
      const f = eo(A(t, T.cento - .1, Math.max(.6, T.k5 - T.cento + .3))), n = Math.round(f * 100);
      neon(euro(n * 50), 540, 520, 150, GOLD, 1); grid100(180, 700, 80, n, PALS, t); bar(140, 1520, 800, 70, f, GOLD, `${n} / 100 AMICI`); if (t > T.k5) confetti(t, T.k5, 40);
      const ca = A(t, T.g20 - .5, .35); if (ca > 0) { X.fillStyle = `rgba(4,20,14,${.55 * clamp(ca)})`; X.fillRect(0, 0, W, H); tag('FINO AL', 540, 720, ca, RED, 64); calendar(540, 1050, 1.5, ca, -.04, A(t, T.g20, .6)); }
    } else { coinRain(t, 10, .5, -100, 1500); codeEnd(t, l, codeCard); }
    X.restore();
    if (i >= 2 && i <= 4) codeCard(560, 345, .5, 1, t);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'ding' }, { t: .1, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(T.c50, 'cash'); at(T.b - .2, 'cash'); at(T.b, 'ding'); at(T.cop, 'snap'); at(T.tc + .3, 'pop'); at(T.tt, 'boing'); at(T.t50 - .1, 'snap'); at(T.t50, 'cash');
  at(T.ric, 'pop'); at(T.ogni, 'whoosh'); for (let k = 0; k < 6; k++) at(T.p50 - .1 + k * .12, 'pop'); for (let k = 0; k < 6; k++) at(T.alt + k * .15, 'coin'); at(T.cento, 'whoosh'); for (let k = 0; k < 10; k++) at(T.cento + k * (T.k5 - T.cento + .3) / 10, 'coin'); at(T.k5, 'cash'); at(T.g20, 'pop'); at(wt(L[5], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
