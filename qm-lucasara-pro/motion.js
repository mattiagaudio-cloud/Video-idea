// Motion-design kit for the "pro" videos: night gradients with bokeh and grain, glass cards, springs, odometer numbers,
// 3D coins, confetti, illustrated characters (Luca / Sara), phone, pump, bank cards, toasts, kinetic captions, scene wipes.
import { clamp, lerp, seg, eo, back, hash, TAU } from '/core/lib.js';
import { X, SC, CODE } from './kit.js';
export { X, SC, CODE, clamp, lerp, seg, eo, back, hash, TAU };
export const P = { bg0: '#0b0a1d', bg1: '#221650', mint: '#3cf2a6', coral: '#ff5d73', gold: '#ffc94d', sky: '#5ec8ff', pink: '#ff7eb6', ink: '#141225', red: '#ff3b4e' };
export const eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
// spring 0→1 starting at t0, with a soft overshoot
export const sp = (t, t0, k = 10, z = .42) => { const u = t - t0; if (u <= 0) return 0; return 1 - Math.exp(-z * k * u) * Math.cos(k * Math.sqrt(1 - z * z) * u); };
export const fade = (t, t0, d = .25) => clamp((t - t0) / d);
export const F = (px, f = 'Inter', w = 700) => `${w} ${px}px '${f}'`;
export function tx(s, x, y, px, col = '#fff', f = 'Inter', w = 700, al = 'center') { X.font = F(px, f, f === 'Inter' || f === 'JB Mono' ? w : 400); X.textAlign = al; X.textBaseline = 'middle'; X.fillStyle = col; X.fillText(s, x, y); }
export function tw(s, px, f = 'Inter') { X.font = F(px, f, f === 'Inter' || f === 'JB Mono' ? 700 : 400); return X.measureText(s).width; }
export function path(x, y, w, h, r) { X.beginPath(); X.roundRect(x, y, w, h, r); }
export function box(x, y, w, h, r, col) { X.fillStyle = col; path(x, y, w, h, r); X.fill(); }
export function glow(col, b, fn) { X.save(); X.shadowColor = col; X.shadowBlur = b; fn(); X.restore(); }
// scale/rotate/alpha group around (x,y)
export function grp(x, y, s, rot, a, fn) { if (a <= 0 || s <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.globalAlpha *= clamp(a); fn(); X.restore(); }
export function popIn(t, t0, x, y, fn, rot = 0, from = .4) { const k = sp(t, t0); if (k <= 0) return; grp(x, y, lerp(from, 1, k), rot * (1 - clamp(k)) + rot * .3, fade(t, t0, .15), fn); }
export function slideIn(t, t0, x, y, dx, dy, fn, d = .5) { const u = eo(clamp((t - t0) / d)); if (u <= 0) return; grp(x + dx * (1 - u), y + dy * (1 - u), 1, 0, u * 1.5, fn); }

// ———— backgrounds ————
let grain = null;
function grainPat() { if (grain) return grain; const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), d = g.createImageData(256, 256);
  for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); grain = X.createPattern(c, 'repeat'); return grain; }
export function bg(t, hue = [P.bg0, P.bg1], blobs = [[P.pink, .18], [P.sky, .16], [P.mint, .1]]) {
  const g = X.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, hue[0]); g.addColorStop(1, hue[1]); X.fillStyle = g; X.fillRect(-400, -400, 1900, 2800);
  blobs.forEach(([c, a], k) => { const x = 540 + Math.sin(t * .35 + k * 2.1) * 420, y = 500 + k * 520 + Math.cos(t * .3 + k) * 160, r = 620;
    const rg = X.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, hexA(c, a)); rg.addColorStop(1, hexA(c, 0)); X.fillStyle = rg; X.fillRect(-400, -400, 1900, 2800); });
  for (let k = 0; k < 40; k++) { const a = .15 + .4 * Math.abs(Math.sin(t * 1.3 + k * 1.7)); X.fillStyle = `rgba(255,255,255,${a})`; X.beginPath(); X.arc(hash(k) * 1080, hash(k + 50) * 1920, 1.5 + hash(k + 9) * 2, 0, TAU); X.fill(); }
}
export function grainFx(t) { X.save(); X.globalAlpha = .05; X.globalCompositeOperation = 'overlay'; X.fillStyle = grainPat(); const o = Math.floor(hash(Math.floor(t * 30)) * 256); X.translate(-o, -o); X.fillRect(0, 0, 1400, 2300); X.restore(); }
export function vignette() { const g = X.createRadialGradient(540, 900, 500, 540, 900, 1300); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); X.fillStyle = g; X.fillRect(-400, -400, 1900, 2800); }
export function hexA(h, a) { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }

