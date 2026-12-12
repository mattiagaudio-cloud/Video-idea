// "Mia nonna ha guadagnato cinquecento euro con la chat della parrocchia." — three.js: grandma (bun, glasses) on the sofa, chat bubbles from the parish
// group stream out of her phone, +500 €; her grandson doesn't believe it; she explains (generic sign-up, +50 €); her church friends pop in (+50 € each);
// 10 friends = 500 € and a steaming lasagna on the table: lunch for the family; only then "Il conto? Si chiama Buddy."; code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, drawWins, room, PZ, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, project, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const BMAT = [GOLD_M, FACE_B, FACE_B];

room(0, { wall: '#7fa37a', stripe: 'rgba(255,240,220,.1)', rug: '#c9803a', sofa: '#b5546a', sofa2: '#c8667c', led: '#ffd27a', ledI: 1.6, lampC: '#ffb860', lampI: 6, key: '#ffe9cc', keyI: 2.1, fill: '#ffb08a', sky: '#ffe2c8' });
function granny(px, top, top2, skin = '#f2c9a8') { const p = person(px, { skin, top, top2, pants: '#5a4a6a', hair: '#dcdcdc' });
  mesh(new THREE.SphereGeometry(.085, 16, 12), M('#dcdcdc', { roughness: .7 }), V(0, .15, -.13), p.head); const gm = M('#8a6a3a', { metalness: .6, roughness: .3 });
  [-1, 1].forEach(d => mesh(new THREE.TorusGeometry(.045, .008, 8, 20), gm, V(d * .072, .02, .19), p.head, false)); mesh(new THREE.BoxGeometry(.05, .008, .008), gm, V(0, .025, .2), p.head, false);
  p.pad.children.forEach(c => c.visible = false); return p; }
const NONNA = granny(0, '#8a5aa8', '#6e4590');
const ME = person(-.82, { skin: '#f2c29b', top: '#4cc3ff', top2: '#2f9fd8', pants: '#2d3550', hair: '#2a1a12' }); ME.pad.children.forEach(c => c.visible = false);
const nPh = new THREE.Group(); NONNA.pad.add(nPh); mesh(new RoundedBoxGeometry(.1, .014, .19, 3, .008), M('#1d1a26', { roughness: .3, metalness: .3 }), V(0, 0, 0), nPh);
mesh(new THREE.PlaneGeometry(.088, .175), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#7fdc9a', emissiveIntensity: .9 }), V(0, .0075, 0), nPh, false).rotation.x = -Math.PI / 2;
const GR = [granny(.82, '#e8384f', '#c22a40'), granny(-1.0, '#3fb07a', '#2f8f60', '#e0b090'), granny(1.0, '#ffb534', '#dc922a', '#d9a07a')];
GR[1].g.position.z = PZ + .85; GR[1].g.rotation.y = .5; GR[2].g.position.z = PZ + .85; GR[2].g.rotation.y = -.5;
const POUF = [-1.0, 1.0].map(x => mesh(new THREE.CylinderGeometry(.3, .32, .5, 32), M('#ffd23a', { roughness: .9 }), V(x, .25, PZ + .85)));
GR.forEach(g => g.g.visible = false); POUF.forEach(p => p.visible = false);
// coffee table + lasagna
const table = new THREE.Group(); table.position.set(0, 0, -1.35); scene.add(table); mesh(new RoundedBoxGeometry(1.0, .06, .55, 3, .02), M('#8a5a3a'), V(0, .42, 0), table); [[-.42, -.2], [.42, -.2], [-.42, .2], [.42, .2]].forEach(([x, z]) => mesh(new THREE.CylinderGeometry(.025, .025, .4, 8), M('#5a3a22'), V(x, .2, z), table));
const doily = mesh(new THREE.CircleGeometry(.2, 24), M('#ffffff', { roughness: 1 }), V(0, .452, 0), table, false); doily.rotation.x = -Math.PI / 2;
const las = new THREE.Group(); table.add(las); las.position.set(0, .455, 0); mesh(new RoundedBoxGeometry(.5, .1, .34, 3, .02), M('#d9dde6', { metalness: .6, roughness: .3 }), V(0, .05, 0), las);
mesh(new THREE.BoxGeometry(.46, .03, .3), M('#e0702a', { roughness: .8 }), V(0, .095, 0), las); for (let k = 0; k < 14; k++) mesh(new THREE.SphereGeometry(.025, 8, 6), M(k % 3 ? '#f2d27a' : '#b8401f', { roughness: .8 }), V((hash(k) - .5) * .4, .11, (hash(k + 3) - .5) * .24), las);
const STEAM = []; for (let k = 0; k < 8; k++) STEAM.push(mesh(new THREE.SphereGeometry(.05, 10, 8), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false }), V(0, 0, 0), las, false));
las.visible = false;
// chat bubbles
const MSG = [['Rosa', 'Fatto! ✓'], ['Pina', 'Iscritta 🙂'.replace('🙂', '')], ['Carla', 'Grazie Maria!'], ['Lucia', '+50 € ✓'], ['Anna', 'Che brava!'], ['Teresa', 'Fatto anch\'io'], ['Gina', 'Ho invitato mia figlia']];
const BUB = MSG.map(([n, m], k) => { const ct = canvasTex(400, 120), g = ct.g; rrect(g, 4, 4, 392, 112, 30, k % 2 ? '#e9fbef' : '#ffffff'); g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.roundRect(4, 4, 392, 112, 30); g.stroke();
  const mm = new THREE.Mesh(new THREE.PlaneGeometry(.36, .108), new THREE.MeshBasicMaterial({ map: ct.tx, color: '#e6e6e6', transparent: true })); mm.visible = false; scene.add(mm); return { n, m, ct, mm, k }; });
