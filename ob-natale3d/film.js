// "Mezzanotte del ventiquattro dicembre: e io non ho ancora fatto i regali di Natale." — cinematic three.js: a snowy village at night under a full moon,
// the camera glides over the roofs to the clock tower; it strikes midnight, a shockwave ring and a giant 3D "00:00" bursts out of the sky; the camera dives
// into my lit window: I'm on the sofa next to a bare tree. A golden card ("CODICE AMICO") flies in through the window trailing sparkles; generic sign-up on the
// phone; a 3D €50 coin bursts out of the screen with light rays. Then the camera bursts out through the roof: light beams arc from my house to five houses
// of the neighbourhood, their windows turn gold one by one (+50 € each) and coins ride the beams back. 02:00: gifts rain down and stack under the tree,
// a Santa hat lands on me, a sleigh silhouette crosses the moon. Only then "La banca? Si chiama Buddy.": the moon turns into the B coin. Code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const EMAT = [GOLD_M, eFaceM, eFaceM], BMAT = [GOLD_M, FACE_B, FACE_B];
scene.children.filter(o => o.isMesh && o.geometry.type === 'PlaneGeometry' && o.geometry.parameters.width === 24).forEach(o => o.visible = false);
camM.far = 400; camM.updateProjectionMatrix(); scene.background = new THREE.Color('#060818'); scene.fog = new THREE.FogExp2('#1a2350', .018);
const ease = u => u * u * (3 - 2 * u), ei = u => u * u * u;

// =================== VILLAGE (world origin) ===================
const snowT = canvasTex(512, 512); { const g = snowT.g; g.fillStyle = '#e8eefc'; g.fillRect(0, 0, 512, 512); for (let k = 0; k < 3000; k++) { g.fillStyle = `rgba(${hash(k) > .5 ? '255,255,255' : '190,205,240'},${.25 + hash(k + 9) * .4})`; g.fillRect(hash(k + 1) * 512, hash(k + 2) * 512, 2, 2); } snowT.tx.wrapS = snowT.tx.wrapT = THREE.RepeatWrapping; snowT.tx.repeat.set(20, 20); }
const ground = mesh(new THREE.PlaneGeometry(160, 160), M('#ffffff', { map: snowT.tx, roughness: .85 }), V(0, 0, -20), scene, false); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true;
// sky dome + stars + moon
const skyT = canvasTex(64, 512); { const g = skyT.g, gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#02030c'); gr.addColorStop(.55, '#0d1640'); gr.addColorStop(.8, '#2a3a7a'); gr.addColorStop(1, '#4a4f8a'); g.fillStyle = gr; g.fillRect(0, 0, 64, 512); }
const dome = new THREE.Mesh(new THREE.SphereGeometry(90, 32, 16), new THREE.MeshBasicMaterial({ map: skyT.tx, side: THREE.BackSide, fog: false })); dome.position.set(0, 0, -20); scene.add(dome);
{ const n = 900, p = new Float32Array(n * 3); for (let k = 0; k < n; k++) { const a = hash(k) * TAU, e = .15 + hash(k + 3) * 1.2; p.set([Math.cos(a) * Math.cos(e) * 85, Math.sin(e) * 85, -20 + Math.sin(a) * Math.cos(e) * 85], k * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: '#dfe8ff', size: .35, fog: false }))); }
const dotT = canvasTex(64, 64); { const g = dotT.g, gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.4, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }
const MOON = V(9, 19, -55);
const moon = mesh(new THREE.SphereGeometry(3.2, 48, 32), new THREE.MeshBasicMaterial({ color: '#fff4d6', fog: false }), MOON, scene, false);
const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotT.tx, color: '#ffe9b0', transparent: true, opacity: .55, depthWrite: false, fog: false })); halo.position.copy(MOON); halo.scale.setScalar(22); scene.add(halo);
// sleigh silhouette (crosses the moon on line 3)
const sleighS = new THREE.Shape(); [[0, 0], [2.2, 0], [2.6, .5], [2.2, .9], [.6, .9], [.4, .4], [-.3, .2]].forEach(([x, y], k) => k ? sleighS.lineTo(x, y) : sleighS.moveTo(x, y));
const sleigh = new THREE.Group(); scene.add(sleigh); const silM = new THREE.MeshBasicMaterial({ color: '#05060f', fog: false });
mesh(new THREE.ShapeGeometry(sleighS), silM, V(0, 0, 0), sleigh, false); for (let k = 0; k < 3; k++) { const d = new THREE.Group(); sleigh.add(d); d.position.set(3.4 + k * 1.6, .5, 0); mesh(new THREE.ShapeGeometry((() => { const s = new THREE.Shape(); [[0, 0], [1, 0], [1.1, .4], [1.4, .7], [1.2, .8], [.9, .45], [.1, .45], [-.1, .9], [-.25, .85], [-.05, .3]].forEach(([x, y], j) => j ? s.lineTo(x, y) : s.moveTo(x, y)); return s; })()), silM, V(0, 0, 0), d, false); }
sleigh.visible = false;
// houses
const roofM = M('#f4f7ff', { roughness: .8 }), winOff = '#3a2a20';
function house(x, z, w, h, d, col, ry = 0) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
  mesh(new THREE.BoxGeometry(w, h, d), M(col, { roughness: .8 }), V(0, h / 2, 0), g); const roof = mesh(new THREE.ConeGeometry(Math.max(w, d) * .78, h * .55, 4), roofM, V(0, h + h * .27, 0), g); roof.rotation.y = Math.PI / 4; roof.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d));
  mesh(new THREE.BoxGeometry(.4, .9, .4), M('#8a5a4a'), V(w * .25, h + h * .4, -d * .15), g); mesh(new THREE.BoxGeometry(.5, .14, .5), roofM, V(w * .25, h + h * .4 + .5, -d * .15), g);
  const wins = []; const cols = Math.max(1, Math.round(w / 1.4)), rows = Math.max(1, Math.round(h / 1.6));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const m = new THREE.MeshStandardMaterial({ color: '#111', emissive: '#ffc76a', emissiveIntensity: hash(x * 7 + z + r * 3 + c) > .45 ? 1.6 : 0, roughness: .4 });
    const p = mesh(new THREE.PlaneGeometry(.55, .7), m, V((c - (cols - 1) / 2) * 1.2, h * (r + .65) / rows, d / 2 + .01), g, false); wins.push(m); mesh(new THREE.BoxGeometry(.65, .08, .12), roofM, V(p.position.x, p.position.y - .4, d / 2 + .04), g, false); }
  mesh(new THREE.PlaneGeometry(.6, 1), M('#5a2e22'), V(-w * .3, .5, d / 2 + .01), g, false); return { g, wins, top: V(x, h + .4, z) }; }
