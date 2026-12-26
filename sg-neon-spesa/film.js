// "Ogni mese spendi, e il conto torna a zero." — neon-yellow line figures on black (small line of text + one giant key word). Spesa, benzina,
// pizza: money goes out and never comes back. But there is a 10 € purchase worth 50: Buddy UniCredit with a friend code, ≥10 € with the
// Buddy card → +50 €; then share your code: +50 € per friend, up to 100 friends = 5.000 €. Code on screen, comment CTA.
import { clamp, lerp, X, SC, W, H, GOLD, WHITE as NE, GREEN, RED, TAU, ease, eo, hh, pop, ground, stick, txt, box, codeCard, phoneLine, posLine, card, moneyPill, groups, vignette, grain, commentBox, mkEvents } from './stick.js';
const KEY = /^(mese|zero|benzina|pizza|più|dieci|cinquanta|Buddy|UniCredit|codice|carta|guadagnare|condividi|amico|cento|cinquemila|INFO|commenti|qui)$/i;
const clean = s => s.replace(/[.,:;!?…]+$/, '');
function glow(fn, col = NE, b = 26) { X.save(); X.shadowColor = col; X.shadowBlur = b; X.strokeStyle = col; X.fillStyle = col; X.lineWidth = 7; X.lineCap = X.lineJoin = 'round'; fn(); X.restore(); }
function nbox(x, y, w, h, label, val, k = 1, col = NE) { if (k <= 0) return; X.save(); X.translate(x, y); X.scale(k, k); glow(() => { X.beginPath(); X.roundRect(-w / 2, -h / 2, w, h, 16); X.stroke(); X.fillRect(-w / 2, -h / 2, w, 44); }, col);
  txt(label, 0, -h / 2 + 23, 26, '#050505', 'Lilita One'); X.save(); X.shadowColor = col; X.shadowBlur = 20; txt(val, 0, 24, h * .42, col, 'Anton'); X.restore(); X.restore(); }
