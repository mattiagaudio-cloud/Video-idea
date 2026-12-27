// Flat 2D cartoon kit (Canvas only) for the "persona normale vs persona furba" videos — original designs:
// a gray wolf in a navy pinstripe suit (red tie, white gloves, bushy tail, smug half-closed yellow eyes, head in 3/4 view facing right)
// and a faceless gray mannequin. Simple rig: shoulders/elbows/hips/knees as angles; props drawn as flat shapes with thin dark outlines.
import { clamp, lerp, eo, back, W, H, X } from './kit.js';
export const D2R = Math.PI / 180, INK = '#141418';
export const ease = u => u * u * (3 - 2 * u);
const NAVY = '#1f2a4d', NAVY2 = '#18213d', FUR = '#8f96a3', FUR2 = '#6c7380', FURW = '#f3f3f5';
function path(pts, close = true) { X.beginPath(); X.moveTo(pts[0][0], pts[0][1]); for (let k = 1; k < pts.length; k++) X.lineTo(pts[k][0], pts[k][1]); if (close) X.closePath(); }
function fs(fill, lw = 6) { X.fillStyle = fill; X.fill(); X.lineWidth = lw; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke(); }
function limb(a, b, c, w, col, stripes) { X.lineCap = 'round'; X.lineJoin = 'round'; X.beginPath(); X.moveTo(...a); X.lineTo(...b); X.lineTo(...c); X.strokeStyle = INK; X.lineWidth = w + 12; X.stroke(); X.strokeStyle = col; X.lineWidth = w; X.stroke(); }
const dir = (ang) => [Math.sin(ang * D2R), Math.cos(ang * D2R)];

// ---------- backgrounds ----------
export function bg(light) { const c0 = mix('#3a3a40', '#f4f4f4', light), c1 = mix('#0b0b0e', '#a9a9ad', light); const g = X.createRadialGradient(540, 820, 60, 540, 900, 1250); g.addColorStop(0, c0); g.addColorStop(1, c1); X.fillStyle = g; X.fillRect(-2000, -2000, W + 4000, H + 4000); }
export function spot(x, y, r, a) { if (a <= 0) return; const g = X.createRadialGradient(x, y, r * .2, x, y, r); g.addColorStop(0, `rgba(255,255,240,${.22 * a})`); g.addColorStop(1, 'rgba(255,255,240,0)'); X.fillStyle = g; X.fillRect(x - r, y - r, r * 2, r * 2);
  X.fillStyle = `rgba(0,0,0,${.25 * a})`; X.beginPath(); X.ellipse(x, 1800, 260, 40, 0, 0, 7); X.fill(); }
