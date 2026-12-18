// "Modi legali per risparmiare che quasi nessuno sfrutta. Parte uno." — wolf picture-story ("immagini" mode): a cluttered warm
// office with a neon "1"; a bank handing out a 50 € note; the normal one on the sofa thinks it's a scam and scrolls; the furba
// sequence (bulb, Buddy, card, bonus); the wolf shares his code with friends; corkboard "un acquisto che fai già / un codice da condividere" → code.
import { clamp, lerp, back, X, A, tag, GREEN, RED } from './kit.js';
import { figure, ease, rr, INK, phone } from './flat.js';
import { friends, stamp, invite } from './shots.js';
import { run } from './tpl2.js';
import { wolf, burst, sparkles, rays, sweat } from './fx.js';
const h = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function office(t, lamp = 1) { X.fillStyle = '#4a3326'; X.fillRect(-800, -800, 2700, 3400); X.fillStyle = '#5a3f2e'; for (let x = -800; x < 1900; x += 120) X.fillRect(x, -800, 8, 2500);
  // shelves with books and boxes
  for (let r = 0; r < 2; r++) { const y = 260 + r * 300; rr(-300, y, 560, 22, 4, '#2e1f16', 4); for (let k = 0; k < 9; k++) { const hh = 120 + h(k + r * 9) * 90, x = -280 + k * 58; rr(x, y - hh, 48, hh, 6, ['#8a3b2e', '#2f5a6a', '#c9a24a', '#5a6a3a', '#7a4a6a'][Math.floor(h(k * 7 + r) * 5)], 4); } rr(170, y - 110, 80, 110, 6, '#b08a5a', 4); }
  // corkboard with notes and red strings
  rr(330, 120, 520, 400, 12, '#b98a55', 7); const P = [[380, 160], [520, 200], [680, 150], [420, 340], [600, 330], [760, 380], [700, 260]];
  X.strokeStyle = '#d02828'; X.lineWidth = 4; X.beginPath(); P.forEach(([x, y], k) => k ? X.lineTo(x + 40, y + 30) : X.moveTo(x + 40, y + 30)); X.stroke();
  P.forEach(([x, y], k) => { X.save(); X.translate(x + 40, y + 30); X.rotate((h(k) - .5) * .3); rr(-45, -35, 90, 75, 4, k % 3 ? '#f3dc5c' : '#f4f1e6', 3); X.strokeStyle = 'rgba(60,40,20,.5)'; X.lineWidth = 3; for (let j = 0; j < 3; j++) { X.beginPath(); X.moveTo(-32, -14 + j * 14); X.lineTo(20 - h(k + j) * 20, -14 + j * 14); X.stroke(); } X.fillStyle = '#d02828'; X.beginPath(); X.arc(0, -28, 7, 0, 7); X.fill(); X.restore(); });
  // desk, lamp, laptop, papers
  X.fillStyle = '#2a1a12'; X.fillRect(-800, 1800, 2700, 900); rr(520, 1380, 620, 40, 8, '#6b4428', 6); X.fillStyle = '#4a2e1a'; X.fillRect(560, 1420, 30, 400); X.fillRect(1060, 1420, 30, 400);
  rr(880, 1230, 200, 150, 10, '#2b2f38', 5); X.fillStyle = '#9fe3ff'; X.fillRect(894, 1244, 172, 110); rr(860, 1372, 240, 16, 6, '#3a3f4a', 4);
  X.fillStyle = '#eee8d8'; for (let k = 0; k < 3; k++) { X.save(); X.translate(640 + k * 40, 1372); X.rotate(-.1 + k * .08); X.fillRect(-60, -6, 120, 8); X.restore(); }
  X.strokeStyle = INK; X.lineWidth = 12; X.beginPath(); X.moveTo(660, 1380); X.lineTo(700, 1180); X.lineTo(780, 1130); X.stroke(); rr(740, 1090, 110, 60, 20, '#2f6a4a', 5);
  if (lamp) { const g = X.createRadialGradient(800, 1300, 20, 800, 1350, 700); g.addColorStop(0, 'rgba(255,220,140,.55)'); g.addColorStop(1, 'rgba(255,220,140,0)'); X.fillStyle = g; X.fillRect(-800, -800, 2700, 3400); } }
function neon(x, y, s, txt, a = 1, col = '#ffe04a') { if (a <= 0) return; X.save(); X.translate(x, y); X.scale(s, s); X.globalAlpha = clamp(a); X.font = "520px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle';
  X.shadowColor = col; X.shadowBlur = 60; X.lineWidth = 26; X.strokeStyle = col; X.strokeText(txt, 0, 0); X.shadowBlur = 20; X.lineWidth = 10; X.strokeStyle = '#fffbe0'; X.strokeText(txt, 0, 0); X.restore(); }
