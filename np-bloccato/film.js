// "Ho offerto cinquanta euro a dieci amici. Tre mi hanno bloccato." — three.js: ten floating chat heads pop out of my phone (50 €?), three turn grey,
// get BLOCCATO and drop to the floor; "TRUFFA?!"; the other seven get +50 €; generic sign-up; a coin flies from each of the seven to me (+350 €);
// the three blocked heads fly back in colour: SBLOCCATO; only then "Il conto? Si chiama Buddy."; code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, drawWins, room, PZ, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, project, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const EMAT = [GOLD_M, eFaceM, eFaceM], BMAT = [GOLD_M, FACE_B, FACE_B];

room(0, { wall: '#2f6f8a', stripe: 'rgba(255,255,255,.06)', rug: '#e8b04a', sofa: '#e8384f', sofa2: '#f0566a', led: '#7dff8a', ledI: 2, lampC: '#ffb860', lampI: 6, key: '#ffe9cc', keyI: 2.1, fill: '#ffb08a', sky: '#ffe2c8' });
const ME = person(0, { skin: '#f2c29b', top: '#ffb534', top2: '#dc922a', pants: '#2d3550', hair: '#2a1a12' }); ME.pad.children.forEach(c => c.visible = false);
const ph = new THREE.Group(); ME.pad.add(ph); mesh(new RoundedBoxGeometry(.1, .014, .19, 3, .008), M('#1d1a26', { roughness: .3, metalness: .3 }), V(0, 0, 0), ph);
mesh(new THREE.PlaneGeometry(.088, .175), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#7fb8ff', emissiveIntensity: .9 }), V(0, .0075, 0), ph, false).rotation.x = -Math.PI / 2;
// chat heads
const SK = ['#f2c29b', '#8d5b3e', '#f5cfae', '#e8b48c', '#c68a62'], HC = ['#16110e', '#c2662d', '#5a3a22', '#e0b040', '#2a1a12', '#7a3a8a'], BLOCK = [1, 5, 8];
const HEADS = [...Array(10)].map((_, k) => { const g = new THREE.Group(); scene.add(g); g.visible = false; const sk = M(SK[k % 5], { roughness: .55 }), hm = M(HC[k % 6], { roughness: .7 });
  mesh(new THREE.SphereGeometry(.12, 24, 18), sk, V(0, 0, 0), g); const hair = mesh(new THREE.SphereGeometry(.125, 24, 12, 0, TAU, 0, Math.PI * .5), hm, V(0, .015, -.01), g); hair.rotation.x = -.35;
  [-1, 1].forEach(d => mesh(new THREE.SphereGeometry(.016, 10, 8), M('#1a1420'), V(d * .042, .01, .11), g, false)); const mo = mesh(new THREE.TorusGeometry(.03, .008, 8, 16, Math.PI), M('#6a2630'), V(0, -.04, .11), g, false); mo.rotation.z = Math.PI;
  const bt = canvasTex(240, 84); const badge = new THREE.Mesh(new THREE.PlaneGeometry(.26, .091), new THREE.MeshBasicMaterial({ map: bt.tx, color: '#e6e6e6', transparent: true })); badge.position.set(0, .19, 0); g.add(badge);
  return { k, g, sk, hm, mo, bt, badge, st: '', skin: SK[k % 5], hair: HC[k % 6] }; });
function drawBadge(h, st) { const g = h.bt.g; g.clearRect(0, 0, 240, 84); if (!st) { h.bt.tx.needsUpdate = true; h.st = st; return; } const C = { ask: ['#ffffff', OUT, '50 €?'], blk: ['#e8384f', '#fff', 'BLOCCATO'], ok: ['#22b462', '#fff', '+50 €'], unb: ['#4cc3ff', '#fff', 'SBLOCCATO'] }[st];
  rrect(g, 4, 4, 232, 76, 34, C[0]); g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.roundRect(4, 4, 232, 76, 34); g.stroke(); T2(g, C[2], 120, 46, st === 'blk' || st === 'unb' ? 36 : 46, C[1]); h.bt.tx.needsUpdate = true; h.st = st; }
const SLOT = k => { const a = Math.PI * (.95 - k / 9 * .9); return V(Math.cos(a) * .78, 1.12 + Math.sin(a) * .55, -1.4); };
const COINS = [...Array(10)].map(() => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .018, 32), EMAT); c.visible = false; scene.add(c); return c; });
const rain = rainMesh(camM);
const SHOT = { wide: [V(0, 1.5, 1.25), V(0, 1.4, -2.3), 56], hook: [V(0, 1.45, .55), V(0, 1.4, -2.3), 56], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50] };
const ARC = (a, b, u, h) => a.clone().lerp(b, u).add(V(0, Math.sin(Math.PI * u) * h, 0));

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { off: wt(L[0], /offerto/i), die: wt(L[0], /dieci/i), tre: wt(L[0], /tre/i), blo: wt(L[0], /bloccato/i), tru: wt(L[1], /truffa/i), set: wt(L[1], /sette/i), b: wt(L[1], /guadagnato/i),
    tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i), m50: wt(L[3], /cinquanta/i), me: wt(L[3], /me\./i),
    s7: wt(L[4], /sette/i), c350: wt(L[4], /trecento/i), sbl: wt(L[4], /sbloccato/i), rev: wt(L[5], /buddy/i), cod: wt(L[6], /codice/i) };
  const SHOTS = [[0, 0, 'hook'], [T.die - .2, 1.0, 'wide'], [L[2].t0 - .15, .5, 'ui'], [L[3].t0 - .15, .6, 'wide']];
  function cam(t) { let p = SHOT.hook[0].clone(), q = SHOT.hook[1].clone(), f = SHOT.hook[2]; for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); } setCam(camM, [p, q, f], 1, t); }
  const wp = V(), meChest = V(0, 1.2, -2.0);
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); drawWins(t); setViews([{ cam: camM, ...FULL }]);
    const cheer = i === 3 ? eo(A(t, T.me - .2, .3)) : i >= 4 ? 1 : 0;
    ME.pose(t, { cheer, jump: cheer * Math.abs(Math.sin(t * 7)) * .05, sad: (i === 0 && t > T.blo) || (i === 1 && t < T.set) ? 1 : 0, happy: (i === 1 && t > T.set) || i >= 2 || (i === 0 && t < T.tre) ? 1 : 0, shock: i === 0 && t > T.tre && t < T.blo + .6 ? 1 : 0, look: .55 });
    ME.pad.visible = cheer < .5;
    ph.getWorldPosition(wp);
    HEADS.forEach(h => { const k = h.k, blocked = BLOCK.includes(k), t0 = T.die - .15 + k * .07, a = A(t, t0, .45); const tb = T.tre + BLOCK.indexOf(k) * .18, tu = T.sbl - .1 + BLOCK.indexOf(k) * .15;
      h.g.visible = a > 0 && i <= 4 && i !== 2; if (!h.g.visible) return; let p = wp.clone().lerp(SLOT(k), eo(clamp(a))); p.y += Math.sin(t * 2 + k) * .02 + Math.sin(Math.PI * clamp(a)) * .1;
      let grey = false, st = 'ask';
      if (blocked && t > tb && !(i === 4 && t > tu)) { const u = clamp((t - tb) / .6); grey = t > tb; st = 'blk'; const floor = V(Math.sign(SLOT(k).x) * Math.max(.5, Math.abs(SLOT(k).x) * .85), .72, -1.85); if (t > tb + .5) p = SLOT(k).clone().lerp(floor, eo(clamp((t - tb - .5) / .5))); h.g.rotation.z = clamp((t - tb - .5) / .5) * 1.4 * (k % 2 ? 1 : -1); }
      else h.g.rotation.z = 0;
      if (blocked && i === 4 && t > tu) { const u = eo(clamp((t - tu) / .5)); p = V(Math.sign(SLOT(k).x) * Math.max(.5, Math.abs(SLOT(k).x) * .85), .72, -1.85).lerp(SLOT(k), u); st = 'unb'; }
      if (!blocked && ((i === 1 && t > T.b - .1 + k * .05) || i >= 3)) st = 'ok';
      h.sk.color.set(grey ? '#9a9a9a' : h.skin); h.hm.color.set(grey ? '#6a6a6a' : h.hair); h.mo.rotation.z = grey ? 0 : Math.PI; h.mo.position.y = grey ? -.06 : -.04;
      h.g.position.copy(p); h.g.scale.setScalar(back(clamp(a), 2) * 1.15); h.g.quaternion.multiplyQuaternions(camM.quaternion, new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), h.g.rotation.z));
      if (h.st !== st) drawBadge(h, st); });
    // coins from the seven to me (line 3)
    COINS.forEach((c, k) => { const ok = !BLOCK.includes(k), idx = [0, 2, 3, 4, 6, 7, 9].indexOf(k), t0 = T.m50 + idx * .15, u = clamp((t - t0) / .55); c.visible = ok && i === 3 && t > t0 && u < 1; if (!c.visible) return;
      c.position.copy(ARC(SLOT(k), meChest, eo(u), .3)); c.quaternion.copy(camM.quaternion); c.rotateX(Math.PI / 2); c.rotateY(t * 5 + k); });
    const pa = i === 2 ? A(t, l.t0 - .1, .45) : 0; bigPh.visible = pa > 0; dim.material.opacity = .55 * clamp(pa); dim.visible = pa > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.tc, T.tt, T.t50, false); bScr.tx.needsUpdate = true; }
    bCoin.material = BMAT; bCoin.visible = false;
    if (i === 5) { const a = A(t, T.rev - .4, .45); bCoin.visible = a > 0; if (bCoin.visible) { const fw = V(0, 0, -1).applyQuaternion(camM.quaternion); bCoin.position.copy(camM.position).addScaledVector(fw, 1.6); bCoin.position.y += Math.sin(t * 2) * .02;
      bCoin.scale.setScalar(.8 * back(clamp(a), 1.8)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.rev - .4, 1.2)) + Math.sin(t * 1.5) * .25); } }
    if (i === 4 && t > T.c350 - .1) coinRain(rain, t, T.c350 - .4, A(t, T.c350, .3), W / H); else if (i === 5 && t > T.rev) coinRain(rain, t, T.rev - .1, A(t, T.rev, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) { tag('OFFRO 50 € A 10 AMICI', 540, 1600, A(t, T.off - .1, .3), OUT, 56, GOLD); if (t > T.blo) tag('3 MI HANNO BLOCCATO', 540, 1730, A(t, T.blo, .3), RED, 56); }
    if (i === 1) { if (t < T.set - .1) { const s = back(A(t, T.tru - .15, .3), 2); if (s > 0) { X.save(); X.translate(540, 1560); X.scale(s, s); X.rotate(-.08); X.fillStyle = '#ffd23a'; X.strokeStyle = OUT; X.lineWidth = 8; X.beginPath(); X.moveTo(0, -120); X.lineTo(130, 100); X.lineTo(-130, 100); X.closePath(); X.fill(); X.stroke(); X.font = "130px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = OUT; X.fillText('!', 0, 30); X.restore(); tag('TRUFFA?!', 540, 1740, A(t, T.tru, .3), RED, 66); } }
      else tag('GLI ALTRI 7: +50 € A TESTA', 540, 1620, A(t, T.b - .1, .3), GREEN, 52); }
    if (i === 2) { neon('PER LORO', 540, 470, 64, GREEN, A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
    if (i === 3) { codeCard(560, 345, .5, 1, t); neon('E PER ME?', 540, 470, 64, '#ffffff', A(t, l.t0, .3)); const n = [...Array(7)].filter((_, j) => t > T.m50 + j * .15 + .55).length; if (n) tag('A ME: +' + n * 50 + ' €', 540, 1640, A(t, T.m50 + .55, .3), GREEN, 76); }
    if (i === 4) { if (t < T.sbl - .2) { tag('7 × 50 € = 350 €', 540, 1620, A(t, T.s7, .3), GREEN, 72); if (t > T.c350) confetti(t, T.c350, 40); } else { tag('SBLOCCATO DA 3 AMICI', 540, 1620, A(t, T.sbl, .3), '#2f9fd8', 56); confetti(t, T.sbl, 30); } }
    if (i === 5) { if (t > T.rev - .1) { tag('BUDDY', 540, 1330, A(t, T.rev - .1, .3), OUT, 140, GOLD); confetti(t, T.rev, 50); } else if (t < T.rev - .4) neon('?', 540, 960, 220, '#ffffff', A(t, l.t0, .3)); }
    if (i === 6) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  for (let k = 0; k < 10; k += 2) at(T.die - .15 + k * .07, 'pop'); BLOCK.forEach((k, j) => { at(T.tre + j * .18, 'snap'); at(T.tre + j * .18 + .5, 'boing'); }); at(T.tru - .15, 'boing'); at(T.b - .1, 'cash');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); for (let j = 0; j < 7; j++) at(T.m50 + j * .15 + .55, 'coin'); at(T.me, 'ding');
  at(T.s7, 'pop'); at(T.c350, 'cash'); for (let j = 0; j < 3; j++) at(T.sbl - .1 + j * .15, 'pop'); at(T.sbl + .3, 'ding'); at(T.rev - .4, 'whoosh'); at(T.rev, 'cash'); at(T.rev + .05, 'ding'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); render(0); window.READY = true; });
});
