// "Controlli l'estratto conto... e scopri che paghi sei abbonamenti." — the normal one cancels everything and stares at the ceiling,
// the smart wolf covers a month of subscriptions with the 50 € Buddy bonus (≥10 € purchase with a friend code), gym still unused.
import { clamp, lerp, back, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard } from './kit.js';
import { codeEnd } from './common.js';
import { capGroups, bigCaps, movimenti } from './caps.js';
import { bg, spot, figure, phone, ease } from './flat.js';
import { CODE, furbaPhone, payShot, saiShot, friends, stamp } from './shots.js';
import { bankScreen, sofa, tvIcon, noteIcon, dumbbell } from './more.js';

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL);
  const KEY = /^(l'estratto|conto|sei|abbonamenti|film|musica|palestra|marzo|normale|disdice|soffitto|furba|Buddy|codice|amico|acquisto|dieci|carta|succede|cinquanta|bonus|mese|intero|pagato|palestra|lui|schermo|link)$/i;
  const T = { est: wt(L[0], /estratto/), sei: wt(L[0], /^sei$/), abb: wt(L[0], /abbonamenti/), fil: wt(L[1], /film/i), mus: wt(L[1], /musica/), pal: wt(L[1], /palestra/), mar: wt(L[1], /marzo/), dis: wt(L[2], /disdice/), sof: wt(L[2], /soffitto/),
    apr: wt(L[3], /apre/), cod: wt(L[3], /codice/), acq: wt(L[3], /acquisto/), die: wt(L[3], /dieci/), cb: wt(L[3], /carta/), arr: wt(L[4], /arrivano/), b50: wt(L[4], /cinquanta/),
    pag: wt(L[5], /pagato/), ami: wt(L[5], /amico/), alt: wt(L[5], /altro/), pal2: wt(L[6], /palestra/i), con: wt(L[6], /continua/i), alm: wt(L[6], /almeno/), lui: wt(L[6], /lui/), code: wt(L[7], /codice/) };
  const CUT1 = L[1].t0 - .1, CUT2 = L[2].t0 - .1, CUT3 = L[3].t0 - .1, CUT_PAY = T.acq - .2, CUT4 = L[4].t0 - .1, CUT5 = L[5].t0 - .1, CUT_F = T.ami - .35, CUT6 = L[6].t0 - .1;
  const FT = k => T.alt - .2 + k * .3;
  const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
  const ROWS = [['Film in streaming', '-13,99 €', '#e0232c'], ['Musica premium', '-10,99 €', '#16a34a'], ['Palestra', '-39,90 €', '#f59e0b'], ['Cloud foto', '-2,99 €', '#3b82f6'], ['Serie TV plus', '-8,99 €', '#7c3aed'], ['App dieta', '-9,99 €', '#ec4899']];
  const ROWS2 = [['Bonus benvenuto', '+50,00 €', '#16a34a'], ...ROWS.slice(0, 5)];
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    const light = t < CUT3 ? 0 : t < CUT4 ? 1 : t < CUT5 ? 0 : 1;
    let c = [540, 960, 1];
    if (t < CUT1) { const z = ease(clamp((t - T.sei + .3) / .8)); c = [lerp(600, 760, z), lerp(960, 1040, z), lerp(1.05, 1.45, z)]; if (t > T.abb + .2) { const s = Math.max(0, 1 - (t - T.abb - .2) / .5) * 12; c[0] += Math.sin(t * 90) * s; } }
    else if (t < CUT2) { const u = ease(clamp((t - CUT1) / 3.5)); c = [540, 960, lerp(1, 1.1, u)]; if (t > T.mar) { const z = ease(clamp((t - T.mar + .1) / .4)); c = [lerp(540, 860, z), lerp(960, 1020, z), lerp(1.1, 2, z)]; } }
    else if (t < CUT3) { const u = ease(clamp((t - CUT2) / 4)); c = [540, lerp(1150, 1220, u), lerp(1, 1.1, u)]; }
    else if (t < CUT_PAY) { const u = ease(clamp((t - CUT3) / 4)); c = [540, 980, lerp(1, 1.08, u)]; }
    else if (t < CUT4) c = [580, 1000, 1];
    else if (t < CUT5) { const r = ease(clamp((t - T.arr + .1) / .5)); c = [540, lerp(1000, 760, r), lerp(1.15, .85, r)]; }
    else if (t < CUT_F) c = [540, 960, 1];
    else if (t < CUT6) { const w = ease(clamp((t - CUT_F) / .8)); c = [540, lerp(980, 1080, w), lerp(1.05, .78, w)]; }
    else { const u = ease(clamp((t - CUT6) / 3)); c = [540, 1150, lerp(1, 1.08, u)]; }
    cam(...c); bg(light); if (t < CUT3) spot(540, 800, 700, 1);
    if (t < CUT1) { phone(770, 1000, 1.05, (w, h) => bankScreen(w, h, t, T.est, ROWS, T.abb, '-86,85 € / mese'), .04);
      figure('wolf', 300, 1800, .95, { t, armR: [8, 6, 'open'], armL: [8, 6, 'open'], face: t > T.abb ? { shock: 1 } : {}, tilt: t > T.abb ? -5 : 0 }); }
    else if (t < CUT2) { const p = (tm, x, f) => { const k = back(clamp((t - tm + .1) / .35), 2); if (k > 0) { X.save(); X.translate(x, 960); X.scale(k, k); f(); X.restore(); } };
      p(T.fil, 200, () => tvIcon(0, 0, 1.25)); p(T.mus, 540, () => noteIcon(0, 0, 1.1)); p(T.pal, 870, () => dumbbell(0, 60, 1, clamp((t - T.mar + .2) / .4)));
      if (t > T.mar) { X.fillStyle = 'rgba(200,190,170,.55)'; for (let k = 0; k < 18; k++) { const h = Math.sin(k * 77.1) * .5 + .5, hy = (t * 30 + k * 40) % 200; X.beginPath(); X.arc(720 + h * 300, 860 + hy, 3, 0, 7); X.fill(); } } }
    else if (t < CUT3) { sofa(540, 1800, .95, '#4a4a52'); figure('gray', 540, 1720, .95, { t, sit: 1, armR: [30, -20, 'open'], armL: [30, -20, 'open'], tilt: -14 });
      tvIcon(200, 660, .75); noteIcon(540, 620, .7); dumbbell(870, 680, .75, 0); [[200, 670], [540, 630], [870, 680]].forEach(([x, y], k) => { const a = A(t, T.dis - .1 + k * .25, .25); if (a > 0) stamp('DISDETTO', x, y, a, '#c4121c', -.1 + k * .08, 50); });
      X.strokeStyle = '#2a2a2e'; X.lineWidth = 6; X.beginPath();  }
    else if (t < CUT_PAY) furbaPhone(t, T.apr, T.cod);
    else if (t < CUT4) payShot(t, T.die - .3, T.cb + .1);
    else if (t < CUT5) saiShot(t, T.arr);
    else if (t < CUT_F) { figure('wolf', 300, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1 } }); phone(790, 960, .85, (w, h) => bankScreen(w, h, t, CUT5 - 2, ROWS2, T.pag - .1, 'COPERTI: 1 MESE', '#16a34a'), .05); }
    else if (t < CUT6) { friends(t, FT, 3, [[160, 1500], [920, 1500], [540, 1380]]); figure('wolf', 540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) } }); }
    else { sofa(540, 1800, .95); figure('wolf', 540, 1720, .95, { t, sit: 1, armR: [35, -10, 'open'], armL: [35, -10, 'open'], face: { shades: t > T.alm, grin: 1 }, tilt: -4 });
      dumbbell(870, 1760, .55, 1); if (t > T.lui - .15) stamp('0 €', 870, 1640, A(t, T.lui - .15, .25), '#16a34a', -.12, 90); }
    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0);
    if (i === 0 && t > T.abb + .2) { X.fillStyle = `rgba(230,20,30,${.3 * Math.max(0, 1 - (t - T.abb - .2) / .5)})`; X.fillRect(0, 0, W, H); }
    if (i === 1 && t > T.mar) tag('ULTIMO INGRESSO: MARZO', 540, 330, A(t, T.mar, .3), RED, 62);
    if (i === 4 && t > T.arr - .1) movimenti(t, T.arr, T.b50 + .25, A(t, T.arr - .1, .35), 300, 'Bonus benvenuto', '+50,00 €', 'Acquisto');
    if (t > T.cb + .1 && t < CUT4) confetti(t, T.cb + .1, 30);
    if (i === 5 && t >= CUT_F) { const n = [0, 1, 2].filter(k => t > FT(k)).length; if (n) tag('+' + n + ' MESE' + (n > 1 ? 'I' : ''), 540, 300, A(t, FT(0), .3), GREEN, 90); }
    if (i < 7) bigCaps(t, G, KEY, (i === 4 && t > T.arr) ? 1560 : i === 0 ? 1720 : 1180);
    if (i === 7) codeEnd(t, { ...L[7], t0: T.code - .1 }, codeCard);
    const g = X.createRadialGradient(540, 960, 520, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(.05, 'whoosh'); for (let k = 0; k < 6; k++) at(T.est + k * .22, 'pop'); at(T.abb, 'thud'); at(T.abb + .2, 'buzz'); at(CUT1, 'whoosh'); at(T.fil - .1, 'pop'); at(T.mus - .1, 'pop'); at(T.pal - .1, 'pop'); at(T.mar, 'thud');
  at(CUT2, 'whoosh'); [0, 1, 2].forEach(k => at(T.dis - .1 + k * .25, 'snap')); at(CUT3, 'whoosh'); at(T.apr - .2, 'pop');
  for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + CODE.length * .055, 'ding'); at(CUT_PAY, 'whoosh'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash');
  at(CUT4, 'thud'); at(T.arr - .1, 'whoosh'); at(T.b50 + .25, 'cash'); at(CUT5, 'whoosh'); at(T.pag - .1, 'ding'); at(CUT_F, 'whoosh'); [0, 1, 2].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); });
  at(CUT6, 'whoosh'); at(T.lui - .15, 'snap'); at(L[7].t0, 'whoosh'); at(wt(L[7], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
