// "Ma come ho fatto ad accumulare cinquemila euro a diciotto anni... senza lavorare?" — the wolf (furbo) tells a normal guy how: on his 18th
// birthday Buddy UniCredit with a friend code + a 10 € purchase with the Buddy card = 50 €; then the code in the class group chat, +50 € per
// friend; class, calcetto, gym, cousins… 100 friends = 5.000 €. Code on screen, comment CTA. TikTok safe zone respected.
import { clamp, lerp, back, A, X, SC, W, H, tag } from './kit.js';
import { capGroups, bigCaps } from './caps.js';
import { ease, rr, phone, codeScreen, pos, cardShape } from './flat.js';
import { CODE } from './shots.js';
import { wolf, flash, sparkles, rays, shake, coinBurst } from './fx.js';
import { chatScreen, cake, saldoScreen } from './more.js';
import { CX, cam, room, pill, bigNum, sayBubble, miniPerson, endCTA, vig, finish } from './duo.js';
const KEY = /^(cinquemila|diciotto|lavorare|Buddy|UniCredit|codice|dieci|Cinquanta|furba|classe|cinquanta|cento|INFO|commenti|calcetto|palestra|cugini)$/i;
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL), w = (i, re, k = 0) => { const m = L[i].words.filter(x => re.test(x.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
  const T = { c5k: w(0, /cinquemila/), d18: w(0, /diciotto/), sen: w(0, /senza/), lav: w(0, /lavorare/), gio: L[1].t0, bud: w(1, /Buddy/), cod: w(1, /codice/), acq: w(1, /acquisto/), cb: w(1, /carta/), g50: w(1, /Cinquanta/),
    mos: L[2].t0, fur: w(2, /furba/), grp: w(2, /gruppo/), ami: w(2, /amico/), alt: w(2, /altri/), cla: L[3].t0, cal: w(3, /calcetto/), pal: w(3, /palestra/), cug: w(3, /cugini/), cen: w(3, /cento/), c5k2: w(3, /cinquemila/), end: L[4].t0, info: w(4, /INFO/) };
  const C = [0, T.gio - .08, T.acq - .25, T.mos - .08, T.cla - .08, T.end - .08];
  const SHK = [[T.c5k, 16, .35], [T.cb + .1, 12], [T.g50, 18, .45], [T.c5k2, 22, .5]];
  // group chat: replies arrive one by one, each = +50
  const RE = [T.ami - .1, T.ami + .25, T.alt, T.alt + .3].map((x, k) => x);
  const msgs = t => [{ t: T.grp - .1, text: 'Ragazzi usate il mio codice amico 😎 ' + CODE, me: true }, { t: RE[0], text: 'fatto! 🔥', from: 'Gio', col: '#c2410c' }, { t: RE[1], text: 'anche io', from: 'Sara', col: '#7c3aed' }, { t: RE[2], text: 'preso 💪', from: 'Luca', col: '#0e7490' }, { t: RE[3], text: 'mandalo anche a mio fratello', from: 'Marti', col: '#be185d' }];
  function render(t) {
    let i = 0; for (let k = 0; k < C.length; k++) if (t >= C[k]) i = k; const u = t - C[i];
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    let c = [540, 960, 1 + u * .012]; L.forEach(l => { const q = t - (l.t0 - .1); if (q > 0 && q < .5) c[2] *= 1 + .05 * Math.exp(-q * 8); });
    const [sx, sy] = shake(t, SHK); c[0] -= sx / c[2]; c[1] -= sy / c[2]; cam(...c);
    if (i === 0) { room('#2a1f4a', '#120c24', 1440, 'rgba(255,255,255,.05)'); rays(CX, 420, .5, t, '255,201,77');
      wolf(250, 1440, .52, { t, armR: [150, -150, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1, shades: 1 }, gest: .2 });
      wolf(700, 1440, .48, { t, kind: 'gray', armR: t > T.sen ? [160, -170, 'open'] : [8, 6, 'open'], armL: t > T.sen ? [160, -170, 'open'] : [8, 6, 'open'], hop: t > T.lav ? .3 : 0 });
      X.setTransform(SC, 0, 0, SC, 0, 0); const v = Math.round(lerp(0, 5000, ease(clamp((t - .05) / (T.c5k + .3)))));
      bigNum(v.toLocaleString('it-IT') + ' €', CX, 330, 170, '#ffc94d', 50, back(clamp(t / .3), 2)); if (t > T.d18 - .05) pill('A 18 ANNI', CX, 480, back(clamp((t - T.d18 + .05) / .3), 2.2), '#e0232c', 60);
      if (t > T.sen - .05) sayBubble('SENZA LAVORARE?!', 660, 660, (t - T.sen + .05) / .3, 54, 40); if (t > T.c5k) sparkles(t, T.c5k, CX, 330, 330, 90, 10, 1, 4); }
    else if (i === 1) { room('#fff4d6', '#ffd98a'); const ph = ease(clamp((t - T.bud + .5) / .4));
      tag('IL GIORNO DEI 18 ANNI', CX, 260, A(t, C[1], .25), '#e0232c', 56); X.save(); X.translate(240, 640); X.scale(1.4, 1.4); cake(0, 0, 1, 1); X.restore();
      if (ph > 0) phone(lerp(1200, 620, ph), 900, .62, (w_, h_) => codeScreen(w_, h_, t, T.cod, CODE), -.04);
      wolf(230, 1440, .5, { t, armR: [lerp(8, 70, ph), lerp(6, 4, ph), 'point'], face: { grin: 1 }, gest: .3 }); }
    else if (i === 2) { room('#f4f4f6', '#d6d6de'); const ok = t > T.cb + .1, got = t > T.g50 - .05; pos(640, 920, 1.1, ok ? 'ok' : 'wait', '10,00 €', 'TOTALE'); X.fillStyle = '#2a2a2e'; X.fillRect(632, 1180, 16, 300);
      const reach = ease(clamp((t - T.acq + .1) / .45)) * (1 - ease(clamp((t - T.cb - .2) / .3)));
      wolf(250, 1440, .52, { t, armR: got ? [150, 20, 'fist'] : [lerp(8, 76, reach), lerp(6, 4, reach), 'fist'], armL: got ? [150, 20, 'fist'] : undefined, face: ok ? { grin: 1 } : {}, hop: got ? .4 : 0, hold: reach > .05 ? () => { X.rotate(-1.4); X.translate(0, 70); cardShape('buddy', .8); } : null });
      if (ok) coinBurst(t, T.cb + .1, 640, 840, 16); X.setTransform(SC, 0, 0, SC, 0, 0); tag('ACQUISTO DA 10 €', CX, 260, A(t, C[2], .25), '#1d1d24', 60);
      if (got) { pill('+50 €', CX, 470, back(clamp((t - T.g50 + .05) / .3), 2.2), '#16a34a', 130); flash(.3 * clamp(1 - (t - T.g50) / .2)); } }
    else if (i === 3) { room('#e9f7ef', '#bfe6cf'); phone(500, 900, 1.3, (w_, h_) => chatScreen(w_, h_, t, '5ªB 🎓', '27 partecipanti', msgs(t)), 0);
      if (t > T.fur - .1) tag('LA MOSSA FURBA', CX, 230, A(t, T.fur - .1, .25), '#6d4bff', 56);
      const n = RE.filter(x => t > x).length; if (n > 0) { bigNum('+' + (50 + n * 50) + ' €', CX, 360, 96, '#16a34a', 30, back(clamp((t - RE[n - 1]) / .25), 2.4)); }
      wolf(150, 1460, .36, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1, shades: 1 } }); }
    else if (i === 4) { room('#1f1a36', '#0d0a1c'); X.setTransform(SC, 0, 0, SC, 0, 0); const cats = [[T.cla, 'CLASSE', '#e0232c'], [T.cal, 'CALCETTO', '#16a34a'], [T.pal, 'PALESTRA', '#2f6bff'], [T.cug, 'CUGINI', '#f59e0b']];
      cats.forEach(([t0, s, col], k) => { if (t > t0 - .05) pill(s, k % 2 ? 670 : 290, 260 + Math.floor(k / 2) * 110, back(clamp((t - t0 + .05) / .25), 2.4), col, 50); });
      const prog = t < T.cen ? clamp((t - T.cla) / (T.cen - T.cla)) * .35 : .35 + .65 * ease(clamp((t - T.cen) / 1)); const nOn = Math.round(prog * 100); for (let k = 0; k < 100; k++) miniPerson(CX - 315 + (k % 10) * 70, 560 + Math.floor(k / 10) * 62, 1, k < nOn);
      const v = nOn * 50; bigNum((v || 50).toLocaleString('it-IT') + ' €', CX, 1140, 120, '#ffc94d', 40, 1);
      if (t > T.c5k2) { flash(.35 * clamp(1 - (t - T.c5k2) / .25)); sparkles(t, T.c5k2, CX, 1140, 300, 80, 12, 1, 6); } }
    else { room('#2a1f4a', '#120c24', 1440, 'rgba(255,255,255,.05)'); wolf(200, 1440, .45, { t, armR: [80, 6, 'point'], face: { grin: 1, shades: 1 }, gest: .4 }); wolf(740, 1440, .42, { t, kind: 'gray', armR: [70, 0, 'open'] });
      X.setTransform(SC, 0, 0, SC, 0, 0); endCTA(t, C[5], T.info, 470, 760); }
    X.setTransform(SC, 0, 0, SC, 0, 0); bigCaps(t, G, KEY, i === 4 ? 1290 : 1250, 104); vig(i === 0 ? .45 : .3);
    const tr = t - C[i]; if (i > 0 && tr < .1) { X.fillStyle = `rgba(255,255,255,${(1 - tr / .1) * .3})`; X.fillRect(0, 0, W, H); }
  }
  const EV = [], at = (t, type, v) => EV.push({ t: +t.toFixed(3), type, ...(v !== undefined ? { v } : {}) });
  at(0, 'boom'); for (let k = 0; k < 10; k++) at(.1 + k * .12, 'tick', .5); at(T.c5k, 'cash'); at(T.d18 - .05, 'pop'); at(T.sen - .05, 'pop'); at(T.lav, 'boing', .6);
  C.slice(1).forEach(x => at(x, 'whoosh')); at(C[1] + .05, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .04, 'click'); at(T.cod + CODE.length * .04, 'ding'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash'); at(T.g50 - .05, 'boom'); at(T.g50, 'cash');
  at(T.fur - .1, 'pop'); at(T.grp - .1, 'notif'); RE.forEach(x => { at(x, 'notif', .6); at(x + .05, 'coin'); });
  [T.cla, T.cal, T.pal, T.cug].forEach(x => at(x - .05, 'pop')); at(T.cen - .2, 'riser'); for (let k = 0; k < 10; k++) at(T.cen + k * .1, 'tick'); at(T.c5k2, 'boom'); at(T.c5k2 + .05, 'fanfare');
  at(C[5] + .1, 'pop'); at(T.info - .25, 'pop'); for (let k = 0; k < 4; k++) at(T.info + k * .08, 'click'); at(T.info + .45, 'notif');
  finish(TL.dur, render, EV);
});
