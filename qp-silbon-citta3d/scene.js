// "Nella mia città vive una creatura chiamata El Silbón" — 3D (three.js) night town in the Llanos + 2D overlays (captions, rule cards, money).
// The bank is never named. Everything is built from primitives here.
import * as THREE from 'three';
import { X, SC, clamp, lerp, eo, hash, TAU, sp, tx, box, glow, grp, popIn, grainFx, odo, count, burst, pill, dmEnd, eio } from './motion.js';

const PINK = '#ff5c8a', GOLD = '#ffc94d', CORAL = '#ff8a5c';
const KEY = /^(città|creatura|Silbón|altissimo|sacco|fischia|regole|tre|Uno|vicino|sicuro|Due|lontano|dietro|te|Tre|bussa|porta|apri|cinquanta|banca|codice|amico|acquisto|dieci|carta|guadagnare|altri|cento|amici|cinquemila|Stanotte|fischio|casa|Scrivimi)$/i;
const clean = s => s.replace(/[.,:;!?…]+$/, '');
const W = 1080, H = 1920;

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, DUR = TL.dur;
  const W_ = (i, re, k = 0) => { const m = L[i].words.filter(w => re.test(w.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
  const S = { silb: W_(0, /Silbón/), alt: W_(1, /altissimo/), sacco: W_(1, /sacco/), fis: W_(1, /fischia/), reg: W_(2, /regole/), uno: W_(2, /Uno/), vic: W_(2, /vicino/), due: W_(2, /Due/), lont: W_(2, /lontano/),
    gia: W_(2, /^è$/, 1), te: W_(2, /te\./), tre: W_(3, /Tre/), bussa: W_(3, /bussa/), apri: W_(3, /apri/), sac3: W_(3, /sacco/), c50: W_(3, /cinquanta/),
    banca: W_(4, /banca/), cod: W_(4, /codice/), acq: W_(4, /acquisto/), carta: W_(4, /carta/), guad: W_(4, /guadagnare/), g50: W_(4, /cinquanta/),
    ogni: W_(5, /ogni/), altri: W_(5, /altri/), cento: W_(5, /cento/), cinq: W_(5, /cinquemila/), stan: W_(6, /Stanotte/), fis6: W_(6, /fischio/), sotto: W_(6, /sotto/), vuoi: W_(7, /Vuoi/) };
  const CUT = [0, L[1].t0 - .1, L[2].t0 - .1, S.due - .05, S.tre - .1, L[4].t0 - .1, L[5].t0 - .1, L[6].t0 - .1], END = S.vuoi - .1;

  // ———————————————————— three.js world ————————————————————
  const gcv = document.getElementById('g'); gcv.width = innerWidth || W; gcv.height = innerHeight || H;
  const R = new THREE.WebGLRenderer({ canvas: gcv, antialias: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(gcv.width, gcv.height, false);
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.7; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(50, gcv.width / gcv.height, .1, 600);
  const FOGC = new THREE.Color('#2a2560'); scene.fog = new THREE.FogExp2(FOGC, .011);
  { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#05071a'); gr.addColorStop(.55, '#141d52'); gr.addColorStop(.75, '#2a3a86'); gr.addColorStop(1, '#0d1336');
    g.fillStyle = gr; g.fillRect(0, 0, 4, 256); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; scene.background = tex; }
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .85, metalness: 0, flatShading: true, ...o });
  const mesh = (g, m, p = [0, 0, 0], parent = scene) => { const o = new THREE.Mesh(g, m); o.position.set(...p); o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
  let seed = 1; const rnd = () => hash(seed++ * 1.37);

  // lights
  scene.add(new THREE.HemisphereLight('#8f9cff', '#3a2440', 1.1));
  const moon = new THREE.DirectionalLight('#b8c4ff', 2.2); moon.position.set(-40, 60, -60); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048);
  Object.assign(moon.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 10, far: 200 }); scene.add(moon); scene.add(moon.target);
  { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 20, 128, 128, 128); gr.addColorStop(0, 'rgba(230,235,255,1)'); gr.addColorStop(.28, 'rgba(210,220,255,.9)'); gr.addColorStop(.32, 'rgba(160,180,255,.35)'); gr.addColorStop(1, 'rgba(120,140,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256); const sm = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), fog: false, depthWrite: false }); const s = new THREE.Sprite(sm); s.scale.set(70, 70, 1); s.position.set(-60, 95, -260); scene.add(s); }
  { const g = new THREE.BufferGeometry(), n = 500, p = new Float32Array(n * 3); for (let k = 0; k < n; k++) { const a = hash(k) * TAU, e = .15 + hash(k * 3) * 1.2, r = 380; p[k * 3] = Math.cos(a) * Math.cos(e) * r; p[k * 3 + 1] = Math.sin(e) * r; p[k * 3 + 2] = Math.sin(a) * Math.cos(e) * r - 100; }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: '#ffffff', size: 1.6, sizeAttenuation: false, fog: false }))); }

  // ground: street, sidewalks, plaza
  mesh(new THREE.PlaneGeometry(400, 400), M('#1a1820'), [0, -.01, -60]).rotation.x = -Math.PI / 2;
  mesh(new THREE.PlaneGeometry(14, 200), M('#2a2830', { roughness: .45 }), [0, 0, -40]).rotation.x = -Math.PI / 2;
  for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(3, .25, 200), M('#5a5450'), [sx * 8.5, .12, -40]);
  { const dash = M('#d8d0b8', { roughness: .6 }); for (let z = 40; z > -130; z -= 6) mesh(new THREE.PlaneGeometry(.25, 2.4), dash, [0, .02, z]).rotation.x = -Math.PI / 2; }
  // houses (colonial colours, terracotta roofs, lit windows)
  const HC = ['#e8c35a', '#58b7b0', '#e48aa0', '#efe6d6', '#8fb3e8', '#e8935a', '#b8d67a'], roofM = M('#9a4a2e'), winOn = new THREE.MeshBasicMaterial({ color: '#ffcf7a' }), winOff = M('#1d2236'), doorM = M('#5a3622');
  const lampsWin = [];
  function house(x, z, w, h, d, col, side, doorAt = null) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    mesh(new THREE.BoxGeometry(d, h, w), M(col), [0, h / 2, 0], g);
    const roof = mesh(new THREE.ConeGeometry(Math.hypot(w, d) * .62, 2.2, 4), roofM, [0, h + 1.1, 0], g); roof.rotation.y = Math.PI / 4; roof.scale.set(d / Math.hypot(w, d) * 1.4, 1, w / Math.hypot(w, d) * 1.4);
    mesh(new THREE.BoxGeometry(d + .6, .3, w + .6), M('#d9cdb8'), [0, h, 0], g);
    const fx = -side * (d / 2 + .02);
    for (let fl = 0; fl < Math.floor(h / 3.2); fl++) for (let k = 0; k < Math.floor(w / 3); k++) { const zz = -w / 2 + 1.5 + k * 3 + (w % 3) / 2, yy = 1.9 + fl * 3.1; if (fl === 0 && doorAt !== null && Math.abs(zz - doorAt) < 1.6) continue;
      const on = hash(x * 3.1 + z * 7.7 + k * 13 + fl * 5) > .45, m = mesh(new THREE.PlaneGeometry(1.1, 1.5), on ? winOn.clone() : winOff, [fx, yy, zz], g); m.rotation.y = -side * Math.PI / 2; m.castShadow = false; if (on) lampsWin.push(m.material);
      const fr = mesh(new THREE.BoxGeometry(.12, 1.8, 1.4), M('#3a2a22'), [fx - side * -.02, yy, zz], g); fr.castShadow = false; fr.scale.set(1, 1, 1); fr.position.x = fx + side * .05; }
    if (doorAt !== null) { const dr = mesh(new THREE.BoxGeometry(.15, 3, 1.6), doorM, [fx, 1.5, doorAt], g); }
    return g; }
  const HOUSES = [];
  for (const side of [-1, 1]) { let z = 30; let i = 0; while (z > -62) { const w = 8 + hash(z + side * 9) * 5, h = 5 + Math.floor(hash(z * 3 + side) * 2) * 3.2, d = 9; if (!(side === -1 && i === 3)) HOUSES.push(house(side * (10 + d / 2), z - w / 2, w, h, d, HC[(i * 3 + (side > 0 ? 2 : 0)) % HC.length], side, (i % 2 ? 0 : null))); z -= w + .4; i++; } }
  // the house with the door (rule 3): walls around a door opening, a hinged door, a little warm room inside
  const DZ = -16.5, DX = -10;   // door centre on the left facade
  { const col = M('#58b7b0'), g = new THREE.Group(); scene.add(g);
    mesh(new THREE.BoxGeometry(.4, 8, 3.4), col, [DX, 4, DZ - 2.7], g); mesh(new THREE.BoxGeometry(.4, 8, 3.4), col, [DX, 4, DZ + 2.7], g); mesh(new THREE.BoxGeometry(.4, 4.6, 2), col, [DX, 5.7, DZ], g);
    mesh(new THREE.BoxGeometry(9, 8, .4), col, [DX - 4.5, 4, DZ - 4.4], g); mesh(new THREE.BoxGeometry(9, 8, .4), col, [DX - 4.5, 4, DZ + 4.4], g); mesh(new THREE.BoxGeometry(.4, 8, 9.2), M('#3d7f7a'), [DX - 9, 4, DZ], g);
    mesh(new THREE.BoxGeometry(9.2, .3, 9.2), M('#d9cdb8'), [DX - 4.5, 8, DZ], g); const rf = mesh(new THREE.ConeGeometry(7.4, 2.4, 4), roofM, [DX - 4.5, 9.2, DZ], g); rf.rotation.y = Math.PI / 4;
    mesh(new THREE.PlaneGeometry(9, 9), M('#6b4a32'), [DX - 4.5, .02, DZ], g).rotation.x = -Math.PI / 2;
    const iw = M('#efe0c0'); mesh(new THREE.PlaneGeometry(9, 8), iw, [DX - 8.7, 4, DZ], g).rotation.y = Math.PI / 2;
    const room = new THREE.PointLight('#ffb35a', 6, 14, 1.6); room.position.set(DX - 6, 5, DZ); g.add(room); }
  const doorPivot = new THREE.Group(); doorPivot.position.set(DX, 0, DZ - 1); scene.add(doorPivot); mesh(new THREE.BoxGeometry(.18, 3.4, 2), doorM, [0, 1.7, 1], doorPivot);
  mesh(new THREE.SphereGeometry(.09, 8, 6), M('#d8b060', { metalness: .8, roughness: .3 }), [.14, 1.6, 1.75], doorPivot);
  // streetlamps
  const lamps = []; const poleM = M('#202028', { metalness: .5, roughness: .5 }), bulbM = new THREE.MeshBasicMaterial({ color: '#ffd28a' });
  for (let k = 0; k < 9; k++) { const side = k % 2 ? 1 : -1, z = 26 - k * 11; const p = new THREE.Group(); p.position.set(side * 7.4, 0, z); scene.add(p);
    mesh(new THREE.CylinderGeometry(.12, .16, 6.4, 8), poleM, [0, 3.2, 0], p); mesh(new THREE.BoxGeometry(1.3, .12, .12), poleM, [-side * .6, 6.3, 0], p);
    const b = mesh(new THREE.SphereGeometry(.28, 12, 8), bulbM, [-side * 1.2, 6.1, 0], p); b.castShadow = false;
    if (k < 7) { const l = new THREE.PointLight('#ffb866', 22, 16, 1.7); l.position.set(-side * 1.2, 5.8, 0); p.add(l); lamps.push(l); } }
  // palms + far hills
  const trunkM = M('#4a3a30'), frondM = M('#1d3a2c', { side: THREE.DoubleSide });
  function palm(x, z, h, s = 1) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g); const tr = mesh(new THREE.CylinderGeometry(.18, .3, h, 7), trunkM, [0, h / 2, 0], g); tr.rotation.z = (hash(x + z) - .5) * .15;
    for (let k = 0; k < 22; k++) { const a = hash(k * 7 + x) * TAU, e = (hash(k * 3 + z) - .35) * 1.6, f = new THREE.Mesh(new THREE.ConeGeometry(.35, 2.6, 3), frondM); f.position.set(0, h, 0); f.rotation.set(Math.PI / 2 - e, a, 0, 'YXZ'); f.translateY(1.3); f.scale.set(1, 1, .25); g.add(f); } return g; }
  for (let k = 0; k < 14; k++) palm((k % 2 ? 1 : -1) * (26 + hash(k) * 30), 20 - k * 13, 9 + hash(k * 5) * 5);
  for (let k = 0; k < 10; k++) { const h = new THREE.Mesh(new THREE.IcosahedronGeometry(30 + hash(k) * 25, 0), M('#0f1430')); h.position.set(-160 + k * 36, -8, -200 - hash(k * 2) * 40); h.scale.y = .5; scene.add(h); }
  // plaza with 100 people (rule of the friends), at the end of the street
  const PZ = -92; mesh(new THREE.CircleGeometry(26, 32), M('#3a3438'), [0, .03, PZ]).rotation.x = -Math.PI / 2;
  const pDark = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.32, .9, 3, 8), M('#2a2a36'), 100), pLit = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.32, .9, 3, 8), new THREE.MeshBasicMaterial({ color: '#ffc94d' }), 100);
  const hDark = new THREE.InstancedMesh(new THREE.SphereGeometry(.3, 10, 8), M('#2a2a36'), 100), hLit = new THREE.InstancedMesh(new THREE.SphereGeometry(.3, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffe08a' }), 100);
  [pDark, pLit, hDark, hLit].forEach(m => { m.castShadow = true; scene.add(m); });
  const plazaLight = new THREE.PointLight('#ffc94d', 0, 40, 1.4); plazaLight.position.set(0, 8, PZ); scene.add(plazaLight);
  const order = [...Array(100).keys()].sort((a, b) => Math.hypot(a % 10 - 4.5, Math.floor(a / 10) - 4.5) - Math.hypot(b % 10 - 4.5, Math.floor(b / 10) - 4.5)); const GT = new Array(100);
  GT[order[0]] = S.ogni + .2; GT[order[1]] = S.altri; order.slice(2).forEach((k, j) => GT[k] = S.cento - .05 + j / 98 * 1.0);
  const dm = new THREE.Object3D();
  function people(t) { for (let k = 0; k < 100; k++) { const x = (k % 10 - 4.5) * 2.1, z = PZ + (Math.floor(k / 10) - 4.5) * 2.1, on = t >= GT[k], s = on ? lerp(1.35, 1, clamp((t - GT[k]) / .3)) : 1, b = Math.sin(t * 3 + k) * .03;
      for (const [m, y, vis] of [[pDark, .78, !on], [pLit, .78, on], [hDark, 1.75, !on], [hLit, 1.75, on]]) { dm.position.set(x, y * s + b, z); dm.scale.setScalar(vis ? s : 0); dm.updateMatrix(); m.setMatrixAt(k, dm.matrix); } }
    [pDark, pLit, hDark, hLit].forEach(m => m.instanceMatrix.needsUpdate = true); }

  // El Silbón — rigged from primitives: very tall, thin, hunched, wide hat, sack
  const SKIN = M('#a29ba3'), SHIRT = M('#d4cbbb'), PANTS = M('#5a3a32'), SACK = M('#8f7757'), HAT = M('#4a3535'), DARK = M('#17121a'), RED = new THREE.MeshBasicMaterial({ color: '#ff3040' });
  const SB = new THREE.Group(); scene.add(SB);
  const hips = new THREE.Group(); hips.position.y = 2.7; SB.add(hips);
  function leg(side) { const hip = new THREE.Group(); hip.position.set(0, 0, side * .28); hips.add(hip); mesh(new THREE.CylinderGeometry(.2, .14, 1.35, 7), PANTS, [0, -.67, 0], hip);
    const knee = new THREE.Group(); knee.position.y = -1.35; hip.add(knee); mesh(new THREE.SphereGeometry(.14, 8, 6), SKIN, [0, 0, 0], knee); mesh(new THREE.CylinderGeometry(.1, .07, 1.3, 6), SKIN, [0, -.65, 0], knee);
    const foot = mesh(new THREE.BoxGeometry(.6, .1, .2), SKIN, [.18, -1.32, 0], knee); return { hip, knee }; }
  const LG = [leg(-1), leg(1)];
  const spine = new THREE.Group(); hips.add(spine); spine.rotation.z = -.45;
  mesh(new THREE.CylinderGeometry(.42, .3, 2.1, 7), SHIRT, [0, 1.05, 0], spine);
  { const rib = M('#7f7880'); for (let k = 0; k < 4; k++) { const r = mesh(new THREE.TorusGeometry(.38, .035, 4, 10, Math.PI * .8), rib, [.06, 1.1 + k * .22, 0], spine); r.rotation.set(Math.PI / 2, 0, -Math.PI * .4); } }
  { const st = M('#b83a3a'); for (let k = 0; k < 7; k++) mesh(new THREE.BoxGeometry(.04, .05, .22), st, [.4 - k * .01, .4 + k * .25, .1], spine).rotation.y = .5; }
  const sack = mesh(new THREE.IcosahedronGeometry(.95, 1), SACK, [-.75, 1.35, 0], spine); sack.scale.set(1, 1.2, .9);
  const neck = new THREE.Group(); neck.position.y = 2.1; spine.add(neck); neck.rotation.z = .55;
  const head = new THREE.Group(); head.position.y = .42; neck.add(head); mesh(new THREE.CylinderGeometry(.06, .08, .45, 6), SKIN, [0, -.2, 0], neck);
  { const sk = mesh(new THREE.SphereGeometry(.34, 10, 8), SKIN, [0, 0, 0], head); sk.scale.set(1.05, 1.3, .9); mesh(new THREE.BoxGeometry(.32, .22, .4), SKIN, [.2, -.36, 0], head);
    mesh(new THREE.SphereGeometry(.1, 8, 6), DARK, [.27, .08, .14], head); mesh(new THREE.SphereGeometry(.1, 8, 6), DARK, [.27, .08, -.14], head);
    mesh(new THREE.SphereGeometry(.035, 6, 4), RED, [.35, .08, .14], head); mesh(new THREE.SphereGeometry(.035, 6, 4), RED, [.35, .08, -.14], head);
    const hair = M('#262024'); for (let k = 0; k < 8; k++) { const h = mesh(new THREE.CylinderGeometry(.02, .015, .9, 4), hair, [-.18 + hash(k) * .1, -.45, -.3 + k * .085], head); h.rotation.x = (k - 3.5) * .05; }
    const brim = mesh(new THREE.CylinderGeometry(1.05, 1.05, .06, 20), HAT, [0, .4, 0], head); brim.rotation.z = -.1; mesh(new THREE.CylinderGeometry(.36, .42, .55, 12), HAT, [0, .68, 0], head); }
  function arm(side) { const sh = new THREE.Group(); sh.position.set(.05, 1.95, side * .45); spine.add(sh); mesh(new THREE.CylinderGeometry(.1, .08, 1.25, 6), SHIRT, [0, -.62, 0], sh);
    const el = new THREE.Group(); el.position.y = -1.25; sh.add(el); mesh(new THREE.SphereGeometry(.09, 8, 6), SKIN, [0, 0, 0], el); mesh(new THREE.CylinderGeometry(.065, .05, 1.2, 6), SKIN, [0, -.6, 0], el);
    const hand = new THREE.Group(); hand.position.y = -1.22; el.add(hand); for (let f = 0; f < 4; f++) { const fi = mesh(new THREE.CylinderGeometry(.02, .012, .42, 4), SKIN, [0, -.2, -.09 + f * .06], hand); fi.rotation.z = .2; } return { sh, el, hand }; }
  const AR = [arm(-1), arm(1)];
  const goldCard = mesh(new THREE.BoxGeometry(.04, .5, .8), new THREE.MeshBasicMaterial({ color: '#ffc94d' }), [.15, -.3, 0], AR[1].hand); goldCard.visible = false;
  const sackGlow = new THREE.PointLight('#ffc040', 0, 12, 1.5); sackGlow.position.set(-.75, 1.35, 0); spine.add(sackGlow);
  SB.traverse(o => { if (o.isMesh) o.castShadow = true; });
  // pose: x,z, heading (rad, 0 = facing +x), walk phase, bend, armUp
  function pose(x, z, yaw, ph = null, bend = 0, armUp = 0, t = 0) { SB.position.set(x, 0, z); SB.rotation.y = yaw; const w = ph !== null;
    LG.forEach((l, i) => { const p = (ph || 0) + i * Math.PI; l.hip.rotation.z = w ? Math.sin(p) * .45 : (i ? .08 : -.08) - bend * .5; l.knee.rotation.z = w ? -Math.max(0, Math.sin(p + 1.4)) * .9 : -bend * .9; });
    hips.position.y = 2.7 - bend * .55 + (w ? Math.abs(Math.sin(ph)) * .06 : 0) + Math.sin(t * 1.7) * .015; hips.position.x = bend * .3;
    spine.rotation.z = -.45 - bend * .55 + Math.sin(t * 1.3) * .02; neck.rotation.z = .55 + bend * .4;
    AR.forEach((a, i) => { const sw = w ? Math.sin((ph || 0) + (i ? 0 : Math.PI)) * .45 : 0; const up = i ? armUp : 0; a.sh.rotation.z = .5 + bend * .4 + sw + up * 1.2; a.el.rotation.z = .3 + up * .5; }); }
  const headWorld = () => { const v = new THREE.Vector3(.3, -.2, 0); head.localToWorld(v); return v; };
  // gold coins (rule 3 / money scenes)
  const coins = new THREE.InstancedMesh(new THREE.CylinderGeometry(.22, .22, .05, 16), new THREE.MeshStandardMaterial({ color: '#ffc94d', metalness: .9, roughness: .25, emissive: '#5a3a00' }), 60); scene.add(coins);
  function coinBurst(t, t0, origin, n = 60) { for (let k = 0; k < 60; k++) { const u = t - t0 - k * .02; if (k >= n || u < 0 || u > 3) { dm.scale.setScalar(0); } else { const a = hash(k) * TAU, sp_ = 2 + hash(k * 3) * 3, vy = 4 + hash(k * 5) * 4;
        dm.position.set(origin.x + Math.cos(a) * sp_ * u, Math.max(.05, origin.y + vy * u - 4.9 * u * u), origin.z + Math.sin(a) * sp_ * u); dm.rotation.set(u * 9 + k, u * 5, 0); dm.scale.setScalar(1); }
      dm.updateMatrix(); coins.setMatrixAt(k, dm.matrix); } coins.instanceMatrix.needsUpdate = true; }

  // ———————————————————— shots ————————————————————
  const V = (a, b, c) => new THREE.Vector3(a, b, c), lookAt = new THREE.Vector3();
  function setCam(p, l, fov = 50) { cam.position.copy(p); lookAt.copy(l); cam.lookAt(lookAt); if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
  function shot(t) {
    let i = 0; for (let k = 0; k < CUT.length; k++) if (t >= CUT[k]) i = k; const u = t - CUT[i];
    lamps.forEach((l, k) => l.intensity = 22); plazaLight.intensity = 0; sackGlow.intensity = 0; goldCard.visible = false; doorPivot.rotation.y = 0; coinBurst(t, 1e9, V(0, 0, 0));
    if (i === 0) { // drone over the town, descending into the main street; at "El Silbón" he is at the far end under a lamp
      const k = eio(clamp(t / 4.2)); setCam(V(lerp(22, 1.5, k), lerp(30, 2.2, k), lerp(40, 10, k)), V(0, lerp(0, 4, k), lerp(-20, -30, k)), 48);
      pose(0, -37 + t * 1.1, -Math.PI / 2, t * 2.6, 0, 0, t); }
    else if (i === 1) { // low angle, he walks toward us — so tall; orbit to show the sack; whistle
      const k = eio(clamp(u / 3.8)); const z = -20 + u * 1.3; pose(0, z, -Math.PI / 2, u * 2.6, 0, 0, t);
      const a = lerp(-.25, -1.2, k); setCam(V(Math.sin(a) * -6.5, .6, z + 6 * Math.cos(a)), V(0, 4.2, z), 52); }
    else if (i === 2) { // rule 1: close and friendly whistle — side view, medium close
      const z = -14; pose(0, z, -Math.PI / 2 - .5, null, 0, eio(clamp((t - S.uno) / .4)) * .25, t); SB.updateMatrixWorld(true); const hw = headWorld(); setCam(V(hw.x + 3.6 + u * .1, 4.4, z + 5), V(hw.x + .3, hw.y - .6, hw.z), 44); }
    else if (i === 3) { // rule 2: POV walking down the empty street, notes far away… then whip-pan back: he's right behind
      const z = -4 - u * 1.2, turn = eio(clamp((t - S.gia + .25) / .35)), a = turn * Math.PI; const p = V(0, 1.65, z);
      pose(0, z + 4.2, Math.PI / 2, null, .2, t > S.te - .2 ? eio(clamp((t - S.te + .2) / .4)) * .6 : 0, t); SB.visible = turn > .5;
      setCam(p, V(Math.sin(a) * -.6, 1.65 + turn * 3.4, z - Math.cos(a) * 5), 62);
      const fl = t > S.gia && t < S.gia + .8 ? (hash(Math.floor(t * 18)) > .4 ? 22 : 2) : 22; lamps.forEach(l => l.intensity = fl); }
    else if (i === 4) { // rule 3: inside the house looking at the door; knocks; it opens: he bends in, opens the sack — gold
      SB.visible = true; const knock = [S.bussa, S.bussa + .25, S.bussa + .5].reduce((a, k) => a + (t > k && t < k + .12 ? Math.sin((t - k) * 80) * .02 : 0), 0);
      doorPivot.rotation.y = -eio(clamp((t - S.apri + .1) / .6)) * 1.9 + knock; const bend = .45 + .4 * eio(clamp((t - S.apri) / .8));
      pose(DX + 3.4, DZ, Math.PI, null, bend, eio(clamp((t - S.sac3 + .2) / .5)) * .5, t);
      const gl = eio(clamp((t - S.c50 + .5) / .5)); sackGlow.intensity = gl * 40; if (gl > 0) { const o = V(); sack.getWorldPosition(o); coinBurst(t, S.c50 - .2, o, 45); }
      const k = eio(clamp((t - S.apri) / 1.4)); setCam(V(DX - 7.6 + k * 1.2, 2.0, DZ + .3), V(DX + 2, 2.6 + k * .5, DZ), 56); }
    else if (i === 5) { // the deal: he holds out a gold card in the street, slow orbit; coins keep falling
      SB.visible = true; pose(0, -24, -(.6 + u * .07) + .25, null, .1, eio(clamp((t - S.carta + .3) / .4)) * .7, t); goldCard.visible = t > S.carta - .3;
      const a = .6 + u * .07; setCam(V(Math.cos(a) * 13, 3.2, -24 + Math.sin(a) * 13), V(0, 4.6, -24), 46); sackGlow.intensity = 18; }
    else if (i === 6) { // 100 friends in the plaza: camera cranes up as they light up
      SB.visible = true; pose(0, PZ + 14, -Math.PI / 2, null, 0, 0, t); const k = eio(clamp(u / 5));
      setCam(V(0, lerp(4, 34, k), lerp(PZ + 26, PZ + 24, k)), V(0, lerp(3, 0, k), lerp(PZ + 6, PZ, k)), 50); plazaLight.intensity = t > S.cento ? 60 : 15 * clamp((t - S.ogni) / .5); }
    else { // from my window: he stands under the lamp and looks up at me
      SB.visible = true; pose(5.2, 3, Math.PI * .9, null, 0, 0, t); neck.rotation.z = 1.05; const k = eio(clamp(u / 3));
      setCam(V(-9.5, 6.8, 6 - k * .8), V(5.2, lerp(2, 3.8, k), 3), lerp(46, 34, k)); }
    if (i !== 3) SB.visible = true; if (i === 0) SB.visible = t > 2.4;
    people(t); return i; }

  // ———————————————————— 2D overlays ————————————————————
  const G = []; L.forEach(l => { let cur = []; l.words.forEach((w, k) => { cur.push(w); if (/[.,:!?…]$/.test(w.w) || cur.length >= 3 || k === l.words.length - 1) { G.push(cur); cur = []; } }); });
  function caption(t, y = 1560) { const g = G.find((g, i) => t >= g[0].t0 - .04 && t < (G[i + 1] ? Math.min(G[i + 1][0].t0 - .04, g[g.length - 1].t1 + .6) : g[g.length - 1].t1 + .6)); if (!g) return;
    const px = 84, ws = g.map(w => w.w.replace(/\.\.\.$/, '…')); X.save(); X.font = `700 ${px}px 'Fredoka'`; X.textBaseline = 'middle';
    const spc = px * .28, wd = ws.map(s => X.measureText(s).width), tot = wd.reduce((a, b) => a + b, 0) + spc * (ws.length - 1), sc = Math.min(1, 960 / tot); X.translate(540, y); X.scale(sc, sc); let x = -tot / 2;
    ws.forEach((s, i) => { const on = t >= g[i].t0 - .03, k = on ? clamp((t - g[i].t0 + .03) / .12) : 0, key = KEY.test(clean(g[i].w));
      X.save(); X.translate(x + wd[i] / 2, (1 - eo(k)) * 14); X.globalAlpha = on ? lerp(.35, 1, k) : .35; X.textAlign = 'center'; X.shadowColor = 'rgba(0,0,0,.9)'; X.shadowBlur = 18; X.shadowOffsetY = 6;
      X.fillStyle = key && on ? PINK : '#fff'; X.fillText(s, 0, 0); X.restore(); x += wd[i] + spc; }); X.restore(); }
  const proj = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H, p.z]; };
  function note(x, y, s, col) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = col; X.strokeStyle = col; X.beginPath(); X.ellipse(0, 0, 13, 9.5, -.4, 0, TAU); X.fill(); X.lineWidth = 4; X.beginPath(); X.moveTo(11, -3); X.lineTo(11, -48); X.stroke();
    X.beginPath(); X.moveTo(11, -48); X.quadraticCurveTo(30, -38, 24, -18); X.quadraticCurveTo(26, -32, 11, -36); X.fill(); X.restore(); }
  function whistle(t, t0, t1, n = 7, sc = 1, a0 = 1) { const [hx, hy, hz] = proj(headWorld()); if (hz > 1) return;
    for (let k = 0; k < n; k++) { const u = t - t0 - k * (t1 - t0) / n; if (u < 0 || u > 2.2) continue; const a = clamp(u / .2) * clamp((2.2 - u) / .7) * a0;
      grp(hx + u * 140, hy - 20 - u * 130 - Math.sin(u * 4 + k) * 20, sc * (.6 + .1 * k / n), Math.sin(u * 3 + k) * .35 - .15, a, () => note(0, 0, 1, CORAL)); } }
  function ruleCard(t, t0, n, l1, l2, col, mark, y = 300) { const k = sp(t, t0, 10, .5); if (k <= 0) return; grp(540, y, lerp(.5, 1, clamp(k)), -.02, clamp(k * 3), () => {
      X.save(); X.shadowColor = 'rgba(0,0,0,.6)'; X.shadowBlur = 30; X.fillStyle = 'rgba(12,10,28,.82)'; X.beginPath(); X.roundRect(-440, -110, 880, 220, 36); X.fill(); X.restore(); X.strokeStyle = col; X.lineWidth = 5; X.beginPath(); X.roundRect(-440, -110, 880, 220, 36); X.stroke();
      X.fillStyle = col; X.beginPath(); X.arc(-340, 0, 62, 0, TAU); X.fill(); tx(String(n), -340, 4, 74, '#140c1c', 'Fredoka', 700);
      tx(l1, -250, -36, 44, '#fff', 'Fredoka', 700, 'left'); tx(l2, -250, 34, 50, col, 'Fredoka', 700, 'left'); if (mark) tx(mark, 380, 4, 70, col, 'Fredoka', 700); }); }
  function badge(t, t0, x, y, label, draw) { const k = sp(t, t0, 11, .45); if (k <= 0) return; grp(x, y, lerp(.3, 1, clamp(k)), 0, clamp(k * 3), () => {
      X.fillStyle = 'rgba(12,10,28,.85)'; X.beginPath(); X.arc(0, 0, 100, 0, TAU); X.fill(); X.strokeStyle = PINK; X.lineWidth = 6; X.stroke(); draw(); tx(label, 0, 150, 34, '#fff', 'Fredoka', 700); }); }
  function overlay(t, i) {
    if (i === 0) { const k = sp(t, .2, 9, .5); grp(540, 210, lerp(.6, 1, clamp(k)), 0, clamp(k * 3) * clamp((CUT[1] - t) / .3), () => { X.fillStyle = 'rgba(12,10,28,.7)'; X.beginPath(); X.roundRect(-300, -46, 600, 92, 46); X.fill(); tx('📍 LOS LLANOS · VENEZUELA', 0, 3, 36, '#fff', 'Fredoka', 600); }); }
    if (i === 1) whistle(t, S.fis - .1, S.fis + 1.2, 6, 1);
    if (i === 2) { ruleCard(t, S.reg - .1, '3', 'LE REGOLE', 'DI EL SILBÓN', PINK, '', 300); if (t > S.uno - .1) ruleCard(t, S.uno - .1, 1, 'FISCHIO VICINO', 'SEI AL SICURO', '#3ad16b', '✓', 300); if (t > S.uno) whistle(t, S.uno, S.sic ?? S.uno + 1.6, 7, 1.1); }
    if (i === 3) { ruleCard(t, CUT[3], 2, 'FISCHIO LONTANO', 'È DIETRO DI TE', '#ff3b4f', '✗', 300); if (t < S.gia) { const a = clamp((t - S.lont) / .3); for (let k = 0; k < 5; k++) { const u = t - S.lont - k * .25; if (u > 0) grp(560 + k * 30, 900 - u * 60, .5, 0, a * clamp(1.6 - u) * .7, () => note(0, 0, 1, CORAL)); } }
      const fl = clamp(1 - (t - S.te) / .4); if (t > S.te && fl > 0) { X.fillStyle = `rgba(200,20,40,${fl * .4})`; X.fillRect(0, 0, W, H); } }
    if (i === 4) { ruleCard(t, CUT[4], 3, 'SE BUSSA ALLA PORTA', 'APRI!', GOLD, '🚪', 300);
      if (t > S.c50 - .15) { const k = sp(t, S.c50 - .1, 9, .45); grp(540, 1250, lerp(.3, 1, clamp(k)), -.03, clamp(k * 3), () => { X.fillStyle = 'rgba(20,12,4,.8)'; X.beginPath(); X.roundRect(-290, -120, 580, 240, 40); X.fill(); glow('#ffb020', 60, () => odo(count(t, S.c50 - .1, .7, 0, 50), 0, 0, 200, GOLD, { pre: '+' })); });
        burst(t, S.c50 + .2, 540, 1250, 40, [GOLD, '#fff2b0', PINK, '#fff'], 900, 5); } }
    if (i === 5) { popIn(t, S.banca - .15, 540, 290, () => { X.fillStyle = 'rgba(12,10,28,.85)'; X.beginPath(); X.roundRect(-330, -80, 660, 160, 30); X.fill(); X.strokeStyle = GOLD; X.lineWidth = 4; X.stroke(); tx('ESISTE UNA BANCA…', 0, -22, 50, '#fff', 'Fredoka', 700); tx('? ? ? ?', 0, 36, 42, PINK, 'JB Mono'); });
      badge(t, S.cod - .1, 220, 1240, 'CODICE AMICO', () => { X.fillStyle = '#fff'; X.beginPath(); X.roundRect(-58, -32, 116, 64, 10); X.fill(); tx('B26…', 0, 2, 28, '#140c1c', 'JB Mono'); });
      badge(t, S.acq - .1, 540, 1240, 'ACQUISTO ≥ 10 €', () => { X.fillStyle = GOLD; X.beginPath(); X.roundRect(-60, -38, 120, 76, 10); X.fill(); X.fillStyle = '#140c1c'; X.fillRect(-60, -20, 120, 12); });
      badge(t, S.guad - .1, 860, 1240, 'CI GUADAGNI', () => glow(GOLD, 24, () => tx('+50 €', 0, 4, 50, GOLD, 'Fredoka', 700))); if (t > S.g50) burst(t, S.g50, 860, 1240, 30, [GOLD, PINK, '#fff'], 700, 8); }
    if (i === 6) { const v = t < S.altri ? count(t, S.ogni + .2, .4, 0, 50) : t < S.cento ? count(t, S.altri, .4, 50, 100) : count(t, S.cento, Math.max(.6, S.cinq + .2 - S.cento), 100, 5000);
      grp(540, 300, 1, 0, clamp((t - S.ogni) / .3), () => { X.fillStyle = 'rgba(20,12,4,.82)'; X.beginPath(); X.roundRect(-330, -85, 660, 170, 40); X.fill(); odo(v, 0, 0, 120, GOLD, { pre: '+', glowc: '#ffb020' }); });
      if (t > S.cinq - .2) popIn(t, S.cinq - .2, 540, 1340, () => pill('100 AMICI = 5.000 €', 0, 0, 58, PINK, '#fff', 'Fredoka'), -.02); if (t > S.cinq) burst(t, S.cinq, 540, 300, 46, [GOLD, PINK, '#fff2b0', '#fff'], 1000, 11); }
    if (i === 7) { // window frame + curtains (we look out of my window) and the notes from below
      X.fillStyle = '#120c10'; X.fillRect(0, 0, 90, H); X.fillRect(W - 90, 0, 90, H); X.fillRect(0, 0, W, 120); X.fillRect(0, H - 260, W, 260); X.fillRect(W / 2 - 14, 0, 28, H - 260); X.fillRect(0, 900, W, 24);
      const cg = X.createLinearGradient(0, 0, 260, 0); cg.addColorStop(0, '#5a1e2a'); cg.addColorStop(1, 'rgba(90,30,42,0)'); X.fillStyle = cg; X.fillRect(90, 120, 200 + Math.sin(t * 1.2) * 10, H - 380);
      whistle(t, S.fis6 - .2, S.sotto + .5, 7, 1); }
  }

  function render(t) { const i = shot(t); R.render(scene, cam);
    X.setTransform(SC, 0, 0, SC, 0, 0); X.clearRect(0, 0, W, H); X.globalAlpha = 1;
    const tr = t - CUT[i]; if (i > 0 && tr < .22) { X.fillStyle = `rgba(0,0,0,${(1 - tr / .22) * .85})`; X.fillRect(0, 0, W, H); }
    overlay(t, i); if (t >= END) dmEnd(t, END, 'Vuoi sapere', 'qual è?', 'INFO');
    const vg = X.createRadialGradient(540, 960, 520, 540, 960, 1250); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); X.fillStyle = vg; X.fillRect(0, 0, W, H);
    if (t < END + .3) caption(t, i === 7 ? 1720 : 1580); grainFx(t); }

  const EV = [], at = (t, type, v) => EV.push({ t: +t.toFixed(3), type, ...(v !== undefined ? { v } : {}) });
  at(0, 'amb_night'); at(.1, 'whistle_far'); at(S.silb, 'boom'); at(CUT[1], 'whoosh'); [0, .45, .9, 1.35, 1.8, 2.25, 2.7, 3.15].forEach(d => at(CUT[1] + .2 + d, 'step', .45)); at(S.fis - .1, 'whistle_near');
  at(CUT[2], 'whoosh'); at(S.reg - .1, 'thump'); at(S.uno - .1, 'pop'); at(S.uno, 'whistle_mid'); at(CUT[3], 'pop'); at(S.lont - .1, 'whistle_far'); at(S.gia - .3, 'whoosh'); at(S.gia, 'boom'); at(S.dietro ?? S.gia + .3, 'heart'); at(S.te, 'sting');
  at(CUT[4], 'amb_hide'); at(CUT[4], 'pop'); [0, .25, .5].forEach(d => at(S.bussa + d, 'knock')); at(S.apri - .05, 'creak'); at(S.c50 - .5, 'riser', .5); at(S.c50 - .1, 'shimmer'); at(S.c50, 'coins'); at(S.c50 + .25, 'boom', .5);
  at(CUT[5], 'amb_night'); at(CUT[5], 'whoosh'); at(S.banca - .15, 'pop'); [S.cod, S.acq, S.guad].forEach(x => at(x - .1, 'pop')); at(S.carta, 'beep'); at(S.g50, 'coin');
  at(CUT[6], 'whoosh'); at(S.ogni + .2, 'pop'); at(S.ogni + .25, 'coin'); at(S.altri, 'pop'); at(S.altri + .05, 'coin'); at(S.cento - .6, 'riser', .8); for (let k = 0; k < 14; k++) at(S.cento - .05 + k * .07, 'pop', .35); at(S.cinq - .2, 'boom'); at(S.cinq, 'coins');
  at(CUT[7], 'whoosh'); at(S.fis6 - .2, 'whistle_near'); at(S.sotto, 'heart'); at(END, 'whoosh'); at(END + .5, 'notif'); at(END + 1.1, 'pop');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR, render, EV, TEXTS: () => [] });
  Promise.all(["700 40px 'Fredoka'", "600 40px 'Fredoka'", "40px 'Anton'", "700 40px 'Inter'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f, 'aÓ€'))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
