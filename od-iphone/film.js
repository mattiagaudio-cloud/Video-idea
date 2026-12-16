// "Le persone si indebitano per un iPhone 18 Pro." — realistic three.js street at dusk in December: a minimalist glass phone store (generic, no logos).
// A guy walks in, picks up the new phone at the wooden table; the clerk's card terminal prints an endless instalment receipt (RATA 1/36 …) and a
// ball-and-chain "36 RATE" clamps onto his ankle. "Le persone intelligenti, invece": outside on a bench a guy with glasses opens Buddy on his phone
// while the debtor drags his ball out of the store. Sign-up (+50 €). Crane up: passers-by in the square light up one by one, coins fly to him,
// then a crowd of 100. "Trenta amici: 1.500 €": a coin whirlwind; back in the store he pays in one go (PAGATO), takes the box: SENZA RATE. Code.
import { THREE, RoundedBoxGeometry, scene, camM, comp, V, M, mesh, canvasTex, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { human, holdPhone, phoneProp } from './human.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const EMAT = [GOLD_M, eFaceM, eFaceM], BMAT = [GOLD_M, FACE_B, FACE_B];
scene.children.filter(o => o.isMesh && o.geometry.type === 'PlaneGeometry' && o.geometry.parameters.width === 24).forEach(o => o.visible = false);
scene.children.filter(o => o.isLight).forEach(o => o.visible = false);
camM.far = 400; camM.near = .05; camM.updateProjectionMatrix(); scene.environmentIntensity = .3;
if (comp.passes[1]) { comp.passes[1].strength = .32; comp.passes[1].threshold = .92; comp.passes[1].radius = .5; }
const ease = u => u * u * (3 - 2 * u);
const dotT = canvasTex(64, 64); { const g = dotT.g, gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }
const skyT = canvasTex(64, 512); { const g = skyT.g, gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#0b1433'); gr.addColorStop(.55, '#2b3c74'); gr.addColorStop(.85, '#8a6a8a'); gr.addColorStop(1, '#e8a070'); g.fillStyle = gr; g.fillRect(0, 0, 64, 512); }
scene.background = skyT.tx; scene.fog = new THREE.Fog('#2b3256', 30, 90);

// =================== street & buildings ===================
function tiles(base, line, n, rep, jitter = 6) { const t = canvasTex(512, 512), g = t.g; g.fillStyle = base; g.fillRect(0, 0, 512, 512); const s = 512 / n;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const c = hash(x * 13 + y * 7) * jitter; g.fillStyle = `rgba(${c > jitter / 2 ? '255,255,255' : '0,0,0'},${.03 + hash(x + y * 31) * .05})`; g.fillRect(x * s, y * s, s, s); }
  g.strokeStyle = line; g.lineWidth = 2; for (let k = 0; k <= n; k++) { g.beginPath(); g.moveTo(k * s, 0); g.lineTo(k * s, 512); g.stroke(); g.beginPath(); g.moveTo(0, k * s); g.lineTo(512, k * s); g.stroke(); }
  t.tx.wrapS = t.tx.wrapT = THREE.RepeatWrapping; t.tx.repeat.set(...rep); return t.tx; }
const plazaM = new THREE.MeshStandardMaterial({ map: tiles('#6f6a64', 'rgba(30,25,20,.5)', 8, [16, 8]), roughness: .55, metalness: .05 });
mesh(new THREE.PlaneGeometry(80, 40), plazaM, V(0, 0, 20), scene, false).rotation.x = -Math.PI / 2;
mesh(new THREE.BoxGeometry(80, .06, .5), M('#8c8680', { roughness: .6 }), V(0, .03, .25), scene, false);
const floorM = new THREE.MeshPhysicalMaterial({ map: tiles('#d7d2c9', 'rgba(120,110,100,.35)', 4, [3.5, 3]), roughness: .28, clearcoat: .4, clearcoatRoughness: .3 });
mesh(new THREE.PlaneGeometry(14, 12.5), floorM, V(0, .002, -6.25), scene, false).rotation.x = -Math.PI / 2;
const wallIn = M('#ebe7df', { roughness: .85 });
mesh(new THREE.PlaneGeometry(14, 6.2), wallIn, V(0, 3.1, -12.5), scene, false); [-7, 7].forEach(x => { const w = mesh(new THREE.PlaneGeometry(12.5, 6.2), wallIn, V(x, 3.1, -6.25), scene, false); w.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; });
const ceil = mesh(new THREE.PlaneGeometry(14, 12.5), new THREE.MeshStandardMaterial({ color: '#fbfaf6', emissive: '#fff9ee', emissiveIntensity: .32 }), V(0, 6.2, -6.25), scene, false); ceil.rotation.x = Math.PI / 2;
const wallScr = canvasTex(1400, 600);
function drawWallScr(t, mode = 0) { const g = wallScr.g, gr = g.createLinearGradient(0, 0, 1400, 600); gr.addColorStop(0, '#0a0a12'); gr.addColorStop(1, mode === 1 ? '#0e3a22' : mode === 2 ? '#1a1446' : '#3a1a10'); g.fillStyle = gr; g.fillRect(0, 0, 1400, 600);
  const rg = g.createRadialGradient(1000, 300, 0, 1000, 300, 380); rg.addColorStop(0, mode === 1 ? 'rgba(80,255,150,.35)' : mode === 2 ? 'rgba(140,120,255,.5)' : 'rgba(255,140,60,.45)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, 1400, 600);
  g.save(); g.translate(1000, 300); g.rotate(-.18 + Math.sin(t * .6) * .05); g.fillStyle = '#c8632a'; g.beginPath(); g.roundRect(-110, -230, 220, 460, 40); g.fill(); g.fillStyle = '#2a1a14'; g.beginPath(); g.roundRect(-90, -205, 110, 110, 30); g.fill();
  g.fillStyle = '#05060a'; [[-58, -175], [-58, -125], [-8, -150]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 20, 0, TAU); g.fill(); }); g.restore();
  g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = "150px 'Lilita One'"; g.fillText(mode === 2 ? '21 Pro' : '18 Pro', 110, 240); g.font = "56px 'Lilita One'"; g.fillStyle = mode ? '#7dffb0' : '#ffb27a'; g.fillText(mode === 2 ? 'il nuovo modello' : mode ? 'pagato. senza rate.' : 'da 1.499 €', 116, 360); wallScr.tx.needsUpdate = true; }
