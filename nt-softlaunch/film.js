// "Soft launch: sto frequentando qualcuno." — three.js date night: candle, two glasses, a rose; my date is a dark silhouette with a "?" (soft-launch shots: glasses, hands);
// a 50 € coin slides across the table to me; "Sì, è un conto online": the silhouette poofs into a big phone (generic sign-up); the phone sits on the sofa as my partner;
// two friends pop in, coins (+50 each); "In una relazione stabile" card; only then the hard launch: "Si chiama Buddy." (B coin); code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, drawWins, room, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const EMAT = [GOLD_M, eFaceM, eFaceM], BMAT = [GOLD_M, FACE_B, FACE_B];
const PINK = '#ff4f8b';

room(0, { wall: '#4a1f3a', stripe: 'rgba(255,255,255,.04)', rug: '#b8122e', sofa: '#6a2a4a', sofa2: '#7d3558', led: '#ff4f8b', ledI: 2.2, lampC: '#ff9a60', lampI: 4, key: '#ffd9c0', keyI: 1.4, fill: '#ff8aa0', sky: '#ffd0d8' });
const ME = person(-.5, { skin: '#f2c29b', top: '#ffffff', top2: '#dddddd', pants: '#2d3550', hair: '#2a1a12' }); ME.pad.visible = false;
const SIL = person(.5, { skin: '#141018', top: '#141018', top2: '#141018', pants: '#141018', hair: '#141018', pad: '#141018', long: true }); SIL.pad.visible = false;
const FR = [person(-1.05, { skin: '#8d5b3e', top: '#22b462', top2: '#178a4a', pants: '#3a3550', hair: '#16110e' }), person(1.05, { skin: '#f5cfae', top: '#ffd23a', top2: '#d9ad22', pants: '#2d3550', hair: '#c2662d', long: true })];
FR.forEach(f => { f.g.visible = false; });
// table + candle + glasses + rose
const TZ = -1.45; mesh(new THREE.CylinderGeometry(.42, .42, .04, 40), M('#7a4a34', { roughness: .5 }), V(0, .5, TZ)); mesh(new THREE.CylinderGeometry(.04, .06, .48, 12), M('#2b2230'), V(0, .25, TZ)); mesh(new THREE.CylinderGeometry(.2, .22, .02, 24), M('#2b2230'), V(0, .01, TZ));
mesh(new THREE.CylinderGeometry(.03, .03, .14, 16), M('#e8d8c0', { roughness: .8 }), V(0, .59, TZ));
const flame = mesh(new THREE.SphereGeometry(.018, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffcf6a' }), V(0, .68, TZ), scene, false); flame.scale.set(1, 1.8, 1);
const cl = new THREE.PointLight('#ffae5a', 1.0, 2.0, 1.5); cl.position.set(0, .75, TZ); scene.add(cl);
const glassM = new THREE.MeshStandardMaterial({ color: '#e8f4ff', transparent: true, opacity: .35, roughness: .05, depthWrite: false }), wine = M('#8a0f2a', { roughness: .2 });
const GL = [-1, 1].map(d => { const g = new THREE.Group(); scene.add(g); g.position.set(d * .2, .52, TZ + .1); mesh(new THREE.CylinderGeometry(.04, .04, .006, 20), glassM, V(0, .003, 0), g, false); mesh(new THREE.CylinderGeometry(.006, .006, .1, 8), glassM, V(0, .055, 0), g, false);
  mesh(new THREE.CylinderGeometry(.045, .03, .09, 20, 1, true), glassM, V(0, .145, 0), g, false); mesh(new THREE.CylinderGeometry(.038, .03, .045, 20), wine, V(0, .125, 0), g, false); return g; });
const rose = new THREE.Group(); scene.add(rose); rose.position.set(.12, .52, TZ - .15); rose.rotation.z = -1.3; mesh(new THREE.CylinderGeometry(.005, .005, .22, 6), M('#2f7a3a'), V(0, .11, 0), rose); mesh(new THREE.SphereGeometry(.035, 12, 10), M('#d4143c', { roughness: .6 }), V(0, .23, 0), rose);
// my "partner": a phone standing on the sofa
const pT = canvasTex(256, 460), partner = new THREE.Group(); scene.add(partner); partner.position.set(.5, .58, -2.25); partner.rotation.x = -.25; partner.visible = false;
mesh(new RoundedBoxGeometry(.26, .46, .03, 3, .03), M('#1d1a26', { roughness: .3, metalness: .3 }), V(0, .23, 0), partner); mesh(new THREE.PlaneGeometry(.23, .41), new THREE.MeshBasicMaterial({ map: pT.tx, color: '#e8e8e8' }), V(0, .23, .016), partner, false);
function drawPartner() { const g = pT.g; rrect(g, 0, 0, 256, 460, 20, '#ffffff'); rrect(g, 0, 0, 256, 120, 20, '#ffd23a'); g.fillStyle = '#fff'; g.beginPath(); g.arc(60, 60, 30, 0, TAU); g.fill(); g.strokeStyle = OUT; g.lineWidth = 5; g.stroke(); T2(g, '€', 60, 62, 36, OUT); T2(g, 'Conto', 160, 46, 34, OUT); T2(g, 'online', 160, 82, 34, OUT);
  heart(g, 128, 240, 70, PINK); T2(g, '+50 €', 128, 380, 52, '#22b462'); pT.tx.needsUpdate = true; }
function heart(g, x, y, s, c) { g.save(); g.translate(x, y); g.scale(s / 100, s / 100); g.fillStyle = c; g.beginPath(); g.moveTo(0, 35); g.bezierCurveTo(-110, -30, -50, -100, 0, -45); g.bezierCurveTo(50, -100, 110, -30, 0, 35); g.fill(); g.strokeStyle = OUT; g.lineWidth = 8; g.stroke(); g.restore(); }
const COINS = [...Array(5)].map(() => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .018, 32), EMAT); c.visible = false; scene.add(c); return c; });
const rain = rainMesh(camM);
const SHOT = { glass: [V(.05, .9, -.5), V(.05, .7, -1.6), 50], hand: [V(-.1, 1.05, -.2), V(.1, .8, -1.8), 54], two: [V(0, 1.3, .9), V(0, 1.0, -2.0), 56], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50], wide: [V(0, 1.45, 1.8), V(0, 1.05, -2.2), 58] };
const ARC = (a, b, u, h) => a.clone().lerp(b, u).add(V(0, Math.sin(Math.PI * u) * h, 0));

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { qua: wt(L[0], /qualcuno/i), chi: wt(L[1], /chi/i), app: wt(L[1], /appuntamento/i), c50: wt(L[1], /cinquanta/i), si: wt(L[2], /sì/i), con: wt(L[2], /conto/i), tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i),
    gel: wt(L[3], /geloso/i), cod3: wt(L[3], /codice/i), lui: wt(L[3], /lui/i), me: wt(L[3], /me\./i), die: wt(L[4], /dieci/i), c500: wt(L[4], /cinquecento/i), sta: wt(L[4], /stabile/i),
    hard: wt(L[5], /hard/i), rev: wt(L[5], /buddy/i), cod: wt(L[6], /codice/i) };
  T.t50 = Math.min(T.tt + 1.4, L[2].t1 - .3);
  const SHOTS = [[0, 0, 'glass'], [T.qua - .3, 1.0, 'hand'], [L[1].t0 + .4, 1.2, 'two'], [L[2].t0 + .6, .5, 'ui'], [L[3].t0 - .15, .6, 'wide']];
  function cam(t) { let p = SHOT.glass[0].clone(), q = SHOT.glass[1].clone(), f = SHOT.glass[2]; for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); } setCam(camM, [p, q, f], 1, t); }
  const meChest = V(-.5, 1.15, -2.0);
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); drawWins(t); setViews([{ cam: camM, ...FULL }]);
    const fl = 1 + Math.sin(t * 13) * .08 + Math.sin(t * 7.3) * .06; flame.scale.set(fl, 1.8 * fl, fl); cl.intensity = 1.0 * fl;
    // clink at the start
    const ck = Math.sin(Math.PI * clamp((t - .9) / .5)); GL[0].position.x = -.2 + ck * .1; GL[1].position.x = .2 - ck * .1; GL.forEach((g, d) => g.rotation.z = ck * (d ? .25 : -.25));
    const silA = i <= 2 ? 1 - clamp((t - T.si) / .35) : 0; SIL.g.visible = silA > 0; SIL.g.scale.setScalar(Math.max(.001, silA));
    SIL.pose(t, { cheer: 0, sad: 0, happy: 0, shock: 0, look: .55, turn: -.4 }); SIL.pad.visible = false;
    partner.visible = i >= 3 && i <= 5; if (partner.visible) { const a = back(clamp(A(t, L[3].t0 - .1, .4)), 2); partner.scale.setScalar(a * 1.4); partner.position.y = .58 + Math.sin(t * 2) * .01; }
    const cheer = (i === 4 && t > T.sta - .1) || i === 5 ? 1 : i === 3 ? eo(A(t, T.me - .2, .3)) : 0;
    ME.pose(t, { cheer, jump: cheer * Math.abs(Math.sin(t * 7)) * .05, sad: 0, happy: 1, shock: i === 2 && t < T.tc ? 0 : 0, look: .6, turn: i <= 1 ? .45 : i === 3 && t < T.cod3 ? .3 : 0 }); ME.pad.visible = false;
    FR.forEach((f, k) => { const a = A(t, T.cod3 + .1 + k * .25, .4); f.g.visible = i >= 3 && i <= 5 && a > 0; if (!f.g.visible) return; f.g.scale.setScalar(back(clamp(a), 2.2));
      const ch = i >= 4 ? 1 : eo(A(t, T.lui - .1, .3)); f.pose(t, { cheer: ch, jump: ch * Math.abs(Math.sin(t * 7 + k)) * .05, happy: 1, look: .5, turn: k ? -.3 : .3 }); f.pad.visible = false; });
    // coins: date → me across the table (line 1); friends (line 3)
    COINS.forEach((c, j) => { let vis = false, p;
      if (j === 4) { const u = clamp((t - T.c50 + .1) / .7); vis = i === 1 && t > T.c50 - .1; if (vis) { const s = V(.2, .55, TZ), e = V(-.2, .55, TZ + .08); p = u < 1 ? ARC(s, e, eo(u), .08) : e; } }
      else { const k = j % 2, toMe = j >= 2, t0 = (toMe ? T.me - .15 : T.lui - .2) + k * .15, u = clamp((t - t0) / .55); vis = i === 3 && t > t0 && u < 1; if (vis) { const fp = V(FR[k].g.position.x, 1.2, -2.0), from = toMe ? fp : fp.clone().add(V(0, .9, .3)); p = ARC(from, toMe ? meChest : fp, eo(u), .3); } }
      c.visible = vis; if (!vis) return; c.position.copy(p); if (j === 4) { c.rotation.set(0, t * 2, 0); c.scale.setScalar(.6); } else { c.scale.setScalar(1); c.quaternion.copy(camM.quaternion); c.rotateX(Math.PI / 2); c.rotateY(t * 5 + j); } });
    const pa = i === 2 ? A(t, T.si - .05, .45) : 0; bigPh.visible = pa > 0; dim.material.opacity = .55 * clamp(pa); dim.visible = pa > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.tc, T.tt, T.t50, false); bScr.tx.needsUpdate = true; }
    bCoin.material = BMAT; bCoin.visible = false;
    if (i === 5) { const a = A(t, T.rev - .4, .45); bCoin.visible = a > 0; if (bCoin.visible) { const fw = V(0, 0, -1).applyQuaternion(camM.quaternion); bCoin.position.copy(camM.position).addScaledVector(fw, 1.6); bCoin.position.y += Math.sin(t * 2) * .02;
      bCoin.scale.setScalar(.8 * back(clamp(a), 1.8)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.rev - .4, 1.2)) + Math.sin(t * 1.5) * .25); } }
    if (i === 4 && t > T.c500 - .1) coinRain(rain, t, T.c500 - .4, A(t, T.c500, .3), W / H); else if (i === 5 && t > T.rev) coinRain(rain, t, T.rev - .1, A(t, T.rev, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i <= 1) hearts(t, .3, 10);
    if (i === 0) tag('SOFT LAUNCH 🤍'.replace(' 🤍', ''), 540, 1640, A(t, .1, .3), PINK, 70);
    if (i === 1) { if (t < T.c50 - .2) { const s = SIL.g.position; neon('?', 640, 900, 230, '#ffffff', A(t, T.chi - .1, .3)); tag('CHI SARÀ?', 540, 1640, A(t, T.chi - .1, .3), OUT, 60); } else tag('1° APPUNTAMENTO: +50 €', 540, 1640, A(t, T.c50 - .1, .3), GREEN, 56); }
    if (i === 2) { if (t < T.si) tag('1° APPUNTAMENTO: +50 €', 540, 1640, 1, GREEN, 56); else { neon('È UN CONTO ONLINE', 540, 470, 60, GREEN, A(t, T.si, .3)); codeCard(560, 345, .5, 1, t); if (t > T.t50) confetti(t, T.t50, 30); } }
    if (i === 3) { codeCard(560, 345, .5, 1, t); if (t < T.lui - .1) tag('NON È GELOSO', 540, 1600, A(t, T.gel - .1, .3), PINK, 66); else { tag('+50 € A LORO', 540, 1560, A(t, T.lui + .3, .3), GREEN, 60); if (t > T.me - .1) tag('+50 € A ME', 540, 1680, A(t, T.me + .3, .3), GOLD, 66, OUT); } }
    if (i === 4) { status(t); if (t > T.sta - .1) { hearts(t, T.sta - .1, 14); confetti(t, T.sta, 40); } }
    if (i === 5) { if (t > T.rev - .1) { tag('BUDDY', 540, 1330, A(t, T.rev - .1, .3), OUT, 140, GOLD); confetti(t, T.rev, 50); } else neon('HARD LAUNCH', 540, 960, 120, PINK, A(t, T.hard - .1, .3)); }
    if (i === 6) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  function hearts(t, t0, n) { if (t < t0) return; for (let k = 0; k < n; k++) { const u = ((t - t0) * .25 + hash(k + 3)) % 1, x = 120 + hash(k + 9) * 840 + Math.sin(t * 2 + k) * 30, y = 1700 - u * 1300; X.globalAlpha = Math.sin(Math.PI * u) * .8; heart(X, x, y, 34 + hash(k) * 30, PINK); } X.globalAlpha = 1; }
  function status(t) { const a = A(t, L[4].t0 - .1, .35); if (a <= 0) return; const v = t < T.c500 ? 0 : 500 * eo(clamp((t - T.c500) / .7)), k = back(clamp(a), 2); X.save(); X.translate(540, 1540); X.scale(k, k);
    X.fillStyle = '#ffffff'; X.strokeStyle = OUT; X.lineWidth = 8; X.beginPath(); X.roundRect(-430, -130, 860, 260, 40); X.fill(); X.stroke(); heart(X, -340, -40, 70, PINK);
    X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillStyle = '#6a6a80'; X.font = "40px 'Lilita One'"; X.fillText('STATO SENTIMENTALE', -270, -70); X.fillStyle = OUT; X.font = "52px 'Lilita One'"; X.fillText(t > T.sta - .1 ? 'Relazione stabile ✓'.replace(' ✓', '') : 'Frequentazione', -270, -12);
    X.fillStyle = '#22b462'; X.font = "64px 'Lilita One'"; X.fillText('+' + Math.round(v) + ' €', -270, 72); X.fillStyle = '#6a6a80'; X.font = "36px 'Lilita One'"; X.textAlign = 'right'; X.fillText('10 amici', 390, 72); X.restore(); }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(1.15, 'ding'); at(T.chi - .1, 'boing'); at(T.c50, 'coin'); at(T.si, 'pop'); at(T.si + .1, 'whoosh'); at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash');
  at(L[3].t0, 'pop'); at(T.cod3 + .1, 'pop'); at(T.cod3 + .35, 'pop'); for (let j = 0; j < 2; j++) { at(T.lui - .2 + j * .15 + .55, 'coin'); at(T.me - .15 + j * .15 + .55, 'coin'); }
  at(T.c500, 'cash'); at(T.sta, 'ding'); at(T.hard - .1, 'boing'); at(T.rev, 'cash'); at(T.rev + .05, 'ding'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); drawPartner(); render(0); window.READY = true; });
});
