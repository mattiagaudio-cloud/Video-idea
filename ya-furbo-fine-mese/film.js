// Problema: "È il venti del mese e sul conto ti restano trenta euro."
import { cine, CODE, codeScreen, chatScreen, saldoScreen, pill, CX, back, clamp, X } from './cine.js';
import { callScreen } from './more.js';
import { ST, PR, payPose, pointPose, wallCal, setShop } from './story.js';
const SAD = { sad: 1 };
cine({ KEY: /^(venti|trenta|genitori|colpa|Aspetta|comunque|Buddy|UniCredit|codice|carta|cinquanta|amico|INFO|commenti)$/i,
  words: { ven: [0, /venti/], res: [0, /restano/], chi: [1, /chiede/], rin: [1, /rinuncia/], col: [1, /colpa/], spe: [3, /spesa/], cre: [3, /crei/], cod: [3, /codice/], paghi: [3, /paghi/], carta: [3, /carta/], gua: [3, /guadagnare/], pas: [4, /passi/], ami: [4, /amico/], alt: [4, /altri/] },
  shots: T => [
    [0, ST.hero(PR.phone((w, h, t) => saldoScreen(w, h, t, 30, 'show', '#c4121c')), { pose: pointPose(SAD), back: t => wallCal(700, 330, .9, 20), ui: (t, u) => { if (t > T.res) pill('SALDO: 30 € 😬', CX, 250, back(clamp((t - T.res) / .3), 2.2), '#c4121c', 54); } })],
    [T.chi, ST.gray(PR.phone((w, h, t) => callScreen(w, h, t, 'Mamma ❤️', 'chiamata in corso…')), { pose: () => ({ armR: [150, 40, 'fist'] }) })],
    [T.rin, ST.gray(PR.phone((w, h, t) => chatScreen(w, h, t, 'Amici 🍻', '6 partecipanti', [{ t: T.rin - .3, text: 'Stasera tutti fuori? 🍕', from: 'Ale', col: '#c2410c' }, { t: T.rin + .5, text: 'non posso ragazzi… 😔', me: true }])), { pose: pointPose() })],
    [T.col, ST.grayClose('😔')],
    [T.L(2), ST.aspetta()],
    [T.spe, ST.hero(null, { set: setShop, pose: () => ({ armR: [60, -40, 'point'] }), ui: (t, u) => pill('LA SPESA DA 10 € 🛒', CX, 300, back(clamp(u / .3), 2.2), '#1d1d24', 54) })],
    [T.cre, ST.hero(PR.phone((w, h, t) => codeScreen(w, h, t, T.cod, CODE)), { pose: pointPose(), ui: (t, u) => pill('CONTO BUDDY UNICREDIT', CX, 300, back(clamp(u / .3), 2.2), '#6d4bff', 46) })],
    [T.paghi, ST.hero(PR.pos('buddy', T.carta + .1, '10,00 €'), { set: setShop, pose: payPose('buddy', T.carta + .1), ui: (t, u) => pill('CARTA BUDDY', CX, 300, back(clamp(u / .3), 2.2), '#6d4bff', 46) })],
    [T.gua - .1, ST.win('+50 €')],
    [T.L(4), ST.hero(PR.phone((w, h, t) => chatScreen(w, h, t, 'Amici 🍻', '6 partecipanti', [{ t: T.pas, text: 'Usate il mio codice amico 😏 ' + CODE, me: true }, { t: T.ami, text: 'fatto 🔥', from: 'Ale', col: '#c2410c' }, { t: T.alt, text: 'anche io!', from: 'Giulia', col: '#7c3aed' }])), { pose: pointPose({ grin: 1, shades: 1 }), ui: (t, u) => { if (t > T.alt) pill('+50 € PER AMICO', CX, 300, back(clamp((t - T.alt) / .3), 2.2), '#16a34a', 50); } })],
    [T.end, ST.cta(T.info)] ],
  shakes: T => [[T.L(2), 14, .35], [T.gua, 16, .4]],
  sounds: (T, at) => { at(0, 'drone', .6); at(T.res, 'fail', .6); at(T.chi, 'notif', .5); at(T.rin + .5, 'notif', .5); at(T.col, 'thud'); at(T.L(2), 'hit'); at(T.L(2), 'boom', .5);
    for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + .8, 'ding'); at(T.carta + .1, 'ok'); at(T.gua - .1, 'boom'); at(T.gua, 'cash'); at(T.gua + .1, 'coins'); [T.pas, T.ami, T.alt].forEach(x => at(x, 'notif', .6)); at(T.alt, 'cash'); } });
