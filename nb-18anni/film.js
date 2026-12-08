// "Hai diciotto anni? Questo è il bonus che non puoi perdere." — party stage with gold foil "18" balloons, an ID card "MAGGIORENNE", Buddy coin, sign-up phone, a classroom of 24 classmates lighting up (+50 € each = 1.200 €), up to 5.000 €.
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, NPC, GIRL, person, tag, coin, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, studio, neon, euro, coinRain, bCoin, calendar, phoneSteps, avatar, bar, punch } from './promo.js';
const PALS = [...FR, ...NPC, GIRL, { ...FR[0], top: '#4cc3ff', top2: '#2fa2dc' }, { ...NPC[1], top: '#8ad86b', top2: '#6cba4f' }, { ...FR[1], top: '#9b7cf0', top2: '#7c5fd4' }, { ...GIRL, top: '#ff8f6b', top2: '#e0704f', hair: '#3a2a22' }];
const FEET = 1660;
// gold foil balloon digits
function balloons(t, a) { if (a <= 0) return; const k = back(clamp(a), 2); ['1', '8'].forEach((d, j) => { const x = 380 + j * 320, y = 780 + Math.sin(t * 1.6 + j * 1.3) * 18, rot = Math.sin(t * 1.2 + j) * .06;
  X.strokeStyle = 'rgba(255,255,255,.6)'; X.lineWidth = 3; X.beginPath(); X.moveTo(x, y + 230); X.quadraticCurveTo(x + 30, y + 420, 540, 1180); X.stroke();
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k); X.font = "560px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle';
  const g = X.createLinearGradient(-150, -260, 150, 260); g.addColorStop(0, '#fff2a8'); g.addColorStop(.35, '#ffcc33'); g.addColorStop(.6, '#e09a10'); g.addColorStop(1, '#ffe27a');
  X.shadowColor = 'rgba(255,200,60,.6)'; X.shadowBlur = 50; X.lineWidth = 26; X.lineJoin = 'round'; X.strokeStyle = OUT; X.strokeText(d, 0, 0); X.shadowBlur = 0; X.fillStyle = g; X.fillText(d, 0, 0);
  X.fillStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.ellipse(-50, -150, 22, 60, .3, 0, TAU); X.fill(); X.restore(); }); }
function partyHat(x, y, s, d) { const hx = x + d * s * 12, hy = y - s * 466; X.save(); X.translate(hx, hy - s * 60); X.rotate(d * -.15); fillO(() => { X.moveTo(-s * 50, 0); X.lineTo(0, -s * 130); X.lineTo(s * 50, 0); X.closePath(); }, '#ff5d8f', 5);
  X.fillStyle = '#ffd23a'; for (let k = 0; k < 3; k++) { X.beginPath(); X.arc(-s * 20 + k * s * 18, -s * 30 - k * s * 28, s * 8, 0, TAU); X.fill(); } fillO(() => X.arc(0, -s * 132, s * 16, 0, TAU), '#ffd23a', 4); X.restore(); }
function idCard(x, y, a) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.rotate(.08); X.scale(k, k); X.fillStyle = 'rgba(0,0,0,.3)'; X.beginPath(); X.roundRect(-182, -102, 380, 230, 22); X.fill(); fillO(() => X.roundRect(-190, -110, 380, 230, 22), '#eaf2ff', 6);
  X.fillStyle = '#4a6cf7'; X.beginPath(); X.roundRect(-190, -110, 380, 56, [22, 22, 0, 0]); X.fill(); txt('CARTA D\'IDENTITÀ', 0, -80, 28, '#fff'); avatar(-110, 20, 56, TU, 1); for (let r = 0; r < 3; r++) rr(-30, -20 + r * 36, 180, 14, 7, '#c3cde6');
  X.save(); X.translate(40, 70); X.rotate(-.12); X.strokeStyle = GREEN; X.lineWidth = 7; X.strokeRect(-150, -32, 300, 64); txt('MAGGIORENNE ✓', 0, 3, 38, GREEN); X.restore(); X.restore(); }
