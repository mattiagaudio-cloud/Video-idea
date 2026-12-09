// "Due amici. Stesso gioco." — three.js split screen: Marco (cold room, top) paid 80 € for the game; Luca (warm room, bottom) got it for free with Buddy:
// +50 € sign-up, two friends pop onto his sofa (+50 € each) = 150 €, game 80 €, 70 € left. 2D overlay = captions, tags, receipt, code.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { Pass } from 'three/addons/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette, CODE } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon, euro } from './promo.js';

// ---------- renderer ----------
const gc = document.getElementById('g'), PW = innerWidth || W, PH = innerHeight || H, K = PW / W;
const R = new THREE.WebGLRenderer({ canvas: gc, antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(PW, PH, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
R.toneMapping = THREE.NeutralToneMapping; R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#1c1020');
const pm = new THREE.PMREMGenerator(R); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .35;
const camM = new THREE.PerspectiveCamera(50, W / H, .02, 60), camA = new THREE.PerspectiveCamera(40, W / (H / 2), .02, 60), camB = camA.clone(); scene.add(camM, camA, camB);
let VIEWS = [];
class ViewsPass extends Pass { constructor() { super(); this.needsSwap = false; }
  render(r, wb, rb) { r.setRenderTarget(rb); rb.scissorTest = true; for (const v of VIEWS) { rb.viewport.set(v.x * K, (H - v.y - v.h) * K, v.w * K, v.h * K); rb.scissor.copy(rb.viewport); r.setRenderTarget(rb); r.clear(); r.render(scene, v.cam); } rb.scissorTest = false; rb.viewport.set(0, 0, rb.width, rb.height); rb.scissor.set(0, 0, rb.width, rb.height); } }
const comp = new EffectComposer(R); comp.addPass(new ViewsPass()); comp.addPass(new UnrealBloomPass(new THREE.Vector2(PW / 2, PH / 2), .42, .45, 1.0)); comp.addPass(new OutputPass());

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .65, ...o });
function mesh(g, m, p, parent = scene, sh = true) { const o = new THREE.Mesh(g, m); if (p) o.position.copy(p); o.castShadow = sh; o.receiveShadow = true; parent.add(o); return o; }
function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return { c, g, tx }; }
function bone(m, a, b) { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).addScaledVector(d, .5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return m; }

// ---------- shared textures ----------
const floorT = canvasTex(1024, 1024); { const g = floorT.g; g.fillStyle = '#8a5236'; g.fillRect(0, 0, 1024, 1024); for (let r = 0; r < 8; r++) { const off = (r % 2) * 300; for (let k = -1; k < 3; k++) { g.fillStyle = `hsl(20,${38 + hash(r * 7 + k) * 10}%,${30 + hash(r * 3 + k) * 8}%)`; g.fillRect(off + k * 600 + 3, r * 128 + 3, 594, 122); } } }
floorT.tx.wrapS = floorT.tx.wrapT = THREE.RepeatWrapping; floorT.tx.repeat.set(6, 3);
mesh(new THREE.PlaneGeometry(24, 12), M('#ffffff', { map: floorT.tx, roughness: .55 }), V(-4, 0, 0), scene, false).rotation.x = -Math.PI / 2;
function wallTex(base, stripe) { const t = canvasTex(512, 512), g = t.g; g.fillStyle = base; g.fillRect(0, 0, 512, 512); g.fillStyle = stripe; for (let x = 0; x < 512; x += 64) g.fillRect(x, 0, 26, 512); t.tx.wrapS = t.tx.wrapT = THREE.RepeatWrapping; t.tx.repeat.set(3, 3); return t.tx; }
const winTs = [];
function drawWins(t) { winTs.forEach(w => { const g = w.g; const sky = g.createLinearGradient(0, 0, 0, 640); sky.addColorStop(0, '#0b1236'); sky.addColorStop(1, '#2e4488'); g.fillStyle = sky; g.fillRect(0, 0, 512, 640);
  g.fillStyle = '#1b2454'; for (let k = 0; k < 6; k++) g.fillRect(k * 90, 420 - hash(k) * 140, 70, 300); g.fillStyle = '#ffd27a'; for (let k = 0; k < 16; k++) g.fillRect(hash(k + 5) * 500, 360 + hash(k + 8) * 200, 12, 16);
  g.fillStyle = '#ffffff'; for (let k = 0; k < 50; k++) { const x = (hash(k) * 512 + Math.sin(t * 1.3 + k) * 16 + 512) % 512, y = (hash(k + 50) * 640 + t * (50 + hash(k + 9) * 70)) % 640; g.globalAlpha = .5 + hash(k + 3) * .5; g.beginPath(); g.arc(x, y, 2.5 + hash(k + 7) * 3.5, 0, TAU); g.fill(); } g.globalAlpha = 1; w.tx.needsUpdate = true; }); }
