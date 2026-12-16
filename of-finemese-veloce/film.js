// "È il ventisette del mese... e sul conto ti sono rimasti dieci euro." — flat 2D cartoon (Canvas only), mystery style:
// calendar 27 → payday in 4 days; the gray "persona normale" counts coins under a bare bulb; the wolf opens Buddy with a friend code,
// orders a pizza and pays with the Buddy card; +50 € bonus; gray friends light up one by one; "Lo stipendio? Ora può aspettare."; code.
import { clamp, lerp, eo, back, hash, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard } from './kit.js';
import { codeEnd } from './common.js';
import { capGroups, bigCaps, movimenti } from './caps.js';
import { bg, spot, figure, phone, buddyHeader, codeScreen, pos, cardShape, coinShape, coinRain2, rr, ease, INK } from './flat.js';
const CODE = 'B2601M2FCQ7OBC';
function calendar(x, y, s, xs, ring) { X.save(); X.translate(x, y); X.scale(s, s); rr(-230, -300, 460, 600, 24, '#fbfbf8', 7); X.fillStyle = '#d32027'; X.beginPath(); X.roundRect(-226, -296, 452, 92, [20, 20, 0, 0]); X.fill();
  X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.font = "54px 'Anton'"; X.fillText('FINE MESE', 0, -248); X.fillStyle = '#16161c'; X.font = "240px 'Anton'"; X.fillText('27', 0, -40);
  if (ring > 0) { X.strokeStyle = '#d32027'; X.lineWidth = 12; X.beginPath(); X.ellipse(0, -40, 170, 130, -.1, -1.4, -1.4 + ring * 6.5); X.stroke(); }
  [27, 28, 29, 30, 31].forEach((d, k) => { const cx = -176 + k * 88, cy = 180; X.fillStyle = d === 31 ? '#16a34a' : '#e9e9ee'; X.beginPath(); X.roundRect(cx - 38, cy - 38, 76, 76, 12); X.fill(); X.fillStyle = d === 31 ? '#fff' : '#16161c'; X.font = "40px 'Anton'"; X.fillText(String(d), cx, cy + 2);
    if (k < xs) { X.strokeStyle = '#d32027'; X.lineWidth = 8; X.beginPath(); X.moveTo(cx - 26, cy - 26); X.lineTo(cx + 26, cy + 26); X.moveTo(cx + 26, cy - 26); X.lineTo(cx - 26, cy + 26); X.stroke(); } });
  X.fillStyle = '#16a34a'; X.font = "30px 'Anton'"; X.fillText('STIPENDIO ↑', 176, 255); X.restore(); }
function saldo(w, h) { buddyHeader(w, 'Conto'); X.fillStyle = '#1d1d24'; X.textAlign = 'center'; X.font = "28px 'Lilita One'"; X.fillText('Saldo disponibile', w / 2, 240); X.fillStyle = '#d32027'; X.font = "700 66px 'JB Mono'"; X.fillText('10,00 €', w / 2, 320);
  X.fillStyle = '#6a6a78'; X.font = "22px 'Lilita One'"; X.fillText('Prossimo accredito: tra 4 giorni', w / 2, 400); X.fillStyle = '#e9e9ee'; for (let k = 0; k < 3; k++) { X.beginPath(); X.roundRect(30, 450 + k * 64, w - 60, 46, 12); X.fill(); } }
function invite(w, h) { buddyHeader(w, 'Buddy'); X.fillStyle = '#1d1d24'; X.font = "36px 'Lilita One'"; X.textAlign = 'left'; X.fillText('Invita amici', 30, 210); X.font = "22px 'Lilita One'"; X.fillStyle = '#6a6a78'; X.fillText('Il tuo codice', 30, 280); X.fillStyle = '#1d1d24'; X.font = "700 28px 'JB Mono'"; X.fillText(CODE, 34, 330);
  X.fillStyle = '#16a34a'; X.beginPath(); X.roundRect(30, 390, w - 60, 80, 40); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.font = "34px 'Lilita One'"; X.fillText('CONDIVIDI', w / 2, 432); }
