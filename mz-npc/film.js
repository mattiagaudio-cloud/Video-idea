// Split-screen meme: top "TU" (pays 599,99 € for the PS5, clown nose) vs bottom "IO" (sunglasses, PS5 paid by Buddy).
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, NPC, CASH, person, tag, confetti, codeCard, vignette } from './kit.js';
import { phoneHow, codeEnd } from './common.js';
import { consoleBox } from './ps5kit.js';
const SAD = { ...FR[1], top: '#8a8fa0', top2: '#6f7486' }, MID = 960;
// screen-space nose / eyes of a person facing camera (lookCam), from kit geometry
const face = (x, y, s, d) => ({ nx: x + d * s * 38, ny: y - s * 446, ex: x + d * s * 38, ey: y - s * 470 });
function clownNose(x, y, s, a) { if (a <= 0) return; const k = back(clamp(a), 3); fillO(() => X.arc(x, y, 26 * s * k, 0, TAU), '#ff2a3a', 5); X.fillStyle = 'rgba(255,255,255,.6)'; X.beginPath(); X.arc(x - 8 * s, y - 8 * s, 7 * s * k, 0, TAU); X.fill(); }
function shades(x, y, s, a) { if (a <= 0) return; const dy = lerp(-200, 0, eo(clamp(a))); X.save(); X.translate(x, y + dy); X.scale(s, s); X.fillStyle = OUT; X.beginPath(); X.roundRect(-58, -18, 52, 34, 10); X.roundRect(2, -18, 52, 34, 10); X.fill(); X.fillRect(-10, -12, 16, 8); X.fillStyle = 'rgba(255,255,255,.35)'; X.fillRect(-48, -12, 14, 6); X.fillRect(12, -12, 14, 6); X.restore(); }
let BG; function halves() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  // top: grey shop, rain
  g.fillStyle = '#6b7284'; g.fillRect(0, 0, W, MID); g.fillStyle = '#5c6374'; for (let x = 0; x < W; x += 140) g.fillRect(x, 0, 70, MID); g.fillStyle = '#4a5060'; g.fillRect(0, 820, W, 140);
  g.fillStyle = '#3b4150'; g.fillRect(560, 640, 520, 200); g.fillStyle = '#9aa0ad'; g.fillRect(560, 640, 520, 24);
  // bottom: warm living room, sun
  const sky = g.createLinearGradient(0, MID, 0, H); sky.addColorStop(0, '#ffcf6b'); sky.addColorStop(1, '#ff8f6b'); g.fillStyle = sky; g.fillRect(0, MID, W, H - MID);
  g.fillStyle = 'rgba(255,255,255,.18)'; for (let k = 0; k < 10; k++) { g.save(); g.translate(900, MID + 120); g.rotate(k * .35 + .4); g.fillRect(0, -18, 900, 36); g.restore(); }
  g.fillStyle = '#4f8a5a'; g.beginPath(); g.roundRect(420, 1460, 620, 200, 40); g.fill(); g.fillStyle = '#5f9c69'; g.beginPath(); g.roundRect(380, 1580, 700, 170, 40); g.fill();
  g.fillStyle = '#8b5a3c'; g.fillRect(0, 1760, W, 160);
  g.fillStyle = OUT; g.fillRect(0, MID - 8, W, 16); return c; }
