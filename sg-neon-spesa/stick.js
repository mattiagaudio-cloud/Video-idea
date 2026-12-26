// White stick figures on black — motivational-video style kit. World 1080x1920, everything line-drawn in white with one gold accent.
import { clamp, lerp, back, X, SC, W, H, CODE } from './kit.js';
export { clamp, lerp, back, X, SC, W, H, CODE };
export const GOLD = '#fff7c2', WHITE = '#ffe94d', GREEN = '#3ddc84', RED = '#ff4d4d', TAU = Math.PI * 2;
export const ease = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
export const eo = k => 1 - Math.pow(1 - k, 3);
export const hh = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const pop = (t, t0, d = .3) => back(clamp((t - t0) / d), 2.2);
export function bg(t, glow = 0, col = '255,204,51') { X.fillStyle = '#050505'; X.fillRect(-900, -900, 2900, 3600);
  if (glow > 0) { const g = X.createRadialGradient(540, 900, 50, 540, 900, 900); g.addColorStop(0, `rgba(${col},${.22 * glow})`); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fillRect(-900, -900, 2900, 3600); }
  X.fillStyle = 'rgba(255,255,255,.06)'; for (let k = 0; k < 40; k++) { const x = hh(k) * 1080, y = (hh(k + 9) * 1920 - t * (8 + hh(k) * 20)) % 1920; X.beginPath(); X.arc(x, y < 0 ? y + 1920 : y, 1.5 + hh(k + 3) * 2.5, 0, TAU); X.fill(); } }
export function ground(y = 1500, a = 1) { X.strokeStyle = `rgba(255,255,255,${.35 * a})`; X.lineWidth = 4; X.beginPath(); X.moveTo(-200, y); X.lineTo(1280, y); X.stroke(); }
// stick figure: feet at (x,y). P: s, walk (phase or null), arms [l,r] angles from straight down (rad, +forward/up), legs spread, lean, col, a, sit, look
export function stick(x, y, s = 1, P = {}) { const col = P.col || WHITE, a = P.a ?? 1; if (a <= 0) return; X.save(); X.globalAlpha *= a; X.translate(x, y); X.scale(s * (P.flip ? -1 : 1), s); X.rotate(P.lean || 0);
  X.strokeStyle = col; X.fillStyle = col; X.shadowColor = col; X.shadowBlur = 28; X.lineWidth = 13; X.lineCap = X.lineJoin = 'round'; const ph = P.walk, sw = ph !== undefined && ph !== null ? Math.sin(ph) : 0, bob = ph !== undefined && ph !== null ? Math.abs(Math.cos(ph)) * 8 : 0, sit = P.sit || 0;
  const hip = [0, -170 + bob + sit * 60], sh = [0, -330 + bob + sit * 60], hd = [0, -385 + bob + sit * 60];
  const leg = (d) => { const ang = (P.legs ?? .18) * d + sw * .55 * d; const kx = hip[0] + Math.sin(ang) * 85 + sit * 70, ky = hip[1] + Math.cos(ang) * 85 * (1 - sit * .9); X.beginPath(); X.moveTo(...hip); X.lineTo(kx, ky); X.lineTo(kx + Math.sin(ang * .6) * 85 * (1 - sit) + sit * 10, ky + 85 + sit * 20); X.stroke(); };
  leg(1); leg(-1); X.beginPath(); X.moveTo(...hip); X.lineTo(...sh); X.stroke();
  const arm = (ang, d) => { const ex = sh[0] + Math.sin(ang) * 75 * d, ey = sh[1] + Math.cos(ang) * 75; const a2 = ang + (P.bend ?? .3) * d; X.beginPath(); X.moveTo(...sh); X.lineTo(ex, ey); X.lineTo(ex + Math.sin(a2) * 70 * d, ey + Math.cos(a2) * 70); X.stroke(); return [ex + Math.sin(a2) * 70 * d, ey + Math.cos(a2) * 70]; };
  const [al, ar] = P.arms || [.25 - sw * .5, .25 + sw * .5]; const hL = arm(al, -1), hR = arm(ar, 1);
  X.beginPath(); X.arc(hd[0], hd[1], 44, 0, TAU); X.fill(); if (P.hold) { X.save(); X.translate(...hR); P.hold(); X.restore(); }
  X.restore(); }