function pizza(x, y, s, open) { X.save(); X.translate(x, y); X.scale(s, s); rr(-200, -40, 400, 60, 10, '#f1ece2', 6);
  if (open > 0) { X.beginPath(); X.ellipse(0, -40, 170, 46, 0, 0, 7); X.fillStyle = '#e9b04a'; X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke(); X.beginPath(); X.ellipse(0, -42, 146, 38, 0, 0, 7); X.fillStyle = '#d23a22'; X.fill();
    for (let k = 0; k < 9; k++) { const a = k * 2.4, r = .25 + (k % 3) * .25; X.fillStyle = k % 2 ? '#f6f0dc' : '#3c8a3a'; X.beginPath(); X.ellipse(Math.cos(a) * 120 * r, -42 + Math.sin(a) * 30 * r, 18, 7, 0, 0, 7); X.fill(); } }
  X.save(); X.translate(0, -40); X.scale(1, lerp(1, -.25, open)); rr(-200, -400 * (1 - open * .0), 400, 400, 10, '#f1ece2', 6); if (open < .5) { X.fillStyle = '#d32027'; X.font = "80px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.save(); X.translate(0, -200); X.scale(1, .35); X.fillText('PIZZA', 0, 0); X.restore(); } X.restore(); X.restore(); }
function armchair(x, y) { rr(x - 260, y - 520, 520, 380, 60, '#8a1f26', 7); rr(x - 300, y - 300, 600, 220, 40, '#9c2730', 7); rr(x - 330, y - 360, 110, 300, 40, '#7a1a20', 7); rr(x + 220, y - 360, 110, 300, 40, '#7a1a20', 7); X.fillStyle = INK; X.fillRect(x - 250, y - 80, 30, 80); X.fillRect(x + 220, y - 80, 30, 80); }
function bulb(x, y, a) { X.strokeStyle = '#111'; X.lineWidth = 4; X.beginPath(); X.moveTo(x, -400); X.lineTo(x, y - 30); X.stroke(); const g = X.createRadialGradient(x, y, 10, x, y, 900); g.addColorStop(0, `rgba(255,220,150,${.35 * a})`); g.addColorStop(1, 'rgba(255,220,150,0)'); X.fillStyle = g; X.fillRect(x - 900, y - 900, 1800, 1800);
  X.beginPath(); X.arc(x, y, 30, 0, 7); X.fillStyle = '#ffe9b8'; X.fill(); X.lineWidth = 4; X.strokeStyle = INK; X.stroke(); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL);
  const KEY = /^(ventisette|mese|conto|dieci|stipendio|quattro|giorni|normale|casa|spiccioli|furba|Buddy|UniCredit|codice|amico|pizza|carta|succede|cinquanta|bonus|amici|ognuno|registra|aspettare|schermo|link)$/i;
  const T = { ven: wt(L[0], /ventisette/), con: wt(L[0], /conto/), die: wt(L[0], /dieci/), sti: wt(L[1], /stipendio/), qua: wt(L[1], /quattro/), chi: wt(L[2], /chiude/), cnt: wt(L[2], /conta/), fur: wt(L[3], /furba/), apr: wt(L[3], /apre/),
    cod: wt(L[3], /codice/), ord: wt(L[3], /ordina/), piz: wt(L[3], /pizza/), pag: wt(L[3], /pagando/), cb: wt(L[3], /carta/), sai: wt(L[4], /sai/), arr: wt(L[4], /arrivano/), c50: wt(L[4], /cinquanta/), gir: wt(L[5], /gira/), ami: wt(L[5], /amici/),
    c50b: wt(L[5], /cinquanta/), ogn: wt(L[5], /ognuno/), ora: wt(L[6], /ora/i), asp: wt(L[6], /aspettare/), code: wt(L[7], /codice/) };
  const CUT1 = L[1].t0 - .1, CUT2 = L[2].t0 - .1, CUT3 = L[3].t0 - .1, CUT_PIZ = T.ord - .2, CUT4 = L[4].t0 - .1, CUT5 = L[5].t0 - .1, CUT6 = L[6].t0 - .1;
  const FT = k => T.c50b + .1 + k * .38;
  const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    const light = t < CUT2 ? .1 : t < CUT3 ? 0 : t < CUT4 ? 1 : t < CUT5 ? 0 : 1;
    let c = [540, 960, 1];
    if (t < T.con - .3) { const u = ease(clamp(t / 1.8)); c = [300, 760, lerp(2.0, 1.75, u)]; }
    else if (t < CUT1) { const u = ease(clamp((t - T.con + .3) / .5)); c = [lerp(300, 540, u), lerp(760, 980, u), lerp(1.75, 1, u)]; }
    else if (t < CUT2) { const u = ease(clamp((t - CUT1) / 2.4)); c = [300, lerp(820, 860, u), lerp(1.7, 1.9, u)]; }
    else if (t < CUT3) { const u = ease(clamp((t - CUT2) / 3.2)); c = [540, lerp(1080, 1180, u), lerp(1, 1.15, u)]; }
    else if (t < CUT_PIZ) { const u = ease(clamp((t - CUT3) / 4)); c = [540, 980, lerp(1, 1.08, u)]; }
    else if (t < CUT4) c = [560, 1000, 1];
    else if (t < CUT5) { const r = ease(clamp((t - T.arr + .1) / .5)); c = [540, lerp(1000, 760, r), lerp(1.15, .85, r)]; }
    else if (t < CUT6) { const w = ease(clamp((t - T.c50b + .2) / .8)); c = [540, lerp(980, 1080, w), lerp(1.05, .75, w)]; }
    else c = [540, 980, 1];
    cam(...c); bg(light);
    // ---- shots
    if (t < CUT2) { spot(540, 800, 700, 1); calendar(300, 760, .9, t < CUT1 ? 0 : t > T.qua ? Math.min(4, Math.floor((t - T.qua) / .12) + 1) : 0, clamp((t - T.ven) / .5));
      if (t >= T.con - .3 && t < CUT1) { const ph = ease(clamp((t - T.con + .2) / .4)); figure('wolf', 560, 1800, .95, { t, armR: [14, 92, 'fist'], armL: [8, 6, 'open'], face: t > T.die - .1 ? { shock: 1 } : { sad: 1 }, tilt: 5, hold: ph > 0 ? () => { X.translate(60, 20); X.rotate(-.1); phone(0, -120, .55 * ph, saldo); } : null }); } }
    else if (t < CUT3) { bulb(540, 700, 1); const tap = t > T.cnt ? Math.max(0, Math.sin((t - T.cnt) * 10)) : 0;
      for (let k = 0; k < 12; k++) coinShape(430 + (k % 6) * 42 + (k > 5 ? 20 : 0), 1755 - (k > 5 ? 14 : 0), 22, .3);
      figure('gray', 540, 1800, .95, { t, sit: 1, armR: [30 + tap * 10, -40, 'open'], armL: [30, -40, 'open'], tilt: 14 }); }
    else if (t < CUT_PIZ) { spot(540, 800, 700, .3); const ch = 1 - ease(clamp((t - T.apr + .2) / .4)), pt = ease(clamp((t - T.apr + .2) / .35)); const ph = ease(clamp((t - T.apr + .3) / .45));
      if (ph > 0) phone(lerp(1300, 830, ph), 1000 + Math.sin(t * 1.4) * 6, .78, (w, h) => codeScreen(w, h, t, T.cod, CODE), -.04);
      figure('wolf', 400, 1800, .95, { t, armR: pt > 0 ? [lerp(-5, 82, pt), lerp(195, 4, pt), pt > .5 ? 'point' : 'fist'] : [-5, 195, 'fist'], armL: [10, -100 * ch, 'open'], face: {}, tilt: lerp(-6, 0, pt) }); }
    else if (t < CUT4) { const ok = t > T.cb + .1; rr(640, 1330, 400, 470, 16, '#5a3a24'); pizza(840, 1330, .9, ease(clamp((t - T.piz + .1) / .4))); if (t > T.pag - .5) pos(860, 900, .75, ok ? 'ok' : 'wait', '10,00 €', 'PIZZA');
      const reach = ease(clamp((t - T.pag + .2) / .45)) * (1 - ease(clamp((t - T.cb - .3) / .3))); figure('wolf', 360, 1800, .95, { t, armR: [lerp(8, 70, reach), lerp(6, 10, reach), 'fist'], armL: [8, 6, 'open'], face: ok ? { grin: 1 } : {}, hold: reach > .05 ? () => { X.rotate(-1.3); X.translate(0, 70); cardShape('buddy', .7); } : null }); }
    else if (t < CUT5) { spot(540, 800, 700, 1); figure('wolf', 540, 1800, .95, { t, armR: [28, 148, 'point'], armL: [8, 6, 'open'], face: t > T.arr ? { wide: 1 } : {}, tilt: -3 }); }
    else if (t < CUT6) { [[-430, -260], [-250, -340], [250, -340], [430, -260], [0, -420]].forEach(([dx, dy], k) => { const lit = t > FT(k), j = back(clamp((t - FT(k)) / .35), 2); const x = 540 + dx, y = 1800 + dy;
        if (lit) { X.strokeStyle = '#f4c518'; X.lineWidth = 12; X.beginPath(); X.ellipse(x, y + 10, 130 * j, 30 * j, 0, 0, 7); X.stroke(); } figure('gray', x, y, .7, { t, armR: lit ? [lerp(8, 160, j), 10, 'open'] : [8, 6, 'open'], armL: [8, 6, 'open'] }); });
      figure('wolf', 540, 1800, .95, { t, armR: t < T.c50b ? [14, 92, 'fist'] : [42, -84, 'fist'], armL: t < T.c50b ? [8, 6, 'open'] : [42, -84, 'fist'], face: { grin: t > FT(0) }, hold: t < T.c50b ? () => { X.translate(60, 20); X.rotate(-.1); phone(0, -120, .55, invite); } : null });
      if (t > FT(4) + .3) coinRain2(t, FT(4) + .3, 20); }
    else { calendar(220, 560, .55, 4, 1); armchair(560, 1800); figure('wolf', 560, 1700, .95, { t, sit: 1, armR: [40, 120, 'fist'], armL: [55, -100, 'open'], face: { grin: 1, shades: t > T.ora - .1 }, tilt: Math.sin(t * 2) * 3,
        hold: () => { X.rotate(-.4); X.translate(0, 40); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.lineTo(0, 120); X.closePath(); X.fillStyle = '#e9b04a'; X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke(); X.fillStyle = '#d23a22'; X.beginPath(); X.moveTo(-30, 10); X.lineTo(30, 10); X.lineTo(0, 90); X.fill(); } }); }
    // ---------- screen-space overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0);
    if (i === 1 && t > T.qua - .1) tag('-4 GIORNI', 540, 300, A(t, T.qua - .1, .3), RED, 80);
    if (i === 4 && t > T.arr - .1) movimenti(t, T.arr, T.c50 + .25, A(t, T.arr - .1, .35), 300, 'Bonus benvenuto', '+50,00 €', 'Pizza');
    if (t > T.cb + .1 && t < CUT4) confetti(t, T.cb + .1, 30);
    if (i === 5) { const n = [0, 1, 2, 3, 4].filter(k => t > FT(k)).length; if (n) tag('+' + (n * 50) + ' €', 540, 300, A(t, FT(0), .3), GREEN, 96); }
    if (i < 7) bigCaps(t, G, KEY, (i === 4 && t > T.arr) ? 1560 : 1180);
    if (i === 7) codeEnd(t, { ...L[7], t0: T.code - .1 }, codeCard);
    const g = X.createRadialGradient(540, 960, 520, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(.05, 'whoosh'); at(T.ven + .1, 'thud'); at(T.con - .3, 'whoosh'); at(T.die - .1, 'buzz'); at(T.die, 'thud'); at(CUT1, 'whoosh'); for (let k = 0; k < 4; k++) at(T.qua + k * .12, 'click'); at(CUT2, 'thud'); at(T.cnt, 'coin'); at(T.cnt + .3, 'coin');
  at(CUT3, 'whoosh'); at(T.apr - .2, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + CODE.length * .055, 'ding'); at(CUT_PIZ, 'whoosh'); at(T.piz, 'pop'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash');
  at(CUT4, 'thud'); at(T.arr - .1, 'whoosh'); at(T.c50 + .25, 'cash'); at(CUT5, 'whoosh'); [0, 1, 2, 3, 4].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(CUT6, 'whoosh'); at(T.ora - .1, 'snap'); at(L[7].t0, 'whoosh'); at(wt(L[7], /link/i), 'ding');
  { const t3 = L[3].t0; for (let k = EV.length - 1; k >= 0; k--) if (EV[k].t > t3 - .6 && EV[k].t < t3 - .05 && !(EV[k].type === "whoosh" && Math.abs(EV[k].t - CUT3) < .01)) EV.splice(k, 1); }
  EV.sort((a, b) => a.t - b.t); for (let k = EV.length - 1; k > 0; k--) if (EV[k].type === EV[k - 1].type && EV[k].t - EV[k - 1].t < .12) EV.splice(k, 1);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