// game cover (generic, no logos)
const coverT = canvasTex(512, 680);
function drawCover() { const g = coverT.g; const gr = g.createLinearGradient(0, 0, 0, 680); gr.addColorStop(0, '#ff7a59'); gr.addColorStop(.55, '#d9468f'); gr.addColorStop(1, '#2a1650'); g.fillStyle = gr; g.fillRect(0, 0, 512, 680);
  g.fillStyle = '#ffd36b'; g.beginPath(); g.arc(256, 380, 120, 0, TAU); g.fill(); g.fillStyle = '#2a1650'; for (let k = 0; k < 7; k++) g.fillRect(k * 76, 470 - hash(k + 2) * 140, 60, 300);
  g.strokeStyle = '#1a0f30'; g.lineWidth = 12; [[90, 680, 120, 430], [430, 680, 400, 450]].forEach(([x0, y0, x1, y1]) => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 10, (y0 + y1) / 2, x1, y1); g.stroke(); g.fillStyle = '#1a0f30'; for (let a = 0; a < 6; a++) { g.save(); g.translate(x1, y1); g.rotate(a * 1.05); g.beginPath(); g.ellipse(40, 0, 50, 12, 0, 0, TAU); g.fill(); g.restore(); } });
  g.font = "150px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 16; g.strokeStyle = '#1a0f30'; g.strokeText('GTA 6', 256, 140); g.fillStyle = '#ffffff'; g.fillText('GTA 6', 256, 140); coverT.tx.needsUpdate = true; }
function gameCase() { const g = new THREE.Group(); mesh(new RoundedBoxGeometry(.3, .4, .035, 2, .01), M('#1a3a8a', { roughness: .3 }), V(0, 0, 0), g); mesh(new THREE.PlaneGeometry(.28, .372), new THREE.MeshStandardMaterial({ map: coverT.tx, roughness: .35 }), V(0, 0, .019), g, false); scene.add(g); return g; }

// ---------- room builder ----------
const ROOMS = [];
function room(ox, o) {
  const wT = wallTex(o.wall, o.stripe);
  mesh(new THREE.PlaneGeometry(5.4, 6), M('#ffffff', { map: wT, roughness: .9 }), V(ox, 3, -3), scene, false);
  mesh(new THREE.BoxGeometry(5.4, .16, .05), M('#f2e3d0'), V(ox, .08, -2.97), scene, false);
  [-2.7, 2.7].forEach(dx => { const w = mesh(new THREE.PlaneGeometry(8, 6), M('#ffffff', { map: wT, roughness: .9 }), V(ox + dx, 3, 1), scene, false); w.rotation.y = dx < 0 ? Math.PI / 2 : -Math.PI / 2; });
  const rugT = canvasTex(512, 512); { const g = rugT.g; g.fillStyle = o.rug; g.fillRect(0, 0, 512, 512); g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 10; g.beginPath(); g.arc(256, 256, 200, 0, TAU); g.stroke(); g.beginPath(); g.arc(256, 256, 160, 0, TAU); g.stroke(); }
  const rug = mesh(new THREE.CircleGeometry(1, 64), M('#ffffff', { map: rugT.tx, roughness: 1 }), V(ox, .006, -1.2), scene, false); rug.rotation.x = -Math.PI / 2; rug.scale.set(1.6, .9, 1);
  // window
  const wt = canvasTex(512, 640); winTs.push(wt); const WX = ox - 1.25, WY = 2.0;
  mesh(new THREE.PlaneGeometry(.9, 1.12), new THREE.MeshBasicMaterial({ map: wt.tx, color: '#dddddd' }), V(WX, WY, -2.985), scene, false);
  const fm = M('#f4e7d4'); [[0, .6, 1.04, .08], [0, -.6, 1.04, .08], [-.49, 0, .08, 1.28], [.49, 0, .08, 1.28], [0, 0, .05, 1.2], [0, 0, .95, .05]].forEach(([x, y, w, h]) => mesh(new THREE.BoxGeometry(w, h, .08), fm, V(WX + x, WY + y, -2.95)));
  // LED strip + shelf + plant
  const led = mesh(new THREE.BoxGeometry(2.8, .03, .03), new THREE.MeshStandardMaterial({ color: '#000', emissive: o.led, emissiveIntensity: o.ledI }), V(ox + .35, 2.55, -2.96), scene, false);
  mesh(new THREE.BoxGeometry(.9, .05, .25), M('#f4e7d4'), V(ox + 1.25, 1.75, -2.86)); mesh(new THREE.CylinderGeometry(.09, .07, .16, 16), M('#d9846a'), V(ox + 1.0, 1.86, -2.86));
  [0, 1, 2, 3].forEach(k => { const l = mesh(new THREE.SphereGeometry(.09, 10, 8), M('#3f9a5a', { flatShading: true }), V(ox + 1.0 + Math.sin(k * 1.6) * .06, 2.0 + k * .05, -2.86 + Math.cos(k * 1.6) * .05)); l.scale.set(1, .6, 1); });
  [0, 1, 2].forEach(k => mesh(new THREE.BoxGeometry(.06, .22 - k * .02, .17), M(['#4cc3ff', '#ffd23a', '#ff6f91'][k]), V(ox + 1.38 + k * .08, 1.89 - k * .01, -2.86)));
  // sofa
  const sm = M(o.sofa, { roughness: .85 }), sm2 = M(o.sofa2, { roughness: .85 }), SZ = -2.3;
  mesh(new RoundedBoxGeometry(2.5, .3, .95, 4, .08), sm, V(ox, .2, SZ));
  [-.8, 0, .8].forEach(dx => mesh(new RoundedBoxGeometry(.8, .18, .86, 4, .08), sm2, V(ox + dx, .43, SZ + .04)));
  mesh(new RoundedBoxGeometry(2.5, .75, .26, 4, .1), sm, V(ox, .78, SZ - .36));
  [-1.2, 1.2].forEach(dx => mesh(new RoundedBoxGeometry(.24, .56, .98, 4, .1), sm, V(ox + dx, .5, SZ)));
  // floor lamp
  mesh(new THREE.CylinderGeometry(.18, .2, .04, 24), M('#2b2230'), V(ox - 1.75, .02, -2.5)); mesh(new THREE.CylinderGeometry(.018, .018, 1.4, 8), M('#2b2230'), V(ox - 1.75, .72, -2.5));
  mesh(new THREE.CylinderGeometry(.16, .26, .32, 24, 1, true), M('#ffe0b0', { emissive: o.lampC, emissiveIntensity: 1.4, side: THREE.DoubleSide }), V(ox - 1.75, 1.55, -2.5), scene, false);
  const lamp = new THREE.PointLight(o.lampC, o.lampI, 5, 1.6); lamp.position.set(ox - 1.75, 1.55, -2.4); scene.add(lamp);
  const key = new THREE.DirectionalLight(o.key, o.keyI); key.position.set(ox + 2.2, 4.5, 3); key.target.position.set(ox, .6, -2); scene.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -2.6, right: 2.6, top: 3, bottom: -1.5, near: .5, far: 12 }); key.shadow.bias = -.0004; key.shadow.radius = 4;
  const fill = new THREE.PointLight(o.fill, 1.4, 6, 1.5); fill.position.set(ox - 1.2, 2.2, .6); scene.add(fill);
  const hemi = new THREE.HemisphereLight(o.sky, '#2a1a2a', .35); hemi.position.set(ox, 3, 0); scene.add(hemi);
  ROOMS.push({ ox, led }); }
