// "Sono le undici e quaranta del ventitré dicembre. E Giulia non ha ancora un regalo per suo padre." — three.js toy-figure style:
// Christmas living room at night (tree, snow at the window, LED clock 23:40, calendar DIC 23); Giulia on the sofa, laptop with 47 tabs,
// zero decisions. The problem isn't ideas, it's money: the right gift costs 80 €, the account has 40 €. Buddy with a friend code,
// ≥10 € purchase, +50 € bonus (coins rain); 40 + 50 = 90: the big gift for dad appears under the tree → code.
import { cam, U, DOF, BLOOM, draw, V, LV, toy, twinkle, drawSnow, coinRain, scrShop, scrProd, scrBal, scrSteps } from './toy3d.js';
import { clamp, lerp, eo, back, chunks, captions, W, H, X, SC, A, wt, GREEN, tag, codeCard, CODE } from './kit.js';
import { codeEnd } from './common.js';
const YEL = '#ffd23a', OX = 30;
const GIU = toy({ skin: '#f8d2b0', hair: '#6a3a22', bun: 1, top: '#f4efe6', top2: '#e2dccf', stripe: '#e2333f', iris: '#3a5a2a', pants: '#3a3a5a', shoes: '#e2333f' });
GIU.g.position.set(OX + .4, .5, -2.15);
function look(p, l, fov, focus) { cam.position.copy(p); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(l); DOF.uniforms.focus.value = focus || p.distanceTo(l); }
const mixV = (a, b, u) => a.clone().lerp(b, u), W3 = (x, y, z) => V(OX + x, y, z);
const HEAD = W3(.4, 1.42, -2.15);
function sumCard(t, t0, t1, t2) { const a = A(t, t0 - .1, .3); if (a <= 0) return; X.save(); X.translate(540, 470); const k = back(clamp(a), 2); X.scale(k, k);
  X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.roundRect(-392, -122, 800, 260, 40); X.fill(); X.fillStyle = '#fffaf0'; X.beginPath(); X.roundRect(-400, -130, 800, 260, 40); X.fill();
  X.font = "96px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#2a2233'; X.fillText('40 €', -250, 0);
  if (t > t1 - .1) { X.fillStyle = '#8a7f9c'; X.fillText('+', -120, 0); X.fillStyle = GREEN; X.fillText('50 €', 20, 0); }
  if (t > t2 - .1) { const q = back(A(t, t2 - .1, .3), 2.6); X.save(); X.translate(260, 0); X.scale(q, q); X.fillStyle = '#8a7f9c'; X.fillText('=', -90, 0); X.fillStyle = '#e2333f'; X.fillText('90 €', 40, 0); X.restore(); }
  X.restore(); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { giu: wt(L[0], /Giulia/), reg: wt(L[0], /regalo/), pad: wt(L[0], /padre/), qua: wt(L[1], /quarantasette/), sch: wt(L[1], /schede/), zer: wt(L[1], /Zero/), dec: wt(L[1], /decisioni/),
    ide: wt(L[2], /idee/), sol: wt(L[2], /soldi/), cos: wt(L[2], /costa/), ott: wt(L[2], /ottanta/), con: wt(L[2], /conto/), q40: wt(L[2], /quaranta/), apr: wt(L[3], /apre/), cod: wt(L[3], /codice/),
    acq: wt(L[4], /acquisto/), cin: wt(L[4], /cinquanta/), bon: wt(L[4], /bonus/), qa: wt(L[5], /Quaranta/), piu: wt(L[5], /cinquanta/), nov: wt(L[5], /novanta/), rg: wt(L[5], /regalo/), cop: wt(L[5], /coperto/) };
  const lap = LV.lap, LC = lap.center(), LN = lap.normal(), SIDE = V(0, 1, 0).cross(LN).normalize();
  const scrCam = (d, up = .1, side = .04) => [LC.clone().addScaledVector(LN, d).addScaledVector(SIDE, side).add(V(0, up, 0)), LC.clone().add(V(0, -.01, 0))];
  const BIG = LV.gifts[2];
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .12) i = k;
    twinkle(t); drawSnow(t); LV.clock.set('23:40');
    // ---- laptop screen ----
    const g = lap.st.g;
    if (i <= 1) scrShop(g, t, i === 0 ? 31 : Math.round(lerp(31, 47, clamp((t - T.qua + .1) / .6))), i === 1 && t > T.zer ? Math.floor(t * 3) % 8 : -1);
    else if (i === 2) { if (t < T.con - .1) scrProd(g, t, '80,00 €'); else scrBal(g, t, '40,00 €', 'Saldo disponibile'); }
    else scrSteps(g, t, CODE, T.cod - .05, T.acq, T.cin);
    lap.st.tx.needsUpdate = true;
    // ---- Giulia ----
    const atScr = { nod: .32, look: [0, -.8] }, lapH = [V(-.16, .12, .34), V(.16, .12, .34)];
    const typing = s => [V(-.14, .14 + Math.max(0, Math.sin(t * 19)) * .03 * s, .36), V(.14, .14 + Math.max(0, Math.sin(t * 22 + 1)) * .03 * s, .36)];
    let P = { look: [0, 0], hands: lapH };
    if (i === 0) P = t < T.pad - .2 ? { ...P, ...atScr, hands: typing(1) } : { ...P, sad: 1, look: [0, .05], tilt: .1, hands: lapH };
    else if (i === 1) P = { ...P, shock: .5, sad: .6, look: [0, .05], hands: [V(-.24, .62, .28), V(.24, .62, .28)] };
    else if (i === 2) P = t < T.sol ? { ...P, look: [.5, .7], tilt: -.12, hands: [V(-.06, .62, .3), V(.16, .12, .34)] } : { ...P, sad: 1, look: [0, 0], hands: lapH };
    else if (i === 3) P = { ...P, happy: 1, look: [0, 0], hands: lapH };
    else if (i === 4) P = { ...P, happy: 1, shock: t < T.cin + .5 ? .6 : 0, bounce: 1, hands: [V(-.34, .95, .2), V(.34, .95, .2)] };
    else P = { ...P, happy: 1, turn: -.5, look: [-.6, -.1], hands: [V(-.2, .5, .32), V(.2, .5, .32)], bounce: t > T.cop ? .5 : 0 };
    GIU.pose(t, P);
    const onScr = (i === 1 && t < T.zer - .1) || (i === 2 && t >= T.cos - .1) || (i === 3 && t >= T.apr - .05) || (i === 4 && t < T.cin - .1) || (i === 0 && t > T.reg - .1 && t < T.pad - .2);
    GIU.g.visible = !onScr;
    BIG.visible = i >= 5 && t > T.rg - .15; if (BIG.visible) { BIG.scale.setScalar(1.1 * Math.max(.01, back(clamp((t - T.rg + .15) / .4), 2.4))); BIG.rotation.y = .4 + Math.sin(t * 1.4) * .05; }
    // ---- camera ----
    DOF.uniforms.aperture.value = .0035; U.flash.value = 0;
    if (i === 0) { if (t < T.reg - .1) { const u = eo(clamp(t / (T.reg - .1))); look(mixV(W3(-.3, 1.75, 3.6), W3(.3, 1.5, 1.0), u), mixV(W3(-.5, 1.45, -2.6), HEAD, u), lerp(50, 38, u), lerp(6.2, 3.3, u)); }
      else if (t < T.pad - .2) { const [p, l] = scrCam(1.3); look(p, l, 40, 1.3); }
      else look(W3(.4, 1.52, -.1), HEAD, 34, 2.05); }
    else if (i === 1) { if (t < T.zer - .1) { const [p, l] = scrCam(lerp(1.4, 1.15, eo(clamp((t - L[1].t0) / 1.5)))); look(p, l, 40, p.distanceTo(l)); } else { const u = eo(clamp((t - T.zer + .1) / 1.2)); look(mixV(W3(.4, 1.52, .0), W3(.4, 1.5, -.25), u), HEAD, 34, 2.0); } }
    else if (i === 2) { if (t < T.cos - .1) { const u = eo(clamp((t - L[2].t0) / 2)); look(mixV(W3(1.0, 1.55, .2), W3(.65, 1.52, -.1), u), HEAD, 34, 2.1); } else { const [p, l] = scrCam(1.25); look(p, l, 40, 1.25); } }
    else if (i === 3) { if (t < T.apr - .05) look(W3(.4, 1.52, -.1), HEAD, 34, 2.05); else { const [p, l] = scrCam(1.25); look(p, l, 40, 1.25); } }
    else if (i === 4) { if (t < T.cin - .1) { const [p, l] = scrCam(1.25); look(p, l, 40, 1.25); } else { const u = eo(clamp((t - T.cin + .1) / .6)); look(mixV(W3(.2, 1.4, .3), W3(.0, 1.5, 1.2), u), W3(.1, 1.2, -2.1), 42, 3); } }
    else if (i === 5) { if (t < T.rg - .15) look(W3(.2, 1.5, 1.3), W3(.0, 1.2, -2.0), 42, 3.4); else { const u = eo(clamp((t - T.rg + .15) / 1.6)); look(mixV(W3(-.3, 1.3, 1.5), W3(-.6, .95, .55), u), mixV(W3(-1.2, .7, -1.4), W3(-1.3, .4, -1.0), u), 40, lerp(3.0, 1.75, u)); } }
    else { look(W3(.1, 1.6, 2.2), W3(-.2, 1.3, -2.2), 44, 4.4); DOF.uniforms.aperture.value = .012; }
    coinRain(t, T.cin - .05, i === 4 && t > T.cin - .05 ? 1 : i === 5 ? clamp(1 - (t - L[5].t0) / .5) : 0);
    U.flash.value = i === 4 && t > T.cin ? .15 * Math.exp(-(t - T.cin) * 5) : 0;
    draw(t);
    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 1 && t > T.sch - .1 && t < T.zer - .1) tag('47 schede', 540, 420, A(t, T.sch - .1, .3), '#e2333f', 100);
    if (i === 1 && t > T.zer - .1) tag('Zero decisioni', 540, 420, A(t, T.zer - .1, .3), '#2a2233', 96);
    if (i === 2 && t > T.sol - .1 && t < T.cos - .1) tag('Il problema? I SOLDI', 540, 420, A(t, T.sol - .1, .3), '#2a2233', 82);
    if (i === 2 && t > T.ott - .1 && t < T.con - .1) tag('Regalo: 80 €', 540, 400, A(t, T.ott - .1, .3), '#2a2233', 92);
    if (i === 2 && t > T.q40 - .1) tag('Sul conto: 40 €', 540, 400, A(t, T.q40 - .1, .3), '#e2333f', 96);
    if (i === 3 && t < T.apr) tag('MOSSA FURBA', 540, 440, A(t, L[3].t0, .3), GREEN, 96);
    if (i === 4 && t > T.cin - .1) tag('+50 € BONUS', 540, 430, A(t, T.cin - .1, .3), GREEN, 110);
    if (i === 5) { if (t < T.rg - .15) sumCard(t, T.qa, T.piu, T.nov); else { tag('PER PAPÀ', 540, 380, A(t, T.rg - .1, .3), '#e2333f', 96); if (t > T.cop - .1) tag('COPERTO ✓', 540, 520, A(t, T.cop - .1, .3), GREEN, 96); } }
    if (i === 6) codeEnd(t, L[6], codeCard);
    captions(X, t, CH, { y: 1330, stroke: '#1a0a14', hi: YEL, px: 88 });
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(0.05, 'whoosh'); at(T.reg - .1, 'whoosh'); at(T.pad - .2, 'thud'); at(L[1].t0, 'whoosh'); for (let k = 0; k < 6; k++) at(T.qua + k * .1, 'click'); at(T.sch - .1, 'pop'); at(T.zer - .1, 'thud');
  at(T.sol - .1, 'snap'); at(T.cos - .1, 'whoosh'); at(T.ott - .1, 'pop'); at(T.q40 - .1, 'thud'); at(L[3].t0, 'snap'); at(T.apr, 'whoosh'); for (let k = 0; k < 5; k++) at(T.cod + k * .18, 'click');
  at(T.acq - .1, 'ding'); at(T.cin - .1, 'cash'); at(T.cin + .1, 'coin'); at(T.cin + .4, 'coin'); at(T.qa - .1, 'pop'); at(T.piu - .1, 'pop'); at(T.nov - .1, 'ting'); at(T.rg - .15, 'boing'); at(T.cop - .1, 'snap');
  at(L[6].t0, 'whoosh'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
