// "Lo sconosciuto fuori dal supermercato" — animated street scene: supermarket front, walking people, a stranger who offers 80 €.
import { clamp, lerp, seg, eo, back, hash, TAU } from '/core/lib.js';
import { chunks, captions } from './tkcap.js';
const W = 1080, H = 1920, CODE = 'B2601M2FCQ7OBC';
const cv = document.getElementById('c'); cv.width = innerWidth || W; cv.height = innerHeight || H;
const SC = cv.width / W, X = cv.getContext('2d');
const A = (t, t0, d = .3) => seg(t, t0, t0 + d);
const wt = (l, re, k = 0) => { const m = l.words.filter(w => re.test(w.w)); return (m[k] || m[0] || l.words[0]).t0; };
const OUT = '#2a2233', GREEN = '#22b462', RED = '#ee4b55', FEET = 1365;

// ———— drawing helpers ————
function fillO(fn, col, lw = 6) { X.beginPath(); fn(); X.fillStyle = col; X.fill(); if (lw) { X.strokeStyle = OUT; X.lineWidth = lw; X.lineJoin = 'round'; X.stroke(); } }
function limb(a, b, c, w, col) { X.lineCap = 'round'; X.lineJoin = 'round'; X.beginPath(); X.moveTo(...a); X.quadraticCurveTo(...b, ...c); X.strokeStyle = OUT; X.lineWidth = w + 10; X.stroke(); X.strokeStyle = col; X.lineWidth = w; X.stroke(); }
function rr(x, y, w, h, r, c) { X.fillStyle = c; X.beginPath(); X.roundRect(x, y, w, h, r); X.fill(); }
function txt(s, x, y, px, c, f = 'Lilita One') { X.font = `${px}px '${f}'`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = c; X.fillText(s, x, y); }

// ———— people ————
const TU = { skin: '#f2c29b', hair: '#4a2c1d', style: 'short', top: '#ffb534', top2: '#dc922a', pants: '#3d4f7c', pants2: '#2f3d63', shoes: '#ffffff', wear: 'hoodie' };
const STR = { skin: '#c98e64', hair: '#1e1612', style: 'cap', cap: '#e94f5c', top: '#3fb6a8', top2: '#2c9184', pants: '#2d2a3a', pants2: '#221f2d', shoes: '#f6f1e8', wear: 'jacket' };
const GIRL = { skin: '#f5cfae', hair: '#c2662d', style: 'long', top: '#9b7cf0', top2: '#7c5fd4', pants: '#3a3a4a', pants2: '#2c2c3a', shoes: '#ff8fb1', wear: 'hoodie' };
const CASH = { skin: '#e8b48c', hair: '#6b4a2a', style: 'curly', top: '#1f7a55', top2: '#176044', pants: '#333', pants2: '#222', shoes: '#333', wear: 'jacket' };
const FR = [{ skin: '#8d5b3e', hair: '#16110e', style: 'curly', top: '#ff6f91', top2: '#d9567a', pants: '#2d3550', pants2: '#232a40', shoes: '#fff', wear: 'hoodie' },
  { skin: '#f3d2b5', hair: '#e8c35a', style: 'long', top: '#4cc3ff', top2: '#2fa2dc', pants: '#3b3355', pants2: '#2d2742', shoes: '#fff', wear: 'jacket' },
  { skin: '#d9a47c', hair: '#2c1b12', style: 'short', top: '#8ad86b', top2: '#6cba4f', pants: '#45405a', pants2: '#353048', shoes: '#ffd23a', wear: 'hoodie' }];
const NPC = [{ skin: '#f0c7a4', hair: '#8a5a33', style: 'short', top: '#c9a0ff', top2: '#a880e0', pants: '#555b7a', pants2: '#444a66', shoes: '#333', wear: 'jacket' },
  { skin: '#a86f4c', hair: '#111', style: 'long', top: '#ffd23a', top2: '#e0b520', pants: '#4a4a5a', pants2: '#3a3a48', shoes: '#fff', wear: 'hoodie' },
  { skin: '#f4d4b8', hair: '#b9b4ad', style: 'short', top: '#9bb7d4', top2: '#7c99b8', pants: '#6a5a4a', pants2: '#594a3c', shoes: '#4a3424', wear: 'jacket' }];