// ———— surfaces ————
export function glass(x, y, w, h, r = 40, tint = '255,255,255', a = .1) { X.save(); X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 60; X.shadowOffsetY = 26; X.fillStyle = `rgba(${tint},${a})`; path(x, y, w, h, r); X.fill(); X.restore();
  const g = X.createLinearGradient(x, y, x + w * .3, y + h); g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,.02)'); X.fillStyle = g; path(x, y, w, h, r); X.fill();
  X.strokeStyle = 'rgba(255,255,255,.25)'; X.lineWidth = 2.5; X.stroke(); }
export function shine(x, y, w, h, r, p) { if (p <= 0 || p >= 1) return; X.save(); path(x, y, w, h, r); X.clip(); const cx = lerp(x - w * .6, x + w * 1.6, p); X.translate(cx, y + h / 2); X.rotate(.35);
  const g = X.createLinearGradient(-90, 0, 90, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = g; X.fillRect(-90, -h * 2, 180, h * 4); X.restore(); }
export function pill(s, x, y, px, bgc, fg = P.ink, f = 'Inter') { const w = tw(s, px, f) + px * 1.2, h = px * 1.7; X.save(); X.shadowColor = hexA(bgc.startsWith('#') ? bgc : '#000000', .6); X.shadowBlur = 40; box(x - w / 2, y - h / 2, w, h, h / 2, bgc); X.restore(); tx(s, x, y + px * .06, px, fg, f); return w; }

// ———— numbers ————
// odometer: integer v (float while animating); digits roll like a counter
export function odo(v, x, y, px, col, { pre = '', suf = ' €', f = 'Anton', al = 'center', glowc = null } = {}) {
  const n = Math.max(0, v), digits = Math.max(1, String(Math.floor(n)).length), dw = px * .56, pw = tw(pre, px, f), sw = tw(suf, px, f), W = pw + digits * dw + sw;
  let x0 = al === 'center' ? x - W / 2 : al === 'right' ? x - W : x; X.save(); if (glowc) { X.shadowColor = glowc; X.shadowBlur = 40; }
  tx(pre, x0 + pw / 2, y, px, col, f); x0 += pw;
  for (let i = digits - 1; i >= 0; i--) { const pw10 = Math.pow(10, i), dv = n / pw10, d = Math.floor(dv) % 10, fr = i === 0 ? dv - Math.floor(dv) : clamp((n % pw10) - (pw10 - 1));
    X.save(); X.beginPath(); X.rect(x0, y - px * .62, dw, px * 1.24); X.clip(); tx(String(d), x0 + dw / 2, y - fr * px * 1.3, px, col, f); if (fr > .001) tx(String((d + 1) % 10), x0 + dw / 2, y + (1 - fr) * px * 1.3, px, col, f); X.restore(); x0 += dw; }
  tx(suf, x0 + sw / 2, y, px, col, f); X.restore(); }
export const count = (t, t0, d, a, b) => lerp(a, b, eio(clamp((t - t0) / d)));

// ———— particles ————
export function coin3(x, y, r, spin, a = 1) { const sx = Math.cos(spin); X.save(); X.globalAlpha *= a; X.translate(x, y);
  X.fillStyle = '#b9820f'; X.beginPath(); X.ellipse(r * .12 * Math.sign(Math.sin(spin) || 1), 0, Math.abs(sx) * r + 4, r, 0, 0, TAU); X.fill();
  const g = X.createRadialGradient(-r * .3 * sx, -r * .35, r * .1, 0, 0, r); g.addColorStop(0, '#fff2b0'); g.addColorStop(.55, '#ffc94d'); g.addColorStop(1, '#e09a12'); X.fillStyle = g; X.beginPath(); X.ellipse(0, 0, Math.abs(sx) * r, r, 0, 0, TAU); X.fill();
  if (Math.abs(sx) > .25) { X.scale(sx, 1); tx('€', 0, 2, r * 1.1, '#b8790c', 'Anton'); } X.restore(); }
export function coinRain(t, t0, n = 20, seed = 1, x0 = 0, x1 = 1080) { if (t < t0) return; for (let k = 0; k < n; k++) { const u = t - t0 - hash(k + seed) * .7; if (u < 0) continue;
  const y = -100 + u * (1100 + hash(k * 3 + seed) * 700) + 300 * u * u; if (y > 2050) continue; coin3(lerp(x0, x1, hash(k * 7 + seed)), y, 30 + hash(k + 11) * 22, u * (6 + hash(k) * 6) + k); } }
export function burst(t, t0, x, y, n = 36, cols = [P.mint, P.gold, P.pink, P.sky, '#fff'], pw = 900, seed = 3) { const u = t - t0; if (u < 0 || u > 1.8) return;
  for (let k = 0; k < n; k++) { const a = hash(k + seed) * TAU, v = pw * (.4 + hash(k * 5 + seed) * .8), px = x + Math.cos(a) * v * u, py = y + Math.sin(a) * v * u + 900 * u * u;
    X.save(); X.translate(px, py); X.rotate(u * 9 + k); X.globalAlpha = clamp(1.6 - u); X.fillStyle = cols[k % cols.length]; X.fillRect(-9, -5, 18, 10); X.restore(); } }
export function star4(x, y, r, a = 1, col = '#fff') { if (a <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.fillStyle = col; X.beginPath();
  for (let k = 0; k < 8; k++) { const rr = k % 2 ? r * .22 : r, an = k * Math.PI / 4; X.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } X.closePath(); X.fill(); X.restore(); }
export function sparkles(t, x, y, rx, ry, n = 8, seed = 1) { for (let k = 0; k < n; k++) { const ph = (t * .9 + hash(k + seed)) % 1; star4(x + (hash(k * 3 + seed) - .5) * rx * 2, y + (hash(k * 5 + seed) - .5) * ry * 2, 10 + 16 * hash(k + 4), Math.sin(ph * Math.PI)); } }
export function bills(t, t0, x, y, n = 8, dir = -1) { if (t < t0) return; for (let k = 0; k < n; k++) { const u = t - t0 - k * .07; if (u < 0) continue; const px = x + dir * u * (300 + hash(k) * 300) + Math.sin(u * 5 + k) * 40, py = y - u * (600 + hash(k + 2) * 300);
  X.save(); X.translate(px, py); X.rotate(Math.sin(u * 4 + k) * .6); X.scale(1, Math.cos(u * 7 + k)); X.globalAlpha = clamp(1.4 - u * .8); box(-70, -38, 140, 76, 8, '#5fbf72'); box(-60, -28, 120, 56, 6, '#86d996'); tx('€', 0, 3, 40, '#2f7d40', 'Anton'); X.restore(); } }

// ———— props ————
export function phone(x, y, s, fn, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.save(); X.shadowColor = 'rgba(0,0,0,.55)'; X.shadowBlur = 70; X.shadowOffsetY = 30; box(-250, -500, 500, 1000, 70, '#0d0d12'); X.restore();
  const g = X.createLinearGradient(-250, -500, 250, 500); g.addColorStop(0, '#3a3a46'); g.addColorStop(1, '#16161c'); X.strokeStyle = g; X.lineWidth = 8; path(-250, -500, 500, 1000, 70); X.stroke();
  X.save(); path(-228, -478, 456, 956, 54); X.clip(); box(-228, -478, 456, 956, 0, '#f6f7fb'); fn(); X.restore(); box(-70, -466, 140, 36, 18, '#0d0d12'); X.restore(); }
export function bankCard(x, y, s, rot, kind = 'old', label = '', sh = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.save(); X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 40; X.shadowOffsetY = 18;
  const g = X.createLinearGradient(-180, -112, 180, 112); if (kind === 'new') { g.addColorStop(0, '#5cf5b8'); g.addColorStop(.5, '#1fc47f'); g.addColorStop(1, '#0b7a52'); } else { g.addColorStop(0, '#d7dae0'); g.addColorStop(1, '#7c818c'); }
  box(-180, -112, 360, 224, 24, g); X.restore(); const cg = X.createLinearGradient(-140, -40, -80, 10); cg.addColorStop(0, '#ffe7a3'); cg.addColorStop(1, '#d2a43a'); box(-140, -44, 62, 48, 9, cg);
  X.strokeStyle = 'rgba(255,255,255,.8)'; X.lineWidth = 5; for (let k = 0; k < 3; k++) { X.beginPath(); X.arc(-50, -20, 12 + k * 11, -.7, .7); X.stroke(); }
  tx('•••• 4821', -140, 62, 26, 'rgba(255,255,255,.9)', 'JB Mono', 700, 'left'); if (label) tx(label, 155, -72, 34, '#fff', 'Inter', 700, 'right'); shine(-180, -112, 360, 224, 24, sh); X.restore(); }
export function nfc(t, t0, x, y, col = '#fff') { const u = t - t0; if (u < 0 || u > 1) return; X.save(); X.strokeStyle = col; X.lineWidth = 6; X.lineCap = 'round';
  for (let k = 0; k < 3; k++) { const v = clamp(u * 2 - k * .2); if (v <= 0) continue; X.globalAlpha = 1 - v; X.beginPath(); X.arc(x, y, 40 + v * 120, -.8, .8); X.stroke(); } X.restore(); }
export function pump(x, y, s, val, opt = {}) { const col = opt.col || P.mint; X.save(); X.translate(x, y); X.scale(s, s);
  X.save(); X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 60; X.shadowOffsetY = 26; const bg = X.createLinearGradient(-150, 0, 150, 0); bg.addColorStop(0, '#f4f2fb'); bg.addColorStop(1, '#c9c5d9'); box(-150, -300, 300, 600, 40, bg); X.restore();
  const hd = X.createLinearGradient(0, -300, 0, -210); hd.addColorStop(0, opt.head || '#24c47e'); hd.addColorStop(1, opt.head2 || '#139a5f'); X.save(); path(-150, -300, 300, 600, 40); X.clip(); box(-150, -300, 300, 90, 0, hd); X.restore();
  tx('BENZINA', 0, -255, 40, '#fff', 'Anton'); box(-122, -185, 244, 150, 20, '#07090d'); glow(col, 30, () => { X.font = F(64, 'JB Mono'); const w = X.measureText(val).width; tx(val, 0, -108, Math.min(64, 64 * 210 / w), col, 'JB Mono'); });
  box(-110, 0, 220, 190, 24, '#2b2838'); for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) box(-86 + c * 62, 28 + r * 56, 48, 40, 10, r === 0 && c === 2 ? (opt.head || '#24c47e') : '#4a465c'); tx('SELF 24H', 0, 162, 26, 'rgba(255,255,255,.7)', 'Inter');
  if (!opt.noHose) { X.strokeStyle = '#2b2838'; X.lineWidth = 16; X.lineCap = 'round'; X.beginPath(); X.moveTo(150, 40); X.bezierCurveTo(240, 90, 240, 280, 170, 330); X.stroke(); } X.restore(); }
export function toast(y, a, title, sub, amt, col = '#1fbf74') { if (a <= 0) return; X.save(); X.translate(540, lerp(-220, y, eo(clamp(a)))); X.globalAlpha = clamp(a * 2);
  X.save(); X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 50; X.shadowOffsetY = 20; box(-470, -86, 940, 172, 40, 'rgba(255,255,255,.96)'); X.restore();
  box(-438, -52, 104, 104, 26, col); tx('€', -386, 4, 62, '#fff', 'Inter'); tx(title, -310, -22, 40, P.ink, 'Inter', 700, 'left'); tx(sub, -310, 28, 29, '#8b8b98', 'Inter', 700, 'left'); tx(amt, 440, 0, 54, col, 'Inter', 700, 'right'); X.restore(); }
export function ring(x, y, r, p, col, w = 26) { X.save(); X.lineCap = 'round'; X.lineWidth = w; X.strokeStyle = 'rgba(255,255,255,.12)'; X.beginPath(); X.arc(x, y, r, 0, TAU); X.stroke();
  if (p > 0) { X.shadowColor = col; X.shadowBlur = 30; X.strokeStyle = col; X.beginPath(); X.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(p)); X.stroke(); } X.restore(); }
