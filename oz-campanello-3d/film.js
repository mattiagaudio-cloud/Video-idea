// 3:30 doorbell story, three.js: the dark bedroom (red clock 03:30, phone buzzing on the nightstand), the doorbell notification, the door
// opens a crack on nothing; the doorbell app (live feed: empty landing; history: "Persona rilevata · Cucina, 2 minuti fa") over the dimmed
// room; you walk into the dark living room with the phone torch: a note on the table; a hooded shape stands by the far door, eyes lit;
// the note spells out the Buddy offer; "il codice è già sul tuo schermo" → glitch, the eyes come closer → code.
import { cam, U, draw, V, B, LR, T as TH, pose, clockDraw, phoneScreen, bedroomAnim, THREE } from './h3d.js';
import { clamp, lerp, eo, back, chunks, captions, W, H, X, SC, A, wt, RED, tag, codeCard } from './kit.js';
import { codeEnd } from './common.js';
import { shakeV } from './hor2d.js';
import { lockScr, liveScr, histScr, noteDraw, CODE } from './scr.js';
const OX = 20, P_PHONE = V(1.57, .61, -2.39), P_CLOCK = V(1.35, .655, -2.53), NOTE = V(OX - .35, .46, -1.15);
function look(p, l, fov, sh = 0, t = 0) { cam.position.copy(p).add(shakeV(t, sh)); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(l); }
const torch = new THREE.SpotLight('#dfe6ff', 0, 7, .42, .7, 1.4); torch.castShadow = true; torch.shadow.mapSize.set(1024, 1024); const tT = new THREE.Object3D();
LR.o.parent.add(torch, tT); torch.target = tT; LR.ir.intensity = .25; LR.ir.color.set('#8090c0'); LR.o.children.forEach(c => { if (c.isHemisphereLight) c.intensity = .12; }); TH.eyes.forEach(e => e.material.color.set('#ff2a3a'));
function hud(t, clock, bpm) { X.save(); X.lineWidth = 10; X.strokeStyle = '#000'; X.font = "112px 'Lilita One'"; X.textAlign = 'left'; X.textBaseline = 'middle'; X.strokeText(clock, 46, 120); X.fillStyle = '#fff'; X.fillText(clock, 46, 120);
  const beat = (t * bpm / 60) % 1; X.fillStyle = '#ff3b4a'; X.globalAlpha = beat < .15 ? 1 : .55; X.beginPath(); X.arc(64, 215, 13 + (beat < .15 ? 4 : 0), 0, 7); X.fill(); X.globalAlpha = 1;
  X.font = "46px 'Lilita One'"; X.fillStyle = '#ff8a94'; X.fillText(Math.round(bpm) + ' bpm', 92, 217); X.restore(); }
