// "Manca una settimana a Natale e tu non hai ancora fatto i regali?" — realistic three.js living room on a December evening: the wall calendar tears
// off 14 → 18 DICEMBRE (-7), the camera pulls back to a guy on the sofa next to a lit Christmas tree with NOTHING under it (0 REGALI).
// "Tranquillo": he opens Buddy on his phone (account, friend code, purchase ≥ 10 €): a €50 coin flies to the tree and becomes the first gift.
// He sends his code to six friends: their messages pop in, coins fly in through the window and a gift appears for each.
// "Sei amici: 350 €": he jumps up cheering, Santa hat, the tree glows, seven gifts, stamp REGALI FATTI; the calendar still says 18: -7. Code.
import { THREE, RoundedBoxGeometry, scene, camM, comp, V, M, mesh, canvasTex, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { human, holdPhone, phoneProp } from './human.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const EMAT = [GOLD_M, eFaceM, eFaceM];
scene.children.filter(o => o.isMesh && o.geometry.type === 'PlaneGeometry' && o.geometry.parameters.width === 24).forEach(o => o.visible = false);
scene.children.filter(o => o.isLight).forEach(o => o.visible = false);
camM.far = 100; camM.near = .03; camM.updateProjectionMatrix(); scene.background = new THREE.Color('#120e18'); scene.environmentIntensity = .25;
if (comp.passes[1]) { comp.passes[1].strength = .35; comp.passes[1].threshold = .9; comp.passes[1].radius = .5; }
const ease = u => u * u * (3 - 2 * u);

// ---------- living room ----------
const wpT = canvasTex(512, 512); { const g = wpT.g; g.fillStyle = '#5a6b5e'; g.fillRect(0, 0, 512, 512); for (let x = 0; x < 512; x += 64) { g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(x, 0, 30, 512); }
  for (let k = 0; k < 3000; k++) { g.fillStyle = `rgba(0,0,0,${Math.random() * .04})`; g.fillRect(Math.random() * 512, Math.random() * 512, 2, 2); } wpT.tx.wrapS = wpT.tx.wrapT = THREE.RepeatWrapping; wpT.tx.repeat.set(4, 3); }
const wallM = M('#ffffff', { map: wpT.tx, roughness: .92 });
mesh(new THREE.PlaneGeometry(8, 3.2), wallM, V(0, 1.6, -3), scene, false); [-3.2, 3.2].forEach(dx => { const w = mesh(new THREE.PlaneGeometry(8, 3.2), wallM, V(dx, 1.6, 1), scene, false); w.rotation.y = dx < 0 ? Math.PI / 2 : -Math.PI / 2; });
mesh(new THREE.PlaneGeometry(8, 8), M('#f2eee6', { roughness: .95 }), V(0, 3.2, 1), scene, false).rotation.x = Math.PI / 2;
const parT = canvasTex(1024, 1024); { const g = parT.g; for (let r = 0; r < 16; r++) for (let k = -1; k < 5; k++) { const off = (r % 2) * 128; g.fillStyle = `hsl(28,${35 + hash(r * 7 + k) * 12}%,${30 + hash(r * 3 + k) * 10}%)`; g.fillRect(off + k * 256 + 2, r * 64 + 2, 252, 60);
  for (let j = 0; j < 6; j++) { g.strokeStyle = 'rgba(60,30,15,.12)'; g.beginPath(); const y = r * 64 + 8 + j * 9; g.moveTo(off + k * 256, y); g.lineTo(off + k * 256 + 256, y + Math.sin(j + k) * 3); g.stroke(); } } parT.tx.wrapS = parT.tx.wrapT = THREE.RepeatWrapping; parT.tx.repeat.set(3, 3); }
mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshPhysicalMaterial({ map: parT.tx, roughness: .4, clearcoat: .5, clearcoatRoughness: .25 }), V(0, 0, 1), scene, false).rotation.x = -Math.PI / 2;
mesh(new THREE.BoxGeometry(8, .12, .04), M('#efe9de'), V(0, .06, -2.98), scene, false);
const rugT = canvasTex(256, 256); { const g = rugT.g; g.fillStyle = '#8a2a30'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(255,230,190,.5)'; g.lineWidth = 6; g.strokeRect(14, 14, 228, 228); g.strokeRect(30, 30, 196, 196); for (let k = 0; k < 2000; k++) { g.fillStyle = `rgba(0,0,0,${Math.random() * .08})`; g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2); } }
mesh(new THREE.PlaneGeometry(2.6, 1.6), M('#ffffff', { map: rugT.tx, roughness: 1 }), V(.1, .006, -1.4), scene, false).rotation.x = -Math.PI / 2;
const skyT = canvasTex(256, 320), WX = -1.9, WY = 1.6;
mesh(new THREE.PlaneGeometry(1.0, 1.3), new THREE.MeshBasicMaterial({ map: skyT.tx, toneMapped: false, color: '#9aa0b8' }), V(WX, WY, -2.985), scene, false);
const fm = M('#f4efe6'); [[0, .69, 1.14, .08], [0, -.69, 1.14, .08], [-.54, 0, .08, 1.46], [.54, 0, .08, 1.46], [0, 0, .05, 1.38], [0, 0, 1.05, .05]].forEach(([x, y, w, h]) => mesh(new THREE.BoxGeometry(w, h, .08), fm, V(WX + x, WY + y, -2.95)));
mesh(new THREE.BoxGeometry(1.25, .05, .2), fm, V(WX, WY - .72, -2.9)); [-1, 1].forEach(d => mesh(new THREE.BoxGeometry(.3, 2.1, .05), M('#6a2028', { roughness: .95 }), V(WX + d * .74, 1.75, -2.88)));
function drawSky(t) { const g = skyT.g, gr = g.createLinearGradient(0, 0, 0, 320); gr.addColorStop(0, '#0d1638'); gr.addColorStop(1, '#3a4a88'); g.fillStyle = gr; g.fillRect(0, 0, 256, 320);
  g.fillStyle = '#1a2450'; for (let k = 0; k < 5; k++) g.fillRect(k * 56 - 6, 200 - hash(k + 2) * 70, 48, 200); g.fillStyle = '#ffd27a'; for (let k = 0; k < 14; k++) g.fillRect(hash(k + 5) * 240, 170 + hash(k + 8) * 120, 6, 8);
  g.fillStyle = '#e8eeff'; g.fillRect(0, 296, 256, 24); g.fillStyle = '#ffffff'; for (let k = 0; k < 50; k++) { const x = (hash(k) * 256 + Math.sin(t * 1.3 + k) * 10 + 256) % 256, y = (hash(k + 50) * 320 + t * (30 + hash(k + 9) * 40)) % 320; g.globalAlpha = .55 + hash(k + 3) * .45; g.beginPath(); g.arc(x, y, 1.4 + hash(k + 1) * 1.6, 0, TAU); g.fill(); }
  g.globalAlpha = 1; skyT.tx.needsUpdate = true; }
const fabT = canvasTex(256, 256); { const g = fabT.g; g.fillStyle = '#3d5a72'; g.fillRect(0, 0, 256, 256); for (let k = 0; k < 5000; k++) { g.fillStyle = `rgba(${Math.random() > .5 ? '255,255,255' : '0,0,0'},${Math.random() * .06})`; g.fillRect(Math.random() * 256, Math.random() * 256, 1, 2); } fabT.tx.wrapS = fabT.tx.wrapT = THREE.RepeatWrapping; fabT.tx.repeat.set(2, 2); }
const SX = -.4, sofaM = M('#ffffff', { map: fabT.tx, roughness: .95 });
mesh(new RoundedBoxGeometry(2.1, .3, .9, 4, .06), sofaM, V(SX, .2, -2.45)); [-.5, .5].forEach(dx => mesh(new RoundedBoxGeometry(1.0, .16, .82, 4, .07), sofaM, V(SX + dx, .42, -2.42)));
mesh(new RoundedBoxGeometry(2.1, .7, .24, 4, .08), sofaM, V(SX, .74, -2.84)); [-1, 1].forEach(d => mesh(new RoundedBoxGeometry(.2, .58, .92, 4, .08), sofaM, V(SX + d * 1.0, .4, -2.45)));
mesh(new RoundedBoxGeometry(.42, .38, .13, 4, .06), M('#d8c49a', { roughness: .95 }), V(SX - .72, .7, -2.66)).rotation.z = .2;
mesh(new RoundedBoxGeometry(.4, .36, .13, 4, .06), M('#a8303c', { roughness: .95 }), V(SX + .72, .7, -2.66)).rotation.z = -.18;
mesh(new RoundedBoxGeometry(1.0, .05, .55, 3, .02), M('#6a4a30', { roughness: .45 }), V(SX + .1, .4, -1.35)); [[-.42, -.22], [.42, -.22], [-.42, .22], [.42, .22]].forEach(([x, z]) => mesh(new THREE.CylinderGeometry(.025, .02, .38, 8), M('#4a3020'), V(SX + .1 + x, .19, -1.35 + z)));
mesh(new THREE.CylinderGeometry(.045, .04, .1, 20), M('#e8e2d6', { roughness: .3 }), V(SX + .3, .48, -1.3));
mesh(new THREE.CylinderGeometry(.16, .18, .03, 24), M('#2a2a2a', { metalness: .6 }), V(-1.95, .015, -2.6)); mesh(new THREE.CylinderGeometry(.016, .016, 1.5, 10), M('#2a2a2a', { metalness: .6 }), V(-1.95, .76, -2.6));
mesh(new THREE.CylinderGeometry(.14, .22, .3, 24, 1, true), M('#fff3d6', { emissive: '#ffcf8a', emissiveIntensity: .8, side: THREE.DoubleSide }), V(-1.95, 1.6, -2.6), scene, false);
// wall calendar (tear-off) between sofa and tree
const CAL = new THREE.Group(); CAL.position.set(.95, 1.55, -2.96); scene.add(CAL);
mesh(new RoundedBoxGeometry(.42, .52, .03, 3, .01), M('#f4efe6', { roughness: .8 }), V(0, 0, 0), CAL); mesh(new THREE.BoxGeometry(.44, .09, .04), M('#c8303c', { roughness: .6 }), V(0, .27, 0), CAL);
function pageTex(n) { const t = canvasTex(256, 280), g = t.g; g.fillStyle = '#fffdf7'; g.fillRect(0, 0, 256, 280); g.fillStyle = '#d32f2f'; g.fillRect(0, 0, 256, 60); g.font = "44px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('DICEMBRE', 128, 32);
  g.fillStyle = '#1a1a22'; g.font = "170px 'Lilita One'"; g.fillText(String(n), 128, 168); g.font = "28px 'Lilita One'"; g.fillStyle = '#8a8a99'; g.fillText(['LUNEDÌ', 'MARTEDÌ', 'MERCOLEDÌ', 'GIOVEDÌ', 'VENERDÌ', 'SABATO', 'DOMENICA'][n % 7], 128, 258); return t; }
const PAGES = [18, 17, 16, 15, 14].map((n, k) => { const p = new THREE.Group(); CAL.add(p); p.position.set(0, .22, .018 + k * .002); const m = mesh(new THREE.PlaneGeometry(.38, .42), new THREE.MeshStandardMaterial({ color: '#e6e2da', roughness: .9, side: THREE.DoubleSide }), V(0, -.21, 0), p, false); return { p, m, n }; });
// Christmas tree
const TX = 1.9, TZ = -2.3, tree = new THREE.Group(); tree.position.set(TX, 0, TZ); scene.add(tree);
mesh(new THREE.CylinderGeometry(.22, .18, .24, 20), M('#8a2a2a', { roughness: .6 }), V(0, .12, 0), tree); mesh(new THREE.CylinderGeometry(.05, .06, .3, 10), M('#5a3a24'), V(0, .36, 0), tree);
const needleT = canvasTex(256, 256); { const g = needleT.g; g.fillStyle = '#244f34'; g.fillRect(0, 0, 256, 256); for (let k = 0; k < 4000; k++) { g.strokeStyle = `rgba(${Math.random() > .5 ? '90,150,100' : '10,30,20'},${.3 + Math.random() * .4})`; g.lineWidth = 1; const x = Math.random() * 256, y = Math.random() * 256; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y + 7); g.stroke(); } }
const treeM = new THREE.MeshStandardMaterial({ map: needleT.tx, roughness: .85, flatShading: true });
for (let k = 0; k < 7; k++) { const u = k / 6, r = lerp(.78, .2, u), y = .55 + u * 1.45; const c = mesh(new THREE.ConeGeometry(r, .55, 14, 3), treeM, V(0, y, 0), tree); c.rotation.y = k * .7; const pos = c.geometry.attributes.position; for (let j = 0; j < pos.count; j++) { if (pos.getY(j) < .2) { pos.setX(j, pos.getX(j) * (1 + (hash(j + k * 50) - .5) * .25)); pos.setZ(j, pos.getZ(j) * (1 + (hash(j + k * 50 + 7) - .5) * .25)); } } c.geometry.computeVertexNormals(); }
const starS = new THREE.Shape(); for (let k = 0; k < 10; k++) { const r = k % 2 ? .05 : .12, a = Math.PI / 2 + k * Math.PI / 5; k ? starS.lineTo(Math.cos(a) * r, Math.sin(a) * r) : starS.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
const star = mesh(new THREE.ExtrudeGeometry(starS, { depth: .03, bevelEnabled: true, bevelSize: .008, bevelThickness: .008 }), M('#ffc23a', { metalness: .6, roughness: .3, emissive: '#ffb000', emissiveIntensity: 1.6 }), V(0, 2.32, -.015), tree);
const BULBC = ['#ff3b3b', '#ffd23a', '#ffe9c0', '#ffb060', '#ff7fd0'], bulbs = [];
for (let k = 0; k < 60; k++) { const u = k / 60, h = .45 + u * 1.65, r = lerp(.78, .2, (h - .5) / 1.5) * .92 + .02, a = u * TAU * 5.2 + .4;
  const m = new THREE.MeshStandardMaterial({ color: BULBC[k % 5], emissive: BULBC[k % 5], emissiveIntensity: 2, roughness: .3 }); mesh(new THREE.SphereGeometry(.022, 10, 8), m, V(Math.cos(a) * r, h, Math.sin(a) * r), tree, false); bulbs.push({ m, k }); }
for (let k = 0; k < 16; k++) { const h = .55 + hash(k + 40) * 1.3, r = lerp(.78, .2, (h - .5) / 1.5) * .9 + .03, a = hash(k + 70) * TAU; mesh(new THREE.SphereGeometry(.04, 16, 12), new THREE.MeshPhysicalMaterial({ color: ['#c8303c', '#d8b45a', '#e8e8f0'][k % 3], metalness: .9, roughness: .15 }), V(Math.cos(a) * r, h, Math.sin(a) * r), tree); }
const treeL = new THREE.PointLight('#ffcf7a', 2.5, 4, 1.8); treeL.position.set(TX - .4, 1.1, TZ + .7); scene.add(treeL);
function gift(c, rib, s = 1) { const g = new THREE.Group(); const bm = new THREE.MeshPhysicalMaterial({ color: c, roughness: .35, clearcoat: .6 }), rm = M(rib, { roughness: .3, metalness: .4 });
  mesh(new RoundedBoxGeometry(.3 * s, .24 * s, .3 * s, 3, .015), bm, V(0, .12 * s, 0), g); mesh(new THREE.BoxGeometry(.05 * s, .245 * s, .305 * s), rm, V(0, .12 * s, 0), g); mesh(new THREE.BoxGeometry(.305 * s, .245 * s, .05 * s), rm, V(0, .12 * s, 0), g);
  [-1, 1].forEach(d => { const bw = mesh(new THREE.TorusGeometry(.045 * s, .015 * s, 8, 16), rm, V(d * .04 * s, .27 * s, 0), g); bw.rotation.y = Math.PI / 2; bw.scale.set(1, 1, .6); bw.rotation.z = d * .5; });
  g.visible = false; scene.add(g); return g; }
const GP = [[1.35, -1.85, 1.1, '#c8303c', '#ffd23a'], [2.4, -1.75, 1, '#2f6fae', '#ffffff'], [1.85, -1.55, 1.2, '#d8b45a', '#c8303c'], [1.1, -1.4, .85, '#3f8a5a', '#ffd23a'], [2.25, -1.3, .9, '#8a4ad0', '#ffffff'], [1.6, -1.15, .8, '#ffffff', '#c8303c'], [2.6, -2.15, 1.05, '#e86a2a', '#ffffff']];
const GIFTS = GP.map(([x, z, s, c, r], k) => { const g = gift(c, r, s); g.position.set(x, 0, z); g.rotation.y = (hash(k) - .5) * 1.2; return g; });
// lights
const moon = new THREE.DirectionalLight('#9fb8ff', .7); moon.position.set(-3, 3, -1); moon.target.position.set(0, .5, -1); scene.add(moon, moon.target);
const key = new THREE.SpotLight('#ffe2c0', 14, 9, .75, .6, 1.6); key.position.set(1.2, 2.9, .8); key.target.position.set(.2, .6, -2.2); scene.add(key, key.target); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0003; key.shadow.normalBias = .02;
const lamp = new THREE.PointLight('#ffc78a', 3.5, 5, 1.8); lamp.position.set(-1.95, 1.55, -2.4); scene.add(lamp);
scene.add(new THREE.HemisphereLight('#c8c0ff', '#3a2a24', .4)); const fill = new THREE.PointLight('#ffd0b0', 1.5, 7, 1.6); fill.position.set(0, 2.4, 1.2); scene.add(fill);
// the guy
const ME = human({ skin: '#e8b896', hair: '#3a2416', top: '#b8303a', pants: '#3a4a68', shoes: '#e8e4dc', sole: '#ffffff' }); scene.add(ME.root);
const ph = phoneProp('#2b3a55', '#ffe3a0'); ME.handR.add(ph); ph.position.set(0, -.03, .02);
const hatG = new THREE.Group(); hatG.position.y = .3; hatG.scale.setScalar(1.35); ME.head.add(hatG); const hat = new THREE.Group(); hatG.add(hat); hat.visible = false;
mesh(new THREE.ConeGeometry(.11, .24, 24), M('#c81e2e', { roughness: .85 }), V(0, .19, -.02), hat).rotation.x = -.4; mesh(new THREE.TorusGeometry(.1, .028, 12, 32), M('#ffffff', { roughness: 1 }), V(0, .1, 0), hat).rotation.x = Math.PI / 2;
mesh(new THREE.SphereGeometry(.035, 14, 12), M('#ffffff', { roughness: 1 }), V(0, .28, -.1), hat);
const FLY = new THREE.InstancedMesh(new THREE.CylinderGeometry(.06, .06, .012, 24), EMAT, 12); FLY.frustumCulled = false; scene.add(FLY);
const rain = rainMesh(camM), dm = new THREE.Object3D();
const SHOT = { cal: [V(.95, 1.58, -1.95), V(.95, 1.53, -2.96), 50], room: [V(.4, 1.55, 2.4), V(.4, 1.0, -2.3), 56], tree: [V(.7, .95, .2), V(1.8, .35, -2.0), 52], me: [V(.35, 1.35, .3), V(-.35, .95, -2.4), 44],
  wide: [V(.5, 1.6, 2.6), V(.7, .8, -2.2), 60], up: [V(.2, 1.5, 1.7), V(.3, 1.45, -2.0), 58], end: [V(.4, 1.5, 2.5), V(.6, 1.25, -2.2), 58] };
bigPh.traverse(o => { if (o.material) { o.material.depthTest = false; o.renderOrder = 999; } }); dim.material.depthTest = false; dim.renderOrder = 998;

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { man: wt(L[0], /manca/i), set: wt(L[0], /settimana/i), nat: wt(L[0], /natale/i), tu: wt(L[0], /^tu/i), reg: wt(L[0], /regali/i), tra: wt(L[1], /^ma/i), vuo: wt(L[1], /vuoto/i), apr: wt(L[1], /apri/i), bud: wt(L[1], /buddy/i), cod: wt(L[1], /codice/i),
    acq: wt(L[2], /acquisto/i), arr: wt(L[2], /arrivano/i), c50: wt(L[2], /cinquanta/i), ami: wt(L[3], /amici/i), c50b: wt(L[3], /cinquanta/i), ogn: wt(L[3], /ognuno/i),
    sei: wt(L[4], /sei/i), c350: wt(L[4], /trecentocinquanta/i), regf: wt(L[4], /regali/i), fat: wt(L[4], /fatti/i), sette: wt(L[4], /sette/i), code: wt(L[5], /codice/i) };
  const SEQ = [[0, 0, 'cal'], [T.set + .2, 1.1, 'room'], [T.reg - .25, .6, 'tree'], [L[1].t0 - .1, .7, 'me'], [T.c50 - .1, .6, 'tree'], [L[3].t0 - .15, .9, 'wide'], [L[4].t0 - .1, .6, 'up'], [T.sette - .3, .8, 'end']];
  function cam(t) { let p = SHOT.cal[0].clone(), q = SHOT.cal[1].clone(), f = SHOT.cal[2]; for (const [t0, d, n] of SEQ) { if (t < t0) break; const u = d ? ease(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); }
    if (t > L[3].t0 && t < L[4].t0) { const a = (t - L[3].t0) * .12; p.x += Math.sin(a) * .8; } setCam(camM, [p, q, f], 1, t); }
  const flipT = k => T.man - .25 + k * Math.max(.12, (T.set - T.man + .1) / 4);
  const FRN = [['Anna', '#ff5d8f'], ['Luca', '#4cc3ff'], ['Giulia', '#22b462'], ['Marco', '#e8a02a'], ['Sara', '#9b7cf0'], ['Fede', '#ff8a3a']];
  const frT = k => T.ami - .1 + k * .55, coinT = k => frT(k) + .25, giftT = [T.c50 + .75, ...FRN.map((f, k) => coinT(k) + .7)];
  let lastSky = -1;
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); setViews([{ cam: camM, ...FULL }]);
    if (Math.floor(t * 15) !== lastSky) { drawSky(t); lastSky = Math.floor(t * 15); }
    PAGES.forEach((P, k) => { if (P.n === 18) return; const u = clamp((t - flipT(4 - k)) / .35); P.p.rotation.x = -u * 2.4; P.p.position.z = .018 + k * .002 + u * .05; P.p.position.y = .22 - u * u * .9; P.p.visible = u < 1; });
    bulbs.forEach(b => b.m.emissiveIntensity = 1.3 + Math.sin(t * 3 + b.k * 1.7) * .7 + (i >= 4 ? .8 : 0)); treeL.intensity = 2.5 + (i >= 4 ? 2 : 0); star.rotation.y = Math.sin(t) * .3;
    GIFTS.forEach((g, k) => { const a = clamp((t - giftT[k]) / .35); g.visible = t > giftT[k]; if (g.visible) { g.scale.setScalar(back(a, 2.2)); g.position.y = (1 - eo(a)) * .5; } });
    ME.rest(); hat.visible = false; ph.visible = false;
    const stand = i >= 4 ? ease(clamp((t - T.c350 + .2) / .45)) : 0;
    ME.root.position.set(SX + .05, 0, -2.42 + stand * .5); ME.root.rotation.y = 0; ME.sit(1 - stand, .5);
    if (i === 0) { const shock = t > T.tu - .1; ME.face({ shock: shock ? 1 : 0, sad: shock ? 0 : 1 }); ME.head.rotation.y = t > T.reg - .3 ? .55 : 0; if (shock) { ME.AR.sh.rotation.set(-2.6, 0, .3); ME.AR.el.rotation.x = -1.4; } }
    else if (i <= 2) { ph.visible = true; holdPhone(ME, ease(clamp((t - L[1].t0 + .1) / .5))); ME.head.rotation.x = .3; ME.face(i === 1 && t < T.tra ? { sad: 1 } : { happy: 1 }); if (i === 2 && t > T.c50) ME.head.rotation.set(.05, .6, 0); }
    else if (i === 3) { ph.visible = true; holdPhone(ME, 1); ME.head.rotation.x = .25; ME.face({ happy: 1 }); if (t > coinT(0)) ME.head.rotation.y = .4 * Math.sin(t * 2); }
    else { ME.face({ happy: 1, shock: t < T.c350 + .2 ? 1 : 0 }); const up = stand; [ME.AL, ME.AR].forEach((a, k) => { a.sh.rotation.x = lerp(a.sh.rotation.x, -2.7 + Math.sin(t * 8 + k) * .15, up); a.sh.rotation.z = (k ? 1 : -1) * -.35 * up; a.el.rotation.x = -.3 * up; });
      ME.root.position.y = up * Math.abs(Math.sin(t * 6)) * .08 * (t < T.fat + .6 ? 1 : 0); hat.visible = t > T.fat - .5; if (hat.visible) { const a = clamp((t - T.fat + .5) / .4); hat.position.y = (1 - eo(a)) * .6; hat.rotation.z = (1 - a) * .6 - .12; } }
    let nf = 0; ME.root.updateMatrixWorld(true); const php = new THREE.Vector3(); ME.handR.getWorldPosition(php);
    const fly = (from, to, t0, d, s, k) => { const u = clamp((t - t0) / d); if (t < t0 || u >= 1) return; const p = from.clone().lerp(to, ease(u)); p.y += Math.sin(Math.PI * u) * .7; dm.position.copy(p); dm.rotation.set(t * 7 + k, t * 5, 0); dm.scale.setScalar(s); dm.updateMatrix(); FLY.setMatrixAt(nf++, dm.matrix); };
    if (i === 2) fly(php, V(GP[0][0], .3, GP[0][1]), T.c50, .75, 1.6, 0);
    if (i === 3) FRN.forEach((f, k) => fly(V(WX + (k - 2.5) * .12, WY, -2.8), V(GP[k + 1][0], .3, GP[k + 1][1]), coinT(k), .7, 1.2, k));
    FLY.count = nf; FLY.instanceMatrix.needsUpdate = true;
    const pa = (i === 1 ? A(t, T.apr - .2, .4) : 0) || (i === 2 ? 1 - clamp((t - T.c50 + .25) / .3) : 0); bigPh.visible = pa > 0; dim.visible = pa > 0; dim.material.opacity = .55 * clamp(pa);
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .04, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .06, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.cod, T.acq, T.arr, true); bScr.tx.needsUpdate = true; }
    bCoin.visible = false;
    if (i === 4 && t > T.c350 - .1) coinRain(rain, t, T.c350 - .4, A(t, T.c350, .3) * (1 - clamp((t - T.regf - .6) / .5)), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    snow(t, i === 0 ? .7 : .35);
    if (i === 0) { if (t > T.set - .1 && t < T.reg - .15) { const s = back(A(t, T.set - .1, .3), 2.4); X.save(); X.translate(540, 1420); X.scale(s, s); neon('-7', 0, 0, 260, '#ff4a4a', 1); X.restore(); }
      tag('18 DICEMBRE', 540, 1640, A(t, T.set, .3), OUT, 60, GOLD);
      if (t > T.reg - .15) { const a = A(t, T.reg - .15, .3), s2 = back(clamp(a), 2.2); X.save(); X.translate(540, 1500); X.rotate(-.05); X.scale(s2, s2); X.font = "120px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 18; X.strokeStyle = OUT; X.strokeText('0 REGALI', 0, 0); X.fillStyle = RED; X.fillText('0 REGALI', 0, 0); X.restore(); } }
    if (i === 1 && t < T.apr - .1) { tag('SALDO: 0,00 €', 540, 1480, A(t, T.vuo - .15, .3), RED, 84); neon('MA...', 540, 1660, 110, GOLD, A(t, T.tra, .3)); }
    if (i === 2 && t > T.c50 - .1) { tag('+50 €', 540, 1420, A(t, T.c50, .3), GREEN, 120); confetti(t, T.c50, 40); tag('= 1 REGALO', 540, 1580, A(t, giftT[0], .3), OUT, 58, GOLD); }
    if (i === 3) { codeCard(560, 345, .5, 1, t); notes(t); const n = FRN.filter((f, k) => t > giftT[k + 1]).length; tag('REGALI: ' + (1 + n), 540, 1760, A(t, frT(0), .3), OUT, 60, GOLD); }
    if (i === 4) { const v = t < T.c350 ? 0 : 350 * eo(clamp((t - T.c350) / .6)); tag('6 AMICI', 540, 470, A(t, T.sei - .1, .3), OUT, 60, GOLD); if (t > T.c350 - .1) tag(Math.round(v / 10) * 10 + ' €', 540, 600, A(t, T.c350 - .1, .3), GREEN, 104);
      if (t > T.c350) confetti(t, T.c350, 40); if (t > T.fat - .3) stamp('REGALI FATTI', 540, 1460, A(t, T.fat - .2, .25), '#22b462'); if (t > T.sette - .2) tag('E MANCANO ANCORA 7 GIORNI', 540, 1660, A(t, T.sette - .2, .3), OUT, 50, GOLD); }
    if (i === 5) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.code - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  function snow(t, a) { X.save(); X.fillStyle = '#ffffff'; for (let k = 0; k < 40; k++) { const u = (t * (.04 + hash(k) * .04) + hash(k + 7)) % 1, x = (hash(k + 3) * 1080 + Math.sin(t + k) * 30), y = u * 1920; X.globalAlpha = a * (.3 + hash(k + 11) * .4); X.beginPath(); X.arc(x, y, 3 + hash(k + 5) * 4, 0, TAU); X.fill(); } X.restore(); }
  function notes(t) { FRN.forEach(([n, c], k) => { const a = A(t, frT(k), .3); if (a <= 0) return; const y = 1130 + k * 100, s = back(clamp(a), 2); X.save(); X.translate(540, y); X.scale(s, s);
    X.fillStyle = 'rgba(255,255,255,.96)'; X.strokeStyle = OUT; X.lineWidth = 5; X.beginPath(); X.roundRect(-400, -44, 800, 88, 28); X.fill(); X.stroke(); X.fillStyle = c; X.beginPath(); X.arc(-345, 0, 30, 0, TAU); X.fill();
    X.font = "36px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#fff'; X.fillText(n[0], -345, 3); X.textAlign = 'left'; X.fillStyle = OUT; X.font = "34px 'Lilita One'"; X.fillText(n + ': iscritto/a!', -295, 2); X.textAlign = 'right'; X.fillStyle = GREEN; X.font = "40px 'Lilita One'"; if (t > coinT(k)) X.fillText('+50 €', 375, 2); X.restore(); }); }
  function stamp(s, x, y, a, col) { if (a <= 0) return; const k = lerp(2.2, 1, eo(clamp(a))); X.save(); X.translate(x, y); X.rotate(-.08); X.scale(k, k); X.globalAlpha = clamp(a * 2); X.font = "90px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle';
    const w = X.measureText(s).width + 80; X.fillStyle = 'rgba(255,255,255,.92)'; X.beginPath(); X.roundRect(-w / 2, -76, w, 152, 24); X.fill(); X.strokeStyle = col; X.lineWidth = 14; X.stroke(); X.fillStyle = col; X.fillText(s, 0, 8); X.restore(); }
  const EV = [{ t: 0, type: 'whoosh' }]; const at = (t, type) => EV.push({ t, type });
  for (let k = 0; k < 4; k++) at(flipT(k), 'click'); at(T.set - .1, 'pop'); at(T.set + .2, 'whoosh'); at(T.reg - .15, 'thud'); at(T.vuo - .15, 'thud'); at(T.tra, 'ding'); at(T.apr - .2, 'whoosh'); at(T.cod, 'click'); at(T.acq, 'pop'); at(T.c50, 'cash'); at(giftT[0], 'pop');
  at(L[3].t0 - .1, 'whoosh'); FRN.forEach((f, k) => { at(frT(k), 'ding'); at(giftT[k + 1], 'pop'); }); at(T.c350, 'cash'); at(T.fat - .2, 'snap'); at(T.sette, 'boing'); at(wt(L[5], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => {
    drawCoin(); drawSky(0); PAGES.forEach(P => { P.m.material.map = pageTex(P.n).tx; P.m.material.needsUpdate = true; }); render(0); window.READY = true; });
});
