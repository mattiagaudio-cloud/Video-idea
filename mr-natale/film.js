// "Lista regali lunghissima, portafoglio vuoto" — Christmas market at night: snow, lights, stalls; the Secret Santa gift is the code.
import { clamp, lerp, seg, eo, back, hash, TAU, chunks, captions, W, H, CODE, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, NPC, person, bubble, tag, coin, confetti, codeCard, bigPhone, talking, vignette } from './kit.js';
const FEET = 1400;
let BG; function market() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 1100); sky.addColorStop(0, '#141a3d'); sky.addColorStop(1, '#3a3f78'); g.fillStyle = sky; g.fillRect(0, 0, W, 1300);
  g.fillStyle = '#fff'; for (let i = 0; i < 80; i++) { g.globalAlpha = .3 + hash(i) * .6; g.fillRect(hash(i + 1) * W, 300 + hash(i + 2) * 400, 3, 3); } g.globalAlpha = 1;
  g.fillStyle = '#262b5a'; for (let i = 0; i < 10; i++) { const x = i * 115 - 30, h = 180 + hash(i + 9) * 220; g.fillRect(x, 900 - h, 100, h + 300); g.fillStyle = '#ffd77a'; for (let r = 0; r < h / 50; r++) for (let q = 0; q < 3; q++) if (hash(i * 50 + r * 3 + q) > .55) g.fillRect(x + 14 + q * 28, 900 - h + 20 + r * 50, 16, 24); g.fillStyle = '#262b5a'; }
  g.fillStyle = '#dfe6f5'; g.fillRect(0, 1230, W, 700); g.fillStyle = '#c9d2e8'; for (let y = 1240; y < H; y += 46) for (let x = (y / 46 % 2) * 40; x < W; x += 80) { g.beginPath(); g.ellipse(x, y, 34, 14, 0, 0, TAU); g.fill(); }
  return c; }
function stall(x0, x1, label, col, t) { const y0 = 860, y1 = 1240; fillO(() => X.rect(x0, y0, x1 - x0, y1 - y0), '#8a5a36'); X.fillStyle = '#7a4c2c'; for (let x = x0 + 30; x < x1; x += 40) X.fillRect(x, y0, 5, y1 - y0);
  fillO(() => X.rect(x0 + 20, y0 + 40, x1 - x0 - 40, 180), '#2a1a14'); const prod = ['#ff6b4a', '#ffd23a', '#4cc3ff', '#8ad86b', '#ff8fb1', '#ffffff'];
  for (let k = 0; k < 8; k++) { const px = x0 + 40 + k * (x1 - x0 - 80) / 8; X.fillStyle = prod[Math.floor(hash(k + x0) * 6)]; X.beginPath(); X.roundRect(px, y0 + 150, (x1 - x0 - 80) / 8 - 8, 60, 6); X.fill(); X.fillStyle = prod[Math.floor(hash(k * 3 + x0) * 6)]; X.beginPath(); X.arc(px + 14, y0 + 100, 16, 0, TAU); X.fill(); }
  fillO(() => X.rect(x0 - 10, y0 + 210, x1 - x0 + 20, 36), '#a8754f');
  fillO(() => { X.moveTo(x0 - 50, y0 + 10); X.lineTo((x0 + x1) / 2, y0 - 130); X.lineTo(x1 + 50, y0 + 10); X.closePath(); }, col); fillO(() => { X.moveTo(x0 - 56, y0 + 14); X.lineTo((x0 + x1) / 2, y0 - 132); X.lineTo(x1 + 56, y0 + 14); X.lineTo(x1 + 40, y0 - 6); X.lineTo((x0 + x1) / 2, y0 - 112); X.lineTo(x0 - 40, y0 - 6); X.closePath(); }, '#ffffff', 4);
  fillO(() => X.roundRect((x0 + x1) / 2 - 110, y0 - 62, 220, 56, 12), '#fff4dc', 4); txt(label, (x0 + x1) / 2, y0 - 32, 38, OUT);
  for (let k = 0; k < 7; k++) { const bx = x0 + k * (x1 - x0) / 6, on = (Math.floor(t * 3) + k) % 3; X.fillStyle = ['#ffd23a', '#ff5d8f', '#7fe0ff'][on]; X.beginPath(); X.arc(bx, y0 + 30, 9, 0, TAU); X.fill(); } }
