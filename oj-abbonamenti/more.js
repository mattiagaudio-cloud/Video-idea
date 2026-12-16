// Extra props for the wolf videos: chat screen, bank statement, sofa, icons (TV, note, dumbbell), month calendar, gift, bed.
import { clamp, lerp, back, X, A } from './kit.js';
import { rr, ease, INK } from './flat.js';
const F = (px, f = 'Lilita One') => `${px}px '${f}'`;
function wrap(s, maxW) { const out = []; let cur = ''; s.split(' ').forEach(w => { const n = cur ? cur + ' ' + w : w; if (X.measureText(n).width > maxW && cur) { out.push(cur); cur = w; } else cur = n; }); out.push(cur); return out; }
// msgs: [{t, from, text, me}] — each bubble pops in at t; typing dots 0.6 s before
export function chatScreen(w, h, t, title, sub, msgs) {
  X.fillStyle = '#ece5dd'; X.fillRect(0, 0, w, h); X.fillStyle = '#2b3a4a'; X.fillRect(0, 0, w, 110);
  X.fillStyle = '#9aa3b2'; X.beginPath(); X.arc(46, 64, 26, 0, 7); X.fill(); X.fillStyle = '#fff'; X.font = F(26); X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText(title, 84, 54); X.font = F(17); X.fillStyle = '#c9d2dc'; X.fillText(sub, 84, 82);
  let y = 140; X.textBaseline = 'top';
  msgs.forEach(m => { if (t < m.t - .6) return; X.font = F(27); const lines = t < m.t ? null : wrap(m.text, w - 90); const bh = lines ? 22 + lines.length * 34 + (m.from ? 24 : 0) : 46, bw = lines ? Math.min(w - 60, Math.max(...lines.map(l => X.measureText(l).width), m.from ? X.measureText(m.from).width : 0) + 36) : 90;
    const x = m.me ? w - 20 - bw : 20, k = lines ? back(clamp((t - m.t) / .3), 2) : 1;
    X.save(); X.translate(x + (m.me ? bw : 0), y); X.scale(k, k); X.translate(-(m.me ? bw : 0), 0); rr(0, 0, bw, bh, 16, m.me ? '#dcf8c6' : '#ffffff', 3);
    if (!lines) { for (let d = 0; d < 3; d++) { X.fillStyle = `rgba(80,80,90,${.4 + .5 * (Math.sin(t * 8 - d) > 0)})`; X.beginPath(); X.arc(28 + d * 17, 23, 6, 0, 7); X.fill(); } }
    else { let yy = 11; if (m.from) { X.fillStyle = m.col || '#c2410c'; X.font = F(19); X.fillText(m.from, 16, yy); yy += 24; } X.fillStyle = '#1d1d24'; X.font = F(27); lines.forEach(l => { X.fillText(l, 16, yy); yy += 34; }); }
    X.restore(); y += bh + 14; });
}
// rows: [[name, amount, color]] appear one by one from t0, total appears at tt
export function bankScreen(w, h, t, t0, rows, tt, total, totCol = '#c4121c') {
  X.fillStyle = '#f4f4f6'; X.fillRect(0, 0, w, h); X.fillStyle = '#1d1d24'; X.fillRect(0, 0, w, 120); X.fillStyle = '#fff'; X.font = F(30); X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText('Estratto conto', 24, 62);
  rows.forEach(([n, a, c], k) => { const u = clamp((t - t0 - k * .22) / .25); if (u <= 0) return; const y = 150 + k * 74; X.globalAlpha = u; X.save(); X.translate(lerp(40, 0, ease(u)), 0);
    X.fillStyle = c; X.beginPath(); X.arc(44, y + 30, 22, 0, 7); X.fill(); X.fillStyle = '#fff'; X.font = F(22); X.textAlign = 'center'; X.fillText(n[0], 44, y + 32);
    X.textAlign = 'left'; X.fillStyle = '#1d1d24'; X.font = F(18); X.fillText(n, 76, y + 22); X.fillStyle = '#8a8a96'; X.font = F(14); X.fillText('Rinnovo automatico', 78, y + 46);
    X.textAlign = 'right'; X.fillStyle = a[0] === '+' ? '#16a34a' : '#1d1d24'; X.font = "700 17px 'JB Mono'"; X.fillText(a, w - 16, y + 24); X.restore(); X.globalAlpha = 1; });
  if (t > tt) { const k = back(clamp((t - tt) / .35), 2); X.save(); X.translate(w / 2, h - 80); X.scale(k, k); rr(-w / 2 + 16, -44, w - 32, 88, 14, totCol, 4); X.fillStyle = '#fff'; X.textAlign = 'center'; X.font = "700 25px 'JB Mono'"; X.fillText(total, 0, 2); X.restore(); }
}
export function sofa(x, y, s, col = '#6b3f3a') { X.save(); X.translate(x, y); X.scale(s, s); rr(-330, -330, 660, 230, 40, col, 6); rr(-380, -200, 110, 200, 34, col, 6); rr(270, -200, 110, 200, 34, col, 6); rr(-280, -160, 560, 120, 24, '#7d4b45', 6);
  X.fillStyle = '#2a2a2e'; X.fillRect(-340, 0, 24, 40); X.fillRect(316, 0, 24, 40); X.restore(); }
