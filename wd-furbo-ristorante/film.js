// "Siete in cinque al ristorante. Arriva il conto." — cine montage
import { cine, SH, X, CX, CODE, codeScreen, chatScreen, pill, sayBubble, back, clamp } from './cine.js';
import { holdCard, plates, receipt } from './common_props.js';
const ROWS = [['5x pizza', '60,00'], ['5x birra', '30,00'], ['antipasti', '40,00'], ['dolci', '20,00']];
cine({ KEY: /^(cinque|ristorante|conto|furbo|normale|parte|finisce|pago|Buddy|UniCredit|codice|carta|cinquanta|quota|amico|INFO|commenti)$/i,
  words: { arr: [0, /Arriva/], cen: [0, /centocinquanta/], qui: [0, /Qui/], div: [1, /divide/], fin: [1, /Fine/], pag: [2, /pago/], bud: [2, /Buddy/], cod: [2, /codice/], paga: [2, /Paga/], carta: [2, /carta/], gua: [2, /guadagna/], quo: [3, /quota/], pas: [3, /passa/], ami: [3, /amico/], alt: [3, /altri/] },
  shots: T => [
    [0, SH.spot((t, u) => plates(t), 'IN 5 AL RISTORANTE')],
    [T.arr, SH.spot((t, u) => receipt(540, 840, 1.4, -.05, ROWS, '150,00 €'), '150 €…')],
    [T.qui, SH.heroClose('QUI SI VEDE 😏', { face: { grin: 1 }, armR: [140, 40, 'point'] })],
    [T.L(1), SH.grayMid({ hold: holdCard('gray'), armR: [50, -20, 'fist'], ui: (t, u) => pill('150 ÷ 5 = 30 €', CX, 400, back(clamp((u - .2) / .3), 2.2), '#4b5563', 56) })],
    [T.fin - .3, SH.grayClose({ word: '+0 €' })],
    [T.L(2), SH.heroMid({ enter: true, armR: [175, -10, 'open'], ui: (t, u) => { if (t > T.pag - .1) sayBubble('PAGO IO! 😎', 460, 520, (t - T.pag + .1) / .3, 64, -80); } })],
    [T.bud, SH.phone((w, h, t) => codeScreen(w, h, t, T.cod, CODE), { label: 'PRIMA: CONTO BUDDY UNICREDIT' })],
    [T.paga, SH.pos('buddy', T.carta + .1, '150,00 €', { label: 'PAGA TUTTO CON LA CARTA BUDDY' })],
    [T.gua - .15, SH.money('+50 €')],
    [T.L(3), SH.phone((w, h, t) => chatScreen(w, h, t, 'Pizzata 🍕', '5 partecipanti', [{ t: T.quo - .2, text: 'ti ho mandato 30 € 👍', from: 'Ale', col: '#c2410c' }, { t: T.quo + .2, text: 'anche io', from: 'Giulia', col: '#7c3aed' }, { t: T.pas, text: 'Grazie! Usate il mio codice amico 😏 ' + CODE, me: true }, { t: T.ami, text: 'fatto 🔥', from: 'Davide', col: '#0e7490' }, { t: T.alt, text: 'fatto!', from: 'Sara', col: '#be185d' }]),
      { label: 'OGNI AMICO +50 €', col: '#16a34a' })],
    [T.end, SH.cta(T.info)] ],
  shakes: T => [[T.qui, 14, .35], [T.gua, 16, .4]],
  sounds: (T, at) => { at(0, 'drone', .8); at(0, 'heart', .7); at(.8, 'heart', .7); at(T.arr, 'sting', .5); at(T.qui, 'hit'); at(T.qui, 'boom', .5); at(T.div, 'menu'); at(T.fin - .3, 'fail', .7);
    at(T.pag - .1, 'boing', .6); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + .8, 'ding'); at(T.carta + .1, 'ok'); at(T.gua - .1, 'boom'); at(T.gua, 'cash'); at(T.gua + .1, 'coins');
    [T.quo - .2, T.quo + .2, T.pas, T.ami, T.alt].forEach(x => at(x, 'notif', .6)); } });
