// Valentine's kit (three.js): a candle-lit restaurant table for two — tablecloth, plates, wine glasses, a candle that flickers,
// red roses, petals, heart balloons, string lights, a night-city window; a leather bill folder whose receipt can be stamped,
// a phone (canvas screen) on each side of the table, and a plate of plain pasta. Post: bloom + soft grain/vignette.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
const W = 1080, H = 1920, TAU = Math.PI * 2;
const gc = document.getElementById('g'), PW = innerWidth || W, PH = innerHeight || H;
export const R = new THREE.WebGLRenderer({ canvas: gc, antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(PW, PH, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = .95; R.outputColorSpace = THREE.SRGBColorSpace;
export const scene = new THREE.Scene(); scene.background = new THREE.Color('#14060b'); scene.fog = new THREE.FogExp2('#1c0910', .07);
export const cam = new THREE.PerspectiveCamera(45, W / H, .02, 60);
const FX = { uniforms: { tDiffuse: { value: null }, time: { value: 0 }, grain: { value: .035 }, vig: { value: .6 }, warm: { value: .0 }, dim: { value: 0 }, flash: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float time, grain, vig, warm, dim, flash; varying vec2 vUv;
  float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
  void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; c = mix(c, c * vec3(1.08, .96, .92), warm);
    float n = h(vUv * vec2(1080., 1920.) + fract(time * 7.13) * 91.); c += (n - .5) * grain;
    float d = distance(vUv, vec2(.5)); c *= 1. - vig * smoothstep(.3, .9, d); c *= 1. - dim;
    gl_FragColor = vec4(c + flash, 1.); }` };
const comp = new EffectComposer(R); comp.addPass(new RenderPass(scene, cam)); export const BLOOM = new UnrealBloomPass(new THREE.Vector2(PW / 2, PH / 2), .55, .5, .88); comp.addPass(BLOOM); comp.addPass(new OutputPass());
export const fxPass = new ShaderPass(FX); comp.addPass(fxPass); export const U = fxPass.uniforms;
export const draw = t => { U.time.value = t; comp.render(); };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .8, ...o });
export function mesh(g, m, p, parent = scene, sh = true) { const o = new THREE.Mesh(g, m); if (p) o.position.copy(p); o.castShadow = sh; o.receiveShadow = true; parent.add(o); return o; }
export function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return { c, g, tx }; }
export const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function woodTex(base, n = 10) { const t = canvasTex(512, 512), g = t.g; g.fillStyle = base; g.fillRect(0, 0, 512, 512); for (let r = 0; r < n; r++) { g.fillStyle = `rgba(0,0,0,${.1 + hash(r) * .14})`; g.fillRect(0, r * 512 / n, 512, 3); for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(255,220,190,${hash(r * 40 + k) * .04})`; g.fillRect(hash(k + r) * 512, r * 512 / n + hash(k * 3) * 50, 80 + hash(k) * 140, 2); } } t.tx.wrapS = t.tx.wrapT = THREE.RepeatWrapping; return t.tx; }
function damask() { const t = canvasTex(512, 512), g = t.g; g.fillStyle = '#4a0f1c'; g.fillRect(0, 0, 512, 512); g.strokeStyle = 'rgba(230,160,120,.16)'; g.lineWidth = 4;
  for (let y = 0; y < 512; y += 128) for (let x = 0; x < 512; x += 128) { const ox = x + ((y / 128) % 2) * 64; g.beginPath(); g.ellipse(ox + 32, y + 64, 18, 40, 0, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(ox + 32, y + 14); g.lineTo(ox + 32, y + 114); g.stroke(); g.beginPath(); g.arc(ox + 32, y + 64, 6, 0, TAU); g.fillStyle = 'rgba(230,160,120,.2)'; g.fill(); }
  t.tx.wrapS = t.tx.wrapT = THREE.RepeatWrapping; t.tx.repeat.set(3, 1.5); return t.tx; }
function cityTex() { const t = canvasTex(512, 384), g = t.g; const gr = g.createLinearGradient(0, 0, 0, 384); gr.addColorStop(0, '#0b1030'); gr.addColorStop(1, '#3a1a3c'); g.fillStyle = gr; g.fillRect(0, 0, 512, 384);
  for (let k = 0; k < 14; k++) { const x = k * 38 - 10, w = 30 + hash(k) * 30, h = 120 + hash(k + 9) * 200; g.fillStyle = '#0a0a16'; g.fillRect(x, 384 - h, w, h); for (let wy = 384 - h + 10; wy < 380; wy += 14) for (let wx = x + 4; wx < x + w - 6; wx += 10) if (hash(wx * 7 + wy) > .55) { g.fillStyle = hash(wx + wy) > .5 ? '#ffcf7a' : '#ff9ab8'; g.fillRect(wx, wy, 5, 7); } }
  for (let k = 0; k < 18; k++) { g.fillStyle = `rgba(255,${150 + hash(k) * 100},${120 + hash(k + 3) * 80},.25)`; g.beginPath(); g.arc(hash(k * 5) * 512, 200 + hash(k * 7) * 180, 10 + hash(k) * 22, 0, TAU); g.fill(); }
  g.fillStyle = '#fff3d6'; g.beginPath(); g.arc(420, 70, 26, 0, TAU); g.fill(); return t.tx; }

// ---------------- room ----------------
scene.add(new THREE.AmbientLight('#5a2a3a', .6)); scene.add(new THREE.HemisphereLight('#ff9fb0', '#2a1008', .35));
export const S = {};
{ const fl = woodTex('#3a2016'); fl.repeat.set(4, 4); mesh(new THREE.PlaneGeometry(14, 14), M('#ffffff', { map: fl, roughness: .45 }), V(0, 0, 0), scene, false).rotation.x = -Math.PI / 2;
  const wm = M('#ffffff', { map: damask(), roughness: .9 }); mesh(new THREE.PlaneGeometry(14, 4), wm, V(0, 2, -3.2), scene, false);
  const lw = mesh(new THREE.PlaneGeometry(10, 4), wm, V(-4, 2, 0), scene, false); lw.rotation.y = Math.PI / 2; const rw = mesh(new THREE.PlaneGeometry(10, 4), wm, V(4, 2, 0), scene, false); rw.rotation.y = -Math.PI / 2;
  mesh(new THREE.BoxGeometry(14, .9, .05), M('#2a0a12', { roughness: .5 }), V(0, .45, -3.17), scene, false);
  // window on the city
  mesh(new THREE.BoxGeometry(2.6, 1.9, .08), M('#1a0a0a', { roughness: .4 }), V(.9, 1.85, -3.15), scene, false);
  mesh(new THREE.PlaneGeometry(2.4, 1.7), new THREE.MeshBasicMaterial({ map: cityTex(), toneMapped: false, color: '#b0a0b0' }), V(.9, 1.85, -3.1), scene, false);
  mesh(new THREE.BoxGeometry(.06, 1.7, .1), M('#1a0a0a'), V(.9, 1.85, -3.08), scene, false); mesh(new THREE.BoxGeometry(2.4, .06, .1), M('#1a0a0a'), V(.9, 1.85, -3.08), scene, false);
  // velvet curtains
  [-.55, 2.35].forEach(x => { const c = mesh(new THREE.CylinderGeometry(.22, .3, 2.6, 16, 1, true, 0, Math.PI), M('#7a0f24', { roughness: .7, side: THREE.DoubleSide }), V(x, 1.7, -3.0), scene, false); c.rotation.y = Math.PI; });
  // string lights (catenary)
  const bulbM = new THREE.MeshBasicMaterial({ color: '#ffd9a0', toneMapped: false }); S.bulbs = [];
  for (const [z, x0, x1, y0, sag] of [[-3.05, -3.8, 3.8, 3.0, .55], [-1.2, -3.8, 3.8, 3.1, .45]]) for (let k = 0; k <= 22; k++) { const u = k / 22, x = x0 + (x1 - x0) * u, y = y0 - sag * 4 * u * (1 - u); S.bulbs.push(mesh(new THREE.SphereGeometry(.035, 10, 8), bulbM, V(x, y, z), scene, false)); }
  // background tables (silhouettes with small candles)
  [[-2.8, -2.2], [2.9, -2.0], [-2.6, 1.6]].forEach(([x, z]) => { const g = new THREE.Group(); scene.add(g); g.position.set(x, 0, z); mesh(new THREE.CylinderGeometry(.6, .6, .04, 24), M('#8a7a6c'), V(0, .74, 0), g); mesh(new THREE.CylinderGeometry(.06, .2, .72, 12), M('#1a0c08'), V(0, .36, 0), g);
    mesh(new THREE.SphereGeometry(.03, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffb35a', toneMapped: false }), V(0, .86, 0), g, false); const l = new THREE.PointLight('#ff9a4a', .8, 2.5, 2); l.position.set(0, .9, 0); g.add(l); });
}
// ---------------- our table ----------------
export const TB = new THREE.Group(); scene.add(TB);
{ mesh(new THREE.CylinderGeometry(.82, .82, .03, 48), M('#d9c9b8', { roughness: .9 }), V(0, .76, 0), TB);
  mesh(new THREE.CylinderGeometry(.83, .9, .42, 48, 1, true), M('#cdbba8', { roughness: .95, side: THREE.DoubleSide }), V(0, .56, 0), TB);
  mesh(new THREE.BoxGeometry(.32, .006, 1.7), M('#8a0f2a', { roughness: .6 }), V(0, .778, 0), TB, false);
  mesh(new THREE.CylinderGeometry(.08, .3, .36, 16), M('#1a0c08'), V(0, .18, 0), TB);
  const plateM = M('#e8e2da', { roughness: .35 }); const rimM = M('#c9a24a', { roughness: .3, metalness: .7 });
  [-1, 1].forEach(s => { mesh(new THREE.CylinderGeometry(.2, .16, .02, 40), plateM, V(s * .45, .785, .05), TB); mesh(new THREE.TorusGeometry(.19, .006, 6, 40), rimM, V(s * .45, .797, .05), TB, false).rotation.x = Math.PI / 2;
    // dessert: heart cake on each plate
    const hc = mesh(heartGeo(.08, .05), M('#c4163a', { roughness: .35 }), V(s * .45, .8, .07), TB); hc.rotation.x = -Math.PI / 2;
    mesh(new THREE.BoxGeometry(.01, .004, .18), rimM, V(s * .45 + s * .24, .78, .05), TB, false); });
  // wine glasses
  const glassM = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .05, metalness: 0, transparent: true, opacity: .28, side: THREE.DoubleSide });
  const gp = [[0, 0], [.04, 0], [.04, .004], [.006, .012], [.006, .1], [.035, .112], [.05, .15], [.046, .21]].map(([x, y]) => new THREE.Vector2(x, y));
  [-1, 1].forEach(s => { const g = new THREE.Group(); TB.add(g); g.position.set(s * .32, .78, -.25); mesh(new THREE.LatheGeometry(gp, 32), glassM, V(0, 0, 0), g, false);
    mesh(new THREE.CylinderGeometry(.044, .03, .05, 24), M('#5a0618', { roughness: .1, emissive: '#2a0008' }), V(0, .135, 0), g, false); });
  // candle
  mesh(new THREE.CylinderGeometry(.06, .07, .03, 24), rimM, V(0, .79, -.05), TB); S.candle = mesh(new THREE.CylinderGeometry(.035, .035, .2, 20), M('#e8dcc8', { roughness: .6, emissive: '#1a0c04' }), V(0, .9, -.05), TB);
  S.flame = mesh(new THREE.SphereGeometry(.018, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffcc66', toneMapped: false }), V(0, 1.02, -.05), TB, false); S.flame.scale.set(1, 2.2, 1);
  S.flameIn = mesh(new THREE.SphereGeometry(.009, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), V(0, 1.012, -.05), TB, false); S.flameIn.scale.set(1, 1.8, 1);
  S.candleL = new THREE.PointLight('#ff9a4a', 1.6, 3, 1.8); S.candleL.position.set(0, 1.05, -.05); TB.add(S.candleL);
  // roses in a vase
  const vase = mesh(new THREE.CylinderGeometry(.05, .04, .2, 20), glassM, V(.18, .88, -.32), TB, false);
  const roseM = M('#b0102e', { roughness: .45 }); const leafM = M('#2f6b2a', { roughness: .6 });
  [[.18, 1.12, -.32], [.13, 1.07, -.28], [.23, 1.06, -.36]].forEach(([x, y, z], k) => { mesh(new THREE.CylinderGeometry(.004, .004, y - .8, 6), leafM, V(x, (y + .8) / 2, z), TB, false);
    const r = new THREE.Group(); TB.add(r); r.position.set(x, y, z); for (let p = 0; p < 7; p++) { const pt = mesh(new THREE.SphereGeometry(.03 - p * .002, 10, 8, 0, Math.PI), roseM, V(0, 0, 0), r, false); pt.rotation.set(-.6 + p * .3, p * 2.4, .3); pt.scale.set(1, 1.2, .7); }
    const lf = mesh(new THREE.SphereGeometry(.025, 8, 6), leafM, V(.02, -.06, 0), r, false); lf.scale.set(1.6, .3, .8); });
  // petals on the cloth
  const petM = M('#c4163a', { roughness: .5, side: THREE.DoubleSide }); for (let k = 0; k < 14; k++) { const p = mesh(new THREE.CircleGeometry(.022, 10), petM, V((hash(k) - .5) * 1.2, .781, (hash(k + 5) - .5) * 1.1), TB, false); p.rotation.set(-Math.PI / 2, 0, hash(k * 3) * 6); p.scale.set(1, 1.5, 1); }
  // chairs
  [-1, 1].forEach(s => { const c = new THREE.Group(); TB.add(c); c.position.set(s * 1.05, 0, .05); c.rotation.y = -s * Math.PI / 2; const cm = M('#4a1a12', { roughness: .5 }), vm = M('#8a1028', { roughness: .8 });
    mesh(new RoundedBoxGeometry(.48, .08, .46, 3, .03), vm, V(0, .48, 0), c); mesh(new RoundedBoxGeometry(.48, .62, .06, 3, .03), vm, V(0, .82, .22), c); [[-.2, -.18], [.2, -.18], [-.2, .18], [.2, .18]].forEach(([x, z]) => mesh(new THREE.CylinderGeometry(.02, .016, .46, 8), cm, V(x, .23, z), c)); });
  const sp = new THREE.SpotLight('#ffd6b0', 3.6, 7, .5, .7, 1.4); sp.position.set(.3, 3.2, 1.2); sp.target.position.set(0, .78, 0); sp.castShadow = true; sp.shadow.mapSize.set(1024, 1024); scene.add(sp, sp.target);
  const rim = new THREE.PointLight('#ff3d7a', 3, 6, 1.5); rim.position.set(-1.6, 2.2, -2.2); scene.add(rim);
}
export function heartGeo(r = 1, depth = .3) { const s = new THREE.Shape(); s.moveTo(5, 5); s.bezierCurveTo(5, 5, 4, 0, 0, 0); s.bezierCurveTo(-6, 0, -6, 7, -6, 7); s.bezierCurveTo(-6, 11, -3, 15.4, 5, 19); s.bezierCurveTo(12, 15.4, 16, 11, 16, 7); s.bezierCurveTo(16, 7, 16, 0, 10, 0); s.bezierCurveTo(7, 0, 5, 5, 5, 5);
  const g = new THREE.ExtrudeGeometry(s, { depth: depth * 20 / r, bevelEnabled: true, bevelSize: 1.6, bevelThickness: 1.6, bevelSegments: 4, curveSegments: 18 }); g.translate(-5, -10, -depth * 10 / r); g.rotateZ(Math.PI); g.scale(r / 11, r / 11, r / 11); return g; }
// heart balloons tied to the right chair
S.balloons = []; { const bm = [M('#e0103a', { roughness: .22, metalness: .15 }), M('#ff4d7d', { roughness: .22, metalness: .15 }), M('#f2f2f2', { roughness: .22, metalness: .1 })];
  [[1.25, 2.0, -.3, 0], [1.55, 2.25, .1, 1], [1.0, 2.35, .25, 2]].forEach(([x, y, z, k]) => { const b = mesh(heartGeo(.24, .12), bm[k], V(x, y, z)); b.userData = { x, y, z, k }; S.balloons.push(b);
    const lg = new THREE.BufferGeometry().setFromPoints([V(0, -.26, 0), V(1.1 - x, .9 - y + .26, .05 - z)]); const ln = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: '#eeeeee', transparent: true, opacity: .6 })); b.add(ln); }); }
// bill folder with a receipt (canvas) that can be stamped
export const BILL = new THREE.Group(); TB.add(BILL); BILL.position.set(0, .79, .5);
{ const lm = M('#1a1210', { roughness: .45 }); BILL.add(mesh(new RoundedBoxGeometry(.26, .012, .38, 2, .005), lm, V(0, 0, 0), BILL));
  BILL.lid = new THREE.Group(); BILL.add(BILL.lid); BILL.lid.position.set(-.13, .012, 0); const lid = mesh(new RoundedBoxGeometry(.26, .01, .38, 2, .005), lm, V(.13, 0, 0), BILL.lid);
  const gt = canvasTex(256, 64); gt.g.fillStyle = '#1a1210'; gt.g.fillRect(0, 0, 256, 64); gt.g.fillStyle = '#d8b25a'; gt.g.font = "36px 'Lilita One'"; gt.g.textAlign = 'center'; gt.g.textBaseline = 'middle'; gt.g.fillText('IL CONTO', 128, 34);
  const lab = mesh(new THREE.PlaneGeometry(.18, .045), new THREE.MeshBasicMaterial({ map: gt.tx, transparent: true }), V(.13, .006, 0), BILL.lid, false); lab.rotation.x = -Math.PI / 2;
  BILL.rT = canvasTex(320, 480); const rc = mesh(new THREE.PlaneGeometry(.2, .3), new THREE.MeshStandardMaterial({ map: BILL.rT.tx, roughness: .9, emissive: '#ffffff', emissiveMap: BILL.rT.tx, emissiveIntensity: .05 }), V(0, .0075, 0), BILL, false); rc.rotation.x = -Math.PI / 2; }
export function receipt(stamp = 0) { const g = BILL.rT.g, w = 320, h = 480; g.fillStyle = '#fbf7ef'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a2020'; g.textBaseline = 'middle';
  g.font = "28px 'Lilita One'"; g.textAlign = 'center'; g.fillText('RISTORANTE', w / 2, 40); g.font = "20px 'Lilita One'"; g.fillStyle = '#9a7a7a'; g.fillText('14 febbraio · tavolo 2', w / 2, 70);
  g.font = "700 19px 'JB Mono'"; g.fillStyle = '#2a2020'; [['Menu degustaz. x2', '90,00'], ['Vino rosso', '32,00'], ['Dolce cuore x2', '14,00'], ['Coperto x2', '6,00']].forEach(([a, b], k) => { g.textAlign = 'left'; g.fillText(a, 22, 120 + k * 36); g.textAlign = 'right'; g.fillText(b, w - 22, 120 + k * 36); });
  g.strokeStyle = '#2a2020'; g.setLineDash([6, 6]); g.beginPath(); g.moveTo(20, 275); g.lineTo(w - 20, 275); g.stroke(); g.setLineDash([]);
  g.font = "34px 'Lilita One'"; g.textAlign = 'left'; g.fillText('TOTALE', 22, 315); g.textAlign = 'right'; g.fillStyle = '#c4163a'; g.fillText('142,00 €', w - 22, 315);
  if (stamp > 0) { g.save(); g.translate(w / 2, 400); g.rotate(-.18); const k = 1 + (1 - Math.min(1, stamp)) * 1.2; g.scale(k, k); g.globalAlpha = Math.min(1, stamp * 2); g.strokeStyle = '#16a34a'; g.lineWidth = 6; g.strokeRect(-130, -36, 260, 72); g.fillStyle = '#16a34a'; g.font = "30px 'Lilita One'"; g.textAlign = 'center'; g.fillText('PAGATO DA BUDDY', 0, 3); g.restore(); }
  BILL.rT.tx.needsUpdate = true; }
// phones on the table (left = you, right = your date)
export const PH2 = [];
[-1, 1].forEach(s => { const g = new THREE.Group(); TB.add(g); g.position.set(s * .55, .79, .42); g.rotation.y = s * .25; mesh(new RoundedBoxGeometry(.085, .01, .175, 3, .006), M('#111114', { roughness: .3, metalness: .4 }), V(0, 0, 0), g);
  const st = canvasTex(360, 740); const scr = mesh(new THREE.PlaneGeometry(.077, .165), new THREE.MeshBasicMaterial({ map: st.tx, toneMapped: false, color: '#c8c8c8' }), V(0, .0058, 0), g, false); scr.rotation.x = -Math.PI / 2;
  const l = new THREE.PointLight('#bcd2ff', 0, .9, 2); l.position.set(0, .12, 0); g.add(l); PH2.push({ g, st, l }); });
export function phoneScr(k, on, fn) { const p = PH2[k], g = p.st.g; g.fillStyle = '#000'; g.fillRect(0, 0, 360, 740); if (on > 0 && fn) { g.globalAlpha = Math.min(1, on); fn(g, 360, 740); g.globalAlpha = 1; } p.st.tx.needsUpdate = true; p.l.intensity = on * .25; }
// plain pasta plate (shown for the "normal person")
export const PASTA = new THREE.Group(); scene.add(PASTA); PASTA.position.set(0, .79, .4); PASTA.visible = false;
{ mesh(new THREE.CylinderGeometry(.21, .15, .035, 40), M('#ffffff', { roughness: .3 }), V(0, 0, 0), PASTA); const pm = M('#f3e2a8', { roughness: .6 });
  for (let k = 0; k < 26; k++) { const tq = mesh(new THREE.TorusGeometry(.03 + hash(k) * .05, .004, 6, 24), pm, V((hash(k + 1) - .5) * .1, .025 + hash(k + 2) * .03, (hash(k + 3) - .5) * .1), PASTA, false); tq.rotation.set(Math.PI / 2 + (hash(k) - .5) * .8, hash(k + 4) * 6, 0); } }
// falling petals
export const PETALS = new THREE.InstancedMesh(new THREE.CircleGeometry(.03, 8), new THREE.MeshStandardMaterial({ color: '#d0143c', roughness: .5, side: THREE.DoubleSide, emissive: '#3a0010' }), 90); scene.add(PETALS); PETALS.visible = false;
const _o = new THREE.Object3D();
export function animate(t, o = {}) {
  const f = 1 + .12 * Math.sin(t * 13) + .08 * Math.sin(t * 29 + 1) + .05 * Math.sin(t * 47); S.flame.scale.set(1, 2.2 * f, 1); S.flame.position.x = Math.sin(t * 5) * .002; S.candleL.intensity = 1.6 * f;
  S.balloons.forEach((b, k) => { const d = b.userData; b.position.set(d.x + Math.sin(t * .8 + k) * .04, d.y + Math.sin(t * 1.1 + k * 2) * .05, d.z); b.rotation.z = Math.sin(t * .7 + k) * .12; b.rotation.y = Math.sin(t * .5 + k) * .4; });
  S.bulbs.forEach((b, k) => b.scale.setScalar(.85 + .3 * (Math.sin(t * 2 + k * 1.7) * .5 + .5)));
  BILL.lid.rotation.z = (o.open || 0) * 2.6; BILL.position.y = .79 + (o.billUp || 0); BILL.visible = o.bill !== false;
  PASTA.visible = !!o.pasta;
  if (o.petals > 0) { PETALS.visible = true; for (let i = 0; i < 90; i++) { const tt = o.petals + hash(i) * 3, y = 3 - ((tt * .55 + hash(i + 7) * 3) % 3), x = (hash(i + 1) - .5) * 3 + Math.sin(tt * 1.5 + i) * .2, z = (hash(i + 2) - .5) * 2.4 + .3;
    _o.position.set(x, y, z); _o.rotation.set(tt * 2 + i, tt * 1.3 + i, 0); _o.scale.set(1, 1.4, 1); _o.updateMatrix(); PETALS.setMatrixAt(i, _o.matrix); } PETALS.instanceMatrix.needsUpdate = true; } else PETALS.visible = false;
}
export { THREE, TAU };
