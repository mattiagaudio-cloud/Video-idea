// "Torni alla macchina... e sul parabrezza c'è una multa." — flat 2D mystery-style short: gray "persona normale" pays and eats plain
// pasta for a week; the smart wolf opens Buddy with a friend code, makes a ≥10 € purchase, gets +50 € and pays the fine with 8 € left.
import { clamp, lerp, eo, back, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard } from './kit.js';
import { codeEnd } from './common.js';
import { capGroups, bigCaps, movimenti } from './caps.js';
import { bg, spot, figure, rr, ease, INK, coinRain2 } from './flat.js';
import { CODE, furbaPhone, payShot, saiShot, stamp, paper, car } from './shots.js';
function ticket(x, y, s, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-60, -90, 120, 180, 6, '#fff7c2', 4); X.fillStyle = '#c4121c'; X.fillRect(-60, -90, 120, 34); X.fillStyle = '#fff'; X.font = "22px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('MULTA', 0, -72);
  X.fillStyle = '#99907a'; for (let k = 0; k < 5; k++) X.fillRect(-44, -36 + k * 22, 88 - (k % 2) * 30, 7); X.restore(); }
function pasta(t, x, y) { X.fillStyle = '#7a4a2a'; X.fillRect(x - 380, y, 760, 40); X.fillRect(x - 340, y + 40, 30, 380); X.fillRect(x + 310, y + 40, 30, 380);
  X.beginPath(); X.ellipse(x, y - 4, 190, 46, 0, 0, 7); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke(); X.beginPath(); X.ellipse(x, y - 14, 120, 26, 0, 0, 7); X.fillStyle = '#f3e7b4'; X.fill();
  X.strokeStyle = '#e2cf86'; X.lineWidth = 5; for (let k = 0; k < 14; k++) { const a = k * 2.3; X.beginPath(); X.arc(x + Math.cos(a) * 50, y - 16 + Math.sin(a) * 9, 26, a, a + 2.2); X.stroke(); }
  X.globalAlpha = .5; X.strokeStyle = '#fff'; X.lineWidth = 6; for (let k = 0; k < 3; k++) { const o = ((t * 60 + k * 50) % 150); X.beginPath(); X.moveTo(x - 50 + k * 50, y - 60 - o); X.quadraticCurveTo(x - 30 + k * 50, y - 85 - o, x - 50 + k * 50, y - 110 - o); X.stroke(); } X.globalAlpha = 1; }
