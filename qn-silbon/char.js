// Full-colour El Silbón (flat vector, rim-lit) + the Llanos backdrop pieces in colour. Own drawing, built from simple shapes.
import { X, clamp, lerp, hash, TAU } from './motion.js';

export const PAL = {
  skin: '#a29ba3', skinL: '#d2cbd0', skinD: '#6f6873', bone: '#c9c2c6', shirt: '#d8d0c4', shirtD: '#a99e90', pants: '#5a3a32', pantsD: '#43292300',
  sack: '#8f7757', sackL: '#ac926b', sackD: '#6b583f', stitch: '#4e3f2c', hat: '#4a3535', hatL: '#614646', hatD: '#2f2222', hair: '#262024', strap: '#7a5a3c',
};

// fill a shape with a thin rim of light on one side: fill rim colour, then the base colour shifted away from the light
function rimFill(pathFn, base, rim, off) { X.save(); X.beginPath(); pathFn(); X.fillStyle = rim || base; X.fill(); if (rim) { X.clip(); X.translate(off[0], off[1]); X.beginPath(); pathFn(); X.fillStyle = base; X.fill(); } X.restore(); }
function segPath(ax, ay, bx, by, w0, w1) { const a = Math.atan2(by - ay, bx - ax), nx = -Math.sin(a), ny = Math.cos(a);
  X.moveTo(ax + nx * w0 / 2, ay + ny * w0 / 2); X.lineTo(bx + nx * w1 / 2, by + ny * w1 / 2); X.arc(bx, by, w1 / 2, a + Math.PI / 2, a - Math.PI / 2, true); X.lineTo(ax - nx * w0 / 2, ay - ny * w0 / 2); X.arc(ax, ay, w0 / 2, a - Math.PI / 2, a + Math.PI / 2, true); X.closePath(); }
function ik(ax, ay, bx, by, l1, l2, bend) { const dx = bx - ax, dy = by - ay, d = Math.min(Math.hypot(dx, dy), l1 + l2 - 1), a = Math.atan2(dy, dx), c = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), k = a + bend * c;
  return [ax + Math.cos(k) * l1, ay + Math.sin(k) * l1, ax + Math.cos(a) * d, ay + Math.sin(a) * d]; }

