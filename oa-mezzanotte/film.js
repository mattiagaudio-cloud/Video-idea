// "Mezzanotte del ventiquattro dicembre. E io non ho ancora fatto i regali di Natale." — three.js living room at night: the wall clock strikes 00:00,
// snow outside, a lit tree with NOTHING under it (0 REGALI); I panic on the sofa; "negozi chiusi, zero soldi"; a friend texts me "tieni, usa il mio codice";
// generic sign-up on the phone (+50 €); I send my code to the relatives (Mamma, Zia Carla, Nonno, Cugino Luca, Zio Franco: +50 € each);
// clock spins to 01:00, gifts pop under the tree one by one, a Santa hat lands on my head, +300 €, stamp BABBO NATALE SONO IO; only then "La banca? Si chiama Buddy."; code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const EMAT = [GOLD_M, eFaceM, eFaceM], BMAT = [GOLD_M, FACE_B, FACE_B];
scene.background = new THREE.Color('#0d0a1c');

// ---------- living room at night ----------
const wpT = canvasTex(512, 512); { const g = wpT.g; g.fillStyle = '#2c4a5e'; g.fillRect(0, 0, 512, 512); g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 3;
  for (let y = 0; y < 512; y += 64) for (let x = 0; x < 512; x += 64) { const cx = x + ((y / 64) % 2) * 32 + 16, cy = y + 20; g.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 9, cy + Math.sin(a) * 9); } g.stroke(); }
  wpT.tx.wrapS = wpT.tx.wrapT = THREE.RepeatWrapping; wpT.tx.repeat.set(4, 4); }