export function mix(a, b, u) { const p = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(u)))).join(',')})`; }

// ---------- figure ----------
// pose: { armR:[a,e,'open'|'point'|'fist'], armL:[...], walk, sit, lean, tilt, face:{shock, grin, sad, wide, closed, shades}, hold: fn(drawn at right hand) }
let STR = 'rgba(165,182,232,.42)', SUIT = '#1f2a4d', SUIT2 = '#18213d', TIE = ['#c8161f', '#e0232c'];
function offLine(pts, o) { X.beginPath(); pts.forEach((p, k) => { const q = pts[Math.min(k + 1, pts.length - 1)], r = pts[Math.max(k - 1, 0)], dx = q[0] - r[0], dy = q[1] - r[1], L = Math.hypot(dx, dy) || 1; const x = p[0] - dy / L * o, y = p[1] + dx / L * o; k ? X.lineTo(x, y) : X.moveTo(x, y); }); X.stroke(); }
function sleeve(a, b, c, w, col, stripes) { limb(a, b, c, w, col); if (!stripes) return; X.strokeStyle = STR; X.lineWidth = 2.2; X.lineCap = 'butt'; for (let o = -w / 2 + 9; o < w / 2 - 4; o += 13) offLine([a, b, c], o); }
function torsoPath(shY, hipY) { X.beginPath(); X.moveTo(-112, shY + 8); X.quadraticCurveTo(-120, shY + 2, -108, shY - 6); X.lineTo(108, shY - 6); X.quadraticCurveTo(120, shY + 2, 112, shY + 8);
  X.quadraticCurveTo(96, (shY + hipY) / 2, 82, hipY - 40); X.quadraticCurveTo(96, hipY + 40, 102, hipY + 120); X.lineTo(4, hipY + 128); X.lineTo(-4, hipY + 128); X.lineTo(-102, hipY + 120); X.quadraticCurveTo(-96, hipY + 40, -82, hipY - 40); X.quadraticCurveTo(-96, (shY + hipY) / 2, -112, shY + 8); X.closePath(); }
export function figure(kind, x, y, s, P = {}) {
  const fer = kind === 'ferret', wolf = kind === 'wolf' || fer; SUIT = fer ? (P.suit || '#1f7a4a') : NAVY; SUIT2 = fer ? (P.suit2 || '#17633b') : NAVY2; STR = fer ? 'rgba(200,245,215,.38)' : 'rgba(165,182,232,.42)'; TIE = fer ? ['#d9a91a', '#f2c230'] : ['#c8161f', '#e0232c']; const body = wolf ? SUIT : (P.col || '#8d8f94'), skin = wolf ? '#ffffff' : (P.col || '#8d8f94'), t = P.t || 0, GC = P.col || '#8d8f94', GL = P.col2 || '#86888d';
  X.save(); X.translate(x, y); X.scale(s, s); X.rotate((P.lean || 0) * D2R);
  const sit = P.sit || 0, LL = fer ? 245 : 300, hipY = lerp(-(2 * LL + 40), -250, sit), shY = hipY - 360;
  // tail: long, hangs behind the left leg down to the floor
  if (fer) ferretTail(hipY, t); else if (wolf) { const sw = Math.sin(t * 2.1) * 10; X.save(); X.translate(-60, hipY + 50); X.rotate((sw - 6) * D2R);
    X.beginPath(); X.moveTo(-10, -10); X.bezierCurveTo(-120, 60, -150, 260, -150, 420); X.bezierCurveTo(-150, 500, -120, 560, -80, 560); X.bezierCurveTo(-40, 560, -40, 470, -50, 420); X.bezierCurveTo(-60, 260, -20, 120, 40, 30); X.closePath(); fs(FUR);
    X.save(); X.clip(); X.beginPath(); X.ellipse(-100, 540, 80, 90, 0, 0, 7); X.fillStyle = FURW; X.fill(); X.restore(); X.beginPath(); X.moveTo(-10, -10); X.bezierCurveTo(-120, 60, -150, 260, -150, 420); X.bezierCurveTo(-150, 500, -120, 560, -80, 560); X.bezierCurveTo(-40, 560, -40, 470, -50, 420); X.bezierCurveTo(-60, 260, -20, 120, 40, 30); X.closePath(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke(); X.restore(); }
  // legs: long and slim, pinstriped trousers, pointed shoes
  const wk = P.walk === undefined ? null : P.walk;
  [-1, 1].forEach(d => { const hip = [d * 44, hipY + 40];
    let knee, ank;
    if (sit) { knee = [d * 170, hipY - 20 + (1 - sit) * 300]; ank = [d * 100, hipY + 40 + 210 * sit]; }
    else { const sw = wk === null ? 0 : Math.sin(wk + (d > 0 ? Math.PI : 0)) * (P.stride || 24); const a1 = dir(sw), kb = wk === null ? 0 : Math.max(0, Math.cos(wk + (d > 0 ? Math.PI : 0))) * (P.knee || 30); knee = [hip[0] + a1[0] * LL, hip[1] + a1[1] * LL]; const a2 = dir(sw - kb); ank = [knee[0] + a2[0] * LL, knee[1] + a2[1] * LL]; }
    sleeve(hip, knee, ank, 68, wolf ? SUIT : GL, wolf);
    X.beginPath(); X.moveTo(ank[0] - 40, ank[1] - 6); X.quadraticCurveTo(ank[0] + 20, ank[1] - 22, ank[0] + 96, ank[1] + 18); X.quadraticCurveTo(ank[0] + 40, ank[1] + 36, ank[0] - 40, ank[1] + 32); X.closePath(); fs(wolf ? '#101013' : '#7a7c81');
    if (wolf) { X.fillStyle = 'rgba(255,255,255,.25)'; X.beginPath(); X.ellipse(ank[0] + 30, ank[1] + 2, 22, 5, .2, 0, 7); X.fill(); } });
  // torso
  if (wolf) { torsoPath(shY, hipY); fs(SUIT); X.save(); torsoPath(shY, hipY); X.clip(); X.strokeStyle = STR; X.lineWidth = 2.4; for (let k = -120; k < 120; k += 14) { X.beginPath(); X.moveTo(k, shY - 10); X.lineTo(k, hipY + 130); X.stroke(); }
      X.fillStyle = 'rgba(0,0,0,.18)'; X.fillRect(-120, shY - 10, 30, hipY - shY + 140); X.restore();
    // shirt + collar + tie
    path([[-40, shY - 4], [40, shY - 4], [0, shY + 220]]); fs('#ffffff', 5);
    path([[-40, shY - 6], [-2, shY + 30], [-30, shY + 44]]); fs('#ffffff', 4); path([[40, shY - 6], [2, shY + 30], [30, shY + 44]]); fs('#ffffff', 4);
    path([[-13, shY + 22], [13, shY + 22], [9, shY + 50], [-9, shY + 50]]); fs(TIE[0], 4); path([[-9, shY + 50], [9, shY + 50], [18, shY + 200], [0, shY + 226], [-18, shY + 200]]); fs(TIE[1], 4);
    X.strokeStyle = 'rgba(120,0,10,.45)'; X.lineWidth = 3; for (let k = 0; k < 6; k++) { X.beginPath(); X.moveTo(-10, shY + 70 + k * 24); X.lineTo(12, shY + 58 + k * 24); X.stroke(); }
    rr(-22, shY + 150, 44, 9, 3, '#e6b23a', 3);
    // peak lapels
    [-1, 1].forEach(d => { path([[d * 42, shY - 6], [d * 6, shY + 250], [d * 70, shY + 120], [d * 104, shY + 54], [d * 66, shY + 60], [d * 70, shY + 22]]); fs(SUIT2, 5); });
    // pocket square, buttons, flap pockets
    path([[-92, shY + 150], [-50, shY + 150], [-58, shY + 128], [-70, shY + 140], [-80, shY + 124]]); fs('#ffffff', 4);
    X.strokeStyle = INK; X.lineWidth = 5; X.beginPath(); X.moveTo(-96, shY + 156); X.lineTo(-46, shY + 156); X.stroke();
    [0, 1].forEach(k => { X.beginPath(); X.arc(0, shY + 278 + k * 62, 7, 0, 7); fs('#0d1224', 3); });
    [-1, 1].forEach(d => { X.strokeStyle = INK; X.lineWidth = 5; X.beginPath(); X.moveTo(d * 30, hipY + 34); X.lineTo(d * 88, hipY + 34); X.stroke(); });
    X.strokeStyle = INK; X.lineWidth = 4; X.beginPath(); X.moveTo(0, shY + 250); X.lineTo(0, hipY + 126); X.stroke(); }
  else { X.beginPath(); X.roundRect(-104, shY - 6, 208, hipY - shY + 90, [60, 60, 30, 30]); fs(body); }
  // neck + head
  const hy = shY - 108;
  if (!wolf) { X.beginPath(); X.roundRect(-28, shY - 40, 56, 50, 12); fs(GC); }
  else { X.beginPath(); X.roundRect(-30, shY - 60, 60, 70, 14); fs(fer ? FER : FUR, 5); }
  X.save(); X.translate(0, hy); X.rotate((P.tilt || 0) * D2R);
  if (fer) { X.translate(0, 14); X.scale(.8, .8); ferretHead(P.face || {}, t); } else if (wolf) { X.scale(1.02, 1.02); wolfHead(P.face || {}, t); } else { X.beginPath(); X.ellipse(0, -18, 80, 100, 0, 0, 7); fs(GC); }
  X.restore();
  // arms (shoulder pads, slim sleeves, white cuffs)
  [['L', -1], ['R', 1]].forEach(([k, d]) => { const [a, e, hand] = P['arm' + k] || [8, 6, 'open']; const sh = [d * 104, shY + 30], u = dir(a), el = [sh[0] + d * u[0] * 230, sh[1] + u[1] * 230], v = dir(a + e), wr = [el[0] + d * v[0] * 215, el[1] + v[1] * 215];
    sleeve(sh, el, wr, 58, body, wolf);
    if (wolf) { const ang = Math.atan2(wr[1] - el[1], wr[0] - el[0]); X.save(); X.translate(...wr); X.rotate(ang); X.beginPath(); X.roundRect(-14, -26, 22, 52, 6); fs('#ffffff', 5); X.restore();
      X.save(); X.translate(...wr); X.rotate(ang); [-9, 9].forEach(o => { X.beginPath(); X.arc(-32, o, 4, 0, 7); X.fillStyle = '#0d1224'; X.fill(); }); X.restore(); }
    glove(wr, Math.atan2(wr[1] - el[1], wr[0] - el[0]), hand, d, skin, wolf);
    if (k === 'R' && P.hold) { X.save(); X.translate(...wr); P.hold(); X.restore(); }
    if (k === 'L' && P.holdL) { X.save(); X.translate(...wr); P.holdL(); X.restore(); } });
  X.restore();
}
function glove(p, ang, kind, d, col, wolf) { X.save(); X.translate(p[0], p[1]); X.rotate(ang - Math.PI / 2);
  const c = wolf ? '#ffffff' : col;
  if (kind === 'point') { X.beginPath(); X.roundRect(-12, 20, 24, 78, 12); fs(c, 5); X.beginPath(); X.ellipse(0, 28, 34, 34, 0, 0, 7); fs(c, 6); X.beginPath(); X.ellipse(-d * 30, 16, 12, 22, d * .6, 0, 7); fs(c, 5); }
  else if (kind === 'fist') { X.beginPath(); X.ellipse(0, 28, 36, 36, 0, 0, 7); fs(c, 6); X.strokeStyle = INK; X.lineWidth = 3; [-10, 6].forEach(x => { X.beginPath(); X.moveTo(x, 42); X.lineTo(x, 60); X.stroke(); }); }
  else { [-21, -7, 7, 21].forEach((x, k) => { X.beginPath(); X.roundRect(x - 9, 26, 18, 52 - Math.abs(k - 1.5) * 8, 9); fs(c, 4); }); X.beginPath(); X.ellipse(0, 30, 36, 36, 0, 0, 7); fs(c, 6); X.beginPath(); X.ellipse(-d * 33, 20, 11, 23, d * .7, 0, 7); fs(c, 4); }
  if (wolf && kind !== 'point') { X.strokeStyle = 'rgba(20,20,24,.6)'; X.lineWidth = 3; [-10, 0, 10].forEach(x => { X.beginPath(); X.moveTo(x, 4); X.lineTo(x, 18); X.stroke(); }); }
  X.restore(); }
function skull() { X.beginPath(); X.moveTo(-100, 40); X.quadraticCurveTo(-118, -40, -80, -92); X.quadraticCurveTo(-20, -124, 60, -96); X.quadraticCurveTo(110, -70, 150, -48); X.lineTo(232, -24); X.quadraticCurveTo(250, -14, 238, 4); X.lineTo(150, 20); X.quadraticCurveTo(80, 80, 0, 82); X.quadraticCurveTo(-70, 82, -100, 40); X.closePath(); }
export function wolfHead(f, t) {
  // ears (tall, narrow)
  path([[-74, -70], [-96, -262], [-14, -104]]); fs(FUR2); path([[-70, -92], [-84, -214], [-34, -110]]); fs('#d6a0a8', 4);
  path([[-6, -104], [36, -280], [80, -92]]); fs(FUR); path([[12, -110], [36, -232], [62, -100]]); fs('#d6a0a8', 4);
  // white cheek spikes at the back of the head
  path([[-60, -10], [-150, -30], [-108, 4], [-168, 26], [-110, 40], [-150, 78], [-90, 70], [-100, 104], [-30, 70]]); fs(FURW);
  // head
  skull(); fs(FUR); X.save(); skull(); X.clip();
  X.fillStyle = FUR2; X.beginPath(); X.ellipse(-20, -112, 150, 44, -.08, 0, 7); X.fill();
  // white lower muzzle + chin
  X.fillStyle = FURW; X.beginPath(); X.moveTo(-30, 50); X.quadraticCurveTo(40, 10, 120, 2); X.lineTo(240, -4); X.lineTo(240, 60); X.lineTo(-30, 120); X.closePath(); X.fill();
  X.fillStyle = 'rgba(0,0,0,.08)'; X.beginPath(); X.ellipse(-60, 40, 50, 60, 0, 0, 7); X.fill(); X.restore();
  skull(); X.lineWidth = 6; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
  // jaw line / mouth
  const open = f.shock ? 40 : f.grin ? 16 : 0;
  if (open) { X.beginPath(); X.moveTo(70, 26); X.lineTo(214, 4); X.quadraticCurveTo(170, 30 + open, 100, 34 + open); X.closePath(); fs(f.shock ? '#3a1018' : '#ffffff', 5);
    if (f.grin && !f.shock) { X.strokeStyle = INK; X.lineWidth = 2.5; for (let k = 0; k < 6; k++) { X.beginPath(); X.moveTo(100 + k * 20, 14 + (6 - k) * 2); X.lineTo(100 + k * 20, 34 + open - k * 2); X.stroke(); } } }
  else { X.strokeStyle = INK; X.lineWidth = 5; X.lineCap = 'round'; X.beginPath(); X.moveTo(70, 36); X.quadraticCurveTo(140, 24, 206, 6); X.stroke(); X.beginPath(); X.moveTo(70, 36); X.quadraticCurveTo(60, 30, 62, 20); X.stroke(); }
  // nose
  X.beginPath(); X.ellipse(234, -16, 20, 14, .1, 0, 7); fs('#111114', 4); X.fillStyle = 'rgba(255,255,255,.5)'; X.beginPath(); X.ellipse(229, -21, 7, 3.5, .2, 0, 7); X.fill();
  if (f.shades) { path([[-50, -66], [110, -66], [104, -28], [78, -20], [48, -28], [28, -44], [4, -30], [-36, -26]]); fs('#0c0c10', 5); X.fillStyle = 'rgba(255,255,255,.35)'; X.fillRect(58, -60, 30, 6); return; }
  // eyes (back eye smaller) + heavy sly brow
  const lid = f.shock ? -.2 : f.wide ? .12 : f.closed ? 1 : .5;
  [[-8, -46, .78], [66, -48, 1]].forEach(([ex, ey, k]) => { X.save(); X.translate(ex, ey); X.scale(k, k);
    X.beginPath(); X.ellipse(0, 0, 28, 20, -.08, 0, 7); fs('#f4c21e', 5); X.fillStyle = INK; X.beginPath(); X.ellipse(8, 3, f.shock ? 5 : 7, f.shock ? 5 : 10, 0, 0, 7); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(4, -3, 3, 0, 7); X.fill();
    if (lid > 0) { X.save(); X.beginPath(); X.ellipse(0, 0, 28, 20, -.08, 0, 7); X.clip(); X.fillStyle = FUR2; X.fillRect(-40, -30, 80, 50 * lid); X.restore(); X.strokeStyle = INK; X.lineWidth = 6; X.beginPath(); X.moveTo(-28, -20 + 40 * lid); X.lineTo(28, -23 + 40 * lid); X.stroke(); }
    X.strokeStyle = INK; X.lineWidth = 10; X.lineCap = 'round'; X.beginPath(); const by = f.shock ? -42 : -30; if (f.sad) { X.moveTo(-28, by); X.lineTo(26, by - 12); } else { X.moveTo(-30, by - 10); X.quadraticCurveTo(0, by - 14, 28, by + (f.shock ? -6 : 6)); } X.stroke(); X.restore(); });
}

// ---------- ferret (alternative smart character): cream face, chocolate bandit mask, light blaze, big glossy eyes, round ears, pink nose, fluffy tail ----------
const FER = '#f1dfbd', FER2 = '#c99a63', FERD = '#4b3324', FERW = '#fff8ea';
function ferretTail(hipY, t) { const sw = Math.sin(t * 2.4) * 12; X.save(); X.translate(-60, hipY + 60); X.rotate((sw + 10) * D2R);
  const tp = () => { X.beginPath(); X.moveTo(-10, -14); X.bezierCurveTo(-150, 30, -230, 190, -205, 340); X.bezierCurveTo(-190, 440, -95, 445, -78, 375); X.bezierCurveTo(-64, 290, -50, 150, 44, 40); X.closePath(); };
  tp(); fs(FER2); X.save(); tp(); X.clip(); X.fillStyle = FERD; X.beginPath(); X.ellipse(-160, 370, 120, 160, .2, 0, 7); X.fill(); X.strokeStyle = 'rgba(255,255,255,.18)'; X.lineWidth = 4; for (let k = 0; k < 5; k++) { X.beginPath(); X.moveTo(-60 - k * 22, 60 + k * 50); X.quadraticCurveTo(-110 - k * 20, 120 + k * 50, -120 - k * 16, 200 + k * 40); X.stroke(); } X.restore(); tp(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke(); X.restore(); }
function fskull() { X.beginPath(); X.moveTo(-82, 46); X.quadraticCurveTo(-122, -10, -96, -70); X.quadraticCurveTo(-60, -124, 30, -122); X.quadraticCurveTo(110, -118, 156, -66); X.quadraticCurveTo(186, -36, 208, -14); X.quadraticCurveTo(230, 8, 208, 26); X.quadraticCurveTo(160, 60, 96, 74); X.quadraticCurveTo(10, 92, -82, 46); X.closePath(); }
export function ferretHead(f, t) {
  // round ears with pink inside
  [[-70, -92, .92, FER2], [16, -122, 1, FER]].forEach(([ex, ey, k, c]) => { X.beginPath(); X.ellipse(ex, ey, 44 * k, 40 * k, -.2, 0, 7); fs(c); X.beginPath(); X.ellipse(ex + 2, ey + 6, 26 * k, 22 * k, -.2, 0, 7); fs('#f2a7b4', 4); });
  fskull(); fs(FER); X.save(); fskull(); X.clip();
  // darker crown at the back of the head
  X.fillStyle = FER2; X.beginPath(); X.ellipse(-90, -30, 70, 130, .2, 0, 7); X.fill();
  // chocolate bandit mask around the eyes
  X.fillStyle = FERD; X.beginPath(); X.moveTo(-120, -40); X.quadraticCurveTo(-40, -96, 40, -82); X.quadraticCurveTo(110, -96, 160, -48); X.quadraticCurveTo(150, -6, 112, -6); X.quadraticCurveTo(84, -2, 60, -18); X.quadraticCurveTo(30, 6, -10, -2); X.quadraticCurveTo(-60, 4, -120, 10); X.closePath(); X.fill();
  // light blaze down the forehead between the eyes
  X.fillStyle = FERW; X.beginPath(); X.moveTo(20, -130); X.quadraticCurveTo(64, -110, 62, -60); X.quadraticCurveTo(58, -30, 46, -30); X.quadraticCurveTo(30, -60, 0, -120); X.closePath(); X.fill();
  // white muzzle + chin
  X.beginPath(); X.ellipse(160, 26, 78, 46, -.2, 0, 7); X.fill(); X.beginPath(); X.ellipse(70, 66, 80, 34, 0, 0, 7); X.fill();
  X.fillStyle = 'rgba(240,120,140,.28)'; X.beginPath(); X.ellipse(118, 30, 26, 14, 0, 0, 7); X.fill();
  X.restore(); fskull(); X.lineWidth = 6; X.strokeStyle = INK; X.lineJoin = 'round'; X.stroke();
  // nose (pink, rounded) + mouth
  X.beginPath(); X.moveTo(196, -8); X.quadraticCurveTo(224, -12, 224, 6); X.quadraticCurveTo(216, 22, 204, 16); X.quadraticCurveTo(190, 8, 196, -8); fs('#ee8a9c', 4); X.fillStyle = 'rgba(255,255,255,.6)'; X.beginPath(); X.ellipse(208, -3, 6, 3, .2, 0, 7); X.fill();
  X.strokeStyle = INK; X.lineWidth = 4.5; X.lineCap = 'round';
  if (f.talk > .08) { const k = f.talk; X.beginPath(); X.moveTo(206, 24); X.quadraticCurveTo(170, 30, 132, 34); X.quadraticCurveTo(140, 44 + 40 * k, 172, 42 + 36 * k); X.quadraticCurveTo(204, 38 + 26 * k, 206, 24); X.closePath(); fs('#5a1a24', 4.5); X.save(); X.clip(); X.fillStyle = '#ee8a9c'; X.beginPath(); X.ellipse(166, 48 + 34 * k, 24, 12, -.2, 0, 7); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.roundRect(182, 24, 10, 12, 2); X.fill(); X.restore(); }
  else if (f.shock) { X.beginPath(); X.ellipse(176, 46, 16, 20, 0, 0, 7); fs('#5a1a24', 4); }
  else if (f.grin) { X.beginPath(); X.moveTo(200, 20); X.quadraticCurveTo(200, 34, 186, 36); X.quadraticCurveTo(160, 58, 128, 38); X.quadraticCurveTo(160, 44, 186, 36); X.stroke(); X.beginPath(); X.moveTo(186, 36); X.quadraticCurveTo(160, 64, 130, 40); X.quadraticCurveTo(160, 50, 186, 36); fs('#7a2232', 3); X.fillStyle = '#fff'; X.beginPath(); X.roundRect(178, 34, 9, 11, 2); X.fill(); X.lineWidth = 2; X.stroke(); }
  else { X.beginPath(); X.moveTo(200, 20); X.quadraticCurveTo(200, 34, 184, 36); X.quadraticCurveTo(164, 38, 150, 30); X.stroke(); }
  if (f.bow) { X.save(); X.translate(-34, -132); X.rotate(-.35); [-1, 1].forEach(d => { X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(d * 34, -48, d * 72, -36); X.quadraticCurveTo(d * 84, 0, d * 72, 36); X.quadraticCurveTo(d * 34, 48, 0, 0); X.closePath(); fs('#ff5d8f', 6); }); X.beginPath(); X.ellipse(0, 0, 17, 20, 0, 0, 7); fs('#ffd23a', 5); X.restore(); if (!f.shades) { X.strokeStyle = INK; X.lineWidth = 6; X.lineCap = 'round'; [[118, -66, 134, -84], [126, -54, 148, -66]].forEach(q => { X.beginPath(); X.moveTo(q[0], q[1]); X.lineTo(q[2], q[3]); X.stroke(); }); } }
  if (f.hat) { X.save(); X.translate(6, -92); X.rotate(-.07); const C = { noir: ['#3a3f52', '#14151d'], safari: ['#e2c88e', '#8a6a34'] }[f.hat]; X.beginPath(); X.moveTo(-96, 6); if (f.hat === 'noir') { X.quadraticCurveTo(-100, -120, -52, -122); X.quadraticCurveTo(0, -92, 50, -122); X.quadraticCurveTo(100, -116, 98, 6); } else { X.bezierCurveTo(-100, -150, 100, -150, 98, 6); } X.closePath(); fs(C[0], 7); X.beginPath(); X.moveTo(-98, -30); X.quadraticCurveTo(0, -12, 99, -30); X.lineTo(99, 6); X.lineTo(-97, 6); X.closePath(); fs(C[1], 5); X.beginPath(); X.ellipse(4, 8, 172, 26, .02, 0, 7); fs(C[0], 7); X.restore(); }
  // whiskers
  X.strokeStyle = 'rgba(30,24,20,.7)'; X.lineWidth = 2.5; [-10, 2, 14].forEach((dy, k) => { const w = Math.sin(t * 3 + k) * 4; X.beginPath(); X.moveTo(178, 18 + dy * .3); X.quadraticCurveTo(228, 14 + dy + w, 276, 8 + dy * 2.2 + w); X.stroke(); });
  if (f.shades) { path([[-40, -76], [150, -70], [144, -28], [114, -18], [82, -28], [62, -46], [34, -32], [-28, -28]]); fs('#0c0c10', 5); X.fillStyle = 'rgba(255,255,255,.35)'; X.fillRect(94, -62, 32, 6); X.fillRect(-10, -66, 22, 5); return; }
  // big glossy eyes with a sly lid
  const lid = f.shock ? -.2 : f.wide ? .05 : f.closed ? 1 : .36;
  [[6, -42, .8], [100, -44, 1]].forEach(([ex, ey, k]) => { X.save(); X.translate(ex, ey); X.scale(k, k);
    X.beginPath(); X.ellipse(0, 0, 27, 27, 0, 0, 7); fs('#15100c', 4);
    const g = X.createRadialGradient(4, 8, 2, 0, 0, 27); g.addColorStop(0, 'rgba(120,80,50,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.beginPath(); X.arc(0, 0, 25, 0, 7); X.fill();
    X.fillStyle = '#fff'; X.beginPath(); X.ellipse(-8, -9, 9, 8, -.4, 0, 7); X.fill(); X.beginPath(); X.arc(9, 9, 4, 0, 7); X.fill();
    if (lid > 0) { X.save(); X.beginPath(); X.ellipse(0, 0, 27, 27, 0, 0, 7); X.clip(); X.fillStyle = FERD; X.fillRect(-34, -30, 68, 54 * lid); X.restore(); X.strokeStyle = INK; X.lineWidth = 5; X.beginPath(); X.moveTo(-27, -27 + 54 * lid); X.quadraticCurveTo(0, -30 + 54 * lid, 27, -27 + 54 * lid); X.stroke(); }
    X.strokeStyle = FERW; X.lineWidth = 9; X.lineCap = 'round'; X.beginPath(); const by = f.shock ? -48 : -38; if (f.sad) { X.moveTo(-26, by); X.lineTo(22, by - 10); } else { X.moveTo(-28, by - 8); X.quadraticCurveTo(0, by - 14, 26, by + (f.shock ? -6 : 4)); } X.stroke(); X.restore(); });
}

// ---------- props ----------
export function rr(x, y, w, h, r, fill, lw = 6) { X.beginPath(); X.roundRect(x, y, w, h, r); fs(fill, lw); }
export function phone(x, y, s, drawScr, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-180, -360, 360, 720, 50, '#18181c', 7); X.save(); X.beginPath(); X.roundRect(-160, -335, 320, 670, 34); X.clip(); X.translate(-160, -335); drawScr(320, 670); X.restore(); X.restore(); }
export function buddyHeader(w, title) { X.fillStyle = '#f4f4f6'; X.fillRect(0, 0, w, 700); X.fillStyle = '#6d4bff'; X.fillRect(0, 0, w, 140); X.fillStyle = '#fff'; X.beginPath(); X.arc(56, 84, 28, 0, 7); X.fill(); X.fillStyle = '#6d4bff'; X.font = "36px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('?', 56, 86);
  X.fillStyle = '#fff'; X.textAlign = 'left'; X.font = "46px 'Lilita One'"; X.fillText(title, 98, 86); }
export function codeScreen(w, h, t, tc, code) { buddyHeader(w, 'Buddy'); X.fillStyle = '#1d1d24'; X.font = "38px 'Lilita One'"; X.fillText('APRI IL CONTO', 30, 210); X.font = "24px 'Lilita One'"; X.fillStyle = '#6a6a78'; X.fillText('Codice amico', 30, 285);
  X.lineWidth = 4; X.strokeStyle = t > tc ? '#ee1d25' : '#b8b8c4'; X.strokeRect(30, 305, w - 60, 74); const n = clamp(Math.floor((t - tc) / .055), 0, code.length); X.fillStyle = '#1d1d24'; X.font = "700 30px 'JB Mono'"; X.fillText(code.slice(0, n) + (t > tc && n < code.length && Math.floor(t * 4) % 2 ? '|' : ''), 44, 343);
  const ok = n >= code.length; X.fillStyle = ok ? '#16a34a' : '#c9c9d2'; X.beginPath(); X.roundRect(30, 420, w - 60, 80, 40); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.font = "34px 'Lilita One'"; X.fillText(ok ? 'CONTINUA ✓' : 'CONTINUA', w / 2, 462);
  X.textAlign = 'left'; X.fillStyle = '#6a6a78'; X.font = "17px 'Lilita One'"; X.fillText('Acquisto ≥ 10 € entro 30 giorni', 30, 560); }
export function pos(x, y, s, mode, total = '10,00 €', label = 'TOTALE', rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rr(-130, -230, 260, 460, 34, '#25282f', 7); X.fillStyle = mode === 'no' ? '#c4121c' : mode === 'ok' ? '#16a34a' : '#0f1720'; X.beginPath(); X.roundRect(-108, -205, 216, 250, 18); X.fill();
  X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineCap = 'round'; X.lineJoin = 'round';
  if (mode === 'no') { X.strokeStyle = '#fff'; X.lineWidth = 18; X.beginPath(); X.moveTo(-40, -160); X.lineTo(40, -80); X.moveTo(40, -160); X.lineTo(-40, -80); X.stroke(); X.font = "40px 'Lilita One'"; X.fillText('RIFIUTATA', 0, -20); X.font = "20px 'Lilita One'"; X.fillText('fondi insufficienti', 0, 16); }
  else if (mode === 'ok') { X.strokeStyle = '#fff'; X.lineWidth = 18; X.beginPath(); X.moveTo(-50, -120); X.lineTo(-12, -82); X.lineTo(52, -160); X.stroke(); X.font = "44px 'Lilita One'"; X.fillText('PAGATO', 0, -20); X.font = "700 26px 'JB Mono'"; X.fillText(total, 0, 20); }
  else { X.font = "22px 'Lilita One'"; X.fillStyle = '#9fb3c8'; X.fillText(label, 0, -170); X.fillStyle = '#fff'; X.font = "700 46px 'JB Mono'"; X.fillText(total, 0, -118); X.strokeStyle = '#fff'; X.lineWidth = 6; [24, 44, 64].forEach(r => { X.beginPath(); X.arc(-14, -30, r, -.7, .7); X.stroke(); }); }
  X.fillStyle = '#3a3e47'; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { X.beginPath(); X.roundRect(-90 + c * 64, 70 + r * 46, 52, 34, 8); X.fill(); } X.restore(); }
export function cardShape(kind, s = 1) { X.save(); X.scale(s, s); rr(-85, -54, 170, 108, 12, kind === 'buddy' ? '#1d1d24' : '#9aa3b2', 5);
  if (kind === 'buddy') { X.fillStyle = '#6d4bff'; X.beginPath(); X.arc(-52, -24, 16, 0, 7); X.fill(); X.fillStyle = '#fff'; X.font = "20px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('?', -52, -22); }
  X.fillStyle = '#d8b25a'; X.fillRect(-62, 4, 30, 22); X.restore(); }
export function note10(s = 1) { X.save(); X.scale(s, s); rr(-110, -55, 220, 110, 8, '#e98b5e', 5); X.fillStyle = '#f7c9ab'; X.fillRect(-98, -44, 196, 88); X.fillStyle = '#c65a2e'; X.font = "58px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('10', -45, 4); X.font = "24px 'Lilita One'"; X.fillText('EURO', 45, 4); X.restore(); }
export function walletShape(open, noteUp = 0, s = 1) { X.save(); X.scale(s, s); const w = 170 * lerp(.5, 1, open); rr(-w, -70, w * 2, 140, 18, '#5a3420', 6); if (open > .5) { X.strokeStyle = '#3c2214'; X.lineWidth = 5; X.beginPath(); X.moveTo(0, -66); X.lineTo(0, 66); X.stroke(); X.save(); X.translate(w * .45, -20 - noteUp * 120); X.rotate(-.1 * noteUp); note10(lerp(.6, 1.1, noteUp)); X.restore(); rr(-w + 20, -40, w - 40, 30, 8, '#7a4a30', 4); } X.restore(); }
export function coinShape(x, y, r, rot = 0) { X.save(); X.translate(x, y); X.scale(Math.abs(Math.cos(rot)) * .8 + .2, 1); X.beginPath(); X.arc(0, 0, r, 0, 7); fs('#f2c230', 5); X.beginPath(); X.arc(0, 0, r * .72, 0, 7); X.strokeStyle = '#c4901a'; X.lineWidth = 4; X.stroke(); X.fillStyle = '#c4901a'; X.font = `${r}px 'Lilita One'`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('€', 0, 3); X.restore(); }
export function coinRain2(t, t0, n = 26) { for (let k = 0; k < n; k++) { const h = Math.sin(k * 91.7) * .5 + .5, h2 = Math.sin(k * 37.3) * .5 + .5, tt = t - t0 - h2 * .8; if (tt < 0) continue; const y = -100 + tt * (900 + h * 500), x = 60 + h * 960 + Math.sin(tt * 2 + k) * 30; if (y > 2050) continue; coinShape(x, y, 34 + h2 * 16, tt * 5 + k); } }
