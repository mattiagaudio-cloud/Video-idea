// "Se hai solo dieci euro, come li trasformi in cinquanta?" — explainer-style three.js video (second-person hook, three failed attempts,
// then the real answer, then the multiplier). Bright tabletop world, camera always moving, centred word-by-word captions with the spoken word
// highlighted, small step badges ("TENTATIVO 1/3"), counters. The bank is never named; code on screen; comment CTA.
import * as THREE from 'three';
import { X, SC, clamp, lerp, eo, hash, TAU, sp, tx, grp, glow, popIn, grainFx, odo, count, burst, eio, phone } from './motion.js';
import { CODE } from './kit.js';

const HL = '#c8f53a', GREEN = '#22c55e', RED = '#ef4444', W = 1080, H = 1920;
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, DUR = TL.dur;
  const W_ = (i, re, k = 0) => { const m = L[i].words.filter(w => re.test(w.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
  const S = { c50: W_(0, /cinquanta/), h100: W_(0, /^Cento/), h500: W_(0, /Cinquecento/), h5k: W_(0, /cinquemila/), sal: W_(1, /salvadanaio/), rest: W_(1, /Restano/), inv: W_(2, /investi/), sen: W_(2, /Senza/), per: W_(2, /perderai/), cer: W_(2, /certamente/),
    all: L[3].t0, ban: W_(3, /Buddy/), cod: W_(3, /codice/), acq: W_(3, /acquisto/), carta: W_(3, /carta/), g50: W_(3, /cinquanta/),
    tuo: W_(4, /codice/), ami: W_(4, /amico/), alt: W_(4, /altri/), d10: W_(4, /Dieci/), c100: W_(4, /Cento/), c5k: W_(4, /cinquemila/), info: W_(5, /INFO/) };
  const CUT = [0, L[1].t0 - .08, L[2].t0 - .08, L[3].t0 - .08, S.acq - .25, L[4].t0 - .08, L[5].t0 - .08];

  // ———————————————— world ————————————————
  const gcv = document.getElementById('g'); gcv.width = innerWidth || W; gcv.height = innerHeight || H;
  const R = new THREE.WebGLRenderer({ canvas: gcv, antialias: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(gcv.width, gcv.height, false);
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#e9edf2'); scene.fog = new THREE.Fog('#e9edf2', 9, 26);
  const cam = new THREE.PerspectiveCamera(40, gcv.width / gcv.height, .02, 80);
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .55, metalness: 0, ...o });
  const mesh = (g, m, p = [0, 0, 0], parent = scene) => { const o = new THREE.Mesh(g, m); o.position.set(...p); o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
  const tex = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { t, c, g }; };
  scene.add(new THREE.HemisphereLight('#ffffff', '#b8a48c', 1.1));
  const sun = new THREE.DirectionalLight('#fff4e0', 2.6); sun.position.set(4, 9, 5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); sun.shadow.radius = 6; scene.add(sun);
  // table
  const wood = tex(1024, 1024, (g, w, h) => { g.fillStyle = '#c99a6b'; g.fillRect(0, 0, w, h); for (let k = 0; k < 9; k++) { g.fillStyle = k % 2 ? '#c29262' : '#cfa274'; g.fillRect(0, k * 114, w, 112); g.fillStyle = 'rgba(80,45,20,.25)'; g.fillRect(0, k * 114 + 112, w, 2); }
    g.strokeStyle = 'rgba(110,65,30,.18)'; g.lineWidth = 2; for (let k = 0; k < 140; k++) { const y = hash(k) * h; g.beginPath(); g.moveTo(0, y); for (let x = 0; x < w; x += 40) g.lineTo(x, y + Math.sin(x / 90 + k) * 6); g.stroke(); } });
  wood.t.wrapS = wood.t.wrapT = THREE.RepeatWrapping; wood.t.repeat.set(4, 4);
  mesh(new THREE.BoxGeometry(34, .4, 34), M('#ffffff', { map: wood.t, roughness: .6 }), [0, -.2, 0]);
  // note
  const noteTex = (v, c1, c2, c3) => tex(512, 256, (g, w, h) => { g.fillStyle = c1; g.fillRect(0, 0, w, h); g.fillStyle = c2; g.fillRect(14, 14, w - 28, h - 28); g.strokeStyle = c3; g.lineWidth = 4; for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(360, 128, 30 + k * 14, 0, TAU); g.stroke(); }
    g.fillStyle = c3; g.font = 'bold 150px Anton, Impact'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(v, 140, 136); g.font = 'bold 42px Anton, Impact'; g.fillText('EURO', 360, 210); g.fillText(v, 450, 52); }).t;
  const T10 = noteTex('10', '#e98b5e', '#f7c9ab', '#b5532a'), T50 = noteTex('50', '#e0a33a', '#f6d88f', '#9a6510');
  const noteGeo = new THREE.PlaneGeometry(1.4, .7, 16, 1); { const p = noteGeo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / 1.4 + .5) * Math.PI) * .04); noteGeo.computeVertexNormals(); }
  const note = (t) => { const m = new THREE.Mesh(noteGeo, new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: .75, transparent: true })); m.castShadow = true; m.receiveShadow = true; scene.add(m); return m; };
  const N10 = note(T10), N50 = note(T50); const STACK = [...Array(14)].map(() => { const n = note(T50); n.visible = false; return n; });
  // piggy bank at (-4, 0, -2)
  const PIG = new THREE.Group(); PIG.position.set(-4.2, 0, -2.2); scene.add(PIG); const pink = M('#ff9fb5', { roughness: .3 });
  const body = mesh(new THREE.SphereGeometry(.8, 32, 24), pink, [0, .85, 0], PIG); body.scale.set(1.25, 1, 1);
  mesh(new THREE.CylinderGeometry(.26, .3, .28, 24), pink, [1.05, .85, 0], PIG).rotation.z = Math.PI / 2; [-.1, .1].forEach(z => mesh(new THREE.SphereGeometry(.05, 8, 6), M('#7a3a4a'), [1.2, .87, z], PIG));
  [[-.35, .32], [-.35, -.32], [.45, .32], [.45, -.32]].forEach(([x, z]) => mesh(new THREE.CylinderGeometry(.13, .15, .35, 12), pink, [x, .17, z], PIG));
  [-.3, .3].forEach(z => { const e = mesh(new THREE.ConeGeometry(.16, .3, 12), pink, [.55, 1.55, z], PIG); e.rotation.z = -.4; }); [-.22, .22].forEach(z => mesh(new THREE.SphereGeometry(.06, 10, 8), M('#1d1d24'), [.85, 1.1, z], PIG));
  mesh(new THREE.BoxGeometry(.6, .04, .08), M('#3a1a24'), [0, 1.66, 0], PIG);
  // coffee + croissant at (4, 0, -2)
  const CAF = new THREE.Group(); CAF.position.set(4.2, 0, -2.2); scene.add(CAF); const white = M('#f7f7f5', { roughness: .25 });
  mesh(new THREE.CylinderGeometry(.75, .6, .08, 40), white, [0, .04, 0], CAF); mesh(new THREE.CylinderGeometry(.42, .32, .6, 40, 1, true), white, [0, .38, 0], CAF).material.side = THREE.DoubleSide;
  mesh(new THREE.CylinderGeometry(.32, .32, .02, 30), white, [0, .09, 0], CAF); const coffee = mesh(new THREE.CylinderGeometry(.39, .39, .02, 30), M('#5a3218', { roughness: .2 }), [0, .6, 0], CAF);
  mesh(new THREE.TorusGeometry(.17, .045, 10, 20, Math.PI * 1.3), white, [.46, .4, 0], CAF).rotation.z = -Math.PI * .65;
  const CRO = new THREE.Group(); CRO.position.set(.6, .02, 1.3); CAF.add(CRO); for (let k = 0; k < 7; k++) { const a = -1.2 + k * .4, s = 1 - Math.abs(k - 3) * .2; const seg = mesh(new THREE.SphereGeometry(.28 * s, 16, 12), M('#d38a3a', { roughness: .45 }), [Math.cos(a) * .55, .2 * s, Math.sin(a) * .55 - .4], CRO); seg.scale.set(1, .8, 1.25); seg.rotation.y = -a; }
  // investment chart at (4.2, 0, -2.2): dark board with grid, floating candles, price line, crack in the table
  const CH = new THREE.Group(); CH.position.set(4.2, 0, -2.6); scene.add(CH);
  const grid = tex(1024, 640, (g, w, h) => { g.fillStyle = '#0d1424'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,150,200,.18)'; g.lineWidth = 2; for (let x = 0; x < w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.fillStyle = 'rgba(160,180,220,.6)'; g.font = 'bold 34px monospace'; g.fillText('MERCATO', 30, 50); });
  mesh(new THREE.BoxGeometry(7.4, 4.4, .12), M('#ffffff', { map: grid.t, roughness: .3, emissive: '#0a1020', emissiveMap: grid.t, emissiveIntensity: .6 }), [0, 2.35, -.4], CH); mesh(new THREE.BoxGeometry(7.6, .14, .5), M('#1d2433'), [0, .07, -.4], CH);
  const PR = [1, 1.07, 1.03, 1.16, 1.24, 1.2, 1.33, 1.42, 1.5, 1.28, 1.02, .78, .84, .55, .38, .24, .13, .06], NU = 9, NC = PR.length;
  const cy = v => .35 + v * 2.2, cx = k => -3.1 + k * .36;
  const cGreen = new THREE.MeshStandardMaterial({ color: '#22c55e', emissive: '#0f6e33', roughness: .3 }), cRed = new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#7a1414', roughness: .3 });
  const CND = PR.map((v, k) => { const pv = k ? PR[k - 1] : v * .96, up = v >= pv, lo = Math.min(v, pv), hi = Math.max(v, pv), g = new THREE.Group(); g.position.set(cx(k), 0, 0); CH.add(g);
    const b = mesh(new THREE.BoxGeometry(.24, Math.max(.05, (hi - lo) * 2.2), .24), up ? cGreen : cRed, [0, (cy(lo) + cy(hi)) / 2, 0], g); const wk = mesh(new THREE.BoxGeometry(.04, (hi - lo) * 2.2 + .3, .04), up ? cGreen : cRed, [0, (cy(lo) + cy(hi)) / 2, 0], g); return { g, up, v }; });
  const lineM = new THREE.MeshBasicMaterial({ color: '#ffffff' }); const SEGS = PR.slice(1).map((v, k) => { const a = new THREE.Vector3(cx(k), cy(PR[k]), .2), b = new THREE.Vector3(cx(k + 1), cy(v), .2), m = mesh(new THREE.CylinderGeometry(.03, .03, a.distanceTo(b), 8), lineM, [0, 0, 0], CH);
    m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); m.castShadow = false; return m; });
  const HOLE = mesh(new THREE.CylinderGeometry(.6, .6, .02, 32), new THREE.MeshBasicMaterial({ color: '#050505' }), [2.6, .005, 1.1], CH); HOLE.castShadow = false;
  const cand = t => { if (t < S.inv) return -1; if (t < S.sen) return Math.min(NU - 1, Math.floor((t - S.inv) / ((S.sen - S.inv) / NU))); return Math.min(NC - 1, NU - 1 + Math.floor((t - S.sen) / ((S.cer - S.sen + .2) / (NC - NU)))); };
  // friend mannequin at (0, 0, -6)
  const FRI = new THREE.Group(); FRI.position.set(1.5, 0, -4.5); scene.add(FRI); const gm = M('#8a93a6', { roughness: .4 });
  mesh(new THREE.CapsuleGeometry(.32, .9, 6, 14), gm, [0, 1.05, 0], FRI); mesh(new THREE.SphereGeometry(.28, 20, 14), gm, [0, 2.0, 0], FRI); const legs = [-.15, .15].map(x => mesh(new THREE.CapsuleGeometry(.11, .5, 4, 8), gm, [x, .35, 0], FRI));
  // phone lying at (0,0,1.5)
  const scrT = tex(512, 1024, () => {}); const PH = new THREE.Group(); PH.position.set(-1.6, 0, 1.8); PH.rotation.y = .25; scene.add(PH);
  mesh(new THREE.BoxGeometry(1, .07, 2), M('#15161a', { metalness: .4, roughness: .3 }), [0, .035, 0], PH); const scr = mesh(new THREE.PlaneGeometry(.92, 1.9), new THREE.MeshBasicMaterial({ map: scrT.t }), [0, .072, 0], PH); scr.rotation.x = -Math.PI / 2;
  function drawScreen(t) { const g = scrT.g; g.fillStyle = '#f4f4f6'; g.fillRect(0, 0, 512, 1024); g.fillStyle = '#6d4bff'; g.fillRect(0, 0, 512, 170); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 50px Fredoka, sans-serif'; g.fillText('Buddy', 256, 100);
    g.fillStyle = '#6a6a78'; g.font = '600 40px Fredoka, sans-serif'; g.fillText('Codice amico', 256, 300); g.strokeStyle = t > S.cod ? '#6d4bff' : '#b8b8c4'; g.lineWidth = 6; g.strokeRect(40, 340, 432, 100);
    const n = clamp(Math.floor((t - S.cod) / .045), 0, CODE.length); g.fillStyle = '#1d1d24'; g.font = 'bold 40px monospace'; g.fillText(CODE.slice(0, n), 256, 392); const ok = n >= CODE.length;
    g.fillStyle = ok ? '#16a34a' : '#c9c9d2'; g.beginPath(); g.roundRect(40, 500, 432, 100, 50); g.fill(); g.fillStyle = '#fff'; g.font = 'bold 42px Fredoka, sans-serif'; g.fillText(ok ? 'CONTINUA ✓' : 'CONTINUA', 256, 552);
    g.fillStyle = '#6a6a78'; g.font = '600 36px Fredoka, sans-serif'; g.fillText('Acquisto ≥ 10 €', 256, 700); scrT.t.needsUpdate = true; }
  // POS at (2, 0, 2)
  const posS = tex(256, 320, () => {}); const POS = new THREE.Group(); POS.position.set(1.8, 0, 1.6); POS.rotation.y = -.35; scene.add(POS);
  mesh(new THREE.BoxGeometry(.9, .22, 1.5), M('#24272e', { roughness: .4 }), [0, .11, 0], POS); const pscr = mesh(new THREE.PlaneGeometry(.72, .9), new THREE.MeshBasicMaterial({ map: posS.t }), [0, .225, -.25], POS); pscr.rotation.x = -Math.PI / 2;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) mesh(new THREE.BoxGeometry(.18, .04, .12), M('#3a3f4c'), [-.22 + c * .22, .23, .32 + r * .16], POS);
  function posScreen(ok) { const g = posS.g; g.fillStyle = ok ? '#16a34a' : '#0f1720'; g.fillRect(0, 0, 256, 320); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (ok) { g.lineWidth = 18; g.strokeStyle = '#fff'; g.lineCap = 'round'; g.beginPath(); g.moveTo(80, 150); g.lineTo(115, 190); g.lineTo(180, 110); g.stroke(); g.font = 'bold 44px Fredoka, sans-serif'; g.fillText('PAGATO', 128, 250); }
    else { g.font = 'bold 28px Fredoka, sans-serif'; g.fillStyle = '#9fb3c8'; g.fillText('TOTALE', 128, 70); g.fillStyle = '#fff'; g.font = 'bold 52px monospace'; g.fillText('10,00 €', 128, 130); g.strokeStyle = '#fff'; g.lineWidth = 6; [22, 40, 58].forEach(r => { g.beginPath(); g.arc(110, 230, r, -.7, .7); g.stroke(); }); }
    posS.t.needsUpdate = true; }
  const CARD = new THREE.Group(); scene.add(CARD); mesh(new THREE.BoxGeometry(.86, .03, .54), new THREE.MeshStandardMaterial({ color: '#7b5cff', metalness: .6, roughness: .3 }), [0, 0, 0], CARD); mesh(new THREE.BoxGeometry(.14, .035, .1), M('#d4b24a', { metalness: .9, roughness: .3 }), [-.22, .005, .06], CARD);
  // coins
  const coins = new THREE.InstancedMesh(new THREE.CylinderGeometry(.11, .11, .025, 20), new THREE.MeshStandardMaterial({ color: '#ffc94d', metalness: .9, roughness: .25, emissive: '#3a2400' }), 80); coins.castShadow = true; scene.add(coins); const dm = new THREE.Object3D();
  function coinFx(t, list) { let n = 0; for (const [t0, o, cnt, pw] of list) for (let k = 0; k < cnt && n < 80; k++, n++) { const u = t - t0 - k * .008; if (u < 0 || u > 2.5) dm.scale.setScalar(0); else { const a = hash(k + t0) * TAU, s_ = pw * (.4 + hash(k * 3 + t0) * .8), vy = 2.5 + hash(k * 5) * 2.5;
        dm.position.set(o.x + Math.cos(a) * s_ * u, Math.max(.015, o.y + vy * u - 4.9 * u * u), o.z + Math.sin(a) * s_ * u); dm.rotation.set(u * 9 + k, u * 5, 0); dm.scale.setScalar(1); } dm.updateMatrix(); coins.setMatrixAt(n, dm.matrix); }
    for (; n < 80; n++) { dm.scale.setScalar(0); dm.updateMatrix(); coins.setMatrixAt(n, dm.matrix); } coins.instanceMatrix.needsUpdate = true; }
  // 100 pawns (friends) grid at (0,0,8)
  const PW = new THREE.Group(); PW.position.set(0, 0, 7.5); scene.add(PW);
  const pawnGeo = new THREE.LatheGeometry([[0, 0], [.2, 0], [.2, .05], [.13, .1], [.08, .3], [.1, .34], [.06, .36], [0, .5]].map(([x, y]) => new THREE.Vector2(x, y)).concat([new THREE.Vector2(0, .5)]), 20);
  const headGeo = new THREE.SphereGeometry(.1, 14, 10); const pawnOff = M('#9aa1ae', { roughness: .4 }), pawnOn = M('#22c55e', { roughness: .3, emissive: '#0d5a2a' });
  const PAWNS = []; for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) { const g = new THREE.Group(); g.position.set((c - 4.5) * .55, 0, (r - 4.5) * .55); PW.add(g); const b = mesh(pawnGeo, pawnOff, [0, 0, 0], g), h = mesh(headGeo, pawnOff, [0, .55, 0], g); PAWNS.push({ g, b, h, d: Math.hypot(c - 4.5, r - 4.5) }); }
  PAWNS.sort((a, b) => a.d - b.d);

  // ———————————————— shots ————————————————
  const V = (a, b, c) => new THREE.Vector3(a, b, c);
  function setCam(p, l, fov = 40) { cam.position.copy(p); cam.lookAt(l); if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
  const lit = (n) => PAWNS.forEach((p, k) => { const on = k < n; p.b.material = p.h.material = on ? pawnOn : pawnOff; });
  let money = 10;
  function shot(t) { let i = 0; for (let k = 0; k < CUT.length; k++) if (t >= CUT[k]) i = k; const u = t - CUT[i];
    PIG.visible = i !== 2; CAF.visible = false; CH.visible = i === 2; N10.visible = true; N50.visible = false; N10.material.opacity = 1; N10.scale.setScalar(1); CARD.visible = false; posScreen(false); STACK.forEach(n => n.visible = false); lit(0); FRI.position.set(1.5, 0, -4.5); FRI.rotation.y = 0; FRI.visible = false; legs.forEach(l => l.rotation.x = 0);
    let cl = [];
    if (i === 0) { N10.position.set(0, .03, 0); N10.rotation.set(-Math.PI / 2, 0, .15 + t * .03); const q = eio(clamp((t - S.c50 + .1) / .4)); N50.visible = q > 0; N50.material.opacity = q; N50.position.set(.9, .04 + (1 - q) * .3, .9); N50.rotation.set(-Math.PI / 2, 0, -.2);
      const nS = t < S.h100 ? 0 : t < S.h500 ? 1 : t < S.h5k ? 4 : 14, tS = t < S.h500 ? S.h100 : t < S.h5k ? S.h500 : S.h5k; STACK.forEach((n, k) => { if (k >= nS) return; const kk = k - (nS === 1 ? 0 : nS === 4 ? 1 : 4), d = eio(clamp((t - tS - Math.max(0, kk) * .03) / .3)); n.visible = true; n.material.opacity = 1; n.position.set(.9 + Math.sin(k * 2.3) * .12, .05 + (k + 1) * .02 + (1 - d) * .8, .9 + Math.cos(k * 1.7) * .1); n.rotation.set(-Math.PI / 2, 0, -.2 + Math.sin(k * 3.1) * .25); });
      const k = eio(clamp(t / 6.5)); setCam(V(lerp(.6, 1.4, k), lerp(1.6, 2.7, k), lerp(1.4, 2.6, k)), V(.3 * k, 0, .3 * k), 40); }
    else if (i === 1) { const p = PIG.position, k = eio(clamp((t - S.sal) / .7)); N10.position.set(p.x + lerp(-.2, 0, k), lerp(2.6, 1.7, k), p.z); N10.rotation.set(0, Math.PI / 2, Math.PI / 2); N10.scale.setScalar(.7); N10.visible = k < .98;
      PIG.rotation.y = .5 + Math.sin(t * 2) * .05; if (t > S.sal + .7) { PIG.position.y = Math.abs(Math.sin((t - S.sal - .7) * 18)) * .05 * Math.max(0, 1 - (t - S.sal - .7) * 2); }
      const a = 1.0 + u * .12; setCam(V(p.x + Math.cos(a) * 6, 2.8, p.z + Math.sin(a) * 6), V(p.x, .9, p.z), 40); money = 10; }
    else if (i === 2) { PIG.position.y = 0; const n = cand(t); CND.forEach((c, k) => { const on = k <= n, a = on ? eio(clamp((t - (k < NU ? S.inv + k * (S.sen - S.inv) / NU : S.sen + (k - NU + 1) * (S.cer - S.sen + .2) / (NC - NU))) / .12 + 1)) : 0; c.g.visible = on; c.g.scale.set(1, Math.max(.01, a), 1); });
      SEGS.forEach((m, k) => m.visible = k < n); const cur = n < 0 ? 0 : n, v = PR[cur], crash = t > S.sen, fall = clamp((t - S.per) / .8);
      const tip = new THREE.Vector3(CH.position.x + cx(cur), cy(v) + .45, CH.position.z + .3);
      if (!crash) { N10.position.copy(tip); N10.rotation.set(-1.1, 0, Math.sin(t * 8) * .1); N10.scale.setScalar(.85); }
      else { const d = eio(clamp((t - S.sen) / (S.per - S.sen + .3))); N10.position.set(lerp(tip.x, CH.position.x + 2.6, fall), fall > 0 ? lerp(tip.y, -.4, fall * fall) : tip.y, lerp(tip.z, CH.position.z + 1.1, fall)); N10.rotation.set(-1.1 + t * 4 * d, t * 3 * d, t * 5 * d); N10.scale.setScalar(.85 * (1 - .75 * fall)); N10.material.opacity = 1 - fall * .6; }
      HOLE.scale.setScalar(eio(clamp((t - S.per + .2) / .35))); HOLE.visible = t > S.per - .2;
      const sh = crash ? Math.sin(t * 60) * .04 * clamp(1 - (t - S.sen) * .8) : 0; const fx = CH.position.x + cx(cur) * .75;
      setCam(V(fx + .9 + sh, 2.7 + (crash ? -.4 * fall : .1 * u), CH.position.z + 9), V(fx + .1, crash ? lerp(2.3, 1.3, eio(clamp((t - S.sen) / 1.6))) : 2.5, CH.position.z), 46); money = Math.max(0, 10 * v); }
    else if (i === 3) { N10.visible = false; drawScreen(t); const p = PH.position; const k = eio(clamp(u / 4)); setCam(V(p.x + lerp(1.1, .7, k), lerp(3.6, 3.0, k), p.z + lerp(2.2, 1.6, k)), V(p.x, 0, p.z - .1), 40); }
    else if (i === 4) { N10.visible = false; drawScreen(t); const p = POS.position, ok = t > S.carta + .05, k = eio(clamp((t - S.acq) / .7)); CARD.visible = true; const bk = eio(clamp((t - S.carta - .3) / .4));
      CARD.position.set(lerp(p.x - 1.5, p.x - .05, k) - bk * .4, lerp(1.4, .55, k) + bk * .4, lerp(p.z + 1, p.z - .2, k)); CARD.rotation.set(-.15 * k, -.35, Math.sin(t * 3) * .05 * (1 - k));
      if (ok) { posScreen(true); cl.push([S.carta + .05, V(p.x, .5, p.z - .2), 14, .9]); }
      const q = eio(clamp((t - S.g50 + .05) / .45)); N50.visible = q > 0; N50.material.opacity = 1; N50.position.set(p.x - 1.3, .05 + (1 - q) * 1.2, p.z + .5); N50.rotation.set(-Math.PI / 2, 0, .35 + (1 - q) * 2); if (t > S.g50) cl.push([S.g50, V(p.x - 1.3, .3, p.z + .2), 22, .8]);
      setCam(V(p.x + .3, 2.3 + u * .05, p.z + 2.6), V(p.x - .5, .2, p.z), lerp(42, 38, eio(clamp(u / 3)))); }
    else if (i === 5) { N10.visible = false; const n = t < S.ami ? 0 : t < S.d10 ? 1 : t < S.c100 ? Math.min(10, 1 + Math.floor((t - S.d10) / .06)) : Math.min(100, 10 + Math.floor((t - S.c100) / .012)); lit(n);
      PAWNS.forEach((p, k) => { const on = k < n; p.g.position.y = on ? Math.max(0, .25 * Math.sin(Math.min(1, (t - (k === 0 ? S.ami : k < 10 ? S.d10 + (k - 1) * .06 : S.c100 + (k - 10) * .012)) * 4) * Math.PI)) : 0; });
      const z = t < S.d10 ? 0 : t < S.c100 ? eio(clamp((t - S.d10) / .8)) * .45 : .45 + eio(clamp((t - S.c100) / 1.4)) * .55; const c = PW.position;
      setCam(V(c.x + lerp(.8, 2, z), lerp(2.2, 7.5, z), c.z + lerp(2.4, 5.4, z)), V(c.x + lerp(.15, 0, z), 0, c.z + lerp(.15, 0, z)), 40); }
    else { N10.visible = false; lit(100); const c = PW.position; setCam(V(c.x + 2 - u * .2, 7.5, c.z + 5.4), V(c.x, 0, c.z), 40); }
    coinFx(t, cl); return i; }

  // ———————————————— 2D overlays ————————————————
  const clean = s => s.replace(/[.,:;!?…]+$/, '');
  const G = []; L.forEach(l => { let cur = []; l.words.forEach((w, k) => { cur.push(w); if (/[.,:!?…]$/.test(w.w) || cur.length >= 3 || k === l.words.length - 1) { G.push(cur); cur = []; } }); });
  function caption(t, y) { const gi = G.findIndex((g, i) => t >= g[0].t0 - .04 && t < (G[i + 1] ? Math.min(G[i + 1][0].t0 - .04, g[g.length - 1].t1 + .5) : g[g.length - 1].t1 + .5)); if (gi < 0) return; const g = G[gi];
    const px = 92, ws = g.map(w => w.w.replace(/\.\.\.$/, '…')); X.save(); X.font = `700 ${px}px 'Fredoka'`; X.textBaseline = 'middle';
    const spc = px * .34, wd = ws.map(s => X.measureText(s).width), tot = wd.reduce((a, b) => a + b, 0) + spc * (ws.length - 1), sc = Math.min(1, 960 / tot); X.translate(540, y); X.scale(sc, sc); let x = -tot / 2;
    ws.forEach((s, i) => { const cur = t >= g[i].t0 - .03 && (i === g.length - 1 || t < g[i + 1].t0 - .03), k = clamp((t - g[i].t0 + .03) / .1);
      X.save(); X.translate(x + wd[i] / 2, 0); X.scale(cur ? lerp(1.1, 1.04, k) : 1, cur ? lerp(1.1, 1.04, k) : 1); X.textAlign = 'center'; X.lineJoin = 'round'; X.lineWidth = 16; X.strokeStyle = 'rgba(0,0,0,.85)'; X.strokeText(s, 0, 0);
      X.fillStyle = cur ? HL : '#fff'; X.fillText(s, 0, 0); X.restore(); x += wd[i] + spc; }); X.restore(); }
  function badge(t, t0, s, bg, y = 330, px = 46, t1 = 1e9, fg = '#fff') { px *= 1.35; return badge_(t, t0, s, bg, y, px, t1, fg); }
  function badge_(t, t0, s, bg, y = 330, px = 46, t1 = 1e9, fg = '#fff') { const a = sp(t, t0, 12, .5); if (a <= 0 || t > t1) return; grp(540, y, lerp(.6, 1, clamp(a)), 0, clamp(a * 3), () => { X.font = `700 ${px}px 'Fredoka'`; const w = X.measureText(s).width + px * 1.2;
    X.save(); X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 24; X.shadowOffsetY = 8; X.fillStyle = bg; X.beginPath(); X.roundRect(-w / 2, -px * .8, w, px * 1.6, 18); X.fill(); X.restore(); tx(s, 0, 3, px, fg, 'Fredoka', 700); }); }
  function counter(t, v, col, x = 540, y = 540) { X.save(); X.shadowColor = 'rgba(0,0,0,.3)'; X.shadowBlur = 30; X.fillStyle = 'rgba(20,22,28,.88)'; X.beginPath(); X.roundRect(x - 250, y - 90, 500, 180, 36); X.fill(); X.restore(); odo(v, x, y, 136, col); }
  function cross(t, t0, x = 540, y = 760) { const a = clamp((t - t0) / .18); if (a <= 0) return; X.save(); X.translate(x, y); X.rotate(-.1); X.strokeStyle = RED; X.lineWidth = 34; X.lineCap = 'round'; X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 20;
    X.beginPath(); X.moveTo(-130, -130); X.lineTo(lerp(-130, 130, clamp(a * 2)), lerp(-130, 130, clamp(a * 2))); X.stroke(); if (a > .5) { X.beginPath(); X.moveTo(130, -130); X.lineTo(lerp(130, -130, clamp(a * 2 - 1)), lerp(-130, 130, clamp(a * 2 - 1))); X.stroke(); } X.restore(); }
  function overlay(t, i) {
    if (i === 0) { const hv = t < S.c50 ? null : t < S.h100 ? 50 : t < S.h500 ? 100 : t < S.h5k ? 500 : 5000; badge(t, .2, hv ? '10 €  →  ?' : '10 €  →  50 € ?', '#1d1d24', 330, 52);
      if (hv) { const tk = hv === 50 ? S.c50 : hv === 100 ? S.h100 : hv === 500 ? S.h500 : S.h5k; grp(540, 560, lerp(1.25, 1, clamp((t - tk) / .15)), 0, 1, () => counter(t, hv, hv === 5000 ? '#ffc94d' : GREEN, 0, 0)); burst(t, tk, 540, 560, hv === 5000 ? 46 : 22, ['#ffc94d', '#fff2b0', GREEN, '#fff'], hv === 5000 ? 1000 : 600, hv); } }
    if (i === 1) { badge(t, CUT[1], 'TENTATIVO 1/3', '#ffffff', 330, 44, 1e9, '#1d1d24'); counter(t, 10, '#fff'); if (t > S.rest) cross(t, S.rest + .1); }
    if (i === 2) { badge(t, CUT[2], 'TENTATIVO 2/3', '#ffffff', 330, 44, 1e9, '#1d1d24'); const crash = t > S.sen; counter(t, Math.round(money), crash ? RED : GREEN);
      if (t > S.inv + .1 && !crash) badge(t, S.inv + .1, '📈 +' + Math.round((money / 10 - 1) * 100) + '%', GREEN, 720, 40);
      if (crash) { const pc = Math.round((money / 10 - 1) * 100); badge(t, S.sen, (pc >= 0 ? '📉 +' : '📉 ') + pc + '%', RED, 720, 40); } if (crash && t - S.sen < .25) { X.fillStyle = `rgba(239,68,68,${(1 - (t - S.sen) / .25) * .35})`; X.fillRect(0, 0, W, H); }
      if (t > S.cer + .1) cross(t, S.cer + .1); }
    if (i === 3) { badge(t, CUT[3], '✓ TENTATIVO 3/3', GREEN, 330, 52); if (t > S.ban - .1) badge(t, S.ban - .1, 'CONTO BUDDY UNICREDIT', '#6d4bff', 450, 40); }
    if (i === 4) { badge(t, CUT[4], 'ACQUISTO ≥ 10 €', '#1d1d24', 330, 48); if (t > S.g50 - .05) { grp(540, 520, 1, 0, 1, () => {}); counter(t, count(t, S.g50 - .05, .5, 0, 50), GREEN); burst(t, S.g50 + .05, 540, 520, 34, ['#ffc94d', '#fff2b0', GREEN, '#fff'], 800, 2); } }
    if (i === 5) { badge(t, CUT[5], 'IL TUO CODICE', '#6d4bff', 330, 48); const v = t < S.alt ? 50 : t < S.d10 ? 50 : t < S.c100 ? count(t, S.d10, .5, 50, 500) : count(t, S.c100, 1.6, 500, 5000);
      const n = t < S.ami ? 0 : t < S.d10 ? 1 : t < S.c100 ? 10 : Math.min(100, 10 + Math.floor((t - S.c100) / .012)); if (t > S.ami) { counter(t, v, GREEN); badge(t, S.ami, `👥 ${n} ${n === 1 ? 'AMICO' : 'AMICI'}`, '#ffffff', 720, 42, 1e9, '#1d1d24'); }
      if (t > S.c5k) burst(t, S.c5k, 540, 500, 44, ['#ffc94d', '#fff2b0', GREEN, '#fff'], 1000, 7); }
    if (i === 6) { const a = sp(t, CUT[6], 9, .45); grp(540, 520, lerp(.4, 1, clamp(a)), 0, clamp(a * 3), () => { X.save(); X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 40; X.fillStyle = '#fff'; X.beginPath(); X.roundRect(-440, -110, 880, 220, 36); X.fill(); X.restore();
        tx('CODICE AMICO', 0, -58, 32, '#6a6a78', 'Fredoka', 600); const n = clamp(Math.floor((t - CUT[6] - .15) / .045), 0, CODE.length); tx(CODE.slice(0, n), 0, 26, 76, '#1d1d24', 'JB Mono', 700); });
      if (t > S.info - .25) popIn(t, S.info - .25, 540, 800, () => { X.save(); X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 30; X.fillStyle = '#fff'; X.beginPath(); X.roundRect(-340, -66, 680, 132, 66); X.fill(); X.restore(); tx('💬', -280, 4, 52, '#000', 'Fredoka', 700);
        const n = clamp(Math.floor((t - S.info) / .08), 0, 4); tx('INFO'.slice(0, n) + ((t * 2) % 1 < .5 ? '|' : ''), -190, 6, 60, '#1d1d24', 'JB Mono', 700, 'left'); X.fillStyle = '#fe2c55'; X.beginPath(); X.roundRect(190, -44, 120, 88, 44); X.fill(); tx('➤', 250, 4, 40, '#fff', 'Fredoka', 700); }); }
  }
  function render(t) { const i = shot(t); R.render(scene, cam); X.setTransform(SC, 0, 0, SC, 0, 0); X.clearRect(0, 0, W, H); X.globalAlpha = 1;
    const tr = t - CUT[i]; if (i > 0 && tr < .12) { X.fillStyle = `rgba(255,255,255,${(1 - tr / .12) * .5})`; X.fillRect(0, 0, W, H); }
    overlay(t, i); caption(t, i === 6 ? 1100 : 1180); grainFx(t); }

  const EV = [], at = (t, type, v) => EV.push({ t: +t.toFixed(3), type, ...(v !== undefined ? { v } : {}) });
  at(0, 'amb_hide'); at(.2, 'pop'); at(S.c50 - .1, 'shimmer'); at(S.c50, 'pop');
  CUT.slice(1).forEach(x => at(x, 'whoosh', .7)); at(S.sal + .65, 'coin'); at(S.rest + .1, 'stamp', .6); for (let k = 0; k < NU; k++) at(S.inv + k * (S.sen - S.inv) / NU, 'tick', .45); at(S.sen - .05, 'sting', .5); at(S.sen, 'boom', .6); at(S.sen + .05, 'whoosh', .6); for (let k = 0; k < NC - NU; k += 2) at(S.sen + k * (S.cer - S.sen) / (NC - NU), 'thump', .35); at(S.per + .3, 'whoosh', .5); at(S.cer + .1, 'stamp', .6);
  at(S.all, 'riser', .5); at(S.all + .3, 'sting', .5); at(S.ban - .1, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(S.cod + k * .045, 'tick', .5); at(S.cod + CODE.length * .045, 'coin');
  at(S.carta + .05, 'beep'); at(S.carta + .1, 'coin'); at(S.g50 - .05, 'pop'); at(S.g50, 'coins'); at(S.g50 + .05, 'boom', .5);
  at(S.ami, 'pop'); at(S.ami + .05, 'coin'); for (let k = 0; k < 9; k++) at(S.d10 + k * .06, 'tick', .5); at(S.d10 + .5, 'coin'); at(S.c100, 'riser', .5); at(S.c100 + .3, 'coins'); at(S.c5k, 'boom', .7); at(S.c5k + .05, 'shimmer');
  at(CUT[6] + .05, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(CUT[6] + .15 + k * .045, 'tick', .4); at(S.info - .25, 'pop'); for (let k = 0; k < 4; k++) at(S.info + k * .08, 'tick', .5); at(S.info + .5, 'notif');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR, render, EV, TEXTS: () => [] });
  Promise.all(["700 40px 'Fredoka'", "600 40px 'Fredoka'", "40px 'Anton'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f, 'aÓ€'))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