// o: x, y (feet), s, dir (1 = faces right), walk (phase or undefined), hF / hB (hand positions, local), mood, talk, smile, jump, hold ('phone'|'card'|'bag'), lookCam
function person(o, t) {
  const P = o.pal, s = o.s || 1, d = o.dir || 1, sw = o.walk != null ? 1 : 0, ph = o.walk || 0;
  X.save(); X.translate(o.x, o.y); X.fillStyle = 'rgba(40,30,50,.22)'; X.beginPath(); X.ellipse(0, 4, 78 * s, 15 * s, 0, 0, TAU); X.fill();
  X.translate(0, -(o.jump || 0)); X.scale(s * d, s);
  const bob = sw ? -Math.abs(Math.cos(ph)) * 10 : Math.sin(t * 2.2 + o.x) * 2.5, hip = -200 + bob, shY = -348 + bob;
  const leg = (k, col) => { const q = ph + k * Math.PI, hx = k ? 12 : -12, fx = hx + Math.sin(q) * 58 * sw, lift = sw ? Math.max(0, Math.cos(q)) * 24 : 0;
    limb([hx, hip], [(hx + fx) / 2 + 16, (hip - 14 - lift) / 2], [fx, -16 - lift], 36, col); fillO(() => X.ellipse(fx + 14, -13 - lift, 31, 15, 0, 0, TAU), P.shoes, 5); };
  const arm = (k, col, hand) => { const sx = k ? 26 : -20, q = ph + (1 - k) * Math.PI, h = hand || [sx + Math.sin(q) * 46 * sw - 4, -192 + bob];
    limb([sx, shY], [(sx + h[0]) / 2 - 16, (shY + h[1]) / 2 + 12], h, 30, col); fillO(() => X.arc(h[0], h[1], 16, 0, TAU), P.skin, 5); return h; };
  const hx = 12, hy = -466 + bob;
  if (P.style === 'long') fillO(() => X.roundRect(hx - 78, hy - 30, 112, 170, 44), P.hair);
  leg(0, P.pants2); const hb = arm(0, P.top2, o.hB); if (o.hold === 'bag') { fillO(() => X.roundRect(hb[0] - 40, hb[1] + 8, 80, 90, 12), '#f3e2c4', 5); X.strokeStyle = OUT; X.lineWidth = 5; X.beginPath(); X.arc(hb[0], hb[1] + 10, 16, Math.PI, 0); X.stroke(); txt('🥖', hb[0] + 18, hb[1] + 4, 1, 'transparent'); }
  leg(1, P.pants);
  fillO(() => X.roundRect(-62, -392 + bob, 124, 210, [48, 48, 26, 26]), P.top);
  X.save(); X.beginPath(); X.roundRect(-62, -392 + bob, 124, 210, [48, 48, 26, 26]); X.clip(); X.fillStyle = 'rgba(0,0,0,.13)'; X.fillRect(-62, -392 + bob, 40, 210); X.fillStyle = 'rgba(255,255,255,.14)'; X.fillRect(24, -392 + bob, 14, 210); X.restore();
  X.strokeStyle = OUT; X.lineWidth = 5; X.lineCap = 'round';
  if (P.wear === 'hoodie') { X.beginPath(); X.roundRect(-34, -270 + bob, 84, 54, 16); X.stroke(); X.beginPath(); X.moveTo(18, -380 + bob); X.lineTo(14, -330 + bob); X.moveTo(42, -378 + bob); X.lineTo(44, -330 + bob); X.stroke(); }
  else { X.beginPath(); X.moveTo(24, -386 + bob); X.lineTo(20, -186 + bob); X.stroke(); X.fillStyle = P.top2; X.beginPath(); X.moveTo(-10, -392 + bob); X.lineTo(24, -350 + bob); X.lineTo(52, -390 + bob); X.fill(); }
  fillO(() => X.arc(hx, hy, 74, 0, TAU), P.skin); fillO(() => X.ellipse(hx - 24, hy + 8, 14, 19, 0, 0, TAU), P.skin, 5);
  X.fillStyle = 'rgba(0,0,0,.08)'; X.beginPath(); X.arc(hx, hy, 74, Math.PI * .55, Math.PI * 1.25); X.lineTo(hx, hy); X.fill();
  const H = P.hair;
  if (P.style === 'short' || P.style === 'long') fillO(() => { X.moveTo(hx - 76, hy + 14); X.quadraticCurveTo(hx - 86, hy - 84, hx + 2, hy - 84); X.quadraticCurveTo(hx + 72, hy - 86, hx + 78, hy - 26); X.quadraticCurveTo(hx + 44, hy - 52, hx + 18, hy - 40); X.quadraticCurveTo(hx - 20, hy - 46, hx - 36, hy + 10); X.closePath(); }, H);
  if (P.style === 'curly') { for (let i = 0; i < 9; i++) { const a = Math.PI * (.95 + i * .13); fillO(() => X.arc(hx + Math.cos(a) * 66, hy + Math.sin(a) * 66, 26, 0, TAU), H, 4); } }
  if (P.style === 'cap') { fillO(() => { X.moveTo(hx - 76, hy - 10); X.quadraticCurveTo(hx - 74, hy - 96, hx + 6, hy - 94); X.quadraticCurveTo(hx + 78, hy - 90, hx + 76, hy - 22); X.closePath(); }, P.cap); fillO(() => X.ellipse(hx + 92, hy - 24, 48, 11, -.06, 0, TAU), P.cap, 5); }
  // face
  const fx = o.lookCam ? hx + 4 : hx + 20, blink = Math.floor(t * 12 + o.x) % 53 < 2, md = o.mood || 'ok';
  for (const ex of [fx + 4, fx + 40]) { const ey = hy - 4;
    if (md === 'happy') { X.strokeStyle = OUT; X.lineWidth = 6; X.beginPath(); X.arc(ex, ey + 6, 12, Math.PI * 1.1, Math.PI * 1.9); X.stroke(); continue; }
    const ry = md === 'wide' ? 20 : 16; fillO(() => X.ellipse(ex, ey, 13, blink ? 2 : ry, 0, 0, TAU), '#fff', 4);
    if (!blink) { X.fillStyle = OUT; X.beginPath(); X.arc(ex + (o.lookCam ? 0 : 4), ey + 2, 7, 0, TAU); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(ex + (o.lookCam ? -2 : 2), ey - 2, 2.5, 0, TAU); X.fill(); }
    if (md === 'sus' && !blink) { X.fillStyle = P.skin; X.fillRect(ex - 16, ey - 22, 32, 18); X.strokeStyle = OUT; X.lineWidth = 5; X.beginPath(); X.moveTo(ex - 15, ey - 4); X.lineTo(ex + 15, ey - 4); X.stroke(); } }
  X.strokeStyle = OUT; X.lineWidth = 6; X.lineCap = 'round'; const br = md === 'sus' ? [[fx - 10, hy - 30], [fx + 16, hy - 26], [fx + 28, hy - 30], [fx + 54, hy - 38]] : md === 'wide' ? [[fx - 10, hy - 40], [fx + 16, hy - 44], [fx + 28, hy - 44], [fx + 54, hy - 40]] : [[fx - 10, hy - 34], [fx + 16, hy - 36], [fx + 28, hy - 36], [fx + 54, hy - 34]];
  X.beginPath(); X.moveTo(...br[0]); X.lineTo(...br[1]); X.moveTo(...br[2]); X.lineTo(...br[3]); X.stroke();
  X.fillStyle = 'rgba(255,110,120,.28)'; X.beginPath(); X.ellipse(fx - 6, hy + 22, 13, 8, 0, 0, TAU); X.ellipse(fx + 52, hy + 22, 13, 8, 0, 0, TAU); X.fill();
  const mx = fx + 22, my = hy + 38, tk = clamp(o.talk || 0);
  if (tk > .05 || md === 'wide') { const op = md === 'wide' ? .8 : tk; fillO(() => X.ellipse(mx, my, 16, 4 + op * 14, 0, 0, TAU), '#7a2433', 4); X.fillStyle = '#ff8a9a'; X.beginPath(); X.ellipse(mx, my + op * 8, 9, op * 5, 0, 0, TAU); X.fill(); }
  else { const sm = md === 'sus' ? -.4 : (o.smile ?? .7); X.strokeStyle = OUT; X.lineWidth = 6; X.beginPath(); X.moveTo(mx - 16, my - sm * 4); X.quadraticCurveTo(mx, my + sm * 14, mx + 16, my - sm * 4); X.stroke(); }
  const hf = arm(1, P.top, o.hF);
  if (o.hold === 'phone') { X.save(); X.translate(hf[0], hf[1] - 10); X.rotate(-.15); fillO(() => X.roundRect(-20, -38, 40, 70, 9), OUT, 0); rr(-15, -32, 30, 56, 5, '#ffd23a'); X.restore(); fillO(() => X.arc(hf[0], hf[1], 16, 0, TAU), P.skin, 5); }
  if (o.hold === 'card') { X.save(); X.translate(hf[0] + 6, hf[1] - 18); X.rotate(-.3); fillO(() => X.roundRect(-34, -22, 68, 44, 7), '#4a6cf7', 4); rr(-24, -10, 14, 11, 2, '#ffd23a'); X.restore(); fillO(() => X.arc(hf[0], hf[1], 16, 0, TAU), P.skin, 5); }
  X.restore();
}
function cart(x, y, s, d, full = true) { X.save(); X.translate(x, y); X.scale(s * d, s); X.fillStyle = 'rgba(40,30,50,.18)'; X.beginPath(); X.ellipse(120, 4, 130, 14, 0, 0, TAU); X.fill();
  if (full) { fillO(() => X.roundRect(150, -330, 34, 120, 10), '#3aa35a', 5); fillO(() => X.roundRect(170, -360, 24, 30, 6), '#3aa35a', 5); X.save(); X.translate(90, -300); X.rotate(-.5); fillO(() => X.roundRect(-20, -70, 40, 150, 20), '#e3a85b', 5); X.restore();
    fillO(() => X.roundRect(36, -300, 70, 80, 6), '#ff6b4a', 5); for (const [ax, ay] of [[130, -258], [170, -262], [150, -282]]) fillO(() => X.arc(ax, ay, 20, 0, TAU), '#e8353f', 4); }
  X.strokeStyle = '#8f98ab'; X.lineWidth = 6; X.lineCap = 'round'; X.lineJoin = 'round';
  X.beginPath(); X.moveTo(-6, -300); X.lineTo(20, -300); X.lineTo(40, -120); X.lineTo(210, -120); X.lineTo(236, -270); X.lineTo(20, -270); X.stroke();
  X.lineWidth = 3; for (let i = 1; i < 8; i++) { const u = i / 8; X.beginPath(); X.moveTo(lerp(20, 236, u), -270); X.lineTo(lerp(40, 210, u), -120); X.stroke(); } for (let j = 1; j < 4; j++) { const v = j / 4; X.beginPath(); X.moveTo(lerp(20, 40, v), lerp(-270, -120, v)); X.lineTo(lerp(236, 210, v), lerp(-270, -120, v)); X.stroke(); }
  X.lineWidth = 6; X.beginPath(); X.moveTo(40, -120); X.lineTo(50, -20); X.moveTo(210, -120); X.lineTo(200, -20); X.lineTo(50, -20); X.stroke(); fillO(() => X.roundRect(-16, -312, 30, 22, 8), '#e94f5c', 4);
  for (const wx of [56, 196]) fillO(() => X.arc(wx, -12, 13, 0, TAU), '#3a3a48', 4);
  X.restore(); }

