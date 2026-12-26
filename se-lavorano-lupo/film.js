// "Vuoi che i tuoi soldi lavorino per te?" — 2D wolf version (same voice as the stick-figure one). Little coin workers fill the wolf's jar;
// thousands of euro / a broker / an AI trading bot pop up as thought bubbles; the first thing that works for you can be a code (spotlight);
// Buddy UniCredit with a friend code, ≥10 € with the Buddy card → +50 €; the code works in your place: friends light up, up to 5.000 €.
import { clamp, lerp, back, A, X, SC, W as SW, H as SH, tag, GREEN, bubble, codeCard } from './kit.js';
import { capGroups, bigCaps } from './caps.js';
import { figure, ease, rr, INK, coinRain2, phone, codeScreen, pos, cardShape, note10 } from './flat.js';
import { CODE, friends } from './shots.js';
import { wolf, flash, sparkles, rays, shake, coinBurst, speedLines } from './fx.js';
const KEY = /^(soldi|lavorino|migliaia|broker|intelligenza|artificiale|trading|codice|Buddy|UniCredit|carta|cinquanta|lavora|posto|condividi|volta|amico|cento|cinquemila|INFO|commenti)$/i;
const h = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function coinW(x, y, s, t, ph) { X.save(); X.translate(x, y); X.scale(s, s); const w = Math.sin(t * 10 + ph); X.strokeStyle = INK; X.lineWidth = 8; X.lineCap = 'round'; [-1, 1].forEach(d => { X.beginPath(); X.moveTo(d * 16, -40); X.lineTo(d * 16 + w * 16 * d, 0); X.stroke(); });
  X.fillStyle = '#ffc94d'; X.beginPath(); X.arc(0, -95, 58, 0, 7); X.fill(); X.lineWidth = 6; X.stroke(); X.fillStyle = '#b8860b'; X.font = "62px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('€', 0, -92);
  X.fillStyle = INK; X.beginPath(); X.arc(-18, -112, 6, 0, 7); X.arc(18, -112, 6, 0, 7); X.fill(); X.restore(); }
function jar(x, y, s, fill) { X.save(); X.translate(x, y); X.scale(s, s); for (let k = 0; k < Math.floor(fill * 14); k++) { X.fillStyle = k % 2 ? '#ffc94d' : '#e8b030'; X.beginPath(); X.ellipse((h(k) - .5) * 60, -30 - k * 22, 100, 26, 0, 0, 7); X.fill(); X.lineWidth = 4; X.strokeStyle = INK; X.stroke(); }
  X.fillStyle = 'rgba(200,230,255,.28)'; X.strokeStyle = INK; X.lineWidth = 8; X.beginPath(); X.roundRect(-150, -380, 300, 380, 40); X.fill(); X.stroke(); rr(-120, -420, 240, 50, 12, '#c9a25a', 6); X.restore(); }