function week(t, t0) { const d = ['LUN', 'MAR', 'MER', 'GIO', 'VEN', 'SAB', 'DOM']; d.forEach((s, k) => { const a = A(t, t0 + k * .12, .2); if (a <= 0) return; const x = 100 + k * 147; X.globalAlpha = a; rr(x - 62, 250, 124, 130, 14, '#fff', 5);
  X.fillStyle = '#c4121c'; X.fillRect(x - 59, 253, 118, 36); X.fillStyle = '#fff'; X.font = "26px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(s, x, 272); X.font = "48px 'Lilita One'"; X.fillStyle = '#e2cf86'; X.fillText('🍝', x, 335); X.globalAlpha = 1; }); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL);
  const KEY = /^(macchina|parabrezza|multa|quarantadue|cinque|minuti|sosta|normale|paga|settimana|pasta|bianco|furba|Buddy|UniCredit|codice|amico|acquisto|dieci|carta|succede|cinquanta|bonus|pagata|otto|schermo|link)$/i;
  const T = { mac: wt(L[0], /macchina/), par: wt(L[0], /parabrezza/), mul: wt(L[0], /multa/), qua: wt(L[1], /quarantadue/i), sos: wt(L[1], /sosta/), pag: wt(L[2], /paga/), set: wt(L[2], /settimana/), pas: wt(L[2], /pasta/),
    apr: wt(L[3], /apre/), cod: wt(L[3], /codice/), acq: wt(L[3], /acquisto/), die: wt(L[3], /dieci/), cb: wt(L[3], /carta/), arr: wt(L[4], /arrivano/), c50: wt(L[4], /cinquanta/), pgt: wt(L[5], /pagata/i), ott: wt(L[5], /otto/), code: wt(L[6], /codice/) };
  const CUT1 = L[1].t0 - .1, CUT2 = L[2].t0 - .1, CUT_PAS = T.set - .15, CUT3 = L[3].t0 - .1, CUT_PAY = T.acq - .2, CUT4 = L[4].t0 - .1, CUT5 = L[5].t0 - .1;
  const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
  const FINE = [['Violazione', 'Art. 7 C.d.S.'], ['Motivo', 'Divieto di sosta'], ['Durata', '5 minuti']];
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    const light = t < CUT3 ? 0 : t < CUT4 ? 1 : t < CUT5 ? 0 : 1;
    let c = [540, 960, 1];
    if (t < CUT1) { const z = ease(clamp((t - T.par + .1) / .7)); c = [lerp(560, 690, z), lerp(1050, 1400, z), lerp(.95, 2.6, z)]; if (t > T.mul) { const s = Math.max(0, 1 - (t - T.mul) / .5) * 10; c[0] += Math.sin(t * 90) * s; } }
    else if (t < CUT2) { const u = ease(clamp((t - CUT1) / 2.8)); c = [540, 940, lerp(1.05, 1.2, u)]; if (t > T.qua) { const s = Math.max(0, 1 - (t - T.qua) / .5) * 14; c[0] += Math.sin(t * 90) * s; } }
    else if (t < CUT_PAS) c = [540, 1100, 1];
    else if (t < CUT3) { const u = ease(clamp((t - CUT_PAS) / 3)); c = [540, 1250, lerp(1.1, 1.25, u)]; }
    else if (t < CUT_PAY) { const u = ease(clamp((t - CUT3) / 4)); c = [540, 980, lerp(1, 1.08, u)]; }
    else if (t < CUT4) c = [580, 1000, 1];
    else if (t < CUT5) { const r = ease(clamp((t - T.arr + .1) / .5)); c = [540, lerp(1000, 760, r), lerp(1.15, .85, r)]; }
    else c = [540, 960, 1];
    cam(...c); bg(light); if (t < CUT3) spot(540, 900, 720, 1);
    if (t < CUT1) { X.fillStyle = '#3a3a40'; X.fillRect(-800, 1640, 2700, 400); X.fillStyle = '#e9e9ee'; for (let k = -6; k < 12; k++) X.fillRect(k * 200, 1740, 110, 14);
      car(620, 1640, 1); ticket(700, 1390, .9, -.25 + Math.sin(t * 5) * .04);
      const walk = t < T.mac + .4; figure('wolf', walk ? lerp(-150, 140, clamp(t / (T.mac + .4))) : 140, 1800, .95, { t, walk: walk ? t * 9 : 0, armR: [8, 6, 'open'], armL: [8, 6, 'open'], face: t > T.mul ? { shock: 1 } : {}, tilt: t > T.mul ? -4 : 0 }); }
    else if (t < CUT2) paper(540, 900, 1.15, .03, 'VERBALE', FINE, '42,00 €', 'Comune di ...  ·  da pagare entro 5 gg');
    else if (t < CUT_PAS) { const g = ease(clamp((t - T.pag + .2) / .4)); paper(780, 1000, .5, .08, 'VERBALE', FINE, '42,00 €', '');
      figure('gray', 380, 1800, .95, { t, armR: [lerp(8, 62, g), 8, 'open'], armL: [8, 6, 'open'] }); if (t > T.pag) stamp('PAGATO', 780, 1000, A(t, T.pag, .2), '#55556a', -.12, 70); }
    else if (t < CUT3) { figure('gray', 540, 1640, .95, { t, sit: 1, armR: [22, -70, 'fist'], armL: [22, -70, 'fist'], tilt: 8 }); pasta(t, 540, 1560); }
    else if (t < CUT_PAY) furbaPhone(t, T.apr, T.cod);
    else if (t < CUT4) payShot(t, T.die - .3, T.cb + .1);
    else if (t < CUT5) saiShot(t, T.arr);
    else { figure('wolf', 300, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > T.pgt, shades: t > T.ott } }); paper(760, 960, .62, .06, 'VERBALE', FINE, '42,00 €', ''); if (t > T.ott) coinRain2(t, T.ott, 8); }
    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0);
    if (i === 1 && t > T.qua) { X.fillStyle = `rgba(230,20,30,${.3 * Math.max(0, 1 - (t - T.qua) / .5)})`; X.fillRect(0, 0, W, H); if (t > T.sos - .3) stamp('5 MINUTI', 540, 1500, A(t, T.sos - .3, .25), '#c4121c'); }
    if (i === 2 && t > CUT_PAS) week(t, T.set);
    if (i === 4 && t > T.arr - .1) movimenti(t, T.arr, T.c50 + .25, A(t, T.arr - .1, .35), 300, 'Bonus benvenuto', '+50,00 €', 'Acquisto');
    if (t > T.cb + .1 && t < CUT4) confetti(t, T.cb + .1, 30);
    if (i === 5) { if (t > T.pgt - .1) stamp('PAGATA', 760, 1000, A(t, T.pgt - .1, .25), '#16a34a', -.15, 120); tag('BONUS 50 € − MULTA 42 €', 540, 270, A(t, CUT5, .3), OUT, 56); if (t > T.ott - .1) tag('+8 €', 540, 420, A(t, T.ott - .1, .3), GREEN, 120); }
    if (i < 6) bigCaps(t, G, KEY, (i === 4 && t > T.arr) ? 1560 : (i === 1 || (i === 0 && t > T.par - .1)) ? 1700 : 1180);
    if (i === 6) codeEnd(t, { ...L[6], t0: T.code - .1 }, codeCard);
    const g = X.createRadialGradient(540, 960, 520, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(.05, 'whoosh'); at(T.par - .1, 'whoosh'); at(T.mul, 'thud'); at(CUT1, 'whoosh'); at(T.qua, 'buzz'); at(T.sos - .3, 'snap'); at(CUT2, 'whoosh'); at(T.pag, 'snap'); at(CUT_PAS, 'whoosh'); for (let k = 0; k < 7; k++) at(T.set + k * .12, 'pop');
  at(CUT3, 'whoosh'); at(T.apr - .2, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + CODE.length * .055, 'ding'); at(CUT_PAY, 'whoosh'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash');
  at(CUT4, 'thud'); at(T.arr - .1, 'whoosh'); at(T.c50 + .25, 'cash'); at(CUT5, 'whoosh'); at(T.pgt - .1, 'snap'); at(T.ott - .1, 'coin'); at(T.ott, 'cash'); at(L[6].t0, 'whoosh'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
