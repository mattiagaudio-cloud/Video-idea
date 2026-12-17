// "Kimi Antonelli è stato blastato dall'opinione pubblica." — wolf 2D: a generic single-seater (no team or sponsor marks, closed helmet) flies past the
// grandstand; one mistake (top-down spin, tyre smoke, skid marks) and the screen floods with comments from "experts"… on the sofa.
// The normal one spends the evening typing and earns nothing; the smart one, instead of commenting, opens Buddy. "Lui risponde in pista."
import { clamp, lerp, back, X, A, tag, GREEN, RED } from './kit.js';
import { figure, ease, coinRain2, rr, phone } from './flat.js';
import { friends, stamp } from './shots.js';
import { sofa, moonWindow, clockTag } from './more.js';
import { run } from './tpl.js';
const INK = '#141418', SILV = '#c3c8cf', SILV2 = '#8e959f', TEAL = '#19c3b1';
const h1 = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
// ---------- track, side view ----------
function trackSide(t, v, shake = 0) { const off = t * v;
  const sky = X.createLinearGradient(0, 0, 0, 760); sky.addColorStop(0, '#5fb0f0'); sky.addColorStop(1, '#cfe8fb'); X.fillStyle = sky; X.fillRect(-300, -300, 1700, 1100);
  // grandstand (slow parallax): roof, tiers, crowd
  const go = (off * .15) % 520; for (let k = -1; k < 4; k++) { const x = k * 520 - go; X.fillStyle = '#5a6270'; X.fillRect(x, 470, 500, 30); X.fillStyle = '#d6d9de'; X.fillRect(x + 10, 500, 480, 320);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 22; c++) { const hh = h1(k * 991 + r * 31 + c); X.fillStyle = ['#e0533d', '#f4c518', '#2f6fed', '#ffffff', '#19c3b1', '#3a3a40'][Math.floor(hh * 6)]; X.beginPath(); X.arc(x + 26 + c * 21, 530 + r * 46 + Math.sin(t * 9 + c + r) * 3 * (hh > .7), 8, 0, 7); X.fill(); }
    X.strokeStyle = INK; X.lineWidth = 5; X.strokeRect(x + 10, 500, 480, 320); }
  // fence + plain boards
  const fo = (off * .6) % 240; for (let k = -1; k < 7; k++) { const x = k * 240 - fo; X.fillStyle = k % 2 ? '#1d3b8a' : '#f2f2f2'; X.fillRect(x, 830, 240, 90); }
  X.strokeStyle = INK; X.lineWidth = 5; X.strokeRect(-300, 830, 1700, 90); X.fillStyle = '#7cc26a'; X.fillRect(-300, 920, 1700, 180);
  // kerbs + asphalt
  const ko = off % 120; for (let k = -2; k < 13; k++) { X.fillStyle = k % 2 ? '#e0353d' : '#ffffff'; X.fillRect(k * 120 - ko, 1100, 120, 36); X.fillRect(k * 120 - ko, 1714, 120, 36); }
  X.fillStyle = '#3a3d44'; X.fillRect(-300, 1136, 1700, 578); X.fillStyle = 'rgba(255,255,255,.08)'; for (let k = 0; k < 40; k++) X.fillRect(((h1(k) * 1400 - off) % 1400 + 1400) % 1400 - 200, 1160 + h1(k + 9) * 520, 60, 4);
  X.fillStyle = '#7cc26a'; X.fillRect(-300, 1750, 1700, 400);
  // speed lines
  if (v > 600) { X.strokeStyle = 'rgba(255,255,255,.55)'; X.lineWidth = 6; for (let k = 0; k < 10; k++) { const y = 1200 + h1(k) * 480, x = ((h1(k + 3) * 1600 - off * 1.8) % 1600 + 1600) % 1600 - 300; X.beginPath(); X.moveTo(x, y); X.lineTo(x + 240, y); X.stroke(); } } }