const PAL = ['#c8503c', '#e6b04a', '#5a8ab8', '#7aa05a', '#b86a9a', '#d88a5a', '#6a6ab8', '#c8c0a8'];
const HOUSES = []; for (let k = 0; k < 26; k++) { const side = k % 2 ? 1 : -1, z = 6 - Math.floor(k / 2) * 4.2, x = side * (5.2 + hash(k) * 3.5) + (k > 20 ? side * 3 : 0); if (Math.abs(x) < 6 && z < -26) continue;
  HOUSES.push(house(x, z, 2.4 + hash(k + 1) * 1.6, 2.6 + hash(k + 2) * 2.4, 2.4 + hash(k + 3), PAL[k % 8])); }
const MY = house(-2.2, -6, 3.0, 3.4, 3.0, '#c8503c', .35); MY.wins.forEach(m => { m.emissiveIntensity = 2.2; m.emissive.set('#ffd08a'); });
const MYWIN = V(-2.2, 1.6, -6).add(V(0, 0, 1.52).applyAxisAngle(V(0, 1, 0), .35));
const NB = [HOUSES[3], HOUSES[6], HOUSES[9], HOUSES[12], HOUSES[15]]; NB.forEach(h => h.wins.forEach(m => m.emissiveIntensity = 0));
// pine trees
const pineM = M('#1f5a3a', { roughness: .9, flatShading: true });
for (let k = 0; k < 40; k++) { const x = (hash(k + 50) - .5) * 70, z = -10 - hash(k + 60) * 50; if (Math.abs(x) < 12) continue; const s = .8 + hash(k + 70) * 1.2; const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g);
  [[1.2, 1.6, 1.2], [.9, 1.3, 2.1], [.6, 1.1, 2.9]].forEach(([r, h, y]) => { mesh(new THREE.ConeGeometry(r, h, 8), pineM, V(0, y, 0), g); mesh(new THREE.ConeGeometry(r * .7, h * .35, 8), roofM, V(0, y + h * .3, 0), g); }); }
// street lamps
for (let k = 0; k < 6; k++) { const z = 4 - k * 6, x = k % 2 ? 2.6 : -2.6; mesh(new THREE.CylinderGeometry(.06, .08, 3.2, 8), M('#20242e', { metalness: .6 }), V(x, 1.6, z));
  mesh(new THREE.SphereGeometry(.18, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffe0a0' }), V(x, 3.3, z), scene, false); const l = new THREE.PointLight('#ffcf8a', 6, 7, 1.6); l.position.set(x, 3.1, z); scene.add(l); }
// clock tower
const TW = new THREE.Group(); TW.position.set(0, 0, -30); scene.add(TW); const stoneM = M('#8c8478', { roughness: .9 });
mesh(new THREE.BoxGeometry(4.2, 14, 4.2), stoneM, V(0, 7, 0), TW); mesh(new THREE.BoxGeometry(4.8, .5, 4.8), roofM, V(0, 14.2, 0), TW); mesh(new THREE.BoxGeometry(3.6, 3.4, 3.6), stoneM, V(0, 16.1, 0), TW);
const spire = mesh(new THREE.ConeGeometry(3.0, 5, 4), M('#2c3a5a', { metalness: .3, roughness: .5 }), V(0, 20.3, 0), TW); spire.rotation.y = Math.PI / 4; mesh(new THREE.ConeGeometry(2.0, 1.4, 4), roofM, V(0, 18.4, 0), TW).rotation.y = Math.PI / 4;
const dialT = canvasTex(512, 512); function drawDial() { const g = dialT.g, gr = g.createRadialGradient(256, 256, 20, 256, 256, 256); gr.addColorStop(0, '#fff8de'); gr.addColorStop(1, '#f0d890'); g.fillStyle = gr; g.beginPath(); g.arc(256, 256, 256, 0, TAU); g.fill();
  g.strokeStyle = '#2a1a12'; g.lineWidth = 10; g.beginPath(); g.arc(256, 256, 236, 0, TAU); g.stroke(); g.fillStyle = '#2a1a12'; g.font = "700 64px 'JB Mono'"; g.textAlign = 'center'; g.textBaseline = 'middle';
  ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((s, k) => { const a = k / 12 * TAU - Math.PI / 2; g.font = `700 ${s.length > 2 ? 42 : 52}px 'JB Mono'`; g.fillText(s, 256 + Math.cos(a) * 185, 256 + Math.sin(a) * 185); }); dialT.tx.needsUpdate = true; }
const dial = new THREE.Group(); dial.position.set(0, 16.1, 1.82); TW.add(dial);
mesh(new THREE.CircleGeometry(1.45, 64), new THREE.MeshStandardMaterial({ map: dialT.tx, emissive: '#ffe7a0', emissiveMap: dialT.tx, emissiveIntensity: .9 }), V(0, 0, .01), dial, false);
mesh(new THREE.TorusGeometry(1.5, .09, 12, 64), M('#c8a050', { metalness: .9, roughness: .3 }), V(0, 0, .02), dial, false);
const thand = (len, w, z) => { const p = new THREE.Group(); p.position.z = z; dial.add(p); mesh(new THREE.BoxGeometry(w, len, .04), M('#1a1210', { metalness: .4 }), V(0, len / 2 - .12, 0), p, false); return p; };
const tH = thand(.85, .12, .06), tM = thand(1.25, .08, .1);
const ring = new THREE.Mesh(new THREE.TorusGeometry(1, .05, 8, 96), new THREE.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: 0, fog: false })); ring.position.set(0, 16.1, -27.9); scene.add(ring);
const towerL = new THREE.PointLight('#ffd890', 0, 30, 1.2); towerL.position.set(0, 16, -26); scene.add(towerL);
// 3D "00:00" (font loaded later)
const bigTxt = new THREE.Group(); bigTxt.position.set(0, 22.6, -28.5); scene.add(bigTxt); bigTxt.visible = false;
// light
const moonL = new THREE.DirectionalLight('#a8b8ff', 1.1); moonL.position.set(12, 22, -10); moonL.target.position.set(0, 0, -12); scene.add(moonL, moonL.target);
moonL.castShadow = true; moonL.shadow.mapSize.set(2048, 2048); Object.assign(moonL.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25, near: 1, far: 70 }); moonL.shadow.bias = -.0005;
const hemi = new THREE.HemisphereLight('#7f8fd8', '#2a2040', .5); scene.add(hemi);
// beams to the neighbours
const BEAMS = NB.map((h, k) => { const a = MY.top.clone(), b = h.top.clone(), mid = a.clone().lerp(b, .5); mid.y += 5 + k * .6; const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  const geo = new THREE.TubeGeometry(curve, 80, .09, 10, false), m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#ffd23a', fog: false })); m.visible = false; scene.add(m);
  const coin = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, .07, 40), EMAT); coin.visible = false; scene.add(coin);
  const st = canvasTex(256, 128); { const g = st.g; g.fillStyle = '#22b462'; g.beginPath(); g.roundRect(8, 8, 240, 112, 40); g.fill(); g.lineWidth = 8; g.strokeStyle = '#fff'; g.stroke(); g.font = "72px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('+50 €', 128, 70); }
  const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: st.tx, transparent: true, fog: false, depthTest: false })); spr.visible = false; spr.position.copy(b).add(V(0, 1.4, 0)); scene.add(spr);
  return { curve, m, idx: geo.index.count, coin, spr, h }; });

