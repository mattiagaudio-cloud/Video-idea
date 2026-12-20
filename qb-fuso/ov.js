// 2D overlay kit for the "Sei così … che" videos: big outlined two-word captions, hook title, top info card,
// voice-message bubble, memory bar, and the shared Buddy part (code typed on the phone → card payment → next-day notification
// → friend code with two friends, up to 100 €) → DM end.
import { clamp, lerp, back, X, CODE } from './kit.js';
import { ease } from './flat.js';
import { dmEnd } from './fx.js';
import { h, pop, emoji, coinFall, check } from './lt.js';
import { T, pos, bankCard, notif, ticket, phoneSignup, badge, GRN, RED, YEL, INK } from './fermo.js';
export function stroked(s, x, y, px, fill = '#fff', font = 'Anton', lw = .16, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.font = `400 ${px}px '${font}'`; X.textAlign = 'center'; X.textBaseline = 'middle';
  X.lineJoin = 'round'; X.lineWidth = px * lw; X.strokeStyle = '#000'; X.strokeText(s, 0, 0); X.fillStyle = fill; X.fillText(s, 0, 0); X.restore(); }
export function groups2(TL) { const G = []; TL.lines.forEach(l => { let cur = []; l.words.forEach((w, k) => { cur.push(w); const long = cur.map(x => x.w).join(' ').length > 11;
  if (/[.,:!?…]$/.test(w.w) || cur.length >= 2 || long || k === l.words.length - 1) { G.push(cur); cur = []; } }); });
  return G.map((ws, k) => ({ ws, t0: ws[0].t0 - .04, t1: k + 1 < G.length ? Math.min(G[k + 1][0].t0 - .04, ws.at(-1).t1 + .4) : ws.at(-1).t1 + .4 })); }
export function capBig(t, G, KEY, y = 1290) { const g = G.find(g => t >= g.t0 && t < g.t1); if (!g) return; const s = g.ws.map(w => w.w.replace(/[.,:!?…]+$/, '')).join(' ').toUpperCase();
  const key = g.ws.some(w => KEY.test(w.w.replace(/[^\wàèéìòù]/gi, ''))); const a = clamp((t - g.t0) / .12), k = lerp(.7, 1, back(a, 2.4));
  X.save(); X.translate(540, y); X.scale(k, k); X.font = "400 118px 'Anton'"; const w = X.measureText(s).width, sc = Math.min(1, 980 / w); X.scale(sc, sc); stroked(s, 0, 0, 118, key ? YEL : '#fff'); X.restore(); }
export function hookTitle(t, a, b, t0 = 0) { const u = clamp((t - t0) / .2), v = clamp((t - t0 - .35) / .2); if (u > 0) { X.save(); X.translate(540, 260); const k = lerp(1.6, 1, back(u, 2)); X.scale(k, k); stroked(a, 0, 0, 150, '#fff', 'Anton', .14, -.03); X.restore(); }
  if (v > 0) { X.save(); X.translate(540, 420); const k = lerp(1.6, 1, back(v, 2)); X.scale(k, k); stroked(b, 0, 0, 170, YEL, 'Anton', .14, .02 + Math.sin(t * 3) * .02); X.restore(); } }
export function topCard(lab, val, sub, a, y = 230) { if (a <= 0) return; pop(a, 540, y, () => { X.font = "400 92px 'Anton'"; const w = Math.max(340, X.measureText(val).width + 90); X.fillStyle = 'rgba(20,22,40,.92)'; X.beginPath(); X.roundRect(-w / 2, -110, w, 220, 28); X.fill();
  X.strokeStyle = 'rgba(255,255,255,.15)'; X.lineWidth = 3; X.stroke(); T(lab, 0, -70, 30, YEL, 'Inter', 700); T(val, 0, 4, 92, '#fff'); if (sub) T(sub, 0, 74, 26, 'rgba(255,255,255,.6)', 'Inter', 700); }); }