// ———— the street in front of the supermarket ————
let BG; function street() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); const sky = g.createLinearGradient(0, 0, 0, 900); sky.addColorStop(0, '#7fcbff'); sky.addColorStop(1, '#ffe2bd'); g.fillStyle = sky; g.fillRect(0, 0, W, 900);
  g.fillStyle = '#b9c6e3'; for (let i = 0; i < 9; i++) { const x = i * 130 - 20, h = 140 + hash(i) * 160; g.fillRect(x, 470 - h, 110, h); g.fillStyle = '#d7e0f2'; for (let r = 0; r < h / 40 - 1; r++) for (let q = 0; q < 3; q++) g.fillRect(x + 14 + q * 32, 470 - h + 16 + r * 40, 18, 22); g.fillStyle = '#b9c6e3'; }
  g.fillStyle = '#f4ece0'; g.fillRect(0, 440, W, 820); g.fillStyle = '#e6dccb'; for (let y = 1190; y < 1260; y += 22) for (let x = (y / 22 % 2) * 30; x < W; x += 60) g.fillRect(x, y, 56, 18);
  g.fillStyle = '#1f6f50'; g.fillRect(0, 466, W, 130); g.fillStyle = '#ffffff'; g.font = "96px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SUPERMERCATO', 540, 536);
  for (let i = 0; i < 14; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#e94f5c'; g.beginPath(); g.moveTo(i * 80, 612); g.lineTo(i * 80 + 80, 612); g.lineTo(i * 80 + 80, 680); g.arc(i * 80 + 40, 680, 40, 0, Math.PI); g.fill(); }
  g.fillStyle = '#8bd3e6'; g.fillRect(380, 720, 660, 440); g.fillStyle = '#6cb9cf'; g.fillRect(380, 720, 660, 30);
  const prod = ['#ff6b4a', '#ffd23a', '#4cc3ff', '#8ad86b', '#ff8fb1', '#ffffff', '#9b7cf0'];
  for (let r = 0; r < 4; r++) { g.fillStyle = '#c4a27a'; g.fillRect(380, 830 + r * 95, 660, 12); for (let k = 0; k < 26; k++) { g.fillStyle = prod[Math.floor(hash(r * 31 + k) * 7)]; const h = 36 + hash(k + r) * 30; g.fillRect(392 + k * 25, 830 + r * 95 - h, 19, h); } }
  g.fillStyle = 'rgba(255,255,255,.35)'; for (const x of [440, 700, 900]) { g.beginPath(); g.moveTo(x, 720); g.lineTo(x + 70, 720); g.lineTo(x - 90, 1160); g.lineTo(x - 160, 1160); g.fill(); }
  g.strokeStyle = '#d8ccb8'; g.lineWidth = 16; g.strokeRect(380, 720, 660, 440); g.lineWidth = 10; g.beginPath(); g.moveTo(710, 720); g.lineTo(710, 1160); g.stroke();
  g.fillStyle = '#ffd23a'; g.save(); g.translate(890, 800); g.rotate(.06); g.fillRect(-90, -50, 180, 100); g.fillStyle = '#e94f5c'; g.font = "58px 'Lilita One'"; g.fillText('-30%', 0, 6); g.restore();
  g.fillStyle = '#cfc3ae'; g.fillRect(0, 1160, W, 30);
  g.fillStyle = '#c9ccd4'; g.fillRect(0, 1250, W, 200); g.strokeStyle = '#b8bcc6'; g.lineWidth = 3; for (let x = -200; x < W + 200; x += 120) { g.beginPath(); g.moveTo(x, 1250); g.lineTo(x - 60, 1450); g.stroke(); } g.beginPath(); g.moveTo(0, 1340); g.lineTo(W, 1340); g.stroke();
  g.fillStyle = '#9aa0ad'; g.fillRect(0, 1440, W, 26); g.fillStyle = '#4a4f5c'; g.fillRect(0, 1466, W, 460); g.fillStyle = '#e8e8e8'; for (let x = 0; x < W; x += 180) g.fillRect(x, 1690, 100, 14);
  for (const px of [60, 345]) { g.fillStyle = '#b5764a'; g.fillRect(px - 30, 1190, 60, 64); g.fillStyle = '#58b368'; g.beginPath(); g.arc(px, 1170, 46, 0, TAU); g.arc(px - 26, 1140, 30, 0, TAU); g.arc(px + 24, 1136, 32, 0, TAU); g.fill(); }
  return c; }
