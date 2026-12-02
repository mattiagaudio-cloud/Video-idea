// "Arriva il conto: 80 €" — pizzeria scene: friends vanish to the bathroom, you pay with the Buddy welcome bonus.
import { clamp, lerp, seg, eo, back, hash, TAU, chunks, captions, W, H, CODE, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, person, bubble, tag, coin, confetti, codeCard, bigPhone, wipe, talking, vignette } from './kit.js';
const WAITER = { skin: '#e8b48c', hair: '#2a1d16', style: 'short', top: '#ffffff', top2: '#e6e6ee', pants: '#2a2a33', pants2: '#1f1f28', shoes: '#2a2a33', wear: 'jacket' };
const SEAT = 1330, SEATS = [200, 420, 660, 870];   // F0, TU, F1, F2
let BG; function room() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  g.fillStyle = '#b8553a'; g.fillRect(0, 0, W, 1260); for (let r = 0; r < 40; r++) for (let k = -1; k < 12; k++) { const x = k * 100 + (r % 2) * 50, y = 300 + r * 40; g.fillStyle = ['#c45f42', '#b04f35', '#cc6a4a', '#a8492f'][Math.floor(hash(r * 13 + k) * 4)]; g.fillRect(x + 3, y + 3, 94, 34); }
  const sh = g.createLinearGradient(0, 300, 0, 1260); sh.addColorStop(0, 'rgba(40,10,10,.45)'); sh.addColorStop(.3, 'rgba(40,10,10,0)'); g.fillStyle = sh; g.fillRect(0, 300, W, 960);
  g.fillStyle = '#3b2a22'; g.fillRect(0, 300, W, 30);
  g.fillStyle = '#d9cbb6'; g.beginPath(); g.moveTo(30, 1000); g.lineTo(30, 760); g.quadraticCurveTo(200, 520, 370, 760); g.lineTo(370, 1000); g.fill(); g.fillStyle = '#c4b49c'; g.fillRect(20, 990, 360, 40);
  g.fillStyle = '#2a1a14'; g.beginPath(); g.moveTo(110, 990); g.lineTo(110, 870); g.quadraticCurveTo(200, 770, 290, 870); g.lineTo(290, 990); g.fill();
  g.fillStyle = '#2f3b2c'; g.fillRect(430, 560, 400, 270); g.strokeStyle = '#8a5a3a'; g.lineWidth = 16; g.strokeRect(430, 560, 400, 270); g.fillStyle = '#ffffff'; g.font = "54px 'Lilita One'"; g.textAlign = 'center'; g.fillText('MENU', 630, 620);
  g.font = "30px 'Lilita One'"; g.textAlign = 'left'; [['Margherita', '6'], ['Diavola', '8'], ['Bufala', '9'], ['Bibite', '3']].forEach(([n, p], i) => { g.fillStyle = '#f1efe6'; g.fillText(n, 470, 680 + i * 40); g.textAlign = 'right'; g.fillText(p + ' €', 790, 680 + i * 40); g.textAlign = 'left'; });
  g.fillStyle = '#7a4a2c'; g.fillRect(880, 740, 170, 500); g.fillStyle = '#8f5a36'; g.fillRect(896, 760, 138, 470); g.fillStyle = '#ffd23a'; g.beginPath(); g.arc(1010, 1000, 12, 0, TAU); g.fill(); g.fillStyle = '#ffffff'; g.fillRect(920, 800, 90, 60); g.fillStyle = '#2a2233'; g.font = "44px 'Lilita One'"; g.textAlign = 'center'; g.fillText('WC', 965, 846);
  for (let y = 1260; y < H; y += 60) { g.fillStyle = (y / 60) % 2 ? '#8a5a3a' : '#7c5032'; g.fillRect(0, y, W, 60); g.fillStyle = 'rgba(0,0,0,.12)'; for (let x = (y * 7) % 300; x < W; x += 300) g.fillRect(x, y, 4, 60); }
  return c; }
function fire(t) { for (let i = 0; i < 5; i++) { const x = 160 + i * 20, h = 50 + Math.sin(t * 9 + i * 1.7) * 18 + hash(i) * 20; X.fillStyle = i % 2 ? '#ffb02e' : '#ff6a2a'; X.beginPath(); X.ellipse(x, 985 - h / 2, 16, h / 2, 0, 0, TAU); X.fill(); }
  const g = X.createRadialGradient(200, 950, 10, 200, 950, 260); g.addColorStop(0, `rgba(255,150,60,${.35 + Math.sin(t * 7) * .05})`); g.addColorStop(1, 'rgba(255,150,60,0)'); X.fillStyle = g; X.fillRect(0, 700, 460, 500); }
