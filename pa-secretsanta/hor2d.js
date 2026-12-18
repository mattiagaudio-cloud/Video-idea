// 2D pieces for the 3 a.m. films: phone call screen (texture), steps panel, big creepy words, CCTV HUD, notification banner, chat from "yourself".
import { clamp, lerp, eo, back, W, H, X, A, GREEN, RED } from './kit.js';
import { V } from './val3d.js';
export const shakeV = (t, a) => V(Math.sin(t * 23.1) * a + Math.sin(t * 7.3) * a * .6, Math.sin(t * 19.7 + 1) * a + Math.sin(t * 5.1) * a * .5, Math.sin(t * 17.3 + 2) * a * .5);
const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
// phone call screen drawn into a canvas texture (w=360,h=720)
export function callScr(g, w, h, t, el, ring) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1b2233'); gr.addColorStop(1, '#06080e'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#9aa3b8'; g.font = "26px 'Lilita One'"; g.fillText(ring ? 'Chiamata in arrivo…' : '0' + Math.floor(el / 60) + ':' + String(Math.floor(el) % 60).padStart(2, '0'), w / 2, 120);
  g.fillStyle = '#ffffff'; g.font = "40px 'Lilita One'"; g.fillText('Sconosciuto', w / 2, 190);
  g.fillStyle = '#2a3247'; g.beginPath(); g.arc(w / 2, 330, 70, 0, 7); g.fill(); g.fillStyle = '#9aa3b8'; g.font = "80px 'Lilita One'"; g.fillText('?', w / 2, 335);
  if (ring) { const p = 1 + .08 * Math.sin(t * 10); [[90, '#e5484d'], [270, '#30a46c']].forEach(([x, c]) => { g.fillStyle = c; g.beginPath(); g.arc(x, 600, 44 * p, 0, 7); g.fill(); }); }
  else { g.fillStyle = '#e5484d'; g.beginPath(); g.arc(w / 2, 610, 44, 0, 7); g.fill(); for (let k = 0; k < 6; k++) { g.fillStyle = '#2a3247'; g.beginPath(); g.arc(90 + (k % 3) * 90, 450 + Math.floor(k / 3) * 80, 30, 0, 7); g.fill(); } } }
// big word with dark glow
export function bigWord(s, x, y, a, col, px = 140, font = 'Lilita One') { if (a <= 0) return; const k = lerp(1.25, 1, eo(clamp(a))); X.save(); X.translate(x, y); X.scale(k, k); X.globalAlpha = clamp(a * 1.5);
  X.font = `${px}px '${font}'`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.shadowColor = col; X.shadowBlur = 40; X.lineWidth = px * .12; X.strokeStyle = '#000'; X.strokeText(s, 0, 0); X.fillStyle = col; X.fillText(s, 0, 0); X.shadowBlur = 0; X.restore(); }
// dark glass panel listing what you did; items [t, title, sub]
export function stepsPanel(t, a, items, y0 = 520) { if (a <= 0) return; const k = back(clamp(a), 1.6); X.save(); X.translate(540, y0); X.scale(k, k); X.globalAlpha = clamp(a * 2);
  X.fillStyle = 'rgba(8,10,16,.82)'; X.strokeStyle = 'rgba(255,255,255,.18)'; X.lineWidth = 3; X.beginPath(); X.roundRect(-430, -60, 860, 120 + items.length * 150, 34); X.fill(); X.stroke();
  X.textAlign = 'left'; X.textBaseline = 'middle'; items.forEach(([t0, a1, b1], j) => { const u = clamp((t - t0 + .1) / .3); if (u <= 0) return; const y = 30 + j * 150; X.globalAlpha = u;
    const last = j === items.length - 1; X.fillStyle = last ? GREEN : '#2b3245'; X.beginPath(); X.arc(-350, y + 20, 42, 0, 7); X.fill(); X.fillStyle = '#fff'; X.font = "52px 'Lilita One'"; X.textAlign = 'center'; X.fillText(last ? '€' : '✓', -350, y + 24); X.textAlign = 'left';
    X.fillStyle = last ? '#4ade80' : '#ffffff'; X.font = "58px 'Lilita One'"; X.fillText(a1, -280, y + 2); X.fillStyle = '#9aa3b8'; X.font = "38px 'Lilita One'"; X.fillText(b1, -280, y + 56); });
  X.restore(); }
// CCTV HUD
export function cctvHUD(t, clock, cam = 'CAM 01 · SOGGIORNO', zoom = 1) { X.save(); X.font = "700 40px 'JB Mono'"; X.textBaseline = 'middle'; X.fillStyle = '#e8e8e8'; X.shadowColor = '#000'; X.shadowBlur = 6;
  X.textAlign = 'left'; X.fillText(cam, 60, 120); X.textAlign = 'right'; X.fillText(clock, 1020, 120); if (Math.floor(t * 2) % 2) { X.fillStyle = '#ff2a2a'; X.beginPath(); X.arc(70, 190, 14, 0, 7); X.fill(); } X.fillStyle = '#e8e8e8'; X.textAlign = 'left'; X.fillText('REC', 96, 190);
  if (zoom > 1.05) { X.textAlign = 'right'; X.fillText('ZOOM ' + zoom.toFixed(1) + 'x', 1020, 190); }
  X.strokeStyle = 'rgba(232,232,232,.85)'; X.lineWidth = 5; [[50, 260, 1], [1030, 260, -1]].forEach(([x, y, d]) => { X.beginPath(); X.moveTo(x, y + 70); X.lineTo(x, y); X.lineTo(x + d * 70, y); X.stroke(); X.beginPath(); X.moveTo(x, 1860 - 70); X.lineTo(x, 1860); X.lineTo(x + d * 70, 1860); X.stroke(); });
  X.restore(); }
