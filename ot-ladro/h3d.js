// Horror kit (three.js): dark bedroom at 3 a.m. (bed, nightstand, red clock, phone that lights the room, moonlit window, creaking door),
// a living room watched by a security camera (night-vision look) and a hooded intruder with glowing eyes who holds up a sign.
// Post: bloom + grain / vignette / chromatic aberration / glitch / night vision / barrel lens.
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
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.35; R.outputColorSpace = THREE.SRGBColorSpace;
export const scene = new THREE.Scene(); scene.background = new THREE.Color('#020306'); scene.fog = new THREE.FogExp2('#03050a', .09);
export const cam = new THREE.PerspectiveCamera(50, W / H, .02, 60);
const FX = { uniforms: { tDiffuse: { value: null }, time: { value: 0 }, grain: { value: .07 }, vig: { value: .75 }, ca: { value: .0015 }, glitch: { value: 0 }, nv: { value: 0 }, barrel: { value: 0 }, flash: { value: 0 }, red: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float time, grain, vig, ca, glitch, nv, barrel, flash, red; varying vec2 vUv;
  float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
  void main(){ vec2 uv = vUv; vec2 cc = uv - .5; uv = .5 + cc * (1. + barrel * dot(cc, cc) * 1.6) / (1. + barrel * .35);
    if (glitch > 0.) { float row = floor(uv.y * 48.), tt = floor(time * 24.); float band = step(1. - .35 * glitch, h(vec2(row, tt))); uv.x += band * (h(vec2(tt, row)) - .5) * .22 * glitch; }
    float a = ca + glitch * .012; vec3 c = vec3(texture2D(tDiffuse, uv + vec2(a, 0.)).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - vec2(a, 0.)).b);
    if (nv > 0.) { float l = dot(c, vec3(.3, .59, .11)); l = pow(l, .75) * 1.7; vec3 g = vec3(l * .86, l, l * .9); g *= .9 + .1 * sin(uv.y * 1500. + time * 40.); c = mix(c, g, nv); }
    c = mix(c, vec3(dot(c, vec3(.4,.4,.2)) * 1.4, c.g * .25, c.b * .25), red);
    float n = h(uv * vec2(1080., 1920.) + fract(time * 7.13) * 91.); c += (n - .5) * (grain + nv * .12);
    float d = distance(vUv, vec2(.5)); c *= 1. - vig * smoothstep(.3, .9, d);
    if (uv.x < 0. || uv.x > 1. || uv.y < 0. || uv.y > 1.) c = vec3(0.);
    gl_FragColor = vec4(c + flash, 1.); }` };
const comp = new EffectComposer(R); comp.addPass(new RenderPass(scene, cam)); comp.addPass(new UnrealBloomPass(new THREE.Vector2(PW / 2, PH / 2), .7, .55, .7)); comp.addPass(new OutputPass());
export const fxPass = new ShaderPass(FX); comp.addPass(fxPass); export const U = fxPass.uniforms;
export const draw = t => { U.time.value = t; comp.render(); };

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .8, ...o });
export function mesh(g, m, p, parent = scene, sh = true) { const o = new THREE.Mesh(g, m); if (p) o.position.copy(p); o.castShadow = sh; o.receiveShadow = true; parent.add(o); return o; }
export function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return { c, g, tx }; }
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function woodTex(base, n = 8) { const t = canvasTex(512, 512), g = t.g; g.fillStyle = base; g.fillRect(0, 0, 512, 512); for (let r = 0; r < n; r++) { g.fillStyle = `rgba(0,0,0,${.08 + hash(r) * .12})`; g.fillRect(0, r * 512 / n, 512, 3); for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(255,255,255,${hash(r * 40 + k) * .03})`; g.fillRect(hash(k + r) * 512, r * 512 / n + hash(k * 3) * 60, 80 + hash(k) * 140, 2); } } t.tx.wrapS = t.tx.wrapT = THREE.RepeatWrapping; return t.tx; }
function paperTex(base, motif) { const t = canvasTex(512, 512), g = t.g; g.fillStyle = base; g.fillRect(0, 0, 512, 512); g.fillStyle = motif; for (let y = 0; y < 512; y += 64) for (let x = 0; x < 512; x += 64) { g.beginPath(); g.ellipse(x + ((y / 64) % 2) * 32, y, 6, 12, 0, 0, TAU); g.fill(); } t.tx.wrapS = t.tx.wrapT = THREE.RepeatWrapping; t.tx.repeat.set(4, 3); return t.tx; }
scene.add(new THREE.AmbientLight('#3a4670', 1.1)); scene.add(new THREE.HemisphereLight('#5a6a9a', '#1a1410', .5));

