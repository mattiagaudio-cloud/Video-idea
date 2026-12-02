// "3 bonus da sfruttare entro fine anno" — December street at night (bookshop + cinema): Carta cultura, Carta merito, Buddy.
import { clamp, lerp, seg, eo, back, hash, TAU, chunks, captions, W, H, CODE, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, NPC, person, bubble, tag, coin, confetti, codeCard, bigPhone, vignette } from './kit.js';
const FEET = 1400;
let BG; function street() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 700); sky.addColorStop(0, '#141a3d'); sky.addColorStop(1, '#2f3570'); g.fillStyle = sky; g.fillRect(0, 0, W, 700);
  g.fillStyle = '#5b3f5f'; g.fillRect(0, 420, 540, 840); g.fillStyle = '#3f4a6e'; g.fillRect(540, 380, 540, 880);
  g.fillStyle = '#ffd77a'; for (let r = 0; r < 2; r++) for (let q = 0; q < 4; q++) { g.fillRect(40 + q * 125, 460 + r * 110, 70, 80); g.fillRect(580 + q * 125, 430 + r * 110, 70, 80); }
  g.fillStyle = '#2a1a2e'; g.fillRect(30, 760, 480, 470); g.fillStyle = '#ffe9b8'; g.fillRect(50, 830, 440, 380); const prod = ['#e94f5c', '#4cc3ff', '#8ad86b', '#ffd23a', '#9b7cf0', '#ff8fb1'];
  for (let r = 0; r < 3; r++) { g.fillStyle = '#a8754f'; g.fillRect(50, 940 + r * 110, 440, 12); for (let k = 0; k < 20; k++) { g.fillStyle = prod[Math.floor(hash(r * 20 + k) * 6)]; const h = 50 + hash(k * 3 + r) * 40; g.fillRect(58 + k * 21.5, 940 + r * 110 - h, 17, h); } }
  g.fillStyle = '#1f6f50'; g.fillRect(20, 770, 500, 60); g.fillStyle = '#fff'; g.font = "50px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LIBRERIA', 270, 802);
  g.fillStyle = '#22253d'; g.fillRect(570, 760, 490, 470); g.fillStyle = '#e94f5c'; g.fillRect(560, 740, 510, 130); g.fillStyle = '#fff'; g.font = "70px 'Lilita One'"; g.fillText('CINEMA', 815, 806);
  g.fillStyle = '#2b2440'; g.fillRect(620, 900, 180, 260); g.fillStyle = '#ffd23a'; g.fillRect(636, 916, 148, 228); g.fillStyle = '#2b2440'; g.font = "34px 'Lilita One'"; g.fillText('PRIMA', 710, 990); g.fillText('VISIONE', 710, 1030);
  g.fillStyle = 'rgba(170,220,240,.35)'; g.fillRect(840, 900, 200, 330);
  g.fillStyle = '#c9ccd4'; g.fillRect(0, 1230, W, 230); g.fillStyle = '#eef3fb'; g.fillRect(0, 1230, W, 18); g.fillStyle = '#9aa0ad'; g.fillRect(0, 1460, W, 26); g.fillStyle = '#3a3f4c'; g.fillRect(0, 1486, W, 440);
  return c; }
