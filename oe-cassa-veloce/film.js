// "Sei alla cassa... e la carta viene rifiutata." — flat 2D cartoon (Canvas only), mystery style: the gray faceless "persona normale"
// and the smart one, an original wolf in a pinstripe suit. Big word-by-word captions (white + red keywords).
import { clamp, lerp, eo, back, hash, W, H, X, SC, A, wt, OUT, GREEN, tag, confetti, codeCard } from './kit.js';
import { codeEnd } from './common.js';
import { capGroups, bigCaps, movimenti } from './caps.js';
import { bg, spot, figure, phone, codeScreen, pos, cardShape, walletShape, coinRain2, rr, ease, INK } from './flat.js';
const CODE = 'B2601M2FCQ7OBC';
const ITEMS = [['#e0662a', 70, 120, 'CORN'], ['#f2f2f2', 56, 110, 'LATTE'], ['#2f8a4a', 40, 130, ''], ['#d22b2b', 60, 56, ''], ['#c79a4a', 110, 70, 'PANE'], ['#3a6fd8', 60, 100, 'PASTA'], ['#f0c33c', 80, 54, 'BURRO']];
function counter(t, back = 0, keep = 9) { // checkout on the right
  rr(600, 1290, 700, 520, 20, '#3a3e47'); rr(600, 1250, 700, 60, 14, '#c9ccd2', 5); X.fillStyle = '#121214'; X.fillRect(606, 1256, 690, 30); X.fillStyle = '#26262b'; for (let x = 606 + ((t * 60) % 40); x < 1296; x += 40) X.fillRect(x, 1256, 6, 30);
  ITEMS.forEach(([c, w, h, l], k) => { if (k >= keep) return; const half = k % 2 === 1; const x = 640 + k * 92 + (half ? back * 700 : 0); if (x > 1150) return; rr(x, 1256 - h, w, h, 8, c, 5); if (l) { X.fillStyle = c === '#f2f2f2' ? '#3a6fd8' : '#fff'; X.font = "20px 'Lilita One'"; X.textAlign = 'center'; X.fillText(l, x + w / 2, 1256 - h / 2); } });
  X.fillStyle = '#2a2a2e'; X.fillRect(838, 1060, 16, 190); }
