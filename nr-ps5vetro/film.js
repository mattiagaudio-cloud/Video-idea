// "Le PS5 sono così introvabili che la mia l'ho messa sotto vetro." — three.js: my console sits in a museum glass case in the living room (spotlight, velvet rope,
// red alarm lasers, plaque "ESEMPLARE RARO"); preorder ticket + notification "fino a 400 $"; "400 $" tags fly at the case and bounce off; NON IN VENDITA; generic sign-up;
// two friends pop onto the sofa, coins (+50 each); bars: VENDERLA 400 $ vs IO 550 €; only then "Il conto? Si chiama Buddy."; code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, drawWins, room, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { clamp, lerp, eo, back, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const EMAT = [GOLD_M, eFaceM, eFaceM], BMAT = [GOLD_M, FACE_B, FACE_B];

room(0, { wall: '#5a2a4a', stripe: 'rgba(255,255,255,.05)', rug: '#c9a24a', sofa: '#2f6f8a', sofa2: '#3c85a3', led: '#ff4cc3', ledI: 2, lampC: '#ffb860', lampI: 5, key: '#ffe9cc', keyI: 1.7, fill: '#ffb08a', sky: '#ffe2c8' });
const ME = person(-.45, { skin: '#f2c29b', top: '#4cc3ff', top2: '#2f9fd8', pants: '#2d3550', hair: '#2a1a12' }); ME.pad.visible = false;
const FR = [person(-1.05, { skin: '#8d5b3e', top: '#22b462', top2: '#178a4a', pants: '#3a3550', hair: '#16110e' }), person(.25, { skin: '#f5cfae', top: '#ffd23a', top2: '#d9ad22', pants: '#2d3550', hair: '#c2662d', long: true })];
FR.forEach(f => { f.g.visible = false; });
// pedestal + glass case + console
const CX = .72, CZ = -1.45;
mesh(new THREE.BoxGeometry(.42, .7, .42), M('#f4efe6', { roughness: .5 }), V(CX, .35, CZ)); mesh(new THREE.BoxGeometry(.48, .05, .48), M('#e8dccb'), V(CX, .725, CZ)); mesh(new THREE.BoxGeometry(.48, .05, .48), M('#e8dccb'), V(CX, .025, CZ));
const con = new THREE.Group(); scene.add(con); con.position.set(CX, .75, CZ); con.rotation.y = -.45;
const white = M('#f6f6f8', { roughness: .35 }), black = M('#15151c', { roughness: .3, metalness: .3 });
mesh(new RoundedBoxGeometry(.08, .32, .24, 3, .02), black, V(0, .16, 0), con);
[-1, 1].forEach(d => { const s = mesh(new RoundedBoxGeometry(.03, .37, .26, 3, .012), white, V(d * .053, .185, 0), con); s.rotation.z = d * .06; });
const led = mesh(new THREE.BoxGeometry(.01, .3, .01), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#4c9dff', emissiveIntensity: 3 }), V(0, .17, .122), con, false);
const glass = new THREE.Group(); scene.add(glass); glass.position.set(CX, .75, CZ);
const gm = new THREE.MeshStandardMaterial({ color: '#cfefff', transparent: true, opacity: .16, roughness: .05, metalness: .1, depthWrite: false });
mesh(new THREE.BoxGeometry(.42, .5, .42), gm, V(0, .25, 0), glass, false);
const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(.42, .5, .42)), new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: .7 })); edges.position.y = .25; glass.add(edges);
mesh(new THREE.BoxGeometry(.44, .03, .44), M('#d9b44a', { metalness: .8, roughness: .3 }), V(0, .515, 0), glass);
const plT = canvasTex(256, 96); const plaque = mesh(new THREE.PlaneGeometry(.3, .1125), new THREE.MeshBasicMaterial({ map: plT.tx, color: '#dddddd' }), V(CX, .5, CZ + .215), scene, false);
const spot = new THREE.SpotLight('#fff3d6', 9, 4, .32, .5, 1.2); spot.position.set(CX, 2.9, CZ + .2); spot.target.position.set(CX, .9, CZ); scene.add(spot, spot.target);
const cone = mesh(new THREE.ConeGeometry(.42, 2.0, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#fff3d6', transparent: true, opacity: .07, depthWrite: false, side: THREE.DoubleSide }), V(CX, 1.85, CZ + .05), scene, false);
// velvet rope
const brass = M('#d9b44a', { metalness: .8, roughness: .3 }); const P1 = V(CX - .5, 0, CZ + .5), P2 = V(CX + .45, 0, CZ + .55);
[P1, P2].forEach(p => { mesh(new THREE.CylinderGeometry(.015, .015, .62, 10), brass, V(p.x, .31, p.z)); mesh(new THREE.CylinderGeometry(.09, .1, .03, 20), brass, V(p.x, .015, p.z)); mesh(new THREE.SphereGeometry(.035, 12, 10), brass, V(p.x, .64, p.z)); });
mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(P1.x, .6, P1.z), V((P1.x + P2.x) / 2, .38, (P1.z + P2.z) / 2 + .02), V(P2.x, .6, P2.z)), 24, .018, 8), M('#b8122e', { roughness: .6 }));
// alarm lasers
const LASM = new THREE.MeshBasicMaterial({ color: '#ff2a3a', transparent: true, opacity: .85 });
const LAS = [[-.32, .3, .9], [.32, .55, -.9], [-.3, .85, .6], [.3, .2, -.5]].map(([dx, y, r]) => { const b = mesh(new THREE.BoxGeometry(.62, .006, .006), LASM, V(CX + dx * .2, y + .4, CZ + .3), scene, false); b.rotation.set(0, r * .5, r * .25); return b; });
// flying 400 $ tags
const tgT = canvasTex(256, 128); const TAGS = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.44, .22), new THREE.MeshBasicMaterial({ map: tgT.tx, color: '#e6e6e6', transparent: true, side: THREE.DoubleSide })); m.visible = false; scene.add(m); return m; });
function drawStatic() { let g = plT.g; rrect(g, 0, 0, 256, 96, 10, '#d9b44a'); rrect(g, 8, 8, 240, 80, 6, '#1d1a26'); T2(g, 'PS5', 128, 34, 30, '#d9b44a'); T2(g, 'ESEMPLARE RARO', 128, 68, 22, '#f4efe6'); plT.tx.needsUpdate = true;
  g = tgT.g; g.clearRect(0, 0, 256, 128); g.fillStyle = '#22b462'; g.strokeStyle = OUT; g.lineWidth = 8; g.beginPath(); g.moveTo(40, 8); g.lineTo(248, 8); g.lineTo(248, 120); g.lineTo(40, 120); g.lineTo(6, 64); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(36, 64, 9, 0, TAU); g.fill(); T2(g, '400 $', 150, 66, 58, '#fff'); tgT.tx.needsUpdate = true; }
