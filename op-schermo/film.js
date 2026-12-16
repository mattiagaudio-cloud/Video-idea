// "Ti cade il telefono... e lo schermo si rompe in mille pezzi." — 120 € estimate on a phone still being paid; the normal one keeps the
// broken screen and cuts a finger; the smart wolf gets the Buddy bonus + two friends = new screen. "Il telefono cade a tutti. Ma non a tutti costa."
import { clamp, lerp, back, X, A, tag, OUT, GREEN, RED } from './kit.js';
import { figure, phone, ease } from './flat.js';
import { friends, stamp, paper } from './shots.js';
import { run } from './tpl.js';
import { cracks, saldoScreen } from './more.js';
const blank = (w, h) => { X.fillStyle = '#0b0f17'; X.fillRect(0, 0, w, h); X.fillStyle = '#334155'; X.fillRect(0, 0, w, 120); X.fillStyle = '#1e293b'; for (let k = 0; k < 4; k++) X.fillRect(20, 160 + k * 110, w - 40, 80); };
run({
  KEY: /^(cade|telefono\.\.\.|schermo|rompe|mille|pezzi|preventivo|centoventi|finito|pagare|normale|rotto|taglia|dito|furba|Buddy|codice|amico|acquisto|dieci|carta|succede|cinquanta|bonus|due|amici|nuovo|tutti|costa|link)$/i,
  W: { cad: [0, /cade/], rom: [0, /rompe/], mil: [0, /mille/], pre: [1, /preventivo/], cen: [1, /centoventi/i], fin: [1, /finito/], rot: [2, /rotto/], tag: [2, /taglia/], dit: [2, /dito/],
    cin: [5, /cinquanta/], bas: [5, /bastano/i], due: [5, /due/], nuo: [5, /nuovo/], cad6: [6, /cade/], cos: [6, /costa/] },
  setup(c) { const { T } = c; c.FT = k => T.cin + .1 + k * .45; c.PREV = [['Sostituzione display', '109,00 €'], ['Manodopera', '11,00 €'], ['Tempi', '3 giorni']]; },
  cams: {
    0: (t, { T }) => { const c = [540, 960, 1.05]; if (t > T.rom) { const s = Math.max(0, 1 - (t - T.rom) / .5) * 16; c[0] += Math.sin(t * 90) * s; c[1] += Math.cos(t * 70) * s; } return t > T.rom ? [c[0], c[1] + 120, 1.35] : c; },
    1: (t, { C }) => [540, 940, lerp(1.05, 1.18, ease(clamp((t - C.c1) / 3)))],
    2: (t, { T, C }) => t > T.dit - .2 ? [720, 1080, 2] : [540, 1080, lerp(1, 1.06, ease(clamp((t - C.c2) / 3)))],
    5: (t, { C, T }) => t > T.nuo - .25 ? [540, 960, 1] : [540, lerp(980, 1080, ease(clamp((t - C.c5) / .8))), lerp(1.05, .78, ease(clamp((t - C.c5) / .8)))],
    6: (t, { C }) => [540, 1000, lerp(1, 1.05, ease(clamp((t - C.c6) / 2.5)))] },
  s0(t, { T }) { const f = clamp((t - T.cad) / (T.rom - T.cad)); const y = lerp(700, 1300, f * f), r = lerp(-.1, 1.5, f);
    if (t < T.rom) { figure('wolf', 300, 1800, .95, { t, armR: [lerp(60, 30, f), lerp(40, 10, f), 'open'], armL: [8, 6, 'open'], face: f > .3 ? { shock: 1 } : {} }); phone(lerp(620, 700, f), y, .85, blank, r); }
    else { X.fillStyle = '#2a2a30'; X.fillRect(-400, 1560, 1900, 800); phone(700, 1300, .85, blank, 1.5); cracks(700, 1300, .85, clamp((t - T.rom) / .25)); X.fillStyle = 'rgba(220,235,255,.8)'; for (let k = 0; k < 14; k++) { const a = k * .45, d = (t - T.rom) * 500; if (d > 280) break; X.fillRect(700 + Math.cos(a) * d, 1300 + Math.sin(a) * d * .5 - d * .4 + d * d * .002, 8, 8); }
      figure('wolf', 300, 1800, .95, { t, armR: [30, 90, 'open'], armL: [30, 90, 'open'], face: { shock: 1 }, tilt: -6 }); } },
  s1(t, { T, PREV }) { paper(540, 900, 1.15, -.03, 'PREVENTIVO', PREV, '120,00 €', 'Centro riparazioni'); if (t > T.fin) stamp('E NON L\'HAI FINITO DI PAGARE', 540, 1330, A(t, T.fin, .25), '#c4121c', -.08, 52); },
  s2(t, { T }) { const sc = 'cr'; phone(720, 1050, .55, blank, .15); cracks(720, 1050, .55, 1, 5); figure('gray', 380, 1800, .95, { t, armR: [56, 50, 'point'], armL: [8, 6, 'open'] });
    if (t > T.dit - .2) { X.fillStyle = '#e0232c'; for (let k = 0; k < 4; k++) { const d = clamp((t - T.dit + .2 - k * .12) / .5); X.beginPath(); X.arc(700, 1000 + d * 80, 7 * (1 - d * .4), 0, 7); X.fill(); } } },
  s5(t, { FT, T }) { if (t < T.nuo - .25) { friends(t, FT, 2, [[200, 1500], [880, 1500]]); figure('wolf', 540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) } }); }
    else { phone(760, 980, 1, (w, h) => saldoScreen(w, h, t, 0, 'blur'), .04); const g = clamp((t - T.nuo + .1) / .4); X.save(); X.globalAlpha = g; X.fillStyle = 'rgba(255,255,255,.6)'; X.beginPath(); X.moveTo(640, 700); X.lineTo(700, 700); X.lineTo(600, 1250); X.lineTo(540, 1250); X.fill(); X.restore();
      figure('wolf', 300, 1800, .95, { t, armR: [24, 120, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1 } }); } },
  s6(t, { T }) { figure('gray', 270, 1800, .85, { t, armR: [24, 120, 'fist'], armL: [8, 6, 'open'], hold: () => { phone(0, -90, .3, blank, -.1); cracks(0, -90, .3, 1, 7); } });
    figure('wolf', 720, 1800, .95, { t, armR: [24, 120, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1, shades: t > T.cos - .15 }, hold: () => phone(0, -90, .32, (w, h) => saldoScreen(w, h, t, 0, 'blur'), .1) }); },
  over(t, i, { T, C, FT }) {
    if (i === 0 && t > T.rom) { X.fillStyle = `rgba(255,255,255,${.6 * Math.max(0, 1 - (t - T.rom) / .25)})`; X.fillRect(0, 0, 1080, 1920); }
    if (i === 1 && t > T.cen) { X.fillStyle = `rgba(230,20,30,${.28 * Math.max(0, 1 - (t - T.cen) / .5)})`; X.fillRect(0, 0, 1080, 1920); }
    if (i === 2 && t > T.tag - .1) tag('AHIA', 540, 300, A(t, T.tag - .1, .3), RED, 90);
    if (i === 5) { if (t > FT(0) && t < T.nuo - .25) { const n = [0, 1].filter(k => t > FT(k)).length; tag('BONUS: ' + (50 + n * 50) + ' €', 540, 300, A(t, FT(0), .3), GREEN, 80); } if (t > T.nuo - .1) stamp('SCHERMO NUOVO', 540, 330, A(t, T.nuo - .1, .25), '#16a34a', -.06, 90); }
    if (i === 6) { stamp('LO PAGA LUI', 260, 520, A(t, T.cad6, .25), '#c4121c', -.08, 64); if (t > T.cos - .15) stamp('GRATIS', 760, 520, A(t, T.cos - .15, .25), '#16a34a', .08, 80); } },
  capY: (t, i, { T }) => i === 1 ? 1740 : (i === 2 && t > T.dit - .2) ? 1700 : null,
  ev(at, { T, FT }) { at(T.cad, 'whoosh'); at(T.rom, 'thud'); at(T.rom + .02, 'snap'); at(T.cen, 'buzz'); at(T.fin, 'snap'); at(T.tag - .1, 'pop'); [0, 1].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.nuo - .1, 'ding'); at(T.cos - .15, 'snap'); }
});