// =================== SNOW (follows the camera) ===================
const NS = 2600, snowP = new Float32Array(NS * 3), snowG = new THREE.BufferGeometry(); snowG.setAttribute('position', new THREE.BufferAttribute(snowP, 3));
const flakes = new THREE.Points(snowG, new THREE.PointsMaterial({ map: dotT.tx, color: '#ffffff', size: .09, transparent: true, depthWrite: false, opacity: .9 })); flakes.frustumCulled = false; scene.add(flakes);
function snow(t) { const c = camM.position, B = 14; for (let k = 0; k < NS; k++) { const sp = .5 + hash(k + 3) * .6; let x = hash(k) * B + Math.sin(t * .8 + k) * .3, y = (hash(k + 1) * B - t * sp) , z = hash(k + 2) * B;
  x = ((x - c.x) % B + B) % B + c.x - B / 2; y = ((y - c.y) % B + B) % B + c.y - B / 2; z = ((z - c.z) % B + B) % B + c.z - B / 2; snowP[k * 3] = x; snowP[k * 3 + 1] = y; snowP[k * 3 + 2] = z; } snowG.attributes.position.needsUpdate = true; }

// =================== INTERIOR (x = 60) ===================
const IX = 60, room = new THREE.Group(); room.position.set(IX, 0, 0); scene.add(room);
const RM = (g, m, p, sh = true) => mesh(g, m, p, room, sh);
const floorT = canvasTex(512, 512); { const g = floorT.g; for (let r = 0; r < 8; r++) for (let k = 0; k < 3; k++) { g.fillStyle = `hsl(24,${40 + hash(r * 3 + k) * 10}%,${28 + hash(r * 5 + k) * 8}%)`; g.fillRect(k * 180 - (r % 2) * 90, r * 64, 178, 62); } floorT.tx.wrapS = floorT.tx.wrapT = THREE.RepeatWrapping; floorT.tx.repeat.set(3, 3); }
RM(new THREE.PlaneGeometry(8, 8), M('#ffffff', { map: floorT.tx, roughness: .5 }), V(0, 0, -1), false).rotation.x = -Math.PI / 2;
const wpT = canvasTex(512, 512); { const g = wpT.g; g.fillStyle = '#284660'; g.fillRect(0, 0, 512, 512); g.fillStyle = 'rgba(255,215,140,.12)'; for (let x = 0; x < 512; x += 64) g.fillRect(x, 0, 6, 512); wpT.tx.wrapS = wpT.tx.wrapT = THREE.RepeatWrapping; wpT.tx.repeat.set(4, 3); }
const wallM = M('#ffffff', { map: wpT.tx, roughness: .9 }); RM(new THREE.PlaneGeometry(8, 5), wallM, V(0, 2.5, -3), false); [-3, 3].forEach(dx => { const w = RM(new THREE.PlaneGeometry(8, 5), wallM, V(dx, 2.5, 1), false); w.rotation.y = dx < 0 ? Math.PI / 2 : -Math.PI / 2; });
RM(new THREE.BoxGeometry(8, .14, .05), M('#f4efe6'), V(0, .07, -2.97), false);
const rugT = canvasTex(256, 256); { const g = rugT.g; g.fillStyle = '#8e1f2c'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(255,220,160,.6)'; g.lineWidth = 6; g.strokeRect(14, 14, 228, 228); g.strokeRect(32, 32, 192, 192); }
RM(new THREE.PlaneGeometry(2.6, 1.6), M('#ffffff', { map: rugT.tx, roughness: 1 }), V(.2, .006, -1.5), false).rotation.x = -Math.PI / 2;
// window (sky with moon + sleigh)
const wsT = canvasTex(256, 320); const WX = -1.85, WY = 1.75;
RM(new THREE.PlaneGeometry(.9, 1.12), new THREE.MeshBasicMaterial({ map: wsT.tx }), V(WX, WY, -2.985), false);
[[0, .6, 1.04, .08], [0, -.6, 1.04, .08], [-.49, 0, .08, 1.28], [.49, 0, .08, 1.28], [0, 0, .05, 1.2], [0, 0, .95, .05]].forEach(([x, y, w, h]) => RM(new THREE.BoxGeometry(w, h, .08), M('#f4efe6'), V(WX + x, WY + y, -2.95)));
[-1, 1].forEach(d => RM(new THREE.BoxGeometry(.26, 1.6, .04), M('#7a1f2a', { roughness: .95 }), V(WX + d * .66, WY - .05, -2.9)));
function drawWin(t, sl) { const g = wsT.g, gr = g.createLinearGradient(0, 0, 0, 320); gr.addColorStop(0, '#050a24'); gr.addColorStop(1, '#2a3e7e'); g.fillStyle = gr; g.fillRect(0, 0, 256, 320);
  g.fillStyle = 'rgba(255,236,190,.25)'; g.beginPath(); g.arc(170, 80, 46, 0, TAU); g.fill(); g.fillStyle = '#fff4d6'; g.beginPath(); g.arc(170, 80, 32, 0, TAU); g.fill();
  if (sl >= 0) { const x = lerp(-120, 300, sl), y = 95 - sl * 30; g.fillStyle = '#05060f'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40, y); g.lineTo(x + 46, y - 10); g.lineTo(x + 8, y - 14); g.fill(); for (let k = 0; k < 3; k++) { g.fillRect(x + 54 + k * 22, y - 14, 16, 7); g.fillRect(x + 66 + k * 22, y - 22, 3, 9); } g.strokeStyle = '#05060f'; g.beginPath(); g.moveTo(x + 44, y - 8); g.lineTo(x + 112, y - 12); g.stroke(); }
  g.fillStyle = '#16204a'; for (let k = 0; k < 5; k++) { const bx = k * 56 - 6, by = 220 - hash(k + 2) * 60; g.fillRect(bx, by, 48, 200); g.fillStyle = '#eef4ff'; g.beginPath(); g.moveTo(bx - 4, by); g.lineTo(bx + 24, by - 18); g.lineTo(bx + 52, by); g.fill(); g.fillStyle = '#16204a'; }
  g.fillStyle = '#ffd27a'; for (let k = 0; k < 10; k++) g.fillRect(hash(k + 5) * 240, 230 + hash(k + 8) * 60, 7, 9); g.fillStyle = '#eef4ff'; g.fillRect(0, 296, 256, 24);
  g.fillStyle = '#fff'; for (let k = 0; k < 36; k++) { const x = (hash(k) * 256 + Math.sin(t * 1.3 + k) * 10 + 256) % 256, y = (hash(k + 50) * 320 + t * (30 + hash(k + 9) * 40)) % 320; g.globalAlpha = .5 + hash(k + 3) * .5; g.beginPath(); g.arc(x, y, 1.5 + hash(k + 1) * 1.5, 0, TAU); g.fill(); } g.globalAlpha = 1; wsT.tx.needsUpdate = true; }
