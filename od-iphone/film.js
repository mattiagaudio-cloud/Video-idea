// "Le persone si indebitano per un iPhone nuovo." — three.js product-launch look: a dark studio, a generic titanium smartphone (no logos) floats and turns
// under spotlights, a 3D price "1.499 €" lands; on "indebitano" a red receipt of instalments (RATA 1/36 …) spirals around it and a heavy ball-and-chain "36 RATE"
// crashes to the floor; red alarm light. "Le persone intelligenti, invece": flash to a golden studio, a smart guy with glasses, the B coin spins above his hand.
// Sign-up on the phone (+50 €, coin burst). Network: 20 friends' avatars orbit him and send coins along light beams, then a galaxy of 100 avatars.
// "Venti amici: mille euro": 1.000 coins swirl in a tornado and assemble into a giant smartphone made of coins; a chain "RATE" next to it shatters ("SENZA RATE"). Code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const EMAT = [GOLD_M, eFaceM, eFaceM];
scene.children.filter(o => o.isMesh && o.geometry.type === 'PlaneGeometry' && o.geometry.parameters.width === 24).forEach(o => o.visible = false);
camM.far = 200; camM.updateProjectionMatrix(); scene.background = new THREE.Color('#05050a'); scene.environmentIntensity = .9;
const ease = u => u * u * (3 - 2 * u);
const dotT = canvasTex(64, 64); { const g = dotT.g, gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }

// =================== the phone (generic, no logos) ===================
const scrT = canvasTex(512, 1060);
function drawLock(t) { const g = scrT.g, gr = g.createLinearGradient(0, 0, 512, 1060); gr.addColorStop(0, '#1b1446'); gr.addColorStop(.5, '#5b2a8a'); gr.addColorStop(1, '#ff6a6a'); g.fillStyle = gr; g.fillRect(0, 0, 512, 1060);
  for (let k = 0; k < 5; k++) { const rg = g.createRadialGradient(100 + k * 90, 300 + Math.sin(t + k) * 60 + k * 120, 0, 100 + k * 90, 300 + k * 120, 260); rg.addColorStop(0, 'rgba(255,190,240,.35)'); rg.addColorStop(1, 'rgba(255,190,240,0)'); g.fillStyle = rg; g.fillRect(0, 0, 512, 1060); }
  g.fillStyle = '#000'; g.beginPath(); g.roundRect(186, 26, 140, 40, 20); g.fill();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = "34px 'Lilita One'"; g.fillText('martedì 15 dicembre', 256, 170); g.font = "190px 'Lilita One'"; g.fillText('12:30', 256, 300);
  g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.roundRect(186, 1018, 140, 10, 5); g.fill(); scrT.tx.needsUpdate = true; }
function phone(s = 1) { const g = new THREE.Group();
  const ti = M('#9a9ca4', { metalness: 1, roughness: .22 }), glass = new THREE.MeshPhysicalMaterial({ color: '#3b4253', metalness: .3, roughness: .32, clearcoat: 1, clearcoatRoughness: .05 });
  mesh(new RoundedBoxGeometry(.76, 1.56, .085, 6, .11), ti, V(0, 0, 0), g);
  mesh(new THREE.PlaneGeometry(.71, 1.51), new THREE.MeshBasicMaterial({ map: scrT.tx }), V(0, 0, .0435), g, false);
  mesh(new RoundedBoxGeometry(.73, 1.53, .01, 4, .1), glass, V(0, 0, -.04), g, false);
  const bump = new THREE.Group(); bump.position.set(-.17, .55, -.05); g.add(bump); mesh(new RoundedBoxGeometry(.34, .34, .03, 4, .08), glass, V(0, 0, 0), bump, false);
  [[-.07, .07], [-.07, -.08], [.08, 0]].forEach(([x, y]) => { mesh(new THREE.CylinderGeometry(.062, .066, .04, 32), ti, V(x, y, -.012), bump, false).rotation.x = Math.PI / 2;
    mesh(new THREE.CylinderGeometry(.048, .048, .045, 32), new THREE.MeshPhysicalMaterial({ color: '#05060a', metalness: .2, roughness: .05, clearcoat: 1 }), V(x, y, -.014), bump, false).rotation.x = Math.PI / 2;
    mesh(new THREE.CircleGeometry(.018, 16), new THREE.MeshBasicMaterial({ color: '#3a4a8a' }), V(x, y, -.037), bump, false).rotation.y = Math.PI; });
  mesh(new THREE.CircleGeometry(.018, 16), new THREE.MeshBasicMaterial({ color: '#fff3d0' }), V(.09, .12, -.0275), bump, false).rotation.y = Math.PI;
  [[.385, .3, .16], [.385, .05, .1], [-.385, .35, .07], [-.385, .2, .12], [-.385, .04, .12]].forEach(([x, y, h]) => mesh(new RoundedBoxGeometry(.012, h, .03, 2, .005), ti, V(x, y, 0), g, false));
  g.scale.setScalar(s); return g; }