function robot(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); rr(-90, -80, 180, 150, 30, '#cfd6e0', 7); X.fillStyle = '#2f9bff'; X.beginPath(); X.arc(-40, -10, 18, 0, 7); X.arc(40, -10, 18, 0, 7); X.fill(); X.strokeStyle = INK; X.lineWidth = 7; X.beginPath(); X.moveTo(0, -80); X.lineTo(0, -120); X.stroke(); X.fillStyle = '#e0232c'; X.beginPath(); X.arc(0, -128, 12, 0, 7); X.fill(); rr(-40, 35, 80, 14, 7, INK, 0); X.restore(); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL), w = (i, re, k = 0) => { const m = L[i].words.filter(x => re.test(x.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
  const T = { lav: w(0, /lavorino/), mig: w(1, /migliaia/), bro: w(1, /broker/), ia: w(1, /intelligenza/), tra: w(1, /trading/), cod2: w(2, /codice/), bud: w(3, /Buddy/), cod: w(3, /codice/), acq: w(3, /acquisto/), cb: w(3, /carta/), g50: w(3, /cinquanta/),
    con: w(4, /condividi/), ami: w(4, /amico/), fino: w(4, /Fino/), cen: w(4, /cento/), c5k: w(4, /cinquemila/), info: w(5, /INFO/) };
  const C = [0, L[1].t0 - .08, L[2].t0 - .08, L[3].t0 - .08, T.acq - .25, L[4].t0 - .08, L[5].t0 - .08];
  const FT = k => T.ami - .05 + k * .25, SHK = [[0, 10, .3], [T.cod2, 22, .45], [T.cb + .1, 14], [T.g50 + .1, 20, .5], [T.c5k, 24, .5]];
  const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
  function bgGrad(a, b) { const g = X.createLinearGradient(0, -200, 0, 2100); g.addColorStop(0, a); g.addColorStop(1, b); X.fillStyle = g; X.fillRect(-900, -900, 2900, 3600); }
  function render(t) {
    let i = 0; for (let k = 0; k < C.length; k++) if (t >= C[k]) i = k; const u = t - C[i];
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, SW, SH);
    let c = [540, 960, 1 + u * .015];
    if (i === 4) { const z = ease(clamp((t - T.acq) / .5)) * (1 - ease(clamp((t - T.cb - .5) / .4))); c = [lerp(600, 830, z), lerp(1000, 940, z), lerp(1, 1.6, z)]; }
    if (i === 5) c = [540, 1000, lerp(1, .8, ease(clamp((t - T.fino) / 1)))];
    L.forEach(l => { const q = t - (l.t0 - .1); if (q > 0 && q < .5) c[2] *= 1 + .06 * Math.exp(-q * 8); });
    const [dx, dy] = shake(t, SHK); c[0] -= dx / c[2]; c[1] -= dy / c[2]; cam(...c);
    if (i === 0) { bgGrad('#fff4d6', '#ffd98a'); X.fillStyle = '#e9b86a'; X.fillRect(-900, 1800, 2900, 400); jar(860, 1800, 1, clamp(t / 1.8));
      for (let k = 0; k < 4; k++) { const x = ((t * 180 + k * 200) % 700); coinW(x < 560 ? 80 + x : 80 + x - 700, 1800, .8, t, k); }
      wolf(330, 1800, .9, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1, shades: t > T.lav } }); if (t > T.lav) sparkles(t, T.lav, 860, 1500, 200, 200, 8, 1, 3); }
    else if (i === 1) { bgGrad('#ececf2', '#c9c9d6'); wolf(540, 1850, .9, { t, armR: [150, -150, 'point'], face: { wide: 1 }, tilt: -6 });
      const dim = t > T.tra + .3 ? .4 : 1; X.globalAlpha = dim;
      if (t > T.mig - .05) { const k = back(clamp((t - T.mig + .05) / .3), 2); X.save(); X.translate(250, 520); X.scale(k, k); rr(-170, -150, 340, 300, 60, '#fff', 6); for (let j = 0; j < 4; j++) { X.save(); X.translate(0, 30 - j * 30); note10(.9); X.restore(); } X.fillStyle = INK; X.font = "50px 'Anton'"; X.textAlign = 'center'; X.fillText('10.000 €', 0, 120); X.restore(); }
      if (t > T.bro - .05) { const k = back(clamp((t - T.bro + .05) / .3), 2); X.save(); X.translate(830, 520); X.scale(k, k); rr(-170, -150, 340, 300, 60, '#fff', 6); X.save(); X.translate(0, 120); X.scale(.32, .32); figure('gray', 0, 0, 1, { t, armR: [60, 30, 'open'] }); X.restore(); rr(40, -90, 110, 80, 8, '#1d1d24', 4); X.strokeStyle = '#22b462'; X.lineWidth = 5; X.beginPath(); X.moveTo(52, -40); X.lineTo(80, -60); X.lineTo(100, -45); X.lineTo(138, -78); X.stroke(); X.fillStyle = INK; X.font = "44px 'Anton'"; X.textAlign = 'center'; X.fillText('BROKER', 0, -110); X.restore(); }
      if (t > T.ia - .05) { const k = back(clamp((t - T.ia + .05) / .3), 2); X.save(); X.translate(540, 1000); X.scale(k, k); rr(-190, -150, 380, 300, 60, '#fff', 6); robot(0, 10, .9); X.fillStyle = INK; X.font = "44px 'Anton'"; X.textAlign = 'center'; X.fillText('IA TRADING', 0, 125); X.restore(); }
      X.globalAlpha = 1; }
    else if (i === 2) { const lit = t > T.cod2 - .1; bgGrad('#14121c', '#06050a'); X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createLinearGradient(540, 0, 540, 1800); g.addColorStop(0, 'rgba(255,240,200,.25)'); g.addColorStop(1, 'rgba(255,240,200,0)'); X.fillStyle = g; X.beginPath(); X.moveTo(460, -100); X.lineTo(620, -100); X.lineTo(880, 1800); X.lineTo(200, 1800); X.fill(); X.restore();
      if (lit) rays(540, 640, clamp((t - T.cod2) / .3) * .9, t, '255,210,80'); wolf(540, 1850, .95, { t, armR: [lit ? 170 : 40, lit ? -20 : 40, 'fist'], face: { grin: lit }, gest: 0 });
      X.setTransform(SC, 0, 0, SC, 0, 0); if (lit) { codeCard(540, 640, .9, A(t, T.cod2 - .1, .3), t, T.cod2); sparkles(t, T.cod2, 540, 640, 380, 140, 10, 1, 5); flash(.45 * clamp(1 - (t - T.cod2) / .25)); } }
    else if (i === 3) { bgGrad('#ececf2', '#c9c9d6'); const ph = ease(clamp((u - .1) / .4)); if (ph > 0) phone(lerp(1300, 800, ph), 1000 + Math.sin(t * 1.4) * 10, .8, (w_, h_) => codeScreen(w_, h_, t, T.cod, CODE), -.04);
      wolf(340, 1800, .95, { t, armR: [lerp(-5, 82, ph), lerp(195, 4, ph), 'point'], face: { grin: 1 }, gest: .5 }); }
    else if (i === 4) { bgGrad('#f4f4f6', '#d6d6de'); const ok = t > T.cb + .1, got = t > T.g50; pos(850, 980, 1, ok ? 'ok' : 'wait', '10,00 €', 'TOTALE'); X.fillStyle = '#2a2a2e'; X.fillRect(842, 1210, 16, 600);
      const reach = ease(clamp((t - T.acq + .1) / .45)) * (1 - ease(clamp((t - T.cb - .2) / .3)));
      wolf(340, 1800, .95, { t, armR: got ? [150, 20, 'fist'] : [lerp(8, 76, reach), lerp(6, 4, reach), 'fist'], armL: got ? [150, 20, 'fist'] : undefined, face: ok ? { grin: 1 } : {}, hop: got ? clamp((t - T.g50) / .2) * .5 : 0, hold: reach > .05 ? () => { X.rotate(-1.4); X.translate(0, 70); cardShape('buddy', .8); } : null });
      if (!ok) speedLines(840, 960, ease(clamp((t - T.acq) / .5)) * .9, t); if (ok) coinBurst(t, T.cb + .1, 850, 900, 16);
      if (got) { rays(540, 620, clamp((t - T.g50) / .3) * .7, t, '120,255,160'); X.setTransform(SC, 0, 0, SC, 0, 0); const k = back(clamp((t - T.g50 + .05) / .3), 2.2); X.save(); X.translate(540, 620); X.rotate(-.06); X.scale(k, k); rr(-280, -110, 560, 220, 50, '#16a34a', 8); X.fillStyle = '#fff'; X.font = "160px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('+50 €', 0, 8); X.restore(); coinRain2(t, T.g50, 24); } }
    else if (i === 5) { bgGrad('#1f1a36', '#0d0a1c'); const big = clamp((t - T.cen + .2) / 1.2);
      for (let k = 0; k < 100; k++) { if (big < k / 100 || big === 0) continue; const ring = k < 14 ? 0 : k < 40 ? 1 : k < 70 ? 2 : 3, n = [14, 26, 30, 30][ring], idx = k - [0, 14, 40, 70][ring], an = idx / n * 6.283 + ring, r = 420 + ring * 170;
        const x = 540 + Math.cos(an) * r, y = 1100 + Math.sin(an) * r * .9; X.fillStyle = '#ffc94d'; X.beginPath(); X.arc(x, y - 30, 20, 0, 7); X.fill(); X.beginPath(); X.ellipse(x, y + 10, 26, 22, 0, Math.PI, 0); X.fill(); }
      friends(t, FT, 4, [[170, 1450], [380, 1560], [700, 1560], [910, 1450]]); wolf(540, 1800, .9, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1, shades: t > T.cen } });
      X.setTransform(SC, 0, 0, SC, 0, 0); if (t > T.ami - .1) { const v = t < T.cen ? Math.min(4, Math.floor((t - T.ami) / .25) + 1) * 50 : Math.round(lerp(200, 5000, ease(clamp((t - T.cen) / 1.4)))); X.save(); X.shadowColor = '#ffc94d'; X.shadowBlur = 40; X.fillStyle = '#ffc94d'; X.font = "150px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(v.toLocaleString('it-IT') + ' €', 540, 420); X.restore(); }
      if (t > T.c5k) { coinRain2(t, T.c5k, 34); flash(.4 * clamp(1 - (t - T.c5k) / .25)); } }
    else { bgGrad('#2a1f4a', '#120c24'); wolf(540, 1850, .9, { t, armR: [80, 6, 'point'], face: { grin: 1 }, gest: .4 }); }
    X.setTransform(SC, 0, 0, SC, 0, 0);
    if (i === 3 && t > T.bud - .1) tag('CONTO BUDDY UNICREDIT', 540, 300, A(t, T.bud - .1, .25), '#6d4bff', 60);
    if (i === 4) tag('ACQUISTO ≥ 10 €', 540, 270, A(t, C[4], .25), '#1d1d24', 72);
    if (i === 5 && t < T.ami - .1) tag('IL TUO CODICE LAVORA AL POSTO TUO', 540, 300, A(t, C[5], .25), '#6d4bff', 50);
    if (i === 6) { codeCard(540, 560, .95, A(t, C[6], .35), t, C[6] + .1);
      const b = A(t, T.info - .25, .3); if (b > 0) { const k = back(clamp(b), 2); X.save(); X.translate(540, 900); X.scale(k, k); rr(-360, -70, 720, 140, 70, '#ffffff', 6); X.fillStyle = '#1d1d24'; X.font = "54px 'Lilita One'"; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText('💬', -320, 4);
        const n = Math.max(0, Math.min(4, Math.floor((t - T.info) / .08))); X.font = "700 60px 'JB Mono'"; X.fillText('INFO'.slice(0, n) + ((t * 2) % 1 < .5 ? '|' : ''), -220, 6); rr(200, -45, 130, 90, 45, '#fe2c55', 0); X.fillStyle = '#fff'; X.font = "40px 'Lilita One'"; X.textAlign = 'center'; X.fillText('➤', 265, 4); X.restore(); } }
    bigCaps(t, G, KEY, i === 3 ? 1180 : i === 6 ? 1250 : 1560, i === 6 ? 120 : 130);
    const g = X.createRadialGradient(540, 960, 520, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.3)'); X.fillStyle = g; X.fillRect(0, 0, SW, SH);
  }
  const EV = [], at = (t, type, v) => EV.push({ t: +t.toFixed(3), type, ...(v !== undefined ? { v } : {}) });
  at(0, 'whoosh'); for (let k = 0; k < 8; k++) at(.2 + k * .2, 'step', .3); at(T.lav, 'shine'); C.slice(1).forEach(x => at(x, 'whoosh'));
  at(T.mig - .05, 'pop'); at(T.bro - .05, 'pop'); at(T.ia - .05, 'pop'); at(T.tra + .3, 'thump'); at(L[2].t0, 'riser'); at(T.cod2 - .1, 'boom'); at(T.cod2, 'shine');
  at(T.bud - .1, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .04, 'click'); at(T.cod + CODE.length * .04, 'ding'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash'); at(T.g50, 'cash'); at(T.g50 + .05, 'boom');
  at(T.con, 'swoosh'); for (let k = 0; k < 4; k++) { at(FT(k), 'pop'); at(FT(k) + .08, 'coin'); } at(T.cen - .2, 'riser'); for (let k = 0; k < 14; k++) at(T.cen + k * .09, 'tick'); at(T.c5k, 'boom'); at(T.c5k + .05, 'fanfare');
  at(C[6] + .1, 'pop'); at(T.info - .25, 'pop'); for (let k = 0; k < 4; k++) at(T.info + k * .08, 'click'); at(T.info + .45, 'notif');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