export function check(x, y, r, a, col = P.mint) { if (a <= 0) return; grp(x, y, lerp(.3, 1, back(clamp(a), 2.4)), 0, a * 2, () => { glow(col, 30, () => { X.fillStyle = col; X.beginPath(); X.arc(0, 0, r, 0, TAU); X.fill(); });
  X.strokeStyle = P.ink; X.lineWidth = r * .22; X.lineCap = 'round'; X.lineJoin = 'round'; const u = clamp(a * 1.5); X.beginPath(); X.moveTo(-r * .42, 0); X.lineTo(lerp(-r * .42, -r * .1, clamp(u * 2)), lerp(0, r * .32, clamp(u * 2))); if (u > .5) X.lineTo(lerp(-r * .1, r * .45, (u - .5) * 2), lerp(r * .32, -r * .35, (u - .5) * 2)); X.stroke(); }); }
export function stopSign(x, y, r, rot, label = 'FERMO!') { X.save(); X.translate(x, y); X.rotate(rot); X.save(); X.shadowColor = 'rgba(255,40,60,.7)'; X.shadowBlur = 80;
  const oct = rr => { X.beginPath(); for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + k * Math.PI / 4; X.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } X.closePath(); };
  oct(r); X.fillStyle = '#fff'; X.fill(); X.restore(); oct(r * .9); const g = X.createLinearGradient(0, -r, 0, r); g.addColorStop(0, '#ff5263'); g.addColorStop(1, '#d4152c'); X.fillStyle = g; X.fill();
  tx(label, 0, 8, r * .5, '#fff', 'Anton'); X.restore(); }

