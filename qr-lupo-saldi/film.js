// "Iniziano i saldi... e vedi le scarpe che volevi da mesi!" — wolf v2: shop window with SALDI banners, the sneakers on a lit
// pedestal; 60 € tag; the normal one buys them and eats plain pasta all month; the wolf: "esiste una banca" (never named), pays
// the shoes with the card, +50 € → shoes paid 10 €; friends +50 each; same sale, same shoes, but his wallet is still full → "Scrivimi".
import { clamp, lerp, back, X, A, tag, GREEN, RED } from './kit.js';
import { figure, ease, rr, INK, walletShape, coinRain2 } from './flat.js';
import { friends, stamp, car } from './shots.js';
import { run } from './tpl2.js';
import { wolf, burst, flash, sparkles, sweat, rays, dmEnd } from './fx.js';
const h = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function shoe(x, y, s, col = '#ff4d6d', rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.lineJoin = 'round';
  X.beginPath(); X.moveTo(-150, 0); X.lineTo(-150, -70); X.quadraticCurveTo(-140, -120, -90, -125); X.lineTo(-40, -120); X.quadraticCurveTo(0, -60, 60, -55); X.quadraticCurveTo(150, -45, 160, -5); X.lineTo(160, 0); X.closePath();
  X.fillStyle = col; X.fill(); X.lineWidth = 7; X.strokeStyle = INK; X.stroke(); rr(-160, -6, 330, 36, 16, '#f6f6f6', 7);
  X.strokeStyle = '#fff'; X.lineWidth = 6; for (let k = 0; k < 4; k++) { X.beginPath(); X.moveTo(-60 + k * 22, -100 + k * 12); X.lineTo(-30 + k * 22, -108 + k * 12); X.stroke(); }
  X.fillStyle = '#fff'; X.beginPath(); X.moveTo(-110, -40); X.quadraticCurveTo(-20, -90, 80, -30); X.quadraticCurveTo(-20, -60, -110, -20); X.fill(); X.restore(); }
function shop(t, dim = 0) { X.fillStyle = '#f3e9e2'; X.fillRect(-900, -900, 2900, 3600); X.fillStyle = '#e8d8cc'; for (let x = -900; x < 2000; x += 160) X.fillRect(x, -900, 6, 2700);
  X.fillStyle = '#d64545'; X.fillRect(-900, 200, 2900, 170); X.fillStyle = '#fff'; X.font = "120px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle';
  for (let k = -2; k < 5; k++) X.fillText('SALDI  -50%', ((k * 620 + t * 120) % 3100) - 700, 290);
  [[-100, 760], [1180, 760]].forEach(([x, y], k) => { rr(x - 160, y, 320, 40, 8, '#b98d65', 5); shoe(x, y - 4, .8, k ? '#3d8bff' : '#ffb020'); });
  rr(300, 1350, 480, 450, 16, '#ffffff', 7); rr(270, 1320, 540, 50, 12, '#ffffff', 7);
  const g = X.createRadialGradient(540, 1100, 20, 540, 1150, 520); g.addColorStop(0, 'rgba(255,240,180,.75)'); g.addColorStop(1, 'rgba(255,240,180,0)'); X.fillStyle = g; X.fillRect(0, 500, 1080, 1100);
  X.fillStyle = '#cdb8a8'; X.fillRect(-900, 1800, 2900, 800); X.fillStyle = '#b8a090'; X.fillRect(-900, 1800, 2900, 20);
  if (dim) { X.fillStyle = `rgba(20,14,30,${dim})`; X.fillRect(-900, -900, 2900, 3600); } }
function priceTag(x, y, s, txt, col = '#e0232c', rot = -.1) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.beginPath(); X.moveTo(-170, -80); X.lineTo(120, -80); X.lineTo(190, 0); X.lineTo(120, 80); X.lineTo(-170, 80); X.closePath();
  X.fillStyle = '#fff'; X.fill(); X.lineWidth = 8; X.strokeStyle = INK; X.stroke(); X.fillStyle = INK; X.beginPath(); X.arc(130, 0, 14, 0, 7); X.fill(); X.fillStyle = col; X.font = "110px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(txt, -20, 6); X.restore(); }
function bowl(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); X.strokeStyle = '#f2d16b'; X.lineWidth = 7; for (let k = 0; k < 9; k++) { X.beginPath(); X.arc(-60 + k * 15, -20, 40 + (k % 3) * 8, Math.PI * 1.1, Math.PI * 1.9); X.stroke(); }
  X.beginPath(); X.moveTo(-150, -20); X.lineTo(150, -20); X.quadraticCurveTo(140, 90, 0, 95); X.quadraticCurveTo(-140, 90, -150, -20); X.closePath(); X.fillStyle = '#f4f1e8'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#141418'; X.stroke(); X.restore(); }