mesh(new THREE.PlaneGeometry(8, 3.43), new THREE.MeshBasicMaterial({ map: wallScr.tx, toneMapped: false, color: '#b8b8b8' }), V(0, 3.3, -12.45), scene, false);
const oakT = canvasTex(512, 128); { const g = oakT.g; g.fillStyle = '#c9a27a'; g.fillRect(0, 0, 512, 128); for (let k = 0; k < 60; k++) { g.strokeStyle = `rgba(110,70,35,${.06 + hash(k) * .1})`; g.lineWidth = 1 + hash(k + 3) * 2; g.beginPath(); const y = hash(k + 9) * 128; g.moveTo(0, y); for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x * .02 + k) * 3); g.stroke(); } }
const oakM = new THREE.MeshPhysicalMaterial({ map: oakT.tx, roughness: .45, clearcoat: .3 });
const dispT = canvasTex(128, 256); { const g = dispT.g, gr = g.createLinearGradient(0, 0, 128, 256); gr.addColorStop(0, '#ff9a4a'); gr.addColorStop(.5, '#b0306a'); gr.addColorStop(1, '#2a1a6a'); g.fillStyle = gr; g.fillRect(0, 0, 128, 256); }
const dispM = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffffff', emissiveMap: dispT.tx, emissiveIntensity: .9 });
const TABLES = [[-3.4, -4.6], [3.4, -4.6], [-3.4, -9.4], [3.4, -9.4]], COLS = ['#c8632a', '#9a9ca4', '#2b3a55', '#e8e4dc'];
TABLES.forEach(([x, z]) => { mesh(new THREE.BoxGeometry(1.15, .05, 4.2), oakM, V(x, .86, z)); [-1.5, 1.5].forEach(dz => mesh(new THREE.BoxGeometry(.9, .84, .06), oakM, V(x, .42, z + dz)));
  for (let k = 0; k < 6; k++) { const pz = z - 1.7 + k * .68; [-1, 1].forEach(d => { const p = new THREE.Group(); p.position.set(x + d * .3, .91, pz); scene.add(p);
    mesh(new RoundedBoxGeometry(.075, .155, .009, 3, .01), M(COLS[(k + (d > 0)) % 4], { metalness: .9, roughness: .25 }), V(0, 0, 0), p, false); mesh(new THREE.PlaneGeometry(.068, .146), dispM, V(0, 0, .0047), p, false); p.rotation.x = -Math.PI / 2 + .3; }); } });
function tree(x, z, s = 1) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g); mesh(new RoundedBoxGeometry(1, .7, 1, 3, .04), M('#d8d2c6', { roughness: .7 }), V(0, .35, 0), g);
  mesh(new THREE.CylinderGeometry(.05, .08, 2.2, 10), M('#6a5040', { roughness: .9 }), V(0, 1.6, 0), g); const lm = M('#3f6a3a', { roughness: .8, flatShading: true });
  for (let k = 0; k < 18; k++) { const a = hash(k) * TAU, r = .3 + hash(k + 4) * .5, y = 2.4 + hash(k + 8) * 1.1; mesh(new THREE.IcosahedronGeometry(.32 + hash(k + 2) * .2, 1), lm, V(Math.cos(a) * r, y, Math.sin(a) * r), g); } }
tree(-5.6, -2.0); tree(5.6, -2.0); tree(-5.6, -11.2, .9); tree(5.6, -11.2, .9);
const glassM = new THREE.MeshPhysicalMaterial({ color: '#cfe0ea', transparent: true, opacity: .07, roughness: .05, metalness: 0, envMapIntensity: .35, depthWrite: false });
const steelM = M('#4a4e56', { metalness: .85, roughness: .35 }), stoneM = M('#cfc4b2', { roughness: .8 });
[[-4.25, 5.5], [4.25, 5.5]].forEach(([x, w]) => { const g = mesh(new THREE.PlaneGeometry(w, 6), glassM, V(x, 3, 0), scene, false); g.renderOrder = 2; });
const topG = mesh(new THREE.PlaneGeometry(3, 2.8), glassM, V(0, 4.6, 0), scene, false); topG.renderOrder = 2;
[-7, -4.2, -1.5, 1.5, 4.2, 7].forEach(x => mesh(new THREE.BoxGeometry(.07, 6.2, .1), steelM, V(x, 3.1, 0)));
mesh(new THREE.BoxGeometry(3, .07, .1), steelM, V(0, 3.2, 0)); mesh(new THREE.BoxGeometry(14.2, .7, .5), stoneM, V(0, 6.45, 0));
const DOORS = [-1, 1].map(d => { const g = new THREE.Group(); g.position.set(d * .75, 1.6, .04); scene.add(g); const p = mesh(new THREE.PlaneGeometry(1.5, 3.2), glassM, V(0, 0, 0), g, false); p.renderOrder = 2; mesh(new THREE.BoxGeometry(.04, 3.2, .06), steelM, V(-d * .73, 0, 0), g); mesh(new THREE.BoxGeometry(.03, .9, .05), steelM, V(-d * .6, -.2, .05), g); return { g, d }; });
function facadeTex(cols, rows, lit, base) { const t = canvasTex(512, 512), g = t.g; g.fillStyle = base; g.fillRect(0, 0, 512, 512); const cw = 512 / cols, rh = 512 / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const on = hash(r * 17 + c * 5 + lit) < .45; g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(c * cw + cw * .18 - 3, r * rh + rh * .18 - 3, cw * .64 + 6, rh * .62 + 6);
    g.fillStyle = on ? ['#ffd59a', '#ffe7c0', '#ffc27a'][(r + c) % 3] : '#26304a'; g.fillRect(c * cw + cw * .18, r * rh + rh * .18, cw * .64, rh * .62); } return t.tx; }
function facadeEm(cols, rows, lit) { const t = canvasTex(512, 512), g = t.g; g.fillStyle = '#000'; g.fillRect(0, 0, 512, 512); const cw = 512 / cols, rh = 512 / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (hash(r * 17 + c * 5 + lit) < .45) { g.fillStyle = '#ffd59a'; g.fillRect(c * cw + cw * .18, r * rh + rh * .18, cw * .64, rh * .62); } return t.tx; }
function block(x, w, h, z, base, cols, rows, seed, y0 = 0, face = 4) { const m = new THREE.MeshStandardMaterial({ map: facadeTex(cols, rows, seed, base), emissive: '#ffffff', emissiveMap: facadeEm(cols, rows, seed), emissiveIntensity: .7, roughness: .85 });
  const mats = [0, 1, 2, 3, 4, 5].map(k => k === face ? m : M(base, { roughness: .9 })); return mesh(new THREE.BoxGeometry(w, h, 8), mats, V(x, y0 + h / 2, z + (face === 4 ? -4 : 4)), scene, false); }
