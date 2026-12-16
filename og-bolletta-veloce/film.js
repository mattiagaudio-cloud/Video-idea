// "Apri la cassetta delle lettere... ed è arrivata la bolletta della luce." — flat 2D mystery-style short with the gray "persona normale"
// (heating off, under a blanket, snow) and the smart wolf (Buddy with friend code, ≥10 € purchase, +50 €, three friends cover the bill).
import { clamp, lerp, eo, back, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard } from './kit.js';
import { codeEnd } from './common.js';
import { capGroups, bigCaps, movimenti } from './caps.js';
import { bg, spot, figure, phone, rr, ease, INK, coinRain2 } from './flat.js';
import { CODE, furbaPhone, payShot, saiShot, invite, friends, stamp, paper } from './shots.js';
function mailbox(x, y, s, open, env) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = '#2a2a2e'; X.fillRect(-14, 120, 28, 700); rr(-170, -150, 340, 280, 26, '#3f6a55', 7); rr(-120, -110, 240, 30, 10, '#1a1a1e', 5);
  if (env > 0) { X.save(); X.translate(0, -110 - env * 150); X.rotate(-.15 * env); rr(-150, -90, 300, 180, 8, '#f4f1e8', 6); X.strokeStyle = INK; X.lineWidth = 4; X.beginPath(); X.moveTo(-150, -90); X.lineTo(0, 10); X.lineTo(150, -90); X.stroke(); X.fillStyle = '#c4121c'; X.font = "40px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('BOLLETTA', 0, 50); X.restore(); }
  X.save(); X.translate(-170, 130); X.rotate(-open * 1.3); rr(0, -280, 340, 280, 26, '#4c7d66', 7); X.fillStyle = '#e9e9ee'; X.font = "34px 'Lilita One'"; X.textAlign = 'center'; X.fillText('POSTA', 170, -140); X.restore(); X.restore(); }
