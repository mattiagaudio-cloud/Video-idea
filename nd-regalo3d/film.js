// 3D (three.js) version of "Luca non ha soldi per il regalo": a cozy Christmas living room at 23:40 on 23 December,
// Luca on the sofa with 12 € on his account, falling gifts with crossed-out prices, a Buddy code from a friend,
// +50 €, the group chat (+50 € per friend, up to 5.000 €), gifts under the tree. 2D overlay = captions and tags.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette, CODE } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon, euro, bar } from './promo.js';

// ---------- renderer ----------
const gc = document.getElementById('g'), PW = innerWidth || W, PH = innerHeight || H;
const R = new THREE.WebGLRenderer({ canvas: gc, antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(PW, PH, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.0; R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#2a1626');
const pm = new THREE.PMREMGenerator(R); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .35;
const cam = new THREE.PerspectiveCamera(50, PW / PH, .02, 60); scene.add(cam);
const comp = new EffectComposer(R); comp.addPass(new RenderPass(scene, cam));
const bloom = new UnrealBloomPass(new THREE.Vector2(PW / 2, PH / 2), .42, .45, 1.0); comp.addPass(bloom); comp.addPass(new OutputPass());

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .65, ...o });
function mesh(g, m, p, parent = scene, sh = true) { const o = new THREE.Mesh(g, m); if (p) o.position.copy(p); o.castShadow = sh; o.receiveShadow = true; parent.add(o); return o; }
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return { c, g, tx, draw }; }

// ---------- lights ----------
scene.add(new THREE.HemisphereLight('#ffd9c2', '#3a2030', .4));
const key = new THREE.DirectionalLight('#ffe2c4', 2.2); key.position.set(2.5, 4.5, 3); key.target.position.set(0, .6, -2); scene.add(key, key.target);
key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -2, near: .5, far: 12 }); key.shadow.bias = -.0004; key.shadow.radius = 4;
const lampL = new THREE.PointLight('#ffb36b', 6, 5, 1.6); lampL.position.set(-1.45, 1.55, -2.45); scene.add(lampL);
const treeL = new THREE.PointLight('#ffcf7a', 0, 4, 1.5); treeL.position.set(1.0, 1.2, -1.7); scene.add(treeL);
const winL = new THREE.PointLight('#7fa8ff', 2.5, 4, 1.5); winL.position.set(-0.9, 1.9, -2.5); scene.add(winL);
const fillL = new THREE.PointLight('#ff9fc8', 1.5, 6, 1.5); fillL.position.set(-1.5, 2.2, .5); scene.add(fillL);

// ---------- room ----------
const floorT = canvasTex(1024, 1024); { const g = floorT.g; g.fillStyle = '#8a5236'; g.fillRect(0, 0, 1024, 1024); for (let r = 0; r < 8; r++) { const off = (r % 2) * 300; for (let k = -1; k < 3; k++) { g.fillStyle = `hsl(20,${38 + hash(r * 7 + k) * 10}%,${30 + hash(r * 3 + k) * 8}%)`; g.fillRect(off + k * 600 + 3, r * 128 + 3, 594, 122); } } }
floorT.tx.wrapS = floorT.tx.wrapT = THREE.RepeatWrapping; floorT.tx.repeat.set(3, 3);
mesh(new THREE.PlaneGeometry(12, 12), M('#ffffff', { map: floorT.tx, roughness: .55 }), V(0, 0, 0), scene, false).rotation.x = -Math.PI / 2;
const wallT = canvasTex(512, 512); { const g = wallT.g; g.fillStyle = '#7a3e62'; g.fillRect(0, 0, 512, 512); g.fillStyle = 'rgba(255,220,240,.07)'; for (let x = 0; x < 512; x += 64) g.fillRect(x, 0, 26, 512); g.fillStyle = 'rgba(255,230,200,.12)'; for (let y = 32; y < 512; y += 128) for (let x = 45; x < 512; x += 128) { g.beginPath(); g.arc(x + (y % 256 ? 64 : 0), y, 6, 0, TAU); g.fill(); } }
wallT.tx.wrapS = wallT.tx.wrapT = THREE.RepeatWrapping; wallT.tx.repeat.set(6, 3);
mesh(new THREE.PlaneGeometry(12, 6), M('#ffffff', { map: wallT.tx, roughness: .9 }), V(0, 3, -3), scene, false);
mesh(new THREE.BoxGeometry(12, .16, .05), M('#f2e3d0'), V(0, .08, -2.97), scene, false);
// side walls so wide shots never see the void
[-2.6, 2.6].forEach(x => { const w = mesh(new THREE.PlaneGeometry(8, 6), M('#ffffff', { map: wallT.tx, roughness: .9 }), V(x, 3, 1), scene, false); w.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; });
// rug
const rugT = canvasTex(512, 512); { const g = rugT.g; g.fillStyle = '#f28cb3'; g.fillRect(0, 0, 512, 512); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 10; g.beginPath(); g.arc(256, 256, 200, 0, TAU); g.stroke(); g.beginPath(); g.arc(256, 256, 160, 0, TAU); g.stroke(); }
const rug = mesh(new THREE.CircleGeometry(1, 64), M('#ffffff', { map: rugT.tx, roughness: 1 }), V(-.1, .006, -1.2), scene, false); rug.rotation.x = -Math.PI / 2; rug.scale.set(1.5, .9, 1);
// window with falling snow (canvas texture redrawn each frame)
const winT = canvasTex(512, 640);
function drawWin(t) { const g = winT.g; const sky = g.createLinearGradient(0, 0, 0, 640); sky.addColorStop(0, '#0b1236'); sky.addColorStop(1, '#2e4488'); g.fillStyle = sky; g.fillRect(0, 0, 512, 640);
  g.fillStyle = '#f2f0ff'; g.beginPath(); g.arc(380, 110, 46, 0, TAU); g.fill(); g.fillStyle = '#0d1640'; g.beginPath(); g.arc(398, 98, 42, 0, TAU); g.fill();
  g.fillStyle = '#1b2454'; for (let k = 0; k < 6; k++) g.fillRect(k * 90, 470 - hash(k) * 120, 70, 300); g.fillStyle = '#ffd27a'; for (let k = 0; k < 14; k++) g.fillRect(hash(k + 5) * 500, 400 + hash(k + 8) * 160, 12, 16);
  g.fillStyle = '#eef3ff'; g.beginPath(); g.ellipse(256, 650, 360, 80, 0, 0, TAU); g.fill();
  g.fillStyle = '#ffffff'; for (let k = 0; k < 70; k++) { const x = (hash(k) * 512 + Math.sin(t * 1.3 + k) * 16 + 512) % 512, y = (hash(k + 50) * 640 + t * (50 + hash(k + 9) * 70)) % 640; g.globalAlpha = .55 + hash(k + 3) * .45; g.beginPath(); g.arc(x, y, 2.5 + hash(k + 7) * 4, 0, TAU); g.fill(); } g.globalAlpha = 1; winT.tx.needsUpdate = true; }
