// "Vuoi che i tuoi soldi lavorino per te?" — white stick figures on black, motivational style. Everyone thinks you need thousands, a broker
// or an AI that trades; the first thing that works for you can be a code: Buddy UniCredit with a friend code, ≥10 € purchase → 50 €; then
// the code works in your place: shared once, +50 € per friend, up to 100 friends = 5.000 €. Code on screen, comment CTA.
import { clamp, lerp, X, SC, W, H, GOLD, WHITE, GREEN, TAU, ease, eo, hh, pop, bg, ground, stick, coinGuy, txt, glowTxt, box, codeCard, phoneLine, posLine, card, moneyPill, groups, caps, vignette, grain, commentBox, mkEvents } from './stick.js';
const KEY = /^(soldi|lavorino|migliaia|broker|intelligenza|artificiale|trading|codice|Buddy|UniCredit|carta|cinquanta|lavora|posto|condividi|volta|amico|cento|cinquemila|INFO|commenti)$/i;
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = groups(TL), w = (i, re, k = 0) => { const m = L[i].words.filter(x => re.test(x.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
  const T = { sol: w(0, /soldi/), lav: w(0, /lavorino/), mig: w(1, /migliaia/), bro: w(1, /broker/), ia: w(1, /intelligenza/), tra: w(1, /trading/), ma: L[2].t0, cod2: w(2, /codice/), bud: w(3, /Buddy/), cod: w(3, /codice/), acq: w(3, /acquisto/), cb: w(3, /carta/), g50: w(3, /cinquanta/),
    lav4: w(4, /lavora/), con: w(4, /condividi/), ami: w(4, /amico/), alt: w(4, /altri/), fino: w(4, /Fino/), cen: w(4, /cento/), c5k: w(4, /cinquemila/), info: w(5, /INFO/) };
  const C = [0, L[1].t0 - .08, L[2].t0 - .08, L[3].t0 - .08, T.acq - .25, L[4].t0 - .08, L[5].t0 - .08];
  const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
  const FR = [[220, 1180], [860, 1180], [250, 1720], [830, 1720]], FT = k => T.ami - .05 + k * .22;
  function render(t) {
    let i = 0; for (let k = 0; k < C.length; k++) if (t >= C[k]) i = k; const u = t - C[i];
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    let c = [540, 960, 1 + u * .02]; L.forEach(l => { const q = t - (l.t0 - .1); if (q > 0 && q < .5) c[2] *= 1 + .05 * Math.exp(-q * 8); });
    if (i === 5) c = [540, 1000, lerp(1.05, .62, ease(clamp((t - T.fino) / 1.2)))];
    cam(...c);
    if (i === 0) { bg(t, clamp(t / 1.5) * .6); ground(1500); stick(300, 1500, 1.25, { arms: [-.9, -.9], bend: 2.2 });
      for (let k = 0; k < 4; k++) { const x = ((t * 160 + k * 230) % 900) + 380; coinGuy(x > 1000 ? x - 900 + 380 : x, 1500, .9, t, k, 1); }
      const n = Math.min(9, Math.floor(t * 5)); for (let k = 0; k < n; k++) { X.fillStyle = k % 2 ? GOLD : '#e0b030'; X.beginPath(); X.ellipse(900, 1490 - k * 26, 70, 20, 0, 0, TAU); X.fill(); }
      if (t > T.lav) glowTxt('€', 900, 1100 - n * 26, 150 * eo(clamp((t - T.lav) / .3)), GOLD, 60); }
    else if (i === 1) { bg(t); ground(1600, .6); stick(540, 1600, .8, { arms: [.4, 2.6], bend: 1.6, look: 1 }); txt('?', 610, 1180, 120, WHITE, 'Anton');
      const dim = t > T.tra + .3 ? .3 : 1;
      if (t > T.mig - .05) { const k = pop(t, T.mig - .05); X.save(); X.globalAlpha = dim; X.translate(540, 330); X.scale(k, k); for (let j = 0; j < 5; j++) box(-60 + j * 8, -j * 26, 260, 70, 10, WHITE, 5, '#0d2a17'); txt('10.000 €', 0, 40, 62, GOLD, 'Anton'); X.restore(); }
      if (t > T.bro - .05) { const k = pop(t, T.bro - .05); X.save(); X.globalAlpha = dim; X.translate(250, 840); X.scale(k * .55, k * .55); stick(0, 300, 1, { arms: [1.3, 1.3], bend: .3, sit: .6 }); [-210, 0, 210].forEach((x, j) => { box(x + 90, -230, 180, 120, 10, WHITE, 6, '#111'); X.strokeStyle = j === 1 ? GREEN : '#ff4d4d'; X.lineWidth = 6; X.beginPath(); for (let q = 0; q < 6; q++) X.lineTo(x + 20 + q * 28, -230 + Math.sin(q * 1.7 + j + t * 3) * 30); X.stroke(); }); X.restore(); txt('BROKER', 250, 1040, 52, WHITE); }
      if (t > T.ia - .05) { const k = pop(t, T.ia - .05); X.save(); X.globalAlpha = dim; X.translate(830, 820); X.scale(k, k); box(0, 0, 190, 160, 30, WHITE, 8, '#111'); X.fillStyle = '#5cc8ff'; X.beginPath(); X.arc(-45, -10, 20, 0, TAU); X.arc(45, -10, 20, 0, TAU); X.fill(); X.strokeStyle = WHITE; X.lineWidth = 8; X.beginPath(); X.moveTo(0, -80); X.lineTo(0, -120); X.stroke(); X.beginPath(); X.arc(0, -128, 12, 0, TAU); X.stroke(); box(0, 45, 90, 16, 8, null, 0, WHITE); X.restore(); txt('IA TRADING', 830, 1040, 52, WHITE); } }
    else if (i === 2) { const lit = t > T.cod2 - .1; bg(t, lit ? clamp((t - T.cod2 + .1) / .3) : 0); X.save(); const g = X.createLinearGradient(540, 0, 540, 1500); g.addColorStop(0, 'rgba(255,255,255,.14)'); g.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = g; X.beginPath(); X.moveTo(470, 0); X.lineTo(610, 0); X.lineTo(820, 1500); X.lineTo(260, 1500); X.closePath(); X.fill(); X.restore();
      ground(1500); const up = ease(clamp((t - T.cod2 + .3) / .4)); stick(540, 1500, 1.2, { arms: [.2, lerp(.3, 3.0, up)], bend: lerp(.3, .1, up) });
      if (lit) { X.save(); X.globalCompositeOperation = 'lighter'; for (let k = 0; k < 16; k++) { const an = k / 16 * TAU + t * .3; X.strokeStyle = `rgba(255,204,51,${.18 * clamp((t - T.cod2) / .3)})`; X.lineWidth = 30; X.beginPath(); X.moveTo(540, 640); X.lineTo(540 + Math.cos(an) * 900, 640 + Math.sin(an) * 900); X.stroke(); } X.restore();
        codeCard(540, 640, .8 * pop(t, T.cod2 - .1), t, T.cod2); } }
    else if (i === 3) { bg(t, .3, '109,75,255'); const ph = ease(clamp((u - .1) / .4)); phoneLine(lerp(1400, 720, ph), 980, 1.05, t, T.cod); ground(1700, .5); stick(270, 1700, 1, { arms: [.3, lerp(.3, 1.9, ph)], bend: .2 });
      if (t > T.bud - .1) { const k = pop(t, T.bud - .1); X.save(); X.translate(540, 300); X.scale(k, k); box(0, 0, 760, 120, 60, GOLD, 6, 'rgba(255,204,51,.1)'); txt('CONTO BUDDY UNICREDIT', 0, 4, 60, GOLD); X.restore(); } }
    else if (i === 4) { const ok = t > T.cb + .05, got = t > T.g50 - .05; bg(t, got ? .8 : .2, got ? '61,220,132' : '255,204,51'); posLine(760, 1000, 1.15, ok); ground(1700, .5);
      const reach = ease(clamp((t - T.acq) / .5)) * (1 - ease(clamp((t - T.cb - .2) / .3))); stick(300, 1700, 1.05, { arms: got ? [2.8, 2.8] : [.3, lerp(.4, 1.6, reach)], bend: .2, hold: reach > .05 ? () => { X.rotate(-.4); card(.8); } : null });
      txt('ACQUISTO ≥ 10 €', 540, 300, 64, WHITE); if (got) moneyPill('+50 €', 540, 560, pop(t, T.g50 - .05), GREEN, 140); }
    else if (i === 5) { bg(t, .35); const cx = 540, cy = 1000, sh = clamp((t - T.con) / .5);
      // the 100-friend network (rings) appears from "Fino a cento"
      const big = clamp((t - T.cen + .2) / 1.2); if (big > 0) for (let k = 0; k < 100; k++) { const ring = k < 12 ? 1 : k < 36 ? 2 : k < 66 ? 3 : 4, n = [12, 24, 30, 34][ring - 1], idx = k - [0, 12, 36, 66][ring - 1], an = idx / n * TAU + ring * .3, r = 330 + ring * 230;
        const on = big > k / 100; if (!on) continue; const x = cx + Math.cos(an) * r, y = cy + Math.sin(an) * r; X.strokeStyle = 'rgba(255,204,51,.25)'; X.lineWidth = 4; X.beginPath(); X.moveTo(cx, cy); X.lineTo(x, y); X.stroke(); X.fillStyle = GOLD; X.beginPath(); X.arc(x, y - 40, 26, 0, TAU); X.fill(); X.fillRect(x - 6, y - 14, 12, 50); }
      FR.forEach(([x, y], k) => { const lit = t > FT(k); if (sh > 0) { X.strokeStyle = `rgba(255,204,51,${.8 * sh})`; X.lineWidth = 8; X.setLineDash([24, 18]); X.lineDashOffset = -t * 120; X.beginPath(); X.moveTo(cx, cy - 200); X.lineTo(lerp(cx, x, sh), lerp(cy - 200, y - 200, sh)); X.stroke(); X.setLineDash([]); }
        stick(x, y, .75, { col: lit ? GOLD : 'rgba(255,255,255,.55)', arms: lit ? [2.7, 2.7] : [.2, .2] }); if (lit) moneyPill('+50 €', x, y - 420, pop(t, FT(k)), GREEN, 54); });
      stick(cx, cy + 120, 1, { arms: [.2, 2.9], bend: .1, hold: () => { X.save(); X.shadowColor = GOLD; X.shadowBlur = 30; box(0, -40, 120, 76, 10, GOLD, 6, '#1a1405'); X.restore(); } });
      X.setTransform(SC, 0, 0, SC, 0, 0); if (t > T.ami - .1) { const v = t < T.cen ? Math.min(4, Math.floor((t - T.ami) / .22) + 1) * 50 : Math.round(lerp(200, 5000, ease(clamp((t - T.cen) / 1.4)))); X.save(); X.shadowColor = GOLD; X.shadowBlur = 40; txt(v.toLocaleString('it-IT') + ' €', 540, 280, 150, GOLD); X.restore(); } }
    else { bg(t, .4); ground(1700, .5); stick(540, 1700, .9, { arms: [.2, 1.6], bend: .2 }); X.setTransform(SC, 0, 0, SC, 0, 0); codeCard(540, 520, .95 * pop(t, C[6] + .05), t, C[6] + .15); commentBox(t, T.info, 540, 840); }
    X.setTransform(SC, 0, 0, SC, 0, 0); caps(t, G, KEY, i === 6 ? 1130 : i === 3 ? 1640 : 1560, i === 5 ? 92 : 104); vignette(); grain(t);
    const tr = t - C[i]; if (i > 0 && tr < .1) { X.fillStyle = `rgba(255,255,255,${(1 - tr / .1) * .25})`; X.fillRect(0, 0, W, H); }
  }
  const { EV, at } = mkEvents();
  at(0, 'boom', .7); at(.1, 'hum', .4); for (let k = 0; k < 8; k++) at(.2 + k * .2, 'step', .25); at(T.lav, 'shine'); C.slice(1).forEach(x => at(x, 'whoosh', .6));
  at(T.mig - .05, 'pop'); at(T.bro - .05, 'pop'); at(T.ia - .05, 'pop'); at(T.tra + .3, 'thump', .5); at(T.ma, 'riser', .5); at(T.cod2 - .1, 'boom', .8); at(T.cod2, 'shine');
  at(T.bud - .1, 'pop'); for (let k = 0; k < 14; k += 2) at(T.cod + k * .045, 'click', .5); at(T.cod + .65, 'ding'); at(T.cb + .05, 'ok'); at(T.cb + .1, 'coin'); at(T.g50 - .05, 'cash'); at(T.g50, 'boom', .6);
  at(T.con, 'swoosh'); for (let k = 0; k < 4; k++) { at(FT(k), 'pop'); at(FT(k) + .05, 'coin'); } at(T.cen - .2, 'riser', .5); for (let k = 0; k < 14; k++) at(T.cen + k * .09, 'tick', .4); at(T.c5k, 'boom', .8); at(T.c5k + .05, 'fanfare', .5);
  at(C[6] + .05, 'pop'); for (let k = 0; k < 14; k += 2) at(C[6] + .15 + k * .045, 'click', .4); at(T.info - .25, 'pop'); for (let k = 0; k < 4; k++) at(T.info + k * .08, 'click', .5); at(T.info + .45, 'notif');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
