// "Quest'anno ho regalato cinquanta euro a ogni mio amico. E non ho speso un euro." — three.js: four friends open gift boxes, a 50 € coin pops out of each;
// receipt "Speso: 0,00 €"; Buddy coin; sign-up steps (PER LORO); the coins fly back to me (A ME); 10 friends → 500 / 500, bar up to 5.000 €; code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, drawWins, room, PZ, person, drawCoin, goldM, faceM, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, project, FULL, setViews, draw } from './k3d.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';

room(0, { wall: '#2f5a4a', stripe: 'rgba(255,240,210,.06)', rug: '#d9483b', sofa: '#c98a3a', sofa2: '#dca050', led: '#ffd23a', ledI: 2.2, lampC: '#ffb860', lampI: 6, key: '#ffe9cc', keyI: 2.1, fill: '#ffb08a', sky: '#ffe2c8' });
const ME = person(0, { skin: '#f2c29b', top: '#e8384f', top2: '#c22a40', pants: '#2d3550', hair: '#2a1a12' });
const FR = [
  person(-.82, { skin: '#8d5b3e', top: '#3fb07a', top2: '#2f8f60', pants: '#2d3550', hair: '#16110e' }),
  person(.82, { skin: '#f5cfae', top: '#9b7cf0', top2: '#7c5fd4', pants: '#3a3a4a', hair: '#c2662d', long: true }),
  person(-1, { skin: '#e8b48c', top: '#4cc3ff', top2: '#2f9fd8', pants: '#34466e', hair: '#5a3a22' }),
  person(1, { skin: '#f2c29b', top: '#ff6f91', top2: '#d9567a', pants: '#2d3550', hair: '#e0b040', long: true })];
FR[2].g.position.set(-1.0, 0, PZ + .85); FR[2].g.rotation.y = .5; FR[3].g.position.set(1.0, 0, PZ + .85); FR[3].g.rotation.y = -.5;
[-1, 1].forEach(x => mesh(new THREE.CylinderGeometry(.3, .32, .5, 32), M('#ffd23a', { roughness: .9 }), V(x, .25, PZ + .85)));
// a gift box on each friend's lap: body + lid that pops, and a 50 € coin that rises out of it
const GC = [['#ff5d8f', '#ffd23a'], ['#4cc3ff', '#ffffff'], ['#ffc23a', '#e8384f'], ['#7dff8a', '#9b7cf0']];
const coinGeo = new THREE.CylinderGeometry(.13, .13, .025, 40);
const BOX = FR.map((f, j) => { const [c, rib] = GC[j], bm = M(c, { roughness: .5 }), rm = M(rib, { roughness: .35, metalness: .3 });
  const g = new THREE.Group(); g.position.set(0, .66, .34); f.g.add(g);
  mesh(new RoundedBoxGeometry(.26, .2, .22, 3, .02), bm, V(0, .1, 0), g); mesh(new THREE.BoxGeometry(.05, .205, .225), rm, V(0, .1, 0), g);
  const lid = new THREE.Group(); lid.position.set(0, .2, 0); g.add(lid); mesh(new RoundedBoxGeometry(.28, .05, .24, 3, .02), bm, V(0, .025, 0), lid); mesh(new THREE.BoxGeometry(.05, .055, .245), rm, V(0, .025, 0), lid);
  [-1, 1].forEach(d => { const bw = mesh(new THREE.TorusGeometry(.04, .014, 8, 16), rm, V(d * .036, .07, 0), lid); bw.rotation.y = Math.PI / 2; bw.scale.set(1, 1, .6); bw.rotation.z = d * .5; });
  const coin = new THREE.Mesh(coinGeo, [goldM, faceM, faceM]); scene.add(coin); coin.visible = false; return { g, lid, coin }; });
