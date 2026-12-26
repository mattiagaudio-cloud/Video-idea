// "Il novanta per cento delle persone sbaglia questo calcolo." — quiz in the white-stick-on-black style. Buddy UniCredit with a friend
// code, a 10 € purchase → 50 €; three friends use your code → 50 € each; "quanto hai guadagnato in tutto?" The answer is never given:
// the viewer writes it in the comments (−10 or not? 190 or 200?). Code on screen at the end.
import { clamp, lerp, X, SC, W, H, GOLD, WHITE, GREEN, RED, TAU, ease, eo, hh, pop, bg, ground, stick, txt, glowTxt, box, codeCard, posLine, card, moneyPill, groups, caps, vignette, grain, commentBox, mkEvents } from './stick.js';
const KEY = /^(novanta|cento|sbaglia|calcolo|Buddy|UniCredit|dieci|cinquanta|tre|amici|quanto|guadagnato|tutto|risposta|commenti|codice)$/i;
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = groups(TL), w = (i, re, k = 0) => { const m = L[i].words.filter(x => re.test(x.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
  const T = { nov: w(0, /novanta/), sba: w(0, /sbaglia/), acq: w(1, /acquisto/), die: w(1, /dieci/), cb: w(1, /carta/), g50: w(1, /cinquanta/), tre: w(2, /tre/), c50: w(2, /cinquanta/), dom: L[3].t0, qua: w(3, /quanto/), tut: w(3, /tutto/), ris: w(4, /risposta/), com: w(4, /commenti/), cod: w(4, /codice/) };
  const C = [0, L[1].t0 - .08, L[2].t0 - .08, L[3].t0 - .08, L[4].t0 - .08];
  const cam = (cx, cy, s) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
  const terms = t => [[T.die, '− 10 €', RED], [T.g50, '+ 50 €', GREEN], [T.c50, '+ 3 × 50 €', GREEN]].filter(([t0]) => t > t0 - .05);
  function eq(t, y, px) { const tm = terms(t); if (!tm.length) return; X.font = `${px}px 'Anton'`; const ws = tm.map(([, s]) => X.measureText(s).width), sp = px * .4, tot = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1); let x = 540 - tot / 2;
    tm.forEach(([t0, s, col], k) => { const kk = pop(t, t0 - .05); X.save(); X.translate(x + ws[k] / 2, y); X.scale(kk, kk); txt(s, 0, 0, px, col); X.restore(); x += ws[k] + sp; }); }
  function render(t) {
    let i = 0; for (let k = 0; k < C.length; k++) if (t >= C[k]) i = k; const u = t - C[i];
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    let c = [540, 960, 1 + u * .02]; L.forEach(l => { const q = t - (l.t0 - .1); if (q > 0 && q < .5) c[2] *= 1 + .05 * Math.exp(-q * 8); }); cam(...c);
    if (i === 0) { bg(t, .2); ground(1300, .5); const red = t > T.nov + .2; for (let k = 0; k < 10; k++) { const x = 90 + k * 100, wrong = red && k !== 6, kk = clamp((t - T.nov - .2 - k * .05) / .2);
        stick(x, 1300, .45, { col: wrong && kk > 0 ? RED : k === 6 && red ? GOLD : WHITE, arms: wrong && kk > 0 ? [.6, .6] : k === 6 && red ? [2.7, 2.7] : [.2, .2] }); }
      if (t > T.nov - .05) { const k = pop(t, T.nov - .05); X.save(); X.translate(540, 640); X.scale(k, k); glowTxt('90%', 0, 0, 300, RED, 50); X.restore(); }
      if (t > T.sba) { const k = pop(t, T.sba); X.save(); X.translate(540, 900); X.scale(k, k); box(0, 0, 620, 110, 20, WHITE, 6); txt('SBAGLIA QUESTO CALCOLO', 0, 4, 58, WHITE); X.restore(); } }
    else if (i === 1) { const ok = t > T.cb + .05, got = t > T.g50 - .05; bg(t, got ? .6 : .15, got ? '61,220,132' : '255,204,51'); ground(1600, .5); posLine(760, 1040, 1, ok);
      const reach = ease(clamp((t - T.acq) / .5)) * (1 - ease(clamp((t - T.cb - .2) / .3))); stick(320, 1600, 1, { arms: got ? [2.7, 2.7] : [.3, lerp(.4, 1.6, reach)], bend: .2, hold: reach > .05 ? () => { X.rotate(-.4); card(.75); } : null });
      txt('CONTO BUDDY UNICREDIT', 540, 270, 52, 'rgba(255,255,255,.75)'); eq(t, 450, 110); }
    else if (i === 2) { bg(t, .35); ground(1600, .5); stick(540, 1600, .9, { arms: [.2, 2.8], bend: .1 });
      [[200, 1550], [880, 1550], [540, 1080]].forEach(([x, y], k) => { const t0 = T.tre + k * .2; if (t < t0) return; const a = clamp((t - t0) / .25); X.strokeStyle = `rgba(255,204,51,${.7 * a})`; X.lineWidth = 6; X.setLineDash([20, 14]); X.lineDashOffset = -t * 100; X.beginPath(); X.moveTo(540, 1250); X.lineTo(lerp(540, x, a), lerp(1250, y - 250, a)); X.stroke(); X.setLineDash([]);
        stick(x, y, .6, { col: t > T.c50 ? GOLD : WHITE, arms: t > T.c50 ? [2.7, 2.7] : [.2, .2], a }); if (t > T.c50) moneyPill('+50 €', x, y - 330, pop(t, T.c50 + k * .1), GREEN, 46); });
      txt('CONTO BUDDY UNICREDIT', 540, 270, 52, 'rgba(255,255,255,.75)'); eq(t, 450, 96); }
    else if (i === 3) { bg(t, .5, '255,77,77'); eq(t, 700, 110); const k = pop(t, T.qua - .05); X.save(); X.translate(540, 1000); X.scale(k * (1 + .06 * Math.sin(t * 9)), k * (1 + .06 * Math.sin(t * 9))); glowTxt('= ?', 0, 0, 300, GOLD, 60); X.restore();
      const r = clamp((t - C[3]) / (C[4] - C[3])); X.strokeStyle = 'rgba(255,255,255,.2)'; X.lineWidth = 14; X.beginPath(); X.arc(540, 1000, 260, 0, TAU); X.stroke(); X.strokeStyle = GOLD; X.beginPath(); X.arc(540, 1000, 260, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - r)); X.stroke(); }
    else { bg(t, .3); eq(t, 380, 84); glowTxt('= ?', 540, 520, 130, GOLD, 40); commentBox(t, T.ris, 540, 780, '190? 200?'); if (t > T.cod - .1) codeCard(540, 1080, .9 * pop(t, T.cod - .1), t, T.cod); }
    X.setTransform(SC, 0, 0, SC, 0, 0); caps(t, G, KEY, i === 4 ? 1400 : i === 3 ? 1500 : 1720, 100); vignette(); grain(t);
    const tr = t - C[i]; if (i > 0 && tr < .1) { X.fillStyle = `rgba(255,255,255,${(1 - tr / .1) * .25})`; X.fillRect(0, 0, W, H); }
  }
  const { EV, at } = mkEvents();
  at(0, 'boom', .6); at(T.nov - .05, 'boom', .7); for (let k = 0; k < 10; k++) if (k !== 6) at(T.nov + .2 + k * .05, 'tick', .4); at(T.nov + .5, 'ding'); at(T.sba, 'pop'); C.slice(1).forEach(x => at(x, 'whoosh', .6));
  at(T.die - .05, 'pop'); at(T.cb + .05, 'ok'); at(T.cb + .1, 'coin'); at(T.g50 - .05, 'cash'); for (let k = 0; k < 3; k++) at(T.tre + k * .2, 'pop'); at(T.c50, 'cash'); at(T.c50 + .2, 'coin');
  at(T.dom, 'riser', .5); at(T.qua - .05, 'boom', .7); for (let k = 0; k < 8; k++) at(T.qua + k * .25, 'tick', .5); at(T.ris - .25, 'pop'); at(T.cod - .1, 'pop'); for (let k = 0; k < 14; k += 2) at(T.cod + k * .045, 'click', .4); at(T.com + .3, 'notif');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
