// "Organizzate un viaggio con gli amici? Offriti di prenotare tu. Ti spiego perché." — wolf + normal guys. Open Buddy UniCredit with a friend
// code, book the whole trip with the Buddy card (that's your ≥10 € purchase → 50 €); friends pay you back their share and you're 50 € up;
// share your code in the group: every friend who uses it brings 50 more. Code + comment CTA. Safe-zone layout.
import { clamp, lerp, back, A, X, SC, W, H, tag, confetti } from './kit.js';
import { capGroups, bigCaps } from './caps.js';
import { ease, rr, phone, codeScreen, cardShape } from './flat.js';
import { CODE } from './shots.js';
import { wolf, flash, sparkles, rays, shake, coinBurst } from './fx.js';
import { chatScreen, billNote } from './more.js';
import { CX, cam, room, pill, bigNum, sayBubble, endCTA, vig, finish } from './duo.js';
const KEY = /^(viaggio|prenotare|Buddy|UniCredit|codice|carta|dieci|cinquanta|quota|più|gruppo|INFO|commenti)$/i;
function bookScreen(w, h, t, tPay) { const paid = t > tPay; X.fillStyle = '#f4f6fb'; X.fillRect(0, 0, w, h); X.fillStyle = '#1e40af'; X.fillRect(0, 0, w, 150); X.fillStyle = '#fff'; X.font = "40px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('Prenotazione', w / 2, 85);
  rr(24, 190, w - 48, 300, 20, '#fff', 3); X.fillStyle = '#1d1d24'; X.font = "54px 'Lilita One'"; X.fillText('✈️', w / 2, 260); X.font = "34px 'Lilita One'"; X.fillText('Volo + hotel', w / 2, 340); X.fillStyle = '#6a6a78'; X.font = "30px 'Lilita One'"; X.fillText('👥 4 persone', w / 2, 400); X.fillText('3 notti', w / 2, 450);
  X.fillStyle = '#6a6a78'; X.font = "30px 'Lilita One'"; X.fillText('Totale', w / 2, 560); X.fillStyle = '#1d1d24'; X.font = "700 62px 'JB Mono'"; X.fillText('480,00 €', w / 2, 625);
  rr(30, 700, w - 60, 110, 55, paid ? '#16a34a' : '#6d4bff', 0); X.fillStyle = '#fff'; X.font = "34px 'Lilita One'"; X.fillText(paid ? 'PAGATO ✓' : 'PAGA CON CARTA BUDDY', w / 2, 757); }