function wheel(x, y, r, t) { X.beginPath(); X.arc(x, y, r, 0, 7); X.fillStyle = '#18181c'; X.fill(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke(); X.beginPath(); X.arc(x, y, r * .55, 0, 7); X.fillStyle = '#9aa1ab'; X.fill(); X.stroke();
  X.strokeStyle = '#4a4f58'; X.lineWidth = 5; for (let k = 0; k < 5; k++) { const a = t * 40 + k * 1.256; X.beginPath(); X.moveTo(x, y); X.lineTo(x + Math.cos(a) * r * .5, y + Math.sin(a) * r * .5); X.stroke(); } X.fillStyle = TEAL; X.fillRect(x - r * .9, y - 3, r * 1.8 * 0, 0); }
// single-seater, side view, facing right; origin at the ground under the middle
function carSide(x, y, s, t, o = {}) { X.save(); X.translate(x, y); X.scale(s, s); X.translate(0, Math.sin(t * 50) * 1.5);
  X.fillStyle = 'rgba(0,0,0,.3)'; X.beginPath(); X.ellipse(0, 0, 330, 18, 0, 0, 7); X.fill();
  // rear wing
  X.beginPath(); X.moveTo(-300, -95); X.lineTo(-300, -200); X.lineTo(-250, -200); X.lineTo(-240, -95); X.closePath(); X.fillStyle = '#22252b'; X.fill(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke();
  rr(-330, -225, 110, 34, 6, SILV); X.fillStyle = TEAL; X.fillRect(-326, -205, 102, 8);
  // floor + body
  X.beginPath(); X.moveTo(-280, -40); X.lineTo(330, -40); X.lineTo(330, -26); X.lineTo(-280, -26); X.closePath(); X.fillStyle = '#22252b'; X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-270, -40); X.lineTo(-270, -120); X.bezierCurveTo(-180, -150, -90, -175, -40, -168); X.lineTo(10, -132); X.lineTo(120, -112); X.bezierCurveTo(220, -98, 300, -76, 345, -52); X.lineTo(345, -40); X.closePath();
  const g = X.createLinearGradient(0, -170, 0, -40); g.addColorStop(0, '#e6e9ed'); g.addColorStop(1, SILV2); X.fillStyle = g; X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-262, -70); X.lineTo(340, -54); X.lineTo(340, -46); X.lineTo(-262, -62); X.closePath(); X.fillStyle = TEAL; X.fill();
  // sidepod + intake
  X.beginPath(); X.moveTo(-150, -50); X.lineTo(-150, -108); X.lineTo(-40, -118); X.lineTo(-10, -60); X.closePath(); X.fillStyle = '#d4d8de'; X.fill(); X.stroke();
  // number on the engine cover
  X.fillStyle = INK; X.font = "48px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('12', -175, -118);
  // cockpit, halo, helmet (visor down)
  X.beginPath(); X.arc(20, -150, 40, Math.PI, 0); X.fillStyle = '#f4f4f6'; X.fill(); X.stroke(); X.fillStyle = '#ffd23a'; X.beginPath(); X.arc(20, -150, 40, Math.PI * 1.05, Math.PI * 1.4); X.lineTo(20, -150); X.fill();
  X.beginPath(); X.moveTo(-2, -158); X.lineTo(58, -160); X.lineTo(56, -140); X.lineTo(4, -138); X.closePath(); X.fillStyle = '#1b2030'; X.fill(); X.stroke();
  X.strokeStyle = '#2a2d33'; X.lineWidth = 12; X.lineCap = 'round'; X.beginPath(); X.moveTo(-40, -165); X.quadraticCurveTo(20, -215, 95, -128); X.stroke(); X.lineCap = 'butt';
  // front wing
  rr(260, -36, 140, 22, 6, '#22252b'); X.fillStyle = TEAL; X.fillRect(262, -32, 136, 6); rr(360, -64, 18, 50, 4, '#22252b');
  wheel(-215, -70, 72, t * (o.spin === undefined ? 1 : o.spin)); wheel(245, -62, 64, t * (o.spin === undefined ? 1 : o.spin));
  X.restore(); }
