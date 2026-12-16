// "Facciamo un regalo a Giulia? Venti euro a testa." — third birthday of the month; the normal one pays and fakes a fever to skip dinner,
// the smart wolf pays the gift with the 50 € Buddy bonus (≥10 € purchase with a friend code), goes to dinner, keeps 30 € and sends Giulia his code.
import { clamp, lerp, back, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard } from './kit.js';
import { codeEnd } from './common.js';
import { capGroups, bigCaps, movimenti } from './caps.js';
import { bg, spot, figure, phone, ease, coinRain2 } from './flat.js';
import { CODE, furbaPhone, payShot, saiShot, stamp } from './shots.js';
import { chatScreen, monthCal, gift, bed, thermo, cake } from './more.js';

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL);
  const KEY = /^(gruppo|regalo|Giulia|venti|testa|terzo|compleanno|normale|paga|febbre|cena|furba|Buddy|codice|amico|acquisto|dieci|carta|succede|cinquanta|bonus|trenta|extra|schermo|link)$/i;
  const T = { gru: wt(L[0], /gruppo/), fac: wt(L[0], /facciamo/), ven: wt(L[0], /venti/i), ter: wt(L[1], /terzo/), com: wt(L[1], /compleanno/), pag: wt(L[2], /paga/), feb: wt(L[2], /febbre/), cen: wt(L[2], /cena/),
    apr: wt(L[3], /apre/), cod: wt(L[3], /codice/), acq: wt(L[3], /acquisto/), die: wt(L[3], /dieci/), cb: wt(L[3], /carta/), arr: wt(L[4], /arrivano/), b50: wt(L[4], /cinquanta/),
    reg: wt(L[5], /regalo/), cen2: wt(L[5], /cena/), tre: wt(L[5], /trenta/), giu: wt(L[6], /giulia/i), ext: wt(L[6], /extra/), man: wt(L[6], /manda/), cod2: wt(L[6], /codice/), code: wt(L[7], /codice/) };
  const CUT1 = L[1].t0 - .1, CUT2 = L[2].t0 - .1, CUT3 = L[3].t0 - .1, CUT_PAY = T.acq - .2, CUT4 = L[4].t0 - .1, CUT5 = L[5].t0 - .1, CUT6 = L[6].t0 - .1;
  const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
  const MSG = [{ t: T.gru + .1, from: 'Marco', text: 'Ragazzi, facciamo un regalo a Giulia?', col: '#c2410c' }, { t: T.ven, from: 'Sara', text: 'Venti euro a testa!', col: '#7c3aed' }, { t: T.ven + .7, from: 'Luca', text: 'Ci sto. Cena sabato?', col: '#0e7490' }];
  const SICK = [{ t: T.feb, me: 1, text: 'Ragazzi stasera non ce la faccio, ho la febbre...' }];
  const GIU = [{ t: T.man + .1, me: 1, text: 'Auguri Giulia! Regalo extra: il mio codice ' + CODE }, { t: T.cod2 + .5, from: 'Giulia', text: 'Ahahah grazie!!', col: '#be185d' }];
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    const light = t < CUT3 ? 0 : t < CUT4 ? 1 : t < CUT5 ? 0 : 1;
    let c = [540, 960, 1];
    if (t < CUT1) { const z = ease(clamp(t / 3.6)); c = [lerp(720, 610, z), lerp(860, 960, z), lerp(1.5, 1.05, z)]; }
    else if (t < CUT2) { const u = ease(clamp((t - CUT1) / 2.4)); c = [540, 960, lerp(1.05, 1.18, u)]; if (t > T.com) { const s = Math.max(0, 1 - (t - T.com) / .5) * 12; c[0] += Math.sin(t * 90) * s; } }
    else if (t < CUT3) { const u = ease(clamp((t - CUT2) / 4)); c = [540, lerp(1100, 1160, u), lerp(1, 1.08, u)]; }
    else if (t < CUT_PAY) { const u = ease(clamp((t - CUT3) / 4)); c = [540, 980, lerp(1, 1.08, u)]; }
    else if (t < CUT4) c = [580, 1000, 1];
    else if (t < CUT5) { const r = ease(clamp((t - T.arr + .1) / .5)); c = [540, lerp(1000, 760, r), lerp(1.15, .85, r)]; }
    else if (t < CUT6) c = [540, 1000, 1];
    else { const u = ease(clamp((t - CUT6) / 3)); c = [580, 980, lerp(1, 1.06, u)]; }
    cam(...c); bg(light); if (t < CUT3) spot(540, 800, 700, 1);
    if (t < CUT1) { phone(770, 960, 1.05, (w, h) => chatScreen(w, h, t, 'Compleanno Giulia', 'Marco, Sara, Luca, Tu', MSG), .04);
      figure('wolf', 300, 1800, .95, { t, armR: [8, 6, 'open'], armL: [8, 6, 'open'], face: t > T.ven + .2 ? { shock: 1 } : {}, tilt: t > T.ven + .2 ? -5 : 0 }); }
    else if (t < CUT2) monthCal(540, 920, 1.12, t, [[4, CUT1 + .15], [16, CUT1 + .5], [26, T.ter]]);
    else if (t < CUT3) { const tilt = t > T.feb ? 1 : 0; bed(560, 1520, 1.05);
      X.beginPath(); X.ellipse(300, 1300, 70, 84, -.3, 0, 7); X.fillStyle = '#8d8f94'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#141418'; X.stroke();
      X.beginPath(); X.roundRect(300, 1330, 690, 160, 50); X.fillStyle = '#7da0d8'; X.fill(); X.stroke(); if (tilt) thermo(390, 1300, 1.1, -1.25);
      if (t > T.pag - .1) { const k = back(clamp((t - T.pag + .1) / .3), 2); X.save(); X.translate(860, 1120); X.scale(k, k); tag('-20 €', 0, 0, 1, RED, 80); X.restore(); }
      if (t > T.feb - .5) phone(720, 720, .6, (w, h) => chatScreen(w, h, t, 'Compleanno Giulia', 'Marco, Sara, Luca, Tu', SICK), .06); }
    else if (t < CUT_PAY) furbaPhone(t, T.apr, T.cod);
    else if (t < CUT4) payShot(t, T.die - .3, T.cb + .1);
    else if (t < CUT5) saiShot(t, T.arr);
    else if (t < CUT6) { const g = ease(clamp((t - T.reg + .2) / .35));
      figure('wolf', 360, 1800, .95, { t, armR: g > 0 ? [lerp(8, 60, g), lerp(6, 40, g), 'open'] : [8, 6, 'open'], armL: [42, -84, 'fist'], face: { grin: 1 }, hold: g > .05 ? () => { X.rotate(-.2); gift(0, -60, .9 * g, clamp((t - T.cen2) / .4)); } : null });
      if (t > T.cen2) { X.save(); X.translate(820, 1500); const k = back(clamp((t - T.cen2) / .35), 2); X.scale(k, k); cake(0, 0, 1.4); X.restore(); }
      if (t > T.tre - .1) coinRain2(t, T.tre - .1, 12); }
    else { phone(800, 960, .9, (w, h) => chatScreen(w, h, t, 'Giulia', 'online', GIU), .05);
      figure('wolf', 320, 1800, .95, { t, armR: [28, 148, 'point'], armL: [8, 6, 'open'], face: { grin: t > T.man }, tilt: -3 }); }
    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0);
    if (i === 1 && t > T.com) { X.fillStyle = `rgba(230,20,30,${.3 * Math.max(0, 1 - (t - T.com) / .5)})`; X.fillRect(0, 0, W, H); tag('3° COMPLEANNO = -60 €', 540, 270, A(t, T.com, .3), RED, 64); }
    if (i === 2 && t > T.feb) tag('FEBBRE (FINTA)', 540, 300, A(t, T.feb, .3), RED, 66);
    if (i === 4 && t > T.arr - .1) movimenti(t, T.arr, T.b50 + .25, A(t, T.arr - .1, .35), 300, 'Bonus benvenuto', '+50,00 €', 'Acquisto');
    if (t > T.cb + .1 && t < CUT4) confetti(t, T.cb + .1, 30);
    if (i === 5) { tag('REGALO: PAGATO', 540, 250, A(t, T.reg, .3), GREEN, 58); tag('CENA: PRESENTE', 540, 360, A(t, T.cen2, .3), GREEN, 58); if (t > T.tre - .1) tag('+30 €', 540, 500, A(t, T.tre - .1, .3), GREEN, 120); if (t > T.cen2) confetti(t, T.cen2, 24); }
    if (i === 6 && t > T.ext) tag('REGALO EXTRA', 540, 300, A(t, T.ext, .3), OUT, 70);
    if (i < 7) bigCaps(t, G, KEY, (i === 4 && t > T.arr) ? 1560 : i === 1 ? 1760 : i === 2 ? 1700 : 1180);
    if (i === 7) codeEnd(t, { ...L[7], t0: T.code - .1 }, codeCard);
    const g = X.createRadialGradient(540, 960, 520, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(.05, 'whoosh'); MSG.forEach(m => at(m.t, 'pop')); at(T.ven + .2, 'thud'); at(CUT1, 'whoosh'); at(CUT1 + .15, 'pop'); at(CUT1 + .5, 'pop'); at(T.ter, 'pop'); at(T.com, 'buzz'); at(CUT2, 'whoosh'); at(T.pag - .1, 'cash'); at(T.feb, 'pop'); at(CUT3, 'whoosh'); at(T.apr - .2, 'pop');
  for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + CODE.length * .055, 'ding'); at(CUT_PAY, 'whoosh'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash');
  at(CUT4, 'thud'); at(T.arr - .1, 'whoosh'); at(T.b50 + .25, 'cash'); at(CUT5, 'whoosh'); at(T.reg, 'ding'); at(T.cen2, 'pop'); at(T.tre - .1, 'coin'); at(T.tre, 'cash'); at(CUT6, 'whoosh'); GIU.forEach(m => at(m.t, 'pop')); at(L[7].t0, 'whoosh'); at(wt(L[7], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
