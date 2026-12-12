// "La macchina mi ha lasciato a piedi. Il meccanico vuole trecento euro." — three.js street at sunset: my car smokes with hazards on in front of the
// garage, the quote says 300 €; I'm on the bench with 12 € on my phone; the Buddy coin pops out of the phone; sign-up (+50 €); five friends pop onto the
// bench and the car (+50 € each); 300 €, smoke gone, headlights on: car fixed; code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, PZ, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, project, FULL, setViews, draw, rrect, T2 , eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
const EMAT = [GOLD_M, eFaceM, eFaceM], BMAT = [GOLD_M, FACE_B, FACE_B];
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';

// ---------- street ----------
scene.background = new THREE.Color('#f39a72');
const hemi = new THREE.HemisphereLight('#ffe3c8', '#3a2a3a', .8); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffd2a6', 2.4); sun.position.set(3.5, 5, 4); sun.target.position.set(0, .5, -1.5); scene.add(sun, sun.target);
sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -2, near: .5, far: 15 }); sun.shadow.bias = -.0004; sun.shadow.radius = 4;
const fillL = new THREE.PointLight('#9fc4ff', 1.2, 8, 1.5); fillL.position.set(-2, 2.5, 1.5); scene.add(fillL);
const roadT = canvasTex(512, 512); { const g = roadT.g; g.fillStyle = '#41465a'; g.fillRect(0, 0, 512, 512); for (let k = 0; k < 900; k++) { g.fillStyle = `rgba(255,255,255,${hash(k) * .06})`; g.fillRect(hash(k + 1) * 512, hash(k + 2) * 512, 3, 3); } }
roadT.tx.wrapS = roadT.tx.wrapT = THREE.RepeatWrapping; roadT.tx.repeat.set(6, 3);
mesh(new THREE.PlaneGeometry(14, 6), M('#ffffff', { map: roadT.tx, roughness: .9 }), V(0, .004, 1.1), scene, false).rotation.x = -Math.PI / 2;
for (let k = -6; k < 7; k++) mesh(new THREE.PlaneGeometry(.6, .08), M('#f2f2f2', { roughness: .8 }), V(k * 1.1, .006, .55), scene, false).rotation.x = -Math.PI / 2;
mesh(new THREE.BoxGeometry(14, .12, 1.4), M('#bdb5a8', { roughness: .9 }), V(0, .06, -2.6)); mesh(new THREE.BoxGeometry(14, .13, .1), M('#8f877c'), V(0, .065, -1.9));
const facT = canvasTex(1024, 640); function drawFac() { const g = facT.g; g.fillStyle = '#b8664a'; g.fillRect(0, 0, 1024, 640); g.strokeStyle = 'rgba(80,30,20,.35)'; g.lineWidth = 2;
  for (let y = 0; y < 640; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke(); for (let x = (y / 16) % 2 * 24; x < 1024; x += 48) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 16); g.stroke(); } }
  for (let r = 0; r < 2; r++) for (let c = 0; c < 7; c++) { const x = 40 + c * 140, y = 50 + r * 150; g.fillStyle = '#f4e7d4'; g.fillRect(x - 8, y - 8, 96, 116); g.fillStyle = hash(r * 7 + c) > .5 ? '#ffd27a' : '#34406a'; g.fillRect(x, y, 80, 100); }
  g.fillStyle = '#6d7484'; g.fillRect(560, 380, 380, 260); g.strokeStyle = '#555b6a'; g.lineWidth = 6; for (let y = 390; y < 640; y += 22) { g.beginPath(); g.moveTo(560, y); g.lineTo(940, y); g.stroke(); }
  g.fillStyle = '#2a2233'; g.fillRect(560, 330, 380, 50); g.font = "44px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffd23a'; g.fillText('OFFICINA', 750, 357);
  g.fillStyle = '#f4e7d4'; g.fillRect(60, 400, 360, 240); g.fillStyle = '#9bd2ff'; g.fillRect(80, 420, 320, 200); facT.tx.needsUpdate = true; }
