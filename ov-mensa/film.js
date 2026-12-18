// "Sei alla mensa dell'Unical, col vassoio pieno... e alla cassa, la carta viene rifiutata." — wolf 2D: tray, POS says RIFIUTATA, the queue of
// students huffs; the normal one leaves the tray and lunches on crackers; the smart wolf: Buddy bonus = weeks of lunches, + classmates' codes;
// "Stessa mensa, stesso vassoio. Ma lui, alla cassa, non trema più."
import { clamp, lerp, back, X, A, tag, GREEN, RED } from './kit.js';
import { figure, ease, coinRain2, rr, pos } from './flat.js';
import { friends, stamp } from './shots.js';
import { run } from './tpl2.js';
import { wolf, burst, flash, sweat, sparkles, rays } from './fx.js';
import { mensaRoom, steelCounter, servingLine } from './room.js';
function tray(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); rr(-150, -18, 300, 36, 10, '#e0533d', 6);
  X.fillStyle = '#fff'; X.strokeStyle = '#141418'; X.lineWidth = 5; X.beginPath(); X.ellipse(-60, -32, 70, 22, 0, 0, 7); X.fill(); X.stroke(); X.fillStyle = '#e8b04a'; X.beginPath(); X.ellipse(-60, -38, 48, 14, 0, 0, 7); X.fill();
  X.fillStyle = '#c0392b'; for (let k = 0; k < 5; k++) { X.beginPath(); X.arc(-82 + k * 11, -40 + (k % 2) * 5, 5, 0, 7); X.fill(); }
  X.fillStyle = '#d9a066'; X.beginPath(); X.ellipse(40, -30, 34, 18, 0, 0, 7); X.fill(); X.stroke(); rr(90, -110, 36, 92, 10, 'rgba(160,210,255,.85)', 5); rr(96, -124, 24, 16, 4, '#2f6fed', 4); X.restore(); }
