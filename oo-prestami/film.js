// "Mi presti cinquanta euro? Te li ridò venerdì." — three months later still nothing; the normal one waits and even pays the friend's pizza,
// the smart wolf gets 50 € from the Buddy bonus, then sends the friend his code: the friend signs up, gets his own 50 and finally pays him back.
import { clamp, lerp, back, X, A, tag, OUT, GREEN, RED } from './kit.js';
import { figure, phone, ease, coinRain2 } from './flat.js';
import { stamp } from './shots.js';
import { run } from './tpl.js';
import { chatScreen, billNote } from './more.js';
function pizzaBox(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = '#c8a06a'; X.beginPath(); X.roundRect(-130, -20, 260, 40, 6); X.fill(); X.lineWidth = 5; X.strokeStyle = '#141418'; X.stroke(); X.beginPath(); X.arc(0, -10, 110, Math.PI, 0); X.fillStyle = '#f2b13c'; X.fill(); X.stroke();
  X.fillStyle = '#d8402a'; [[-50, -50], [20, -70], [55, -30], [-15, -30]].forEach(([a, b]) => { X.beginPath(); X.arc(a, b, 14, 0, 7); X.fill(); }); X.restore(); }
run({
  KEY: /^(amico|presti|cinquanta|euro\?|ridò|venerdì|venerdì\.\.\.|tre|mesi|normale|aspetta|pizza|furba|Buddy|codice|acquisto|dieci|carta|succede|bonus|ridato|codice:|registra|finalmente|ridà|schermo|link)$/i,
  W: { scr: [0, /scrive/], pre: [0, /presti/], ven: [0, /venerdì/], ven1: [1, /venerdì/], tre: [1, /tre/], asp: [2, /aspetta/], piz: [2, /pizza/], ecc: [5, /ecco/i], rid: [5, /ridato/],
    man: [6, /manda/], reg: [6, /registra/], pre6: [6, /prende/], fin: [6, /finalmente/], rida: [6, /ridà/] },
  setup(c) { const { T } = c; c.CH = [{ t: T.scr + .2, from: 'Marco', text: 'Fra mi presti 50 euro? Te li ridò venerdì, giuro', col: '#c2410c' }, { t: T.ven + .3, me: 1, text: 'Ok, tranquillo' }];
    c.CH2 = [...c.CH, { t: T.ven1 - .3, me: 1, text: 'Ehi... per quei 50?' }, { t: T.tre, me: 1, text: '???' }];
    c.CH6 = [{ t: T.man, me: 1, text: 'Marco, usa il mio codice: B2601M2FCQ7OBC. Prendi i tuoi 50 e... ridammi i miei' }, { t: T.reg + .2, from: 'Marco', text: 'Fatto! Registrato', col: '#c2410c' }, { t: T.rida - .3, from: 'Marco', text: 'Ecco i tuoi 50 €. Promesso è promesso', col: '#c2410c' }]; },
  cams: {
    0: (t) => [lerp(700, 600, ease(clamp(t / 3.5))), 960, lerp(1.4, 1.05, ease(clamp(t / 3.5)))],
    1: (t, { C }) => [640, 900, lerp(1.1, 1.35, ease(clamp((t - C.c1) / 1.8)))],
    2: (t, { C }) => [540, 1100, lerp(1, 1.06, ease(clamp((t - C.c2) / 4)))],
    5: (t, { C }) => [540, 960, lerp(1, 1.05, ease(clamp((t - C.c5) / 3)))],
    6: (t, { C }) => [580, 980, lerp(1, 1.05, ease(clamp((t - C.c6) / 4)))] },
  s0(t, { T, CH }) { phone(770, 960, 1.05, (w, h) => chatScreen(w, h, t, 'Marco', 'online', CH), .04); figure('wolf', 300, 1800, .95, { t, armR: [8, 6, 'open'], armL: [8, 6, 'open'], face: t > T.ven ? { closed: 1 } : {}, tilt: t > T.ven ? 4 : 0 }); },
  s1(t, { T, CH2 }) { phone(640, 960, 1.05, (w, h) => chatScreen(w, h, t, 'Marco', t > T.tre ? 'ultimo accesso: 3 mesi fa' : 'online', CH2), .03); },
  s2(t, { T }) { figure('gray', 330, 1800, .9, { t, armR: t > T.piz - .2 ? [60, 10, 'open'] : [8, 6, 'open'], armL: [8, 6, 'open'] }); figure('gray', 800, 1800, .9, { t, armR: [8, 6, 'open'], armL: [8, 6, 'open'] });
    if (t > T.piz - .2) { const k = back(clamp((t - T.piz + .2) / .35), 2); X.save(); X.translate(570, 1250); X.scale(k, k); pizzaBox(0, 0, 1); X.restore(); }
    X.save(); X.translate(800, 620); X.fillStyle = '#fff'; X.beginPath(); X.roundRect(-120, -50, 240, 90, 30); X.fill(); X.lineWidth = 5; X.strokeStyle = '#141418'; X.stroke(); X.fillStyle = '#141418'; X.font = "44px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(t > T.piz ? 'Grazie fra!' : 'Venerdì!', 0, -4); X.restore(); },
  s5(t, { T }) { figure('wolf', 360, 1800, .95, { t, armR: [24, 120, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1 }, hold: () => billNote(0, -60, .9, -.2) }); },
  s6(t, { CH6, T }) { phone(800, 960, .95, (w, h) => chatScreen(w, h, t, 'Marco', 'online', CH6), .05); figure('wolf', 300, 1800, .95, { t, armR: [28, 148, 'point'], armL: [8, 6, 'open'], face: { grin: t > T.reg } });
    if (t > T.rida - .3) coinRain2(t, T.rida - .3, 10); },
  over(t, i, { T, C }) {
    if (i === 1 && t > T.tre) { tag('3 MESI DOPO', 540, 300, A(t, T.tre, .3), RED, 80); }
    if (i === 2 && t > T.piz - .1) tag('-50 € -12 € (PIZZA)', 540, 300, A(t, T.piz - .1, .3), RED, 60);
    if (i === 5) { tag('BONUS: +50 €', 540, 300, A(t, C.c5 + .1, .3), GREEN, 80); if (t > T.rid - .1) stamp('I 50 DI MARCO', 760, 1450, A(t, T.rid - .1, .25), '#16a34a', -.08, 80); }
    if (i === 6 && t > T.rida - .2) stamp('+50 € RIDATI', 540, 330, A(t, T.rida - .2, .25), '#16a34a', -.06, 90); },
  capY: (t, i) => i === 1 ? 1760 : null,
  ev(at, { T, CH, CH2, CH6 }) { [...CH2, ...CH6].forEach(m => at(m.t, 'pop')); at(T.tre, 'thud'); at(T.piz - .2, 'pop'); at(T.piz, 'cash'); at(T.rid - .1, 'snap'); at(T.rida - .2, 'cash'); }
});
