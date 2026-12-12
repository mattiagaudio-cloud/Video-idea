// "Il mio calendario dell'avvento quest'anno paga." — three.js: a big 24-door advent calendar above the sofa; door 1 opens and a coin pops out; "niente cioccolatini":
// behind each door there is a friend (little head + 50 €); generic sign-up on the phone; doors 3–12 open in a wave, a coin from each to me; 12 × 50 = 600 €,
// doors 13–24 glow ("mancano 12 giorni"); only then "Il conto? Si chiama Buddy."; code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, drawWins, room, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const EMAT = [GOLD_M, eFaceM, eFaceM], BMAT = [GOLD_M, FACE_B, FACE_B];

room(0, { wall: '#1f4a3a', stripe: 'rgba(255,255,255,.05)', rug: '#c23a3a', sofa: '#8a2a2a', sofa2: '#a33a3a', led: '#ffd27d', ledI: 2.2, lampC: '#ffb860', lampI: 6, key: '#fff0d8', keyI: 2.0, fill: '#ffc08a', sky: '#fff0d8' });
const ME = person(0, { skin: '#f2c29b', top: '#22b462', top2: '#178a4a', pants: '#2d3550', hair: '#2a1a12' }); ME.pad.children.forEach(c => c.visible = false);
const ph = new THREE.Group(); ME.pad.add(ph); mesh(new RoundedBoxGeometry(.1, .014, .19, 3, .008), M('#1d1a26', { roughness: .3, metalness: .3 }), V(0, 0, 0), ph);
mesh(new THREE.PlaneGeometry(.088, .175), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#7fb8ff', emissiveIntensity: .9 }), V(0, .0075, 0), ph, false).rotation.x = -Math.PI / 2;
// advent calendar
const CY = 1.94, CZ = -2.9, CW = .215, COLS = 6, ROWS = 4, X0 = -(COLS - 1) * CW / 2, Y0 = CY + (ROWS - 1) * CW / 2;
mesh(new RoundedBoxGeometry(COLS * CW + .12, ROWS * CW + .26, .06, 3, .02), M('#6a3a22', { roughness: .7 }), V(0, CY + .06, CZ - .03));
const ttl = canvasTex(512, 64); mesh(new THREE.PlaneGeometry(COLS * CW, .12), new THREE.MeshBasicMaterial({ map: ttl.tx, color: '#e8e8e8', transparent: true }), V(0, CY + ROWS * CW / 2 + .07, CZ + .005), scene, false);
const DC = ['#c23a3a', '#2f8a5a', '#d9a020', '#2f6fb8'], SK = ['#f2c29b', '#8d5b3e', '#f5cfae', '#e8b48c', '#c68a62'], HC = ['#16110e', '#c2662d', '#5a3a22', '#e0b040', '#2a1a12', '#7a3a8a'];
const DOORS = [...Array(24)].map((_, k) => { const n = k + 1, c = k % COLS, r = Math.floor(k / COLS), cx = X0 + c * CW, cy = Y0 - r * CW;
  mesh(new THREE.BoxGeometry(CW * .92, CW * .92, .02), M('#2a1a12'), V(cx, cy, CZ + .005), scene, false);
  const tx = canvasTex(128, 128); rrect(tx.g, 0, 0, 128, 128, 14, DC[(k * 7) % 4]); tx.g.strokeStyle = 'rgba(255,255,255,.6)'; tx.g.lineWidth = 6; tx.g.strokeRect(10, 10, 108, 108);
  const piv = new THREE.Group(); piv.position.set(cx - CW * .46, cy, CZ + .03); scene.add(piv); const d = mesh(new THREE.BoxGeometry(CW * .92, CW * .92, .015), [M('#e8e0d0'), M('#e8e0d0'), M('#e8e0d0'), M('#e8e0d0'), M('#ffffff', { map: tx.tx, roughness: .6 }), M('#e8e0d0')], V(CW * .46, 0, 0), piv);
  let head = null; if (n <= 12 && n > 1) { head = new THREE.Group(); head.position.set(cx, cy - .01, CZ + .03); scene.add(head); const sk = M(SK[k % 5], { roughness: .55 }); mesh(new THREE.SphereGeometry(.062, 18, 14), sk, V(0, 0, 0), head);
    const hr = mesh(new THREE.SphereGeometry(.065, 18, 10, 0, TAU, 0, Math.PI * .5), M(HC[k % 6], { roughness: .7 }), V(0, .008, -.005), head); hr.rotation.x = -.35;
    [-1, 1].forEach(dd => mesh(new THREE.SphereGeometry(.009, 8, 6), M('#1a1420'), V(dd * .022, .006, .057), head, false)); const mo = mesh(new THREE.TorusGeometry(.016, .004, 6, 12, Math.PI), M('#6a2630'), V(0, -.02, .057), head, false); mo.rotation.z = Math.PI; head.visible = false; }
  return { n, tx, piv, cx, cy, head }; });
function drawStatic() { DOORS.forEach(d => { T2(d.tx.g, String(d.n), 64, 70, 64, '#fff'); d.tx.tx.needsUpdate = true; }); const g = ttl.g; g.clearRect(0, 0, 512, 64); T2(g, 'CALENDARIO DELL\'AVVENTO', 256, 36, 40, '#ffd27d'); ttl.tx.needsUpdate = true; }
const glowM = new THREE.MeshBasicMaterial({ color: '#ffd27d', transparent: true, opacity: 0, depthWrite: false }); const GLOW = DOORS.slice(12).map(d => { const m = mesh(new THREE.PlaneGeometry(CW * .98, CW * .98), glowM, V(d.cx, d.cy, CZ + .045), scene, false); return m; });
const COINS = [...Array(12)].map(() => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .018, 32), EMAT); c.visible = false; scene.add(c); return c; });
const rain = rainMesh(camM);
const SHOT = { hook: [V(0, 1.95, -.2), V(0, 1.9, -2.9), 52], wide: [V(0, 1.72, .95), V(0, 1.58, -2.5), 56], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50] };
const ARC = (a, b, u, h) => a.clone().lerp(b, u).add(V(0, Math.sin(Math.PI * u) * h, 0));

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { cal: wt(L[0], /calendario/i), pag: wt(L[0], /paga/i), cio: wt(L[1], /cioccolatini/i), cas: wt(L[1], /casella/i), ami: wt(L[1], /amico/i), c50: wt(L[1], /cinquanta/i), b: wt(L[1], /come/i),
    tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i), mio: wt(L[3], /codice/i), lui: wt(L[3], /lui/i), me: wt(L[3], /me\./i),
    dod: wt(L[4], /dodici/i), c600: wt(L[4], /seicento/i), man: wt(L[4], /mancano/i), gio: wt(L[4], /giorni/i), rev: wt(L[5], /buddy/i), cod: wt(L[6], /codice/i) };
  // door k opens at OPEN[k]
  const OPEN = DOORS.map((d, k) => k === 0 ? T.pag - .2 : k === 1 ? T.ami - .1 : k < 12 ? T.mio + (k - 2) * ((T.me - T.mio + .3) / 10) : 1e9);
  const SHOTS = [[0, 0, 'hook'], [T.b - .4, 1.0, 'wide'], [L[2].t0 - .15, .5, 'ui'], [L[3].t0 - .15, .6, 'wide']];
  function cam(t) { let p = SHOT.hook[0].clone(), q = SHOT.hook[1].clone(), f = SHOT.hook[2]; for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); } setCam(camM, [p, q, f], 1, t); }
  const meChest = V(0, 1.2, -2.0);
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); drawWins(t); setViews([{ cam: camM, ...FULL }]);
    DOORS.forEach((d, k) => { const u = eo(clamp((t - OPEN[k]) / .45)); d.piv.rotation.y = -1.9 * u + (u > 0 && u < 1 ? 0 : 0); if (d.head) { d.head.visible = u > .2; d.head.position.z = CZ + .03 + Math.sin(Math.PI * clamp((t - OPEN[k]) / .6)) * .05; d.head.rotation.z = Math.sin(t * 3 + k) * .1; } });
    glowM.opacity = i === 4 && t > T.man - .1 ? (.25 + .2 * Math.sin(t * 6)) * clamp((t - T.man + .1) / .3) : 0;
    const cheer = (i === 4 && t > T.c600 - .1) || i === 5 ? 1 : i === 3 ? eo(A(t, T.me - .2, .3)) : 0;
    ME.pose(t, { cheer, jump: cheer * Math.abs(Math.sin(t * 7)) * .05, happy: 1, shock: i === 1 && t > T.ami && t < T.b ? 1 : 0, look: i <= 1 || (i === 3 && t < T.me) ? 1 : .55 }); ME.pad.visible = cheer < .5;
    // coins: door 1 pops a coin at the camera (hook); doors 3–12 send coins to me
    COINS.forEach((c, k) => { let vis = false, p;
      if (k === 0) { const u = clamp((t - T.pag) / .7); vis = i === 0 && t > T.pag; if (vis) p = V(DOORS[0].cx, DOORS[0].cy, CZ + .05).lerp(V(0, 1.85, -1.1), eo(u)); }
      else if (k >= 2) { const t0 = OPEN[k] + .3, u = clamp((t - t0) / .6); vis = i === 3 && t > t0 && u < 1; if (vis) p = ARC(V(DOORS[k].cx, DOORS[k].cy, CZ + .1), meChest, eo(u), .2); }
      c.visible = vis; if (!vis) return; c.position.copy(p); c.quaternion.copy(camM.quaternion); c.rotateX(Math.PI / 2); c.rotateY(t * 5 + k); c.scale.setScalar(k === 0 ? .9 : .8); });
    const pa = i === 2 ? A(t, l.t0 - .1, .45) : 0; bigPh.visible = pa > 0; dim.material.opacity = .55 * clamp(pa); dim.visible = pa > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.tc, T.tt, T.t50, false); bScr.tx.needsUpdate = true; }
    bCoin.material = BMAT; bCoin.visible = false;
    if (i === 5) { const a = A(t, T.rev - .4, .45); bCoin.visible = a > 0; if (bCoin.visible) { const fw = V(0, 0, -1).applyQuaternion(camM.quaternion); bCoin.position.copy(camM.position).addScaledVector(fw, 1.6); bCoin.position.y += Math.sin(t * 2) * .02;
      bCoin.scale.setScalar(.8 * back(clamp(a), 1.8)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.rev - .4, 1.2)) + Math.sin(t * 1.5) * .25); } }
    if (i === 4 && t > T.c600 - .1) coinRain(rain, t, T.c600 - .4, A(t, T.c600, .3), W / H); else if (i === 5 && t > T.rev) coinRain(rain, t, T.rev - .1, A(t, T.rev, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    snow(t);
    if (i === 0) { tag('CALENDARIO CHE PAGA', 540, 1640, A(t, T.cal - .1, .3), RED, 64); }
    if (i === 1) { if (t < T.cas - .1) { tag('NIENTE CIOCCOLATINI', 540, 1640, A(t, T.cio - .1, .3), '#6a3a22', 60); } else if (t < T.b - .1) tag('1 CASELLA = 1 AMICO = 50 €', 540, 1640, A(t, T.cas - .1, .3), GREEN, 54); else neon('COME?', 540, 1560, 130, '#ffffff', A(t, T.b - .1, .3)); }
    if (i === 2) { neon('MI ISCRIVO', 540, 470, 64, GREEN, A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
    if (i === 3) { codeCard(560, 345, .5, 1, t); const n = DOORS.slice(2, 12).filter((d, j) => t > OPEN[j + 2] + .9).length; tag('+50 € A LORO', 540, 1560, A(t, T.lui - .1, .3), GREEN, 60); if (n) tag('A ME: +' + (n + 2) * 50 + ' €', 540, 1680, A(t, OPEN[2] + .9, .3), GOLD, 66, OUT); }
    if (i === 4) { tag('12 × 50 € = 600 €', 540, 1600, A(t, T.dod - .1, .3), GREEN, 72); if (t > T.c600) confetti(t, T.c600, 40); if (t > T.man - .1) tag('MANCANO ANCORA 12 CASELLE', 540, 1730, A(t, T.man - .1, .3), OUT, 52, GOLD); }
    if (i === 5) { if (t > T.rev - .1) { tag('BUDDY', 540, 1330, A(t, T.rev - .1, .3), OUT, 140, GOLD); confetti(t, T.rev, 50); } else if (t < T.rev - .4) neon('?', 540, 960, 220, '#ffffff', A(t, l.t0, .3)); }
    if (i === 6) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  function snow(t) { X.fillStyle = 'rgba(255,255,255,.75)'; for (let k = 0; k < 40; k++) { const u = (t * (.05 + hash(k) * .05) + hash(k + 7)) % 1, x = (hash(k + 3) * 1080 + Math.sin(t + k) * 30), y = u * 1920; X.beginPath(); X.arc(x, y, 3 + hash(k + 1) * 4, 0, TAU); X.fill(); } }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(OPEN[0], 'snap'); at(T.pag, 'cash'); at(OPEN[1], 'snap'); at(OPEN[1] + .2, 'pop'); at(T.b - .1, 'boing');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); for (let k = 2; k < 12; k += 1) { at(OPEN[k], k % 2 ? 'pop' : 'snap'); if (k % 2) at(OPEN[k] + .9, 'coin'); }
  at(T.c600, 'cash'); at(T.man, 'ding'); at(T.rev - .4, 'whoosh'); at(T.rev, 'cash'); at(T.rev + .05, 'ding'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); drawStatic(); render(0); window.READY = true; });
});
