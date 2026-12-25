// "Il conto della cena è di cento euro. Come fai a non pagarlo tu?" — 2D wolf explainer: the 100 € bill, two failed attempts
// (fake bathroom trip, splitting to the cent), then Buddy as attempt 3/3: code on the phone, card on the POS, +50 €, the code passed
// round the table (+50 € per friend), "cena ripagata". Code on screen, comment CTA.
import { clamp, lerp, back, A, X, SC, W as SW, H as SH, tag, GREEN, RED, bubble, codeCard } from './kit.js';
import { capGroups, bigCaps } from './caps.js';
import { figure, ease, rr, INK, coinRain2, walletShape, phone, codeScreen, pos, cardShape } from './flat.js';
import { CODE, friends, stamp, paper } from './shots.js';
import { wolf, burst, flash, sparkles, sweat, rays, shake, coinBurst, speedLines } from './fx.js';
const h = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function heartPath(x, y, r) { X.beginPath(); X.moveTo(x, y + r * .9); X.bezierCurveTo(x - r * 1.6, y - r * .1, x - r * .8, y - r * 1.3, x, y - r * .45); X.bezierCurveTo(x + r * .8, y - r * 1.3, x + r * 1.6, y - r * .1, x, y + r * .9); X.closePath(); }
function heart(x, y, r, col = '#ff3b6b', lw = 6) { heartPath(x, y, r); X.fillStyle = col; X.fill(); X.lineWidth = lw; X.strokeStyle = INK; X.stroke(); X.fillStyle = 'rgba(255,255,255,.5)'; X.beginPath(); X.ellipse(x - r * .45, y - r * .45, r * .18, r * .12, -.6, 0, 7); X.fill(); }
function brokenHeart(x, y, r, sp) { [-1, 1].forEach(d => { X.save(); X.translate(d * sp * 120, sp * sp * 260); X.rotate(d * sp * .5); X.save(); X.beginPath();
  const z = [[0, -r * .45], [-r * .15 * d, -r * .1], [r * .12 * d, r * .2], [-r * .05 * d, r * .5], [0, r * .9]]; X.moveTo(x + d * r * 2, y - r * 2); z.forEach(([a, b]) => X.lineTo(x + a, y + b)); X.lineTo(x + d * r * 2, y + r * 2); X.closePath(); X.clip(); heart(x, y, r, '#ff3b6b'); X.restore(); X.restore(); }); }
function hearts(t, t0, x, y, n = 8, spread = 400) { if (t < t0) return; for (let k = 0; k < n; k++) { const u = ((t - t0) * .5 + h(k)) % 1; X.globalAlpha = Math.sin(u * Math.PI); heart(x + (h(k + 4) - .5) * spread + Math.sin(t * 2 + k) * 30, y - u * 700, 22 + h(k + 9) * 26, k % 3 ? '#ff3b6b' : '#ff8fb1', 4); } X.globalAlpha = 1; }
function restaurant(t, warm = 1) {
  const g = X.createLinearGradient(0, -200, 0, 1500); g.addColorStop(0, '#3d0f18'); g.addColorStop(1, warm ? '#8e2a30' : '#5a3a42'); X.fillStyle = g; X.fillRect(-900, -900, 2900, 3600);
  X.fillStyle = 'rgba(0,0,0,.12)'; for (let x = -900; x < 2000; x += 90) X.fillRect(x, -900, 40, 2100);
  rr(-900, 1120, 2900, 400, 0, '#3a1a14', 0); X.fillStyle = '#5a2a1c'; X.fillRect(-900, 1110, 2900, 22);
  // painting
  X.save(); X.translate(540, 560); rr(-190, -140, 380, 280, 8, '#d4a017', 7); rr(-160, -110, 320, 220, 4, '#1c2a52', 4); X.fillStyle = '#f4efd0'; X.beginPath(); X.arc(70, -40, 34, 0, 7); X.fill();
  X.fillStyle = '#10182e'; X.beginPath(); X.moveTo(-160, 110); X.lineTo(-60, 0); X.lineTo(20, 60); X.lineTo(90, 10); X.lineTo(160, 110); X.fill(); X.restore();
  // string lights
  X.strokeStyle = '#1a0a0a'; X.lineWidth = 4; X.beginPath(); for (let x = -120; x <= 1200; x += 20) { const y = 170 + Math.sin(((x + 120) / 660) * Math.PI) ** 2 * 120; x === -120 ? X.moveTo(x, y) : X.lineTo(x, y); } X.stroke();
  X.save(); X.globalCompositeOperation = 'lighter'; for (let k = 0, x = -100; x < 1200; x += 80, k++) { const y = 186 + Math.sin(((x + 120) / 660) * Math.PI) ** 2 * 120, tw = .7 + .3 * Math.sin(t * 3 + k * 1.7);
    const gg = X.createRadialGradient(x, y, 2, x, y, 70); gg.addColorStop(0, `rgba(255,210,120,${.75 * tw})`); gg.addColorStop(1, 'rgba(255,170,80,0)'); X.fillStyle = gg; X.fillRect(x - 70, y - 70, 140, 140);
    X.fillStyle = `rgba(255,235,180,${tw})`; X.beginPath(); X.arc(x, y, 11, 0, 7); X.fill(); }
  for (let k = 0; k < 9; k++) { X.fillStyle = `rgba(255,190,110,${.06 + .04 * Math.sin(t + k)})`; X.beginPath(); X.arc(h(k) * 1080, 300 + h(k + 2) * 700, 40 + h(k + 5) * 70, 0, 7); X.fill(); } X.restore(); }