export function tvIcon(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); rr(-110, -80, 220, 150, 16, '#1d1d24', 6); rr(-94, -66, 188, 122, 8, '#3b82f6', 4); X.fillStyle = '#fff'; X.beginPath(); X.moveTo(-20, -30); X.lineTo(30, -5); X.lineTo(-20, 20); X.closePath(); X.fill(); X.strokeStyle = INK; X.lineWidth = 6; X.beginPath(); X.moveTo(-40, 110); X.lineTo(0, 72); X.lineTo(40, 110); X.stroke(); X.restore(); }
export function noteIcon(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.arc(0, 0, 110, 0, 7); X.fillStyle = '#16a34a'; X.fill(); X.lineWidth = 6; X.strokeStyle = INK; X.stroke(); X.fillStyle = '#fff'; X.beginPath(); X.ellipse(-30, 40, 26, 20, -.4, 0, 7); X.fill(); X.beginPath(); X.ellipse(40, 24, 26, 20, -.4, 0, 7); X.fill(); X.fillRect(-10, -60, 12, 100); X.fillRect(60, -76, 12, 100); X.beginPath(); X.moveTo(-10, -60); X.lineTo(72, -76); X.lineTo(72, -50); X.lineTo(-10, -34); X.fill(); X.restore(); }
export function dumbbell(x, y, s, web = 0) { X.save(); X.translate(x, y); X.scale(s, s); rr(-120, -12, 240, 24, 8, '#9aa3b2', 5); [-1, 1].forEach(d => { rr(d * 120 - 22, -70, 44, 140, 10, '#2a2a2e', 6); rr(d * 160 - 18, -52, 36, 104, 10, '#3a3a40', 6); });
  if (web > 0) { X.globalAlpha = web; X.strokeStyle = 'rgba(240,240,245,.9)'; X.lineWidth = 2.5; const cx = 120, cy = -70; for (let k = 0; k < 6; k++) { const a = Math.PI * .5 + k * .32; X.beginPath(); X.moveTo(cx, cy); X.lineTo(cx + Math.cos(a) * -150, cy + Math.sin(a) * 150 - 150); X.stroke(); }
    for (let r = 40; r < 150; r += 30) { X.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI * .5 + k * .32; const px = cx + Math.cos(a) * -r, py = cy + Math.sin(a) * r - r; k ? X.lineTo(px, py) : X.moveTo(px, py); } X.stroke(); } X.globalAlpha = 1; } X.restore(); }