function tree(t) { const x = 540; rr(x - 26, 1120, 52, 120, 6, '#6b4226'); [[1140, 300], [1000, 250], [870, 200], [750, 150]].forEach(([y, w], k) => fillO(() => { X.moveTo(x - w, y); X.lineTo(x, y - 210); X.lineTo(x + w, y); X.closePath(); }, k % 2 ? '#2f9a5a' : '#2b8a50'));
  for (let i = 0; i < 22; i++) { const r = hash(i * 7), y = 640 + r * 480, w = (y - 560) * .5, bx = x + (hash(i * 3 + 1) - .5) * 1.6 * w; const on = Math.sin(t * 4 + i) > 0; X.fillStyle = on ? ['#ffd23a', '#ff5d8f', '#7fe0ff', '#ffffff'][i % 4] : 'rgba(255,255,255,.35)'; X.beginPath(); X.arc(bx, y, 10, 0, TAU); X.fill(); }
  X.save(); X.translate(x, 530); X.rotate(Math.sin(t * 2) * .06); X.fillStyle = '#ffd23a'; X.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 22 : 52, a = -Math.PI / 2 + k * Math.PI / 5; X.lineTo(Math.cos(a) * r, Math.sin(a) * r); } X.closePath(); X.fill(); X.strokeStyle = OUT; X.lineWidth = 5; X.stroke(); X.restore(); }
function garland(t) { X.strokeStyle = '#1b1f3f'; X.lineWidth = 4; for (const [y0, sag] of [[620, 90]]) { X.beginPath(); X.moveTo(-20, y0); X.quadraticCurveTo(540, y0 + sag * 2, 1100, y0); X.stroke(); for (let k = 0; k < 18; k++) { const u = k / 17, x = lerp(-20, 1100, u), y = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * (y0 + sag * 2) + u * u * y0, on = (Math.floor(t * 2.5) + k) % 2; X.fillStyle = on ? ['#ffd23a', '#ff5d8f', '#7fe0ff', '#8ad86b'][k % 4] : '#555a80'; X.beginPath(); X.ellipse(x, y + 14, 9, 14, 0, 0, TAU); X.fill(); } } }
function snow(t, n = 90) { X.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < n; i++) { const sp = 60 + hash(i) * 90, x = (hash(i + 3) * W + Math.sin(t + i) * 30), y = (hash(i + 5) * H + t * sp) % H, r = 2 + hash(i + 7) * 4; X.beginPath(); X.arc(x, y, r, 0, TAU); X.fill(); } }
function gift(x, y, s, col, rib, a, label) { if (a <= 0) return; const k = back(clamp(a), 2.4); X.save(); X.translate(x, y); X.scale(s * k, s * k); fillO(() => X.roundRect(-70, -120, 140, 120, 10), col); fillO(() => X.roundRect(-80, -150, 160, 40, 10), col); X.fillStyle = rib; X.fillRect(-12, -150, 24, 150);
  X.strokeStyle = rib; X.lineWidth = 12; X.beginPath(); X.ellipse(-26, -166, 26, 16, -.4, 0, TAU); X.ellipse(26, -166, 26, 16, .4, 0, TAU); X.stroke(); X.restore(); if (label) tag(label, x, y - 200 * s, a, '#ffffff', 34, OUT); }
