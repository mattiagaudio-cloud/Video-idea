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
const STR = 'rgba(165,182,232,.42)';
function offLine(pts, o) { X.beginPath(); pts.forEach((p, k) => { const q = pts[Math.min(k + 1, pts.length - 1)], r = pts[Math.max(k - 1, 0)], dx = q[0] - r[0], dy = q[1] - r[1], L = Math.hypot(dx, dy) || 1; const x = p[0] - dy / L * o, y = p[1] + dx / L * o; k ? X.lineTo(x, y) : X.moveTo(x, y); }); X.stroke(); }
function sleeve(a, b, c, w, col, stripes) { limb(a, b, c, w, col); if (!stripes) return; X.strokeStyle = STR; X.lineWidth = 2.2; X.lineCap = 'butt'; for (let o = -w / 2 + 9; o < w / 2 - 4; o += 13) offLine([a, b, c], o); }
function torsoPath(shY, hipY) { X.beginPath(); X.moveTo(-112, shY + 8); X.quadraticCurveTo(-120, shY + 2, -108, shY - 6); X.lineTo(108, shY - 6); X.quadraticCurveTo(120, shY + 2, 112, shY + 8);
  X.quadraticCurveTo(96, (shY + hipY) / 2, 82, hipY - 40); X.quadraticCurveTo(96, hipY + 40, 102, hipY + 120); X.lineTo(4, hipY + 128); X.lineTo(-4, hipY + 128); X.lineTo(-102, hipY + 120); X.quadraticCurveTo(-96, hipY + 40, -82, hipY - 40); X.quadraticCurveTo(-96, (shY + hipY) / 2, -112, shY + 8); X.closePath(); }
