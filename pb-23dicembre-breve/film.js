// "Sono le undici e quaranta del ventitré dicembre. E Giulia non ha ancora un regalo per suo padre." — three.js toy-figure style:
// Christmas living room at night (tree, snow at the window, LED clock 23:40, calendar DIC 23); Giulia on the sofa, laptop with 47 tabs,
// zero decisions. The problem isn't ideas, it's money: the right gift costs 80 €, the account has 40 €. Buddy with a friend code,
// ≥10 € purchase, +50 € bonus (coins rain); 40 + 50 = 90: the big gift for dad appears under the tree → code.
import { THREE, cam, U, DOF, BLOOM, draw, V, LV, toy, twinkle, drawSnow, coinRain, scrShop, scrProd, scrBal, scrSteps } from './toy3d.js';
import { clamp, lerp, eo, back, chunks, captions, W, H, X, SC, A, wt, GREEN, tag, codeCard, CODE } from './kit.js';
import { codeEnd } from './common.js';
const YEL = '#ffd23a', OX = 30;
const GIU = toy({ skin: '#f8d2b0', hair: '#6a3a22', bun: 1, top: '#f4efe6', top2: '#e2dccf', stripe: '#e2333f', iris: '#3a5a2a', pants: '#3a3a5a', shoes: '#e2333f' });
GIU.g.position.set(OX + .4, .5, -2.15);
const SWEAT = new THREE.Mesh(new THREE.SphereGeometry(.035, 16, 12), new THREE.MeshStandardMaterial({ color: '#9fd8ff', roughness: .05, metalness: .1, transparent: true, opacity: .9 })); SWEAT.scale.set(1, 1.5, .7); GIU.head.add(SWEAT); SWEAT.visible = false;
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
  const T = { d23: wt(L[0], /ventitré/), giu: wt(L[0], /Giulia/), reg: wt(L[0], /regalo/), pad: wt(L[0], /padre/), cos: wt(L[1], /costa/), ott: wt(L[1], /ottanta/), con: wt(L[2], /conto/), q40: wt(L[2], /quaranta/), apr: wt(L[3], /apre/), cod: wt(L[3], /codice/),
    acq: wt(L[4], /acquisto/), cin: wt(L[4], /cinquanta/), bon: wt(L[4], /bonus/), qa: wt(L[5], /Quaranta/), piu: wt(L[5], /cinquanta/), nov: wt(L[5], /novanta/), rg: wt(L[5], /regalo/), cop: wt(L[5], /coperto/) };
  const lap = LV.lap, LC = lap.center(), LN = lap.normal(), SIDE = V(0, 1, 0).cross(LN).normalize();
  const scrCam = (d, up = .1, side = .04) => [LC.clone().addScaledVector(LN, d).addScaledVector(SIDE, side).add(V(0, up, 0)), LC.clone().add(V(0, -.01, 0))];
  const BIG = LV.gifts[2];
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .12) i = k;
    twinkle(t); drawSnow(t); LV.clock.set('23:40');
    // ---- laptop screen ----
    const g = lap.st.g;
    if (i === 0) scrShop(g, t, 47, -1);
    else if (i === 1) scrProd(g, t, '80,00 €');
    else if (i === 2) scrBal(g, t, '40,00 €', 'Saldo disponibile');
    else scrSteps(g, t, CODE, T.cod - .05, T.acq, T.cin);
    lap.st.tx.needsUpdate = true;
    // ---- Giulia ----
    const atScr = { nod: .32, look: [0, -.8] }, lapH = [V(-.16, .12, .34), V(.16, .12, .34)];
    const typing = s => [V(-.14, .14 + Math.max(0, Math.sin(t * 19)) * .03 * s, .36), V(.14, .14 + Math.max(0, Math.sin(t * 22 + 1)) * .03 * s, .36)];
    let P = { look: [0, 0], hands: lapH };
    if (i === 0) P = t < T.giu - .1 ? { ...P, ...atScr, hands: typing(1) } : { ...P, shock: .9, sad: .7, look: [Math.sin(t * 9) * .3, .05], blink: 0, hands: [V(-.12, .66, .3), V(.12, .66, .3)] };
    else if (i === 1) P = { ...P, shock: .5, sad: .6, look: [0, .05], hands: [V(-.24, .62, .28), V(.24, .62, .28)] };
    else if (i === 2) P = t < T.sol ? { ...P, look: [.5, .7], tilt: -.12, hands: [V(-.06, .62, .3), V(.16, .12, .34)] } : { ...P, sad: 1, look: [0, 0], hands: lapH };
    else if (i === 3) P = { ...P, happy: 1, look: [0, 0], hands: lapH };
    else if (i === 4) P = { ...P, happy: 1, shock: t < T.cin + .5 ? .6 : 0, bounce: 1, hands: [V(-.34, .95, .2), V(.34, .95, .2)] };
    else P = { ...P, happy: 1, turn: -.5, look: [-.6, -.1], hands: [V(-.2, .5, .32), V(.2, .5, .32)], bounce: t > T.cop ? .5 : 0 };
    GIU.pose(t, P); const fear = i === 0 && t > T.giu - .1; GIU.g.position.x = OX + .4 + (fear ? Math.sin(t * 61) * .007 + Math.sin(t * 37) * .004 : 0); if (fear) { GIU.head.rotation.z += Math.sin(t * 53) * .035; GIU.head.rotation.x += Math.sin(t * 43) * .02; }
    SWEAT.visible = fear; if (fear) { const u = ((t - T.giu) * .7) % 1; SWEAT.position.set(.2, .24 - u * .2, .25); SWEAT.material.opacity = .9 * (1 - u * .5); }
    const onScr = i === 1 || i === 2 || (i === 3 && t >= T.apr - .05) || (i === 4 && t < T.cin - .1);
    GIU.g.visible = !onScr;
    BIG.visible = i >= 5 && t > T.rg - .15; if (BIG.visible) { BIG.scale.setScalar(1.1 * Math.max(.01, back(clamp((t - T.rg + .15) / .4), 2.4))); BIG.rotation.y = .4 + Math.sin(t * 1.4) * .05; }
    // ---- camera ----
    DOF.uniforms.aperture.value = .0035; U.flash.value = 0; BLOOM.strength = .5; U.dim.value = 0;
    if (i === 0) { if (t < T.d23 - .1) { const u = eo(clamp(t / (T.d23 - .1))); look(mixV(W3(-.3, 1.75, 3.6), W3(.05, 2.4, .9), u), mixV(W3(-.5, 1.6, -2.6), W3(.1, 3.0, -2.94), u), lerp(50, 36, u), lerp(6.2, 3.9, u)); }
      else if (t < T.giu - .15) { const u = eo(clamp((t - T.d23 + .1) / 1.2)); look(mixV(W3(1.55, 1.85, -.6), W3(1.7, 1.85, -1.05), u), W3(1.75, 1.83, -2.96), 34, lerp(2.4, 1.9, u)); BLOOM.strength = .12; U.dim.value = .22; }
      else { const u = eo(clamp((t - T.giu + .15) / 2.2)); look(mixV(W3(.4, 1.52, .05), W3(.4, 1.5, -.2), u), HEAD, 34, lerp(2.2, 1.95, u)); } }
    else if (i === 1) { const [p, l] = scrCam(lerp(1.45, 1.25, eo(clamp((t - L[1].t0) / 1.5)))); look(p, l, 40, p.distanceTo(l)); }
    else if (i === 2) { const [p, l] = scrCam(1.25); look(p, l, 40, 1.25); }
    else if (i === 3) { if (t < T.apr - .05) look(W3(.4, 1.52, -.1), HEAD, 34, 2.05); else { const [p, l] = scrCam(1.25); look(p, l, 40, 1.25); } }
    else if (i === 4) { if (t < T.cin - .1) { const [p, l] = scrCam(1.25); look(p, l, 40, 1.25); } else { const u = eo(clamp((t - T.cin + .1) / .6)); look(mixV(W3(.2, 1.4, .3), W3(.0, 1.5, 1.2), u), W3(.1, 1.2, -2.1), 42, 3); } }
    else if (i === 5) { if (t < T.rg - .15) look(W3(.2, 1.5, 1.3), W3(.0, 1.2, -2.0), 42, 3.4); else { const u = eo(clamp((t - T.rg + .15) / 1.6)); look(mixV(W3(-.3, 1.3, 1.5), W3(-.6, .95, .55), u), mixV(W3(-1.2, .7, -1.4), W3(-1.3, .4, -1.0), u), 40, lerp(3.0, 1.75, u)); } }
    else { look(W3(.1, 1.6, 2.2), W3(-.2, 1.3, -2.2), 44, 4.4); DOF.uniforms.aperture.value = .012; }
    coinRain(t, T.cin - .05, i === 4 && t > T.cin - .05 ? 1 : i === 5 ? clamp(1 - (t - L[5].t0) / .5) : 0);
    U.flash.value = i === 4 && t > T.cin ? .15 * Math.exp(-(t - T.cin) * 5) : 0;
    draw(t);
    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0 && t > T.d23 - .1 && t < T.giu - .15) { const u = clamp((t - T.d23) / .5); X.save(); X.strokeStyle = '#e2333f'; X.lineWidth = 16; X.lineCap = 'round'; X.beginPath(); X.ellipse(540, 960, 360, 430, -.08, -1.7, -1.7 + u * 6.5); X.stroke(); X.restore();
      tag('2 GIORNI A NATALE', 540, 330, A(t, T.d23 + .2, .3), '#e2333f', 86); }
    if (i === 0 && t > T.reg - .1) tag('0 REGALI', 540, 380, A(t, T.reg - .1, .3), '#e2333f', 100);
    if (i === 1 && t > T.ott - .1) tag('Regalo: 80 €', 540, 400, A(t, T.ott - .1, .3), '#2a2233', 92);
    if (i === 2 && t > T.q40 - .1) tag('Sul conto: 40 €', 540, 400, A(t, T.q40 - .1, .3), '#e2333f', 96);
    if (i === 3 && t < T.apr) tag('MOSSA FURBA', 540, 440, A(t, L[3].t0, .3), GREEN, 96);
    if (i === 4 && t > T.cin - .1) tag('+50 € BONUS', 540, 430, A(t, T.cin - .1, .3), GREEN, 110);
    if (i === 5) { if (t < T.rg - .15) sumCard(t, T.qa, T.piu, T.nov); else { tag('PER PAPÀ', 540, 380, A(t, T.rg - .1, .3), '#e2333f', 96); if (t > T.cop - .1) tag('COPERTO ✓', 540, 520, A(t, T.cop - .1, .3), GREEN, 96); } }
    if (i === 6) codeEnd(t, L[6], codeCard);
    captions(X, t, CH, { y: 1330, stroke: '#1a0a14', hi: YEL, px: 88 });
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(0.05, 'whoosh'); at(T.d23 - .1, 'thud'); at(T.giu - .15, 'zap'); at(T.reg - .1, 'whoosh'); at(T.pad - .2, 'thud'); at(L[1].t0 - .1, 'whoosh'); at(T.ott - .1, 'pop'); at(T.q40 - .1, 'thud'); at(L[3].t0, 'snap'); at(T.apr, 'whoosh'); for (let k = 0; k < 5; k++) at(T.cod + k * .18, 'click');
  at(T.acq - .1, 'ding'); at(T.cin - .1, 'cash'); at(T.cin + .1, 'coin'); at(T.cin + .4, 'coin'); at(T.qa - .1, 'pop'); at(T.piu - .1, 'pop'); at(T.nov - .1, 'ting'); at(T.rg - .15, 'boing'); at(T.cop - .1, 'snap');
  at(L[6].t0, 'whoosh'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
