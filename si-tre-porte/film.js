// "Tre porte. Dietro una sola ci sono cinquanta euro. Tu quale scegli?" — suspense / choice format with the wolf. Door 1: 10 € under the
// mattress, a year later still 10; door 2: spent in the sales, gone; door 3 (golden light): Buddy UniCredit with a friend code + ≥10 € with
// the Buddy card → +50 €. Then every friend who uses your code opens another 50 € door, up to 100 = 5.000 €. TikTok safe zone respected.
import { clamp, lerp, back, A, X, SC, W as SW, H as SH, tag, codeCard } from './kit.js';
import { capGroups, bigCaps } from './caps.js';
import { ease, rr, INK, coinRain2, phone, codeScreen, pos, cardShape, note10 } from './flat.js';
import { CODE } from './shots.js';
import { wolf, flash, sparkles, rays, shake, coinBurst } from './fx.js';
const KEY = /^(porte|sola|cinquanta|scegli|uno|due|tre|materasso|anno|dieci|saldi|Spariti|Buddy|UniCredit|codice|carta|porta|cento|cinquemila|INFO|commenti)$/i;
const CX = 480, DX = [215, 480, 745], DY = 1080, DW = 230, DH = 500;
const h = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function door(x, y, n, open, inner, s = 1, lit = 0) { X.save(); X.translate(x, y); X.scale(s, s); const w = DW, hh = DH;
  if (lit > 0) { const g = X.createRadialGradient(0, -hh / 2, 20, 0, -hh / 2, 320); g.addColorStop(0, `rgba(255,214,90,${.75 * lit})`); g.addColorStop(1, 'rgba(255,214,90,0)'); X.fillStyle = g; X.fillRect(-340, -hh - 200, 680, hh + 320); }
  rr(-w / 2 - 18, -hh - 18, w + 36, hh + 18, 14, '#6b4a2e', 7); rr(-w / 2, -hh, w, hh, 6, '#1c1626', 0); if (open > 0 && inner) { X.save(); X.beginPath(); X.rect(-w / 2, -hh, w, hh); X.clip(); inner(); X.restore(); }
  const dw = w * Math.cos(open * Math.PI * .45); X.save(); X.translate(-w / 2, 0); rr(0, -hh, dw, hh, 6, n === 3 && lit > 0 ? '#f2c94c' : '#c98b4b', 6);
  if (dw > 60) { X.lineWidth = 5; X.strokeStyle = 'rgba(0,0,0,.25)'; X.strokeRect(dw * .15, -hh * .9, dw * .7, hh * .35); X.strokeRect(dw * .15, -hh * .48, dw * .7, hh * .38); X.fillStyle = INK; X.beginPath(); X.arc(dw * .85, -hh * .5, 10, 0, 7); X.fill();
    X.fillStyle = '#fff'; X.font = `${Math.round(110 * dw / w)}px 'Anton'`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 10; X.strokeStyle = INK; X.strokeText(String(n), dw / 2, -hh * .7); X.fillText(String(n), dw / 2, -hh * .7); }
  X.restore(); X.restore(); }
function bigX(t, t0, x, y, r = 110) { const a = clamp((t - t0) / .2); if (a <= 0) return; X.save(); X.translate(x, y); X.strokeStyle = '#e0232c'; X.lineWidth = 26; X.lineCap = 'round'; X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 14;
  X.beginPath(); X.moveTo(-r, -r); X.lineTo(lerp(-r, r, clamp(a * 2)), lerp(-r, r, clamp(a * 2))); X.stroke(); if (a > .5) { X.beginPath(); X.moveTo(r, -r); X.lineTo(lerp(r, -r, clamp(a * 2 - 1)), lerp(-r, r, clamp(a * 2 - 1))); X.stroke(); } X.restore(); }
