// "Mancano pochi giorni a Natale, non ho fatto i regali e non ho un euro. Ma ho trovato Buddy." — three.js: an empty floor under the lit tree,
// my wallet opens and a moth flies out (0,00 €); the Buddy coin pops out of the wallet; sign-up (+50 €); four friends (+50 € each); 250 €; gifts pile under the tree; code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, drawWins, room, PZ, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, project, FULL, setViews, draw } from './k3d.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';

room(0, { wall: '#3a3f7a', stripe: 'rgba(255,240,210,.06)', rug: '#c23a48', sofa: '#e0a43a', sofa2: '#ecb556', led: '#7dff8a', ledI: 2, lampC: '#ffb860', lampI: 6, key: '#ffe9cc', keyI: 2.1, fill: '#ffb08a', sky: '#ffe2c8' });
const ME = person(0, { skin: '#f2c29b', top: '#3fb07a', top2: '#2f8f60', pants: '#2d3550', hair: '#2a1a12' });
const FR = [
  person(-.82, { skin: '#8d5b3e', top: '#ff6f91', top2: '#d9567a', pants: '#2d3550', hair: '#16110e' }),
  person(.82, { skin: '#f5cfae', top: '#9b7cf0', top2: '#7c5fd4', pants: '#3a3a4a', hair: '#c2662d', long: true }),
  person(-1, { skin: '#e8b48c', top: '#4cc3ff', top2: '#2f9fd8', pants: '#34466e', hair: '#5a3a22' }),
  person(1, { skin: '#f2c29b', top: '#ffb534', top2: '#dc922a', pants: '#2d3550', hair: '#e0b040', long: true })];
FR[2].g.position.set(-1.0, 0, PZ + .85); FR[2].g.rotation.y = .5; FR[3].g.position.set(.95, 0, PZ + .85); FR[3].g.rotation.y = -.5;
const POUF = [-1, .95].map(x => mesh(new THREE.CylinderGeometry(.3, .32, .5, 32), M('#ffd23a', { roughness: .9 }), V(x, .25, PZ + .85)));
FR.forEach(f => f.g.visible = false); POUF.forEach(p => p.visible = false);

