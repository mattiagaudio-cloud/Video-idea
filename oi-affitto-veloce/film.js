// "Ti scrive il padrone di casa..." — rent goes up 50 €; the normal one tightens the belt and stays home on Saturday night,
// the smart wolf gets the 50 € Buddy bonus (≥10 € purchase with a friend code) = exactly the increase, and shrugs.
import { clamp, lerp, back, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard } from './kit.js';
import { codeEnd } from './common.js';
import { capGroups, bigCaps, movimenti } from './caps.js';
import { bg, spot, figure, phone, ease, coinRain2 } from './flat.js';
import { CODE, furbaPhone, payShot, saiShot, friends, stamp, paper } from './shots.js';
import { chatScreen, sofa, moonWindow, clockTag } from './more.js';

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL);
  const KEY = /^(padrone|casa|auguri|affitto|aumenta|cinquanta|normale|cinghia|sabato|casa|furba|Buddy|codice|amico|acquisto|dieci|carta|succede|bonus|l'aumento|esattamente|amico|spalle|l'affitto|schermo|link)$/i;
  const T = { scr: wt(L[0], /scrive/), pad: wt(L[0], /padrone/), aug: wt(L[0], /auguri/), aff: wt(L[1], /affitto/), c50: wt(L[1], /cinquanta/), cin: wt(L[2], /cinghia/), sab: wt(L[2], /sabato/),
    apr: wt(L[3], /apre/), cod: wt(L[3], /codice/), acq: wt(L[3], /acquisto/), die: wt(L[3], /dieci/), cb: wt(L[3], /carta/), arr: wt(L[4], /arrivano/), b50: wt(L[4], /cinquanta/),
    esa: wt(L[5], /esattamente/i), ami: wt(L[5], /amico/), alt: wt(L[5], /altri/), alz: wt(L[6], /alza/), spa: wt(L[6], /spalle/), code: wt(L[6 + 1], /codice/) };
  const CUT1 = L[1].t0 - .1, CUT2 = L[2].t0 - .1, CUT3 = L[3].t0 - .1, CUT_PAY = T.acq - .2, CUT4 = L[4].t0 - .1, CUT5 = L[5].t0 - .1, CUT_F = T.ami - .35, CUT6 = L[6].t0 - .1;
  const FT = k => T.alt - .1 + k * .35;
  const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
  const MSG = [{ t: T.pad, from: 'Padrone di casa', text: 'Buongiorno. Una piccola comunicazione...', col: '#7c3aed' }, { t: T.aug - .2, from: 'Padrone di casa', text: "Dal mese prossimo l'affitto passa a 700 €.", col: '#7c3aed' }];
  const RENT = [['Canone attuale', '650,00 €'], ['Nuovo canone', '700,00 €'], ['Decorrenza', 'mese prossimo']];
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    const light = t < CUT3 ? 0 : t < CUT4 ? 1 : t < CUT5 ? 0 : 1;
    let c = [540, 960, 1];
    if (t < CUT1) { const z = ease(clamp(t / 3.4)); c = [lerp(700, 600, z), lerp(860, 960, z), lerp(1.5, 1.05, z)]; }
    else if (t < CUT2) { const u = ease(clamp((t - CUT1) / 3)); c = [540, 940, lerp(1.05, 1.2, u)]; if (t > T.c50) { const s = Math.max(0, 1 - (t - T.c50) / .5) * 14; c[0] += Math.sin(t * 90) * s; } }
    else if (t < CUT3) { const u = ease(clamp((t - CUT2) / 4)); c = [540, lerp(1150, 1250, u), lerp(1, 1.1, u)]; }
    else if (t < CUT_PAY) { const u = ease(clamp((t - CUT3) / 4)); c = [540, 980, lerp(1, 1.08, u)]; }
    else if (t < CUT4) c = [580, 1000, 1];
    else if (t < CUT5) { const r = ease(clamp((t - T.arr + .1) / .5)); c = [540, lerp(1000, 760, r), lerp(1.15, .85, r)]; }
    else if (t < CUT_F) c = [540, 960, 1];
    else if (t < CUT6) { const w = ease(clamp((t - CUT_F) / .8)); c = [540, lerp(980, 1080, w), lerp(1.05, .78, w)]; }
    else { const u = ease(clamp((t - CUT6) / 3)); c = [540, 1000, lerp(1, 1.08, u)]; }
    cam(...c); bg(light); if (t < CUT3) spot(540, 800, 700, 1);
    if (t < CUT1) { phone(770, 960, 1.05, (w, h) => chatScreen(w, h, t, 'Padrone di casa', 'online', MSG), .04);
      figure('wolf', 300, 1800, .95, { t, armR: [20, 40, 'fist'], armL: [8, 6, 'open'], face: t > T.aug - .2 ? { shock: 1 } : {}, tilt: t > T.aug ? -5 : 0 }); }
    else if (t < CUT2) { paper(540, 900, 1.15, -.03, 'CONTRATTO AFFITTO', RENT, '+50,00 €', 'Comunicazione del proprietario'); if (t > T.c50) stamp('AUMENTO', 540, 1420, A(t, T.c50, .25), '#c4121c'); }
    else if (t < CUT3) { moonWindow(840, 1060, 1); sofa(470, 1800, .95); figure('gray', 470, 1720, .95, { t, sit: 1, armR: [22, -60, 'fist'], armL: [22, -60, 'fist'], tilt: 8 });
      if (t > T.sab - .2) clockTag(840, 790, 1, 'SAB 21:30'); }
    else if (t < CUT_PAY) furbaPhone(t, T.apr, T.cod);
    else if (t < CUT4) payShot(t, T.die - .3, T.cb + .1);
    else if (t < CUT5) saiShot(t, T.arr);
    else if (t < CUT_F) { figure('wolf', 300, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1 } }); paper(760, 960, .62, .06, 'CONTRATTO AFFITTO', RENT, '+50,00 €', ''); stamp('COPERTO', 760, 1000, A(t, T.esa + .1, .25), '#16a34a', -.15, 120); }
    else if (t < CUT6) { friends(t, FT, 3, [[160, 1500], [920, 1500], [540, 1380]]); figure('wolf', 540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) } }); }
    else { const sh = ease(clamp((t - T.spa + .25) / .3)); paper(870, 860, .45, .08, 'CONTRATTO AFFITTO', RENT, '+50,00 €', ''); stamp('COPERTO', 870, 880, 1, '#16a34a', -.15, 100);
      figure('wolf', 380, 1800, .95, { t, armR: [lerp(8, 30, sh), lerp(6, 112, sh), 'open'], armL: [lerp(8, 30, sh), lerp(6, 112, sh), 'open'], face: sh > .5 ? { closed: 1, grin: 1 } : { grin: 1 }, tilt: lerp(0, -6, sh) }); }
    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0);
    if (i === 1 && t > T.c50) { X.fillStyle = `rgba(230,20,30,${.3 * Math.max(0, 1 - (t - T.c50) / .5)})`; X.fillRect(0, 0, W, H); }
    if (i === 2 && t > T.cin - .1) tag('STRINGERE LA CINGHIA', 540, 300, A(t, T.cin - .1, .3), RED, 60);
    if (i === 4 && t > T.arr - .1) movimenti(t, T.arr, T.b50 + .25, A(t, T.arr - .1, .35), 300, 'Bonus benvenuto', '+50,00 €', 'Acquisto');
    if (t > T.cb + .1 && t < CUT4) confetti(t, T.cb + .1, 30);
    if (i === 5 && t < CUT_F) { tag('AUMENTO: 50 €', 540, 270, A(t, CUT5, .3), RED, 70); tag('BONUS: 50 €', 540, 400, A(t, T.esa, .3), GREEN, 70); }
    if (i === 5 && t >= CUT_F) { const n = [0, 1, 2].filter(k => t > FT(k)).length; if (n) tag('+' + (n * 50) + ' €', 540, 300, A(t, FT(0), .3), GREEN, 90); }
    if (i === 6 && t > T.spa - .1) confetti(t, T.spa - .1, 20);
    if (i < 7) bigCaps(t, G, KEY, (i === 4 && t > T.arr) ? 1560 : i === 1 ? 1720 : 1180);
    if (i === 7) codeEnd(t, { ...L[7], t0: T.code - .1 }, codeCard);
    const g = X.createRadialGradient(540, 960, 520, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(.05, 'whoosh'); at(T.pad, 'pop'); at(T.aug - .2, 'pop'); at(T.aug, 'thud'); at(CUT1, 'whoosh'); at(T.c50, 'buzz'); at(T.c50 + .05, 'snap'); at(CUT2, 'whoosh'); at(T.sab - .2, 'click'); at(CUT3, 'whoosh'); at(T.apr - .2, 'pop');
  for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + CODE.length * .055, 'ding'); at(CUT_PAY, 'whoosh'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash');
  at(CUT4, 'thud'); at(T.arr - .1, 'whoosh'); at(T.b50 + .25, 'cash'); at(CUT5, 'whoosh'); at(T.esa, 'ding'); at(T.esa + .1, 'snap'); at(CUT_F, 'whoosh'); [0, 1, 2].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); });
  at(CUT6, 'whoosh'); at(T.spa - .1, 'pop'); at(L[7].t0, 'whoosh'); at(wt(L[7], /link/i), 'ding');
  { const t3 = L[3].t0; for (let k = EV.length - 1; k >= 0; k--) if (EV[k].t > t3 - .6 && EV[k].t < t3 - .05 && !(EV[k].type === "whoosh" && Math.abs(EV[k].t - CUT3) < .01)) EV.splice(k, 1); }
  EV.sort((a, b) => a.t - b.t); for (let k = EV.length - 1; k > 0; k--) if (EV[k].type === EV[k - 1].type && EV[k].t - EV[k - 1].t < .12) EV.splice(k, 1);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
