// "Hai fatto i regali di Natale... e ti sono rimasti solo dieci euro? Trasformali in cinquanta!" — three.js version.
// A cosy living room on Christmas night (tree with blinking lights, fireplace, snowy window, gifts), a wallet on the coffee table with one
// 10 € note that turns into five; a gold card on a POS on the table; gifts burst into coins; four glowing friends around the tree; code + INFO.
// The bank is never named. Everything is built from primitives here; 2D overlays for captions, tags and the code.
import * as THREE from 'three';
import { X, SC, clamp, lerp, eo, hash, TAU, sp, tx, grp, glow, popIn, grainFx, odo, count, burst, pill, eio, phone } from './motion.js';
import { CODE } from './kit.js';

const PINK = '#ff5c8a', GOLD = '#ffc94d', GREEN = '#22c55e', W = 1080, H = 1920;
const KEY = /^(regali|Natale|dieci|cinquanta|banca|codice|amico|carta|guadagnare|salvato|quaranta|tasca|altri|INFO|commenti)$/i;
const clean = s => s.replace(/[.,:;!?…]+$/, '');

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, DUR = TL.dur;
  const W_ = (i, re, k = 0) => { const m = L[i].words.filter(w => re.test(w.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
  const S = { reg: W_(0, /regali/), rim: W_(0, /rimasti/), dieci: W_(0, /dieci/), c50: W_(0, /cinquanta/), ban: W_(1, /banca/), cod: W_(1, /codice/),
    pag: W_(2, /paghi/), carta: W_(2, /carta/), g50: W_(2, /cinquanta/), sal: W_(3, /salvato/), qua: W_(3, /quaranta/), ami: W_(4, /amico/), alt: W_(4, /altri/), info: W_(5, /INFO/) };
  const CUT = [0, L[1].t0 - .1, L[2].t0 - .1, L[3].t0 - .1, L[4].t0 - .1, L[5].t0 - .1];

  // ———————————————— world ————————————————
  const gcv = document.getElementById('g'); gcv.width = innerWidth || W; gcv.height = innerHeight || H;
  const R = new THREE.WebGLRenderer({ canvas: gcv, antialias: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(gcv.width, gcv.height, false);
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.25; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#140e22'); scene.fog = new THREE.Fog('#140e22', 18, 40);
  const cam = new THREE.PerspectiveCamera(50, gcv.width / gcv.height, .05, 100);
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .8, metalness: 0, ...o });
  const mesh = (g, m, p = [0, 0, 0], parent = scene) => { const o = new THREE.Mesh(g, m); o.position.set(...p); o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
  const tex = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return { t, c, g }; };

  scene.add(new THREE.HemisphereLight('#8f86ff', '#2a1a10', .45));
  const fire = new THREE.PointLight('#ff8a3a', 30, 14, 1.6); fire.position.set(-4.2, 1, -3.4); fire.castShadow = true; scene.add(fire);
  const lamp = new THREE.PointLight('#ffd7a0', 22, 16, 1.4); lamp.position.set(2.5, 4.2, 2); lamp.castShadow = true; scene.add(lamp);
  const moon = new THREE.DirectionalLight('#9fb4ff', .8); moon.position.set(3, 6, -10); scene.add(moon);
  // room
  { const fl = tex(512, 512, (g) => { g.fillStyle = '#7a4e30'; g.fillRect(0, 0, 512, 512); for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#6e452a' : '#83553a'; g.fillRect(0, k * 64, 512, 62); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, k * 64 + 62, 512, 2); } });
    fl.t.wrapS = fl.t.wrapT = THREE.RepeatWrapping; fl.t.repeat.set(4, 4); mesh(new THREE.PlaneGeometry(20, 20), M('#ffffff', { map: fl.t }), [0, 0, 0]).rotation.x = -Math.PI / 2; }
  const wall = M('#2d3a7a'); mesh(new THREE.BoxGeometry(20, 8, .2), wall, [0, 4, -5]); mesh(new THREE.BoxGeometry(.2, 8, 20), wall, [-6, 4, 0]); mesh(new THREE.BoxGeometry(.2, 8, 20), wall, [7, 4, 0]);
  mesh(new THREE.BoxGeometry(20, .3, .25), M('#e9dfc8'), [0, 1, -4.85]);
  // carpet
  mesh(new THREE.CylinderGeometry(3.2, 3.2, .03, 40), M('#9c2233'), [0, .02, 0]);
  // window with snow outside
  mesh(new THREE.BoxGeometry(3.2, 3.6, .1), M('#e9e2d0'), [2.6, 4.2, -4.88]); const sky = mesh(new THREE.PlaneGeometry(2.9, 3.3), new THREE.MeshBasicMaterial({ color: '#0d1440' }), [2.6, 4.2, -4.82]);
  mesh(new THREE.BoxGeometry(.12, 3.3, .12), M('#e9e2d0'), [2.6, 4.2, -4.78]); mesh(new THREE.BoxGeometry(2.9, .12, .12), M('#e9e2d0'), [2.6, 4.2, -4.78]);
  const snowG = new THREE.BufferGeometry(), SN = 220, snowP = new Float32Array(SN * 3); snowG.setAttribute('position', new THREE.BufferAttribute(snowP, 3));
  scene.add(new THREE.Points(snowG, new THREE.PointsMaterial({ color: '#ffffff', size: .05 })));
  // fireplace
  mesh(new THREE.BoxGeometry(3, 2.6, 1), M('#a3543a'), [-4.2, 1.3, -4.4]); mesh(new THREE.BoxGeometry(3.4, .25, 1.3), M('#e9dfc8'), [-4.2, 2.7, -4.3]);
  mesh(new THREE.BoxGeometry(1.8, 1.4, .3), new THREE.MeshBasicMaterial({ color: '#1a0c08' }), [-4.2, .9, -3.85]);
  const flames = []; for (let k = 0; k < 5; k++) { const f = mesh(new THREE.ConeGeometry(.18 + hash(k) * .1, .7, 8), new THREE.MeshBasicMaterial({ color: k % 2 ? '#ffb02e' : '#ff5a1f' }), [-4.7 + k * .25, .6, -3.75]); f.castShadow = false; flames.push(f); }
  [-1, 1].forEach(d => { const s = mesh(new THREE.CylinderGeometry(.22, .18, .55, 10), M('#c4122f'), [-4.2 + d * .9, 2.5, -3.7]); mesh(new THREE.BoxGeometry(.46, .14, .46), M('#fff'), [-4.2 + d * .9, 2.8, -3.7]); });
  // tree with blinking lights
  const TREE = new THREE.Group(); TREE.position.set(3.4, 0, -2.6); scene.add(TREE); mesh(new THREE.CylinderGeometry(.18, .22, .6, 8), M('#5a3820'), [0, .3, 0], TREE);
  [[1.6, 1.6, 1.2], [1.25, 1.4, 2.1], [.9, 1.2, 2.9], [.55, 1, 3.6]].forEach(([r, hh, y]) => mesh(new THREE.ConeGeometry(r, hh, 10), M('#1f7a3e', { flatShading: true }), [0, y - .4, 0], TREE));
  const star = mesh(new THREE.OctahedronGeometry(.28, 0), new THREE.MeshBasicMaterial({ color: '#ffd23a' }), [0, 4.35, 0], TREE); const starL = new THREE.PointLight('#ffd23a', 6, 5); starL.position.set(0, 4.3, 0); TREE.add(starL);
  const bulbs = []; const BC = ['#ffd23a', '#ff4d6d', '#5cc8ff', '#ffffff', '#7cff8a']; for (let k = 0; k < 46; k++) { const y = .5 + hash(k) * 3.4, r = 1.55 * (1 - (y - .4) / 3.9) + .05, a = hash(k + 3) * TAU;
    const b = mesh(new THREE.SphereGeometry(.07, 8, 6), new THREE.MeshBasicMaterial({ color: BC[k % 5] }), [Math.cos(a) * r, y, Math.sin(a) * r], TREE); b.castShadow = false; bulbs.push(b); }
  const balls = []; for (let k = 0; k < 16; k++) { const y = .7 + hash(k + 40) * 3, r = 1.5 * (1 - (y - .4) / 3.9) + .08, a = hash(k + 50) * TAU; balls.push(mesh(new THREE.SphereGeometry(.13, 12, 10), M(['#c4122f', '#d4a017', '#2f6fd6'][k % 3], { metalness: .7, roughness: .25 }), [Math.cos(a) * r, y, Math.sin(a) * r], TREE)); }
  // gifts
  const GIFTS = []; const gc = [['#e0232c', '#ffd23a'], ['#2f6fd6', '#ffffff'], ['#16a34a', '#ff4d6d'], ['#8b2cf5', '#ffd23a'], ['#ff7a2f', '#ffffff'], ['#d4a017', '#c4122f']];
  for (let k = 0; k < 9; k++) { const g = new THREE.Group(), s = .45 + hash(k) * .35, a = -2.3 + k * .55; g.position.set(3.4 + Math.cos(a) * 1.9, 0, -2.6 + Math.sin(a) * 1.4 + .6); g.rotation.y = hash(k + 7) * 2; scene.add(g);
    const [c1, c2] = gc[k % 6]; const body = mesh(new THREE.BoxGeometry(s, s * .8, s), M(c1), [0, s * .4, 0], g); mesh(new THREE.BoxGeometry(s * 1.01, s * .82, s * .14), M(c2), [0, s * .4, 0], g); mesh(new THREE.BoxGeometry(s * .14, s * .82, s * 1.01), M(c2), [0, s * .4, 0], g);
    const lid = new THREE.Group(); lid.position.set(-s / 2, s * .8, 0); g.add(lid); mesh(new THREE.BoxGeometry(s * 1.06, s * .14, s * 1.06), M(c1), [s / 2, .07 * s, 0], lid); mesh(new THREE.TorusGeometry(s * .14, s * .05, 6, 14), M(c2), [s / 2, s * .2, 0], lid);
    GIFTS.push({ g, lid, s }); }
  // sofa + coffee table
  mesh(new THREE.BoxGeometry(4.2, .7, 1.4), M('#5b3fa0'), [-1, .6, 3.4]); mesh(new THREE.BoxGeometry(4.2, 1.2, .4), M('#4a3388'), [-1, 1.3, 4]); [-1, 1].forEach(d => mesh(new THREE.BoxGeometry(.4, 1, 1.4), M('#4a3388'), [-1 + d * 2.1, .8, 3.4]));
  mesh(new THREE.BoxGeometry(2.4, .12, 1.3), M('#8a5a3a'), [0, .9, .6]); [[-1.05, -.5], [1.05, -.5], [-1.05, .5], [1.05, .5]].forEach(([x, z]) => mesh(new THREE.BoxGeometry(.1, .85, .1), M('#6b4226'), [x, .45, .6 + z * 1.1]));
  const TBL = 0.96;
  // wallet + notes (10 € texture)
  const noteT = tex(256, 128, (g, w, h) => { g.fillStyle = '#e98b5e'; g.fillRect(0, 0, w, h); g.fillStyle = '#f7c9ab'; g.fillRect(8, 8, w - 16, h - 16); g.fillStyle = '#c65a2e'; g.font = 'bold 70px Anton, Impact'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('10', 80, 66); g.font = 'bold 30px Anton, Impact'; g.fillText('EURO', 180, 66); }).t;
  const WAL = new THREE.Group(); WAL.position.set(-.2, TBL, .7); scene.add(WAL); const wb = mesh(new THREE.BoxGeometry(.9, .08, .6), M('#5a3420', { roughness: .6 }), [0, .04, 0], WAL);
  const flap = new THREE.Group(); flap.position.set(-.45, .08, 0); WAL.add(flap); mesh(new THREE.BoxGeometry(.9, .06, .6), M('#6b3e26', { roughness: .6 }), [.45, .03, 0], flap);
  const NOTES = []; for (let k = 0; k < 5; k++) { const n = mesh(new THREE.PlaneGeometry(.8, .4), new THREE.MeshStandardMaterial({ map: noteT, side: THREE.DoubleSide, roughness: .7 }), [0, .1, 0], WAL); n.rotation.x = -Math.PI / 2; n.visible = k === 0; NOTES.push(n); }
  // POS terminal with a canvas screen
  const posS = tex(256, 320, () => {}); const POS = new THREE.Group(); POS.position.set(.75, TBL, .45); POS.rotation.y = -.5; scene.add(POS);
  mesh(new THREE.BoxGeometry(.42, .12, .7), M('#24272e'), [0, .06, 0], POS); const scr = mesh(new THREE.PlaneGeometry(.34, .42), new THREE.MeshBasicMaterial({ map: posS.t }), [0, .125, -.08], POS); scr.rotation.x = -Math.PI / 2 + .25;
  function posScreen(state) { const g = posS.g; g.fillStyle = state === 'ok' ? '#16a34a' : '#0f1720'; g.fillRect(0, 0, 256, 320); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (state === 'ok') { g.lineWidth = 18; g.strokeStyle = '#fff'; g.lineCap = 'round'; g.beginPath(); g.moveTo(80, 150); g.lineTo(115, 190); g.lineTo(180, 110); g.stroke(); g.font = 'bold 44px Fredoka, sans-serif'; g.fillText('PAGATO', 128, 250); }
    else { g.font = 'bold 28px Fredoka, sans-serif'; g.fillStyle = '#9fb3c8'; g.fillText('TOTALE', 128, 70); g.fillStyle = '#fff'; g.font = 'bold 52px monospace'; g.fillText('10,00 €', 128, 130); g.strokeStyle = '#fff'; g.lineWidth = 6; [22, 40, 58].forEach(r => { g.beginPath(); g.arc(110, 230, r, -.7, .7); g.stroke(); }); }
    posS.t.needsUpdate = true; }
  const CARD = new THREE.Group(); scene.add(CARD); mesh(new THREE.BoxGeometry(.5, .02, .32), new THREE.MeshStandardMaterial({ color: '#ffc94d', metalness: .9, roughness: .25, emissive: '#3a2400' }), [0, 0, 0], CARD); mesh(new THREE.BoxGeometry(.08, .025, .06), M('#b08a3a', { metalness: .9, roughness: .3 }), [-.12, .005, .04], CARD);
  // coins
  const coins = new THREE.InstancedMesh(new THREE.CylinderGeometry(.09, .09, .02, 16), new THREE.MeshStandardMaterial({ color: '#ffc94d', metalness: .9, roughness: .25, emissive: '#5a3a00' }), 120); scene.add(coins); const dm = new THREE.Object3D();
  function coinFx(t, list) { let n = 0; for (const [t0, o, cnt, pw] of list) for (let k = 0; k < cnt && n < 120; k++, n++) { const u = t - t0 - k * .01; if (u < 0 || u > 3) { dm.scale.setScalar(0); } else { const a = hash(k + t0) * TAU, sp_ = pw * (.4 + hash(k * 3 + t0) * .8), vy = 2.5 + hash(k * 5) * 2.5;
        dm.position.set(o.x + Math.cos(a) * sp_ * u, Math.max(.02, o.y + vy * u - 4.9 * u * u), o.z + Math.sin(a) * sp_ * u); dm.rotation.set(u * 9 + k, u * 5, 0); dm.scale.setScalar(1); } dm.updateMatrix(); coins.setMatrixAt(n, dm.matrix); }
    for (; n < 120; n++) { dm.scale.setScalar(0); dm.updateMatrix(); coins.setMatrixAt(n, dm.matrix); } coins.instanceMatrix.needsUpdate = true; }
  // friends around the tree
  const FR = []; for (let k = 0; k < 4; k++) { const g = new THREE.Group(), a = Math.PI * .55 + k * .55; g.position.set(3.4 + Math.cos(a) * 2.6, 0, -2.6 + Math.sin(a) * 2.2); g.lookAt(3.4, 0, -2.6); scene.add(g);
    const dark = M('#3a3550'), lit = new THREE.MeshBasicMaterial({ color: '#ffc94d' }); const b = mesh(new THREE.CapsuleGeometry(.28, .8, 4, 10), dark, [0, .75, 0], g), hd = mesh(new THREE.SphereGeometry(.26, 14, 10), dark, [0, 1.6, 0], g); FR.push({ g, b, hd, dark, lit }); }
  const FT = k => S.ami - .05 + k * .3;

  // ———————————————— shots ————————————————
  const V = (a, b, c) => new THREE.Vector3(a, b, c);
  function setCam(p, l, fov = 50) { cam.position.copy(p); cam.lookAt(l); if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
  function shot(t) { let i = 0; for (let k = 0; k < CUT.length; k++) if (t >= CUT[k]) i = k; const u = t - CUT[i];
    // ambient animation
    bulbs.forEach((b, k) => b.visible = Math.sin(t * 4 + k * 1.3) > -.3); star.rotation.y = t; starL.intensity = 5 + Math.sin(t * 3) * 1.5;
    flames.forEach((f, k) => { f.scale.y = .8 + .4 * Math.abs(Math.sin(t * 9 + k * 2)); f.position.y = .6 + .05 * Math.sin(t * 7 + k); }); fire.intensity = 26 + 8 * Math.sin(t * 13) * Math.sin(t * 7.3);
    for (let k = 0; k < SN; k++) { snowP[k * 3] = 1.2 + hash(k) * 2.8; snowP[k * 3 + 1] = 6 - ((hash(k + 3) * 4 + t * (.3 + hash(k + 9) * .4)) % 4); snowP[k * 3 + 2] = -5.2; } snowG.attributes.position.needsUpdate = true;
    // defaults
    flap.rotation.z = 0; NOTES.forEach((n, k) => { n.visible = k === 0; n.position.set(0, .1, 0); n.rotation.set(-Math.PI / 2, 0, 0); }); CARD.visible = false; posScreen('wait'); GIFTS.forEach(g => g.lid.rotation.z = 0); FR.forEach(f => { f.b.material = f.hd.material = f.dark; f.g.visible = false; });
    let cl = [];
    if (i === 0) { const op = eio(clamp((t - S.reg) / .6)); flap.rotation.z = -op * 2.6; const up = eio(clamp((t - S.dieci + .1) / .5));
      NOTES[0].position.set(.2, .1 + up * .55, 0); NOTES[0].rotation.set(-Math.PI / 2 + up * 1.25, 0, Math.sin(t * 2) * .05 * up);
      const mul = eio(clamp((t - S.c50 + .05) / .45)); if (mul > 0) NOTES.forEach((n, k) => { n.visible = true; const a = (k - 2) * .32 * mul; n.position.set(.2 + Math.sin(a) * .4 * mul, .1 + up * .55 + Math.cos(a) * .12 * mul, -.02 * k); n.rotation.set(-Math.PI / 2 + 1.25, 0, -a); });
      if (t > S.c50) cl.push([S.c50, V(0, TBL + .6, .7), 40, 1.6]);
      const k = eio(clamp(t / 2.4)); setCam(V(lerp(6, 1.6, k), lerp(5, 2.2, k), lerp(9, 3.2, k)), V(lerp(2, 0, k), lerp(2, TBL + .45, k), lerp(-1, .7, k)), lerp(55, 42, k)); }
    else if (i === 1) { const a = 1.15 + u * .1; setCam(V(3.4 + Math.cos(a) * 5.2, 2.6, -2.6 + Math.sin(a) * 5.2 + 1), V(3.4, 2, -2.6), 48); }
    else if (i === 2) { const ok = t > S.carta + .1, k = eio(clamp((t - S.pag + .1) / .5)), back_ = eio(clamp((t - S.carta - .3) / .4)); CARD.visible = true; const p = POS.position;
      CARD.position.set(lerp(-.6, p.x, k) - back_ * .3, TBL + lerp(.8, .3, k) + back_ * .3, lerp(1.6, p.z - .05, k)); CARD.rotation.set(-.2 + k * .2, k * -.5, Math.sin(t * 3) * .05 * (1 - k)); if (ok) { posScreen('ok'); cl.push([S.carta + .1, V(p.x, TBL + .3, p.z), 20, 1]); }
      setCam(V(p.x + .9, TBL + 1.2, p.z + 1.6), V(p.x - .1, TBL + .2, p.z), lerp(46, 34, eio(clamp(u / 1.5)))); if (t > S.g50) cl.push([S.g50, V(p.x, TBL + .4, p.z), 30, 1.4]); }
    else if (i === 3) { GIFTS.forEach((g, k) => { const o = eio(clamp((t - CUT[3] - .15 - k * .08) / .35)); g.lid.rotation.z = o * 2.2; if (o > 0) { const v = V(); g.g.getWorldPosition(v); v.y = g.s; cl.push([CUT[3] + .15 + k * .08, v, 6, .9]); } });
      const a = 1.9 - u * .1; setCam(V(3.4 + Math.cos(a) * 5, 2.4, -2.6 + Math.sin(a) * 4.4), V(3.4, 1.4, -2.2), 50); }
    else if (i === 4) { FR.forEach((f, k) => { f.g.visible = true; if (t > FT(k)) { f.b.material = f.hd.material = f.lit; const s = lerp(1.25, 1, clamp((t - FT(k)) / .3)); f.g.scale.setScalar(s); } else f.g.scale.setScalar(1); });
      setCam(V(3.4 - 1.5, 3.4 + u * .2, -2.6 + 6.4), V(3.4, 1.6, -2.6), 50); }
    else { const k = eio(clamp(u / 3)); setCam(V(lerp(0, -.6, k), lerp(2.4, 2.2, k), lerp(5.4, 4.6, k)), V(1.2, 2, -2.6), 52); }
    coinFx(t, cl); return i; }

  // ———————————————— 2D overlays ————————————————
  const G = []; L.forEach(l => { let cur = []; l.words.forEach((w, k) => { cur.push(w); if (/[.,:!?…]$/.test(w.w) || cur.length >= 3 || k === l.words.length - 1) { G.push(cur); cur = []; } }); });
  function caption(t, y = 1560) { const g = G.find((g, i) => t >= g[0].t0 - .04 && t < (G[i + 1] ? Math.min(G[i + 1][0].t0 - .04, g[g.length - 1].t1 + .6) : g[g.length - 1].t1 + .6)); if (!g) return;
    const px = 86, ws = g.map(w => w.w.replace(/\.\.\.$/, '…')); X.save(); X.font = `700 ${px}px 'Fredoka'`; X.textBaseline = 'middle';
    const spc = px * .28, wd = ws.map(s => X.measureText(s).width), tot = wd.reduce((a, b) => a + b, 0) + spc * (ws.length - 1), sc = Math.min(1, 960 / tot); X.translate(540, y); X.scale(sc, sc); let x = -tot / 2;
    ws.forEach((s, i) => { const on = t >= g[i].t0 - .03, k = on ? clamp((t - g[i].t0 + .03) / .12) : 0, key = KEY.test(clean(g[i].w));
      X.save(); X.translate(x + wd[i] / 2, (1 - eo(k)) * 14); X.globalAlpha = on ? lerp(.35, 1, k) : .35; X.textAlign = 'center'; X.shadowColor = 'rgba(0,0,0,.9)'; X.shadowBlur = 18; X.shadowOffsetY = 6;
      X.fillStyle = key && on ? PINK : '#fff'; X.fillText(s, 0, 0); X.restore(); x += wd[i] + spc; }); X.restore(); }
  function chip(t, t0, s, bg, y = 260, px = 50, t1 = 1e9) { const a = sp(t, t0, 10, .5); if (a <= 0 || t > t1) return; grp(540, y, lerp(.5, 1, clamp(a)), 0, clamp(a * 3), () => { X.font = `700 ${px}px 'Fredoka'`; const w = X.measureText(s).width + px * 1.4;
    X.save(); X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 30; X.fillStyle = bg; X.beginPath(); X.roundRect(-w / 2, -px * .85, w, px * 1.7, px * .85); X.fill(); X.restore(); tx(s, 0, 4, px, '#fff', 'Fredoka', 700); }); }
  function plate(t, t0, x, y, w, hh, fn, rot = -.03) { const a = sp(t, t0, 9, .45); if (a <= 0) return; grp(x, y, lerp(.3, 1, clamp(a)), rot, clamp(a * 3), () => { X.save(); X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 40; X.fillStyle = 'rgba(16,10,30,.86)'; X.beginPath(); X.roundRect(-w / 2, -hh / 2, w, hh, 40); X.fill(); X.restore(); fn(); }); }
  function codeScreen(t) { X.fillStyle = '#f4f4f6'; X.fillRect(-200, -380, 400, 760); X.fillStyle = '#6d4bff'; X.fillRect(-200, -380, 400, 110); tx('La banca ???', 0, -322, 40, '#fff', 'Fredoka', 700); tx('Codice amico', 0, -200, 32, '#6a6a78', 'Fredoka', 600);
    X.strokeStyle = t > S.cod ? '#6d4bff' : '#b8b8c4'; X.lineWidth = 5; X.strokeRect(-170, -160, 340, 80); const n = clamp(Math.floor((t - S.cod) / .05), 0, CODE.length); tx(CODE.slice(0, n), 0, -118, 30, '#1d1d24', 'JB Mono', 700);
    const ok = n >= CODE.length; X.fillStyle = ok ? '#16a34a' : '#c9c9d2'; X.beginPath(); X.roundRect(-170, -40, 340, 80, 40); X.fill(); tx(ok ? 'CONTINUA ✓' : 'CONTINUA', 0, 2, 34, '#fff', 'Fredoka', 700); tx('Acquisto ≥ 10 €', 0, 120, 30, '#6a6a78', 'Fredoka', 600); }
  function overlay(t, i) {
    if (i === 0) { chip(t, .1, '🎄 DOPO I REGALI DI NATALE…', '#c4122f', 260, 48, S.c50 - .1); if (t > S.dieci - .1 && t < S.c50 - .1) chip(t, S.dieci - .1, 'IN TASCA: 10 €', '#2b2b33', 400, 56);
      if (t > S.c50 - .05) { plate(t, S.c50 - .05, 540, 400, 560, 230, () => glow('#22c55e', 50, () => odo(count(t, S.c50 - .05, .6, 10, 50), 0, 0, 170, GREEN, { pre: '' }))); burst(t, S.c50 + .1, 540, 400, 40, [GOLD, '#fff2b0', GREEN, '#fff'], 900, 4); } }
    if (i === 1) { chip(t, S.ban - .1, 'ESISTE UNA BANCA…', '#6d4bff', 260, 54); const a = eio(clamp((t - CUT[1] - .1) / .45)); if (a > 0) phone(lerp(1400, 720, a), 950, .9, () => codeScreen(t), -.05); }
    if (i === 2) { chip(t, CUT[2], 'ACQUISTO ≥ 10 €', '#1d1d24', 260, 54); if (t > S.g50 - .05) plate(t, S.g50 - .05, 540, 520, 760, 300, () => { tx('Movimenti', -300, -95, 44, '#fff', 'Fredoka', 700, 'left'); tx('Acquisto', -300, -10, 40, '#d0d0dc', 'Fredoka', 600, 'left'); tx('-10,00 €', 300, -10, 46, '#ff6b6b', 'Fredoka', 700, 'right');
        tx('Codice amico', -300, 80, 40, '#d0d0dc', 'Fredoka', 600, 'left'); tx('+50,00 €', 300, 80, 50, GREEN, 'Fredoka', 700, 'right'); }); }
    if (i === 3) { chip(t, CUT[3], 'NATALE SALVATO 🎁', '#c4122f', 260, 56); if (t > S.qua - .1) plate(t, S.qua - .1, 540, 520, 600, 260, () => glow('#22c55e', 50, () => odo(count(t, S.qua - .1, .5, 0, 40), 0, 0, 160, GREEN, { pre: '+' }))); }
    if (i === 4) { chip(t, FT(0), '+50 € PER OGNI AMICO', '#16a34a', 260, 54); FR.forEach((f, k) => { if (t < FT(k)) return; const v = V(); f.hd.getWorldPosition(v); v.y += .55; const p = v.project(cam), x = (p.x + 1) / 2 * W, y = (1 - p.y) / 2 * H;
        popIn(t, FT(k), x, y, () => { X.fillStyle = '#16a34a'; X.beginPath(); X.roundRect(-90, -38, 180, 76, 38); X.fill(); tx('+50 €', 0, 3, 44, '#fff', 'Fredoka', 700); }); }); }
    if (i === 5) { plate(t, CUT[5] + .05, 540, 560, 900, 210, () => { tx('CODICE AMICO', 0, -60, 32, '#b8b0d8', 'Fredoka', 600); const n = clamp(Math.floor((t - CUT[5] - .15) / .05), 0, CODE.length); tx(CODE.slice(0, n), 0, 22, 76, '#fff', 'JB Mono', 700); }, 0);
      if (t > S.info - .25) popIn(t, S.info - .25, 540, 860, () => { X.fillStyle = '#fff'; X.beginPath(); X.roundRect(-340, -66, 680, 132, 66); X.fill(); tx('💬', -280, 4, 52, '#000', 'Fredoka', 700); const n = clamp(Math.floor((t - S.info) / .08), 0, 4); tx('INFO'.slice(0, n) + ((t * 2) % 1 < .5 ? '|' : ''), -190, 6, 60, '#1d1d24', 'JB Mono', 700, 'left');
        X.fillStyle = '#fe2c55'; X.beginPath(); X.roundRect(190, -44, 120, 88, 44); X.fill(); tx('➤', 250, 4, 40, '#fff', 'Fredoka', 700); }); }
  }
  function render(t) { const i = shot(t); R.render(scene, cam); X.setTransform(SC, 0, 0, SC, 0, 0); X.clearRect(0, 0, W, H); X.globalAlpha = 1;
    const tr = t - CUT[i]; if (i > 0 && tr < .2) { X.fillStyle = `rgba(255,255,255,${(1 - tr / .2) * .35})`; X.fillRect(0, 0, W, H); }
    overlay(t, i); const vg = X.createRadialGradient(540, 960, 520, 540, 960, 1250); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.5)'); X.fillStyle = vg; X.fillRect(0, 0, W, H);
    caption(t, i === 5 ? 1250 : 1580); grainFx(t); }

  const EV = [], at = (t, type, v) => EV.push({ t: +t.toFixed(3), type, ...(v !== undefined ? { v } : {}) });
  at(0, 'amb_hide'); at(0, 'boom', .5); at(S.reg, 'rustle'); at(S.dieci - .1, 'pop'); at(S.c50 - .3, 'riser', .5); at(S.c50 - .05, 'shimmer'); at(S.c50, 'coins'); at(S.c50 + .1, 'boom', .6);
  CUT.slice(1).forEach(x => at(x, 'whoosh')); at(S.ban - .1, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(S.cod + k * .05, 'tick', .5); at(S.cod + CODE.length * .05, 'coin');
  at(S.pag - .2, 'riser', .4); at(S.carta + .1, 'beep'); at(S.carta + .15, 'coin'); at(S.g50 - .05, 'pop'); at(S.g50, 'coins'); at(S.g50 + .1, 'boom', .5);
  for (let k = 0; k < 9; k++) at(CUT[3] + .15 + k * .08, 'pop', .35); at(CUT[3] + .3, 'coins'); at(S.qua - .1, 'shimmer'); for (let k = 0; k < 4; k++) { at(FT(k), 'pop'); at(FT(k) + .05, 'coin'); }
  at(CUT[5] + .05, 'pop'); at(S.info - .25, 'pop'); for (let k = 0; k < 4; k++) at(S.info + k * .08, 'tick', .5); at(S.info + .5, 'notif');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR, render, EV, TEXTS: () => [] });
  Promise.all(["700 40px 'Fredoka'", "600 40px 'Fredoka'", "40px 'Anton'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f, 'aÓ€'))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
