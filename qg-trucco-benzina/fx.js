// Attention effects for the wolf videos: golden ray burst, twinkling sparkles, the "idea" light bulb, manga speed lines,
// comic impact burst, white/red flash, screen shake, a living wolf (breathing, sway, talking gestures, hop) and a squash-pop.
import { clamp, lerp, back, X } from './kit.js';
import { figure, ease, INK } from './flat.js';
const TAU = Math.PI * 2, h = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export function rays(x, y, a, t, col = '255,210,80', n = 18, R = 1500) { if (a <= 0) return; X.save(); X.translate(x, y); X.rotate(t * .35); X.globalAlpha = clamp(a) * .55;
  const g = X.createRadialGradient(0, 0, 40, 0, 0, R); g.addColorStop(0, `rgba(${col},.95)`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g;
  for (let k = 0; k < n; k++) { X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, R, k * TAU / n, k * TAU / n + TAU / n * .45); X.closePath(); X.fill(); }
  X.globalAlpha = clamp(a) * .8; const g2 = X.createRadialGradient(0, 0, 0, 0, 0, 520); g2.addColorStop(0, `rgba(${col},.9)`); g2.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g2; X.beginPath(); X.arc(0, 0, 520, 0, TAU); X.fill(); X.restore(); }
export function star4(x, y, r, rot = 0, col = '#fff7c2') { X.save(); X.translate(x, y); X.rotate(rot); X.beginPath(); for (let k = 0; k < 8; k++) { const rr = k % 2 ? r * .22 : r, an = k * TAU / 8; k ? X.lineTo(Math.cos(an) * rr, Math.sin(an) * rr) : X.moveTo(rr, 0); } X.closePath();
  X.shadowColor = '#ffd23a'; X.shadowBlur = r * .9; X.fillStyle = col; X.fill(); X.shadowBlur = 0; X.restore(); }
// n sparkles twinkling in an ellipse around (cx, cy)
export function sparkles(t, t0, cx, cy, rx, ry, n = 14, a = 1, seed = 1) { if (t < t0 || a <= 0) return; for (let k = 0; k < n; k++) { const ph = (t - t0) * (1.6 + h(k + seed) * 1.4) + h(k * 3 + seed) * 6, tw = Math.max(0, Math.sin(ph)), an = h(k * 7 + seed) * TAU, rr = .55 + h(k * 11 + seed) * .45;
  const pop = back(clamp((t - t0 - h(k + 9) * .35) / .25), 2.4); if (pop <= 0) continue; X.globalAlpha = clamp(a); star4(cx + Math.cos(an) * rx * rr, cy + Math.sin(an) * ry * rr, (14 + h(k + 5) * 26) * tw * pop, ph * .3); } X.globalAlpha = 1; }
// light bulb that pops in above a head, glows and radiates
export function bulb(x, y, a, t, s = 1) { if (a <= 0) return; const k = back(clamp(a), 2.6) * s; X.save(); X.translate(x, y + Math.sin(t * 3) * 6); X.scale(k, k);
  const gl = X.createRadialGradient(0, -20, 10, 0, -20, 220); gl.addColorStop(0, 'rgba(255,236,140,.95)'); gl.addColorStop(1, 'rgba(255,220,80,0)'); X.fillStyle = gl; X.beginPath(); X.arc(0, -20, 220, 0, TAU); X.fill();
  X.strokeStyle = '#ffd23a'; X.lineWidth = 10; X.lineCap = 'round'; for (let q = 0; q < 8; q++) { const an = -Math.PI / 2 + (q - 3.5) * .42, r0 = 112 + Math.sin(t * 9 + q) * 6; X.beginPath(); X.moveTo(Math.cos(an) * r0, -20 + Math.sin(an) * r0); X.lineTo(Math.cos(an) * (r0 + 46), -20 + Math.sin(an) * (r0 + 46)); X.stroke(); }
  X.beginPath(); X.arc(0, -30, 80, Math.PI * .78, Math.PI * .22, false); X.quadraticCurveTo(44, 40, 34, 70); X.lineTo(-34, 70); X.quadraticCurveTo(-44, 40, -64, 20); X.closePath(); X.fillStyle = '#fff1a8'; X.fill(); X.lineWidth = 7; X.strokeStyle = INK; X.stroke();
  X.strokeStyle = '#f29a1a'; X.lineWidth = 5; X.beginPath(); X.moveTo(-22, 66); X.lineTo(-14, 0); X.lineTo(-4, 20); X.lineTo(6, 0); X.lineTo(14, 20); X.lineTo(22, 66); X.stroke();
  X.fillStyle = 'rgba(255,255,255,.8)'; X.beginPath(); X.ellipse(-34, -54, 14, 24, .5, 0, TAU); X.fill();
  [0, 1, 2].forEach(q => { X.beginPath(); X.roundRect(-38, 70 + q * 18, 76, 16, 6); X.fillStyle = '#9aa3b2'; X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke(); }); X.restore(); }
