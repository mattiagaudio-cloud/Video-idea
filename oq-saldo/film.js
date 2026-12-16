// "Apri l'app della banca... e la chiudi subito, senza guardare il saldo." — the normal one doesn't open it for a week and prays for a miracle;
// the smart wolf gets the Buddy bonus + friends and now opens the app every day... "Per vedere quanto è salito."
import { clamp, lerp, back, X, A, tag, OUT, GREEN, RED } from './kit.js';
import { figure, phone, ease, coinRain2 } from './flat.js';
import { friends, stamp } from './shots.js';
import { run } from './tpl.js';
import { saldoScreen } from './more.js';
function cloud(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = '#4b5563'; [[-80, 0, 70], [0, -30, 90], [90, 0, 70], [0, 20, 80]].forEach(([a, b, r]) => { X.beginPath(); X.arc(a, b, r, 0, 7); X.fill(); });
  X.strokeStyle = 'rgba(147,197,253,.9)'; X.lineWidth = 5; for (let k = 0; k < 9; k++) { const x0 = -120 + k * 30, y0 = 90 + ((t * 600 + k * 70) % 260); X.beginPath(); X.moveTo(x0, y0); X.lineTo(x0 - 8, y0 + 30); X.stroke(); } X.restore(); }
function candle(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = '#f4f1e8'; X.fillRect(-20, -120, 40, 120); X.lineWidth = 5; X.strokeStyle = '#141418'; X.strokeRect(-20, -120, 40, 120); X.fillStyle = '#f4c518'; X.beginPath(); X.ellipse(Math.sin(t * 9) * 3, -142, 12, 22, 0, 0, 7); X.fill(); X.restore(); }
run({
  KEY: /^(l'app|banca|banca\.\.\.|chiudi|subito|saldo|saldo\.|rovina|giornata|normale|riapre|settimana|miracolo|furba|Buddy|codice|amico|acquisto|dieci|carta|succede|cinquanta|bonus|tutti|giorni|salito|link)$/i,
  W: { app: [0, /l'app/], chi: [0, /chiudi/], sal: [0, /saldo/], gia: [1, /già/], rov: [1, /rovina/], gio: [1, /giornata/], ria: [2, /riapre/], set: [2, /settimana/], mir: [2, /miracolo/],
    ami: [5, /amico/], alt: [5, /altri/], lui: [5, /lui/i], tut: [5, /tutti/], con: [6, /controllare/], per: [6, /^per$/i], sal6: [6, /salito/] },
  setup(c) { const { T } = c; c.FT = k => T.alt - .1 + k * .35; },
  cams: {
    0: (t, { T }) => [lerp(700, 600, ease(clamp(t / 3))), 960, lerp(1.4, 1.05, ease(clamp(t / 3)))],
    1: (t, { C }) => [540, 960, lerp(1.05, 1.15, ease(clamp((t - C.c1) / 2.5)))],
    2: (t, { C }) => [540, 1100, lerp(1, 1.06, ease(clamp((t - C.c2) / 4)))],
    5: (t, { C, T }) => t > T.lui - .2 ? [540, 980, 1] : [540, lerp(980, 1080, ease(clamp((t - C.c5) / .8))), lerp(1.05, .78, ease(clamp((t - C.c5) / .8)))],
    6: (t, { C }) => [620, 980, lerp(1.05, 1.15, ease(clamp((t - C.c6) / 3)))] },
  s0(t, { T }) { const open = t > T.app - .1 && t < T.chi + .1; if (open) phone(770, 960, 1.05, (w, h) => saldoScreen(w, h, t, 0, 'blur'), .04); else if (t > T.chi) phone(770, 1060, .9, (w, h) => { X.fillStyle = '#0b0f17'; X.fillRect(0, 0, w, h); }, .3);
    const cov = ease(clamp((t - T.sal + .3) / .3)); figure('wolf', 300, 1800, .95, { t, armR: t > T.chi ? [lerp(8, 160, cov), lerp(6, 20, cov), 'open'] : [8, 6, 'open'], armL: [8, 6, 'open'], face: t > T.chi ? { closed: 1 } : { wide: 1 }, tilt: t > T.chi ? 8 : 0 }); },
  s1(t, { T }) { figure('wolf', 400, 1800, .95, { t, armR: [8, 6, 'open'], armL: [8, 6, 'open'], face: { sad: 1 }, tilt: 6 }); if (t > T.rov - .2) cloud(420, 520, 1.1, t); },
  s2(t, { T }) { figure('gray', 420, 1800, .95, { t, armR: t > T.mir - .3 ? [150, 30, 'open'] : [8, 6, 'open'], armL: t > T.mir - .3 ? [150, 30, 'open'] : [8, 6, 'open'] }); phone(820, 1700, .4, (w, h) => { X.fillStyle = '#111'; X.fillRect(0, 0, w, h); }, 1.57);
    if (t > T.mir - .3) { candle(700, 1800, 1, t); candle(160, 1800, 1, t + 1); const g = clamp((t - T.mir + .3) / .5); X.save(); X.globalAlpha = .35 * g; X.fillStyle = '#fff6c8'; X.beginPath(); X.moveTo(340, 0); X.lineTo(500, 0); X.lineTo(640, 1800); X.lineTo(200, 1800); X.fill(); X.restore(); } },
  s5(t, { FT, T }) { if (t < T.lui - .2) { friends(t, FT, 3, [[160, 1500], [920, 1500], [540, 1380]]); figure('wolf', 540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) } }); }
    else { const days = Math.min(6, Math.floor((t - T.tut + .3) / .2)); phone(770, 960, 1.05, (w, h) => saldoScreen(w, h, t, 200 + Math.max(0, days) * 50, 'show'), .04); figure('wolf', 300, 1800, .95, { t, armR: [24, 120, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1 } }); } },
  s6(t, { T }) { const v = 200 + clamp((t - T.per) / 1.2) * 300; phone(760, 960, 1.05, (w, h) => saldoScreen(w, h, t, v, 'show'), .04); figure('wolf', 300, 1800, .95, { t, armR: [28, 148, 'point'], armL: [42, -84, 'fist'], face: { grin: 1, shades: t > T.sal6 - .1 } });
    if (t > T.per) { X.save(); X.translate(960, 760); const k = back(clamp((t - T.per) / .4), 2); X.scale(k, k); X.fillStyle = '#16a34a'; X.beginPath(); X.moveTo(0, -80); X.lineTo(60, 0); X.lineTo(22, 0); X.lineTo(22, 80); X.lineTo(-22, 80); X.lineTo(-22, 0); X.lineTo(-60, 0); X.closePath(); X.fill(); X.lineWidth = 6; X.strokeStyle = '#141418'; X.stroke(); X.restore(); }
    if (t > T.sal6 - .1) coinRain2(t, T.sal6 - .1, 12); },
  over(t, i, { T, C, FT }) {
    if (i === 0 && t > T.chi) tag('CHIUSA. SUBITO.', 540, 300, A(t, T.chi, .3), RED, 80);
    if (i === 1 && t > T.rov) { X.fillStyle = `rgba(30,40,70,${.25 * clamp((t - T.rov) / .5)})`; X.fillRect(0, 0, 1080, 1920); }
    if (i === 2 && t > T.set - .1) tag('7 GIORNI SENZA GUARDARE', 540, 300, A(t, T.set - .1, .3), RED, 60);
    if (i === 5 && t > FT(0) && t < T.lui - .2) { const n = [0, 1, 2].filter(k => t > FT(k)).length; tag('+' + (50 + n * 50) + ' €', 540, 300, A(t, FT(0), .3), GREEN, 90); }
    if (i === 5 && t > T.lui - .2) tag('OGNI GIORNO', 540, 300, A(t, T.lui - .2, .3), GREEN, 80);
    if (i === 6 && t > T.sal6 - .1) stamp('SALITO', 540, 330, A(t, T.sal6 - .1, .25), '#16a34a', -.06, 110); },
  capY: (t, i) => i === 1 ? 1400 : null,
  ev(at, { T, FT }) { at(T.app - .1, 'click'); at(T.chi, 'snap'); at(T.rov - .2, 'thud'); at(T.mir - .3, 'ding'); [0, 1, 2].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.lui - .2, 'whoosh'); at(T.per, 'pop'); at(T.sal6 - .1, 'cash'); }
});
