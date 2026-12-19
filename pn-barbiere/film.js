// "Sabato c'è la festa... e hai i capelli in disordine." — wolf v2: party flyer + bathroom mirror, the wolf's fur is a mess
// (AIUTO!, shake); the barber shop sign vs a moth flying out of his pocket; the normal one buzzes his own hair with the clipper
// and gets a bald stripe (DISASTRO!); "La persona furba, invece" → Buddy, haircut paid by card on the POS, bonus; 50 € = the next
// cuts are paid (loyalty card stamps) + friends; same party, disco ball, everyone stares at him → "Vuoi il tutorial completo? Scrivimi."
import { clamp, lerp, back, X, A, tag, GREEN, RED, bubble } from './kit.js';
import { figure, ease, rr, INK, coinRain2 } from './flat.js';
import { friends, stamp } from './shots.js';
import { run } from './tpl2.js';
import { wolf, burst, flash, sparkles, sweat, rays, dmEnd } from './fx.js';
const h = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function bathroom(t) { X.fillStyle = '#bfe6e0'; X.fillRect(-900, -900, 2900, 3600); X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 5;
  for (let x = -900; x < 2000; x += 110) { X.beginPath(); X.moveTo(x, -900); X.lineTo(x, 2600); X.stroke(); } for (let y = -900; y < 2600; y += 110) { X.beginPath(); X.moveTo(-900, y); X.lineTo(2000, y); X.stroke(); }
  rr(140, 260, 800, 900, 30, '#e9f4f6', 8); rr(170, 290, 740, 840, 20, 'rgba(180,220,235,.9)', 4); X.fillStyle = 'rgba(255,255,255,.5)'; X.beginPath(); X.moveTo(260, 320); X.lineTo(400, 320); X.lineTo(230, 600); X.lineTo(200, 500); X.fill();
  for (let k = 0; k < 6; k++) { const x = 200 + k * 136, on = .7 + .3 * Math.sin(t * 4 + k); X.fillStyle = `rgba(255,240,180,${on})`; X.beginPath(); X.arc(x, 250, 26, 0, 7); X.fill(); X.lineWidth = 4; X.strokeStyle = INK; X.stroke(); }
  rr(-900, 1800, 2900, 800, 0, '#e4ecee', 6); }
function flyer(x, y, a, t) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.rotate(.08 + Math.sin(t * 3) * .02); X.scale(k, k); rr(-190, -250, 380, 500, 16, '#2a1650', 7);
  ['#ff3fb4', '#3fd0ff', '#ffd23a'].forEach((c, j) => { X.fillStyle = c; X.globalAlpha = .7; X.beginPath(); X.moveTo(0, -250); X.lineTo(-190 + j * 150 + Math.sin(t * 3 + j) * 40, 250); X.lineTo(-120 + j * 150 + Math.sin(t * 3 + j) * 40, 250); X.fill(); }); X.globalAlpha = 1;
  X.fillStyle = '#fff'; X.font = "92px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('FESTA', 0, -110); X.fillStyle = '#ffd23a'; X.font = "62px 'Anton'"; X.fillText('SABATO', 0, -10); X.fillStyle = '#fff'; X.font = "40px 'Lilita One'"; X.fillText('ore 23:00', 0, 70); X.restore(); }
