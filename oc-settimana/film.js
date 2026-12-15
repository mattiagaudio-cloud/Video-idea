// "Manca una settimana a Natale e tu non hai ancora fatto i regali?" — three.js: a tear-off calendar flips 14 → 18 DIC and a 3D "-7" pops; the camera glides
// to a giant snow globe (glass, swirling snow, a tiny lit house and a bare tree inside: 0 REGALI). "Tranquillo": the globe warms up; sign-up on the phone
// (Buddy account, friend code, purchase ≥ 10 €); the €50 coin drops through the top of the globe and becomes a gift under the tiny tree.
// Six friends (glowing bubbles) orbit the globe and each throws a coin into it: a gift for each. "Sei amici: 350 €": the globe shakes, a snowstorm,
// seven gifts under the tree, stamp REGALI FATTI, the calendar still says -7. Code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const EMAT = [GOLD_M, eFaceM, eFaceM];
scene.children.filter(o => o.isMesh && o.geometry.type === 'PlaneGeometry' && o.geometry.parameters.width === 24).forEach(o => o.visible = false);
camM.far = 200; camM.updateProjectionMatrix(); scene.background = new THREE.Color('#0b0a1e'); scene.environmentIntensity = .5;
const ease = u => u * u * (3 - 2 * u);
const dotT = canvasTex(64, 64); { const g = dotT.g, gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.4, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }

// ---------- table, backdrop with bokeh fairy lights ----------
const woodT = canvasTex(512, 512); { const g = woodT.g; g.fillStyle = '#5a3420'; g.fillRect(0, 0, 512, 512); for (let k = 0; k < 90; k++) { g.strokeStyle = `rgba(${hash(k) > .5 ? '40,20,10' : '120,70,40'},.35)`; g.lineWidth = 1 + hash(k + 1) * 3; g.beginPath(); g.moveTo(0, hash(k + 2) * 512); g.bezierCurveTo(170, hash(k + 3) * 512, 340, hash(k + 4) * 512, 512, hash(k + 5) * 512); g.stroke(); } woodT.tx.wrapS = woodT.tx.wrapT = THREE.RepeatWrapping; woodT.tx.repeat.set(3, 3); }
mesh(new THREE.PlaneGeometry(14, 10), M('#ffffff', { map: woodT.tx, roughness: .35, metalness: .1 }), V(0, 0, -1), scene, false).rotation.x = -Math.PI / 2;
const BOK = []; for (let k = 0; k < 46; k++) { const c = ['#ffcf7a', '#ff6a8a', '#7ad0ff', '#ffe9b0', '#9dff9a'][k % 5]; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotT.tx, color: c, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending }));
  s.position.set((hash(k) - .5) * 14, .6 + hash(k + 1) * 5, -5 - hash(k + 2) * 3); s.scale.setScalar(.35 + hash(k + 3) * .6); scene.add(s); BOK.push(s); }
// garland across the back
{ const pts = []; for (let k = 0; k <= 40; k++) { const u = k / 40; pts.push(V(-6 + u * 12, 3.6 - Math.sin(Math.PI * u) * .9 + Math.sin(u * 30) * .02, -4.2)); } const cv = new THREE.CatmullRomCurve3(pts);
  mesh(new THREE.TubeGeometry(cv, 120, .08, 8, false), M('#1f5a3a', { roughness: .9 }), null, scene, false);
  for (let k = 0; k < 24; k++) { const p = cv.getPoint(k / 23); const c = ['#ff3b3b', '#ffd23a', '#4cc3ff', '#7dff8a'][k % 4]; mesh(new THREE.SphereGeometry(.06, 12, 10), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 2.5 }), p.add(V(0, -.08, .05)), scene, false); } }