export function cake(x, y, s, lit = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-70, -40, 140, 70, 12, '#f6c7d3', 5); rr(-70, -40, 140, 22, 10, '#fff', 4); X.fillStyle = '#e0232c'; X.fillRect(-4, -78, 8, 38);
  if (lit) { X.fillStyle = '#f4c518'; X.beginPath(); X.ellipse(0, -90, 9, 15, 0, 0, 7); X.fill(); } X.restore(); }
export function monthCal(x, y, s, t, marks) { X.save(); X.translate(x, y); X.scale(s, s); rr(-400, -330, 800, 660, 24, '#fbfbf6', 7); X.fillStyle = '#c4121c'; X.beginPath(); X.roundRect(-397, -327, 794, 100, [20, 20, 0, 0]); X.fill();
  X.fillStyle = '#fff'; X.font = "60px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('QUESTO MESE', 0, -276);
  for (let d = 0; d < 35; d++) { const cx = -342 + (d % 7) * 114, cy = -170 + Math.floor(d / 7) * 104; rr(cx - 50, cy - 44, 100, 88, 10, '#fff', 3); X.fillStyle = '#9a9aa6'; X.font = "24px 'Lilita One'"; X.textAlign = 'left'; X.fillText(String(d + 1 <= 31 ? d + 1 : ''), cx - 40, cy - 26); }
  marks.forEach(([d, tm]) => { if (t < tm) return; const k = back(clamp((t - tm) / .35), 2.5), cx = -342 + (d % 7) * 114, cy = -170 + Math.floor(d / 7) * 104; X.save(); X.translate(cx, cy + 14); X.scale(k * .48, k * .48); cake(0, 0, 1); X.restore(); });
  X.restore(); }
export function gift(x, y, s, open = 0) { X.save(); X.translate(x, y); X.scale(s, s); rr(-90, -70, 180, 140, 10, '#7c3aed', 6); X.fillStyle = '#f4c518'; X.fillRect(-14, -70, 28, 140);
  X.save(); X.translate(0, -70 - open * 60); X.rotate(-open * .4); rr(-104, -34, 208, 40, 10, '#8b5cf6', 6); X.fillStyle = '#f4c518'; X.fillRect(-14, -34, 28, 40); X.beginPath(); X.ellipse(-30, -46, 30, 18, -.4, 0, 7); X.ellipse(30, -46, 30, 18, .4, 0, 7); X.fillStyle = '#f4c518'; X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke(); X.restore(); X.restore(); }
export function bed(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = '#5a3420'; X.fillRect(-440, -320, 40, 340); X.fillRect(400, -200, 40, 220); rr(-410, -150, 840, 120, 16, '#e9e9ee', 6); rr(-390, -230, 220, 90, 40, '#fff', 6); X.restore(); }
export function thermo(x, y, s, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-8, -90, 16, 110, 8, '#fff', 4); X.beginPath(); X.arc(0, 24, 14, 0, 7); X.fillStyle = '#e0232c'; X.fill(); X.lineWidth = 4; X.strokeStyle = INK; X.stroke(); X.fillStyle = '#e0232c'; X.fillRect(-3, -40, 6, 60); X.restore(); }
export function moonWindow(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); rr(-140, -180, 280, 360, 10, '#14213d', 7); X.fillStyle = '#f4f1d0'; X.beginPath(); X.arc(50, -80, 40, 0, 7); X.fill(); X.fillStyle = '#14213d'; X.beginPath(); X.arc(66, -92, 36, 0, 7); X.fill(); X.strokeStyle = INK; X.lineWidth = 7; X.beginPath(); X.moveTo(0, -180); X.lineTo(0, 180); X.moveTo(-140, 0); X.lineTo(140, 0); X.stroke(); X.restore(); }
export function clockTag(x, y, s, txt) { X.save(); X.translate(x, y); X.scale(s, s); rr(-120, -46, 240, 92, 14, '#111114', 5); X.fillStyle = '#ff4d4d'; X.font = "700 46px 'JB Mono'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(txt, 0, 3); X.restore(); }
