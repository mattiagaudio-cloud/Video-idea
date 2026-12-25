// "Esci dalla discoteca alle quattro... e stai morendo di fame!" (no bank name; ends with "Scrivimi") — wolf v2: neon disco at night with lasers and bass hits, the
// wolf stumbles out and his stomach growls (GRRR, shake); a lonely 10 € note; the normal one eats the kebab and walks home broke;
// "La persona furba, invece" bulb/sparkles, Buddy, card on the kebab-shop POS, bonus; 50 € = a taxi + friends; same kebab, same
// night, but he goes home by taxi → "Vuoi il tutorial completo? Scrivimi."
import { clamp, lerp, back, X, A, tag, GREEN, RED } from './kit.js';
import { figure, ease, rr, INK, walletShape, coinRain2 } from './flat.js';
import { friends, stamp, car } from './shots.js';
import { run } from './tpl2.js';
import { wolf, burst, flash, sparkles, sweat, rays, dmEnd } from './fx.js';
const h = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function neonText(s, x, y, px, col, a = 1, flick = 1) { X.save(); X.globalAlpha = clamp(a) * flick; X.font = `${px}px 'Anton'`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.shadowColor = col; X.shadowBlur = 40; X.lineWidth = px * .09; X.strokeStyle = col; X.strokeText(s, x, y); X.shadowBlur = 12; X.fillStyle = '#fff'; X.fillText(s, x, y); X.restore(); }
function doner(x, y, t) { X.save(); X.translate(x, y); X.fillStyle = '#7a3e1c'; X.beginPath(); X.moveTo(-60, -150); X.lineTo(60, -150); X.lineTo(40, 120); X.lineTo(-40, 120); X.closePath(); X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke();
  X.strokeStyle = '#c27a3e'; X.lineWidth = 7; for (let k = 0; k < 6; k++) { const yy = -130 + k * 44, o = ((t * 60 + k * 17) % 40) - 20; X.beginPath(); X.moveTo(-50 + o * .3, yy); X.lineTo(50 + o * .3, yy + 10); X.stroke(); } X.fillStyle = '#555'; X.fillRect(-6, -190, 12, 340); X.restore(); }
function kebabWrap(s = 1) { X.save(); X.scale(s, s); X.fillStyle = '#e9cf98'; X.beginPath(); X.moveTo(-70, -90); X.quadraticCurveTo(0, -130, 70, -90); X.lineTo(0, 110); X.closePath(); X.fill(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke();
  [['#3fa34d', -40, -92], ['#d63a2a', 0, -104], ['#8a4a22', 34, -94], ['#f4f0e0', -12, -86]].forEach(([c, dx, dy]) => { X.fillStyle = c; X.beginPath(); X.ellipse(dx, dy, 26, 16, 0, 0, 7); X.fill(); }); X.fillStyle = '#f7f2e8'; X.beginPath(); X.moveTo(-40, -10); X.lineTo(40, -10); X.lineTo(0, 110); X.closePath(); X.fill(); X.stroke(); X.restore(); }
function street(t, o = {}) { const g = X.createLinearGradient(0, -600, 0, 1900); g.addColorStop(0, '#0b0a24'); g.addColorStop(1, '#3a1c4e'); X.fillStyle = g; X.fillRect(-900, -900, 2900, 3600);
  X.fillStyle = '#fff'; for (let k = 0; k < 50; k++) { X.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * 2 + k)); X.beginPath(); X.arc(-800 + h(k) * 2700, -600 + h(k + 9) * 900, 2 + h(k + 3) * 2, 0, 7); X.fill(); } X.globalAlpha = 1;
  for (let k = 0; k < 7; k++) { const x = -900 + k * 420, hh = 900 + h(k + 2) * 600; rr(x, 1800 - hh, 380, hh, 0, '#1a1633', 0); for (let r = 0; r < 8; r++) for (let c = 0; c < 3; c++) if (h(k * 31 + r * 7 + c) > .55) { X.fillStyle = '#f6c65b'; X.globalAlpha = .75; X.fillRect(x + 40 + c * 110, 1800 - hh + 60 + r * 110, 60, 70); } X.globalAlpha = 1; }
  // disco
  rr(-200, 900, 700, 900, 0, '#241a3a', 6); const pulse = .6 + .4 * Math.abs(Math.sin(t * 7.4)); neonText('DISCO', 150, 1000, 130, '#ff3fb4', 1, o.disco === 0 ? .25 : pulse);
  X.fillStyle = `rgba(255,80,200,${.35 + .25 * pulse})`; X.fillRect(60, 1380, 220, 420); rr(60, 1380, 220, 420, 0, 'rgba(0,0,0,0)', 6);
  // kebab shop
  rr(560, 1020, 800, 780, 0, '#3b2a1e', 6); rr(600, 1240, 440, 360, 8, '#f3d58a', 6); doner(820, 1440, t); rr(600, 1560, 440, 40, 0, '#8a6a4a', 4);
  neonText('KEBAB', 820, 1120, 120, '#ffd23a', 1, .85 + .15 * Math.sin(t * 13));
  X.fillStyle = '#2b2b33'; X.fillRect(-900, 1800, 2900, 800); X.fillStyle = '#4a4a55'; X.fillRect(-900, 1800, 2900, 26);
  rr(1180, 700, 18, 1100, 4, '#3a3f4c', 4); const lg = X.createRadialGradient(1190, 720, 10, 1190, 900, 500); lg.addColorStop(0, 'rgba(255,220,150,.45)'); lg.addColorStop(1, 'rgba(255,220,150,0)'); X.fillStyle = lg; X.fillRect(700, 600, 1000, 1300); }
