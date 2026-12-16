// "È uscito l'iPhone diciotto Pro..." — 1200 € in 36 installments; the normal one signs the loan and drags a ball and chain for three years,
// the smart wolf gets the 50 € Buddy bonus (≥10 € purchase with a friend code) and every friend who signs up with his code = one installment less.
import { clamp, lerp, back, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard } from './kit.js';
import { codeEnd } from './common.js';
import { capGroups, bigCaps, movimenti } from './caps.js';
import { bg, spot, figure, rr, ease, INK } from './flat.js';
import { CODE, furbaPhone, payShot, saiShot, friends, stamp, paper } from './shots.js';
// generic flagship phone seen from the back (no logos): titanium frame, big triple-camera block
function backPhone(x, y, s, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-150, -310, 300, 620, 46, '#c9b79c', 7); rr(-138, -298, 276, 596, 38, '#e3d5bf', 3);
  rr(-120, -280, 150, 160, 34, '#cbb99e', 5); [[-80, -238], [-10, -238], [-45, -168]].forEach(([cx, cy]) => { X.beginPath(); X.arc(cx, cy, 28, 0, 7); X.fillStyle = '#1a1a1e'; X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke(); X.fillStyle = '#3b4a6b'; X.beginPath(); X.arc(cx, cy, 13, 0, 7); X.fill(); });
  X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.moveTo(40, -298); X.lineTo(110, -298); X.lineTo(-60, 298); X.lineTo(-130, 298); X.closePath(); X.fill(); X.restore(); }
