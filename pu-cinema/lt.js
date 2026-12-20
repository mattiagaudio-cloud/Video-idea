// Light "infographic news" kit: cream background with drifting pastel circles, heavy navy Montserrat titles, a blue highlight box,
// tilted yellow banners, white cards with soft shadows, emoji stickers, countdown pill, calendar card and a white caption pill
// whose keyword gets a yellow highlight (spoken words navy, upcoming words grey).
import { clamp, lerp, back, X, SC } from './kit.js';
import { ease } from './flat.js';
export const NAVY = '#1c2140', BLUE = '#3b5bdb', YEL = '#ffd84d', CREAM = '#f6eee4', GREEN = '#1fae5b', RED = '#e5383b';
export const h = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const cam = (s = 1, dx = 0, dy = 0) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - 540 * s + dx), SC * (960 - 960 * s + dy));
export function bgL(t) { X.fillStyle = CREAM; X.fillRect(-600, -600, 2300, 3200);
  X.fillStyle = '#fbe0a0'; X.beginPath(); X.arc(-60 + Math.sin(t * .3) * 30, 120 + Math.cos(t * .25) * 30, 420, 0, 7); X.fill();
  X.fillStyle = '#dfe5fb'; X.beginPath(); X.arc(1120 + Math.cos(t * .28) * 30, 1500 + Math.sin(t * .3) * 40, 520, 0, 7); X.fill();
  X.fillStyle = '#fde9c9'; X.beginPath(); X.arc(1000 + Math.sin(t * .2) * 20, 260, 160, 0, 7); X.fill(); }
export function txt(s, x, y, px, col = NAVY, align = 'center', font = 'Mont', w = 900) { X.font = `${w} ${px}px '${font}'`; X.textAlign = align; X.textBaseline = 'middle'; X.fillStyle = col; X.fillText(s, x, y); }
export function pop(a, x, y, fn, rot = 0, from = .3) { if (a <= 0) return; const k = lerp(from, 1, back(clamp(a), 2.2)); X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k); X.globalAlpha = clamp(a * 3); fn(); X.restore(); X.globalAlpha = 1; }
export function title(lines, x, y, px, a) { pop(a, x, y, () => lines.forEach((ln, k) => { const yy = (k - (lines.length - 1) / 2) * px * 1.02; let xx = 0; X.font = `900 ${px}px 'Mont'`;
  const parts = ln.split(/(\[[^\]]+\])/).filter(Boolean), ws = parts.map(p => X.measureText(p.replace(/[\[\]]/g, '')).width + (p.startsWith('[') ? px * .3 : 0)), tot = ws.reduce((a, b) => a + b, 0); xx = -tot / 2;
  parts.forEach((p, j) => { const box = p.startsWith('['), s = p.replace(/[\[\]]/g, ''); if (box) { X.fillStyle = BLUE; X.beginPath(); X.roundRect(xx + px * .04, yy - px * .5, ws[j] - px * .08, px * .98, px * .14); X.fill(); txt(s, xx + ws[j] / 2, yy + px * .04, px, '#fff'); }
    else txt(s, xx + ws[j] / 2, yy + px * .04, px, NAVY); xx += ws[j]; }); }), 0, .6); }
export function banner(s, x, y, px, a, rot = -.05, bgc = YEL, fg = NAVY) { if (a <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); X.font = `900 ${px}px 'Mont'`; const w = X.measureText(s).width + px * .9, u = ease(clamp(a));
  X.beginPath(); X.rect(-w / 2, -px, w * u, px * 2); X.clip(); X.fillStyle = 'rgba(0,0,0,.12)'; X.fillRect(-w / 2 + 8, -px * .62 + 8, w, px * 1.24); X.fillStyle = bgc; X.fillRect(-w / 2, -px * .62, w, px * 1.24); X.lineWidth = 6; X.strokeStyle = fg === NAVY ? '#e0a800' : bgc; X.strokeRect(-w / 2, -px * .62, w, px * 1.24);
  txt(s, 0, px * .05, px, fg); X.restore(); }
export function card(x, y, w, hh, a, fn, rot = 0, fill = '#fff') { pop(a, x, y, () => { X.fillStyle = 'rgba(28,33,64,.12)'; X.beginPath(); X.roundRect(-w / 2 + 6, -hh / 2 + 14, w, hh, 40); X.fill(); X.fillStyle = fill; X.beginPath(); X.roundRect(-w / 2, -hh / 2, w, hh, 40); X.fill(); if (fn) fn(); }, rot); }
export function emoji(e, x, y, px, a = 1, rot = 0) { pop(a, x, y, () => { X.font = `${px}px 'Noto Color Emoji'`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(e, 0, 0); }, rot, .2); }
export function floaty(e, x, y, px, t, k, a = 1) { emoji(e, x + Math.sin(t * 1.3 + k) * 12, y + Math.cos(t * 1.1 + k * 2) * 16, px, a, Math.sin(t + k) * .15); }
export function timerPill(t, t0, x, y, a, start = 48 * 3600, speed = 900) { if (a <= 0) return; const v = Math.max(0, Math.floor(start - Math.max(0, t - t0) * speed)), s = [Math.floor(v / 3600), Math.floor(v / 60) % 60, v % 60].map(n => String(n).padStart(2, '0')).join(':');
  pop(a, x, y, () => { X.fillStyle = 'rgba(0,0,0,.15)'; X.beginPath(); X.roundRect(-330 + 6, -100 + 10, 660, 200, 34); X.fill(); X.fillStyle = '#262b4a'; X.beginPath(); X.roundRect(-330, -100, 660, 200, 34); X.fill(); txt(s, 0, 6, 132, '#fff', 'center', 'Inter', 700); }); }