function lasers(t, a) { if (a <= 0) return; X.save(); X.globalCompositeOperation = 'lighter'; ['255,60,200', '60,220,255', '120,255,120'].forEach((c, k) => { for (let j = 0; j < 3; j++) { const an = -1.9 + Math.sin(t * (1.3 + k * .4) + j * 2 + k) * .7; X.strokeStyle = `rgba(${c},${.55 * a})`; X.lineWidth = 6; X.beginPath(); X.moveTo(170, 1400); X.lineTo(170 + Math.cos(an) * 2000, 1400 + Math.sin(an) * 2000); X.stroke(); } }); X.restore(); }
function notes(t, a) { if (a <= 0) return; X.fillStyle = `rgba(255,255,255,${.8 * a})`; X.font = "70px 'Lilita One'"; X.textAlign = 'center'; for (let k = 0; k < 5; k++) { const u = (t * .7 + k * .2) % 1; X.globalAlpha = a * (1 - u); X.fillText(k % 2 ? '♪' : '♫', 160 + Math.sin(u * 6 + k) * 90, 1360 - u * 500); } X.globalAlpha = 1; }
function taxi(x, y, s) { car(x, y, s, '#f2c230'); X.save(); X.translate(x, y); X.scale(s, s); rr(-90, -400, 180, 56, 12, '#1d1d24', 5); X.fillStyle = '#f2c230'; X.font = "40px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('TAXI', 0, -371);
  X.fillStyle = '#1d1d24'; for (let k = 0; k < 8; k++) X.fillRect(-320 + k * 80, -140 + (k % 2) * 20, 40, 20); X.restore(); }