const MX = -8, LX = 0;
room(MX, { wall: '#3b4670', stripe: 'rgba(200,220,255,.06)', rug: '#7d8db8', sofa: '#5a6378', sofa2: '#6a7490', led: '#4c7dff', ledI: .8, lampC: '#bcd0ff', lampI: 3, key: '#cfdcff', keyI: 1.6, fill: '#7f9cff', sky: '#bcd0ff' });
room(LX, { wall: '#7a3e62', stripe: 'rgba(255,220,240,.07)', rug: '#f28cb3', sofa: '#3f8a62', sofa2: '#4b9c70', led: '#ff4fd8', ledI: 2.2, lampC: '#ffb860', lampI: 6, key: '#ffe2c4', keyI: 2.1, fill: '#ff9fc8', sky: '#ffd9c2' });

// ---------- people ----------
const PZ = -2.3;
function person(px, pal) {
  const g = new THREE.Group(); g.position.set(px, 0, PZ); scene.add(g);
  const skinM = M(pal.skin, { roughness: .55 }), topM = M(pal.top, { roughness: .8 }), top2M = M(pal.top2), pantM = M(pal.pants, { roughness: .85 }), hairM = M(pal.hair, { roughness: .7 }), shoeM = M('#ffffff', { roughness: .6 });
  mesh(new THREE.CapsuleGeometry(.2, .3, 8, 20), topM, V(0, .88, 0), g).scale.set(1.05, 1, .8);
  mesh(new THREE.SphereGeometry(.15, 16, 12), top2M, V(0, 1.08, -.1), g).scale.set(1.2, .6, .8);
  mesh(new THREE.BoxGeometry(.2, .1, .02), top2M, V(0, .78, .165), g);
  const head = new THREE.Group(); head.position.set(0, 1.3, 0); g.add(head);
  mesh(new THREE.SphereGeometry(.2, 32, 24), skinM, V(0, 0, 0), head);
  const hair = mesh(new THREE.SphereGeometry(.212, 32, 16, 0, TAU, 0, 1.3), hairM, V(0, .01, -.01), head); hair.rotation.x = -.45;
  mesh(new THREE.SphereGeometry(.07, 12, 10), hairM, V(-.06, .17, .1), head).scale.set(1.4, .6, 1);
  if (pal.long) { mesh(new RoundedBoxGeometry(.42, .38, .2, 3, .08), hairM, V(0, -.1, -.1), head); }
  [-1, 1].forEach(d => mesh(new THREE.SphereGeometry(.045, 12, 10), skinM, V(d * .195, -.01, 0), head));
  const eyes = [-1, 1].map(d => { const e = mesh(new THREE.SphereGeometry(.042, 16, 12), M('#ffffff', { roughness: .2 }), V(d * .072, .03, .17), head, false); e.scale.z = .6; mesh(new THREE.SphereGeometry(.024, 12, 10), M('#1a1420', { roughness: .1 }), V(d * .072, .025, .198), head, false); return e; });
  const brows = [-1, 1].map(d => mesh(new THREE.BoxGeometry(.07, .016, .02), hairM, V(d * .072, .1, .185), head, false));
  mesh(new THREE.SphereGeometry(.03, 12, 10), M('#e8a882'), V(0, -.025, .2), head, false);
  const mouth = mesh(new THREE.TorusGeometry(.045, .011, 8, 20, Math.PI), M('#6a2630'), V(0, -.09, .182), head, false);
  const mouthO = mesh(new THREE.SphereGeometry(.03, 12, 10), M('#4a1620'), V(0, -.095, .182), head, false); mouthO.scale.set(1, 1.3, .5);
  const cheeks = [-1, 1].map(d => { const c = mesh(new THREE.SphereGeometry(.03, 12, 8), new THREE.MeshStandardMaterial({ color: '#ff8f9a', transparent: true, opacity: .5 }), V(d * .12, -.05, .16), head, false); c.scale.z = .3; return c; });
  [-1, 1].forEach(d => { const hip = V(d * .1, .6, 0), knee = V(d * .12, .58, .45), ank = V(d * .13, .12, .52);
    bone(mesh(new THREE.CylinderGeometry(.085, .08, 1, 14), pantM, null, g), hip, knee); bone(mesh(new THREE.CylinderGeometry(.075, .07, 1, 14), pantM, null, g), knee, ank);
    mesh(new THREE.SphereGeometry(.085, 14, 10), pantM, knee, g); mesh(new RoundedBoxGeometry(.13, .09, .24, 3, .04), shoeM, V(ank.x, .05, ank.z + .05), g); });
  const arms = [-1, 1].map(d => ({ d, up: mesh(new THREE.CylinderGeometry(.062, .056, 1, 12), topM, null, g), lo: mesh(new THREE.CylinderGeometry(.056, .05, 1, 12), topM, null, g),
    sh: mesh(new THREE.SphereGeometry(.066, 12, 10), topM, null, g), el: mesh(new THREE.SphereGeometry(.058, 12, 10), topM, null, g), hand: mesh(new THREE.SphereGeometry(.055, 14, 10), skinM, null, g) }));
  // gamepad
  const pad = new THREE.Group(); g.add(pad); const padM = M(pal.pad || '#2b2b36', { roughness: .35 });
  mesh(new RoundedBoxGeometry(.24, .06, .11, 3, .025), padM, V(0, 0, 0), pad); [-1, 1].forEach(d => mesh(new THREE.SphereGeometry(.055, 12, 10), padM, V(d * .1, -.01, -.03), pad));
  mesh(new THREE.CylinderGeometry(.018, .018, .02, 10), M('#111'), V(-.055, .035, .015), pad); [[.06, .03], [.085, .005], [.06, -.02], [.035, .005]].forEach(([x, z], k) => mesh(new THREE.SphereGeometry(.011, 8, 6), new THREE.MeshStandardMaterial({ color: ['#ff4d4d', '#4cc3ff', '#7dff8a', '#ffd23a'][k], emissive: ['#ff4d4d', '#4cc3ff', '#7dff8a', '#ffd23a'][k], emissiveIntensity: .6 }), V(x, .035, z), pad, false));
  const PAD = V(0, .9, .36);
  function pose(t, P) {
    g.position.y = P.jump || 0; head.rotation.x = lerp(.12, -.08, P.look); head.rotation.z = Math.sin(t * 1.3 + px) * .03 * (1 - P.cheer) + P.cheer * Math.sin(t * 7 + px) * .06; head.rotation.y = P.turn || 0;
    const sh = d => V(d * .22, 1.05, 0), ch = d => V(d * .38, 1.55, .06 + Math.sin(t * 7 + d + px) * .02), hold = d => PAD.clone().add(V(d * .1, -.01, -.03));
    arms.forEach(a => { const s = sh(a.d), h = hold(a.d).lerp(ch(a.d), P.cheer), mid = s.clone().lerp(h, .5), dir = h.clone().sub(s), len = dir.length(); dir.normalize();
      const bend = V(a.d * lerp(.5, 1, P.cheer), lerp(-1, -.2, P.cheer), lerp(-.2, 0, P.cheer)); bend.addScaledVector(dir, -bend.dot(dir)).normalize();
      const el = mid.addScaledVector(bend, Math.sqrt(Math.max(.0004, .27 * .27 - (len / 2) ** 2))); a.sh.position.copy(s); a.el.position.copy(el); a.hand.position.copy(h); bone(a.up, s, el); bone(a.lo, el, h); });
    pad.visible = P.cheer < .5; pad.position.copy(PAD); pad.rotation.set(.5, 0, 0);
    const sad = P.sad * (1 - P.happy); brows[0].rotation.z = lerp(.3 * sad, -.15, P.happy); brows[1].rotation.z = -brows[0].rotation.z; brows.forEach(b => b.position.y = .1 + P.shock * .03 + P.happy * .01);
    mouth.visible = P.shock < .5; mouthO.visible = !mouth.visible; mouth.rotation.z = P.happy > .5 ? Math.PI : 0; mouth.position.y = P.happy > .5 ? -.065 : -.1; mouth.scale.set(P.happy > .5 ? 1.25 : .75, P.happy > .5 ? 1.1 : (sad > .5 ? .6 : .2), 1);
    eyes.forEach(e => { e.scale.y = P.happy > .5 ? .55 : 1 + P.shock * .25; }); cheeks.forEach(c => c.visible = P.happy > .5); }
  return { g, head, pose };
}
const MARCO = person(MX, { skin: '#f2c29b', top: '#3d7fd9', top2: '#2f63ad', pants: '#2c2c3a', hair: '#1c1612' });
const LUCA = person(LX, { skin: '#f2c29b', top: '#d94a4a', top2: '#b53a3a', pants: '#34466e', hair: '#4a2c1d', pad: '#f2f2f6' });
const FRI = [person(LX - .82, { skin: '#8d5b3e', top: '#3fb07a', top2: '#2f8f60', pants: '#2d3550', hair: '#16110e' }), person(LX + .82, { skin: '#f5cfae', top: '#9b7cf0', top2: '#7c5fd4', pants: '#3a3a4a', hair: '#c2662d', long: true })];

