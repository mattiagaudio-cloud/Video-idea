// "Hai finito i giga... e mancano ancora venti giorni al rinnovo." — wolf v2: bedroom at night, the phone's data bar drains to 0 GB
// (alarm, red glitch, shake); storie / mappe / vocali get crossed out one by one; the normal one wanders the city chasing locked Wi-Fi
// and begging for a hotspot; "La persona furba, invece" → Buddy, top-up paid by card on the POS, bonus; 50 € = data for months +
// friends; same empty data, but he is back online (notifications flood) → "Vuoi il tutorial completo? Scrivimi."
import { clamp, lerp, back, X, A, tag, GREEN, RED, bubble } from './kit.js';
import { figure, ease, rr, INK, phone, coinRain2 } from './flat.js';
import { friends, stamp } from './shots.js';
import { run } from './tpl2.js';
import { wolf, burst, flash, sparkles, sweat, rays, speedLines, dmEnd } from './fx.js';
const h = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function bedroom(t) { const g = X.createLinearGradient(0, -400, 0, 1900); g.addColorStop(0, '#1b1f3a'); g.addColorStop(1, '#2e2a52'); X.fillStyle = g; X.fillRect(-900, -900, 2900, 3600);
  rr(620, 300, 360, 440, 10, '#0c1030', 7); X.fillStyle = '#f4efd0'; X.beginPath(); X.arc(860, 420, 46, 0, 7); X.fill(); X.fillStyle = '#fff'; for (let k = 0; k < 10; k++) { X.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * 2 + k)); X.beginPath(); X.arc(650 + h(k) * 300, 330 + h(k + 4) * 380, 3, 0, 7); X.fill(); } X.globalAlpha = 1;
  X.fillStyle = '#f4f4f4'; X.fillRect(792, 300, 14, 440); X.fillRect(620, 512, 360, 14);
  rr(-200, 1500, 1500, 140, 30, '#4a3f8a', 7); rr(-200, 1380, 1500, 160, 40, '#e9e4f6', 7); rr(-200, 1640, 1500, 300, 0, '#3a2f6a', 7); rr(-120, 1300, 300, 140, 50, '#fff', 6); }
function city(t) { const g = X.createLinearGradient(0, -400, 0, 1900); g.addColorStop(0, '#8ccdf2'); g.addColorStop(1, '#d8eefa'); X.fillStyle = g; X.fillRect(-900, -900, 2900, 3600);
  for (let k = 0; k < 8; k++) { const x = -900 + k * 380, hh = 700 + h(k + 1) * 700; rr(x, 1800 - hh, 340, hh, 0, ['#e3b98a', '#d58f6a', '#f0d6a8', '#c97b5a'][k % 4], 6);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 3; c++) { const wy = 1800 - hh + 60 + r * 120; if (wy < 1700) rr(x + 40 + c * 100, wy, 60, 80, 6, '#5a7fa8', 4); } }
  X.fillStyle = '#9a9aa6'; X.fillRect(-900, 1800, 2900, 800); X.fillStyle = '#c2c2cc'; X.fillRect(-900, 1800, 2900, 30); }
function wifi(x, y, s, col = '#1d1d24', lock = 0, a = 1) { if (a <= 0) return; X.save(); X.translate(x, y); X.scale(s * back(clamp(a), 2), s * back(clamp(a), 2)); X.strokeStyle = col; X.lineCap = 'round'; X.lineWidth = 16;
  [90, 60, 30].forEach(r => { X.beginPath(); X.arc(0, 0, r, -Math.PI * .78, -Math.PI * .22); X.stroke(); }); X.fillStyle = col; X.beginPath(); X.arc(0, 0, 10, 0, 7); X.fill();
  if (lock) { rr(40, -30, 64, 52, 8, '#d02828', 5); X.strokeStyle = '#d02828'; X.lineWidth = 9; X.beginPath(); X.arc(72, -32, 18, Math.PI, 0); X.stroke(); } X.lineCap = 'butt'; X.restore(); }