const rain = rainMesh(camM);
const SHOT = { group: [V(0, 1.5, 2.7), V(0, 1.0, -2.3), 56], me: [V(.05, 1.45, .6), V(0, 1.2, -2.3), 46], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50] };
const ARC = (a, b, u, h) => a.clone().lerp(b, u).add(V(0, Math.sin(Math.PI * u) * h, 0));

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { reg: wt(L[0], /regalato/i), c50: wt(L[0], /cinquanta/i), og: wt(L[0], /ogni/i), sp: wt(L[1], /speso/i), eu: wt(L[1], /euro/i), rg: wt(L[1], /regalo/i), b: wt(L[1], /buddy/i),
    tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i), lo: wt(L[2], /loro/i), ogn: wt(L[3], /ognuno/i), m50: wt(L[3], /cinquanta/i), me: wt(L[3], /me/i),
    die: wt(L[4], /dieci/i), c500: wt(L[4], /cinquecento/i), c500b: wt(L[4], /cinquecento/i, 1), arr: wt(L[4], /arriva/i), c5k: wt(L[4], /cinquemila/i), cod: wt(L[5], /codice/i) };
  const SHOTS = [[0, 0, 'group'], [L[1].t0 - .2, .6, 'me'], [L[2].t0 - .15, .5, 'ui'], [L[3].t0 - .15, .6, 'group']];
  function cam(t) { let p = SHOT.group[0].clone(), q = SHOT.group[1].clone(), f = SHOT.group[2]; for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); }
    if (t < L[1].t0) { const z = eo(clamp(t / 3)); p.z -= z * .2; } setCam(camM, [p, q, f], 1, t); }
  const meChest = V(0, 1.35, PZ + .25), wp = V();
  // coin positions: rise from box (line 0), sit above box, fly to me (line 3)
  function coinPos(j, t) { BOX[j].g.getWorldPosition(wp); const top = wp.clone().add(V(0, .45, .05)), t0 = T.reg + j * .18, tf = T.m50 + j * .22;
    if (t < t0) return null; if (t < tf) { const u = eo(clamp((t - t0) / .45)); return wp.clone().add(V(0, .2, 0)).lerp(top, u).add(V(0, Math.sin(t * 2.4 + j) * .025, 0)); }
    const u = clamp((t - tf) / .55); if (u >= 1) return null; return ARC(top, meChest, eo(u), .5); }
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); drawWins(t); setViews([{ cam: camM, ...FULL }]);
    const cheer = i === 1 ? eo(A(t, T.b - .1, .35)) : i >= 4 ? 1 : 0;
    ME.pose(t, { cheer, jump: cheer * Math.abs(Math.sin(t * 7)) * .05, sad: 0, happy: 1, shock: i === 3 && t > T.me - .1 && t < T.me + .6 ? 1 : 0, look: Math.max(cheer, .4), turn: i === 0 ? Math.sin(t * 1.4) * .35 : 0 });
    ME.pad.visible = false;
    FR.forEach((f, j) => { const opened = t > T.reg + j * .18; f.pose(t, { cheer: i >= 4 ? 1 : 0, jump: (i >= 4 || (i === 0 && opened)) ? Math.abs(Math.sin(t * 7 + j * 2)) * .04 : 0, sad: 0, happy: 1, shock: i === 0 && opened && t < T.reg + j * .18 + .5 ? 1 : 0, look: .6 }); f.pad.visible = false;
      const b = BOX[j], u = A(t, T.reg + j * .18, .4); b.g.visible = i < 4; b.lid.position.set(u * .12 * (j % 2 ? 1 : -1), .2 + Math.sin(Math.PI * clamp(u)) * .25 + clamp(u) * .02, 0); b.lid.rotation.z = clamp(u) * (j % 2 ? -1.2 : 1.2);
      const p = coinPos(j, t); b.coin.visible = !!p && i < 4; if (p) { b.coin.position.copy(p); b.coin.rotation.set(Math.PI / 2, 0, 0); b.coin.rotateZ(t * 3 + j); b.coin.scale.setScalar(back(A(t, T.reg + j * .18, .4), 2)); } });
    // big phone: sign-up steps (line 2)
    const pa = i === 2 ? A(t, l.t0 - .1, .45) : 0;
    bigPh.visible = pa > 0; dim.material.opacity = (i === 2 ? .55 : i === 4 ? .6 * A(t, l.t0, .4) : 0) * (i === 2 ? clamp(pa) : 1); dim.visible = dim.material.opacity > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.tc, T.tt, T.t50); bScr.tx.needsUpdate = true; }
    // Buddy coin
    { const a = A(t, T.b - .35, .4); bCoin.visible = i === 1 && a > 0; if (bCoin.visible) { bCoin.position.set(0, 1.72 + Math.sin(t * 2) * .03, -1.6); bCoin.scale.setScalar(back(clamp(a), 2.2) * .75); bCoin.rotation.set(Math.PI / 2, 0, 0); bCoin.rotateZ(TAU * 2 * eo(A(t, T.b - .35, 1.2)) + Math.sin(t * 1.5) * .25); } }
    if (i === 1 && t > T.b) coinRain(rain, t, T.b - .1, A(t, T.b, .3), W / H); else if (i === 4 && t > T.c5k - .1) coinRain(rain, t, T.c5k - .4, A(t, T.c5k, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) { FR.forEach((f, j) => { const p = coinPos(j, t); if (!p) return; const [x, y] = project(p.clone().add(V(0, j < 2 ? .5 : .22, 0)), camM, FULL); tag('+50 €', x, y, A(t, T.reg + j * .18 + .15, .3), GREEN, 46); });
      tag('50 € A TESTA', 540, 1600, A(t, T.og - .1, .3), OUT, 66, GOLD); if (t > T.reg) confetti(t, T.reg, 30); }
    if (i === 1) { if (t < T.b - .25) { const s = back(A(t, T.sp - .1, .35), 1.8); if (s > 0) { X.save(); X.translate(540, 1560); X.scale(s, s); X.fillStyle = '#fffaf0'; X.strokeStyle = OUT; X.lineWidth = 7; X.beginPath(); X.roundRect(-300, -95, 600, 190, 24); X.fill(); X.stroke();
        X.font = "46px 'Lilita One'"; X.textBaseline = 'middle'; X.textAlign = 'left'; X.fillStyle = OUT; X.fillText('Regali × 4', -260, -40); X.fillText('Speso', -260, 40); X.textAlign = 'right'; X.fillStyle = GREEN; X.fillText('200 €', 260, -40); X.font = "62px 'Lilita One'"; X.fillText('0,00 €', 260, 40);
        X.restore(); } }
      if (t > T.b - .1) { tag('BUDDY', ...project(V(0, 1.55, -1.6), camM, FULL), A(t, T.b - .1, .3), OUT, 66, GOLD); confetti(t, T.b, 40); codeCard(560, 345, .5, A(t, T.b, .3), t); } }
    if (i === 2) { neon('PER LORO', 540, 470, 64, GREEN, A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
    if (i === 3) { codeCard(560, 345, .5, 1, t); neon('E PER ME?', 540, 470, 64, '#ffffff', A(t, l.t0, .3));
      const n = [0, 1, 2, 3].filter(j => t > T.m50 + j * .22 + .5).length; if (n) tag('A ME: +' + n * 50 + ' €', 540, 1580, A(t, T.m50 + .5, .3), GREEN, 72); }
    if (i === 4) { // 10 friends grid → 500 / 500 → bar to 5.000
      for (let k = 0; k < 10; k++) { const a = A(t, T.die - .1 + k * .06, .3); if (a <= 0) continue; const x = 180 + (k % 5) * 180, y = 470 + Math.floor(k / 5) * 190, s = back(clamp(a), 2.2);
        X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = ['#3fb07a', '#9b7cf0', '#4cc3ff', '#ff6f91', '#ffb534'][k % 5]; X.strokeStyle = OUT; X.lineWidth = 6; X.beginPath(); X.arc(0, 40, 62, Math.PI, 0); X.fill(); X.stroke();
        X.fillStyle = ['#f2c29b', '#8d5b3e', '#f5cfae', '#e8b48c'][k % 4]; X.beginPath(); X.arc(0, -20, 48, 0, TAU); X.fill(); X.stroke(); X.fillStyle = OUT; [-1, 1].forEach(d => { X.beginPath(); X.arc(d * 16, -26, 6, 0, TAU); X.fill(); }); X.lineWidth = 5; X.beginPath(); X.arc(0, -14, 16, .3, Math.PI - .3); X.stroke(); X.restore(); }
      const card = (x, lab, v, t0, col) => { const s = back(A(t, t0 - .1, .35), 1.8); if (s <= 0) return; X.save(); X.translate(x, 960); X.scale(s, s); X.fillStyle = '#fffaf0'; X.strokeStyle = OUT; X.lineWidth = 7; X.beginPath(); X.roundRect(-210, -110, 420, 220, 26); X.fill(); X.stroke();
        X.font = "46px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#8a7f9c'; X.fillText(lab, 0, -50); X.fillStyle = col; X.font = "96px 'Lilita One'"; X.fillText(Math.round(v * eo(A(t, t0, .5))) + ' €', 0, 35); X.restore(); };
      card(300, 'A LORO', 500, T.c500, GREEN); card(780, 'A ME', 500, T.c500b, GREEN);
      const ba = A(t, T.arr - .1, .35); if (ba > 0) { X.save(); X.globalAlpha = clamp(ba); X.fillStyle = '#fffaf0'; X.strokeStyle = OUT; X.lineWidth = 7; X.beginPath(); X.roundRect(120, 1180, 840, 90, 45); X.fill(); X.stroke();
        const f = lerp(.1, 1, eo(A(t, T.c5k - .3, .9))); X.fillStyle = GOLD; X.beginPath(); X.roundRect(130, 1190, 820 * f, 70, 35); X.fill(); X.font = "44px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = OUT; X.fillText('fino a 100 amici', 540, 1227); X.restore(); }
      tag('5.000 €', 540, 1390, A(t, T.c5k, .3), OUT, 96, GOLD); if (t > T.c5k) confetti(t, T.c5k, 40); }
    if (i === 5) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  for (let j = 0; j < 4; j++) { at(T.reg + j * .18, 'pop'); at(T.reg + j * .18 + .15, 'coin'); } at(T.og - .1, 'boing'); at(T.sp - .1, 'pop'); at(T.eu, 'snap'); at(T.b - .35, 'cash'); at(T.b, 'ding');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); for (let j = 0; j < 4; j++) at(T.m50 + j * .22 + .5, 'coin'); at(T.me, 'ding');
  for (let k = 0; k < 10; k += 2) at(T.die - .1 + k * .06, 'pop'); at(T.c500, 'cash'); at(T.c500b, 'cash'); at(T.arr, 'whoosh'); at(T.c5k, 'cash'); at(T.c5k + .1, 'ding'); at(wt(L[5], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); render(0); window.READY = true; });
});