export function voiceMsg(t, t0, a, y = 520) { if (a <= 0) return; pop(a, 540, y, () => { X.fillStyle = '#dcf8c6'; X.beginPath(); X.roundRect(-430, -90, 860, 180, 40); X.fill(); X.fillStyle = '#25a35a'; X.beginPath(); X.arc(-350, 0, 52, 0, 7); X.fill(); T('🎤', -350, 4, 50, '#fff', 'Noto Color Emoji', 400);
  for (let k = 0; k < 34; k++) { const hh = 14 + Math.abs(Math.sin(k * 1.7 + t * 9) * Math.sin(k * .6 + t * 4)) * 70; X.fillStyle = '#3b8a5a'; X.beginPath(); X.roundRect(-270 + k * 17, -hh / 2, 9, hh, 4); X.fill(); }
  const s = Math.floor(Math.max(0, t - t0) * 110); T(`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, 380, 0, 44, '#2b5e3f', 'Inter', 700, 'right'); X.fillStyle = RED; X.globalAlpha *= (Math.floor(t * 3) % 2) ? 1 : .3; X.beginPath(); X.arc(400, -60, 12, 0, 7); X.fill(); }); }
export function memoryBar(t, a, y = 640) { if (a <= 0) return; pop(a, 540, y, () => { X.fillStyle = 'rgba(20,22,40,.92)'; X.beginPath(); X.roundRect(-400, -120, 800, 240, 36); X.fill(); T('🧠', -300, -10, 110, '#fff', 'Noto Color Emoji', 400);
  T('RICORDI DI IERI SERA', -210, -50, 38, '#fff', 'Anton', 400, 'left'); X.fillStyle = 'rgba(255,255,255,.15)'; X.beginPath(); X.roundRect(-210, 0, 520, 44, 22); X.fill(); const p = Math.max(.02, .35 * (1 - clamp(a * 1.4 - .4)) + (h(Math.floor(t * 12)) < .2 ? .04 : 0));
  X.fillStyle = RED; X.beginPath(); X.roundRect(-210, 0, 520 * p, 44, 22); X.fill(); T(Math.round(p * 100) + '%', 330, 22, 40, '#fff', 'Anton', 400, 'left'); }); }
export function stars(x, y, t, t0, n = 5) { if (t < t0 || t > t0 + 2.2) return; for (let k = 0; k < n; k++) { const a = t * 4 + k / n * 6.283; emoji('⭐', x + Math.cos(a) * 130, y + Math.sin(a) * 45, 56, 1, a); } }
// shared Buddy part. S: word times; C: { icon, item, price } ; i = current line index; L = lines
export function buddyPart(t, i, L, S, C) {
  if (i === 5) { if (t < S.pay - .15) phoneSignup(540, lerp(1700, 760, ease(clamp((t - L[5].t0 + .1) / .4))), t, 'Tu', S.cod - .05);
    else { pop(clamp((t - S.pay + .15) / .3), 540, 700, () => { const ap = ease(clamp((t - S.pay) / .4)); pos(0, 0, 1.2, C.icon, C.price, t > S.carta, t); bankCard(lerp(360, 110, ap), lerp(330, 90, ap), 1, -.2, true); if (t > S.carta) check(260, -250, 1.2, clamp((t - S.carta) / .25)); }); } }
  if (i === 6) { if (t < S.notif - .2) memoryBar(t, clamp((t - L[6].t0 + .1) / .3));
    else { notif(240, clamp((t - S.notif + .2) / .4), t); if (t > S.c50 - .1) { pop(clamp((t - S.c50 + .1) / .3), 540, 760, () => { stroked('+50 €', 0, 0, 260, '#3ee07f', 'Anton', .1); T('BONUS', 0, 170, 60, '#fff', 'Anton'); }, -.03); coinFall(t, S.c50, 18); } } }
  if (i === 7) { ticket(540, 430, 'IL TUO CODICE', clamp((t - L[7].t0 + .1) / .3));
    [[300, S.amico], [780, S.alt]].forEach(([x, t0], k) => { const a = clamp((t - t0) / .3); if (a <= 0) return; X.strokeStyle = 'rgba(255,255,255,.6)'; X.setLineDash([12, 12]); X.lineWidth = 4; X.beginPath(); X.moveTo(540, 580); X.lineTo(lerp(540, x, a), lerp(580, 760, a)); X.stroke(); X.setLineDash([]);
      pop(a, x, 790, () => { X.fillStyle = ['#e8553e', '#6c5ce7'][k]; X.beginPath(); X.arc(0, 0, 80, 0, 7); X.fill(); T('🙋', 0, 4, 90, '#fff', 'Noto Color Emoji', 400); }); badge('+50 €', x, 930, clamp((t - t0 - .2) / .25), GRN, 54, 0); });
    if (t > S.cen - .2) pop(clamp((t - S.cen + .2) / .3), 540, 1090, () => { X.fillStyle = YEL; X.fillRect(-300, -60, 600, 120); T('FINO A 100 €', 0, 5, 84, INK); }, -.04); }
  if (i === 8) dmEnd(t, L[8].t0 - .1);
}
export const buddyTimes = (L, wt) => ({ cod: wt(L[5], /codice/), pay: wt(L[5], /pagato|fatto/), carta: wt(L[5], /carta/), notif: wt(L[6], /notifica|Buddy/), c50: wt(L[6], /cinquanta/),
  amico: wt(L[7], /amico/), alt: wt(L[7], /altri/), cen: wt(L[7], /cento/) });
export function buddyEvents(at, L, S) { at(L[5].t0, 'whoosh'); for (let k = 0; k < CODE.length; k += 2) at(S.cod - .05 + k * .07, 'click'); at(S.pay - .15, 'swoosh'); at(S.carta, 'ok'); at(S.carta + .05, 'ding');
  at(L[6].t0, 'whoosh'); at(S.notif - .2, 'notif'); at(S.c50 - .1, 'boom'); at(S.c50, 'cash'); at(S.c50 + .1, 'coins');
  at(L[7].t0, 'whoosh'); at(L[7].t0 + .1, 'pop'); [S.amico, S.alt].forEach(x => { at(x, 'pop'); at(x + .2, 'coin'); }); at(S.cen - .2, 'shine'); at(L[8].t0, 'ok'); }
