// Normale vs Furbo — "Cena tra amici, conto da centocinquanta euro."
import { cine, CODE, codeScreen, chatScreen, pill, sayBubble, CX, back, clamp } from './cine.js';
import { DU, PR, payPose, pointPose } from './duel.js';
cine({ KEY: /^(normale|furba|conto|cinquanta|centocinquanta|Fine|pago|Buddy|UniCredit|codice|carta|quota|zero|amico|INFO|commenti)$/i,
  words: { cen: [0, /Cena/], uno: [0, /Uno/], div: [1, /divide/], paga: [1, /paga/], fine: [1, /Fine/], pag: [2, /pago/], bud: [2, /Buddy/], cod: [2, /codice/], paga2: [2, /paga/], carta: [2, /carta/], quo: [2, /quota/], gua: [2, /guadagna/], ris: [3, /Risultato/], fur: [3, /Furba/], alt: [3, /altri/] },
  shots: T => [
    [0, DU.split({ sit: 'CONTO: 150 € 🍕', tSit: T.cen, rev: 'UNO CI GUADAGNA 50 € 👀', tRev: T.uno, heroFace: t => ({ shades: t > T.uno }) })],
    [T.L(1), DU.normal(PR.pos('gray', T.paga + .15, '30,00 €', 'LA SUA PARTE'), { pose: payPose('gray', T.paga + .15), ui: (t, u) => pill('150 ÷ 5 = 30 €', CX, 340, back(clamp(u / .3), 2.2), '#4b5563', 50) })],
    [T.fine, DU.grayClose('+0 €')],
    [T.L(2), DU.furbo(null, { pose: () => ({ armR: [175, -10, 'open'], hop: .2 }), ui: (t, u) => { if (t > T.pag - .1) sayBubble('PAGO IO! 😎', 520, 560, (t - T.pag + .1) / .3, 64, -90); } })],
    [T.bud, DU.furbo(PR.phone((w, h, t) => codeScreen(w, h, t, T.cod, CODE)), { pose: pointPose, ui: (t, u) => pill('CONTO BUDDY UNICREDIT', CX, 340, back(clamp(u / .3), 2.2), '#6d4bff', 44) })],
    [T.paga2, DU.furbo(PR.pos('buddy', T.carta + .1, '150,00 €'), { pose: payPose('buddy', T.carta + .1), ui: (t, u) => pill('PAGA TUTTO CON LA CARTA BUDDY', CX, 340, back(clamp(u / .3), 2.2), '#6d4bff', 40) })],
    [T.quo - .2, DU.furbo(PR.phone((w, h, t) => chatScreen(w, h, t, 'Pizzata 🍕', '5 partecipanti', [{ t: T.quo, text: 'ti ho mandato 30 € 👍', from: 'Ale', col: '#c2410c' }, { t: T.quo + .3, text: 'anche io', from: 'Giulia', col: '#7c3aed' }])), { pose: pointPose })],
    [T.gua - .1, DU.heroWin('+50 €')],
    [T.ris, DU.result([T.fur, T.alt + .1])],
    [T.end, DU.cta(T.info)] ],
  shakes: T => [[T.gua, 16, .4]],
  sounds: (T, at) => { at(0, 'boom', .5); at(.3, 'swoosh'); at(T.cen, 'pop'); at(T.uno, 'sting', .5); at(T.paga + .15, 'menu'); at(T.fine, 'fail', .7); at(T.pag - .1, 'boing', .6);
    for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.carta + .1, 'ok'); at(T.quo, 'notif'); at(T.quo + .3, 'notif'); at(T.gua - .1, 'boom'); at(T.gua, 'cash'); at(T.gua + .1, 'coins'); at(T.ris + .2, 'thud'); at(T.fur, 'cash'); at(T.alt + .1, 'cash'); at(T.alt + .1, 'fanfare', .4); } });
