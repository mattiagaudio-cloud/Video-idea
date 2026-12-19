// Big word-by-word captions (white + red keywords) and the flat 'Movimenti' card.
import { clamp, lerp, eo, back, W, H, X } from './kit.js';
// ---------- big captions ----------
// word groups of ≤2 words (break after punctuation or long words); each word pops in when spoken; keywords in red
export function capGroups(TL) { const G = []; let cur = null;
  TL.lines.forEach((l, li) => l.words.forEach((w, k) => { const txt = w.w; if (!cur || cur.words.length >= 2 || (cur.words.length === 1 && (txt.length + cur.words[0].w.length > 15))) { cur = { li, words: [] }; G.push(cur); }
    cur.words.push(w); if (/[.,:!?…]$/.test(txt) || k === l.words.length - 1) cur = null; }));
  G.forEach(g => g.t0 = g.words[0].t0 - .04); G.forEach((g, k) => { g.t1 = k + 1 < G.length ? Math.min(G[k + 1].t0, g.words.at(-1).t1 + .6) : g.words.at(-1).t1 + .6; }); return G; }
export function bigCaps(t, G, key, y = 1180, px = 150) {
  const g = G.find(g => t >= g.t0 && t < g.t1); if (!g) return;
  const ws = g.words.filter(w => t >= w.t0 - .04).map(w => ({ s: w.w.replace(/[.,:!?…]+$/, '').toUpperCase(), red: key.test(w.w.replace(/[.,:!?…]+$/, '')), t0: w.t0 }));
  if (!ws.length) return; X.save(); X.font = `${px}px 'Anton'`; X.textBaseline = 'middle'; X.lineJoin = 'round';
  const sp = px * .32, wd = ws.map(w => X.measureText(w.s).width), tot = wd.reduce((a, b) => a + b, 0) + sp * (ws.length - 1), sc = Math.min(1, 980 / tot);
  X.translate(540, y); X.scale(sc, sc); let x = -tot / 2;
  ws.forEach((w, k) => { const a = clamp((t - w.t0 + .04) / .12), s = lerp(1.35, 1, eo(a)); X.save(); X.translate(x + wd[k] / 2, 0); X.scale(s, s); X.textAlign = 'center';
    X.lineWidth = px * .16; X.strokeStyle = '#000'; X.fillStyle = 'rgba(0,0,0,.5)'; X.fillText(w.s, 6, 9); X.strokeText(w.s, 0, 0); X.fillStyle = w.red ? '#ee1d25' : '#ffffff'; X.fillText(w.s, 0, 0); X.restore(); x += wd[k] + sp; });
  X.restore();
}
// flat UI card helpers (2D overlay)
export function rr(x, y, w, h, r, fill, stroke, lw = 6) { X.beginPath(); X.roundRect(x, y, w, h, r); if (fill) { X.fillStyle = fill; X.fill(); } if (stroke) { X.strokeStyle = stroke; X.lineWidth = lw; X.stroke(); } }
export function movimenti(t, t0, tCircle, a, y = 330, label = 'Bonus benvenuto', amt = '+50,00 €', row1 = 'Spesa', amt1 = '-10,00 €') { if (a <= 0) return; const k = back(clamp(a), 1.6); X.save(); X.translate(540, y + 230); X.scale(k, k); X.translate(-540, -(y + 230));
  rr(70, y, 940, 470, 40, '#0e0e12', '#ffffff', 10); X.fillStyle = '#fff'; X.textAlign = 'left'; X.textBaseline = 'middle'; X.font = "54px 'Lilita One'"; X.fillText('Movimenti', 120, y + 75);
  X.font = "38px 'Lilita One'"; X.fillStyle = '#c9c9d2'; X.fillText('Oggi', 120, y + 160);
  [[y + 250, row1, amt1, '#e6e6ee', '#3a3a46'], [y + 370, label, amt, '#2fd36a', '#1c5c34']].forEach(([yy, l, v, c, bg], i) => { X.fillStyle = bg; X.beginPath(); X.arc(160, yy, 40, 0, 7); X.fill(); X.fillStyle = '#fff'; X.font = "40px 'Lilita One'"; X.textAlign = 'center'; X.fillText(i ? '€' : '-', 160, yy + 2);
    X.textAlign = 'left'; X.fillText(l, 225, yy - 14); X.font = "28px 'Lilita One'"; X.fillStyle = '#8d8d99'; X.fillText(i ? 'Accredito' : 'Carta Buddy', 225, yy + 24); X.font = "50px 'Lilita One'"; X.fillStyle = c; X.textAlign = 'right'; X.fillText(v, 960, yy); });
  if (t > tCircle) { const u = clamp((t - tCircle) / .45); X.strokeStyle = '#ee1d25'; X.lineWidth = 9; X.beginPath(); X.ellipse(860, y + 370, 140, 58, -.05, -1.2, -1.2 + u * 6.6); X.stroke(); }
  X.restore(); }
