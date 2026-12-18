// "Sono le undici e dieci di sera. Venerdì c'è il Secret Santa in ufficio... e Marco ha pescato Laura." — three.js toy-figure style:
// Marco at his office desk at night (glowing red LED clock 23:10, fairy lights), a Santa hat pops on; the laptop chat with Laura (two
// messages in a year, about an invoice); budget 20 €. The problem isn't the idea, it's money: balance 12 €. He opens Buddy with a friend
// code, ≥10 € purchase, +50 € bonus (coins rain); a gift box pops on the desk "PAGATO COL BONUS", +30 € left over → code.
import { cam, U, DOF, BLOOM, draw, V, OF, toy, twinkle, coinRain, giftBox, scrChat, scrBal, scrSteps, THREE } from './toy3d.js';
import { clamp, lerp, eo, back, chunks, captions, W, H, X, SC, A, wt, GREEN, RED, tag, codeCard, CODE } from './kit.js';
import { codeEnd } from './common.js';
const YEL = '#ffd23a';
const MARCO = toy({ skin: '#f6c9a0', hair: '#5a3220', top: '#3a5f8a', top2: '#2c4a6e', stripe: '#c9a36a', iris: '#4a2a14', pants: '#2c3040' });
MARCO.g.position.set(0, .42, -.8);
const GIFT = giftBox(OF.o, V(-.25, .775, .2), .62); GIFT.visible = false;
function look(p, l, fov, focus) { cam.position.copy(p); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(l); DOF.uniforms.focus.value = focus || p.distanceTo(l); }
const mixV = (a, b, u) => a.clone().lerp(b, u);
const HEAD = V(0, 1.34, -.8);
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { ven: wt(L[0], /Venerd/), san: wt(L[0], /Santa/), mar: wt(L[0], /Marco/), pes: wt(L[0], /pescato/), lau: wt(L[0], /Laura/), par: wt(L[1], /parlato/), due: wt(L[1], /due/), fat: wt(L[1], /fattura/), bud: wt(L[1], /Budget/), ven2: wt(L[1], /venti/),
    idea: wt(L[2], /idea/), pr2: wt(L[2], /problema/, 1), fin: wt(L[2], /fine/), con: wt(L[2], /conto/), dod: wt(L[2], /dodici/), mos: wt(L[3], /mossa/), apr: wt(L[3], /apre/), cod: wt(L[3], /codice/),
    acq: wt(L[4], /acquisto/), die: wt(L[4], /dieci/), car: wt(L[4], /carta/), cin: wt(L[4], /cinquanta/), bon: wt(L[4], /bonus/), reg: wt(L[5], /regalo/), pag: wt(L[5], /paga/), ava: wt(L[5], /avanzano/), tre: wt(L[5], /trenta/) };
  const lap = OF.lap, LC = lap.center(), LN = lap.normal();
  const SIDE = V(0, 1, 0).cross(LN).normalize();
  const scrCam = (d = 1.0, up = .1, side = .12) => [LC.clone().addScaledVector(LN, d).addScaledVector(SIDE, side).add(V(0, up, 0)), LC.clone().add(V(0, -.01, 0))];
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .12) i = k;
    twinkle(t); OF.clock.set('23:10');
    // ---- laptop screen ----
    const g = lap.st.g;
    if (i <= 1) scrChat(g, t, clamp((t - L[1].t0 + .15) / .3), clamp((t - L[1].t0 - .35) / .3));
    else if (i === 2) scrBal(g, t, t > T.dod - .1 ? '12,00 €' : '…', 'Saldo disponibile');
    else scrSteps(g, t, CODE, T.cod - .05, T.acq, T.cin);
    lap.st.tx.needsUpdate = true;
    // ---- Marco ----
    const talk = 0, atScr = { turn: .45, nod: .22, look: [.4, -.7] };
    let P = { look: [0, 0], hat: clamp((t - T.san + .05) / .35), hands: [V(-.2, .36, .55), V(.26, .36, .5)] };
    const typing = s => [V(-.12 + Math.sin(t * 19) * .015, .36 + Math.max(0, Math.sin(t * 23)) * .03 * s, .6), V(.3, .36 + Math.max(0, Math.sin(t * 21 + 1)) * .03 * s, .55)];
    if (i === 0) { if (t < T.pes - .15) P = { ...P, look: [.1, .05], hands: typing(1) }; else P = { ...P, shock: clamp((t - T.pes + .15) / .2), look: [0, .05], hands: [V(-.22, .42, .45), V(.22, .42, .45)] }; }
    else if (i === 1) P = { ...P, ...atScr, hands: typing(t > T.bud ? 0 : 1), sad: t > T.ven2 ? .6 : 0 };
    else if (i === 2) { P = t < T.fin ? { ...P, look: [-.5, .7], tilt: .12, hands: [V(-.08, .62, .32), V(.26, .36, .5)] } : { ...P, ...atScr, sad: t > T.dod ? 1 : .4, hands: [V(-.2, .36, .5), V(.26, .36, .5)] }; }
    else if (i === 3) P = t < T.apr ? { ...P, happy: 1, look: [0, 0], hands: [V(-.2, .36, .5), V(.26, .36, .5)] } : { ...P, ...atScr, happy: .4, hands: typing(1) };
    else if (i === 4) P = t < T.cin - .1 ? { ...P, ...atScr, hands: typing(.6) } : { ...P, happy: 1, shock: t < T.cin + .5 ? .6 : 0, bounce: 1, hands: [V(-.34, .9, .2), V(.34, .9, .2)] };
    else P = { ...P, happy: 1, look: [-.2, -.2], hands: [V(-.24, .4, .48), V(.18, .4, .5)], bounce: t > T.tre ? .6 : 0 };
    MARCO.pose(t, P); const onScr = (i === 1) || (i === 2 && t >= T.con - .1) || (i === 3 && t >= T.apr - .05) || (i === 4 && t < T.cin - .1); MARCO.g.visible = !onScr;
    GIFT.visible = i >= 5; if (GIFT.visible) { const k = back(clamp((t - T.reg + .1) / .4), 2.4); GIFT.scale.setScalar(.62 * Math.max(.01, k)); GIFT.rotation.y = .3 + Math.sin(t * 1.5) * .05; }
    // ---- camera ----
    DOF.uniforms.aperture.value = .0035; BLOOM.strength = .5; U.dim.value = 0; U.flash.value = 0;
    if (i === 0) { const u = eo(clamp(t / (T.pes - .1))); if (t < T.pes - .1) look(mixV(V(-.35, 1.62, 2.9), V(-.1, 1.45, 1.75), u), mixV(V(-.45, 1.55, -1.2), HEAD, u), lerp(42, 36, u), lerp(4.2, 2.6, u));
      else { const v = eo(clamp((t - T.pes + .1) / .35)); look(mixV(V(-.1, 1.45, 1.75), V(.0, 1.4, 1.0), v), HEAD, lerp(36, 33, v), lerp(2.6, 1.8, v)); } }
    else if (i === 1) { const [p, l] = scrCam(1.45, .12, .05); const [p2] = scrCam(1.2, .08, .05); const u = eo(clamp((t - L[1].t0) / 2.5)); look(mixV(p, p2, u), l, 40, lerp(1.45, 1.2, u)); }
    else if (i === 2) { if (t < T.con - .1) { const u = eo(clamp((t - L[2].t0) / 2.5)); look(mixV(V(.3, 1.45, 1.8), V(.12, 1.42, 1.4), u), HEAD, 34, 2.2); }
      else { const [p, l] = scrCam(1.25, .1, .04); look(p, l, 40, 1.25); } }
    else if (i === 3) { if (t < T.apr - .05) look(V(.05, 1.45, 1.45), HEAD, 34, 2.25); else { const [p, l] = scrCam(1.25, .1, .04); look(p, l, 40, 1.25); } }
    else if (i === 4) { if (t < T.cin - .1) { const [p, l] = scrCam(1.25, .1, .04); look(p, l, 40, 1.25); } else { const u = eo(clamp((t - T.cin + .1) / .6)); look(mixV(V(.05, 1.45, 1.3), V(.05, 1.5, 2.0), u), V(0, 1.25, -.6), 40, 2.4); } }
    else if (i === 5) { const u = eo(clamp((t - L[5].t0) / 3)); look(mixV(V(-.5, 1.3, 1.6), V(-.3, 1.4, 2.0), u), mixV(V(-.25, .95, .2), V(-.1, 1.15, -.4), u), 38, lerp(1.6, 2.4, u)); }
    else { look(V(-.1, 1.5, 2.3), V(0, 1.2, -.6), 40, 2.9); DOF.uniforms.aperture.value = .012; }
    coinRain(t, T.cin - .05, i === 4 && t > T.cin - .05 ? 1 : i === 5 ? clamp(1 - (t - L[5].t0) / .5) : 0);
    U.flash.value = i === 0 && t > T.pes - .1 ? .12 * Math.exp(-(t - T.pes + .1) * 6) : (i === 4 && t > T.cin ? .15 * Math.exp(-(t - T.cin) * 5) : 0);
    draw(t);
    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 1 && t > T.bud - .1) tag('Budget: 20 €', 540, 420, A(t, T.bud - .1, .3), '#e2333f', 96);
    if (i === 2 && t > T.dod - .1) tag('Sul conto: 12 €', 540, 420, A(t, T.dod - .1, .3), '#e2333f', 96);
    if (i === 2 && t < T.fin && t > T.idea - .1) tag('Il problema? I SOLDI', 540, 440, A(t, T.pr2 - .1, .3), '#2a2233', 78);
    if (i === 3 && t < T.apr) tag('MOSSA FURBA', 540, 440, A(t, T.mos - .1, .3), GREEN, 96);
    if (i === 4 && t > T.cin - .1) tag('+50 € BONUS', 540, 430, A(t, T.cin - .1, .3), GREEN, 110);
    if (i === 5) { tag('PAGATO COL BONUS', 540, 380, A(t, T.pag - .1, .3), GREEN, 84); if (t > T.ava - .1) tag('+30 € avanzati', 540, 530, A(t, T.ava - .1, .3), YEL, 84, '#2a2233'); }
    if (i === 6) codeEnd(t, L[6], codeCard);
    captions(X, t, CH, { y: 1330, stroke: '#1a0a10', hi: YEL, px: 88 });
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(0.05, 'whoosh'); at(T.san, 'boing'); at(T.pes - .1, 'zap'); at(T.par, 'pop'); at(T.fat, 'pop'); at(T.bud - .1, 'thud'); at(L[2].t0, 'whoosh'); at(T.dod - .1, 'thud'); at(T.mos - .1, 'snap');
  at(T.apr, 'whoosh'); for (let k = 0; k < 5; k++) at(T.cod + k * .18, 'click'); at(T.acq - .1, 'ding'); at(T.cin - .1, 'cash'); at(T.cin + .1, 'coin'); at(T.cin + .4, 'coin'); at(T.reg - .1, 'pop'); at(T.pag - .1, 'snap'); at(T.ava - .1, 'ting');
  at(L[6].t0, 'whoosh'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