function glass(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); X.lineWidth = 5; X.strokeStyle = INK; X.fillStyle = 'rgba(255,255,255,.35)';
  X.beginPath(); X.moveTo(-38, -150); X.quadraticCurveTo(-42, -70, 0, -62); X.quadraticCurveTo(42, -70, 38, -150); X.closePath(); X.fill(); X.stroke();
  X.fillStyle = '#8a1022'; X.beginPath(); X.moveTo(-36, -115); X.quadraticCurveTo(-38, -72, 0, -66); X.quadraticCurveTo(38, -72, 36, -115); X.closePath(); X.fill();
  X.beginPath(); X.moveTo(0, -62); X.lineTo(0, -8); X.stroke(); X.beginPath(); X.ellipse(0, -4, 30, 8, 0, 0, 7); X.fillStyle = 'rgba(255,255,255,.5)'; X.fill(); X.stroke(); X.restore(); }
function candle(x, y, t) { rr(x - 20, y - 120, 40, 120, 6, '#f8f1dc', 5); const f = 1 + Math.sin(t * 17) * .08 + Math.sin(t * 7.3) * .06;
  X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x, y - 150, 5, x, y - 150, 330 * f); g.addColorStop(0, 'rgba(255,200,110,.55)'); g.addColorStop(1, 'rgba(255,140,60,0)'); X.fillStyle = g; X.fillRect(x - 340, y - 490, 680, 680); X.restore();
  X.fillStyle = '#ffb02e'; X.beginPath(); X.ellipse(x, y - 150, 14, 30 * f, Math.sin(t * 5) * .1, 0, 7); X.fill(); X.fillStyle = '#fff6c8'; X.beginPath(); X.ellipse(x, y - 142, 6, 14 * f, 0, 0, 7); X.fill(); }
function table(t, bill = 0, x0 = 460) { X.fillStyle = '#fffaf2'; X.fillRect(-900, 1430, 2900, 70); X.fillStyle = '#efe4d2'; X.fillRect(-900, 1500, 2900, 600); X.strokeStyle = 'rgba(120,80,50,.18)'; X.lineWidth = 5; for (let x = -60; x < 1200; x += 120) { X.beginPath(); X.moveTo(x, 1510); X.quadraticCurveTo(x + 20, 1700, x - 10, 1920); X.stroke(); }
  X.strokeStyle = INK; X.lineWidth = 6; X.beginPath(); X.moveTo(-900, 1430); X.lineTo(2000, 1430); X.stroke();
  glass(340, 1470); glass(770, 1470); candle(560, 1470, t);
  rr(640, 1370, 22, 100, 8, 'rgba(180,220,200,.7)', 4); X.strokeStyle = '#2f8a4a'; X.lineWidth = 5; X.beginPath(); X.moveTo(651, 1372); X.lineTo(656, 1300); X.stroke(); X.fillStyle = '#d0213c'; X.beginPath(); X.arc(656, 1290, 20, 0, 7); X.fill(); X.lineWidth = 4; X.strokeStyle = INK; X.stroke();
  if (bill > 0) { const bx = lerp(1300, x0, ease(clamp(bill))); X.save(); X.translate(bx, 1480); X.rotate(-.06); rr(-110, -32, 220, 64, 10, '#1a1416', 5); X.fillStyle = '#d4a017'; X.font = "30px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('CONTO', 0, 2); X.restore();
    if (bill < 1) { const hx = bx + 120; rr(hx, 1440, 1400, 70, 30, '#fff', 5); X.fillStyle = '#e9d9c4'; X.beginPath(); X.ellipse(hx + 10, 1478, 40, 30, 0, 0, 7); X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke(); } } }
