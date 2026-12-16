// "Ti arriva lo stipendio... e corri subito in negozio a prendere l'iPhone diciotto." — wolf runs to the store, card declined at 1200 €,
// "lo facciamo a rate?"; the normal one signs and his salary arrives lighter for three years; the smart wolf uses the Buddy bonus.
import { clamp, lerp, back, X, A, tag, OUT, GREEN, RED } from './kit.js';
import { figure, phone, pos, ease, coinRain2, cardShape } from './flat.js';
import { friends, stamp } from './shots.js';
import { run } from './tpl.js';
import { bankScreen, backPhone, pedestal, chain, chatScreen } from './more.js';
run({
  KEY: /^(stipendio|stipendio\.\.\.|corri|negozio|l'iphone|diciotto|milleduecento|basta|rate|normale|sì|tre|anni|leggero|furba|Buddy|codice|amico|acquisto|dieci|carta|succede|cinquanta|bonus|parte|stesso|fine|mese|arriva|schermo|link)$/i,
  W: { sti: [0, /stipendio/], cor: [0, /corri/], neg: [0, /negozio/], dic: [0, /diciotto/], mil: [1, /milleduecento/], bas: [1, /basta/], com: [1, /commesso/], rat: [1, /rate/], si: [2, /sì/], anni: [2, /anni/], leg: [2, /leggero/],
    ami: [5, /amico/], alt: [5, /altri/], iph: [5, /iphone/i], par: [5, /parte/], ste: [6, /stesso/i], fin: [6, /fine/], arr2: [6, /arriva/] },
  setup(c) { const { T } = c; c.FT = k => T.alt - .1 + k * .35;
    c.PAY = [['Stipendio', '+1.350,00 €', '#16a34a']]; c.PAY2 = [['Stipendio', '+1.350,00 €', '#16a34a'], ['Rata iPhone 1/36', '-34,42 €', '#c4121c'], ['Interessi', '-3,10 €', '#c4121c'], ['Assicurazione', '-4,99 €', '#c4121c']]; },
  cams: {
    0: (t, { T }) => t < T.neg - .2 ? [700, 960, 1.35] : [540, 1000, 1],
    1: (t, { T, C }) => { const u = ease(clamp((t - C.c1) / 2)); const c = [700, 1000, lerp(1, 1.4, u)]; if (t > T.bas) { const s = Math.max(0, 1 - (t - T.bas) / .5) * 14; c[0] += Math.sin(t * 90) * s; } return t > T.com - .1 ? [540, 1000, 1] : c; },
    2: (t, { C }) => [540, 1100, lerp(1, 1.06, ease(clamp((t - C.c2) / 4)))],
    5: (t, { C }) => { const w = ease(clamp((t - C.c5) / .8)); return [540, lerp(980, 1080, w), lerp(1.05, .78, w)]; },
    6: (t, { C }) => [540, 1000, lerp(1, 1.06, ease(clamp((t - C.c6) / 2.5)))] },
  s0(t, { T, PAY }) {
    if (t < T.neg - .2) { phone(760, 960, 1.05, (w, h) => bankScreen(w, h, t, T.sti - .2, PAY, 99, ''), .04); figure('wolf', 300, 1800, .95, { t, armR: [8, 6, 'open'], armL: [8, 6, 'open'], face: { grin: t > T.sti + .2, wide: t > T.sti + .2 } }); }
    else { pedestal(790, 1240); backPhone(790, 920 + Math.sin(t * 1.6) * 10, .8, .05); const u = clamp((t - T.neg + .2) / 1.4);
      figure('wolf', lerp(-200, 380, ease(u)), 1800, .95, { t, walk: u < 1 ? t * 12 : null, armR: u < 1 ? [30, 70, 'fist'] : [62, 20, 'point'], armL: [30, 70, 'fist'], face: { grin: 1, wide: 1 }, lean: u < 1 ? 8 : 0 }); } },
  s1(t, { T }) { pos(820, 980, 1, t > T.bas ? 'no' : 'wait', '1.239,00 €', 'IPHONE 18 PRO');
    const reach = ease(clamp((t - T.mil + .2) / .4)); figure('wolf', 340, 1800, .95, { t, armR: [lerp(8, 70, reach), 6, 'fist'], armL: [8, 6, 'open'], face: t > T.bas ? { shock: 1 } : {}, hold: reach > .1 ? () => { X.rotate(-1.4); X.translate(0, 70); cardShape('gray', .8); } : null }); },
  s2(t, { T, PAY2 }) { phone(780, 960, .95, (w, h) => bankScreen(w, h, t, T.si, PAY2, 99, ''), .04);
    figure('gray', 300, 1800, .95, { t, armR: [8, 6, 'open'], armL: [8, 6, 'open'], lean: t > T.anni ? 3 : 0 }); if (t > T.anni - .1) { const a = back(clamp((t - T.anni + .1) / .4), 1.4); X.save(); X.globalAlpha = clamp(a); chain(330, 1790, lerp(330, 130, a), 1800, '36 RATE'); X.restore(); } },
  s5(t, { FT, T }) { friends(t, FT, 3, [[160, 1500], [920, 1500], [540, 1380]]); figure('wolf', 540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) } }); },
  s6(t, { T }) { figure('gray', 300, 1800, .85, { t, armR: [8, 6, 'open'], armL: [8, 6, 'open'], lean: 4 }); chain(330, 1790, 160, 1800, '36 RATE');
    figure('wolf', 790, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1, shades: t > T.fin } }); if (t > T.arr2 - .1) coinRain2(t, T.arr2 - .1, 10); },
  over(t, i, { T, C, FT }) {
    if (i === 0 && t > T.sti + .1 && t < T.neg - .2) tag('STIPENDIO ARRIVATO', 540, 300, A(t, T.sti + .1, .3), GREEN, 66);
    if (i === 1) { if (t > T.bas) { X.fillStyle = `rgba(230,20,30,${.3 * Math.max(0, 1 - (t - T.bas) / .5)})`; X.fillRect(0, 0, 1080, 1920); } if (t > T.com - .1) { phone(720, 420, .7, (w, h) => chatScreen(w, h, t, 'Commesso', 'in negozio', [{ t: T.com, from: 'Commesso', text: 'Nessun problema... lo facciamo a rate? 36 mesi!', col: '#0e7490' }]), 0); } }
    if (i === 2 && t > T.anni) tag('3 ANNI DI RATE', 540, 300, A(t, T.anni, .3), RED, 70);
    if (i === 5 && t > FT(0)) { const n = [0, 1, 2].filter(k => t > FT(k)).length; tag('+' + (50 + n * 50) + ' € MESSI DA PARTE', 540, 300, A(t, FT(0), .3), GREEN, 70); if (t > T.par - .1) stamp('IN CONTANTI', 540, 1450, A(t, T.par - .1, .25), '#16a34a', -.08, 90); }
    if (i === 6) { stamp('STESSO STIPENDIO', 540, 300, A(t, C.c6 + .1, .25), '#1d1d24', -.05, 80); if (t > T.arr2 - .1) stamp('A FINE MESE CI ARRIVA', 760, 520, A(t, T.arr2 - .1, .25), '#16a34a', .06, 56); } },
  capY: (t, i, { T }) => i === 1 ? 1740 : null,
  ev(at, { T, FT }) { at(T.sti, 'cash'); at(T.cor, 'whoosh'); at(T.dic, 'ding'); at(T.mil, 'click'); at(T.bas, 'buzz'); at(T.com, 'pop'); at(T.si + .1, 'snap'); at(T.anni - .1, 'thud'); [0, 1, 2].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.par - .1, 'snap'); at(T.arr2 - .1, 'cash'); }
});