// messy tufts on the wolf's head (between the ears) or a slick quiff
function wolfHair(x, y, s, t, mode) { X.save(); X.translate(x + 8 * s, y - 1236 * s); X.scale(s, s);
  if (mode === 'messy') for (let k = 0; k < 9; k++) { const an = -Math.PI / 2 + (k - 4) * .32 + Math.sin(t * 11 + k) * .14, L = 90 + h(k) * 70; X.save(); X.rotate(an + Math.PI / 2); X.beginPath(); X.moveTo(-22, 20); X.quadraticCurveTo(-10, -L * .6, 6 * Math.sin(k), -L); X.quadraticCurveTo(14, -L * .5, 22, 20); X.closePath(); X.fillStyle = k % 2 ? '#7d8796' : '#5e6878'; X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke(); X.restore(); }
  else { X.beginPath(); X.moveTo(-80, 30); X.bezierCurveTo(-90, -90, 60, -130, 120, -60); X.bezierCurveTo(70, -80, 10, -40, 60, 30); X.closePath(); X.fillStyle = '#4a5566'; X.fill(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke();
    X.strokeStyle = 'rgba(255,255,255,.55)'; X.lineWidth = 5; X.beginPath(); X.moveTo(-50, -20); X.quadraticCurveTo(10, -90, 90, -62); X.stroke(); } X.restore(); }
// grey person's hair: full, being buzzed (cut 0..1 along a stripe) or the final bald stripe
function grayHair(x, y, s, cut) { X.save(); X.translate(x, y - 1126 * s); X.scale(s, s); X.beginPath(); X.ellipse(0, -40, 92, 72, 0, Math.PI * 1.05, Math.PI * 1.95); X.lineTo(80, -20); X.quadraticCurveTo(0, -60, -80, -20); X.closePath();
  X.fillStyle = '#3b2a20'; X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke();
  if (cut > 0) { X.save(); X.beginPath(); X.ellipse(0, -18, 80, 100, 0, 0, 7); X.clip(); X.fillStyle = '#a7a9ae'; X.beginPath(); X.moveTo(-20, -130); X.lineTo(26, -130); X.lineTo(lerp(-10, 40, clamp(cut)), lerp(-130, 40, clamp(cut))); X.lineTo(lerp(-50, 0, clamp(cut)), lerp(-130, 40, clamp(cut))); X.closePath(); X.fill();
    if (cut >= 1) { X.beginPath(); X.ellipse(-48, -70, 30, 40, .4, 0, 7); X.fill(); X.beginPath(); X.ellipse(52, -86, 26, 30, -.3, 0, 7); X.fill(); X.fillStyle = 'rgba(255,255,255,.6)'; X.beginPath(); X.ellipse(4, -100, 10, 22, 0, 0, 7); X.fill(); } X.restore(); }
  X.restore(); }
function clipper(x, y, s, t) { X.save(); X.translate(x + Math.sin(t * 70) * 3, y); X.rotate(.5); X.scale(s, s); rr(-34, -120, 68, 200, 24, '#2a2a33', 5); rr(-40, -140, 80, 30, 6, '#c9ced6', 4); X.fillStyle = '#ff3b4b'; X.beginPath(); X.arc(0, -40, 9, 0, 7); X.fill(); X.restore(); }
function hairBits(t, t0, x, y, n = 18) { if (t < t0) return; for (let k = 0; k < n; k++) { const u = ((t - t0) * 1.2 + h(k)) % 1; X.save(); X.translate(x + (h(k + 2) - .5) * 220 + Math.sin(t * 5 + k) * 20, y + u * 700); X.rotate(t * 4 + k); X.fillStyle = '#3b2a20'; X.fillRect(-14, -3, 28, 6); X.restore(); } }
function barberPole(x, y, t) { rr(x - 50, y - 330, 100, 40, 14, '#c9ced6', 5); rr(x - 40, y - 290, 80, 400, 30, '#fff', 6); X.save(); X.beginPath(); X.roundRect(x - 40, y - 290, 80, 400, 30); X.clip();
  for (let k = -4; k < 10; k++) { const yy = y - 290 + k * 70 + (t * 160) % 140; X.fillStyle = k % 2 ? '#d02828' : '#2a5ad8'; X.beginPath(); X.moveTo(x - 40, yy); X.lineTo(x + 40, yy - 50); X.lineTo(x + 40, yy - 20); X.lineTo(x - 40, yy + 30); X.fill(); } X.restore(); rr(x - 50, y + 110, 100, 40, 14, '#c9ced6', 5); }
function shopFront(t) { X.fillStyle = '#f2e6d0'; X.fillRect(-900, -900, 2900, 3600); rr(-100, 300, 1280, 200, 0, '#1d1d24', 6); X.fillStyle = '#fff'; X.font = "120px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('BARBIERE', 540, 404);
  rr(60, 560, 600, 900, 10, '#9fc8de', 7); X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.moveTo(120, 600); X.lineTo(260, 600); X.lineTo(90, 900); X.fill(); barberPole(820, 900, t);
  X.fillStyle = '#9a9aa6'; X.fillRect(-900, 1800, 2900, 800); X.fillStyle = '#c2c2cc'; X.fillRect(-900, 1800, 2900, 30); }
function moth(x, y, t, a) { if (a <= 0) return; X.save(); X.globalAlpha = clamp(a); X.translate(x, y); X.scale(1.7, 1.7); const f = Math.abs(Math.sin(t * 22)); X.fillStyle = '#c9b89a'; X.strokeStyle = INK; X.lineWidth = 4;
  [-1, 1].forEach(d => { X.beginPath(); X.ellipse(d * 34, -6, 34, 24 * (.4 + .6 * f), d * .4, 0, 7); X.fill(); X.stroke(); }); X.fillStyle = '#6b5a44'; X.beginPath(); X.ellipse(0, 0, 10, 24, 0, 0, 7); X.fill(); X.stroke(); X.restore(); X.globalAlpha = 1; }
function loyalty(t, t0, n) { const a = clamp((t - t0) / .3); if (a <= 0) return; X.save(); X.translate(560, 980); X.rotate(-.04); X.scale(back(a, 2), back(a, 2)); rr(-380, -230, 760, 460, 30, '#fbfbf6', 7); rr(-380, -230, 760, 110, [30, 30, 0, 0], '#1d1d24', 7);
  X.fillStyle = '#fff'; X.font = "58px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('TESSERA BARBIERE', 0, -174);
  for (let k = 0; k < 5; k++) { const x = -280 + k * 140, on = t > t0 + .3 + k * .14; X.strokeStyle = '#b8b8c4'; X.lineWidth = 6; X.beginPath(); X.arc(x, 30, 52, 0, 7); X.stroke();
    if (on && k < n) { const j = back(clamp((t - t0 - .3 - k * .14) / .15), 2.4); X.save(); X.translate(x, 30); X.scale(j, j); X.fillStyle = '#16a34a'; X.beginPath(); X.arc(0, 0, 50, 0, 7); X.fill(); X.strokeStyle = '#fff'; X.lineWidth = 12; X.beginPath(); X.moveTo(-22, 2); X.lineTo(-6, 20); X.lineTo(24, -18); X.stroke(); X.restore(); } }
  X.fillStyle = '#55556a'; X.font = "38px 'Lilita One'"; X.fillText('Prossimi tagli: pagati', 0, 160); X.restore(); }
function party(t) { X.fillStyle = '#140a26'; X.fillRect(-900, -900, 2900, 3600); X.save(); X.globalCompositeOperation = 'lighter';
  ['255,60,200', '60,220,255', '255,210,60', '120,255,120'].forEach((c, k) => { const an = Math.PI / 2 + Math.sin(t * 1.3 + k * 1.6) * .7; X.fillStyle = `rgba(${c},.16)`; X.beginPath(); X.moveTo(540, 200); X.lineTo(540 + Math.cos(an - .12) * 2200, 200 + Math.sin(an - .12) * 2200); X.lineTo(540 + Math.cos(an + .12) * 2200, 200 + Math.sin(an + .12) * 2200); X.fill(); }); X.restore();
  X.strokeStyle = '#888'; X.lineWidth = 5; X.beginPath(); X.moveTo(540, -900); X.lineTo(540, 120); X.stroke(); X.fillStyle = '#c9ced6'; X.beginPath(); X.arc(540, 200, 90, 0, 7); X.fill(); X.save(); X.beginPath(); X.arc(540, 200, 90, 0, 7); X.clip();
  for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) { X.fillStyle = h(r * 9 + c + Math.floor(t * 6)) > .7 ? '#fff' : (r + c) % 2 ? '#9aa2ae' : '#d7dce4'; X.fillRect(450 + c * 20 + ((t * 30) % 20), 110 + r * 20, 18, 18); } X.restore();
  X.fillStyle = '#2a1a44'; X.fillRect(-900, 1800, 2900, 800); for (let k = 0; k < 12; k++) { X.fillStyle = ['#ff3fb4', '#3fd0ff', '#ffd23a'][k % 3]; X.globalAlpha = .25 + .25 * Math.sin(t * 6 + k); X.fillRect(-900 + k * 260, 1800, 240, 800); } X.globalAlpha = 1; }
