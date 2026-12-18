// Shared graphics for the "Buddy Club 100" videos (50 € each, up to 100 friends = 5.000 €, until 20/01/2027).
import { clamp, lerp, eo, back, hash, TAU, W, H, X, A, wt, OUT, GREEN, RED, fillO, rr, txt, coin, bigPhone, CODE } from './kit.js';
export const GOLD = '#ffd23a';
// deep studio background with a perspective grid floor and drifting sparkles
export function studio(t, c1 = '#120c2e', c2 = '#3a1f7a', grid = '#8a5cff') {
  const g = X.createRadialGradient(540, 760, 80, 540, 900, 1300); g.addColorStop(0, c2); g.addColorStop(1, c1); X.fillStyle = g; X.fillRect(0, 0, W, H);
  X.save(); X.strokeStyle = grid; X.globalAlpha = .28; X.lineWidth = 3; const hz = 1300;
  for (let k = -12; k <= 12; k++) { X.beginPath(); X.moveTo(540 + k * 40, hz); X.lineTo(540 + k * 260, H); X.stroke(); }
  for (let k = 0; k < 9; k++) { const u = ((k + (t * .6) % 1) / 9), y = hz + (H - hz) * u * u; X.beginPath(); X.moveTo(0, y); X.lineTo(W, y); X.stroke(); }
  X.restore(); X.fillStyle = 'rgba(255,255,255,.7)'; for (let k = 0; k < 40; k++) { const x = hash(k) * W, y = (hash(k + 5) * 1300 - t * (10 + hash(k + 2) * 30)) % 1300, r = 1.5 + hash(k + 9) * 3; X.globalAlpha = .3 + .7 * Math.abs(Math.sin(t * 2 + k)); X.beginPath(); X.arc(x, (y + 1300) % 1300, r, 0, TAU); X.fill(); } X.globalAlpha = 1; }
// neon text with glow
export function neon(s, x, y, px, col, a = 1, flick = 0) { if (a <= 0) return; X.save(); X.globalAlpha = clamp(a) * (1 - flick); X.font = `${px}px 'Lilita One'`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.shadowColor = col; X.shadowBlur = 40; X.lineWidth = px * .12; X.strokeStyle = OUT; X.lineJoin = 'round'; X.strokeText(s, x, y); X.fillStyle = col; X.fillText(s, x, y); X.shadowBlur = 50; X.fillText(s, x, y); X.shadowBlur = 0; X.fillStyle = 'rgba(255,255,255,.55)'; X.fillText(s, x, y - px * .03); X.restore(); }
export const euro = v => `${String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} €`;
// gold coins raining
export function coinRain(t, n, a = 1, y0 = 0, y1 = 1500) { if (a <= 0) return; X.save(); X.globalAlpha = clamp(a); for (let k = 0; k < n; k++) { const sp = 260 + hash(k + 1) * 380, y = y0 + ((hash(k + 3) * (y1 - y0) + t * sp) % (y1 - y0)), x = hash(k) * W + Math.sin(t * 2 + k) * 20; coin(x, y, 18 + hash(k + 7) * 16, t * 6 + k); } X.restore(); }
// a big spinning gold coin with the Buddy "B"
export function bCoin(x, y, r, spin, a = 1) { if (a <= 0) return; const k = back(clamp(a), 2.4), sx = Math.max(.08, Math.abs(Math.cos(spin))); X.save(); X.translate(x, y); X.scale(k * sx, k); X.shadowColor = GOLD; X.shadowBlur = 60; fillO(() => X.arc(0, 0, r, 0, TAU), '#ffc23a', 8); X.shadowBlur = 0; X.fillStyle = '#ffe07a'; X.beginPath(); X.arc(0, 0, r * .78, 0, TAU); X.fill(); X.strokeStyle = '#e0a020'; X.lineWidth = 6; X.beginPath(); X.arc(0, 0, r * .78, 0, TAU); X.stroke(); if (Math.cos(spin) > 0) txt('B', 0, r * .06, r * 1.1, OUT); X.restore(); }
// a tear-off calendar page "20 GEN 2027"
export function calendar(x, y, s, a, rot = .06, circled = 0) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s * k, s * k); X.fillStyle = 'rgba(0,0,0,.3)'; X.beginPath(); X.roundRect(-122, -132, 260, 290, 24); X.fill(); fillO(() => X.roundRect(-130, -140, 260, 290, 24), '#ffffff', 7);
  X.fillStyle = RED; X.beginPath(); X.roundRect(-130, -140, 260, 80, [24, 24, 0, 0]); X.fill(); txt('GENNAIO 2027', 0, -98, 30, '#fff'); for (const rx of [-70, 70]) fillO(() => X.roundRect(rx - 8, -160, 16, 44, 8), '#c9ccd4', 4); txt('20', 0, 40, 140, OUT);
  if (circled > 0) { X.strokeStyle = RED; X.lineWidth = 12; X.lineCap = 'round'; X.beginPath(); X.ellipse(0, 36, 100, 74, -.1, -1.4, -1.4 + TAU * eo(clamp(circled))); X.stroke(); } X.restore(); }