block(0, 14.2, 10, .05, '#b9ab98', 7, 4, 3, 6.8); block(-12.5, 10.8, 18, -.4, '#8e7f72', 5, 7, 11); block(12.5, 10.8, 15, -.4, '#a6927e', 5, 6, 23);
block(-30, 25, 22, -3, '#7a6e66', 10, 8, 5); block(30, 25, 20, -3, '#8a7a6a', 10, 7, 9); block(4, 50, 16, 34, '#8f8172', 18, 6, 41, 0, 5);
[-12.5, 12.5].forEach((x, k) => { mesh(new THREE.PlaneGeometry(7, 2.6), new THREE.MeshStandardMaterial({ color: '#000', emissive: k ? '#ffcf9a' : '#ffe2b0', emissiveIntensity: .55 }), V(x, 1.6, .02), scene, false); mesh(new THREE.BoxGeometry(7.6, .5, .6), M(k ? '#5a2a2a' : '#2a3a2a'), V(x, 3.2, .3)); });
const lampM = M('#25282e', { metalness: .6, roughness: .4 }), bulbM = new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#ffd59a', emissiveIntensity: 3 });
[[-5.5, 5.2], [6.8, 5.2], [-12, 12], [14, 12]].forEach(([x, z]) => { mesh(new THREE.CylinderGeometry(.06, .09, 4.6, 12), lampM, V(x, 2.3, z)); mesh(new THREE.SphereGeometry(.22, 16, 12), bulbM, V(x, 4.7, z), scene, false);
  const l = new THREE.PointLight('#ffcf8a', 22, 14, 2); l.position.set(x, 4.5, z); scene.add(l); });
const FEST = new THREE.InstancedMesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#ffe0a0', emissiveIntensity: 4 }), 360); { const d = new THREE.Object3D(); let n = 0;
  for (let r = 0; r < 4; r++) for (let k = 0; k < 90; k++) { const u = k / 89, x = lerp(-16, 16, u), z = 2 + r * 4.5; d.position.set(x + r * .7, 8.2 - r * .2 - Math.sin(Math.PI * ((u * 4) % 1)) * .8, z); d.updateMatrix(); FEST.setMatrixAt(n++, d.matrix); } } scene.add(FEST);
const BX = 4.6, BZ = 2.9; { const wood = M('#7a5236', { roughness: .7 }); for (let k = 0; k < 3; k++) mesh(new THREE.BoxGeometry(1.9, .04, .12), wood, V(BX, .45, BZ - .14 + k * .14)); for (let k = 0; k < 2; k++) mesh(new THREE.BoxGeometry(1.9, .1, .03), wood, V(BX, .62 + k * .14, BZ - .26)).rotation.x = -.15; [-1, 1].forEach(d => mesh(new THREE.BoxGeometry(.06, .45, .5), lampM, V(BX + d * .85, .22, BZ - .05))); }
const moon = new THREE.DirectionalLight('#8ea8ff', 1.1); moon.position.set(-8, 14, 16); moon.target.position.set(2, 0, 0); scene.add(moon, moon.target); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048); Object.assign(moon.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 60 }); moon.shadow.bias = -.0003; moon.shadow.normalBias = .02;
scene.add(new THREE.HemisphereLight('#7f8fd0', '#3a2a24', .55));
[[-3.5, -4], [3.5, -4], [-3.5, -9], [3.5, -9], [0, -2]].forEach(([x, z]) => { const l = new THREE.PointLight('#fff3e0', 9, 14, 1.6); l.position.set(x, 5.4, z); scene.add(l); });
const inKey = new THREE.SpotLight('#fff6ea', 34, 20, .9, .6, 1.6); inKey.position.set(1, 5.8, -1.5); inKey.target.position.set(2.5, 0, -3.5); scene.add(inKey, inKey.target); inKey.castShadow = true; inKey.shadow.mapSize.set(1024, 1024);
const spill = new THREE.PointLight('#ffe6c4', 12, 10, 1.8); spill.position.set(0, 2.6, -.8); scene.add(spill);
const alarm = new THREE.PointLight('#ff1a2a', 0, 7, 1.6); alarm.position.set(3.2, 2.6, -1.2); scene.add(alarm);

// =================== people ===================
const ME_O = { skin: '#e6b591', hair: '#3a2618', top: '#2fb8a0', pants: '#2d3b66', shoes: '#f2f2f2', hood: true }; const D = human(ME_O); scene.add(D.root);
const S = human(ME_O); scene.add(S.root);
const CL = human({ skin: '#b98060', hair: '#121010', top: '#2f6b58', pants: '#2b2b30', jeans: false, shoes: '#222', sole: '#eee', hairStyle: 'curly', short: true }); scene.add(CL.root);
const NPCP = [['#f0c7a4', '#8a5a33', '#b04a5a', '#33384a', 'long'], ['#8d5b3e', '#16110e', '#e0b040', '#2d3550', 'curly'], ['#f5cfae', '#c2662d', '#4a6a9a', '#3a3a4a', 'long'], ['#e8b48c', '#6b4a2a', '#5a7a4a', '#333', 'short'],
  ['#c98e64', '#1e1612', '#9a4ad0', '#2d2a3a', 'short'], ['#f2c29b', '#2a1a12', '#d0603a', '#404a5a', 'short'], ['#a8704e', '#0e0a08', '#3aa0b0', '#2a2a2a', 'curly'], ['#f0d0b0', '#d8b070', '#e0e0e0', '#3a4a68', 'long']];
