// "Ho venduto i miei amici. Cinquanta euro l'uno." — three.js auction room: my friends sit on the sofa under hanging price tags, I bang the gavel at a
// lectern and each tag gets stamped VENDUTO; they thank me (hearts); sign-up for them (+50 €); a coin flies from each of them to me; 10 friends = 500 €;
// only then: "Il conto? Si chiama Buddy." (B coin reveal); code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, drawWins, room, PZ, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, project, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const EMAT = [GOLD_M, eFaceM, eFaceM], BMAT = [GOLD_M, FACE_B, FACE_B];

room(0, { wall: '#7a2230', stripe: 'rgba(255,215,140,.08)', rug: '#d9a441', sofa: '#2b2b36', sofa2: '#3a3a48', led: '#ffd23a', ledI: 2.4, lampC: '#ffb860', lampI: 6, key: '#ffe9cc', keyI: 2.2, fill: '#ffb08a', sky: '#ffe2c8' });
const FR = [person(-.82, { skin: '#8d5b3e', top: '#3fb07a', top2: '#2f8f60', pants: '#2d3550', hair: '#16110e' }), person(0, { skin: '#f5cfae', top: '#9b7cf0', top2: '#7c5fd4', pants: '#3a3a4a', hair: '#c2662d', long: true }),
  person(.82, { skin: '#e8b48c', top: '#4cc3ff', top2: '#2f9fd8', pants: '#34466e', hair: '#5a3a22' })];