function doors(open) { const x0 = 95, x1 = 315, y0 = 720, y1 = 1190; rr(x0 - 10, y0 - 14, x1 - x0 + 20, y1 - y0 + 14, 6, '#d8ccb8'); X.fillStyle = '#3d4a5c'; X.fillRect(x0, y0, x1 - x0, y1 - y0); X.fillStyle = '#f4efe2'; X.fillRect(x0 + 20, y0 + 40, x1 - x0 - 40, 300);
  const w = (x1 - x0) / 2, o = eo(clamp(open)) * (w - 12);
  for (const sd of [0, 1]) { const x = sd ? x0 + w + o : x0 - o; X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip(); X.fillStyle = 'rgba(170,220,240,.55)'; X.fillRect(x, y0, w, y1 - y0); X.strokeStyle = '#aab3bf'; X.lineWidth = 8; X.strokeRect(x + 4, y0 + 4, w - 8, y1 - y0 - 8); X.fillStyle = 'rgba(255,255,255,.35)'; X.fillRect(x + 20, y0 + 30, 12, 300); X.restore(); }
  txt('ENTRATA', (x0 + x1) / 2, y0 - 2, 30, '#fff'); }
function corral(t) { X.save(); X.translate(900, 1300); X.scale(.55, .55); for (let i = 0; i < 3; i++) cart(i * 36, 0, 1, 1, false); X.restore(); X.strokeStyle = '#7d8696'; X.lineWidth = 8; X.beginPath(); X.moveTo(880, 1300); X.lineTo(880, 1180); X.lineTo(1080, 1180); X.stroke(); }
function lamp() { rr(1028, 760, 16, 520, 6, '#3a3f4c'); rr(990, 740, 90, 30, 14, '#3a3f4c'); X.fillStyle = 'rgba(255,240,180,.9)'; X.beginPath(); X.ellipse(1035, 772, 30, 10, 0, 0, TAU); X.fill(); }
function pigeons(t, scare = -9) { for (let i = 0; i < 3; i++) { let x = 620 + i * 54, y = 1418; const f = t - scare; if (f > 0) { x += f * 500 * (i % 2 ? 1 : .7); y -= f * 600 + f * f * 200; }
  X.save(); X.translate(x, y); X.scale(i % 2 ? -1 : 1, 1); const peck = f > 0 ? 0 : Math.max(0, Math.sin(t * 5 + i * 2)) * .5;
  fillO(() => X.ellipse(0, 0, 26, 18, 0, 0, TAU), '#9aa3b5', 4); X.save(); X.translate(20, -14); X.rotate(peck); fillO(() => X.arc(0, 0, 12, 0, TAU), '#7e889c', 4); X.fillStyle = '#f0a030'; X.beginPath(); X.moveTo(10, -2); X.lineTo(20, 2); X.lineTo(10, 5); X.fill(); X.fillStyle = OUT; X.beginPath(); X.arc(4, -3, 2.5, 0, TAU); X.fill(); X.restore();
  if (f > 0) { const fl = Math.sin(t * 40) * .8; X.fillStyle = '#c3cad8'; X.save(); X.rotate(-fl); X.beginPath(); X.ellipse(-4, -14, 26, 9, -.6, 0, TAU); X.fill(); X.restore(); } else { X.fillStyle = '#c3cad8'; X.beginPath(); X.ellipse(-6, -2, 16, 9, .2, 0, TAU); X.fill(); }
  X.restore(); } }
