// "La leggenda di El Silbón" — folk-horror legend told in the Llanos style (sunset plains, moonlit lagoon, shadow puppets on a lit hide)
// that turns into the friend-code promo. The bank is never named. All art is drawn here, nothing copied.
import { beats } from './beats.js';
import { silbonC, palmC, reeds, cloudBand, heron, PAL } from './char.js';
import { X, SC, clamp, lerp, eo, back, hash, TAU, P, sp, fade, tx, tw, box, glow, grp, popIn, grainFx, odo, count, coin3, burst, sparkles, peopleGrid, gridTimes, pill, dmEnd, eio, hexA } from './motion.js';

const INK = '#2b1a10', PINK = '#ff5c8a', CORAL = '#ff5a6e', GOLD = '#ffc94d', HIDE = '#e8c38a';
const KEY = /^(Venezuela|Llanos|Mateo|nonno|fischio|vicino|sicuro|lontano|dietro|te|Llanos|Silbón|fischiatore|notte|sacco|conta|uno|ossa|cinquanta|banca|codice|amico|acquisto|dieci|carta|guadagnare|fischiare|altri|cento|amici|cinquemila|scappare|Scrivimi)$/i;
const clean = s => s.replace(/[.,:;!?…]+$/, '');

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, DUR = TL.dur;
  const B = beats(L), S = B.S, T = B.T, END = B.END;

  // ———————————————————— shapes ————————————————————
  // moriche palm: thin curved trunk, crown of long stalks each ending in a pleated fan
  function palm(x, y, h, col, seed = 1, sway = 0) {
    X.save(); X.fillStyle = col; X.strokeStyle = col; X.lineCap = 'round';
    const tx_ = x + h * .06 * Math.sin(seed) + sway * 6, ty = y - h;
    X.lineWidth = h * .028; X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + h * .03, y - h * .5, tx_, ty); X.stroke();
    const n = 13;
    for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + (k / (n - 1) - .5) * 3.3 + Math.sin(seed * 3 + k) * .08 + sway * .03, len = h * (.36 + .07 * Math.sin(k * 1.7 + seed));
      const ex = tx_ + Math.cos(a) * len, ey = ty + Math.sin(a) * len * .8 + Math.abs(Math.cos(a)) * len * .25;
      X.lineWidth = h * .007; X.beginPath(); X.moveTo(tx_, ty); X.quadraticCurveTo(tx_ + Math.cos(a) * len * .6, ty + Math.sin(a) * len * .55 - len * .08, ex, ey); X.stroke();
      const fa = Math.atan2(ey - ty, ex - tx_), fl = h * .1; X.beginPath(); X.moveTo(ex, ey);
      for (let j = 0; j <= 6; j++) { const b = fa - .55 + j / 6 * 1.1, r = fl * (j % 2 ? .78 : 1); X.lineTo(ex + Math.cos(b) * r, ey + Math.sin(b) * r); } X.closePath(); X.fill(); }
    X.restore();
  }
  function grass(x0, x1, y, col, h = 30, seed = 2) { X.save(); X.strokeStyle = col; X.lineWidth = 3; X.lineCap = 'round'; X.beginPath();
    for (let x = x0; x < x1; x += 14) { const r = hash(x * .37 + seed), hh = h * (.4 + r); X.moveTo(x, y); X.quadraticCurveTo(x + 4, y - hh * .6, x + (r - .5) * 18, y - hh); } X.stroke(); X.restore(); }
  function note(x, y, s, col, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.fillStyle = col; X.strokeStyle = col;
    X.beginPath(); X.ellipse(0, 0, 13, 9.5, -.4, 0, TAU); X.fill(); X.lineWidth = 4; X.beginPath(); X.moveTo(11, -3); X.lineTo(11, -48); X.stroke();
    X.beginPath(); X.moveTo(11, -48); X.quadraticCurveTo(30, -38, 24, -18); X.quadraticCurveTo(26, -32, 11, -36); X.fill(); X.restore(); }
  // a whistle: notes drifting out from (x,y) in direction dir, over [t0,t1]
  function whistle(t, t0, t1, x, y, col, dir = 1, n = 7, spread = 1, sc = 1) {
    for (let k = 0; k < n; k++) { const u = t - t0 - k * (t1 - t0) / n; if (u < 0 || u > 2.6) continue; const a = clamp(u / .25) * clamp((2.6 - u) / .8);
      grp(x + dir * u * 150 * spread, y - u * 120 - Math.sin(u * 4 + k) * 22, sc * (.55 + .08 * k / n), Math.sin(u * 3 + k) * .35 - .15, a * .9, () => note(0, 0, 1, '#ff8a5c')); } }

  // El Silbón: very tall, thin, hunched, wide-brim hat, sack over the shoulder. Two-bone IK limbs (tapered), knees always a little bent.
  // o.ph walk phase (radians, 0 = standing), o.crouch 0..1, o.arm 0..1 (right arm reaching forward/up), o.dir ±1
  function limb2(ax, ay, bx, by, l1, l2, bend, w0, w1) { const dx = bx - ax, dy = by - ay, d = Math.min(Math.hypot(dx, dy), l1 + l2 - 1), a = Math.atan2(dy, dx), c = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), k = a + bend * c,
      kx = ax + Math.cos(k) * l1, ky = ay + Math.sin(k) * l1, ex = ax + Math.cos(a) * d, ey = ay + Math.sin(a) * d; seg2(ax, ay, kx, ky, w0, (w0 + w1) / 2); seg2(kx, ky, ex, ey, (w0 + w1) / 2, w1); return [ex, ey, kx, ky]; }
  function seg2(ax, ay, bx, by, w0, w1) { const a = Math.atan2(by - ay, bx - ax), nx = -Math.sin(a), ny = Math.cos(a); X.beginPath(); X.moveTo(ax + nx * w0 / 2, ay + ny * w0 / 2); X.lineTo(bx + nx * w1 / 2, by + ny * w1 / 2); X.lineTo(bx - nx * w1 / 2, by - ny * w1 / 2); X.lineTo(ax - nx * w0 / 2, ay - ny * w0 / 2); X.fill(); X.beginPath(); X.arc(bx, by, w1 / 2, 0, TAU); X.fill(); X.beginPath(); X.arc(ax, ay, w0 / 2, 0, TAU); X.fill(); }
  function silbon(x, y, s, o = {}) {
    const col = o.col || INK, ph = o.ph || 0, cr = o.crouch || 0, bag = o.bag ?? 1, dir = o.dir || 1, arm = o.arm || 0, walk = ph !== 0 ? 1 : 0;
    X.save(); X.translate(x, y); X.scale(s * dir, s); if (o.rim) { X.shadowColor = o.rim; X.shadowBlur = 26; } X.fillStyle = col; X.strokeStyle = col; X.lineCap = 'round'; X.lineJoin = 'round';
    const bob = walk ? Math.abs(Math.sin(ph)) * 10 : 0, hip = [0, -400 + cr * 170 + bob];
    // legs: feet follow a gait; knees bend forward
    for (const side of [-1, 1]) { const p = ph + (side > 0 ? Math.PI : 0), fx = walk ? Math.sin(p) * 95 : side * 34 + cr * 70, fy = walk ? -Math.max(0, Math.cos(p)) * 30 : 0;
      const [ex, ey] = limb2(hip[0], hip[1], fx + 10, fy - 8, 215, 215, -1, 30, 15); X.beginPath(); X.ellipse(ex + 22, ey + 6, 30, 9, 0, 0, TAU); X.fill(); }
    // ragged trousers / shirt tails around the hips
    X.beginPath(); X.moveTo(-44, hip[1] - 90); X.lineTo(46, hip[1] - 90); for (let k = 0; k <= 6; k++) X.lineTo(46 - k * 15, hip[1] + 36 + (k % 2) * 26); X.closePath(); X.fill();
    // hunched spine: hip → shoulder bulge → neck
    const sh = [70 + cr * 60, -700 + cr * 250 + bob], hump = [hip[0] - 40, (hip[1] + sh[1]) / 2 - 40];
    X.beginPath(); X.moveTo(hip[0] - 40, hip[1] - 60); X.quadraticCurveTo(hump[0] - 30, hump[1], sh[0] - 30, sh[1] - 22); X.lineTo(sh[0] + 26, sh[1] + 6); X.quadraticCurveTo(hump[0] + 60, hump[1] + 40, hip[0] + 40, hip[1] - 60); X.fill();
    // ribs-ish tatters
    // sack on the back
    if (bag) { X.save(); X.translate(hump[0] - 70, hump[1] - 10 + bob); X.rotate(-.18 + cr * .25); X.beginPath(); X.moveTo(0, -150); X.bezierCurveTo(120, -140, 130, 120, 20, 140); X.bezierCurveTo(-120, 150, -130, -60, -40, -130); X.closePath(); X.fill();
      X.beginPath(); X.moveTo(-30, -140); X.lineTo(-10, -175); X.lineTo(20, -142); X.fill(); X.lineWidth = 10; X.beginPath(); X.moveTo(10, -160); X.quadraticCurveTo(120, -200, sh[0] - hump[0] + 70, sh[1] - hump[1] + 30); X.stroke(); X.restore(); }
    // arms: left hangs (swings), right one can reach (arm)
    for (const side of [-1, 1]) { const sw = walk ? Math.sin(ph + (side > 0 ? 0 : Math.PI)) * 70 : 0, a = side > 0 ? arm : 0;
      const tx_ = sh[0] + 60 + sw + a * 220 + cr * 60, ty = sh[1] + 330 - a * 300 - cr * 40 + (side < 0 ? 20 : 0);
      const [hx, hy] = limb2(sh[0], sh[1] + 10, tx_, ty, 190, 190, side > 0 && a > .3 ? -1 : 1, 17, 10);
      X.lineWidth = 5; for (let f = 0; f < 4; f++) { const fa = Math.atan2(ty - sh[1], tx_ - sh[0]) + (f - 1.5) * .22; X.beginPath(); X.moveTo(hx, hy); X.quadraticCurveTo(hx + Math.cos(fa) * 30, hy + Math.sin(fa) * 30, hx + Math.cos(fa + .5) * 52, hy + Math.sin(fa + .5) * 52); X.stroke(); } }
    // head + hat
    const hx = sh[0] + 52, hy = sh[1] - 44; X.lineWidth = 16; X.beginPath(); X.moveTo(sh[0], sh[1]); X.lineTo(hx - 10, hy + 20); X.stroke();
    X.beginPath(); X.ellipse(hx, hy, 32, 44, .25, 0, TAU); X.fill(); X.beginPath(); X.moveTo(hx + 20, hy + 14); X.lineTo(hx + 46, hy + 40); X.lineTo(hx + 10, hy + 44); X.fill();
    X.save(); X.translate(hx + 2, hy - 34); X.rotate(.14); X.beginPath(); X.ellipse(0, 0, 128, 17, 0, 0, TAU); X.fill(); X.beginPath(); X.roundRect(-46, -70, 92, 70, [34, 34, 4, 4]); X.fill(); X.restore();
    X.shadowBlur = 0;
    if (o.eyes) { glow(o.eyes, 22, () => { X.fillStyle = o.eyes; X.beginPath(); X.arc(hx + 16, hy - 4, 6, 0, TAU); X.fill(); X.beginPath(); X.arc(hx + 34, hy - 1, 4.5, 0, TAU); X.fill(); }); }
    if (o.whistle) { X.fillStyle = col; X.beginPath(); X.arc(hx + 46, hy + 14, 8, 0, TAU); X.fill(); }
    X.restore();
    return { mouth: [x + (hx + 56) * s * dir, y + (hy + 10) * s], hand: [x + (sh[0] + 60 + arm * 220) * s * dir, y + (sh[1] + 330 - arm * 300) * s] };
  }

  // small boy: straw hat, blue shirt, lantern (flat colours, with an outline-free cartoon look)
  function boy(x, y, s, t, o = {}) { const look = o.look || 0; X.save(); X.translate(x, y); X.scale(s, s);
    X.fillStyle = '#26304f'; X.fillRect(-22, -70, 18, 70); X.fillRect(4, -70, 18, 70); X.fillStyle = '#1a1a22'; X.fillRect(-26, -10, 24, 12); X.fillRect(2, -10, 24, 12);
    X.fillStyle = '#3f6fd8'; X.beginPath(); X.roundRect(-38, -175, 76, 112, 18); X.fill(); X.fillStyle = '#c4313d'; X.beginPath(); X.moveTo(-26, -172); X.lineTo(26, -172); X.lineTo(0, -140); X.fill();
    X.fillStyle = '#8a5a3a'; X.beginPath(); X.arc(0, -212, 42, 0, TAU); X.fill();
    X.fillStyle = '#1a120c'; X.beginPath(); X.arc(-12 + look * 10, -214, 5, 0, TAU); X.arc(12 + look * 10, -214, 5, 0, TAU); X.fill();
    if (o.scared) { X.fillStyle = '#1a120c'; X.beginPath(); X.ellipse(look * 8, -192, 7, 10, 0, 0, TAU); X.fill(); }
    X.fillStyle = '#f2c14e'; X.beginPath(); X.ellipse(0, -246, 66, 13, 0, 0, TAU); X.fill(); X.beginPath(); X.roundRect(-34, -290, 68, 46, [22, 22, 4, 4]); X.fill(); X.fillStyle = '#c4313d'; X.fillRect(-34, -260, 68, 9);
    // arm + lantern
    X.strokeStyle = '#3f6fd8'; X.lineWidth = 18; X.lineCap = 'round'; X.beginPath(); X.moveTo(30, -150); X.lineTo(58, -100); X.stroke();
    const lx = 66, ly = -70 + Math.sin(t * 2) * 3, fl = .85 + .15 * Math.sin(t * 13) * Math.sin(t * 7.3);
    const g = X.createRadialGradient(lx, ly, 4, lx, ly, 230 * fl); g.addColorStop(0, 'rgba(255,200,90,.55)'); g.addColorStop(1, 'rgba(255,170,60,0)'); X.fillStyle = g; X.beginPath(); X.arc(lx, ly, 230 * fl, 0, TAU); X.fill();
    X.strokeStyle = '#2a2a2a'; X.lineWidth = 4; X.beginPath(); X.moveTo(58, -100); X.lineTo(lx, ly - 28); X.stroke(); X.fillStyle = '#2a2a2a'; X.fillRect(lx - 16, ly - 30, 32, 8); X.fillRect(lx - 16, ly + 24, 32, 8);
    X.fillStyle = `rgba(255,214,120,${fl})`; X.fillRect(lx - 12, ly - 22, 24, 46); X.restore(); }

  // ———————————————————— backdrops ————————————————————
  function sky(stops) { const g = X.createLinearGradient(0, 0, 0, 1920); stops.forEach(([o, c]) => g.addColorStop(o, c)); X.fillStyle = g; X.fillRect(-400, -400, 1900, 2800); }
  const HZ = 1080;
  function llanos(t, mode, cam = 0) {   // mode 'sunset' | 'night'
    const N = mode === 'night';
    sky(N ? [[0, '#0c1030'], [.35, '#16205a'], [.55, '#2a3a8e'], [.565, '#1a2466'], [1, '#0a0f30']] : [[0, '#261445'], [.22, '#4a2266'], [.4, '#a8355e'], [.5, '#f06a3e'], [.555, '#ffb55a'], [.565, '#7a2c5a'], [1, '#2a1240']]);
    if (N) { for (let k = 0; k < 80; k++) { const a = .3 + .7 * Math.abs(Math.sin(t * (1 + hash(k)) + k)); X.fillStyle = `rgba(255,255,255,${a * .6})`; X.fillRect(hash(k * 5) * 1080, hash(k * 9) * 900, 3, 3); }
      cloudBand(400, 'rgba(30,40,110,.55)', t, 3, 50); cloudBand(160, 'rgba(24,30,90,.5)', -t, 6, 60);
      const mx = 800 - cam * .2; glow('#b9c4ff', 90, () => { X.fillStyle = '#c9ccff'; X.beginPath(); X.arc(mx, 260, 70, 0, TAU); X.fill(); }); X.fillStyle = 'rgba(130,130,210,.5)'; [[-22, -16, 11], [20, 12, 9], [-6, 30, 6], [30, -26, 6]].forEach(([a, b, r]) => { X.beginPath(); X.arc(mx + a, 260 + b, r, 0, TAU); X.fill(); }); }
    else { const g = X.createRadialGradient(540, HZ - 20, 10, 540, HZ - 20, 760); g.addColorStop(0, 'rgba(255,230,160,.85)'); g.addColorStop(.3, 'rgba(255,150,80,.35)'); g.addColorStop(1, 'rgba(255,110,80,0)'); X.fillStyle = g; X.fillRect(-400, 200, 1900, 1300);
      cloudBand(150, 'rgba(70,32,100,.85)', t, 1, 70); cloudBand(330, 'rgba(110,40,110,.55)', -t, 4, 50); cloudBand(530, 'rgba(170,60,110,.35)', t * 1.5, 8, 34);
      for (let k = 0; k < 7; k++) { X.save(); X.globalAlpha = .07; X.fillStyle = '#ffe0b0'; X.beginPath(); X.moveTo(540 + k * 30 - 90, HZ - 40); X.lineTo(-500 + k * 330, 0); X.lineTo(-400 + k * 330, 0); X.fill(); X.restore(); }
      for (let k = 0; k < 12; k++) { const bx = (380 + (k % 4) * 40 + Math.floor(k / 4) * 22 + t * 30) % 1300 - 100, by = 640 + Math.floor(k / 4) * 22 + (k % 4) * 9 + Math.sin(t * 2 + k) * 5, f = Math.sin(t * 9 + k) * 9;
        X.strokeStyle = '#e8304a'; X.lineWidth = 5; X.beginPath(); X.moveTo(bx - 16, by - f); X.lineTo(bx, by); X.lineTo(bx + 16, by - f); X.stroke(); } }
    const far = N ? '#0c1340' : '#3a1442', mid = N ? '#070b28' : '#1e0a26';
    for (let k = 0; k < 12; k++) palmC(((k * 105 + 30 - cam * .4) % 1300 + 1300) % 1300 - 110, HZ - 6, 110 + hash(k * 7) * 90, far, k, Math.sin(t * .8 + k) * .5);
    X.fillStyle = far; for (let k = 0; k < 14; k++) { const bx = ((k * 96 - cam * .45) % 1400 + 1400) % 1400 - 160; X.beginPath(); X.arc(bx, HZ - 2, 28 + hash(k) * 24, Math.PI, TAU); X.fill(); }
    const lg = X.createLinearGradient(0, HZ, 0, 1920); N ? (lg.addColorStop(0, '#24338a'), lg.addColorStop(.4, '#141e58'), lg.addColorStop(1, '#080c2a')) : (lg.addColorStop(0, '#ff9a55'), lg.addColorStop(.12, '#c8466a'), lg.addColorStop(.45, '#5a2160'), lg.addColorStop(1, '#1e0b2a')); X.fillStyle = lg; X.fillRect(-400, HZ, 1900, 1000);
    // reflections of the far palms
    X.save(); X.globalAlpha = .3; X.translate(0, 2 * HZ); X.scale(1, -1); for (let k = 0; k < 12; k++) palmC(((k * 105 + 30 - cam * .4) % 1300 + 1300) % 1300 - 110, HZ - 6, (110 + hash(k * 7) * 90) * .8, far, k, 0); X.restore();
    X.strokeStyle = N ? 'rgba(170,190,255,.22)' : 'rgba(255,210,170,.35)'; X.lineWidth = 3;
    for (let k = 0; k < 22; k++) { const yy = HZ + 24 + k * k * 1.5, xx = (hash(k) * 1080 + t * 12 * (k % 2 ? 1 : -1)) % 1200 - 60; X.beginPath(); X.moveTo(xx, yy); X.lineTo(xx + 80 + hash(k + 2) * 200, yy); X.stroke(); }
    if (N) { X.fillStyle = 'rgba(200,210,255,.22)'; for (let k = 0; k < 14; k++) X.fillRect(800 - cam * .2 - 46 + Math.sin(t * 2 + k) * 14, HZ + 20 + k * 22, 92 - k * 4, 5); }
    else { X.save(); X.globalAlpha = .9; heron(720, HZ + 120, .9, t, 0); heron(790, HZ + 128, .8, t, 1); heron(850, HZ + 118, .75, t, 2); X.restore(); X.fillStyle = mid; X.beginPath(); X.ellipse(820, HZ + 150, 120, 14, 0, 0, TAU); X.fill(); }
    reeds(-40, 1120, HZ + 60, mid, null, 50, 2, t);
  }
  function foreground(t, N) { const base = N ? '#060920' : '#1a0a24'; X.fillStyle = base; X.beginPath(); X.moveTo(-400, 1720); for (let x = -400; x <= 1500; x += 60) X.lineTo(x, 1700 + Math.sin(x * .01 + 1) * 22); X.lineTo(1500, 2400); X.lineTo(-400, 2400); X.fill();
    reeds(-40, 1120, 1740, base, N ? '#5a6cc8' : '#ff9a4a', 150, 7, t); }
  // ———— shadow-puppet theatre: stretched hide on a frame, lit from behind ————
  const blot = document.createElement('canvas'); blot.width = 1080; blot.height = 1920; { const b = blot.getContext('2d');
    for (let k = 0; k < 140; k++) { b.fillStyle = `rgba(120,70,30,${.03 + hash(k * 3) * .05})`; b.beginPath(); b.ellipse(hash(k) * 1080, hash(k * 7) * 1920, 20 + hash(k * 5) * 70, 8 + hash(k * 11) * 26, hash(k * 13) * 3, 0, TAU); b.fill(); } }
  const HX0 = 70, HX1 = 1010, HY0 = 210, HY1 = 1440;     // hide bounds (ground line at 1180)
  const GR = 1180;
  function hidePath(t, wob = 1) { X.beginPath(); const n = 24, f = (u, a) => Math.sin(u * 9 + a) * 14 * wob;
    for (let i = 0; i <= n; i++) X[i ? 'lineTo' : 'moveTo'](lerp(HX0, HX1, i / n), HY0 + f(i / n, 1) + 18 * Math.sin(Math.PI * i / n));
    for (let i = 0; i <= n; i++) X.lineTo(HX1 - 18 * Math.sin(Math.PI * i / n) + f(i / n, 2), lerp(HY0, HY1, i / n));
    for (let i = 0; i <= n; i++) X.lineTo(lerp(HX1, HX0, i / n), HY1 - f(i / n, 3) - 18 * Math.sin(Math.PI * i / n));
    for (let i = 0; i <= n; i++) X.lineTo(HX0 + 18 * Math.sin(Math.PI * i / n) - f(i / n, 4), lerp(HY1, HY0, i / n)); X.closePath(); }
  function theatre(t, fn, lightX = 540, warm = 1) {
    X.fillStyle = '#120a06'; X.fillRect(-400, -400, 1900, 2800);
    // frame poles + cords
    X.strokeStyle = '#3a2a1e'; X.lineWidth = 16; X.beginPath(); X.moveTo(20, 150); X.lineTo(1060, 150); X.moveTo(20, 1500); X.lineTo(1060, 1500); X.moveTo(36, 130); X.lineTo(36, 1530); X.moveTo(1044, 130); X.lineTo(1044, 1530); X.stroke();
    X.strokeStyle = 'rgba(210,190,160,.5)'; X.lineWidth = 2.5; X.beginPath(); for (let k = 0; k < 9; k++) { const xx = lerp(HX0 + 40, HX1 - 40, k / 8); X.moveTo(xx, 150); X.lineTo(xx, HY0 + 14); X.moveTo(xx, 1500); X.lineTo(xx, HY1 - 14); }
    for (let k = 0; k < 12; k++) { const yy = lerp(HY0 + 40, HY1 - 40, k / 11); X.moveTo(36, yy); X.lineTo(HX0 + 12, yy); X.moveTo(1044, yy); X.lineTo(HX1 - 12, yy); } X.stroke();
    X.save(); hidePath(t); X.clip();
    const fl = 1 + .025 * Math.sin(t * 11) * Math.sin(t * 3.7), g = X.createRadialGradient(lightX, 760, 60, lightX, 820, 900 * fl); g.addColorStop(0, warm ? '#ffe7b0' : '#d8e0ff'); g.addColorStop(.55, warm ? HIDE : '#9fb0e8'); g.addColorStop(1, warm ? '#9c6434' : '#3a4578'); X.fillStyle = g; X.fillRect(0, 0, 1080, 1920);
    X.globalAlpha = .9; X.drawImage(blot, 0, 0); X.globalAlpha = 1;
    // ground strip
    X.fillStyle = INK; X.fillRect(0, GR, 1080, 14); grass(HX0, HX1, GR + 2, INK, 26, 9);
    X.fillStyle = 'rgba(43,26,16,.92)'; X.beginPath(); X.moveTo(0, HY1 - 150); for (let x = 0; x <= 1080; x += 40) X.lineTo(x, HY1 - 150 - Math.sin(x * .012) * 18 - hash(x) * 6); X.lineTo(1080, 1920); X.lineTo(0, 1920); X.fill();
    fn();
    X.restore();
    X.save(); hidePath(t); X.strokeStyle = 'rgba(70,40,20,.8)'; X.lineWidth = 8; X.stroke(); X.restore();
  }
  function house(x, y, s, col = INK) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = col; X.strokeStyle = col;
    X.fillRect(-150, -200, 12, 200); X.fillRect(138, -200, 12, 200); X.fillRect(-40, -200, 10, 200);
    X.beginPath(); X.moveTo(-190, -190); X.lineTo(-130, -300); X.lineTo(130, -300); X.lineTo(190, -190); X.closePath(); X.fill();
    X.strokeStyle = 'rgba(255,220,170,.35)'; X.lineWidth = 3; X.beginPath(); for (let k = 1; k < 5; k++) { X.moveTo(-190 + k * 12, -190 - k * 22); X.lineTo(190 - k * 12, -190 - k * 22); } X.stroke();
    X.fillStyle = col; for (let k = 0; k < 4; k++) { X.beginPath(); X.ellipse(-100 + k * 60, -120, 20, 10, 0, 0, Math.PI); X.fill(); X.fillRect(-122 + k * 60, -132, 44, 5); }   // hammocks
    X.restore(); }

  // ———— captions: chunk of words, white with dark shadow, key words coral ————
  const G = []; L.forEach(l => { let cur = []; l.words.forEach((w, k) => { cur.push(w); if (/[.,:!?…]$/.test(w.w) || cur.length >= 3 || k === l.words.length - 1) { G.push(cur); cur = []; } }); });
  function caption(t, y = 1560) { const g = G.find((g, i) => t >= g[0].t0 - .04 && t < (G[i + 1] ? Math.min(G[i + 1][0].t0 - .04, g[g.length - 1].t1 + .6) : g[g.length - 1].t1 + .6)); if (!g) return;
    const px = 82, ws = g.map(w => w.w.replace(/\.\.\.$/, '…')); X.save(); X.font = `700 ${px}px 'Fredoka'`; X.textBaseline = 'middle';
    const spc = px * .28, wd = ws.map(s => X.measureText(s).width), tot = wd.reduce((a, b) => a + b, 0) + spc * (ws.length - 1), sc = Math.min(1, 960 / tot); X.translate(540, y); X.scale(sc, sc); let x = -tot / 2;
    ws.forEach((s, i) => { const on = t >= g[i].t0 - .03, k = on ? clamp((t - g[i].t0 + .03) / .12) : 0, key = KEY.test(clean(g[i].w));
      X.save(); X.translate(x + wd[i] / 2, (1 - eo(k)) * 14); X.globalAlpha = on ? lerp(.35, 1, k) : .35; X.textAlign = 'center';
      X.shadowColor = 'rgba(0,0,0,.85)'; X.shadowBlur = 18; X.shadowOffsetY = 6; X.fillStyle = key && on ? PINK : '#ffffff'; X.fillText(s, 0, 0); X.restore(); x += wd[i] + spc; });
    X.restore(); }

  function stamp(t, t0, txt, col, x = 540, y = 960, rot = -.18) { const k = clamp((t - t0) / .22); if (k <= 0) return; const sc = lerp(2.2, 1, eo(k));
    grp(x, y, sc, rot, k, () => { X.font = "700 92px 'Fredoka'"; const w = X.measureText(txt).width + 70; X.strokeStyle = col; X.lineWidth = 12; X.beginPath(); X.roundRect(-w / 2, -70, w, 140, 18); X.stroke(); X.lineWidth = 4; X.beginPath(); X.roundRect(-w / 2 + 14, -56, w - 28, 112, 10); X.stroke(); tx(txt, 0, 4, 92, col, 'Fredoka', 700); }); }
  // ———————————————————— scenes ————————————————————
  const scenes = [];
  // 0 — hook: close-up of El Silbón at sunset (slow push-in), then the wide shot of him crossing the plains
  scenes.push(t => { const cut = S.sic - .25;
    if (t < cut) { llanos(t, 'sunset', t * 70); const z = 1 + .04 * t; X.save(); X.translate(540, 960); X.scale(z, z); X.translate(-540, -960);
      const m = silbonC(300, 2880, 3.1, { rim: '#ffb066', whistle: 1, eyes: null, t, ph: t * 3.4 }); whistle(t, .1, 2.2, m.mouth[0] + 10, m.mouth[1] - 20, '#ffe6c4', 1, 5, .9, 1.2); X.restore(); return; }
    const z = 1 + .04 * (t - cut); X.save(); X.translate(540, 1000); X.scale(z, z); X.translate(-540, -1000); llanos(t, 'sunset', t * 8);
    const sx = 330 + (t - cut) * 40; silbonC(sx, HZ + 96, .36, { ph: t * 3.2, rim: '#ffb066', t }); X.save(); X.globalAlpha = .25; X.translate(0, 2 * (HZ + 98)); X.scale(1, -1); silbon(sx, HZ + 96, .36, { ph: t * 3.2, col: '#3a1442' }); X.restore();
    foreground(t, 0); X.restore(); });
  // 1 — moonlit dock: the boy alone; the notes come from far away… then he is right behind
  scenes.push(t => { const z = 1 + .1 * eo(clamp((t - S.gia) / 1.2)); X.save(); X.translate(540, 1300); X.scale(z, z); X.translate(-540, -1300); llanos(t, 'night', 0);
    if (t < S.gia) whistle(t, S.lont - .2, S.gia, 120, HZ - 60, '#cfd8ff', 1, 5, .4, .55);
    X.fillStyle = '#5a4436'; X.fillRect(-100, 1380, 1300, 34); X.fillStyle = '#3c2c24'; X.fillRect(-100, 1414, 1300, 12); for (let k = 0; k < 9; k++) X.fillRect(-60 + k * 150, 1300, 18, 330);
    const ap = eo(clamp((t - S.gia + .05) / .5)); if (ap > 0) { X.save(); X.globalAlpha = ap; silbonC(330 - (1 - ap) * 80, 1392, .8, { rim: '#8fa4ff', eyes: '#ff3b4f', arm: t > S.te - .2 ? eo(clamp((t - S.te + .2) / .5)) * .75 : 0, t }); X.restore(); }
    boy(660, 1390, 1, t, { look: t > S.te + .1 ? -1 : .3, scared: t > S.te + .1 });
    reeds(-40, 1120, 1450, '#060920', '#5a6cc8', 120, 3, t); X.fillStyle = 'rgba(6,9,32,.75)'; X.fillRect(-400, 1440, 1900, 900);
    X.restore(); const fl = clamp(1 - (t - S.te) / .35); if (t > S.te && fl > 0) { X.fillStyle = `rgba(200,20,40,${fl * .35})`; X.fillRect(-400, -400, 1900, 2800); } });
  // 2 — threat-level dossier card
  scenes.push(t => { const t0 = T.card - .15; X.fillStyle = '#2a1428'; X.fillRect(-400, -400, 1900, 2800);
    const rg = X.createRadialGradient(540, 900, 100, 540, 900, 1100); rg.addColorStop(0, 'rgba(90,30,70,.5)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = rg; X.fillRect(0, 0, 1080, 1920);
    X.strokeStyle = '#c9a25a'; X.lineWidth = 4; X.beginPath(); X.moveTo(40, 110); X.lineTo(1040, 110); X.stroke();
    X.save(); X.strokeStyle = '#c9a25a'; X.lineWidth = 6; X.setLineDash([10, 6]); X.beginPath(); X.moveTo(300, 1830); X.lineTo(1080, 1830); X.stroke(); X.restore();
    popIn(t, t0 + .05, 540, 230, () => { const g = X.createLinearGradient(0, -60, 0, 60); g.addColorStop(0, '#ffe1c4'); g.addColorStop(1, '#f0a878'); X.font = "700 130px 'Fredoka'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.shadowColor = 'rgba(0,0,0,.6)'; X.shadowBlur = 20; X.shadowOffsetY = 8; X.fillStyle = g; X.fillText('EL SILBÓN', 0, 0); });
    popIn(t, S.fis - .1, 540, 330, () => tx('[ IL FISCHIATORE ]', 0, 0, 50, '#ff4f5e', 'Fredoka', 700));
    tx('LIVELLO DI MINACCIA', 540, 395, 24, '#ff7a4a', 'JB Mono');
    box(150, 422, 780, 56, 4, '#0c0710'); X.strokeStyle = '#f4ece0'; X.lineWidth = 4; X.strokeRect(150, 422, 780, 56);
    const fillN = Math.floor(26 * eio(clamp((t - S.sil + .4) / 1.1))); for (let k = 0; k < fillN; k++) { const c = k < 13 ? '#2fcf5b' : k < 19 ? '#f5d42a' : '#ff3340'; box(162 + k * 29.4, 432, 24, 36, 2, c); }
    if (fillN >= 26) popIn(t, S.sil + .75, 540, 520, () => tx('LETALE', 0, 0, 40, '#fff', 'Fredoka', 700), -.02);
    // chili string (left) and coiled whip (right)
    X.strokeStyle = '#5a8a3a'; X.lineWidth = 5; X.beginPath(); X.moveTo(70, 560); X.lineTo(70, 980); X.stroke();
    for (let k = 0; k < 9; k++) { const yy = 600 + k * 44, sd = k % 2 ? 1 : -1; X.fillStyle = k % 3 ? '#d92a2a' : '#b51d22'; X.save(); X.translate(70 + sd * 6, yy); X.rotate(sd * .9); X.beginPath(); X.ellipse(sd * 24, 0, 30, 11, 0, 0, TAU); X.fill(); X.restore(); }
    X.strokeStyle = '#8a5a2e'; X.lineWidth = 10; X.beginPath(); X.ellipse(1020, 700, 30, 70, 0, 0, TAU); X.stroke(); X.strokeStyle = '#c99a5a'; X.lineWidth = 4; X.beginPath(); X.ellipse(1020, 700, 22, 60, 0, 0, TAU); X.stroke();
    // portrait
    X.save(); X.beginPath(); X.rect(150, 570, 780, 760); X.clip(); sky([[0, '#2a1446'], [.3, '#5a2266'], [.42, '#c8455a'], [.5, '#f6894a'], [.6, '#3a1a4c']]);
    cloudBand(700, 'rgba(70,32,100,.8)', t, 2, 60); for (let k = 0; k < 6; k++) palmC(140 + k * 170, 1250, 300 + hash(k) * 100, '#3a1442', k, Math.sin(t + k) * .4);
    const br = Math.sin(t * 1.6) * 6, s = 1 + .03 * clamp((t - t0) / 3); X.translate(540, 1010 + br); X.scale(s, s);
    X.fillStyle = PAL.shirt; X.beginPath(); X.moveTo(-330, 330); X.quadraticCurveTo(-260, 150, -70, 130); X.lineTo(90, 130); X.quadraticCurveTo(270, 150, 340, 330); X.fill();
    X.fillStyle = PAL.skin; X.beginPath(); X.moveTo(-70, 130); X.lineTo(-40, 330); X.lineTo(60, 330); X.lineTo(90, 130); X.fill(); X.strokeStyle = PAL.skinD; X.lineWidth = 6; for (let k = 0; k < 3; k++) { X.beginPath(); X.moveTo(-36, 190 + k * 40); X.quadraticCurveTo(10, 205 + k * 40, 56, 190 + k * 40); X.stroke(); }
    X.strokeStyle = PAL.strap; X.lineWidth = 22; X.beginPath(); X.moveTo(-250, 330); X.quadraticCurveTo(-200, 160, -120, 140); X.stroke();
    X.fillStyle = PAL.skin; X.beginPath(); X.moveTo(-100, -130); X.quadraticCurveTo(-118, 60, -40, 150); X.lineTo(60, 150); X.quadraticCurveTo(122, 60, 106, -130); X.closePath(); X.fill();
    X.fillStyle = PAL.skinL; X.beginPath(); X.moveTo(-10, -60); X.lineTo(14, 40); X.lineTo(0, 50); X.fill(); X.fillStyle = PAL.skinD; X.beginPath(); X.moveTo(-70, 0); X.quadraticCurveTo(-86, 70, -44, 100); X.lineTo(-34, 30); X.fill(); X.beginPath(); X.moveTo(76, 0); X.quadraticCurveTo(92, 70, 50, 100); X.lineTo(40, 30); X.fill();
    X.fillStyle = '#18121c'; X.beginPath(); X.ellipse(-44, -42, 34, 22, .15, 0, TAU); X.ellipse(50, -42, 34, 22, -.15, 0, TAU); X.fill();
    const eg = .5 + .5 * clamp((t - S.sil) / .4); glow('#ff3b4f', 30 * eg, () => { X.fillStyle = `rgba(255,70,80,${eg})`; X.beginPath(); X.arc(-40, -40, 8, 0, TAU); X.arc(46, -40, 8, 0, TAU); X.fill(); });
    X.strokeStyle = PAL.skinD; X.lineWidth = 5; X.beginPath(); X.moveTo(-36, 104); X.quadraticCurveTo(10, 96, 50, 104); X.stroke();
    X.strokeStyle = PAL.hair; X.lineWidth = 8; for (const sx_ of [-1, 1]) for (let k = 0; k < 4; k++) { X.beginPath(); X.moveTo(sx_ * (82 + k * 10), -110); X.quadraticCurveTo(sx_ * (100 + k * 12), 20, sx_ * (92 + k * 14) + Math.sin(t * 2 + k) * 5, 170 + hash(k) * 50); X.stroke(); }
    X.fillStyle = PAL.hat; X.beginPath(); X.ellipse(0, -132, 330, 56, 0, 0, TAU); X.fill(); X.fillStyle = PAL.hatL; X.beginPath(); X.ellipse(0, -142, 330, 46, 0, Math.PI, TAU); X.fill(); X.fillStyle = PAL.hat; X.beginPath(); X.ellipse(0, -136, 320, 44, 0, Math.PI, TAU); X.fill();
    X.fillStyle = PAL.hat; X.beginPath(); X.roundRect(-140, -310, 280, 180, [90, 90, 10, 10]); X.fill(); X.fillStyle = PAL.hatD; X.fillRect(-140, -170, 280, 26);
    X.strokeStyle = '#d8c8b8'; X.lineWidth = 5; for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) { X.beginPath(); X.moveTo(-30 + k * 15, -270 + r * 34); X.lineTo(-30 + k * 15, -248 + r * 34); X.stroke(); }
    X.restore(); X.strokeStyle = '#120a12'; X.lineWidth = 8; X.strokeRect(150, 570, 780, 760);
    popIn(t, S.lla - .1, 540, 1385, () => tx('VENEZUELA · LOS LLANOS', 0, 0, 32, '#ff7a4a', 'JB Mono'));
    popIn(t, S.fis, 540, 1432, () => tx('SE LO SENTI LONTANO, È VICINO', 0, 0, 30, '#ff7a4a', 'JB Mono'));
    // bones + skull ornament
    X.strokeStyle = '#f2ece2'; X.lineWidth = 9; X.lineCap = 'round'; [[120, 400], [680, 960]].forEach(([a, b]) => { X.beginPath(); X.moveTo(a, 1720); X.lineTo(b - 60, 1720); X.quadraticCurveTo(b - 20, 1690, b, 1730); X.stroke(); X.fillStyle = '#f2ece2'; X.beginPath(); X.arc(a, 1712, 10, 0, TAU); X.arc(a, 1728, 10, 0, TAU); X.fill(); });
    X.fillStyle = '#f2ece2'; X.beginPath(); X.arc(540, 1705, 46, 0, TAU); X.fill(); X.fillRect(512, 1730, 56, 34); X.fillStyle = '#2a1428'; X.beginPath(); X.arc(522, 1702, 12, 0, TAU); X.arc(558, 1702, 12, 0, TAU); X.fill();
    [460, 620].forEach(xx => { X.fillStyle = '#f2ece2'; X.beginPath(); X.moveTo(xx - 14, 1730); X.lineTo(xx - 8, 1708); X.lineTo(xx, 1722); X.lineTo(xx + 8, 1708); X.lineTo(xx + 14, 1730); X.fill(); }); });
  // 3 — puppets: he walks to a house, puts the sack down, counts (tally marks)
  const tally = (t, t0, n, x, y, step, col = CORAL) => { for (let k = 0; k < n; k++) { const tk = t0 + k * step; if (t < tk) break; const a = eo(clamp((t - tk) / .12)); X.strokeStyle = col; X.lineWidth = 9; X.lineCap = 'round';
      const g = Math.floor(k / 5), i = k % 5, gx = x + g * 120; X.beginPath(); if (i < 4) { X.moveTo(gx + i * 22, y); X.lineTo(gx + i * 22 + 4, y - 70 * a); } else { X.moveTo(gx - 10, y - 20); X.lineTo(gx - 10 + 96 * a, y - 20 - 34 * a); } X.stroke(); } };
  const crouchAt = t => eo(clamp((t - S.sac + .2) / .5));
  function sackScene(t, inner) { theatre(t, () => { house(760, GR, 1.15); const wx = Math.min(470, 120 + (t - T.walk + .3) * 260), cr = crouchAt(t), walking = wx < 470;
      const bx = 520, by = GR - 70;
      if (cr > .5) { X.fillStyle = INK; X.beginPath(); X.ellipse(bx, by + 10, 105 * (1 + .04 * Math.sin(t * 3)), 80, 0, Math.PI, TAU); X.fill(); X.beginPath(); X.ellipse(bx, by + 10, 105, 20, 0, 0, Math.PI); X.fill(); X.beginPath(); X.moveTo(bx - 20, by - 66); X.lineTo(bx, by - 96); X.lineTo(bx + 24, by - 64); X.fill(); }
      silbon(wx - 120, GR + 4, .82, { ph: walking ? t * 7 : 0, crouch: cr, bag: cr < .5 ? 1 : 0, arm: cr > .5 ? .2 + .15 * Math.sin(t * 10) : 0 });
      if (inner) inner(bx, by); }); }
  scenes.push(t => { sackScene(t); tally(t, S.conta + .05, 9, 150, 380, (S.uno2 + .3 - S.conta) / 9); });
  // 4 — "non ci sono ossa": the sack opens, bones rise… and get crossed out
  scenes.push(t => { sackScene(t, (bx, by) => { const op = eo(clamp((t - S.nel + .1) / .4));
      for (let k = 0; k < 3; k++) { const rise = eo(clamp((t - S.nel - k * .15) / .5)) * (1 - eo(clamp((t - S.ossa - .25) / .3))); X.save(); X.translate(bx - 50 + k * 50, by - 70 - rise * (110 + k * 30)); X.rotate(-.4 + k * .4); X.globalAlpha = rise;
        X.fillStyle = INK; X.fillRect(-40, -8, 80, 16); [[-40, -8], [-40, 8], [40, -8], [40, 8]].forEach(([a, b]) => { X.beginPath(); X.arc(a, b, 12, 0, TAU); X.fill(); }); X.restore(); }
      const kx = eo(clamp((t - S.ossa + .05) / .25)); if (kx > 0) { X.save(); X.globalAlpha = 1 - eo(clamp((t - S.ossa - .5) / .3)); X.strokeStyle = CORAL; X.lineWidth = 22; X.lineCap = 'round';
        X.beginPath(); X.moveTo(bx - 120, by - 330); X.lineTo(bx - 120 + 240 * kx, by - 330 + 240 * kx); X.moveTo(bx + 120, by - 330); X.lineTo(bx + 120 - 240 * kx, by - 330 + 240 * kx); X.stroke(); X.restore(); }
      if (op > 0 && t > S.qa) popIn(t, S.qa + .1, bx, by - 470, () => tx('?', 0, 0, 160, INK, 'IM Fell English')); });
    tally(t, -10, 9, 150, 380, .01); });
  // 5 — "ci sono cinquanta euro": gold light out of the sack, +50 €
  scenes.push(t => { const t0 = S.c50 - .35; sackScene(t, (bx, by) => { const k = eo(clamp((t - t0) / .4));
      X.save(); X.globalCompositeOperation = 'lighter'; for (let r = 0; r < 9; r++) { const a = -Math.PI / 2 + (r - 4) * .2 + Math.sin(t * 2 + r) * .03; X.fillStyle = `rgba(255,200,80,${.16 * k})`; X.beginPath(); X.moveTo(bx, by - 60); X.lineTo(bx + Math.cos(a - .05) * 1400, by - 60 + Math.sin(a - .05) * 1400); X.lineTo(bx + Math.cos(a + .05) * 1400, by - 60 + Math.sin(a + .05) * 1400); X.fill(); }
      const rg = X.createRadialGradient(bx, by - 60, 10, bx, by - 60, 420 * k + 1); rg.addColorStop(0, `rgba(255,230,150,${.8 * k})`); rg.addColorStop(1, 'rgba(255,180,60,0)'); X.fillStyle = rg; X.fillRect(0, 0, 1080, 1920); X.restore();
      for (let j = 0; j < 10; j++) { const u = t - t0 - j * .06; if (u < 0) continue; const h = Math.min(1, u / .8); coin3(bx + Math.sin(j * 2.3) * 160 * h, by - 80 - h * (220 + hash(j) * 260) + Math.max(0, u - .8) * 40, 30, u * 7 + j, clamp(2.4 - u)); } });
    tally(t, -10, 9, 150, 380, .01);
    const k = sp(t, S.c50 - .1, 9, .45); grp(540, 520, lerp(.3, 1, clamp(k)), -.03, clamp(k * 3), () => { X.fillStyle = 'rgba(43,26,16,.9)'; X.beginPath(); X.roundRect(-290, -130, 580, 260, 40); X.fill(); glow('#ffb020', 60, () => odo(count(t, S.c50 - .1, .7, 0, 50), 0, 0, 220, GOLD, { pre: '+' })); });
    burst(t, S.c50 + .25, 540, 520, 40, [GOLD, '#fff2b0', CORAL, '#fff'], 900, 5); });
  // 6 — how: a bank (no name) · friend code · purchase ≥10 € with the card → +50 €
  function badge(t, t0, x, y, label, draw) { const k = sp(t, t0, 11, .45); if (k <= 0) return; grp(x, y, lerp(.3, 1, clamp(k)), 0, clamp(k * 3), () => {
      X.strokeStyle = CORAL; X.lineWidth = 7; X.beginPath(); X.arc(0, 0, 92, 0, TAU); X.stroke(); X.fillStyle = 'rgba(255,90,110,.12)'; X.fill(); draw(); tx(label, 0, 140, 34, INK, 'Lilita One'); }); }
  scenes.push(t => { const t0 = T.how - .15; theatre(t, () => {
      // market stall + the tall man paying with a card
      X.fillStyle = INK; X.fillRect(640, GR - 260, 14, 260); X.fillRect(960, GR - 260, 14, 260); X.fillRect(620, GR - 120, 380, 18); X.fillRect(640, GR - 120, 330, 120);
      X.beginPath(); for (let k = 0; k <= 6; k++) { const xx = 610 + k * 65; X.lineTo(xx, GR - 300); X.lineTo(xx + 32, GR - 268); } X.lineTo(1000, GR - 330); X.lineTo(610, GR - 330); X.fill();
      const pay = eo(clamp((t - S.carta + .3) / .4)), m = silbon(250, GR + 4, .55, { ph: 0, arm: pay * .7, bag: 1 });
      if (pay > 0) { X.save(); X.translate(m.hand[0] + 20, m.hand[1] - 10); X.rotate(-.3); X.fillStyle = GOLD; glow(GOLD, 30 * pay, () => { X.beginPath(); X.roundRect(-46, -30, 92, 60, 8); X.fill(); }); X.fillStyle = INK; X.fillRect(-46, -14, 92, 10); X.restore(); }
      if (t > S.carta + .2) { const u = t - S.carta - .2; for (let r = 0; r < 3; r++) { const rr = ((u * 1.4 + r / 3) % 1); X.strokeStyle = `rgba(255,90,110,${1 - rr})`; X.lineWidth = 5; X.beginPath(); X.arc(700, GR - 160, 30 + rr * 70, -1, 1); X.stroke(); } }
      // mystery bank card at top
      popIn(t, S.banca - .15, 540, 330, () => { X.fillStyle = 'rgba(43,26,16,.9)'; X.beginPath(); X.roundRect(-300, -80, 600, 160, 24); X.fill(); tx('ESISTE UNA BANCA…', 0, -22, 46, HIDE, 'Lilita One'); tx('? ? ? ?', 0, 34, 44, CORAL, 'JB Mono'); });
      badge(t, S.cod - .1, 250, 560, 'CODICE AMICO', () => { X.save(); X.rotate(-.1); X.fillStyle = INK; X.beginPath(); X.roundRect(-58, -34, 116, 68, 10); X.fill(); tx('B26…', 0, 2, 28, HIDE, 'JB Mono'); X.restore(); });
      badge(t, S.acq - .1, 540, 560, 'ACQUISTO ≥ 10 €', () => { X.fillStyle = INK; X.beginPath(); X.roundRect(-60, -38, 120, 76, 10); X.fill(); X.fillStyle = HIDE; X.fillRect(-60, -20, 120, 12); X.fillRect(-44, 10, 36, 10); });
      badge(t, S.guad - .1, 830, 560, 'CI GUADAGNI', () => glow(GOLD, 20, () => tx('+50 €', 0, 4, 52, '#b06d00', 'Anton')));
      if (t > S.g50) burst(t, S.g50, 830, 560, 30, [GOLD, CORAL, '#fff'], 700, 8);
    }); });
  // 7 — he whistles his code; every friend who uses it +50, up to 100 friends = 5.000 €
  scenes.push(t => { const tG = S.ogni - .2, gk = eo(clamp((t - tG) / .45));
    theatre(t, () => { const m = silbon(240, GR + 4, .82, { ph: 0, whistle: 1, arm: .15 }); whistle(t, S.fisc - .3, S.ogni, m.mouth[0], m.mouth[1], CORAL, 1, 10, 2.2, 1.1);
      house(820, GR, .8); X.fillStyle = 'rgba(255,210,120,.0)'; }, 540);
    if (gk > 0) { X.save(); X.globalAlpha = gk; theatre(t, () => {
        const T = gridTimes(S.ogni + .3, S.alt + .05, S.cen - .05, 1.0); X.save(); peopleGrid(t, 540, 800, 68, T, [INK, '#5a3519', INK, '#7a4a22']); X.restore();
        X.save(); for (let k = 0; k < 100; k++) if (t >= T[k] && t < T[k] + .5) { const cx = 540 + ((k % 10) - 4.5) * 68, cy = 800 + (Math.floor(k / 10) - 4.5) * 68; X.globalAlpha = 1 - (t - T[k]) / .5; X.fillStyle = GOLD; X.beginPath(); X.arc(cx, cy, 30 + (t - T[k]) * 60, 0, TAU); X.fill(); } X.restore();
        const v = t < S.alt ? count(t, S.ogni + .3, .4, 0, 50) : t < S.cen ? count(t, S.alt, .4, 50, 100) : count(t, S.cen, Math.max(.6, S.cinq + .2 - S.cen), 100, 5000);
        X.fillStyle = 'rgba(43,26,16,.92)'; X.beginPath(); X.roundRect(190, 280, 700, 150, 30); X.fill(); odo(v, 540, 356, 112, GOLD, { pre: '+', glowc: '#ffb020' });
        if (t > S.cinq - .2) popIn(t, S.cinq - .2, 540, 1330, () => { X.fillStyle = CORAL; X.beginPath(); X.roundRect(-330, -52, 660, 104, 52); X.fill(); tx('100 AMICI = 5.000 €', 0, 4, 56, '#fff', 'Anton'); }, -.02);
      }, 540); X.restore(); }
    if (t > S.cinq) burst(t, S.cinq, 540, 360, 46, [GOLD, CORAL, '#fff2b0', '#fff'], 1000, 11); });
  // 8 — back on the plains at night: he whistles all night long, golden notes over the lagoon
  scenes.push(t => { const u = t - S.ecco + .2; llanos(t, 'night', u * 30); const sx = 240 + u * 70, m = silbonC(sx, HZ + 96, .42, { ph: u * 4, eyes: '#ff3b4f', whistle: 1, rim: '#8fa4ff', t });
    X.save(); X.globalAlpha = .22; X.translate(0, 2 * (HZ + 98)); X.scale(1, -1); silbon(sx, HZ + 96, .42, { ph: u * 4, col: '#0c1340' }); X.restore();
    whistle(t, S.ecco - .2, S.ecco + 2.6, m.mouth[0], m.mouth[1] - 20, GOLD, 1, 12, .9, 1); foreground(t, 1); });
  // 9 — "se senti il fischio… non scappare": the boy turns, El Silbón holds out a glowing card
  scenes.push(t => { llanos(t, 'night', 0); X.fillStyle = '#5a4436'; X.fillRect(-100, 1380, 1300, 34); X.fillStyle = '#3c2c24'; X.fillRect(-100, 1414, 1300, 12); for (let k = 0; k < 9; k++) X.fillRect(-60 + k * 150, 1300, 18, 330);
    const k = eo(clamp((t - S.scap + .2) / .5)), m = silbonC(320, 1392, .8, { rim: '#8fa4ff', eyes: '#ffd27a', arm: .55 * k, whistle: 1, t });
    if (k > 0) { const [hx, hy] = m.hand; glow(GOLD, 40, () => { X.save(); X.translate(hx + 24, hy - 14); X.rotate(-.2); X.globalAlpha = k; X.fillStyle = GOLD; X.beginPath(); X.roundRect(-46, -30, 92, 60, 8); X.fill(); X.fillStyle = '#6b4300'; X.fillRect(-46, -14, 92, 10); X.restore(); }); }
    boy(700, 1390, 1, t, { look: -1, scared: t < S.scap });
    whistle(t, S.quindi, S.scap, 380, 980, '#cfd8ff', 1, 5, .6, .7);
    reeds(-40, 1120, 1450, '#060920', '#5a6cc8', 120, 3, t); X.fillStyle = 'rgba(6,9,32,.75)'; X.fillRect(-400, 1440, 1900, 900); });

  // ———— flat cartoon people for the village scenes (round heads, simple faces) ————
  function pp(x, y, s, t, o = {}) { const ph = o.walk ? t * 9 : 0, b = o.walk ? Math.abs(Math.sin(ph)) * 5 : 0, talk = o.talk ? Math.abs(Math.sin(t * 15)) : 0;
    X.save(); X.translate(x, y - b); X.scale(s * (o.dir || 1), s); X.lineCap = 'round';
    X.strokeStyle = o.pants || '#2c3550'; X.lineWidth = 16; [-1, 1].forEach(k => { const a = Math.sin(ph + (k > 0 ? Math.PI : 0)) * .45; X.beginPath(); X.moveTo(k * 9, -70); X.lineTo(k * 9 + Math.sin(a) * 66, -70 + Math.cos(a) * 66); X.stroke(); });
    X.fillStyle = '#231a14'; [-1, 1].forEach(k => { const a = Math.sin(ph + (k > 0 ? Math.PI : 0)) * .45; X.beginPath(); X.ellipse(k * 9 + Math.sin(a) * 66 + 6, -70 + Math.cos(a) * 66, 13, 7, 0, 0, TAU); X.fill(); });
    X.fillStyle = o.top || '#3f6fd8'; X.beginPath(); X.roundRect(-30, -165, 60, 100, 16); X.fill(); if (o.scarf) { X.fillStyle = o.scarf; X.beginPath(); X.moveTo(-24, -165); X.lineTo(24, -165); X.lineTo(0, -138); X.fill(); }
    const arm = o.arm || 0; X.strokeStyle = o.top || '#3f6fd8'; X.lineWidth = 14; X.beginPath(); X.moveTo(22, -150); X.lineTo(22 + 26 + arm * 20, -110 - arm * 70); X.stroke(); X.beginPath(); X.moveTo(-22, -150); X.lineTo(-30 - Math.sin(ph) * 10, -100); X.stroke();
    X.fillStyle = o.skin || '#f3f0ea'; X.beginPath(); X.arc(22 + 26 + arm * 20, -110 - arm * 70, 8, 0, TAU); X.fill();
    X.fillStyle = o.skin || '#f3f0ea'; X.beginPath(); X.arc(0, -205, 42, 0, TAU); X.fill(); X.strokeStyle = 'rgba(0,0,0,.25)'; X.lineWidth = 3; X.stroke();
    X.fillStyle = '#1a1410'; X.beginPath(); X.arc(8, -210, 4.5, 0, TAU); X.arc(26, -210, 4.5, 0, TAU); X.fill();
    X.strokeStyle = '#1a1410'; X.lineWidth = 3; X.beginPath(); if (talk > .3) X.ellipse(18, -186, 6, 3 + talk * 5, 0, 0, TAU); else X.arc(18, -192, 7, .2, Math.PI - .2); X.stroke();
    if (o.stache) { X.fillStyle = '#e8e4dc'; X.beginPath(); X.ellipse(18, -194, 15, 5, 0, 0, TAU); X.fill(); X.fillStyle = '#d8d2c6'; X.beginPath(); X.arc(-34, -212, 12, 0, TAU); X.fill(); }
    if (o.hat === 'straw') { X.fillStyle = '#f2c14e'; X.beginPath(); X.ellipse(0, -238, 64, 12, 0, 0, TAU); X.fill(); X.beginPath(); X.roundRect(-32, -280, 64, 42, [20, 20, 4, 4]); X.fill(); X.fillStyle = '#c4313d'; X.fillRect(-32, -252, 64, 8); }
    if (o.hat === 'cap') { X.fillStyle = '#e8743a'; X.beginPath(); X.arc(0, -222, 40, Math.PI, TAU); X.fill(); X.fillRect(10, -226, 52, 10); }
    if (o.hat === 'llanero') { X.fillStyle = '#efe9da'; X.beginPath(); X.ellipse(0, -236, 70, 13, 0, 0, TAU); X.fill(); X.beginPath(); X.roundRect(-34, -282, 68, 48, [14, 14, 3, 3]); X.fill(); X.fillStyle = '#2a2420'; X.fillRect(-34, -250, 68, 9); }
    X.restore(); }
  function rain(t, a = .35, ang = .18) { X.strokeStyle = `rgba(220,235,255,${a})`; X.lineWidth = 2.5; X.beginPath(); for (let k = 0; k < 140; k++) { const x = (hash(k) * 1300 + t * 260 * ang) % 1300 - 100, y = (hash(k * 7) * 2100 + t * 1500) % 2100 - 100; X.moveTo(x, y); X.lineTo(x - 22 * ang * 4, y + 44); } X.stroke(); }

  // 12 — map of Venezuela (dark grid, red country, labels), zooming in on Los Llanos
  const VE = [[-73.3, 9.2], [-72.8, 10.4], [-72, 11.2], [-71.9, 11.6], [-71.3, 11.8], [-71.5, 10.9], [-71.2, 10.9], [-70.2, 11.5], [-70, 12.2], [-69.6, 11.5], [-68.4, 11.2], [-68, 10.6], [-66.2, 10.6], [-65, 10.1], [-64.3, 10.4], [-63, 10.7], [-62.2, 10.6], [-61.9, 10], [-61, 9.8], [-60.6, 8.6], [-59.8, 8.3], [-60.5, 7.8], [-60.3, 7.1], [-61.1, 6.7], [-61.4, 5.9], [-60.7, 5.2], [-61, 4.5], [-62.8, 4], [-63.1, 3.8], [-64.2, 4.1], [-64.6, 4.1], [-64, 2.5], [-64.4, 1.5], [-65.4, .9], [-66.3, .7], [-66.9, 1.2], [-67.3, 2], [-67.8, 2.8], [-67.3, 3.4], [-67.8, 4.3], [-67.8, 5.6], [-67.4, 6.1], [-69.4, 6.1], [-70.1, 7], [-71, 7], [-72, 7.3], [-72.4, 8], [-72.8, 9.1]];
  scenes[12] = t => { const t0 = B.T.map, k = eio(clamp((t - t0 - .2) / 1.3)), z = lerp(1, 2.1, k), P0 = (lo, la) => [(lo + 67) * 78, (8.2 - la) * 78];
    X.fillStyle = '#17111a'; X.fillRect(-400, -400, 1900, 2800); X.strokeStyle = 'rgba(255,255,255,.04)'; X.lineWidth = 2; for (let g = 0; g < 1920; g += 60) { X.beginPath(); X.moveTo(0, g); X.lineTo(1080, g); X.moveTo(g, 0); X.lineTo(g, 1920); X.stroke(); }
    X.save(); X.translate(540, 1000); X.scale(z, z); const [lx, ly] = P0(-67.4, 8.1); X.translate(-lerp(P0(-66.2, 6.6)[0], lx, k), -lerp(P0(-66.2, 6.6)[1], ly, k));
    X.fillStyle = '#241a22'; X.beginPath(); X.moveTo(...P0(-79, 0)); [[-73.3, 9.2], [-72.8, 10.4], [-72, 11.2], [-71.9, 11.6], [-74, 11.3], [-76, 9], [-79, 7]].forEach(p => X.lineTo(...P0(...p))); X.closePath(); X.fill();   // Colombia (rough)
    X.beginPath(); X.moveTo(...P0(-69, -6)); [[-67.3, 2], [-66.3, .7], [-64.4, 1.5], [-64, 2.5], [-64.6, 4.1], [-62.8, 4], [-61, 4.5], [-58, 3], [-55, -6]].forEach(p => X.lineTo(...P0(...p))); X.closePath(); X.fill();   // Brazil (rough)
    X.save(); X.shadowColor = 'rgba(255,80,70,.7)'; X.shadowBlur = 30; X.beginPath(); VE.forEach((p, i) => X[i ? 'lineTo' : 'moveTo'](...P0(...p))); X.closePath(); const gr = X.createLinearGradient(0, -300, 0, 400); gr.addColorStop(0, '#8a2626'); gr.addColorStop(1, '#4a1418'); X.fillStyle = gr; X.fill(); X.restore();
    X.strokeStyle = '#ff5a4a'; X.lineWidth = 4 / z; X.beginPath(); VE.forEach((p, i) => X[i ? 'lineTo' : 'moveTo'](...P0(...p))); X.closePath(); X.stroke();
    X.fillStyle = '#17111a'; X.beginPath(); X.ellipse(...P0(-71.6, 9.8), 34, 58, .2, 0, TAU); X.fill(); X.stroke();
    const pulse = .5 + .5 * Math.sin(t * 5); X.fillStyle = `rgba(255,120,90,${.12 + .1 * pulse * k})`; X.beginPath(); X.ellipse(lx, ly, 190, 110, -.2, 0, TAU); X.fill();
    const lab = (s, lo, la, dot) => { const [x, y] = P0(lo, la); if (dot) { X.fillStyle = '#fff'; X.beginPath(); X.arc(x, y, 5 / z, 0, TAU); X.fill(); } X.save(); X.translate(x, y + (dot ? 26 / z : 0)); X.scale(1 / z, 1 / z); tx(s, 0, 0, 26, '#f2e6e0', 'JB Mono', 700); X.restore(); };
    lab('MAR DEI CARAIBI', -66.5, 12.6); lab('CARACAS', -66.9, 10.5, 1); lab('MARACAIBO', -71.64, 10.65, 1); lab('LOS LLANOS', -67.4, 8.1);
    X.restore();
    popIn(t, t0, 540, 170, () => { tx('VENEZUELA', 0, 0, 78, '#fff', 'Fredoka', 700); X.fillStyle = '#ff5a4a'; X.fillRect(-90, 50, 180, 6); tx('LOS LLANOS · LE PIANURE', 0, 96, 28, '#f2e6e0', 'JB Mono', 700); }); };

  // 13 — the house in the Llanos, rainy season: thatched roof, the grandfather at the door, the boys arrive
  function houseOut(t) { sky([[0, '#5d84aa'], [.35, '#8fb0cc'], [.5, '#b7cde0'], [1, '#b7cde0']]); for (let k = 0; k < 6; k++) palmC(80 + k * 190, 620, 220 + hash(k) * 80, '#3d7684', k, Math.sin(t + k) * .4);
    X.fillStyle = '#e9e5da'; X.fillRect(0, 880, 640, 360); X.fillStyle = '#9fbea9'; X.fillRect(640, 880, 440, 360); X.strokeStyle = 'rgba(40,70,50,.35)'; X.lineWidth = 3; for (let x = 660; x < 1080; x += 34) { X.beginPath(); X.moveTo(x, 880); X.lineTo(x, 1240); X.stroke(); }
    X.fillStyle = '#2f6aa0'; X.fillRect(0, 1160, 1080, 80); X.strokeStyle = 'rgba(0,0,0,.15)'; X.beginPath(); X.moveTo(120, 920); X.lineTo(150, 1000); X.moveTo(520, 950); X.lineTo(500, 1040); X.stroke();
    X.fillStyle = '#c9a45c'; X.beginPath(); X.moveTo(-80, 920); X.lineTo(60, 560); X.lineTo(1020, 560); X.lineTo(1160, 920); for (let x = 1160; x >= -80; x -= 40) X.lineTo(x, 920 + (x / 40 % 2 ? 22 : 6)); X.closePath(); X.fill();
    X.strokeStyle = '#9c7a3c'; X.lineWidth = 3; for (let k = 0; k < 70; k++) { const x = -60 + k * 18; X.beginPath(); X.moveTo(x + (x - 540) * -.15, 590 + hash(k) * 40); X.lineTo(x, 900 + hash(k + 3) * 20); X.stroke(); }
    X.strokeStyle = '#7a5a2a'; X.lineWidth = 5; for (let k = 0; k < 10; k++) { const x = 90 + k * 100; X.beginPath(); X.moveTo(x - 22, 570); X.lineTo(x, 540); X.lineTo(x + 22, 570); X.stroke(); }
    X.fillStyle = '#2b2622'; X.fillRect(230, 960, 140, 280); X.fillStyle = '#4a3020'; X.fillRect(222, 952, 156, 10); X.fillRect(222, 952, 10, 288); X.fillRect(368, 952, 10, 288);
    X.fillStyle = '#2b2622'; X.fillRect(770, 960, 150, 110); X.strokeStyle = '#4a3020'; X.lineWidth = 6; X.strokeRect(770, 960, 150, 110); X.beginPath(); for (let x = 800; x < 920; x += 30) { X.moveTo(x, 960); X.lineTo(x, 1070); } X.stroke();
    X.save(); X.translate(130, 1000); X.rotate(-.25); X.fillStyle = '#b08a5a'; X.fillRect(-60, -30, 120, 50); X.restore();
    X.fillStyle = '#a84a28'; X.beginPath(); X.ellipse(500, 1180, 48, 62, 0, 0, TAU); X.fill(); X.fillStyle = '#7a3418'; X.fillRect(472, 1110, 56, 14);
    X.fillStyle = '#5a3a24'; X.fillRect(640, 1140, 120, 10); X.fillRect(650, 1140, 8, 100); X.fillRect(742, 1140, 8, 100); X.fillStyle = '#6a3a1c'; X.beginPath(); X.moveTo(650, 1140); X.quadraticCurveTo(700, 1080, 750, 1140); X.fill();
    X.fillStyle = '#6e5038'; X.fillRect(-100, 1240, 1300, 190); X.fillStyle = '#3c4c6a'; X.beginPath(); X.ellipse(640, 1330, 150, 22, 0, 0, TAU); X.fill();
    X.fillStyle = '#3a76ae'; X.fillRect(-100, 1430, 1300, 700); X.strokeStyle = 'rgba(255,255,255,.25)'; X.lineWidth = 3; for (let k = 0; k < 12; k++) { const yy = 1470 + k * 40, xx = (hash(k) * 1000 + t * 20) % 1200 - 100; X.beginPath(); X.moveTo(xx, yy); X.lineTo(xx + 140, yy); X.stroke(); }
    reeds(-40, 1120, 1440, '#2f7a3e', '#58a85a', 70, 4, t); }
  scenes[13] = t => { const t0 = B.T.house, z = 1 + .03 * (t - t0); X.save(); X.translate(540, 1100); X.scale(z, z); X.translate(-540, -1100); houseOut(t);
    pp(300, 1236, .95, t, { hat: 'llanero', stache: 1, top: '#f2eee6', pants: '#e8e2d6', skin: '#9a6a4a', arm: t > B.S.mateo ? .6 : 0 });
    const wx = Math.max(0, 1 - (t - t0) / 1.1); pp(760 + wx * 420, 1300, 1, t, { walk: wx > 0, dir: -1, hat: 'cap', top: '#2e9e86', pants: '#3a3a4a', skin: '#8a5a3a', arm: t > B.S.mateo ? 1 : 0 });
    pp(900 + wx * 420, 1300, 1, t, { walk: wx > 0, dir: -1, hat: 'straw', top: '#3f6fd8', scarf: '#c4313d', pants: '#26304f', skin: '#c08a5e' });
    rain(t); X.restore(); };
  // 14 — inside: cuatro and maracas, the whip, a string of chilies, the old dog asleep; the grandfather tells the story
  scenes[14] = t => { const t0 = B.T.inside, k = eio(clamp((t - t0 - .3) / 1.6)), z = lerp(1, 1.25, k); X.save(); X.translate(540, 900); X.scale(z, z); X.translate(-lerp(540, 640, k), -900);
    X.fillStyle = '#3e2c20'; X.fillRect(-200, -200, 1500, 800); X.strokeStyle = '#2a1c14'; X.lineWidth = 6; for (let k2 = -8; k2 < 22; k2++) { X.beginPath(); X.moveTo(540 + k2 * 30, -100); X.lineTo(540 + (k2 - 7) * 110, 600); X.stroke(); } for (let y = 80; y < 600; y += 90) { X.beginPath(); X.moveTo(-200, y); X.lineTo(1300, y); X.stroke(); }
    X.fillStyle = '#efe6cf'; X.fillRect(-200, 600, 1500, 420); X.fillStyle = '#2f6aa0'; X.fillRect(-200, 1020, 1500, 150); X.fillStyle = '#5a3c26'; X.fillRect(-200, 590, 1500, 14);
    X.fillStyle = '#7a5a3a'; X.fillRect(80, 715, 300, 10); X.fillRect(620, 715, 300, 10);
    X.save(); X.translate(140, 830); X.fillStyle = '#c98a3e'; X.beginPath(); X.ellipse(0, 40, 36, 46, 0, 0, TAU); X.fill(); X.fillRect(-7, -90, 14, 110); X.fillStyle = '#3a2416'; X.beginPath(); X.arc(0, 36, 11, 0, TAU); X.fill(); X.restore();
    [230, 290].forEach((x, i) => { X.strokeStyle = '#5a3a24'; X.lineWidth = 5; X.beginPath(); X.moveTo(x, 725); X.lineTo(x, 790); X.stroke(); X.fillStyle = i ? '#d65a2a' : '#c0402a'; X.beginPath(); X.arc(x, 815, 26, 0, TAU); X.fill(); });
    X.strokeStyle = '#6a3e1e'; X.lineWidth = 9; X.beginPath(); X.ellipse(670, 800, 34, 62, .1, 0, TAU); X.stroke(); X.beginPath(); X.moveTo(680, 860); X.quadraticCurveTo(700, 920, 676, 960); X.stroke();
    X.strokeStyle = '#4a8a3a'; X.lineWidth = 4; X.beginPath(); X.moveTo(770, 725); X.lineTo(770, 920); X.stroke(); for (let c = 0; c < 8; c++) { const sd = c % 2 ? 1 : -1; X.save(); X.translate(770 + sd * 4, 745 + c * 24); X.rotate(sd * 1.0); X.fillStyle = c % 3 ? '#d92a2a' : '#b51d22'; X.beginPath(); X.ellipse(sd * 20, 0, 26, 9, 0, 0, TAU); X.fill(); X.restore(); }
    X.fillStyle = '#5a3c26'; X.fillRect(840, 740, 90, 110); X.fillStyle = '#efe6cf'; X.fillRect(850, 750, 70, 90); X.fillStyle = '#8a6ab0'; X.beginPath(); X.arc(885, 790, 18, 0, TAU); X.fill(); X.fillStyle = '#3a6ab0'; X.beginPath(); X.ellipse(885, 828, 26, 14, 0, Math.PI, TAU); X.fill();
    X.fillStyle = '#5a3c26'; X.fillRect(1000, 720, 140, 220); X.fillStyle = '#efe6cf'; for (let x = 1015; x < 1140; x += 28) X.fillRect(x, 730, 12, 200);
    X.fillStyle = '#4a3020'; X.fillRect(410, 700, 160, 470); const dg = X.createLinearGradient(0, 710, 0, 1170); dg.addColorStop(0, '#c8dbe8'); dg.addColorStop(1, '#7fa6c0'); X.fillStyle = dg; X.fillRect(422, 712, 136, 458); X.save(); X.beginPath(); X.rect(422, 712, 136, 458); X.clip(); for (let k2 = 0; k2 < 3; k2++) palmC(450 + k2 * 50, 1000, 200, '#4f8a94', k2, 0); X.fillStyle = '#6e8a5a'; X.fillRect(422, 1000, 136, 170); rain(t, .5); X.restore();
    X.fillStyle = '#6b4a32'; X.fillRect(-200, 1170, 1500, 900); X.fillStyle = 'rgba(255,255,255,.12)'; X.beginPath(); X.moveTo(422, 1170); X.lineTo(558, 1170); X.lineTo(700, 1700); X.lineTo(300, 1700); X.fill();
    X.fillStyle = '#c9a45c'; X.save(); X.translate(120, 1420); X.transform(1, 0, -.4, 1, 0, 0); X.fillRect(-90, -40, 200, 90); X.restore();
    X.fillStyle = '#c9a45c'; X.beginPath(); X.ellipse(960, 1300, 130, 26, 0, 0, TAU); X.fill(); const br = Math.sin(t * 2.2) * 3;
    X.fillStyle = '#f2ece2'; X.beginPath(); X.ellipse(950, 1270 - br * .3, 80, 30 + br * .4, 0, 0, TAU); X.fill(); X.fillStyle = '#b8763a'; X.beginPath(); X.ellipse(930, 1262, 40, 22, 0, 0, TAU); X.fill(); X.beginPath(); X.arc(1030, 1268, 26, 0, TAU); X.fill(); X.fillStyle = '#8a5428'; X.beginPath(); X.ellipse(1040, 1286, 12, 22, .4, 0, TAU); X.fill();
    X.fillStyle = '#1a1410'; X.beginPath(); X.arc(1048, 1266, 3, 0, TAU); X.fill(); if (Math.sin(t * 1.3) > .2) { tx('z', 1070, 1220 - ((t * 30) % 40), 30, 'rgba(255,255,255,.7)', 'Fredoka', 700); }
    pp(150, 1250, .95, t, { hat: 'cap', top: '#2e9e86', pants: '#3a3a4a', skin: '#8a5a3a' }); pp(260, 1260, 1, t, { hat: 'straw', top: '#3f6fd8', scarf: '#c4313d', pants: '#26304f', skin: '#c08a5e' });
    pp(380, 1250, 1, t, { hat: 'llanero', stache: 1, top: '#f2eee6', pants: '#e8e2d6', skin: '#9a6a4a', talk: 1, arm: .8 + .2 * Math.sin(t * 3) });
    X.restore(); };
  // ———————————————————— timeline ————————————————————
  const CUT = B.CUT, ORDER = B.ORDER || CUT.map((_, k) => k), SAME = B.SAME || [];
  function render(t) { X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.globalCompositeOperation = 'source-over';
    let i = 0; for (let k = 0; k < CUT.length; k++) if (t >= CUT[k]) i = k;
    const tr = t - CUT[i], same = SAME.includes(i), sc = ORDER[i];
    (typeof sc === 'function' ? sc : scenes[sc])(t, { scenes, theatre, sackScene, tally, stamp });
    if (i > 0 && tr < .28 && !same) { const a = 1 - tr / .28; X.fillStyle = `rgba(0,0,0,${a * .9})`; X.fillRect(-400, -400, 1900, 2800); }
    if (B.TEASER && t < B.TEASER[2]) { const k = sp(t, B.TEASER[0], 10, .5), out = clamp((B.TEASER[2] - t) / .2); grp(540, 250, lerp(.5, 1, clamp(k)), -.02, clamp(k * 3) * out, () => {
        X.fillStyle = 'rgba(20,8,24,.78)'; X.beginPath(); X.roundRect(-400, -95, 800, 190, 34); X.fill(); X.strokeStyle = GOLD; X.lineWidth = 4; X.stroke();
        tx(B.TEASER[1][0], 0, -38, 50, '#fff', 'Fredoka', 700); glow('#ffb020', 30, () => tx(B.TEASER[1][1], 0, 36, 64, GOLD, 'Fredoka', 700)); }); }
    if (t >= END) dmEnd(t, END, 'Vuoi sapere', 'qual è?', 'INFO');
    const vg = X.createRadialGradient(540, 960, 520, 540, 960, 1250); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.6)'); X.fillStyle = vg; X.fillRect(-400, -400, 1900, 2800);
    if (t < END + .3) caption(t, ORDER[i] === 2 ? 1530 : 1600);
    grainFx(t); }

  const EV = B.events(CUT);
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR, render, S, CUT, EV, TEXTS: () => [] });
  Promise.all(["700 40px 'Inter'", "40px 'Anton'", "700 40px 'JB Mono'", "40px 'Lilita One'", "40px 'IM Fell English'", "700 40px 'Fredoka'"].map(f => document.fonts.load(f, 'aÓ€'))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