// o: ph walk phase (0 = stand), crouch 0..1, arm 0..1 (front arm reaches forward/up), bag, rim colour, eyes glow colour, whistle (pursed lips), dir
export function silbonC(x, y, s, o = {}) {
  const ph = o.ph || 0, cr = o.crouch || 0, arm = o.arm || 0, bag = o.bag ?? 1, dir = o.dir || 1, R = o.rim || null, walk = ph !== 0 ? 1 : 0, OFF = [Math.min(7, 5 / s), Math.min(3, 2 / s)];
  X.save(); X.translate(x, y); X.scale(s * dir, s); X.lineCap = 'round'; X.lineJoin = 'round';
  const bob = walk ? Math.abs(Math.sin(ph)) * 10 : 0, hip = [0, -400 + cr * 170 + bob], sh = [70 + cr * 60, -700 + cr * 250 + bob], hump = [hip[0] - 40, (hip[1] + sh[1]) / 2 - 40];
  const legs = [-1, 1].map(side => { const p = ph + (side > 0 ? Math.PI : 0), fx = walk ? Math.sin(p) * 95 : side * 34 + cr * 70, fy = walk ? -Math.max(0, Math.cos(p)) * 30 : 0; return [fx + 10, fy - 8, ...ik(hip[0], hip[1], fx + 10, fy - 8, 215, 215, -1)]; });
  const arms = [-1, 1].map(side => { const sw = walk ? Math.sin(ph + (side > 0 ? 0 : Math.PI)) * 70 : 0, a = side > 0 ? arm : 0, tx = sh[0] + 60 + sw + a * 220 + cr * 60, ty = sh[1] + 330 - a * 300 - cr * 40 + (side < 0 ? 20 : 0);
    return [tx, ty, ...ik(sh[0], sh[1] + 10, tx, ty, 190, 190, side > 0 && a > .3 ? -1 : 1)]; });
  const leg = (L, dark) => { const [fx, fy, kx, ky, ex, ey] = L, sk = dark ? PAL.skinD : PAL.skin;
    rimFill(() => segPath(kx, ky, ex, ey, 20, 14), sk, R, OFF);                                   // shin bone
    rimFill(() => { X.ellipse(ex + 26, ey + 4, 36, 10, .05, 0, TAU); }, sk, R, OFF);             // long foot
    X.fillStyle = dark ? PAL.skinD : PAL.bone; X.beginPath(); X.arc(kx, ky, 15, 0, TAU); X.fill();    // knee knob
    rimFill(() => segPath(hip[0], hip[1], kx, ky, 46, 30), dark ? '#3e2721' : PAL.pants, R, OFF);   // ragged short trousers
    X.fillStyle = dark ? '#3e2721' : PAL.pants; X.beginPath(); const mx = lerp(hip[0], kx, .85), my = lerp(hip[1], ky, .85); for (let k = 0; k < 4; k++) { X.moveTo(mx - 16 + k * 10, my - 6); X.lineTo(mx - 10 + k * 10, my + 22 + (k % 2) * 10); X.lineTo(mx - 4 + k * 10, my - 6); } X.fill(); };
  const armD = (A, dark) => { const [tx, ty, ex, ey, hx, hy] = [A[0], A[1], A[2], A[3], A[4], A[5]], sk = dark ? PAL.skinD : PAL.skin;
    rimFill(() => segPath(sh[0], sh[1] + 10, ex, ey, 22, 15), dark ? PAL.shirtD : PAL.shirt, R, OFF);
    rimFill(() => segPath(ex, ey, hx, hy, 14, 10), sk, R, OFF); X.fillStyle = dark ? PAL.skinD : PAL.bone; X.beginPath(); X.arc(ex, ey, 11, 0, TAU); X.fill();
    const fa = Math.atan2(hy - ey, hx - ex); X.strokeStyle = sk; X.lineWidth = 6; for (let f = 0; f < 4; f++) { const b = fa + (f - 1.5) * .2; X.beginPath(); X.moveTo(hx, hy); X.quadraticCurveTo(hx + Math.cos(b) * 32, hy + Math.sin(b) * 32, hx + Math.cos(b + .55) * 56, hy + Math.sin(b + .55) * 56); X.stroke(); } };
  // back limbs
  leg(legs[0], 1); armD(arms[0], 1);
  // sack (behind the body)
  if (bag) { X.save(); X.translate(hump[0] - 70, hump[1] - 10 + bob); X.rotate(-.18 + cr * .25);
    const sackP = () => { X.moveTo(0, -150); X.bezierCurveTo(125, -140, 135, 125, 20, 145); X.bezierCurveTo(-125, 155, -135, -60, -40, -132); X.closePath(); };
    rimFill(sackP, PAL.sack, R, [-Math.min(8, 6 / s), Math.min(4, 2 / s)]); X.save(); X.beginPath(); sackP(); X.clip();
    [[-60, -40, 70, 60], [20, 40, 80, 64], [-30, 90, 60, 44]].forEach(([px, py, w, h], i) => { X.fillStyle = i % 2 ? PAL.sackL : PAL.sackD; X.fillRect(px, py, w, h); X.strokeStyle = PAL.stitch; X.lineWidth = 3; X.setLineDash([8, 7]); X.strokeRect(px + 5, py + 5, w - 10, h - 10); X.setLineDash([]); });
    X.strokeStyle = 'rgba(0,0,0,.18)'; X.lineWidth = 4; for (let k = 0; k < 5; k++) { X.beginPath(); X.moveTo(-80 + k * 35, -120); X.quadraticCurveTo(-60 + k * 30, 0, -70 + k * 38, 140); X.stroke(); } X.restore();
    X.fillStyle = PAL.sackD; X.beginPath(); X.moveTo(-34, -140); X.lineTo(-12, -180); X.lineTo(22, -144); X.fill(); X.restore(); }
  // torso: hunched, ragged shirt, ribs showing through tears
  const torso = () => { X.moveTo(hip[0] - 44, hip[1] - 40); X.quadraticCurveTo(hump[0] - 40, hump[1], sh[0] - 34, sh[1] - 26); X.lineTo(sh[0] + 30, sh[1] + 8); X.quadraticCurveTo(hump[0] + 75, hump[1] + 60, hip[0] + 46, hip[1] - 40); X.closePath(); };
  rimFill(torso, PAL.shirt, R, OFF);
  X.save(); X.beginPath(); torso(); X.clip(); const cx = lerp(hip[0], sh[0], .5) + 20, cy = lerp(hip[1], sh[1], .5);
  X.fillStyle = PAL.skin; X.beginPath(); X.ellipse(cx + 14, cy + 10, 34, 70, -.3, 0, TAU); X.fill(); X.strokeStyle = PAL.skinD; X.lineWidth = 5; for (let k = 0; k < 5; k++) { X.beginPath(); X.moveTo(cx - 14, cy - 50 + k * 24); X.quadraticCurveTo(cx + 14, cy - 40 + k * 24, cx + 42, cy - 52 + k * 24); X.stroke(); }
  X.strokeStyle = '#b83a3a'; X.lineWidth = 5; for (let k = 0; k < 9; k++) { const u = k / 8, px = lerp(sh[0] - 10, hip[0] + 20, u) + 8, py = lerp(sh[1] + 20, hip[1] - 60, u); X.beginPath(); X.moveTo(px - 12, py - 6); X.lineTo(px + 14, py + 6); X.stroke(); }   // red stitches down the front
  X.strokeStyle = 'rgba(0,0,0,.18)'; X.lineWidth = 4; X.beginPath(); X.moveTo(sh[0] - 20, sh[1] + 10); X.quadraticCurveTo(hump[0] + 30, hump[1] + 20, hip[0] - 10, hip[1] - 60); X.stroke();
  X.restore();
  X.fillStyle = PAL.shirt; X.beginPath(); X.moveTo(hip[0] - 44, hip[1] - 44); for (let k = 0; k <= 6; k++) X.lineTo(hip[0] - 44 + k * 15, hip[1] - 20 + (k % 2) * 22); X.lineTo(hip[0] + 46, hip[1] - 44); X.fill();
  if (bag) { X.strokeStyle = PAL.strap; X.lineWidth = 12; X.beginPath(); X.moveTo(hump[0] - 40, hump[1] - 150); X.quadraticCurveTo(sh[0] + 10, sh[1] + 40, hip[0] + 30, hip[1] - 70); X.stroke(); }
  // front limbs
  leg(legs[1], 0);
  // neck + head
  const hx = sh[0] + 52, hy = sh[1] - 44; rimFill(() => segPath(sh[0] + 4, sh[1] + 4, hx - 8, hy + 22, 22, 18), PAL.skin, R, OFF);
  rimFill(() => { X.ellipse(hx, hy, 34, 46, .25, 0, TAU); X.moveTo(hx + 20, hy + 12); X.lineTo(hx + 48, hy + 40); X.lineTo(hx + 34, hy + 52); X.lineTo(hx + 4, hy + 46); X.closePath(); }, PAL.skin, R, OFF);
  const jaw = .25 + .2 * Math.abs(Math.sin((o.t || 0) * 2.2));
  X.fillStyle = PAL.skinD; X.beginPath(); X.ellipse(hx + 10, hy + 16, 12, 17, .3, 0, TAU); X.fill();                                    // hollow cheek
  X.strokeStyle = PAL.skinD; X.lineWidth = 5; X.beginPath(); X.moveTo(hx + 2, hy - 20); X.quadraticCurveTo(hx + 26, hy - 26, hx + 40, hy - 14); X.stroke();  // brow ridge
  X.fillStyle = '#17121a'; X.beginPath(); X.ellipse(hx + 24, hy - 4, 13, 8, .15, 0, TAU); X.fill();                                        // eye socket
  if (o.eyes) { X.save(); X.shadowColor = o.eyes; X.shadowBlur = 18; X.fillStyle = o.eyes; X.beginPath(); X.arc(hx + 26, hy - 5, 4, 0, TAU); X.fill(); X.restore(); } else { X.fillStyle = '#cfc8c0'; X.beginPath(); X.arc(hx + 28, hy - 5, 2.4, 0, TAU); X.fill(); }
  X.fillStyle = '#2a222c'; X.beginPath(); X.moveTo(hx + 44, hy + 8); X.lineTo(hx + 52, hy + 20); X.lineTo(hx + 42, hy + 20); X.fill();   // nose hole
  X.fillStyle = '#1d161f'; X.beginPath(); X.moveTo(hx + 22, hy + 30); X.lineTo(hx + 52, hy + 27); X.lineTo(hx + 50, hy + 30 + jaw * 26); X.lineTo(hx + 24, hy + 34 + jaw * 20); X.fill();   // open mouth
  X.fillStyle = '#e8e2da'; for (let k = 0; k < 5; k++) X.fillRect(hx + 25 + k * 5.5, hy + 28, 4, 6);
  rimFill(() => { X.moveTo(hx - 4, hy + 30); X.lineTo(hx + 50, hy + 30 + jaw * 26); X.lineTo(hx + 46, hy + 44 + jaw * 26); X.lineTo(hx + 4, hy + 50); X.closePath(); }, PAL.skin, R, OFF);   // lower jaw
  X.fillStyle = '#e8e2da'; for (let k = 0; k < 4; k++) X.fillRect(hx + 28 + k * 5.5, hy + 25 + jaw * 22, 4, 5);
  X.strokeStyle = '#4a4248'; X.lineWidth = 2.5; for (let k = 0; k < 7; k++) { const bx = hx + 6 + k * 6; X.beginPath(); X.moveTo(bx, hy + 46 + jaw * 8); X.quadraticCurveTo(bx - 4, hy + 64, bx - 2 + Math.sin((o.t || 0) * 3 + k) * 3, hy + 72 + hash(k) * 22); X.stroke(); }   // stringy beard
  if (o.whistle) { X.fillStyle = PAL.skinD; X.beginPath(); X.arc(hx + 50, hy + 32, 6, 0, TAU); X.fill(); }
  X.strokeStyle = PAL.hair; X.lineWidth = 5; for (let k = 0; k < 6; k++) { X.beginPath(); X.moveTo(hx - 26 + k * 5, hy - 20); X.quadraticCurveTo(hx - 36 + k * 4, hy + 30, hx - 30 + k * 5 + Math.sin(k + (o.t || 0) * 2) * 4, hy + 74 + hash(k) * 30); X.stroke(); }
  X.strokeStyle = '#2a2026'; X.lineWidth = 2; X.beginPath(); X.moveTo(hx - 20, hy - 30); X.quadraticCurveTo(hx + 4, hy + 60, hx + 18, hy + 70); X.stroke();   // hat cord
  X.save(); X.translate(hx + 2, hy - 36); X.rotate(.14);
  rimFill(() => X.ellipse(0, 0, 132, 18, 0, 0, TAU), PAL.hat, R, [0, Math.min(5, 3 / s)]); rimFill(() => X.roundRect(-48, -74, 96, 74, [36, 36, 4, 4]), PAL.hat, R, [Math.min(5, 3 / s), Math.min(4, 2 / s)]);
  X.fillStyle = PAL.hatD; X.fillRect(-48, -18, 96, 12); X.strokeStyle = PAL.hatL; X.lineWidth = 3; for (let k = 0; k < 5; k++) { X.beginPath(); X.moveTo(-16 + k * 8, -60); X.lineTo(-16 + k * 8, -46); X.stroke(); }
  X.restore();
  armD(arms[1], 0);
  X.restore();
  return { mouth: [x + (hx + 52) * s * dir, y + (hy + 30) * s], hand: [x + arms[1][4] * s * dir, y + arms[1][5] * s] };
}

