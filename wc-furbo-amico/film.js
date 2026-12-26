// "Un amico ti chiede: che conto usi?" — cine montage
import { cine, SH, X, CX, CODE, codeScreen, chatScreen, pill, phone, bigNum, back, clamp } from './cine.js';
import { holdPhone } from './common_props.js';
const ask = t0 => ({ t: t0, text: 'Ehi, che conto usi? 🤔', from: 'Ale', col: '#c2410c' });
cine({ KEY: /^(conto|Occhio|cento|normale|banca|finisce|furbo|Buddy|UniCredit|codice|carta|cinquanta|amico|INFO|commenti)$/i,
  words: { che: [0, /che/], occ: [0, /Occhio/], que: [0, /Quella/], ris: [1, /risponde/], fin: [1, /Fine/], man: [2, /manda/], cre: [2, /crea/], cod2: [2, /codice/, 1], acq: [2, /acquisto/], carta: [2, /carta/], pre: [2, /prende/], alt: [2, /altri/], ogni: [3, /ogni/], ami: [3, /amico/], alt2: [3, /altri/] },
  shots: T => [
    [0, SH.spot((t, u) => { phone(540, 900, 1.0, (w, h) => chatScreen(w, h, t, 'Ale', 'online', [ask(.3)]), -.05); }, 'UNA DOMANDA…')],
    [T.occ, SH.heroClose('OCCHIO 👀', { face: { wide: 1 }, armR: [140, 40, 'point'] })],
    [T.que, SH.money('100 €', { ui: (t, u) => pill('VALE COSÌ TANTO', CX, 880, back(clamp((u - .3) / .3), 2.2), '#e0232c', 52) })],
    [T.L(1), SH.grayMid({ hold: holdPhone, armR: [70, -60, 'fist'] })],
    [T.ris + .2, SH.phone((w, h, t) => chatScreen(w, h, t, 'Ale', 'online', [ask(-9), { t: T.ris + .5, text: 'quella solita 🤷', me: true }]), { cold: 1 })],
    [T.fin, SH.grayClose({ word: '0 €' })],
    [T.L(2), SH.phone((w, h, t) => chatScreen(w, h, t, 'Ale', 'online', [ask(-9), { t: T.man, text: 'Apri il conto Buddy UniCredit con il mio codice amico 😏 ' + CODE, me: true }, { t: T.man + 1.2, text: 'fatto! 🔥', from: 'Ale', col: '#c2410c' }]), { label: 'IL FURBO', col: '#16a34a' })],
    [T.cre, SH.phone((w, h, t) => codeScreen(w, h, t, T.cre + .2, CODE), { label: "L'AMICO USA IL CODICE" })],
    [T.acq, SH.pos('buddy', T.carta + .1, '10,00 €', { label: 'ACQUISTO ≥ 10 €' })],
    [T.pre - .1, SH.money('+50 € A LUI', { px: 150, ui: (t, u) => { if (t > T.alt - .1) bigNum('+50 € A TE', CX, 830, 150, '#ffd23a', 40, back(clamp((t - T.alt + .1) / .3), 2.4)); } })],
    [T.L(3), SH.heroMid({ armR: [150, 20, 'fist'], armL: [150, 20, 'fist'], ui: (t, u) => bigNum('100 €', CX, 420, 150, '#4ade80', 40, back(clamp(u / .3), 2.4)) })],
    [T.ogni, SH.grid(T.ogni + .1, 1.6)],
    [T.end, SH.cta(T.info)] ],
  shakes: T => [[T.occ, 14, .35], [T.pre, 16, .4], [T.alt, 12, .3]],
  sounds: (T, at) => { at(0, 'drone', .8); at(.3, 'notif'); at(.9, 'heart', .7); at(T.occ, 'hit'); at(T.occ, 'boom', .5); at(T.que - .2, 'riser', .5); at(T.que + .1, 'cash');
    at(T.ris + .5, 'notif', .5); at(T.fin, 'fail', .7); at(T.man, 'notif'); at(T.man + 1.2, 'notif'); for (let k = 0; k < CODE.length; k += 2) at(T.cre + .2 + k * .055, 'click'); at(T.carta + .1, 'ok'); at(T.pre - .05, 'boom'); at(T.pre, 'cash'); at(T.alt, 'cash'); at(T.alt, 'coins');
    at(T.L(3), 'fanfare', .4); at(T.ogni, 'riser', .5); } });
