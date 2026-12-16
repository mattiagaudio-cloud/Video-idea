// "Ti chiama un numero sconosciuto... è la finanziaria." — missed installment on the (already cracked) iPhone; the normal one takes a second
// loan to pay the first (two balls and chains); the smart wolf has no installments at all and the unknown number never calls him.
import { clamp, lerp, back, X, A, tag, OUT, GREEN, RED } from './kit.js';
import { figure, phone, ease } from './flat.js';
import { friends, stamp, paper } from './shots.js';
import { run } from './tpl.js';
import { callScreen, cracks, chain, sofa } from './more.js';
run({
  KEY: /^(numero|sconosciuto|finanziaria|saltato|rata|dell'iphone|schermo|crepato|normale|altro|prestito|primo|furba|Buddy|codice|amico|acquisto|dieci|carta|succede|cinquanta|bonus|rate|salta|proprio|sconosciuto\?|mai|schermo|link)$/i,
  W: { num: [0, /numero/], fin: [0, /finanziaria/], sal: [1, /saltato/], rat: [1, /rata/], iph: [1, /iphone/i], cre: [1, /crepato/], alt: [2, /altro/], pre: [2, /prestito/], pri: [2, /primo/],
    ami: [5, /amico/], alt5: [5, /altri/], sal5: [5, /salta/], pro: [5, /proprio/], num6: [6, /numero/i], mai: [6, /mai/] },
  setup(c) { const { T } = c; c.FT = k => T.alt5 - .1 + k * .35; c.SOL = [['Prodotto', 'Smartphone 18 Pro'], ['Rata n. 14 di 36', '34,42 €'], ['Stato', 'INSOLUTO']]; },
  cams: {
    0: (t, { T }) => { const c = [lerp(720, 600, ease(clamp(t / 3))), 980, lerp(1.4, 1.05, ease(clamp(t / 3)))]; const sh = Math.sin(t * 60) * (t > T.fin ? 8 * Math.max(0, 1 - (t - T.fin) / .6) : 0); c[0] += sh; return c; },
    1: (t, { T, C }) => t < T.iph + .1 ? [540, 940, lerp(1.05, 1.15, ease(clamp((t - C.c1) / 2)))] : [700, 980, 1.25],
    2: (t, { C }) => [540, 1100, lerp(1, 1.06, ease(clamp((t - C.c2) / 4)))],
    5: (t, { C }) => { const w = ease(clamp((t - C.c5) / .8)); return [540, lerp(980, 1080, w), lerp(1.05, .78, w)]; },
    6: (t, { C }) => [540, 1150, lerp(1, 1.06, ease(clamp((t - C.c6) / 2.5)))] },
  s0(t, { T }) { const rg = Math.sin(t * 40) * 5; phone(770 + rg, 960, 1.05, (w, h) => callScreen(w, h, t, t > T.fin - .2 ? 'FINANZIARIA' : 'Sconosciuto', t > T.fin - .2 ? 'Recupero crediti' : 'Chiamata in arrivo...'), .04 + rg * .002);
    figure('wolf', 300, 1800, .95, { t, armR: [8, 6, 'open'], armL: [8, 6, 'open'], face: t > T.fin ? { shock: 1 } : {}, tilt: t > T.fin ? -5 : 0 }); },
  s1(t, { T, SOL }) { if (t < T.iph + .1) { paper(540, 900, 1.15, -.03, 'SOLLECITO', SOL, '34,42 €', 'Paga entro 5 giorni per evitare more'); if (t > T.rat) stamp('RATA SALTATA', 540, 1330, A(t, T.rat, .25), '#c4121c', -.1, 90); }
    else { phone(700, 980, 1.05, (w, h) => { X.fillStyle = '#0b0f17'; X.fillRect(0, 0, w, h); X.fillStyle = '#334155'; X.fillRect(0, 0, w, 120); }, .05); cracks(700, 980, 1.05, clamp((t - T.cre + .3) / .3)); } },
  s2(t, { T }) { figure('gray', 420, 1800, .95, { t, armR: [8, 6, 'open'], armL: [8, 6, 'open'], lean: t > T.pri ? 5 : 0 });
    chain(450, 1790, 230, 1800, 'RATE'); if (t > T.pre - .2) { const a = back(clamp((t - T.pre + .2) / .4), 1.4); X.save(); X.globalAlpha = clamp(a); chain(470, 1790, lerp(470, 720, a), 1800, 'PRESTITO'); X.restore(); }
    if (t > T.alt - .2) paper(820, 900, .4, .08, 'PRESTITO 2', [['Importo', '500,00 €'], ['Scopo', 'pagare il prestito 1']], 'TAEG 19,9%', ''); },
  s5(t, { FT }) { friends(t, FT, 3, [[160, 1500], [920, 1500], [540, 1380]]); figure('wolf', 540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) } }); },
  s6(t, { T }) { sofa(540, 1800, .95); figure('wolf', 540, 1720, .95, { t, sit: 1, armR: [35, -10, 'open'], armL: [35, -10, 'open'], face: { shades: 1, grin: 1 }, tilt: -4 });
    phone(860, 1580, .45, (w, h) => { X.fillStyle = '#f4f4f6'; X.fillRect(0, 0, w, h); X.fillStyle = '#1d1d24'; X.font = "28px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('Nessuna', w / 2, h / 2 - 30); X.fillText('chiamata', w / 2, h / 2 + 10); }, .3); },
  over(t, i, { T, C, FT }) {
    if (i === 0 && t > T.fin) { X.fillStyle = `rgba(230,20,30,${.28 * Math.max(0, 1 - (t - T.fin) / .5)})`; X.fillRect(0, 0, 1080, 1920); }
    if (i === 1 && t > T.cre) tag('E LO STAI ANCORA PAGANDO', 540, 300, A(t, T.cre, .3), RED, 60);
    if (i === 2 && t > T.pri - .1) tag('DEBITO PER PAGARE UN DEBITO', 540, 300, A(t, T.pri - .1, .3), RED, 56);
    if (i === 5) { if (t > FT(0)) { const n = [0, 1, 2].filter(k => t > FT(k)).length; tag('+' + (50 + n * 50) + ' €', 540, 270, A(t, FT(0), .3), GREEN, 80); } if (t > T.sal5 - .1) stamp('RATE: ZERO', 540, 460, A(t, T.sal5 - .1, .25), '#16a34a', -.08, 90); }
    if (i === 6 && t > T.mai - .1) stamp('MAI', 850, 1420, A(t, T.mai - .1, .25), '#16a34a', -.1, 120); },
  capY: (t, i, { T }) => i === 1 ? 1740 : null,
  ev(at, { T, FT }) { for (let k = 0; k < 4; k++) at(.3 + k * .6, 'buzz'); at(T.fin, 'thud'); at(T.rat, 'snap'); at(T.cre - .2, 'thud'); at(T.pre - .2, 'thud'); at(T.alt - .2, 'pop'); [0, 1, 2].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.sal5 - .1, 'snap'); at(T.mai - .1, 'snap'); }
});