function counterOld(y = 1250) { rr(500, y, 640, 60, 10, '#8d939c', 6); X.fillStyle = '#5b616b'; X.fillRect(520, y + 60, 600, 600); X.strokeStyle = '#141418'; X.lineWidth = 6; X.strokeRect(520, y + 60, 600, 600); }
function crackers(x, y, s, a) { if (a <= 0) return; const k = back(clamp(a), 2); X.save(); X.translate(x, y); X.rotate(-.15); X.scale(s * k, s * k); rr(-80, -50, 160, 100, 10, '#e98b2a', 6); X.fillStyle = '#fff'; X.font = "28px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('CRACKERS', 0, 2); X.restore(); }
function puff(x, y, t, t0) { const u = ((t - t0) % 1.1) / 1.1; if (t < t0) return; X.save(); X.globalAlpha = .8 * (1 - u); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(x + u * 50, y - u * 30, 16 + u * 22, 0, 7); X.fill(); X.restore(); }
run({
  KEY: /^(mensa|Unical|vassoio|cassa|rifiutata|fila|studenti|sbuffa|normale|crackers|furba|Buddy|codice|amico|acquisto|dieci|carta|succede|cinquanta|bonus|pranzi|settimane|compagno|trema|link)$/i,
  W: { uni: [0, /Unical/], vas: [0, /vassoio/], cas0: [0, /cassa/], rif: [0, /rifiutata/], fil: [1, /fila/], sbu: [1, /sbuffa/], las: [2, /lascia/], cra: [2, /crackers/],
    c50: [5, /Cinquanta/], set: [5, /settimane/], com: [5, /compagno/], alt: [5, /altri/], ste: [6, /Stessa/], cas6: [6, /cassa/], tre: [6, /trema/] },
  setup(c) { const { T } = c; c.FT = k => T.com - .1 + k * .45; },
  cams: {
    0: (t, { T }) => t < T.cas0 - .2 ? [lerp(540, 600, ease(clamp(t / 2))), 980, lerp(1.25, 1.05, ease(clamp(t / 2)))] : [lerp(600, 720, ease(clamp((t - T.cas0 + .2) / .5))), 1000, lerp(1.05, 1.18, ease(clamp((t - T.cas0 + .2) / .5)))],
    1: (t, { C }) => [540, 1000, lerp(.95, 1.02, ease(clamp((t - C.c1) / 3)))],
    2: (t, { C }) => [540, 1060, lerp(1, 1.08, ease(clamp((t - C.c2) / 4)))],
    5: (t, { C, T }) => t < T.com - .3 ? [600, 1000, 1.05] : [540, lerp(1000, 1080, ease(clamp((t - T.com + .3) / .8))), lerp(1.05, .78, ease(clamp((t - T.com + .3) / .8)))],
    6: (t, { C }) => [640, 1000, lerp(1.02, 1.1, ease(clamp((t - C.c6) / 3)))] },
  s0(t, { T }) { mensaRoom(t); servingLine(); steelCounter(); const no = t > T.rif - .05; pos(860, 1100, .8, no ? 'no' : 'wait', '6,50 €', 'MENSA');
    wolf(330, 1800, .95, { t, armR: no ? [150, 30, 'open'] : [60, 40, 'open'], armL: no ? [140, 30, 'open'] : [8, 6, 'open'], face: no ? { shock: 1, wide: 1 } : {}, tilt: no ? -7 : 0 }); tray(620, 1240, .95 + (no ? Math.sin(t * 40) * .01 : 0));
    if (no) { sweat(450, 760, t); burst(860, 720, (t - T.rif + .05) / .25, 'NO!', '#ffd23a', '#e0232c', 220, .12); flash(.45 * clamp(1 - (t - T.rif + .05) / .25), '255,40,40'); } },
  s1(t, { T }) { mensaRoom(t, { dim: .12 }); [[640, 1640, .62], [780, 1620, .6], [920, 1640, .62], [1040, 1600, .58], [560, 1600, .58]].forEach(([x, y, s], k) => { figure('gray', x, y, s, { t: t + k, armR: [42, -84, 'fist'], armL: k % 2 ? [42, -84, 'fist'] : [8, 6, 'open'] }); if (t > T.sbu - .2) puff(x + 40, y - 1000 * s, t, T.sbu - .2 + k * .15); });
    wolf(300, 1800, .95, { t, armR: [60, 40, 'open'], armL: [8, 6, 'open'], face: { sad: 1 }, tilt: 6 }); sweat(420, 760, t); if (t > T.sbu - .2) burst(820, 560, (t - T.sbu + .2) / .25, 'UFF!', '#fff', '#2b2b33', 160, .1); },
  s2(t, { T }) { mensaRoom(t, { dim: .2 }); steelCounter(1300); const gone = t > T.las - .1; tray(gone ? 880 : 640, 1290, .95);
    figure('gray', 330, 1800, .95, { t, armR: gone ? (t > T.cra - .2 ? [24, 120, 'fist'] : [8, 6, 'open']) : [60, 40, 'open'], armL: [8, 6, 'open'], tilt: 6 });
    crackers(640, 730, 1, (t - T.cra + .2) / .35); if (t > T.cra) burst(860, 1000, (t - T.cra) / .25, 'CRUNCH', '#ffd23a', '#8a4a12', 170, -.1); },
  s5(t, { FT, T }) { mensaRoom(t, { warm: 1 }); if (t < T.com - .3) { servingLine(); steelCounter(); pos(860, 1100, .8, 'ok', '6,50 €'); wolf(330, 1800, .95, { t, armR: [60, 40, 'open'], armL: [42, -84, 'fist'], face: { grin: 1 }, gest: .4 }); tray(620, 1240, .95); sparkles(t, T.set - .1, 620, 1200, 300, 200, 10, 1, 4); }
    else { friends(t, FT, 2, [[170, 1500], [910, 1500]]); wolf(540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) }, hop: t > FT(1) ? .5 : 0 }); } },
  s6(t, { T }) { mensaRoom(t, { warm: 1 }); servingLine(); steelCounter(); const ok = t > T.cas6 - .1; pos(860, 1100, .8, ok ? 'ok' : 'wait', '6,50 €', 'MENSA'); if (t > T.tre - .1) rays(330, 760, clamp((t - T.tre) / .3) * .7, t); wolf(330, 1800, .95, { t, armR: [60, 40, 'open'], armL: [42, -84, 'fist'], face: { grin: 1, shades: t > T.tre - .1 }, gest: .3 }); tray(620, 1240, .95);
    if (t > T.tre - .1) { coinRain2(t, T.tre - .1, 14); sparkles(t, T.tre, 330, 1100, 300, 600, 10); } },
  over(t, i, { T, FT }) {
    if (i === 0 && t > T.rif - .05) tag('CARTA RIFIUTATA', 540, 300, A(t, T.rif - .05, .3), RED, 80);
    if (i === 1 && t > T.fil - .1) tag('LA FILA ASPETTA…', 540, 300, A(t, T.fil - .1, .3), '#2b2b33', 76);
    if (i === 2 && t > T.cra - .2) tag('PRANZO: CRACKERS', 540, 300, A(t, T.cra - .2, .3), RED, 76);
    if (i === 5 && t > T.set - .1 && t < T.com - .3) tag('PRANZI PAGATI', 540, 300, A(t, T.set - .1, .3), GREEN, 84);
    if (i === 5 && t > FT(0)) tag('+50 € PER AMICO', 540, 300, A(t, FT(0), .3), GREEN, 84);
    if (i === 6 && t > T.tre - .1) stamp('ZERO ANSIA', 540, 330, A(t, T.tre - .1, .25), '#16a34a', -.06, 104); },
  shakes: ({ T }) => [[T.rif - .05, 30, .5], [T.sbu - .2, 8], [T.cra, 10]],
  capY: (t, i) => i === 0 || i === 6 || (i === 5) ? 1560 : null,
  ev(at, { T, FT }) { at(T.vas - .1, 'pop'); at(T.cas0, 'click'); at(T.rif - .4, 'riser'); at(T.rif - .05, 'buzz'); at(T.rif - .02, 'crash'); at(T.rif, 'boom'); at(T.cra, 'thud'); at(T.tre, 'shine'); at(T.sbu - .2, 'whoosh'); at(T.las - .1, 'thud'); at(T.cra - .2, 'pop');
    at(T.c50, 'cash'); at(T.set - .1, 'ding'); [0, 1].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.cas6 - .1, 'ok'); at(T.tre - .1, 'cash'); }
});