function lamps(t) { [270, 540, 810].forEach((x, i) => { const a = Math.sin(t * 1.3 + i) * .04; X.save(); X.translate(x, 300); X.rotate(a); X.strokeStyle = '#2a2233'; X.lineWidth = 4; X.beginPath(); X.moveTo(0, 0); X.lineTo(0, 160); X.stroke();
  fillO(() => { X.moveTo(-60, 230); X.lineTo(-24, 160); X.lineTo(24, 160); X.lineTo(60, 230); X.closePath(); }, '#2f6b4f', 5); X.fillStyle = '#fff1b8'; X.beginPath(); X.ellipse(0, 232, 40, 10, 0, 0, TAU); X.fill();
  const g = X.createRadialGradient(0, 240, 10, 0, 420, 320); g.addColorStop(0, 'rgba(255,230,160,.35)'); g.addColorStop(1, 'rgba(255,230,160,0)'); X.fillStyle = g; X.beginPath(); X.moveTo(-40, 235); X.lineTo(40, 235); X.lineTo(220, 780); X.lineTo(-220, 780); X.fill(); X.restore(); }); }
function pizza(x, y, r, left) { X.save(); X.translate(x, y); X.scale(1, .42); fillO(() => X.arc(0, 0, r + 22, 0, TAU), '#ffffff', 5); if (left > 0) { fillO(() => { X.moveTo(0, 0); X.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + TAU * left); X.closePath(); }, '#e9a94a', 5);
  X.fillStyle = '#e0452c'; X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r - 14, -Math.PI / 2, -Math.PI / 2 + TAU * left); X.closePath(); X.fill(); X.fillStyle = '#fff3d6'; for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + TAU * left * hash(i + x), d = (r - 30) * hash(i * 3 + 1); X.beginPath(); X.arc(Math.cos(a) * d, Math.sin(a) * d, 12, 0, TAU); X.fill(); } } X.restore(); }
function table(t, eaten = .8, fresh = 0) { fillO(() => X.roundRect(110, 1130, 860, 60, 14), '#f6f0e6'); X.save(); X.beginPath(); X.rect(110, 1150, 860, 290); X.clip(); for (let y = 1150; y < 1440; y += 36) for (let x = 110; x < 970; x += 36) { if (((x - 110) / 36 + (y - 1150) / 36) % 2 < 1) { X.fillStyle = '#e0453a'; X.fillRect(x, y, 36, 36); } else { X.fillStyle = '#fbf3ea'; X.fillRect(x, y, 36, 36); } } X.restore();
  X.strokeStyle = OUT; X.lineWidth = 6; X.strokeRect(110, 1150, 860, 290); X.fillStyle = 'rgba(0,0,0,.18)'; X.fillRect(110, 1150, 860, 22);
  SEATS.forEach((x, i) => { pizza(x, 1150, 70, fresh > 0 ? eo(clamp(fresh)) : (i === 1 ? .15 : .1 + hash(i) * .1)); }); for (const gx of [310, 540, 765]) { fillO(() => X.roundRect(gx - 20, 1060, 40, 80, 8), 'rgba(255,200,80,.9)', 5); X.fillStyle = '#fff'; X.fillRect(gx - 16, 1064, 32, 14); } }
function receipt(x, y, s, a) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(-.06); X.fillStyle = '#fffdf6'; X.beginPath(); X.moveTo(-170, -230); X.lineTo(170, -230); for (let i = 0; i <= 10; i++) X.lineTo(170 - i * 34, 230 + (i % 2 ? 14 : 0)); X.closePath(); X.fill(); X.strokeStyle = OUT; X.lineWidth = 6; X.stroke();
  txt('CONTO', 0, -180, 50, OUT); X.font = "28px 'Lilita One'"; X.fillStyle = '#7d7388'; X.textAlign = 'left'; ['4 × Pizza', '4 × Bibita', 'Coperto'].forEach((r, i) => X.fillText(r, -130, -110 + i * 46)); X.textAlign = 'right'; ['32,00', '12,00', '36,00'].forEach((r, i) => X.fillText(r, 130, -110 + i * 46));
  X.strokeStyle = '#c9c0d4'; X.setLineDash([10, 8]); X.beginPath(); X.moveTo(-140, 60); X.lineTo(140, 60); X.stroke(); X.setLineDash([]); txt('TOTALE', -60, 130, 44, OUT); txt('80 €', 90, 130, 60, RED); X.restore(); }
