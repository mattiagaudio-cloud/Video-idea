// Problema: "La spesa costa sempre di più: ottanta euro per due borse."
import { cine, CODE, codeScreen, chatScreen, pill, CX, back, clamp } from './cine.js';
import { ST, PR, payPose, pointPose, setShop } from './story.js';
const SAD = { sad: 1 }, ROWS = [['pasta', '6,40'], ['carne', '24,90'], ['frutta', '12,30'], ['detersivi', '18,60'], ['altro', '17,80']];
cine({ KEY: /^(spesa|ottanta|borse|sospira|Aspetta|Buddy|UniCredit|codice|carta|cinquanta|male|amico|INFO|commenti)$/i,
  words: { ott: [0, /ottanta/], gua0: [1, /guarda/], sos: [1, /sospira/], cre: [3, /crei/], cod: [3, /codice/], paghi: [3, /paghi/], carta: [3, /carta/], gua: [3, /guadagni/], su: [3, /Su/], ogni: [4, /ogni/], ami: [4, /amico/], alt: [4, /altri/] },
  shots: T => [
    [0, ST.hero(PR.receipt(ROWS, '80,00 €'), { set: setShop, pose: pointPose(SAD), ui: (t, u) => { if (t > T.ott) pill('80 € PER 2 BORSE 😬', CX, 250, back(clamp((t - T.ott) / .3), 2.2), '#c4121c', 54); } })],
    [T.gua0, ST.gray(PR.receipt(ROWS, '80,00 €'), { pose: pointPose() })],
    [T.sos, ST.gray(PR.pos('gray', T.sos + .6, '80,00 €'), { pose: payPose('gray', T.sos + .6) })],
    [T.L(2), ST.aspetta()],
    [T.cre, ST.hero(PR.phone((w, h, t) => codeScreen(w, h, t, T.cod, CODE)), { pose: pointPose(), ui: (t, u) => pill('CONTO BUDDY UNICREDIT', CX, 300, back(clamp(u / .3), 2.2), '#6d4bff', 46) })],
    [T.paghi, ST.hero(PR.pos('buddy', T.carta + .1, '80,00 €'), { set: setShop, pose: payPose('buddy', T.carta + .1), ui: (t, u) => pill('CARTA BUDDY', CX, 300, back(clamp(u / .3), 2.2), '#6d4bff', 46) })],
    [T.gua - .1, ST.win('+50 €')],
    [T.su, ST.hero(PR.receipt(ROWS, '80,00 €'), { set: setShop, pose: pointPose({ grin: 1, shades: 1 }), ui: (t, u) => pill('SPESA 80 € · +50 € 😏', CX, 300, back(clamp(u / .3), 2.2), '#16a34a', 50) })],
    [T.ogni, ST.hero(PR.phone((w, h, t) => chatScreen(w, h, t, 'Famiglia 🏠', '5 partecipanti', [{ t: T.ogni - .1, text: 'Usate il mio codice amico 😏 ' + CODE, me: true }, { t: T.ami, text: 'fatto 👍', from: 'Fra', col: '#c2410c' }, { t: T.alt, text: 'anche io!', from: 'Sofi', col: '#7c3aed' }])), { pose: pointPose({ grin: 1 }), ui: (t, u) => { if (t > T.alt) pill('+50 € PER AMICO', CX, 300, back(clamp((t - T.alt) / .3), 2.2), '#16a34a', 50); } })],
    [T.end, ST.cta(T.info)] ],
  shakes: T => [[T.L(2), 14, .35], [T.gua, 16, .4]],
  sounds: (T, at) => { at(0, 'drone', .6); at(T.ott, 'fail', .6); at(T.sos + .6, 'menu'); at(T.sos + .2, 'thud'); at(T.L(2), 'hit'); at(T.L(2), 'boom', .5);
    for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + .8, 'ding'); at(T.carta + .1, 'ok'); at(T.gua - .1, 'boom'); at(T.gua, 'cash'); at(T.gua + .1, 'coins'); [T.ogni - .1, T.ami, T.alt].forEach(x => at(x, 'notif', .6)); at(T.alt, 'cash'); } });