// ———— characters ————
const PEOPLE = { Luca: { skin: '#f0c19a', hair: '#2b1d14', top: '#3a7bff', top2: '#2557c9', long: false }, Sara: { skin: '#f6c7a8', hair: '#7a2e17', top: '#ff6fa8', top2: '#d9467f', long: true } };
// mood: happy | sad | shock | cool | neutral | smug
export function person(x, y, s, who, mood, t, opt = {}) { const p = PEOPLE[who] || PEOPLE.Luca, bob = Math.sin(t * 2.2 + (who === 'Sara' ? 1 : 0)) * 5; X.save(); X.translate(x, y + bob); X.scale(s, s);
  if (opt.grey) X.filter = 'grayscale(.8) brightness(.8)';
  if (p.long) { X.fillStyle = p.hair; X.beginPath(); X.roundRect(-135, -110, 270, 290, [120, 120, 40, 40]); X.fill(); }
  X.save(); X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 40; X.shadowOffsetY = 16; const bd = X.createLinearGradient(0, 110, 0, 330); bd.addColorStop(0, p.top); bd.addColorStop(1, p.top2);
  X.fillStyle = bd; X.beginPath(); X.moveTo(-170, 330); X.bezierCurveTo(-170, 160, -110, 120, 0, 120); X.bezierCurveTo(110, 120, 170, 160, 170, 330); X.closePath(); X.fill(); X.restore();
  box(-30, 70, 60, 70, 20, shade(p.skin, -.12));
  X.fillStyle = p.skin; X.beginPath(); X.ellipse(0, -10, 105, 120, 0, 0, TAU); X.fill(); X.beginPath(); X.ellipse(-104, 0, 18, 26, 0, 0, TAU); X.ellipse(104, 0, 18, 26, 0, 0, TAU); X.fill();
  X.fillStyle = p.hair; X.beginPath(); if (p.long) { X.ellipse(0, -78, 112, 70, 0, Math.PI, TAU); X.fill(); X.beginPath(); X.ellipse(-50, -70, 70, 40, -.5, 0, TAU); X.fill(); }
  else { X.ellipse(0, -80, 110, 66, 0, Math.PI * .98, TAU * 1.01); X.fill(); X.beginPath(); X.ellipse(30, -96, 90, 40, .25, 0, TAU); X.fill(); }
  const bl = (t + (who === 'Sara' ? 1.3 : 0)) % 3.1 < .12, ey = -4;
  if (mood === 'cool') { X.fillStyle = '#111'; box(-88, ey - 26, 76, 48, 16, '#111'); box(12, ey - 26, 76, 48, 16, '#111'); X.fillRect(-14, ey - 16, 28, 8); X.fillStyle = 'rgba(255,255,255,.35)'; X.fillRect(-76, ey - 18, 22, 8); X.fillRect(24, ey - 18, 22, 8); }
  else { const r = mood === 'shock' ? 17 : 12; X.fillStyle = '#2a1a12'; for (const sx of [-42, 42]) { X.beginPath(); X.ellipse(sx, ey, r, bl ? 2 : r * 1.25, 0, 0, TAU); X.fill(); if (!bl) { X.fillStyle = '#fff'; X.beginPath(); X.arc(sx + 4, ey - 5, r * .32, 0, TAU); X.fill(); X.fillStyle = '#2a1a12'; } } }
  X.strokeStyle = p.hair; X.lineWidth = 8; X.lineCap = 'round'; const bt = mood === 'sad' ? 10 : mood === 'shock' ? -12 : mood === 'smug' ? -4 : 0;
  if (mood !== 'cool') for (const sx of [-1, 1]) { X.beginPath(); X.moveTo(sx * 62, -42 - (mood === 'sad' ? -bt : bt) * (sx < 0 ? 1 : 1)); X.lineTo(sx * 24, -44 + (mood === 'sad' ? -bt : 0)); X.stroke(); }
  X.fillStyle = 'rgba(255,110,120,.35)'; if (mood === 'happy' || mood === 'cool' || mood === 'smug') { X.beginPath(); X.ellipse(-62, 34, 20, 12, 0, 0, TAU); X.ellipse(62, 34, 20, 12, 0, 0, TAU); X.fill(); }
  X.lineWidth = 8; X.strokeStyle = '#5a2418'; X.fillStyle = '#5a2418';
  if (mood === 'happy' || mood === 'cool') { X.beginPath(); X.moveTo(-40, 44); X.quadraticCurveTo(0, 92, 40, 44); X.closePath(); X.fill(); X.fillStyle = '#fff'; X.fillRect(-26, 44, 52, 10); }
  else if (mood === 'smug') { X.beginPath(); X.moveTo(-30, 56); X.quadraticCurveTo(10, 76, 38, 46); X.stroke(); }
  else if (mood === 'sad') { X.beginPath(); X.moveTo(-34, 70); X.quadraticCurveTo(0, 44, 34, 70); X.stroke(); }
  else if (mood === 'shock') { X.beginPath(); X.ellipse(0, 62, 20, 26, 0, 0, TAU); X.fill(); }
  else { X.beginPath(); X.moveTo(-24, 60); X.lineTo(24, 60); X.stroke(); }
  if (opt.tear) { const u = (t * 1.2) % 1; X.fillStyle = '#7fd3ff'; X.beginPath(); X.ellipse(-44, 14 + u * 60, 8, 12, 0, 0, TAU); X.fill(); }
  X.restore(); }
