// "I miei amici copiano tutto quello che faccio. Tipo il trend della scimmia." — three.js: I sit on a pouf in front, four friends on the sofa behind me copy every move
// with a delay wave (arms up, head turns); a plush monkey flies in and lands arms-up, everyone copies; I take out my phone (generic sign-up); they copy me with their phones
// (badges COPIATO ✓, +50 €), a coin from each to me; counter 10 copioni = 500 €; only then "Il conto? Si chiama Buddy."; code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, drawWins, room, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { clamp, lerp, eo, back, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const EMAT = [GOLD_M, eFaceM, eFaceM], BMAT = [GOLD_M, FACE_B, FACE_B];

room(0, { wall: '#2f8a6a', stripe: 'rgba(255,255,255,.06)', rug: '#ffd23a', sofa: '#e8732a', sofa2: '#f08a44', led: '#ffe27d', ledI: 1.8, lampC: '#ffb860', lampI: 6, key: '#fff0d8', keyI: 2.1, fill: '#ffc08a', sky: '#fff0d8' });
const MZ = -1.5; mesh(new THREE.CylinderGeometry(.3, .32, .5, 32), M('#4cc3ff', { roughness: .8 }), V(0, .25, MZ));
const ME = person(0, { skin: '#f2c29b', top: '#e8384f', top2: '#b82a3d', pants: '#2d3550', hair: '#2a1a12' }); ME.g.position.z = MZ; ME.pad.children.forEach(c => c.visible = false);
const PAL = [{ skin: '#8d5b3e', top: '#22b462', top2: '#178a4a', pants: '#3a3550', hair: '#16110e' }, { skin: '#f5cfae', top: '#ffd23a', top2: '#d9ad22', pants: '#2d3550', hair: '#c2662d', long: true },
  { skin: '#e8b48c', top: '#7a5cff', top2: '#5a40d0', pants: '#2d3550', hair: '#5a3a22' }, { skin: '#c68a62', top: '#4cc3ff', top2: '#2f9fd8', pants: '#3a3550', hair: '#2a1a12', long: true }];