// ---------- snow globe ----------
const GC = V(0, 1.6, 0), GR = 1.0, globe = new THREE.Group(); scene.add(globe);
const baseM = M('#6b3a22', { roughness: .35, metalness: .2 }), brass = M('#d8b45a', { metalness: 1, roughness: .25 });
mesh(new THREE.CylinderGeometry(1.0, 1.18, .55, 64), baseM, V(0, .3, 0), globe); mesh(new THREE.CylinderGeometry(1.02, 1.02, .07, 64), brass, V(0, .6, 0), globe); mesh(new THREE.CylinderGeometry(1.2, 1.2, .05, 64), brass, V(0, .04, 0), globe);
const plT = canvasTex(512, 128); function drawPlaque(s) { const g = plT.g, gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#f8e3a0'); gr.addColorStop(1, '#c8963a'); g.fillStyle = gr; g.fillRect(0, 0, 512, 128); g.strokeStyle = '#7a5214'; g.lineWidth = 8; g.strokeRect(8, 8, 496, 112);
  g.font = "56px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#5a3a0a'; g.fillText(s, 256, 68); plT.tx.needsUpdate = true; }
const plaque = mesh(new THREE.PlaneGeometry(.82, .2), new THREE.MeshStandardMaterial({ map: plT.tx, metalness: .5, roughness: .35 }), V(0, .32, 1.105), globe, false); plaque.rotation.x = -.18;
const inner = new THREE.Group(); inner.position.copy(GC); globe.add(inner);   // everything inside the glass, relative to the globe centre
mesh(new THREE.SphereGeometry(.62, 40, 16, 0, TAU, 0, Math.PI / 2), M('#dfe7f5', { roughness: .95 }), V(0, -.75, 0), inner).scale.set(1, .16, 1);
const snowFloorY = -GR * .96 * Math.cos(Math.PI * .38) + .0;
mesh(new THREE.CircleGeometry(GR * .96 * Math.sin(Math.PI * .38) + .01, 48), M('#dfe7f5', { roughness: .95 }), V(0, -.75, 0), inner).rotation.x = -Math.PI / 2;
// tiny house
{ const h = new THREE.Group(); h.position.set(-.34, -.75, -.28); h.rotation.y = .4; inner.add(h); mesh(new THREE.BoxGeometry(.36, .3, .32), M('#c8503c', { roughness: .8 }), V(0, .15, 0), h);
  const r = mesh(new THREE.ConeGeometry(.32, .2, 4), M('#f4f8ff', { roughness: .8 }), V(0, .4, 0), h); r.rotation.y = Math.PI / 4; r.scale.set(1, 1, .95);
  [[-.08, .16], [.08, .16]].forEach(([x, y]) => mesh(new THREE.PlaneGeometry(.07, .08), new THREE.MeshStandardMaterial({ color: '#111', emissive: '#ffc76a', emissiveIntensity: 2.2 }), V(x, y, .161), h, false));
  mesh(new THREE.PlaneGeometry(.07, .12), M('#5a2e22'), V(0, .06, .161), h, false).position.x = -.0; mesh(new THREE.BoxGeometry(.05, .12, .05), M('#8a5a4a'), V(.09, .42, -.05), h); }
// tiny tree
const tree = new THREE.Group(); tree.position.set(.22, -.75, -.12); inner.add(tree); const tM = M('#2f8a52', { roughness: .8, flatShading: true });
mesh(new THREE.CylinderGeometry(.03, .035, .08, 8), M('#6b3f24'), V(0, .04, 0), tree); [[.22, .24, .2], [.17, .22, .36], [.11, .18, .5]].forEach(([r, h, y]) => mesh(new THREE.ConeGeometry(r, h, 9), tM, V(0, y, 0), tree));
const tStar = mesh(new THREE.OctahedronGeometry(.035), new THREE.MeshStandardMaterial({ color: '#ffd23a', emissive: '#ffb000', emissiveIntensity: 3 }), V(0, .62, 0), tree, false);
const tBul = []; for (let k = 0; k < 16; k++) { const u = k / 16, y = .14 + u * .42, r = .2 * (1 - u * .8) + .01, a = u * TAU * 3; const c = ['#ff3b3b', '#ffd23a', '#4cc3ff', '#7dff8a'][k % 4]; const m = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 2 }); mesh(new THREE.SphereGeometry(.013, 8, 6), m, V(Math.cos(a) * r, y, Math.sin(a) * r), tree, false); tBul.push(m); }
// tiny snowman
{ const s = new THREE.Group(); s.position.set(.36, -.75, .3); inner.add(s); const wm = M('#ffffff', { roughness: .7 }); mesh(new THREE.SphereGeometry(.08, 20, 14), wm, V(0, .07, 0), s); mesh(new THREE.SphereGeometry(.06, 20, 14), wm, V(0, .18, 0), s);
  mesh(new THREE.ConeGeometry(.012, .06, 8), M('#ff7a1a'), V(0, .18, .07), s).rotation.x = Math.PI / 2; mesh(new THREE.CylinderGeometry(.05, .05, .06, 16), M('#1a1a22'), V(0, .26, 0), s); mesh(new THREE.TorusGeometry(.055, .015, 8, 16), M('#d32f2f'), V(0, .13, 0), s).rotation.x = Math.PI / 2; }