function pizza(x, y, s, bites = 0) { X.save(); X.translate(x, y); X.scale(s, 0.45 * s); X.fillStyle = '#d99a4e'; X.beginPath(); X.arc(0, 0, 120, 0, 7); X.fill(); X.lineWidth = 8; X.strokeStyle = INK; X.stroke(); X.fillStyle = '#d8362a'; X.beginPath(); X.arc(0, 0, 100, 0, 7); X.fill();
  X.fillStyle = '#fff1c2'; [[-40, -30], [30, -50], [50, 30], [-30, 50], [0, 0], [-70, 10]].forEach(([a, b]) => { X.beginPath(); X.ellipse(a, b, 26, 20, 0, 0, 7); X.fill(); });
  X.fillStyle = '#2f8a4a'; [[-10, -60], [60, -10], [-55, 35]].forEach(([a, b]) => { X.beginPath(); X.ellipse(a, b, 14, 8, .6, 0, 7); X.fill(); });
  if (bites) { X.fillStyle = '#efe4d2'; X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, 130, -.3, -.3 + bites * 6.28); X.closePath(); X.fill(); } X.restore(); }
function table2(t, bites = 0) { X.fillStyle = '#fffaf2'; X.fillRect(-900, 1430, 2900, 70); X.fillStyle = '#c8433a'; X.fillRect(-900, 1500, 2900, 600);
  X.fillStyle = 'rgba(255,255,255,.85)'; for (let x = -900; x < 2000; x += 120) for (let y = 1500; y < 2100; y += 120) if (((x + y) / 120) % 2 === 0) X.fillRect(x, y, 120, 120);
  X.strokeStyle = INK; X.lineWidth = 6; X.beginPath(); X.moveTo(-900, 1430); X.lineTo(2000, 1430); X.stroke(); [170, 430, 690, 950].forEach((x, k) => pizza(x, 1470, .9, bites * (.4 + h(k) * .4))); glass(300, 1470, .8); glass(820, 1470, .8); }
function receipt(t, t0, x, y, s) { const a = clamp((t - t0) / .3); if (a <= 0) return; X.save(); X.translate(x, lerp(y + 500, y, ease(a))); X.rotate(-.05 + Math.sin(t * 30) * .003); X.scale(s * back(a, 1.6), s * back(a, 1.6));
  paper(0, 0, 1, 0, 'PIZZERIA', [['4x Pizza', '40,00 €'], ['4x Bibita', '16,00 €'], ['Coperto', '4,00 €']], '60,00 €', '4 persone = 15 € a testa'); X.restore(); }
const SEATS = [[540, 1700], [860, 1700]];
function crew(t, P = {}) { SEATS.forEach(([x, y], k) => figure('gray', x, y, .74, { t, sit: 1, armR: P.arm ? P.arm(k) : [12, 20, 'open'], armL: [12, 20, 'open'], hold: P.hold ? P.hold(k) : null, tilt: P.tilt || 0 })); }
const wal = () => { X.rotate(-.2); X.translate(10, -30); walletShape(1, 0, .7); };
const KEY = /^(conto|cena|cento|pagarlo|bagno|aspettano|romana|centesimi|Buddy|UniCredit|codice|amico|carta|cinquanta|tavolo|altri|ripagata|INFO|commenti)$/i;
function cross(t, t0, x = 540, y = 900, r = 150) { const a = clamp((t - t0) / .2); if (a <= 0) return; X.save(); X.translate(x, y); X.rotate(-.1); X.strokeStyle = '#ef2b2b'; X.lineWidth = 40; X.lineCap = 'round';
  const k1 = clamp(a * 2), k2 = clamp(a * 2 - 1); X.beginPath(); X.moveTo(-r, -r); X.lineTo(lerp(-r, r, k1), lerp(-r, r, k1)); X.stroke(); if (k2 > 0) { X.beginPath(); X.moveTo(r, -r); X.lineTo(lerp(r, -r, k2), lerp(-r, r, k2)); X.stroke(); } X.restore(); }