const FX = [-.95, -.32, .32, .95], FR = FX.map((x, k) => { const f = person(x, PAL[k]); f.pad.children.forEach(c => c.visible = false); return f; });
const phone = (parent) => { const g = new THREE.Group(); parent.add(g); mesh(new RoundedBoxGeometry(.1, .014, .19, 3, .008), M('#1d1a26', { roughness: .3, metalness: .3 }), V(0, 0, 0), g);
  mesh(new THREE.PlaneGeometry(.088, .175), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#7fb8ff', emissiveIntensity: .9 }), V(0, .0075, 0), g, false).rotation.x = -Math.PI / 2; return g; };
const myPh = phone(ME.pad), frPh = FR.map(f => phone(f.pad));
// badges over friends
const BAD = FR.map(f => { const bt = canvasTex(240, 84); const m = new THREE.Mesh(new THREE.PlaneGeometry(.44, .154), new THREE.MeshBasicMaterial({ map: bt.tx, color: '#e6e6e6', transparent: true })); scene.add(m); m.visible = false; return { bt, m, st: '' }; });
function drawBadge(b, st) { const g = b.bt.g; g.clearRect(0, 0, 240, 84); const C = { cop: ['#4cc3ff', '#fff', 'COPIATO'], ok: ['#22b462', '#fff', '+50 €'] }[st]; rrect(g, 4, 4, 232, 76, 34, C[0]); g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.roundRect(4, 4, 232, 76, 34); g.stroke(); T2(g, C[2], 120, 46, 44, C[1]); b.bt.tx.needsUpdate = true; b.st = st; }
// plush monkey
const mk = new THREE.Group(); scene.add(mk); const fur = M('#8a5a34', { roughness: .95 }), face = M('#f0c89a', { roughness: .9 });
mesh(new THREE.SphereGeometry(.11, 16, 12), fur, V(0, .11, 0), mk).scale.set(1, 1.1, .9); mesh(new THREE.SphereGeometry(.07, 14, 10), face, V(0, .1, .06), mk).scale.set(1, 1.1, .6);
const mh = new THREE.Group(); mh.position.set(0, .29, 0); mk.add(mh); mesh(new THREE.SphereGeometry(.1, 16, 12), fur, V(0, 0, 0), mh); mesh(new THREE.SphereGeometry(.065, 14, 10), face, V(0, -.02, .06), mh).scale.set(1.2, 1, .7);
[-1, 1].forEach(d => { mesh(new THREE.SphereGeometry(.04, 12, 8), fur, V(d * .1, .02, 0), mh); mesh(new THREE.SphereGeometry(.025, 10, 8), face, V(d * .105, .02, .015), mh); mesh(new THREE.SphereGeometry(.012, 8, 6), M('#1a1420'), V(d * .03, .02, .095), mh, false); });
const MA = [-1, 1].map(d => { const a = new THREE.Group(); a.position.set(d * .1, .17, 0); mk.add(a); mesh(new THREE.CylinderGeometry(.025, .025, .18, 8), fur, V(0, .09, 0), a); mesh(new THREE.SphereGeometry(.032, 10, 8), face, V(0, .18, 0), a); return a; });
[-1, 1].forEach(d => { const l = mesh(new THREE.CylinderGeometry(.028, .028, .14, 8), fur, V(d * .06, .0, .05), mk); l.rotation.x = 1.3; });
mk.visible = false;
const COINS = [...Array(4)].map(() => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .018, 32), EMAT); c.visible = false; scene.add(c); return c; });
const rain = rainMesh(camM);
const SHOT = { hook: [V(.1, 1.7, 1.25), V(.05, 1.0, -2.0), 58], wide: [V(0, 1.75, 1.7), V(0, 1.0, -2.1), 56], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50] };
const ARC = (a, b, u, h) => a.clone().lerp(b, u).add(V(0, Math.sin(Math.PI * u) * h, 0));

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { cop: wt(L[0], /copiano/i), tut: wt(L[0], /tutto/i), fac: wt(L[0], /faccio/i), tre: wt(L[0], /trend/i), sci: wt(L[0], /scimmia/i), sol: wt(L[1], /sola/i), dav: wt(L[1], /davanti/i),
    tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i), ovv: wt(L[3], /ovviamente/i), mio: wt(L[3], /mio/i), ogn: wt(L[3], /ognuno/i), me: wt(L[3], /me\b/i),
    die: wt(L[4], /dieci/i), c500: wt(L[4], /cinquecento/i), uti: wt(L[4], /utile/i), rev: wt(L[5], /buddy/i), cod: wt(L[6], /codice/i) };
  const SHOTS = [[0, 0, 'hook'], [T.tre - .3, 1.0, 'wide'], [L[2].t0 - .15, .5, 'ui'], [L[3].t0 - .15, .6, 'wide']];
  function cam(t) { let p = SHOT.hook[0].clone(), q = SHOT.hook[1].clone(), f = SHOT.hook[2]; for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); } setCam(camM, [p, q, f], 1, t); }
  // my pose as a function of time; friends replay it with a delay
  const MKL = T.sci - .5; // monkey lands
  function myP(t) { let cheer = 0, turn = 0, jump = 0, pad = 0;
    if (t > T.cop - .1 && t < T.tut) cheer = eo(A(t, T.cop - .1, .2)); if (t > T.tut && t < T.fac + .4) turn = Math.sin(Math.PI * clamp((t - T.tut) / .9)) * .7 * (t < T.tut + .45 ? 1 : -1);
    if (t > MKL && t < L[1].t0 - .1) cheer = eo(A(t, MKL, .2));
    if (t > L[1].t0 && t < L[3].t0 + .3) pad = 1; if (t > T.dav - .1 && t < L[2].t0) turn = -.5;
    if (t > L[3].t0 + .3) pad = t > T.me - .3 ? 0 : 1; if (t > T.me - .3 && t < T.die) cheer = eo(A(t, T.me - .3, .3)); if (t > T.c500 - .1 && t < L[6].t0) cheer = 1;
    jump = cheer * Math.abs(Math.sin(t * 7)) * .05; return { cheer, turn, jump, pad }; }
  const meChest = V(0, 1.15, MZ + .3);
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); drawWins(t); setViews([{ cam: camM, ...FULL }]);
    const P = myP(t); ME.pose(t, { cheer: P.cheer, jump: P.jump, happy: 1, shock: 0, look: .55, turn: P.turn }); ME.pad.visible = P.cheer < .5 && P.pad > .5; myPh.visible = ME.pad.visible;
    FR.forEach((f, k) => { const d = i === 3 ? .5 + k * .35 : .28 + k * .09, Q = myP(t - d); const copPh = i === 3 && t > T.ovv + .2 + k * .3 && t < T.die;
      f.pose(t, { cheer: Q.cheer, jump: Q.jump, happy: 1, shock: i === 1 && t > T.dav ? 1 : 0, look: .55, turn: Q.turn }); f.pad.visible = Q.cheer < .5 && (Q.pad > .5 || copPh); frPh[k].visible = f.pad.visible;
      const b = BAD[k]; const st = i === 3 && t > T.ogn + k * .12 ? 'ok' : i === 3 && t > T.ovv + .4 + k * .3 ? 'cop' : ''; b.m.visible = !!st; if (st) { if (b.st !== st) drawBadge(b, st); b.m.position.set(FX[k], 1.72 + Math.sin(t * 2 + k) * .02, -2.25); b.m.quaternion.copy(camM.quaternion); b.m.scale.setScalar(back(clamp(A(t, T.ovv + .4 + k * .3, .3)), 2)); } });
    // monkey: thrown in from the right, lands on the rug in front
    mk.visible = t > T.tre - .4 && i <= 1; if (mk.visible) { const u = clamp((t - (T.tre - .4)) / (MKL - T.tre + .4)), s = V(1.6, 1.8, -.4), e = V(.6, 0, -.85); mk.position.copy(ARC(s, e, u, .4)); mk.rotation.set(0, -.4, (1 - u) * 6);
      const up = u >= 1 ? 1 : 0; MA.forEach((a, d) => a.rotation.z = up ? (d ? -.3 : .3) : (d ? -2.2 : 2.2)); mk.scale.setScalar(1.7 * (u >= 1 ? 1 + Math.max(0, .15 - (t - MKL) * .6) : 1)); }
    COINS.forEach((c, k) => { const t0 = T.me - .1 + k * .14, u = clamp((t - t0) / .55); c.visible = i === 3 && t > t0 && u < 1; if (!c.visible) return; c.position.copy(ARC(V(FX[k], 1.2, -2.2), meChest, eo(u), .35)); c.quaternion.copy(camM.quaternion); c.rotateX(Math.PI / 2); c.rotateY(t * 5 + k); });
    const pa = i === 2 ? A(t, l.t0 - .1, .45) : 0; bigPh.visible = pa > 0; dim.material.opacity = .55 * clamp(pa); dim.visible = pa > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.tc, T.tt, T.t50, false); bScr.tx.needsUpdate = true; }
    bCoin.material = BMAT; bCoin.visible = false;
    if (i === 5) { const a = A(t, T.rev - .4, .45); bCoin.visible = a > 0; if (bCoin.visible) { const fw = V(0, 0, -1).applyQuaternion(camM.quaternion); bCoin.position.copy(camM.position).addScaledVector(fw, 1.6); bCoin.position.y += Math.sin(t * 2) * .02;
      bCoin.scale.setScalar(.8 * back(clamp(a), 1.8)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.rev - .4, 1.2)) + Math.sin(t * 1.5) * .25); } }
    if (i === 4 && t > T.c500 - .1) coinRain(rain, t, T.c500 - .4, A(t, T.c500, .3), W / H); else if (i === 5 && t > T.rev) coinRain(rain, t, T.rev - .1, A(t, T.rev, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) { tag('COPIANO TUTTO', 540, 1640, A(t, T.cop - .1, .3), OUT, 66, GOLD); if (t > MKL) tag('TREND DELLA SCIMMIA', 540, 1760, A(t, MKL, .3), '#8a5a34', 56); }
    if (i === 1) neon(t > T.dav - .1 ? 'GUARDATE BENE' : 'UNA SOLA COSA', 540, 1560, 84, '#ffffff', A(t, l.t0, .3));
    if (i === 2) { neon('IO MI ISCRIVO', 540, 470, 64, GREEN, A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
    if (i === 3) { codeCard(560, 345, .5, 1, t); tag('MI COPIANO', 540, 1560, A(t, T.ovv, .3), '#2f9fd8', 62); const n = [...Array(4)].filter((_, k) => t > T.me - .1 + k * .14 + .55).length; if (n) tag('A ME: +' + n * 50 + ' €', 540, 1680, A(t, T.me + .45, .3), GOLD, 66, OUT); }
    if (i === 4) { tag('10 COPIONI × 50 € = 500 €', 540, 1600, A(t, T.die - .1, .3), GREEN, 58); if (t > T.c500) confetti(t, T.c500, 40); if (t > T.uti - .1) tag('COPIARE CONVIENE', 540, 1720, A(t, T.uti - .1, .3), OUT, 60, GOLD); }
    if (i === 5) { if (t > T.rev - .1) { tag('BUDDY', 540, 1330, A(t, T.rev - .1, .3), OUT, 140, GOLD); confetti(t, T.rev, 50); } else if (t < T.rev - .4) neon('?', 540, 960, 220, '#ffffff', A(t, l.t0, .3)); }
    if (i === 6) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(T.cop - .1, 'pop'); at(T.cop + .3, 'pop'); at(T.tre - .4, 'whoosh'); at(MKL, 'boing'); at(MKL + .3, 'pop'); at(T.dav, 'boing');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); for (let k = 0; k < 4; k++) { at(T.ovv + .4 + k * .3, 'pop'); at(T.me - .1 + k * .14 + .55, 'coin'); } at(T.ogn, 'cash');
  at(T.c500, 'cash'); at(T.uti, 'ding'); at(T.rev - .4, 'whoosh'); at(T.rev, 'cash'); at(T.rev + .05, 'ding'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); render(0); window.READY = true; });
});