// gifts inside (appear one by one)
function gift(c, rib, s) { const g = new THREE.Group(); const bm = M(c, { roughness: .45 }), rm = M(rib, { roughness: .3, metalness: .4 });
  mesh(new RoundedBoxGeometry(.1 * s, .08 * s, .1 * s, 2, .008), bm, V(0, .04 * s, 0), g); mesh(new THREE.BoxGeometry(.02 * s, .082 * s, .102 * s), rm, V(0, .04 * s, 0), g); mesh(new THREE.BoxGeometry(.102 * s, .082 * s, .02 * s), rm, V(0, .04 * s, 0), g);
  mesh(new THREE.TorusGeometry(.018 * s, .007 * s, 6, 12), rm, V(0, .09 * s, 0), g).rotation.y = Math.PI / 2; g.visible = false; inner.add(g); return g; }
const GCOL = [['#ff5d8f', '#ffd23a'], ['#4cc3ff', '#fff'], ['#ffc23a', '#e8384f'], ['#9b7cf0', '#7dff8a'], ['#7dff8a', '#ff5d8f'], ['#e8384f', '#fff'], ['#2f9fd8', '#ffd23a']];
const GP = [[.05, .06], [.36, .04], [.18, .14], [-.02, .22], [.3, -.32], [.1, -.36], [-.12, .08]];
const GIFTS = GCOL.map(([a, b], k) => { const g = gift(a, b, 1.3 - (k % 3) * .15); g.position.set(GP[k][0], -.75, GP[k][1]); g.rotation.y = k * .7; return g; });
// inner snow
const NSI = 700, siP = new Float32Array(NSI * 3), siG = new THREE.BufferGeometry(); siG.setAttribute('position', new THREE.BufferAttribute(siP, 3));
const sIn = new THREE.Points(siG, new THREE.PointsMaterial({ map: dotT.tx, color: '#ffffff', size: .035, transparent: true, depthWrite: false })); sIn.frustumCulled = false; inner.add(sIn);
// glass
const glassM = new THREE.MeshPhysicalMaterial({ color: '#dfefff', transparent: true, opacity: .07, roughness: .02, metalness: 0, clearcoat: 1, clearcoatRoughness: 0, envMapIntensity: 1.6, depthWrite: false, side: THREE.FrontSide });
const glass = mesh(new THREE.SphereGeometry(GR, 64, 48), glassM, GC.clone(), globe, false); glass.renderOrder = 5;
const rim = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotT.tx, color: '#ffe9b8', transparent: true, opacity: .0, depthWrite: false, blending: THREE.AdditiveBlending })); rim.position.copy(GC); rim.scale.setScalar(3.2); globe.add(rim);
const hiL = mesh(new THREE.SphereGeometry(.09, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .55 }), V(-.45, 2.15, .82), globe, false); hiL.scale.set(1.6, 2.6, .4); hiL.rotation.z = .5;
const innerL = new THREE.PointLight('#ffcf8a', 1.5, 2.5, 1.5); innerL.position.set(0, 1.4, .2); globe.add(innerL);

