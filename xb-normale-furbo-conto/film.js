// Normale vs Furbo — "Devono aprire un conto online."
import { cine, CODE, codeScreen, pill, CX, back, clamp } from './cine.js';
import { DU, PR, payPose, pointPose } from './duel.js';
cine({ KEY: /^(normale|furba|conto|online|cinquanta|vuoto|Fine|Buddy|UniCredit|codice|carta|zero|amico|INFO|commenti)$/i,
  words: { dev: [0, /Devono/], uno: [0, /Uno/], reg: [1, /registra/], fine: [1, /Fine/], bud: [2, /Buddy/], cod: [2, /codice/], poi: [2, /poi/], carta: [2, /carta/], gua: [2, /cinquanta/], ris: [3, /Risultato/], fur: [3, /Furba/], ogni: [3, /ogni/], alt: [3, /altri/] },
  shots: T => [
    [0, DU.split({ sit: 'DEVONO APRIRE UN CONTO', tSit: T.dev, rev: 'UNO CI GUADAGNA 50 € 👀', tRev: T.uno, heroFace: t => ({ shades: t > T.uno }) })],
    [T.L(1), DU.normal(PR.phone((w, h, t) => codeScreen(w, h, t, 999, CODE)), { pose: pointPose, ui: (t, u) => pill('CODICE AMICO: VUOTO', CX, 340, back(clamp((u - .6) / .3), 2.2), '#6b7280', 46) })],
    [T.fine, DU.grayClose('+0 €')],
    [T.L(2), DU.furbo(PR.phone((w, h, t) => codeScreen(w, h, t, T.cod, CODE)), { pose: pointPose, ui: (t, u) => pill('CON IL CODICE AMICO', CX, 340, back(clamp(u / .3), 2.2), '#6d4bff', 44) })],
    [T.poi, DU.furbo(PR.pos('buddy', T.carta + .1, '10,00 €'), { pose: payPose('buddy', T.carta + .1), ui: (t, u) => pill('CARTA BUDDY', CX, 340, back(clamp(u / .3), 2.2), '#6d4bff', 44) })],
    [T.gua - .1, DU.heroWin('+50 €')],
    [T.ris, DU.result([T.fur, T.alt + .1])],
    [T.end, DU.cta(T.info)] ],
  shakes: T => [[T.gua, 16, .4]],
  sounds: (T, at) => { at(0, 'boom', .5); at(.3, 'swoosh'); at(T.dev, 'pop'); at(T.uno, 'sting', .5); at(T.reg, 'menu'); at(T.fine, 'fail', .7);
    for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + .8, 'ding'); at(T.carta + .1, 'ok'); at(T.gua - .1, 'boom'); at(T.gua, 'cash'); at(T.gua + .1, 'coins'); at(T.ris + .2, 'thud'); at(T.fur, 'cash'); at(T.alt + .1, 'cash'); at(T.alt + .1, 'fanfare', .4); } });
