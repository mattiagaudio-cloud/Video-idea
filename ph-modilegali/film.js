// "Modi legali per guadagnare che quasi nessuno conosce. Parte uno." — wolf picture-story ("immagini" mode), told as a how-to in
// the second person (no normal/smart comparison): neon "1" in a cluttered office; the wolf opens Buddy with a friend code; pays
// the shopping at the till; the 50 € welcome bonus lands; he shares his code; friends light up +50 €; both get their bonus,
// calendar "fino al 20 gennaio" → code.
import { clamp, lerp, back, X, SC, A, wt, tag, GREEN, RED, codeCard } from './kit.js';
import { codeEnd } from './common.js';
import { movimenti } from './caps.js';
import { figure, ease, rr, INK, phone, codeScreen, pos, cardShape, coinRain2 } from './flat.js';
import { friends, invite, CODE } from './shots.js';
import { wolf, sparkles, rays, coinBurst } from './fx.js';
import { imgMode } from './img.js';
const h = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function office(t, lamp = 1) { X.fillStyle = '#4a3326'; X.fillRect(-800, -800, 2700, 3400); X.fillStyle = '#5a3f2e'; for (let x = -800; x < 1900; x += 120) X.fillRect(x, -800, 8, 2500);
  for (let r = 0; r < 2; r++) { const y = 260 + r * 300; rr(-300, y, 560, 22, 4, '#2e1f16', 4); for (let k = 0; k < 9; k++) { const hh = 120 + h(k + r * 9) * 90, x = -280 + k * 58; rr(x, y - hh, 48, hh, 6, ['#8a3b2e', '#2f5a6a', '#c9a24a', '#5a6a3a', '#7a4a6a'][Math.floor(h(k * 7 + r) * 5)], 4); } rr(170, y - 110, 80, 110, 6, '#b08a5a', 4); }
  rr(330, 120, 520, 400, 12, '#b98a55', 7); const P = [[380, 160], [520, 200], [680, 150], [420, 340], [600, 330], [760, 380], [700, 260]];
  X.strokeStyle = '#d02828'; X.lineWidth = 4; X.beginPath(); P.forEach(([x, y], k) => k ? X.lineTo(x + 40, y + 30) : X.moveTo(x + 40, y + 30)); X.stroke();
  P.forEach(([x, y], k) => { X.save(); X.translate(x + 40, y + 30); X.rotate((h(k) - .5) * .3); rr(-45, -35, 90, 75, 4, k % 3 ? '#f3dc5c' : '#f4f1e6', 3); X.strokeStyle = 'rgba(60,40,20,.5)'; X.lineWidth = 3; for (let j = 0; j < 3; j++) { X.beginPath(); X.moveTo(-32, -14 + j * 14); X.lineTo(20 - h(k + j) * 20, -14 + j * 14); X.stroke(); } X.fillStyle = '#d02828'; X.beginPath(); X.arc(0, -28, 7, 0, 7); X.fill(); X.restore(); });
  X.fillStyle = '#2a1a12'; X.fillRect(-800, 1800, 2700, 900); rr(520, 1380, 620, 40, 8, '#6b4428', 6); X.fillStyle = '#4a2e1a'; X.fillRect(560, 1420, 30, 400); X.fillRect(1060, 1420, 30, 400);
  rr(880, 1230, 200, 150, 10, '#2b2f38', 5); X.fillStyle = '#9fe3ff'; X.fillRect(894, 1244, 172, 110); rr(860, 1372, 240, 16, 6, '#3a3f4a', 4);
  X.strokeStyle = INK; X.lineWidth = 12; X.beginPath(); X.moveTo(660, 1380); X.lineTo(700, 1180); X.lineTo(780, 1130); X.stroke(); rr(740, 1090, 110, 60, 20, '#2f6a4a', 5);
  if (lamp) { const g = X.createRadialGradient(800, 1300, 20, 800, 1350, 700); g.addColorStop(0, 'rgba(255,220,140,.55)'); g.addColorStop(1, 'rgba(255,220,140,0)'); X.fillStyle = g; X.fillRect(-800, -800, 2700, 3400); } }
function neon(x, y, s, txt, a = 1, col = '#ffe04a') { if (a <= 0) return; X.save(); X.translate(x, y); X.scale(s, s); X.globalAlpha = clamp(a); X.font = "520px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle';
  X.shadowColor = col; X.shadowBlur = 60; X.lineWidth = 26; X.strokeStyle = col; X.strokeText(txt, 0, 0); X.shadowBlur = 20; X.lineWidth = 10; X.strokeStyle = '#fffbe0'; X.strokeText(txt, 0, 0); X.restore(); }