// a walking coin with stick legs and arms
export function coinGuy(x, y, s, t, ph = 0, carry = 0) { X.save(); X.translate(x, y); X.scale(s, s); const w = Math.sin(t * 10 + ph); X.strokeStyle = WHITE; X.lineWidth = 9; X.lineCap = 'round';
  [-1, 1].forEach(d => { X.beginPath(); X.moveTo(d * 18, -40); X.lineTo(d * 18 + w * 18 * d, 0); X.stroke(); });
  X.fillStyle = GOLD; X.beginPath(); X.arc(0, -100, 62, 0, TAU); X.fill(); X.fillStyle = '#b8860b'; X.beginPath(); X.arc(0, -100, 46, 0, TAU); X.fill(); X.fillStyle = GOLD; X.font = "64px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('€', 0, -98);
  X.strokeStyle = WHITE; [-1, 1].forEach(d => { X.beginPath(); X.moveTo(d * 58, -110); X.lineTo(d * 90, carry ? -170 : -70 + w * 10 * d); X.stroke(); }); X.restore(); }
export function txt(s, x, y, px, col = WHITE, f = 'Anton', al = 'center') { X.font = `${px}px '${f}'`; X.fillStyle = col; X.textAlign = al; X.textBaseline = 'middle'; X.fillText(s, x, y); }
export function glowTxt(s, x, y, px, col = GOLD, b = 40) { X.save(); X.shadowColor = col; X.shadowBlur = b; txt(s, x, y, px, col); X.restore(); }
export function box(x, y, w, h, r, stroke = WHITE, lw = 8, fill = null) { X.beginPath(); X.roundRect(x - w / 2, y - h / 2, w, h, r); if (fill) { X.fillStyle = fill; X.fill(); } if (stroke) { X.strokeStyle = stroke; X.lineWidth = lw; X.stroke(); } }
export function codeCard(x, y, s, t, t0, col = GOLD) { X.save(); X.translate(x, y); X.scale(s, s); X.save(); X.shadowColor = col; X.shadowBlur = 50; box(0, 0, 760, 220, 34, col, 9, 'rgba(255,204,51,.06)'); X.restore();
  txt('CODICE AMICO', 0, -62, 34, 'rgba(255,255,255,.7)', 'Lilita One'); const n = clamp(Math.floor((t - t0) / .045), 0, CODE.length); txt(CODE.slice(0, n), 0, 28, 74, WHITE, 'JB Mono'); X.restore(); }
export function phoneLine(x, y, s, t, tc) { X.save(); X.translate(x, y); X.scale(s, s); box(0, 0, 360, 700, 50, WHITE, 9, '#0b0b0b'); box(0, -330, 110, 22, 11, null, 0, WHITE);
  box(0, -230, 300, 90, 20, null, 0, '#6d4bff'); txt('Buddy', 0, -228, 46, WHITE, 'Lilita One'); txt('Codice amico', 0, -120, 30, 'rgba(255,255,255,.7)', 'Lilita One');
  box(0, -50, 300, 80, 14, t > tc ? GOLD : 'rgba(255,255,255,.5)', 5); const n = clamp(Math.floor((t - tc) / .045), 0, CODE.length); txt(CODE.slice(0, n), 0, -48, 28, WHITE, 'JB Mono');
  const ok = n >= CODE.length; box(0, 70, 300, 80, 40, null, 0, ok ? GREEN : 'rgba(255,255,255,.2)'); txt(ok ? 'CONTINUA ✓' : 'CONTINUA', 0, 72, 32, WHITE, 'Lilita One'); txt('Acquisto ≥ 10 €', 0, 190, 28, 'rgba(255,255,255,.6)', 'Lilita One'); X.restore(); }
export function posLine(x, y, s, ok, total = '10,00 €') { X.save(); X.translate(x, y); X.scale(s, s); box(0, 0, 300, 480, 40, WHITE, 9, '#0b0b0b'); box(0, -110, 230, 170, 18, null, 0, ok ? GREEN : '#151515');
  if (ok) { X.strokeStyle = WHITE; X.lineWidth = 16; X.lineCap = 'round'; X.beginPath(); X.moveTo(-50, -115); X.lineTo(-15, -80); X.lineTo(55, -150); X.stroke(); txt('PAGATO', 0, -45, 34, WHITE, 'Lilita One'); }
  else { txt('TOTALE', 0, -165, 26, 'rgba(255,255,255,.6)', 'Lilita One'); txt(total, 0, -115, 50, WHITE, 'JB Mono'); X.strokeStyle = WHITE; X.lineWidth = 5; [16, 30, 44].forEach(r => { X.beginPath(); X.arc(-10, -50, r, -.7, .7); X.stroke(); }); }
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) box(-70 + c * 70, 60 + r * 60, 50, 36, 8, 'rgba(255,255,255,.5)', 4); X.restore(); }
export function card(s = 1, col = '#6d4bff') { X.save(); X.scale(s, s); box(0, 0, 170, 108, 14, WHITE, 5, col); box(-45, 0, 34, 26, 5, null, 0, GOLD); X.restore(); }
export function moneyPill(s, x, y, k, col = GREEN, px = 120) { if (k <= 0) return; X.save(); X.translate(x, y); X.scale(k, k); X.font = `${px}px 'Anton'`; const w = X.measureText(s).width + px * .9; X.save(); X.shadowColor = col; X.shadowBlur = 40; box(0, 0, w, px * 1.4, px * .7, null, 0, col); X.restore(); txt(s, 0, px * .05, px, '#050505'); X.restore(); }
export function cross(t, t0, x, y, r = 120) { const a = clamp((t - t0) / .2); if (a <= 0) return; X.save(); X.translate(x, y); X.strokeStyle = RED; X.lineWidth = 22; X.lineCap = 'round'; const k1 = clamp(a * 2), k2 = clamp(a * 2 - 1);
  X.beginPath(); X.moveTo(-r, -r); X.lineTo(lerp(-r, r, k1), lerp(-r, r, k1)); X.stroke(); if (k2 > 0) { X.beginPath(); X.moveTo(r, -r); X.lineTo(lerp(r, -r, k2), lerp(-r, r, k2)); X.stroke(); } X.restore(); }