// ---------- tear-off calendar ----------
const CAL = new THREE.Group(); CAL.position.set(-1.75, 0, .55); CAL.rotation.y = .45; scene.add(CAL);
mesh(new RoundedBoxGeometry(.78, .95, .12, 3, .03), M('#f4efe6', { roughness: .8 }), V(0, .48, 0), CAL); mesh(new THREE.BoxGeometry(.8, .16, .14), M('#c8303c', { roughness: .6 }), V(0, .98, 0), CAL);
[-.22, .22].forEach(x => mesh(new THREE.TorusGeometry(.04, .012, 8, 16), brass, V(x, 1.06, 0), CAL, false));
function pageTex(n) { const t = canvasTex(256, 280), g = t.g; g.fillStyle = '#fffdf7'; g.fillRect(0, 0, 256, 280); g.fillStyle = '#d32f2f'; g.fillRect(0, 0, 256, 60); g.font = "44px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('DICEMBRE', 128, 32);
  g.fillStyle = '#1a1a22'; g.font = "170px 'Lilita One'"; g.fillText(String(n), 128, 168); g.font = "28px 'Lilita One'"; g.fillStyle = '#8a8a99'; g.fillText(['LUNEDÌ', 'MARTEDÌ', 'MERCOLEDÌ', 'GIOVEDÌ', 'VENERDÌ', 'SABATO', 'DOMENICA'][n % 7], 128, 258); return t; }
const PAGES = []; const pageMesh = n => { const p = new THREE.Group(); CAL.add(p); p.position.set(0, .9, .062); const t = pageTex(n); const m = mesh(new THREE.PlaneGeometry(.7, .77), new THREE.MeshStandardMaterial({ map: t.tx, color: '#dcd8d0', roughness: .9, side: THREE.DoubleSide }), V(0, -.385, 0), p, false); return { p, t, n }; };
const font = { f: null }; const m7 = new THREE.Group(); m7.position.set(-1.4, 1.58, .85); scene.add(m7); m7.visible = false;
// friends (glowing bubbles with initials)
const FR = ['A', 'L', 'G', 'M', 'S', 'F'].map((c, k) => { const t = canvasTex(128, 128); const draw = () => { const g = t.g; g.fillStyle = ['#ff5d8f', '#4cc3ff', '#7dff8a', '#ffd23a', '#9b7cf0', '#ff8a3a'][k]; g.beginPath(); g.arc(64, 64, 62, 0, TAU); g.fill(); g.font = "80px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(c, 64, 70); t.tx.needsUpdate = true; };
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t.tx, transparent: true })); s.visible = false; scene.add(s); const coin = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .014, 24), EMAT); coin.visible = false; scene.add(coin); return { s, coin, t, c, k, draw }; });
const COIN50 = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .03, 48), EMAT); COIN50.visible = false; scene.add(COIN50);
// lights
const key = new THREE.SpotLight('#fff0d8', 24, 12, .5, .5, 1.5); key.position.set(1.8, 4.5, 3); key.target.position.copy(GC); scene.add(key, key.target); key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
const rimB = new THREE.PointLight('#7aa0ff', 10, 7, 1.5); rimB.position.set(-2, 2.6, -1.6); scene.add(rimB); const rimW = new THREE.PointLight('#ffb060', 0, 7, 1.5); rimW.position.set(2, 2.2, -1.2); scene.add(rimW);
scene.add(new THREE.HemisphereLight('#8a9adf', '#3a2018', .45));
const rain = rainMesh(camM);