// pom-pom moriche palm: thin trunk, round crown of radial stalks each ending in a small fan
export function palmC(x, y, h, col, seed = 1, sway = 0) { X.save(); X.fillStyle = col; X.strokeStyle = col; X.lineCap = 'round';
  const cx = x + h * .05 * Math.sin(seed) + sway * 5, cy = y - h, R = h * .27; X.lineWidth = Math.max(3, h * .025); X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + h * .03, y - h * .5, cx, cy); X.stroke();
  const n = 26; for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + (k / n - .5) * TAU * .92 + Math.sin(seed + k) * .05 + sway * .02, droop = Math.max(0, Math.sin(a)) * .35, ex = cx + Math.cos(a) * R, ey = cy + Math.sin(a) * R * (1 + droop);
    X.lineWidth = Math.max(1.5, h * .006); X.beginPath(); X.moveTo(cx, cy); X.lineTo(ex, ey); X.stroke(); const fl = R * .36, fa = Math.atan2(ey - cy, ex - cx);
    X.beginPath(); X.moveTo(ex - Math.cos(fa) * fl * .15, ey - Math.sin(fa) * fl * .15); for (let j = 0; j <= 6; j++) { const b = fa - .5 + j / 6, r = fl * (j % 2 ? .72 : 1); X.lineTo(ex + Math.cos(b) * r, ey + Math.sin(b) * r); } X.closePath(); X.fill(); }
  X.beginPath(); X.arc(cx, cy, R * .12, 0, TAU); X.fill(); X.restore(); }

