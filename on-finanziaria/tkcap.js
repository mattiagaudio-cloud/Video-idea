// TikTok-style captions shared by the films: 2–3 words at a time, white with a thick dark outline, the spoken word in yellow.
export function chunks(L) { const out = []; for (const l of L) { let cur = []; l.words.forEach((w, i) => { cur.push(w); const end = /[.,:?!…]$/.test(w.w) || cur.length >= 3 || cur.map(x => x.w).join(' ').length > 15 || i === l.words.length - 1; if (end) { out.push(cur); cur = []; } }); } return out; }
export function captions(X, t, CH, o = {}) {
  let c = null; for (const ch of CH) if (t >= ch[0].t0 - .05 && t < ch[ch.length - 1].t1 + .25) c = ch; if (!c) return;
  const px = o.px || 96, y = o.y || 215, words = c.map(w => w.w.replace(/\.\.\.$/, '…'));
  X.save(); X.font = `${px}px ${o.font || "'Lilita One'"}`; X.textBaseline = 'middle'; X.lineJoin = 'round';
  const sp = X.measureText(' ').width * 1.9, ws = words.map(w => X.measureText(w).width), tot = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1), sc = Math.min(1, 980 / tot);
  const u = Math.max(0, Math.min(1, (t - c[0].t0 + .05) / .12)), appear = 1 + 1.2 * (u - 1) ** 3 + 2.2 * (u - 1) ** 2 * u;   // back-ease
  X.translate(540, y); X.scale(sc * appear, sc * appear); let x = -tot / 2;
  words.forEach((w, i) => { const on = t >= c[i].t0 - .03 && t < (c[i + 1] ? c[i + 1].t0 - .03 : 1e9), k = on ? 1 + .1 * (1 - Math.max(0, Math.min(1, (t - c[i].t0) / .12))) : 1;
    X.save(); X.translate(x + ws[i] / 2, 0); X.scale(k, k); X.textAlign = 'center'; X.lineWidth = px * .19; X.strokeStyle = o.stroke || '#140c1c'; X.strokeText(w, 0, 0); X.fillStyle = on ? (o.hi || '#ffd23a') : (o.fill || '#ffffff'); X.fillText(w, 0, 0); X.restore(); x += ws[i] + sp; });
  X.restore();
}