// ---------- tree (lit, nothing underneath) ----------
const TX = 1.95, TZ = -2.2, tree = new THREE.Group(); tree.position.set(TX, 0, TZ); tree.scale.setScalar(.95); scene.add(tree);
mesh(new THREE.CylinderGeometry(.24, .2, .26, 20), M('#b8483a'), V(0, .13, 0), tree); mesh(new THREE.CylinderGeometry(.06, .07, .3, 10), M('#6b3f24'), V(0, .38, 0), tree);
const treeM = M('#2f8a52', { roughness: .8, flatShading: true });
[[.8, .8, .82], [.64, .7, 1.22], [.48, .6, 1.6], [.32, .5, 1.94]].forEach(([r, h, y]) => mesh(new THREE.ConeGeometry(r, h, 9), treeM, V(0, y, 0), tree));
const starS = new THREE.Shape(); for (let k = 0; k < 10; k++) { const r = k % 2 ? .06 : .14, a = Math.PI / 2 + k * Math.PI / 5; k ? starS.lineTo(Math.cos(a) * r, Math.sin(a) * r) : starS.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
const starM = M('#ffc23a', { metalness: .6, roughness: .3, emissive: '#ffb000', emissiveIntensity: 2 });
const star = mesh(new THREE.ExtrudeGeometry(starS, { depth: .04, bevelEnabled: true, bevelSize: .01, bevelThickness: .01 }), starM, V(0, 2.3, -.02), tree);
const BULBC = ['#ff3b3b', '#ffd23a', '#4cc3ff', '#7dff8a', '#ff7fd0'], bulbs = [];
for (let k = 0; k < 34; k++) { const u = k / 34, h = .5 + u * 1.55, r = (.8 * (1 - (h - .42) / 1.85)) + .02, a = u * TAU * 4.2 + .4;
  const m = new THREE.MeshStandardMaterial({ color: BULBC[k % 5], emissive: BULBC[k % 5], emissiveIntensity: 2, roughness: .3 }); mesh(new THREE.SphereGeometry(.035, 12, 10), m, V(Math.cos(a) * r, h, Math.sin(a) * r), tree, false); bulbs.push({ m, k }); }
for (let k = 0; k < 10; k++) { const u = hash(k + 40), h = .55 + u * 1.3, r = (.8 * (1 - (h - .42) / 1.85)) + .03, a = hash(k + 70) * TAU; mesh(new THREE.SphereGeometry(.05, 16, 12), M(k % 2 ? '#e8384f' : '#d9d9e8', { metalness: .8, roughness: .2 }), V(Math.cos(a) * r, h, Math.sin(a) * r), tree); }
const treeL = new THREE.PointLight('#ffcf7a', 3, 4, 1.5); treeL.position.set(TX - .4, 1.2, TZ + .6); scene.add(treeL);

// ---------- wallet in my hands (opens: empty) + a moth ----------
ME.pad.children.forEach(c => c.visible = false);
const wal = new THREE.Group(); ME.pad.add(wal); wal.position.set(0, .03, 0);
const lthM = M('#7a4a2a', { roughness: .6 }), inM = M('#c8a27a', { roughness: .8 });
const halves = [-1, 1].map(d => { const h = new THREE.Group(); wal.add(h); mesh(new RoundedBoxGeometry(.11, .014, .15, 2, .005), lthM, V(d * .056, 0, 0), h); mesh(new THREE.PlaneGeometry(.1, .14), inM, V(d * .056, .0075, 0), h, false).rotation.x = -Math.PI / 2; return h; });
const moth = new THREE.Group(); scene.add(moth); moth.visible = false; const mothM = new THREE.MeshStandardMaterial({ color: '#b9ae9a', roughness: .9, side: THREE.DoubleSide });
mesh(new THREE.SphereGeometry(.018, 10, 8), M('#6e6252'), V(0, 0, 0), moth).scale.set(1, 1, 2.2);
const wings = [-1, 1].map(d => { const p = new THREE.Group(); moth.add(p); const w = mesh(new THREE.CircleGeometry(.06, 16), mothM, V(d * .045, 0, 0), p, false); w.rotation.x = -Math.PI / 2; w.scale.set(1, .7, 1); return p; });
// ---------- gifts under the tree (end) ----------
function gift(c, rib, s = 1) { const g = new THREE.Group(); const bm = M(c, { roughness: .5 }), rm = M(rib, { roughness: .35, metalness: .3 });
  mesh(new RoundedBoxGeometry(.32 * s, .26 * s, .32 * s, 3, .02), bm, V(0, .13 * s, 0), g); mesh(new THREE.BoxGeometry(.06 * s, .265 * s, .325 * s), rm, V(0, .13 * s, 0), g); mesh(new THREE.BoxGeometry(.325 * s, .265 * s, .06 * s), rm, V(0, .13 * s, 0), g);
  [-1, 1].forEach(d => { const bw = mesh(new THREE.TorusGeometry(.05 * s, .018 * s, 8, 16), rm, V(d * .045 * s, .29 * s, 0), g); bw.rotation.y = Math.PI / 2; bw.scale.set(1, 1, .6); bw.rotation.z = d * .5; });
  g.visible = false; scene.add(g); return g; }
const GIFTS = [[gift('#ff5d8f', '#ffd23a', 1.2), 1.45, -1.55], [gift('#4cc3ff', '#ffffff', 1), 1.85, -1.35], [gift('#ffc23a', '#e8384f', 1.1), 2.25, -1.6], [gift('#9b7cf0', '#7dff8a', .9), 1.65, -1.05], [gift('#7dff8a', '#ff5d8f', .8), 2.15, -1.1], [gift('#e8384f', '#ffffff', 1), 1.2, -1.15]];
const rain = rainMesh(camM);
const SHOT = { tree: [V(1.15, 1.2, 1.1), V(1.85, .8, -2.1), 50], wal: [V(0, 1.42, -.2), V(0, 1.15, -2.1), 48], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50],
  group: [V(0, 1.5, 2.7), V(0, 1.0, -2.3), 56], end: [V(2.0, 1.3, .9), V(1.85, .8, -1.9), 52] };

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { nat: wt(L[0], /natale/i), reg: wt(L[0], /regali/i), fat: wt(L[0], /fatto/i), non2: wt(L[0], /non/i, 1), eur: wt(L[0], /euro/i), ma: L[1].t0, b: wt(L[1], /buddy/i),
    tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i), am: wt(L[3], /amici/i), c50: wt(L[3], /cinquanta/i),
    qu: wt(L[4], /quattro/i), d250: wt(L[4], /duecento/i), alb: wt(L[4], /albero/i), cod: wt(L[5], /codice/i) };
  const SHOTS = [[0, 0, 'tree'], [T.non2 - .2, .4, 'wal'], [L[2].t0 - .15, .5, 'ui'], [L[3].t0 - .15, .6, 'group'], [T.alb - .35, .6, 'end']];
  function cam(t) { let p = SHOT.tree[0].clone(), q = SHOT.tree[1].clone(), f = SHOT.tree[2]; if (t < T.non2) p.lerp(q, eo(clamp(t / 3)) * .15);
    for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); } setCam(camM, [p, q, f], 1, t); }
  const ww = V();
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); drawWins(t); setViews([{ cam: camM, ...FULL }]);
    bulbs.forEach(o => { o.m.emissiveIntensity = 1.6 + Math.sin(t * 4 + o.k * 1.7) * .7; }); star.rotation.y = Math.sin(t * 1.5) * .3;
    // me: sad until Buddy, then happy
    const sad = t < T.b - .1, cheer = i === 1 ? eo(A(t, T.b, .35)) * (1 - A(t, l.t1 + .1, .3)) : i >= 3 ? 1 : 0;
    ME.pose(t, { cheer, jump: cheer * Math.abs(Math.sin(t * 7)) * .05, sad: sad ? 1 : 0, happy: sad ? 0 : 1, shock: i === 0 && t > T.eur && t < T.eur + .7 ? 1 : 0, look: i === 0 && t < T.non2 ? .2 : Math.max(cheer, .45) });
    ME.pad.visible = cheer < .5 && i <= 1;
    // wallet opens on "non ho un euro"; moth flies out
    const wo = eo(A(t, T.non2 - .1, .35)); halves[1].rotation.z = -(1 - wo) * Math.PI * .97; wal.rotation.y = Math.sin(t * 1.2) * .06;
    { const u = (t - T.eur + .15) / 1.6; moth.visible = u > 0 && u < 1 && i <= 1; if (moth.visible) { wal.getWorldPosition(ww); moth.position.set(ww.x + Math.sin(u * 9) * .12 * u, ww.y + .03 + u * .75, ww.z + Math.cos(u * 7) * .06 * u + u * .15);
      moth.rotation.set(-.3, Math.sin(u * 9) * .8, 0); moth.scale.setScalar(1.8 * clamp(u * 8)); wings.forEach((w, d) => w.rotation.z = (d ? -1 : 1) * Math.sin(t * 38) * .9); } }
    // Buddy coin pops out of the wallet
    { const a = A(t, T.ma + .05, .5); bCoin.visible = i === 1 && a > 0; if (bCoin.visible) { wal.getWorldPosition(ww); const tgt = V(0, 1.24 + Math.sin(t * 2) * .02, -1.5); bCoin.position.copy(ww.clone().lerp(tgt, eo(clamp(a)))); bCoin.position.y += Math.sin(Math.PI * clamp(a)) * .12;
      bCoin.scale.setScalar(lerp(.1, .3, back(clamp(a), 1.8))); bCoin.rotation.set(Math.PI / 2, 0, 0); bCoin.rotateZ(TAU * 2 * eo(A(t, T.ma, 1.2)) + Math.sin(t * 1.5) * .25); } }
    // friends pop in (line 3)
    FR.forEach((f, j) => { const a = A(t, T.am - .15 + j * .2, .4); f.g.visible = i >= 3 && a > 0 && !(j === 3 && t > T.alb - .1); if (j >= 2) POUF[j - 2].visible = f.g.visible; if (!f.g.visible) return; f.g.scale.setScalar(back(clamp(a), 2.2));
      f.pose(t, { cheer: i >= 4 ? 1 : 0, jump: (i >= 4 ? 1 : 0) * Math.abs(Math.sin(t * 7 + j * 2)) * .05, sad: 0, happy: 1, shock: 0, look: .6 }); });
    // big phone (line 2)
    const pa = i === 2 ? A(t, l.t0 - .1, .45) : 0;
    bigPh.visible = pa > 0; dim.material.opacity = .55 * clamp(pa); dim.visible = pa > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.tc, T.tt, T.t50); bScr.tx.needsUpdate = true; }
    // gifts under the tree on "albero pieno"
    GIFTS.forEach(([g, x, z], j) => { const a = A(t, T.alb + j * .12, .35); g.visible = i >= 4 && a > 0; if (!g.visible) return; g.position.set(x, (1 - clamp(a)) * 1.2, z); g.rotation.y = j * .9; g.scale.setScalar(back(clamp(a), 2)); });
    if (i === 1 && t > T.b) coinRain(rain, t, T.b - .1, A(t, T.b, .3), W / H); else if (i === 4 && t > T.d250 - .1) coinRain(rain, t, T.d250 - .4, A(t, T.d250, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) { if (t < T.non2 - .3) { tag('NATALE TRA POCHI GIORNI', 540, 1520, A(t, .15, .3), RED, 60); tag('REGALI: 0', 540, 1660, A(t, T.fat, .3), OUT, 60, '#fff'); }
      else tag('0,00 €', 540, 1600, A(t, T.eur, .3), RED, 90); }
    if (i === 1) { if (t < T.b - .1) tag('0,00 €', 540, 1600, 1 - A(t, T.ma + .2, .25), RED, 90);
      if (t > T.b - .1) { tag('BUDDY', ...project(V(0, .98, -1.5), camM, FULL), A(t, T.b - .1, .3), OUT, 66, GOLD); confetti(t, T.b, 40); codeCard(560, 345, .5, A(t, T.b + .1, .3), t); } }
    if (i === 2) { neon('PASSO 1', 540, 470, 64, '#ffffff', A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
    if (i === 3) { codeCard(560, 345, .5, 1, t); neon('PASSO 2', 540, 470, 64, '#ffffff', A(t, l.t0, .3));
      FR.forEach((f, j) => { if (!f.g.visible) return; const p = f.g.position; const [x, y] = project(V(p.x, j < 2 ? 1.85 : 1.6, p.z), camM, FULL); tag('+50 €', x, y, A(t, T.c50 + j * .2, .3), GREEN, 48); }); }
    if (i === 4) { const s = back(A(t, T.qu - .1, .35), 1.8) * (1 - A(t, T.alb - .35, .3)); if (s > 0) { X.save(); X.translate(540, 600); X.scale(s, s); X.fillStyle = '#fffaf0'; X.strokeStyle = OUT; X.lineWidth = 7; X.beginPath(); X.roundRect(-330, -150, 660, 300, 26); X.fill(); X.stroke();
        X.font = "44px 'Lilita One'"; X.textBaseline = 'middle'; X.textAlign = 'left'; X.fillStyle = OUT; X.fillText('Bonus iscrizione', -290, -90); X.fillText('4 iscritti × 50 €', -290, -20); X.textAlign = 'right'; X.fillStyle = GREEN; X.fillText('+50 €', 290, -90); X.fillText('+200 €', 290, -20);
        X.fillStyle = OUT; X.fillRect(-290, 25, 580, 6); X.textAlign = 'left'; X.font = "52px 'Lilita One'"; X.fillText('Totale', -290, 85); X.textAlign = 'right'; X.fillStyle = GREEN; X.font = "80px 'Lilita One'"; X.fillText('250 €', 290, 85); X.restore(); }
      tag('ALBERO PIENO ✓', 540, 1560, A(t, T.alb + .2, .3), GREEN, 66); if (t > T.d250) confetti(t, T.d250, 40); }
    if (i === 5) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(.15, 'pop'); at(T.reg, 'boing'); at(T.non2 - .1, 'snap'); at(T.eur, 'boing'); at(T.ma + .05, 'pop'); at(T.ma + .3, 'cash'); at(T.b, 'ding');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); for (let j = 0; j < 4; j++) { at(T.am - .15 + j * .2, 'pop'); at(T.c50 + j * .2, 'coin'); }
  at(T.qu - .1, 'pop'); at(T.d250, 'cash'); for (let j = 0; j < 6; j++) at(T.alb + j * .12, 'pop'); at(T.alb + .2, 'ding'); at(wt(L[5], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); render(0); window.READY = true; });
});