function shade(h, k) { const n = parseInt(h.slice(1), 16), f = c => Math.round(clamp(c * (1 + k), 0, 255)); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }
export function nameChip(s, x, y, a, col) { grp(x, y, lerp(.5, 1, back(clamp(a), 2.2)), 0, a * 2, () => pill(s, 0, 0, 44, col, P.ink, 'Anton')); }

// ———— captions ————
export function groups(TL) { const G = []; TL.lines.forEach(l => { let cur = []; l.words.forEach((w, k) => { cur.push(w); if (/[.,:!?…]$/.test(w.w) || cur.length >= 3 || k === l.words.length - 1) { G.push(cur); cur = []; } }); });
  return G.map((ws, k) => ({ ws, t0: ws[0].t0 - .08, t1: k + 1 < G.length ? Math.min(G[k + 1][0].t0 - .08, ws.at(-1).t1 + .6) : ws.at(-1).t1 + .6 })); }
export function caption(t, G, KEY, y = 1590) { const g = G.find(g => t >= g.t0 && t < g.t1); if (!g) return; const px = 64;
  const ws = g.ws.map(w => ({ s: w.w.replace(/[.,:;…]+$/, '').replace(/\.\.\.$/, ''), t0: w.t0, key: KEY.test(w.w.replace(/[^\wàèéìòù€]/gi, '')) })), sp_ = px * .32, wd = ws.map(w => tw(w.s, px)), tot = wd.reduce((a, b) => a + b, 0) + sp_ * (ws.length - 1);
  let x = 540 - tot / 2; ws.forEach((w, k) => { const k1 = sp(t, w.t0 - .06, 16, .5), on = t >= w.t0 - .06; const cx = x + wd[k] / 2;
    grp(cx, y + (on ? (1 - clamp(k1)) * 26 : 0), on ? lerp(.7, 1, k1) : 1, 0, on ? 1 : .5, () => {
      if (w.key && on) { X.save(); X.shadowColor = hexA(P.gold, .7); X.shadowBlur = 30; box(-wd[k] / 2 - 14, -px * .62, wd[k] + 28, px * 1.24, 16, P.gold); X.restore(); tx(w.s, 0, 3, px, P.ink, 'Inter'); }
      else { X.save(); X.lineWidth = 12; X.strokeStyle = 'rgba(10,8,25,.85)'; X.lineJoin = 'round'; X.font = F(px); X.textAlign = 'center'; X.textBaseline = 'middle'; X.strokeText(w.s, 0, 3); X.restore(); tx(w.s, 0, 3, px, on ? '#fff' : 'rgba(255,255,255,.6)', 'Inter'); } });
    x += wd[k] + sp_; }); }

