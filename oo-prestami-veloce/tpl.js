// Shared run loop for the wolf videos (8 lines: hook, hook2, normal, smart, "sai", payoff, punchline, code).
// A film passes W (word anchors), scenes s0,s1,s2,s5,s6 (world space), optional cams, overlay and extra events.
import { clamp, lerp, W as SW, H as SH, X, SC, A, wt, confetti, codeCard } from './kit.js';
import { codeEnd } from './common.js';
import { capGroups, bigCaps, movimenti } from './caps.js';
import { bg, spot, ease } from './flat.js';
import { CODE, furbaPhone, payShot, saiShot } from './shots.js';
export function run(cfg) {
  fetch('timeline.json').then(r => r.json()).then(TL => {
    const L = TL.lines, G = capGroups(TL);
    const T = {}; for (const [k, [li, rx]] of Object.entries(cfg.W)) T[k] = wt(L[li], rx);
    Object.assign(T, { apr: wt(L[3], /apre/), cod: wt(L[3], /codice/), acq: wt(L[3], /acquisto/), die: wt(L[3], /dieci/), cb: wt(L[3], /carta/), arr: wt(L[4], /arrivano/), b50: wt(L[4], /cinquanta/), code: wt(L[7], /codice/) });
    const C = { c1: L[1].t0 - .1, c2: L[2].t0 - .1, c3: L[3].t0 - .1, pay: T.acq - .2, c4: L[4].t0 - .1, c5: L[5].t0 - .1, c6: L[6].t0 - .1, c7: L[7].t0 - .15 };
    const ctx = { T, C, L }; if (cfg.setup) cfg.setup(ctx);
    const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
    const seg = t => t < C.c1 ? 0 : t < C.c2 ? 1 : t < C.c3 ? 2 : t < C.pay ? 3 : t < C.c4 ? 3.5 : t < C.c5 ? 4 : t < C.c6 ? 5 : 6;
    function render(t) {
      let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
      X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, SW, SH);
      const s = seg(t), light = s < 3 ? 0 : s < 4 ? 1 : s < 5 ? 0 : (cfg.dark56 ? 0 : 1);
      let c = [540, 960, 1];
      if (s === 3) { const u = ease(clamp((t - C.c3) / 4)); c = [540, 980, lerp(1, 1.08, u)]; }
      else if (s === 3.5) c = [580, 1000, 1];
      else if (s === 4) { const r = ease(clamp((t - T.arr + .1) / .5)); c = [540, lerp(1000, 760, r), lerp(1.15, .85, r)]; }
      const cf = cfg.cams && cfg.cams[s]; if (cf) c = cf(t, ctx) || c;
      cam(...c); bg(light); if (s < 3) spot(540, 800, 700, 1);
      if (s === 3) furbaPhone(t, T.apr, T.cod); else if (s === 3.5) payShot(t, T.die - .3, T.cb + .1); else if (s === 4) saiShot(t, T.arr); else cfg['s' + s](t, ctx);
      X.setTransform(SC, 0, 0, SC, 0, 0);
      if (cfg.over) cfg.over(t, i, ctx);
      if (i === 4 && t > T.arr - .1) movimenti(t, T.arr, T.b50 + .25, A(t, T.arr - .1, .35), 300, 'Bonus benvenuto', '+50,00 €', 'Acquisto');
      if (t > T.cb + .1 && t < C.c4) confetti(t, T.cb + .1, 30);
      const cy = cfg.capY ? cfg.capY(t, i, ctx) : null;
      if (i < 7) bigCaps(t, G, cfg.KEY, cy || ((i === 4 && t > T.arr) ? 1560 : 1180));
      if (i === 7) codeEnd(t, { ...L[7], t0: T.code - .1 }, codeCard);
      const g = X.createRadialGradient(540, 960, 520, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); X.fillStyle = g; X.fillRect(0, 0, SW, SH);
    }
    const EV = []; const at = (t, type) => EV.push({ t, type });
    at(.05, 'whoosh'); [C.c1, C.c2, C.c3, C.pay, C.c5, C.c6].forEach(x => at(x, 'whoosh')); at(T.apr - .2, 'pop');
    for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + CODE.length * .055, 'ding'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash');
    at(C.c4, 'thud'); at(T.arr - .1, 'whoosh'); at(T.b50 + .25, 'cash'); at(L[7].t0, 'whoosh'); at(wt(L[7], /link/i), 'ding');
    if (cfg.ev) cfg.ev(at, ctx);
    { const t3 = L[3].t0; for (let k = EV.length - 1; k >= 0; k--) if (EV[k].t > t3 - .6 && EV[k].t < t3 - .05 && !(EV[k].type === "whoosh" && Math.abs(EV[k].t - C.c3) < .01)) EV.splice(k, 1); }
    EV.sort((a, b) => a.t - b.t); for (let k = EV.length - 1; k > 0; k--) if (EV[k].type === EV[k - 1].type && EV[k].t - EV[k - 1].t < .12) EV.splice(k, 1);
    Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
    Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
  });
}
