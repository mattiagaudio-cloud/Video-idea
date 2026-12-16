// "Sono le tre di notte. Ti chiama un numero sconosciuto... è la finanza." — horror three.js: dark bedroom, red clock 03:00, the phone on the
// nightstand lights the room and vibrates; answer → glitch, "È LA FINANZA"; they ask about the extra 50 €; you explain Buddy; silence, the clock
// flips to 03:01, the door is open... "e il codice amico... ce lo dai?" → code.
import { scene, cam, U, draw, V, B, clockDraw, phoneScreen, bedroomAnim, TAU, hash } from './h3d.js';
import { clamp, lerp, eo, back, chunks, captions, W, H, X, SC, A, wt, GREEN, RED, tag, codeCard } from './kit.js';
import { codeEnd } from './common.js';
import { callScr, stepsPanel, bigWord, shakeV } from './hor2d.js';
const P_PHONE = V(1.57, .61, -2.39), P_CLOCK = V(1.35, .655, -2.53), P_DOOR = V(2.97, 1.05, .6);
function look(p, l, fov, sh = 0, t = 0) { cam.position.copy(p).add(shakeV(t, sh)); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(l); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { chi: wt(L[1], /chiama/), ris: wt(L[1], /rispondi/), fin: wt(L[1], /finanza/), c50: wt(L[2], /cinquanta/), dove: wt(L[2], /dove/), mez: wt(L[3], /addormentato/),
    cod: wt(L[3], /codice/), acq: wt(L[3], /acquisto/), car: wt(L[3], /carta/), sil: wt(L[4], /Silenzio/), poi: wt(L[4], /Poi/), ami: wt(L[4], /amico/), dai: wt(L[4], /dai/) };
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .12) i = k;
    const ring = t > T.chi - .1 && t < T.ris, call = t >= T.ris && t < L[5].t0;
    clockDraw(t < T.sil + .3 ? (Math.floor(t * 1.5) % 2 ? '03:00' : '03 00') : '03:01');
    phoneScreen(ring || call ? 1 : 0, (g, w, h) => callScr(g, w, h, t, ring ? 0 : t - T.ris, ring));
    const vib = ring ? Math.sin(t * 90) * .012 * (Math.sin(t * 13.8) > -.2 ? 1 : 0) : 0; B.phone.rotation.y = -.35 + vib * 3; B.phone.position.x = .12 + vib;
    const door = i >= 2 ? clamp((t - L[2].t0) / 6) * .5 + (i >= 4 && t > T.poi ? clamp((t - T.poi) / .25) * .25 : 0) : 0;
    bedroomAnim(t, { door, wind: i === 4 && t > T.poi ? 1 : 0 });
    // fx
    const hitF = Math.max(A(t, T.fin, .05) * (1 - A(t, T.fin + .05, .5)), i === 4 ? A(t, T.ami, .05) * (1 - A(t, T.ami + .05, .6)) : 0);
    U.glitch.value = Math.max(hitF, ring ? .08 * (Math.sin(t * 7) > .9 ? 1 : 0) : 0, t > L[5].t0 - .2 && t < L[5].t0 + .25 ? .8 : 0);
    U.flash.value = hitF * .25; U.red.value = (t > T.fin && t < T.fin + .9 ? 1 - clamp((t - T.fin) / .9) : 0) * .7 + (i === 4 && t > T.ami ? .2 : 0);
    U.vig.value = .8; U.grain.value = .08; U.ca.value = .0015 + hitF * .01; U.barrel.value = 0;
    // camera
    if (i === 0) { const u = eo(clamp(t / (L[1].t0 + .2))); look(V(lerp(2.3, 1.75, u), lerp(1.6, 1.2, u), lerp(2.2, .2, u)), P_CLOCK.clone().lerp(P_PHONE, .4), 46, .004, t); }
    else if (i === 1) { const u = eo(clamp((t - L[1].t0) / (T.fin - L[1].t0))); look(V(lerp(1.9, 1.62, u), lerp(1.15, .98, u), lerp(-1.3, -1.95, u)), P_PHONE, lerp(46, 40, u), t > T.fin ? .03 * (1 - clamp((t - T.fin) / .8)) : .003, t); }
    else if (i === 2) { const u = clamp((t - L[2].t0) / (L[2].t1 - L[2].t0 + .5)); look(V(lerp(-1.6, -1.1, eo(u)), 1.45, lerp(-2.3, -1.9, u)), V(2.9, 1.0, .45), lerp(58, 46, eo(u)), .006, t); }
    else if (i === 3) { const u = (t - L[3].t0) * .05; look(V(.2 + Math.cos(u + 1.2) * 2.4, 1.7, -1.6 + Math.sin(u + 1.2) * 2.4), V(.4, .6, -1.9), 55, .004, t); }
    else if (i === 4) { if (t < T.poi) look(V(1.5, .85, -1.95), P_CLOCK, 26, 0, t); else { const u = eo(clamp((t - T.poi) / 1.2)); look(V(lerp(-1.6, -.6, u), 1.4, lerp(-2.3, -1.4, u)), V(2.9, 1.0, .45), lerp(58, 40, u), .01, t); } }
    else look(V(1.75, 1.3, -.4), P_PHONE, 50, .003, t);
    draw(t);
    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) bigWord('03:00', 540, 520, A(t, .2, .5), '#ff2a2a', 190);
    if (i === 1 && t > T.fin) tag('È LA FINANZA', 540, 520, A(t, T.fin, .25), RED, 92);
    if (i === 2 && t > T.c50 - .1) { bigWord('+50 €', 540, 560, A(t, T.c50 - .1, .3), '#ffffff', 170); if (t > T.dove) tag('DA DOVE ARRIVANO?', 540, 760, A(t, T.dove, .3), RED, 64); }
    if (i === 3) stepsPanel(t, A(t, L[3].t0 - .05, .35), [[T.cod, 'Conto Buddy', 'con un codice amico'], [T.acq, 'Acquisto ≥ 10 €', 'con la carta Buddy'], [T.car + .5, '+50 € di bonus', 'ecco da dove arrivano']]);
    if (i === 4 && t < T.poi) bigWord('SILENZIO.', 540, 560, A(t, T.sil, .3), '#ffffff', 120);
    if (i === 4 && t > T.ami) tag('…CE LO DAI?', 540, 560, A(t, T.ami, .25), RED, 92);
    if (i === 5) { X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(0, 0, W, H); codeEnd(t, L[5], codeCard); }
    captions(X, t, CH, { y: 1480, stroke: '#000000', hi: '#ff3b3b', px: 92 });
  }
  const EV = []; const at = (t, type, v) => EV.push(v ? { t, type, v } : { t, type });
  at(0, 'drone'); at(.15, 'heart'); at(1.2, 'heart'); at(T.chi - .1, 'buzz'); at(T.chi + .9, 'buzz'); at(T.ris, 'click'); at(T.fin, 'hit'); at(T.fin, 'static');
  at(L[2].t0, 'creak'); at(T.c50 - .1, 'heart'); at(L[3].t0 - .05, 'whoosh'); at(T.cod, 'ding'); at(T.acq, 'ding'); at(T.car + .5, 'cash');
  at(T.sil, 'static'); at(T.sil + .3, 'tick'); at(T.sil + 1, 'tick'); at(T.poi, 'creak'); at(T.ami, 'hit'); at(L[5].t0 - .2, 'static'); at(L[5].t0, 'whoosh'); at(wt(L[5], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
