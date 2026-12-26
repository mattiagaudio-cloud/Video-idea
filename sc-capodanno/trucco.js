// "Il trucco della spesa" — 20-second wolf format built on what converts: the expense + 50 € in the first sentence, the friend code on
// screen, ≥10 € purchase on the POS, the movements list (-X / +50), the payoff maths, +50 € per friend, and a comment CTA ("scrivi INFO").
// 6 lines: L0 hook (expense + 50), L1 "esiste una banca… codice amico", L2 "paghi X con la sua carta… cinquanta", L3 payoff, L4 friends, L5 CTA.
// A video passes: KEY, label (top tag), ctx(t) background, obj(t, s) the expense object, total ('10,00 €'), row ('Benzina'), payoff(t, T) art.
import { clamp, lerp, back, W as SW, H as SH, X, SC, A, wt, tag, GREEN, codeCard, bubble } from './kit.js';
import { capGroups, bigCaps, movimenti } from './caps.js';
import { ease, phone, codeScreen, pos, cardShape, coinRain2, rr, INK } from './flat.js';
import { CODE, friends, stamp } from './shots.js';
import { rays, sparkles, speedLines, flash, shake, wolf, coinBurst, burst } from './fx.js';
export function run(cfg) {
  fetch('timeline.json').then(r => r.json()).then(TL => {
    const L = TL.lines, G = capGroups(TL);
    const T = { c50: wt(L[0], /cinquanta/), ban: wt(L[1], /Buddy/), cod: wt(L[1], /codice/), pag: wt(L[2], /paghi/), cb: wt(L[2], /carta/), g50: wt(L[2], /cinquanta/), ami: wt(L[4], /amico/), alt: wt(L[4], /altri/), info: wt(L[5], /INFO/) };
    Object.assign(T, cfg.W ? Object.fromEntries(Object.entries(cfg.W).map(([k, [li, rx]]) => [k, wt(L[li], rx)])) : {});
    const C = [0, L[1].t0 - .1, L[2].t0 - .1, T.cb + .9, L[3].t0 - .1, L[4].t0 - .1, L[5].t0 - .1]; // 3 = movements panel inside L2
    const FT = k => T.ami - .05 + k * .3, SHK = [[0, 14, .3], [T.c50 - .05, 26, .5], [T.cb + .1, 16], [T.g50 + .1, 20, .5]];
    const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
    const ctx = { T, L, C, FT };
    function render(t) {
      let i = 0; for (let k = 0; k < C.length; k++) if (t >= C[k]) i = k;
      X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, SW, SH);
      let c = [540, 960, 1];
      if (i === 0) c = [540, lerp(1060, 980, ease(clamp(t / 1.2))), lerp(1.18, 1, ease(clamp(t / .5))) * (t > T.c50 - .1 ? lerp(1, 1.08, ease(clamp((t - T.c50) / .4))) : 1)];
      if (i === 2) { const z = ease(clamp((t - T.pag + .2) / .5)) * (1 - ease(clamp((t - T.cb - .5) / .4))); c = [lerp(600, 830, z), lerp(1000, 940, z), lerp(1, 1.7, z)]; }
      L.forEach(l => { const u = t - (l.t0 - .12); if (u > 0 && u < .6) c[2] *= 1 + .06 * Math.exp(-u * 8); });
      const [dx, dy] = shake(t, SHK); c[0] -= dx / c[2]; c[1] -= dy / c[2]; cam(...c);
      if (i === 0) { cfg.ctx(t); const hot = t > T.c50 - .05; cfg.obj(t, 1);
        wolf(250, 1800, .9, { t, armR: hot ? [150, 20, 'fist'] : [70, 40, 'point'], armL: hot ? [150, 20, 'fist'] : [8, 6, 'open'], face: hot ? { grin: 1 } : { wide: 1 }, hop: hot ? clamp((t - T.c50) / .2) : 0, tilt: hot ? 0 : -4 });
        if (hot) { rays(540, 760, clamp((t - T.c50) / .3) * .7, t, '120,255,160'); X.setTransform(SC, 0, 0, SC, 0, 0); const k = back(clamp((t - T.c50 + .05) / .3), 2.2);
          X.save(); X.translate(560, 720); X.rotate(-.06); X.scale(k, k); rr(-300, -120, 600, 240, 50, '#16a34a', 8); X.fillStyle = '#fff'; X.font = "170px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('+50 €', 0, 8); X.restore();
          coinBurst(t, T.c50, 560, 720, 18); sparkles(t, T.c50, 560, 720, 360, 200, 10, 1, 3); flash(.55 * clamp(1 - (t - T.c50) / .25)); } }
      else if (i === 1) { bgGrad('#ececf2', '#c9c9d6'); const ph = ease(clamp((t - C[1] - .1) / .4)); if (ph > 0) phone(lerp(1300, 820, ph), 1000 + Math.sin(t * 1.4) * 10, .8, (w, h) => codeScreen(w, h, t, T.cod, CODE), -.04);
        wolf(360, 1800, .95, { t, armR: [lerp(-5, 82, ph), lerp(195, 4, ph), 'point'], face: { grin: 1 }, gest: .5 }); if (t > T.cod + CODE.length * .04) sparkles(t, T.cod + CODE.length * .04, 820, 1000, 260, 380, 10, 1, 7); }
      else if (i === 2) { bgGrad('#f4f4f6', '#d6d6de'); const ok = t > T.cb + .1; pos(850, 980, 1, ok ? 'ok' : 'wait', cfg.total, cfg.posLabel || 'TOTALE'); X.fillStyle = '#2a2a2e'; X.fillRect(842, 1210, 16, 600);
        const reach = ease(clamp((t - T.pag + .1) / .45)) * (1 - ease(clamp((t - T.cb - .2) / .3)));
        wolf(360, 1800, .95, { t, armR: [lerp(8, 76, reach), lerp(6, 4, reach), 'fist'], face: ok ? { grin: 1 } : {}, gest: ok ? 0 : .3, hold: reach > .05 ? () => { X.rotate(-1.4); X.translate(0, 70); cardShape('buddy', .8); } : null });
        if (!ok) speedLines(840, 960, ease(clamp((t - T.pag) / .5)) * .9, t);
        if (ok) { const r = clamp((t - T.cb - .1) / .6); X.strokeStyle = `rgba(34,180,98,${1 - r})`; X.lineWidth = 14; X.beginPath(); X.arc(850, 880, 120 + r * 220, 0, 7); X.stroke(); coinBurst(t, T.cb + .1, 850, 900, 16); flash(.5 * clamp(1 - (t - T.cb - .1) / .25)); } }
      else if (i === 3) { bgGrad('#1c1c24', '#0c0c10'); const got = t > T.g50 + .1; if (got) { rays(540, 900, clamp((t - T.g50 - .1) / .3) * .8, t, '120,255,160'); coinRain2(t, T.g50 + .1, 30); }
        wolf(540, 1800, .95, { t, armR: got ? [150, 20, 'fist'] : [28, 148, 'point'], armL: got ? [150, 20, 'fist'] : undefined, face: got ? { grin: 1 } : { wide: 1 }, hop: got ? clamp((t - T.g50) / .2) : 0 }); }
      else if (i === 4) { cfg.ctx(t); cfg.payoff(t, ctx); }
      else if (i === 5) { bgGrad('#ececf2', '#c9c9d6'); friends(t, FT, 4, [[150, 1450], [380, 1520], [700, 1520], [930, 1450]]); wolf(540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) }, hop: t > FT(3) ? .5 : 0 }); }
      else { bgGrad('#2a1f4a', '#120c24'); wolf(540, 1850, .9, { t, armR: [80, 6, 'point'], face: { grin: 1 }, gest: .4 }); }
      X.setTransform(SC, 0, 0, SC, 0, 0);
      if (i === 0 && t < T.c50 - .05) tag(cfg.label, 540, 270, A(t, .05, .25), cfg.labelCol || '#1d1d24', 80);
      if (i === 1 && t > T.ban - .1) tag('CONTO BUDDY UNICREDIT', 540, 300, A(t, T.ban - .1, .3), '#6d4bff', 64);
      if (i === 2) tag('ACQUISTO ≥ 10 €', 540, 300, A(t, C[2], .3), '#1d1d24', 76);
      if (i === 3) movimenti(t, C[3] + .1, T.g50 + .15, A(t, C[3], .35), 300, 'Codice amico', '+50,00 €', cfg.row, '-' + cfg.total);
      if (i === 4) cfg.over && cfg.over(t, ctx);
      if (i === 5) { tag('+50 € PER OGNI AMICO', 540, 300, A(t, FT(0), .3), GREEN, 76); }
      if (i === 6) { codeCard(540, 560, .95, A(t, C[6], .35), t, C[6] + .1);
        const b = A(t, T.info - .25, .3); if (b > 0) { const k = back(clamp(b), 2); X.save(); X.translate(540, 900); X.scale(k, k); rr(-360, -70, 720, 140, 70, '#ffffff', 6); X.fillStyle = '#1d1d24'; X.font = "54px 'Lilita One'"; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText('💬', -320, 4);
          const msg = 'INFO', n = Math.max(0, Math.min(4, Math.floor((t - T.info) / .08))); X.font = "700 60px 'JB Mono'"; X.fillText(msg.slice(0, n) + ((t * 2) % 1 < .5 ? '|' : ''), -220, 6); rr(200, -45, 130, 90, 45, '#fe2c55', 0); X.fillStyle = '#fff'; X.font = "40px 'Lilita One'"; X.textAlign = 'center'; X.fillText('➤', 265, 4); X.restore(); } }
      if (i < 6) bigCaps(t, G, cfg.KEY, i === 1 || i === 3 ? 1180 : 1560, i === 5 ? 120 : 150); else bigCaps(t, G, cfg.KEY, 1250, 120);
      const g = X.createRadialGradient(540, 960, 520, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.3)'); X.fillStyle = g; X.fillRect(0, 0, SW, SH);
    }
    function bgGrad(a, b) { const g = X.createLinearGradient(0, -200, 0, 2100); g.addColorStop(0, a); g.addColorStop(1, b); X.fillStyle = g; X.fillRect(-900, -900, 2900, 3600); }
    const EV = [], at = (t, type, v) => EV.push({ t: +t.toFixed(3), type, ...(v !== undefined ? { v } : {}) });
    at(0, 'boom'); at(.05, 'whoosh'); at(T.c50 - .05, 'cash'); at(T.c50, 'boom'); at(T.c50 + .2, 'coin'); C.slice(1).forEach(x => at(x, 'whoosh')); at(T.ban - .1, 'pop');
    for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .04, 'click'); at(T.cod + CODE.length * .04, 'ding'); at(T.pag - .2, 'riser'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash');
    at(C[3] + .1, 'pop'); at(T.g50 + .1, 'cash'); at(T.g50 + .15, 'boom'); at(T.g50 + .4, 'coin'); for (let k = 0; k < 4; k++) { at(FT(k), 'pop'); at(FT(k) + .08, 'coin'); }
    at(C[6] + .1, 'pop'); at(T.info - .25, 'pop'); for (let k = 0; k < 4; k++) at(T.info + k * .08, 'click'); at(T.info + .45, 'notif');
    if (cfg.ev) cfg.ev(at, ctx); EV.sort((a, b) => a.t - b.t);
    Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
    Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
  });
}