// manga speed lines toward the centre
export function speedLines(cx, cy, a, t, n = 46, col = '255,255,255') { if (a <= 0) return; X.save(); X.globalAlpha = clamp(a) * .85; X.fillStyle = `rgb(${col})`; const f = Math.floor(t * 24);
  for (let k = 0; k < n; k++) { const an = h(k + f * 3) * TAU, r0 = 520 + h(k * 5 + f) * 260, r1 = 1500, w = .012 + h(k * 9) * .02; X.beginPath(); X.moveTo(cx + Math.cos(an - w) * r1, cy + Math.sin(an - w) * r1); X.lineTo(cx + Math.cos(an) * r0, cy + Math.sin(an) * r0); X.lineTo(cx + Math.cos(an + w) * r1, cy + Math.sin(an + w) * r1); X.fill(); } X.restore(); }
// comic impact burst with a word
export function burst(x, y, a, word, col = '#ffd23a', fg = '#e0232c', R = 300, rot = -.12) { if (a <= 0) return; const k = back(clamp(a), 2.8); X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k);
  X.beginPath(); for (let q = 0; q < 28; q++) { const r = q % 2 ? R * .62 : R * (.92 + h(q) * .18), an = q * TAU / 28; q ? X.lineTo(Math.cos(an) * r, Math.sin(an) * r * .78) : X.moveTo(r, 0); } X.closePath(); X.fillStyle = col; X.fill(); X.lineWidth = 10; X.strokeStyle = INK; X.stroke();
  X.font = `${R * .44}px 'Anton'`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 14; X.strokeStyle = INK; X.strokeText(word, 0, 6); X.fillStyle = fg; X.fillText(word, 0, 6); X.restore(); }
export function flash(a, col = '255,255,255') { if (a <= 0) return; X.fillStyle = `rgba(${col},${clamp(a)})`; X.fillRect(-2000, -2000, 6000, 6000); }
// decaying shake offset from a list of [t0, amp]
export function shake(t, list) { let dx = 0, dy = 0; list.forEach(([t0, amp, dur = .45]) => { const u = t - t0; if (u < 0 || u > dur) return; const e = amp * (1 - u / dur) ** 2; dx += Math.sin(u * 83) * e; dy += Math.cos(u * 71) * e; }); return [dx, dy]; }
// living wolf: breathing, sway, gesture while talking, optional hop and pop-in
export function wolf(x, y, s, P = {}) { const t = P.t || 0, br = Math.sin(t * 2.4), hop = P.hop ? Math.abs(Math.sin(t * 7)) * 60 * P.hop : 0, pop = P.pop !== undefined ? back(clamp(P.pop), 2.2) : 1;
  const sq = P.pop !== undefined && P.pop < 1.2 ? 1 + Math.sin(clamp(P.pop) * Math.PI) * .06 : 1;
  const g = P.gest ? Math.sin(t * 5.3) * 14 * P.gest : 0, armL = P.armL ? [P.armL[0] + g, P.armL[1] + g * .6, P.armL[2]] : [8 + g * .5, 6 + Math.abs(g), 'open'];
  X.save(); X.translate(x, y - hop); X.scale(pop / sq, pop * sq); figure(P.kind || 'wolf', 0, 0, s * (1 + br * .006), { ...P, armL, tilt: (P.tilt || 0) + Math.sin(t * 1.7) * 2.5 + (P.gest ? Math.sin(t * 4.1) * 3 : 0), lean: (P.lean || 0) + Math.sin(t * 1.25) * 1.4 }); X.restore(); }
