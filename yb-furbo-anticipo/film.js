// Problema: "Organizzi la cena, anticipi tu centocinquanta euro… e poi rincorri gli amici."
import { cine, CODE, codeScreen, chatScreen, pill, CX, back, clamp } from './cine.js';
import { ST, PR, payPose, pointPose } from './story.js';
const SAD = { sad: 1 }, ROWS = [['5x pizza', '60,00'], ['5x birra', '30,00'], ['antipasti', '40,00'], ['dolci', '20,00']];
cine({ KEY: /^(anticipi|centocinquanta|settimane|messaggi|paga|Aspetta|Buddy|UniCredit|codice|carta|cinquanta|conviene|quote|amico|INFO|commenti)$/i,
  words: { ant: [0, /anticipi/], rin: [0, /rincorrere/], man: [1, /manda/], qua: [1, /qualcuno/], cre: [3, /crei/], cod: [3, /codice/], ant2: [3, /anticipi/], carta: [3, /carta/], gua: [3, /guadagnare/], con: [3, /conviene/], quo: [4, /quote/], pas: [4, /passa/], ami: [4, /amico/], alt: [4, /altri/] },
  shots: T => [
    [0, ST.hero(PR.receipt(ROWS, '150,00 €'), { pose: pointPose(), ui: (t, u) => { if (t > T.ant) pill('ANTICIPI TU 150 €', CX, 250, back(clamp((t - T.ant) / .3), 2.2), '#1d1d24', 54); } })],
    [T.rin, ST.hero(PR.phone((w, h, t) => chatScreen(w, h, t, 'Pizzata 🍕', '5 partecipanti', [{ t: -9, text: 'Mi mandate 30 € a testa? 🙏', me: true }, { t: T.rin + .4, text: 'domani 👍', from: 'Ale', col: '#c2410c' }])), { pose: pointPose(SAD), ui: (t, u) => pill('2 SETTIMANE DOPO… 🕸️', CX, 250, back(clamp(u / .3), 2.2), '#6b7280', 50) })],
    [T.L(1), ST.gray(PR.pos('gray', T.L(1) + .9, '150,00 €'), { pose: payPose('gray', T.L(1) + .9) })],
    [T.man, ST.gray(PR.phone((w, h, t) => chatScreen(w, h, t, 'Pizzata 🍕', '5 partecipanti', [{ t: -9, text: 'Ragazzi i soldi? 🙏', me: true }, { t: T.man + .3, text: '??', me: true }, { t: T.man + .7, text: 'ci siete? 😤', me: true }])), { pose: pointPose() })],
    [T.qua, ST.grayClose('-30 € 😤')],
    [T.L(2), ST.aspetta()],
    [T.cre, ST.hero(PR.phone((w, h, t) => codeScreen(w, h, t, T.cod, CODE)), { pose: pointPose(), ui: (t, u) => pill('CONTO BUDDY UNICREDIT', CX, 300, back(clamp(u / .3), 2.2), '#6d4bff', 46) })],
    [T.ant2, ST.hero(PR.pos('buddy', T.carta + .1, '150,00 €'), { pose: payPose('buddy', T.carta + .1), ui: (t, u) => pill('ANTICIPI CON LA CARTA BUDDY', CX, 300, back(clamp(u / .3), 2.2), '#6d4bff', 44) })],
    [T.gua - .1, ST.win('+50 €')],
    [T.L(4), ST.hero(PR.phone((w, h, t) => chatScreen(w, h, t, 'Pizzata 🍕', '5 partecipanti', [{ t: T.quo, text: 'ti ho mandato 30 € 👍', from: 'Ale', col: '#c2410c' }, { t: T.pas, text: 'Grazie! Usate il mio codice amico 😏 ' + CODE, me: true }, { t: T.ami, text: 'fatto 🔥', from: 'Giulia', col: '#7c3aed' }, { t: T.alt, text: 'anche io', from: 'Davide', col: '#0e7490' }])), { pose: pointPose({ grin: 1, shades: 1 }), ui: (t, u) => { if (t > T.alt) pill('+50 € PER AMICO', CX, 300, back(clamp((t - T.alt) / .3), 2.2), '#16a34a', 50); } })],
    [T.end, ST.cta(T.info)] ],
  shakes: T => [[T.L(2), 14, .35], [T.gua, 16, .4]],
  sounds: (T, at) => { at(0, 'drone', .6); at(T.ant, 'cash', .5); at(T.rin + .4, 'notif', .5); at(T.L(1) + .9, 'menu'); [T.man + .3, T.man + .7].forEach(x => at(x, 'notif', .5)); at(T.qua, 'fail', .7); at(T.L(2), 'hit'); at(T.L(2), 'boom', .5);
    for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + .8, 'ding'); at(T.carta + .1, 'ok'); at(T.gua - .1, 'boom'); at(T.gua, 'cash'); at(T.gua + .1, 'coins'); [T.quo, T.pas, T.ami, T.alt].forEach(x => at(x, 'notif', .6)); at(T.alt, 'cash'); } });