// ---------- props ----------
const caseM = gameCase(), caseL = gameCase();
const coinT = canvasTex(512, 512);
function drawCoin() { const g = coinT.g; const gr = g.createRadialGradient(200, 180, 40, 256, 256, 260); gr.addColorStop(0, '#ffe38a'); gr.addColorStop(1, '#e09a10'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#b8780a'; g.lineWidth = 18; g.beginPath(); g.arc(256, 256, 210, 0, TAU); g.stroke(); g.font = "300px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#b8780a'; g.fillText('B', 262, 278); g.fillStyle = '#fff1b8'; g.fillText('B', 250, 266); coinT.tx.needsUpdate = true; }
const goldM = M('#ffc23a', { metalness: 1, roughness: .28 }), faceM = new THREE.MeshStandardMaterial({ map: coinT.tx, metalness: .75, roughness: .3 });
const bCoin = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .06, 64), [goldM, faceM, faceM]); scene.add(bCoin);
const euroT = canvasTex(256, 256); { const g = euroT.g; g.fillStyle = '#f0b52a'; g.fillRect(0, 0, 256, 256); g.font = "170px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#b8780a'; g.fillText('€', 128, 140); }
const eFaceM = new THREE.MeshStandardMaterial({ map: euroT.tx, metalness: .7, roughness: .3 });
function rainMesh(parent) { const m = new THREE.InstancedMesh(new THREE.CylinderGeometry(.045, .045, .01, 24), goldM, 60); parent.add(m); m.visible = false; return m; }
const rainB = rainMesh(camB), rainM = rainMesh(camM); const dummy = new THREE.Object3D();
function coinRain(m, t, t0, a, aspect) { if (a <= 0 || t < t0) { m.visible = false; return; } m.visible = true;
  for (let k = 0; k < 60; k++) { const sp = .7 + hash(k + 3) * .5, u = ((t - t0) * sp * .5 + hash(k)) % 1, z = -1.2 - hash(k + 9) * 1.2, f = -z / 1.5;
    dummy.position.set((hash(k + 17) - .5) * 1.3 * f * aspect / .5625 * .6, lerp(1.1, -1.1, u) * f * (aspect > 1 ? .45 : 1), z); dummy.rotation.set(t * (3 + hash(k + 5) * 4) + k, k, t * 2 + k); dummy.scale.setScalar(clamp(a)); dummy.updateMatrix(); m.setMatrixAt(k, dummy.matrix); }
  m.instanceMatrix.needsUpdate = true; }
// Marco's coins flying away
const lost = Array.from({ length: 8 }, () => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .015, 24), [goldM, eFaceM, eFaceM]); scene.add(c); c.visible = false; return c; });
// big phone + dimmer on the main camera
const bigPh = new THREE.Group(); camM.add(bigPh);
mesh(new RoundedBoxGeometry(.62, 1.24, .05, 4, .07), M('#15121c', { roughness: .25, metalness: .5 }), V(0, 0, 0), bigPh, false);
const bScr = canvasTex(540, 1080); mesh(new THREE.PlaneGeometry(.57, 1.16), new THREE.MeshBasicMaterial({ map: bScr.tx, color: '#e6e6e6' }), V(0, 0, .026), bigPh, false);
const dim = new THREE.Mesh(new THREE.PlaneGeometry(6, 8), new THREE.MeshBasicMaterial({ color: '#140a14', transparent: true, opacity: 0, depthWrite: false })); dim.position.z = -2.1; camM.add(dim);
function rrect(g, x, y, w, h, r, c) { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }
function T2(g, s, x, y, px, c, al = 'center', f = 'Lilita One') { g.font = `${px}px '${f}'`; g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function scrSteps(g, t, tc, tt, t50) { rrect(g, 0, 0, 540, 1080, 0, '#fffaf0'); rrect(g, 0, 0, 540, 220, 0, '#ffd23a'); g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.arc(110, 120, 48, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.stroke(); T2(g, 'B', 110, 124, 60, OUT); T2(g, 'Buddy', 300, 122, 80, OUT);
  T2(g, 'Codice amico', 60, 300, 40, '#8a7f9c', 'left'); rrect(g, 40, 340, 460, 100, 22, '#fff'); g.strokeStyle = '#d8cfe6'; g.lineWidth = 4; g.strokeRect(42, 342, 456, 96); T2(g, CODE.slice(0, Math.floor(clamp((t - tc) * 4) * CODE.length)), 250, 392, 38, OUT, 'center', 'JB Mono');
  if (t > tc + 1.1) { rrect(g, 440, 365, 50, 50, 25, GREEN); T2(g, '✓', 465, 392, 36, '#fff'); }
  const ka = clamp(A(t, tt - .2, .3)); if (ka > 0) { g.save(); g.translate(270, 560); const k = back(ka, 2); g.scale(k, k); rrect(g, -230, -70, 460, 140, 26, '#e9fbef'); T2(g, 'Transazione ≥ 10 €', -20, -18, 44, OUT); T2(g, 'entro 30 giorni', -20, 32, 32, '#8a7f9c'); rrect(g, 160, -25, 50, 50, 25, GREEN); T2(g, '✓', 185, 2, 34, '#fff'); g.restore(); }
  const ba = clamp(A(t, t50 - .2, .35)); if (ba > 0) { g.save(); g.translate(270, 820); const k = back(ba, 2.4); g.scale(k, k); T2(g, 'Bonus', 0, -90, 44, '#8a7f9c'); T2(g, '+50,00 €', 0, 10, 124, GREEN); g.restore(); } }

// ---------- shots ----------
const SH = { split: (ox) => [V(ox + .05, 1.4, .8), V(ox + .05, 1.22, -2.3), 38], luca: [V(.05, 1.45, .7), V(0, 1.25, -2.3), 46], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50], group: [V(0, 1.45, 2.25), V(0, 1.05, -2.3), 50] };
function setCam(c, s, wob, t) { c.position.copy(s[0]); c.position.x += Math.sin(t * .7 + wob) * .012; c.position.y += Math.sin(t * .9 + wob) * .01; c.fov = s[2]; c.updateProjectionMatrix(); c.lookAt(s[1]); c.updateMatrixWorld(); }
function project(v, c, r) { const p = v.clone().project(c); return [r.x + (p.x + 1) / 2 * r.w, r.y + (1 - p.y) / 2 * r.h]; }
const TOP = { x: 0, y: 0, w: W, h: H / 2 }, BOT = { x: 0, y: H / 2, w: W, h: H / 2 }, FULL = { x: 0, y: 0, w: W, h: H };

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { amici: wt(L[0], /amici/i), gioco: wt(L[0], /gioco/i), pag: wt(L[1], /pagato/i), ott: wt(L[1], /ottanta/i), luca: wt(L[1], /luca/i), guad: wt(L[1], /guadagnato/i), truc: wt(L[2], /trucco/i), b: wt(L[2], /buddy/i),
    tc: wt(L[3], /codice/i), tt: wt(L[3], /transazione/i), t50: wt(L[3], /cinquanta/i), inv: wt(L[4], /invita/i), due: wt(L[4], /amici/i), c50: wt(L[4], /cinquanta/i), ogn: wt(L[4], /ognuno/i),
    c150: wt(L[5], /centocinquanta/i), costa: wt(L[5], /costa/i), sett: wt(L[5], /settanta/i), mp: wt(L[6], /pagato/i), li: wt(L[6], /incassato/i), tu: wt(L[6], /tu/i), cod: wt(L[7], /codice/i) };
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const split = i <= 1 || i === 6; drawWins(t);
    ROOMS[1].led.material.emissiveIntensity = 2 + Math.sin(t * 3) * .4;
    // cameras
    setCam(camA, SH.split(MX), 0, t); setCam(camB, SH.split(LX), 2, t);
    const fs = i === 2 ? SH.luca : i === 3 ? SH.ui : SH.group; const push = i === 2 ? eo(A(t, l.t0 - .15, 2)) : 0; const s2 = [fs[0].clone().add(V(0, 0, -push * .15)), fs[1], fs[2]]; setCam(camM, s2, 4, t);
    camA.aspect = camB.aspect = W / (H / 2); camA.updateProjectionMatrix(); camB.updateProjectionMatrix();
    VIEWS = split ? [{ cam: camA, ...TOP }, { cam: camB, ...BOT }] : [{ cam: camM, ...FULL }];
    // people
    const mShock = i === 1 && t > T.pag - .1 && t < T.luca ? 1 : 0, mSad = (i === 1 && t > T.ott) || i >= 6 ? 1 : 0;
    MARCO.pose(t, { cheer: 0, sad: mSad, happy: 0, shock: mShock, look: mShock ? .6 : 0 });
    const lCheer = i === 1 ? eo(A(t, T.guad - .1, .35)) : i === 2 ? 1 - eo(A(t, T.b - .3, .4)) * 0 : i >= 4 && i !== 3 ? (i === 4 ? eo(A(t, T.c50 - .1, .35)) : 1) : 0;
    const lc = i === 3 ? 0 : lCheer;
    LUCA.pose(t, { cheer: lc, jump: lc * Math.abs(Math.sin(t * 7)) * .05, sad: 0, happy: i >= 1 && (i > 1 || t > T.guad - .2) ? 1 : 0, shock: 0, look: Math.max(lc, i === 2 ? .7 : 0) });
    FRI.forEach((f, j) => { const a = A(t, T.due - .2 + j * .25, .4); f.g.visible = i >= 4 && a > 0; if (!f.g.visible) return; f.g.scale.setScalar(back(clamp(a), 2.2)); const ch = i >= 5 ? 1 : eo(A(t, T.c50 + j * .3, .35)) * 0;
      f.pose(t, { cheer: i >= 5 ? 1 : 0, jump: (i >= 5 ? 1 : 0) * Math.abs(Math.sin(t * 7 + j * 2)) * .05, sad: 0, happy: 1, shock: 0, look: i >= 5 ? 1 : .3 }); f.g.position.y += (1 - clamp(a)) * .5; });
    // game cases
    [[caseM, MX], [caseL, LX]].forEach(([c, ox], j) => { c.visible = split || (j === 1 && i === 5 && t > T.costa - .3); if (!c.visible) return; const a = split ? A(t, j ? .15 : 0, .35) : A(t, T.costa - .3, .35);
      c.position.set(ox + .62, 1.55 + Math.sin(t * 2 + j) * .03, -2.0); if (j === 1 && !split) c.position.set(0, 1.95, -2.0); c.scale.setScalar(back(clamp(a), 2.2) * (split ? 1 : 1.2)); c.rotation.set(0, Math.sin(t * 1.4 + j) * .5, Math.sin(t + j) * .06); });
    // Marco's coins fly away
    lost.forEach((c, k) => { const t0 = T.ott + k * .07, u = (t - t0) / 1.1; c.visible = i === 1 && u > 0 && u < 1; if (!c.visible) return; c.position.set(MX + .1 + Math.sin(k * 2.1) * .3 * u + u * .9, 1.0 + u * 1.3 + Math.sin(u * Math.PI) * .3, -1.85 + u * .4); c.rotation.set(t * 6 + k, t * 3, Math.PI / 2); });
    // Buddy coin
    { const a = A(t, T.b - .35, .4); bCoin.visible = i === 2 && a > 0; if (bCoin.visible) { bCoin.position.set(0, 1.9 + Math.sin(t * 2) * .03, -1.7); bCoin.scale.setScalar(back(clamp(a), 2.2) * .75); bCoin.rotation.set(Math.PI / 2, 0, 0); bCoin.rotateZ(TAU * 2 * eo(A(t, T.b - .35, 1.2)) + Math.sin(t * 1.5) * .25); } }
    // big phone (line 3)
    const pa = i === 3 ? A(t, l.t0 - .1, .45) : 0; bigPh.visible = pa > 0; dim.material.opacity = i === 3 ? .55 * clamp(pa) : 0; dim.visible = dim.material.opacity > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.tc, T.tt, T.t50); bScr.tx.needsUpdate = true; }
    // coin rain
    if (i === 1 && t > T.guad) coinRain(rainB, t, T.guad - .2, A(t, T.guad, .3), W / (H / 2)); else if (i === 6 && t > T.li) coinRain(rainB, t, T.li - .3, A(t, T.li, .3), W / (H / 2)); else rainB.visible = false;
    if (i === 2 && t > T.b) coinRain(rainM, t, T.b - .1, A(t, T.b, .3), W / H); else if (i === 5 && t > T.c150 - .1) coinRain(rainM, t, T.c150 - .4, A(t, T.c150, .3) * (1 - A(t, T.costa - .3, .4)), W / H); else rainM.visible = false;
    comp.render();

    // ---------- 2D overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (split) { X.fillStyle = '#ffffff'; X.fillRect(0, H / 2 - 5, W, 10); X.fillStyle = OUT; X.fillRect(0, H / 2 - 9, W, 4); X.fillRect(0, H / 2 + 5, W, 4);
      const va = A(t, i === 6 ? l.t0 - .1 : 0, .3); tag('VS', 540, H / 2, va, GOLD, 60, OUT);
      tag('MARCO', 200, H / 2 - 70, va, '#3d7fd9', 50); tag('LUCA', 200, H / 2 + 70, va, '#d94a4a', 50);
      const [mx, my] = project(V(MX + .62, 1.85, -2.0), camA, TOP), [lx, ly] = project(V(LX + .62, 1.85, -2.0), camB, BOT);
      if (i === 0) { tag('80 €', mx, my + 160, A(t, T.gioco - .2, .3), '#ffffff', 50, OUT); tag('80 €', lx, ly + 160, A(t, T.gioco - .2, .3), '#ffffff', 50, OUT); }
      if (i === 1) { tag('PAGATO -80 €', 760, 640, A(t, T.pag - .1, .3), RED, 56); tag(t > T.guad - .1 ? 'GRATIS +70 €' : '80 €', 760, 1600 - 340, A(t, t > T.guad - .1 ? T.guad - .1 : 0, .3), t > T.guad - .1 ? GREEN : '#ffffff', 56, t > T.guad - .1 ? '#fff' : OUT); if (t > T.guad) confetti(t, T.guad, 30); }
      if (i === 6) { tag('-80 €', 780, 640, A(t, T.mp - .1, .3), RED, 70); tag('+70 €', 780, 1260, A(t, T.li - .1, .3), GREEN, 70); if (t > T.tu - .1) { tag('E TU?', 540, H / 2, A(t, T.tu - .1, .3), GOLD, 90, OUT); } }
    } else {
      if (i === 2) { if (t > T.b - .1) tag('BUDDY', ...project(V(0, 1.62, -1.7), camM, FULL), A(t, T.b - .1, .3), OUT, 66, GOLD); if (t > T.b) confetti(t, T.b, 40); tag('IL TRUCCO?', 540, 470, A(t, T.truc - .1, .3) * (1 - A(t, T.b - .1, .2)), RED, 66); }
      if (i === 3) { neon('PASSO 1', 540, 470, 64, '#ffffff', A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
      if (i === 4) { codeCard(560, 345, .5, 1, t); neon('PASSO 2', 540, 470, 64, '#ffffff', A(t, l.t0, .3)); FRI.forEach((f, j) => { if (!f.g.visible) return; const [x, y] = project(V(LX + (j ? .82 : -.82), 1.72, PZ), camM, FULL); tag('+50 €', x, y, A(t, T.c50 + j * .3, .3), GREEN, 52); });
        const got = t > T.c50 + .3 ? 150 : t > T.c50 ? 100 : 50; tag(`LUCA: ${got} €`, 540, 1560, A(t, T.c50, .3), GOLD, 60, OUT); }
      if (i === 5) receipt(t);
      if (i === 7) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  function receipt(t) { const a = A(t, T.c150 - .2, .35); if (a <= 0) return; const k = back(clamp(a), 1.8); X.save(); X.translate(540, 1240); X.scale(k, k); X.rotate(-.03);
    X.fillStyle = 'rgba(0,0,0,.3)'; X.beginPath(); X.roundRect(-322, -238, 660, 470, 26); X.fill(); X.fillStyle = '#fffaf0'; X.strokeStyle = OUT; X.lineWidth = 7; X.beginPath(); X.roundRect(-330, -250, 660, 470, 26); X.fill(); X.stroke();
    const row = (s, v, y, c, ta) => { const ra = A(t, ta, .25); if (ra <= 0) return; X.globalAlpha = clamp(ra); X.font = "44px 'Lilita One'"; X.textBaseline = 'middle'; X.textAlign = 'left'; X.fillStyle = OUT; X.fillText(s, -280, y); X.textAlign = 'right'; X.fillStyle = c; X.fillText(v, 280, y); X.globalAlpha = 1; };
    row('Bonus iscrizione', '+50 €', -180, GREEN, T.c150 - .1); row('2 amici × 50 €', '+100 €', -100, GREEN, T.c150 + .2); row('Gioco', '-80 €', -20, RED, T.costa);
    if (t > T.sett - .3) { X.fillStyle = OUT; X.fillRect(-280, 40, 560, 6); const s = back(A(t, T.sett - .3, .35), 2.4); X.save(); X.translate(0, 130); X.scale(s, s); X.font = "50px 'Lilita One'"; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillStyle = OUT; X.fillText('Avanzano', -280, 0); X.textAlign = 'right'; X.fillStyle = GREEN; X.font = "84px 'Lilita One'"; X.fillText('+70 €', 280, 0); X.restore(); }
    X.restore(); if (t > T.sett) confetti(t, T.sett, 30); }
  const EV = [{ t: 0, type: 'whoosh' }, { t: .05, type: 'pop' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(T.gioco - .2, 'pop'); at(T.pag - .1, 'boing'); for (let k = 0; k < 8; k++) at(T.ott + k * .07, 'coin'); at(T.guad - .1, 'cash'); at(T.truc, 'pop'); at(T.b - .35, 'cash'); at(T.b, 'ding');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); at(T.due - .2, 'pop'); at(T.due + .05, 'pop'); at(T.c50, 'coin'); at(T.c50 + .3, 'coin'); at(T.c150 - .1, 'cash'); at(T.c150 + .2, 'pop'); at(T.costa, 'snap'); at(T.sett - .3, 'cash');
  at(T.mp - .1, 'boing'); at(T.li - .1, 'cash'); at(T.tu - .1, 'ding'); at(wt(L[7], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCover(); drawCoin(); { const g = euroT.g; g.fillStyle = '#f0b52a'; g.fillRect(0, 0, 256, 256); g.font = "170px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#b8780a'; g.fillText('€', 128, 140); euroT.tx.needsUpdate = true; } render(0); window.READY = true; });
});