function car(x, y, col, d) { X.save(); X.translate(x, y); X.scale(d, 1); fillO(() => X.roundRect(-170, -90, 340, 80, 30), col); fillO(() => X.roundRect(-100, -150, 190, 70, [34, 40, 0, 0]), col); rr(-84, -138, 74, 50, 10, '#bfe6ff'); rr(4, -138, 70, 50, 10, '#bfe6ff'); rr(150, -70, 22, 18, 6, '#fff3a0');
  for (const wx of [-100, 100]) { fillO(() => X.arc(wx, -10, 32, 0, TAU), '#2a2a33', 5); X.fillStyle = '#b8bcc6'; X.beginPath(); X.arc(wx, -10, 13, 0, TAU); X.fill(); } X.restore(); }
function traffic(t) { const C = [['#ff6b4a', 1, 0], ['#4cc3ff', -1, 3.2], ['#ffd23a', 1, 6.1], ['#9b7cf0', -1, 8.7]]; for (const [col, d, off] of C) { const u = ((t + off) % 11) / 11, x = d > 0 ? lerp(-300, 1380, u) : lerp(1380, -300, u); car(x, d > 0 ? 1660 : 1840, col, d); } }
function walkers(t) { [[60, 0, 0], [-48, 620, 1], [70, 1150, 2]].forEach(([v, off, k]) => { const span = 1500, x = ((t * v + off) % span + span) % span - 210; person({ x, y: 1262, s: .5, dir: Math.sign(v), walk: t * 7 + k, pal: NPC[k], hold: k === 1 ? 'bag' : null }, t); }); }
function vignette() { const g = X.createRadialGradient(540, 960, 500, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(40,20,40,.28)'); X.fillStyle = g; X.fillRect(0, 0, W, H); }

// ———— inside: the checkout ————
let IN; function inside() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.fillStyle = '#fff4e2'; g.fillRect(0, 0, W, H); g.fillStyle = '#1f6f50'; g.fillRect(0, 440, W, 70); g.fillStyle = '#fff'; g.font = "48px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CASSE', 540, 476);
  const prod = ['#ff6b4a', '#ffd23a', '#4cc3ff', '#8ad86b', '#ff8fb1', '#ffffff', '#9b7cf0']; for (let r = 0; r < 5; r++) { g.fillStyle = '#d6b88f'; g.fillRect(0, 640 + r * 120, W, 14); for (let k = 0; k < 40; k++) { g.fillStyle = prod[Math.floor(hash(r * 17 + k * 3) * 7)]; const h = 50 + hash(k * 7 + r) * 40; g.fillRect(8 + k * 27, 640 + r * 120 - h, 21, h); } }
  for (let y = 1250; y < H; y += 80) for (let x = 0; x < W; x += 80) { g.fillStyle = ((x + y) / 80) % 2 ? '#e9e2d6' : '#f6f0e6'; g.fillRect(x, y, 80, 80); } return c; }
function counter(t, tPay) { fillO(() => X.roundRect(390, 1120, 760, 380, 18), '#2f8f68'); X.fillStyle = '#ffffff'; X.fillRect(392, 1126, 756, 54); X.fillStyle = '#ffd23a'; X.fillRect(392, 1250, 756, 22); txt('CASSA 3', 760, 1370, 64, '#ffffff'); fillO(() => X.roundRect(900, 1330, 150, 120, 14), '#ff8f6b', 5); X.fillStyle = '#ffd23a'; X.fillRect(930, 1300, 26, 40); X.fillStyle = '#8ad86b'; X.beginPath(); X.arc(990, 1318, 24, 0, TAU); X.fill(); rr(470, 1080, 600, 44, 10, '#3a3f4c'); X.save(); X.beginPath(); X.rect(470, 1080, 600, 44); X.clip(); X.strokeStyle = '#555b6a'; X.lineWidth = 6; for (let x = 470 - (t * 120) % 40; x < 1080; x += 40) { X.beginPath(); X.moveTo(x, 1080); X.lineTo(x, 1124); X.stroke(); } X.restore();
  [[0, '#ff6b4a'], [1, '#ffd23a'], [2, '#8ad86b']].forEach(([i, c]) => { const x = 1000 - ((t * 60 + i * 150) % 450); fillO(() => X.roundRect(x - 30, 1020, 60, 60, 8), c, 5); });
  const ok = t > tPay; X.save(); X.translate(470, 1060); fillO(() => X.roundRect(-46, -70, 92, 120, 14), '#2f3542'); rr(-34, -58, 68, 44, 6, ok ? GREEN : '#9fd8ff'); if (ok) txt('✓', 0, -36, 40, '#fff'); for (let i = 0; i < 6; i++) rr(-30 + (i % 3) * 22, 0 + Math.floor(i / 3) * 18, 16, 12, 3, '#cfd5e0'); X.restore();
  if (ok && t < tPay + .5) { X.strokeStyle = GREEN; X.lineWidth = 6; for (let k = 0; k < 3; k++) { const r = 60 + ((t - tPay) * 300 + k * 30) % 90; X.globalAlpha = 1 - (r - 60) / 90; X.beginPath(); X.arc(470, 1030, r, -1, 1); X.stroke(); } X.globalAlpha = 1; } }

// ———— overlays ————
function bubble(s, x, y, a, tx, ty, px = 64, think = false) { if (a <= 0) return; const k = back(clamp(a), 2.6); X.save(); X.translate(x, y); X.scale(k, k); X.font = `${px}px 'Lilita One'`; const w = X.measureText(s).width + px * 1.1, h = px * 1.8;
  if (think) { for (const [u, r] of [[.35, 14], [.65, 22]]) fillO(() => X.arc(lerp(tx - x, 0, u), lerp(ty - y, h / 2, u), r, 0, TAU), '#fff', 5); fillO(() => X.roundRect(-w / 2, -h / 2, w, h, h / 2), '#fff', 6); }
  else { fillO(() => { X.roundRect(-w / 2, -h / 2, w, h, 30); }, '#fff', 6); X.fillStyle = '#fff'; X.beginPath(); X.moveTo(-26, h / 2 - 4); X.lineTo(tx - x, ty - y); X.lineTo(26, h / 2 - 4); X.fill(); X.strokeStyle = OUT; X.lineWidth = 6; X.beginPath(); X.moveTo(-26, h / 2); X.lineTo(tx - x, ty - y); X.lineTo(26, h / 2); X.stroke(); }
  txt(s, 0, 4, px, think ? RED : OUT); X.restore(); }
function tag(s, x, y, a, bg, px = 70, fg = '#fff') { if (a <= 0) return; const k = back(clamp(a), 2.4); X.save(); X.translate(x, y); X.scale(k, k); X.font = `${px}px 'Lilita One'`; const w = X.measureText(s).width + px * .9; X.fillStyle = 'rgba(0,0,0,.18)'; X.beginPath(); X.roundRect(-w / 2 + 6, -px * .72 + 10, w, px * 1.44, px * .4); X.fill(); fillO(() => X.roundRect(-w / 2, -px * .72, w, px * 1.44, px * .4), bg, 6); txt(s, 0, 4, px, fg); X.restore(); }
function coin(x, y, r, spin) { const sx = Math.abs(Math.cos(spin)) * .85 + .15; X.save(); X.translate(x, y); X.scale(sx, 1); fillO(() => X.arc(0, 0, r, 0, TAU), '#ffc23a', 4); X.fillStyle = '#ffd86a'; X.beginPath(); X.arc(0, 0, r * .72, 0, TAU); X.fill(); if (sx > .5) txt('€', 0, 3, r, '#c98a12'); X.restore(); }
function confetti(t, t0, n = 46) { if (t < t0) return; for (let i = 0; i < n; i++) { const u = t - t0, x = 540 + (hash(i + 1) - .5) * 1100 * Math.min(1, u * 2.5), y = 400 + u * 700 + hash(i + 2) * 300 - Math.max(0, .3 - u) * 600; X.save(); X.translate(x, y); X.rotate(t * 7 + i); X.fillStyle = ['#ff5d8f', '#ffd23a', '#22b462', '#4cc3ff'][i % 4]; X.fillRect(-9, -5, 18, 10); X.restore(); } }
function codeCard(x, y, s, a, t, t0 = -9) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.fillStyle = 'rgba(0,0,0,.18)'; X.beginPath(); X.roundRect(-480, -105, 980, 230, 30); X.fill(); fillO(() => X.roundRect(-490, -115, 980, 230, 30), '#ffffff', 7);
  txt('CODICE AMICO', 0, -64, 32, '#9a8fb0'); X.font = "700 84px 'JB Mono'"; X.fillStyle = OUT; X.textAlign = 'center'; X.textBaseline = 'middle'; const cw = 60, x0 = -(CODE.length - 1) * cw / 2; for (let i = 0; i < CODE.length; i++) { if (t < t0 + i * .05) break; X.fillText(CODE[i], x0 + i * cw, 28); } X.restore(); }
