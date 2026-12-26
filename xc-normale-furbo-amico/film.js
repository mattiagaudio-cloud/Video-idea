// Normale vs Furbo — "Un amico gli chiede: che conto usi?"
import { cine, CODE, codeScreen, chatScreen, pill, CX, back, clamp } from './cine.js';
import { DU, PR, payPose, pointPose } from './duel.js';
const ask = { t: -9, text: 'Ehi, che conto usi? 🤔', from: 'Ale', col: '#c2410c' };
cine({ KEY: /^(normale|furba|conto|cento|cinquanta|Fine|Buddy|UniCredit|codice|carta|zero|amico|testa|INFO|commenti)$/i,
  words: { ami: [0, /amico/], una: [0, /Una/], dic: [1, /dice/], fine: [1, /Fine/], man: [2, /manda/], cre: [2, /crea/], carta: [2, /carta/], gua: [2, /prendono/], ris: [3, /Risultato/], fur: [3, /Furba/], pure: [3, /pure/], alt: [3, /altri/] },
  shots: T => [
    [0, DU.split({ sit: '"CHE CONTO USI?" 🤔', tSit: T.ami, rev: 'UNA RISPOSTA VALE 100 € 👀', tRev: T.una, heroFace: t => ({ shades: t > T.una }) })],
    [T.L(1), DU.normal(PR.phone((w, h, t) => chatScreen(w, h, t, 'Ale', 'online', [ask, { t: T.dic + .2, text: 'quella solita 🤷', me: true }])), { pose: pointPose })],
    [T.fine, DU.grayClose('+0 €')],
    [T.L(2), DU.furbo(PR.phone((w, h, t) => chatScreen(w, h, t, 'Ale', 'online', [ask, { t: T.man, text: 'Apri il conto Buddy UniCredit con il mio codice amico 😏 ' + CODE, me: true }, { t: T.man + 1.2, text: 'fatto! 🔥', from: 'Ale', col: '#c2410c' }])), { pose: pointPose })],
    [T.cre, DU.furbo(PR.phone((w, h, t) => codeScreen(w, h, t, T.cre + .2, CODE)), { pose: pointPose, ui: (t, u) => pill("L'AMICO USA IL CODICE", CX, 340, back(clamp(u / .3), 2.2), '#6d4bff', 44) })],
    [T.gua - .1, DU.heroWin('+50 € A TESTA')],
    [T.ris, DU.result([T.fur, T.alt + .1], { ui: (t, u) => { if (t > T.pure) pill("+50 € ANCHE ALL'AMICO", CX, 880, back(clamp((t - T.pure) / .3), 2.2), '#0e7490', 44); } })],
    [T.end, DU.cta(T.info)] ],
  shakes: T => [[T.gua, 16, .4]],
  sounds: (T, at) => { at(0, 'boom', .5); at(.3, 'swoosh'); at(T.ami, 'notif'); at(T.una, 'sting', .5); at(T.dic + .2, 'notif', .5); at(T.fine, 'fail', .7);
    at(T.man, 'notif'); at(T.man + 1.2, 'notif'); for (let k = 0; k < CODE.length; k += 2) at(T.cre + .2 + k * .055, 'click'); at(T.gua - .1, 'boom'); at(T.gua, 'cash'); at(T.gua + .1, 'coins'); at(T.ris + .2, 'thud'); at(T.fur, 'cash'); at(T.alt + .1, 'cash'); at(T.alt + .1, 'fanfare', .4); } });