function rain(t) { X.strokeStyle = 'rgba(200,215,240,.55)'; X.lineWidth = 4; for (let k = 0; k < 40; k++) { const x = (hash(k) * W + t * 60) % W, y = (hash(k + 7) * MID + t * 900) % MID; X.beginPath(); X.moveTo(x, y); X.lineTo(x - 10, y + 34); X.stroke(); } }
function label(s, x, y, bg, fg) { tag(s, x, y, 1, bg, 64, fg); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; if (!BG) BG = halves(); X.drawImage(BG, 0, 0); X.save(); X.beginPath(); X.rect(0, 0, W, MID); X.clip(); rain(t); X.restore();
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const tpag = wt(L[0], /pagliaccio/i), tsei = wt(L[0], /seicento/i), tb = wt(L[1], /buddy/i), tio = wt(L[1], /io/i), tmeme = wt(L[3], /meme/i), tcod3 = wt(L[3], /codice/i), tnaso = wt(L[4], /naso/i);
    // TOP: you, paying at the counter
    const ts = .78, tx = 300, ty = 900; person({ x: 830, y: 820, s: .62, dir: -1, pal: CASH, smile: .9, hF: [80, -260] }, t);
    person({ x: tx, y: ty, s: ts, dir: 1, pal: SAD, mood: 'sus', smile: -.8, hold: i === 3 ? 'phone' : 'card', hF: i === 3 ? [70, -330] : [150, -300], lookCam: true }, t);
    const F1 = face(tx, ty, ts, 1); clownNose(F1.nx, F1.ny, ts * (i === 4 && t > tnaso - .2 ? 1.6 : 1), A(t, tpag - .15, .2));
    label('TU', 90, 360, '#ffffff', OUT);
    if (i <= 1) tag('−599,99 €', 640, 520, A(t, tsei - .2, .3), RED, 64);
    if (i === 3) { for (let k = 0; k < 3; k++) tag(['😂 meme', '💀 meme', '🤣 meme'][k], 620 + k * 40, 430 + k * 90, A(t, tmeme - .3 + k * .15, .25), '#ffffff', 40, OUT); }
    if (i === 4) tag('🤡 NASO ROSSO', 680, 520, A(t, tnaso - .2, .3), RED, 56);
    // BOTTOM: me, chilling with the console
    const ms = .82, mx = 300, my = 1780; person({ x: mx, y: my, s: ms, dir: 1, pal: TU, mood: 'happy', smile: 1, hold: i === 3 || i === 2 ? 'phone' : null, hF: i === 3 || i === 2 ? [70, -330] : [120, -380], lookCam: true }, t);
    const F2 = face(mx, my, ms, 1); shades(F2.ex - 6, F2.ey + 10, ms * 1.25, A(t, -.4, .4));
    consoleBox(760, 1400, .55, 1);
    label('IO', 90, 1060, '#ffd23a', OUT);
    if (i <= 1) { const k = back(A(t, tb - .2, .35), 2.6); if (k > 0) { X.save(); X.translate(760, 1150); X.scale(k, k); fillO(() => X.arc(0, 0, 80, 0, TAU), '#ffd23a', 6); txt('B', 0, 6, 100, OUT); X.restore(); tag('PAGATA DA BUDDY', 760, 1270, A(t, tb, .3), OUT, 44, '#ffd23a'); } }
    if (i === 3) { const ta = wt(l, /ottanta/i), tc = wt(l, /cinquanta/i); [580, 760, 940].forEach((x, k) => { const a = back(A(t, tcod3 - .2 + k * .15, .25), 2.4); if (a <= 0) return; X.save(); X.translate(x, 1130); X.scale(a, a); fillO(() => X.arc(0, 0, 54, 0, TAU), FR[k].top, 5); fillO(() => X.arc(0, -8, 24, 0, TAU), FR[k].skin, 4); X.restore();
      if (t > ta - .1) txt('+80 lui', x, 1210, 28, '#4a6cf7'); if (t > tc - .1) txt('+50 a me', x, 1246, 28, OUT); }); }
    if (i === 4) { tag('630 € ≥ 599,99 € ✓', 640, 1150, A(t, wt(l, /seicentotrenta/i) - .1, .3), GREEN, 52); if (t > wt(l, /seicentotrenta/i)) confetti(t, wt(l, /seicentotrenta/i), 24); }
    if (i === 2) { const t80 = wt(l, /ottanta/i); phoneHow(t, l, A(t, l.t0 - .1, .4) * (1 - A(t, t80 - .2, .3))); tag('+80 €', 600, 1150, A(t, t80 - .1, .3), GREEN, 130); tag('BENVENUTO', 600, 1290, A(t, t80 + .1, .3), '#ffffff', 50, OUT); }
    if (i >= 2 && i <= 4) codeCard(560, 345, .5, 1, t);
    if (i === 5) { codeEnd(t, l, codeCard); tag('SCEGLI DA CHE PARTE STARE', 540, 1150, A(t, wt(l, /scegli/i) - .1, .3), '#ffd23a', 52, OUT); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'whoosh' }, { t: .2, type: 'pop' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /seicento/i, 'snap'); at(0, /pagliaccio/i, 'boing'); at(1, /buddy/i, 'ding'); at(2, /codice/i, 'ding', 1); at(2, /acquisto/i, 'pop'); at(2, /ottanta/i, 'cash');
  for (let k = 0; k < 3; k++) at(3, /meme/i, 'pop', -.3 + k * .15); for (let k = 0; k < 3; k++) at(3, /codice/i, 'pop', -.2 + k * .15); at(3, /cinquanta/i, 'cash'); at(4, /seicentotrenta/i, 'cash'); at(4, /naso/i, 'boing'); at(5, /link/i, 'ding'); at(5, /scegli/i, 'snap');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
