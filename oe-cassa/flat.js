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
// pose: { armR:[a,e,'open'|'point'|'fist'], armL:[...], walk, sit, lean, tilt, face:{lid, shock, grin, sad}, hold: fn(drawn at right hand) }
export function figure(kind, x, y, s, P = {}) {
  const wolf = kind === 'wolf', body = wolf ? NAVY : '#8d8f94', bodyD = wolf ? NAVY2 : '#77797e', skin = wolf ? '#ffffff' : '#8d8f94';
  X.save(); X.translate(x, y); X.scale(s, s); X.rotate((P.lean || 0) * D2R);
  const sit = P.sit || 0, hipY = lerp(-560, -250, sit), shY = hipY - 440;
  // tail
  if (wolf) { X.save(); X.translate(-70, hipY + 40); X.rotate((-35 + Math.sin((P.t || 0) * 2.2) * 6) * D2R); path([[0, 0], [-60, 90], [-110, 230], [-80, 330], [-20, 300], [10, 180], [30, 40]]); fs(FUR); path([[-110, 230], [-80, 330], [-20, 300], [-40, 250]]); fs(FURW, 5); X.restore(); }
  // legs
  const wk = P.walk === undefined ? null : P.walk;
  [-1, 1].forEach(d => { const hip = [d * 48, hipY + 20];
    let knee, ank;
    if (sit) { knee = [d * 190, hipY - 20 + (1 - sit) * 280]; ank = [d * 90, hipY + 40]; }
    else { const sw = wk === null ? 0 : Math.sin(wk + (d > 0 ? Math.PI : 0)) * 24; const a1 = dir(sw), kb = wk === null ? 0 : Math.max(0, Math.cos(wk + (d > 0 ? Math.PI : 0))) * 30; knee = [hip[0] + a1[0] * 270, hip[1] + a1[1] * 270]; const a2 = dir(sw - kb); ank = [knee[0] + a2[0] * 270, knee[1] + a2[1] * 270]; }
    limb(hip, knee, ank, 92, wolf ? NAVY : '#86888d');
    X.beginPath(); X.ellipse(ank[0] + 26, ank[1] + 18, 70, 30, 0, 0, 7); fs(wolf ? '#111114' : '#7a7c81'); });
  // torso
  if (wolf) { path([[-140, shY + 10], [140, shY + 10], [122, hipY - 60], [132, hipY + 95], [-132, hipY + 95], [-122, hipY - 60]]); fs(NAVY);
    X.save(); path([[-140, shY + 10], [140, shY + 10], [122, hipY - 60], [132, hipY + 95], [-132, hipY + 95], [-122, hipY - 60]]); X.clip(); X.strokeStyle = 'rgba(150,165,210,.35)'; X.lineWidth = 2.5; for (let k = -140; k < 140; k += 20) { X.beginPath(); X.moveTo(k, shY); X.lineTo(k, hipY + 100); X.stroke(); } X.restore();
    path([[-46, shY + 8], [46, shY + 8], [0, shY + 200]]); fs('#ffffff', 5);
    path([[-46, shY + 8], [-18, shY + 8], [0, shY + 200], [-60, shY + 140]]); fs(NAVY2, 5); path([[46, shY + 8], [18, shY + 8], [0, shY + 200], [60, shY + 140]]); fs(NAVY2, 5);
    path([[-14, shY + 14], [14, shY + 14], [9, shY + 40], [-9, shY + 40]]); fs('#d81e27', 4); path([[-9, shY + 40], [9, shY + 40], [20, shY + 190], [0, shY + 218], [-20, shY + 190]]); fs('#e0232c', 4);
    path([[-112, shY + 70], [-66, shY + 66], [-70, shY + 82], [-108, shY + 86]]); fs('#ffffff', 4);
    [0, 1].forEach(k => { X.beginPath(); X.arc(-6, shY + 250 + k * 70, 8, 0, 7); fs('#0d1224', 3); }); }
  else { X.beginPath(); X.roundRect(-128, shY, 256, hipY - shY + 70, [70, 70, 40, 40]); fs(body); }
  // head
  const hx = 0, hy = shY - 120;
  X.save(); X.translate(hx, hy); X.rotate((P.tilt || 0) * D2R);
  if (wolf) wolfHead(P.face || {}, P.t || 0); else { X.beginPath(); X.ellipse(0, -10, 92, 112, 0, 0, 7); fs('#8d8f94'); X.beginPath(); X.ellipse(0, 110, 40, 30, 0, 0, 7); }
  X.restore();
  if (!wolf) { X.beginPath(); X.roundRect(-34, shY - 26, 68, 40, 12); fs('#8d8f94'); }
  // arms
  [['L', -1], ['R', 1]].forEach(([k, d]) => { const [a, e, hand] = P['arm' + k] || [8, 6, 'open']; const sh = [d * 128, shY + 40], u = dir(a), el = [sh[0] + d * u[0] * 230, sh[1] + u[1] * 230], v = dir(a + e), wr = [el[0] + d * v[0] * 215, el[1] + v[1] * 215];
    limb(sh, el, wr, 74, body); if (wolf) { X.save(); X.translate(...wr); X.rotate(Math.atan2(d * v[0], v[1]) * -1 + 0); X.restore(); }
    // cuff
    if (wolf) { X.beginPath(); X.arc(wr[0], wr[1], 30, 0, 7); fs('#ffffff', 5); }
    glove(wr, Math.atan2(wr[1] - el[1], wr[0] - el[0]), hand, d, skin, wolf);
    if (k === 'R' && P.hold) { X.save(); X.translate(...wr); P.hold(); X.restore(); }
    if (k === 'L' && P.holdL) { X.save(); X.translate(...wr); P.holdL(); X.restore(); } });
  X.restore();
}
function glove(p, ang, kind, d, col, wolf) { X.save(); X.translate(p[0], p[1]); X.rotate(ang - Math.PI / 2);
  const c = wolf ? '#ffffff' : col;
  if (kind === 'point') { X.beginPath(); X.roundRect(-14, 20, 28, 86, 14); fs(c, 5); X.beginPath(); X.ellipse(0, 26, 40, 38, 0, 0, 7); fs(c, 6); X.beginPath(); X.ellipse(-d * 34, 14, 14, 24, d * .6, 0, 7); fs(c, 5); }
  else if (kind === 'fist') { X.beginPath(); X.ellipse(0, 26, 42, 40, 0, 0, 7); fs(c, 6); X.strokeStyle = INK; X.lineWidth = 3; [-12, 6].forEach(x => { X.beginPath(); X.moveTo(x, 40); X.lineTo(x, 60); X.stroke(); }); }
  else { [-24, -8, 8, 24].forEach((x, k) => { X.beginPath(); X.roundRect(x - 10, 24, 20, 56 - Math.abs(k - 1.5) * 8, 10); fs(c, 4); }); X.beginPath(); X.ellipse(0, 28, 42, 40, 0, 0, 7); fs(c, 6); X.beginPath(); X.ellipse(-d * 38, 18, 13, 26, d * .7, 0, 7); fs(c, 4); }
  if (wolf && kind !== 'point') { X.strokeStyle = INK; X.lineWidth = 3; [-12, 0, 12].forEach(x => { X.beginPath(); X.moveTo(x, -2); X.lineTo(x, 14); X.stroke(); }); }
  X.restore(); }
