// "Immagini" mode: the film plays as a sequence of still illustrations, one per phrase, like picture-story shorts.
// Each shot freezes the scene at a key moment, then a slow Ken Burns move, warm paper grading, grain, a heavy vignette, hard cuts
// and big centred one-or-two-word captions in white / cyan / green with a thick black outline.
import { clamp, cv, SC, X, W as SW, H as SH } from './kit.js';
const hs = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export function imgMode(render, TL, KEY, cuts = [], live = 9e9) {
  const L = TL.lines, words = L.flatMap((l, li) => l.words.map(w => ({ ...w, li })));
  // shots: cut at line starts, forced cuts, and at punctuation once a shot is ≥1.1 s; split shots longer than 2.8 s
  const B = new Set(L.map(l => l.t0)); cuts.forEach(c => { let best = null; words.forEach(w => { if (best === null || Math.abs(w.t0 - c) < Math.abs(best - c)) best = w.t0; }); if (best !== null) B.add(best); });
  const S = []; let s0 = 0;
  words.forEach((w, k) => { const nx = words[k + 1]; if (!nx) return; const punct = /[.,:;?!…]$/.test(w.w), dur = nx.t0 - s0;
    if (B.has(nx.t0) && nx.t0 - s0 > .5 || (punct && dur >= .5) || dur > 2.8) { S.push([s0, nx.t0]); s0 = nx.t0; } });
  S.push([s0, TL.dur + 1]); if (S[0]) S[0][0] = 0;
  const shots = S.map(([a, b], k) => ({ a, b, f: Math.min(b - .08, a + Math.max(.35, (b - a) * .85)), k }));
  // caption chunks: 1–3 words, ≤ ~11 characters, break on punctuation
  const C = []; let cur = null;
  words.forEach(w => { const clean = w.w.replace(/[.,:;?!…"«»]/g, ''); if (!clean) return;
    if (cur && (cur.s.length + clean.length > 11 || cur.n >= 3 || cur.br || cur.li !== w.li)) { C.push(cur); cur = null; }
    if (!cur) cur = { t0: w.t0, s: clean, n: 1, li: w.li, key: KEY.test(clean) }; else { cur.s += ' ' + clean; cur.n++; cur.key = cur.key || KEY.test(clean); }
    cur.t1 = w.t1; cur.br = /[.,:;?!…]$/.test(w.w); });
  if (cur) C.push(cur); C.forEach((c, k) => { c.end = C[k + 1] ? Math.min(C[k + 1].t0, c.t1 + .5) : c.t1 + .6; c.col = c.key ? '#5ee86a' : ['#ffffff', '#56dcff'][k % 2]; });
  const OC = document.createElement('canvas'); OC.width = cv.width; OC.height = cv.height; const O = OC.getContext('2d');
  const NC = document.createElement('canvas'); NC.width = 360; NC.height = 640; { const n = NC.getContext('2d'), d = n.createImageData(360, 640); for (let i = 0; i < d.data.length; i += 4) { const v = 90 + hs(i * .37) * 80; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } n.putImageData(d, 0, 0); }
  return function (t) {
    let sh = shots[0]; for (const s of shots) if (t >= s.a) sh = s;
    const isLive = t >= live; render(isLive ? t : sh.f);
    O.setTransform(1, 0, 0, 1, 0, 0); O.clearRect(0, 0, OC.width, OC.height); O.drawImage(cv, 0, 0);
    const u = clamp((t - sh.a) / Math.max(1, Math.min(4, sh.b - sh.a))), m = sh.k % 4, w = cv.width, h = cv.height;
    const z = isLive ? 1 : m === 1 ? 1.09 - .05 * u : 1.04 + .05 * u, px = m === 2 ? (u - .5) * .03 * w : m === 3 ? (.5 - u) * .03 * w : 0, py = m === 0 ? (.5 - u) * .015 * h : 0;
    X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, w, h); X.translate(w / 2 + px, h / 2 + py); X.scale(z, z); X.drawImage(OC, -w / 2, -h / 2);
    X.setTransform(SC, 0, 0, SC, 0, 0);
    X.globalCompositeOperation = 'multiply'; X.fillStyle = '#f3dcbc'; X.fillRect(0, 0, SW, SH);
    X.globalCompositeOperation = 'overlay'; X.globalAlpha = .22; X.drawImage(NC, (sh.k % 3) * -20, (sh.k % 2) * -30, SW + 60, SH + 60); X.globalAlpha = 1;
    X.globalCompositeOperation = 'source-over';
    const g = X.createRadialGradient(540, 900, 380, 540, 960, 1300); g.addColorStop(0, 'rgba(40,20,5,0)'); g.addColorStop(1, 'rgba(25,12,4,.62)'); X.fillStyle = g; X.fillRect(0, 0, SW, SH);
    // caption
    const c = C.find(c => t >= c.t0 - .03 && t < c.end); if (!c) return;
    const p = clamp((t - c.t0 + .03) / .09), k = 1.18 - .18 * p; X.save(); X.translate(540, 1130); X.font = "112px 'Lilita One'"; const wd = X.measureText(c.s).width, f = Math.min(1, 960 / wd); X.scale(k * f, k * f);
    X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineJoin = 'round'; X.lineWidth = 22; X.strokeStyle = '#0b0b0d'; X.strokeText(c.s, 0, 0); X.fillStyle = c.col; X.fillText(c.s, 0, 0); X.restore();
  };
}