// gold coins exploding outward from a point
export function coinBurst(t, t0, x, y, n = 18) { const u = t - t0; if (u < 0 || u > 1.6) return; for (let k = 0; k < n; k++) { const an = -Math.PI / 2 + (h(k) - .5) * 2.6, v = 700 + h(k + 3) * 700, px = x + Math.cos(an) * v * u, py = y + Math.sin(an) * v * u + 1400 * u * u;
  X.save(); X.translate(px, py); X.scale(Math.abs(Math.cos(t * 9 + k)) * .8 + .2, 1); X.beginPath(); X.arc(0, 0, 30, 0, TAU); X.fillStyle = '#f2c230'; X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke(); X.fillStyle = '#c4901a'; X.font = "34px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('€', 0, 2); X.restore(); } }
export function sweat(x, y, t, a = 1) { if (a <= 0) return; [0, 1].forEach(q => { const u = ((t * .9 + q * .5) % 1); X.save(); X.globalAlpha = clamp(a) * (1 - u); X.translate(x + q * 40, y + u * 90); X.beginPath(); X.moveTo(0, -24); X.quadraticCurveTo(18, 4, 0, 14); X.quadraticCurveTo(-18, 4, 0, -24); X.fillStyle = '#8fd3ff'; X.fill(); X.lineWidth = 4; X.strokeStyle = INK; X.stroke(); X.restore(); }); }
// ending without the code: "Vuoi il tutorial completo? Scrivimi." — DM card with a typed message, send button and a paper plane
export function dmEnd(t, t0, t1) { const a = clamp((t - t0) / .35); if (a <= 0) return; X.fillStyle = `rgba(12,8,24,${.55 * clamp(a)})`; X.fillRect(0, 0, 1080, 1920);
  const k = back(clamp(a), 2.2); X.save(); X.translate(540, 900); X.scale(k, k);
  X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.roundRect(-430, -330, 880, 680, 50); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.roundRect(-440, -340, 880, 680, 50); X.fill(); X.lineWidth = 8; X.strokeStyle = '#141418'; X.stroke();
  X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#141418'; X.font = "62px 'Lilita One'"; X.fillText((window.END || ['VUOI IL TUTORIAL'])[0], 0, -240); X.fillStyle = '#e0232c'; X.font = "92px 'Anton'"; X.fillText((window.END || [0, 'COMPLETO?'])[1], 0, -140);
  // chat input with typed text
  const msg = (window.END || [0, 0, 'TUTORIAL'])[2], n = Math.max(0, Math.min(msg.length, Math.floor((t - t0 - .4) / .07))); X.fillStyle = '#f0f0f4'; X.beginPath(); X.roundRect(-380, -30, 600, 120, 60); X.fill(); X.strokeStyle = '#c9c9d2'; X.lineWidth = 5; X.stroke();
  X.fillStyle = n ? '#141418' : '#9a9aa8'; X.font = n ? "700 52px 'JB Mono'" : "44px 'Lilita One'"; X.textAlign = 'left'; X.fillText(n ? msg.slice(0, n) + ((t * 2) % 1 < .5 ? '|' : '') : 'Scrivi un messaggio…', -340, 32);
  const sent = t > t0 + .4 + msg.length * .07 + .25, sb = sent ? 1 + .15 * Math.max(0, 1 - (t - t0 - 1.2) * 4) : 1; X.save(); X.translate(310, 30); X.scale(sb, sb); X.fillStyle = '#fe2c55'; X.beginPath(); X.arc(0, 0, 62, 0, 7); X.fill();
  X.fillStyle = '#fff'; X.beginPath(); X.moveTo(-28, -26); X.lineTo(34, 0); X.lineTo(-28, 26); X.lineTo(-16, 0); X.closePath(); X.fill(); X.restore();
  X.textAlign = 'center'; X.fillStyle = '#141418'; X.font = "110px 'Anton'"; X.fillStyle = '#fe2c55'; X.fillText('SCRIVIMI', 0, 225);
  X.restore();
  if (sent) { const u = clamp((t - t0 - 1.2) / .8); X.save(); X.translate(540 + 310 + u * 400, 930 - u * 700); X.rotate(-.6); X.globalAlpha = 1 - u; X.fillStyle = '#fff'; X.strokeStyle = '#141418'; X.lineWidth = 6; X.beginPath(); X.moveTo(-60, -40); X.lineTo(70, 0); X.lineTo(-60, 40); X.lineTo(-30, 0); X.closePath(); X.fill(); X.stroke(); X.restore(); sparkles(t, t0 + 1.2, 540, 900, 460, 380, 12, 1, 3); } }