function phoneBig(t, fn, o = {}) { const k = o.k || 1, sh = o.shake || 0; X.save(); X.translate(540 + Math.sin(t * 41) * sh, 1010 + Math.cos(t * 37) * sh); X.scale(k, k);
  X.fillStyle = '#000'; X.beginPath(); X.roundRect(-390, -800, 780, 1600, 90); X.fill(); X.strokeStyle = '#3a3550'; X.lineWidth = 6; X.stroke();
  X.save(); X.beginPath(); X.roundRect(-366, -776, 732, 1552, 72); X.clip(); X.translate(-366, -776); X.scale(732 / 360, 1552 / 740); fn(X, 360, 740); X.restore();
  X.fillStyle = '#000'; X.beginPath(); X.roundRect(-90, -752, 180, 46, 23); X.fill(); X.restore(); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { vib: wt(L[0], /vibra/), cam: wt(L[1], /Campanello/), sol: wt(L[1], /solo/), nes: wt(L[1], /nessuno/), dir: wt(L[2], /diretta/), vuo: wt(L[2], /vuoto/),
    cro: wt(L[3], /cronologia/), per: wt(L[3], /Persona/), due: wt(L[3], /due/), den: wt(L[3], /dentro/), alz: wt(L[4], /alzi/), cuc: wt(L[4], /cucina/), tav: wt(L[4], /tavolo/), big: wt(L[4], /biglietto/),
    apr: wt(L[5], /apri/), cod: wt(L[5], /codice/), acq: wt(L[5], /acquisto/), die: wt(L[5], /dieci/), car: wt(L[5], /carta/), cin: wt(L[5], /cinquanta/), fon: wt(L[6], /fondo/), sch: wt(L[6], /schermo/) };
  const SP = [[T.vib, 14], [T.cam, 10], [T.sol, 12], [T.den, 26], [T.big, 14], [T.sch, 22]];
  const bpmAt = t => 62 + 58 * Math.pow(clamp(t / TL.dur), 1.2) + SP.reduce((s, [t0, a]) => s + (t > t0 ? a * Math.exp(-(t - t0) / 2.5) : 0), 0);
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .12) i = k;
    clockDraw(t < L[2].t0 ? '03:30' : '03:31');
    const ring = i === 0 && t > T.vib - .15, door = i === 1 && t > T.nes - .2 ? clamp((t - T.nes + .2) / 1.2) * .12 : (i >= 2 && i < 4 ? .12 : 0);
    bedroomAnim(t, { door }); B.hall.intensity = 0; B.gap.material.color.setRGB(0, 0, 0);
    phoneScreen(i <= 1 ? (i === 0 ? (ring ? .8 : .15) : (t < T.sol - .15 ? .42 : .8)) : 0, (g, w, h) => lockScr(g, w, h, t, i === 0 ? 99 : T.cam - .15));
    const vib = ring ? Math.sin(t * 90) * .012 * (Math.sin(t * 13.8) > -.2 ? 1 : 0) : 0; B.phone.rotation.y = -.35 + vib * 3; B.phone.position.x = .12 + vib;
    // living room: intruder by the far door, torch on the note
    const inLR = i >= 4; TH.g.visible = inLR; pose({ x: -2.55, z: -.2, ry: Math.PI / 2, vis: inLR, tilt: .1 }); LR.note.visible = inLR;
    const eyesOn = i === 4 ? .35 + .65 * clamp((t - T.big - .1) / .4) : i >= 5 ? .6 + .4 * Math.sin(t * 3) : 0; TH.eyes.forEach(e => { e.visible = eyesOn > .05; e.scale.setScalar(1 + eyesOn * 1.2); });
    if (i === 6 && t > T.sch - .1) { const u = eo(clamp((t - T.sch + .1) / 1.2)); pose({ x: lerp(-2.55, -1.9, u), z: lerp(-.2, -.45, u), ry: Math.PI / 2, walk: u < 1 ? t * 6 : undefined, tilt: .1 }); }
    torch.intensity = inLR ? 9 * clamp((t - L[4].t0 - .3) / .5) * (1 - .08 * (Math.sin(t * 23) > .95 ? 1 : 0)) : 0;
    U.grain.value = .1; U.vig.value = .9; U.ca.value = .002; U.nv.value = 0; U.barrel.value = 0; U.red.value = 0;
    const gl = Math.max(i === 3 && t > T.den - .05 ? Math.exp(-(t - T.den) * 3) : 0, i === 6 && t > T.sch - .1 ? Math.exp(-(t - T.sch + .1) * 2.2) : 0, t > L[4].t0 - .15 && t < L[4].t0 + .2 ? .8 : 0);
    U.glitch.value = gl; U.flash.value = gl * .06; U.red.value = i === 3 && t > T.den ? .5 * Math.exp(-(t - T.den) * 1.2) : 0;
    // camera
    if (i === 0) { const u = eo(clamp(t / (L[1].t0 + .2))); look(V(lerp(-.2, 1.2, u), lerp(1.7, 1.15, u), lerp(1.8, -.9, u)), P_CLOCK.clone().lerp(P_PHONE, .5), lerp(52, 40, u), .004, t); }
    else if (i === 1 && t < T.sol - .15) { const u = eo(clamp((t - L[1].t0) / .8)); look(V(1.6, lerp(1.05, .9, u), lerp(-1.95, -2.05, u)), P_PHONE, lerp(36, 24, u), .002, t); }
    else if (i === 1) { const u = eo(clamp((t - T.sol + .15) / 2.5)); look(V(-.6, 1.25, -1.0), V(2.9, lerp(1.0, 1.05, u), .45), lerp(58, 40, u), .006, t); }
    else if (i <= 3) look(V(.3, 1.1, -1.3), V(2.6, 1.0, .4), 60, .004, t);
    else if (i === 4) { const u = eo(clamp((t - L[4].t0) / (L[4].t1 - L[4].t0 + .3))); look(V(OX + lerp(2.2, .6, u), lerp(1.65, 1.35, u), lerp(1.8, .2, u)), V(OX - 2.4, 1.45, -.2).lerp(NOTE, eo(clamp((t - T.tav + .3) / 1.0))), lerp(60, 46, u), .008, t); }
    else if (i === 5) look(V(OX - .1, 1.25, -.45), NOTE, 44, .005, t);
    else { const u = t > T.sch - .1 ? eo(clamp((t - T.sch + .1) / .6)) : 0; look(V(OX - .1, 1.3, -.4), NOTE.clone().lerp(V(OX - 1.9, 1.85, -.45), u), lerp(44, 34, u), .006 + u * .01, t); }
    if (inLR) { torch.position.copy(cam.position).add(V(.15, -.25, 0)); tT.position.copy(i === 6 && t > T.sch ? V(OX - 1.4, .6, -.5) : NOTE); }
    draw(t);
    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 2 || i === 3) { X.fillStyle = 'rgba(5,4,10,.55)'; X.fillRect(0, 0, W, H);
      if (i === 2) phoneBig(t, (g, w, h) => liveScr(g, w, h, t, 1), { k: lerp(.96, 1, eo(clamp((t - L[2].t0) / .4))) });
      else phoneBig(t, (g, w, h) => histScr(g, w, h, t, t > T.per - .1 ? 1 : 0), { shake: t > T.den ? 6 * Math.exp(-(t - T.den) * 2) : 0 }); }
    if (i === 5 || (i === 6 && t < T.sch - .1)) { const up = i === 6 ? eo(clamp((t - L[6].t0) / .8)) : 0, a = i === 5 ? A(t, L[5].t0 - .1, .4) : 1; X.save(); X.globalAlpha = a; X.translate(540 + Math.sin(t * 2.1) * 6, lerp(960, 880, up) + Math.sin(t * 1.7) * 6); X.rotate(-.035); X.scale(2.2, 2.2);
      X.fillStyle = 'rgba(0,0,0,.5)'; X.fillRect(-176, -246, 360, 520); X.translate(-180, -260); noteDraw(X, 360, 520, t, [T.apr - .05, T.cod - .05, T.acq - .05, T.die - .05, T.car - .05, T.cin - .05], i === 6 ? clamp((t - T.fon) / .4) : 0); X.restore(); }
    if (i === 6 && t > T.sch - .1) { X.save(); X.translate(540, 1180); const k = back(clamp((t - T.sch) / .35), 2); X.scale(k, k); X.fillStyle = '#fff'; X.font = "700 76px 'JB Mono'"; X.textAlign = 'center'; X.textBaseline = 'middle';
      X.shadowColor = '#ff2a3a'; X.shadowBlur = 24; X.fillText(CODE.slice(0, Math.floor(clamp((t - T.sch) / .9) * CODE.length)) + (Math.floor(t * 4) % 2 ? '_' : ' '), 0, 0); X.shadowBlur = 0; X.restore(); }
    if (i === 7) { X.fillStyle = 'rgba(0,0,0,.45)'; X.fillRect(0, 0, W, H); codeEnd(t, L[7], codeCard); }
    if (i === 2 && t > T.vuo - .1) tag('VUOTO', 540, 1350, A(t, T.vuo - .1, .3), '#2a2737', 84);
    if (i === 3 && t > T.due - .1 && t < T.den) tag('2 MINUTI FA', 540, 330, A(t, T.due - .1, .3), RED, 80);
    if (i === 3 && t > T.den) tag('DENTRO CASA', 540, 330, A(t, T.den, .2), RED, 88);
    hud(t, t < L[2].t0 ? '03:30' : '03:31', bpmAt(t));
    captions(X, t, CH, { y: 1560, stroke: '#000000', hi: '#ff3b4a', px: 96 });
  }
  const EV = []; const at = (t, type, v) => EV.push(v ? { t, type, v } : { t, type });
  at(0, 'drone'); at(T.vib - .15, 'buzz'); at(T.vib + .8, 'buzz'); at(T.cam - .15, 'notif'); at(T.sol - .15, 'heart'); at(T.nes - .2, 'creak'); at(L[2].t0, 'click'); at(L[2].t0 + .05, 'static', .6); at(T.vuo, 'heart');
  at(L[3].t0, 'click'); at(T.per - .1, 'tick'); at(T.den - .05, 'hit'); at(T.den, 'static'); at(T.den + .3, 'heart'); at(L[4].t0 - .15, 'static', .5); for (let k = 0; k < 4; k++) at(L[4].t0 + .2 + k * .35, 'step'); at(T.cuc, 'creak'); at(T.big + .1, 'hit', .6);
  [T.apr, T.cod, T.acq, T.car].forEach(x => at(x - .05, 'tick')); at(T.cin - .05, 'cash'); at(T.fon, 'heart'); at(T.sch - .1, 'hit'); at(T.sch, 'static'); for (let k = 0; k < 3; k++) at(T.sch + .1 + k * .3, 'step'); at(L[7].t0, 'whoosh'); at(wt(L[7], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
