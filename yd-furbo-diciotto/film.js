// Problema: "Hai appena compiuto diciotto anni, vuoi uscire con gli amici, ma in tasca hai sempre zero."
import { cine, CODE, codeScreen, chatScreen, saldoScreen, pill, CX, back, clamp } from './cine.js';
import { ST, PR, payPose, pointPose } from './story.js';
import { cake } from './more.js';
import { X } from './cine.js';
const SAD = { sad: 1 };
cine({ KEY: /^(diciotto|zero|paghetta|no|Aspetta|Buddy|UniCredit|codice|carta|cinquanta|classe|amico|INFO|commenti)$/i,
  words: { usc: [0, /uscire/], zer: [0, /zero/], asp: [1, /aspetta/], dic: [1, /dice/], cre: [3, /crei/], cod: [3, /codice/], fai: [3, /fai/], carta: [3, /carta/], gua: [3, /guadagni/], cla: [4, /classe/], ami: [4, /amico/], alt: [4, /altri/] },
  shots: T => [
    [0, ST.hero(PR.phone((w, h, t) => saldoScreen(w, h, t, 0, 'show', '#c4121c')), { pose: pointPose(SAD), back: t => { X.save(); X.translate(700, 380); cake(0, 0, .9); X.restore(); }, ui: (t, u) => { pill('18 ANNI 🎂', CX, 250, back(clamp(u / .3), 2.2), '#7c3aed', 54); if (t > T.zer) pill('IN TASCA: 0 € 😬', CX, 360, back(clamp((t - T.zer) / .3), 2.2), '#c4121c', 50); } })],
    [T.L(1), ST.gray(PR.phone((w, h, t) => saldoScreen(w, h, t, 0, 'show', '#6b7280')), { pose: pointPose(), ui: (t, u) => pill('ASPETTA LA PAGHETTA ⏳', CX, 300, back(clamp((t - T.asp) / .3), 2.2), '#6b7280', 48) })],
    [T.dic, ST.gray(PR.phone((w, h, t) => chatScreen(w, h, t, '5ªB 🎓', '24 partecipanti', [{ t: T.dic - .3, text: 'Sabato discoteca? 🪩', from: 'Marco', col: '#c2410c' }, { t: T.dic + .4, text: 'no raga, non posso 😔', me: true }])), { pose: pointPose() })],
    [T.L(1) + (T.L(2) - T.L(1)) * .82, ST.grayClose('😔')],
    [T.L(2), ST.aspetta()],
    [T.cre, ST.hero(PR.phone((w, h, t) => codeScreen(w, h, t, T.cod, CODE)), { pose: pointPose(), ui: (t, u) => pill('CONTO BUDDY UNICREDIT', CX, 300, back(clamp(u / .3), 2.2), '#6d4bff', 46) })],
    [T.fai, ST.hero(PR.pos('buddy', T.carta + .1, '10,00 €'), { pose: payPose('buddy', T.carta + .1), ui: (t, u) => pill('ACQUISTO ≥ 10 € CON LA CARTA', CX, 300, back(clamp(u / .3), 2.2), '#6d4bff', 42) })],
    [T.gua - .1, ST.win('+50 €')],
    [T.L(4), ST.hero(PR.phone((w, h, t) => chatScreen(w, h, t, '5ªB 🎓', '24 partecipanti', [{ t: T.cla, text: 'Usate il mio codice amico 😏 ' + CODE, me: true }, { t: T.ami, text: 'fatto 🔥', from: 'Marco', col: '#c2410c' }, { t: T.ami + .4, text: 'anche io!', from: 'Giulia', col: '#7c3aed' }, { t: T.alt, text: 'fatto 💪', from: 'Luca', col: '#0e7490' }])), { pose: pointPose({ grin: 1, shades: 1 }), ui: (t, u) => { if (t > T.alt) pill('+50 € PER AMICO', CX, 300, back(clamp((t - T.alt) / .3), 2.2), '#16a34a', 50); } })],
    [T.end, ST.cta(T.info)] ],
  shakes: T => [[T.L(2), 14, .35], [T.gua, 16, .4]],
  sounds: (T, at) => { at(0, 'drone', .6); at(T.zer, 'fail', .6); at(T.dic - .3, 'notif', .5); at(T.dic + .4, 'notif', .5); at(T.L(2), 'hit'); at(T.L(2), 'boom', .5);
    for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + .8, 'ding'); at(T.carta + .1, 'ok'); at(T.gua - .1, 'boom'); at(T.gua, 'cash'); at(T.gua + .1, 'coins'); [T.cla, T.ami, T.ami + .4, T.alt].forEach(x => at(x, 'notif', .6)); at(T.alt, 'cash'); } });