function bag(x, y) { rr(x - 90, y - 190, 180, 190, 14, '#e9dcc0', 6); [['#e0662a', -50, 80], ['#2f8a4a', 0, 110], ['#c79a4a', 45, 70]].forEach(([c, dx, h]) => rr(x + dx - 24, y - 190 - h + 30, 48, h, 8, c, 5)); X.strokeStyle = INK; X.lineWidth = 6; X.beginPath(); X.arc(x, y - 190, 50, Math.PI, 0); X.stroke(); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL);
  const KEY = /^(cassa|supermercato|rifiutata|portafoglio|soltanto|dieci|normale|metà|nastro|furba|Buddy|UniCredit|codice|amico|paga|direttamente|carta|succede|cinquanta|bonus|benvenuto|spesa|guadagna|schermo|link)$/i;
  const T = { car: wt(L[0], /carta/), rif: wt(L[0], /rifiutata/), por: wt(L[1], /portafoglio/), die: wt(L[1], /dieci/), met: wt(L[2], /metà/), sen: wt(L[2], /^se$/), fur: wt(L[3], /furba/), apr: wt(L[3], /apre/), cod: wt(L[3], /codice/), pag: wt(L[3], /paga/),
    d10: wt(L[3], /dieci/), dir: wt(L[3], /direttamente/), cb: wt(L[3], /carta/), sai: wt(L[4], /sai/), ric: wt(L[4], /riceve/i), c50: wt(L[4], /cinquanta/), pra: wt(L[5], /praticamente/i), gua: wt(L[5], /guadagna/), code: wt(L[6], /codice/) };
  const CUT1 = L[1].t0 - .1, CUT2 = L[2].t0 - .1, CUT3 = L[3].t0 - .1, CUT_PAY = T.pag - .15, CUT_POS = T.dir - .1, CUT4 = L[4].t0 - .1, CUT5 = L[5].t0 - .1;
  const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    const light = t < CUT1 ? 0 : t < CUT2 ? .8 : t < CUT3 ? 0 : t < CUT4 ? 1 : t < CUT5 ? 0 : 1;
    // ---- camera per shot
    let c = [540, 960, 1];
    if (t < CUT1) { const u = ease(clamp(t / 3.3)); c = [lerp(560, 600, u), lerp(980, 1060, u), lerp(1.0, 1.12, u)]; if (t > T.rif) { const s = Math.max(0, 1 - (t - T.rif) / .5) * 14; c[0] += Math.sin(t * 90) * s; c[1] += Math.cos(t * 77) * s; } }
    else if (t < CUT2) { const u = ease(clamp((t - CUT1) / 2.6)); c = [520, lerp(1000, 940, u), lerp(1.05, 1.15, u)]; }
    else if (t < CUT3) c = [600, 1000, 1];
    else if (t < CUT_PAY) { const u = ease(clamp((t - CUT3) / 4)); c = [540, 980, lerp(1, 1.08, u)]; }
    else if (t < CUT_POS) c = [580, 1000, 1];
    else { const u = ease(clamp((t - CUT_POS) / .45)); c = [lerp(580, 846, u), lerp(1000, 980, u), lerp(1, 2.1, u)]; }
    if (t >= CUT4 && t < CUT5) { const r = ease(clamp((t - T.ric + .1) / .5)); c = [540, lerp(1000, 760, r), lerp(1.15, .85, r)]; }
    if (t >= CUT5) c = [540, 980, 1];
    cam(...c); bg(light); spot(t < CUT2 || (t >= CUT2 && t < CUT3) ? 380 : 540, 800, 700, light < .5 ? 1 : .3);
    // ---- shots
    if (t < CUT1) { counter(t); const reach = ease(clamp((t - T.car + .6) / .5)) * (1 - ease(clamp((t - T.rif - .25) / .35)));
      pos(846, 1010, 1, t > T.rif - .05 ? 'no' : 'wait', '23,40 €');
      figure('wolf', 360, 1800, .95, { t, armR: [lerp(8, 78, reach), lerp(6, 4, reach), 'fist'], armL: [8, 6, 'open'], face: t > T.rif - .05 ? { shock: 1 } : {}, hold: reach > .05 ? () => { X.rotate(-1.4); X.translate(0, 70); cardShape('gray', .8); } : null, tilt: t > T.rif ? -4 : 0 }); }
    else if (t < CUT2) { const op = ease(clamp((t - T.por) / .4)), up = back(clamp((t - T.die + .1) / .4), 1.6);
      figure('wolf', 400, 1800, .95, { t, armR: [18, 80, 'fist'], armL: [8, 6, 'open'], face: t > T.die ? { shock: 1 } : { sad: 1 }, tilt: 6, hold: () => { X.translate(40, 60); walletShape(op, up, 1.15); } }); }
    else if (t < CUT3) { counter(t, ease(clamp((t - T.met) / 1.1))); pos(846, 1010, 1, 'wait', '10,00 €'); const go = clamp((t - T.sen + .1) / 1.5);
      if (go <= 0) figure('gray', 360, 1800, .95, { t, armR: [t > T.met - .3 ? 70 : 8, 6, 'open'], armL: [8, 6, 'open'], tilt: 8 });
      else figure('gray', 360 - go * 700, 1800, .95, { t, walk: t * 9, armR: [Math.sin(t * 9) * 18, 8, 'open'], armL: [-Math.sin(t * 9) * 18, 8, 'open'], tilt: 10 }); }
    else if (t < CUT_PAY) { const ch = 1 - ease(clamp((t - T.apr + .2) / .4)), pt = ease(clamp((t - T.apr + .2) / .35));
      const ph = ease(clamp((t - T.apr + .3) / .45)); if (ph > 0) phone(lerp(1300, 830, ph), 1000 + Math.sin(t * 1.4) * 6, .78, (w, h) => codeScreen(w, h, t, T.cod, CODE), -.04);
      figure('wolf', 400, 1800, .95, { t, armR: pt > 0 ? [lerp(-5, 82, pt), lerp(195, 4, pt), pt > .5 ? 'point' : 'fist'] : [-5, 195, 'fist'], armL: [10, -100 * ch, 'open'], face: {}, tilt: lerp(-6, 0, pt) }); }
    else if (t < CUT4) { counter(t, 0, 6); const ok = t > T.dir + .35; pos(846, 1010, 1, ok ? 'ok' : 'wait', '10,00 €'); const reach = ease(clamp((t - T.d10 + .3) / .45)) * (1 - ease(clamp((t - T.dir + .3) / .3)));
      figure('wolf', 360, 1800, .95, { t, armR: [lerp(8, 78, reach), lerp(6, 4, reach), 'fist'], armL: [8, 6, 'open'], face: ok ? { grin: 1 } : {}, hold: reach > .05 ? () => { X.rotate(-1.4); X.translate(0, 70); cardShape('buddy', .8); } : null });
      if (ok) { const r = clamp((t - T.dir - .35) / .6); X.strokeStyle = `rgba(34,180,98,${1 - r})`; X.lineWidth = 10; X.beginPath(); X.arc(846, 900, 120 + r * 160, 0, 7); X.stroke(); } }
    if (t >= CUT4 && t < CUT5) { figure('wolf', 540, 1800, .95, { t, armR: [28, 148, 'point'], armL: [8, 6, 'open'], face: t > T.ric ? { wide: 1 } : {}, tilt: -3 }); }
    if (t >= CUT5) { bag(840, 1800); figure('wolf', 470, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1 }, tilt: Math.sin(t * 3) * 3 }); if (t > T.gua - .2) coinRain2(t, T.gua - .2); }
    // ---------- screen-space overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0);
    if (t > T.rif - .05 && t < T.rif + .4) { X.fillStyle = `rgba(230,20,30,${.35 * (1 - (t - T.rif) / .45)})`; X.fillRect(0, 0, W, H); }
    if (i === 4 && t > T.ric - .1) movimenti(t, T.ric, T.c50 + .25, A(t, T.ric - .1, .35), 300);
    if (i === 5 && t > T.gua - .3) { tag('SPESA: 10 €', 540, 250, A(t, T.pra, .3), OUT, 64, '#fff'); tag('BONUS: +50 €', 540, 380, A(t, T.gua - .2, .3), GREEN, 76); }
    if (t > T.dir + .35 && t < CUT4) confetti(t, T.dir + .35, 30);
    if (i < 6) bigCaps(t, G, KEY, (i === 4 && t > T.ric) || (t > CUT_POS && t < CUT4) ? 1560 : 1180);
    if (i === 6) codeEnd(t, { ...L[6], t0: T.code - .1 }, codeCard);
    const g = X.createRadialGradient(540, 960, 520, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(.05, 'whoosh'); at(T.car - .1, 'click'); at(T.rif - .05, 'buzz'); at(T.rif, 'thud'); at(CUT1, 'whoosh'); at(T.por, 'pop'); at(T.die, 'snap'); at(CUT2, 'whoosh'); at(T.met, 'whoosh'); at(CUT3, 'whoosh'); at(T.apr - .2, 'pop');
  for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + CODE.length * .055, 'ding'); at(CUT_PAY, 'whoosh'); at(T.d10, 'click'); at(T.dir + .35, 'ok'); at(T.dir + .4, 'cash');
  at(CUT4, 'thud'); at(T.ric - .1, 'whoosh'); at(T.c50 + .25, 'cash'); at(CUT5, 'whoosh'); at(T.gua - .2, 'coin'); at(T.gua, 'coin'); at(L[6].t0, 'whoosh'); at(wt(L[6], /link/i), 'ding');
  { const t3 = L[3].t0; for (let k = EV.length - 1; k >= 0; k--) if (EV[k].t > t3 - .6 && EV[k].t < t3 - .05 && !(EV[k].type === "whoosh" && Math.abs(EV[k].t - CUT3) < .01)) EV.splice(k, 1); }
  EV.sort((a, b) => a.t - b.t); for (let k = EV.length - 1; k > 0; k--) if (EV[k].type === EV[k - 1].type && EV[k].t - EV[k - 1].t < .12) EV.splice(k, 1);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