const NPC = NPCP.map(([skin, hair, top, pants, hs], k) => { const h = human({ skin, hair, top, pants, hairStyle: hs, coat: k % 3 === 0 ? ['#5a3a2a', '#2a2a3a', '#6a6a6a'][k % 3] : null, beanie: k % 4 === 1 ? '#c8303c' : null }); scene.add(h.root); return h; });
const CU = [human({ skin: '#f0c7a4', hair: '#5a3a22', top: '#e8e0d0', pants: '#4a4a5a', hairStyle: 'long' }), human({ skin: '#8d5b3e', hair: '#16110e', top: '#2a2a2a', pants: '#3a4a68', hairStyle: 'short' })]; CU.forEach(h => scene.add(h.root));
const dPh = phoneProp('#c8632a', '#ffb080'); D.handR.add(dPh); dPh.position.set(0, -.03, .02);
const sPh = phoneProp('#9a9ca4', '#ffe3a0'); S.handR.add(sPh); sPh.position.set(0, -.03, .02);
const term = new THREE.Group(); CL.handR.add(term); term.position.set(0, -.04, .02); mesh(new RoundedBoxGeometry(.085, .17, .03, 3, .012), M('#1c1d22', { roughness: .4 }), V(0, 0, 0), term);
const termT = canvasTex(128, 160); mesh(new THREE.PlaneGeometry(.07, .085), new THREE.MeshBasicMaterial({ map: termT.tx, toneMapped: false }), V(0, .035, .016), term, false);
let termMode = -1; function drawTerm(mode) { if (mode === termMode) return; termMode = mode; const g = termT.g; g.fillStyle = mode === 2 ? '#1faa5a' : mode === 1 ? '#c81e2e' : '#1a2a3a'; g.fillRect(0, 0, 128, 160); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = "34px 'Lilita One'"; if (mode === 2) { g.fillText('✓', 64, 60); g.font = "26px 'Lilita One'"; g.fillText('PAGATO', 64, 110); } else if (mode === 1) { g.fillText('36', 64, 55); g.font = "24px 'Lilita One'"; g.fillText('RATE', 64, 100); } else { g.font = "26px 'Lilita One'"; g.fillText('1.499 €', 64, 80); } termT.tx.needsUpdate = true; }
const box = new THREE.Group(); mesh(new RoundedBoxGeometry(.2, .32, .06, 3, .01), M('#f4f2ee', { roughness: .4 }), V(0, 0, 0), box); const boxT = canvasTex(128, 200); { const g = boxT.g; g.fillStyle = '#f4f2ee'; g.fillRect(0, 0, 128, 200); g.fillStyle = '#c8632a'; g.beginPath(); g.roundRect(34, 30, 60, 130, 14); g.fill(); g.fillStyle = '#2a1a14'; g.beginPath(); g.roundRect(40, 36, 28, 28, 8); g.fill(); }
mesh(new THREE.PlaneGeometry(.19, .3), new THREE.MeshStandardMaterial({ map: boxT.tx, roughness: .4 }), V(0, 0, .031), box, false); S.AL.hand.add(box); box.position.set(0, -.12, .05); box.visible = false;
const ballT = canvasTex(512, 256); function drawBall() { const g = ballT.g; g.fillStyle = '#17181d'; g.fillRect(0, 0, 512, 256); g.font = "64px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ff3b4b'; g.fillText('36 RATE', 128, 128); g.fillText('36 RATE', 384, 128); ballT.tx.needsUpdate = true; }
const ballM = new THREE.MeshStandardMaterial({ map: ballT.tx, metalness: .7, roughness: .38 });
function ballChain() { const g = new THREE.Group(); scene.add(g); const ball = mesh(new THREE.SphereGeometry(.17, 40, 28), ballM, V(0, 0, 0), g); const lm = M('#6a6e78', { metalness: 1, roughness: .3 }); const cuff = mesh(new THREE.TorusGeometry(.065, .016, 8, 20), lm, V(0, 0, 0), g);
  const links = []; for (let k = 0; k < 18; k++) { const l = mesh(new THREE.TorusGeometry(.028, .008, 6, 14), lm, V(0, 0, 0), g); l.scale.set(1, 1.5, 1); links.push(l); } return { g, ball, cuff, links }; }
const BC = ballChain();
function layChain(c, a, b, sag) { const dn = b.clone().sub(a).normalize(); c.links.forEach((l, k) => { const u = (k + .5) / c.links.length, p = a.clone().lerp(b, u); p.y -= Math.sin(Math.PI * u) * sag; p.y = Math.max(p.y, .02); l.position.copy(p); l.quaternion.setFromUnitVectors(V(0, 1, 0), dn); l.rotateY(k % 2 ? Math.PI / 2 : 0); }); }
const ribT = canvasTex(2048, 64); function drawRib() { const g = ribT.g; g.fillStyle = '#fffdf6'; g.fillRect(0, 0, 2048, 64); g.font = "700 30px 'JB Mono'"; g.textBaseline = 'middle'; for (let k = 0; k < 8; k++) { g.fillStyle = '#1a1a22'; g.fillText(`RATA ${k * 4 + 1}/36`, 20 + k * 256, 33); g.fillStyle = '#d32f2f'; g.fillText('-41,64€', 150 + k * 256, 33); } ribT.tx.wrapS = THREE.RepeatWrapping; ribT.tx.needsUpdate = true; }
const RS = 240, ribG = new THREE.BufferGeometry(); ribG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array((RS + 1) * 6), 3)); { const uv = [], idx = []; for (let k = 0; k <= RS; k++) uv.push(k / RS * 10, 1, k / RS * 10, 0); for (let k = 0; k < RS; k++) { const a = k * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } ribG.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); ribG.setIndex(idx); }
const rib = new THREE.Mesh(ribG, new THREE.MeshStandardMaterial({ map: ribT.tx, side: THREE.DoubleSide, roughness: .8 })); rib.frustumCulled = false; rib.castShadow = true; scene.add(rib);
function layRib(start, u) { const pos = ribG.attributes.position; const n = Math.max(1, Math.floor(u * RS)); for (let k = 0; k <= RS; k++) { const s = Math.min(k, n) / RS * 3.2; let p;
    if (s < .9) p = V(start.x + Math.sin(s * 6) * .04, start.y - s * (start.y - .01) / .9, start.z + s * .25); else { const r = s - .9; p = V(start.x + Math.sin(r * 3) * .25, .01 + .02 * Math.abs(Math.sin(r * 5)), start.z + .22 + r * .55); }
    pos.setXYZ(k * 2, p.x - .04, p.y, p.z); pos.setXYZ(k * 2 + 1, p.x + .04, p.y, p.z); } pos.needsUpdate = true; ribG.setDrawRange(0, n * 6); ribG.computeVertexNormals(); }
const FLY = new THREE.InstancedMesh(new THREE.CylinderGeometry(.08, .08, .015, 24), EMAT, 120); FLY.frustumCulled = false; scene.add(FLY);
const NCR = 100, crowdB = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.2, .85, 4, 12), new THREE.MeshStandardMaterial({ roughness: .8 }), NCR), crowdH = new THREE.InstancedMesh(new THREE.SphereGeometry(.13, 14, 10), new THREE.MeshStandardMaterial({ roughness: .6 }), NCR);
const rings = new THREE.InstancedMesh(new THREE.RingGeometry(.3, .42, 40), new THREE.MeshBasicMaterial({ color: '#ffd23a', transparent: true, opacity: .9, toneMapped: false, side: THREE.DoubleSide }), NCR + 10);
[crowdB, crowdH, rings].forEach(m => { m.frustumCulled = false; scene.add(m); }); crowdB.castShadow = true;
const CRP = [...Array(NCR)].map((_, k) => { const a = hash(k + 3) * TAU, r = 3 + Math.sqrt(hash(k + 7)) * 15; return { x: 4 + Math.cos(a) * r * 1.2, z: 13 + Math.sin(a) * r * .55, c: new THREE.Color().setHSL(hash(k + 1), .45, .35 + hash(k + 2) * .2), skin: new THREE.Color(['#f0c7a4', '#8d5b3e', '#e8b48c', '#c98e64', '#f5cfae'][k % 5]), d: Math.hypot(Math.cos(a) * r, Math.sin(a) * r) }; }).sort((a, b) => a.d - b.d);
CRP.forEach((p, k) => { crowdB.setColorAt(k, p.c); crowdH.setColorAt(k, p.skin); });
const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotT.tx, color: '#ffc040', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); scene.add(glow);
const rain = rainMesh(camM), dm = new THREE.Object3D();