// ---------------- bedroom (origin) ----------------
export const B = {};
{ const fl = woodTex('#2b1d15'); fl.repeat.set(3, 3); mesh(new THREE.PlaneGeometry(8, 8), M('#ffffff', { map: fl, roughness: .6 }), V(0, 0, 0), scene, false).rotation.x = -Math.PI / 2;
  const wm = M('#ffffff', { map: paperTex('#2a2f3d', '#323849'), roughness: .95 });
  mesh(new THREE.PlaneGeometry(8, 3), wm, V(0, 1.5, -3), scene, false); const lw = mesh(new THREE.PlaneGeometry(8, 3), wm, V(-3, 1.5, 0), scene, false); lw.rotation.y = Math.PI / 2;
  const rw = mesh(new THREE.PlaneGeometry(8, 3), wm, V(3, 1.5, 0), scene, false); rw.rotation.y = -Math.PI / 2; mesh(new THREE.PlaneGeometry(8, 8), M('#15171e'), V(0, 3, 0), scene, false).rotation.x = Math.PI / 2;
  // bed (head against back wall)
  const bed = new THREE.Group(); scene.add(bed); bed.position.set(.2, 0, -1.9);
  mesh(new THREE.BoxGeometry(1.7, .35, 2.1), M('#3a2a20'), V(0, .22, 0), bed); mesh(new THREE.BoxGeometry(1.75, 1.1, .08), M('#3a2a20'), V(0, .55, -1.05), bed);
  mesh(new RoundedBoxGeometry(1.6, .22, 2, 4, .08), M('#c9c4b8'), V(0, .5, 0), bed);
  const duv = mesh(new RoundedBoxGeometry(1.66, .2, 1.35, 4, .09), M('#3d4a66', { roughness: .95 }), V(0, .62, .33), bed); B.duvet = duv;
  [-.4, .4].forEach(x => mesh(new RoundedBoxGeometry(.62, .16, .4, 4, .07), M('#e6e1d6'), V(x, .66, -.72), bed).rotation.x = -.25);
  // nightstand + clock + phone (right of bed)
  const ns = new THREE.Group(); scene.add(ns); ns.position.set(1.45, 0, -2.45); B.ns = ns;
  mesh(new THREE.BoxGeometry(.55, .6, .45), M('#2e2119'), V(0, .3, 0), ns); mesh(new THREE.BoxGeometry(.5, .02, .02), M('#1a120d'), V(0, .42, .23), ns);
  const ck = canvasTex(256, 112); B.clockT = ck; const clock = mesh(new RoundedBoxGeometry(.24, .11, .08, 3, .02), M('#0b0b0d', { roughness: .4 }), V(-.1, .655, -.08), ns);
  B.clockFace = mesh(new THREE.PlaneGeometry(.21, .09), new THREE.MeshBasicMaterial({ map: ck.tx, toneMapped: false }), V(-.1, .655, -.039), ns, false);
  const cl = new THREE.PointLight('#ff2020', .25, 1.4, 2); cl.position.set(-.1, .7, .05); ns.add(cl); B.clockL = cl;
  const ph = new THREE.Group(); ns.add(ph); ph.position.set(.12, .608, .06); ph.rotation.y = -.35; B.phone = ph;
  mesh(new RoundedBoxGeometry(.085, .012, .17, 3, .006), M('#111216', { roughness: .3, metalness: .4 }), V(0, 0, 0), ph);
  const pt = canvasTex(360, 720); B.phoneT = pt; B.phoneScr = mesh(new THREE.PlaneGeometry(.077, .158), new THREE.MeshBasicMaterial({ map: pt.tx, toneMapped: false }), V(0, .0065, 0), ph, false); B.phoneScr.rotation.x = -Math.PI / 2;
  const pl = new THREE.PointLight('#9fc4ff', 0, 3.2, 1.6); pl.position.set(0, .25, 0); ph.add(pl); B.phoneL = pl; pl.castShadow = true; pl.shadow.mapSize.set(512, 512);
  // window on left wall with moonlight
  const win = new THREE.Group(); scene.add(win); win.position.set(-2.98, 1.6, -1.2); win.rotation.y = Math.PI / 2;
  const sk = canvasTex(256, 384); { const g = sk.g, gr = g.createLinearGradient(0, 0, 0, 384); gr.addColorStop(0, '#0a1430'); gr.addColorStop(1, '#22345c'); g.fillStyle = gr; g.fillRect(0, 0, 256, 384); g.fillStyle = '#e8eefc'; g.beginPath(); g.arc(180, 80, 26, 0, TAU); g.fill(); g.fillStyle = '#0a0f1e'; for (let k = 0; k < 6; k++) g.fillRect(k * 46, 300 - hash(k) * 90, 40, 200); }
  mesh(new THREE.PlaneGeometry(1, 1.4), new THREE.MeshBasicMaterial({ map: sk.tx }), V(0, 0, -.01), win, false);
  const fm = M('#1a1a1f'); [[0, .72, 1.08, .06], [0, -.72, 1.08, .06], [-.52, 0, .06, 1.5], [.52, 0, .06, 1.5], [0, 0, 1, .04], [0, 0, .04, 1.4]].forEach(([x, y, w, h]) => mesh(new THREE.BoxGeometry(w, h, .06), fm, V(x, y, 0), win));
  B.curt = [-.75, .75].map(x => { const c = mesh(new THREE.PlaneGeometry(.55, 2.2, 1, 1), M('#3b2230', { side: THREE.DoubleSide, roughness: 1 }), V(x, -.1, .08), win); return c; });
  const moon = new THREE.SpotLight('#8aa6ff', 70, 14, .6, .6, 1.1); moon.position.set(-4.2, 2.6, -1.2); moon.target.position.set(.4, 0, -1.4); scene.add(moon, moon.target); moon.castShadow = true; moon.shadow.mapSize.set(1024, 1024); B.moon = moon;
  // door on right wall (slowly opens)
  const door = new THREE.Group(); scene.add(door); door.position.set(2.97, 0, .6); B.door = door;
  B.gap = mesh(new THREE.PlaneGeometry(.95, 2.1), new THREE.MeshBasicMaterial({ color: '#000000' }), V(-.01, 1.05, 0), door, false); B.gap.rotation.y = -Math.PI / 2;
  const leaf = new THREE.Group(); door.add(leaf); leaf.position.set(0, 0, -.47); B.leaf = leaf; mesh(new THREE.BoxGeometry(.04, 2.08, .93), M('#221c19'), V(-.02, 1.04, .465), leaf); mesh(new THREE.SphereGeometry(.03, 12, 8), M('#8a7a55', { metalness: .8, roughness: .3 }), V(-.07, 1, .85), leaf);
  const hall = new THREE.PointLight('#ff6a3a', 0, 4, 1.5); hall.position.set(3.8, 1.4, .6); scene.add(hall); B.hall = hall;
  mesh(new THREE.PlaneGeometry(3, 3), M('#2a1a14'), V(4.6, 1.5, .6), scene, false).rotation.y = -Math.PI / 2;
  // chair with a coat (shadow figure)
  const ch = new THREE.Group(); scene.add(ch); ch.position.set(-2.1, 0, .4); ch.rotation.y = .6; const cm = M('#24201d');
  mesh(new THREE.BoxGeometry(.45, .05, .45), cm, V(0, .45, 0), ch); mesh(new THREE.BoxGeometry(.45, .55, .05), cm, V(0, .72, -.2), ch); [[-.2, -.2], [.2, -.2], [-.2, .2], [.2, .2]].forEach(([x, z]) => mesh(new THREE.BoxGeometry(.04, .45, .04), cm, V(x, .225, z), ch));
  mesh(new THREE.CapsuleGeometry(.2, .5, 6, 12), M('#151518'), V(0, .9, -.17), ch).scale.set(1.1, 1, .5); mesh(new THREE.SphereGeometry(.13, 16, 12), M('#151518'), V(0, 1.3, -.17), ch);
}
export function clockDraw(s) { const g = B.clockT.g; g.fillStyle = '#060607'; g.fillRect(0, 0, 256, 112); g.font = "700 84px 'JB Mono'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ff2a2a'; g.shadowColor = '#ff0000'; g.shadowBlur = 12; g.fillText(s, 128, 60); g.shadowBlur = 0; B.clockT.tx.needsUpdate = true; }
export function phoneScreen(on, fn) { B.phoneScr.visible = true; const g = B.phoneT.g; g.fillStyle = '#000'; g.fillRect(0, 0, 360, 720); if (on > 0 && fn) { g.globalAlpha = Math.min(1, on); fn(g, 360, 720); g.globalAlpha = 1; } B.phoneT.tx.needsUpdate = true; B.phoneL.intensity = on * 3.2; }
export function bedroomAnim(t, o = {}) { B.curt.forEach((c, k) => { c.rotation.y = Math.sin(t * .9 + k * 2) * .08 + (o.wind || 0) * Math.sin(t * 3 + k) * .25; });
  B.leaf.rotation.y = -(o.door || 0) * 1.1; B.hall.intensity = (o.door || 0) * 6; B.gap.material.color.setRGB(.22 * (o.door || 0), .05 * (o.door || 0), .02 * (o.door || 0)); B.duvet.scale.y = 1 + Math.sin(t * 1.4) * .03; }

// ---------------- living room (x = 20) + intruder ----------------
export const LR = {};
{ const o = new THREE.Group(); scene.add(o); o.position.set(20, 0, 0); LR.o = o;
  const fl = woodTex('#5a4a3c'); fl.repeat.set(3, 3); mesh(new THREE.PlaneGeometry(7, 7), M('#ffffff', { map: fl, roughness: .7 }), V(0, 0, 0), o, false).rotation.x = -Math.PI / 2;
  const wm = M('#ffffff', { map: paperTex('#9a958a', '#a39e93'), roughness: .95 }); mesh(new THREE.PlaneGeometry(7, 3), wm, V(0, 1.5, -3), o, false);
  const l = mesh(new THREE.PlaneGeometry(7, 3), wm, V(-3, 1.5, 0), o, false); l.rotation.y = Math.PI / 2; const r = mesh(new THREE.PlaneGeometry(7, 3), wm, V(3, 1.5, 0), o, false); r.rotation.y = -Math.PI / 2;
  // sofa against back wall
  const so = M('#6a6e78'); mesh(new RoundedBoxGeometry(2.2, .45, .9, 4, .08), so, V(-.6, .3, -2.45), o); mesh(new RoundedBoxGeometry(2.2, .7, .25, 4, .08), so, V(-.6, .7, -2.85), o);
  [-1.65, .45].forEach(x => mesh(new RoundedBoxGeometry(.25, .6, .9, 4, .08), so, V(x, .45, -2.45), o)); mesh(new RoundedBoxGeometry(.45, .4, .12, 3, .05), M('#b58a5a'), V(-1.2, .72, -2.65), o).rotation.z = .2;
  const rug = canvasTex(256, 256); { const g = rug.g; g.fillStyle = '#7a4b3a'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#c9a77a'; g.lineWidth = 10; g.strokeRect(18, 18, 220, 220); g.strokeRect(50, 50, 156, 156); }
  mesh(new THREE.PlaneGeometry(2.6, 1.8), M('#ffffff', { map: rug.tx }), V(-.4, .005, -1.1), o, false).rotation.x = -Math.PI / 2;
  // coffee table + note
  const tb = M('#3e2c20'); mesh(new THREE.BoxGeometry(1.1, .06, .6), tb, V(-.5, .42, -1.2), o); [[-1, -1.45], [0, -1.45], [-1, -.95], [0, -.95]].forEach(([x, z]) => mesh(new THREE.BoxGeometry(.05, .4, .05), tb, V(x, .2, z), o));
  const nt = canvasTex(256, 180); LR.noteT = nt; LR.note = mesh(new THREE.PlaneGeometry(.3, .21), new THREE.MeshStandardMaterial({ map: nt.tx, emissive: '#ffffff', emissiveMap: nt.tx, emissiveIntensity: .4 }), V(-.35, .455, -1.15), o, false); LR.note.rotation.x = -Math.PI / 2; LR.note.visible = false;
  // TV on a low stand (right wall)
  mesh(new THREE.BoxGeometry(.4, .45, 1.6), M('#2a2a2e'), V(2.75, .225, -.6), o); const tv = mesh(new THREE.BoxGeometry(.06, .75, 1.3), M('#0a0a0c', { roughness: .2 }), V(2.9, .9, -.6), o); LR.tv = tv;
  // lamp + plant + shelf
  mesh(new THREE.CylinderGeometry(.02, .02, 1.5), M('#333'), V(1.6, .75, -2.7), o); mesh(new THREE.ConeGeometry(.25, .3, 20, 1, true), M('#d9cdb0', { side: THREE.DoubleSide }), V(1.6, 1.55, -2.7), o);
  mesh(new THREE.CylinderGeometry(.18, .14, .35, 16), M('#6b4a32'), V(-2.6, .175, .8), o); for (let k = 0; k < 7; k++) { const lf = mesh(new THREE.ConeGeometry(.08, .7, 6), M('#2e4a2a'), V(-2.6 + Math.cos(k) * .08, .65, .8 + Math.sin(k) * .08), o); lf.rotation.set(Math.cos(k * 2) * .4, 0, Math.sin(k * 2) * .4); }
  const sh = M('#4a3a2e'); mesh(new THREE.BoxGeometry(.3, 1.8, 1), sh, V(-2.85, .9, -1.6), o); for (let k = 0; k < 4; k++) for (let j = 0; j < 5; j++) mesh(new THREE.BoxGeometry(.18, .26, .06 + hash(k * 9 + j) * .04), M(['#7a2e2e', '#2e4a7a', '#c9a24a', '#3a6a4a'][(k + j) % 4]), V(-2.8, .3 + k * .42, -2 + j * .17), o);
  // door on left wall (intruder enters here)
  mesh(new THREE.PlaneGeometry(.95, 2.1), new THREE.MeshBasicMaterial({ color: '#050505' }), V(-2.99, 1.05, -.2), o, false).rotation.y = Math.PI / 2;
  const ir = new THREE.PointLight('#ffffff', 5, 9, 1.2); ir.position.set(2.4, 2.8, 2.4); o.add(ir); ir.castShadow = true; ir.shadow.mapSize.set(1024, 1024); LR.ir = ir;
  o.add(new THREE.HemisphereLight('#aab', '#332', .6));
}
// intruder: hooded figure, balaclava, glowing eyes; pose = { x, z, ry, walk, sign (0..1 arms up holding sign), head (yaw to camera) }
export const T = {};
{ const g = new THREE.Group(); LR.o.add(g); T.g = g; const cloth = M('#141416', { roughness: .95 }), jeans = M('#1f2633', { roughness: .9 });
  T.hip = new THREE.Group(); g.add(T.hip); T.hip.position.y = .95;
  mesh(new THREE.CapsuleGeometry(.22, .5, 6, 14), cloth, V(0, .38, 0), T.hip).scale.set(1, 1, .72);
  T.head = new THREE.Group(); T.hip.add(T.head); T.head.position.set(0, .88, 0);
  mesh(new THREE.SphereGeometry(.15, 24, 18), cloth, V(0, 0, 0), T.head).scale.set(1, 1.15, 1.05);
  const hood = mesh(new THREE.SphereGeometry(.19, 24, 18, 0, TAU, 0, Math.PI * .62), cloth, V(0, .03, -.03), T.head); hood.rotation.x = -.35; hood.scale.set(1, 1.1, 1.15);
  const em = new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }); T.eyes = [-1, 1].map(d => mesh(new THREE.SphereGeometry(.022, 14, 10), em, V(d * .05, .03, .135), T.head, false));
  mesh(new THREE.BoxGeometry(.16, .05, .01), new THREE.MeshBasicMaterial({ color: '#2a1d18' }), V(0, .03, .14), T.head, false);
  T.legs = [-1, 1].map(d => { const up = new THREE.Group(); T.hip.add(up); up.position.set(d * .11, 0, 0); mesh(new THREE.CapsuleGeometry(.075, .38, 4, 10), jeans, V(0, -.22, 0), up);
    const lo = new THREE.Group(); up.add(lo); lo.position.y = -.46; mesh(new THREE.CapsuleGeometry(.065, .36, 4, 10), jeans, V(0, -.2, 0), lo); mesh(new RoundedBoxGeometry(.12, .08, .26, 2, .03), cloth, V(0, -.44, .05), lo); return { up, lo }; });
  T.arms = [-1, 1].map(d => { const up = new THREE.Group(); T.hip.add(up); up.position.set(d * .27, .62, 0); mesh(new THREE.CapsuleGeometry(.06, .3, 4, 10), cloth, V(0, -.18, 0), up);
    const lo = new THREE.Group(); up.add(lo); lo.position.y = -.36; mesh(new THREE.CapsuleGeometry(.055, .28, 4, 10), cloth, V(0, -.16, 0), lo); mesh(new THREE.SphereGeometry(.055, 12, 10), M('#0c0c0e'), V(0, -.34, 0), lo); return { up, lo, d }; });
  const st = canvasTex(600, 420); T.signT = st; T.sign = new THREE.Group(); T.hip.add(T.sign); T.sign.position.set(0, .55, .32);
  mesh(new THREE.BoxGeometry(.72, .5, .01), M('#e8e2d0'), V(0, 0, 0), T.sign); mesh(new THREE.PlaneGeometry(.7, .48), new THREE.MeshStandardMaterial({ map: st.tx, emissive: '#ffffff', emissiveMap: st.tx, emissiveIntensity: .35 }), V(0, 0, .006), T.sign, false);
}
export function pose(p) { const g = T.g; g.position.set(p.x, 0, p.z); g.rotation.y = p.ry || 0; g.visible = p.vis !== false; const w = p.walk;
  T.legs.forEach((L, k) => { const s = w === undefined ? 0 : Math.sin(w + k * Math.PI); L.up.rotation.x = s * .45; L.lo.rotation.x = Math.max(0, -Math.cos(w + k * Math.PI)) * .6 * (w === undefined ? 0 : 1); });
  T.hip.position.y = .95 + (w === undefined ? 0 : Math.abs(Math.sin(w)) * .03); const sg = p.sign || 0;
  T.arms.forEach((A, k) => { const sw = w === undefined ? 0 : Math.sin(w + (k ? 0 : Math.PI)) * .35; A.up.rotation.set(-sg * 1.25 + sw * (1 - sg), 0, A.d * (.08 + sg * .05)); A.lo.rotation.set(-sg * .9, 0, 0); });
  T.sign.visible = sg > .05; T.sign.position.set(0, .45 + sg * .25, .25 + sg * .2); T.sign.scale.setScalar(Math.max(.01, sg));
  T.head.rotation.set(p.tilt || 0, p.head || 0, 0); T.hip.rotation.x = p.lean || 0; }
export { THREE, RoundedBoxGeometry, TAU, hash };