// ---------- top-down ----------
function trackTop(t, off) { X.fillStyle = '#7cc26a'; X.fillRect(-400, -400, 1900, 2800); X.fillStyle = '#3a3d44'; X.fillRect(140, -400, 800, 2800);
  const ko = off % 100; for (let k = -6; k < 26; k++) { X.fillStyle = k % 2 ? '#e0353d' : '#ffffff'; X.fillRect(110, k * 100 + ko, 30, 100); X.fillRect(940, k * 100 + ko, 30, 100); }
  X.fillStyle = 'rgba(255,255,255,.6)'; for (let k = -6; k < 26; k++) X.fillRect(536, k * 160 + (off % 160), 8, 80); }
function carTop(x, y, s, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.lineWidth = 6; X.strokeStyle = INK;
  [[-95, -150], [95, -150], [-100, 150], [100, 150]].forEach(([wx, wy], k) => rr(wx - 28, wy - 48, 56, k > 1 ? 104 : 96, 12, '#18181c'));
  rr(-140, -270, 280, 40, 8, '#22252b'); X.fillStyle = TEAL; X.fillRect(-136, -262, 272, 8);
  rr(-130, 250, 260, 50, 8, '#22252b');
  X.beginPath(); X.moveTo(0, -300); X.bezierCurveTo(30, -260, 40, -120, 50, -40); X.lineTo(85, -10); X.lineTo(85, 120); X.lineTo(40, 250); X.lineTo(-40, 250); X.lineTo(-85, 120); X.lineTo(-85, -10); X.lineTo(-50, -40); X.bezierCurveTo(-40, -120, -30, -260, 0, -300); X.closePath();
  X.fillStyle = SILV; X.fill(); X.stroke(); X.fillStyle = TEAL; X.fillRect(-6, -280, 12, 520);
  X.beginPath(); X.arc(0, -30, 30, 0, 7); X.fillStyle = '#f4f4f6'; X.fill(); X.stroke(); X.fillStyle = '#ffd23a'; X.beginPath(); X.arc(0, -30, 30, -2.4, -.7); X.lineTo(0, -30); X.fill();
  X.strokeStyle = '#2a2d33'; X.lineWidth = 12; X.beginPath(); X.arc(0, -30, 48, Math.PI * 1.15, Math.PI * 1.85); X.stroke(); X.beginPath(); X.moveTo(0, -78); X.lineTo(0, -110); X.stroke();
  X.restore(); }
function smoke(t, pts) { pts.forEach(([x, y, t0], k) => { const u = t - t0; if (u < 0 || u > 1.6) return; X.save(); X.globalAlpha = .55 * (1 - u / 1.6); X.fillStyle = '#e8e8ec'; X.beginPath(); X.arc(x + Math.sin(k) * u * 60, y - u * 40, 40 + u * 90, 0, 7); X.fill(); X.restore(); }); }
// ---------- social comments ----------
const COM = [['@marco_f1', 'Mi è caduto un mito'], ['@giuly.99', 'Pensa a guidare'], ['@ilprofessore', 'Ma che c\'entra?'], ['@pitwall_tifoso', 'Bravo Kimi!'], ['@luca_gp', 'Unfollow'], ['@sara.box', 'Lasciatelo stare'],
  ['@divano_racing', 'Delusione totale'], ['@ingegnere_da_bar', 'Io lo sapevo'], ['@zio_ferruccio', 'Ai miei tempi…'], ['@tifo_ultras', 'Vergogna!'], ['@expert2000', 'Ha fatto bene'], ['@nonno_gino', 'Che polemica inutile']];