FR.forEach(f => { f.pad.children.forEach(c => c.visible = false); });
// me at the lectern (front right), gavel in hand
const ME = person(0, { skin: '#f2c29b', top: '#e8384f', top2: '#c22a40', pants: '#2d3550', hair: '#2a1a12' }); ME.g.position.set(1.05, 0, -1.25); ME.g.rotation.y = -.6; ME.pad.children.forEach(c => c.visible = false);
const lecT = canvasTex(256, 256); function drawLec() { const g = lecT.g; g.fillStyle = '#5a3a22'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#d9a441'; g.lineWidth = 10; g.strokeRect(14, 14, 228, 228); g.font = "70px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffd23a'; g.fillText('ASTA', 128, 132); lecT.tx.needsUpdate = true; }
const lec = new THREE.Group(); lec.position.set(0, 0, .62); ME.g.add(lec); mesh(new THREE.BoxGeometry(.5, .74, .3), M('#6b4228'), V(0, .37, 0), lec); mesh(new THREE.BoxGeometry(.58, .05, .38), M('#8a5a3a'), V(0, .76, -.02), lec);
mesh(new THREE.PlaneGeometry(.4, .4), new THREE.MeshStandardMaterial({ map: lecT.tx, roughness: .6 }), V(0, .4, .151), lec, false);
const gav = new THREE.Group(); gav.position.set(.14, .81, .5); ME.g.add(gav); const gw = M('#4a2a18', { roughness: .5 });
const gArm = new THREE.Group(); gav.add(gArm); mesh(new THREE.CylinderGeometry(.012, .012, .22, 8), gw, V(0, 0, .11), gArm).rotation.x = Math.PI / 2; mesh(new THREE.CylinderGeometry(.04, .04, .12, 16), gw, V(0, 0, .22), gArm).rotation.z = Math.PI / 2;
// hanging price tags over the friends
const TAGS = FR.map((f, j) => { const ct = canvasTex(256, 200), g = new THREE.Group(); g.position.set(f.g.position.x, 2.05, PZ + .25); scene.add(g);
  mesh(new THREE.CylinderGeometry(.004, .004, .5, 6), M('#ddd'), V(0, .3, 0), g, false); const card = mesh(new THREE.PlaneGeometry(.34, .265), new THREE.MeshBasicMaterial({ map: ct.tx, color: '#e2e2e2', side: THREE.DoubleSide }), V(0, -.08, 0), g, false); return { ct, g, card, st: -1 }; });
function drawTag(k, sold) { const tg = TAGS[k], g = tg.ct.g; g.clearRect(0, 0, 256, 200); rrect(g, 6, 6, 244, 188, 26, '#fffaf0'); g.strokeStyle = OUT; g.lineWidth = 7; g.beginPath(); g.roundRect(6, 6, 244, 188, 26); g.stroke();
  T2(g, 'LOTTO ' + (k + 1), 128, 46, 34, '#8a7f9c'); T2(g, '50 €', 128, 118, 82, OUT);
  if (sold) { g.save(); g.translate(128, 112); g.rotate(-.22); g.strokeStyle = '#d8333f'; g.lineWidth = 9; g.strokeRect(-110, -36, 220, 72); g.font = "54px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#d8333f'; g.fillText('VENDUTO', 0, 4); g.restore(); }
  tg.ct.tx.needsUpdate = true; tg.st = sold ? 1 : 0; }
const COINS = FR.map(() => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, .022, 40), EMAT); c.visible = false; scene.add(c); return c; });
const rain = rainMesh(camM);
const SHOT = { me: [V(.55, 1.4, .25), V(1.0, 1.15, -1.3), 44], wide: [V(.22, 1.55, 2.2), V(.22, 1.15, -2.0), 60], hook: [V(.32, 1.5, 1.3), V(.3, 1.2, -2.0), 58], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50] };
const ARC = (a, b, u, h) => a.clone().lerp(b, u).add(V(0, Math.sin(Math.PI * u) * h, 0));

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { ven: wt(L[0], /venduto/i), ami: wt(L[0], /amici/i), c50: wt(L[0], /cinquanta/i), uno: wt(L[0], /uno/i), rin: wt(L[1], /ringraziato/i), b: wt(L[1], /perch/i),
    tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i), og: wt(L[3], /ognuno/i), m50: wt(L[3], /cinquanta/i), me: wt(L[3], /me\./i),
    die: wt(L[4], /dieci/i), c500: wt(L[4], /cinquecento/i), nes: wt(L[4], /nessuno/i), rev: wt(L[5], /buddy/i), cod: wt(L[6], /codice/i) };
  const HIT = [T.ami, T.c50, T.uno + .1];
  const SHOTS = [[0, 0, 'hook'], [T.uno + .3, 1.2, 'wide'], [L[2].t0 - .15, .5, 'ui'], [L[3].t0 - .15, .6, 'wide']];
  function cam(t) { let p = SHOT.hook[0].clone(), q = SHOT.hook[1].clone(), f = SHOT.hook[2]; for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); }
    const sh = HIT.reduce((s, h) => s + Math.max(0, 1 - Math.abs(t - h) * 9), 0) * .012; p.y += Math.sin(t * 80) * sh; setCam(camM, [p, q, f], 1, t); }
  const wp = V(), meChest = V(1.0, 1.25, -1.15);
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); drawWins(t); setViews([{ cam: camM, ...FULL }]);
    // gavel: raised, slams on each hit
    { let r = -1.0; HIT.forEach(h => { const u = (t - h + .18) / .18; if (u > 0 && u < 1) r = -1.0 * (1 - eo(u)); else if (u >= 1 && u < 2.2) r = -1.0 * clamp((u - 1) / 1.2); }); if (i >= 1) r = -1.0 + Math.sin(t * 2) * .05; gArm.rotation.x = r; gav.visible = i <= 4; }
    const cheerMe = i === 3 ? eo(A(t, T.me - .2, .3)) : i === 4 ? 1 : 0;
    ME.pose(t, { cheer: cheerMe, jump: cheerMe * Math.abs(Math.sin(t * 7)) * .04, sad: 0, happy: 1, shock: i === 1 && t > T.rin - .1 && t < T.b + .5 ? 1 : 0, look: .4, turn: i === 0 ? -.3 : 0 }); ME.pad.visible = false;
    FR.forEach((f, j) => { const sold = t > HIT[j]; const thank = i === 1 && t > T.rin - .1 + j * .12, ch = thank || i >= 4 ? 1 : 0;
      f.pose(t, { cheer: ch, jump: ch * Math.abs(Math.sin(t * 7 + j * 2)) * .04, sad: 0, happy: sold || i >= 1 ? 1 : 0, shock: i === 0 && sold && t < HIT[j] + .5 ? 1 : 0, look: .55 }); f.pad.visible = false;
      if (TAGS[j].st !== (sold ? 1 : 0)) drawTag(j, sold); const tg = TAGS[j]; tg.g.visible = i <= 1 || i === 4; tg.g.rotation.z = Math.sin(t * 1.6 + j) * .05 + (sold && t < HIT[j] + .6 ? Math.sin((t - HIT[j]) * 25) * .12 * (1 - (t - HIT[j]) / .6) : 0); });
    // coins fly from friends to me (line 3)
    COINS.forEach((c, j) => { const t0 = T.m50 + j * .22; const u = clamp((t - t0) / .6); c.visible = i === 3 && t > t0 - .3 && u < 1; if (!c.visible) return; FR[j].head.getWorldPosition(wp); const top = wp.clone().add(V(0, .35, .1));
      c.position.copy(t < t0 ? top : ARC(top, meChest, eo(u), .45)); c.scale.setScalar(back(clamp((t - t0 + .3) / .3), 2)); c.quaternion.copy(camM.quaternion); c.rotateX(Math.PI / 2); c.rotateY(t * 4 + j); });
    const pa = i === 2 ? A(t, l.t0 - .1, .45) : 0; bigPh.visible = pa > 0; dim.material.opacity = (i === 2 ? .55 * clamp(pa) : i === 4 ? .5 * A(t, l.t0, .4) * (1 - A(t, T.nes - .1, .4)) : 0); dim.visible = dim.material.opacity > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.tc, T.tt, T.t50, false); bScr.tx.needsUpdate = true; }
    bCoin.material = BMAT; bCoin.visible = false;
    if (i === 5) { const a = A(t, T.rev - .4, .45); bCoin.visible = a > 0; if (bCoin.visible) { const fw = V(0, 0, -1).applyQuaternion(camM.quaternion); bCoin.position.copy(camM.position).addScaledVector(fw, 1.6); bCoin.position.y += Math.sin(t * 2) * .02;
      bCoin.scale.setScalar(.8 * back(clamp(a), 1.8)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.rev - .4, 1.2)) + Math.sin(t * 1.5) * .25); } }
    if (i === 4 && t > T.c500 - .1) coinRain(rain, t, T.c500 - .4, A(t, T.c500, .3), W / H); else if (i === 5 && t > T.rev) coinRain(rain, t, T.rev - .1, A(t, T.rev, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) { tag('ASTA DI AMICI', 540, 1600, A(t, .2, .3), RED, 66); HIT.forEach((h, j) => { if (t > h) { const p = TAGS[j].g.position; const [x, y] = project(V(p.x, p.y + .25, p.z), camM, FULL); tag('VENDUTO!', x, y, A(t, h, .2) * (1 - A(t, h + .7, .2)), RED, 40); } }); }
    if (i === 1) { FR.forEach((f, j) => { const t0 = T.rin - .1 + j * .12; if (t < t0) return; f.head.getWorldPosition(wp); const [x, y] = project(wp.clone().add(V(0, .32, 0)), camM, FULL); const u = (t - t0) % 1.2;
        X.save(); X.globalAlpha = 1 - u / 1.2; X.translate(x, y - u * 120); X.fillStyle = '#ff5d8f'; X.strokeStyle = OUT; X.lineWidth = 5; X.beginPath(); X.moveTo(0, 18); X.bezierCurveTo(-40, -10, -22, -42, 0, -20); X.bezierCurveTo(22, -42, 40, -10, 0, 18); X.fill(); X.stroke(); X.restore();
        tag('GRAZIE!', x, y - 150, A(t, t0, .25), GREEN, 40); });
      if (t > T.b - .1) neon('PERCHÉ?', 540, 1600, 110, GOLD, A(t, T.b - .1, .3)); }
    if (i === 2) { neon('PER LORO', 540, 470, 64, GREEN, A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
    if (i === 3) { codeCard(560, 345, .5, 1, t); neon('E PER ME?', 540, 470, 64, '#ffffff', A(t, l.t0, .3)); const n = [0, 1, 2].filter(j => t > T.m50 + j * .22 + .6).length; if (n) tag('A ME: +' + n * 50 + ' €', 540, 1600, A(t, T.m50 + .6, .3), GREEN, 72); }
    if (i === 4) { if (t < T.nes - .1) { for (let k = 0; k < 10; k++) { const a = A(t, T.die - .1 + k * .06, .3); if (a <= 0) continue; const x = 180 + (k % 5) * 180, y = 520 + Math.floor(k / 5) * 210, s = back(clamp(a), 2.2) * .85;
          X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = ['#3fb07a', '#9b7cf0', '#4cc3ff', '#ff6f91', '#ffb534'][k % 5]; X.strokeStyle = OUT; X.lineWidth = 6; X.beginPath(); X.arc(0, 40, 62, Math.PI, 0); X.fill(); X.stroke();
          X.fillStyle = ['#f2c29b', '#8d5b3e', '#f5cfae', '#e8b48c'][k % 4]; X.beginPath(); X.arc(0, -20, 48, 0, TAU); X.fill(); X.stroke(); X.fillStyle = OUT; [-1, 1].forEach(d => { X.beginPath(); X.arc(d * 16, -26, 6, 0, TAU); X.fill(); }); X.lineWidth = 5; X.beginPath(); X.arc(0, -14, 16, .3, Math.PI - .3); X.stroke();
          X.rotate(-.25); X.strokeStyle = '#d8333f'; X.lineWidth = 5; X.strokeRect(-70, 40, 140, 40); X.font = "30px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#d8333f'; X.fillText('VENDUTO', 0, 62); X.restore(); }
        tag('+500 €', 540, 1600, A(t, T.c500, .3), GREEN, 110); if (t > T.c500) confetti(t, T.c500, 40); }
      else tag('RECENSIONI: ★★★★★', 540, 1600, A(t, T.nes, .3), OUT, 60, GOLD); }
    if (i === 5) { if (t > T.rev - .1) { tag('BUDDY', 540, 1330, A(t, T.rev - .1, .3), OUT, 140, GOLD); confetti(t, T.rev, 50); } else if (t < T.rev - .4) neon('?', 540, 960, 220, '#ffffff', A(t, l.t0, .3)); }
    if (i === 6) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  HIT.forEach(h => { at(h, 'snap'); at(h + .03, 'boing'); }); for (let j = 0; j < 3; j++) at(T.rin - .1 + j * .12, 'pop'); at(T.b - .1, 'boing');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); for (let j = 0; j < 3; j++) at(T.m50 + j * .22 + .6, 'coin'); at(T.me, 'ding');
  for (let k = 0; k < 10; k += 2) at(T.die - .1 + k * .06, 'pop'); at(T.c500, 'cash'); at(T.nes, 'ding'); at(T.rev - .4, 'whoosh'); at(T.rev, 'cash'); at(T.rev + .05, 'ding'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); drawLec(); [0, 1, 2].forEach(k => drawTag(k, false)); render(0); window.READY = true; });
});
