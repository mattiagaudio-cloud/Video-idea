// "Stai per aprire un conto online? Aspetta." — cine montage
import { cine, SH, X, CX, CODE, codeScreen, chatScreen, pill, rr, phone, rays, back, clamp } from './cine.js';
import { holdPhone, flipNote } from './common_props.js';
cine({ KEY: /^(conto|online|Aspetta|cinquanta|tavolo|normale|vuoto|furbo|Buddy|UniCredit|codice|carta|guadagna|amico|INFO|commenti)$/i,
  words: { asp: [0, /Aspetta/], ris: [0, /Rischi/], fre: [1, /fretta/], cam: [1, /campo/], vuo: [1, /vuoto/], bud: [2, /Buddy/], cod: [2, /codice/], poi: [2, /Poi/], carta: [2, /carta/], gua: [2, /guadagna/], pas: [3, /passa/], ami: [3, /amico/], alt: [3, /altri/] },
  shots: T => [
    [0, SH.spot((t, u) => { phone(540, 900, .95, (w, h) => codeScreen(w, h, t, 999, CODE), -.06); }, 'APRI UN CONTO?')],
    [T.asp, SH.heroClose('ASPETTA ☝️', { face: { grin: 1 } })],
    [T.ris, SH.spot((t, u) => { flipNote(t, 99, '50', '50', 540, 990, 1.8); }, 'SUL TAVOLO…', (t, u) => pill('LI STAI LASCIANDO LÌ', CX, 420, back(clamp((u - .5) / .3), 2.2), '#e0232c', 52))],
    [T.L(1), SH.grayMid({ hold: holdPhone, armR: [70, -60, 'fist'] })],
    [T.cam, SH.phone((w, h, t) => codeScreen(w, h, t, 999, CODE), { cold: 1, label: 'CODICE AMICO: VUOTO', col: '#6b7280' })],
    [T.vuo + .25, SH.grayClose({ word: '0 €' })],
    [T.L(2), SH.heroMid({ enter: true, armR: [60, -40, 'point'] })],
    [T.bud, SH.phone((w, h, t) => codeScreen(w, h, t, T.cod, CODE), { label: 'CON IL CODICE AMICO' })],
    [T.poi, SH.pos('buddy', T.carta + .1, '10,00 €', { label: 'CARTA BUDDY' })],
    [T.gua - .15, SH.money('+50 €')],
    [T.pas, SH.phone((w, h, t) => chatScreen(w, h, t, 'Calcetto ⚽', '10 partecipanti', [{ t: T.pas, text: 'Aprite il conto con il mio codice amico 😏 ' + CODE, me: true }, { t: T.ami, text: 'fatto 🔥', from: 'Marco', col: '#c2410c' }, { t: T.ami + .35, text: 'anche io', from: 'Luca', col: '#7c3aed' }, { t: T.alt, text: 'fatto!', from: 'Sara', col: '#0e7490' }]),
      { label: 'OGNI AMICO +50 €', col: '#16a34a' })],
    [T.end, SH.cta(T.info)] ],
  shakes: T => [[T.asp, 14, .35], [T.gua, 16, .4]],
  sounds: (T, at) => { at(0, 'drone', .8); at(0, 'heart', .7); at(.8, 'heart', .7); at(T.asp, 'hit'); at(T.asp, 'boom', .5); at(T.ris, 'riser', .5); at(T.ris + .9, 'sting', .4);
    at(T.cam, 'menu'); at(T.vuo + .25, 'fail', .7); at(T.L(2), 'boing', .5); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + .8, 'ding'); at(T.carta + .1, 'ok'); at(T.gua - .1, 'boom'); at(T.gua, 'cash'); at(T.gua + .1, 'coins');
    [T.pas, T.ami, T.ami + .35, T.alt].forEach(x => at(x, 'notif', .6)); } });