function dataScreen(w, hh, t, v, total = 10, col) { const g = X.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, '#1d1d24'); g.addColorStop(1, '#2c2c3a'); X.fillStyle = g; X.fillRect(0, 0, w, hh);
  X.fillStyle = '#fff'; X.font = "30px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('Giga rimasti', w / 2, 90);
  const c = col || (v <= 0.01 ? '#ff3b4b' : v < 2 ? '#ffb02e' : '#2fd27a'); X.fillStyle = c; X.font = "700 92px 'JB Mono'"; X.fillText((v >= 10 ? Math.round(v) : v.toFixed(1)) + ' GB', w / 2, 230);
  rr(30, 320, w - 60, 46, 23, '#3c3c4c', 4); if (v > 0) rr(30, 320, Math.max(46, (w - 60) * clamp(v / total)), 46, 23, c, 4);
  for (let k = 0; k < 4; k++) { X.fillStyle = k < Math.ceil(clamp(v / total) * 4) ? '#fff' : '#55556a'; X.fillRect(w / 2 - 60 + k * 32, 460 - k * 22, 22, 30 + k * 22); } }
function noSignal(w, hh, t) { X.fillStyle = '#d02828'; X.fillRect(0, 0, w, hh); X.fillStyle = '#fff'; X.font = "120px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('0 GB', w / 2, 250);
  X.font = "34px 'Lilita One'"; X.fillText('Hai esaurito', w / 2, 380); X.fillText('i giga', w / 2, 425); X.strokeStyle = '#fff'; X.lineWidth = 12; X.beginPath(); X.arc(w / 2, 540, 40, t * 9, t * 9 + 4.4); X.stroke(); }
function glitch(t, a) { if (a <= 0) return; for (let k = 0; k < 7; k++) { const y = ((h(k + Math.floor(t * 20)) * 2000)) - 40; X.fillStyle = k % 2 ? `rgba(255,40,80,${.25 * a})` : `rgba(40,220,255,${.2 * a})`; X.fillRect(-900, y, 2900, 10 + h(k + 3) * 40); } }
function appTile(x, y, a, label, col, icon, cross) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(k, k); X.rotate((h(label.length) - .5) * .12);
  rr(-150, -150, 300, 300, 60, col, 8); X.strokeStyle = '#fff'; X.fillStyle = '#fff'; X.lineWidth = 16; X.textAlign = 'center'; X.textBaseline = 'middle';
  if (icon === 's') { X.beginPath(); X.arc(0, -5, 80, 0, 7); X.stroke(); X.beginPath(); X.arc(0, -5, 40, 0, 7); X.fill(); }
  else if (icon === 'm') { X.beginPath(); X.arc(0, -40, 58, Math.PI * .85, Math.PI * .15); X.lineTo(0, 90); X.closePath(); X.fill(); X.fillStyle = col; X.beginPath(); X.arc(0, -40, 24, 0, 7); X.fill(); }
  else { X.beginPath(); X.roundRect(-34, -100, 68, 120, 34); X.fill(); X.beginPath(); X.arc(0, -10, 62, .1, Math.PI - .1); X.stroke(); X.beginPath(); X.moveTo(0, 52); X.lineTo(0, 92); X.stroke(); }
  X.fillStyle = '#1d1d24'; X.font = "52px 'Anton'"; X.fillText(label, 0, 210);
  if (cross > 0) { const c = clamp(cross); X.strokeStyle = '#ff2b3b'; X.lineWidth = 34; X.lineCap = 'round'; X.beginPath(); X.moveTo(-150, -150); X.lineTo(lerp(-150, 150, c), lerp(-150, 150, c)); X.stroke();
    if (cross > 1) { const d = clamp(cross - 1); X.beginPath(); X.moveTo(150, -150); X.lineTo(lerp(150, -150, d), lerp(-150, 150, d)); X.stroke(); } X.lineCap = 'butt'; } X.restore(); }
function notifs(t, t0, n = 7) { for (let k = 0; k < n; k++) { const t1 = t0 + k * .18; if (t < t1) continue; const a = clamp((t - t1) / .25), x = 540 + (k % 2 ? 1 : -1) * (120 + h(k) * 200), y = 330 + k * 110;
  X.save(); X.translate(x, y); X.scale(back(a, 2.4), back(a, 2.4)); rr(-210, -50, 420, 100, 30, '#fff', 6); X.fillStyle = ['#ff3b6b', '#22b462', '#3a8ef6', '#f4c518'][k % 4]; X.beginPath(); X.arc(-150, 0, 32, 0, 7); X.fill();
  X.fillStyle = '#1d1d24'; X.font = "36px 'Lilita One'"; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText(['+12 like', 'Nuovo vocale', 'Ti hanno taggato', 'Chat: 9 messaggi', 'Nuova storia', '+48 like', 'Mappa aggiornata'][k % 7], -100, 2); X.restore(); } }