export function figure(kind, x, y, s, P = {}) {
  const wolf = kind === 'wolf', body = wolf ? NAVY : '#8d8f94', skin = wolf ? '#ffffff' : '#8d8f94', t = P.t || 0;
  X.save(); X.translate(x, y); X.scale(s, s); X.rotate((P.lean || 0) * D2R);
  const sit = P.sit || 0, hipY = lerp(-640, -250, sit), shY = hipY - 360;
  // tail: long, hangs behind the left leg down to the floor
  if (wolf) { const sw = Math.sin(t * 2.1) * 10; X.save(); X.translate(-60, hipY + 50); X.rotate((sw - 6) * D2R);
    X.beginPath(); X.moveTo(-10, -10); X.bezierCurveTo(-120, 60, -150, 260, -150, 420); X.bezierCurveTo(-150, 500, -120, 560, -80, 560); X.bezierCurveTo(-40, 560, -40, 470, -50, 420); X.bezierCurveTo(-60, 260, -20, 120, 40, 30); X.closePath(); fs(FUR);
    X.save(); X.clip(); X.beginPath(); X.ellipse(-100, 540, 80, 90, 0, 0, 7); X.fillStyle = FURW; X.fill(); X.restore(); X.beginPath(); X.moveTo(-10, -10); X.bezierCurveTo(-120, 60, -150, 260, -150, 420); X.bezierCurveTo(-150, 500, -120, 560, -80, 560); X.bezierCurveTo(-40, 560, -40, 470, -50, 420); X.bezierCurveTo(-60, 260, -20, 120, 40, 30); X.closePath(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke(); X.restore(); }
  // legs: long and slim, pinstriped trousers, pointed shoes
  const wk = P.walk === undefined ? null : P.walk;
  [-1, 1].forEach(d => { const hip = [d * 44, hipY + 40];
    let knee, ank;
    if (sit) { knee = [d * 170, hipY - 20 + (1 - sit) * 300]; ank = [d * 100, hipY + 40 + 210 * sit]; }
    else { const sw = wk === null ? 0 : Math.sin(wk + (d > 0 ? Math.PI : 0)) * 24; const a1 = dir(sw), kb = wk === null ? 0 : Math.max(0, Math.cos(wk + (d > 0 ? Math.PI : 0))) * 30; knee = [hip[0] + a1[0] * 300, hip[1] + a1[1] * 300]; const a2 = dir(sw - kb); ank = [knee[0] + a2[0] * 300, knee[1] + a2[1] * 300]; }
    sleeve(hip, knee, ank, 68, wolf ? NAVY : '#86888d', wolf);
    X.beginPath(); X.moveTo(ank[0] - 40, ank[1] - 6); X.quadraticCurveTo(ank[0] + 20, ank[1] - 22, ank[0] + 96, ank[1] + 18); X.quadraticCurveTo(ank[0] + 40, ank[1] + 36, ank[0] - 40, ank[1] + 32); X.closePath(); fs(wolf ? '#101013' : '#7a7c81');
    if (wolf) { X.fillStyle = 'rgba(255,255,255,.25)'; X.beginPath(); X.ellipse(ank[0] + 30, ank[1] + 2, 22, 5, .2, 0, 7); X.fill(); } });
  // torso
  if (wolf) { torsoPath(shY, hipY); fs(NAVY); X.save(); torsoPath(shY, hipY); X.clip(); X.strokeStyle = STR; X.lineWidth = 2.4; for (let k = -120; k < 120; k += 14) { X.beginPath(); X.moveTo(k, shY - 10); X.lineTo(k, hipY + 130); X.stroke(); }
      X.fillStyle = 'rgba(0,0,0,.18)'; X.fillRect(-120, shY - 10, 30, hipY - shY + 140); X.restore();
    // shirt + collar + tie
    path([[-40, shY - 4], [40, shY - 4], [0, shY + 220]]); fs('#ffffff', 5);
    path([[-40, shY - 6], [-2, shY + 30], [-30, shY + 44]]); fs('#ffffff', 4); path([[40, shY - 6], [2, shY + 30], [30, shY + 44]]); fs('#ffffff', 4);
    path([[-13, shY + 22], [13, shY + 22], [9, shY + 50], [-9, shY + 50]]); fs('#c8161f', 4); path([[-9, shY + 50], [9, shY + 50], [18, shY + 200], [0, shY + 226], [-18, shY + 200]]); fs('#e0232c', 4);
    X.strokeStyle = 'rgba(120,0,10,.45)'; X.lineWidth = 3; for (let k = 0; k < 6; k++) { X.beginPath(); X.moveTo(-10, shY + 70 + k * 24); X.lineTo(12, shY + 58 + k * 24); X.stroke(); }
    rr(-22, shY + 150, 44, 9, 3, '#e6b23a', 3);
    // peak lapels
    [-1, 1].forEach(d => { path([[d * 42, shY - 6], [d * 6, shY + 250], [d * 70, shY + 120], [d * 104, shY + 54], [d * 66, shY + 60], [d * 70, shY + 22]]); fs(NAVY2, 5); });
    // pocket square, buttons, flap pockets
    path([[-92, shY + 150], [-50, shY + 150], [-58, shY + 128], [-70, shY + 140], [-80, shY + 124]]); fs('#ffffff', 4);
    X.strokeStyle = INK; X.lineWidth = 5; X.beginPath(); X.moveTo(-96, shY + 156); X.lineTo(-46, shY + 156); X.stroke();
    [0, 1].forEach(k => { X.beginPath(); X.arc(0, shY + 278 + k * 62, 7, 0, 7); fs('#0d1224', 3); });
    [-1, 1].forEach(d => { X.strokeStyle = INK; X.lineWidth = 5; X.beginPath(); X.moveTo(d * 30, hipY + 34); X.lineTo(d * 88, hipY + 34); X.stroke(); });
    X.strokeStyle = INK; X.lineWidth = 4; X.beginPath(); X.moveTo(0, shY + 250); X.lineTo(0, hipY + 126); X.stroke(); }
  else { X.beginPath(); X.roundRect(-104, shY - 6, 208, hipY - shY + 90, [60, 60, 30, 30]); fs(body); }
  // neck + head
  const hy = shY - 108;
  if (!wolf) { X.beginPath(); X.roundRect(-28, shY - 40, 56, 50, 12); fs('#8d8f94'); }
  else { X.beginPath(); X.roundRect(-30, shY - 60, 60, 70, 14); fs(FUR, 5); }
  X.save(); X.translate(0, hy); X.rotate((P.tilt || 0) * D2R);
  if (wolf) { X.scale(1.02, 1.02); wolfHead(P.face || {}, t); } else { X.beginPath(); X.ellipse(0, -18, 80, 100, 0, 0, 7); fs('#8d8f94'); }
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

// ---------- props ----------
export function rr(x, y, w, h, r, fill, lw = 6) { X.beginPath(); X.roundRect(x, y, w, h, r); fs(fill, lw); }
export function phone(x, y, s, drawScr, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-180, -360, 360, 720, 50, '#18181c', 7); X.save(); X.beginPath(); X.roundRect(-160, -335, 320, 670, 34); X.clip(); X.translate(-160, -335); drawScr(320, 670); X.restore(); X.restore(); }
export function buddyHeader(w, title) { X.fillStyle = '#f4f4f6'; X.fillRect(0, 0, w, 700); X.fillStyle = '#f4c518'; X.fillRect(0, 0, w, 140); X.fillStyle = '#1d1d24'; X.beginPath(); X.arc(56, 84, 28, 0, 7); X.fill(); X.fillStyle = '#f4c518'; X.font = "36px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('B', 56, 86);
  X.fillStyle = '#1d1d24'; X.textAlign = 'left'; X.font = "46px 'Lilita One'"; X.fillText(title, 98, 86); }
export function codeScreen(w, h, t, tc, code) { buddyHeader(w, 'Buddy'); X.fillStyle = '#1d1d24'; X.font = "38px 'Lilita One'"; X.fillText('APRI IL CONTO', 30, 210); X.font = "24px 'Lilita One'"; X.fillStyle = '#6a6a78'; X.fillText('Codice amico', 30, 285);
  X.lineWidth = 4; X.strokeStyle = t > tc ? '#ee1d25' : '#b8b8c4'; X.strokeRect(30, 305, w - 60, 74); const n = clamp(Math.floor((t - tc) / .055), 0, code.length); X.fillStyle = '#1d1d24'; X.font = "700 30px 'JB Mono'"; X.fillText(code.slice(0, n) + (t > tc && n < code.length && Math.floor(t * 4) % 2 ? '|' : ''), 44, 343);
  const ok = n >= code.length; X.fillStyle = ok ? '#16a34a' : '#c9c9d2'; X.beginPath(); X.roundRect(30, 420, w - 60, 80, 40); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.font = "34px 'Lilita One'"; X.fillText(ok ? 'CONTINUA ✓' : 'CONTINUA', w / 2, 462);
  X.textAlign = 'left'; X.fillStyle = '#6a6a78'; X.font = "22px 'Lilita One'"; X.fillText('Acquisto ≥ 10 € entro 30 giorni', 30, 560); }
export function pos(x, y, s, mode, total = '10,00 €', label = 'TOTALE', rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rr(-130, -230, 260, 460, 34, '#25282f', 7); X.fillStyle = mode === 'no' ? '#c4121c' : mode === 'ok' ? '#16a34a' : '#0f1720'; X.beginPath(); X.roundRect(-108, -205, 216, 250, 18); X.fill();
  X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineCap = 'round'; X.lineJoin = 'round';
  if (mode === 'no') { X.strokeStyle = '#fff'; X.lineWidth = 18; X.beginPath(); X.moveTo(-40, -160); X.lineTo(40, -80); X.moveTo(40, -160); X.lineTo(-40, -80); X.stroke(); X.font = "40px 'Lilita One'"; X.fillText('RIFIUTATA', 0, -20); X.font = "20px 'Lilita One'"; X.fillText('fondi insufficienti', 0, 16); }
  else if (mode === 'ok') { X.strokeStyle = '#fff'; X.lineWidth = 18; X.beginPath(); X.moveTo(-50, -120); X.lineTo(-12, -82); X.lineTo(52, -160); X.stroke(); X.font = "44px 'Lilita One'"; X.fillText('PAGATO', 0, -20); X.font = "700 26px 'JB Mono'"; X.fillText(total, 0, 20); }
  else { X.font = "22px 'Lilita One'"; X.fillStyle = '#9fb3c8'; X.fillText(label, 0, -170); X.fillStyle = '#fff'; X.font = "700 46px 'JB Mono'"; X.fillText(total, 0, -118); X.strokeStyle = '#fff'; X.lineWidth = 6; [24, 44, 64].forEach(r => { X.beginPath(); X.arc(-14, -30, r, -.7, .7); X.stroke(); }); }
  X.fillStyle = '#3a3e47'; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { X.beginPath(); X.roundRect(-90 + c * 64, 70 + r * 46, 52, 34, 8); X.fill(); } X.restore(); }
export function cardShape(kind, s = 1) { X.save(); X.scale(s, s); rr(-85, -54, 170, 108, 12, kind === 'buddy' ? '#1d1d24' : '#9aa3b2', 5);
  if (kind === 'buddy') { X.fillStyle = '#f4c518'; X.beginPath(); X.arc(-52, -24, 16, 0, 7); X.fill(); X.fillStyle = '#1d1d24'; X.font = "20px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('B', -52, -22); X.fillStyle = '#fff'; X.font = "24px 'Lilita One'"; X.textAlign = 'left'; X.fillText('Buddy', -28, -22); }
  X.fillStyle = '#d8b25a'; X.fillRect(-62, 4, 30, 22); X.restore(); }
export function note10(s = 1) { X.save(); X.scale(s, s); rr(-110, -55, 220, 110, 8, '#e98b5e', 5); X.fillStyle = '#f7c9ab'; X.fillRect(-98, -44, 196, 88); X.fillStyle = '#c65a2e'; X.font = "58px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('10', -45, 4); X.font = "24px 'Lilita One'"; X.fillText('EURO', 45, 4); X.restore(); }
export function walletShape(open, noteUp = 0, s = 1) { X.save(); X.scale(s, s); const w = 170 * lerp(.5, 1, open); rr(-w, -70, w * 2, 140, 18, '#5a3420', 6); if (open > .5) { X.strokeStyle = '#3c2214'; X.lineWidth = 5; X.beginPath(); X.moveTo(0, -66); X.lineTo(0, 66); X.stroke(); X.save(); X.translate(w * .45, -20 - noteUp * 120); X.rotate(-.1 * noteUp); note10(lerp(.6, 1.1, noteUp)); X.restore(); rr(-w + 20, -40, w - 40, 30, 8, '#7a4a30', 4); } X.restore(); }
export function coinShape(x, y, r, rot = 0) { X.save(); X.translate(x, y); X.scale(Math.abs(Math.cos(rot)) * .8 + .2, 1); X.beginPath(); X.arc(0, 0, r, 0, 7); fs('#f2c230', 5); X.beginPath(); X.arc(0, 0, r * .72, 0, 7); X.strokeStyle = '#c4901a'; X.lineWidth = 4; X.stroke(); X.fillStyle = '#c4901a'; X.font = `${r}px 'Lilita One'`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('€', 0, 3); X.restore(); }
export function coinRain2(t, t0, n = 26) { for (let k = 0; k < n; k++) { const h = Math.sin(k * 91.7) * .5 + .5, h2 = Math.sin(k * 37.3) * .5 + .5, tt = t - t0 - h2 * .8; if (tt < 0) continue; const y = -100 + tt * (900 + h * 500), x = 60 + h * 960 + Math.sin(tt * 2 + k) * 30; if (y > 2050) continue; coinShape(x, y, 34 + h2 * 16, tt * 5 + k); } }