run({
  KEY: /^(sabato|festa|festa\.\.\.|capelli|disordine|barbiere|costa|tasca|poco|normale|rasoio|disastro|furba|Buddy|codice|amico|taglio|dieci|carta|succede|cinquanta|bonus|tagli|pagati|guardano|lui|tutorial|scrivimi)$/i,
  A3: { acq: /paga/, die: /dieci/, cb: /carta/ },
  W: { sab: [0, /Sabato/], fes: [0, /festa/], cap: [0, /capelli/], dis: [0, /disordine/], bar: [1, /barbiere/], cos: [1, /costa/], tas: [1, /tasca/], poc: [1, /poco/], ras: [2, /rasoio/], tag2: [2, /taglia/], ris: [2, /Risultato/], dsa: [2, /disastro/],
    pro: [5, /prossimi/], pgt: [5, /pagati/], ami: [5, /amico/], ste: [6, /Stessa/], tut: [6, /tutti/], gua: [6, /guardano/], lui: [6, /lui/] },
  posLabel: 'TAGLIO', row1: 'Barbiere', dark56: 0,
  setup(c) { const { T } = c; c.FT = k => T.ami - .05 + k * .45; },
  shakes: ({ T }) => [[0, 12, .3], [T.dis - .05, 22, .45], [T.dsa - .05, 26, .5]],
  cams: {
    0: (t, { T }) => t < T.cap - .1 ? [560, 1100, lerp(1.25, 1.0, ease(clamp(t / .6)))] : [440, lerp(1000, 820, ease(clamp((t - T.cap + .1) / .35))), lerp(1.0, 1.45, ease(clamp((t - T.cap + .1) / .35)))],
    1: (t, { T, C }) => t < T.tas - .1 ? [620, 1000, lerp(1.0, 1.06, ease(clamp((t - C.c1) / 1)))] : [560, 1150, lerp(1.06, 1.3, ease(clamp((t - T.tas + .1) / .3)))],
    2: (t, { T, C }) => t < T.dsa - .15 ? [540, lerp(1000, 900, ease(clamp((t - C.c2) / 3))), lerp(1.0, 1.25, ease(clamp((t - C.c2) / 3)))] : [540, 800, lerp(1.25, 1.7, ease(clamp((t - T.dsa + .15) / .25)))],
    5: (t, { T }) => t < T.ami - .3 ? [540, 1050, lerp(1.0, 1.08, ease(clamp((t - T.pro) / 1.2)))] : [540, 1080, .8],
    6: (t, { T, C }) => t < T.gua - .2 ? [540, 1150, lerp(1.1, 1.0, ease(clamp((t - C.c6) / .8)))] : [540, 1000, lerp(1.0, 1.15, ease(clamp((t - T.gua + .2) / .5)))] },
  s0(t, { T }) { bathroom(t); const mess = t > T.cap - .1, help = t > T.dis - .05;
    flyer(820, 620, clamp((t - .05) / .3), t);
    wolf(400, 1850, .85, { t, armR: help ? [150, 30, 'open'] : [60, 120, 'open'], armL: help ? [140, 30, 'open'] : undefined, face: help ? { shock: 1, wide: 1 } : { wide: mess }, tilt: help ? -6 : 0 });
    wolfHair(400, 1850, .85, t, 'messy'); if (help) sweat(520, 830, t);
    if (t < .2) flash(1 - t / .2, '255,120,220'); if (help) burst(700, 520, (t - T.dis) / .25, 'AIUTO!', '#ffd23a', '#e0232c', 190, -.1); },
  s1(t, { T, C }) { shopFront(t); const pr = clamp((t - T.cos + .2) / .25);
    if (pr > 0) { X.save(); X.translate(290, 1020); X.rotate(-.06); X.scale(back(pr, 2), back(pr, 2)); rr(-200, -120, 400, 240, 20, '#fff', 7); X.fillStyle = '#1d1d24'; X.font = "54px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('TAGLIO', 0, -50); X.fillStyle = RED; X.font = "90px 'Anton'"; X.fillText('15 €', 0, 45); X.restore(); }
    wolf(560, 1850, .85, { t, armR: [20, 10, 'open'], armL: [20, 10, 'open'], face: { sad: 1 }, tilt: 6 }); wolfHair(560, 1850, .85, t, 'messy');
    if (t > T.tas - .1) { [-1, 1].forEach(d => { X.save(); X.translate(560 + d * 70, 1850 - 560); X.rotate(d * .3); rr(-24, 0, 48, 64, 12, '#f4f4f4', 4); X.restore(); });
      const u = clamp((t - T.tas) / 1.2); moth(560 + Math.sin(t * 6) * 90 + u * 100, 1290 - u * 560, t, clamp((t - T.tas) / .2)); } },
  s2(t, { T, C }) { bathroom(t); const buzzing = t > T.ras - .1 && t < T.ris, cut = clamp((t - T.tag2 + .1) / .9), done = t > T.ris - .05;
    figure('gray', 540, 1850, .85, { t, armR: buzzing ? [150, 70, 'fist'] : [8, 6, 'open'], armL: [8, 6, 'open'], tilt: done && t > T.dsa ? Math.sin(t * 12) * 4 : 0 }); grayHair(540, 1850, .85, done ? 1 : cut);
    if (buzzing) { clipper(lerp(640, 560, cut), lerp(820, 940, cut), .9, t); hairBits(t, T.tag2 - .1, 560, 880, 16); }
    if (t > T.dsa - .05) { burst(540, 560, (t - T.dsa + .05) / .25, 'DISASTRO!', '#ffd23a', '#e0232c', 210, -.1); sweat(660, 820, t); } },
  s5(t, { FT, T }) { X.fillStyle = '#f2e6d0'; X.fillRect(-900, -900, 2900, 3600); if (t < T.ami - .3) { loyalty(t, T.pro - .25, 5); wolf(240, 1900, .7, { t, armR: [80, 6, 'point'], face: { grin: 1 }, gest: .4 }); wolfHair(240, 1900, .7, t, 'slick');
      if (t > T.pgt - .1) { sparkles(t, T.pgt - .1, 560, 980, 380, 240, 12, 1, 4); rays(560, 980, clamp((t - T.pgt) / .3) * .4, t, '80,220,140'); } }
    else { friends(t, FT, 2, [[170, 1500], [910, 1500]]); wolf(540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) }, hop: t > FT(1) ? .5 : 0 }); wolfHair(540, 1800, .95, t, 'slick'); } },
  s6(t, { T }) { party(t); const look = t > T.gua - .2;
    [[130, 1900, .7], [950, 1900, .7], [300, 2000, .6], [800, 2000, .6]].forEach(([x, y, s], k) => { figure('gray', x, y, s, { t, armR: look && k < 2 ? [120, 30, 'open'] : [8, 6, 'open'], armL: [8, 6, 'open'], tilt: look ? (x < 540 ? 8 : -8) : Math.sin(t * 6 + k) * 6 });
      if (look) { X.save(); X.globalAlpha = clamp((t - T.gua + .2 - k * .08) / .2); X.fillStyle = '#ff3b6b'; X.font = "64px 'Lilita One'"; X.textAlign = 'center'; X.fillText(['WOW!', '😍', '!!', 'OH!'][k] === '😍' ? '♥' : ['WOW!', '♥', '!!', 'OH!'][k], x, y - s * 1340 - Math.sin(t * 5 + k) * 10); X.restore(); } });
    wolf(540, 1850, .9, { t, armR: look ? [42, -84, 'fist'] : [70, 120, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1, shades: 1 }, gest: .3 }); wolfHair(540, 1850, .9, t, 'slick');
    if (look) { rays(540, 1000, clamp((t - T.gua) / .3) * .5, t, '255,120,220'); sparkles(t, T.gua - .2, 540, 900, 320, 400, 14); coinRain2(t, T.lui - .1, 10); } },
  over(t, i, { T, FT }) {
    if (i === 1 && t > T.poc - .1) tag('IN TASCA: SPICCIOLI', 540, 300, A(t, T.poc - .1, .25), RED, 84);
    if (i === 2 && t > T.ras - .2 && t < T.dsa - .05) tag('FAI DA TE', 540, 300, A(t, T.ras - .2, .25), '#1d1d24', 84);
    if (i === 5 && t > FT(0)) tag('+50 € PER AMICO', 540, 300, A(t, FT(0), .3), GREEN, 84);
    if (i === 6 && t > T.gua - .2) stamp('TUTTI GUARDANO LUI', 540, 340, A(t, T.gua - .2, .25), '#16a34a', -.06, 84); },
  end: (t, c) => dmEnd(t, c.t0),
  capY: (t, i) => i <= 2 || i === 5 || i === 6 ? 1600 : null,
  ev(at, { T, FT }) { at(0, 'zap'); at(.05, 'pop'); at(T.cap - .1, 'boing'); at(T.dis - .05, 'crash'); at(T.dis, 'honk');
    at(T.bar - .1, 'ding'); at(T.cos - .2, 'pop'); at(T.tas - .1, 'swoosh'); at(T.tas + .1, 'giggle');
    at(T.ras - .1, 'zap'); for (let k = 0; k < 6; k++) at(T.ras + k * .25, 'buzz'); at(T.ris - .05, 'tick'); at(T.dsa - .1, 'riser'); at(T.dsa - .05, 'boom'); at(T.dsa + .1, 'fail');
    at(T.pro - .25, 'pop'); for (let k = 0; k < 5; k++) at(T.pro + .05 + k * .14, 'stamp'); at(T.pgt, 'ok'); [0, 1].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); });
    at(T.ste - .05, 'thump'); at(T.ste + .4, 'thump'); at(T.gua - .2, 'shine'); at(T.gua, 'cash'); at(T.lui, 'whistle'); }
});