function bigPhone(a, fn) { if (a <= 0) return; X.fillStyle = `rgba(30,20,40,${.45 * clamp(a)})`; X.fillRect(0, 0, W, H); const k = back(clamp(a), 2); X.save(); X.translate(540, 1000); X.scale(k, k); X.rotate((1 - clamp(a)) * -.3);
  fillO(() => X.roundRect(-235, -440, 470, 880, 64), OUT, 0); rr(-212, -412, 424, 824, 44, '#fffaf1'); rr(-60, -404, 120, 22, 11, OUT); X.save(); X.beginPath(); X.roundRect(-212, -412, 424, 824, 44); X.clip(); rr(-212, -412, 424, 170, 0, '#ffd23a'); fillO(() => X.arc(-140, -320, 42, 0, TAU), '#fff', 5); txt('B', -140, -316, 52, OUT); txt('Buddy', 10, -318, 66, OUT); fn(); X.restore(); X.restore(); }
function wipe(t, t0) { const u = seg(t, t0, t0 + .55); if (u <= 0 || u >= 1) return; const x = lerp(-1400, 1400, ei(u)); X.save(); X.translate(x, 0); X.rotate(.18); rr(-300, -400, 1300, 2800, 0, '#ffd23a'); rr(-330, -400, 40, 2800, 0, '#ff6f91'); X.restore(); }
const ei = u => u * u * (3 - 2 * u);
function talking(t, l, from = 0) { for (let k = from; k < l.words.length; k++) { const w = l.words[k]; if (t >= w.t0 && t < w.t1) return .35 + .65 * Math.abs(Math.sin((t - w.t0) / (w.t1 - w.t0) * Math.PI * 1.6)); } return 0; }
const tuCart = (x, t, o = {}) => { person({ x, y: FEET, s: .95, dir: 1, pal: TU, hF: [76, -262], hB: [64, -258], ...o }, t); cart(x + 60, FEET, .95, 1); };