// ———— end card: DM screen ————
export function dmEnd(t, t0, l1, l2, msg) { const a = clamp((t - t0) / .4); if (a <= 0) return; X.save(); X.fillStyle = `rgba(6,5,16,${.6 * a})`; X.fillRect(-400, -400, 1900, 2800); X.restore();
  phone(540, lerp(1500, 860, eo(a)), .95, () => { box(-228, -478, 456, 160, 0, '#fff'); const g = X.createLinearGradient(-60, -420, 60, -340); g.addColorStop(0, P.pink); g.addColorStop(1, '#8b5cff'); X.fillStyle = g; X.beginPath(); X.arc(-150, -380, 40, 0, TAU); X.fill(); tx('?', -150, -378, 44, '#fff', 'Anton');
    tx('Messaggi', -92, -392, 34, P.ink, 'Inter', 700, 'left'); tx('online ora', -92, -356, 24, '#21b36b', 'Inter', 700, 'left'); X.fillStyle = '#eceef3'; X.fillRect(-228, -318, 456, 3);
    box(-200, -260, 330, 110, 30, '#eceef3'); tx(l1, -180, -220, 30, P.ink, 'Inter', 700, 'left'); tx(l2, -180, -180, 30, P.ink, 'Inter', 700, 'left');
    const n = Math.max(0, Math.min(msg.length, Math.floor((t - t0 - .6) / .08))), sent = t > t0 + .6 + msg.length * .08 + .25;
    if (sent) { const k = sp(t, t0 + .6 + msg.length * .08 + .25); grp(110, -60, lerp(.4, 1, k), 0, k, () => { const g2 = X.createLinearGradient(-110, 0, 110, 0); g2.addColorStop(0, '#ff4f7b'); g2.addColorStop(1, '#ff8a3d'); box(-110, -46, 220, 92, 30, g2); tx(msg, 0, 2, 40, '#fff', 'Inter'); });
      tx('Visualizzato', 200, 10, 20, '#9a9aa8', 'Inter', 700, 'right'); }
    box(-210, 370, 340, 76, 38, '#eceef3'); tx(sent ? 'Scrivi un messaggio…' : msg.slice(0, n) + (n < msg.length && (t * 2) % 1 < .5 ? '|' : ''), -186, 408, 30, sent || !n ? '#9a9aa8' : P.ink, 'Inter', 700, 'left');
    glow('#ff4f7b', 20, () => { X.fillStyle = '#ff4f7b'; X.beginPath(); X.arc(178, 408, 38, 0, TAU); X.fill(); }); X.fillStyle = '#fff'; X.beginPath(); X.moveTo(162, 392); X.lineTo(198, 408); X.lineTo(162, 424); X.lineTo(170, 408); X.closePath(); X.fill(); });
  const k = sp(t, t0 + .35); grp(540, 300, lerp(.5, 1, k), -.04, k, () => { glow(P.pink, 50, () => tx(l1.toUpperCase(), 0, -70, 66, '#fff', 'Anton')); glow(P.gold, 50, () => tx(l2.toUpperCase(), 0, 20, 96, P.gold, 'Anton')); });
  const k2 = sp(t, t0 + 1.1); grp(540, 1420, lerp(.5, 1, k2), .03, k2, () => { const s = 1 + .05 * Math.sin(t * 8); X.scale(s, s); pill('SCRIVIMI ✍️', 0, 0, 78, '#ff4f7b', '#fff', 'Anton'); }); }