function radiator(x, y, off) { for (let k = 0; k < 6; k++) rr(x + k * 46, y - 300, 40, 300, 14, '#d9dce2', 5); X.fillStyle = '#2a2a2e'; X.fillRect(x - 10, y - 30, 290, 14); rr(x + 290, y - 120, 60, 60, 30, off ? '#c4121c' : '#22b462', 5); X.fillStyle = '#fff'; X.font = "22px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(off ? 'OFF' : 'ON', x + 320, y - 90); }
function blanketGuy(t, x, y, shiver) { const j = Math.sin(t * 40) * 3 * shiver; figure('gray', x + j, y, .95, { t, sit: 1, armR: [30, -40, 'open'], armL: [30, -40, 'open'], tilt: j * .5 });
  X.save(); X.translate(x + j, y); X.beginPath(); X.moveTo(-260, 0); X.quadraticCurveTo(-300, -300, -160, -540); X.quadraticCurveTo(0, -620, 160, -540); X.quadraticCurveTo(300, -300, 260, 0); X.closePath(); X.fillStyle = '#5a6fa8'; X.fill(); X.lineWidth = 7; X.strokeStyle = INK; X.stroke();
  X.strokeStyle = 'rgba(255,255,255,.25)'; X.lineWidth = 10; for (let k = -2; k <= 2; k++) { X.beginPath(); X.moveTo(k * 90, -560 + Math.abs(k) * 30); X.lineTo(k * 110, 0); X.stroke(); } X.restore(); }
function snow(t, a) { if (a <= 0) return; X.fillStyle = `rgba(255,255,255,${.85 * a})`; for (let k = 0; k < 60; k++) { const h = Math.sin(k * 12.9) * .5 + .5, h2 = Math.sin(k * 78.2) * .5 + .5; const x = (h * 1200 + Math.sin(t + k) * 40) % 1200 - 60, y = (h2 * 2100 + t * (80 + h * 90)) % 2100 - 100; X.beginPath(); X.arc(x, y, 5 + h2 * 7, 0, 7); X.fill(); } }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL);
  const KEY = /^(cassetta|lettere|bolletta|luce|centoventi|venerdì|normale|riscaldamento|l'inverno|coperta|furba|Buddy|UniCredit|codice|amico|acquisto|dieci|carta|succede|cinquanta|bonus|amici|tre|registra|schermo|link)$/i;
  const T = { cas: wt(L[0], /cassetta/), bol: wt(L[0], /bolletta/), luc: wt(L[0], /luce/), cen: wt(L[1], /centoventi/i), ven: wt(L[1], /venerdì/), spe: wt(L[2], /spegne/), cop: wt(L[2], /coperta/), apr: wt(L[3], /apre/), cod: wt(L[3], /codice/), acq: wt(L[3], /acquisto/),
    die: wt(L[3], /dieci/), cb: wt(L[3], /carta/), arr: wt(L[4], /arrivano/), c50: wt(L[4], /cinquanta/), gir: wt(L[5], /gira/), c50b: wt(L[5], /cinquanta/), bas: wt(L[5], /bastano/i), tre: wt(L[5], /^tre$/), cpt: wt(L[5], /coperta/), code: wt(L[6], /codice/) };
  const CUT1 = L[1].t0 - .1, CUT2 = L[2].t0 - .1, CUT3 = L[3].t0 - .1, CUT_PAY = T.acq - .2, CUT4 = L[4].t0 - .1, CUT5 = L[5].t0 - .1, CUT_BILL = T.bas - .15;
  const FT = k => T.c50b + .2 + k * .4;
  const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    const light = t < CUT3 ? 0 : t < CUT4 ? 1 : t < CUT5 ? 0 : 1;
    let c = [540, 960, 1];
    if (t < CUT1) { const u = ease(clamp(t / 3.6)); c = [lerp(760, 600, u), lerp(860, 980, u), lerp(1.7, 1.05, u)]; }
    else if (t < CUT2) { const u = ease(clamp((t - CUT1) / 2.8)); c = [540, 940, lerp(1.05, 1.2, u)]; if (t > T.cen) { const s = Math.max(0, 1 - (t - T.cen) / .5) * 14; c[0] += Math.sin(t * 90) * s; } }
    else if (t < CUT3) { const u = ease(clamp((t - CUT2) / 4)); c = [540, lerp(1150, 1250, u), lerp(1, 1.12, u)]; }
    else if (t < CUT_PAY) { const u = ease(clamp((t - CUT3) / 4)); c = [540, 980, lerp(1, 1.08, u)]; }
    else if (t < CUT4) c = [580, 1000, 1];
    else if (t < CUT5) { const r = ease(clamp((t - T.arr + .1) / .5)); c = [540, lerp(1000, 760, r), lerp(1.15, .85, r)]; }
    else if (t < CUT_BILL) { const w = ease(clamp((t - T.c50b) / .8)); c = [540, lerp(980, 1080, w), lerp(1.05, .78, w)]; }
    else c = [540, 960, 1];
    cam(...c); bg(light); if (t < CUT2) spot(540, 800, 700, 1);
    if (t < CUT1) { const op = ease(clamp((t - T.cas) / .5)), env = back(clamp((t - T.bol + .3) / .5), 1.6); mailbox(780, 900, 1, op, env);
      figure('wolf', 360, 1800, .95, { t, armR: [lerp(8, 70, op) * (1 - env * .3), 10, 'open'], armL: [8, 6, 'open'], face: t > T.bol ? { shock: 1 } : {}, tilt: t > T.bol ? -4 : 0 }); }
    else if (t < CUT2) { paper(540, 900, 1.15, -.03, 'BOLLETTA LUCE', [['Periodo', 'Nov - Dic'], ['Consumo', '410 kWh'], ['Quota fissa', '18,40 €']], '120,00 €', 'Da pagare entro: VENERDÌ'); }
    else if (t < CUT3) { const off = t > T.spe + .2; radiator(130, 1560, off); blanketGuy(t, 660, 1800, off ? 1 : 0); if (off) { X.fillStyle = 'rgba(120,170,255,.12)'; X.fillRect(-500, -500, 2200, 3000); } }
    else if (t < CUT_PAY) furbaPhone(t, T.apr, T.cod);
    else if (t < CUT4) payShot(t, T.die - .3, T.cb + .1);
    else if (t < CUT5) saiShot(t, T.arr);
    else if (t < CUT_BILL) { friends(t, FT, 3, [[160, 1500], [920, 1500], [540, 1380]]);
      figure('wolf', 540, 1800, .95, { t, armR: t < T.c50b ? [14, 92, 'fist'] : [42, -84, 'fist'], armL: t < T.c50b ? [8, 6, 'open'] : [42, -84, 'fist'], face: { grin: t > FT(0) }, hold: t < T.c50b ? () => { X.translate(60, 20); X.rotate(-.1); phone(0, -120, .55, invite); } : null }); }
    else { figure('wolf', 300, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1 } }); paper(760, 960, .62, .06, 'BOLLETTA LUCE', [['Periodo', 'Nov - Dic'], ['Consumo', '410 kWh'], ['Quota fissa', '18,40 €']], '120,00 €', 'Da pagare entro: VENERDÌ');
      if (t > T.cpt - .1) coinRain2(t, T.cpt - .1, 20); }
    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); snow(t, t > CUT2 && t < CUT3 && t > T.spe + .2 ? 1 : 0);
    if (i === 1 && t > T.cen) { X.fillStyle = `rgba(230,20,30,${.3 * Math.max(0, 1 - (t - T.cen) / .5)})`; X.fillRect(0, 0, W, H); if (t > T.ven - .1) stamp('SCADE VENERDÌ', 540, 1500, A(t, T.ven - .1, .25), '#c4121c'); }
    if (i === 2 && t > T.spe + .2) tag('RISCALDAMENTO: OFF', 540, 330, A(t, T.spe + .2, .3), RED, 60);
    if (i === 4 && t > T.arr - .1) movimenti(t, T.arr, T.c50 + .25, A(t, T.arr - .1, .35), 300, 'Bonus benvenuto', '+50,00 €', 'Acquisto');
    if (t > T.cb + .1 && t < CUT4) confetti(t, T.cb + .1, 30);
    if (i === 5 && t < CUT_BILL) { const n = [0, 1, 2].filter(k => t > FT(k)).length; tag('BONUS: ' + (50 + n * 50) + ' €', 540, 300, A(t, T.gir, .3), GREEN, 90); }
    if (i === 5 && t >= CUT_BILL) { tag('BONUS: 200 €', 540, 300, 1, GREEN, 90); if (t > T.cpt - .1) stamp('COPERTA', 760, 1020, A(t, T.cpt - .1, .25), '#16a34a', -.15, 120); }
    if (i < 6) bigCaps(t, G, KEY, (i === 4 && t > T.arr) ? 1560 : i === 1 ? 1700 : 1180);
    if (i === 6) codeEnd(t, { ...L[6], t0: T.code - .1 }, codeCard);
    const g = X.createRadialGradient(540, 960, 520, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(.05, 'whoosh'); at(T.cas, 'click'); at(T.bol - .2, 'pop'); at(T.luc, 'thud'); at(CUT1, 'whoosh'); at(T.cen, 'buzz'); at(T.ven - .1, 'snap'); at(CUT2, 'whoosh'); at(T.spe + .2, 'click'); at(CUT3, 'whoosh'); at(T.apr - .2, 'pop');
  for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + CODE.length * .055, 'ding'); at(CUT_PAY, 'whoosh'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash');
  at(CUT4, 'thud'); at(T.arr - .1, 'whoosh'); at(T.c50 + .25, 'cash'); at(CUT5, 'whoosh'); [0, 1, 2].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(CUT_BILL, 'whoosh'); at(T.cpt - .1, 'snap'); at(T.cpt, 'cash'); at(L[6].t0, 'whoosh'); at(wt(L[6], /link/i), 'ding');
  { const t3 = L[3].t0; for (let k = EV.length - 1; k >= 0; k--) if (EV[k].t > t3 - .6 && EV[k].t < t3 - .05 && !(EV[k].type === "whoosh" && Math.abs(EV[k].t - CUT3) < .01)) EV.splice(k, 1); }
  EV.sort((a, b) => a.t - b.t); for (let k = EV.length - 1; k > 0; k--) if (EV[k].type === EV[k - 1].type && EV[k].t - EV[k - 1].t < .12) EV.splice(k, 1);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