function marquee(t) { for (let k = 0; k < 18; k++) { const on = (Math.floor(t * 6) + k) % 3 === 0; X.fillStyle = on ? '#fff6c2' : '#ffb02e'; X.beginPath(); X.arc(570 + k * 29, 750, 7, 0, TAU); X.arc(570 + k * 29, 866, 7, 0, TAU); X.fill(); } }
function garland(t) { X.strokeStyle = '#1b1f3f'; X.lineWidth = 4; const y0 = 640, sag = 70; X.beginPath(); X.moveTo(-20, y0); X.quadraticCurveTo(540, y0 + sag * 2, 1100, y0); X.stroke(); for (let k = 0; k < 18; k++) { const u = k / 17, x = lerp(-20, 1100, u), y = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * (y0 + sag * 2) + u * u * y0, on = (Math.floor(t * 2.5) + k) % 2; X.fillStyle = on ? ['#ffd23a', '#ff5d8f', '#7fe0ff', '#8ad86b'][k % 4] : '#555a80'; X.beginPath(); X.ellipse(x, y + 14, 9, 14, 0, 0, TAU); X.fill(); } }
function snow(t, n = 70) { X.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < n; i++) { const sp = 60 + hash(i) * 90, x = hash(i + 3) * W + Math.sin(t + i) * 30, y = (hash(i + 5) * H + t * sp) % H; X.beginPath(); X.arc(x, y, 2 + hash(i + 7) * 4, 0, TAU); X.fill(); } }
function walkers(t) { [[55, 0, 0], [-45, 700, 1], [60, 1100, 2]].forEach(([v, off, k]) => { const span = 1500, x = ((t * v + off) % span + span) % span - 210; person({ x, y: 1300, s: .5, dir: Math.sign(v), walk: t * 7 + k, pal: NPC[k], hold: k === 1 ? 'bag' : null }, t); }); }
function calendar(x, y, s, a, t, red = 0) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(Math.sin(t * 3) * .03); fillO(() => X.roundRect(-150, -170, 300, 340, 26), '#ffffff'); X.save(); X.beginPath(); X.roundRect(-150, -170, 300, 340, 26); X.clip(); X.fillStyle = red > 0 ? '#c0303a' : RED; X.fillRect(-150, -170, 300, 100); X.restore();
  txt('DICEMBRE', 0, -118, 44, '#fff'); txt('31', 0, 40, 170, OUT); for (const sx of [-80, 80]) fillO(() => X.roundRect(sx - 12, -196, 24, 56, 10), '#9aa0ad', 4); X.restore(); }
function bonusCard(x, y, s, a, title, col, col2, flip = 1, burn = 0) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(s * k * Math.max(.05, flip), s * k); X.rotate(-.05); X.globalAlpha = 1 - burn;
  X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.roundRect(-262, -152, 540, 330, 30); X.fill(); fillO(() => X.roundRect(-270, -165, 540, 330, 30), col, 7); X.save(); X.beginPath(); X.roundRect(-270, -165, 540, 330, 30); X.clip(); X.fillStyle = col2; X.beginPath(); X.arc(200, -110, 160, 0, TAU); X.fill(); X.restore(); X.strokeStyle = OUT; X.lineWidth = 7; X.beginPath(); X.roundRect(-270, -165, 540, 330, 30); X.stroke();
  if (flip > .5) { X.textAlign = 'left'; X.font = "40px 'Lilita One'"; X.fillStyle = '#fff'; title.forEach((s, i) => X.fillText(s, -230, -95 + i * 46)); txt('500 €', 110, 90, 120, '#fff'); rr(-230, 60, 80, 60, 10, '#ffd23a'); }
  else { txt('?', 0, 10, 180, '#fff'); }
  X.restore(); if (burn > 0) { for (let i = 0; i < 24; i++) { const u = burn, px = x + (hash(i) - .5) * 520 * s, py = y + (hash(i + 4) - .5) * 300 * s - u * 300 * hash(i + 9); X.fillStyle = `rgba(80,70,90,${(1 - u) * .9})`; X.beginPath(); X.arc(px, py, 10 * (1 - u) + 3, 0, TAU); X.fill(); } } }