const WX = -0.95, WY = 1.95;
mesh(new THREE.PlaneGeometry(.9, 1.12), new THREE.MeshBasicMaterial({ map: winT.tx }), V(WX, WY, -2.985), scene, false);
const frameM = M('#f4e7d4'); [[0, .6, 1.04, .08], [0, -.6, 1.04, .08], [-.49, 0, .08, 1.28], [.49, 0, .08, 1.28], [0, 0, .05, 1.2], [0, 0, .95, .05]].forEach(([x, y, w, h]) => mesh(new THREE.BoxGeometry(w, h, .08), frameM, V(WX + x, WY + y, -2.95)));
mesh(new THREE.BoxGeometry(1.15, .06, .2), frameM, V(WX, WY - .66, -2.9));
// floor lamp
mesh(new THREE.CylinderGeometry(.18, .2, .04, 24), M('#2b2230'), V(-1.45, .02, -2.45)); mesh(new THREE.CylinderGeometry(.018, .018, 1.4, 8), M('#2b2230'), V(-1.45, .72, -2.45));
mesh(new THREE.CylinderGeometry(.16, .26, .32, 24, 1, true), M('#ffe0b0', { emissive: '#ffb860', emissiveIntensity: 1.6, side: THREE.DoubleSide }), V(-1.45, 1.55, -2.45), scene, false);
// wall clock: red digital 23:40
const clkT = canvasTex(512, 200);
function drawClock(t) { const g = clkT.g; g.fillStyle = '#120a0e'; g.fillRect(0, 0, 512, 200); g.font = "700 150px 'JB Mono'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ff2b2b';
  g.fillText('23', 140, 106); g.fillText('40', 372, 106); if (Math.floor(t * 2) % 2 === 0) g.fillText(':', 256, 96); clkT.tx.needsUpdate = true; }
