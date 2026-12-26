// "Marco e Luca fanno la stessa spesa: dieci euro." — comparison format on paper-white with black line icons and one giant word at a time.
// Marco pays with the usual card (−10 €); Luca opens Buddy UniCredit with a friend code and pays with the Buddy card (+50 €); then Luca's
// code: +50 € per friend, a month later ten friends = 550 €. "Stessa spesa, solo una regola diversa." Code on screen, comment CTA.
import { clamp, lerp, X, SC, W, H, TAU, ease, eo, hh, pop, txt, box, codeCard, commentBox, mkEvents } from './stick.js';
const INK = '#151515', PAPER = '#f1efe9', GRN = '#16a34a', RD = '#dc2626', GREY = '#8a8a8a';
const KEY_G = /^(Luca|Buddy|UniCredit|guadagnati|cinquanta|cinquecentocinquanta|amico|amici|INFO|regola)$/i, KEY_R = /^(speso|solita|Fine)$/i;
const clean = s => s.replace(/[.,:;!?…]+$/, '');
function person(x, y, s, label, a = 1, col = INK) { if (a <= 0) return; X.save(); X.globalAlpha = a; X.translate(x, y); X.scale(s, s); X.strokeStyle = col; X.lineWidth = 9; X.lineJoin = X.lineCap = 'round';
  X.beginPath(); X.arc(0, -190, 52, 0, TAU); X.stroke(); X.beginPath(); X.moveTo(-95, 0); X.lineTo(-95, -60); X.quadraticCurveTo(-95, -125, 0, -125); X.quadraticCurveTo(95, -125, 95, -60); X.lineTo(95, 0); X.closePath(); X.stroke();
  if (label) { X.fillStyle = col; X.font = "34px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(label, 0, 50); } X.restore(); }
function bag(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); X.strokeStyle = INK; X.lineWidth = 8; X.lineJoin = 'round'; X.beginPath(); X.moveTo(-60, -110); X.lineTo(60, -110); X.lineTo(75, 0); X.lineTo(-75, 0); X.closePath(); X.stroke(); X.beginPath(); X.arc(0, -110, 34, Math.PI, 0); X.stroke(); X.restore(); }
function cardIco(x, y, s, col = 'transparent', label = '') { X.save(); X.translate(x, y); X.scale(s, s); box(0, 0, 170, 108, 14, INK, 7, col); box(-45, -5, 34, 26, 5, INK, 4); if (label) txt(label, 25, 30, 26, '#fff', 'Lilita One'); X.restore(); }
function phoneIco(x, y, s, t, t0) { X.save(); X.translate(x, y); X.scale(s, s); box(0, 0, 200, 380, 30, INK, 8, '#fff'); box(0, -130, 150, 50, 10, null, 0, '#6d4bff'); txt('Buddy', 0, -128, 30, '#fff', 'Lilita One');
  box(0, -40, 160, 50, 8, INK, 4); const n = clamp(Math.floor((t - t0) / .06), 0, 8); txt('B2601M2F'.slice(0, n), 0, -38, 22, INK, 'JB Mono'); box(0, 40, 160, 50, 25, null, 0, n >= 8 ? GRN : '#ccc'); txt('OK', 0, 42, 26, '#fff', 'Lilita One'); X.restore(); }
function bill(x, y, s, r = 0) { X.save(); X.translate(x, y); X.rotate(r); X.scale(s, s); box(0, 0, 150, 76, 8, INK, 5, '#9be3a8'); X.strokeStyle = INK; X.lineWidth = 4; X.beginPath(); X.arc(0, 0, 20, 0, TAU); X.stroke(); txt('50', -48, 0, 26, INK, 'Anton'); X.restore(); }
function amt(s, x, y, k, col, px = 96) { if (k <= 0) return; X.save(); X.translate(x, y); X.scale(k, k); txt(s, 0, 0, px, col, 'Anton'); X.restore(); }
function calendar(x, y, s, label) { X.save(); X.translate(x, y); X.scale(s, s); box(0, 0, 220, 200, 18, INK, 7, '#fff'); box(0, -70, 220, 60, [18, 18, 0, 0], null, 0, INK); for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { X.fillStyle = INK; X.fillRect(-90 + c * 40, -20 + r * 38, 22, 22); } X.restore(); X.save(); X.translate(x, y + 150 * s); box(0, 0, 260 * s, 54 * s, 27 * s, INK, 4, PAPER); txt(label, 0, 2, 30 * s, INK, 'Lilita One'); X.restore(); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, WS = L.flatMap(l => l.words), w = (i, re, k = 0) => { const m = L[i].words.filter(x => re.test(x.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
  const T = { spe: w(0, /spesa/), die: w(0, /dieci/), mpag: w(1, /paga/), mcar: w(1, /carta/), fin: w(1, /Fine/), luc: L[2].t0, bud: w(2, /Buddy/), cod: w(2, /codice/), lpag: w(2, /paga/), lcar: w(2, /carta/),
    ste: L[3].t0, spe3: w(3, /speso/), gua: w(3, /guadagnati/), c50: w(3, /cinquanta/), pas: w(4, /passa/), am: w(4, /amico/), mes: w(4, /mese/), d10: w(4, /dieci/), c550: w(4, /cinquecentocinquanta/), ste5: L[5].t0, reg: w(5, /regola/), cod5: w(5, /codice/), info: w(5, /INFO/) };
  const MX = 280, LX = 800, PY = 1250, PS = 1.3;
  const FRI = [...Array(10)].map((_, k) => [560 + (k % 5) * 110, 1560 + Math.floor(k / 5) * 150]);
  const FT = k => k === 0 ? T.am - .05 : T.d10 + (k - 1) * .06;
  const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
  function bigWord(t) { const wd = WS.find((x, k) => t >= x.t0 - .03 && t < (WS[k + 1] ? WS[k + 1].t0 - .03 : x.t1 + .6)); if (!wd) return; const s = clean(wd.w), up = KEY_G.test(s) || KEY_R.test(s) || s.length > 7;
    const k = clamp((t - wd.t0 + .03) / .1); X.save(); X.translate(540, 330); X.scale(lerp(.85, 1, eo(k)), lerp(.85, 1, eo(k))); X.font = `${up ? 120 : 104}px 'Anton'`; const ww = X.measureText(up ? s.toUpperCase() : s).width, sc = Math.min(1, 960 / ww); X.scale(sc, sc);
    txt(up ? s.toUpperCase() + (/[.!?]$/.test(wd.w) ? '.' : '') : s, 0, 0, up ? 120 : 104, KEY_G.test(s) ? GRN : KEY_R.test(s) ? RD : INK, 'Anton'); X.restore(); }
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H); const cz = 1 + .015 * Math.sin(t * .6); cam(540, 960, cz);
    X.fillStyle = PAPER; X.fillRect(-900, -900, 2900, 3600); X.fillStyle = 'rgba(0,0,0,.025)'; for (let k = 0; k < 60; k++) X.fillRect(hh(k) * 1080, hh(k + 5) * 1920, 3, 3);
    const end = t > T.ste5 - .05;
    if (!end) {
      // friends around Luca
      FRI.forEach(([x, y], k) => { if (t < FT(k)) return; const a = pop(t, FT(k), .25); person(x, y, .34 * a, '', 1, GRN); if (t < FT(k) + 1.2) amt('+50', x, y - 110, pop(t, FT(k) + .05), GRN, 34); });
      person(MX, PY, PS, 'MARCO', clamp(t / .25)); person(LX, PY, PS, 'LUCA', clamp((t - .15) / .25), t > T.c50 ? GRN : INK);
      if (t > T.spe - .1 && t < T.ste) { bag(MX - 175, PY + 20, 1.1 * pop(t, T.spe - .1)); bag(LX + 175, PY + 20, 1.1 * pop(t, T.spe - .05)); }
      if (t > T.die - .05 && t < T.mcar) { amt('10 €', MX, PY - 470, pop(t, T.die - .05), INK, 110); amt('10 €', LX, PY - 470, pop(t, T.die), INK, 110); }
      // Marco pays with the usual card
      if (t > T.mpag - .1) { const k = ease(clamp((t - T.mpag + .1) / .4)); if (t < T.ste) cardIco(MX - lerp(240, 150, k), PY - 230, 1.0, '#d9d9d9'); if (t > T.mcar) amt('−10 €', MX, PY - 470, pop(t, T.mcar), RD, 120); }
      if (t > T.fin && t < T.luc + .3) { X.save(); X.globalAlpha = clamp(1 - (t - T.luc) / .3); txt('FINE.', MX, PY + 130, 64, GREY, 'Anton'); X.restore(); }
      // Luca: Buddy phone with the code, then the Buddy card
      if (t > T.bud - .1 && t < T.lcar + .3) phoneIco(LX - 20, PY - 640, 1.1 * pop(t, T.bud - .1), t, T.cod);
      if (t > T.lpag - .1 && t < T.ste) { const k = ease(clamp((t - T.lpag + .1) / .4)); cardIco(LX + lerp(240, 150, k), PY - 230, 1.0, '#6d4bff', 'Buddy'); }
      if (t > T.c50 - .05) { amt('+50 €', LX, PY - 470, pop(t, T.c50 - .05), GRN, 120); for (let k = 0; k < 6; k++) { const q = clamp((t - T.c50 - k * .06) / .6); if (q > 0 && q < 1) bill(lerp(540, LX, ease(q)), lerp(200, PY - 200, ease(q)) - Math.sin(q * Math.PI) * 200, .6, q * 3 + k); } }
      if (t > T.mes - .1) calendar(540, 1020, .75 * pop(t, T.mes - .1), '1 MESE DOPO');
      if (t > T.c550 - .05) { X.save(); X.fillStyle = PAPER; X.fillRect(LX - 200, PY - 560, 400, 180); X.restore(); amt('+550 €', LX, PY - 470, pop(t, T.c550 - .05), GRN, 120); }
      if (t > T.ste && t < T.c550) amt('0 €', MX, PY - 250, 0, RD); bigWord(t);
    } else {
      txt('STESSA SPESA', 540, 280, 104, INK, 'Anton'); const k1 = pop(t, T.ste5 + .15), k2 = pop(t, T.ste5 + .45);
      X.save(); X.translate(540, 410); X.scale(k1, k1); txt('MARCO HA −10 €', 0, 0, 84, RD, 'Anton'); X.restore(); X.save(); X.translate(540, 520); X.scale(k2, k2); txt('LUCA HA +550 €', 0, 0, 84, GRN, 'Anton'); X.restore();
      person(MX, 980, 1, 'MARCO', 1); person(LX, 980, 1, 'LUCA', 1, GRN); if (t > T.cod5 - .1) { const k = pop(t, T.cod5 - .1); X.save(); X.translate(540, 1230); X.scale(k, k); box(0, 0, 820, 200, 30, null, 0, INK); txt('CODICE AMICO', 0, -55, 30, '#bbb', 'Lilita One'); const n = clamp(Math.floor((t - T.cod5) / .045), 0, 14); txt('B2601M2FCQ7OBC'.slice(0, n), 0, 25, 72, '#fff', 'JB Mono'); X.restore(); } commentBox(t, T.info, 540, 1470);
    }
    // small caption pill at the bottom, like the reference
    X.setTransform(SC, 0, 0, SC, 0, 0); const line = L.find(l => t >= l.t0 - .05 && t <= l.t1 + .4); if (line && !end) { const s = line.text.length > 62 ? line.text.slice(0, 60) + '…' : line.text; X.font = "30px 'Lilita One'"; const ww = Math.min(1000, X.measureText(s).width + 50); box(540, 1830, ww, 64, 32, null, 0, 'rgba(0,0,0,.12)'); txt(s, 540, 1832, 30, '#333', 'Lilita One'); }
  }
  const { EV, at } = mkEvents();
  at(0, 'pop'); at(.15, 'pop'); at(T.spe - .1, 'swoosh'); at(T.die - .05, 'tick'); at(T.mpag, 'swoosh'); at(T.mcar, 'buzz', .5); at(T.fin, 'thump', .4); at(T.bud - .1, 'pop'); for (let k = 0; k < 8; k += 2) at(T.cod + k * .06, 'click', .4); at(T.cod + .5, 'ding', .5);
  at(T.lcar, 'ok'); at(T.c50 - .05, 'cash'); at(T.c50, 'coin'); at(T.c50 + .2, 'coin'); at(T.am - .05, 'pop'); for (let k = 1; k < 10; k++) at(FT(k), 'tick', .4); at(T.mes - .1, 'whoosh'); at(T.c550 - .05, 'cash'); at(T.c550, 'fanfare', .5);
  at(T.ste5, 'whoosh'); at(T.ste5 + .15, 'thump', .5); at(T.ste5 + .45, 'ding'); at(T.cod5 - .1, 'pop'); at(T.info - .25, 'pop'); for (let k = 0; k < 4; k++) at(T.info + k * .08, 'click', .5); at(T.info + .45, 'notif');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