const seated = (x, pal, t, o = {}) => person({ x, y: SEAT, s: .82, dir: o.dir ?? (x < 540 ? 1 : -1), pal, smile: .8, ...o }, t);

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const leave = (k) => { const a = wt(L[1], /improvviso/i) + k * .45; return [a, a + 1.6]; };   // friend k walks to the WC
  const back_ = (k) => { const a = L[5].t0 - .2 + k * .35; return [a, a + 1.5]; };
  function friend(k, t) { const x0 = SEATS[[0, 2, 3][k]], pal = FR[k], [l0, l1] = leave(k), [b0, b1] = back_(k); let x = x0, walk, dir, alpha = 1;
    if (t >= l0 && t < b0) { const u = eo(seg(t, l0, l1)); x = lerp(x0, 965, u); walk = u > 0 && u < 1 ? x / 26 : undefined; dir = 1; alpha = 1 - seg(t, l1 - .3, l1); }
    if (t >= b0) { const u = eo(seg(t, b0, b1)); x = lerp(965, x0, u); walk = u < 1 ? x / 26 : undefined; dir = u < 1 ? -1 : undefined; alpha = seg(t, b0, b0 + .3); }
    if (alpha <= 0) return; const t6 = wt(L[6], /cinquanta/i) + k * .25; X.save(); X.globalAlpha = alpha;
    seated(x, pal, t, { walk, dir, mood: t < l0 && t > L[0].t0 + 2.2 ? 'wide' : (t > t6 ? 'happy' : 'ok'), hold: t > L[5].t0 + 1.5 && t < L[8].t0 ? 'phone' : null, hF: t > L[5].t0 + 1.5 && t < L[8].t0 ? [70, -330] : undefined }); X.restore(); }
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.fillStyle = '#7c5032'; X.fillRect(0, 0, W, H); X.save(); X.translate(540, 1150); X.scale(1.12, 1.12); X.translate(-540, -1150); if (!BG) BG = room(); X.drawImage(BG, 0, 0); fire(t);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const wcOpen = [0, 1, 2].some(k => { const [a, b] = leave(k), [c] = back_(k); return (t > b - .5 && t < b + .2) || (t > c - .2 && t < c + .3); }); if (wcOpen) { X.fillStyle = '#1a1414'; X.fillRect(896, 760, 138, 470); }
    for (let k = 0; k < 3; k++) friend(k, t);
    const pay = wt(L[2], /pago/i), t4 = wt(L[4], /ottanta/i);
    seated(SEATS[1], TU, t, { dir: 1, mood: i === 0 && t > L[0].t0 + 2.4 ? 'wide' : (i >= 2 ? 'happy' : 'ok'), smile: 1, talk: 0, hold: (i >= 2 && i <= 3) || i === 5 || i === 6 ? 'phone' : null, hF: (i >= 2 && i <= 3) || i === 5 || i === 6 ? [70, -330] : undefined, lookCam: i === 1 || i >= 7 });
    // waiter brings the bill (line 0) and a new pizza (line 7)
    const w0 = eo(A(t, L[0].t0 - .3, 1.4)), wOut = eo(A(t, L[2].t1, 1.2)), w7 = eo(A(t, L[7].t0 - .4, 1.2)); const wx = i < 7 ? lerp(-160, 60, w0) - wOut * 260 : lerp(-160, 60, w7);
    if (wx > -150) person({ x: wx, y: 1560, s: 1, dir: 1, pal: WAITER, walk: (w0 > 0 && w0 < 1) || (w7 > 0 && w7 < 1) || (wOut > 0 && wOut < 1) ? wx / 30 : undefined, hF: [90, -330], smile: 1 }, t);
    table(t, .8, i >= 7 ? A(t, wt(L[7], /pizza/i), .5) : 0);
    lamps(t); X.restore();
    if (i === 0) { const tc = wt(l, /conto/i); receipt(540, 760, 1, A(t, tc - .1, .35)); if (t > wt(l, /ottanta/i)) tag('80 €', 760, 590, A(t, wt(l, /ottanta/i), .25), RED, 90); }
    if (i === 1) { const sweat = t % .8; X.fillStyle = '#7fd0ff'; X.beginPath(); X.ellipse(470, 900 + sweat * 50, 8, 13, 0, 0, TAU); X.fill(); bubble('BAGNO!', 760, 650, A(t, wt(l, /bagno/i) - .2, .3), 700, 820, 64); }
    if (i === 2) { bubble('PAGO IO', 420, 660, A(t, pay - .2, .3), 430, 820, 70); }
    if (i === 3) { const tc = wt(l, /codice/i), ta = wt(l, /acquisto/i), td = wt(l, /dieci/i); bigPhone(A(t, l.t0 - .1, .4), () => { txt('Codice amico', -60, -190, 36, '#8a7f9c'); fillO(() => X.roundRect(-180, -160, 360, 76, 16), '#fff', 4); X.font = "700 30px 'JB Mono'"; X.fillStyle = OUT; X.textAlign = 'center'; X.fillText(CODE.slice(0, Math.floor(clamp((t - tc) * 5) * CODE.length)), -12, -120);
        if (t > tc + 1) { fillO(() => X.arc(150, -122, 22, 0, TAU), GREEN, 0); txt('✓', 150, -120, 30, '#fff'); }
        if (t > ta - .2) { const k = back(A(t, ta - .2, .3), 2); X.save(); X.translate(0, 60); X.scale(k, k); X.rotate(-.08); fillO(() => X.roundRect(-150, -90, 300, 180, 20), '#4a6cf7', 5); rr(-112, -40, 56, 42, 8, '#ffd23a'); X.restore(); }
        if (t > td - .2) { const k = back(A(t, td - .2, .3), 2); X.save(); X.translate(0, 260); X.scale(k, k); fillO(() => X.roundRect(-180, -50, 360, 100, 20), '#e9fbef', 4); txt('Acquisto ≥ 10 €', -20, 4, 40, OUT); fillO(() => X.arc(140, 0, 24, 0, TAU), GREEN, 0); txt('✓', 140, 3, 32, '#fff'); X.restore(); } }); }
    if (i === 4) { bigPhone(1 - A(t, l.t1 - .1, .3), () => { txt('Bonus di benvenuto', 0, -150, 40, '#8a7f9c'); const k = back(A(t, t4 - .1, .35), 2.4); X.save(); X.scale(k, k); txt('+80,00 €', 0, 0, 96, GREEN); X.restore(); if (t > t4) for (let j = 0; j < 7; j++) { const u = ((t - t4) * .8 + j / 7) % 1; coin(-150 + j * 50, 140 + u * 220, 22, t * 8 + j); } }); confetti(t, t4); }
    if (i === 5) { const tp = wt(l, /passato/i); for (let k = 0; k < 3; k++) { const x1 = SEATS[[0, 2, 3][k]], u = seg(t, tp + k * .3, tp + k * .3 + .7); if (u > 0 && u < 1) { X.save(); X.translate(lerp(470, x1, u), lerp(860, 860, u) - Math.sin(u * Math.PI) * 180); X.rotate(-.3); fillO(() => { X.moveTo(-30, 0); X.lineTo(30, -16); X.lineTo(-8, 18); X.closePath(); }, '#ffffff', 4); X.restore(); } } }
    if (i === 6) { const tc = wt(l, /cinquanta/i); [0, 2, 3].forEach((s, k) => { const x = SEATS[s], c = tc + k * .25; tag('+50 €', x, 720, A(t, c, .25), GREEN, 50); const v = seg(t, c, c + .6); if (v > 0 && v < 1) coin(lerp(x, 420, v), lerp(760, 880, v) - Math.sin(v * Math.PI) * 120, 24, t * 9); }); }
    if (i === 7) { bubble('OFFRO IO', 420, 660, A(t, wt(l, /offro/i) - .2, .3), 430, 820, 64); confetti(t, wt(l, /offro/i), 30); }
    if (i === 8) { X.fillStyle = 'rgba(30,20,40,.35)'; X.fillRect(0, 0, W, H); codeCard(540, 760, 1, A(t, l.t0, .35), t, l.t0 + .1); tag('LINK IN BIO ↑', 540, 1000, A(t, wt(l, /link/i) - .1, .3), GREEN, 84); }
    if (i >= 5 && i <= 7) codeCard(560, 345, .5, 1, t);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'pop' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /conto/i, 'pop'); at(0, /ottanta/i, 'boing'); for (let k = 0; k < 3; k++) EV.push({ t: wt(L[1], /improvviso/i) + k * .45 + 1.4, type: 'snap' }); at(2, /pago/i, 'ding'); at(3, /codice/i, 'ding', 1); at(3, /acquisto/i, 'pop'); at(3, /dieci/i, 'ding');
  at(4, /ottanta/i, 'cash'); for (let k = 0; k < 3; k++) at(5, /passato/i, 'pop', k * .3 + .6); for (let k = 0; k < 3; k++) at(6, /cinquanta/i, 'coin', k * .25); at(7, /pizza/i, 'pop'); at(7, /offro/i, 'cash'); at(8, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