function drawBub(b) { const g = b.ct.g; g.clearRect(0, 0, 400, 120); rrect(g, 4, 4, 392, 112, 30, b.k % 2 ? '#e9fbef' : '#ffffff'); g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.roundRect(4, 4, 392, 112, 30); g.stroke();
  T2(g, b.n, 30, 38, 30, ['#3fb07a', '#9b7cf0', '#e8384f', '#2f9fd8', '#dc922a'][b.k % 5], 'left'); T2(g, b.m, 30, 82, 36, OUT, 'left'); b.ct.tx.needsUpdate = true; }
const rain = rainMesh(camM);
const SHOT = { nonna: [V(.05, 1.45, -.45), V(0, 1.4, -2.3), 50], two: [V(-.4, 1.45, .45), V(-.4, 1.2, -2.3), 50], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50], group: [V(0, 1.55, 2.2), V(0, 1.1, -2.0), 60], table: [V(.05, 1.35, .35), V(0, .65, -1.4), 50] };

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { gua: wt(L[0], /guadagnato/i), c500: wt(L[0], /cinquecento/i), cha: wt(L[0], /chat/i), par: wt(L[0], /parrocchia/i), cre: wt(L[1], /credevo/i), b: wt(L[1], /spiegato/i),
    tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i), cht: wt(L[3], /chat/i), c50: wt(L[3], /cinquanta/i),
    die: wt(L[4], /dieci/i), d500: wt(L[4], /cinquecento/i), pra: wt(L[4], /pranzo/i), fam: wt(L[4], /famiglia/i), rev: wt(L[5], /buddy/i), cod: wt(L[6], /codice/i) };
  const SHOTS = [[0, 0, 'nonna'], [T.par + .1, .6, 'two'], [L[2].t0 - .15, .5, 'ui'], [L[3].t0 - .15, .6, 'group'], [T.pra - .35, .55, 'table'], [L[5].t0 - .1, .6, 'group']];
  function cam(t) { let p = SHOT.nonna[0].clone(), q = SHOT.nonna[1].clone(), f = SHOT.nonna[2]; if (t < T.par) p.z += (1 - eo(clamp(t / 3))) * .25;
    for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); } setCam(camM, [p, q, f], 1, t); }
  const wp = V();
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); drawWins(t); setViews([{ cam: camM, ...FULL }]);
    const nCheer = i >= 4 ? 1 : 0; NONNA.pose(t, { cheer: nCheer, jump: nCheer * Math.abs(Math.sin(t * 6)) * .03, sad: 0, happy: 1, shock: 0, look: i === 0 ? .2 : .5, turn: i === 1 && t > T.b - .3 ? -.45 : 0 }); NONNA.pad.visible = nCheer < .5;
    const meCheer = i >= 4 ? 1 : 0; ME.pose(t, { cheer: meCheer, jump: meCheer * Math.abs(Math.sin(t * 7)) * .05, sad: i === 1 && t < T.b ? 1 : 0, happy: i >= 2 || (i === 1 && t > T.b) ? 1 : 0, shock: i === 0 && t > T.c500 ? 1 : 0, look: .45, turn: i <= 1 ? .5 : 0 }); ME.pad.visible = false;
    GR.forEach((g, j) => { const a = A(t, T.cht - .1 + j * .2, .4); g.g.visible = i >= 3 && a > 0; if (j >= 1) POUF[j - 1].visible = g.g.visible; if (!g.g.visible) return; g.g.scale.setScalar(back(clamp(a), 2.2));
      g.pose(t, { cheer: i >= 4 ? 1 : 0, jump: (i >= 4 ? 1 : 0) * Math.abs(Math.sin(t * 6 + j * 2)) * .03, sad: 0, happy: 1, shock: 0, look: .55 }); g.pad.visible = false; });
    // chat bubbles rise from grandma's phone (line 0, again in line 3)
    nPh.getWorldPosition(wp);
    BUB.forEach(b => { const k = b.k; let vis = false; const st = i === 0 ? T.gua - .2 : T.cht - .1; if (i === 0 || i === 3) { const u = (t - st - k * .32) / 2.6; if (u > 0 && u < 1) { vis = true; b.mm.position.copy(wp).add(V((k % 2 ? .09 : -.09) + Math.sin(u * 6 + k) * .02, .62 + eo(clamp(u * 1.4)) * .6, .08)); b.mm.scale.setScalar(back(clamp(u * 6), 2) * (i === 3 ? 1.6 : .8)); b.mm.material.opacity = 1 - clamp((u - .75) / .25); } }
      b.mm.visible = vis; if (vis) b.mm.quaternion.copy(camM.quaternion); });
    // lasagna
    { const a = A(t, T.pra - .1, .4); las.visible = i >= 4 && a > 0; if (las.visible) { las.scale.setScalar(back(clamp(a), 2)); las.position.y = .455 + (1 - clamp(a)) * .4; STEAM.forEach((s, k) => { const u = (t * .5 + k / 8) % 1; s.position.set(Math.sin(u * 6 + k) * .06 + (k % 3 - 1) * .1, .15 + u * .5, 0); s.scale.setScalar(.35 + u * 1.0); s.material.opacity = (1 - u) * .22; }); } }
    const pa = i === 2 ? A(t, l.t0 - .1, .45) : 0; bigPh.visible = pa > 0; dim.material.opacity = (i === 2 ? .55 * clamp(pa) : i === 4 ? .5 * A(t, l.t0, .4) * (1 - A(t, T.pra - .4, .3)) : 0); dim.visible = dim.material.opacity > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.tc, T.tt, T.t50, false); bScr.tx.needsUpdate = true; }
    bCoin.material = BMAT; bCoin.visible = false;
    if (i === 5) { const a = A(t, T.rev - .4, .45); bCoin.visible = a > 0; if (bCoin.visible) { const fw = V(0, 0, -1).applyQuaternion(camM.quaternion); bCoin.position.copy(camM.position).addScaledVector(fw, 1.6); bCoin.position.y += Math.sin(t * 2) * .02;
      bCoin.scale.setScalar(.8 * back(clamp(a), 1.8)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.rev - .4, 1.2)) + Math.sin(t * 1.5) * .25); } }
    if (i === 4 && t > T.d500 - .1 && t < T.pra - .3) coinRain(rain, t, T.d500 - .4, A(t, T.d500, .3), W / H); else if (i === 5 && t > T.rev) coinRain(rain, t, T.rev - .1, A(t, T.rev, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) { tag('CHAT DELLA PARROCCHIA', 540, 1560, A(t, T.cha - .1, .3), OUT, 54, '#fff'); if (t > T.c500) tag('NONNA: +500 €', 540, 1700, A(t, T.c500, .3), GREEN, 66); }
    if (i === 1) { if (t < T.b - .2) tag('IO: 🤨'.replace('🤨', '?!'), 540, 1600, A(t, T.cre - .1, .3), OUT, 70, GOLD); else neon('COME?', 540, 1600, 110, GOLD, A(t, T.b - .2, .3)); }
    if (i === 2) { neon('PASSO 1', 540, 470, 64, '#ffffff', A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
    if (i === 3) { codeCard(560, 345, .5, 1, t); neon('PASSO 2', 540, 470, 64, '#ffffff', A(t, l.t0, .3));
      GR.forEach((g, j) => { if (!g.g.visible) return; g.head.getWorldPosition(wp); const [x, y] = project(wp.clone().add(V(0, .35, 0)), camM, FULL); tag('+50 €', x, y, A(t, T.c50 + j * .2, .3), GREEN, 46); }); }
    if (i === 4) { if (t < T.pra - .3) { for (let k = 0; k < 10; k++) { const a = A(t, T.die - .1 + k * .06, .3); if (a <= 0) continue; const x = 180 + (k % 5) * 180, y = 560 + Math.floor(k / 5) * 200, s = back(clamp(a), 2.2) * .85;
          X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = ['#e8384f', '#3fb07a', '#ffb534', '#8a5aa8', '#4cc3ff'][k % 5]; X.strokeStyle = OUT; X.lineWidth = 6; X.beginPath(); X.arc(0, 40, 62, Math.PI, 0); X.fill(); X.stroke();
          X.fillStyle = '#dcdcdc'; X.beginPath(); X.arc(0, -62, 24, 0, TAU); X.fill(); X.stroke(); X.fillStyle = ['#f2c9a8', '#e0b090', '#d9a07a'][k % 3]; X.beginPath(); X.arc(0, -20, 48, 0, TAU); X.fill(); X.stroke();
          X.strokeStyle = '#8a6a3a'; X.lineWidth = 4; [-1, 1].forEach(d => { X.beginPath(); X.arc(d * 18, -24, 13, 0, TAU); X.stroke(); }); X.fillStyle = OUT; [-1, 1].forEach(d => { X.beginPath(); X.arc(d * 18, -24, 4, 0, TAU); X.fill(); }); X.strokeStyle = OUT; X.lineWidth = 5; X.beginPath(); X.arc(0, -8, 14, .3, Math.PI - .3); X.stroke(); X.restore(); }
        tag('+500 €', 540, 1600, A(t, T.d500, .3), GREEN, 110); if (t > T.d500) confetti(t, T.d500, 40); }
      else { tag('PRANZO OFFERTO 🍝'.replace(' 🍝', ''), 540, 1560, A(t, T.pra, .3), OUT, 64, GOLD); if (t > T.fam) confetti(t, T.fam, 30); } }
    if (i === 5) { if (t > T.rev - .1) { tag('BUDDY', 540, 1330, A(t, T.rev - .1, .3), OUT, 140, GOLD); confetti(t, T.rev, 50); } else if (t < T.rev - .4) neon('?', 540, 960, 220, '#ffffff', A(t, l.t0, .3)); }
    if (i === 6) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  for (let k = 0; k < 7; k++) at(T.gua - .2 + k * .32, 'pop'); at(T.c500, 'cash'); at(T.cre - .1, 'boing'); at(T.b - .2, 'pop');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); for (let j = 0; j < 3; j++) { at(T.cht - .1 + j * .2, 'pop'); at(T.c50 + j * .2, 'coin'); }
  for (let k = 0; k < 10; k += 2) at(T.die - .1 + k * .06, 'pop'); at(T.d500, 'cash'); at(T.pra - .1, 'pop'); at(T.pra + .1, 'ding'); at(T.rev - .4, 'whoosh'); at(T.rev, 'cash'); at(T.rev + .05, 'ding'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); BUB.forEach(drawBub); render(0); window.READY = true; });
});
