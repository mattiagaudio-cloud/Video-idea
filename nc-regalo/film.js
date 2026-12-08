// "Sono le 23:40 del 23 dicembre. E Luca non ha ancora un regalo per la sua ragazza. Il problema? Sul conto ha dodici euro." — cozy Christmas living room (red clock, DIC 23 card, empty tree), zoom on the phone balance, price tags of gifts fall and get crossed out; a friend sends a Buddy code; +50 €, friends in the group chat +50 € each up to 5.000 €; gifts appear under the tree.
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, NPC, GIRL, person, tag, coin, confetti, codeCard, bigPhone, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon, euro, coinRain, bCoin, phoneSteps, avatar, bar, punch } from './promo.js';
const PALS = [...FR, ...NPC, GIRL, { ...FR[0], top: '#4cc3ff', top2: '#2fa2dc' }];
const LUCA = { ...TU, top: '#d94a4a', top2: '#b53a3a', wear: 'hoodie' };
const SEAT = 1430; // sofa seat top

// ---------- living room ----------
function room(t, lights) {
  const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a2440'); g.addColorStop(.62, '#5a3550'); g.addColorStop(.62, '#7a4a3a'); g.addColorStop(1, '#4e2e26'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  // wallpaper stripes
  X.fillStyle = 'rgba(255,255,255,.035)'; for (let x = 0; x < W; x += 90) X.fillRect(x, 0, 40, 1190);
  // window with snow
  const wx = 70, wy = 560, ww = 380, wh = 470; fillO(() => X.roundRect(wx - 22, wy - 22, ww + 44, wh + 44, 14), '#e9d8c0', 8);
  const sky = X.createLinearGradient(0, wy, 0, wy + wh); sky.addColorStop(0, '#0e1638'); sky.addColorStop(1, '#2b3d78'); X.fillStyle = sky; X.fillRect(wx, wy, ww, wh);
  X.save(); X.beginPath(); X.rect(wx, wy, ww, wh); X.clip(); X.fillStyle = '#fff';
  for (let k = 0; k < 40; k++) { const sx = wx + (hash(k) * ww + Math.sin(t * 1.3 + k) * 14), sy = wy + ((hash(k + 50) * wh + t * (40 + hash(k + 9) * 50)) % wh); X.globalAlpha = .5 + hash(k + 3) * .5; X.beginPath(); X.arc(sx, sy, 3 + hash(k + 7) * 4, 0, TAU); X.fill(); }
  X.globalAlpha = 1; X.fillStyle = '#e8eefc'; X.beginPath(); X.ellipse(wx + ww / 2, wy + wh + 30, ww * .7, 70, 0, 0, TAU); X.fill(); X.restore();
  X.strokeStyle = '#e9d8c0'; X.lineWidth = 14; X.beginPath(); X.moveTo(wx + ww / 2, wy); X.lineTo(wx + ww / 2, wy + wh); X.moveTo(wx, wy + wh / 2); X.lineTo(wx + ww, wy + wh / 2); X.stroke();
  // floor line + rug
  X.fillStyle = 'rgba(0,0,0,.18)'; X.fillRect(0, 1190, W, 14);
  fillO(() => X.ellipse(540, 1640, 470, 110, 0, 0, TAU), '#f08bb0', 6); X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = 6; X.beginPath(); X.ellipse(540, 1640, 400, 84, 0, 0, TAU); X.stroke();
  tree(t, lights);
}
function tree(t, lights) {
  const x = 860, y = 1260; X.save();
  fillO(() => X.roundRect(x - 34, y - 20, 68, 90, 8), '#7a4a2a', 6);
  for (let k = 0; k < 4; k++) { const w = 260 - k * 52, top = y - 120 - k * 150; fillO(() => { X.moveTo(x - w, top + 140); X.quadraticCurveTo(x, top + 175, x + w, top + 140); X.lineTo(x, top - 60); X.closePath(); }, k % 2 ? '#2f8f58' : '#2a7d4e', 6); }
  // star
  X.save(); X.translate(x, y - 740); X.rotate(Math.sin(t * 2) * .08); const sa = lights > 0 ? 1 : .35; X.globalAlpha = sa; if (lights > 0) { X.shadowColor = GOLD; X.shadowBlur = 40; }
  fillO(() => { for (let k = 0; k < 10; k++) { const r = k % 2 ? 26 : 62, a = -Math.PI / 2 + k * Math.PI / 5; X.lineTo(Math.cos(a) * r, Math.sin(a) * r); } X.closePath(); }, GOLD, 5); X.restore();
  // garland bulbs pop on one by one
  const cols = ['#ff4d4d', '#ffd23a', '#4cc3ff', '#7dff8a', '#ff8fd8'];
  for (let k = 0; k < 22; k++) { const row = k % 4, u = hash(k + 20), w = 250 - row * 52, by = y - 20 - row * 150 - u * 90, bx = x + (u * 2 - 1) * w * (.35 + u * .3) * (1 - (y - by - row * 150) / 400);
    const on = clamp(lights * 22 - k), tw = .75 + .25 * Math.sin(t * 5 + k * 1.7); const c = cols[k % 5];
    X.save(); if (on > 0) { X.shadowColor = c; X.shadowBlur = 30 * on; } X.globalAlpha = .45 + .55 * on * tw; fillO(() => X.arc(bx, by, 13 + 5 * back(on, 3) * on, 0, TAU), on > 0 ? c : '#5a5a5a', 3); X.restore(); }
  X.restore();
}
function giftBox(x, y, s, col, rib, a = 1) { if (a <= 0) return; const k = back(clamp(a), 2.4); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  fillO(() => X.roundRect(-70, -110, 140, 110, 8), col, 6); fillO(() => X.roundRect(-80, -134, 160, 34, 6), col, 6); X.fillStyle = rib; X.fillRect(-12, -134, 24, 134);
  fillO(() => { X.ellipse(-26, -146, 28, 16, -.4, 0, TAU); }, rib, 4); fillO(() => { X.ellipse(26, -146, 28, 16, .4, 0, TAU); }, rib, 4); X.restore(); }