const COINS = [...Array(4)].map(() => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .018, 32), EMAT); c.visible = false; scene.add(c); return c; });
const rain = rainMesh(camM);
const SHOT = { hook: [V(.58, 1.18, -.15), V(.72, .9, -1.45), 50], wide: [V(-.3, 1.5, 1.8), V(-.25, 1.1, -2.2), 58], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50], two: [V(.08, 1.35, 1.3), V(.2, 1.0, -2.0), 56] };
const ARC = (a, b, u, h) => a.clone().lerp(b, u).add(V(0, Math.sin(Math.PI * u) * h, 0));

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { mia: wt(L[0], /mia/i), vet: wt(L[0], /vetro/i), pre: wt(L[1], /preordine/i), use: wt(L[1], /usate/i), not: wt(L[1], /notifiche/i), q4: wt(L[1], /quattrocento/i),
    ven: wt(L[2], /vendo/i), b: wt(L[2], /come/i), tc: wt(L[3], /codice/i), tt: wt(L[3], /transazione/i), t50: wt(L[3], /cinquanta/i), cod3: wt(L[4], /codice/i), lui: wt(L[4], /lui/i), me: wt(L[4], /me\./i),
    c500: wt(L[5], /cinquecento/i), miei: wt(L[5], /cinquanta/i), alt: wt(L[5], /altro/i), rev: wt(L[6], /buddy/i), cod: wt(L[7], /codice/i) };
  const SHOTS = [[0, 0, 'hook'], [T.mia - .1, 1.6, 'two'], [L[3].t0 - .15, .5, 'ui'], [L[4].t0 - .15, .6, 'wide'], [L[7].t0 - .15, .6, 'two']];
  function cam(t) { let p = SHOT.hook[0].clone(), q = SHOT.hook[1].clone(), f = SHOT.hook[2]; for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); } setCam(camM, [p, q, f], 1, t); }
  const meChest = V(-.45, 1.15, -2.0), GC = V(CX, 1.0, CZ + .25);
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); drawWins(t); setViews([{ cam: camM, ...FULL }]);
    led.material.emissiveIntensity = 2.2 + Math.sin(t * 3) * .8; con.rotation.y = -.45 + Math.sin(t * .6) * .15;
    const alarm = i === 1 && t > T.q4 ? 1 : 0; LASM.opacity = .55 + .35 * Math.abs(Math.sin(t * (alarm ? 14 : 3))); LAS.forEach((b, k) => { b.visible = i <= 2 || i === 7; b.position.x = CX + Math.sin(t * .8 + k * 2) * .06; });
    spot.color.set(alarm && Math.sin(t * 14) > 0 ? '#ff6a6a' : '#fff3d6'); cone.material.opacity = .06 + .02 * Math.sin(t * 2);
    // 400 $ tags fly at the case, bounce off the glass, fall
    TAGS.forEach((m, k) => { const t0 = T.q4 - .2 + k * .3, u = t - t0; m.visible = i === 1 && u > 0 && u < 1.6; if (!m.visible) return;
      const from = V(CX + (k - 1) * .9, 1.6 + k * .1, .6), hit = GC.clone().add(V((k - 1) * .12, k * .08, 0));
      if (u < .45) m.position.copy(from.clone().lerp(hit, eo(u / .45))); else { const v = u - .45; m.position.copy(hit).add(V((k - 1) * .4 * v, .6 * v - 2.2 * v * v, .5 * v)); }
      m.quaternion.copy(camM.quaternion); m.rotateZ(u < .45 ? Math.sin(t * 6 + k) * .2 : (u - .45) * 6 * (k % 2 ? 1 : -1)); });
    const cheer = (i === 5 && t > T.alt - .1) || i === 6 ? 1 : i === 4 ? eo(A(t, T.me - .2, .3)) : 0;
    const shock = i === 1 && t > T.q4 ? 1 : 0, proud = i === 0 && t > T.mia - .2;
    ME.pose(t, { cheer, jump: cheer * Math.abs(Math.sin(t * 7)) * .05, sad: 0, happy: !shock ? 1 : 0, shock, look: i <= 2 ? .8 : .55, turn: i <= 2 || i === 7 ? -.6 : 0 }); ME.pad.visible = false;
    FR.forEach((f, k) => { const a = A(t, T.cod3 + .2 + k * .25, .4); f.g.visible = i >= 4 && i <= 6 && a > 0; if (!f.g.visible) return; f.g.scale.setScalar(back(clamp(a), 2.2));
      const ch = i >= 5 ? 1 : eo(A(t, T.lui - .1, .3)); f.pose(t, { cheer: ch, jump: ch * Math.abs(Math.sin(t * 7 + k)) * .05, happy: 1, look: .5, turn: k ? -.3 : .3 }); f.pad.visible = false; });
    COINS.forEach((c, j) => { const k = j % 2, toMe = j >= 2, t0 = (toMe ? T.me - .15 : T.lui - .2) + k * .15, u = clamp((t - t0) / .55); c.visible = i === 4 && t > t0 && u < 1; if (!c.visible) return;
      const fp = V(FR[k].g.position.x, 1.2, -2.0), from = toMe ? fp : fp.clone().add(V(0, .9, .3)); c.position.copy(ARC(from, toMe ? meChest : fp, eo(u), .3)); c.quaternion.copy(camM.quaternion); c.rotateX(Math.PI / 2); c.rotateY(t * 5 + j); });
    const pa = i === 3 ? A(t, l.t0 - .1, .45) : 0; bigPh.visible = pa > 0; dim.material.opacity = .55 * clamp(pa); dim.visible = pa > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.tc, T.tt, T.t50, false); bScr.tx.needsUpdate = true; }
    bCoin.material = BMAT; bCoin.visible = false;
    if (i === 6) { const a = A(t, T.rev - .4, .45); bCoin.visible = a > 0; if (bCoin.visible) { const fw = V(0, 0, -1).applyQuaternion(camM.quaternion); bCoin.position.copy(camM.position).addScaledVector(fw, 1.6); bCoin.position.y += Math.sin(t * 2) * .02;
      bCoin.scale.setScalar(.8 * back(clamp(a), 1.8)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.rev - .4, 1.2)) + Math.sin(t * 1.5) * .25); } }
    if (i === 5 && t > T.alt - .1) coinRain(rain, t, T.alt - .4, A(t, T.alt, .3), W / H); else if (i === 6 && t > T.rev) coinRain(rain, t, T.rev - .1, A(t, T.rev, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) { tag('PS5: INTROVABILE', 540, 1640, A(t, .1, .3), RED, 64); if (t > T.vet - .1) tag('SOTTO VETRO', 540, 1760, A(t, T.vet, .3), OUT, 60, GOLD); }
    if (i === 1) { if (t < T.not - .2) ticket(t, T.pre - .1); else notif(t, T.not - .2); if (t > T.q4 - .1) tag('FINO A 400 $ · USA', 540, 1660, A(t, T.q4 - .1, .3), GREEN, 60); }
    if (i === 2) { if (t < T.b - .1) stamp('NON IN VENDITA', 540, 1560, A(t, T.ven, .25), RED); else neon('COME?', 540, 1560, 130, '#ffffff', A(t, T.b - .1, .3)); }
    if (i === 3) { neon('MI ISCRIVO', 540, 470, 64, GREEN, A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
    if (i === 4) { codeCard(560, 345, .5, 1, t); if (t > T.lui - .1) tag('+50 € A LORO', 540, 1560, A(t, T.lui + .3, .3), GREEN, 60); if (t > T.me - .1) tag('+50 € A ME', 540, 1680, A(t, T.me + .3, .3), GOLD, 66, OUT); }
    if (i === 5) bars(t);
    if (i === 6) { if (t > T.rev - .1) { tag('BUDDY', 540, 1330, A(t, T.rev - .1, .3), OUT, 140, GOLD); confetti(t, T.rev, 50); } else if (t < T.rev - .4) neon('?', 540, 960, 220, '#ffffff', A(t, l.t0, .3)); }
    if (i === 7) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  function card(t, t0, draw) { const a = A(t, t0, .4); if (a <= 0) return; const k = back(clamp(a), 2), y = lerp(260, 430, eo(clamp(a))); X.save(); X.translate(540, y); X.scale(k, k);
    X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.roundRect(-424, -86, 860, 184, 40); X.fill(); X.fillStyle = 'rgba(255,255,255,.96)'; X.strokeStyle = OUT; X.lineWidth = 6; X.beginPath(); X.roundRect(-430, -96, 860, 184, 40); X.fill(); X.stroke(); draw(); X.restore(); }
  function notif(t, t0) { card(t, t0, () => { X.fillStyle = '#2b5bd7'; X.beginPath(); X.roundRect(-400, -66, 110, 110, 26); X.fill();
    X.fillStyle = '#fff'; X.beginPath(); X.roundRect(-385, -30, 80, 40, 20); X.arc(-370, 6, 17, 0, TAU); X.arc(-320, 6, 17, 0, TAU); X.fill(); X.fillStyle = '#2b5bd7'; X.fillRect(-372, -16, 16, 5); X.fillRect(-366, -22, 5, 16); X.beginPath(); X.arc(-326, -12, 5, 0, TAU); X.fill();
    X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillStyle = '#6a6a80'; X.font = "34px 'Lilita One'"; X.fillText('NOTIFICA · ora', -262, -48); X.fillStyle = OUT; X.font = "46px 'Lilita One'"; X.fillText('Vendi la tua PS5 usata', -262, 4); X.fillStyle = '#22b462'; X.fillText('fino a 400 $', -262, 54); }); }
  function ticket(t, t0) { card(t, t0, () => { X.fillStyle = '#e8384f'; X.beginPath(); X.roundRect(-400, -66, 110, 110, 26); X.fill(); X.font = "40px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#fff'; X.fillText('N°', -345, -10);
    X.textAlign = 'left'; X.fillStyle = '#6a6a80'; X.font = "34px 'Lilita One'"; X.fillText('PREORDINE', -262, -48); X.fillStyle = OUT; X.font = "46px 'Lilita One'"; X.fillText('PS5 ricondizionata', -262, 4); X.fillStyle = '#e8384f'; X.fillText(t > T.use - .1 ? 'anche le USATE' : 'in attesa…', -262, 54); }); }
  function stamp(s, x, y, a, col) { if (a <= 0) return; const k = lerp(2.2, 1, eo(clamp(a))); X.save(); X.translate(x, y); X.rotate(-.1); X.scale(k, k); X.globalAlpha = clamp(a * 2); X.font = "84px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle';
    const w = X.measureText(s).width + 70; X.strokeStyle = col; X.lineWidth = 12; X.beginPath(); X.roundRect(-w / 2, -70, w, 140, 20); X.stroke(); X.fillStyle = col; X.fillText(s, 0, 6); X.restore(); }
  function bars(t) { const a = A(t, L[5].t0 - .1, .35); if (a <= 0) return; const v = t < T.c500 ? 0 : t < T.miei ? 500 * eo(clamp((t - T.c500) / .7)) : 500 + 50 * eo(clamp((t - T.miei) / .5));
    const k = back(clamp(a), 2); X.save(); X.translate(540, 1540); X.scale(k, k); X.fillStyle = '#ffffff'; X.strokeStyle = OUT; X.lineWidth = 8; X.beginPath(); X.roundRect(-430, -150, 860, 300, 40); X.fill(); X.stroke();
    const row = (y, lab, val, txt, col) => { X.font = "44px 'Lilita One'"; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillStyle = OUT; X.fillText(lab, -390, y - 38); X.textAlign = 'right'; X.fillStyle = col; X.fillText(txt, 390, y - 38);
      X.fillStyle = '#e6e6ee'; X.beginPath(); X.roundRect(-390, y, 780, 50, 25); X.fill(); X.fillStyle = col; X.beginPath(); X.roundRect(-390, y, Math.max(50, 780 * Math.min(1, val / 550)), 50, 25); X.fill(); X.lineWidth = 5; X.strokeStyle = OUT; X.beginPath(); X.roundRect(-390, y, 780, 50, 25); X.stroke(); };
    row(-80, 'VENDERLA', 400, '400 $', '#9a9aaa'); row(55, 'IO, CON IL CODICE', v, Math.round(v) + ' €', '#22b462'); X.restore();
    if (t > T.alt - .1) { stamp('ALTRO CHE VENDERLA', 540, 1250, A(t, T.alt, .25), GREEN); confetti(t, T.alt, 40); } }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(.1, 'boing'); at(T.vet, 'ding'); at(T.pre - .1, 'pop'); at(T.not - .2, 'ding'); for (let k = 0; k < 3; k++) at(T.q4 - .2 + k * .3 + .45, 'boing'); at(T.q4 - .1, 'cash'); at(T.ven, 'snap'); at(T.b - .1, 'pop');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); at(T.cod3 + .2, 'pop'); at(T.cod3 + .45, 'pop'); for (let j = 0; j < 2; j++) { at(T.lui - .2 + j * .15 + .55, 'coin'); at(T.me - .15 + j * .15 + .55, 'coin'); }
  at(T.c500, 'cash'); at(T.miei, 'coin'); at(T.alt, 'snap'); at(T.alt + .05, 'ding'); at(T.rev - .4, 'whoosh'); at(T.rev, 'cash'); at(T.rev + .05, 'ding'); at(wt(L[7], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); drawStatic(); render(0); window.READY = true; });
});