function icon(kind, x, y, a) { if (a <= 0) return; const k = back(clamp(a), 2.6); X.save(); X.translate(x, y); X.scale(k, k); fillO(() => X.arc(0, 0, 80, 0, TAU), '#ffffff', 6);
  if (kind === 0) { fillO(() => X.roundRect(-44, -50, 40, 100, 6), '#4a6cf7', 4); fillO(() => X.roundRect(4, -50, 40, 100, 6), '#e94f5c', 4); }
  if (kind === 1) { X.rotate(-.2); fillO(() => X.roundRect(-58, -30, 116, 60, 8), '#ffd23a', 4); X.setLineDash([6, 6]); X.strokeStyle = OUT; X.lineWidth = 3; X.beginPath(); X.moveTo(20, -26); X.lineTo(20, 26); X.stroke(); X.setLineDash([]); txt('♪', -18, 2, 40, OUT); }
  if (kind === 2) { fillO(() => { X.moveTo(-40, -20); X.lineTo(40, -20); X.lineTo(30, 54); X.lineTo(-30, 54); X.closePath(); }, '#e94f5c', 4); X.fillStyle = '#fff6d6'; for (let i = 0; i < 5; i++) { X.beginPath(); X.arc(-30 + i * 15, -26 - (i % 2) * 10, 14, 0, TAU); X.fill(); } }
  if (kind === 3) { txt('Hello!', 0, 4, 40, '#4a6cf7'); }
  X.restore(); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L0 = TL.lines, L = [L0[0], ...L0], CH = chunks(L0);   // old two-line intro merged into one hook line
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; if (!BG) BG = street(); X.drawImage(BG, 0, 0); marquee(t); garland(t); walkers(t);
    let i = 1; for (let k = 1; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const t7 = wt(L[7], /ottanta/i), worried = i === 0 || i === 5;
    const tuX = i <= 5 ? 300 : 540; person({ x: tuX, y: FEET, s: 1, dir: 1, pal: TU, mood: i >= 7 ? 'happy' : worried ? 'wide' : 'ok', smile: 1, hold: i === 6 ? 'phone' : null, hF: i === 6 ? [70, -330] : i === 1 || i === 4 ? [110, -420] : undefined, jump: i === 7 && t > t7 ? Math.abs(Math.sin((t - t7) * 8)) * 24 : 0, lookCam: i === 0 || i === 8 }, t);
    if (i === 0) { const t31 = wt(l, /trentuno/i); calendar(760, 720, 1, A(t, -.2, .35), t); tag('NATO NEL 2007?', 760, 1020, A(t, wt(l, /nato/i) - .1, .3), '#ffd23a', 56, OUT); if (t > t31 - .1 && t < t31 + .25) { X.fillStyle = 'rgba(238,75,85,.15)'; X.fillRect(0, 0, W, H); } }
    if (i === 1) { [0, 1, 2].forEach(k => { const x = 300 + k * 240, a = back(clamp(A(t, k * .18, .3)), 2.6); if (a <= 0) return; X.save(); X.translate(x, 690); X.scale(a, a); X.rotate(Math.sin(t * 3 + k) * .04); fillO(() => X.roundRect(-95, -130, 190, 250, 24), ['#9b7cf0', '#ffb534', '#22b462'][k], 6); txt(String(k + 1), 0, 0, 130, '#fff'); X.restore(); }); calendar(820, 1040, .6, A(t, wt(L[1], /fine/i) - .2, .35), t); }
    if (i === 2) { const ti = wt(l, /isee/i); bonusCard(560, 700, 1, A(t, l.t0 - .1, .4), ['CARTA DELLA', 'CULTURA', 'GIOVANI'], '#7c5fd4', '#9b7cf0', eo(A(t, wt(l, /carta/i), .4))); tag('NATI NEL 2007', 640, 960, A(t, wt(l, /duemilasette/i) - .1, .3) * (1 - A(t, ti - .3, .2)), '#ffd23a', 50, OUT); tag('ISEE fino a 35.000 €', 640, 960, A(t, ti - .1, .3), '#ffffff', 46, OUT); }
    if (i === 3) { const tm = wt(l, /cento$/i); bonusCard(560, 700, 1, A(t, l.t0 - .1, .4), ['CARTA DEL', 'MERITO'], '#d4901f', '#ffb534', eo(A(t, wt(l, /carta/i), .4))); if (t > tm - .2) { const k = back(A(t, tm - .2, .3), 2.6); X.save(); X.translate(820, 960); X.scale(k, k); fillO(() => { X.moveTo(-40, -110); X.lineTo(-10, -40); X.lineTo(10, -40); X.lineTo(40, -110); X.closePath(); }, '#e94f5c', 5); fillO(() => X.arc(0, 0, 66, 0, TAU), '#ffd23a', 6); txt('100', 0, 4, 54, OUT); X.restore(); } }
    if (i === 4) { const tsum = wt(l, /sommare/i); bonusCard(380, 640, .55, 1, ['CARTA DELLA', 'CULTURA', 'GIOVANI'], '#7c5fd4', '#9b7cf0'); bonusCard(760, 640, .55, 1, ['CARTA DEL', 'MERITO'], '#d4901f', '#ffb534'); tag('= 1.000 €', 650, 850, A(t, tsum, .3), GREEN, 80);
      [/libri/i, /concerti/i, /cinema/i, /lingua/i].forEach((re, k) => icon(k, 735 + (k - 1.5) * 172, 1090 + (k % 2) * 40, A(t, wt(l, re) - .1, .3))); }
    if (i === 5) { const tg = wt(l, /giugno/i), tp = wt(l, /perdi/i); const burn = eo(A(t, tp - .2, 1)); bonusCard(380, 640, .55, 1, ['CARTA DELLA', 'CULTURA', 'GIOVANI'], '#7c5fd4', '#9b7cf0', 1, burn); bonusCard(760, 640, .55, 1, ['CARTA DEL', 'MERITO'], '#d4901f', '#ffb534', 1, burn);
      tag('ATTIVATE ENTRO GIUGNO', 650, 840, A(t, tg - .3, .3), '#ffffff', 46, OUT); calendar(780, 1080, .6, A(t, wt(l, /trentuno/i) - .2, .3), t, 1); if (t > tp - .1) tag('SPENDILE ENTRO IL 31/12', 650, 840, A(t, tp - .1, .3), RED, 50); }
    if (i === 6) { const tc = wt(l, /codice/i), ta = wt(l, /acquisto/i), td = wt(l, /dieci/i); bigPhone(A(t, wt(l, /buddy/i) - .3, .4), () => { txt('Codice amico', -60, -190, 36, '#8a7f9c'); fillO(() => X.roundRect(-180, -160, 360, 76, 16), '#fff', 4); X.font = "700 30px 'JB Mono'"; X.fillStyle = OUT; X.textAlign = 'center'; X.fillText(CODE.slice(0, Math.floor(clamp((t - tc) * 5) * CODE.length)), -12, -120);
        if (t > tc + 1) { fillO(() => X.arc(150, -122, 22, 0, TAU), GREEN, 0); txt('✓', 150, -120, 30, '#fff'); }
        if (t > ta - .2) { const k = back(A(t, ta - .2, .3), 2); X.save(); X.translate(0, 60); X.scale(k, k); X.rotate(-.08); fillO(() => X.roundRect(-150, -90, 300, 180, 20), '#4a6cf7', 5); rr(-112, -40, 56, 42, 8, '#ffd23a'); X.restore(); }
        if (t > td - .2) { const k = back(A(t, td - .2, .3), 2); X.save(); X.translate(0, 260); X.scale(k, k); fillO(() => X.roundRect(-180, -50, 360, 100, 20), '#e9fbef', 4); txt('Acquisto ≥ 10 €', -20, 4, 40, OUT); fillO(() => X.arc(140, 0, 24, 0, TAU), GREEN, 0); txt('✓', 140, 3, 32, '#fff'); X.restore(); } }); }
    if (i === 7) { const tc = wt(l, /cinquanta/i); tag('+80 €', 540, 700, A(t, t7 - .1, .3), GREEN, 130); confetti(t, t7);
      [[180, 0], [880, 1], [760, 2]].forEach(([x, k]) => { const u = eo(A(t, tc - .8 + k * .25, 1)), sx = lerp(x < 540 ? -200 : 1280, x, u); person({ x: sx, y: FEET + 20, s: .78, dir: x < 540 ? 1 : -1, pal: FR[k], walk: u < 1 ? sx / 30 : undefined, mood: 'happy' }, t); tag('+50 €', x, 860, A(t, tc + k * .25, .25), GREEN, 48); }); }
    if (i === 8) { X.fillStyle = 'rgba(10,10,40,.35)'; X.fillRect(0, 0, W, H); codeCard(540, 760, 1, A(t, l.t0, .35), t, l.t0 + .1); tag('LINK IN BIO ↑', 540, 1000, A(t, wt(l, /link/i) - .1, .3), GREEN, 84); }
    if (i === 7) codeCard(560, 345, .5, 1, t);
    snow(t); vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'pop' }]; L.forEach((l, k) => { if (k > 1) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  for (let k = 0; k < 3; k++) EV.push({ t: .05 + k * .18, type: 'pop' }); at(1, /fine/i, 'boing'); at(2, /duemilasette/i, 'pop'); at(2, /carta/i, 'whoosh'); at(2, /cinquecento/i, 'cash'); at(3, /carta/i, 'whoosh'); at(3, /cinquecento/i, 'cash'); at(3, /cento$/i, 'ding');
  at(4, /sommare/i, 'cash'); [/libri/i, /concerti/i, /cinema/i, /lingua/i].forEach(re => at(4, re, 'pop')); at(5, /giugno/i, 'snap'); at(5, /perdi/i, 'boing'); at(6, /codice/i, 'ding', 1); at(6, /acquisto/i, 'pop'); at(6, /dieci/i, 'ding');
  at(7, /ottanta/i, 'cash'); for (let k = 0; k < 3; k++) at(7, /cinquanta/i, 'coin', k * .25); at(8, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