// =================== motion ===================
function along(pts, d) { let acc = 0; for (let k = 0; k < pts.length - 1; k++) { const a = pts[k], b = pts[k + 1], L = a.distanceTo(b); if (d <= acc + L || k === pts.length - 2) { const u = clamp((d - acc) / L); return { p: a.clone().lerp(b, u), dir: b.clone().sub(a).normalize() }; } acc += L; } }
const plen = pts => pts.slice(1).reduce((s, p, k) => s + p.distanceTo(pts[k]), 0);
function walkPath(h, pts, t, t0, v = 1.3) { const tot = plen(pts), d = clamp((t - t0) * v, 0, tot), r = along(pts, d); h.root.position.copy(r.p); const moving = t > t0 && d < tot;
  h.root.rotation.y = Math.atan2(r.dir.x, r.dir.z); h.rest(); if (moving) h.walk(d / 1.5 * TAU, clamp(Math.min((t - t0) / .25, (tot - d) / .3))); return moving; }
// contract on the table + the phone he puts down
const conT = canvasTex(256, 340); function drawCon() { const g = conT.g; g.fillStyle = '#fbfaf6'; g.fillRect(0, 0, 256, 340); g.fillStyle = '#1a1a22'; g.textAlign = 'left'; g.font = "26px 'Lilita One'"; g.fillText('CONTRATTO', 20, 40);
  g.font = "700 15px 'JB Mono'"; ['Finanziamento', '36 rate mensili', 'da 41,64 € al mese', 'TAN / TAEG ...'].forEach((s, k) => g.fillText(s, 20, 80 + k * 26)); g.fillStyle = '#c8c4bc'; for (let k = 0; k < 6; k++) g.fillRect(20, 190 + k * 14, 200 - (k % 3) * 30, 5);
  g.fillStyle = '#1a1a22'; g.fillText('Firma: ____________', 20, 310); conT.tx.needsUpdate = true; }