const SHOT = { cal: [V(-1.15, 1.05, 2.1), V(-1.75, .55, .55), 40], sev: [V(-.75, 1.45, 3.5), V(-1.35, 1.15, .6), 48], glo: [V(.25, 1.75, 3.6), V(0, 1.35, 0), 44], in: [V(.25, 1.3, 2.0), V(.1, 1.0, 0), 40],
  wide: [V(0, 2.6, 5.6), V(0, 1.4, 0), 50], storm: [V(.3, 1.5, 3.1), V(0, 1.2, 0), 44], end: [V(-.4, 1.8, 4.6), V(-.4, 1.2, 0), 50] };
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { man: wt(L[0], /manca/i), set: wt(L[0], /settimana/i), nat: wt(L[0], /natale/i), tu: wt(L[0], /^tu/i), reg: wt(L[0], /regali/i), tra: wt(L[1], /tranquillo/i), apr: wt(L[1], /apri/i), bud: wt(L[1], /buddy/i), ins: wt(L[1], /inserisci/i), cod: wt(L[1], /codice/i),
    acq: wt(L[2], /acquisto/i), arr: wt(L[2], /arrivano/i), c50: wt(L[2], /cinquanta/i), poi: wt(L[3], /poi/i), ami: wt(L[3], /amici/i), c50b: wt(L[3], /cinquanta/i), ogn: wt(L[3], /ognuno/i),
    sei: wt(L[4], /sei/i), c350: wt(L[4], /trecentocinquanta/i), regf: wt(L[4], /regali/i), fat: wt(L[4], /fatti/i), sette: wt(L[4], /sette/i), code: wt(L[5], /codice/i) };
  const SEQ = [[0, 0, 'cal'], [T.set + .1, .6, 'sev'], [T.tu - .3, .9, 'glo'], [T.reg - .1, .6, 'in'], [L[1].t0 - .1, .7, 'glo'], [L[3].t0 - .1, 1.0, 'wide'], [L[4].t0 - .1, .6, 'storm'], [T.sette - .3, .8, 'end']];
  function cam(t) { let p = SHOT.cal[0].clone(), q = SHOT.cal[1].clone(), f = SHOT.cal[2]; for (const [t0, d, n] of SEQ) { if (t < t0) break; const u = d ? ease(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); }
    if (t > L[3].t0 && t < L[4].t0) { const a = (t - L[3].t0) * .25; p.x += Math.sin(a) * 1.5; p.z -= (1 - Math.cos(a)) * 1.2; } setCam(camM, [p, q, f], 1, t); }
  // calendar pages: 14 → 18, a flip every 0.25 s before "settimana"
  const NUMS = [18, 17, 16, 15, 14]; NUMS.forEach(n => PAGES.push(pageMesh(n))); PAGES.forEach((P, k) => P.p.position.z = .062 + k * .002);
  const flipT = k => T.man - .15 + k * Math.max(.12, (T.set - T.man + .1) / 4);
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); setViews([{ cam: camM, ...FULL }]);
    PAGES.forEach((P, k) => { if (P.n === 18) return; const t0 = flipT(4 - k), u = clamp((t - t0) / .35); P.p.rotation.x = -u * 2.6; P.p.position.y = .9 + u * .02; P.p.visible = u < 1; P.p.children[0].material.opacity = 1; });
    m7.visible = font.f && t > T.set - .05; if (m7.visible) { const a = back(clamp((t - T.set + .05) / .4), 2.3); m7.scale.setScalar(a * (i >= 4 && t > T.sette ? 1 + .08 * Math.sin((t - T.sette) * 12) * Math.exp(-(t - T.sette) * 3) : 1)); m7.rotation.y = .3 + Math.sin(t * 1.3) * .15; m7.position.y = 1.58 + Math.sin(t * 1.7) * .04; }
    BOK.forEach((b, k) => b.material.opacity = .35 + .25 * Math.sin(t * (.8 + hash(k) * 1.5) + k));
    // globe mood + shake
    const warm = ease(clamp((t - T.tra) / .8)); rimW.intensity = 12 * warm; rim.material.opacity = .04 + .1 * warm + (i === 4 ? .06 : 0); innerL.intensity = 1.5 + warm * 1.5 + (i >= 4 ? 1.5 : 0);
    const shake = i === 4 && t < T.regf + .4 ? Math.max(0, Math.sin(clamp((t - L[4].t0 + .1) / (T.regf + .5 - L[4].t0)) * Math.PI)) : 0;
    globe.rotation.z = Math.sin(t * 22) * .05 * shake; globe.position.x = Math.sin(t * 17) * .04 * shake;
    tBul.forEach((m, k) => m.emissiveIntensity = 1.5 + Math.sin(t * 4 + k) * .8 + (i >= 4 ? 1 : 0)); tStar.rotation.y = t * 2;
    // inner snow: settles slowly, storms when shaken
    const storm = shake * 3 + (i === 4 ? .6 : 0);
    for (let k = 0; k < NSI; k++) { const a0 = hash(k) * TAU + t * (.15 + storm * .9) * (hash(k + 1) > .5 ? 1 : -1), r = Math.sqrt(hash(k + 2)) * .82, yy = ((hash(k + 3) * 1.5 - t * (.05 + hash(k + 4) * .05) + storm * Math.sin(t * 3 + k) * .3) % 1.5 + 1.5) % 1.5 - .7;
      const lim = Math.sqrt(Math.max(0, .85 * .85 - yy * yy)), rr = Math.min(r, lim); siP.set([Math.cos(a0) * rr, yy, Math.sin(a0) * rr], k * 3); } siG.attributes.position.needsUpdate = true;
    // gifts appear: #0 with the €50 coin, #1-6 with the friends
    const gT = [T.c50 + .7, ...FR.map((F, k) => T.ogn + .2 + k * .32 + .75)];
    GIFTS.forEach((g, k) => { const a = clamp((t - gT[k]) / .35); g.visible = t > gT[k]; if (g.visible) { g.scale.setScalar(back(a, 2.4)); g.position.y = -.75 + (1 - a) * .25; } });
    // the €50 coin drops through the top of the globe
    const cu = clamp((t - T.c50 - .05) / .7); COIN50.visible = i === 2 && t > T.c50 - .05 && cu < 1; if (COIN50.visible) { COIN50.position.set(0, lerp(3.4, 1.0, cu * cu), 0); COIN50.rotation.set(Math.PI / 2 * (1 - cu), t * 8, 0); COIN50.scale.setScalar(1 - cu * .5); }
    // friends orbit and throw coins
    FR.forEach((F, k) => { const t0 = T.ami - .3 + k * .12, a = i === 3 ? back(clamp((t - t0) / .35), 2) : 0, ang = k / 6 * TAU + t * .35, pos = V(Math.cos(ang) * 2.2, 2.3 + Math.sin(t * 2 + k) * .08, Math.sin(ang) * 2.2);
      F.s.visible = a > 0; F.s.position.copy(pos); F.s.scale.setScalar(.42 * a);
      const tc = T.ogn + .2 + k * .32, u = clamp((t - tc) / .75); F.coin.visible = i === 3 && t > tc && u < 1; if (F.coin.visible) { const p = pos.clone().lerp(V(0, 1.1, 0), ease(u)); p.y += Math.sin(Math.PI * u) * .9; F.coin.position.copy(p); F.coin.rotation.set(t * 6, t * 4, 0); } });
    // big phone (lines 1–2)
    const pa = (i === 1 ? A(t, T.apr - .2, .4) : 0) || (i === 2 ? 1 - clamp((t - T.c50 + .25) / .3) : 0); bigPh.visible = pa > 0; dim.visible = pa > 0; dim.material.opacity = .55 * clamp(pa);
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .04, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .06, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.cod, T.acq, T.arr, true); bScr.tx.needsUpdate = true; }
    bCoin.visible = false;
    if (i === 4 && t > T.c350 - .1) coinRain(rain, t, T.c350 - .4, A(t, T.c350, .3) * (1 - clamp((t - T.regf - .6) / .5)), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) { tag('18 DICEMBRE', 540, 1640, A(t, T.set - .05, .3), OUT, 60, GOLD); if (t > T.reg - .1) { const a = A(t, T.reg - .1, .3), s2 = back(clamp(a), 2.2); X.save(); X.translate(540, 1480); X.rotate(-.05); X.scale(s2, s2); X.font = "120px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 18; X.strokeStyle = OUT; X.strokeText('0 REGALI', 0, 0); X.fillStyle = RED; X.fillText('0 REGALI', 0, 0); X.restore(); } }
    if (i === 1 && t < T.apr - .1) neon('TRANQUILLO', 540, 1500, 110, GOLD, A(t, T.tra, .3));
    if (i === 2) { if (t > T.c50 - .1) { tag('+50 €', 540, 1500, A(t, T.c50, .3), GREEN, 120); confetti(t, T.c50, 40); tag('= 1 REGALO', 540, 1650, A(t, T.c50 + .7, .3), OUT, 58, GOLD); } }
    if (i === 3) { codeCard(560, 345, .5, 1, t); const n = FR.filter((F, k) => t > T.ogn + .2 + k * .32 + .75).length; if (t > T.c50b - .1) tag('+50 € PER OGNI AMICO', 540, 1580, A(t, T.c50b - .1, .3), GREEN, 56); tag('REGALI: ' + (1 + n), 540, 1700, A(t, T.ogn, .3), OUT, 60, GOLD); }
    if (i === 4) { const v = t < T.c350 ? 0 : 350 * eo(clamp((t - T.c350) / .6)); tag('6 AMICI', 540, 470, A(t, T.sei - .1, .3), OUT, 60, GOLD); if (t > T.c350 - .1) tag(Math.round(v / 10) * 10 + ' €', 540, 600, A(t, T.c350 - .1, .3), GREEN, 104);
      if (t > T.fat - .3) stamp('REGALI FATTI', 540, 1500, A(t, T.fat - .2, .25), '#22b462'); if (t > T.sette - .2) tag('E MANCANO ANCORA 7 GIORNI', 540, 1680, A(t, T.sette - .2, .3), OUT, 50, GOLD); }
    if (i === 5) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.code - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  function stamp(s, x, y, a, col) { if (a <= 0) return; const k = lerp(2.2, 1, eo(clamp(a))); X.save(); X.translate(x, y); X.rotate(-.08); X.scale(k, k); X.globalAlpha = clamp(a * 2); X.font = "90px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle';
    const w = X.measureText(s).width + 80; X.fillStyle = 'rgba(255,255,255,.92)'; X.beginPath(); X.roundRect(-w / 2, -76, w, 152, 24); X.fill(); X.strokeStyle = col; X.lineWidth = 14; X.stroke(); X.fillStyle = col; X.fillText(s, 0, 8); X.restore(); }
  const EV = [{ t: 0, type: 'whoosh' }]; const at = (t, type) => EV.push({ t, type });
  for (let k = 0; k < 4; k++) at(flipT(k), 'click'); at(T.set - .05, 'pop'); at(T.tu - .3, 'whoosh'); at(T.reg - .1, 'thud'); at(T.tra, 'ding'); at(T.apr - .2, 'whoosh'); at(T.cod, 'click'); at(T.acq, 'pop'); at(T.c50, 'cash'); at(T.c50 + .7, 'pop');
  at(L[3].t0 - .1, 'whoosh'); FR.forEach((F, k) => { at(T.ami - .3 + k * .12, 'pop'); at(T.ogn + .2 + k * .32 + .75, 'ding'); }); at(T.c350, 'cash'); at(T.fat - .2, 'snap'); at(T.sette, 'boing'); at(wt(L[5], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  const fontP = new Promise(res => new FontLoader().load('/node_modules/three/examples/fonts/helvetiker_bold.typeface.json', f => { font.f = f;
    const geo = new TextGeometry('-7', { font: f, size: .32, depth: .1, curveSegments: 8, bevelEnabled: true, bevelThickness: .03, bevelSize: .015, bevelSegments: 3 }); geo.center();
    m7.add(new THREE.Mesh(geo, [new THREE.MeshStandardMaterial({ color: '#ff3b3b', emissive: '#ff2020', emissiveIntensity: .9, roughness: .3 }), new THREE.MeshStandardMaterial({ color: '#ffd23a', metalness: .9, roughness: .25 })])); res(); }, undefined, () => res()));
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => fontP).then(() => {
    drawCoin(); drawPlaque('-7 A NATALE'); FR.forEach(F => F.draw()); PAGES.forEach(P => { const t = pageTex(P.n); P.p.children[0].material.map = t.tx; P.p.children[0].material.needsUpdate = true; }); FR.forEach(F => F.t.tx.needsUpdate = true); render(0); window.READY = true; });
});