function kitchen() { X.fillStyle = '#3b3f52'; X.fillRect(-900, -900, 2900, 3600); X.fillStyle = '#2e3142'; for (let y = 400; y < 1500; y += 90) for (let x = -900; x < 2000; x += 90) X.fillRect(x + (y / 90 % 2) * 45, y, 84, 84);
  rr(-900, 1450, 2900, 60, 0, '#8a6a4a', 6); X.fillStyle = '#6e5238'; X.fillRect(-900, 1510, 2900, 1200); }
function bagsFull(x, y, s) { [[-70, '#ff4d6d'], [60, '#3d8bff']].forEach(([dx, c], k) => { X.save(); X.translate(x + dx * s, y); X.scale(s, s); rr(-70, -170, 140, 170, 10, c, 6); X.strokeStyle = INK; X.lineWidth = 6; X.beginPath(); X.arc(0, -170, 36, Math.PI, 0); X.stroke(); X.fillStyle = '#fff'; X.font = "34px 'Anton'"; X.textAlign = 'center'; X.fillText('SALDI', 0, -80); X.restore(); }); }
run({
  KEY: /^(saldi|scarpe|mesi|sessanta|normale|compra|pasta|bianco|lupo|banca|codice|amico|carta|succede|cinquanta|dieci|portafoglio|pieno|scrivimi)$/i,
  A3: { acq: /paga/, die: /sessanta/, cb: /carta/ },
  W: { sal: [0, /saldi/], sca: [0, /scarpe/], mes: [0, /mesi/], pre: [1, /Prezzo/], ses: [1, /sessanta/], com: [2, /compra/], mese: [2, /mese/], pas: [2, /pasta/], ban: [3, /banca/],
    sc5: [5, /Scarpe/], pag5: [5, /pagate/], d5: [5, /dieci/], ami: [5, /amico/], ste: [6, /Stessi/], lup6: [6, /lupo/], pie: [6, /pieno/] },
  posLabel: 'SCARPE', row1: 'Scarpe', posTotal: '60,00 €', dark56: 0,
  setup(c) { const { T } = c; c.FT = k => T.ami - .05 + k * .45; },
  shakes: ({ T }) => [[0, 14, .3], [T.sca - .05, 18, .4], [T.ses - .05, 22, .5], [T.pas - .05, 10]],
  cams: {
    0: (t, { T }) => t < T.sca - .1 ? [540, lerp(1150, 1100, ease(clamp(t / T.sca))), lerp(.9, 1.0, ease(clamp(t / T.sca)))] : [560, lerp(1100, 1120, ease(clamp((t - T.sca) / .4))), lerp(1, 1.2, ease(clamp((t - T.sca + .1) / .35)))],
    1: (t, { C }) => [560, 1080, lerp(1.0, 1.1, ease(clamp((t - C.c1) / 2)))],
    2: (t, { T }) => [540, 1150, 1.0],
    5: (t, { T }) => t < T.ami - .3 ? [540, 1080, lerp(1.0, 1.08, ease(clamp((t - T.sc5) / 1.5)))] : [540, 1080, .8],
    6: (t, { C }) => [lerp(600, 540, ease(clamp((t - C.c6) / 3))), 1200, lerp(1.0, .9, ease(clamp((t - C.c6) / 3)))] },
  s0(t, { T }) { shop(t); const w = ease(clamp(t / 1.2)), wow = t > T.sca - .05; shoe(540, 1310, 1.25, '#ff4d6d', Math.sin(t * 2) * .03); if (wow) sparkles(t, T.sca, 540, 1230, 260, 120, 10, 1, 2);
    wolf(lerp(-150, 180, w), 1800, .9, { t, walk: w < 1 ? t * 8 : undefined, armR: wow ? [70, 120, 'open'] : [8, 6, 'open'], armL: wow ? [25, 120, 'open'] : [8, 6, 'open'], face: wow ? { wide: 1, shock: t < T.sca + .6 } : { grin: 1 }, tilt: wow ? -6 : 0 });
    if (wow) { burst(860, 760, (t - T.sca + .05) / .22, 'WOW!', '#ffd23a', '#e0232c', 170, .12); } flash(.5 * clamp(1 - t / .2), '255,80,80'); },
  s1(t, { T, C }) { shop(t, .15); shoe(540, 1310, 1.25, '#ff4d6d'); wolf(200, 1850, .95, { t, armR: [40, 60, 'open'], face: { sad: t > T.ses }, tilt: 6 }); if (t > T.ses) sweat(330, 760, t);
    const a = clamp((t - T.pre + .1) / .3); if (a > 0) { const k = back(a, 2); priceTag(720, 980, 1.2 * k, '60 €', '#e0232c', -.12 + Math.sin(t * 3) * .03); } },
  s2(t, { T }) { if (t < T.mese - .15) { shop(t); const w = ease(clamp((t - T.com + .2) / .6)); figure('gray', 540, 1800, .9, { t, armR: [70, 120, 'fist'], armL: [8, 6, 'open'], hold: () => { X.rotate(-.3); X.translate(0, -40); shoe(0, 0, .5, '#ff4d6d'); } }); if (w > 0) { X.save(); X.translate(820, 1000); X.scale(w, w); rr(-170, -90, 340, 180, 20, '#1d1d24', 6); X.fillStyle = '#ff6b6b'; X.font = "70px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('-60 €', 0, 4); X.restore(); } }
    else { kitchen(); figure('gray', 360, 1800, .9, { t, armR: [60, 100, 'fist'], tilt: 6 }); bowl(720, 1440, 1.1); sweat(470, 760, t); } },
  s5(t, { FT, T }) { shop(t); if (t < T.ami - .3) { shoe(540, 1310, 1.25, '#ff4d6d'); priceTag(760, 960, 1.1, '60 €', '#8a8a94', -.12); if (t > T.pag5 - .1) { const k = clamp((t - T.pag5 + .1) / .25); X.strokeStyle = '#e0232c'; X.lineWidth = 18; X.lineCap = 'round'; X.beginPath(); X.moveTo(620, 1000); X.lineTo(620 + 260 * k, 900); X.stroke(); }
      if (t > T.d5 - .1) priceTag(720, 690, back(clamp((t - T.d5 + .1) / .3), 2) * 1.15, '10 €', '#16a34a', .08); wolf(200, 1800, .9, { t, armR: [80, 6, 'point'], face: { grin: 1 }, gest: .4 }); if (t > T.d5) sparkles(t, T.d5, 720, 690, 220, 120, 8, 1, 4); }
    else { friends(t, FT, 2, [[170, 1500], [910, 1500]]); wolf(540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) }, hop: t > FT(1) ? .5 : 0 }); } },
  s6(t, { T }) { shop(t); const w = ease(clamp((t - T.ste + .2) / 2.4));
    wolf(lerp(160, 400, w), 1800, .9, { t, walk: w > 0 && w < 1 ? t * 8 : undefined, armR: [8, 6, 'open'], armL: [8, 6, 'open'], face: { grin: 1, shades: t > T.lup6 - .1 }, gest: .2 });
    bagsFull(lerp(160, 400, w) + 120, 1560, .9); X.save(); X.translate(lerp(160, 400, w) + 40, 1790); shoe(0, 0, .35, '#ff4d6d'); X.restore();
    if (t > T.pie - .3) { const k = back(clamp((t - T.pie + .3) / .35), 2); X.save(); X.translate(800, 1180); X.scale(1.2 * k, 1.2 * k); walletShape(1, 1); X.restore(); rays(800, 1180, clamp((t - T.pie) / .3) * .6, t, '255,210,80'); sparkles(t, T.pie, 800, 1180, 260, 200, 10); coinRain2(t, T.pie - .1, 10); } },
  over(t, i, { T, FT }) {
    if (i === 0 && t > T.sal - .1) tag('SALDI', 540, 260, A(t, T.sal - .1, .25), '#e0232c', 90);
    if (i === 1 && t > T.ses - .15) tag('60 €', 540, 300, A(t, T.ses - .15, .3), '#2b2b33', 90);
    if (i === 2 && t > T.pas - .2) tag('PASTA IN BIANCO · 30 GIORNI', 540, 300, A(t, T.pas - .2, .3), RED, 70);
    if (i === 3 && t > T.ban - .1 && t < T.ban + 1.2) tag('ESISTE UNA BANCA…', 540, 300, A(t, T.ban - .1, .3), '#6d4bff', 80);
    if (i === 5 && t < T.ami - .3 && t > T.d5 - .2) tag('SCARPE A 10 €', 540, 300, A(t, T.d5 - .2, .3), GREEN, 84);
    if (i === 5 && t > FT(0)) tag('+50 € PER AMICO', 540, 300, A(t, FT(0), .3), GREEN, 84);
    if (i === 6 && t > T.pie - .2) stamp('PORTAFOGLIO PIENO', 540, 340, A(t, T.pie - .2, .25), '#16a34a', -.06, 96); },
  end: (t, c) => dmEnd(t, c.t0),
  capY: (t, i) => i === 0 || i === 1 || i === 2 || i === 5 || i === 6 ? 1560 : null,
  ev(at, { T, FT }) { at(0, 'boom'); at(T.sal - .1, 'zap'); at(T.sca - .05, 'boom'); at(T.sca, 'pop'); at(T.pre - .1, 'pop'); at(T.ses - .15, 'thud');
    at(T.com - .2, 'pop'); at(T.com, 'cash'); at(T.mese - .15, 'step'); at(T.pas - .1, 'fail');
    at(T.pag5 - .1, 'pop'); at(T.d5 - .1, 'cash'); [0, 1].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.ste - .1, 'step'); at(T.ste + .4, 'step'); at(T.lup6 - .1, 'shine'); at(T.pie - .2, 'cash'); }
});