const PH = phone(1); PH.position.set(0, 1.3, 0); scene.add(PH);

// =================== debt studio (origin) ===================
const floorM = new THREE.MeshPhysicalMaterial({ color: '#0d0d14', metalness: .5, roughness: .18, clearcoat: 1, clearcoatRoughness: .1 });
mesh(new THREE.CircleGeometry(9, 64), floorM, V(0, 0, 0), scene, false).rotation.x = -Math.PI / 2;
const ringF = mesh(new THREE.RingGeometry(1.15, 1.2, 96), new THREE.MeshBasicMaterial({ color: '#ff3b5b' }), V(0, .003, 0), scene, false); ringF.rotation.x = -Math.PI / 2;
const keyS = new THREE.SpotLight('#ffffff', 60, 14, .42, .5, 1.6); keyS.position.set(1.6, 5, 2.6); keyS.target = PH; keyS.castShadow = true; keyS.shadow.mapSize.set(1024, 1024); scene.add(keyS);
const rimA = new THREE.PointLight('#4c7dff', 14, 6, 1.6); rimA.position.set(-1.6, 1.8, -1.2); scene.add(rimA); const rimB = new THREE.PointLight('#ff3b5b', 0, 6, 1.6); rimB.position.set(1.6, 1.2, -1.0); scene.add(rimB);
const alarm = new THREE.PointLight('#ff1a2a', 0, 9, 1.4); alarm.position.set(0, 3.2, 1.2); scene.add(alarm);
// receipt ribbon spiralling around the phone
const ribT = canvasTex(2048, 64); function drawRib() { const g = ribT.g; g.fillStyle = '#fffdf6'; g.fillRect(0, 0, 2048, 64); g.font = "700 30px 'JB Mono'"; g.textBaseline = 'middle'; for (let k = 0; k < 8; k++) { g.fillStyle = '#1a1a22'; g.fillText(`RATA ${k * 4 + 1}/36`, 20 + k * 256, 33); g.fillStyle = '#d32f2f'; g.fillText('-41,64€', 150 + k * 256, 33); } ribT.tx.wrapS = THREE.RepeatWrapping; ribT.tx.needsUpdate = true; }
const RS = 360, ribG = new THREE.BufferGeometry(); { const pos = [], uv = [], idx = []; for (let k = 0; k <= RS; k++) { const u = k / RS, a = u * TAU * 3.2, y = .35 + u * 1.9, r = .62 + .05 * Math.sin(u * 20); for (const dy of [-.07, .07]) { pos.push(Math.cos(a) * r, y + dy, Math.sin(a) * r); uv.push(u * 9, dy > 0 ? 1 : 0); } }
  for (let k = 0; k < RS; k++) { const a = k * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } ribG.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); ribG.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); ribG.setIndex(idx); ribG.computeVertexNormals(); }