// scene wipe: draws prev scene, then the next one clipped inside a growing circle (or diagonal)
export function wipe(t, t0, prev, next, cx = 540, cy = 900, d = .45) { const p = eio(clamp((t - t0) / d)); if (p >= 1) { next(); return; } prev(); if (p <= 0) return;
  X.save(); X.beginPath(); X.arc(cx, cy, p * 2300, 0, TAU); X.clip(); next(); X.restore(); X.save(); X.strokeStyle = 'rgba(255,255,255,.6)'; X.lineWidth = 10 * (1 - p); X.beginPath(); X.arc(cx, cy, p * 2300, 0, TAU); X.stroke(); X.restore(); }

// 10×10 grid of people: icon k lights up at times[k] (spring pop), off icons stay ghosted
export function peopleGrid(t, x, y, cell, times, cols = [P.gold, P.mint, P.sky, P.pink]) { for (let k = 0; k < 100; k++) { const cx = x + ((k % 10) - 4.5) * cell, cy = y + (Math.floor(k / 10) - 4.5) * cell, on = t >= times[k];
  const s = on ? lerp(.4, 1, clamp(sp(t, times[k], 14, .45))) : 1, col = on ? cols[k % cols.length] : 'rgba(255,255,255,.16)'; X.save(); X.translate(cx, cy); X.scale(s, s);
  if (on) { X.shadowColor = col; X.shadowBlur = 16; } X.fillStyle = col; X.beginPath(); X.arc(0, -cell * .16, cell * .17, 0, TAU); X.fill(); X.beginPath(); X.ellipse(0, cell * .26, cell * .27, cell * .2, 0, Math.PI, TAU); X.fill(); X.restore(); } }
export function gridTimes(tA, tB, tC, d = .9) { const order = [...Array(100).keys()].sort((a, b) => Math.hypot(a % 10 - 4.5, Math.floor(a / 10) - 4.5) - Math.hypot(b % 10 - 4.5, Math.floor(b / 10) - 4.5));
  const T = new Array(100); T[order[0]] = tA; T[order[1]] = tB; order.slice(2).forEach((k, j) => T[k] = tC + j / 98 * d); return T; }