function card(x, y, s, rot, k, a) { if (a <= 0) return; const q = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s * q, s * q); const [u, m] = COM[k % COM.length];
  X.fillStyle = 'rgba(0,0,0,.2)'; X.beginPath(); X.roundRect(-246, -56, 500, 124, 24); X.fill(); X.fillStyle = '#ffffff'; X.strokeStyle = INK; X.lineWidth = 5; X.beginPath(); X.roundRect(-250, -64, 500, 124, 24); X.fill(); X.stroke();
  X.fillStyle = ['#e0533d', '#2f6fed', '#f4c518', '#19c3b1', '#9b7cf0'][k % 5]; X.beginPath(); X.arc(-190, -4, 36, 0, 7); X.fill(); X.textAlign = 'left'; X.textBaseline = 'middle';
  X.fillStyle = '#7a7f8a'; X.font = "26px 'Lilita One'"; X.fillText(u, -136, -30); X.fillStyle = INK; X.font = "38px 'Lilita One'"; X.fillText(m, -136, 16);
  X.fillStyle = '#e0353d'; X.font = "30px 'Lilita One'"; X.textAlign = 'right'; X.fillText('👎', 236, -30); X.restore(); }
function flood(t, t0, n, rate = .16, y0 = 260, yh = 1100) { for (let k = 0; k < n; k++) { const tk = t0 + k * rate; if (t < tk) break; card(140 + h1(k * 3) * 800, y0 + h1(k * 7 + 1) * yh, .9 + h1(k) * .25, (h1(k + 5) - .5) * .25, k, (t - tk) / .25); } }
function counterBadge(t, t0, a) { if (a <= 0) return; const n = Math.floor(Math.min(1, (t - t0) / 2.2) ** 2 * 12483); const q = back(clamp(a), 2); X.save(); X.translate(540, 1650); X.scale(q, q); rr(-280, -60, 560, 120, 60, '#e0353d');
  X.fillStyle = '#fff'; X.font = "64px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(n.toLocaleString('it-IT') + ' commenti', 0, 4); X.restore(); }
// ---------- the video message (faceless pilot with cap + trophy, no team marks) ----------
function cup(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); X.lineWidth = 5; X.strokeStyle = INK; X.fillStyle = '#f2c230';
  X.beginPath(); X.moveTo(-60, -120); X.lineTo(60, -120); X.bezierCurveTo(60, -40, 30, -10, 12, 0); X.lineTo(12, 40); X.lineTo(-12, 40); X.lineTo(-12, 0); X.bezierCurveTo(-30, -10, -60, -40, -60, -120); X.closePath(); X.fill(); X.stroke();
  X.beginPath(); X.arc(-62, -90, 22, 1.2, 4.9); X.stroke(); X.beginPath(); X.arc(62, -90, 22, -1.8, 1.9); X.stroke(); rr(-40, 40, 80, 24, 4, '#3a2a1a', 4); rr(-55, 64, 110, 26, 4, '#3a2a1a', 4);
  X.fillStyle = 'rgba(255,255,255,.5)'; X.fillRect(-40, -110, 12, 70); X.restore(); }