function note50(s = 1, rot = 0) { X.save(); X.rotate(rot); X.scale(s, s); rr(-150, -75, 300, 150, 10, '#e8913a', 6); X.fillStyle = '#f6c48a'; X.fillRect(-134, -60, 268, 120); X.fillStyle = '#b85a14'; X.font = "92px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('50', -50, 6); X.font = "34px 'Lilita One'"; X.fillText('EURO', 70, 6); X.beginPath(); X.arc(85, -30, 18, 0, 7); X.fill(); X.restore(); }
function bank(t) { const g = X.createLinearGradient(0, -400, 0, 1800); g.addColorStop(0, '#2b3557'); g.addColorStop(1, '#c98a5a'); X.fillStyle = g; X.fillRect(-800, -800, 2700, 3400);
  rr(60, 560, 960, 1260, 0, '#e8dcc4', 7); X.fillStyle = '#d6c7aa'; X.beginPath(); X.moveTo(20, 580); X.lineTo(540, 300); X.lineTo(1060, 580); X.closePath(); X.fill(); X.lineWidth = 7; X.strokeStyle = INK; X.stroke();
  X.fillStyle = '#5a4a36'; X.font = "90px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('BANCA', 540, 480);
  for (let k = 0; k < 5; k++) { rr(130 + k * 190, 660, 70, 1000, 8, '#f4ecda', 5); } rr(420, 1300, 240, 520, 14, '#3a2a1e', 6); X.fillStyle = '#7a7060'; X.fillRect(-800, 1800, 2700, 900);
  X.fillStyle = 'rgba(255,240,200,.9)'; for (let k = 0; k < 30; k++) { X.beginPath(); X.arc(h(k) * 1080, h(k + 50) * 300, 2 + h(k + 9) * 3, 0, 7); X.fill(); } }
function sofaRoom(t) { X.fillStyle = '#2c3350'; X.fillRect(-800, -800, 2700, 3400); X.fillStyle = '#232a44'; for (let x = -800; x < 1900; x += 140) X.fillRect(x, -800, 60, 2600);
  rr(640, 260, 360, 460, 10, '#1b2238', 7); X.fillStyle = '#e8e4c8'; X.beginPath(); X.arc(860, 400, 60, 0, 7); X.fill(); X.fillStyle = '#1b2238'; X.beginPath(); X.arc(835, 385, 56, 0, 7); X.fill();
  X.fillStyle = '#1a1e30'; X.fillRect(-800, 1800, 2700, 900); rr(60, 1320, 960, 300, 60, '#8a3b3b', 7); rr(20, 1420, 1040, 260, 50, '#a24646', 7); rr(20, 1680, 60, 120, 10, '#3a1e1e', 5); rr(1000, 1680, 60, 120, 10, '#3a1e1e', 5);
  const g = X.createRadialGradient(560, 1100, 40, 560, 1100, 600); g.addColorStop(0, 'rgba(150,200,255,.35)'); g.addColorStop(1, 'rgba(150,200,255,0)'); X.fillStyle = g; X.fillRect(-800, -800, 2700, 3400); }
function thought(x, y, s, a, txt) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(k * s, k * s); X.fillStyle = '#fff'; X.strokeStyle = INK; X.lineWidth = 7;
  [[-120, 170, 22], [-80, 120, 34]].forEach(([a1, b1, r]) => { X.beginPath(); X.arc(a1, b1, r, 0, 7); X.fill(); X.stroke(); }); X.beginPath(); X.ellipse(0, 0, 240, 110, 0, 0, 7); X.fill(); X.stroke();
  X.fillStyle = '#d02828'; X.font = "92px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(txt, 0, 4); X.restore(); }
function check(x, y, a) { if (a <= 0) return; X.save(); X.translate(x, y); X.strokeStyle = '#16a34a'; X.lineWidth = 18; X.lineCap = 'round'; X.lineJoin = 'round'; X.beginPath(); X.moveTo(-40, 0); X.lineTo(lerp(-40, -10, clamp(a * 2)), lerp(0, 30, clamp(a * 2))); if (a > .5) X.lineTo(lerp(-10, 50, (a - .5) * 2), lerp(30, -50, (a - .5) * 2)); X.stroke(); X.restore(); }
function sticky(x, y, rot, txt, col = '#f3dc5c', cross = 0) { X.save(); X.translate(x, y); X.rotate(rot); rr(-210, -90, 420, 180, 6, col, 5); X.fillStyle = '#2a2233'; X.font = "46px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; const [a, b] = txt.split('|'); X.fillText(a, 0, b ? -24 : 0); if (b) X.fillText(b, 0, 30);
  if (cross > 0) { X.strokeStyle = '#d02828'; X.lineWidth = 14; X.lineCap = 'round'; X.beginPath(); X.moveTo(-180, 50); X.lineTo(lerp(-180, 180, cross), lerp(50, -50, cross)); X.stroke(); } X.restore(); }
run({
  KEY: /^(legali|risparmiare|nessuno|sfrutta|uno|banca|bonus|benvenuto|cinquanta|pochi|normale|fregatura|furba|Buddy|codice|amico|acquisto|dieci|carta|succede|bonus|condivide|comunque|condividere|link)$/i,
  W: { mod: [0, /Modi/], sol: [0, /risparmiare/], sfr: [0, /sfrutta/], par: [0, /Parte/], ban: [1, /banca/], cin1: [1, /cinquanta/], ven: [1, /pochi/], tru: [2, /fregatura/], sco: [2, /scorre/],
    con: [5, /condivide/], ami: [5, /amico/], niv: [6, /comunque/], nii: [6, /condividere/], sol6: [6, /codice/] },
  row1: 'Acquisto', setup(c) { const { T } = c; c.FT = k => T.ami - .05 + k * .45; },
  cams: { 0: (t, { T }) => t < T.par - .1 ? [540, 1000, 1.0] : [620, 860, 1.12], 1: () => [540, 1000, 1], 2: () => [540, 1050, 1], 5: (t, { T }) => t < T.ami - .3 ? [540, 1000, 1] : [540, 1080, .8], 6: () => [540, 1000, 1] },
  s0(t, { T }) { office(t); neon(810, 700, 1, '1', ease(clamp((t - T.par + .1) / .15)));
    if (t < T.par - .1) { X.save(); X.translate(780, 640); X.rotate(-.05); rr(-190, -150, 380, 300, 10, '#f4f1e6', 6); X.fillStyle = '#1d1d24'; X.font = "54px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('MODI', 0, -90); X.fillText('LEGALI', 0, -20); X.fillStyle = GREEN; X.fillText('€ € €', 0, 60); X.restore(); }
    wolf(300, 1800, .95, { t, armR: t > T.sol - .1 ? [80, 6, 'point'] : [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1 }, tilt: -3, gest: .3 }); },
  s1(t, { T }) { bank(t); const up = ease(clamp((t - T.cin1 + .2) / .4)); X.save(); X.translate(540, lerp(1500, 1000, up)); note50(lerp(.4, 1.5, up), Math.sin(t * 3) * .05); X.restore(); if (up > 0) sparkles(t, T.cin1, 540, 1000, 300, 180, 10, 1, 3);
    wolf(220, 1880, .78, { t, armR: [60, 40, 'open'], face: t > T.cin1 ? { wide: 1, grin: 1 } : {}, tilt: 4 });
    if (t > T.ven - .1) burst(820, 1500, (t - T.ven + .1) / .25, 'IN POCHI!', '#fff', '#e0232c', 200, -.08); },
  s2(t, { T }) { sofaRoom(t); figure('gray', 540, 1720, .85, { t, sit: 1, armR: [62, -110, 'fist'], armL: [62, -110, 'fist'], tilt: 6, hold: () => { X.rotate(-1.4); X.scale(.32, .32); phone(0, 0, 1, (w, hh) => { X.fillStyle = '#e9edf2'; X.fillRect(0, 0, w, hh); X.fillStyle = '#f4c518'; X.fillRect(0, 0, w, 160); }); } });
    thought(720, 520, 1, (t - T.tru + .15) / .3, 'FREGATURA?'); },
  s5(t, { T, FT }) { office(t); if (t < T.ami - .3) { phone(760, 1000, .9, (w, hh) => invite(w, hh), .06); wolf(330, 1800, .95, { t, armR: [80, 6, 'point'], face: { grin: 1 }, gest: .3 }); sparkles(t, T.con, 760, 1000, 260, 380, 10, 1, 7); }
    else { friends(t, FT, 2, [[170, 1500], [910, 1500]]); wolf(540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) }, hop: t > FT(1) ? .5 : 0 }); } },
  s6(t, { T }) { office(t); sticky(640, 400, -.06, 'UN ACQUISTO|CHE FAI GIÀ', '#f3dc5c'); if (t > T.niv - .1) check(760, 440, ease(clamp((t - T.niv + .1) / .3))); if (t > T.nii - .6) { sticky(760, 660, .05, 'UN CODICE|DA CONDIVIDERE', '#f4f1e6'); check(880, 700, ease(clamp((t - T.nii + .1) / .3))); }
    if (t > T.nii) sparkles(t, T.nii, 760, 660, 260, 120, 8, 1, 5);
    wolf(300, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [150, 30, 'open'], face: { grin: 1, shades: t > T.nii - .1 }, lean: -3 }); },
  over(t, i, { T, FT }) {
    if (i === 0) { tag('MODI LEGALI PER RISPARMIARE', 540, 220, A(t, .1, .3), '#1d1d24', 62); if (t > T.par - .1) tag('PARTE 1', 540, 330, A(t, T.par - .1, .25), '#e0232c', 70); }
    if (i === 1 && t > T.cin1 - .1) tag('50 € DI BONUS', 540, 260, A(t, T.cin1 - .1, .3), GREEN, 86);
    if (i === 5 && t > FT(0)) tag('+50 € PER AMICO', 540, 300, A(t, FT(0), .3), GREEN, 84); },
  ev(at, { T, FT }) { at(.05, 'riser'); at(T.sol - .1, 'pop'); at(T.par - .1, 'neon'); at(T.par, 'boom'); at(T.ban - .1, 'whoosh'); at(T.cin1 - .2, 'cash'); at(T.cin1, 'shine'); at(T.ven - .1, 'stamp');
    at(T.tru - .15, 'pop'); at(T.sco, 'swish'); at(T.con - .1, 'notif'); [0, 1].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.niv - .1, 'pencil'); at(T.nii - .1, 'pencil'); at(T.nii, 'ding'); }
});