// captions: big uppercase Anton, centred, one short group at a time, key words gold
export function groups(TL, max = 3) { const G = []; TL.lines.forEach(l => { let cur = []; l.words.forEach((w, k) => { cur.push(w); if (/[.,:!?…]$/.test(w.w) || cur.length >= max || k === l.words.length - 1) { G.push(cur); cur = []; } }); }); return G; }
export function caps(t, G, KEY, y = 1560, px = 104) { const gi = G.findIndex((g, i) => t >= g[0].t0 - .05 && t < (G[i + 1] ? Math.min(G[i + 1][0].t0 - .05, g[g.length - 1].t1 + .5) : g[g.length - 1].t1 + .5)); if (gi < 0) return; const g = G[gi];
  const ws = g.map(w => w.w.replace(/\.\.\.$/, '…').toUpperCase()); X.save(); X.font = `${px}px 'Anton'`; X.textBaseline = 'middle'; const sp = px * .28, wd = ws.map(s => X.measureText(s).width), tot = wd.reduce((a, b) => a + b, 0) + sp * (ws.length - 1), sc = Math.min(1, 980 / tot);
  const k0 = clamp((t - g[0].t0 + .05) / .18); X.translate(540, y + (1 - eo(k0)) * 30); X.scale(sc, sc); X.globalAlpha = k0; let x = -tot / 2;
  ws.forEach((s, i) => { const on = t >= g[i].t0 - .03, key = KEY.test(g[i].w.replace(/[.,:;!?…]+$/, '')); X.fillStyle = on ? (key ? GOLD : WHITE) : 'rgba(255,255,255,.35)'; X.textAlign = 'left'; if (on && key) { X.save(); X.shadowColor = GOLD; X.shadowBlur = 30; X.fillText(s, x, 0); X.restore(); } else X.fillText(s, x, 0); x += wd[i] + sp; }); X.restore(); }
export function vignette() { const g = X.createRadialGradient(540, 960, 450, 540, 960, 1200); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.7)'); X.fillStyle = g; X.fillRect(0, 0, W, H); }
export function grain(t) { X.save(); X.globalAlpha = .05; for (let k = 0; k < 160; k++) { X.fillStyle = hh(k + Math.floor(t * 24) * 7) > .5 ? '#fff' : '#000'; X.fillRect(hh(k * 3 + Math.floor(t * 24)) * 1080, hh(k * 7 + Math.floor(t * 24)) * 1920, 3, 3); } X.restore(); }
export function commentBox(t, tInfo, x = 540, y = 900, word = 'INFO') { const k = pop(t, tInfo - .25); if (k <= 0) return; X.save(); X.translate(x, y); X.scale(k, k); box(0, 0, 720, 140, 70, WHITE, 6, '#111'); txt('💬', -300, 4, 54, WHITE, 'Lilita One');
  const n = clamp(Math.floor((t - tInfo) / .08), 0, word.length); X.font = "60px 'JB Mono'"; X.fillStyle = WHITE; X.textAlign = 'left'; X.fillText(word.slice(0, n) + ((t * 2) % 1 < .5 ? '|' : ''), -230, 6); box(265, 0, 130, 90, 45, null, 0, '#fe2c55'); txt('➤', 265, 4, 40, WHITE, 'Lilita One'); X.restore(); }
export function mkEvents() { const EV = [], at = (t, type, v) => EV.push({ t: +t.toFixed(3), type, ...(v !== undefined ? { v } : {}) }); return { EV, at }; }