function pilotBust(x, y, s, t, wave) { X.save(); X.translate(x, y); X.scale(s, s); X.lineWidth = 6; X.strokeStyle = INK;
  X.beginPath(); X.moveTo(-230, 300); X.bezierCurveTo(-230, 120, -140, 60, 0, 60); X.bezierCurveTo(140, 60, 230, 120, 230, 300); X.closePath(); X.fillStyle = '#e9ecf0'; X.fill(); X.stroke();
  X.fillStyle = TEAL; X.fillRect(-12, 70, 24, 230); X.fillStyle = '#2a2d33'; X.beginPath(); X.moveTo(-50, 62); X.lineTo(0, 120); X.lineTo(50, 62); X.closePath(); X.fill();
  X.beginPath(); X.ellipse(0, -40, 95, 115, 0, 0, 7); X.fillStyle = '#9a9ca2'; X.fill(); X.stroke();
  X.beginPath(); X.ellipse(0, -110, 102, 60, 0, Math.PI, 0); X.fillStyle = '#f4f4f6'; X.fill(); X.stroke(); X.beginPath(); X.ellipse(70, -112, 80, 18, -.1, 0, 7); X.fillStyle = TEAL; X.fill(); X.stroke();
  const a = wave ? Math.sin(t * 9) * .35 : 0; X.save(); X.translate(-190, 140); X.rotate(-1.95 + a); X.lineCap = 'round'; X.strokeStyle = INK; X.lineWidth = 64; X.beginPath(); X.moveTo(0, 0); X.lineTo(200, 0); X.stroke(); X.strokeStyle = '#e9ecf0'; X.lineWidth = 50; X.stroke();
  X.beginPath(); X.arc(220, 0, 36, 0, 7); X.fillStyle = '#9a9ca2'; X.fill(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke(); X.restore(); X.restore(); }
function videoMsg(t, a, el) { if (a <= 0) return; const k = back(clamp(a), 1.6); X.save(); X.translate(540, 960); X.scale(k, k);
  rr(-360, -660, 720, 1320, 70, '#111114'); X.save(); X.beginPath(); X.roundRect(-336, -636, 672, 1272, 52); X.clip();
  const g = X.createLinearGradient(0, -636, 0, 636); g.addColorStop(0, '#1b2a55'); g.addColorStop(1, '#5a2a6a'); X.fillStyle = g; X.fillRect(-336, -636, 672, 1272);
  for (let k2 = 0; k2 < 14; k2++) { X.fillStyle = `rgba(255,${180 + h1(k2) * 70},120,.35)`; X.beginPath(); X.arc(-320 + h1(k2 * 3) * 640, -560 + h1(k2 * 5) * 500, 14 + h1(k2) * 30, 0, 7); X.fill(); }
  pilotBust(-60, 230, 1.15, t, true); cup(200, 330, 1.25);
  X.fillStyle = 'rgba(0,0,0,.45)'; X.fillRect(-336, -636, 672, 110); if (Math.floor(t * 2) % 2) { X.fillStyle = '#ff2a2a'; X.beginPath(); X.arc(-280, -580, 16, 0, 7); X.fill(); }
  X.fillStyle = '#fff'; X.font = "40px 'Lilita One'"; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText('VIDEOMESSAGGIO', -250, -578); X.textAlign = 'right'; X.font = "700 36px 'JB Mono'"; X.fillText('00:' + String(Math.min(32, Math.floor(el * 4))).padStart(2, '0'), 310, -578);
  X.restore(); X.restore(); }
// ---------- sofa experts ----------
const typing = (t, k) => ({ t: t + k, sit: 1, armR: [20 + Math.sin(t * 22 + k) * 6, -70, 'fist'], armL: [20 + Math.cos(t * 19 + k) * 6, -70, 'fist'], tilt: 8, hold: () => { rr(-34, -60, 68, 120, 12, '#18181c', 4); X.fillStyle = '#bcd2ff'; X.fillRect(-26, -50, 52, 96); } });
function room(night) { X.fillStyle = night ? '#2a2f45' : '#e9dcc8'; X.fillRect(-400, -400, 1900, 2800); X.fillStyle = night ? '#1d2133' : '#c9b79c'; X.fillRect(-400, 1700, 1900, 600); }
function tvF1(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s, s); rr(-230, -150, 460, 280, 16, '#111114'); X.save(); X.beginPath(); X.rect(-215, -135, 430, 250); X.clip(); X.fillStyle = '#3a3d44'; X.fillRect(-215, -135, 430, 250); X.fillStyle = '#7cc26a'; X.fillRect(-215, -135, 430, 60);
  carTop(-60 + Math.sin(t) * 20, 10, .22, 1.57 + Math.sin(t * 2) * .2); X.restore(); rr(-30, 130, 60, 40, 4, '#111114'); X.restore(); }