function suitcase(x, y, s, col) { X.save(); X.translate(x, y); X.scale(s, s); rr(-60, -150, 120, 150, 14, col, 6); X.strokeStyle = '#1d1d24'; X.lineWidth = 6; X.beginPath(); X.moveTo(-25, -150); X.lineTo(-25, -185); X.lineTo(25, -185); X.lineTo(25, -150); X.stroke(); X.fillStyle = '#1d1d24'; X.beginPath(); X.arc(-35, 8, 10, 0, 7); X.arc(35, 8, 10, 0, 7); X.fill(); X.restore(); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL), w = (i, re, k = 0) => { const m = L[i].words.filter(x => re.test(x.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
  const T = { via: w(0, /viaggio/), off: w(0, /Offriti/), pre0: w(0, /prenotare/), spi: w(0, /spiego/), bud: w(1, /Buddy/), cod: w(1, /codice/), pre: w(1, /prenoti/), cb: w(1, /carta/), acq: w(1, /acquisto/), g50: w(1, /cinquanta/),
    rid: w(2, /ridanno/), quo: w(2, /quota/), h50: w(2, /cinquanta/), grp: w(3, /gruppo/), pas: w(3, /passi/), ami: w(3, /amico/), alt: w(3, /altri/), end: L[4].t0, info: w(4, /INFO/) };
  const C = [0, L[1].t0 - .08, T.pre - .1, L[2].t0 - .08, L[3].t0 - .08, T.end - .08];
  const SHK = [[T.cb + .1, 12], [T.g50, 16, .4], [T.h50, 16, .4]];
  const RE = [T.ami - .1, T.ami + .25, T.alt - .1, T.alt + .2];
  const msgs = t => [{ t: T.pas - .1, text: 'Prima di partire: usate il mio codice amico ✈️ ' + CODE, me: true }, { t: RE[0], text: 'fatto 🔥', from: 'Ale', col: '#c2410c' }, { t: RE[1], text: 'anche io!', from: 'Giulia', col: '#7c3aed' }, { t: RE[2], text: 'fatto 💪', from: 'Davide', col: '#0e7490' }];
  function render(t) {
    let i = 0; for (let k = 0; k < C.length; k++) if (t >= C[k]) i = k; const u = t - C[i];
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    let c = [540, 960, 1 + u * .012]; L.forEach(l => { const q = t - (l.t0 - .1); if (q > 0 && q < .5) c[2] *= 1 + .05 * Math.exp(-q * 8); });
    const [sx, sy] = shake(t, SHK); c[0] -= sx / c[2]; c[1] -= sy / c[2]; cam(...c);
    if (i === 0) { room('#bfe3ff', '#7cc4ff', 1440, 'rgba(0,0,0,.08)'); const pl = (t * 220) % 1500 - 300; X.save(); X.translate(pl, 330); X.font = "120px 'Lilita One'"; X.textAlign = 'center'; X.fillText('✈️', 0, 0); X.restore();
      [[520, '#e0232c'], [660, '#16a34a'], [800, '#f59e0b']].forEach(([x, col], k) => { wolf(x, 1440, .34, { t: t + k, kind: 'gray', armR: [20, 10, 'open'] }); suitcase(x + 70, 1440, .7, col); });
      const up = t > T.off - .1; wolf(230, 1440, .48, { t, armR: up ? [175, -10, 'open'] : [8, 6, 'open'], face: { grin: 1, shades: 1 }, hop: up ? .25 : 0 }); suitcase(330, 1440, .7, '#6d4bff');
      X.setTransform(SC, 0, 0, SC, 0, 0); tag('VIAGGIO CON GLI AMICI', CX, 250, A(t, .05, .25), '#1e40af', 56); if (up) sayBubble('PRENOTO IO! 😎', 330, 560, (t - T.off + .1) / .3, 56, -60); if (t > T.spi - .1) pill('ECCO PERCHÉ 👇', CX, 380, back(clamp((t - T.spi + .1) / .3), 2.2), '#e0232c', 48); }
    else if (i === 1) { room('#ececf2', '#c9c9d6'); const ph = ease(clamp((u - .1) / .4)); phone(lerp(1200, 600, ph), 880, .62, (w_, h_) => codeScreen(w_, h_, t, T.cod, CODE), -.04);
      wolf(240, 1440, .5, { t, armR: [lerp(8, 70, ph), lerp(6, 4, ph), 'point'], face: { grin: 1 }, gest: .3 }); X.setTransform(SC, 0, 0, SC, 0, 0); tag('PRIMA', CX, 250, A(t, C[1], .25), '#1d1d24', 64); if (t > T.bud - .1) tag('CONTO BUDDY UNICREDIT', CX, 360, A(t, T.bud - .1, .25), '#6d4bff', 46); }
    else if (i === 2) { room('#f4f4f6', '#d6d6de'); phone(610, 860, .7, (w_, h_) => bookScreen(w_, h_, t, T.cb + .1), .03); const reach = ease(clamp((t - T.cb + .5) / .45)) * (1 - ease(clamp((t - T.cb - .3) / .3))), got = t > T.g50 - .05;
      wolf(240, 1440, .5, { t, armR: got ? [150, 20, 'fist'] : [lerp(8, 70, reach), 4, 'fist'], armL: got ? [150, 20, 'fist'] : undefined, face: { grin: 1 }, hop: got ? .35 : 0, hold: reach > .05 ? () => { X.rotate(-1.4); X.translate(0, 70); cardShape('buddy', .8); } : null });
      if (t > T.cb + .1) coinBurst(t, T.cb + .1, 610, 900, 14); X.setTransform(SC, 0, 0, SC, 0, 0); tag('PRENOTI CON LA CARTA BUDDY', CX, 250, A(t, C[2], .25), '#1d1d24', 46);
      if (got) pill('+50 €', CX, 420, back(clamp((t - T.g50 + .05) / .3), 2.2), '#16a34a', 120); }
    else if (i === 3) { room('#bfe3ff', '#7cc4ff', 1440, 'rgba(0,0,0,.08)'); [[560, 0], [700, 1], [840, 2]].forEach(([x, k]) => { const tk = T.rid + k * .2, q = clamp((t - tk) / .6); wolf(x - 40, 1440, .34, { t: t + k, kind: 'gray', armR: [lerp(10, 80, Math.min(1, q * 3)), 0, 'open'] });
        if (q > 0 && q < 1) billNote(lerp(x - 40, 300, ease(q)), lerp(1000, 900, q) - Math.sin(q * Math.PI) * 160, .5, q * 4, '120'); });
      wolf(240, 1440, .48, { t, armR: [60, -30, 'open'], face: { grin: 1, shades: t > T.h50 }, gest: .2 });
      X.setTransform(SC, 0, 0, SC, 0, 0); const back3 = Math.min(3, [0, 1, 2].filter(k => t > T.rid + k * .2 + .6).length); tag('LE QUOTE: ' + (back3 * 120) + ' / 360 €', CX, 250, A(t, C[3], .25), '#1d1d24', 48);
      if (t > T.h50 - .05) { pill('+50 € IN PIÙ', CX, 420, back(clamp((t - T.h50 + .05) / .3), 2.2), '#16a34a', 90); rays(CX, 420, .5, t, '120,255,160'); } }
    else if (i === 4) { room('#e9f7ef', '#bfe6cf'); phone(500, 900, 1.3, (w_, h_) => chatScreen(w_, h_, t, 'Barcellona 2027 ✈️', '4 partecipanti', msgs(t)), 0);
      const n = RE.filter(x => t > x).length; X.setTransform(SC, 0, 0, SC, 0, 0); tag('PASSA IL CODICE NEL GRUPPO', CX, 230, A(t, C[4], .25), '#6d4bff', 46); if (n > 0) bigNum('+' + (n * 50) + ' €', CX, 360, 96, '#16a34a', 30, back(clamp((t - RE[n - 1]) / .25), 2.4));
      cam(540, 960, 1); wolf(150, 1460, .36, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1, shades: 1 } }); }
    else { room('#2a1f4a', '#120c24', 1440, 'rgba(255,255,255,.05)'); wolf(200, 1440, .45, { t, armR: [80, 6, 'point'], face: { grin: 1, shades: 1 }, gest: .4 }); X.setTransform(SC, 0, 0, SC, 0, 0); endCTA(t, C[5], T.info, 470, 760); }
    X.setTransform(SC, 0, 0, SC, 0, 0); bigCaps(t, G, KEY, 1250, 104); vig(.3);
    const tr = t - C[i]; if (i > 0 && tr < .1) { X.fillStyle = `rgba(255,255,255,${(1 - tr / .1) * .3})`; X.fillRect(0, 0, W, H); }
  }
  const EV = [], at = (t, type, v) => EV.push({ t: +t.toFixed(3), type, ...(v !== undefined ? { v } : {}) });
  at(0, 'whoosh'); at(.05, 'pop'); at(T.off - .1, 'boing', .6); at(T.spi - .1, 'pop'); C.slice(1).forEach(x => at(x, 'whoosh'));
  at(T.bud - .1, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .04, 'click'); at(T.cod + CODE.length * .04, 'ding'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash'); at(T.g50 - .05, 'boom'); at(T.g50, 'cash');
  [0, 1, 2].forEach(k => { at(T.rid + k * .2, 'swoosh'); at(T.rid + k * .2 + .6, 'coin'); }); at(T.h50 - .05, 'cash'); at(T.h50, 'boom');
  at(T.pas - .1, 'notif'); RE.forEach(x => { at(x, 'notif', .6); at(x + .05, 'coin'); });
  at(C[5] + .1, 'pop'); at(T.info - .25, 'pop'); for (let k = 0; k < 4; k++) at(T.info + k * .08, 'click'); at(T.info + .45, 'notif');
  finish(TL.dur, render, EV);
});