export function calendar(x, y, s, a, top, big, rot = 0) { card(x, y, 300 * s, 330 * s, a, () => { X.fillStyle = RED; X.beginPath(); X.roundRect(-150 * s, -165 * s, 300 * s, 92 * s, [40 * s, 40 * s, 0, 0]); X.fill(); txt(top, 0, -118 * s, 46 * s, '#fff', 'center', 'Inter', 700); txt(big, 0, 45 * s, 170 * s, NAVY, 'center', 'Inter', 700); }, rot); }
export function numHead(n, s, a, y = 330) { pop(a, 540, y, () => { X.font = `900 92px 'Mont'`; const w = X.measureText(s).width; X.scale(Math.min(1, 960 / (w + 170)), Math.min(1, 960 / (w + 170))); const x0 = -(w + 170) / 2; X.fillStyle = BLUE; X.beginPath(); X.arc(x0 + 70, 0, 70, 0, 7); X.fill(); txt(String(n), x0 + 70, 6, 100, '#fff'); txt(s, x0 + 170 + w / 2, 6, 92, NAVY); }, 0, .5); }
export function coin(x, y, r, t, k = 0) { X.save(); X.translate(x, y); X.scale(Math.abs(Math.cos(t * 4 + k)) * .8 + .2, 1); X.fillStyle = '#f5b82e'; X.beginPath(); X.arc(0, 0, r, 0, 7); X.fill(); X.fillStyle = '#ffd86b'; X.beginPath(); X.arc(0, 0, r * .78, 0, 7); X.fill(); txt('€', 0, r * .06, r * 1.1, '#c98a0b', 'center', 'Inter', 700); X.restore(); }
export function coinFall(t, t0, n = 18) { if (t < t0) return; for (let k = 0; k < n; k++) { const u = t - t0 - h(k) * .6; if (u < 0) continue; coin(80 + h(k + 3) * 920, -80 + u * (900 + h(k + 5) * 500), 34 + h(k + 7) * 18, t, k); } }
export function check(x, y, s, a = 1) { pop(a, x, y, () => { X.fillStyle = GREEN; X.beginPath(); X.arc(0, 0, 44 * s, 0, 7); X.fill(); X.strokeStyle = '#fff'; X.lineWidth = 12 * s; X.lineCap = 'round'; X.beginPath(); X.moveTo(-20 * s, 2 * s); X.lineTo(-6 * s, 17 * s); X.lineTo(22 * s, -15 * s); X.stroke(); X.lineCap = 'butt'; }); }
// caption pill: groups of ≤3 words; spoken words navy, upcoming grey, keyword with a yellow highlight
export function capGroups3(TL) { const G = []; TL.lines.forEach(l => { let cur = []; l.words.forEach((w, k) => { cur.push(w); if (/[.,:!?…]$/.test(w.w) || cur.length >= 3 || k === l.words.length - 1) { G.push(cur); cur = []; } }); });
  return G.map((ws, k) => ({ ws, t0: ws[0].t0 - .05, t1: k + 1 < G.length ? Math.min(G[k + 1][0].t0 - .05, ws.at(-1).t1 + .5) : ws.at(-1).t1 + .5 })); }
export function capPill(t, G, KEY, y = 1360) { const g = G.find(g => t >= g.t0 && t < g.t1); if (!g) return; const px = 58; X.font = `700 ${px}px 'Inter'`;
  const ws = g.ws.map(w => ({ s: w.w.replace(/[.,:;]+$/, ''), on: t >= w.t0 - .03, key: KEY.test(w.w.replace(/[.,:!?…;]+$/, '')) })), sp = px * .3, wd = ws.map(w => X.measureText(w.s).width), tot = wd.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
  const a = clamp((t - g.t0) / .12), k = lerp(.85, 1, back(a, 2)); X.save(); X.translate(540, y); X.scale(k, k); X.fillStyle = 'rgba(28,33,64,.12)'; X.beginPath(); X.roundRect(-tot / 2 - 40 + 4, -px * .85 + 8, tot + 80, px * 1.7, 26); X.fill();
  X.fillStyle = '#fff'; X.beginPath(); X.roundRect(-tot / 2 - 40, -px * .85, tot + 80, px * 1.7, 26); X.fill(); let x = -tot / 2;
  ws.forEach((w, j) => { if (w.key && w.on) { X.fillStyle = YEL; X.beginPath(); X.roundRect(x - 8, -px * .58, wd[j] + 16, px * 1.16, 10); X.fill(); } X.fillStyle = w.on ? NAVY : '#b9b4ad'; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText(w.s, x, 4); x += wd[j] + sp; }); X.restore(); }
// small reveal wipe between beats: a cream panel slides across
export function swipe(t, t0) { const u = (t - t0) / .3; if (u <= 0 || u >= 1) return; const e = ease(u); X.fillStyle = BLUE; X.fillRect(lerp(-1200, 1200, e), -100, 1100, 2200); X.fillStyle = YEL; X.fillRect(lerp(-1200, 1200, e) + 1100, -100, 50, 2200); }