const fac = mesh(new THREE.PlaneGeometry(8, 5), M('#ffffff', { map: facT.tx, roughness: .9 }), V(0, 2.5, -3.3), scene, false);
// streetlight
mesh(new THREE.CylinderGeometry(.04, .05, 2.6, 10), M('#2b2b36'), V(1.75, 1.3, -2.1)); mesh(new THREE.SphereGeometry(.12, 16, 12), new THREE.MeshStandardMaterial({ color: '#ffe9b0', emissive: '#ffcf7a', emissiveIntensity: 1.4 }), V(1.75, 2.62, -2.1), scene, false);
// bench
const BX = .55, BZ = -2.6, bench = new THREE.Group(); bench.position.set(BX, .12, BZ); scene.add(bench); const wd = M('#a8754f', { roughness: .7 }), ir = M('#2b2b36', { roughness: .4, metalness: .6 });
mesh(new THREE.BoxGeometry(2.2, .07, .5), wd, V(0, .47, .05), bench); mesh(new THREE.BoxGeometry(2.2, .3, .05), wd, V(0, .78, -.22), bench); [-.95, .95].forEach(x => { mesh(new THREE.BoxGeometry(.06, .47, .45), ir, V(x, .235, .05), bench); mesh(new THREE.BoxGeometry(.05, .5, .05), ir, V(x, .7, -.22), bench); });
// ---------- car ----------
const car = new THREE.Group(); car.position.set(-.95, 0, -1.1); car.rotation.y = -.5; scene.add(car); const paint = M('#e8384f', { roughness: .35, metalness: .25 });
mesh(new RoundedBoxGeometry(1.9, .42, .86, 4, .1), paint, V(0, .45, 0), car); mesh(new RoundedBoxGeometry(1.05, .4, .8, 4, .14), paint, V(-.12, .82, 0), car);
mesh(new RoundedBoxGeometry(1.0, .3, .82, 3, .08), M('#1d2a3a', { roughness: .1, metalness: .6 }), V(-.12, .85, 0), car);
mesh(new RoundedBoxGeometry(.98, .3, .84, 3, .08), M('#1d2a3a', { roughness: .1, metalness: .6 }), V(-.12, .85, 0), car).scale.set(.6, 1, 1);
[[.6, .43], [.6, -.43], [-.6, .43], [-.6, -.43]].forEach(([x, z]) => { const w = mesh(new THREE.CylinderGeometry(.2, .2, .14, 24), M('#1b1b22', { roughness: .8 }), V(x, .2, z), car); w.rotation.x = Math.PI / 2; const h = mesh(new THREE.CylinderGeometry(.1, .1, .15, 16), M('#c9cfdc', { metalness: .9, roughness: .25 }), V(x, .2, z), car); h.rotation.x = Math.PI / 2; });
[-1, 1].forEach(d => { mesh(new THREE.BoxGeometry(.06, .1, .86), M('#9aa0ac', { metalness: .7, roughness: .3 }), V(d * .96, .32, 0), car); });
const headM = new THREE.MeshStandardMaterial({ color: '#fff6d8', emissive: '#fff1b8', emissiveIntensity: 0 }), hazM = new THREE.MeshStandardMaterial({ color: '#ff9a2a', emissive: '#ff8a1a', emissiveIntensity: 0 });
[-.28, .28].forEach(z => { mesh(new THREE.SphereGeometry(.07, 16, 12), headM, V(.95, .5, z), car, false).scale.set(.5, 1, 1); mesh(new THREE.SphereGeometry(.05, 12, 10), hazM, V(.94, .38, z * 1.35), car, false); mesh(new THREE.SphereGeometry(.05, 12, 10), hazM, V(-.96, .5, z * 1.2), car, false); });
const SMK = []; for (let k = 0; k < 16; k++) { const m = new THREE.MeshStandardMaterial({ color: k % 3 ? '#8e8e98' : '#bcbcc4', transparent: true, opacity: 0, roughness: 1, depthWrite: false }); SMK.push(mesh(new THREE.SphereGeometry(.1, 12, 10), m, V(0, 0, 0), car, false)); }
const spark = []; for (let k = 0; k < 10; k++) spark.push(mesh(new THREE.OctahedronGeometry(.05), new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#fff4c0', emissiveIntensity: 3 }), V(0, 0, 0), car, false));
// ---------- people ----------
const ME = person(BX, { skin: '#f2c29b', top: '#4cc3ff', top2: '#2f9fd8', pants: '#2d3550', hair: '#2a1a12' }); ME.g.position.set(BX, .12, BZ + .05);
ME.pad.children.forEach(c => c.visible = false);
const myPh = new THREE.Group(); ME.pad.add(myPh); mesh(new RoundedBoxGeometry(.1, .014, .19, 3, .008), M('#1d1a26', { roughness: .3, metalness: .3 }), V(0, 0, 0), myPh);
const phScr = canvasTex(270, 540); mesh(new THREE.PlaneGeometry(.088, .175), new THREE.MeshBasicMaterial({ map: phScr.tx, color: '#dddddd' }), V(0, .0075, 0), myPh, false).rotation.x = -Math.PI / 2;
function drawMini(t, tz) { const g = phScr.g; rrect(g, 0, 0, 270, 540, 0, '#f6f3fa'); rrect(g, 0, 0, 270, 110, 0, '#5b6b8c'); T2(g, 'Il mio conto', 135, 65, 30, '#fff'); T2(g, 'Saldo', 135, 190, 26, '#8a7f9c');
  const v = lerp(87.4, 12, eo(A(t, tz - .6, .7))); T2(g, v.toFixed(2).replace('.', ',') + ' €', 135, 260, 54, v < 20 ? '#e8384f' : OUT); phScr.tx.needsUpdate = true; }
const FR = [person(0, { skin: '#8d5b3e', top: '#3fb07a', top2: '#2f8f60', pants: '#2d3550', hair: '#16110e' }), person(0, { skin: '#f5cfae', top: '#9b7cf0', top2: '#7c5fd4', pants: '#3a3a4a', hair: '#c2662d', long: true }),
  person(0, { skin: '#e8b48c', top: '#ffb534', top2: '#dc922a', pants: '#34466e', hair: '#5a3a22' }), person(0, { skin: '#f2c29b', top: '#ff6f91', top2: '#d9567a', pants: '#2d3550', hair: '#e0b040', long: true }),
  person(0, { skin: '#c68a62', top: '#7dff8a', top2: '#4fcf62', pants: '#2d3550', hair: '#1a1410' })];
FR[0].g.position.set(BX - .75, .12, BZ + .05); FR[1].g.position.set(BX + .75, .12, BZ + .05);
[[.62, .2, 0], [-.68, .2, 0], [-.12, .58, 0]].forEach(([x, y, z], k) => { const f = FR[2 + k]; car.add(f.g); f.g.position.set(x, y, z); f.g.rotation.y = .5; });
FR.forEach(f => { f.g.visible = false; f.pad.visible = false; });
const rain = rainMesh(camM);
const SHOT = { car: [V(.25, 1.25, 1.6), V(-.85, .6, -1.1), 48], wide: [V(-.05, 1.35, 2.5), V(-.05, .75, -1.7), 56], me: [V(BX, 1.42, -.95), V(BX, 1.15, BZ), 46], ui: [V(.1, 1.5, 1.2), V(0, 1.1, -2.3), 50],
  group: [V(-.2, 1.55, 3.1), V(-.2, .75, -1.6), 60] };

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { pie: wt(L[0], /piedi/i), mec: wt(L[0], /meccanico/i), tre: wt(L[0], /trecento/i), cont: wt(L[1], /conto/i), dod: wt(L[1], /dodici/i), ap: wt(L[1], /come/i) - .45, b: wt(L[1], /come/i), rev: wt(L[5], /buddy/i),
    tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i), chat: wt(L[3], /chat/i), c50: wt(L[3], /cinquanta/i), cin: wt(L[4], /cinque/i), t300: wt(L[4], /trecento/i), rip: wt(L[4], /riparata/i), cod: wt(L[6], /codice/i) };
  const SHOTS = [[0, 0, 'car'], [T.mec - .3, .7, 'wide'], [L[1].t0 - .15, .5, 'me'], [L[2].t0 - .15, .5, 'ui'], [L[3].t0 - .15, .6, 'group']];
  function cam(t) { let p = SHOT.car[0].clone(), q = SHOT.car[1].clone(), f = SHOT.car[2]; if (t < T.mec) p.lerp(q, eo(clamp(t / 2.5)) * .12);
    for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); } setCam(camM, [p, q, f], 1, t); }
  const wp = V();
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); setViews([{ cam: camM, ...FULL }]);
    const fixed = clamp((t - T.rip) / .4);
    // smoke from the hood until fixed; hazards blink until Buddy; sparkles + headlights when fixed
    const sm = 1 - fixed; SMK.forEach((s, k) => { const u = (t * .55 + k / SMK.length) % 1; s.position.set(.62 + Math.sin(u * 5 + k) * .08 * u, .7 + u * 1.3, Math.cos(u * 4 + k * 2) * .1 * u); s.scale.setScalar(.6 + u * 2.6); s.material.opacity = sm * (1 - u) * .55 * clamp(u * 6); s.visible = s.material.opacity > .01; });
    hazM.emissiveIntensity = (t < T.b && Math.sin(t * 9) > 0) ? 2.5 : 0; headM.emissiveIntensity = fixed * 2.6;
    spark.forEach((s, k) => { const u = (t - T.rip - k * .05) / .9; s.visible = u > 0 && u < 1; if (!s.visible) return; const a = k / spark.length * TAU; s.position.set(Math.cos(a) * (.7 + u * .5), .7 + Math.sin(a * 2) * .3 + u * .3, Math.sin(a) * (.5 + u * .4)); s.scale.setScalar(Math.sin(Math.PI * u) * 1.4); s.rotation.y = t * 4; });
    car.position.y = Math.max(0, Math.sin(t * 30) * .004 * sm) + (fixed > 0 && fixed < 1 ? Math.sin(fixed * Math.PI) * .05 : 0);
    // me
    const sad = t < T.b - .1, cheer = i === 1 ? eo(A(t, T.b, .35)) * (1 - A(t, l.t1 + .1, .3)) : i >= 4 ? 1 : 0;
    ME.pose(t, { cheer, jump: cheer * Math.abs(Math.sin(t * 7)) * .05, sad: sad ? 1 : 0, happy: sad ? 0 : 1, shock: i === 0 && t > T.tre && t < T.tre + .8 ? 1 : 0, look: i === 1 && t < T.b - .2 ? .1 : Math.max(cheer, .45), turn: i === 0 ? -.5 : 0 });
    ME.pad.visible = cheer < .5 && i <= 1; drawMini(t, T.dod);
    FR.forEach((f, j) => { const a = A(t, T.chat - .1 + j * .17, .4); f.g.visible = i >= 3 && a > 0; if (!f.g.visible) return; f.g.scale.setScalar(back(clamp(a), 2.2));
      f.pose(t, { cheer: i >= 4 ? 1 : 0, jump: (i >= 4 ? 1 : 0) * Math.abs(Math.sin(t * 7 + j * 2)) * .04, sad: 0, happy: 1, shock: 0, look: .6 }); f.pad.visible = false; });
    // Buddy coin pops out of my phone
    { const a = A(t, T.ap, .5); bCoin.visible = i === 1 && a > 0; if (bCoin.visible) { myPh.getWorldPosition(wp); const tgt = V(BX + .1, 1.1 + Math.sin(t * 2) * .02, BZ + .75); bCoin.position.copy(wp.clone().lerp(tgt, eo(clamp(a)))); bCoin.position.y += Math.sin(Math.PI * clamp(a)) * .12;
      bCoin.scale.setScalar(lerp(.06, .2, back(clamp(a), 1.8))); bCoin.rotation.set(Math.PI / 2, 0, 0); bCoin.rotateZ(TAU * 2 * eo(A(t, T.ap, 1.2)) + Math.sin(t * 1.5) * .25); } }
    const pa = i === 2 ? A(t, l.t0 - .1, .45) : 0; bigPh.visible = pa > 0; dim.material.opacity = .55 * clamp(pa); dim.visible = pa > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.tc, T.tt, T.t50, false); bScr.tx.needsUpdate = true; }
    if (i === 1 && t > T.b) coinRain(rain, t, T.b - .1, A(t, T.b, .3), W / H); else if (i === 4 && t > T.t300 - .1) coinRain(rain, t, T.t300 - .4, A(t, T.t300, .3), W / H); else if (i === 5 && t > T.rev) coinRain(rain, t, T.rev - .1, A(t, T.rev, .3), W / H); else rain.visible = false;
    bCoin.material = i === 5 ? BMAT : EMAT;
    if (i === 5) { const a = A(t, T.rev - .4, .45); bCoin.visible = a > 0; if (bCoin.visible) { const fw = V(0, 0, -1).applyQuaternion(camM.quaternion); bCoin.position.copy(camM.position).addScaledVector(fw, 1.6); bCoin.position.y += Math.sin(t * 2) * .02;
      bCoin.scale.setScalar(.8 * back(clamp(a), 1.8)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.rev - .4, 1.2)) + Math.sin(t * 1.5) * .25); } }
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    const card = (y, s, rows, tot, totCol, title) => { if (s <= 0) return; X.save(); X.translate(540, y); X.scale(s, s); X.fillStyle = '#fffaf0'; X.strokeStyle = OUT; X.lineWidth = 7; X.beginPath(); X.roundRect(-330, -170, 660, 340, 26); X.fill(); X.stroke();
      X.font = "40px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#8a7f9c'; X.fillText(title, 0, -125);
      X.font = "42px 'Lilita One'"; rows.forEach(([a, b, c], k) => { X.textAlign = 'left'; X.fillStyle = OUT; X.fillText(a, -290, -60 + k * 62); X.textAlign = 'right'; X.fillStyle = c; X.fillText(b, 290, -60 + k * 62); });
      X.fillStyle = OUT; X.fillRect(-290, 50, 580, 6); X.textAlign = 'left'; X.font = "50px 'Lilita One'"; X.fillText('Totale', -290, 110); X.textAlign = 'right'; X.fillStyle = totCol; X.font = "78px 'Lilita One'"; X.fillText(tot, 290, 110); X.restore(); };
    if (i === 0) { tag('IN PANNE', 540, 1600, A(t, .3, .3), RED, 70); card(600, back(A(t, T.mec, .35), 1.8), [['Motorino avviamento', '220 €', OUT], ['Manodopera', '80 €', OUT]], '300 €', RED, 'PREVENTIVO'); }
    if (i === 1) { if (t < T.b - .2) tag('SUL CONTO: 12 €', 540, 1600, A(t, T.dod, .3), RED, 66);
      if (t > T.b - .1) { tag('COME?', ...project(V(BX + .1, 1.27, BZ + .75), camM, FULL), A(t, T.b - .1, .3), OUT, 66, GOLD); confetti(t, T.b, 40);  } }
    if (i === 2) { neon('PASSO 1', 540, 470, 64, '#ffffff', A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
    if (i === 3) { codeCard(560, 345, .5, 1, t); neon('PASSO 2', 540, 470, 64, '#ffffff', A(t, l.t0, .3));
      FR.forEach((f, j) => { if (!f.g.visible) return; f.head.getWorldPosition(wp); const [x, y] = project(wp.add(V(0, .4, 0)), camM, FULL); tag('+50 €', x, y, A(t, T.c50 + j * .18, .3), GREEN, 44); }); }
    if (i === 4) { card(600, back(A(t, T.cin - .1, .35), 1.8) * (1 - A(t, T.rip - .2, .3)), [['Bonus iscrizione', '+50 €', GREEN], ['5 amici × 50 €', '+250 €', GREEN]], '300 €', GREEN, 'BUDDY');
      if (t > T.rip - .2) { tag('PREVENTIVO PAGATO ✓', 540, 560, A(t, T.rip - .2, .3), GREEN, 60); tag('MACCHINA RIPARATA', 540, 1600, A(t, T.rip, .3), OUT, 64, GOLD); }
      if (t > T.t300) confetti(t, T.t300, 40); }
    if (i === 5) { if (t > T.rev - .1) { tag('BUDDY', 540, 1330, A(t, T.rev - .1, .3), OUT, 140, GOLD); confetti(t, T.rev, 50); } else if (t < T.rev - .4) neon('?', 540, 960, 220, '#ffffff', A(t, l.t0, .3)); }
    if (i === 6) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(.3, 'boing'); at(T.mec, 'pop'); at(T.tre, 'snap'); at(T.dod, 'boing'); at(T.ap, 'pop'); at(T.ap + .3, 'cash'); at(T.b, 'ding');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); for (let j = 0; j < 5; j++) { at(T.chat - .1 + j * .17, 'pop'); at(T.c50 + j * .18, 'coin'); }
  at(T.cin - .1, 'pop'); at(T.t300, 'cash'); at(T.rip, 'ding'); at(T.rip + .1, 'snap'); at(wt(L[6], /link/i), 'ding');
  at(T.rev - .4, 'whoosh'); at(T.rev, 'cash'); at(T.rev + .05, 'ding'); EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); drawFac(); render(0); window.READY = true; });
});