function sofaBack() { fillO(() => X.roundRect(140, SEAT - 330, 800, 360, 60), '#3f8a62', 8); X.fillStyle = 'rgba(255,255,255,.08)'; X.fillRect(170, SEAT - 300, 740, 30); }
function sofaFront() { fillO(() => X.roundRect(170, SEAT - 20, 740, 150, 30), '#4b9c70', 8); fillO(() => X.roundRect(100, SEAT - 170, 120, 310, 50), '#3f8a62', 8); fillO(() => X.roundRect(860, SEAT - 170, 120, 310, 50), '#3f8a62', 8);
  X.fillStyle = '#2b2018'; X.fillRect(170, SEAT + 128, 30, 34); X.fillRect(880, SEAT + 128, 30, 34); }
function smallPhone(x, y, s, glow) { X.save(); X.translate(x, y); X.rotate(-.15); X.scale(s, s); if (glow) { X.shadowColor = '#7fd4ff'; X.shadowBlur = 50; } fillO(() => X.roundRect(-36, -64, 72, 128, 12), '#1d1a26', 5); X.shadowBlur = 0; X.fillStyle = '#bfe8ff'; X.fillRect(-28, -54, 56, 108); X.restore(); }
function clock(x, y, s, a, t) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  fillO(() => X.roundRect(-250, -95, 500, 190, 30), '#1a1016', 8); X.font = "700 150px 'JB Mono'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.shadowColor = '#ff2a2a'; X.shadowBlur = 40; X.fillStyle = '#ff3b3b';
  X.fillText('23', -110, 8); X.fillText('40', 110, 8); if (Math.floor(t * 2) % 2 === 0) X.fillText(':', 0, 0); X.restore(); }