// the sign-up flow on a phone, ending with +50 €
export function phoneSteps(t, l, a, tc, tt, t50) { bigPhone(a, () => {
  txt('Codice amico', -60, -190, 36, '#8a7f9c'); fillO(() => X.roundRect(-180, -160, 360, 76, 16), '#fff', 4); X.font = "700 30px 'JB Mono'"; X.fillStyle = OUT; X.textAlign = 'center'; X.fillText(CODE.slice(0, Math.floor(clamp((t - tc) * 5) * CODE.length)), -12, -120);
  if (t > tc + 1) { fillO(() => X.arc(150, -122, 22, 0, TAU), GREEN, 0); txt('✓', 150, -120, 30, '#fff'); }
  if (t > tt - .2) { const k = back(A(t, tt - .2, .3), 2); X.save(); X.translate(0, -10); X.scale(k, k); fillO(() => X.roundRect(-180, -50, 360, 100, 20), '#e9fbef', 4); txt('Transazione ≥ 10 €', -20, -8, 36, OUT); txt('entro 30 giorni', -20, 26, 24, '#8a7f9c'); fillO(() => X.arc(150, 0, 24, 0, TAU), GREEN, 0); txt('✓', 150, 3, 32, '#fff'); X.restore(); }
  if (t > t50 - .2) { const k = back(A(t, t50 - .2, .35), 2.4); X.save(); X.translate(0, 210); X.scale(k, k); txt('Bonus', 0, -70, 36, '#8a7f9c'); txt('+50,00 €', 0, 10, 100, GREEN); X.restore(); for (let j = 0; j < 7; j++) { const u = ((t - t50) * .8 + j / 7) % 1; coin(-150 + j * 50, 300 + u * 100, 20, t * 8 + j); } } }); }
// friend avatar disc
export function avatar(x, y, r, pal, a = 1) { if (a <= 0) return; const k = back(clamp(a), 2.4); X.save(); X.translate(x, y); X.scale(k, k); fillO(() => X.arc(0, 0, r, 0, TAU), pal.top, Math.max(3, r * .09)); X.save(); X.beginPath(); X.arc(0, 0, r, 0, TAU); X.clip(); fillO(() => X.arc(0, -r * .12, r * .45, 0, TAU), pal.skin, Math.max(2, r * .07)); fillO(() => X.ellipse(0, r * .85, r * .7, r * .5, 0, 0, TAU), pal.top2 || pal.top, 0); X.fillStyle = pal.hair; X.beginPath(); X.arc(0, -r * .32, r * .42, Math.PI, 0); X.fill(); X.restore(); X.restore(); }
// 10 × 10 grid of friend slots filling up to n
export function grid100(x, y, cell, n, pals, t) { for (let k = 0; k < 100; k++) { const cx = x + (k % 10) * cell, cy = y + Math.floor(k / 10) * cell, on = k < n; if (on) avatar(cx, cy, cell * .42, pals[k % pals.length], 1); else { X.fillStyle = 'rgba(255,255,255,.12)'; X.beginPath(); X.arc(cx, cy, cell * .38, 0, TAU); X.fill(); } } }
// progress bar with label
export function bar(x, y, w, h, f, col, label) { fillO(() => X.roundRect(x, y, w, h, h / 2), 'rgba(20,14,40,.85)', 5); X.save(); X.beginPath(); X.roundRect(x + 6, y + 6, w - 12, h - 12, (h - 12) / 2); X.clip(); const g = X.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#22b462'); g.addColorStop(1, col); X.fillStyle = g; X.fillRect(x + 6, y + 6, (w - 12) * clamp(f), h - 12); X.restore(); if (label) txt(label, x + w / 2, y + h / 2 + 2, h * .5, '#fff'); }
// camera punch: call before drawing a scene, returns restore fn
export function punch(t, times, amt = .05) { let k = 0; for (const tt of times) { const u = t - tt; if (u > 0 && u < .4) k = Math.max(k, (1 - u / .4)); } const s = 1 + amt * eo(k); X.translate(540, 960); X.scale(s, s); X.translate(-540, -960); }