const con = mesh(new THREE.PlaneGeometry(.26, .34), new THREE.MeshStandardMaterial({ map: conT.tx, roughness: .9 }), V(3.15, .888, -2.65), scene, false); con.rotation.set(-Math.PI / 2, 0, .15);
const pen = mesh(new THREE.CylinderGeometry(.006, .006, .14, 8), M('#1a1a2a', { metalness: .4 }), V(3.3, .893, -2.6), scene, false); pen.rotation.set(0, 0, Math.PI / 2); pen.rotation.y = .6;
const tabPh = phoneProp('#c8632a', '#ffb080'); scene.add(tabPh); tabPh.position.set(3.0, .895, -2.45); tabPh.rotation.set(-Math.PI / 2, 0, .4); tabPh.visible = false;
const SHOT = {
  inA: [V(2.2, 1.6, -5.6), V(3.4, 1.2, -1.9), 40], inB: [V(2.6, 1.5, -4.4), V(3.3, 1.3, -1.9), 38], sign: [V(2.3, 1.75, -4.5), V(3.25, 1.15, -2.0), 44], ball: [V(1.6, 1.3, -4.4), V(3.1, .8, -1.8), 50],
  wall: [V(1.9, 2.0, -.5), V(-1.2, 3.2, -12.4), 42], out: [V(2.6, 1.45, 5.6), V(.9, 1.0, .6), 48], bench: [V(3.4, 1.35, 6.0), V(4.5, 1.05, 2.8), 44], ui: [V(6.0, 1.6, 6.8), V(4.6, 1.0, 2.9), 46],
  up1: [V(5.2, 2.4, 8.5), V(4.6, 1.0, 3.2), 50], up2: [V(3, 13, 26), V(4, 0, 8), 52], pay: [V(2.5, 1.62, -4.7), V(3.35, 1.3, -1.9), 42], end: [V(1.0, 1.5, 6.4), V(.3, 1.2, 1), 46] };

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { neg0: wt(L[0], /negozio/i), mil: wt(L[0], /millequattro/i), opp: wt(L[0], /oppure/i), com: wt(L[0], /comode/i),
    fir: wt(L[1], /firmare/i), con: wt(L[1], /conti/i), tre: wt(L[1], /trentasei/i), mes: wt(L[1], /mesi/i), qua0: wt(L[1], /quando/i), sar: wt(L[1], /sarà/i), i21: wt(L[1], /^21/i),
    pos: wt(L[2], /poso/i), esc: wt(L[2], /esco/i), apr: wt(L[2], /apro/i), bud: wt(L[2], /buddy/i), cod: wt(L[2], /codice/i),
    acq: wt(L[3], /acquisto/i), c50: wt(L[3], /cinquanta/i), gir: wt(L[4], /giro/i), c50b: wt(L[4], /cinquanta/i), fin: wt(L[4], /fino/i), cen: wt(L[4], /cento/i),
    mese: wt(L[5], /mese/i), neg: wt(L[5], /negozio/i), qua: wt(L[5], /quante/i), nes: wt(L[5], /nessuna/i), code: wt(L[6], /codice/i) };
  const CUT_IN = .95, FF0 = T.con - .1, FF1 = L[2].t0 - .15, CUT_WALL = T.sar - .25, CUT_OUT = T.esc - .1, CUT_BENCH = T.apr - .15, CUT_BACK = L[5].t0 - .15, CUT_PAY = T.neg + .25, CUT_END = L[6].t0 - .15;
  const SEQ = [[CUT_IN, 0, 'inA'], [T.opp - .3, 1.6, 'inB'], [T.fir - .2, .5, 'sign'], [T.mes - .35, .5, 'ball'], [CUT_WALL, 0, 'wall'], [FF1, 0, 'inB'], [CUT_OUT, 0, 'out'], [CUT_BENCH, 0, 'bench'],
    [L[3].t0 - .15, .7, 'ui'], [L[4].t0 - .2, 1.0, 'up1'], [T.fin - .6, 1.5, 'up2'], [CUT_PAY, 0, 'pay'], [CUT_END, 0, 'end']];
  const DEBT_IN = [V(-2.4, 0, 4.2), V(-.2, 0, 1.4), V(0, 0, -.6)], DTAB = V(3.25, 0, -1.85);
  function cam(t) { let p = SHOT.inA[0].clone(), q = SHOT.inA[1].clone(), f = 40; for (const [t0, d, n] of SEQ) { if (t < t0) break; const u = d ? ease(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); }
    if (t < CUT_IN || (t >= CUT_BACK && t < CUT_PAY)) { const H = t < CUT_IN ? D : S, tt = t < CUT_IN ? t : t - CUT_BACK, dp = H.root.position; p = dp.clone().add(V(2.0 - tt * .5, 1.5, 3.9 - tt * .9)); q = dp.clone().add(V(-.6, 1.0, -2.2)); f = 50; }
    if (t >= CUT_OUT && t < CUT_BENCH) { const dp = S.root.position; q = dp.clone().add(V(0, 1.0, 0)); }
    if (t > CUT_END) p.z -= (t - CUT_END) * .25;
    const sh = t > T.mes && t < T.mes + .5 ? (1 - (t - T.mes) / .5) * .04 : 0; p.x += Math.sin(t * 80) * sh; p.y += Math.cos(t * 70) * sh;
    setCam(camM, [p, q, f], 1, t); }
  const NPCW = NPC.map((h, k) => { const z = 1.6 + (k % 4) * 1.6 + hash(k) * .5, dir = k % 2 ? -1 : 1, x0 = dir > 0 ? -8 - hash(k + 3) * 4 : 16 + hash(k + 5) * 4; return { h, pts: [V(x0, 0, z), V(x0 + dir * 26, 0, z + (hash(k + 9) - .5) * 2)], v: 1.1 + hash(k + 2) * .4, t0: L[4].t0 - 2.5 - k * .3 }; });
  const FR_T = k => T.c50b + .1 + k * .32;
  let lastScr = -1;
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const ff = t >= FF0 && t < FF1; // flash-forward (36 months later)
    const inStore = (t >= CUT_IN && t < CUT_OUT) || (t >= CUT_PAY && t < CUT_END);
    const scrMode = ff && t > T.i21 - .3 ? 2 : t >= CUT_PAY && t > T.nes ? 1 : 0; const sk = Math.floor(t * 8) + scrMode * 1000; if (sk !== lastScr) { drawWallScr(t, scrMode); lastScr = sk; }
    DOORS.forEach(({ g, d }) => { const open = t < CUT_IN ? ease(clamp((t - .25) / .5)) : (t > CUT_OUT - .3 && t < CUT_BENCH) || (t > CUT_BACK && t < CUT_PAY) || t > CUT_END ? 1 : 0; g.position.x = d * (.75 + open * 1.35); });
    // ---- me, first visit (D)
    D.root.visible = t < CUT_OUT; con.visible = pen.visible = t > CUT_IN && t < CUT_OUT; tabPh.visible = t > T.pos + .2 && t < CUT_OUT;
    if (t < CUT_IN) { walkPath(D, DEBT_IN, t, -.2, 1.45); D.face({ happy: 1 }); dPh.visible = false; }
    else if (t < CUT_OUT) { D.root.position.copy(DTAB); D.root.rotation.y = Math.PI; D.rest(); dPh.visible = t < T.pos + .2;
      if (t < T.fir - .2) { holdPhone(D, ease(clamp((t - CUT_IN) / .4))); D.head.rotation.x = .3; D.face({ happy: 1 }); if (t > T.opp) { D.head.rotation.x = .05; D.head.rotation.y = .35; } }
      else if (!ff && t < FF1) { holdPhone(D, 1, 'L'); D.AR.sh.rotation.x = -.7; D.AR.el.rotation.x = -.5; D.head.rotation.x = .45; D.face({}); }
      else if (ff) { const k = clamp((t - FF0) / .4); D.head.rotation.x = .25; D.spine.rotation.x = .1 * k; D.face({ shock: t > T.mes - .05 && t < T.qua0 ? 1 : 0, sad: 1 }); D.AL.sh.rotation.x = -.2; if (t > CUT_WALL) { D.head.rotation.set(-.15, 0, 0); } }
      else { D.face({ happy: 1 }); if (t < T.pos + .2) { holdPhone(D, 1 - ease(clamp((t - T.pos) / .3))); } D.head.rotation.y = t > T.pos ? -.4 : 0; } }
    BC.g.visible = ff && t > T.mes - .25; if (BC.g.visible) { D.root.updateMatrixWorld(true); const ank = new THREE.Vector3(); D.LR.an.getWorldPosition(ank); ank.y = Math.max(ank.y, .1); BC.cuff.position.copy(ank); BC.cuff.rotation.set(Math.PI / 2, 0, 0);
      const u = clamp((t - T.mes + .25) / .3), bp = ank.clone().add(V(-.5, 0, -.15)); bp.y = u < 1 ? lerp(2.4, .17, u * u) : .17 + Math.abs(Math.sin((t - T.mes - .05) * 10)) * .1 * Math.exp(-(t - T.mes) * 6);
      BC.ball.position.copy(bp); layChain(BC, ank, bp.clone().add(V(0, .05, 0)), .02); }
    alarm.intensity = ff && t > T.mes ? (.5 + .5 * Math.sin((t - T.mes) * 9)) * 30 : 0;
    // ---- clerk
    CL.root.visible = inStore; CL.root.position.set(3.95, 0, -2.55); CL.root.rotation.y = -.8; CL.rest(); holdPhone(CL, 1); CL.face({ happy: 1 });
    drawTerm(t >= CUT_PAY ? (t > T.nes - .05 ? 2 : 0) : (t > T.opp ? 1 : 0));
    rib.visible = ff && t > T.tre; if (rib.visible) { CL.root.updateMatrixWorld(true); const s0 = new THREE.Vector3(); term.getWorldPosition(s0); layRib(s0, ease(clamp((t - T.tre) / 2.2))); }
    CU[0].root.position.set(-3.0, 0, -3.6); CU[0].root.rotation.y = 1.6; CU[0].rest(); holdPhone(CU[0], .8); CU[1].root.position.set(2.7, 0, -6.4); CU[1].root.rotation.y = 1.4; CU[1].rest(); CU[1].AR.sh.rotation.x = -.5; CU[1].AR.el.rotation.x = -.6;
    // ---- me, from the door to the bench, then back to the store (S)
    S.root.visible = t >= CUT_OUT; S.rest(); sPh.visible = false; box.visible = false;
    if (t >= CUT_OUT && t < CUT_BENCH) { walkPath(S, [V(.2, 0, -.4), V(.8, 0, 1.4), V(3.6, 0, 2.6)], t, CUT_OUT - .1, 1.6); S.face({ happy: 1 }); }
    else if (t >= CUT_BENCH && t < CUT_BACK) { const up = 0; S.root.position.set(BX, 0, BZ + .05); S.root.rotation.y = 0; S.sit(1, .47); sPh.visible = true; holdPhone(S, 1); S.head.rotation.x = .3; S.face({ happy: 1 }); if (i >= 4) { S.head.rotation.x = .05; } }
    else if (t >= CUT_BACK && t < CUT_PAY) { walkPath(S, DEBT_IN, t, CUT_BACK - .2, 1.45); S.face({ happy: 1 }); }
    else if (t >= CUT_PAY && t < CUT_END) { S.root.position.copy(DTAB); S.root.rotation.y = Math.PI; sPh.visible = true; holdPhone(S, 1); S.face({ happy: 1 }); const tap = ease(clamp((t - T.nes + .4) / .3)) * (1 - ease(clamp((t - T.nes) / .3))); S.AR.sh.rotation.x -= tap * .25;
      if (t > T.nes + .2) { sPh.visible = false; box.visible = true; S.AL.sh.rotation.x = -.9; S.AL.el.rotation.x = -.6; box.rotation.set(-Math.PI / 2 + .5, 0, 0); } }
    else if (t >= CUT_END) { walkPath(S, [V(.3, 0, -1.0), V(.6, 0, 5.2)], t, CUT_END - .2, 1.0); S.face({ happy: 1 }); box.visible = true; S.AL.sh.rotation.x = -.5; S.AL.el.rotation.x = -.9; box.rotation.set(-Math.PI / 2 + .3, 0, 0); }
    // ---- passers-by (line 4) + crowd
    NPCW.forEach(({ h, pts, v, t0 }, k) => { h.root.visible = i === 4 || (i === 3 && t > L[4].t0 - 1); if (!h.root.visible) return; walkPath(h, pts, t, t0, v); const lit = t > FR_T(k); h.face({ happy: lit ? 1 : 0 }); if (lit && t < FR_T(k) + 1.2) holdPhone(h, ease(clamp((t - FR_T(k)) / .3))); });
    let nRing = 0; NPCW.forEach(({ h }, k) => { if (!h.root.visible || t < FR_T(k)) return; dm.position.set(h.root.position.x, .03, h.root.position.z); dm.rotation.set(-Math.PI / 2, 0, 0); dm.scale.setScalar(back(clamp((t - FR_T(k)) / .35), 2)); dm.updateMatrix(); rings.setMatrixAt(nRing++, dm.matrix); });
    const crowdOn = i === 4 && t > T.fin - .8; crowdB.visible = crowdH.visible = crowdOn;
    if (crowdOn) { CRP.forEach((p, k) => { const a = clamp((t - (T.fin - .8) - k * .006) / .4), ph = t * 1.3 + k, x = p.x + Math.sin(ph) * .3; dm.position.set(x, .62 * a, p.z); dm.rotation.set(0, 0, 0); dm.scale.set(1, Math.max(.01, a), 1); dm.updateMatrix(); crowdB.setMatrixAt(k, dm.matrix);
        dm.position.y = 1.32 * a + .15; dm.scale.setScalar(Math.max(.01, a)); dm.updateMatrix(); crowdH.setMatrixAt(k, dm.matrix);
        if (t > T.fin + k * .012) { dm.position.set(x, .04, p.z); dm.rotation.set(-Math.PI / 2, 0, 0); dm.scale.setScalar(back(clamp((t - T.fin - k * .012) / .3), 2) * 1.2); dm.updateMatrix(); if (nRing < NCR + 10) rings.setMatrixAt(nRing++, dm.matrix); } });
      crowdB.instanceMatrix.needsUpdate = true; crowdH.instanceMatrix.needsUpdate = true; }
    rings.count = nRing; rings.instanceMatrix.needsUpdate = true;
    let nf = 0; const sChest = V(BX, 1.0, BZ + .2);
    if (i === 4) NPCW.forEach(({ h }, k) => { const t0 = FR_T(k) + .3, u = clamp((t - t0) / .8); if (t < t0 || u >= 1) return; const p = h.root.position.clone().add(V(0, 1.3, 0)).lerp(sChest, ease(u)); p.y += Math.sin(Math.PI * u) * 1.2; dm.position.copy(p); dm.rotation.set(t * 6 + k, t * 4, 0); dm.scale.setScalar(1); dm.updateMatrix(); FLY.setMatrixAt(nf++, dm.matrix); });
    if (crowdOn) for (let k = 0; k < 60; k++) { const p0 = CRP[k], t0 = T.fin + k * .02, u = clamp((t - t0) / 1.0); if (t < t0 || u >= 1) continue; const p = V(p0.x, 1.5, p0.z).lerp(sChest, ease(u)); p.y += Math.sin(Math.PI * u) * 2.5; dm.position.copy(p); dm.rotation.set(t * 6 + k, t * 4, 0); dm.scale.setScalar(1.6); dm.updateMatrix(); FLY.setMatrixAt(nf++, dm.matrix); }
    FLY.count = nf; FLY.instanceMatrix.needsUpdate = true; glow.visible = false;
    bCoin.material = BMAT; bCoin.visible = i === 2 && t > T.bud - .35; if (bCoin.visible) { const a = back(clamp((t - T.bud + .35) / .45), 2); bCoin.position.set(BX + .05, 1.6 + Math.sin(t * 2) * .02, BZ + .35); bCoin.scale.setScalar(.75 * a); bCoin.rotation.set(Math.PI / 2, 0, (t - T.bud) * 3); }
    const pa = i === 3 ? A(t, L[3].t0 - .1, .4) * (1 - clamp((t - L[4].t0 + .4) / .3)) : 0; bigPh.visible = pa > 0; dim.visible = pa > 0; dim.material.opacity = .55 * clamp(pa);
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .04, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .06, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, L[3].t0 + .05, T.acq, T.c50, true); bScr.tx.needsUpdate = true; }
    cam(t); setViews([{ cam: camM, ...FULL }]);
    if (i === 5 && t > T.nes) coinRain(rain, t, T.nes - .2, A(t, T.nes, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (ff) { const a = clamp((t - FF0) / .3) * (1 - clamp((t - FF1 + .2) / .2)); X.fillStyle = `rgba(60,30,10,${.28 * a})`; X.fillRect(0, 0, W, H); const g = X.createRadialGradient(540, 960, 300, 540, 960, 1100); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${.55 * a})`); X.fillStyle = g; X.fillRect(0, 0, W, H); }
    if (t >= FF1 && t < FF1 + .35) { X.fillStyle = `rgba(255,255,255,${1 - (t - FF1) / .35})`; X.fillRect(0, 0, W, H); }
    if (i === 0) { if (t > T.mil - .1) { const a = A(t, T.mil - .1, .3), s2 = back(clamp(a), 2.2); X.save(); X.translate(540, 1400); X.rotate(-.04); X.scale(s2, s2); X.font = "150px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 20; X.strokeStyle = OUT; X.strokeText('1.499 €', 0, 0); X.fillStyle = '#ffffff'; X.fillText('1.499 €', 0, 0); X.restore(); }
      if (t > T.opp - .1) tag('OPPURE 36 RATE', 540, 1580, A(t, T.opp - .1, .3), RED, 66); if (t > T.com - .1) tag('"COMODE"', 540, 1720, A(t, T.com - .1, .3), OUT, 54, GOLD); }
    if (i === 1) { if (t < FF0) tag('FIRMA QUI?', 540, 1560, A(t, T.fir - .1, .3), OUT, 66, GOLD);
      if (ff) { tag('TRA 36 MESI...', 540, 470, A(t, FF0, .3), OUT, 60, '#fff'); if (t > T.mes - .1 && t < CUT_WALL) { const n = Math.min(36, 1 + Math.floor(35 * clamp((t - T.mes) / (CUT_WALL - T.mes)))); tag('RATA ' + n + '/36', 540, 1500, A(t, T.mes - .1, .3), RED, 84); tag(String(2027 + Math.floor((n - 1) / 12)), 540, 1660, A(t, T.mes, .3), OUT, 60, GOLD); }
        if (t > CUT_WALL) { tag('RATA 36/36', 540, 1500, 1, RED, 70); if (t > T.i21 - .2) stamp('È USCITO IL 21', 540, 1680, A(t, T.i21 - .2, .25), '#7a5cff'); } } }
    if (i === 2) { if (t > T.pos - .1 && t < CUT_OUT) neon('NO, ASPETTA.', 540, 1500, 100, GOLD, A(t, T.pos - .1, .3)); if (t > T.bud - .2) tag('CONTO BUDDY', 540, 1560, A(t, T.bud - .15, .3), OUT, 78, GOLD); if (t > T.cod - .1) tag('+ CODICE AMICO', 540, 1700, A(t, T.cod - .1, .3), GREEN, 56); }
    if (i === 3 && t > T.c50) confetti(t, T.c50, 40);
    if (i === 4) { codeCard(560, 345, .5, 1, t); const n = t < T.fin ? NPCW.filter((w, k) => t > FR_T(k) + .9).length : Math.min(100, 8 + Math.floor(92 * ease(clamp((t - T.fin) / (T.cen + .4 - T.fin))))); if (t > T.c50b - .1) tag('+50 € PER OGNI AMICO', 540, 1500, A(t, T.c50b - .1, .3), GREEN, 58);
      tag('AMICI: ' + n, 540, 1640, A(t, FR_T(0) + .8, .3), OUT, 66, GOLD); if (t > T.cen - .2) tag('FINO A 100 AMICI', 540, 1780, A(t, T.cen - .2, .3), OUT, 54, '#fff'); }
    if (i === 5) { tag('UN MESE DOPO', 540, 470, A(t, L[5].t0, .3) * (t < CUT_PAY ? 1 : 0), OUT, 64, GOLD); if (t > T.qua - .1) bubble('Quante rate?', 380, 640, A(t, T.qua - .1, .25)); if (t > T.nes - .1) { stamp('NESSUNA', 540, 1500, A(t, T.nes - .1, .25), '#22b462'); tag('PAGATO', 540, 1680, A(t, T.nes + .1, .3), GREEN, 70); } }
    if (i === 6) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.code - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  function bubble(s, x, y, a) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(k, k); X.font = "64px 'Lilita One'"; const w = X.measureText(s).width + 70; X.fillStyle = '#fff'; X.strokeStyle = OUT; X.lineWidth = 7;
    X.beginPath(); X.roundRect(-w / 2, -60, w, 120, 40); X.fill(); X.stroke(); X.beginPath(); X.moveTo(w / 2 - 90, 56); X.lineTo(w / 2 - 30, 110); X.lineTo(w / 2 - 50, 56); X.fill(); X.fillStyle = OUT; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(s, 0, 4); X.restore(); }
  function stamp(s, x, y, a, col) { if (a <= 0) return; const k = lerp(2.2, 1, eo(clamp(a))); X.save(); X.translate(x, y); X.rotate(-.08); X.scale(k, k); X.globalAlpha = clamp(a * 2); X.font = "90px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle';
    const w = X.measureText(s).width + 80; X.fillStyle = 'rgba(255,255,255,.92)'; X.beginPath(); X.roundRect(-w / 2, -76, w, 152, 24); X.fill(); X.strokeStyle = col; X.lineWidth = 14; X.stroke(); X.fillStyle = col; X.fillText(s, 0, 8); X.restore(); }
  const EV = [{ t: 0, type: 'whoosh' }]; const at = (t, type) => EV.push({ t, type });
  at(.25, 'whoosh'); at(CUT_IN, 'whoosh'); at(T.mil - .1, 'cash'); at(T.opp - .1, 'pop'); at(T.com - .1, 'pop'); at(T.fir - .1, 'pop'); at(FF0, 'whoosh'); at(T.mes - .2, 'thud'); at(T.mes, 'snap'); at(CUT_WALL, 'whoosh'); at(T.i21 - .2, 'snap');
  at(FF1, 'snap'); at(T.pos - .1, 'ding'); at(CUT_OUT, 'whoosh'); at(T.bud - .2, 'cash'); at(L[3].t0 - .1, 'whoosh'); at(T.acq, 'pop'); at(T.c50, 'cash'); NPCW.forEach((w, k) => { at(FR_T(k), 'pop'); at(FR_T(k) + 1.1, 'coin'); }); at(T.fin, 'whoosh'); at(T.cen, 'ding');
  at(L[5].t0, 'whoosh'); at(CUT_PAY, 'whoosh'); at(T.qua - .1, 'pop'); at(T.nes - .1, 'snap'); at(T.nes + .1, 'cash'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => {
    drawCoin(); drawBall(); drawRib(); drawCon(); termMode = -1; drawTerm(0); drawWallScr(0, 0); { const g = dispT.g; g.fillStyle = '#fff'; g.font = "40px 'Lilita One'"; g.textAlign = 'center'; g.fillText('12:30', 64, 70); dispT.tx.needsUpdate = true; }
    render(0); window.READY = true; });
});