const wallM = M('#ffffff', { map: wpT.tx, roughness: .9 });
mesh(new THREE.PlaneGeometry(7, 6), wallM, V(0, 3, -3), scene, false); [-2.9, 2.9].forEach(dx => { const w = mesh(new THREE.PlaneGeometry(8, 6), wallM, V(dx, 3, 1), scene, false); w.rotation.y = dx < 0 ? Math.PI / 2 : -Math.PI / 2; });
mesh(new THREE.BoxGeometry(7, .14, .05), M('#f4efe6'), V(0, .07, -2.97), scene, false);
const rugT = canvasTex(256, 256); { const g = rugT.g; g.fillStyle = '#9a2a35'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(255,230,190,.55)'; g.lineWidth = 6; g.strokeRect(14, 14, 228, 228); g.strokeRect(30, 30, 196, 196); }
mesh(new THREE.PlaneGeometry(2.4, 1.4), M('#ffffff', { map: rugT.tx, roughness: 1 }), V(.1, .006, -1.55), scene, false).rotation.x = -Math.PI / 2;
// window: night sky, moon, snow
const skyT = canvasTex(256, 320), WX = -1.75, WY = 1.75;
mesh(new THREE.PlaneGeometry(.9, 1.12), new THREE.MeshBasicMaterial({ map: skyT.tx }), V(WX, WY, -2.985), scene, false);
const fm = M('#f4efe6'); [[0, .6, 1.04, .08], [0, -.6, 1.04, .08], [-.49, 0, .08, 1.28], [.49, 0, .08, 1.28], [0, 0, .05, 1.2], [0, 0, .95, .05]].forEach(([x, y, w, h]) => mesh(new THREE.BoxGeometry(w, h, .08), fm, V(WX + x, WY + y, -2.95)));
mesh(new THREE.BoxGeometry(1.1, .05, .18), fm, V(WX, WY - .63, -2.9));
[-1, 1].forEach(d => mesh(new THREE.BoxGeometry(.26, 1.55, .04), M('#7a1f2a', { roughness: .95 }), V(WX + d * .66, WY - .05, -2.9)));
function drawSky(t) { const g = skyT.g, gr = g.createLinearGradient(0, 0, 0, 320); gr.addColorStop(0, '#070b24'); gr.addColorStop(1, '#253a78'); g.fillStyle = gr; g.fillRect(0, 0, 256, 320);
  g.fillStyle = '#fff6d8'; g.beginPath(); g.arc(185, 70, 26, 0, TAU); g.fill(); g.fillStyle = '#070b24'; g.beginPath(); g.arc(198, 62, 24, 0, TAU); g.fill();
  g.fillStyle = '#16204a'; for (let k = 0; k < 5; k++) g.fillRect(k * 56 - 6, 210 - hash(k + 2) * 70, 48, 200); g.fillStyle = '#ffd27a'; for (let k = 0; k < 12; k++) g.fillRect(hash(k + 5) * 240, 180 + hash(k + 8) * 110, 6, 8);
  g.fillStyle = '#eef4ff'; g.fillRect(0, 292, 256, 28);
  g.fillStyle = '#ffffff'; for (let k = 0; k < 40; k++) { const x = (hash(k) * 256 + Math.sin(t * 1.3 + k) * 10 + 256) % 256, y = (hash(k + 50) * 320 + t * (30 + hash(k + 9) * 40)) % 320; g.globalAlpha = .55 + hash(k + 3) * .45; g.beginPath(); g.arc(x, y, 1.6 + hash(k + 1) * 1.6, 0, TAU); g.fill(); }
  g.globalAlpha = 1; skyT.tx.needsUpdate = true; }
// wall clock (analog) above the sofa
const CX = -.3, CY = 2.2, clk = new THREE.Group(); clk.position.set(CX, CY, -2.94); scene.add(clk);
mesh(new THREE.CylinderGeometry(.3, .3, .06, 48), M('#5a3a22', { roughness: .4, metalness: .2 }), V(0, 0, 0), clk).rotation.x = Math.PI / 2;
const dialT = canvasTex(256, 256); function drawDial() { const g = dialT.g; g.fillStyle = '#fbf5e6'; g.beginPath(); g.arc(128, 128, 128, 0, TAU); g.fill(); g.fillStyle = '#2a1a12'; g.font = "700 30px 'JB Mono'"; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let k = 1; k <= 12; k++) { const a = k / 12 * TAU - Math.PI / 2; g.fillText(String(k), 128 + Math.cos(a) * 98, 128 + Math.sin(a) * 98); } dialT.tx.needsUpdate = true; }
mesh(new THREE.CircleGeometry(.26, 48), new THREE.MeshStandardMaterial({ map: dialT.tx, roughness: .5 }), V(0, 0, .032), clk, false);
const hand = (len, w, c, z) => { const p = new THREE.Group(); p.position.z = z; clk.add(p); mesh(new THREE.BoxGeometry(w, len, .008), M(c), V(0, len / 2 - .02, 0), p, false); return p; };
const hH = hand(.13, .022, '#1a1210', .04), hM = hand(.2, .014, '#1a1210', .045), hS = hand(.21, .006, '#d32f2f', .05);
mesh(new THREE.SphereGeometry(.018, 12, 10), M('#c8a050', { metalness: .8 }), V(0, 0, .055), clk, false);
// sofa
const SX = -.3, sofaM = M('#3f6e8c', { roughness: .85 });
mesh(new RoundedBoxGeometry(1.9, .42, .85, 4, .08), sofaM, V(SX, .27, -2.35)); mesh(new RoundedBoxGeometry(1.9, .62, .26, 4, .1), sofaM, V(SX, .72, -2.72));
[-1, 1].forEach(d => mesh(new RoundedBoxGeometry(.24, .58, .85, 4, .1), sofaM, V(SX + d * .9, .45, -2.35)));
mesh(new RoundedBoxGeometry(.42, .36, .14, 4, .07), M('#e8d6a8', { roughness: .9 }), V(SX - .62, .72, -2.55)).rotation.z = .2;
const cushT = canvasTex(128, 128); function drawCushion() { const g = cushT.g; g.fillStyle = '#c8303c'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#fff'; g.font = "90px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('*', 64, 84); cushT.tx.needsUpdate = true; }
mesh(new RoundedBoxGeometry(.4, .36, .14, 4, .07), M('#ffffff', { map: cushT.tx, roughness: .9 }), V(SX + .64, .72, -2.55)).rotation.z = -.18;
// tree (lit, nothing underneath)
const TX = 1.35, TZ = -2.25, tree = new THREE.Group(); tree.position.set(TX, 0, TZ); tree.scale.setScalar(.95); scene.add(tree);
mesh(new THREE.CylinderGeometry(.24, .2, .26, 20), M('#b8483a'), V(0, .13, 0), tree); mesh(new THREE.CylinderGeometry(.06, .07, .3, 10), M('#6b3f24'), V(0, .38, 0), tree);
const treeM = M('#2f8a52', { roughness: .8, flatShading: true });
[[.8, .8, .82], [.64, .7, 1.22], [.48, .6, 1.6], [.32, .5, 1.94]].forEach(([r, h, y]) => mesh(new THREE.ConeGeometry(r, h, 9), treeM, V(0, y, 0), tree));
const starS = new THREE.Shape(); for (let k = 0; k < 10; k++) { const r = k % 2 ? .06 : .14, a = Math.PI / 2 + k * Math.PI / 5; k ? starS.lineTo(Math.cos(a) * r, Math.sin(a) * r) : starS.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
mesh(new THREE.ExtrudeGeometry(starS, { depth: .04, bevelEnabled: true, bevelSize: .01, bevelThickness: .01 }), M('#ffc23a', { metalness: .6, roughness: .3, emissive: '#ffb000', emissiveIntensity: 2 }), V(0, 2.3, -.02), tree);
const BULBC = ['#ff3b3b', '#ffd23a', '#4cc3ff', '#7dff8a', '#ff7fd0'], bulbs = [];
for (let k = 0; k < 34; k++) { const u = k / 34, h = .5 + u * 1.55, r = (.8 * (1 - (h - .42) / 1.85)) + .02, a = u * TAU * 4.2 + .4;
  const m = new THREE.MeshStandardMaterial({ color: BULBC[k % 5], emissive: BULBC[k % 5], emissiveIntensity: 2, roughness: .3 }); mesh(new THREE.SphereGeometry(.035, 12, 10), m, V(Math.cos(a) * r, h, Math.sin(a) * r), tree, false); bulbs.push({ m, k }); }
for (let k = 0; k < 10; k++) { const u = hash(k + 40), h = .55 + u * 1.3, r = (.8 * (1 - (h - .42) / 1.85)) + .03, a = hash(k + 70) * TAU; mesh(new THREE.SphereGeometry(.05, 16, 12), M(k % 2 ? '#e8384f' : '#d9d9e8', { metalness: .8, roughness: .2 }), V(Math.cos(a) * r, h, Math.sin(a) * r), tree); }
const treeL = new THREE.PointLight('#ffcf7a', 3.2, 4, 1.5); treeL.position.set(TX - .3, 1.2, TZ + .6); scene.add(treeL);
// gifts (appear on line 4)
function gift(c, rib, s = 1) { const g = new THREE.Group(); const bm = M(c, { roughness: .5 }), rm = M(rib, { roughness: .35, metalness: .3 });
  mesh(new RoundedBoxGeometry(.32 * s, .26 * s, .32 * s, 3, .02), bm, V(0, .13 * s, 0), g); mesh(new THREE.BoxGeometry(.06 * s, .265 * s, .325 * s), rm, V(0, .13 * s, 0), g); mesh(new THREE.BoxGeometry(.325 * s, .265 * s, .06 * s), rm, V(0, .13 * s, 0), g);
  [-1, 1].forEach(d => { const bw = mesh(new THREE.TorusGeometry(.05 * s, .018 * s, 8, 16), rm, V(d * .045 * s, .29 * s, 0), g); bw.rotation.y = Math.PI / 2; bw.scale.set(1, 1, .6); bw.rotation.z = d * .5; });
  g.visible = false; scene.add(g); return g; }
const GIFTS = [[gift('#ff5d8f', '#ffd23a', 1.2), .95, -1.75], [gift('#4cc3ff', '#ffffff', 1), 1.4, -1.55], [gift('#ffc23a', '#e8384f', 1.1), 1.85, -1.8], [gift('#9b7cf0', '#7dff8a', .9), 1.15, -1.3], [gift('#7dff8a', '#ff5d8f', .8), 1.65, -1.25], [gift('#e8384f', '#ffffff', 1), .75, -1.35]];
// lights: cool moonlight + warm lamp + tree glow
const key = new THREE.DirectionalLight('#9fb8ff', .9); key.position.set(-2.4, 3.2, 1.5); key.target.position.set(0, .6, -2); scene.add(key, key.target); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -2.6, right: 2.6, top: 3, bottom: -1.5, near: .5, far: 12 }); key.shadow.bias = -.0004; key.shadow.radius = 4;
const lamp = new THREE.PointLight('#ffc78a', 2.2, 5, 1.5); lamp.position.set(-1.5, 1.6, -1.6); scene.add(lamp);
mesh(new THREE.CylinderGeometry(.02, .02, 1.4, 10), M('#2a2a2a', { metalness: .6 }), V(-1.5, .7, -2.5)); mesh(new THREE.CylinderGeometry(.12, .2, .26, 20, 1, true), M('#fff3d6', { emissive: '#ffcf8a', emissiveIntensity: .9, side: THREE.DoubleSide }), V(-1.5, 1.5, -2.5), scene, false);
const hemi = new THREE.HemisphereLight('#c8d0ff', '#4a3040', .45); scene.add(hemi); const fill = new THREE.PointLight('#ffd0b0', .8, 6, 1.5); fill.position.set(.4, 2.2, .6); scene.add(fill);
// me in a christmas jumper on the sofa
const ME = person(SX, { skin: '#f2c29b', top: '#c8303c', top2: '#f4efe6', pants: '#3a3a52', hair: '#2a1a12' }); ME.g.position.z = -2.3; ME.pad.children.forEach(c => c.visible = false);
const ph = new THREE.Group(); ME.pad.add(ph); mesh(new RoundedBoxGeometry(.1, .014, .19, 3, .008), M('#1d1a26', { roughness: .3, metalness: .3 }), V(0, 0, 0), ph);
mesh(new THREE.PlaneGeometry(.088, .175), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#cfe0ff', emissiveIntensity: 1 }), V(0, .0075, 0), ph, false).rotation.x = -Math.PI / 2;
// santa hat (drops on my head on line 4)
const hat = new THREE.Group(); ME.head.add(hat); hat.visible = false;
mesh(new THREE.ConeGeometry(.19, .36, 24), M('#d32f2f', { roughness: .8 }), V(0, .3, -.02), hat).rotation.x = -.35; mesh(new THREE.TorusGeometry(.19, .045, 12, 32), M('#ffffff', { roughness: 1 }), V(0, .14, 0), hat).rotation.x = Math.PI / 2;
mesh(new THREE.SphereGeometry(.06, 14, 12), M('#ffffff', { roughness: 1 }), V(0, .47, -.14), hat);
const COINS = [...Array(6)].map(() => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .018, 32), EMAT); c.visible = false; scene.add(c); return c; });
const rain = rainMesh(camM);
const SHOT = { clock: [V(-.2, 1.5, -.35), V(CX, 1.7, -2.94), 54], me: [V(.25, 1.45, .3), V(.35, 1.0, -2.3), 58], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50], wide: [V(.3, 1.7, 1.2), V(.25, 1.0, -2.2), 60], tree: [V(.35, 1.3, 1.3), V(1.1, .6, -1.7), 58] };

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { mez: wt(L[0], /mezzanotte/i), dic: wt(L[0], /dicembre/i), non: wt(L[0], /non/i), reg: wt(L[0], /regali/i), neg: wt(L[1], /negozi/i), zer: wt(L[1], /zero/i), scr: wt(L[1], /scrive/i), tie: wt(L[1], /tieni/i),
    tc: wt(L[2], /codice/i), tt: wt(L[2], /acquisto/i), t50: wt(L[2], /cinquanta/i), par: wt(L[3], /parenti/i), ogn: wt(L[3], /ognuno/i), me: wt(L[3], /me\./i),
    una: wt(L[4], /una/i), c300: wt(L[4], /trecento/i), pre: wt(L[4], /presi/i), bab: wt(L[4], /babbo/i), rev: wt(L[5], /buddy/i), cod: wt(L[6], /codice/i) };
  const SHOTS = [[0, 0, 'clock'], [T.non - .3, .8, 'me'], [L[1].t0 - .1, .6, 'wide'], [L[2].t0 - .15, .5, 'ui'], [L[3].t0 - .15, .6, 'wide'], [T.una - .2, .7, 'tree'], [L[5].t0 - .2, .6, 'wide']];
  function cam(t) { let p = SHOT.clock[0].clone(), q = SHOT.clock[1].clone(), f = SHOT.clock[2]; if (t < T.non - .3) p.z += t * .04; for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); } setCam(camM, [p, q, f], 1, t); }
  const meChest = V(SX, 1.0, -2.0);
  const NOTE = [['Mamma', 'fatto, tesoro!'], ['Zia Carla', 'iscritta!'], ['Nonno', 'ce l\'ho fatta!'], ['Cugino Luca', 'arrivati i 50 €!'], ['Zio Franco', 'fatto anche io']];
  let lastSky = -1;
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); setViews([{ cam: camM, ...FULL }]);
    if (Math.floor(t * 15) !== lastSky) { drawSky(t); lastSky = Math.floor(t * 15); }
    // clock: 23:59:5x → 00:00 strike, later spins to 01:00
    let mins; if (t < .9) mins = -1 / 60 * (1 - t / .9) * 6; else if (i < 4) mins = (t - .9) / 60; else mins = lerp((L[4].t0 - .9) / 60, 60, eo(clamp((t - T.una + .3) / 1.0)));
    if (i > 4) mins = 60 + (t - L[5].t0) / 60;
    const sec = t < .9 ? (60 - 6 * (1 - t / .9)) : (t - .9) * 60 % 60 + (i === 4 && t > T.una - .3 && t < T.una + .7 ? (t - T.una) * 900 : 0);
    hM.rotation.z = -mins / 60 * TAU; hH.rotation.z = -mins / 720 * TAU; hS.rotation.z = -Math.floor(sec) / 60 * TAU;
    const strike = t > .9 && t < 1.6; clk.rotation.z = strike ? Math.sin(t * 40) * .03 * (1.6 - t) : 0;
    bulbs.forEach(b => b.m.emissiveIntensity = 1.4 + Math.sin(t * 3 + b.k * 1.7) * .8);
    // gifts pop in on line 4
    GIFTS.forEach(([g, x, z], k) => { const t0 = T.pre - .5 + k * .16, a = A(t, t0, .35); g.visible = i >= 4 && a > 0; if (!g.visible) return; g.position.set(x, (1 - eo(clamp(a))) * .9, z); g.scale.setScalar(back(clamp(a), 2)); g.rotation.y = (k - 2.5) * .3; });
    hat.visible = i >= 4 && t > T.bab - .5; if (hat.visible) { const a = clamp((t - T.bab + .5) / .45); hat.position.y = (1 - eo(a)) * .9; hat.rotation.z = (1 - a) * .6 - .15; }
    const panic = i === 0 && t > T.non - .2 || (i === 1 && t < T.scr);
    const cheer = (i === 4 && t > T.c300 - .1) || i === 5 ? 1 : i === 3 ? eo(A(t, T.me - .2, .3)) : 0;
    ME.pose(t, { cheer, jump: -.12 + cheer * Math.abs(Math.sin(t * 7)) * .04, sad: panic ? 1 : 0, happy: panic ? 0 : (i >= 1 && t > T.tie - .2 ? 1 : 0), shock: panic && i === 0 ? 1 : 0, look: i === 1 && t > T.scr ? 0 : i === 2 ? 0 : .6, turn: i === 0 && t < T.reg ? -.35 : 0 });
    ME.g.position.x = SX + (panic && i === 0 ? Math.sin(t * 30) * .006 : 0); ME.pad.visible = cheer < .5 && ((i === 1 && t > T.scr - .2) || i === 2 || i === 3);
    // coins from relatives (line 3)
    COINS.forEach((c, k) => { const t0 = T.ogn + k * .35, u = clamp((t - t0) / .6); c.visible = i === 3 && k < 5 && t > t0 && u < 1; if (!c.visible) return; c.position.copy(V(1.6 - k * .25, 2.1, -1.6).lerp(meChest, eo(u))); c.position.y += Math.sin(Math.PI * u) * .2; c.quaternion.copy(camM.quaternion); c.rotateX(Math.PI / 2); c.rotateY(t * 5 + k); });
    // big phone: friend's chat (line 1) / sign-up (line 2)
    const pa1 = i === 1 ? A(t, T.scr - .1, .4) : 0, pa2 = i === 2 ? A(t, l.t0 - .1, .45) : 0, pa = Math.max(pa1, pa2);
    bigPh.visible = pa > 0; dim.visible = pa > 0; dim.material.opacity = .5 * clamp(pa);
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .04, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .06, (1 - clamp(pa)) * .2);
      if (i === 1) chat(bScr.g, t); else scrSteps(bScr.g, t, T.tc, T.tt, T.t50, false); bScr.tx.needsUpdate = true; }
    bCoin.material = BMAT; bCoin.visible = false;
    if (i === 5) { const a = A(t, T.rev - .4, .45); bCoin.visible = a > 0; if (bCoin.visible) { const fw = V(0, 0, -1).applyQuaternion(camM.quaternion); bCoin.position.copy(camM.position).addScaledVector(fw, 1.6); bCoin.position.y += Math.sin(t * 2) * .02;
      bCoin.scale.setScalar(.8 * back(clamp(a), 1.8)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.rev - .4, 1.2)) + Math.sin(t * 1.5) * .25); } }
    if (i === 4 && t > T.c300 - .1) coinRain(rain, t, T.c300 - .4, A(t, T.c300, .3), W / H); else if (i === 5 && t > T.rev) coinRain(rain, t, T.rev - .1, A(t, T.rev, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    snow(t, i === 0 ? 1 : .5);
    if (i === 0) { const s = back(A(t, .85, .3), 2.4); if (t > .85) { X.save(); X.translate(540, 1000); X.rotate(Math.sin(t * 25) * .04 * clamp(1.6 - t)); X.scale(s, s); neon('00:00', 0, 0, 190, '#ff4a4a', 1); X.restore(); }
      tag('24 DICEMBRE', 540, 1130, A(t, T.dic - .1, .3), OUT, 64, GOLD);
      if (t > T.reg - .2) { const a = A(t, T.reg - .2, .3), s2 = back(clamp(a), 2.2); X.save(); X.translate(700, 1560); X.scale(s2, s2); X.font = "110px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 16; X.strokeStyle = OUT; X.strokeText('0 REGALI', 0, 0); X.fillStyle = RED; X.fillText('0 REGALI', 0, 0); X.restore(); } }
    if (i === 1 && t < T.scr - .1) { shutter(540, 1320, A(t, T.neg - .1, .35), t); tag('ZERO SOLDI', 540, 1640, A(t, T.zer - .1, .3), RED, 70); }
    if (i === 2) { neon('MI ISCRIVO', 540, 470, 64, GREEN, A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
    if (i === 3) { codeCard(560, 345, .5, 1, t); notes(t); }
    if (i === 4) { const v = t < T.c300 ? 0 : 300 * eo(clamp((t - T.c300) / .6)); if (t > T.c300 - .2) tag('+' + Math.round(v / 10) * 10 + ' €', 540, 560, A(t, T.c300 - .2, .3), GREEN, 96); if (t > T.c300) confetti(t, T.c300, 40);
      tag('ORE 01:00', 540, 1760, A(t, T.una, .3), OUT, 56, GOLD); if (t > T.bab - .2) stamp('BABBO NATALE SONO IO', 540, 740, A(t, T.bab - .1, .25), '#d32f2f'); }
    if (i === 5) { if (t > T.rev - .1) { tag('BUDDY', 540, 1330, A(t, T.rev - .1, .3), OUT, 140, GOLD); confetti(t, T.rev, 50); } else if (t < T.rev - .4) neon('?', 540, 960, 220, '#ffffff', A(t, l.t0, .3)); }
    if (i === 6) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  function snow(t, a) { X.save(); X.fillStyle = '#ffffff'; for (let k = 0; k < 46; k++) { const u = (t * (.05 + hash(k) * .05) + hash(k + 7)) % 1, x = (hash(k + 3) * 1080 + Math.sin(t + k) * 30), y = u * 1920; X.globalAlpha = a * (.35 + hash(k + 11) * .45); X.beginPath(); X.arc(x, y, 3 + hash(k + 5) * 5, 0, TAU); X.fill(); } X.restore(); }
  function shutter(x, y, a, t) { if (a <= 0) return; const s = back(clamp(a), 2); X.save(); X.translate(x, y); X.scale(s, s);
    X.fillStyle = '#f4efe6'; X.strokeStyle = OUT; X.lineWidth = 8; X.beginPath(); X.roundRect(-300, -190, 600, 380, 26); X.fill(); X.stroke();
    X.fillStyle = '#d32f2f'; X.beginPath(); X.roundRect(-300, -190, 600, 90, [26, 26, 0, 0]); X.fill(); X.stroke(); X.font = "56px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#fff'; X.fillText('NEGOZI', 0, -142);
    const d = eo(clamp(a * 1.2)); X.fillStyle = '#8a8a99'; for (let k = 0; k < 7; k++) { const yy = -100 + k * 40 * d; X.fillRect(-260, yy, 520, 30 * d); }
    X.fillStyle = '#fff'; X.strokeStyle = OUT; X.lineWidth = 6; X.beginPath(); X.roundRect(-150, 30, 300, 90, 16); X.fill(); X.stroke(); X.fillStyle = RED; X.font = "64px 'Lilita One'"; X.fillText('CHIUSO', 0, 78); X.restore(); }
  function chat(g, t) { rrect(g, 0, 0, 540, 1080, 0, '#efe7dc'); rrect(g, 0, 0, 540, 130, 0, '#2a7a5a'); g.fillStyle = '#9fd8b8'; g.beginPath(); g.arc(70, 72, 38, 0, TAU); g.fill(); T2(g, 'M', 70, 76, 44, '#1d4a36');
    T2(g, 'Marco', 130, 62, 40, '#fff', 'left'); T2(g, 'online', 130, 100, 24, '#cfeede', 'left', 'JB Mono'); T2(g, '00:03', 470, 72, 26, '#cfeede', 'right', 'JB Mono');
    const b1 = A(t, T.scr + .1, .3), b2 = A(t, T.tie - .1, .3), b3 = A(t, T.tie + .5, .3);
    if (b1 > 0) { g.globalAlpha = clamp(b1); rrect(g, 30, 200, 380, 100, 24, '#ffffff'); T2(g, 'Ancora senza regali?', 50, 252, 28, '#222', 'left'); g.globalAlpha = 1; }
    if (b2 > 0) { g.globalAlpha = clamp(b2); rrect(g, 30, 330, 440, 100, 24, '#ffffff'); T2(g, 'Tieni, usa il mio codice', 50, 382, 28, '#222', 'left'); g.globalAlpha = 1; }
    if (b3 > 0) { const s = back(clamp(b3), 2); g.save(); g.translate(250, 560); g.scale(s, s); rrect(g, -220, -90, 440, 180, 26, '#ffffff'); g.strokeStyle = '#2a7a5a'; g.lineWidth = 5; g.setLineDash([12, 8]); g.strokeRect(-190, -40, 380, 100); g.setLineDash([]);
      T2(g, 'CODICE AMICO', 0, -62, 24, '#8a8a99', 'center', 'JB Mono'); T2(g, '••••••••••', 0, 12, 52, '#2a7a5a'); g.restore(); }
    rrect(g, 20, 980, 500, 76, 38, '#ffffff'); T2(g, 'Messaggio', 60, 1020, 26, '#aaa', 'left'); }
  function notes(t) { NOTE.forEach(([n, m], k) => { const t0 = T.par + k * .4, a = A(t, t0, .35); if (a <= 0) return; const y = 1150 + k * 120, s = back(clamp(a), 2); X.save(); X.translate(540, y); X.scale(s, s);
    X.fillStyle = 'rgba(255,255,255,.96)'; X.strokeStyle = OUT; X.lineWidth = 5; X.beginPath(); X.roundRect(-420, -50, 840, 100, 30); X.fill(); X.stroke(); X.fillStyle = ['#d32f2f', '#22b462', '#e8a02a', '#7a5cff', '#2f9fd8'][k]; X.beginPath(); X.arc(-360, 0, 34, 0, TAU); X.fill();
    X.font = "40px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#fff'; X.fillText(n[0], -360, 3); X.textAlign = 'left'; X.fillStyle = OUT; X.font = "34px 'Lilita One'"; X.fillText(n + ': ' + m, -305, 2); X.textAlign = 'right'; X.fillStyle = '#22b462'; X.font = "40px 'Lilita One'"; if (t > T.ogn + k * .35 + .6) X.fillText('+50 €', 395, 2); X.restore(); }); }
  function stamp(s, x, y, a, col) { if (a <= 0) return; const k = lerp(2.2, 1, eo(clamp(a))); X.save(); X.translate(x, y); X.rotate(-.08); X.scale(k, k); X.globalAlpha = clamp(a * 2); X.font = "72px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle';
    const w = X.measureText(s).width + 70; X.fillStyle = 'rgba(255,255,255,.9)'; X.beginPath(); X.roundRect(-w / 2, -66, w, 132, 20); X.fill(); X.strokeStyle = col; X.lineWidth = 12; X.stroke(); X.fillStyle = col; X.fillText(s, 0, 6); X.restore(); }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(.85, 'snap'); at(T.dic - .1, 'pop'); at(T.reg - .2, 'thud'); at(T.neg - .1, 'boing'); at(T.zer - .1, 'pop'); at(T.scr - .1, 'pop'); at(T.tie - .1, 'ding'); at(T.tie + .5, 'pop');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); for (let k = 0; k < 5; k++) { at(T.par + k * .4, 'ding'); at(T.ogn + k * .35 + .6, 'coin'); }
  at(T.una - .3, 'whoosh'); for (let k = 0; k < 6; k++) at(T.pre - .5 + k * .16, 'pop'); at(T.c300, 'cash'); at(T.bab - .5, 'boing'); at(T.bab - .1, 'snap'); at(T.rev - .4, 'whoosh'); at(T.rev, 'cash'); at(T.rev + .05, 'ding'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); drawDial(); drawCushion(); drawSky(0); render(0); window.READY = true; });
});