run({
  KEY: /^(Kimi|Antonelli|blastato|videomessaggio|Meloni|commenti|politica|divano|normale|litigare|niente|furba|commentare|Buddy|codice|amico|acquisto|dieci|carta|succede|cinquanta|litigano|campione|incassa|bonus|link)$/i,
  W: { kim: [0, /Kimi/], bla: [0, /blastato/], opi: [0, /opinione/], vid: [0, /videomessaggio/], sec: [1, /secondi/], mig: [1, /migliaia/], pol: [1, /politica/], div: [1, /divano/],
    ser: [2, /serata/], scr: [2, /litigare/], gua: [2, /guadagna/], nie: [2, /niente/], c50: [5, /Cinquanta/], scri: [5, /litigano/], ami: [5, /amico/], alt: [5, /altri/], ris: [6, /campione/], fur: [6, /furbo/], bon: [6, /incassa/] },
  setup(c) { const { T } = c; c.FT = k => T.ami - .1 + k * .32; },
  cams: {
    0: (t, { T }) => { const sh = t > T.bla - .05 && t < T.bla + .5 ? (1 - (t - T.bla) / .55) * 14 : 0; return [540 + Math.sin(t * 60) * sh, 960 + Math.cos(t * 53) * sh, lerp(1.1, 1.0, ease(clamp(t / 1.5)))]; },
    6: (t, { T }) => t < T.fur - .15 ? [540, 1100, lerp(1.0, 1.08, ease(clamp((t - T.ris + .3) / 1.5)))] : [540, 1000, 1.02] },
  s0(t) { X.fillStyle = '#1a1c24'; X.fillRect(-400, -400, 1900, 2800); videoMsg(t, A(t, 0, .35), t); },
  s1(t, { T }) {
    if (t < T.div - .15) { X.fillStyle = '#1a1c24'; X.fillRect(-400, -400, 1900, 2800); videoMsg(t, 1, t); if (t > T.mig - .1) { X.fillStyle = 'rgba(10,10,20,.45)'; X.fillRect(-400, -400, 1900, 2800); } }
    else { room(false); tvF1(540, 760, 1.1, t); sofa(540, 1800, 1.05, '#4a5a8a'); [[320, -1], [540, 0], [760, 1]].forEach(([x, k]) => figure('gray', x, 1720, .62, typing(t, k + 1))); }
  },
  s2(t, { T }) { room(true); moonWindow(850, 760, 1); sofa(470, 1800, .95, '#3a4560'); figure('gray', 470, 1720, .95, { ...typing(t, 0), face: t > T.gua ? { sad: 1 } : {} });
    clockTag(300, 640, 1, t < T.ser - .1 ? '21:00' : t < T.scr ? '23:40' : '02:17');
    if (t > T.scr - .2) for (let k = 0; k < 4; k++) { const u = ((t - T.scr + .2) * .9 + k * .25) % 1; X.save(); X.globalAlpha = 1 - u; X.translate(560 + k * 30, 900 - u * 380); X.scale(.6, .6); rr(-110, -44, 220, 88, 22, '#ffffff'); X.fillStyle = INK; X.font = "44px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('NO!!', 0, 3); X.restore(); } },
  s5(t, { FT, T }) { if (t < T.ami - .3) { room(false); sofa(260, 1800, .7, '#4a5a8a'); figure('gray', 260, 1750, .6, typing(t, 2)); rr(560, 1700, 520, 60, 10, '#8d939c');
      figure('wolf', 760, 1800, .9, { t, armR: [40, -80, 'fist'], armL: [8, 6, 'open'], face: { grin: 1 }, hold: () => { rr(-40, -150, 80, 150, 14, '#18181c', 5); X.fillStyle = '#e9fbef'; X.fillRect(-32, -140, 64, 130); X.fillStyle = '#15803d'; X.font = "28px 'Lilita One'"; X.textAlign = 'center'; X.fillText('+50', 0, -76); } });
      if (t > T.scri - .2) { X.save(); X.translate(260, 900); X.scale(.6, .6); rr(-110, -44, 220, 88, 22, '#ffffff'); X.fillStyle = INK; X.font = "44px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('bla bla', 0, 3); X.restore(); } }
    else { friends(t, FT, 3, [[160, 1500], [920, 1500], [540, 1380]]); figure('wolf', 540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) } }); } },
  s6(t, { T }) { if (t < T.fur - .15) { trackSide(t, 1900); carSide(540, 1560, 1.25, t); const fl = ((t * 3) % 1); X.save(); X.translate(720, 700); X.rotate(Math.sin(t * 8) * .2); X.fillStyle = '#3a3a40'; X.fillRect(-6, 0, 12, 260);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { X.fillStyle = (r + c) % 2 ? '#111' : '#fff'; X.fillRect(6 + c * 30, r * 30 + Math.sin(t * 10 + c) * 6 * fl, 30, 30); } X.restore(); }
    else { room(false); figure('wolf', 540, 1800, .95, { t, armR: [40, -80, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1, shades: t > T.bon - .1 } }); if (t > T.bon - .1) coinRain2(t, T.bon - .1, 14); } },
  over(t, i, { T, FT }) {
    if (i === 0 && t > T.bla - .05) stamp('BLASTATO', 540, 380, A(t, T.bla - .05, .25), '#e0353d', -.08, 130);
    if (i === 0 && t > T.opi) flood(t, T.opi, 4, .2, 640, 360);
    if (i === 1 && t > T.sec - .1 && t < T.mig - .1) tag('POCHI SECONDI', 540, 220, A(t, T.sec - .1, .25), '#2b2b33', 80);
    if (i === 1 && t > T.mig - .1 && t < T.div - .15) { flood(t, T.mig - .1, 18, .11); counterBadge(t, T.mig - .1, A(t, T.mig, .3)); }
    if (i === 1 && t > T.div - .15) tag('ESPERTI DAL DIVANO', 540, 330, A(t, T.div - .1, .3), '#2b2b33', 76);
    if (i === 2 && t > T.gua - .1) tag('GUADAGNO: 0,00 €', 540, 330, A(t, T.gua - .1, .3), RED, 76);
    if (i === 5 && t > T.c50 - .1 && t < T.ami - .3) tag('+50 €', 760, 330, A(t, T.c50 - .1, .3), GREEN, 90);
    if (i === 5 && t > FT(0)) { const n = [0, 1, 2].filter(k => t > FT(k)).length; tag('+' + (50 + n * 50) + ' €', 540, 300, A(t, FT(0), .3), GREEN, 90); }
    if (i === 6 && t < T.fur - .15 && t > T.ris - .1) { tag('CAMPIONE DEL MONDO', 540, 330, A(t, T.ris - .1, .3), '#2b2b33', 72); cup(900, 640, A(t, T.ris, .3) * .9); }
    if (i === 6 && t > T.bon - .1) stamp('INCASSATO', 540, 330, A(t, T.bon - .1, .25), '#16a34a', -.06, 110); },
  capY: (t, i, { T }) => i === 0 || (i === 6 && t < T.fur - .15) ? 1820 : i === 1 && t < T.div - .15 ? 1820 : i === 5 || i === 6 ? 1560 : null,
  ev(at, { T, FT }) { at(.05, 'zap'); at(T.bla - .05, 'thud'); at(T.opi, 'pop'); at(T.sec - .1, 'whoosh'); for (let k = 0; k < 10; k++) at(T.mig - .1 + k * .2, 'pop');
    at(T.div - .15, 'whoosh'); at(T.scr - .2, 'click'); at(T.gua - .1, 'thud'); at(T.c50, 'cash'); [0, 1, 2].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.ris - .1, 'zap'); at(T.fur - .15, 'whoosh'); at(T.bon - .1, 'cash'); }
});
