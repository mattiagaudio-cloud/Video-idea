// "Sono le tre di notte. Ti arriva un messaggio... da te stesso. Inviato nel 2031." — horror three.js: dark bedroom, the phone lights up; a chat from
// "Tu" (last seen: 2031, glitching): "Non fare il mio errore. Io ho aspettato troppo." then the Buddy steps, then a photo... of the code. Code card.
import { cam, U, draw, V, B, clockDraw, phoneScreen, bedroomAnim } from './h3d.js';
import { clamp, lerp, eo, back, chunks, captions, W, H, X, SC, A, wt, GREEN, RED, tag, codeCard } from './kit.js';
import { codeEnd } from './common.js';
import { bigWord, banner, chat, shakeV } from './hor2d.js';
const P_PHONE = V(1.57, .61, -2.39), P_CLOCK = V(1.35, .655, -2.53);
function look(p, l, fov, sh = 0, t = 0) { cam.position.copy(p).add(shakeV(t, sh)); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(l); }
function lock(g, w, h) { g.fillStyle = '#0a0d16'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = "96px 'Lilita One'"; g.fillText('03:00', w / 2, 170); g.fillStyle = 'rgba(40,44,54,.95)'; g.beginPath(); g.roundRect(20, 260, w - 40, 120, 22); g.fill();
  g.fillStyle = '#30a46c'; g.beginPath(); g.arc(60, 300, 18, 0, 7); g.fill(); g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = "26px 'Lilita One'"; g.fillText('Tu', 90, 308); g.fillStyle = '#b8bcc8'; g.font = "20px 'Lilita One'"; g.fillText('Non fare il mio errore…', 90, 350); }
function photo(u) { X.fillStyle = '#e9e4d6'; X.fillRect(-270, -125, 540, 250); X.fillStyle = '#1d1d24'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.font = "30px 'Lilita One'"; X.fillText('CODICE AMICO', 0, -60);
  X.font = "700 44px 'JB Mono'"; X.fillText('B2601M2FCQ7OBC', 0, 10); X.fillStyle = `rgba(0,0,0,${.6 * (1 - clamp(u / 1.2))})`; X.fillRect(-270, -125, 540, 250); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { mes: wt(L[0], /messaggio/), te: wt(L[1], /stesso/), anno: wt(L[1], /duemila/), err: wt(L[2], /errore/), asp: wt(L[2], /aspettato/), apr: wt(L[3], /Apri/), acq: wt(L[3], /acquisto/),
    arr: wt(L[3], /arrivano/), ult: wt(L[4], /ultimo/), fot: wt(L[4], /foto/), cod: wt(L[4], /codice/) };
  const MS = [{ t: L[2].t0 + .1, text: 'Non fare il mio errore.' }, { t: T.asp - .1, text: 'Io ho aspettato troppo.' }, { t: T.apr, text: 'Apri un conto Buddy con un codice amico.' },
    { t: T.acq, text: 'Fai un acquisto di almeno 10 € con la carta Buddy.' }, { t: T.arr, text: 'Ti arrivano 50 € di bonus.' }, { t: T.cod - .3, img: 1 }];
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .12) i = k;
    clockDraw(Math.floor(t * 1.5) % 2 ? '03:00' : '03 00'); bedroomAnim(t, { wind: i >= 1 ? .6 : 0, door: i >= 4 ? .25 : 0 });
    phoneScreen(t > T.mes - .2 ? 1 : 0, (g, w, h) => lock(g, w, h));
    const vib = t > T.mes - .2 && t < T.mes + .6 ? Math.sin(t * 90) * .01 : 0; B.phone.position.x = .12 + vib;
    const hit = A(t, T.te, .05) * (1 - A(t, T.te + .05, .6)), hit2 = A(t, T.anno, .05) * (1 - A(t, T.anno + .05, .7)), hit3 = A(t, T.fot, .05) * (1 - A(t, T.fot + .05, .5));
    U.glitch.value = Math.max(hit, hit2, hit3, Math.sin(t * 2.3) > .99 ? .3 : 0, t > L[5].t0 - .2 && t < L[5].t0 + .2 ? .8 : 0); U.flash.value = Math.max(hit, hit2) * .15; U.red.value = hit2 * .6; U.grain.value = .08; U.vig.value = .8;
    if (i === 0) { const u = eo(clamp(t / (L[1].t0 + .3))); look(V(lerp(-.6, 1.2, u), lerp(1.7, 1.15, u), lerp(1.6, -1.5, u)), P_CLOCK.clone().lerp(P_PHONE, .6), lerp(52, 40, u), .003, t); }
    else { const u = (t - L[1].t0) * .06; look(V(1.57 + Math.cos(u + .6) * 1.1, 1.25, -2.39 + Math.sin(u + .6) * 1.1 + .2), P_PHONE, 50, .006 + hit * .03, t); }
    draw(t);
    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) { banner(A(t, T.mes - .2, .4), 'Tu', 'Non fare il mio errore…', 'MESSAGGI'); bigWord('03:00', 540, 640, A(t, .2, .5), '#ff2a2a', 170); }
    if (i >= 1 && i < 5) { X.fillStyle = 'rgba(0,0,0,.45)'; X.fillRect(0, 0, W, H); const sub = t > T.anno ? 'inviato: 16/12/2031' : 'ultimo accesso: —';
      chat(t, A(t, L[1].t0 - .1, .4), MS, (i === 2 && t < L[2].t0 + .1) || (i === 4 && t < T.cod - .3) || (i === 3 && t < T.apr), 'Tu', sub, photo);
      if (i === 1 && t > T.anno) bigWord('2031', 540, 300, A(t, T.anno, .3), '#ff2a2a', 150); }
    if (i === 5) { X.fillStyle = 'rgba(0,0,0,.45)'; X.fillRect(0, 0, W, H); codeEnd(t, L[5], codeCard); }
    captions(X, t, CH, { y: 1700, stroke: '#000000', hi: '#ff3b3b', px: 88 });
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(0, 'drone'); at(.2, 'heart'); at(T.mes - .2, 'buzz'); at(T.mes - .2, 'notif'); at(T.te, 'hit'); at(T.te, 'static'); at(T.anno, 'static'); at(T.anno + .05, 'hit');
  MS.forEach(m => at(m.t, 'pop')); at(T.arr + .1, 'cash'); at(T.fot, 'static'); at(T.fot + .05, 'heart'); at(L[5].t0 - .2, 'static'); at(wt(L[5], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