run({
  KEY: /^(giga|venti|giorni|rinnovo|storie|mappe|vocali|normale|città|Wi-Fi|hotspot|furba|Buddy|codice|amico|ricarica|dieci|carta|succede|cinquanta|bonus|mesi|online|tutorial|scrivimi)$/i,
  A3: { acq: /ricarica/, die: /dieci/, cb: /carta/ },
  W: { fin: [0, /finito/], gig: [0, /giga/], ven: [0, /venti/], rin: [0, /rinnovo/], sto: [1, /storie/], map: [1, /mappe/], voc: [1, /vocali/], gir: [2, /gira/], wif: [2, /Wi-Fi/], hot: [2, /hotspot/], tut: [2, /tutti/],
    gig5: [5, /giga/], mes: [5, /mesi/], ami: [5, /amico/], ste: [6, /Stessi/], lui: [6, /lui/], onl: [6, /online/] },
  posLabel: 'RICARICA', row1: 'Ricarica', dark56: 0,
  setup(c) { const { T } = c; c.FT = k => T.ami - .05 + k * .45; },
  shakes: ({ T }) => [[0, 12, .3], [T.gig - .05, 26, .5], [T.tut - .05, 12]],
  cams: {
    0: (t, { T }) => t < T.gig - .1 ? [560, 1000, lerp(1.5, 1.15, ease(clamp(t / (T.gig - .1))))] : [560, 1000, lerp(1.2, 1.0, ease(clamp((t - T.gig) / .5)))],
    1: (t, { C }) => [540, 960, lerp(1.0, 1.08, ease(clamp((t - C.c1) / 2)))],
    2: (t, { T, C }) => t < T.hot - .2 ? [lerp(360, 640, ease(clamp((t - C.c2) / 2.4))), 1150, 1.0] : [600, 1100, lerp(1.0, 1.15, ease(clamp((t - T.hot + .2) / .4)))],
    5: (t, { T }) => t < T.ami - .3 ? [540, 1000, lerp(1.0, 1.08, ease(clamp((t - T.gig5) / 1.5)))] : [540, 1080, .8],
    6: (t, { T, C }) => t < T.lui - .1 ? [540, 1100, lerp(1.1, 1.0, ease(clamp((t - C.c6) / 1)))] : [540, 1000, lerp(1.0, 1.1, ease(clamp((t - T.lui) / 1.5)))] },
  s0(t, { T }) { bedroom(t); const out = t > T.gig - .05, v = Math.max(0, lerp(4.8, 0, clamp((t - .1) / (T.gig - .15))));
    wolf(280, 1820, .85, { t, armR: out ? [150, 30, 'open'] : [70, 120, 'fist'], armL: out ? [140, 30, 'open'] : undefined, face: out ? { shock: 1, wide: 1 } : { wide: 1 }, tilt: out ? -6 : 4 }); if (out) sweat(390, 820, t);
    const a = ease(clamp((t - .05) / .3)); phone(lerp(720, 690, a), lerp(1400, 1000, a), lerp(.6, 1.05, a), (w, hh) => out ? noSignal(w, hh, t) : dataScreen(w, hh, t, v), out ? Math.sin(t * 40) * .02 : -.05);
    if (t < .2) flash(1 - t / .2, '120,160,255'); if (out) { glitch(t, clamp(1 - (t - T.gig) / .7)); flash(.5 * clamp(1 - (t - T.gig) / .3), '255,40,60'); burst(800, 540, (t - T.gig - .05) / .25, 'NO GIGA!', '#ffd23a', '#e0232c', 210, -.1); } },
  s1(t, { T }) { X.fillStyle = '#f4f1ea'; X.fillRect(-900, -900, 2900, 3600); X.fillStyle = 'rgba(0,0,0,.04)'; for (let k = -10; k < 30; k++) X.fillRect(-900, k * 120, 2900, 60);
    [[T.sto, 260, 720, 'STORIE', '#ff3b8b', 's'], [T.map, 820, 900, 'MAPPE', '#2fa35a', 'm'], [T.voc, 420, 1300, 'VOCALI', '#3a8ef6', 'v']].forEach(([t0, x, y, l, c, i]) => appTile(x, y, clamp((t - t0 + .15) / .2), l, c, i, (t - t0 - .05) / .12)); },
  s2(t, { T, C }) { city(t); const w = clamp((t - C.c2) / 2.4), beg = t > T.hot - .15;
    for (let k = 0; k < 3; k++) wifi(160 + k * 380, 620 + (k % 2) * 160, .9, '#1d1d24', 1, clamp((t - T.wif + .3 - k * .15) / .25));
    figure('gray', lerp(240, 660, ease(w)), 1800, .85, { t, walk: !beg ? t * 8 : undefined, armR: [150, 20, 'open'], armL: beg ? [60, 40, 'open'] : [8, 6, 'open'], tilt: beg ? -4 : 0, hold: () => { X.rotate(-2.4); X.scale(.22, .22); phone(0, 0, 1, (ww, hh) => { X.fillStyle = '#d02828'; X.fillRect(0, 0, ww, hh); }); } });
    if (beg) { figure('gray', 980, 1800, .8, { t, armR: [20, 10, 'open'], armL: [20, 10, 'open'], tilt: Math.sin(t * 14) * 10 }); bubble("MI DAI L'HOTSPOT?", 520, 760, A(t, T.hot - .15, .25), 560, 860, 50); if (t > T.tut - .05) bubble('NO!', 940, 820, A(t, T.tut - .05, .2), 960, 920, 64); } },
  s5(t, { FT, T }) { X.fillStyle = '#eaf7ef'; X.fillRect(-900, -900, 2900, 3600);
    if (t < T.ami - .3) { const v = lerp(0, 100, ease(clamp((t - T.gig5 + .1) / .7))); rays(540, 960, clamp((t - T.gig5) / .3) * .5, t, '80,220,140'); phone(560, 960, 1.15, (w, hh) => dataScreen(w, hh, t, v, 100), .04); wolf(170, 1880, .75, { t, armR: [80, 6, 'point'], face: { grin: 1 }, gest: .4 });
      if (t > T.mes - .1) sparkles(t, T.mes - .1, 560, 900, 300, 400, 12, 1, 4); }
    else { friends(t, FT, 2, [[170, 1500], [910, 1500]]); wolf(540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) }, hop: t > FT(1) ? .5 : 0 }); } },
  s6(t, { T }) { bedroom(t); const on = t > T.lui - .1;
    wolf(300, 1820, .85, { t, armR: [70, 120, 'fist'], armL: on ? [42, -84, 'fist'] : undefined, face: { grin: on, shades: on, wide: !on }, gest: on ? .3 : 0 });
    phone(720, 1050, .9, (w, hh) => on ? dataScreen(w, hh, t, 20, 20) : noSignal(w, hh, t), -.06);
    if (on) { rays(720, 1050, clamp((t - T.lui) / .3) * .5, t, '80,220,140'); wifi(720, 560, 1.3, '#2fd27a', 0, clamp((t - T.lui) / .3)); notifs(t, T.lui + .3, 5); coinRain2(t, T.onl - .1, 10); } },
  over(t, i, { T, FT }) {
    if (i === 0 && t > T.ven - .1) tag('RINNOVO TRA 20 GIORNI', 540, 250, A(t, T.ven - .1, .25), RED, 66);
    if (i === 2 && t > T.wif - .3 && t < T.hot - .15) tag('A CACCIA DI WI-FI', 540, 300, A(t, T.wif - .3, .3), '#1d1d24', 76);
    if (i === 5 && t < T.ami - .3 && t > T.mes - .15) tag('GIGA PER MESI', 540, 300, A(t, T.mes - .15, .3), GREEN, 84);
    if (i === 5 && t > FT(0)) tag('+50 € PER AMICO', 540, 300, A(t, FT(0), .3), GREEN, 84);
    if (i === 6 && t > T.onl - .1) stamp('DI NUOVO ONLINE', 540, 1500, A(t, T.onl - .1, .25), '#16a34a', -.06, 100); },
  end: (t, c) => dmEnd(t, c.t0),
  capY: (t, i) => i === 1 ? 1720 : i <= 2 || i === 5 || i === 6 ? 1640 : null,
  ev(at, { T, FT }) { at(0, 'zap'); at(.1, 'riser'); at(T.gig - .05, 'crash'); at(T.gig, 'buzz'); at(T.gig + .2, 'alert'); at(T.ven - .1, 'pop');
    [T.sto, T.map, T.voc].forEach(x => { at(x - .15, 'pop'); at(x, 'slash'); at(x + .05, 'buzz'); });
    at(T.wif - .3, 'tick'); at(T.wif - .15, 'tick'); at(T.wif, 'tick'); at(T.hot - .15, 'pop'); at(T.tut - .05, 'boing');
    at(T.gig5 - .1, 'riser'); at(T.mes - .1, 'shine'); [0, 1].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); });
    at(T.lui - .1, 'snap'); at(T.lui, 'shine'); for (let k = 0; k < 6; k++) at(T.lui + .3 + k * .18, 'notif'); at(T.onl - .1, 'stamp'); }
});