// fireplace with live fire
const FX = -2.95; { const st = M('#d8d0c4', { roughness: .8 }); RM(new THREE.BoxGeometry(.3, 1.2, 1.5), st, V(FX + .15, .6, -.9)); RM(new THREE.BoxGeometry(.4, .1, 1.7), M('#6b3f24'), V(FX + .2, 1.25, -.9));
  RM(new THREE.BoxGeometry(.32, .7, .8), new THREE.MeshBasicMaterial({ color: '#120806' }), V(FX + .17, .4, -.9), false); }
const flames = [...Array(7)].map((_, k) => { const m = new THREE.MeshBasicMaterial({ color: k % 2 ? '#ffb030' : '#ff6a1a', transparent: true, opacity: .9 }); const f = RM(new THREE.ConeGeometry(.07 + hash(k) * .05, .3, 8), m, V(FX + .3, .25, -1.2 + k * .1), false); return f; });
const fireL = new THREE.PointLight('#ff8a3a', 3, 4, 1.5); fireL.position.set(IX + FX + .6, .6, -.9); scene.add(fireL);
[0, 1, 2].forEach(k => { const s = RM(new THREE.BoxGeometry(.06, .34, .2), M(['#d32f2f', '#2f8a52', '#d32f2f'][k]), V(FX + .43, 1.05, -1.3 + k * .4)); s.rotation.x = .1; });
// sofa + me
const SX = -.2, sofaM = M('#3f6e8c', { roughness: .85 });
RM(new RoundedBoxGeometry(1.9, .42, .85, 4, .08), sofaM, V(SX, .27, -2.35)); RM(new RoundedBoxGeometry(1.9, .62, .26, 4, .1), sofaM, V(SX, .72, -2.72)); [-1, 1].forEach(d => RM(new RoundedBoxGeometry(.24, .58, .85, 4, .1), sofaM, V(SX + d * .9, .45, -2.35)));
const ME = person(IX + SX, { skin: '#f2c29b', top: '#c8303c', top2: '#f4efe6', pants: '#3a3a52', hair: '#2a1a12' }); ME.g.position.z = -2.3; ME.pad.children.forEach(c => c.visible = false);
const ph = new THREE.Group(); ME.pad.add(ph); mesh(new RoundedBoxGeometry(.1, .014, .19, 3, .008), M('#1d1a26', { roughness: .3, metalness: .3 }), V(0, 0, 0), ph);
mesh(new THREE.PlaneGeometry(.088, .175), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#cfe0ff', emissiveIntensity: 1 }), V(0, .0075, 0), ph, false).rotation.x = -Math.PI / 2;
const hat = new THREE.Group(); ME.head.add(hat); hat.visible = false;
mesh(new THREE.ConeGeometry(.19, .36, 24), M('#d32f2f', { roughness: .8 }), V(0, .3, -.02), hat).rotation.x = -.35; mesh(new THREE.TorusGeometry(.19, .045, 12, 32), M('#ffffff', { roughness: 1 }), V(0, .14, 0), hat).rotation.x = Math.PI / 2; mesh(new THREE.SphereGeometry(.06, 14, 12), M('#ffffff', { roughness: 1 }), V(0, .47, -.14), hat);
// tree
const TX = 1.3, TZ = -2.2, tree = new THREE.Group(); tree.position.set(TX, 0, TZ); room.add(tree);
mesh(new THREE.CylinderGeometry(.24, .2, .26, 20), M('#b8483a'), V(0, .13, 0), tree); mesh(new THREE.CylinderGeometry(.06, .07, .3, 10), M('#6b3f24'), V(0, .38, 0), tree);
const treeM = M('#2f8a52', { roughness: .8, flatShading: true }); [[.8, .8, .82], [.64, .7, 1.22], [.48, .6, 1.6], [.32, .5, 1.94]].forEach(([r, h, y]) => mesh(new THREE.ConeGeometry(r, h, 9), treeM, V(0, y, 0), tree));
const starS = new THREE.Shape(); for (let k = 0; k < 10; k++) { const r = k % 2 ? .06 : .14, a = Math.PI / 2 + k * Math.PI / 5; k ? starS.lineTo(Math.cos(a) * r, Math.sin(a) * r) : starS.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
const starM = M('#ffc23a', { metalness: .6, roughness: .3, emissive: '#ffb000', emissiveIntensity: 2 }); mesh(new THREE.ExtrudeGeometry(starS, { depth: .04, bevelEnabled: true, bevelSize: .01, bevelThickness: .01 }), starM, V(0, 2.3, -.02), tree);
const BULBC = ['#ff3b3b', '#ffd23a', '#4cc3ff', '#7dff8a', '#ff7fd0'], bulbs = [];
for (let k = 0; k < 40; k++) { const u = k / 40, h = .5 + u * 1.55, r = (.8 * (1 - (h - .42) / 1.85)) + .02, a = u * TAU * 4.6 + .4; const m = new THREE.MeshStandardMaterial({ color: BULBC[k % 5], emissive: BULBC[k % 5], emissiveIntensity: 2, roughness: .3 }); mesh(new THREE.SphereGeometry(.035, 12, 10), m, V(Math.cos(a) * r, h, Math.sin(a) * r), tree, false); bulbs.push({ m, k }); }
const treeL = new THREE.PointLight('#ffcf7a', 3, 4, 1.5); treeL.position.set(IX + TX - .3, 1.2, TZ + .6); scene.add(treeL);
function gift(c, rib, s = 1) { const g = new THREE.Group(); const bm = M(c, { roughness: .45 }), rm = M(rib, { roughness: .3, metalness: .4 });
  mesh(new RoundedBoxGeometry(.32 * s, .26 * s, .32 * s, 3, .02), bm, V(0, .13 * s, 0), g); mesh(new THREE.BoxGeometry(.06 * s, .265 * s, .325 * s), rm, V(0, .13 * s, 0), g); mesh(new THREE.BoxGeometry(.325 * s, .265 * s, .06 * s), rm, V(0, .13 * s, 0), g);
  [-1, 1].forEach(d => { const bw = mesh(new THREE.TorusGeometry(.05 * s, .018 * s, 8, 16), rm, V(d * .045 * s, .29 * s, 0), g); bw.rotation.y = Math.PI / 2; bw.scale.set(1, 1, .6); bw.rotation.z = d * .5; }); g.visible = false; room.add(g); return g; }
const GC = [['#ff5d8f', '#ffd23a'], ['#4cc3ff', '#fff'], ['#ffc23a', '#e8384f'], ['#9b7cf0', '#7dff8a'], ['#7dff8a', '#ff5d8f'], ['#e8384f', '#fff'], ['#ffffff', '#e8384f'], ['#2f9fd8', '#ffd23a'], ['#ff8a3a', '#ffffff']];
const GIFTS = GC.map(([a, b], k) => ({ g: gift(a, b, [1.2, 1, 1.1, .9, .8, 1, .7, .9, .75][k]), x: TX + [-.45, 0, .45, -.25, .25, -.6, .62, .05, -.1][k], z: TZ + .5 + [0, .15, 0, .45, .5, .4, .45, .7, .1][k], y: [0, 0, 0, 0, 0, 0, 0, 0, .33][k] }));
// golden card + sparkle trail
const cardT = canvasTex(512, 320); function drawCard() { const g = cardT.g, gr = g.createLinearGradient(0, 0, 512, 320); gr.addColorStop(0, '#ffe58a'); gr.addColorStop(1, '#e8a81a'); g.fillStyle = gr; g.beginPath(); g.roundRect(0, 0, 512, 320, 36); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 6; g.setLineDash([16, 10]); g.strokeRect(40, 120, 432, 120); g.setLineDash([]); g.font = "700 40px 'JB Mono'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#7a4a00'; g.fillText('CODICE AMICO', 256, 70);
  g.font = "84px 'Lilita One'"; g.fillStyle = '#fff'; g.fillText('••••••••', 256, 186); g.font = "44px 'Lilita One'"; g.fillStyle = '#7a4a00'; g.fillText('★  BUON NATALE  ★', 256, 282); cardT.tx.needsUpdate = true; }
const card = new THREE.Mesh(new RoundedBoxGeometry(.5, .31, .012, 3, .01), [M('#e8a81a', { metalness: .8, roughness: .3 }), M('#e8a81a', { metalness: .8 }), M('#e8a81a', { metalness: .8 }), M('#e8a81a', { metalness: .8 }), new THREE.MeshStandardMaterial({ map: cardT.tx, emissive: '#ffcf60', emissiveMap: cardT.tx, emissiveIntensity: .7, metalness: .3, roughness: .3 }), M('#e8a81a', { metalness: .8 })]);
scene.add(card); card.visible = false;
const NSP = 160, spP = new Float32Array(NSP * 3), spG = new THREE.BufferGeometry(); spG.setAttribute('position', new THREE.BufferAttribute(spP, 3));
const sparks = new THREE.Points(spG, new THREE.PointsMaterial({ map: dotT.tx, color: '#ffe08a', size: .06, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sparks.frustumCulled = false; scene.add(sparks); sparks.visible = false;
// interior lights
const lampL = new THREE.PointLight('#ffc78a', 1.6, 6, 1.5); lampL.position.set(IX + .3, 2.4, .2); scene.add(lampL);
const COINS = [...Array(10)].map(() => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .018, 32), EMAT); c.visible = false; scene.add(c); return c; });
const BIG50 = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .05, 64), EMAT); BIG50.visible = false; scene.add(BIG50);
const rain = rainMesh(camM);
const REVM = [new THREE.MeshStandardMaterial({ color: '#ffc23a', metalness: .6, roughness: .3, emissive: '#c88a10', emissiveIntensity: .8, fog: false }), ...[0, 1].map(() => new THREE.MeshStandardMaterial({ map: FACE_B.map, emissive: '#ffffff', emissiveMap: FACE_B.map, emissiveIntensity: .75, metalness: .5, roughness: .35, fog: false }))];