function pedestal(x, y) { rr(x - 170, y, 340, 60, 12, '#2a2a30', 6); rr(x - 130, y + 60, 260, 400, 8, '#1d1d22', 6); }
function chain(fx, fy, bx, by, t) { X.strokeStyle = '#6b6f78'; X.lineWidth = 7; const n = 9; for (let k = 0; k < n; k++) { const u = k / n, x = lerp(fx, bx, u), y = lerp(fy, by, u) + Math.sin(u * Math.PI) * 30; X.beginPath(); X.ellipse(x, y, 16, 10, (k % 2) * 1.57, 0, 7); X.stroke(); }
  X.beginPath(); X.arc(bx, by - 60, 80, 0, 7); X.fillStyle = '#26262c'; X.fill(); X.lineWidth = 7; X.strokeStyle = INK; X.stroke(); X.fillStyle = 'rgba(255,255,255,.18)'; X.beginPath(); X.arc(bx - 26, by - 86, 22, 0, 7); X.fill();
  X.fillStyle = '#ff4d4d'; X.font = "40px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('DEBITO', bx, by - 56); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL);
  const KEY = /^(l'iphone|diciotto|pro|amici|tutti|milleduecento|trentasei|rate|ventuno|normale|firma|finanziamento|tre|anni|telefono|furba|Buddy|codice|amico|acquisto|dieci|carta|succede|cinquanta|bonus|rata|meno|stesso|iphone|debito|l'altro|schermo|link)$/i;
  const T = { usc: wt(L[0], /uscito/), dic: wt(L[0], /diciotto/), ami: wt(L[0], /amici/), mil: wt(L[1], /milleduecento/i), tre: wt(L[1], /trentasei/i), fin: wt(L[1], /finisci/), ven: wt(L[1], /ventuno/), fir: wt(L[2], /firma/), anni: wt(L[2], /anni/), lav: wt(L[2], /lavora/),
    apr: wt(L[3], /apre/), cod: wt(L[3], /codice/), acq: wt(L[3], /acquisto/), die: wt(L[3], /dieci/), cb: wt(L[3], /carta/), arr: wt(L[4], /arrivano/), b50: wt(L[4], /cinquanta/),
    ami2: wt(L[5], /amico/), rat: wt(L[5], /rata/), ste: wt(L[6], /stesso/i), deb: wt(L[6], /debito/), alt: wt(L[6], /l'altro/), code: wt(L[7], /codice/) };
  const CUT1 = L[1].t0 - .1, CUT2 = L[2].t0 - .1, CUT3 = L[3].t0 - .1, CUT_PAY = T.acq - .2, CUT4 = L[4].t0 - .1, CUT5 = L[5].t0 - .1, CUT6 = L[6].t0 - .1;
  const FT = k => T.ami2 + .1 + k * .4;
  const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
  const LOAN = [['Prezzo', '1.239,00 €'], ['Durata', '36 mesi'], ['Rata mensile', '34,42 €']];
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    const light = t < CUT3 ? 0 : t < CUT4 ? 1 : t < CUT5 ? 0 : 1;
    let c = [540, 960, 1];
    if (t < CUT1) { const z = ease(clamp((t - T.ami + .3) / .7)); c = [540, lerp(820, 1000, z), lerp(1.45, .92, z)]; }
    else if (t < CUT2) { const u = ease(clamp((t - CUT1) / 3.5)); c = [540, 940, lerp(1.05, 1.18, u)]; if (t > T.mil) { const s = Math.max(0, 1 - (t - T.mil) / .5) * 14; c[0] += Math.sin(t * 90) * s; } }
    else if (t < CUT3) { const u = ease(clamp((t - CUT2) / 4.5)); c = [540, lerp(1100, 1140, u), lerp(1, 1.06, u)]; }
    else if (t < CUT_PAY) { const u = ease(clamp((t - CUT3) / 4)); c = [540, 980, lerp(1, 1.08, u)]; }
    else if (t < CUT4) c = [580, 1000, 1];
    else if (t < CUT5) { const r = ease(clamp((t - T.arr + .1) / .5)); c = [540, lerp(1000, 760, r), lerp(1.15, .85, r)]; }
    else if (t < CUT6) { const w = ease(clamp((t - CUT5) / .8)); c = [540, lerp(980, 1080, w), lerp(1.05, .78, w)]; }
    else { const u = ease(clamp((t - CUT6) / 2.5)); c = [540, 1100, lerp(.92, 1, u)]; }
    cam(...c); bg(light); if (t < CUT3) spot(540, 760, 700, 1);
    if (t < CUT1) { const fl = Math.sin(t * 1.6) * 12; pedestal(540, 1240); X.save(); const g = X.createRadialGradient(540, 900, 50, 540, 900, 420); g.addColorStop(0, 'rgba(255,240,210,.35)'); g.addColorStop(1, 'rgba(255,240,210,0)'); X.fillStyle = g; X.fillRect(100, 450, 880, 900); X.restore();
      backPhone(540, 900 + fl, .95, Math.sin(t * .9) * .08);
      [[150, 1800], [930, 1800], [320, 1900], [760, 1900]].forEach(([x, y], k) => { const a = back(clamp((t - T.ami + .1 - k * .12) / .35), 1.6); if (a <= 0) return; X.save(); X.globalAlpha = clamp(a); figure('gray', x, y + (1 - a) * 200, .62, { t, armR: [40, 110, 'open'], armL: [8, 6, 'open'], hold: () => backPhone(0, -40, .2, -.3) }); X.restore(); }); }
    else if (t < CUT2) { paper(540, 900, 1.15, -.03, 'FINANZIAMENTO', LOAN, '36 RATE', 'Smartphone 18 Pro · 256 GB'); if (t > T.ven - .1) stamp('GIÀ VECCHIO', 540, 1290, A(t, T.ven - .1, .25), '#c4121c', -.1, 96); }
    else if (t < CUT3) { const sg = ease(clamp((t - T.fir + .1) / .4)); paper(800, 1060, .5, .06, 'FINANZIAMENTO', LOAN, '36 RATE', ''); if (t > T.fir + .3) stamp('FIRMATO', 800, 1100, A(t, T.fir + .3, .2), '#2a2a2e', -.12, 64);
      figure('gray', 360, 1800, .95, { t, armR: [lerp(8, 62, sg), lerp(6, 20, sg), 'fist'], armL: [8, 6, 'open'], lean: t > T.anni ? 3 : 0 });
      if (t > T.anni - .1) { const a = back(clamp((t - T.anni + .1) / .4), 1.4); X.save(); X.globalAlpha = clamp(a); chain(400, 1790, lerp(400, 190, a), 1800, t); X.restore(); } }
    else if (t < CUT_PAY) furbaPhone(t, T.apr, T.cod);
    else if (t < CUT4) payShot(t, T.die - .3, T.cb + .1);
    else if (t < CUT5) saiShot(t, T.arr);
    else if (t < CUT6) { friends(t, FT, 3, [[160, 1500], [920, 1500], [540, 1380]]); figure('wolf', 540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) } }); }
    else { const ga = .8; figure('gray', 230, 1800, .85, { t, armR: [20, 60, 'fist'], armL: [8, 6, 'open'], hold: () => backPhone(0, -40, .2, -.2), lean: 4 }); if (t > T.deb - .2) chain(260, 1790, 110, 1800, t);
      figure('wolf', 800, 1800, .95, { t, armR: [24, 120, 'fist'], armL: [42, -84, 'fist'], face: { shades: t > T.alt - .1, grin: 1 }, hold: () => backPhone(0, -50, .24, .2) }); }
    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0);
    if (i === 0 && t > T.dic) tag('NUOVO · 18 PRO', 540, 300, A(t, T.dic, .3), OUT, 70);
    if (i === 1 && t > T.mil) { X.fillStyle = `rgba(230,20,30,${.3 * Math.max(0, 1 - (t - T.mil) / .5)})`; X.fillRect(0, 0, W, H); tag('1.239 €', 540, 260, A(t, T.mil, .3), RED, 90); }
    if (i === 2 && t > T.anni) tag('3 ANNI DI RATE', 540, 300, A(t, T.anni, .3), RED, 70);
    if (i === 4 && t > T.arr - .1) movimenti(t, T.arr, T.b50 + .25, A(t, T.arr - .1, .35), 300, 'Bonus benvenuto', '+50,00 €', 'Acquisto');
    if (t > T.cb + .1 && t < CUT4) confetti(t, T.cb + .1, 30);
    if (i === 5) { const n = [0, 1, 2].filter(k => t > FT(k)).length; tag('RATE: ' + (36 - n), 540, 300, A(t, CUT5, .3), n ? GREEN : OUT, 90); }
    if (i === 6) { if (t > T.deb - .1) stamp('DEBITO', 260, 820, A(t, T.deb - .1, .25), '#c4121c', -.1, 90); if (t > T.alt) stamp('ZERO RATE', 780, 760, A(t, T.alt, .25), '#16a34a', .08, 80); }
    if (i < 7) bigCaps(t, G, KEY, (i === 4 && t > T.arr) ? 1560 : i === 1 ? 1740 : 1180);
    if (i === 7) codeEnd(t, { ...L[7], t0: T.code - .1 }, codeCard);
    const g = X.createRadialGradient(540, 960, 520, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(.05, 'whoosh'); at(T.dic, 'ding'); [0, 1, 2, 3].forEach(k => at(T.ami - .1 + k * .12, 'pop')); at(CUT1, 'whoosh'); at(T.mil, 'buzz'); at(T.tre, 'thud'); at(T.ven - .1, 'snap'); at(CUT2, 'whoosh'); at(T.fir + .3, 'snap'); at(T.anni - .1, 'thud');
  at(CUT3, 'whoosh'); at(T.apr - .2, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + CODE.length * .055, 'ding'); at(CUT_PAY, 'whoosh'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash');
  at(CUT4, 'thud'); at(T.arr - .1, 'whoosh'); at(T.b50 + .25, 'cash'); at(CUT5, 'whoosh'); [0, 1, 2].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(CUT6, 'whoosh'); at(T.deb - .1, 'thud'); at(T.alt, 'snap'); at(L[7].t0, 'whoosh'); at(wt(L[7], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