function door(x, y, open = 0) { rr(x - 130, y - 520, 260, 520, 10, '#e9dcc4', 7); rr(x - 110, y - 500, 220, 500, 6, '#7a4a2e', 6); X.fillStyle = '#d4a017'; X.beginPath(); X.arc(x + 80, y - 250, 14, 0, 7); X.fill();
  rr(x - 70, y - 470, 140, 80, 12, '#ffffff', 5); X.fillStyle = '#1d1d24'; X.font = "54px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('WC', x, y - 428); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL), w = (i, re, k = 0) => { const m = L[i].words.filter(x => re.test(x.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
  const T = { con: w(0, /conto/), cen: w(0, /cento/), pag0: w(0, /pagarlo/), bag: w(1, /bagno/), asp: w(1, /aspettano/), rom: w(2, /romana/), lit: w(2, /litiga/), cent: w(2, /centesimi/),
    all: L[3].t0, bud: w(3, /Buddy/), cod: w(3, /codice/), pag: w(3, /paga/), cb: w(3, /carta/), g50: w(3, /cinquanta/), tav: w(4, /tavolo/), ami: w(4, /amico/), due: w(4, /Due/), rip: w(4, /ripagata/), info: w(5, /INFO/) };
  const C = [0, L[1].t0 - .08, L[2].t0 - .08, L[3].t0 - .08, T.pag - .25, L[4].t0 - .08, L[5].t0 - .08];
  const FT = k => k === 0 ? T.ami - .05 : T.due - .05, SHK = [[0, 12, .3], [T.cen, 24, .45], [T.cb + .1, 16], [T.g50 + .1, 20, .5]];
  const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
  function bgGrad(a, b) { const g = X.createLinearGradient(0, -200, 0, 2100); g.addColorStop(0, a); g.addColorStop(1, b); X.fillStyle = g; X.fillRect(-900, -900, 2900, 3600); }
  const bill = (s = 1, foot = '3 persone') => paper(0, 0, s, 0, 'RISTORANTE', [['3x Primo', '42,00 €'], ['3x Secondo', '45,00 €'], ['Vino + coperto', '13,00 €']], '100,00 €', foot);
  function render(t) {
    let i = 0; for (let k = 0; k < C.length; k++) if (t >= C[k]) i = k; const u = t - C[i];
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, SW, SH);
    let c = [540, 960, 1];
    if (i === 0) c = [540, lerp(1040, 960, ease(clamp(t / 1))), lerp(1.15, 1, ease(clamp(t / .6))) * (t > T.cen ? lerp(1, 1.06, ease(clamp((t - T.cen) / .3))) : 1)];
    if (i === 4) { const z = ease(clamp((t - T.pag) / .5)) * (1 - ease(clamp((t - T.cb - .5) / .4))); c = [lerp(600, 830, z), lerp(1000, 940, z), lerp(1, 1.6, z)]; }
    L.forEach(l => { const q = t - (l.t0 - .1); if (q > 0 && q < .5) c[2] *= 1 + .06 * Math.exp(-q * 8); });
    const [dx, dy] = shake(t, SHK); c[0] -= dx / c[2]; c[1] -= dy / c[2]; cam(...c);
    if (i === 0) { restaurant(t); crew(t, { tilt: t > T.cen ? 6 : 0 }); figure('wolf', 230, 1700, .74, { t, sit: 1, armR: t > T.cen ? [150, 20, 'open'] : [12, 20, 'open'], armL: [12, 20, 'open'] }); table2(t, .9);
      const a = clamp((t - T.con) / .35); if (a > 0) { X.save(); X.translate(560, lerp(1500, 760, ease(a))); X.rotate(-.05); X.scale(back(a, 1.5) * .95, back(a, 1.5) * .95); bill(1, '3 persone'); X.restore(); }
      if (t > T.cen) { stamp('100 €', 600, 1000, clamp((t - T.cen) / .2), '#e0232c', -.14, 150); flash(.4 * clamp(1 - (t - T.cen) / .25)); } if (t > T.pag0) sweat(330, 1150, t); }
    else if (i === 1) { restaurant(t); door(900, 1440); const wk = ease(clamp((t - T.bag + .3) / 1)), stop = t > T.asp; crew(t, { tilt: stop ? -8 : 0 }); table2(t, 1);
      figure('wolf', lerp(240, stop ? 560 : 700, wk), 1820, .8, { t, armR: [stop ? 150 : 20, 20, 'open'], armL: [20, 20, 'open'], walk: stop ? 0 : 1, lean: stop ? -6 : 4 });
      if (stop) { bubble('TI ASPETTIAMO 😐', 540, 640, clamp((t - T.asp) / .25), 540, 1100, 60); cross(t, T.asp + .35, 560, 1180); } }
    else if (i === 2) { restaurant(t, 0); crew(t, { tilt: 8 * Math.sin(t * 9) }); figure('wolf', 230, 1700, .74, { t, sit: 1, armR: [60, 30, 'open'], armL: [12, 20, 'open'] }); table2(t, 1); sweat(330, 1150, t);
      X.save(); X.translate(560, 1090); X.rotate(.04); bill(.6, '100 : 3 = 33,333… €'); X.restore();
      if (t > T.lit - .1) { bubble('IO HO PRESO SOLO L\'ACQUA!', 600, 470, clamp((t - T.lit + .1) / .25), 840, 1150, 56); } if (t > T.lit + .3) bubble('E IL CAFFÈ CHI LO PAGA?', 480, 650, clamp((t - T.lit - .3) / .25), 560, 1150, 56);
      if (t > T.cent + .35) cross(t, T.cent + .35, 540, 900); }
    else if (i === 3) { bgGrad('#ececf2', '#c9c9d6'); const ph = ease(clamp((t - C[3] - .1) / .4)); if (ph > 0) phone(lerp(1300, 800, ph), 1000 + Math.sin(t * 1.4) * 10, .8, (w_, h_) => codeScreen(w_, h_, t, T.cod, CODE), -.04);
      wolf(340, 1800, .95, { t, armR: [lerp(-5, 82, ph), lerp(195, 4, ph), 'point'], face: { grin: 1 }, gest: .5 }); if (t > T.cod + CODE.length * .04) sparkles(t, T.cod + CODE.length * .04, 800, 1000, 260, 380, 10, 1, 7); }
    else if (i === 4) { bgGrad('#f4f4f6', '#d6d6de'); const ok = t > T.cb + .1; pos(850, 980, 1, ok ? 'ok' : 'wait', '100,00 €', 'CENA'); X.fillStyle = '#2a2a2e'; X.fillRect(842, 1210, 16, 600);
      const reach = ease(clamp((t - T.pag + .1) / .45)) * (1 - ease(clamp((t - T.cb - .2) / .3))); const got = t > T.g50;
      wolf(340, 1800, .95, { t, armR: got ? [150, 20, 'fist'] : [lerp(8, 76, reach), lerp(6, 4, reach), 'fist'], armL: got ? [150, 20, 'fist'] : undefined, face: ok ? { grin: 1 } : {}, hop: got ? clamp((t - T.g50) / .2) * .5 : 0, hold: reach > .05 ? () => { X.rotate(-1.4); X.translate(0, 70); cardShape('buddy', .8); } : null });
      if (!ok) speedLines(840, 960, ease(clamp((t - T.pag) / .5)) * .9, t);
      if (ok) { const r = clamp((t - T.cb - .1) / .6); X.strokeStyle = `rgba(34,180,98,${1 - r})`; X.lineWidth = 14; X.beginPath(); X.arc(850, 880, 120 + r * 220, 0, 7); X.stroke(); coinBurst(t, T.cb + .1, 850, 900, 16); }
      if (got) { rays(540, 620, clamp((t - T.g50) / .3) * .7, t, '120,255,160'); X.setTransform(SC, 0, 0, SC, 0, 0); const k = back(clamp((t - T.g50 + .05) / .3), 2.2); X.save(); X.translate(540, 620); X.rotate(-.06); X.scale(k, k); rr(-280, -110, 560, 220, 50, '#16a34a', 8); X.fillStyle = '#fff'; X.font = "160px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('+50 €', 0, 8); X.restore(); coinRain2(t, T.g50, 24); flash(.5 * clamp(1 - (t - T.g50) / .25)); } }
    else if (i === 5) { restaurant(t); const lit = k => t > FT(k);
      [[560, 1700], [880, 1700]].forEach(([x, y], k) => { figure(lit(k) ? 'gray' : 'gray', x, y, .74, { t, sit: 1, armR: lit(k) ? [150, 20, 'fist'] : [12, 20, 'open'], armL: [12, 20, 'open'] }); });
      figure('wolf', 230, 1700, .74, { t, sit: 1, armR: [150, 20, 'fist'], armL: [12, 20, 'open'] }); table2(t, 1);
      [[560, 1060], [880, 1060]].forEach(([x, y], k) => { if (!lit(k)) return; const j = back(clamp((t - FT(k)) / .3), 2); X.save(); X.translate(x, y); X.scale(j, j); rr(-120, -55, 240, 110, 55, '#16a34a', 6); X.fillStyle = '#fff'; X.font = "70px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('+50 €', 0, 4); X.restore(); coinBurst(t, FT(k), x, y, 10); });
      if (t > T.rip - .1) { stamp('CENA RIPAGATA ✓', 540, 600, clamp((t - T.rip + .1) / .2), '#16a34a', -.1, 100); sparkles(t, T.rip, 540, 600, 420, 160, 10, 1, 4); } }
    else { bgGrad('#2a1f4a', '#120c24'); wolf(540, 1850, .9, { t, armR: [80, 6, 'point'], face: { grin: 1 }, gest: .4 }); }
    X.setTransform(SC, 0, 0, SC, 0, 0);
    if (i === 0 && t > T.con) tag('IL CONTO: 100 €', 540, 270, A(t, T.con, .25), '#1d1d24', 76);
    if (i === 1) tag('TENTATIVO 1/3', 540, 270, A(t, C[1], .25), '#ffffff', 70, '#1d1d24');
    if (i === 2) tag('TENTATIVO 2/3', 540, 270, A(t, C[2], .25), '#ffffff', 70, '#1d1d24');
    if (i === 3) { tag('✓ TENTATIVO 3/3', 540, 270, A(t, C[3], .25), GREEN, 72); if (t > T.bud - .1) tag('CONTO BUDDY UNICREDIT', 540, 400, A(t, T.bud - .1, .25), '#6d4bff', 58); }
    if (i === 4) tag('ACQUISTO ≥ 10 €', 540, 270, A(t, C[4], .25), '#1d1d24', 72);
    if (i === 5) tag('+50 € PER OGNI AMICO', 540, 270, A(t, C[5], .25), GREEN, 70);
    if (i === 6) { codeCard(540, 560, .95, A(t, C[6], .35), t, C[6] + .1);
      const b = A(t, T.info - .25, .3); if (b > 0) { const k = back(clamp(b), 2); X.save(); X.translate(540, 900); X.scale(k, k); rr(-360, -70, 720, 140, 70, '#ffffff', 6); X.fillStyle = '#1d1d24'; X.font = "54px 'Lilita One'"; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText('💬', -320, 4);
        const n = Math.max(0, Math.min(4, Math.floor((t - T.info) / .08))); X.font = "700 60px 'JB Mono'"; X.fillText('INFO'.slice(0, n) + ((t * 2) % 1 < .5 ? '|' : ''), -220, 6); rr(200, -45, 130, 90, 45, '#fe2c55', 0); X.fillStyle = '#fff'; X.font = "40px 'Lilita One'"; X.textAlign = 'center'; X.fillText('➤', 265, 4); X.restore(); } }
    bigCaps(t, G, KEY, i === 3 ? 1180 : i === 6 ? 1250 : 1560, i === 6 ? 120 : 140);
    const g = X.createRadialGradient(540, 960, 520, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.3)'); X.fillStyle = g; X.fillRect(0, 0, SW, SH);
  }
  const EV = [], at = (t, type, v) => EV.push({ t: +t.toFixed(3), type, ...(v !== undefined ? { v } : {}) });
  at(0, 'whoosh'); at(T.con, 'swoosh'); at(T.cen, 'stamp'); at(T.cen + .05, 'boom'); C.slice(1).forEach(x => at(x, 'whoosh'));
  for (let k = 0; k < 4; k++) at(T.bag - .3 + k * .25, 'step'); at(T.asp, 'pop'); at(T.asp + .35, 'buzz'); at(T.lit - .1, 'pop'); at(T.lit + .4, 'pop'); at(T.cent + .35, 'buzz');
  at(T.all, 'riser'); at(T.bud - .1, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .04, 'click'); at(T.cod + CODE.length * .04, 'ding');
  at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash'); at(T.g50, 'cash'); at(T.g50 + .05, 'boom'); at(T.g50 + .3, 'coin');
  [0, 1].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .08, 'coin'); }); at(T.rip - .1, 'stamp'); at(T.rip, 'fanfare');
  at(C[6] + .1, 'pop'); at(T.info - .25, 'pop'); for (let k = 0; k < 4; k++) at(T.info + k * .08, 'click'); at(T.info + .45, 'notif');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
