// "Il tuo amico compie diciotto anni e non sai cosa portargli? Ti dico la mossa furba." — wolf + normal guy series. First you open Buddy
// UniCredit with a friend code and make a ≥10 € purchase with the Buddy card (50 € for you); at the party you pass your code: he opens the
// account, makes his purchase and gets 50 €, and you get 50 more. "La sorpresa più furba dell'anno". Code + comment CTA. Safe-zone layout.
import { clamp, lerp, back, A, X, SC, W, H, tag, confetti } from './kit.js';
import { capGroups, bigCaps } from './caps.js';
import { ease, rr, phone, codeScreen, pos, cardShape } from './flat.js';
import { CODE } from './shots.js';
import { wolf, flash, sparkles, rays, shake, coinBurst } from './fx.js';
import { cake, gift, saldoScreen } from './more.js';
import { CX, cam, room, pill, bigNum, sayBubble, endCTA, vig, finish } from './duo.js';
const KEY = /^(diciotto|portargli|furba|Buddy|UniCredit|codice|dieci|carta|cinquanta|festa|sorpresa|furba|tutti|due|INFO|commenti)$/i;
function balloons(t, a = 1) { [[110, 300, '#e0232c'], [830, 260, '#2f6bff'], [180, 520, '#f4c518'], [790, 520, '#16a34a']].forEach(([x, y, c], k) => { const yy = y + Math.sin(t * 1.5 + k) * 14; X.save(); X.globalAlpha = a; X.strokeStyle = 'rgba(0,0,0,.35)'; X.lineWidth = 3; X.beginPath(); X.moveTo(x, yy + 60); X.quadraticCurveTo(x + 15, yy + 140, x, yy + 220); X.stroke(); X.fillStyle = c; X.beginPath(); X.ellipse(x, yy, 48, 60, 0, 0, 7); X.fill(); X.lineWidth = 5; X.strokeStyle = '#1d1d24'; X.stroke(); X.restore(); }); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL), w = (i, re, k = 0) => { const m = L[i].words.filter(x => re.test(x.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
  const T = { d18: w(0, /diciotto/), cos: w(0, /cosa/), fur: w(0, /furba/), bud: w(1, /Buddy/), cod: w(1, /codice/), acq: w(1, /acquisto/), cb: w(1, /carta/), g50: w(1, /cinquanta/),
    fes: L[2].t0, pas: w(2, /passi/), apr: w(2, /apre/), pre: w(2, /prende/), h50: w(2, /cinquanta/), alt: w(2, /altri/), y50: w(2, /cinquanta/, 1), sor: L[3].t0, tut: w(3, /tutti/), end: L[4].t0, info: w(4, /INFO/) };
  const C = [0, L[1].t0 - .08, T.acq - .25, T.fes - .08, T.sor - .08, T.end - .08];
  const SHK = [[T.g50, 16, .4], [T.h50, 12], [T.y50, 16, .4]];
  function render(t) {
    let i = 0; for (let k = 0; k < C.length; k++) if (t >= C[k]) i = k; const u = t - C[i];
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    let c = [540, 960, 1 + u * .012]; L.forEach(l => { const q = t - (l.t0 - .1); if (q > 0 && q < .5) c[2] *= 1 + .05 * Math.exp(-q * 8); });
    const [sx, sy] = shake(t, SHK); c[0] -= sx / c[2]; c[1] -= sy / c[2]; cam(...c);
    if (i === 0) { room('#3b2a63', '#1a1233', 1440, 'rgba(255,255,255,.06)'); balloons(t); X.save(); X.translate(CX, 560); X.scale(1.6, 1.6); cake(0, 0, 1, 1); X.restore(); bigNum('18', CX, 420, 120, '#f4c518', 30, back(clamp((t - T.d18 + .05) / .3), 2.2));
      wolf(700, 1440, .48, { t, kind: 'gray', armR: [150, -160, 'open'], tilt: -8 }); // the normal guy, unsure
      if (t > T.cos - .1) sayBubble('COSA GLI PORTO? 🤔', 600, 760, (t - T.cos + .1) / .3, 48, 60);
      if (t > T.fur - .3) { const k = ease(clamp((t - T.fur + .3) / .4)); wolf(lerp(-200, 220, k), 1440, .5, { t, armR: [150, -150, 'point'], face: { grin: 1, shades: 1 }, walk: k < 1 ? t * 8 : undefined }); }
      X.setTransform(SC, 0, 0, SC, 0, 0); if (t > T.fur - .05) tag('LA MOSSA FURBA', CX, 250, A(t, T.fur - .05, .25), '#6d4bff', 60); }
    else if (i === 1) { room('#ececf2', '#c9c9d6'); const ph = ease(clamp((u - .1) / .4)); phone(lerp(1200, 600, ph), 880, .62, (w_, h_) => codeScreen(w_, h_, t, T.cod, CODE), -.04);
      wolf(240, 1440, .5, { t, armR: [lerp(8, 70, ph), lerp(6, 4, ph), 'point'], face: { grin: 1 }, gest: .3 }); X.setTransform(SC, 0, 0, SC, 0, 0); tag('PRIMA TU', CX, 250, A(t, C[1], .25), '#1d1d24', 64); if (t > T.bud - .1) tag('CONTO BUDDY UNICREDIT', CX, 360, A(t, T.bud - .1, .25), '#6d4bff', 46); }
    else if (i === 2) { room('#f4f4f6', '#d6d6de'); const ok = t > T.cb + .1, got = t > T.g50 - .05; pos(640, 920, 1.1, ok ? 'ok' : 'wait', '10,00 €', 'TOTALE'); X.fillStyle = '#2a2a2e'; X.fillRect(632, 1180, 16, 300);
      const reach = ease(clamp((t - T.acq + .1) / .45)) * (1 - ease(clamp((t - T.cb - .2) / .3)));
      wolf(250, 1440, .52, { t, armR: got ? [150, 20, 'fist'] : [lerp(8, 76, reach), lerp(6, 4, reach), 'fist'], armL: got ? [150, 20, 'fist'] : undefined, face: ok ? { grin: 1 } : {}, hop: got ? .4 : 0, hold: reach > .05 ? () => { X.rotate(-1.4); X.translate(0, 70); cardShape('buddy', .8); } : null });
      if (ok) coinBurst(t, T.cb + .1, 640, 840, 16); X.setTransform(SC, 0, 0, SC, 0, 0); tag('ACQUISTO ≥ 10 €', CX, 250, A(t, C[2], .25), '#1d1d24', 60);
      if (got) pill('+50 € PER TE', CX, 450, back(clamp((t - T.g50 + .05) / .3), 2.2), '#16a34a', 90); }
    else if (i === 3) { room('#3b2a63', '#1a1233', 1440, 'rgba(255,255,255,.06)'); balloons(t, .6);
      const hand = ease(clamp((t - T.pas + .1) / .4)); wolf(230, 1440, .48, { t, armR: [lerp(8, 80, hand), 0, 'open'], face: { grin: 1 } }); wolf(720, 1440, .48, { t, kind: 'gray', armR: t > T.h50 ? [150, -160, 'open'] : [40, 10, 'open'], armL: t > T.h50 ? [150, -160, 'open'] : undefined, hop: t > T.h50 ? .3 : 0 });
      // the code card travels from the wolf to the friend
      if (hand > 0 && t < T.apr + .3) { const k = ease(clamp((t - T.pas) / .7)); X.save(); X.translate(lerp(330, 600, k), lerp(820, 760, k) - Math.sin(k * Math.PI) * 120); X.rotate(-.2 + k * .3); rr(-110, -40, 220, 80, 14, '#fff', 5); X.fillStyle = '#6d4bff'; X.font = "28px 'JB Mono'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('B2601…', 0, 2); X.restore(); }
      if (t > T.apr - .2) phone(720, 600, .45, (w_, h_) => saldoScreen(w_, h_, t, t > T.h50 ? 50 : 0, 'show'), .05);
      X.setTransform(SC, 0, 0, SC, 0, 0); tag('ALLA FESTA', CX, 250, A(t, C[3], .25), '#e0232c', 60);
      if (t > T.h50 - .05) pill('+50 € A LUI', 640, 380, back(clamp((t - T.h50 + .05) / .3), 2.2), '#16a34a', 54, '#fff', .05);
      if (t > T.y50 - .05) pill('+50 € A TE', 300, 380, back(clamp((t - T.y50 + .05) / .3), 2.2), '#16a34a', 54, '#fff', -.05); }
    else if (i === 4) { room('#3b2a63', '#1a1233', 1440, 'rgba(255,255,255,.06)'); balloons(t); rays(CX, 520, .6, t, '255,210,80'); confetti(t, C[4], 40);
      wolf(260, 1440, .48, { t, armR: [150, -150, 'fist'], armL: [150, -150, 'fist'], face: { grin: 1, shades: 1 }, hop: .3 }); wolf(700, 1440, .48, { t: t + 1, kind: 'gray', armR: [150, -160, 'open'], armL: [150, -160, 'open'], hop: .3 });
      X.setTransform(SC, 0, 0, SC, 0, 0); bigNum('50 € + 50 €', CX, 470, 120, '#ffc94d', 40, back(clamp((t - C[4] - .05) / .3), 2)); if (t > T.tut - .1) pill('VINCETE IN DUE', CX, 620, back(clamp((t - T.tut + .1) / .3), 2.2), '#e0232c', 56); }
    else { room('#2a1f4a', '#120c24', 1440, 'rgba(255,255,255,.05)'); wolf(200, 1440, .45, { t, armR: [80, 6, 'point'], face: { grin: 1, shades: 1 }, gest: .4 }); X.setTransform(SC, 0, 0, SC, 0, 0); endCTA(t, C[5], T.info, 470, 760); }
    X.setTransform(SC, 0, 0, SC, 0, 0); bigCaps(t, G, KEY, 1250, 104); vig(.3);
    const tr = t - C[i]; if (i > 0 && tr < .1) { X.fillStyle = `rgba(255,255,255,${(1 - tr / .1) * .3})`; X.fillRect(0, 0, W, H); }
  }
  const EV = [], at = (t, type, v) => EV.push({ t: +t.toFixed(3), type, ...(v !== undefined ? { v } : {}) });
  at(0, 'pop'); at(T.d18 - .05, 'ding'); at(T.cos - .1, 'pop'); at(T.fur - .3, 'whoosh'); at(T.fur - .05, 'pop'); C.slice(1).forEach(x => at(x, 'whoosh'));
  at(T.bud - .1, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .04, 'click'); at(T.cod + CODE.length * .04, 'ding'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash'); at(T.g50 - .05, 'boom'); at(T.g50, 'cash');
  at(T.pas, 'swoosh'); at(T.apr - .2, 'pop'); at(T.h50 - .05, 'cash'); at(T.y50 - .05, 'cash'); at(T.y50, 'boom'); at(C[4], 'fanfare'); at(T.tut - .1, 'pop');
  at(C[5] + .1, 'pop'); at(T.info - .25, 'pop'); for (let k = 0; k < 4; k++) at(T.info + k * .08, 'click'); at(T.info + .45, 'notif');
  finish(TL.dur, render, EV);
});
