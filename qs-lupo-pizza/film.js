// "Sei in pizzeria con gli amici... e arriva il conto: quindici euro a testa!" — wolf v2: warm pizzeria, three friends and the
// wolf at the table with pizzas; the bill (60 €, 15 € each); everyone pulls out a wallet; the normal one pays cash and goes home
// broke; the wolf: "esiste una banca" (never named), pays his 15 € with the card, +50 €; he passes his code to the whole table,
// +50 € per friend; "La prossima pizza? La offre il lupo." → "Vuoi sapere qual è la banca? Scrivimi."
import { clamp, lerp, back, A, X, tag, GREEN, RED, bubble } from './kit.js';
import { figure, ease, rr, INK, coinRain2, walletShape, note10 } from './flat.js';
import { friends, stamp, paper } from './shots.js';
import { run } from './tpl2.js';
import { wolf, burst, flash, sparkles, sweat, rays, dmEnd } from './fx.js';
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
run({
  KEY: /^(pizzeria|amici|conto|quindici|testa|portafoglio|normale|contanti|verde|lupo|banca|codice|amico|carta|succede|cinquanta|tavolo|prossima|pizza|scrivimi)$/i,
  A3: { acq: /paga/, die: /quindici/, cb: /carta/ },
  W: { piz: [0, /pizzeria/], con: [0, /conto/], qui: [0, /quindici/], tes: [0, /testa/], tut: [1, /Tutti/], por: [1, /portafoglio/], pag2: [2, /paga/], cont: [2, /contanti/], tor: [2, /torna/], ver: [2, /verde/], ban: [3, /banca/],
    pas: [5, /passa/], tav: [5, /tavolo/], ami: [5, /amico/], pro: [6, /prossima/], off: [6, /offre/], lup6: [6, /lupo/] },
  posLabel: 'PIZZA', row1: 'Pizzeria', posTotal: '15,00 €', dark56: 0,
  setup(c) { const { T } = c; c.FT = k => T.ami - .05 + k * .4; },
  shakes: ({ T }) => [[0, 12, .3], [T.qui - .05, 24, .5], [T.ver - .05, 14, .4]],
  cams: {
    0: (t, { T }) => t < T.qui - .1 ? [540, lerp(1150, 1200, ease(clamp(t / T.qui))), lerp(1.15, .98, ease(clamp(t / .8)))] : [540, 1000, lerp(1.0, 1.1, ease(clamp((t - T.qui) / .8)))],
    1: (t, { C }) => [540, 1200, lerp(1.0, 1.08, ease(clamp((t - C.c1) / 1.5)))],
    2: (t, { T, C }) => [lerp(540, 420, ease(clamp((t - C.c2) / 1.5))), 1200, lerp(1.0, 1.12, ease(clamp((t - C.c2) / 1.5)))],
    5: (t, { T }) => t < T.ami - .3 ? [540, 1150, lerp(1.0, 1.06, ease(clamp((t - T.pas) / 1.5)))] : [540, 1080, .8],
    6: (t, { C }) => [540, 1150, lerp(1.05, .95, ease(clamp((t - C.c6) / 2.5)))] },
  s0(t, { T }) { restaurant(t); const shk = t > T.qui - .05; crew(t, { arm: k => shk ? [120, 40, 'open'] : [40, 60, 'open'] });
    wolf(220, 1700, .74, { t, sit: 1, armR: shk ? [130, 40, 'open'] : [40, 60, 'open'], face: shk ? { shock: 1, wide: 1 } : { grin: 1 }, tilt: shk ? -6 : 0 }); table2(t, clamp(t / 3));
    if (t < .25) flash(1 - t / .25, '255,200,150'); receipt(t, T.con - .05, 540, 920, 1.05); if (t > T.qui) burst(760, 380, (t - T.qui) / .25, '15 € A TESTA!', '#ffd23a', '#e0232c', 170, -.12); },
  s1(t, { T, C }) { restaurant(t); const up = t > T.tut - .1; crew(t, { arm: k => up ? [70, 120, 'fist'] : [12, 20, 'open'], hold: k => up ? wal : null });
    wolf(220, 1700, .74, { t, sit: 1, armR: [12, 20, 'open'], face: { grin: 1 }, tilt: 4 }); table2(t, 1); if (t > T.por - .1) sparkles(t, T.por, 700, 1150, 360, 140, 6, .6, 3); },
  s2(t, { T }) { const home = t > T.tor - .1; if (!home) { restaurant(t); figure('gray', 540, 1700, .82, { t, sit: 1, armR: t > T.cont - .2 ? [80, 20, 'open'] : [12, 20, 'open'], armL: [12, 20, 'open'] }); table2(t, 1);
      if (t > T.cont - .2) { const a = ease(clamp((t - T.cont + .2) / .4)); X.save(); X.translate(lerp(560, 760, a), lerp(1250, 1440, a)); X.rotate(-.2); note10(.9); X.restore(); X.save(); X.translate(lerp(600, 800, a), lerp(1230, 1420, a)); X.rotate(.1); note10(.9); X.restore(); } }
    else { X.fillStyle = '#0d1030'; X.fillRect(-900, -900, 2900, 3600); X.fillStyle = '#fff'; for (let k = 0; k < 40; k++) { X.globalAlpha = .3 + .7 * Math.abs(Math.sin(t * 2 + k)); X.beginPath(); X.arc(h(k) * 1080, h(k + 7) * 1100, 3, 0, 7); X.fill(); } X.globalAlpha = 1;
      X.fillStyle = '#2b2b33'; X.fillRect(-900, 1800, 2900, 800); const w = ease(clamp((t - T.tor + .1) / 2)); figure('gray', lerp(800, 300, w), 1800, .9, { t, walk: t * 7, armR: [8, 6, 'open'], armL: [8, 6, 'open'], tilt: 6 });
      [-1, 1].forEach(d => { X.save(); X.translate(lerp(800, 300, w) + d * 72, 1260); X.rotate(d * .3); rr(-24, 0, 48, 64, 12, '#f4f4f4', 4); X.restore(); }); } },
  s5(t, { FT, T }) { restaurant(t); if (t < T.ami - .3) { crew(t, { arm: k => [12, 20, 'open'] }); wolf(220, 1760, .8, { t, armR: [80, 6, 'point'], face: { grin: 1 }, gest: .4 }); table2(t, 1);
      const a = clamp((t - T.pas + .1) / .3); if (a > 0) { X.save(); X.translate(700, 950); X.rotate(.06); X.scale(back(a, 2), back(a, 2)); rr(-250, -90, 500, 180, 30, '#ffffff', 7); X.fillStyle = '#6d4bff'; X.font = "40px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('CODICE AMICO', 0, -40); X.fillStyle = '#1d1d24'; X.font = "700 46px 'JB Mono'"; X.fillText('B26•••••OBC', 0, 30); X.restore(); } }
    else { friends(t, FT, 3, [[160, 1500], [540, 1550], [920, 1500]]); wolf(540, 1800, .9, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) }, hop: t > FT(2) ? .5 : 0 }); } },
  s6(t, { T }) { restaurant(t); const on = t > T.off - .2; crew(t, { arm: k => on ? [150, 20, 'fist'] : [40, 60, 'open'] });
    wolf(220, 1700, .74, { t, sit: 1, armR: on ? [150, 20, 'fist'] : [40, 60, 'open'], face: { grin: 1, shades: t > T.lup6 - .1 }, gest: .2 }); table2(t, 0);
    if (on) { rays(540, 1000, clamp((t - T.off + .2) / .3) * .55, t, '255,200,90'); sparkles(t, T.off - .2, 540, 1000, 400, 400, 14); coinRain2(t, T.off - .1, 10); } },
  over(t, i, { T, FT }) {
    if (i === 0 && t < T.con - .1) tag('PIZZA CON GLI AMICI', 540, 300, A(t, .1, .3), '#c8433a', 74);
    if (i === 1 && t > T.por - .15) tag('15 € A TESTA', 540, 300, A(t, T.por - .15, .3), '#2b2b33', 84);
    if (i === 2 && t > T.ver - .1) tag('AL VERDE · 0 €', 540, 300, A(t, T.ver - .1, .3), RED, 84);
    if (i === 3 && t > T.ban - .1 && t < T.ban + 1.2) tag('ESISTE UNA BANCA…', 540, 300, A(t, T.ban - .1, .3), '#6d4bff', 80);
    if (i === 5 && t < T.ami - .3 && t > T.tav - .2) tag('CODICE A TUTTO IL TAVOLO', 540, 300, A(t, T.tav - .2, .3), '#6d4bff', 70);
    if (i === 5 && t > FT(0)) tag('+50 € PER AMICO', 540, 300, A(t, FT(0), .3), GREEN, 84);
    if (i === 6 && t > T.off - .2) stamp('OFFRE IL LUPO', 540, 340, A(t, T.off - .2, .25), '#16a34a', -.06, 110); },
  end: (t, c) => dmEnd(t, c.t0),
  capY: (t, i) => i === 0 || i === 1 || i === 2 || i === 5 || i === 6 ? 1600 : null,
  ev(at, { T, FT }) { at(0, 'boom'); at(T.con - .05, 'pop'); at(T.qui - .05, 'boom'); at(T.tut - .1, 'pop'); at(T.por, 'pop'); at(T.cont - .2, 'cash'); at(T.tor - .1, 'step'); at(T.tor + .4, 'step'); at(T.ver - .1, 'fail');
    at(T.pas - .1, 'pop'); [0, 1, 2].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.off - .2, 'cash'); at(T.lup6 - .1, 'shine'); }
});
