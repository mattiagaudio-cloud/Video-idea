// "Devi spendere dieci euro? Fermati." — cine montage
import { cine, SH, X, CX, CODE, codeScreen, chatScreen, pill, bigNum, back, clamp, rays } from './cine.js';
import { holdCard, flipNote } from './common_props.js';
cine({ KEY: /^(dieci|Fermati|cinquanta|normale|sempre|finisce|furbo|Buddy|UniCredit|codice|carta|guadagna|amico|cento|INFO|commenti)$/i,
  words: { fer: [0, /Fermati/], quei: [0, /Quei/], paga: [1, /paga/], fin: [1, /finisce/], bud: [2, /Buddy/], cod: [2, /codice/], poi: [2, /Poi/], carta: [2, /carta/], gua: [2, /guadagna/], ogni: [3, /ogni/], ami: [3, /amico/], alt: [3, /altri/], fino: [3, /Fino/] },
  shots: T => [
    [0, SH.spot((t, u) => { X.save(); X.translate(0, Math.sin(t * 1.5) * 6); flipNote(t, 99, '10', '10', 540, 980, 1.8); X.restore(); }, '10 €…')],
    [T.fer, SH.heroClose('FERMATI ✋', { armR: [140, 40, 'open'], face: { wide: 1 } })],
    [T.quei, SH.spot((t, u) => { flipNote(t, T.quei + .35, '10', '50', 540, 980, 1.8); if (t > T.quei + .6) rays(540, 980, .4, t, '120,255,160'); }, '10 € → 50 €')],
    [T.L(1), SH.grayMid({ hold: holdCard('gray'), armR: [50, -20, 'fist'] })],
    [T.paga, SH.pos('gray', T.paga + .15, '10,00 €', { label: 'CARTA DI SEMPRE' })],
    [T.fin, SH.grayClose({ word: '+0 €' })],
    [T.L(2), SH.heroMid({ enter: true, armR: [60, -40, 'point'] })],
    [T.bud, SH.phone((w, h, t) => codeScreen(w, h, t, T.cod, CODE), { label: 'CONTO BUDDY UNICREDIT' })],
    [T.poi, SH.pos('buddy', T.carta + .1, '10,00 €', { label: 'CARTA BUDDY' })],
    [T.gua - .15, SH.money('+50 €')],
    [T.ogni, SH.phone((w, h, t) => chatScreen(w, h, t, 'Amici 🍻', '12 partecipanti', [{ t: T.ogni - .1, text: 'Usate il mio codice amico 😏 ' + CODE, me: true }, { t: T.ami, text: 'fatto 🔥', from: 'Ale', col: '#c2410c' }, { t: T.ami + .35, text: 'anche io!', from: 'Giulia', col: '#7c3aed' }, { t: T.alt, text: 'fatto 💪', from: 'Davide', col: '#0e7490' }]),
      { label: 'OGNI AMICO +50 €', col: '#16a34a' })],
    [T.fino, SH.grid(T.fino + .1, 1.4)],
    [T.end, SH.cta(T.info)] ],
  shakes: T => [[T.fer, 14, .35], [T.gua, 16, .4]],
  sounds: (T, at) => { at(0, 'drone', .8); at(0, 'heart', .7); at(.8, 'heart', .7); at(T.fer, 'hit'); at(T.fer, 'boom', .5); at(T.quei - .3, 'riser', .6); at(T.quei + .6, 'cash'); at(T.quei + .6, 'ting');
    at(T.paga + .15, 'menu'); at(T.fin, 'fail', .7); at(T.L(2), 'boing', .5); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + .8, 'ding'); at(T.carta + .1, 'ok'); at(T.gua - .1, 'boom'); at(T.gua, 'cash'); at(T.gua + .1, 'coins');
    [T.ogni - .1, T.ami, T.ami + .35, T.alt].forEach(x => at(x, 'notif', .6)); at(T.fino, 'riser', .5); at(T.fino + 1.5, 'fanfare', .5); } });