function walkersN(t) { [[55, 0, 0], [-45, 700, 1]].forEach(([v, off, k]) => { const span = 1500, x = ((t * v + off) % span + span) % span - 210; person({ x, y: 1290, s: .5, dir: Math.sign(v), walk: t * 7 + k, pal: NPC[k], hold: 'bag' }, t); }); }
const GIFTS = [['MAMMA', '#ff5d8f', '#ffd23a', 180, 1150], ['PAPÀ', '#4cc3ff', '#ffffff', 340, 1000], ['FRATELLO', '#8ad86b', '#ff5d8f', 740, 1000], ['SECRET SANTA', '#ffd23a', '#e94f5c', 900, 1150]];

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; if (!BG) BG = market(); X.drawImage(BG, 0, 0);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    tree(t); stall(20, 300, 'DOLCI', '#e94f5c', t); stall(780, 1060, 'REGALI', '#2f9a5a', t); garland(t); walkersN(t);
    const t5 = wt(L[5], /ottanta/i), happy = i >= 5, giftsOn = i >= 1 && i <= 2;
    const tuX = i === 6 || i === 7 ? 380 : 540;
    // the list unrolls to the ground on line 0
    if (i === 0) { const u = eo(A(t, wt(l, /lista/i) - .2, 1.4)); if (u > 0) { const hx = tuX + 80, hy = FEET - 330; fillO(() => { X.moveTo(hx - 30, hy); X.lineTo(hx + 30, hy); X.lineTo(hx + 30, lerp(hy, FEET - 10, u)); X.lineTo(hx + 30 + 400 * Math.max(0, u - .5) * 2, FEET - 10); X.lineTo(hx + 30 + 400 * Math.max(0, u - .5) * 2, FEET + 10); X.lineTo(hx - 30, FEET + 10); X.closePath(); }, '#fffdf3', 4);
        X.strokeStyle = '#c9c0d4'; X.lineWidth = 3; for (let y = hy + 20; y < lerp(hy, FEET - 10, u); y += 24) { X.beginPath(); X.moveTo(hx - 20, y); X.lineTo(hx + 20, y); X.stroke(); } } }
    const sad = (i === 0 && t > wt(l, /portafoglio/i)) || i === 2;
    person({ x: tuX, y: FEET, s: 1, dir: 1, pal: TU, mood: happy ? 'happy' : sad ? 'sus' : 'ok', smile: sad ? -.5 : 1, hold: i >= 3 && i <= 5 ? 'phone' : null, hF: i === 0 ? [80, -330] : i >= 3 && i <= 5 ? [70, -330] : i === 6 ? [130, -280] : undefined, hB: i === 7 ? [-60, -420] : undefined, jump: i === 5 && t > t5 ? Math.abs(Math.sin((t - t5) * 8)) * 24 : 0, lookCam: i >= 7 }, t);
    if (i === 0) { const tp = wt(l, /portafoglio/i); if (t > tp - .2) { const k = back(A(t, tp - .2, .3), 2.2); X.save(); X.translate(330, 1000); X.scale(k, k); fillO(() => X.roundRect(-90, -60, 180, 120, 16), '#8a5a3c'); fillO(() => X.roundRect(-80, -100, 160, 50, 12), '#a8754f'); X.restore();
        if (t > tp + .2) { const u = t - tp - .2; X.save(); X.translate(330 + Math.sin(u * 3) * 90, 900 - u * 150); const f = Math.sin(t * 30) * .6; X.fillStyle = '#c8c0d8'; for (const sd of [-1, 1]) { X.save(); X.scale(sd, 1); X.rotate(f); X.beginPath(); X.ellipse(24, -8, 28, 16, -.4, 0, TAU); X.fill(); X.restore(); } X.fillStyle = OUT; X.beginPath(); X.ellipse(0, 0, 7, 16, 0, 0, TAU); X.fill(); X.restore(); } } }
    if (giftsOn || i === 2) GIFTS.forEach(([lab, c, r, x, y], k) => { const ts = i === 1 ? wt(L[1], [/mamma/i, /pap/i, /fratello/i, /secret/i][k]) - .1 : -9; gift(x + (i === 2 ? Math.sin(t * 30 + k) * 3 : 0), y, .8, c, r, A(t, ts, .3), lab);
      if (i === 2) tag(['35 €', '50 €', '40 €', '20 €'][k], x, y + 50, A(t, l.t0 + .2 + k * .12, .25), RED, 40); });
    if (i === 2) tag('BUDGET: 20 €', 540, 640, A(t, wt(l, /venti/i) - .1, .3), OUT, 76, '#ffd23a');
    if (i === 3) { const nb = eo(A(t, wt(l, /manda/i) - .2, .4)); X.save(); X.translate(540, lerp(300, 640, nb)); X.globalAlpha = clamp(nb * 2); fillO(() => X.roundRect(-430, -80, 860, 160, 36), '#ffffff', 6); fillO(() => X.arc(-340, 0, 48, 0, TAU), '#ff6f91', 5); txt('M', -340, 4, 56, '#fff'); X.textAlign = 'left'; X.font = "40px 'Lilita One'"; X.fillStyle = '#8a7f9c'; X.fillText('Marco · adesso', -270, -30); X.font = "50px 'Lilita One'"; X.fillStyle = OUT; X.fillText('Usa il mio codice Buddy!', -270, 28); X.restore(); }
    if (i === 4) { const tc = wt(l, /inserisco/i), ta = wt(l, /acquisto/i), td = wt(l, /dieci/i); bigPhone(A(t, l.t0 - .1, .4), () => { txt('Codice amico', -60, -190, 36, '#8a7f9c'); fillO(() => X.roundRect(-180, -160, 360, 76, 16), '#fff', 4); X.font = "700 30px 'JB Mono'"; X.fillStyle = OUT; X.textAlign = 'center'; X.fillText(CODE.slice(0, Math.floor(clamp((t - tc + .3) * 5) * CODE.length)), -12, -120);
        if (t > tc + .9) { fillO(() => X.arc(150, -122, 22, 0, TAU), GREEN, 0); txt('✓', 150, -120, 30, '#fff'); }
        if (t > ta - .2) { const k = back(A(t, ta - .2, .3), 2); X.save(); X.translate(0, 60); X.scale(k, k); X.rotate(-.08); fillO(() => X.roundRect(-150, -90, 300, 180, 20), '#4a6cf7', 5); rr(-112, -40, 56, 42, 8, '#ffd23a'); X.restore(); }
        if (t > td - .2) { const k = back(A(t, td - .2, .3), 2); X.save(); X.translate(0, 260); X.scale(k, k); fillO(() => X.roundRect(-180, -50, 360, 100, 20), '#e9fbef', 4); txt('Acquisto ≥ 10 €', -20, 4, 40, OUT); fillO(() => X.arc(140, 0, 24, 0, TAU), GREEN, 0); txt('✓', 140, 3, 32, '#fff'); X.restore(); } }); }
    if (i === 5) { bigPhone(1 - A(t, l.t1 + .1, .3), () => { txt('Bonus di benvenuto', 0, -150, 40, '#8a7f9c'); const k = back(A(t, t5 - .1, .35), 2.4); X.save(); X.scale(k, k); txt('+80,00 €', 0, 0, 96, GREEN); X.restore(); if (t > t5) for (let j = 0; j < 7; j++) { const u = ((t - t5) * .8 + j / 7) % 1; coin(-150 + j * 50, 140 + u * 220, 22, t * 8 + j); } }); confetti(t, t5); }
    if (i === 6 || i === 7) { const l6 = L[6], tg = wt(l6, /codice/i), ta = wt(l6, /lui/i), tm = wt(l6, /me/i, 0); const open = A(t, tg - .1, .4);
      person({ x: 760, y: FEET, s: .95, dir: -1, pal: FR[1], mood: t > ta ? 'happy' : 'ok', smile: 1, hF: [110, -290] }, t);
      if (i === 6) { const gx = lerp(560, 590, open); gift(gx, FEET - 250, .7, '#e94f5c', '#ffd23a', 1); if (open > 0) { X.save(); X.translate(gx, FEET - 380 - 100 * eo(open)); X.scale(.32 * eo(open), .32 * eo(open)); codeCard(0, 0, 1, 1, t); X.restore(); } }
      tag('+80 € a lui', 760, 760, A(t, ta - .1, .3), GREEN, 52); tag('+50 € a me', 380, 760, A(t, tm - .1, .3), GREEN, 52);
      if (i === 7) { [[180, '#ff5d8f'], [260, '#4cc3ff'], [960, '#8ad86b']].forEach(([x, c], k) => gift(x, FEET + 30, .6, c, '#ffffff', A(t, l.t0 + k * .2, .3))); confetti(t, wt(l, /regalo/i), 30); } }
    if (i === 8) { X.fillStyle = 'rgba(10,10,40,.35)'; X.fillRect(0, 0, W, H); codeCard(540, 760, 1, A(t, l.t0, .35), t, l.t0 + .1); tag('LINK IN BIO ↑', 540, 1000, A(t, wt(l, /link/i) - .1, .3), GREEN, 84); }
    if (i >= 6 && i <= 7) codeCard(560, 345, .5, 1, t);
    snow(t); vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'pop' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /lista/i, 'whoosh'); at(0, /portafoglio/i, 'boing'); [/mamma/i, /pap/i, /fratello/i, /secret/i].forEach(re => at(1, re, 'pop')); at(2, /venti/i, 'boing'); at(3, /manda/i, 'ding');
  at(4, /inserisco/i, 'ding', .9); at(4, /acquisto/i, 'pop'); at(4, /dieci/i, 'ding'); at(5, /ottanta/i, 'cash'); at(6, /codice/i, 'pop'); at(6, /lui/i, 'cash'); at(6, /me/i, 'coin'); at(7, /regalo/i, 'ding'); at(8, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