export function wolfHead(f, t) {
  // neck ruff + ears
  path([[-80, 70], [-40, 110], [0, 90], [40, 112], [80, 70], [60, 30], [-60, 30]]); fs(FURW);
  path([[-78, -60], [-112, -215], [-20, -95]]); fs(FUR2); path([[-74, -78], [-96, -180], [-36, -100]]); fs('#d9a2aa', 4);
  path([[8, -92], [52, -232], [96, -78]]); fs(FUR2); path([[24, -96], [52, -196], [80, -88]]); fs('#d9a2aa', 4);
  // skull
  X.beginPath(); X.ellipse(0, -10, 108, 102, 0, 0, 7); fs(FUR);
  X.save(); X.beginPath(); X.ellipse(0, -10, 108, 102, 0, 0, 7); X.clip(); X.fillStyle = FUR2; X.beginPath(); X.ellipse(-30, -90, 120, 60, -.2, 0, 7); X.fill(); X.restore();
  // cheek tufts (white jagged)
  path([[-70, 10], [-150, 30], [-100, 45], [-160, 75], [-95, 80], [-130, 112], [-50, 90], [-20, 60]]); fs(FURW);
  path([[70, 40], [120, 70], [92, 82], [124, 108], [60, 96], [30, 70]]); fs(FURW);
  // snout
  path([[30, -38], [205, -6], [214, 18], [190, 34], [40, 52]]); fs(FUR);
  const open = f.shock ? 34 : f.grin ? 14 : 0;
  path([[50, 36], [188, 32], [170, 54 + open], [62, 70 + open * .6]]); fs(FURW);
  if (open) { path([[60, 40], [186, 34], [168, 46 + open], [70, 56 + open * .5]]); fs(f.shock ? '#3a1018' : '#ffffff', 4); }
  X.beginPath(); X.ellipse(206, -2, 24, 16, .15, 0, 7); fs('#121214', 4); X.fillStyle = 'rgba(255,255,255,.5)'; X.beginPath(); X.ellipse(200, -8, 8, 4, .2, 0, 7); X.fill();
  if (!open) { X.strokeStyle = INK; X.lineWidth = 5; X.lineCap = 'round'; X.beginPath(); X.moveTo(110, 40); X.quadraticCurveTo(150, 46, 172, 28); X.stroke(); }
  if (f.shades) { path([[-58, -66], [100, -70], [96, -30], [72, -22], [40, -30], [20, -46], [-6, -30], [-44, -26]]); fs('#0c0c10', 5); X.fillStyle = 'rgba(255,255,255,.35)'; X.fillRect(50, -62, 30, 6); return; }
  // eyes (back eye smaller)
  const lid = f.shock ? -.2 : f.wide ? .15 : f.closed ? 1 : .52;
  [[-20, -48, .75], [58, -50, 1]].forEach(([ex, ey, k]) => { X.save(); X.translate(ex, ey); X.scale(k, k);
    X.beginPath(); X.ellipse(0, 0, 30, 22, -.1, 0, 7); fs('#f2b628', 5); X.fillStyle = INK; X.beginPath(); X.ellipse(6, 2, f.shock ? 6 : 9, f.shock ? 6 : 11, 0, 0, 7); X.fill();
    if (lid > 0) { X.save(); X.beginPath(); X.ellipse(0, 0, 30, 22, -.1, 0, 7); X.clip(); X.fillStyle = FUR2; X.fillRect(-40, -30, 80, 52 * lid); X.restore(); X.strokeStyle = INK; X.lineWidth = 6; X.beginPath(); X.moveTo(-30, -22 + 44 * lid); X.lineTo(30, -26 + 44 * lid); X.stroke(); }
    if (f.shades) { X.restore(); return; }
    X.strokeStyle = INK; X.lineWidth = 11; X.lineCap = 'round'; X.beginPath(); const by = f.shock ? -44 : -32; if (f.sad) { X.moveTo(-30, by); X.lineTo(28, by - 12); } else { X.moveTo(-30, by - 12); X.lineTo(28, by + (f.shock ? -6 : 4)); } X.stroke(); X.restore(); });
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