export function reeds(x0, x1, y, base, tip, h = 90, seed = 1, t = 0) { for (let x = x0; x < x1; x += 36 + hash(x + seed) * 40) { const n = 4 + Math.floor(hash(x * 3 + seed) * 4), hh = h * (.6 + hash(x + 7) * .8);
    for (let k = 0; k < n; k++) { const a = (k / (n - 1) - .5) * .9 + Math.sin(t * 1.5 + x * .01) * .05, ex = x + Math.sin(a) * hh, ey = y - Math.cos(a) * hh; X.strokeStyle = base; X.lineWidth = 4; X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + Math.sin(a) * hh * .3, y - hh * .5, ex, ey); X.stroke();
      if (tip && k % 2 === 0) { X.strokeStyle = tip; X.lineWidth = 5; X.beginPath(); X.moveTo(lerp(x, ex, .75), lerp(y, ey, .75)); X.lineTo(ex, ey); X.stroke(); } } } }

export function cloudBand(y, col, t, seed = 1, r0 = 70) { X.fillStyle = col; X.beginPath(); for (let k = 0; k < 6; k++) { const cx = ((k * 260 + t * 8 + hash(k + seed) * 120) % 1700) - 300, r = r0 * (.7 + hash(k * 3 + seed) * .6);
    X.moveTo(cx + r * 3, y); X.ellipse(cx, y, r * 3, r, 0, 0, TAU); X.moveTo(cx + 40 + r * 1.4, y - r * .5); X.ellipse(cx + 40, y - r * .5, r * 1.4, r * .9, 0, 0, TAU); } X.fill(); }

export function heron(x, y, s, t, k = 0) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = '#f4efe8'; X.strokeStyle = '#f4efe8'; X.lineCap = 'round';
  X.beginPath(); X.ellipse(0, 0, 26, 13, -.15, 0, TAU); X.fill(); X.lineWidth = 6; const nb = Math.sin(t * 1.3 + k) * 6; X.beginPath(); X.moveTo(18, -6); X.quadraticCurveTo(34, -30, 22 + nb * .3, -48); X.stroke();
  X.beginPath(); X.arc(24 + nb * .3, -50, 7, 0, TAU); X.fill(); X.fillStyle = '#f0b23c'; X.beginPath(); X.moveTo(29 + nb * .3, -52); X.lineTo(48 + nb * .3, -48); X.lineTo(29 + nb * .3, -46); X.fill();
  X.strokeStyle = '#2b1b20'; X.lineWidth = 3; X.beginPath(); X.moveTo(-4, 10); X.lineTo(-6, 40); X.moveTo(6, 10); X.lineTo(8, 40); X.stroke(); X.restore(); }