function pockets(x, y, s) { [-1, 1].forEach(d => { X.save(); X.translate(x + d * 80 * s, y - 600 * s); X.rotate(d * .3); rr(-26 * s, 0, 52 * s, 70 * s, 12 * s, '#f4f4f4', 4); X.restore(); }); }
run({
  KEY: /^(quattro|discoteca|morendo|fame|tasca|dieci|normale|kebab|cinque|centesimi|lupo|banca|codice|amico|carta|succede|cinquanta|taxi|notte|scrivimi)$/i,
  A3: { acq: /paga/, die: /dieci/, cb: /carta/ },
  W: { qua: [0, /quattro/], dis: [0, /discoteca/], fam: [0, /fame/], lup: [0, /fame/], tas: [1, /tasca/], die1: [1, /dieci/], keb: [2, /kebab/], tor: [2, /rimane/], pie: [2, /cinque/], sen: [2, /centesimi/], ban: [3, /banca/],
    tax5: [5, /taxi/], ami: [5, /amico/], ste: [6, /Stesso/], not: [6, /notte/], tax6: [6, /taxi/] },
  posLabel: 'KEBAB', row1: 'Kebab', dark56: 1,
  setup(c) { const { T } = c; c.FT = k => T.ami - .05 + k * .45; },
  shakes: ({ T }) => [[0, 14, .3], [T.fam - .05, 26, .5], [T.sen - .05, 10]],
  cams: {
    0: (t, { T }) => t < T.dis - .1 ? [lerp(200, 300, ease(clamp(t / T.dis))), lerp(1050, 1150, ease(clamp(t / T.dis))), lerp(1.35, 1.15, ease(clamp(t / T.dis)))] : t < T.fam - .15 ? [480, 1250, 1.0] : [420, lerp(1250, 1180, ease(clamp((t - T.fam + .15) / .3))), lerp(1.0, 1.18, ease(clamp((t - T.fam + .15) / .3)))],
    1: (t, { C }) => [560, 1080, lerp(1.0, 1.1, ease(clamp((t - C.c1) / 2)))],
    2: (t, { T, C }) => t < T.tor - .1 ? [700, 1300, 1.05] : [lerp(500, 320, ease(clamp((t - T.tor) / 2.5))), 1250, .95],
    5: (t, { T }) => t < T.ami - .3 ? [620, 1300, lerp(.95, 1.08, ease(clamp((t - T.tax5 + .4) / 1)))] : [540, 1080, .8],
    6: (t, { C }) => [lerp(640, 560, ease(clamp((t - C.c6) / 3))), 1260, lerp(1.0, .9, ease(clamp((t - C.c6) / 3)))] },
  s0(t, { T }) { street(t); lasers(t, t < T.fam ? 1 : .4); notes(t, 1); const w = ease(clamp(t / Math.max(.8, T.dis))), hun = t > T.fam - .05;
    wolf(lerp(170, 380, w), 1800, .9, { t, walk: w < 1 ? t * 8 : undefined, armR: hun ? [20, 130, 'open'] : [60, 40, 'open'], armL: hun ? [25, 120, 'open'] : [8, 6, 'open'], face: hun ? { wide: 1, shock: t < T.fam + .5 } : { grin: 1 }, tilt: hun ? 8 : Math.sin(t * 4) * 4, lean: hun ? 6 : 0 });
    if (hun) { sweat(500, 790, t); burst(560, 1150, (t - T.fam + .05) / .22, 'GRRR!', '#ffd23a', '#e0232c', 200, -.15); flash(.35 * clamp(1 - (t - T.fam) / .25), '255,210,60'); }
    flash(.5 * clamp(1 - t / .2), '255,80,200'); },
  s1(t, { T, C }) { street(t, { disco: 0 }); X.fillStyle = 'rgba(10,8,30,.45)'; X.fillRect(-900, -900, 2900, 3600); wolf(250, 1900, 1.05, { t, armR: [40, 60, 'open'], face: { sad: 1 }, tilt: 8 }); sweat(380, 800, t);
    const a = clamp((t - C.c1) / .3), op = ease(clamp((t - T.tas + .1) / .35)), up = ease(clamp((t - T.die1 + .15) / .4)); X.save(); X.translate(660, 1150); X.scale(back(a, 1.8) * 1.7, back(a, 1.8) * 1.7); walletShape(op, up); X.restore();
    if (t > T.die1) sparkles(t, T.die1, 680, 980, 160, 90, 5, .8, 2); },
  s2(t, { T }) { street(t, { disco: 0 }); const walk = t > T.tor - .1, w = ease(clamp((t - T.tor + .1) / 2.2));
    figure('gray', lerp(560, 120, w), 1800, .9, { t, walk: walk ? t * 8 : undefined, armR: walk ? [8, 6, 'open'] : [70, 120, 'fist'], armL: [8, 6, 'open'], tilt: walk ? 4 : 0, hold: !walk && t > T.keb - .2 ? () => { X.rotate(-.4); X.translate(0, -40); kebabWrap(.7); } : null });
    if (t > T.sen - .1) pockets(lerp(560, 120, w), 1800, .9);
    if (walk) { X.save(); X.translate(220, 1300); rr(-14, 0, 28, 500, 4, '#3a3f4c', 4); rr(-150, -80, 300, 100, 12, '#2f8a4a', 6); X.fillStyle = '#fff'; X.font = "54px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('CASA 3 KM', 0, -28); X.restore(); } },
  s5(t, { FT, T }) { street(t, { disco: 0 }); if (t < T.ami - .3) { const tx = ease(clamp((t - T.tax5 + .5) / .6)); taxi(lerp(1500, 760, tx), 1800, .7); wolf(330, 1800, .9, { t, armR: [80, 6, 'point'], face: { grin: 1 }, gest: .4 }); if (tx >= 1) sparkles(t, T.tax5 + .1, 760, 1550, 300, 160, 10, 1, 4); }
    else { friends(t, FT, 2, [[170, 1500], [910, 1500]]); wolf(540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) }, hop: t > FT(1) ? .5 : 0 }); } },
  s6(t, { T }) { street(t); const tx = ease(clamp((t - T.tax6 + .7) / .6)); if (tx > 0) taxi(lerp(1700, 900, tx), 1800, .65);
    wolf(420, 1800, .9, { t, armR: [70, 120, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1, shades: t > T.not - .1 }, gest: .3, hold: () => { X.rotate(-.4); X.translate(0, -40); kebabWrap(.7); } });
    if (t > T.tax6 - .1) { rays(420, 900, clamp((t - T.tax6) / .3) * .6, t, '255,210,80'); sparkles(t, T.tax6, 420, 1200, 300, 500, 10); coinRain2(t, T.tax6 - .1, 10); } },
  over(t, i, { T, FT }) {
    if (i === 0) tag('ORE 4:00', 540, 260, A(t, .05, .25), '#1d1d24', 84);
    if (i === 1 && t > T.die1 - .15) tag('SOLO 10 €', 540, 300, A(t, T.die1 - .15, .3), '#2b2b33', 90);
    if (i === 2 && t > T.sen - .1) tag('IN TASCA: 0,05 €', 540, 300, A(t, T.sen - .1, .3), RED, 84);
    if (i === 3 && t > T.ban - .1 && t < T.ban + 1.2) tag('ESISTE UNA BANCA…', 540, 300, A(t, T.ban - .1, .3), '#6d4bff', 80);
    if (i === 5 && t < T.ami - .3 && t > T.tax5 - .2) tag('ALTRO CHE TAXI', 540, 300, A(t, T.tax5 - .2, .3), GREEN, 84);
    if (i === 5 && t > FT(0)) tag('+50 € PER AMICO', 540, 300, A(t, FT(0), .3), GREEN, 84);
    if (i === 6 && t > T.tax6 - .1) stamp('IN TAXI', 540, 340, A(t, T.tax6 - .1, .25), '#f2c230', -.06, 130); },
  end: (t, c) => dmEnd(t, c.t0),
  capY: (t, i) => i === 0 || i === 1 || i === 2 || i === 5 || i === 6 ? 1560 : null,
  ev(at, { T, FT }) { at(0, 'boom'); for (let k = 1; k * .45 < T.fam - .2; k++) at(k * .45, k % 2 ? 'thump' : 'timp'); at(T.dis - .1, 'zap'); at(T.fam - .05, 'gulp'); at(T.fam, 'boom'); at(T.lup, 'pop');
    at(T.tas - .1, 'pop'); at(T.die1 - .15, 'thud'); at(T.keb - .2, 'pop'); at(T.tor - .1, 'step'); at(T.tor + .3, 'step'); at(T.sen - .1, 'fail');
    at(T.tax5 - .5, 'engine'); at(T.tax5, 'horn'); [0, 1].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.not - .1, 'shine'); at(T.tax6 - .4, 'engine'); at(T.tax6, 'horn'); at(T.tax6 + .1, 'cash'); }
});
