// Wolf template v2 (8 lines: hook, hook2, normal, smart, "sai", payoff, punchline, code) with attention effects:
// punch-in on every line, cut flashes, screen shake, a living wolf; "La persona furba, invece" = golden ray burst + sparkles +
// light bulb + snap; Buddy phone; card payment with a big zoom onto the POS, speed lines, flash and a coin burst; bonus with hop,
// rays, coin rain and shake. A film passes word anchors (W), scenes s0,s1,s2,s5,s6, optional cams, overlay, shakes and events.
import { clamp, lerp, back, W as SW, H as SH, X, SC, A, wt, confetti, codeCard } from './kit.js';
import { codeEnd } from './common.js';
import { capGroups, bigCaps, movimenti } from './caps.js';
import { bg, spot, ease, phone, codeScreen, pos, cardShape, coinRain2 } from './flat.js';
import { CODE } from './shots.js';
import { imgMode } from './img.js';
import { rays, sparkles, bulb, speedLines, flash, shake, wolf, coinBurst } from './fx.js';
export function run(cfg) {
  fetch('timeline.json').then(r => r.json()).then(TL => {
    const L = TL.lines, G = capGroups(TL), A3 = Object.assign({ apr: /apre/, cod: /codice/, acq: /acquisto/, die: /dieci/, cb: /carta/ }, cfg.A3 || {});
    const T = {}; for (const [k, [li, rx]] of Object.entries(cfg.W)) T[k] = wt(L[li], rx);
    for (const [k, rx] of Object.entries(A3)) T[k] = wt(L[3], rx);
    Object.assign(T, { arr: wt(L[4], /arrivano/), b50: wt(L[4], /cinquanta/), code: wt(L[7], /codice/) });
    const C = { c1: L[1].t0 - .1, c2: L[2].t0 - .1, c3: L[3].t0 - .1, pay: T.acq - .2, c4: L[4].t0 - .1, c5: L[5].t0 - .1, c6: L[6].t0 - .1, c7: L[7].t0 - .15 };
    const ctx = { T, C, L }; if (cfg.setup) cfg.setup(ctx);
    const SHK = [[C.c3 + .05, 10], [T.cb + .1, 16], [T.b50 + .2, 26, .6], ...(cfg.shakes ? cfg.shakes(ctx) : [])];
    const CUTS = [C.c1, C.c2, C.c3, C.pay, C.c4, C.c5, C.c6];
    const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
    const seg = t => t < C.c1 ? 0 : t < C.c2 ? 1 : t < C.c3 ? 2 : t < C.pay ? 3 : t < C.c4 ? 3.5 : t < C.c5 ? 4 : t < C.c6 ? 5 : 6;
    const intro = t => t < T.apr - .25; // "La persona furba, invece,"
    function render(t) {
      let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
      X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, SW, SH);
      const s = seg(t), light = s < 3 ? 0 : s < 4 ? 1 : s < 5 ? .15 : (cfg.dark56 ? 0 : 1);
      let c = [540, 960, 1];
      if (s === 3) c = intro(t) ? [540, 1000, lerp(1.12, 1, ease(clamp((t - C.c3) / .5)))] : [540, 980, lerp(1, 1.08, ease(clamp((t - T.apr) / 4)))];
      else if (s === 3.5) { const zi = ease(clamp((t - T.die + .45) / .55)), zo = ease(clamp((t - T.cb - .45) / .5)); const z = zi * (1 - zo); c = [lerp(600, 830, z), lerp(1000, 940, z), lerp(1, 1.9, z)]; }
      else if (s === 4) { const r = ease(clamp((t - T.arr + .1) / .5)), pin = ease(clamp((t - C.c4) / 1)); c = [540, lerp(1000, 760, r), lerp(lerp(1.05, 1.2, pin), .85, r)]; }
      const cf = cfg.cams && cfg.cams[s]; if (cf) c = cf(t, ctx) || c;
      // punch-in at each line start + shake
      L.forEach(l => { const u = t - (l.t0 - .12); if (u > 0 && u < .6) c[2] *= 1 + .06 * Math.exp(-u * 8); });
      const [dx, dy] = shake(t, SHK); c[0] -= dx / c[2]; c[1] -= dy / c[2];
      cam(...c); bg(light); if (s < 3) spot(540, 800, 700, 1);
      if (s === 3) {
        if (intro(t)) { const a = clamp((t - C.c3) / .25); rays(560, 900, a, t); sparkles(t, C.c3 + .05, 540, 1150, 430, 700, 18, 1, 3);
          wolf(540, 1800, .95, { t, pop: (t - C.c3) / .35, armR: [lerp(10, 160, ease(clamp((t - C.c3) / .3))), 8, 'point'], face: { grin: 1 }, tilt: -4 });
          bulb(600, 400, (t - C.c3 - .15) / .35, t, .95); }
        else { rays(560, 900, .35, t); sparkles(t, C.c3, 540, 1150, 480, 760, 8, .7, 5); furbaPhone2(t); } }
      else if (s === 3.5) payZoom(t);
      else if (s === 4) saiBonus(t);
      else cfg['s' + s](t, ctx);
      // cut flashes
      CUTS.forEach(x => { const u = t - x; if (u > 0 && u < .2) flash(.28 * (1 - u / .2)); });
      if (s === 3 && intro(t)) flash(.7 * clamp(1 - (t - C.c3) / .25));
      X.setTransform(SC, 0, 0, SC, 0, 0);
      if (cfg.over) cfg.over(t, i, ctx);
      if (i === 4 && t > T.arr - .1) movimenti(t, T.arr, T.b50 + .25, A(t, T.arr - .1, .35), 300, 'Bonus benvenuto', '+50,00 €', cfg.row1 || 'Acquisto', '-' + (cfg.posTotal || '10,00 €'));
      if (t > T.cb + .1 && t < C.c4) confetti(t, T.cb + .1, 40);
      const cy = cfg.capY ? cfg.capY(t, i, ctx) : null;
      if (i < 7 && !window.IMGMODE) bigCaps(t, G, cfg.KEY, cy || ((i === 4 && t > T.arr) ? 1560 : (s === 3.5 ? 1560 : 1180)));
      if (i === 7) { if (cfg.end) cfg.end(t, { ...ctx, t0: L[7].t0 - .1 }); else codeEnd(t, { ...L[7], t0: T.code - .1 }, codeCard); }
      const g = X.createRadialGradient(540, 960, 520, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); X.fillStyle = g; X.fillRect(0, 0, SW, SH);
    }
    function furbaPhone2(t) { const pt = ease(clamp((t - T.apr + .2) / .35)), ph = ease(clamp((t - T.apr + .3) / .45));
      if (ph > 0) phone(lerp(1300, 830, ph), 1000 + Math.sin(t * 1.4) * 10, .78 + Math.sin(t * 2) * .008, (w, h) => codeScreen(w, h, t, T.cod, CODE), -.04 + Math.sin(t * 1.3) * .02);
      wolf(400, 1800, .95, { t, armR: [lerp(-5, 82, pt), lerp(195, 4, pt), pt > .5 ? 'point' : 'fist'], face: { grin: 1 }, gest: .6 });
      if (t > T.cod + CODE.length * .055) sparkles(t, T.cod + CODE.length * .055, 830, 1000, 260, 380, 10, 1, 7); }
    function payZoom(t) { const ok = t > T.cb + .1; pos(850, 980, 1, ok ? 'ok' : 'wait', cfg.posTotal || '10,00 €', cfg.posLabel || 'ACQUISTO'); X.fillStyle = '#2a2a2e'; X.fillRect(842, 1210, 16, 600);
      const reach = ease(clamp((t - T.die + .3) / .45)) * (1 - ease(clamp((t - T.cb - .2) / .3)));
      wolf(360, 1800, .95, { t, armR: [lerp(8, 76, reach), lerp(6, 4, reach), 'fist'], face: ok ? { grin: 1 } : {}, gest: ok ? 0 : .3, hold: reach > .05 ? () => { X.rotate(-1.4); X.translate(0, 70); cardShape('buddy', .8); } : null });
      const z = ease(clamp((t - T.die + .45) / .55)); if (!ok) speedLines(840, 960, z * .9, t);
      if (ok) { const r = clamp((t - T.cb - .1) / .6); X.strokeStyle = `rgba(34,180,98,${1 - r})`; X.lineWidth = 14; X.beginPath(); X.arc(850, 880, 120 + r * 220, 0, 7); X.stroke(); coinBurst(t, T.cb + .1, 850, 900, 16); sparkles(t, T.cb + .1, 850, 900, 300, 300, 10, 1, 9); flash(.6 * clamp(1 - (t - T.cb - .1) / .25)); } }
    function saiBonus(t) { const got = t > T.b50 + .2; if (got) { rays(540, 900, clamp((t - T.b50 - .2) / .3), t, '120,255,160'); coinRain2(t, T.b50 + .2, 34); }
      wolf(540, 1800, .95, { t, armR: got ? [150, 20, 'fist'] : [28, 148, 'point'], armL: got ? [150, 20, 'fist'] : undefined, face: got ? { grin: 1 } : t > T.arr ? { wide: 1 } : {}, tilt: -3, hop: got ? clamp((t - T.b50 - .2) / .2) : 0, gest: got ? 0 : .5 });
      if (got) { flash(.5 * clamp(1 - (t - T.b50 - .2) / .3)); sparkles(t, T.b50 + .2, 540, 1100, 450, 700, 14, 1, 11); } }
    const EV = []; const at = (t, type) => EV.push({ t, type });
    at(.05, 'whoosh'); [C.c1, C.c2, C.c5, C.c6].forEach(x => at(x, 'whoosh'));
    at(C.c3, 'shine'); at(C.c3 + .15, 'bulb'); at(C.c3 + .02, 'snap'); at(T.apr - .2, 'pop');
    for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + CODE.length * .055, 'ding');
    at(T.die - .45, 'riser'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash'); at(T.cb + .2, 'coin');
    at(C.c4, 'whoosh'); at(T.arr - .1, 'pop'); at(T.b50 + .2, 'cash'); at(T.b50 + .25, 'boom'); at(T.b50 + .4, 'coin'); at(T.b50 + .7, 'coin'); at(L[7].t0, 'whoosh'); if (cfg.end) { at(L[7].t0 + .1, 'pop'); at(L[7].t0 + .5, 'notif'); at(L[7].t1 - .2, 'swoosh'); at(L[7].t1, 'ding'); } else at(wt(L[7], /link/i), 'ding');
    if (cfg.ev) cfg.ev(at, ctx);
    EV.sort((a, b) => a.t - b.t);
    Object.assign(window, { DUR: TL.dur, render: window.IMGMODE ? imgMode(render, TL, cfg.KEY, [C.pay, T.cb + .1, T.b50 + .2], T.code - .1) : render, EV, TEXTS: () => [] });
    Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
  });
}