// =================== SHOTS ===================
const I = (x, y, z) => V(IX + x, y, z);
const SHOT = {
  sky: [V(-3, 9, 24), V(0, 12, -20), 50], street: [V(0, 6.5, 4), V(0, 14, -30), 46], tower: [V(0, 13.5, -9), V(0, 18.2, -30), 50], dive: [V(-1.5, 3.8, 2), MYWIN.clone(), 46], win: [MYWIN.clone().add(V(.3, .2, 2.2)), MYWIN.clone(), 40],
  in0: [I(.25, 1.55, .9), I(.4, 1.0, -2.3), 60], card: [I(-.2, 1.5, .3), I(-.6, 1.3, -2.3), 56], ui: [I(.1, 1.5, 1.4), I(0, 1.1, -2.3), 50],
  roof: [V(-6, 9, 4), V(-1, 2.5, -10), 58], aerial: [V(-3, 16, 10), V(0, 3, -12), 56], gifts: [I(.4, 1.35, 1.0), I(1.0, .7, -2.0), 60], hat: [I(.0, 1.45, .2), I(-.1, 1.25, -2.3), 54], rev: [V(1, 4, 8), V(4, 12, -40), 54]
};
const font = { f: null };
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { mez: wt(L[0], /mezzanotte/i), dic: wt(L[0], /dicembre/i), io: wt(L[0], /^io/i), reg: wt(L[0], /regali/i), nat: wt(L[0], /natale/i),
    ami: wt(L[1], /amico/i), cod1: wt(L[1], /codice/i), regi: wt(L[1], /registro/i), acq: wt(L[1], /acquisto/i), ric: wt(L[1], /ricevo/i), c50: wt(L[1], /cinquanta/i),
    gir: wt(L[2], /giro/i), qua: wt(L[2], /quartiere/i), ogn: wt(L[2], /ognuno/i), me: wt(L[2], /me\./i),
    due: wt(L[3], /due/i), c300: wt(L[3], /trecento/i), fat: wt(L[3], /fatti/i), bab: wt(L[3], /babbo/i), sca: wt(L[3], /scansati/i), rev: wt(L[4], /buddy/i), cod: wt(L[5], /codice/i) };
  const STRIKE = T.mez + .15, CUT1 = T.io + .25, CUT2 = L[2].t0 - .1, CUT3 = T.due - .15, CUT4 = L[4].t0 - .15;
  const SEQ = [[0, 0, 'street'], [.05, 1.3, 'tower'], [T.dic + .05, .55, 'dive'], [CUT1 - .3, .3, 'win'],
    [CUT1, 0, 'in0'], [T.ami - .2, .7, 'card'], [T.regi - .3, .5, 'ui'],
    [CUT2, 0, 'roof'], [T.qua - .2, 1.4, 'aerial'], [CUT3, 0, 'gifts'], [T.bab - .4, .6, 'hat'], [CUT4, 0, 'rev']];
  function cam(t) { let p = SHOT.street[0].clone(), q = SHOT.street[1].clone(), f = SHOT.street[2]; for (const [t0, d, n] of SEQ) { if (t < t0) break; const u = d ? ease(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); }
    if (t > STRIKE && t < STRIKE + .5) { const s = (1 - (t - STRIKE) / .5) * .12; p.x += Math.sin(t * 90) * s; p.y += Math.cos(t * 70) * s; }
    if (t > CUT4) { p.z -= (t - CUT4) * .5; } setCam(camM, [p, q, f], 1, t); }
  const NOTE = ['Anna · 3° piano', 'Sig. Rossi', 'Famiglia Bianchi', 'Giulia', 'Zio Franco'];
  let lastWin = -1;
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const inside = (t >= CUT1 && t < CUT2) || (t >= CUT3 && t < CUT4);
    cam(t); setViews([{ cam: camM, ...FULL }]); snow(t); flakes.visible = !inside;
    // tower clock: 23:59 → 00:00 at STRIKE
    const mins = t < STRIKE ? -1 + clamp(t / STRIKE) : (t - STRIKE) / 60; tM.rotation.z = -mins / 60 * TAU; tH.rotation.z = -mins / 720 * TAU;
    const sk = t - STRIKE; ring.material.opacity = sk > 0 && sk < 1.2 ? (1 - sk / 1.2) * .9 : 0; ring.scale.setScalar(1.5 + Math.max(0, sk) * 14); towerL.intensity = sk > 0 ? 40 * Math.exp(-sk * 2.5) + 6 : 6;
    bigTxt.visible = font.f && sk > 0 && t < CUT1; if (bigTxt.visible) { const a = back(clamp(sk / .5), 2.2); bigTxt.scale.setScalar(a); bigTxt.rotation.y = Math.sin(t * .8) * .12; bigTxt.position.y = 22.6 + Math.sin(t * 1.5) * .15; }
    // neighbours light up (line 2)
    BEAMS.forEach((b, k) => { const t0 = T.qua + .3 + k * .45, u = clamp((t - t0) / .6); b.m.visible = i === 2 && t > t0; if (b.m.visible) b.m.geometry.setDrawRange(0, Math.floor(u * b.idx / 6) * 6);
      const lit = i >= 2 && t > t0 + .6; b.h.wins.forEach(m => { m.emissiveIntensity = lit ? 2.4 : 0; m.emissive.set(lit ? '#ffd23a' : '#000'); });
      b.spr.visible = i === 2 && t > t0 + .6; if (b.spr.visible) { const s = back(clamp((t - t0 - .6) / .35), 2.4) * 2.2; b.spr.scale.set(s, s / 2, 1); b.spr.position.y = b.h.top.y + 1.4 + Math.sin(t * 3 + k) * .1; }
      const cu = clamp((t - T.ogn - k * .3) / .9); b.coin.visible = i === 2 && t > T.ogn + k * .3 && cu < 1; if (b.coin.visible) { b.coin.position.copy(b.curve.getPoint(1 - ease(cu))); b.coin.quaternion.copy(camM.quaternion); b.coin.rotateX(Math.PI / 2); b.coin.rotateY(t * 6 + k); } });
    // sleigh across the moon (line 3) + moon → B coin (line 4)
    const slu = i === 3 ? clamp((t - T.bab + .6) / 2.2) : -1; sleigh.visible = false; if (Math.floor(t * 12) !== lastWin) { drawWin(t, slu); lastWin = Math.floor(t * 12); }
    // interior animation
    const fl = t * 9; flames.forEach((f, k) => { f.scale.set(1, .8 + .5 * Math.abs(Math.sin(fl + k * 1.7)), 1); f.position.y = .2 + .06 * Math.abs(Math.sin(fl * .7 + k)); }); fireL.intensity = 2.6 + Math.sin(t * 17) * .5 + Math.sin(t * 7.3) * .4;
    const glow = i >= 3 ? 2.6 : 1.4; bulbs.forEach(b => b.m.emissiveIntensity = glow + Math.sin(t * 3 + b.k * 1.7) * .8); starM.emissiveIntensity = i >= 3 ? 4 : 2;
    GIFTS.forEach((G, k) => { const t0 = T.c300 - .3 + k * .14, u = clamp((t - t0) / .45); G.g.visible = i === 3 && t > t0; if (!G.g.visible) return; G.g.position.set(G.x, G.y + (1 - ei(1 - (1 - u))) * 0 + (1 - u) * (1 - u) * 2.4 + (u > .8 ? Math.sin((u - .8) / .2 * Math.PI) * .04 : 0), G.z); G.g.rotation.y = (k - 4) * .35 + (1 - u) * 2; });
    hat.visible = i === 3 && t > T.bab - .5; if (hat.visible) { const a = clamp((t - T.bab + .5) / .45); hat.position.y = (1 - eo(a)) * .9; hat.rotation.z = (1 - a) * .6 - .15; }
    const panic = i === 0, cheer = (i === 3 && t > T.c300) ? 1 : (i === 1 && t > T.c50) ? eo(A(t, T.c50, .3)) : 0;
    ME.pose(t, { cheer, jump: -.12 + cheer * Math.abs(Math.sin(t * 7)) * .04, sad: panic ? 1 : 0, happy: panic ? 0 : 1, shock: panic || (i === 1 && t < T.cod1 + .3) ? 1 : 0, look: i === 1 && t > T.regi ? 0 : .6, turn: 0 });
    ME.g.position.x = IX + SX + (panic ? Math.sin(t * 30) * .006 : 0); ME.pad.visible = cheer < .5 && i === 1 && t > T.regi - .2;
    // golden card flies in through the window to my hands + sparkles
    const cu = clamp((t - T.ami + .1) / 1.1); card.visible = i === 1 && t > T.ami - .1 && t < T.regi - .2; sparks.visible = card.visible;
    if (card.visible) { const a = I(WX, WY, -2.8), b = I(SX, 1.25, -1.75), p = a.clone().lerp(b, eo(cu)); p.y += Math.sin(Math.PI * cu) * .35; card.position.copy(p); card.quaternion.copy(camM.quaternion); card.rotateY((1 - eo(cu)) * TAU * 1.5 + Math.sin(t * 2) * .15); card.scale.setScalar(.8 + eo(cu) * .5 + (cu >= 1 ? Math.sin(t * 4) * .03 : 0));
      for (let k = 0; k < NSP; k++) { const age = ((t * 1.6 + hash(k)) % 1), cc = clamp(cu - age * .35), q = a.clone().lerp(b, eo(cc)); q.y += Math.sin(Math.PI * cc) * .35; spP[k * 3] = q.x + (hash(k + 1) - .5) * .25 * age; spP[k * 3 + 1] = q.y + (hash(k + 2) - .5) * .25 * age - age * .1; spP[k * 3 + 2] = q.z + (hash(k + 3) - .5) * .25 * age; }
      spG.attributes.position.needsUpdate = true; sparks.material.opacity = .9; }
    // big phone (sign-up) + €50 coin bursting out
    const pa = i === 1 ? A(t, T.regi - .2, .4) * (1 - clamp((t - T.c50 - .9) / .3)) : 0; bigPh.visible = pa > 0; dim.visible = pa > 0; dim.material.opacity = .55 * clamp(pa);
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .04, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .06, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.regi, T.acq, T.ric, false); bScr.tx.needsUpdate = true; }
    const ba = i === 1 ? A(t, T.c50 - .1, .5) : 0; BIG50.visible = ba > 0 && i === 1; if (BIG50.visible) { const fw = V(0, 0, -1).applyQuaternion(camM.quaternion); BIG50.position.copy(camM.position).addScaledVector(fw, lerp(1.8, 1.25, eo(clamp(ba)))); BIG50.position.y += Math.sin(t * 2) * .02;
      BIG50.scale.setScalar(.55 * back(clamp(ba), 1.8)); BIG50.quaternion.copy(camM.quaternion); BIG50.rotateX(Math.PI / 2); BIG50.rotateY(TAU * 2 * eo(A(t, T.c50 - .1, 1.0)) + Math.sin(t * 1.5) * .25); }
    // coins to me during "ognuno … e cinquanta a me" seen from above is handled by beams; interior coins on line 3
    COINS.forEach((c, k) => c.visible = false);
    // B coin = the moon
    bCoin.material = REVM; const rv = i >= 4 ? A(t, T.rev - .45, .6) : 0; bCoin.visible = rv > 0; moon.visible = !(i >= 4 && t > T.rev - .2); halo.material.color.set(i >= 4 && t > T.rev - .2 ? '#ffd23a' : '#ffe9b0');
    if (bCoin.visible) { bCoin.position.copy(MOON).lerp(V(3.2, 10.5, -14), eo(clamp(rv))); bCoin.position.y += Math.sin(t * 1.2) * .15; bCoin.scale.setScalar(lerp(11, 7, eo(clamp(rv))) * back(clamp(rv), 1.4)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.rev - .45, 1.4)) + Math.sin(t * 1.3) * .2); }
    if (i === 3 && t > T.c300 - .1) coinRain(rain, t, T.c300 - .4, A(t, T.c300, .3), W / H); else if (i === 4 && t > T.rev) coinRain(rain, t, T.rev - .1, A(t, T.rev, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    // white flash on cuts
    [CUT1, CUT2, CUT3, CUT4].forEach(c => { const u = (t - c) / .35; if (u > -.15 && u < 1) { X.fillStyle = `rgba(255,248,230,${u < 0 ? (1 + u / .15) * .9 : (1 - u) * .9})`; X.fillRect(0, 0, W, H); } });
    if (i === 0) { tag('24 DICEMBRE', 540, 1640, A(t, T.dic - .1, .3), OUT, 66, GOLD); if (t > CUT1 && t > T.reg - .2) { const a = A(t, Math.max(CUT1 + .05, T.reg - .2), .3), s2 = back(clamp(a), 2.2); X.save(); X.translate(600, 1500); X.rotate(-.06); X.scale(s2, s2); X.font = "120px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 18; X.strokeStyle = OUT; X.strokeText('0 REGALI', 0, 0); X.fillStyle = RED; X.fillText('0 REGALI', 0, 0); X.restore(); } }
    if (i === 1) { if (t > T.c50 - .1 && t < T.c50 + 1.6) { rays(540, 960, A(t, T.c50 - .1, .4) * (1 - clamp((t - T.c50 - 1.2) / .4)), t); tag('+50 €', 540, 1500, A(t, T.c50, .3), GREEN, 120); confetti(t, T.c50, 40); }
      if (t < T.regi - .2 && t > T.ami) tag('UN AMICO MI DÀ UN CODICE', 540, 1640, A(t, T.ami, .3), OUT, 54, GOLD); }
    if (i === 2) { codeCard(560, 345, .5, 1, t); NOTE.forEach((n, k) => { const t0 = T.qua + .9 + k * .45; tag(n, k % 2 ? 790 : 290, 1380 + k * 95, A(t, t0, .3), '#22b462', 40); }); const tot = 50 + 50 * NB.filter((_, k) => t > T.qua + .9 + k * .45).length; tag('TOTALE ' + tot + ' €', 540, 1850, A(t, T.qua + .9, .3), OUT, 56, GOLD); }
    if (i === 3) { const v = t < T.c300 ? 0 : 300 * eo(clamp((t - T.c300) / .6)); tag('ORE 02:00', 540, 560, A(t, CUT3 + .1, .3), OUT, 58, GOLD); if (t > T.c300 - .2) tag('+' + Math.round(v / 10) * 10 + ' €', 540, 700, A(t, T.c300 - .2, .3), GREEN, 100); if (t > T.c300) confetti(t, T.c300, 40);
      if (t > T.sca - .3) stamp('BABBO NATALE, SCANSATI', 540, 1560, A(t, T.sca - .2, .25), '#d32f2f'); }
    if (i === 4) { if (t > T.rev - .1) { tag('BUDDY', 540, 1300, A(t, T.rev - .1, .3), OUT, 150, GOLD); confetti(t, T.rev, 50); } else neon('?', 540, 1000, 220, '#ffffff', A(t, l.t0, .3)); }
    if (i === 5) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  function rays(x, y, a, t) { if (a <= 0) return; X.save(); X.translate(x, y); X.rotate(t * .4); X.globalAlpha = clamp(a) * .55; for (let k = 0; k < 16; k++) { X.rotate(TAU / 16); const g = X.createLinearGradient(0, 0, 0, -1000); g.addColorStop(0, 'rgba(255,230,140,1)'); g.addColorStop(1, 'rgba(255,230,140,0)'); X.fillStyle = g; X.beginPath(); X.moveTo(-30, 0); X.lineTo(-90, -1000); X.lineTo(90, -1000); X.lineTo(30, 0); X.fill(); } X.restore(); }
  function stamp(s, x, y, a, col) { if (a <= 0) return; const k = lerp(2.2, 1, eo(clamp(a))); X.save(); X.translate(x, y); X.rotate(-.08); X.scale(k, k); X.globalAlpha = clamp(a * 2); X.font = "70px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle';
    const w = X.measureText(s).width + 70; X.fillStyle = 'rgba(255,255,255,.92)'; X.beginPath(); X.roundRect(-w / 2, -64, w, 128, 20); X.fill(); X.strokeStyle = col; X.lineWidth = 12; X.stroke(); X.fillStyle = col; X.fillText(s, 0, 6); X.restore(); }
  const EV = [{ t: 0, type: 'whoosh' }]; const at = (t, type) => EV.push({ t, type });
  [CUT1, CUT2, CUT3, CUT4].forEach(c => at(c - .2, 'whoosh')); at(T.dic - .1, 'pop'); at(T.reg - .2, 'thud'); at(T.ami, 'portal'); at(T.regi, 'click'); at(T.acq, 'pop'); at(T.c50 - .1, 'zap'); at(T.c50, 'cash');
  for (let k = 0; k < 5; k++) { at(T.qua + .3 + k * .45, 'holo'); at(T.qua + .9 + k * .45, 'ding'); at(T.ogn + k * .3 + .9, 'coin'); }
  for (let k = 0; k < 9; k++) at(T.c300 - .3 + k * .14 + .4, 'pop'); at(T.c300, 'cash'); at(T.bab - .5, 'boing'); at(T.sca - .2, 'snap'); at(T.rev - .45, 'whoosh'); at(T.rev, 'cash'); at(T.rev + .05, 'ding'); at(wt(L[5], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [], T_: T, CUTS: [STRIKE, CUT1, CUT2, CUT3, CUT4] });
  const fontP = new Promise(res => new FontLoader().load('/node_modules/three/examples/fonts/helvetiker_bold.typeface.json', f => { font.f = f;
    const geo = new TextGeometry('00:00', { font: f, size: 2.3, depth: .6, curveSegments: 8, bevelEnabled: true, bevelThickness: .15, bevelSize: .1, bevelSegments: 4 }); geo.center();
    bigTxt.add(new THREE.Mesh(geo, [new THREE.MeshStandardMaterial({ color: '#ff3b3b', emissive: '#ff2020', emissiveIntensity: 1.6, roughness: .3, fog: false }), new THREE.MeshStandardMaterial({ color: '#ffd23a', metalness: .9, roughness: .25, emissive: '#7a4a00', fog: false })])); res(); }, undefined, () => res()));
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => fontP).then(() => { drawCoin(); drawDial(); drawCard(); drawWin(0, -1); render(0); window.READY = true; });
});