const clock = new THREE.Group(); clock.position.set(.2, 2.85, -2.94); scene.add(clock);
mesh(new RoundedBoxGeometry(.92, .42, .08, 4, .04), M('#1d1418', { roughness: .4 }), V(0, 0, 0), clock);
mesh(new THREE.PlaneGeometry(.82, .32), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffffff', emissiveMap: clkT.tx, emissiveIntensity: 2.6 }), V(0, 0, .042), clock, false);

// ---------- sofa ----------
const sofaM = M('#3f8a62', { roughness: .85 }), sofaM2 = M('#4b9c70', { roughness: .85 });
const SX = -0.3, SZ = -2.3;
mesh(new RoundedBoxGeometry(2.1, .3, .95, 4, .08), sofaM, V(SX, .2, SZ));
[-.5, .5].forEach(dx => mesh(new RoundedBoxGeometry(1.0, .18, .86, 4, .08), sofaM2, V(SX + dx, .43, SZ + .04)));
mesh(new RoundedBoxGeometry(2.1, .75, .26, 4, .1), sofaM, V(SX, .78, SZ - .36));
[-1.0, 1.0].forEach(dx => mesh(new RoundedBoxGeometry(.24, .56, .98, 4, .1), sofaM, V(SX + dx, .5, SZ)));
mesh(new RoundedBoxGeometry(.38, .36, .14, 4, .06), M('#ffd23a', { roughness: .9 }), V(SX + .62, .72, SZ - .18)).rotation.z = .2;
[-.95, .95].forEach(dx => [-.4, .4].forEach(dz => mesh(new THREE.CylinderGeometry(.03, .025, .1, 8), M('#2b2018'), V(SX + dx, .03, SZ + dz))));

// ---------- tree ----------
const TX = 1.05, TZ = -2.35, tree = new THREE.Group(); tree.position.set(TX, 0, TZ); scene.add(tree);
mesh(new THREE.CylinderGeometry(.24, .2, .26, 20), M('#b8483a'), V(0, .13, 0), tree);
mesh(new THREE.CylinderGeometry(.06, .07, .3, 10), M('#6b3f24'), V(0, .38, 0), tree);
const treeM = M('#2f8a52', { roughness: .8, flatShading: true });
[[.8, .8, .82], [.64, .7, 1.22], [.48, .6, 1.6], [.32, .5, 1.94]].forEach(([r, h, y]) => mesh(new THREE.ConeGeometry(r, h, 9), treeM, V(0, y, 0), tree));
const starS = new THREE.Shape(); for (let k = 0; k < 10; k++) { const r = k % 2 ? .06 : .14, a = Math.PI / 2 + k * Math.PI / 5; k ? starS.lineTo(Math.cos(a) * r, Math.sin(a) * r) : starS.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
const starM = M('#ffc23a', { metalness: .6, roughness: .3, emissive: '#ffb000', emissiveIntensity: .2 });
const star = mesh(new THREE.ExtrudeGeometry(starS, { depth: .04, bevelEnabled: true, bevelSize: .01, bevelThickness: .01 }), starM, V(0, 2.3, -.02), tree);
const BULBC = ['#ff3b3b', '#ffd23a', '#4cc3ff', '#7dff8a', '#ff7fd0'], bulbs = [];
for (let k = 0; k < 34; k++) { const u = k / 34, h = .5 + u * 1.55, r = (.8 * (1 - (h - .42) / 1.85)) + .02, a = u * TAU * 4.2 + .4;
  const m = new THREE.MeshStandardMaterial({ color: '#555', emissive: BULBC[k % 5], emissiveIntensity: 0, roughness: .3 }); const b = mesh(new THREE.SphereGeometry(.035, 12, 10), m, V(Math.cos(a) * r, h, Math.sin(a) * r), tree, false); bulbs.push({ b, m, k }); }
for (let k = 0; k < 10; k++) { const u = hash(k + 40), h = .55 + u * 1.3, r = (.8 * (1 - (h - .42) / 1.85)) + .03, a = hash(k + 70) * TAU; mesh(new THREE.SphereGeometry(.05, 16, 12), M(k % 2 ? '#e8384f' : '#d9d9e8', { metalness: .8, roughness: .2 }), V(Math.cos(a) * r, h, Math.sin(a) * r), tree); }

// ---------- gifts ----------
function gift(c, rib, s = 1) { const g = new THREE.Group(); const bm = M(c, { roughness: .5 }), rm = M(rib, { roughness: .35, metalness: .3 });
  mesh(new RoundedBoxGeometry(.32 * s, .26 * s, .32 * s, 3, .02), bm, V(0, .13 * s, 0), g); mesh(new THREE.BoxGeometry(.06 * s, .265 * s, .325 * s), rm, V(0, .13 * s, 0), g); mesh(new THREE.BoxGeometry(.325 * s, .265 * s, .06 * s), rm, V(0, .13 * s, 0), g);
  [-1, 1].forEach(d => { const bw = mesh(new THREE.TorusGeometry(.05 * s, .018 * s, 8, 16), rm, V(d * .045 * s, .29 * s, 0), g); bw.rotation.y = Math.PI / 2; bw.scale.set(1, 1, .6); bw.rotation.z = d * .5; });
  g.visible = false; scene.add(g); return g; }
const FALL = [{ g: gift('#9b7cf0', '#ffd23a'), x: -.38, z: -1.0, name: 'Profumo', price: '59 €', dy: 300 }, { g: gift('#4cc3ff', '#ffffff'), x: .05, z: -.7, name: 'Cuffie', price: '89 €', dy: 230 }, { g: gift('#ff5d8f', '#ffd23a'), x: .36, z: -1.2, name: 'Borsa', price: '120 €', dy: 370 }];
const UNDER = [gift('#ff5d8f', '#ffd23a', 1.1), gift('#4cc3ff', '#ffffff', .9), gift('#ffc23a', '#e8384f', 1), gift('#9b7cf0', '#7dff8a', .8)];
const UPOS = [[.55, -1.7], [.88, -1.5], [1.18, -1.8], [.8, -1.98]];

// ---------- Luca ----------
const LX = -0.45, LZ = -2.3;
const skinM = M('#f2c29b', { roughness: .55 }), hoodM = M('#d94a4a', { roughness: .8 }), pantM = M('#34466e', { roughness: .85 }), hairM = M('#4a2c1d', { roughness: .7 }), shoeM = M('#ffffff', { roughness: .6 });
const luca = new THREE.Group(); scene.add(luca);
mesh(new THREE.CapsuleGeometry(.2, .3, 8, 20), hoodM, V(LX, .88, LZ), luca).scale.set(1.05, 1, .8);
mesh(new THREE.SphereGeometry(.15, 16, 12), M('#b53a3a'), V(LX, 1.08, LZ - .1), luca).scale.set(1.2, .6, .8);
mesh(new THREE.BoxGeometry(.2, .1, .02), M('#b53a3a'), V(LX, .78, LZ + .165), luca);
const head = new THREE.Group(); head.position.set(LX, 1.3, LZ); luca.add(head);
mesh(new THREE.SphereGeometry(.2, 32, 24), skinM, V(0, 0, 0), head);
const hair = mesh(new THREE.SphereGeometry(.212, 32, 16, 0, TAU, 0, 1.3), hairM, V(0, .01, -.01), head); hair.rotation.x = -.45;
mesh(new THREE.SphereGeometry(.07, 12, 10), hairM, V(-.06, .17, .1), head).scale.set(1.4, .6, 1);
[-1, 1].forEach(d => mesh(new THREE.SphereGeometry(.045, 12, 10), skinM, V(d * .195, -.01, 0), head));
const eyes = [-1, 1].map(d => { const e = mesh(new THREE.SphereGeometry(.042, 16, 12), M('#ffffff', { roughness: .2 }), V(d * .072, .03, .17), head, false); e.scale.z = .6; mesh(new THREE.SphereGeometry(.024, 12, 10), M('#1a1420', { roughness: .1 }), V(d * .072, .025, .198), head, false); return e; });
const brows = [-1, 1].map(d => mesh(new THREE.BoxGeometry(.07, .016, .02), hairM, V(d * .072, .1, .185), head, false));
mesh(new THREE.SphereGeometry(.03, 12, 10), M('#e8a882'), V(0, -.025, .2), head, false);
const mouth = mesh(new THREE.TorusGeometry(.045, .011, 8, 20, Math.PI), M('#6a2630'), V(0, -.09, .182), head, false);
const mouthO = mesh(new THREE.SphereGeometry(.03, 12, 10), M('#4a1620'), V(0, -.095, .182), head, false); mouthO.scale.set(1, 1.3, .5);
const cheeks = [-1, 1].map(d => { const c = mesh(new THREE.SphereGeometry(.03, 12, 8), new THREE.MeshStandardMaterial({ color: '#ff8f9a', transparent: true, opacity: .5 }), V(d * .12, -.05, .16), head, false); c.scale.z = .3; return c; });
// legs (sitting)
[-1, 1].forEach(d => { const hip = V(LX + d * .1, .6, LZ), knee = V(LX + d * .12, .58, LZ + .45), ank = V(LX + d * .13, .12, LZ + .52);
  bone(mesh(new THREE.CylinderGeometry(.085, .08, 1, 14), pantM, null, luca), hip, knee); bone(mesh(new THREE.CylinderGeometry(.075, .07, 1, 14), pantM, null, luca), knee, ank);
  mesh(new THREE.SphereGeometry(.085, 14, 10), pantM, knee, luca); mesh(new RoundedBoxGeometry(.13, .09, .24, 3, .04), shoeM, V(ank.x, .05, ank.z + .05), luca); });
function bone(m, a, b) { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).addScaledVector(d, .5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return m; }
const arms = [-1, 1].map(d => ({ d, up: mesh(new THREE.CylinderGeometry(.062, .056, 1, 12), hoodM, null, luca), lo: mesh(new THREE.CylinderGeometry(.056, .05, 1, 12), hoodM, null, luca),
  sh: mesh(new THREE.SphereGeometry(.066, 12, 10), hoodM, null, luca), el: mesh(new THREE.SphereGeometry(.058, 12, 10), hoodM, null, luca), hand: mesh(new THREE.SphereGeometry(.055, 14, 10), skinM, null, luca) }));
const PHONE_HOLD = V(LX + .02, .98, LZ + .36), PN = V(0, .93, -.36).normalize(), PU = V(0, .36, .93).normalize(), PX = PU.clone().cross(PN);
const PQ = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(PX, PU, PN));
// small phone in his hands
const sPh = new THREE.Group(); luca.add(sPh);
mesh(new RoundedBoxGeometry(.1, .2, .014, 3, .008), M('#1d1a26', { roughness: .3, metalness: .3 }), V(0, 0, 0), sPh);
const sScr = canvasTex(540, 1080); const sScrM = new THREE.MeshBasicMaterial({ map: sScr.tx, color: '#e6e6e6' }); mesh(new THREE.PlaneGeometry(.09, .186), sScrM, V(0, 0, .0075), sPh, false);
const sGlow = new THREE.PointLight('#9fd4ff', .18, .5, 2); 
function poseLuca(t, P) { // P: {cheer 0..1, jump, sad 0..1, happy 0..1, shock 0..1, look 0..1}
  luca.position.y = P.jump || 0; head.rotation.x = lerp(.28, -.05, P.look); head.rotation.z = Math.sin(t * 1.3) * .03 * (1 - P.cheer) + P.cheer * Math.sin(t * 7) * .06;
  const sh = (d) => V(LX + d * .22, 1.05, LZ), chHand = (d) => V(LX + d * .38, 1.55, LZ + .06 + Math.sin(t * 7 + d) * .02);
  const hold = (d) => PHONE_HOLD.clone().addScaledVector(PU, -.085).addScaledVector(PX, d * .05).addScaledVector(PN, -.03);
  arms.forEach(a => { const s = sh(a.d), h = hold(a.d).lerp(chHand(a.d), P.cheer), mid = s.clone().lerp(h, .5), dir = h.clone().sub(s), len = dir.length(); dir.normalize();
    let bend = V(a.d * lerp(.4, 1, P.cheer), lerp(-1, -.2, P.cheer), lerp(-.3, 0, P.cheer)); bend.addScaledVector(dir, -bend.dot(dir)).normalize();
    const el = mid.addScaledVector(bend, Math.sqrt(Math.max(.0004, .27 * .27 - (len / 2) ** 2)));
    a.sh.position.copy(s); a.el.position.copy(el); a.hand.position.copy(h); bone(a.up, s, el); bone(a.lo, el, h); });
  const ph = PHONE_HOLD.clone().lerp(chHand(1).add(V(0, .12, 0)), P.cheer); sPh.position.copy(ph); sPh.lookAt(V(LX + 1, 2.2, 2)); const qc = sPh.quaternion.clone(); sPh.quaternion.copy(PQ).slerp(qc, P.cheer);
  const sad = P.sad * (1 - P.happy); brows[0].rotation.z = lerp(.3 * sad, -.15, P.happy); brows[1].rotation.z = -brows[0].rotation.z; brows.forEach(b => b.position.y = .1 + P.shock * .03 + P.happy * .01);
  mouth.visible = P.shock < .5; mouthO.visible = !mouth.visible; mouth.rotation.z = P.happy > .5 ? Math.PI : 0; mouth.position.y = P.happy > .5 ? -.065 : -.1; const ms = P.happy > .5 ? 1.25 : .75; mouth.scale.set(ms, P.happy > .5 ? 1.1 : .6, 1);
  eyes.forEach(e => { e.scale.y = P.happy > .5 ? .55 : 1 + P.shock * .25; }); cheeks.forEach(c => c.visible = P.happy > .5); }

// ---------- phone screens (2D canvas UI) ----------
function rrect(g, x, y, w, h, r, c) { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }
function T2(g, s, x, y, px, c, al = 'center', f = 'Lilita One') { g.font = `${px}px '${f}'`; g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function scrBank(g, t, tz) { rrect(g, 0, 0, 540, 1080, 0, '#f6f3fa'); rrect(g, 0, 0, 540, 220, 0, '#5b6b8c'); T2(g, '23:41', 270, 50, 30, 'rgba(255,255,255,.8)'); T2(g, 'Il mio conto', 270, 140, 56, '#fff');
  T2(g, 'Saldo disponibile', 270, 320, 40, '#8a7f9c'); const v = lerp(312.4, 12, eo(A(t, tz - .7, .8))); T2(g, v.toFixed(2).replace('.', ',') + ' €', 270, 430, 118, v < 20 ? '#e8384f' : OUT);
  [['Affitto', '-250,00'], ['Bollette', '-38,40'], ['Spesa', '-12,00']].forEach((r, j) => { const a = clamp(A(t, tz - .7 + j * .15, .25)); if (a <= 0) return; g.globalAlpha = a; rrect(g, 40, 560 + j * 120, 460, 96, 22, '#ece6f4'); T2(g, r[0], 70, 608 + j * 120, 40, OUT, 'left'); T2(g, r[1] + ' €', 470, 608 + j * 120, 40, '#e8384f', 'right'); g.globalAlpha = 1; }); }
function scrNotif(g, t, tn) { const gr = g.createLinearGradient(0, 0, 0, 1080); gr.addColorStop(0, '#2a3a7a'); gr.addColorStop(1, '#7a3e62'); g.fillStyle = gr; g.fillRect(0, 0, 540, 1080); T2(g, '23:42', 270, 230, 130, '#fff'); T2(g, 'martedì 23 dicembre', 270, 320, 34, 'rgba(255,255,255,.8)');
  const a = clamp(A(t, tn, .3)); if (a > 0) { g.save(); g.translate(270, 520); g.scale(back(a, 2), back(a, 2)); rrect(g, -240, -110, 480, 220, 34, 'rgba(255,255,255,.92)'); rrect(g, -210, -80, 70, 70, 35, '#ff6f91'); T2(g, 'M', -175, -44, 40, '#fff'); T2(g, 'Marco', -120, -60, 38, OUT, 'left'); T2(g, 'ora', 210, -60, 28, '#8a7f9c', 'right'); T2(g, 'Ti mando un codice Buddy 🎁', -210, 10, 34, OUT, 'left'); T2(g, CODE, -210, 66, 32, '#4a6cf7', 'left', 'JB Mono'); g.restore(); } }
function scrSteps(g, t, tc, tt, t50) { rrect(g, 0, 0, 540, 1080, 0, '#fffaf0'); rrect(g, 0, 0, 540, 220, 0, '#ffd23a'); g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.arc(110, 120, 48, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.stroke(); T2(g, 'B', 110, 124, 60, OUT); T2(g, 'Buddy', 300, 122, 80, OUT);
  T2(g, 'Codice amico', 60, 300, 40, '#8a7f9c', 'left'); rrect(g, 40, 340, 460, 100, 22, '#fff'); g.strokeStyle = '#d8cfe6'; g.lineWidth = 4; g.strokeRect(42, 342, 456, 96); T2(g, CODE.slice(0, Math.floor(clamp((t - tc) * 4) * CODE.length)), 250, 392, 38, OUT, 'center', 'JB Mono');
  if (t > tc + 1.1) { rrect(g, 440, 365, 50, 50, 25, GREEN); T2(g, '✓', 465, 392, 36, '#fff'); }
  const ka = clamp(A(t, tt - .2, .3)); if (ka > 0) { g.save(); g.translate(270, 560); const k = back(ka, 2); g.scale(k, k); rrect(g, -230, -70, 460, 140, 26, '#e9fbef'); T2(g, 'Transazione ≥ 10 €', -20, -18, 44, OUT); T2(g, 'entro 30 giorni', -20, 32, 32, '#8a7f9c'); rrect(g, 160, -25, 50, 50, 25, GREEN); T2(g, '✓', 185, 2, 34, '#fff'); g.restore(); }
  const ba = clamp(A(t, t50 - .2, .35)); if (ba > 0) { g.save(); g.translate(270, 820); const k = back(ba, 2.4); g.scale(k, k); T2(g, 'Bonus', 0, -90, 44, '#8a7f9c'); T2(g, '+50,00 €', 0, 10, 124, GREEN); g.restore(); } }
const PALC = ['#ff6f91', '#4cc3ff', '#8ad86b', '#9b7cf0', '#ffb534', '#3fd0b0'], NAMES = ['Marco', 'Sara', 'Gio', 'Ale', 'Fede', 'Marti'];
function scrChat(g, t, t0, step, n) { rrect(g, 0, 0, 540, 1080, 0, '#efe7dc'); rrect(g, 0, 0, 540, 200, 0, '#2f8f58'); T2(g, 'Regali di Natale 🎄', 270, 95, 46, '#fff'); T2(g, '12 partecipanti', 270, 150, 28, 'rgba(255,255,255,.8)');
  const sa = clamp(A(t, t0 - .6, .3)); if (sa > 0) { g.save(); g.translate(330, 290); g.scale(back(sa, 2), back(sa, 2)); rrect(g, -190, -60, 380, 120, 24, '#d7f7c8'); T2(g, 'Usate il mio codice 🎁', 0, -20, 32, OUT); T2(g, CODE, 0, 26, 28, '#2f8f58', 'center', 'JB Mono'); g.restore(); }
  for (let k = 0; k < n; k++) { const a = clamp(A(t, t0 + k * step, .25)); if (a <= 0) continue; const y = 430 + k * 108; g.save(); g.translate(0, y); g.globalAlpha = a; const s = back(a, 2); g.translate(150, 0); g.scale(s, s); g.translate(-150, 0);
    rrect(g, 30, -40, 80, 80, 40, PALC[k]); T2(g, NAMES[k][0], 70, 2, 40, '#fff'); rrect(g, 125, -44, 250, 88, 22, '#fff'); T2(g, NAMES[k], 145, -18, 24, PALC[k], 'left'); T2(g, 'Fatto! ✅', 145, 16, 34, OUT, 'left'); rrect(g, 390, -30, 120, 60, 30, GREEN); T2(g, '+50 €', 450, 2, 32, '#fff'); g.restore(); } }

// ---------- big phone (in front of the camera) + dimmer ----------
const bigPh = new THREE.Group(); cam.add(bigPh);
mesh(new RoundedBoxGeometry(.62, 1.24, .05, 4, .07), M('#15121c', { roughness: .25, metalness: .5 }), V(0, 0, 0), bigPh, false);
const bScr = canvasTex(540, 1080); mesh(new THREE.PlaneGeometry(.57, 1.16), new THREE.MeshBasicMaterial({ map: bScr.tx, color: '#e6e6e6' }), V(0, 0, .026), bigPh, false);
const dim = new THREE.Mesh(new THREE.PlaneGeometry(6, 8), new THREE.MeshBasicMaterial({ color: '#140a14', transparent: true, opacity: 0, depthWrite: false })); dim.position.z = -2.1; cam.add(dim);

// ---------- Buddy coin + coin rain ----------
const coinT = canvasTex(512, 512); { const g = coinT.g; g.fillStyle = '#f5b82e'; g.fillRect(0, 0, 512, 512); const gr = g.createRadialGradient(200, 180, 40, 256, 256, 260); gr.addColorStop(0, '#ffe38a'); gr.addColorStop(1, '#e09a10'); g.fillStyle = gr; g.beginPath(); g.arc(256, 256, 256, 0, TAU); g.fill();
  g.strokeStyle = '#b8780a'; g.lineWidth = 18; g.beginPath(); g.arc(256, 256, 210, 0, TAU); g.stroke(); g.font = "300px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#b8780a'; g.fillText('B', 262, 278); g.fillStyle = '#fff1b8'; g.fillText('B', 250, 266); }
const goldM = M('#ffc23a', { metalness: 1, roughness: .28 });
const faceM = new THREE.MeshStandardMaterial({ map: coinT.tx, metalness: .75, roughness: .3 });
const bCoin = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .06, 64), [goldM, faceM, faceM]); scene.add(bCoin); bCoin.visible = false;
const NC = 70, rain = new THREE.InstancedMesh(new THREE.CylinderGeometry(.045, .045, .01, 24), goldM, NC); cam.add(rain); rain.visible = false;
const dummy = new THREE.Object3D();
function coinRain(t, t0, a) { if (a <= 0 || t < t0) { rain.visible = false; return; } rain.visible = true;
  for (let k = 0; k < NC; k++) { const sp = .7 + hash(k + 3) * .5, u = ((t - t0) * sp * .5 + hash(k)) % 1, y = lerp(1.1, -1.1, u), z = -1.2 - hash(k + 9) * 1.2, x = (hash(k + 17) - .5) * 1.3 * (-z / 1.5);
    dummy.position.set(x, y * (-z / 1.5), z); dummy.rotation.set(t * (3 + hash(k + 5) * 4) + k, k, t * 2 + k); const s = (t - t0 < 1.5 ? 1 : 1) * clamp(a); dummy.scale.set(s, s, s); dummy.updateMatrix(); rain.setMatrixAt(k, dummy.matrix); }
  rain.instanceMatrix.needsUpdate = true; }

// ---------- camera shots ----------
const SH = { clock: [V(.2, 2.8, -.5), V(.2, 2.82, -3), 40], wide: [V(.15, 1.7, 2.3), V(.15, 1.4, -2.3), 50], luca: [V(-.3, 1.38, -.55), V(-.45, 1.08, -2.3), 46], tree: [V(.55, 1.45, .2), V(1.05, 1.15, -2.35), 50],
  phone: [PHONE_HOLD.clone().addScaledVector(PN, .4).addScaledVector(PU, .03), PHONE_HOLD, 40], med: [V(-.05, 1.35, 1.25), V(-.1, .95, -2.2), 50], ui: [V(.15, 1.5, 1.4), V(0, 1.1, -2.3), 50], end: [V(.2, 1.42, 1.7), V(.15, .98, -2.3), 50] };
function project(v) { const p = v.clone().project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { q: wt(L[0], /quaranta/i), dic: wt(L[0], /dicembre/i), luca: wt(L[1], /luca/i), reg: wt(L[1], /regalo/i), rag: wt(L[1], /ragazza/i), prob: wt(L[2], /problema/i), conto: wt(L[2], /conto/i), d12: wt(L[2], /dodici/i),
    am: wt(L[3], /amico/i), cod: wt(L[3], /codice/i), b: wt(L[3], /buddy/i), tc: wt(L[4], /iscrive/i), tt: wt(L[4], /transazione/i), t50: wt(L[4], /cinquanta/i),
    gr: wt(L[5], /gruppo/i), c50: wt(L[5], /cinquanta/i), k5: wt(L[5], /cinquemila/i), pag: wt(L[6], /paga/i), b2: wt(L[6], /buddy/i), cod2: wt(L[6], /codice/i) };
  const SHOTS = [[0, 0, 'clock'], [.9, Math.max(1.6, T.dic - .6), 'wide'], [T.luca - .25, .8, 'luca'], [T.reg - .05, .7, 'tree'], [T.prob - .25, .5, 'phone'], [T.d12 + .25, .6, 'med'], [T.tc - .1, .6, 'ui'], [L[6].t0 - .2, .7, 'end']];
  const step5 = Math.max(.2, (T.k5 - .6 - T.c50) / 6);
  function camera(t) { let p = SH.clock[0].clone(), q = SH.clock[1].clone(), f = SH.clock[2];
    for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1, s = SH[n]; p.lerp(s[0], u); q.lerp(s[1], u); f = lerp(f, s[2], u); }
    p.x += Math.sin(t * .7) * .012; p.y += Math.sin(t * .9 + 1) * .01; cam.position.copy(p); cam.fov = f; cam.updateProjectionMatrix(); cam.lookAt(q); cam.updateMatrixWorld(); }
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i]; if (i === 4 && t < T.tc + .1) i = 3;
    camera(t); clock.visible = i <= 2; drawWin(t); drawClock(t);
    // tree lights
    const lights = i >= 6 ? 1 : clamp((t - T.reg - .1) / 1.4); bulbs.forEach(o => { const on = clamp(lights * 34 - o.k); o.m.emissiveIntensity = on * (2.2 + Math.sin(t * 5 + o.k * 1.7) * .8); o.m.color.set(on > 0 ? BULBC[o.k % 5] : '#555'); o.b.scale.setScalar(1 + back(on, 3) * .3 * (on < 1 ? 1 : 0)); });
    starM.emissiveIntensity = .2 + lights * 2.2; treeL.intensity = lights * 4; star.rotation.y = Math.sin(t * 1.5) * .3;
    // Luca
    const cheer = i === 6 ? eo(A(t, L[6].t0, .4)) : (i === 3 ? eo(A(t, T.cod, .35)) : 0), happy = (i >= 3 && t > T.am + .2) ? 1 : 0, shock = i === 2 && t > T.d12 - .1 ? 1 : 0;
    poseLuca(t, { cheer, jump: cheer * Math.abs(Math.sin(t * 7)) * .05, sad: i <= 2 ? 1 : 0, happy, shock, look: Math.max(cheer, i === 0 ? .4 : 0, shock * .5) });
    // small phone screen
    const sg = sScr.g; if (i <= 2) scrBank(sg, t, T.d12); else if (i === 3) scrNotif(sg, t, T.am); else if (i <= 5) scrSteps(sg, t, T.tc, T.tt, T.t50); else scrNotif(sg, t, -9); sScr.tx.needsUpdate = true;
    // falling gifts (line 2-3)
    FALL.forEach((f, j) => { const t0 = T.d12 + .15 + j * .18, u = clamp((t - t0) / .55), gone = A(t, L[3].t0 + .1, .3);
      f.g.visible = t > t0 && gone < 1; if (!f.g.visible) return; const y = u < 1 ? lerp(2.6, 0, u * u) : Math.abs(Math.sin((t - t0 - .55) * 12)) * .08 * Math.max(0, 1 - (t - t0 - .55) * 3);
      f.g.position.set(f.x, y, f.z); f.g.rotation.set(Math.sin(j + u * 3) * .3 * (1 - u), j + u * 2, 0); f.g.scale.setScalar(1 - eo(gone)); });
    // gifts under the tree (end)
    UNDER.forEach((g, j) => { const a = A(t, T.pag - .3 + j * .12, .35); g.visible = i === 6 && a > 0; if (!g.visible) return; g.position.set(UPOS[j][0], 0, UPOS[j][1]); g.rotation.y = j * .7; g.scale.setScalar(back(clamp(a), 2.4)); });
    // Buddy coin (line 3)
    { const a = A(t, T.cod - .3, .4), gone = i >= 4 ? 1 : 0; bCoin.visible = i === 3 && a > 0 && !gone; if (bCoin.visible) { const k = back(clamp(a), 2.2); bCoin.position.set(-.12, 1.82 + Math.sin(t * 2) * .03, -1.35); bCoin.scale.setScalar(k); bCoin.rotation.set(Math.PI / 2, 0, 0); bCoin.rotateZ(TAU * 2 * eo(A(t, T.cod - .3, 1.2)) + Math.sin(t * 1.5) * .25); } }
    // big phone (lines 4-5)
    const ui = i === 4 || i === 5, pa = i === 4 ? A(t, T.tc, .45) : i === 5 ? 1 - A(t, T.k5 - .45, .4) : 0;
    bigPh.visible = ui && pa > 0; dim.material.opacity = ui ? .55 * clamp(i === 4 ? A(t, T.tc, .4) : 1) : 0; dim.visible = dim.material.opacity > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2);
      if (i === 4) scrSteps(bScr.g, t, T.tc, T.tt, T.t50); else scrChat(bScr.g, t, T.c50, step5, 6); bScr.tx.needsUpdate = true; }
    // coin rain
    if (i === 3 && t > T.b) coinRain(t, T.b - .1, A(t, T.b, .3)); else if (i === 5 && t > T.k5 - .3) coinRain(t, T.k5 - .6, A(t, T.k5 - .3, .3)); else if (i === 4 && t > T.t50) coinRain(t, T.t50 - .3, A(t, T.t50, .3) * (1 - A(t, T.t50 + 1.2, .5))); else rain.visible = false;
    comp.render();

    // ---------- 2D overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) { const [cx, cy] = project(V(.2, 2.5, -2.94)); tag('DIC 23', Math.min(900, cx + 260), Math.max(560, cy + 260), A(t, T.dic - .3, .3), RED, 70); }
    if (i === 1) { if (t < T.reg) { const [hx, hy] = project(V(LX, 1.62, LZ)); tag('NESSUN REGALO', hx, hy - 40, A(t, T.luca + .2, .3), RED, 52); }
      const [tx, ty] = project(V(TX, .25, TZ + .3)); tag('Sotto l\'albero: niente', 540, Math.min(1550, ty + 80), A(t, T.reg + .3, .3), OUT, 56, '#fff'); }
    if (i === 2) { tag('ZERO SOLDI', 540, 470, A(t, T.d12 + .05, .3), RED, 72);
      FALL.forEach((f, j) => { const t0 = T.d12 + .15 + j * .18; if (t < t0 + .1 || !f.g.visible) return; const [x, y] = project(V(f.x, f.g.position.y + .45, f.z)); priceTag(f.name, f.price, clamp(x, 230, 850), clamp(y - f.dy * .3, 620, 1600), [-.12, .1, -.05][j], A(t, t0 + .1, .2), A(t, t0 + .6, .25)); }); }
    if (i === 3) { if (t > T.cod) tag('BUDDY', ...project(V(-.12, 1.5, -1.35)), A(t, T.b - .1, .3), OUT, 66, GOLD); if (t > T.b) confetti(t, T.b, 40); }
    if (i === 4) { neon('PASSO 1', 540, 470, 64, '#ffffff', A(t, T.tc, .3)); if (t > T.t50) confetti(t, T.t50, 30); }
    if (i === 5) { const up = eo(A(t, T.k5 - .45, .4)), got = t < T.c50 ? 0 : Math.min(6, Math.floor((t - T.c50) / step5) + 1) * 50;
      if (up < 1) tag(`TU: +${got} €`, 540, 1790, A(t, T.c50, .3) * (1 - up), GOLD, 60, OUT);
      if (up > 0) { X.globalAlpha = up; neon(euro(Math.round(lerp(got, 5000, eo(A(t, T.k5 - .3, .9))))), 540, 900, 160, GOLD, 1); bar(140, 1080, 800, 72, lerp(.06, 1, eo(A(t, T.k5 - .3, .9))), GOLD, 'FINO A 100 AMICI'); X.globalAlpha = 1; if (t > T.k5) confetti(t, T.k5, 40); } }
    if (i >= 4 && i <= 5) codeCard(560, 345, .5, 1, t);
    if (i === 6) { const [gx, gy] = project(V(1.05, .5, -1.8)); tag('PAGATI ✓', Math.min(gx, 860), gy + 120, A(t, T.pag + .2, .3), GREEN, 60); if (t > T.pag) confetti(t, T.pag, 40); if (t > T.cod2 - .2) codeEnd(t, { ...l, t0: T.cod2 - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  function priceTag(name, price, x, y, rot, a, cross) { if (a <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); const k = back(clamp(a), 2.4); X.scale(k, k);
    X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.moveTo(-142, -52); X.lineTo(138, -52); X.lineTo(188, 8); X.lineTo(138, 68); X.lineTo(-142, 68); X.closePath(); X.fill();
    X.fillStyle = '#fff6e0'; X.strokeStyle = OUT; X.lineWidth = 6; X.beginPath(); X.moveTo(-150, -60); X.lineTo(130, -60); X.lineTo(180, 0); X.lineTo(130, 60); X.lineTo(-150, 60); X.closePath(); X.fill(); X.stroke();
    X.font = "36px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = OUT; X.fillText(name, -15, -22); X.font = "46px 'Lilita One'"; X.fillStyle = RED; X.fillText(price, -15, 26);
    if (cross > 0) { X.strokeStyle = RED; X.lineWidth = 14; X.lineCap = 'round'; X.beginPath(); X.moveTo(-150, 50); X.lineTo(-150 + 320 * clamp(cross), 50 - 100 * clamp(cross)); X.stroke(); } X.restore(); }
  const EV = [{ t: 0, type: 'ding' }, { t: .05, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(T.dic - .3, 'pop'); at(T.luca + .2, 'boing'); for (let k = 0; k < 8; k++) at(T.reg + .1 + k * .17, 'pop'); at(T.prob - .25, 'whoosh'); at(T.d12, 'boing'); for (let k = 0; k < 3; k++) at(T.d12 + .7 + k * .18, 'snap');
  at(T.am, 'ding'); at(T.cod - .2, 'cash'); at(T.b, 'ding'); at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash');
  at(T.c50 - .6, 'pop'); for (let k = 0; k < 6; k++) at(T.c50 + k * step5, 'coin'); at(T.k5, 'cash'); for (let k = 0; k < 4; k++) at(T.pag - .3 + k * .12, 'pop'); at(T.pag + .2, 'ding'); at(T.cod2, 'whoosh'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => {
    // redraw the coin face now that the font is loaded
    { const g = coinT.g; g.clearRect(0, 0, 512, 512); const gr = g.createRadialGradient(200, 180, 40, 256, 256, 260); gr.addColorStop(0, '#ffe38a'); gr.addColorStop(1, '#e09a10'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
      g.strokeStyle = '#b8780a'; g.lineWidth = 18; g.beginPath(); g.arc(256, 256, 210, 0, TAU); g.stroke(); g.font = "300px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#b8780a'; g.fillText('B', 262, 278); g.fillStyle = '#fff1b8'; g.fillText('B', 250, 266); coinT.tx.needsUpdate = true; }
    render(0); window.READY = true; });
});