// iOS-like notification banner sliding from the top
export function banner(a, title, body, app = 'CASA SICURA', y0 = 110) { if (a <= 0) return; const y = lerp(-200, y0, eo(clamp(a))); X.save(); X.fillStyle = 'rgba(28,30,36,.92)'; X.beginPath(); X.roundRect(50, y, 980, 190, 40); X.fill();
  X.fillStyle = '#e5484d'; X.beginPath(); X.roundRect(84, y + 36, 64, 64, 16); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(116, y + 68, 14, 0, 7); X.fill(); X.fillStyle = '#e5484d'; X.beginPath(); X.arc(116, y + 68, 7, 0, 7); X.fill();
  X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillStyle = '#9aa0ab'; X.font = "30px 'Lilita One'"; X.fillText(app + ' · ora', 170, y + 54); X.fillStyle = '#fff'; X.font = "42px 'Lilita One'"; X.fillText(title, 84, y + 122); X.fillStyle = '#c9cdd6'; X.font = "36px 'Lilita One'"; X.fillText(body, 84, y + 164); X.restore(); }
// chat with "yourself": msgs [{t, text, me, img}] typed in; header shows Tu + glitchy date
export function chat(t, a, msgs, typing, hdr = 'Tu', sub = 'ultimo accesso: 2031', imgFn) { if (a <= 0) return; const k = back(clamp(a), 1.5); X.save(); X.translate(540, 960); X.scale(k, k); X.globalAlpha = clamp(a * 2);
  const w = 820, h = 1300; X.fillStyle = '#0d0f14'; X.strokeStyle = '#2a2d36'; X.lineWidth = 14; X.beginPath(); X.roundRect(-w / 2, -h / 2, w, h, 70); X.fill(); X.stroke();
  X.fillStyle = '#181b22'; X.fillRect(-w / 2 + 7, -h / 2 + 7, w - 14, 170); X.fillStyle = '#3a3f4c'; X.beginPath(); X.arc(-w / 2 + 100, -h / 2 + 95, 46, 0, 7); X.fill(); X.fillStyle = '#9aa0ab'; X.font = "54px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('?', -w / 2 + 100, -h / 2 + 98);
  X.textAlign = 'left'; X.fillStyle = '#fff'; X.font = "48px 'Lilita One'"; X.fillText(hdr, -w / 2 + 170, -h / 2 + 78); const gl = Math.sin(t * 31) > .7; X.fillStyle = gl ? '#ff3b3b' : '#8a90a0'; X.font = "32px 'Lilita One'"; X.fillText(gl ? 'ultimo accesso: ▒▒▒▒' : sub, -w / 2 + 170, -h / 2 + 126);
  let y = -h / 2 + 240; X.font = "40px 'Lilita One'";
  msgs.forEach(m => { if (t < m.t) return; const u = clamp((t - m.t) / .25); const lines = m.img ? [] : wrap(m.text, 560); const bh = m.img ? 300 : 40 + lines.length * 52, bw = m.img ? 600 : Math.min(640, Math.max(...lines.map(l => X.measureText(l).width)) + 60);
    X.globalAlpha = u; const x = m.me ? w / 2 - 40 - bw : -w / 2 + 40; X.fillStyle = m.me ? '#2f6fed' : '#262a33'; X.beginPath(); X.roundRect(x, y, bw, bh, 30); X.fill();
    if (m.img && imgFn) { X.save(); X.translate(x + bw / 2, y + bh / 2); imgFn(t - m.t); X.restore(); } X.fillStyle = '#fff'; lines.forEach((l, j) => X.fillText(l, x + 30, y + 46 + j * 52)); y += bh + 26; X.globalAlpha = 1; });
  if (typing) { X.fillStyle = '#262a33'; X.beginPath(); X.roundRect(-w / 2 + 40, y, 150, 80, 30); X.fill(); for (let j = 0; j < 3; j++) { X.fillStyle = `rgba(255,255,255,${.4 + .6 * (Math.sin(t * 8 - j) > 0)})`; X.beginPath(); X.arc(-w / 2 + 80 + j * 35, y + 40, 10, 0, 7); X.fill(); } }
  X.restore(); }
function wrap(s, mw) { const ws = s.split(' '), out = []; let cur = ''; for (const w of ws) { const n = cur ? cur + ' ' + w : w; if (X.measureText(n).width > mw && cur) { out.push(cur); cur = w; } else cur = n; } if (cur) out.push(cur); return out; }