function dayCard(x, y, a) { if (a <= 0) return; const k = back(clamp(a), 2.4); X.save(); X.translate(x, y); X.rotate(-.08); X.scale(k, k); X.fillStyle = 'rgba(0,0,0,.3)'; X.beginPath(); X.roundRect(-82, -88, 176, 196, 20); X.fill();
  fillO(() => X.roundRect(-90, -96, 180, 196, 20), '#fff', 6); X.fillStyle = RED; X.beginPath(); X.roundRect(-90, -96, 180, 56, [20, 20, 0, 0]); X.fill(); txt('DIC', 0, -66, 40, '#fff'); txt('23', 0, 36, 110, OUT); X.restore(); }
// price tag that falls and gets crossed out
function priceTag(name, price, x, y, rot, a, cross) { if (a <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); X.globalAlpha = clamp(a);
  fillO(() => { X.moveTo(-150, -60); X.lineTo(130, -60); X.lineTo(180, 0); X.lineTo(130, 60); X.lineTo(-150, 60); X.closePath(); }, '#fff6e0', 6); fillO(() => X.arc(140, 0, 12, 0, TAU), '#5a3550', 3);
  txt(name, -15, -22, 36, OUT); txt(price, -15, 26, 44, RED);
  if (cross > 0) { X.strokeStyle = RED; X.lineWidth = 14; X.lineCap = 'round'; X.beginPath(); X.moveTo(-150, 50); X.lineTo(-150 + 320 * clamp(cross), 50 - 100 * clamp(cross)); X.stroke(); }
  X.restore(); }
function bankScreen(t, a, tz) { bigPhone(a, () => {
  rr(-212, -412, 424, 170, 0, '#5b6b8c'); txt('Il mio conto', 0, -318, 56, '#fff'); txt('Saldo disponibile', 0, -150, 36, '#8a7f9c');
  const v = lerp(312.4, 12, eo(A(t, tz - .6, .8))); txt(v.toFixed(2).replace('.', ',') + ' €', 0, -60, 100, v < 20 ? RED : OUT);
  const rows = [['Affitto', '-250,00'], ['Bollette', '-38,40'], ['Spesa', '-12,00']]; rows.forEach((r, j) => { const ra = A(t, tz - .6 + j * .15, .25); if (ra <= 0) return; X.globalAlpha = clamp(ra); rr(-180, 50 + j * 80, 360, 64, 14, '#f3eef8'); X.textAlign = 'left'; txt(r[0], -100, 82 + j * 80, 30, OUT); txt(r[1] + ' €', 90, 82 + j * 80, 30, RED); X.globalAlpha = 1; }); }); }