function pill(s, x, y, k, bg, px = 64, fg = '#fff') { if (k <= 0) return; X.save(); X.translate(x, y); X.scale(k, k); X.font = `${px}px 'Anton'`; const w = X.measureText(s).width + px; rr(-w / 2, -px * .72, w, px * 1.44, px * .72, bg, 6); X.fillStyle = fg; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(s, 0, 4); X.restore(); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL), w = (i, re, k = 0) => { const m = L[i].words.filter(x => re.test(x.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
  const T = { c50: w(0, /cinquanta/), sce: w(0, /scegli/), d1: L[1].t0, mat: w(1, /materasso/), ann: w(1, /anno/), anc: w(1, /dieci/, 1), d2: L[2].t0, sal: w(2, /saldi/), spa: w(2, /Spariti/), d3: L[3].t0, bud: w(3, /Buddy/), cod: w(3, /codice/), acq: w(3, /acquisto/), cb: w(3, /carta/), g50: w(3, /cinquanta/),
    ami: w(4, /amico/), apr: w(4, /apre/), fino: w(4, /Fino/), cen: w(4, /cento/), c5k: w(4, /cinquemila/), info: w(5, /INFO/) };
  const C = [0, T.d1 - .08, T.d2 - .08, T.d3 - .08, T.acq - .25, L[4].t0 - .08, L[5].t0 - .08];
  const SHK = [[T.spa, 14], [T.g50 + .05, 20, .5], [T.c5k, 22, .5]];
  const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
  const inner1 = (t) => () => { rr(-100, -110, 200, 70, 20, '#e8e2f0', 5); X.save(); X.translate(0, -150); note10(.55); X.restore(); };
  const inner2 = (t) => () => { [[-50, -60, '#e0232c'], [45, -50, '#2f9bff']].forEach(([x, y, c]) => { rr(x - 45, y - 70, 90, 90, 8, c, 5); }); const q = clamp((t - T.spa) / .8); if (q < 1) { X.save(); X.globalAlpha = 1 - q; X.translate(lerp(0, 60, q), -250 - q * 300); X.rotate(q * 6); note10(.5); X.restore(); } };
  const inner3 = (t) => () => { X.fillStyle = '#ffe9a6'; X.fillRect(-DW / 2, -DH, DW, DH); X.save(); X.translate(0, -230); X.fillStyle = '#16a34a'; X.font = "90px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('50 €', 0, 0); X.restore(); };
  function render(t) {
    let i = 0; for (let k = 0; k < C.length; k++) if (t >= C[k]) i = k; const u = t - C[i];
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, SW, SH);
    let c = [540, 960, 1 + u * .012]; L.forEach(l => { const q = t - (l.t0 - .1); if (q > 0 && q < .5) c[2] *= 1 + .05 * Math.exp(-q * 8); });
    // during the choice the camera creeps toward the doors; each door gets its own push-in when it opens
    if (i === 0) c = [540, 960, 1 + .06 * ease(clamp(t / (C[1])))];
    if (i === 1 || i === 2 || i === 3) { const dx = DX[i - 1]; const k = ease(clamp(u / .5)); c = [lerp(540, dx + 60, k), lerp(960, DY - 130, k), lerp(1, 1.4, k)]; }
    const [sx, sy] = shake(t, SHK); c[0] -= sx / c[2]; c[1] -= sy / c[2]; cam(...c);
    // room
    const g = X.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#2b2140'); g.addColorStop(1, '#0f0b1a'); X.fillStyle = g; X.fillRect(-900, -900, 2900, 3600); X.fillStyle = '#3a2d52'; X.fillRect(-900, DY, 2900, 1200);
    if (i <= 3) { const o1 = i >= 1 ? ease(clamp((t - T.d1 - .1) / .5)) : 0, o2 = i >= 2 ? ease(clamp((t - T.d2 - .1) / .5)) : 0, o3 = i >= 3 ? ease(clamp((t - T.d3 - .1) / .6)) : 0;
      const wob = n => i === 0 && t > T.sce ? Math.sin(t * 30 + n) * .015 * clamp((C[1] - t) * 2) : 0;
      [1, 2, 3].forEach(n => { X.save(); X.translate(DX[n - 1], DY); X.rotate(wob(n)); X.translate(-DX[n - 1], -DY); door(DX[n - 1], DY, n, [o1, o2, o3][n - 1], [inner1(t), inner2(t), inner3(t)][n - 1], 1, n === 3 ? o3 : 0); X.restore(); });
      if (i === 0) { const k = (t * 1.3) % 1; [1, 2, 3].forEach(n => { X.fillStyle = `rgba(255,255,255,${.85 - k * .5})`; X.font = "90px 'Anton'"; X.textAlign = 'center'; X.fillText('?', DX[n - 1], DY - DH - 70 - Math.sin(t * 4 + n) * 10); }); }
      if (i >= 2) bigX(t, T.d2 - .1, DX[0], DY - DH / 2, 90); if (i >= 3) bigX(t, T.d3 - .1, DX[1], DY - DH / 2, 90);
      if (i === 3) { rays(DX[2], DY - DH / 2, o3 * .8, t, '255,214,90'); sparkles(t, T.d3 + .3, DX[2], DY - 250, 160, 220, 8, 1, 3); }
      if (i === 0) wolf(150, 1400, .36, { t, armR: i === 0 ? [150, -150, 'point'] : [70, 0, 'point'], face: i === 2 ? { sad: 1 } : i === 3 ? { grin: 1, wide: 1 } : { wide: i === 0 ? 0 : 1 }, tilt: i === 0 ? Math.sin(t * 2) * 4 : 0 });
      X.setTransform(SC, 0, 0, SC, 0, 0);
      if (i === 0 && t > T.sce - .1) pill('1, 2 O 3?', CX, 250, back(clamp((t - T.sce + .1) / .3), 2.2), '#e0232c', 70);
      if (i === 1 && t > T.ann - .1) { pill('1 ANNO DOPO', CX, 290, back(clamp((t - T.ann + .1) / .3), 2), '#1d1d24', 54); pill('ANCORA 10 €', CX, 400, back(clamp((t - T.anc) / .3), 2), '#e0232c', 60); }
      if (i === 2 && t > T.spa - .05) pill('SPARITI → 0 €', CX, 330, back(clamp((t - T.spa + .05) / .3), 2), '#e0232c', 64);
      if (i === 3 && t > T.bud - .1) { tag('CONTO BUDDY UNICREDIT', CX, 300, A(t, T.bud - .1, .25), '#6d4bff', 52); const ph = ease(clamp((t - T.cod + .4) / .4)); if (ph > 0) phone(lerp(1200, 690, ph), 1020, .5, (w_, h_) => codeScreen(w_, h_, t, T.cod, CODE), -.05); } }
    else if (i === 4) { const ok = t > T.cb + .1, got = t > T.g50; pos(640, 960, 1.2, ok ? 'ok' : 'wait', '10,00 €', 'TOTALE'); X.fillStyle = '#2a2a2e'; X.fillRect(632, 1240, 16, 400);
      const reach = ease(clamp((t - T.acq + .1) / .45)) * (1 - ease(clamp((t - T.cb - .2) / .3)));
      wolf(250, 1420, .5, { t, armR: got ? [150, 20, 'fist'] : [lerp(8, 76, reach), lerp(6, 4, reach), 'fist'], armL: got ? [150, 20, 'fist'] : undefined, face: ok ? { grin: 1 } : {}, hop: got ? clamp((t - T.g50) / .2) * .5 : 0, hold: reach > .05 ? () => { X.rotate(-1.4); X.translate(0, 70); cardShape('buddy', .8); } : null });
      if (ok) coinBurst(t, T.cb + .1, 660, 900, 16); X.setTransform(SC, 0, 0, SC, 0, 0); tag('ACQUISTO ≥ 10 €', CX, 300, A(t, C[4], .25), '#1d1d24', 60);
      if (got) { rays(CX, 560, clamp((t - T.g50) / .3) * .7, t, '120,255,160'); pill('+50 €', CX, 560, back(clamp((t - T.g50 + .05) / .3), 2.2), '#16a34a', 140); coinRain2(t, T.g50, 22); } }
    else if (i === 5) { const big = clamp((t - T.cen + .15) / 1.1), n = t < T.ami ? 0 : t < T.cen ? Math.min(4, 1 + Math.floor((t - T.ami) / .3)) : 4 + Math.floor(big * 96);
      for (let k = 0; k < 100; k++) { const r = Math.floor(k / 10), cc = k % 10, x = CX - 330 + cc * 73.3, y = 520 + r * 66; const on = k < n; X.save(); X.translate(x, y); rr(-27, -30, 54, 60, 6, on ? '#ffe9a6' : '#6b4a2e', 4); if (on) { X.fillStyle = '#16a34a'; X.font = "26px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('50', 0, 2); } else rr(-21, -24, 42, 48, 4, '#c98b4b', 3); X.restore(); }
      X.setTransform(SC, 0, 0, SC, 0, 0); if (t > T.ami - .05) { const v = t < T.cen ? n * 50 : Math.round(lerp(200, 5000, ease(big))); X.save(); X.shadowColor = '#ffc94d'; X.shadowBlur = 40; X.fillStyle = '#ffc94d'; X.font = "120px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('+' + v.toLocaleString('it-IT') + ' €', CX, 370); X.restore(); }
      if (t > T.c5k) { coinRain2(t, T.c5k, 30); flash(.35 * clamp(1 - (t - T.c5k) / .25)); } }
    else { wolf(170, 1420, .42, { t, armR: [80, 6, 'point'], face: { grin: 1 }, gest: .4 }); X.setTransform(SC, 0, 0, SC, 0, 0); codeCard(CX, 520, .8, A(t, C[6], .35), t, C[6] + .1);
      const b = A(t, T.info - .25, .3); if (b > 0) { const k = back(clamp(b), 2); X.save(); X.translate(CX, 800); X.scale(k, k); rr(-330, -66, 660, 132, 66, '#ffffff', 6); X.fillStyle = '#1d1d24'; X.font = "50px 'Lilita One'"; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText('💬', -295, 4);
        const n = Math.max(0, Math.min(4, Math.floor((t - T.info) / .08))); X.font = "700 58px 'JB Mono'"; X.fillText('INFO'.slice(0, n) + ((t * 2) % 1 < .5 ? '|' : ''), -200, 6); rr(180, -42, 120, 84, 42, '#fe2c55', 0); X.fillStyle = '#fff'; X.font = "38px 'Lilita One'"; X.textAlign = 'center'; X.fillText('➤', 240, 4); X.restore(); } }
    bigCaps(t, G, KEY, i === 6 ? 1060 : 1250, 104);
    const vg = X.createRadialGradient(480, 900, 450, 480, 900, 1200); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,0,${i === 0 ? .55 : .35})`); X.fillStyle = vg; X.fillRect(0, 0, SW, SH);
    const tr = t - C[i]; if (i > 0 && tr < .1) { X.fillStyle = `rgba(255,255,255,${(1 - tr / .1) * .3})`; X.fillRect(0, 0, SW, SH); }
  }
  const EV = [], at = (t, type, v) => EV.push({ t: +t.toFixed(3), type, ...(v !== undefined ? { v } : {}) });
  at(0, 'boom'); for (let t = .3; t < C[1]; t += .5) at(t, 'heart', .6); at(T.c50, 'shine'); at(T.sce - .1, 'pop'); at(T.sce + .2, 'riser');
  [T.d1, T.d2, T.d3].forEach(x => { at(x, 'whoosh'); at(x + .1, 'clasp'); }); at(T.ann - .1, 'pop'); at(T.anc, 'buzz'); at(T.d2 - .1, 'stamp'); at(T.spa, 'swoosh'); at(T.spa + .05, 'buzz'); at(T.d3 - .1, 'stamp'); at(T.d3 + .2, 'shine'); at(T.d3 + .25, 'fanfare', .5);
  at(T.bud - .1, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .04, 'click'); at(T.cod + CODE.length * .04, 'ding'); at(C[4], 'whoosh'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash'); at(T.g50, 'cash'); at(T.g50 + .05, 'boom');
  at(C[5], 'whoosh'); at(T.ami, 'pop'); for (let k = 1; k < 4; k++) at(T.ami + k * .3, 'pop'); at(T.cen - .2, 'riser'); for (let k = 0; k < 12; k++) at(T.cen + k * .09, 'tick'); at(T.c5k, 'boom'); at(T.c5k + .05, 'fanfare');
  at(C[6], 'whoosh'); at(C[6] + .1, 'pop'); at(T.info - .25, 'pop'); for (let k = 0; k < 4; k++) at(T.info + k * .08, 'click'); at(T.info + .45, 'notif');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