function market() { X.fillStyle = '#e9e1d2'; X.fillRect(-800, -800, 2700, 3400); X.fillStyle = '#cfc4b0'; X.fillRect(-800, 1500, 2700, 1200);
  for (let r = 0; r < 4; r++) { const y = 120 + r * 300; rr(-500, y + 230, 2100, 26, 6, '#8a8f9a', 4); for (let k = 0; k < 26; k++) { const x = -480 + k * 80, hh = 120 + h(k + r * 30) * 100; rr(x, y + 230 - hh, 66, hh, 8, ['#e0662a', '#3a6fd8', '#2f8a4a', '#f0c33c', '#d22b2b', '#9b59b6', '#f2f2f2'][Math.floor(h(k * 3 + r) * 7)], 4); } }
  rr(560, 1290, 760, 520, 20, '#3a3e47'); rr(560, 1250, 760, 60, 14, '#c9ccd2', 5); X.fillStyle = '#2a2a2e'; X.fillRect(838, 1060, 16, 190); }
function bag(x, y) { rr(x - 90, y - 190, 180, 190, 14, '#e9dcc0', 6); [['#e0662a', -50, 80], ['#2f8a4a', 0, 110], ['#c79a4a', 45, 70]].forEach(([c, dx, hh]) => rr(x + dx - 24, y - 190 - hh + 30, 48, hh, 8, c, 5)); X.strokeStyle = INK; X.lineWidth = 6; X.beginPath(); X.arc(x, y - 190, 50, Math.PI, 0); X.stroke(); }
function calendar(x, y, s, a, top, big) { if (a <= 0) return; const k = back(clamp(a), 2); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(.05); rr(-170, -190, 340, 380, 18, '#fbfbf6', 7); rr(-170, -190, 340, 100, [18, 18, 0, 0], '#d02828', 7);
  X.fillStyle = '#fff'; X.font = "54px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(top, 0, -140); X.fillStyle = '#1d1d24'; X.font = "170px 'Anton'"; X.fillText(big, 0, 40); X.restore(); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines;
  const KEY = /^(legali|guadagnare|nessuno|conosce|uno|Buddy|banca|conto|codice|amico|trenta|acquisto|dieci|carta|spesa|bonus|benvenuto|cinquanta|condividi|amici|iscrive|tuo|promo|gennaio|link)$/i;
  const T = { gua: wt(L[0], /guadagnare/), par: wt(L[0], /Parte/), cod: wt(L[1], /codice/), tre: wt(L[2], /trenta/), acq: wt(L[2], /acquisto/), car: wt(L[2], /carta/), spe: wt(L[2], /spesa/),
    arr: wt(L[3], /arriva/), b50: wt(L[3], /cinquanta/), con: wt(L[4], /condividi/), ami: wt(L[5], /amico/), ar5: wt(L[5], /arrivano/), lui: wt(L[6], /Lui/), tu: wt(L[6], /^tu$/), pro: wt(L[6], /promo/), code: wt(L[7], /codice/) };
  const FT = k => T.ami - .05 + k * .45, cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, 1080, 1920);
    if (i === 0) { cam(...(t < T.par - .1 ? [540, 1000, 1] : [620, 860, 1.12])); office(t); neon(810, 700, 1, '1', ease(clamp((t - T.par + .1) / .15)));
      if (t < T.par - .1) { X.save(); X.translate(780, 640); X.rotate(-.05); rr(-190, -150, 380, 300, 10, '#f4f1e6', 6); X.fillStyle = '#1d1d24'; X.font = "54px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('MODI', 0, -90); X.fillText('LEGALI', 0, -20); X.fillStyle = GREEN; X.fillText('€ € €', 0, 60); X.restore(); }
      wolf(300, 1800, .95, { t, armR: t > T.gua - .1 ? [80, 6, 'point'] : [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1 }, tilt: -3, gest: .3 }); }
    else if (i === 1) { cam(540, 1000, 1); office(t); const ph = ease(clamp((t - L[1].t0 + .1) / .4)); phone(lerp(1300, 760, ph), 1000, .9, (w, hh) => codeScreen(w, hh, t, T.cod, CODE), -.05);
      wolf(330, 1800, .95, { t, armR: [80, 6, 'point'], face: { grin: 1 }, gest: .4 }); if (t > T.cod + CODE.length * .055) sparkles(t, T.cod + CODE.length * .055, 760, 1000, 260, 380, 10, 1, 7); }
    else if (i === 2) { const ok = t > T.car; cam(...(t < T.car - .3 ? [600, 1050, 1] : [760, 1050, 1.2])); market(); pos(850, 1100, .8, ok ? 'ok' : 'wait', '10,00 €', 'SPESA'); if (t > T.spe - .2) { bag(680, 1250); bag(1020, 1250); }
      wolf(380, 1800, .95, { t, armR: [76, 4, 'fist'], face: ok ? { grin: 1 } : {}, hold: () => { X.rotate(-1.4); X.translate(0, 70); cardShape('buddy', .8); } });
      if (ok) { coinBurst(t, T.car, 850, 1000, 14); sparkles(t, T.car, 850, 1000, 260, 260, 10, 1, 9); }
      if (t < T.car - .3) calendar(800, 560, .7, (t - T.tre + .1) / .3, 'ENTRO', '30 GG'); }
    else if (i === 3) { cam(540, 860, .9); office(t); const got = t > T.b50 + .1; if (got) { rays(540, 900, clamp((t - T.b50 - .1) / .3), t, '120,255,160'); coinRain2(t, T.b50 + .1, 30); }
      wolf(540, 1800, .95, { t, armR: got ? [150, 20, 'fist'] : [28, 148, 'point'], armL: got ? [150, 20, 'fist'] : undefined, face: got ? { grin: 1 } : { wide: 1 }, hop: got ? .6 : 0 }); if (got) sparkles(t, T.b50 + .1, 540, 1100, 450, 700, 14, 1, 11); }
    else if (i === 4) { cam(540, 1000, 1); office(t); phone(760, 1000, .9, (w, hh) => invite(w, hh), .06); wolf(330, 1800, .95, { t, armR: [80, 6, 'point'], face: { grin: 1 }, gest: .3 });
      if (t > T.con - .1) { sparkles(t, T.con, 760, 1000, 260, 380, 10, 1, 7); [-.5, 0, .5].forEach((a, k) => { const u = clamp((t - T.con - k * .1) / .4); if (u <= 0) return; X.save(); X.translate(900 + Math.cos(a) * 160 * u, 760 + Math.sin(a) * 160 * u); X.rotate(a); X.fillStyle = '#f4c518'; X.strokeStyle = INK; X.lineWidth = 5; X.beginPath(); X.moveTo(50, 0); X.lineTo(-20, -36); X.lineTo(-20, 36); X.closePath(); X.fill(); X.stroke(); X.restore(); }); } }
    else if (i === 5) { cam(540, 1080, .8); office(t); friends(t, FT, 2, [[170, 1500], [910, 1500]]); const got = t > T.ar5 - .1;
      wolf(540, 1800, .95, { t, armR: got ? [150, 20, 'fist'] : [42, -84, 'fist'], armL: got ? [150, 20, 'fist'] : [42, -84, 'fist'], face: { grin: t > FT(0) }, hop: got ? .5 : 0 }); if (got) coinRain2(t, T.ar5 - .1, 20); }
    else if (i === 6) { cam(540, 1080, .85); office(t); const both = t > T.tu - .1;
      figure('gray', 260, 1800, .85, { t, armR: [150, 30, 'open'], armL: [8, 6, 'open'] }); wolf(760, 1800, .95, { t, armR: both ? [150, 30, 'open'] : [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1, shades: t > T.pro - .1 } });
      [[260, 760, T.lui], [760, 560, T.tu]].forEach(([x, y, t0]) => { const j = back(clamp((t - t0 + .1) / .3), 2); if (j <= 0) return; X.save(); X.translate(x, y); X.scale(j, j); rr(-110, -48, 220, 96, 48, '#22b462', 5); X.fillStyle = '#fff'; X.font = "54px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('+50 €', 0, 3); X.restore(); });
      if (t > T.pro - .1) calendar(540, 1000, .9, (t - T.pro + .1) / .3, 'GENNAIO', '20'); }
    else { cam(540, 1000, 1); office(t); wolf(300, 1800, .95, { t, armR: [80, 6, 'point'], face: { grin: 1, shades: 1 } }); }
    X.setTransform(SC, 0, 0, SC, 0, 0);
    if (i === 0) { tag('MODI LEGALI PER GUADAGNARE', 540, 220, A(t, .1, .3), '#1d1d24', 62); if (t > T.par - .1) tag('PARTE 1', 540, 330, A(t, T.par - .1, .25), RED, 70); }
    if (i === 2 && t > T.acq - .1) tag('ACQUISTO DA 10 €', 540, 260, A(t, T.acq - .1, .3), '#1d1d24', 80);
    if (i === 3 && t > T.arr - .1) movimenti(t, T.arr, T.b50 + .25, A(t, T.arr - .1, .35), 300, 'Bonus benvenuto', '+50,00 €', 'Spesa');
    if (i === 4) tag('CONDIVIDI IL CODICE', 540, 260, A(t, T.con - .1, .3), '#1d1d24', 76);
    if (i === 5 && t > FT(0)) tag('+50 € PER AMICO', 540, 300, A(t, FT(0), .3), GREEN, 84);
    if (i === 6 && t > T.pro - .1) tag('FINO AL 20 GENNAIO', 540, 300, A(t, T.pro - .1, .3), RED, 76);
    if (i === 7) codeEnd(t, { ...L[7], t0: T.code - .1 }, codeCard);
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(.05, 'riser'); at(T.gua - .1, 'pop'); at(T.par - .1, 'neon'); at(T.par, 'boom'); L.slice(1).forEach(l => at(l.t0 - .1, 'whoosh'));
  for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + CODE.length * .055, 'ding'); at(T.tre - .1, 'pop'); at(T.car, 'ok'); at(T.car + .05, 'cash'); at(T.spe - .2, 'pop');
  at(T.arr - .1, 'notif'); at(T.b50 + .1, 'cash'); at(T.b50 + .2, 'boom'); at(T.b50 + .4, 'coin'); at(T.con - .1, 'swoosh'); [0, 1].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.ar5, 'cash');
  at(T.lui - .1, 'pop'); at(T.tu - .1, 'pop'); at(T.pro - .1, 'stamp'); at(L[7].t0, 'whoosh'); at(wt(L[7], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render: imgMode(render, TL, KEY, [T.car, T.b50 + .1], T.code - .1), EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