function chat(t, tStart, tStep, n, a) { if (a <= 0) return; X.save(); X.globalAlpha = clamp(a * 2);
  fillO(() => X.roundRect(110, 420, 860, 1100, 40), '#efe7dc', 8); X.fillStyle = '#2f8f58'; X.beginPath(); X.roundRect(110, 420, 860, 120, [40, 40, 0, 0]); X.fill(); txt('Regali di Natale 🎄', 540, 470, 46, '#fff'); txt('12 partecipanti', 540, 515, 26, 'rgba(255,255,255,.8)');
  // Luca shares the code
  const sa = A(t, tStart - .5, .3); if (sa > 0) { const k = back(clamp(sa), 2); X.save(); X.translate(700, 620); X.scale(k, k); fillO(() => X.roundRect(-230, -50, 460, 100, 22), '#d7f7c8', 4); X.font = "700 30px 'JB Mono'"; X.fillStyle = OUT; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('Usate il mio codice 🎁', 0, 2); X.restore(); }
  for (let k = 0; k < n; k++) { const ap = A(t, tStart + k * tStep, .25); if (ap <= 0) continue; const y = 760 + k * 120, kk = back(clamp(ap), 2); X.save(); X.translate(330, y); X.scale(kk, kk);
    avatar(-150, 0, 42, PALS[k % PALS.length], 1); fillO(() => X.roundRect(-90, -44, 330, 88, 20), '#ffffff', 4); X.textAlign = 'left'; txt('Fatto! ✅', 0, 0, 38, OUT); X.restore(); tag('+50 €', 800, y, ap, GREEN, 46); }
  X.restore(); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { q: wt(L[0], /quaranta/i), dic: wt(L[0], /dicembre/i), luca: wt(L[1], /luca/i), reg: wt(L[1], /regalo/i), rag: wt(L[1], /ragazza/i), prob: wt(L[2], /problema/i), conto: wt(L[2], /conto/i), d12: wt(L[2], /dodici/i),
    am: wt(L[3], /amico/i), cod: wt(L[3], /codice/i), b: wt(L[3], /buddy/i), tc: wt(L[4], /iscrive/i), tt: wt(L[4], /transazione/i), t50: wt(L[4], /cinquanta/i),
    gr: wt(L[5], /gruppo/i), c50: wt(L[5], /cinquanta/i), k5: wt(L[5], /cinquemila/i), pag: wt(L[6], /paga/i), b2: wt(L[6], /buddy/i), cod2: wt(L[6], /codice/i) };
  const GIFTS = [['Profumo', '59 €'], ['Cuffie', '89 €'], ['Borsa', '120 €']];
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1;
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    X.save(); punch(t, [0, T.dic, T.d12, T.b, T.t50, T.k5, T.pag]);
    const s3 = i === 3 || (i === 4 && t < T.tc + .1); if (s3) i = 3;
    if (i <= 3 || i === 6) {
      // camera: wide → push on Luca (line 1) → pan to the tree (end of line 1) → push on phone (line 2)
      const push = i === 6 ? 0 : eo(A(t, T.luca - .2, .8)) * (1 - eo(A(t, T.reg, .6))), pan = i === 6 ? 0 : eo(A(t, T.reg, .6)) * (1 - eo(A(t, L[2].t0 - .2, .5)));
      const zs = 1 + .25 * push + .2 * pan, fx = lerp(lerp(540, 470, push), 820, pan), fy = lerp(lerp(1100, 1200, push), 950, pan);
      X.save(); X.translate(540, 1100); X.scale(zs, zs); X.translate(-fx, -fy);
      const lights = i === 6 ? 1 : A(t, T.reg + .2, 1.2), happy = i === 6 || (i === 3 && t > T.b);
      room(t, lights);
      sofaBack();
      const bounce = happy ? Math.abs(Math.sin(t * 7)) * 16 : 0;
      person({ x: 470, y: SEAT + 150, s: 1.05, dir: 1, pal: LUCA, mood: happy ? 'happy' : (i >= 1 ? 'sad' : 'wide'), smile: happy ? 1 : 0, hF: happy ? [140, -520] : [70, -330], hB: happy ? [-140, -520] : [10, -320], lookCam: true, jump: bounce }, t);
      if (!happy) smallPhone(470 + 72 * 1.05, SEAT + 150 - 340 * 1.05, 1, true);
      sofaFront();
      if (i === 6) { const gs = [[720, 1300, '#ff5d8f', GOLD], [860, 1330, '#4cc3ff', '#fff'], [1000, 1300, GOLD, RED]]; gs.forEach((g, j) => giftBox(g[0], g[1], .8, g[2], g[3], A(t, T.pag - .3 + j * .15, .3))); }
      X.restore();
      // overlays (screen space)
      if (i === 0) { clock(540, 470, 1, A(t, -.3, .35), t); dayCard(860, 760, A(t, T.dic - .3, .3)); }
      if (i === 1) { clock(540, 470, .7, 1 - A(t, T.rag, .3), t); tag('Sotto l\'albero: niente', 540, 1530, A(t, T.reg + .2, .3), OUT, 54, '#fff'); if (t < T.reg + .2) tag('NESSUN REGALO', 470, 700, A(t, T.luca + .2, .3), RED, 50); }
      if (i === 2) { bankScreen(t, A(t, T.prob - .1, .35), T.d12);
        GIFTS.forEach((g, j) => { const t0 = T.d12 + .05 + j * .18, fall = eo(A(t, t0, .45)); priceTag(g[0], g[1], [220, 860, 300][j], lerp(-150, [1500, 1600, 1720][j], fall), [-.15, .12, -.06][j], A(t, t0, .1), A(t, t0 + .45, .25)); });
        tag('ZERO SOLDI', 540, 470, A(t, T.d12 + .05, .3), RED, 70); }
      if (i === 3) { const n = A(t, T.am - .1, .35); if (n > 0 && t < T.cod - .3) { const k = back(clamp(n), 2); X.save(); X.translate(540, 560); X.scale(k, k); fillO(() => X.roundRect(-420, -80, 840, 160, 34), '#ffffff', 6); avatar(-330, 0, 50, FR[0], 1); X.textAlign = 'left'; txt('Marco', -100, -32, 34, '#8a7f9c'); txt('Ti mando un codice 🎁', 30, 22, 42, OUT); X.restore(); }
        bCoin(540, 760, 150, TAU * 2 * eo(A(t, T.cod - .25, 1.1)), A(t, T.cod - .25, .4)); tag('BUDDY', 540, 960, A(t, T.b - .1, .3), OUT, 64, GOLD); if (t > T.b) { confetti(t, T.b, 40); coinRain(t, 10, A(t, T.b, .3), -100, 1200); } }
      if (i === 6) { tag('PAGATI ✓', 860, 1530, A(t, T.pag + .2, .3), GREEN, 60); if (t > T.pag) confetti(t, T.pag, 40); const tc = T.cod2; if (t > tc - .2) codeEnd(t, { ...l, t0: tc - .1 }, codeCard); }
    } else if (i === 4) {
      X.fillStyle = '#3a2440'; X.fillRect(0, 0, W, H); neon('PASSO 1', 540, 470, 64, '#ffffff', A(t, l.t0 - .1, .3)); phoneSteps(t, l, A(t, T.tc + .1, .3), T.tc, T.tt, T.t50); if (t > T.t50) confetti(t, T.t50, 30);
    } else if (i === 5) {
      X.fillStyle = '#3a2440'; X.fillRect(0, 0, W, H);
      const n = 6, step = Math.max(.2, (T.k5 - .6 - T.c50) / n), up = eo(A(t, T.k5 - .5, .5));
      chat(t, T.c50, step, n, Math.min(.5, A(t, l.t0 - .1, .35)) * (1 - up));
      const got = t < T.c50 ? 0 : Math.min(n, Math.floor((t - T.c50) / step) + 1) * 50;
      if (up <= 0) tag(`TU: +${got} €`, 540, 1600, A(t, T.c50, .3), GOLD, 64, OUT);
      if (up > 0) { X.globalAlpha = up; neon(euro(Math.round(lerp(got, 5000, eo(A(t, T.k5 - .3, .9))))), 540, 1080, 150, GOLD, 1); bar(140, 1260, 800, 70, lerp(.06, 1, eo(A(t, T.k5 - .3, .9))), GOLD, 'FINO A 100 AMICI'); X.globalAlpha = 1; if (t > T.k5) { confetti(t, T.k5, 40); coinRain(t, 14, A(t, T.k5, .3), -100, 1600); } }
    }
    X.restore();
    if (i >= 4 && i <= 5) codeCard(560, 345, .5, 1, t);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'ding' }, { t: .05, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(T.dic - .3, 'pop'); at(T.luca + .2, 'boing'); for (let k = 0; k < 8; k++) at(T.reg + .2 + k * .15, 'pop'); at(T.prob - .1, 'whoosh'); at(T.d12, 'boing'); for (let k = 0; k < 3; k++) at(T.d12 + .5 + k * .18, 'snap');
  at(T.am, 'ding'); at(T.b - .2, 'cash'); at(T.b, 'ding'); at(T.tc + 1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash');
  { const step = Math.max(.2, (T.k5 - .6 - T.c50) / 6); at(T.gr - .4, 'pop'); for (let k = 0; k < 6; k++) at(T.c50 + k * step, 'coin'); }
  at(T.k5, 'cash'); for (let k = 0; k < 3; k++) at(T.pag - .3 + k * .15, 'pop'); at(T.pag + .2, 'ding'); at(T.cod2, 'whoosh'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