const rib = new THREE.Mesh(ribG, new THREE.MeshStandardMaterial({ map: ribT.tx, side: THREE.DoubleSide, roughness: .7, emissive: '#ffffff', emissiveMap: ribT.tx, emissiveIntensity: .04 })); scene.add(rib);
// ball and chain
const ballT = canvasTex(512, 256); function drawBall() { const g = ballT.g; g.fillStyle = '#16161c'; g.fillRect(0, 0, 512, 256); g.font = "64px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ff3b4b'; g.fillText('36 RATE', 128, 128); g.fillText('36 RATE', 384, 128); ballT.tx.needsUpdate = true; }
function ballChain() { const g = new THREE.Group(); scene.add(g); const ball = mesh(new THREE.SphereGeometry(.26, 48, 32), new THREE.MeshStandardMaterial({ map: ballT.tx, metalness: .75, roughness: .35 }), V(0, 0, 0), g);
  const linkM = M('#6a6e78', { metalness: 1, roughness: .3 }), links = []; for (let k = 0; k < 16; k++) { const l = mesh(new THREE.TorusGeometry(.045, .013, 8, 20), linkM, V(0, 0, 0), g); l.scale.set(1, 1.5, 1); links.push(l); } return { g, ball, links }; }
const BC = ballChain();
function layChain(c, a, b, sag, t0vis = 1) { c.links.forEach((l, k) => { const u = (k + .5) / c.links.length, p = a.clone().lerp(b, u); p.y -= Math.sin(Math.PI * u) * sag; l.position.copy(p); const d = b.clone().sub(a).normalize(); l.quaternion.setFromUnitVectors(V(0, 1, 0), d); l.rotateY(k % 2 ? Math.PI / 2 : 0); l.visible = u <= t0vis; }); }
// 3D price
const priceG = new THREE.Group(); priceG.position.set(0, 2.4, 0); scene.add(priceG); priceG.visible = false;

// =================== golden studio (x = 20) ===================
const GX = 20;
mesh(new THREE.CircleGeometry(10, 64), new THREE.MeshPhysicalMaterial({ color: '#1a1408', metalness: .6, roughness: .2, clearcoat: 1 }), V(GX, .001, 0), scene, false).rotation.x = -Math.PI / 2;
const goldRing = mesh(new THREE.RingGeometry(1.15, 1.2, 96), new THREE.MeshBasicMaterial({ color: '#ffd23a' }), V(GX, .004, 0), scene, false); goldRing.rotation.x = -Math.PI / 2;
const gKey = new THREE.SpotLight('#fff2d6', 50, 14, .5, .5, 1.6); gKey.position.set(GX + 1.6, 5, 3); gKey.target.position.set(GX, 1, 0); scene.add(gKey, gKey.target); gKey.castShadow = true;
const gRim = new THREE.PointLight('#ffb020', 12, 7, 1.5); gRim.position.set(GX - 1.6, 2.2, -1.4); scene.add(gRim); const gFill = new THREE.PointLight('#ffd890', 6, 7, 1.5); gFill.position.set(GX + .5, 2.5, 2.5); scene.add(gFill);
mesh(new THREE.CylinderGeometry(.24, .28, .52, 32), M('#d8b45a', { metalness: .9, roughness: .25 }), V(GX, .26, -.3));
const ME = person(GX, { skin: '#f2c29b', top: '#1f2a44', top2: '#c8a050', pants: '#2a2a36', hair: '#2a1a12' }); ME.g.position.z = 0; ME.pad.children.forEach(c => c.visible = false);
const glsM = M('#111', { metalness: .6, roughness: .3 }); [-1, 1].forEach(d => { const r = mesh(new THREE.TorusGeometry(.055, .01, 8, 24), glsM, V(d * .075, .03, .19), ME.head, false); }); mesh(new THREE.BoxGeometry(.05, .01, .01), glsM, V(0, .035, .2), ME.head, false);
const ph2 = new THREE.Group(); ME.pad.add(ph2); mesh(new RoundedBoxGeometry(.1, .014, .19, 3, .008), M('#9a9ca4', { metalness: 1, roughness: .25 }), V(0, 0, 0), ph2); mesh(new THREE.PlaneGeometry(.088, .175), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffe3a0', emissiveIntensity: 1 }), V(0, .0075, 0), ph2, false).rotation.x = -Math.PI / 2;
// friends network: 100 avatars, first 20 big
const NF = 100, fr = new THREE.InstancedMesh(new THREE.SphereGeometry(.1, 20, 14), new THREE.MeshStandardMaterial({ roughness: .4, emissive: '#ffffff', emissiveIntensity: .12 }), NF); fr.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(NF * 3), 3); scene.add(fr);
const FCOL = ['#ff5d8f', '#4cc3ff', '#7dff8a', '#ffd23a', '#9b7cf0', '#ff8a3a', '#2fd8c8'], FP = [];
for (let k = 0; k < NF; k++) { fr.setColorAt(k, new THREE.Color(FCOL[k % 7])); const big = k < 20, ring = big ? 0 : 1 + Math.floor((k - 20) / 27), n = big ? 20 : 27, j = big ? k : (k - 20) % 27;
  FP.push({ r: big ? 1.55 : 2.3 + ring * .75, a: j / n * TAU + ring * .3, y: big ? 1.25 + Math.sin(j * 1.7) * .25 : .6 + hash(k) * 1.8, s: big ? 1.15 : .7, sp: big ? .25 : .12 + ring * .03 }); }
const beamG = new THREE.BufferGeometry(); beamG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(NF * 6), 3));
const beams = new THREE.LineSegments(beamG, new THREE.LineBasicMaterial({ color: '#ffd23a', transparent: true, opacity: .55, blending: THREE.AdditiveBlending })); beams.frustumCulled = false; scene.add(beams);
const fCoins = new THREE.InstancedMesh(new THREE.CylinderGeometry(.06, .06, .012, 24), EMAT, 20); fCoins.frustumCulled = false; scene.add(fCoins);
// coin phone: ~1.000 coins assembling into a giant smartphone
const CW = 13, CHh = 27, CP = []; for (let r = 0; r < CHh; r++) for (let c = 0; c < CW; c++) { const x = (c - (CW - 1) / 2) * .13, y = (r - (CHh - 1) / 2) * .13, ax = Math.abs(x) - (CW * .13 / 2 - .32), ay = Math.abs(y) - (CHh * .13 / 2 - .32);
  if (ax > 0 && ay > 0 && Math.hypot(ax, ay) > .32) continue; CP.push(V(GX + x, 2.15 + y, -1.6)); }