// classroom: blackboard + 5×5 desks (24 classmates + you)
function classroom(t, lit, a) { if (a <= 0) return; X.save(); X.globalAlpha = clamp(a * 2);
  fillO(() => X.roundRect(140, 450, 800, 180, 16), '#1f4a3a', 10); X.strokeStyle = '#a8754f'; X.lineWidth = 14; X.strokeRect(140, 450, 800, 180); txt('CLASSE 5ª B', 540, 520, 64, '#ffffff'); txt('25 studenti', 540, 590, 34, 'rgba(255,255,255,.7)');
  for (let k = 0; k < 25; k++) { const c = k % 5, r = Math.floor(k / 5), x = 220 + c * 160, y = 760 + r * 150, me = k === 12; fillO(() => X.roundRect(x - 62, y + 30, 124, 30, 8), '#c98b5a', 4);
    const idx = k < 12 ? k : k - 1, on = !me && idx < lit; const pal = me ? TU : PALS[k % PALS.length];
    if (on && !me) { X.save(); X.shadowColor = GOLD; X.shadowBlur = 30; fillO(() => X.arc(x, y - 10, 52, 0, TAU), GOLD, 0); X.restore(); }
    X.globalAlpha = clamp(a * 2) * (on || me ? 1 : .45); avatar(x, y - 10, 46, pal, 1); X.globalAlpha = clamp(a * 2);
    if (me) tag('TU', x, y + 52, 1, GOLD, 26, OUT); else if (on) tag('+50 €', x, y + 50, 1, GREEN, 24); }
  X.restore(); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { anni: wt(L[0], /anni/i), bonus: wt(L[0], /bonus/i), perd: wt(L[0], /perdere/i), b: wt(L[1], /buddy/i), gen: wt(L[1], /gennaio/i), tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i),
    comp: wt(L[3], /compagni/i), c2: wt(L[3], /cinquanta a te|te/i), cl: wt(L[4], /classe/i), m12: wt(L[4], /milleduecento/i), arr: wt(L[4], /arrivare/i), k5: wt(L[4], /cinquemila/i) };
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1;
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    studio(t, '#0b1433', '#2a3f9a', '#5ce1ff'); X.save(); punch(t, [0, T.anni, T.bonus, T.b, T.t50, T.m12]);
    if (i <= 1) {
      const up = i === 1 ? eo(A(t, l.t0 - .1, .5)) : 0; X.save(); X.translate(0, -up * 120); X.globalAlpha = 1 - up * .5; balloons(t, A(t, -.4, .45)); X.restore();
      if (i === 0) { confetti(t, -.3, 50); neon('IL BONUS DA NON PERDERE', 540, 440, 66, '#ffffff', A(t, T.bonus - .2, .3)); idCard(800, 1380, A(t, T.anni - .1, .35)); }
      person({ x: 260, y: FEET, s: 1.1, dir: 1, pal: TU, mood: 'happy', smile: 1, hF: [120, -520], lookCam: true, jump: Math.abs(Math.sin(t * 6)) * 14 }, t); partyHat(260, FEET - Math.abs(Math.sin(t * 6)) * 14, 1.1, 1);
      if (i === 1) { bCoin(640, 1080, 150, TAU * 2 * eo(A(t, T.b - .25, 1.1)), A(t, T.b - .25, .4)); tag('BUDDY', 640, 1280, A(t, T.b + .1, .3), OUT, 64, GOLD); if (t > T.b) confetti(t, T.b, 40); calendar(900, 1450, .7, A(t, T.gen - .3, .35), .1, A(t, T.gen, .5)); }
    } else if (i === 2) {
      neon('PASSO 1', 540, 470, 64, '#ffffff', A(t, l.t0 - .1, .3)); phoneSteps(t, l, A(t, l.t0, .4), T.tc, T.tt, T.t50); if (t > T.t50) confetti(t, T.t50, 30);
    } else if (i === 3) {
      const lit = Math.floor(clamp((t - T.comp) / Math.max(1.2, T.c2 - T.comp + .6)) * 24); classroom(t, lit, A(t, l.t0 - .1, .35));
    } else if (i === 4) {
      const roll = eo(A(t, T.cl, Math.max(.6, T.m12 - T.cl + .2))), up = eo(A(t, T.arr - .2, .6));
      classroom(t, 24, 1 - up); neon(euro(lerp(0, 1200, roll)), 540, lerp(1500, 700, up), lerp(120, 150, up), GOLD, A(t, T.cl - .2, .3));
      if (t > T.m12) confetti(t, T.m12, 40);
      if (up > 0) { X.globalAlpha = up; txt('24 amici su 100', 540, 900, 52, '#ffffff'); bar(140, 960, 800, 70, lerp(0, .24, up) + .76 * eo(A(t, T.k5 - .2, .8)), GOLD, t > T.k5 ? 'FINO A 5.000 €' : '1.200 € / 5.000 €'); X.globalAlpha = 1; if (t > T.k5) coinRain(t, 14, A(t, T.k5, .3), 1050, 1600); }
    } else { coinRain(t, 10, .5, -100, 1500); codeEnd(t, l, codeCard); }
    X.restore();
    if (i >= 2 && i <= 4) codeCard(560, 345, .5, 1, t);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'pop' }, { t: .1, type: 'cash' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(T.anni, 'snap'); at(T.bonus, 'ding'); at(T.b - .2, 'cash'); at(T.b, 'ding'); at(T.gen, 'pop'); at(T.tc + 1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash');
  const dur = Math.max(1.2, T.c2 - T.comp + .6); for (let k = 0; k < 12; k++) at(T.comp + k * dur / 12, 'coin'); at(T.m12, 'cash'); at(T.arr, 'whoosh'); at(T.k5, 'ding'); at(wt(L[5], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