const S = [
  (t, l) => { const tw = wt(l, /ti$/i, 1), u = eo(A(t, -.5, 1.9)), v = eo(A(t, -.8, 2.6)); doors(1 - A(t, 1.6, .5)); tuCart(lerp(150, 290, u), t, { walk: u < 1 ? lerp(150, 290, u) / 32 : undefined, mood: t > tw + .3 ? 'wide' : 'ok' });
      person({ x: lerp(1180, 800, v), y: FEET, s: .95, dir: -1, pal: STR, walk: v < 1 ? lerp(1180, 800, v) / 32 : undefined, talk: talking(t, l, 6), hF: t > tw - .2 ? [90, -330] : undefined, smile: 1 }, t);
      bubble('TI DO 80 €', 720, 690, A(t, tw - .1, .3), 770, 830, 70); },
  (t, l) => { const tt = wt(l, /truffa/i); doors(0); tuCart(290, t, { mood: 'sus', hF: [70, -272], hB: [60, -268], jump: t > tt && t < tt + .25 ? 10 : 0 }); person({ x: 800, y: FEET, s: .95, dir: -1, pal: STR, smile: 1, hF: [90, -330] }, t);
      bubble('TRUFFA?', 360, 640, A(t, tt - .15, .3), 330, 790, 70, true);
      if (t > tt) { const u = (t - tt) % .9; X.fillStyle = '#7fd0ff'; X.beginPath(); X.ellipse(384, 840 + u * 60, 9, 14, 0, 0, TAU); X.fill(); } },
  (t, l) => { doors(0); tuCart(290, t, { mood: 'ok', smile: 0 }); const op = eo(A(t, l.t0, .35)); person({ x: 800, y: FEET, s: .95, dir: -1, pal: STR, talk: talking(t, l), smile: 1, hF: [lerp(90, 96, op), lerp(-330, -380, op)], hB: [lerp(-20, -70, op), lerp(-192, -360, op)] }, t);
      bubble('TRANQUILLO!', 720, 690, A(t, l.t0, .3), 770, 830, 64); },
  (t, l) => { const tp = wt(l, /telefono/i); doors(0); tuCart(290, t, { mood: 'ok', smile: .3 }); person({ x: 800, y: FEET, s: .95, dir: -1, pal: STR, smile: 1, hold: 'phone', hF: [86, -320] }, t);
      bigPhone(A(t, tp, .45), () => { txt('Apri il tuo conto', 0, -150, 44, OUT); fillO(() => X.roundRect(-150, -60, 300, 190, 22), '#4a6cf7', 5); rr(-112, -10, 56, 42, 8, '#ffd23a'); rr(-112, 80, 180, 12, 6, 'rgba(255,255,255,.6)'); fillO(() => X.roundRect(-160, 220, 320, 96, 48), GREEN, 5); txt('INIZIA', 0, 270, 50, '#fff'); }); },
  (t, l) => { const tc = wt(l, /codice/i), ta = wt(l, /acquisto/i), td = wt(l, /dieci/i); doors(0); tuCart(290, t, { mood: 'ok', smile: .4 }); person({ x: 800, y: FEET, s: .95, dir: -1, pal: STR, smile: 1, hold: 'phone', hF: [86, -320], talk: talking(t, l) }, t);
      bigPhone(1, () => { txt('Codice amico', -60, -190, 36, '#8a7f9c'); fillO(() => X.roundRect(-180, -160, 360, 76, 16), '#fff', 4); X.font = "700 30px 'JB Mono'"; X.fillStyle = OUT; X.textAlign = 'center'; X.fillText(CODE.slice(0, Math.floor(clamp((t - tc) * 5) * CODE.length)), -12, -120);
        if (t > tc + 1) { fillO(() => X.arc(150, -122, 22, 0, TAU), GREEN, 0); txt('✓', 150, -120, 30, '#fff'); }
        if (t > ta - .2) { const k = back(A(t, ta - .2, .3), 2); X.save(); X.translate(0, 60); X.scale(k, k); X.rotate(-.08); fillO(() => X.roundRect(-150, -90, 300, 180, 20), '#4a6cf7', 5); rr(-112, -40, 56, 42, 8, '#ffd23a'); X.restore(); }
        if (t > td - .2) { const k = back(A(t, td - .2, .3), 2); X.save(); X.translate(0, 260); X.scale(k, k); fillO(() => X.roundRect(-180, -50, 360, 100, 20), '#e9fbef', 4); txt('Acquisto ≥ 10 €', -20, 4, 40, OUT); fillO(() => X.arc(140, 0, 24, 0, TAU), GREEN, 0); txt('✓', 140, 3, 32, '#fff'); X.restore(); } }); },
  (t, l) => { const to = wt(l, /ottanta/i); doors(0); tuCart(290, t, { mood: t > to ? 'wide' : 'ok' }); person({ x: 800, y: FEET, s: .95, dir: -1, pal: STR, smile: 1, hold: 'phone', hF: [86, -320], talk: talking(t, l) }, t);
      bigPhone(1 - A(t, l.t1 + .1, .3), () => { txt('Bonus di benvenuto', 0, -150, 40, '#8a7f9c'); const k = back(A(t, to - .1, .35), 2.4); X.save(); X.translate(0, 0); X.scale(k, k); txt('+80,00 €', 0, 0, 96, GREEN); X.restore(); if (t > to) for (let i = 0; i < 7; i++) { const u = ((t - to) * .8 + i / 7) % 1; coin(-150 + i * 50, 140 + u * 220, 22, t * 8 + i); } });
      confetti(t, to); },
];
const CAM = [[1, 540, 1000], [1.22, 445, 1080], [1.2, 638, 1080], [1, 540, 1000], [1, 540, 1000], [1, 540, 1000]];

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function outside(t, i, fn) { if (!BG) BG = street(); X.drawImage(BG, 0, 0); doorsDrawn = false; walkers(t); corral(t); lamp(); pigeons(t, i === 0 ? -9 : L[1].t0 + .2 + (i > 1 ? 0 : 0)); fn(); traffic(t); }
  let doorsDrawn = false;
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.fillStyle = '#000'; X.fillRect(0, 0, W, H);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    if (i <= 5) { const c0 = CAM[Math.max(0, i - 1)], c1 = CAM[i], k = i ? eo(A(t, l.t0 - .15, .6)) : 1, z = lerp(c0[0], c1[0], k) * (1 + .03 * seg(t, 0, 5)), cx = lerp(c0[1], c1[1], k), cy = lerp(c0[2], c1[2], k);
      X.save(); X.translate(540, 1000); X.scale(z, z); X.translate(-cx, -cy); if (!BG) BG = street(); X.drawImage(BG, 0, 0); walkers(t); corral(t); lamp(); pigeons(t, i >= 1 ? L[1].t0 + .3 : 99);
      const keep = X.getTransform(); S[i](t, l, true); traffic(t); X.restore(); }
    if (i === 6) { const tc = wt(l, /carta/i), to = wt(l, /ottanta/i); if (!IN) IN = inside(); X.drawImage(IN, 0, 0); person({ x: 820, y: 1240, s: .85, dir: -1, pal: CASH, smile: .8, hF: [90, -250] }, t); counter(t, tc + .2);
      const reach = eo(A(t, tc - .5, .45)) * (1 - eo(A(t, tc + .6, .4))); person({ x: 280, y: FEET + 40, s: 1, dir: 1, pal: TU, hold: t < to ? 'card' : 'phone', hF: t < to ? [lerp(60, 170, reach), lerp(-250, -320, reach)] : [70, -330], hB: t > to ? [-60, -400] : undefined, mood: t > to ? 'happy' : 'ok', jump: t > to ? Math.abs(Math.sin((t - to) * 8)) * 26 : 0 }, t);
      tag('IL GIORNO DOPO', 540, 640, A(t, l.t0 - .1, .3) * (1 - A(t, l.t0 + 1.6, .25)), OUT, 60, '#ffd23a');
      const nb = eo(A(t, to - .25, .4)); if (nb > 0) { X.save(); X.translate(540, lerp(300, 650, nb)); fillO(() => X.roundRect(-430, -80, 860, 160, 36), '#ffffff', 6); fillO(() => X.arc(-340, 0, 48, 0, TAU), '#ffd23a', 5); txt('B', -340, 4, 56, OUT); X.textAlign = 'left'; X.font = "40px 'Lilita One'"; X.fillStyle = '#8a7f9c'; X.fillText('Buddy · adesso', -270, -30); X.font = "56px 'Lilita One'"; X.fillStyle = GREEN; X.fillText('+80,00 € di benvenuto', -270, 28); X.restore(); }
      confetti(t, to); }
    if (i === 7) { const ti = wt(l, /amici/i), tc = wt(l, /cinquanta/i); if (!BG) BG = street(); X.drawImage(BG, 0, 0); walkers(t); corral(t); lamp(); doors(0);
      person({ x: 540, y: FEET, s: .9, dir: 1, pal: TU, hold: 'phone', hF: [70, -330], mood: t > tc ? 'happy' : 'ok', smile: 1 }, t);
      [[190, -1, 0], [880, 1, 1], [720, 1, 2]].forEach(([x, from, k]) => { const u = eo(A(t, ti - .6 + k * .25, 1.1)), sx = x + from * 520 * (1 - u); person({ x: sx, y: FEET + 20, s: .78, dir: -from, pal: FR[k], walk: u < 1 ? sx / 30 : undefined, mood: t > tc + k * .25 ? 'happy' : 'ok', hold: u >= 1 ? 'phone' : null, hF: u >= 1 ? [70, -330] : undefined }, t);
        const c = tc + k * .25; tag('+50 €', x, 760, A(t, c, .25), GREEN, 52); const v = seg(t, c, c + .6); if (v > 0 && v < 1) coin(lerp(x, 540, v), lerp(800, 900, v) - Math.sin(v * Math.PI) * 140, 26, t * 9); });
      traffic(t); }
    if (i >= 8) { const l8 = L[8], ex = eo(A(t, l8.t0 - .2, 1.9)), tc = wt(l8, /codice/i); if (!BG) BG = street(); X.drawImage(BG, 0, 0); walkers(t); corral(t); lamp(); doors(1 - A(t, l8.t0 + 1.5, .5));
      person({ x: lerp(150, 290, ex), y: FEET, s: .95, dir: 1, pal: GIRL, hF: [76, -262], hB: [64, -258], walk: ex < 1 ? lerp(150, 290, ex) / 32 : undefined, mood: t > l8.t0 + 1.2 ? 'wide' : 'ok' }, t); cart(lerp(150, 290, ex) + 60, FEET, .95, 1);
      const look = t > tc - .2; person({ x: 800, y: FEET, s: .95, dir: look ? 1 : -1, pal: TU, lookCam: look, smile: 1, talk: talking(t, l8), hF: look ? [-40, -420] : [90, -330] }, t);
      bubble('TI DO 80 €', 720, 690, A(t, l8.t0 + .4, .3) * (1 - A(t, tc - .3, .2)), 770, 830, 70); traffic(t);
      codeCard(540, 600, .95, A(t, tc - .1, .3), t, tc); if (i === 9) tag('LINK IN BIO ↑', 540, 820, A(t, wt(L[9], /link/i) - .1, .3), GREEN, 80); }
    if (i === 6 || i === 7) codeCard(560, 345, .5, 1, t);
    vignette(); wipe(t, L[6].t0 - .45); wipe(t, L[7].t0 - .45); wipe(t, L[8].t0 - .45);
    captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'pop' }]; [1, 2, 3].forEach(k => EV.push({ t: L[k].t0 - .15, type: 'whoosh' })); [6, 7, 8].forEach(k => EV.push({ t: L[k].t0 - .4, type: 'whoosh' }));
  const at = (k, re, type, d = 0, n = 0) => EV.push({ t: wt(L[k], re, n) + d, type });
  at(0, /ti$/i, 'pop', -.1, 1); at(1, /truffa/i, 'boing'); at(2, /tranquillo/i, 'pop'); at(3, /telefono/i, 'whoosh'); at(4, /codice/i, 'ding', 1); at(4, /acquisto/i, 'pop'); at(4, /dieci/i, 'ding');
  at(5, /ottanta/i, 'cash'); at(6, /carta/i, 'ding', .2); at(6, /ottanta/i, 'cash'); for (let i = 0; i < 3; i++) at(7, /cinquanta/i, 'coin', i * .25); at(8, /ti/i, 'pop'); at(8, /codice/i, 'ding'); at(9, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