function skyline(a = .35) { X.save(); X.globalAlpha = a; X.strokeStyle = 'rgba(255,233,77,.35)'; X.lineWidth = 3; X.beginPath(); let x = -100; while (x < 1180) { const w = 80 + hh(x) * 90, h = 120 + hh(x + 1) * 260; X.rect(x, 1500 - h, w, h); for (let r = 0; r < 4; r++) X.rect(x + 18, 1500 - h + 30 + r * 50, 16, 20); x += w + 10; } X.stroke(); X.restore(); }
function cart(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); glow(() => { X.beginPath(); X.moveTo(-110, -120); X.lineTo(-80, -120); X.lineTo(-50, 0); X.lineTo(80, 0); X.lineTo(105, -90); X.lineTo(-68, -90); X.stroke(); X.beginPath(); X.arc(-35, 30, 16, 0, TAU); X.arc(65, 30, 16, 0, TAU); X.stroke(); }); X.restore(); }
function pump(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); glow(() => { X.beginPath(); X.rect(-60, -170, 110, 170); X.rect(-40, -145, 70, 50); X.stroke(); X.beginPath(); X.moveTo(50, -130); X.lineTo(85, -110); X.lineTo(85, -30); X.lineTo(70, -20); X.stroke(); }); X.restore(); }
function pizza(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); glow(() => { X.beginPath(); X.moveTo(0, 0); X.lineTo(-90, -150); X.quadraticCurveTo(0, -190, 90, -150); X.closePath(); X.stroke(); [[-20, -110], [25, -130], [5, -70]].forEach(([a, b]) => { X.beginPath(); X.arc(a, b, 12, 0, TAU); X.stroke(); }); }); X.restore(); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = groups(TL, 4), w = (i, re, k = 0) => { const m = L[i].words.filter(x => re.test(x.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
  const T = { spe: w(0, /spendi/), zer: w(0, /zero/), sp1: w(1, /Spesa/), ben: w(1, /benzina/), piz: w(1, /pizza/), esc: w(1, /escono/), piu: w(1, /più/), die: w(2, /dieci/), val: w(2, /vale/), c50: w(2, /cinquanta/),
    bud: w(3, /Buddy/), cod: w(3, /codice/), acq: w(3, /acquisto/), cb: w(3, /carta/), g50: w(3, /cinquanta/), con: w(4, /condividi/), ami: w(4, /amico/), fino: w(4, /Fino/), cen: w(4, /cento/), c5k: w(4, /cinquemila/), info: w(5, /INFO/) };
  const C = [0, L[1].t0 - .08, L[2].t0 - .08, L[3].t0 - .08, T.acq - .25, L[4].t0 - .08, L[5].t0 - .08];
  const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
  const FR = [[220, 1180], [860, 1180], [250, 1720], [830, 1720]], FT = k => T.ami - .05 + k * .22;
  function neonCap(t) { const gi = G.findIndex((g, i) => t >= g[0].t0 - .05 && t < (G[i + 1] ? G[i + 1][0].t0 - .05 : g[g.length - 1].t1 + .6)); if (gi < 0) return; const g = G[gi], said = g.filter(x => t >= x.t0 - .03);
    const keys = said.filter(x => KEY.test(clean(x.w))), big = keys[keys.length - 1]; const small = said.filter(x => x !== big).map(x => x.w).join(' ');
    X.save(); X.font = "44px 'Lilita One'"; X.fillStyle = '#fff7c2'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(small, 540, 230); X.restore();
    if (big) { const k = clamp((t - big.t0 + .03) / .12), s = clean(big.w).toUpperCase() + (/[.!]$/.test(big.w) ? '.' : ''); X.save(); X.translate(540, 340); X.scale(lerp(1.25, 1, eo(k)), lerp(1.25, 1, eo(k))); X.font = "130px 'Anton'"; const ww = X.measureText(s).width; X.scale(Math.min(1, 960 / ww), Math.min(1, 960 / ww)); X.shadowColor = NE; X.shadowBlur = 30; txt(s, 0, 0, 130, NE, 'Anton'); X.restore(); } }
  function render(t) {
    let i = 0; for (let k = 0; k < C.length; k++) if (t >= C[k]) i = k; const u = t - C[i];
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.fillStyle = '#030303'; X.fillRect(0, 0, W, H);
    let c = [540, 960, 1 + u * .015]; if (i === 5) c = [540, 1000, lerp(1.05, .62, ease(clamp((t - T.fino) / 1.2)))]; cam(...c);
    if (i <= 1) { skyline(); ground(1500); X.strokeStyle = 'rgba(255,233,77,.5)'; }
    if (i === 0) { const bal = Math.round(lerp(1450, 0, ease(clamp((t - T.spe) / (T.zer - T.spe + .2))))); nbox(540, 700, 380, 190, 'SUL CONTO', bal.toLocaleString('it-IT') + ' €', pop(t, .05), bal === 0 ? RED : NE);
      const day = Math.min(30, 1 + Math.floor(clamp((t - .2) / (T.zer - .2)) * 29)); nbox(860, 1000, 160, 150, 'GIORNO', String(day), pop(t, .2)); stick(330, 1500, 1.05, { arms: [.2, 1.9], bend: 1.2, hold: () => { box(0, -30, 60, 100, 10, NE, 5); } }); }
    else if (i === 1) { const items = [[T.sp1, cart, 200, '−65 €'], [T.ben, pump, 540, '−50 €'], [T.piz, pizza, 880, '−25 €']];
      items.forEach(([t0, fn, x, v]) => { if (t < t0 - .05) return; const k = pop(t, t0 - .05); const fly = clamp((t - T.esc) / .8); X.save(); X.globalAlpha = 1 - fly * .8; fn(x, 1300 - fly * 60, k); X.restore(); nbox(x, 980, 170, 110, 'SPESA', v, k, RED); });
      stick(lerp(100, 980, clamp(u / (C[2] - C[1]))), 1500, .7, { walk: t * 9 }); if (t > T.esc) { for (let k = 0; k < 8; k++) { const q = clamp((t - T.esc - k * .1) / 1); if (q <= 0 || q >= 1) continue; X.save(); X.globalAlpha = 1 - q; glow(() => { X.beginPath(); X.arc(540 + (hh(k) - .5) * 700, 650 - q * 500, 22, 0, TAU); X.stroke(); }); txt('€', 540 + (hh(k) - .5) * 700, 652 - q * 500, 26, NE, 'Anton'); X.restore(); } }
      if (t > T.piu) nbox(540, 640, 300, 150, 'SUL CONTO', '0 €', pop(t, T.piu), RED); }
    else if (i === 2) { ground(1500); stick(540, 1500, 1.15, { arms: [.2, 2.9], bend: .1 }); const k1 = pop(t, T.die - .05), k2 = pop(t, T.c50 - .05);
      nbox(330, 800, 300, 190, 'ACQUISTO', '10 €', k1); if (t > T.val - .1) { const a = clamp((t - T.val + .1) / .3); glow(() => { X.beginPath(); X.moveTo(500, 800); X.lineTo(lerp(500, 600, a), 800); X.stroke(); X.beginPath(); X.moveTo(585, 780); X.lineTo(605, 800); X.lineTo(585, 820); X.stroke(); }); }
      nbox(780, 800, 300, 190, 'VALE', '50 €', k2, GREEN); if (t > T.c50) { X.save(); X.globalCompositeOperation = 'lighter'; for (let k = 0; k < 14; k++) { const an = k / 14 * TAU + t * .4; X.strokeStyle = `rgba(61,220,132,${.14 * clamp((t - T.c50) / .3)})`; X.lineWidth = 24; X.beginPath(); X.moveTo(780, 800); X.lineTo(780 + Math.cos(an) * 700, 800 + Math.sin(an) * 700); X.stroke(); } X.restore(); } }
    else if (i === 3) { const ph = ease(clamp((u - .1) / .4)); phoneLine(lerp(1400, 720, ph), 1000, 1.05, t, T.cod); ground(1700, .5); stick(270, 1700, 1, { arms: [.3, lerp(.3, 1.9, ph)], bend: .2 });
      if (t > T.bud - .1) nbox(540, 560, 640, 120, 'CONTO', 'BUDDY UNICREDIT', pop(t, T.bud - .1), NE); }
    else if (i === 4) { const ok = t > T.cb + .05, got = t > T.g50 - .05; posLine(760, 1050, 1.15, ok); ground(1700, .5);
      const reach = ease(clamp((t - T.acq) / .5)) * (1 - ease(clamp((t - T.cb - .2) / .3))); stick(300, 1700, 1.05, { arms: got ? [2.8, 2.8] : [.3, lerp(.4, 1.6, reach)], bend: .2, hold: reach > .05 ? () => { X.rotate(-.4); card(.8); } : null });
      nbox(540, 600, 380, 150, 'ACQUISTO', '≥ 10 €', pop(t, C[4])); if (got) moneyPill('+50 €', 540, 790, pop(t, T.g50 - .05), GREEN, 120); }
    else if (i === 5) { const cx = 540, cy = 1000, sh = clamp((t - T.con) / .5), big = clamp((t - T.cen + .2) / 1.2);
      if (big > 0) for (let k = 0; k < 100; k++) { const ring = k < 12 ? 1 : k < 36 ? 2 : k < 66 ? 3 : 4, n = [12, 24, 30, 34][ring - 1], idx = k - [0, 12, 36, 66][ring - 1], an = idx / n * TAU + ring * .3, r = 330 + ring * 230; if (big <= k / 100) continue;
        const x = cx + Math.cos(an) * r, y = cy + Math.sin(an) * r; X.strokeStyle = 'rgba(255,233,77,.22)'; X.lineWidth = 4; X.beginPath(); X.moveTo(cx, cy); X.lineTo(x, y); X.stroke(); glow(() => { X.beginPath(); X.arc(x, y - 40, 24, 0, TAU); X.stroke(); X.beginPath(); X.moveTo(x, y - 16); X.lineTo(x, y + 36); X.stroke(); }); }
      FR.forEach(([x, y], k) => { const lit = t > FT(k); if (sh > 0) { X.strokeStyle = `rgba(255,233,77,${.8 * sh})`; X.lineWidth = 8; X.setLineDash([24, 18]); X.lineDashOffset = -t * 120; X.beginPath(); X.moveTo(cx, cy - 200); X.lineTo(lerp(cx, x, sh), lerp(cy - 200, y - 200, sh)); X.stroke(); X.setLineDash([]); }
        stick(x, y, .75, { col: lit ? NE : 'rgba(255,233,77,.35)', arms: lit ? [2.7, 2.7] : [.2, .2] }); if (lit) moneyPill('+50 €', x, y - 420, pop(t, FT(k)), GREEN, 54); });
      stick(cx, cy + 120, 1, { arms: [.2, 2.9], bend: .1 });
      X.setTransform(SC, 0, 0, SC, 0, 0); if (t > T.ami - .1) { const v = t < T.cen ? Math.min(4, Math.floor((t - T.ami) / .22) + 1) * 50 : Math.round(lerp(200, 5000, ease(clamp((t - T.cen) / 1.2)))); nbox(540, 560, 460, 170, 'SUL CONTO', '+' + v.toLocaleString('it-IT') + ' €', 1, GREEN); } }
    else { ground(1700, .5); stick(540, 1700, .9, { arms: [.2, 1.6], bend: .2 }); X.setTransform(SC, 0, 0, SC, 0, 0); codeCard(540, 700, .95 * pop(t, C[6] + .05), t, C[6] + .15, NE); commentBox(t, T.info, 540, 1020); }
    X.setTransform(SC, 0, 0, SC, 0, 0); neonCap(t); vignette(); grain(t);
    const tr = t - C[i]; if (i > 0 && tr < .1) { X.fillStyle = `rgba(255,233,77,${(1 - tr / .1) * .18})`; X.fillRect(0, 0, W, H); }
  }
  const { EV, at } = mkEvents();
  at(0, 'boom', .6); at(.05, 'pop'); at(.2, 'pop'); for (let k = 0; k < 10; k++) at(T.spe + k * .15, 'tick', .35); at(T.zer, 'buzz', .5); C.slice(1).forEach(x => at(x, 'whoosh', .6));
  at(T.sp1 - .05, 'pop'); at(T.ben - .05, 'pop'); at(T.piz - .05, 'pop'); for (let k = 0; k < 6; k++) at(.5 + C[1] + k * .4, 'step', .25); at(T.esc, 'swoosh'); at(T.piu, 'thump', .6);
  at(T.die - .05, 'pop'); at(T.val - .1, 'swoosh'); at(T.c50 - .05, 'boom', .7); at(T.c50, 'shine');
  at(T.bud - .1, 'pop'); for (let k = 0; k < 14; k += 2) at(T.cod + k * .045, 'click', .5); at(T.cod + .65, 'ding'); at(C[4], 'pop'); at(T.cb + .05, 'ok'); at(T.cb + .1, 'coin'); at(T.g50 - .05, 'cash'); at(T.g50, 'boom', .6);
  at(T.con, 'swoosh'); for (let k = 0; k < 4; k++) { at(FT(k), 'pop'); at(FT(k) + .05, 'coin'); } at(T.cen - .2, 'riser', .5); for (let k = 0; k < 12; k++) at(T.cen + k * .09, 'tick', .4); at(T.c5k, 'boom', .8); at(T.c5k + .05, 'fanfare', .5);
  at(C[6] + .05, 'pop'); for (let k = 0; k < 14; k += 2) at(C[6] + .15 + k * .045, 'click', .4); at(T.info - .25, 'pop'); for (let k = 0; k < 4; k++) at(T.info + k * .08, 'click', .5); at(T.info + .45, 'notif');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