const NC = CP.length, cPh = new THREE.InstancedMesh(new THREE.CylinderGeometry(.064, .064, .02, 28), EMAT, NC); cPh.frustumCulled = false; scene.add(cPh);
const coinCam = new THREE.Group(); coinCam.position.set(GX - .17 * 1.18 * 2.1, 2.15 + .55 * 2.1, -1.66); scene.add(coinCam);
const glowPh = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotT.tx, color: '#ffc040', transparent: true, opacity: 0, depthWrite: false })); glowPh.position.set(GX, 2.15, -1.9); glowPh.scale.set(6, 7, 1); scene.add(glowPh);
const BC2 = ballChain();
const cScr = mesh(new THREE.PlaneGeometry(CW * .13 - .2, CHh * .13 - .2), new THREE.MeshBasicMaterial({ map: scrT.tx, transparent: true, opacity: 0 }), V(GX, 2.15, -1.565), scene, false);
const cIsl = mesh(new RoundedBoxGeometry(.5, .14, .01, 3, .06), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0 }), V(GX, 2.15 + CHh * .13 / 2 - .3, -1.55), scene, false);
const BIG50 = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .05, 64), EMAT); BIG50.visible = false; scene.add(BIG50);
const dm = new THREE.Object3D(), rain = rainMesh(camM);
// gold dust
const ND = 400, dP = new Float32Array(ND * 3), dG = new THREE.BufferGeometry(); dG.setAttribute('position', new THREE.BufferAttribute(dP, 3));
const dust = new THREE.Points(dG, new THREE.PointsMaterial({ map: dotT.tx, color: '#ffd890', size: .05, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); dust.frustumCulled = false; scene.add(dust);

const SHOT = { o0: [V(1.9, 1.7, 2.6), V(0, 1.35, 0), 38], rib: [V(1.3, 1.15, 1.9), V(0, 1.2, 0), 44], ball: [V(.9, 1.1, 3.2), V(.2, .85, 0), 52],
  gold: [V(GX + .5, 1.55, 3.0), V(GX, 1.25, 0), 46], net: [V(GX, 3.6, 5.2), V(GX, 1.1, 0), 54], gal: [V(GX + 1, 6.5, 7.5), V(GX, .9, -.3), 60], cph: [V(GX + .3, 2.1, 5.6), V(GX, 1.9, -1.2), 52] };
const font = { f: null };
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { per: wt(L[0], /persone/i), ind: wt(L[0], /indebitano/i), iph: wt(L[0], /iphone/i), nuo: wt(L[0], /nuovo/i), int: wt(L[1], /intelligenti/i), inv: wt(L[1], /invece/i), apr: wt(L[1], /aprono/i), bud: wt(L[1], /buddy/i),
    cod: wt(L[2], /codice/i), acq: wt(L[2], /acquisto/i), ric: wt(L[2], /ricevono/i), c50: wt(L[2], /cinquanta/i), gir: wt(L[3], /girano/i), c50b: wt(L[3], /cinquanta/i), ogn: wt(L[3], /ogni/i), fin: wt(L[3], /fino/i), cen: wt(L[3], /cento/i),
    ven: wt(L[4], /venti/i), mil: wt(L[4], /mille/i), tel: wt(L[4], /telefono/i), pag: wt(L[4], /pagano/i), sen: wt(L[4], /senza/i), rat: wt(L[4], /rate/i), code: wt(L[5], /codice/i) };
  const CUT1 = L[1].t0 - .12;
  const SEQ = [[CUT1, 0, 'gold'], [L[3].t0 - .1, 1.0, 'net'], [T.fin - .2, 1.2, 'gal'], [L[4].t0 - .2, 1.0, 'cph']];
  function cam(t) { let p, q, f;
    if (t < CUT1) { const a = .55 - t * .2, dd = lerp(4.6, 3.5, ease(clamp(t / (T.ind + .2)))); p = V(Math.sin(a) * dd, 1.9, Math.cos(a) * dd); q = V(0, 1.75, 0); f = 40; const u1 = ease(clamp((t - T.ind + .2) / .7)), u2 = ease(clamp((t - T.iph + .1) / .5)); p.lerp(SHOT.rib[0], u1 * (1 - u2)); q.lerp(SHOT.rib[1], u1 * (1 - u2)); p.lerp(SHOT.ball[0], u2); q.lerp(SHOT.ball[1], u2); f = lerp(f, SHOT.ball[2], u2);
      const sh = t > T.iph + .35 && t < T.iph + .8 ? (1 - (t - T.iph - .35) / .45) * .05 : 0; p.x += Math.sin(t * 80) * sh; p.y += Math.cos(t * 70) * sh; }
    else { p = SHOT.gold[0].clone(); q = SHOT.gold[1].clone(); f = SHOT.gold[2]; for (const [t0, d, n] of SEQ) { if (t < t0) break; const u = d ? ease(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); } if (t > L[4].t0) { const a = (t - L[4].t0) * .08; p.x += Math.sin(a) * 1.2; } }
    setCam(camM, [p, q, f], 1, t); }
  let lastLock = -1;
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); setViews([{ cam: camM, ...FULL }]);
    if (Math.floor(t * 10) !== lastLock) { drawLock(t); lastLock = Math.floor(t * 10); }
    // ---- debt studio
    PH.visible = t < CUT1; PH.rotation.y = t < T.ind ? -.6 + t * 1.6 : lerp(-.6 + T.ind * 1.6, Math.round((-.6 + T.ind * 1.6) / TAU) * TAU, ease(clamp((t - T.ind) / .8))); PH.position.y = 1.3 + Math.sin(t * 1.4) * .03;
    const ru = clamp((t - T.ind + .1) / 1.1); rib.visible = t < CUT1 && ru > 0; ribG.setDrawRange(0, Math.floor(ease(ru) * RS) * 6); rib.rotation.y = -t * .5;
    const bu = clamp((t - T.iph) / .45), by = bu < 1 ? lerp(3.2, .26, bu * bu) : .26 + Math.abs(Math.sin((t - T.iph - .45) * 9)) * .12 * Math.exp(-(t - T.iph - .45) * 5);
    BC.g.visible = t < CUT1 && t > T.iph; BC.ball.position.set(.75, by, .55); BC.ball.rotation.y = -.6; layChain(BC, V(0, .52, .02), BC.ball.position.clone().add(V(-.18, .12, -.08)), bu < 1 ? 0 : .12, 1);
    const red = t > T.iph + .35 ? .5 + .5 * Math.sin((t - T.iph) * 9) : 0; alarm.intensity = t < CUT1 ? red * 30 : 0; rimB.intensity = t < CUT1 ? lerp(0, 16, ease(clamp((t - T.ind) / .5))) : 0; rimA.intensity = t < CUT1 ? 14 * (1 - .6 * ease(clamp((t - T.ind) / .5))) : 0; keyS.intensity = t < CUT1 ? 60 : 0;
    ringF.material.color.set(t > T.ind ? '#ff2a3a' : '#4c7dff');
    priceG.visible = font.f && t < CUT1 && t > T.per - .1; if (priceG.visible) { const a = back(clamp((t - T.per + .1) / .45), 2); priceG.scale.setScalar(a); priceG.rotation.y = Math.sin(t * .9) * .25; priceG.position.y = 2.4 + Math.sin(t * 1.6) * .04; }
    // ---- golden studio
    const gold = t >= CUT1; gKey.intensity = gold ? 50 : 0; gRim.intensity = gold ? 12 : 0; gFill.intensity = gold ? 6 : 0;
    const cheer = (i === 2 && t > T.c50) || (i >= 3 && i < 5) ? (i === 3 ? eo(A(t, T.ogn + .6, .3)) : 1) : 0;
    ME.pose(t, { cheer: i === 4 && t > T.mil ? 1 : cheer, jump: -.02 + (cheer > .5 ? Math.abs(Math.sin(t * 7)) * .04 : 0), sad: 0, happy: 1, shock: i === 2 && t > T.c50 && t < T.c50 + .6 ? 1 : 0, look: i === 2 ? 0 : .6, turn: 0 });
    ME.pad.visible = i === 2 && t < T.c50;
    // B coin above his hand
    bCoin.material = [GOLD_M, FACE_B, FACE_B]; const ba = i === 1 ? A(t, T.bud - .35, .45) : 0; bCoin.visible = ba > 0; if (bCoin.visible) { bCoin.position.set(GX + .45, 1.75 + Math.sin(t * 2) * .03, .25); bCoin.scale.setScalar(.75 * back(clamp(ba), 1.8)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.bud - .35, 1.1)) + Math.sin(t * 1.5) * .25); }
    // network
    const nA = i === 3 ? 1 : 0, beamP = beamG.attributes.position.array, cen = V(GX, 1.25, 0); let nb = 0;
    for (let k = 0; k < NF; k++) { const P = FP[k], t0 = k < 20 ? T.gir + .1 + k * .06 : T.cen - .3 + (k - 20) * .012, a = nA ? back(clamp((t - t0) / .35), 2) : 0, ang = P.a + t * P.sp;
      dm.position.set(GX + Math.cos(ang) * P.r, P.y + Math.sin(t * 2 + k) * .04, Math.sin(ang) * P.r); dm.scale.setScalar(Math.max(.0001, a * P.s)); dm.rotation.set(0, 0, 0); dm.updateMatrix(); fr.setMatrixAt(k, dm.matrix);
      if (a > .5) { beamP.set([cen.x, cen.y, cen.z, dm.position.x, dm.position.y, dm.position.z], nb * 6); nb++; } }
    fr.instanceMatrix.needsUpdate = true; fr.visible = nA > 0; beamG.setDrawRange(0, nb * 2); beamG.attributes.position.needsUpdate = true; beams.visible = nb > 0;
    for (let k = 0; k < 20; k++) { const P = FP[k], t0 = T.ogn + k * .07, u = clamp((t - t0) / .7), ang = P.a + t * P.sp; const st = V(GX + Math.cos(ang) * P.r, P.y, Math.sin(ang) * P.r);
      if (i === 3 && t > t0 && u < 1) { dm.position.copy(st.lerp(cen, ease(u))); dm.position.y += Math.sin(Math.PI * u) * .3; dm.scale.setScalar(1); dm.quaternion.copy(camM.quaternion); dm.rotateX(Math.PI / 2); dm.rotateY(t * 6 + k); } else dm.scale.setScalar(.0001); dm.updateMatrix(); fCoins.setMatrixAt(k, dm.matrix); }
    fCoins.instanceMatrix.needsUpdate = true; fCoins.visible = i === 3;
    // coin phone (tornado → assemble)
    const cA = i >= 4; cPh.visible = cA; glowPh.material.opacity = cA ? .55 * ease(clamp((t - T.mil) / 1.0)) : 0;
    if (cA) { for (let k = 0; k < NC; k++) { const t0 = T.ven - .2 + hash(k) * .6, u = clamp((t - t0) / (1.4 + hash(k + 3) * .5)), tgt = CP[k];
        const ang = hash(k + 7) * TAU + t * 3 * (1 - u), rr = (1 - ease(u)) * (2.2 + hash(k + 9) * 2.5), hy = lerp(-.5 + hash(k + 11) * 5, tgt.y, ease(u));
        dm.position.set(lerp(GX + Math.cos(ang) * rr, tgt.x, ease(u)), hy, lerp(-1.6 + Math.sin(ang) * rr, tgt.z, ease(u)));
        dm.rotation.set(Math.PI / 2 * ease(u) + (1 - u) * t * 4, (1 - u) * (t * 5 + k), 0); dm.scale.setScalar(t > t0 ? 1 : .0001); if (u >= 1) dm.rotation.set(Math.PI / 2, 0, Math.sin(t * 3 + k * .3) * .15 + (t > T.pag ? Math.sin((t - T.pag) * 10 - (tgt.y - 2.15) * 3) * .4 * Math.exp(-(t - T.pag) * 2) : 0));
        dm.updateMatrix(); cPh.setMatrixAt(k, dm.matrix); } cPh.instanceMatrix.needsUpdate = true; }
    cScr.material.opacity = cIsl.material.opacity = cA ? ease(clamp((t - T.tel + .2) / .6)) * .97 : 0;
    // chain next to the coin phone shatters on "senza rate"
    BC2.g.visible = i >= 4 && t > T.tel - .3; if (BC2.g.visible) { const s = clamp((t - T.sen) / .9); BC2.ball.position.set(GX + 1.25 + s * 2.2, .26, -.5 + s * .6); BC2.ball.rotation.z = -s * 6;
      layChain(BC2, V(GX + .55, .55, -1.5), V(GX + 1.1, .36, -.55), .1, 1); if (s > 0) BC2.links.forEach((lk, k) => { const d = V(hash(k) - .5, hash(k + 1) * .8 + .2, hash(k + 2) - .3).multiplyScalar(3 * s); lk.position.add(d); lk.position.y -= 4 * s * s; lk.rotation.x += s * 8 * hash(k); }); }
    // sign-up phone + €50 burst
    const pa = i === 2 ? A(t, l.t0 - .1, .4) * (1 - clamp((t - T.c50 - .9) / .3)) : 0; bigPh.visible = pa > 0; dim.visible = pa > 0; dim.material.opacity = .55 * clamp(pa);
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .04, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .06, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.cod, T.acq, T.c50, true); bScr.tx.needsUpdate = true; }
    const b5 = i === 2 ? A(t, T.c50 - .1, .5) : 0; BIG50.visible = b5 > 0; if (BIG50.visible) { const fw = V(0, 0, -1).applyQuaternion(camM.quaternion); BIG50.position.copy(camM.position).addScaledVector(fw, lerp(1.8, 1.3, eo(clamp(b5)))); BIG50.scale.setScalar(.55 * back(clamp(b5), 1.8)); BIG50.quaternion.copy(camM.quaternion); BIG50.rotateX(Math.PI / 2); BIG50.rotateY(TAU * 2 * eo(A(t, T.c50 - .1, 1.0)) + Math.sin(t * 1.5) * .25); }
    // gold dust
    dust.visible = gold; if (gold) { for (let k = 0; k < ND; k++) { const y = ((hash(k) * 5 + t * (.1 + hash(k + 1) * .2)) % 5); dP.set([GX + (hash(k + 2) - .5) * 9 + Math.sin(t * .5 + k) * .2, y, (hash(k + 3) - .5) * 7], k * 3); } dG.attributes.position.needsUpdate = true; }
    if (i === 4 && t > T.mil - .1) coinRain(rain, t, T.mil - .4, A(t, T.mil, .3) * (1 - clamp((t - T.tel) / .5)), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    { const u = (t - CUT1) / .35; if (u > -.15 && u < 1) { X.fillStyle = `rgba(255,244,214,${u < 0 ? (1 + u / .15) : (1 - u)})`; X.fillRect(0, 0, W, H); } }
    if (i === 0) { if (t > T.ind) tag('INTERESSI', 820, 1180, A(t, T.ind + .3, .3), RED, 50); if (t > T.iph + .4) tag('36 RATE', 540, 1660, A(t, T.iph + .4, .3), RED, 74); }
    if (i === 1) { neon('PERSONE INTELLIGENTI', 540, 1500, 70, GOLD, A(t, T.int, .3)); if (t > T.bud - .1) tag('CONTO BUDDY', 540, 1660, A(t, T.bud - .1, .3), OUT, 70, GOLD); }
    if (i === 2) { if (t > T.c50 - .1 && t < T.c50 + 1.4) { rays(540, 960, A(t, T.c50 - .1, .4) * (1 - clamp((t - T.c50 - 1) / .4)), t); tag('+50 €', 540, 1500, A(t, T.c50, .3), GREEN, 120); confetti(t, T.c50, 40); } }
    if (i === 3) { codeCard(560, 345, .5, 1, t); const n = t < T.cen - .3 ? Math.min(20, Math.max(0, Math.floor((t - T.gir - .1) / .06) + 1)) : Math.min(100, 20 + Math.floor((t - T.cen + .3) / .012)); tag('AMICI: ' + Math.max(0, n), 540, 1560, A(t, T.gir, .3), OUT, 64, GOLD);
      if (t > T.c50b - .1) tag('+50 € CIASCUNO', 540, 1680, A(t, T.c50b - .1, .3), GREEN, 56); if (t > T.fin - .1) tag('FINO A 100 AMICI', 540, 1790, A(t, T.fin - .1, .3), OUT, 50, GOLD); }
    if (i === 4) { const v = t < T.mil ? 0 : 1000 * eo(clamp((t - T.mil) / .7)); tag('20 AMICI', 540, 470, A(t, T.ven - .1, .3), OUT, 60, GOLD); if (t > T.mil) tag((v >= 1000 ? '1.000' : Math.round(v / 10) * 10) + ' €', 540, 590, A(t, T.mil - .1, .3), GREEN, 100);
      if (t > T.sen - .1) stamp('SENZA RATE', 540, 1560, A(t, T.sen - .05, .25), '#22b462'); }
    if (i === 5) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.code - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  function rays(x, y, a, t) { if (a <= 0) return; X.save(); X.translate(x, y); X.rotate(t * .4); X.globalAlpha = clamp(a) * .55; for (let k = 0; k < 16; k++) { X.rotate(TAU / 16); const g = X.createLinearGradient(0, 0, 0, -1000); g.addColorStop(0, 'rgba(255,230,140,1)'); g.addColorStop(1, 'rgba(255,230,140,0)'); X.fillStyle = g; X.beginPath(); X.moveTo(-30, 0); X.lineTo(-90, -1000); X.lineTo(90, -1000); X.lineTo(30, 0); X.fill(); } X.restore(); }
  function stamp(s, x, y, a, col) { if (a <= 0) return; const k = lerp(2.2, 1, eo(clamp(a))); X.save(); X.translate(x, y); X.rotate(-.08); X.scale(k, k); X.globalAlpha = clamp(a * 2); X.font = "96px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle';
    const w = X.measureText(s).width + 80; X.fillStyle = 'rgba(255,255,255,.92)'; X.beginPath(); X.roundRect(-w / 2, -80, w, 160, 24); X.fill(); X.strokeStyle = col; X.lineWidth = 14; X.stroke(); X.fillStyle = col; X.fillText(s, 0, 8); X.restore(); }
  const EV = [{ t: 0, type: 'whoosh' }]; const at = (t, type) => EV.push({ t, type });
  at(T.per - .1, 'pop'); at(T.ind, 'whoosh'); at(T.iph + .45, 'thud'); at(CUT1 - .2, 'whoosh'); at(T.int, 'ding'); at(T.bud - .35, 'portal'); at(T.bud, 'cash');
  at(T.cod, 'click'); at(T.acq, 'pop'); at(T.c50 - .1, 'zap'); at(T.c50, 'cash'); at(L[3].t0 - .1, 'whoosh'); for (let k = 0; k < 20; k += 2) at(T.gir + .1 + k * .06, 'pop'); for (let k = 0; k < 20; k += 3) at(T.ogn + k * .07 + .7, 'coin'); at(T.cen - .3, 'portal');
  at(L[4].t0 - .2, 'whoosh'); at(T.mil, 'cash'); at(T.sen, 'snap'); at(wt(L[5], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  const fontP = new Promise(res => new FontLoader().load('/node_modules/three/examples/fonts/gentilis_bold.typeface.json', f => { font.f = f;
    const geo = new TextGeometry('1.499 €', { font: f, size: .34, depth: .09, curveSegments: 8, bevelEnabled: true, bevelThickness: .02, bevelSize: .012, bevelSegments: 3 }); geo.center();
    priceG.add(new THREE.Mesh(geo, [new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: .06, metalness: .2, roughness: .3 }), new THREE.MeshStandardMaterial({ color: '#c0c4cc', metalness: 1, roughness: .2 })])); res(); }, undefined, () => res()));
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => fontP).then(() => { drawCoin(); drawRib(); drawBall(); drawLock(0); render(0); window.READY = true; });
});
