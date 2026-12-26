// "Dentro questa cassaforte ci sono cinquanta euro. E la combinazione è nascosta in questo video." — suspense format: the 14-character
// combination (= the friend code) unlocks a few characters per clue, and is complete only at the end. Clue 1: Buddy UniCredit with a friend
// code; clue 2: a ≥10 € purchase with the Buddy card (the safe opens: +50 €); clue 3: every friend who uses your code opens another 50 €
// safe, up to 100 = 5.000 €. Layout kept inside the TikTok safe zone (x 70–880, y 170–1400).
import { clamp, lerp, X, SC, W, H, GOLD, WHITE, GREEN, RED, TAU, ease, eo, hh, pop, bg, txt, box, moneyPill, groups, vignette, grain, commentBox, mkEvents } from './stick.js';
import { CODE } from './kit.js';
const KEY = /^(cassaforte|cinquanta|combinazione|nascosta|indizio|Buddy|UniCredit|codice|amico|dieci|carta|cento|cinquemila|completa|INFO|commenti)$/i;
const CX = 480; // content centre, shifted left away from the TikTok action icons
const clean = s => s.replace(/[.,:;!?…]+$/, '');
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = groups(TL, 3), w = (i, re, k = 0) => { const m = L[i].words.filter(x => re.test(x.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
  const T = { c50: w(0, /cinquanta/), comb: w(0, /combinazione/), nas: w(0, /nascosta/), i1: L[1].t0, bud: w(1, /Buddy/), cod: w(1, /codice/), i2: L[2].t0, acq: w(2, /acquisto/), die: w(2, /dieci/), cb: w(2, /carta/),
    i3: L[3].t0, ami: w(3, /amico/), apr: w(3, /apre/), fino: w(3, /Fino/), cen: w(3, /cento/), c5k: w(3, /cinquemila/), ecc: L[4].t0, cmp: w(4, /completa/), info: w(4, /INFO/) };
  const OPEN = L[2].t1 + .05; // the big safe opens at the end of clue 2
  const UN = [[L[1].t1 - .1, 5], [L[2].t1 - .1, 10], [T.cmp, 14]]; // when each block of the combination unlocks
  const unlocked = t => UN.reduce((n, [t0, k]) => t >= t0 ? k : n, 0);
  const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
  function caps(t, y = 1250, px = 92) { const gi = G.findIndex((g, i) => t >= g[0].t0 - .05 && t < (G[i + 1] ? Math.min(G[i + 1][0].t0 - .05, g[g.length - 1].t1 + .5) : g[g.length - 1].t1 + .5)); if (gi < 0) return; const g = G[gi];
    const ws = g.map(x => x.w.toUpperCase()); X.save(); X.font = `${px}px 'Anton'`; X.textBaseline = 'middle'; const sp = px * .28, wd = ws.map(s => X.measureText(s).width), tot = wd.reduce((a, b) => a + b, 0) + sp * (ws.length - 1), sc = Math.min(1, 760 / tot);
    const k0 = clamp((t - g[0].t0 + .05) / .15); X.translate(CX, y + (1 - eo(k0)) * 24); X.scale(sc, sc); X.globalAlpha = k0; let x = -tot / 2;
    ws.forEach((s, i) => { const on = t >= g[i].t0 - .03, key = KEY.test(clean(g[i].w)); X.lineWidth = 12; X.strokeStyle = '#000'; X.lineJoin = 'round'; X.textAlign = 'left'; X.strokeText(s, x, 0); X.fillStyle = on ? (key ? GOLD : WHITE) : 'rgba(255,255,255,.35)'; X.fillText(s, x, 0); x += wd[i] + sp; }); X.restore(); }
  // the combination bar: 14 slots, locked slots show a padlock-ish "?"
  function combo(t, y = 230) { const n = unlocked(t), sw = 86, gap = 10, tot = 7 * sw + 6 * gap;
    for (let k = 0; k < 14; k++) { const row = Math.floor(k / 7), x = CX - tot / 2 + sw / 2 + (k % 7) * (sw + gap), yy = y + row * 118, on = k < n, blk = k < 5 ? 0 : k < 10 ? 1 : 2, tk = UN[blk][0] + (k - [0, 5, 10][blk]) * .06, kk = on ? clamp((t - tk) / .15) : 0;
      X.save(); X.translate(x, yy); if (on) { X.shadowColor = GOLD; X.shadowBlur = 24 * kk; } box(0, 0, sw, 104, 14, on ? GOLD : 'rgba(255,255,255,.35)', 5, on ? 'rgba(255,204,51,.12)' : '#0d0d0d'); X.restore();
      if (on && t >= tk) { X.save(); X.translate(x, yy); X.scale(lerp(1.6, 1, eo(kk)), lerp(1.6, 1, eo(kk))); txt(CODE[k], 0, 3, 62, WHITE, 'JB Mono'); X.restore(); } else txt('?', x, yy + 3, 52, 'rgba(255,255,255,.3)', 'Anton'); } }
  function clueDots(t, y = 380) { [L[1].t0, L[2].t0, L[3].t0].forEach((t0, k) => { const on = t >= t0, x = CX - 90 + k * 90; X.save(); if (on) { X.shadowColor = GOLD; X.shadowBlur = 18; } X.fillStyle = on ? GOLD : 'rgba(255,255,255,.2)'; X.beginPath(); X.arc(x, y, 16, 0, TAU); X.fill(); X.restore(); }); }
  // big line-art safe; door swings open (open 0..1); dial angle
  function safe(x, y, s, open, dial, glowK = 0) { X.save(); X.translate(x, y); X.scale(s, s); X.lineCap = X.lineJoin = 'round';
    box(0, 0, 520, 520, 30, WHITE, 12, '#101010'); box(0, 0, 440, 440, 18, 'rgba(255,255,255,.25)', 5, '#070707');
    if (open > 0) { const g = X.createRadialGradient(0, 0, 10, 0, 0, 260); g.addColorStop(0, `rgba(61,220,132,${.55 * glowK})`); g.addColorStop(1, 'rgba(61,220,132,0)'); X.fillStyle = g; X.fillRect(-220, -220, 440, 440);
      for (let k = 0; k < 3; k++) { X.save(); X.translate(0, 120 - k * 34); box(0, 0, 230, 70, 8, '#0a3d1f', 4, '#9be3a8'); txt('50 €', 0, 2, 40, '#0a3d1f', 'Anton'); X.restore(); } }
    const dw = 440 * (1 - open * .85); X.save(); X.translate(-220, 0); box(dw / 2, 0, dw, 440, 18, WHITE, 8, '#161616');
    if (open < .6) { X.save(); X.translate(dw / 2, 0); X.scale(1 - open, 1); X.strokeStyle = WHITE; X.lineWidth = 8; X.beginPath(); X.arc(0, 0, 90, 0, TAU); X.stroke(); X.save(); X.rotate(dial); for (let k = 0; k < 24; k++) { X.save(); X.rotate(k / 24 * TAU); X.fillStyle = k % 6 ? 'rgba(255,255,255,.5)' : GOLD; X.fillRect(-3, -84, 6, k % 6 ? 14 : 24); X.restore(); } X.restore(); X.fillStyle = GOLD; X.beginPath(); X.moveTo(0, -110); X.lineTo(-12, -128); X.lineTo(12, -128); X.fill();
      X.lineWidth = 10; X.beginPath(); X.moveTo(140, -40); X.lineTo(140, 40); X.stroke(); X.restore(); }
    X.restore(); X.restore(); }
  function miniSafe(x, y, s, open) { X.save(); X.translate(x, y); X.scale(s, s); box(0, 0, 60, 60, 8, open ? GREEN : 'rgba(255,255,255,.4)', 4, open ? 'rgba(61,220,132,.25)' : '#0d0d0d'); if (open) txt('50', 0, 2, 26, GREEN, 'Anton'); else { X.strokeStyle = 'rgba(255,255,255,.4)'; X.lineWidth = 3; X.beginPath(); X.arc(0, 0, 13, 0, TAU); X.stroke(); } X.restore(); }
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    const opened = t > OPEN, many = t > T.i3 - .08, end = t > T.ecc - .08;
    // slow creeping push-in for tension; pulses on every clue
    let z = 1 + .04 * clamp(t / OPEN); [T.i1, T.i2, T.i3, T.ecc].forEach(t0 => { const q = t - t0; if (q > 0 && q < .5) z *= 1 + .05 * Math.exp(-q * 8); });
    const beat = Math.exp(-((t * 1.6) % 1) * 7) * (opened ? 0 : 1); cam(540, 960, z);
    bg(t, opened ? .7 : .15 + beat * .25, opened ? '61,220,132' : '255,204,51');
    if (!many) { const dial = t < OPEN ? Math.sin(t * 2.2) * 1.4 + t * .6 : 0, op = ease(clamp((t - OPEN) / .5)); safe(CX, 780, .95 * pop(t, 0, .35), op, dial, op);
      // clue icons beside the safe (inside the safe zone)
      if (t > T.bud - .1 && t < OPEN) { const k = pop(t, T.bud - .1); X.save(); X.translate(CX, 1110); X.scale(k, k); box(0, 0, 560, 90, 45, null, 0, '#6d4bff'); txt('CONTO BUDDY UNICREDIT', 0, 3, 46, WHITE, 'Anton'); X.restore(); }
      if (t > T.acq - .1 && t < OPEN) { const k = pop(t, T.acq - .1); X.save(); X.translate(CX, 1110); X.scale(k, k); box(0, 0, 500, 90, 45, null, 0, '#1d1d24'); X.strokeStyle = GOLD; X.lineWidth = 4; X.stroke(); txt('ACQUISTO ≥ 10 €', 0, 3, 50, GOLD, 'Anton'); X.restore(); }
      if (opened) moneyPill('+50 €', CX, 1130, pop(t, OPEN + .1), GREEN, 110); }
    else if (!end) { const big = clamp((t - T.cen + .1) / 1.1), n = t < T.ami ? 0 : t < T.cen ? Math.min(4, 1 + Math.floor((t - T.ami) / .3)) : 4 + Math.floor(big * 96);
      for (let k = 0; k < 100; k++) { const r = Math.floor(k / 10), c = k % 10, x = CX - 300 + c * 66.6, y = 500 + r * 56, ord = (Math.abs(r - 4.5) + Math.abs(c - 4.5)), idx = Math.floor(ord * 7 + hh(k) * 4); miniSafe(x, y, .85, k < 4 ? k < n : idx < (n - 4) * .9 + (big >= 1 ? 999 : 0)); }
      if (t > T.ami - .05) { const v = t < T.cen ? n * 50 : Math.round(lerp(200, 5000, ease(big))); X.setTransform(SC, 0, 0, SC, 0, 0); X.save(); X.shadowColor = GREEN; X.shadowBlur = 40; txt('+' + v.toLocaleString('it-IT') + ' €', CX, 1120, 96, GREEN, 'Anton'); X.restore(); } }
    else { X.setTransform(SC, 0, 0, SC, 0, 0); safe(CX, 860, .6, 1, 0, 1); if (t > T.info - .25) commentBox(t, T.info, CX, 1130); }
    X.setTransform(SC, 0, 0, SC, 0, 0); combo(t, end ? lerp(230, 420, ease(clamp((t - T.ecc) / .4))) : 230);
    if (!end && t > T.i1 - .05) { const lbl = t < T.i2 ? 'INDIZIO 1/3' : t < T.i3 ? 'INDIZIO 2/3' : 'INDIZIO 3/3'; X.save(); X.translate(CX, 445); box(0, 0, 300, 64, 32, GOLD, 4, '#0d0d0d'); txt(lbl, 0, 2, 40, GOLD, 'Anton'); X.restore(); }
    caps(t, end ? 1290 : 1250); vignette(); grain(t);
    [T.i1, T.i2, T.i3, T.ecc].forEach(t0 => { const q = t - t0; if (q > 0 && q < .1) { X.fillStyle = `rgba(255,255,255,${(1 - q / .1) * .25})`; X.fillRect(0, 0, W, H); } });
  }
  const { EV, at } = mkEvents();
  at(0, 'boom', .6); for (let t = .2; t < OPEN; t += .625) at(t, 'thump', .3); for (let k = 0; k < 6; k++) at(T.comb + k * .12, 'click', .35);
  [T.i1, T.i2, T.i3, T.ecc].forEach(x => at(x, 'whoosh', .6)); UN.forEach(([t0, k]) => { const s = k === 5 ? 0 : k === 10 ? 5 : 10; for (let j = s; j < k; j++) at(t0 + (j - s) * .06, 'click', .55); at(t0 + (k - s) * .06, 'ding', .6); });
  at(T.bud - .1, 'pop'); at(T.acq - .1, 'pop'); at(OPEN - .3, 'riser', .5); at(OPEN, 'boom', .7); at(OPEN + .1, 'cash'); at(OPEN + .15, 'shine');
  at(T.ami, 'pop'); for (let k = 1; k < 4; k++) at(T.ami + k * .3, 'pop'); at(T.cen - .2, 'riser', .5); for (let k = 0; k < 12; k++) at(T.cen + k * .09, 'tick', .4); at(T.c5k, 'boom', .8); at(T.c5k + .05, 'fanfare', .5);
  at(T.cmp + .9, 'shine'); at(T.info - .25, 'pop'); for (let k = 0; k < 4; k++) at(T.info + k * .08, 'click', .5); at(T.info + .45, 'notif');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
