// Toy-figure kit (three.js) for the "late night before Christmas" videos: big-headed clay-like figures with huge glossy eyes,
// an office at night (striped burgundy wallpaper, glowing red LED wall clock, desk, laptop, mug, mini tree, fairy lights) at x=0,
// and a Christmas living room (tree with glowing baubles, snowy window, curtains, sofa, rug, coffee table + laptop, wall calendar,
// LED clock) at x=30. Laptop screens are canvas textures. Post: bloom, depth of field (BokehPass), grain/vignette/warmth.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
const W = 1080, H = 1920, TAU = Math.PI * 2;
const gc = document.getElementById('g'), PW = innerWidth || W, PH = innerHeight || H;
export const R = new THREE.WebGLRenderer({ canvas: gc, antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(PW, PH, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = .95; R.outputColorSpace = THREE.SRGBColorSpace;
export const scene = new THREE.Scene(); scene.background = new THREE.Color('#2a0c14');
const pm = new THREE.PMREMGenerator(R); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .28;
export const cam = new THREE.PerspectiveCamera(40, W / H, .02, 80); scene.add(cam);
const FX = { uniforms: { tDiffuse: { value: null }, time: { value: 0 }, grain: { value: .03 }, vig: { value: .55 }, warm: { value: .1 }, dim: { value: 0 }, flash: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float time, grain, vig, warm, dim, flash; varying vec2 vUv;
  float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
  void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; c = mix(c, c * vec3(1.07, .98, .9), warm);
    float n = h(vUv * vec2(1080., 1920.) + fract(time * 7.13) * 91.); c += (n - .5) * grain;
    float d = distance(vUv, vec2(.5)); c *= 1. - vig * smoothstep(.35, .95, d); c *= 1. - dim; gl_FragColor = vec4(c + flash, 1.); }` };
const comp = new EffectComposer(R); comp.addPass(new RenderPass(scene, cam));
export const DOF = new BokehPass(scene, cam, { focus: 2, aperture: .004, maxblur: .012 }); comp.addPass(DOF);
export const BLOOM = new UnrealBloomPass(new THREE.Vector2(PW / 2, PH / 2), .5, .55, .86); comp.addPass(BLOOM); comp.addPass(new OutputPass());
export const fxPass = new ShaderPass(FX); comp.addPass(fxPass); export const U = fxPass.uniforms;
export const draw = t => { U.time.value = t; comp.render(); };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .6, ...o });
export const E = (c, i = 1) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: .4 });
export function mesh(g, m, p, parent = scene, sh = true) { const o = new THREE.Mesh(g, m); if (p) o.position.copy(p); o.castShadow = sh; o.receiveShadow = true; parent.add(o); return o; }
export function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return { c, g, tx }; }
export const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function bone(m, a, b) { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).addScaledVector(d, .5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return m; }
function stripes(a, b, n = 8, rep = [4, 2]) { const t = canvasTex(512, 512), g = t.g; g.fillStyle = a; g.fillRect(0, 0, 512, 512); g.fillStyle = b; for (let k = 0; k < n; k++) g.fillRect(k * 512 / n, 0, 512 / n / 2.4, 512);
  for (let k = 0; k < 2000; k++) { g.fillStyle = `rgba(0,0,0,${hash(k) * .05})`; g.fillRect(hash(k + 1) * 512, hash(k + 2) * 512, 3, 3); } t.tx.wrapS = t.tx.wrapT = THREE.RepeatWrapping; t.tx.repeat.set(...rep); return t.tx; }
function planks(base, rep = [3, 3]) { const t = canvasTex(512, 512), g = t.g; g.fillStyle = base; g.fillRect(0, 0, 512, 512); for (let r = 0; r < 8; r++) { g.fillStyle = `rgba(0,0,0,${.12 + hash(r) * .1})`; g.fillRect(0, r * 64, 512, 3);
  for (let k = 0; k < 30; k++) { g.fillStyle = `rgba(255,220,180,${hash(r * 30 + k) * .06})`; g.fillRect(hash(k + r) * 512, r * 64 + hash(k * 3) * 60, 60 + hash(k) * 120, 2); } g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(((r * 197) % 512), r * 64, 3, 64); }
  t.tx.wrapS = t.tx.wrapT = THREE.RepeatWrapping; t.tx.repeat.set(...rep); return t.tx; }
// LED clock: a dark box with glowing red digits
export function ledClock(parent, p, w = 1.1) { const ct = canvasTex(512, 200); const g = new THREE.Group(); g.position.copy(p); parent.add(g);
  mesh(new RoundedBoxGeometry(w, w * .4, .12, 3, .03), M('#1a0d0e', { roughness: .35 }), V(0, 0, 0), g);
  mesh(new THREE.PlaneGeometry(w * .92, w * .34), new THREE.MeshBasicMaterial({ map: ct.tx, toneMapped: false }), V(0, 0, .062), g, false);
  return { g, set(s) { const c = ct.g; c.fillStyle = '#0d0506'; c.fillRect(0, 0, 512, 200); c.font = "700 170px 'JB Mono'"; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = 'rgba(255,40,30,.12)'; c.fillText('88:88', 256, 106); c.shadowColor = '#ff2a1a'; c.shadowBlur = 26; c.fillStyle = '#ff4a30'; c.fillText(s, 256, 106); c.shadowBlur = 0; ct.tx.needsUpdate = true; } }; }
// laptop: base + hinged lid with a canvas screen (screen normal = +z of the group, lid opens toward +z)
export function laptop(parent, p, ry) { const g = new THREE.Group(); g.position.copy(p); g.rotation.y = ry; parent.add(g); const al = M('#c9ccd3', { metalness: .6, roughness: .3 });
  mesh(new RoundedBoxGeometry(.62, .025, .42, 2, .01), al, V(0, .0125, .21), g); mesh(new THREE.PlaneGeometry(.54, .26), M('#2a2c33'), V(0, .026, .2), g, false).rotation.x = -Math.PI / 2;
  const lid = new THREE.Group(); g.add(lid); lid.rotation.x = -.18; mesh(new RoundedBoxGeometry(.62, .4, .018, 2, .008), al, V(0, .2, -.009), lid);
  const st = canvasTex(800, 500); const scr = mesh(new THREE.PlaneGeometry(.58, .36), new THREE.MeshBasicMaterial({ map: st.tx, toneMapped: false, color: '#e8e8e8' }), V(0, .205, .001), lid, false);
  const glow = new THREE.PointLight('#bcd0ff', .5, 1.6, 2); glow.position.set(0, .22, .3); lid.add(glow);
  return { g, lid, st, scr, glow, center() { return scr.getWorldPosition(V(0, 0, 0)); }, normal() { const q = new THREE.Quaternion(); scr.getWorldQuaternion(q); return V(0, 0, 1).applyQuaternion(q); } }; }
// fairy lights along a curve
function fairy(parent, pts, n, cols) { const curve = new THREE.CatmullRomCurve3(pts); mesh(new THREE.TubeGeometry(curve, 60, .006, 4), M('#1d3a20'), null, parent, false); const bulbs = [];
  for (let k = 0; k < n; k++) { const q = curve.getPoint((k + .5) / n); const b = mesh(new THREE.SphereGeometry(.035, 10, 8), E(cols[k % cols.length], 2.2), q.add(V(0, -.04, 0)), parent, false); b.scale.y = 1.3; bulbs.push(b); } return bulbs; }
// out-of-focus background glows
function glows(parent, n, box, cols, r = .05) { const a = []; for (let k = 0; k < n; k++) a.push(mesh(new THREE.SphereGeometry(r * (.6 + hash(k) * .8), 10, 8), E(cols[k % cols.length], 2), V(box[0] + hash(k + 3) * box[3], box[1] + hash(k + 7) * box[4], box[2] + hash(k + 11) * box[5]), parent, false)); return a; }
export function giftBox(parent, p, s = 1, c1 = '#e2333f', c2 = '#ffd23a') { const g = new THREE.Group(); g.position.copy(p); g.scale.setScalar(s); parent.add(g);
  mesh(new RoundedBoxGeometry(.4, .3, .4, 3, .03), M(c1, { roughness: .45 }), V(0, .15, 0), g); mesh(new RoundedBoxGeometry(.43, .07, .43, 3, .02), M(c1, { roughness: .45 }), V(0, .31, 0), g);
  const rib = M(c2, { roughness: .3, metalness: .3 }); mesh(new THREE.BoxGeometry(.07, .352, .432), rib, V(0, .17, 0), g); mesh(new THREE.BoxGeometry(.432, .352, .07), rib, V(0, .17, 0), g);
  [-1, 1].forEach(d => { const b = mesh(new THREE.TorusGeometry(.07, .025, 10, 20), rib, V(d * .06, .38, 0), g); b.rotation.y = Math.PI / 2; b.rotation.x = d * .5; b.scale.set(1, 1, .6); }); return g; }
// ---------- toy figure ----------
export function toy(pal) {
  const g = new THREE.Group(); scene.add(g); const skin = M(pal.skin, { roughness: .5 }), top = M(pal.top, { roughness: .85 }), top2 = M(pal.top2, { roughness: .85 }), hairM = M(pal.hair, { roughness: .55 });
  const torso = mesh(new THREE.CapsuleGeometry(.2, .22, 8, 20), top, V(0, .32, 0), g); torso.scale.set(1.15, 1, .85);
  mesh(new THREE.TorusGeometry(.13, .04, 10, 24), top2, V(0, .58, 0), g).rotation.x = Math.PI / 2;
  if (pal.stripe) [.22, .36].forEach(y => mesh(new THREE.CylinderGeometry(.232, .232, .045, 28, 1, true), M(pal.stripe), V(0, y, 0), g).scale.set(1.15, 1, .85));
  const head = new THREE.Group(); head.position.set(0, .92, 0); g.add(head); const R0 = .33;
  mesh(new THREE.SphereGeometry(R0, 40, 32), skin, V(0, 0, 0), head).scale.set(1, .96, .94);
  [-1, 1].forEach(d => mesh(new THREE.SphereGeometry(.06, 14, 10), skin, V(d * .32, -.02, 0), head).scale.set(.6, 1, 1));
  // hair
  const hairCap = mesh(new THREE.SphereGeometry(R0 + .02, 40, 20, 0, TAU, 0, 1.25), hairM, V(0, .02, -.02), head); hairCap.rotation.x = -.5;
  const fr = mesh(new THREE.SphereGeometry(.16, 20, 14), hairM, V(-.08, .24, .17), head); fr.scale.set(1.5, .55, .8); fr.rotation.z = .25;
  if (pal.bun) { mesh(new THREE.SphereGeometry(.13, 20, 16), hairM, V(0, .36, -.08), head); mesh(new THREE.TorusGeometry(.075, .02, 8, 18), M('#e04a5a'), V(0, .29, -.06), head).rotation.x = Math.PI / 2 - .3; }
  if (pal.long) { const b = mesh(new RoundedBoxGeometry(.62, .5, .3, 4, .12), hairM, V(0, -.12, -.12), head); }
  // face
  const eyes = [-1, 1].map(d => { const eg = new THREE.Group(); eg.position.set(d * .12, .02, .27); head.add(eg);
    const w = mesh(new THREE.SphereGeometry(.085, 24, 18), M('#ffffff', { roughness: .15 }), V(0, 0, 0), eg, false); w.scale.z = .55;
    const ir = mesh(new THREE.SphereGeometry(.058, 20, 16), M(pal.iris || '#3a2414', { roughness: .1 }), V(0, -.005, .034), eg, false); ir.scale.z = .4;
    const pu = mesh(new THREE.SphereGeometry(.034, 16, 12), M('#08060a', { roughness: .05 }), V(0, -.005, .052), eg, false); pu.scale.z = .3;
    const hl = mesh(new THREE.SphereGeometry(.014, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' }), V(.02, .022, .062), eg, false);
    const lid = mesh(new THREE.SphereGeometry(.089, 24, 12, 0, TAU, 0, Math.PI / 2), skin, V(0, 0, 0), eg, false); lid.scale.z = .6;
    return { eg, ir, pu, hl, lid }; });
  const brows = [-1, 1].map(d => { const b = mesh(new RoundedBoxGeometry(.11, .028, .03, 2, .012), hairM, V(d * .12, .14, .28), head, false); return b; });
  mesh(new THREE.SphereGeometry(.042, 16, 12), M(pal.nose || '#f0b088', { roughness: .45 }), V(0, -.06, .31), head, false);
  const cheeks = [-1, 1].map(d => { const c = mesh(new THREE.SphereGeometry(.05, 14, 10), new THREE.MeshStandardMaterial({ color: '#ff7f86', transparent: true, opacity: .45, roughness: .7 }), V(d * .19, -.08, .25), head, false); c.scale.z = .3; return c; });
  const mouth = mesh(new THREE.TorusGeometry(.04, .011, 8, 20, Math.PI), M('#7a2a2a'), V(0, -.15, .29), head, false);
  const mouthO = mesh(new THREE.SphereGeometry(.038, 16, 12), M('#5a1820'), V(0, -.155, .285), head, false); mouthO.scale.set(.9, 1.15, .45);
  // santa hat
  const hat = new THREE.Group(); head.add(hat); hat.position.set(0, .22, -.02); hat.rotation.x = -.2;
  mesh(new THREE.TorusGeometry(.3, .07, 14, 32), M('#f6f3ee', { roughness: .95 }), V(0, 0, 0), hat).rotation.x = Math.PI / 2;
  const cone = mesh(new THREE.ConeGeometry(.29, .55, 32), M('#d7262e', { roughness: .7 }), V(.05, .26, -.03), hat); cone.rotation.z = -.35;
  mesh(new THREE.SphereGeometry(.07, 14, 10), M('#f6f3ee', { roughness: .95 }), V(.17, .5, -.06), hat); hat.visible = false;
  // arms
  const arms = [-1, 1].map(d => ({ d, up: mesh(new THREE.CylinderGeometry(.06, .055, 1, 12), top, null, g), lo: mesh(new THREE.CylinderGeometry(.055, .05, 1, 12), top, null, g),
    sh: mesh(new THREE.SphereGeometry(.065, 12, 10), top, null, g), el: mesh(new THREE.SphereGeometry(.057, 12, 10), top, null, g), hand: mesh(new THREE.SphereGeometry(.06, 14, 10), skin, null, g) }));
  // seated legs
  const pants = M(pal.pants || '#3a3550', { roughness: .85 });
  [-1, 1].forEach(d => { const hip = V(d * .1, .1, 0), knee = V(d * .12, .08, .42), ank = V(d * .13, -.35, .46); bone(mesh(new THREE.CylinderGeometry(.085, .08, 1, 14), pants, null, g), hip, knee);
    bone(mesh(new THREE.CylinderGeometry(.075, .07, 1, 14), pants, null, g), knee, ank); mesh(new THREE.SphereGeometry(.085, 14, 10), pants, knee, g); mesh(new RoundedBoxGeometry(.14, .09, .25, 3, .04), M(pal.shoes || '#f4f0ea'), V(ank.x, -.38, ank.z + .05), g); });
  const st = { hat: 0 };
  // P: { look:[x,y] (-1..1), tilt, turn, nod, shock, happy, sad, talk, blink, hands:[Vl,Vr] (group-local), hat (0..1) }
  function pose(t, P) {
    head.rotation.set((P.nod || 0) + Math.sin(t * 1.1) * .02, (P.turn || 0) + Math.sin(t * .7) * .03, (P.tilt || 0) + Math.sin(t * .9) * .02);
    head.position.y = .92 + Math.sin(t * 2) * .006 + (P.bounce || 0) * Math.abs(Math.sin(t * 9)) * .03;
    const lk = P.look || [0, 0], sh = P.shock || 0, hp = P.happy || 0, sd = (P.sad || 0) * (1 - hp);
    const bl = P.blink !== undefined ? P.blink : ((t * .9 + .3) % 3.1 < .12 ? 1 : 0);
    eyes.forEach((e, k) => { e.eg.scale.setScalar(1 + sh * .22); [e.ir, e.pu].forEach((m, j) => { m.position.x = lk[0] * .022; m.position.y = -.005 + lk[1] * .02; }); e.hl.position.x = .02 + lk[0] * .02;
      const cl = Math.max(bl, hp * .5, sd * .25); e.lid.visible = cl > .02; e.lid.rotation.x = lerp(-Math.PI * .9, -.05, cl) ; });
    brows.forEach((b, k) => { const d = k ? 1 : -1; b.position.y = .14 + sh * .05 + hp * .01 - sd * .01; b.rotation.z = d * (sd * -.35 + sh * .1) + d * hp * .05; });
    const tk = P.talk || 0; mouthO.visible = sh > .4 || tk > .55; mouth.visible = !mouthO.visible; mouthO.scale.set(.9, 1.15 * (sh > .4 ? 1.2 : tk), .45);
    mouth.rotation.z = hp > .3 ? Math.PI : 0; mouth.position.y = hp > .3 ? -.12 : -.165; mouth.scale.set(hp > .3 ? 1.5 : .9, hp > .3 ? 1.3 : (sd > .3 ? .7 : .3), 1);
    cheeks.forEach(c => c.material.opacity = .3 + hp * .35);
    const hv = P.hat !== undefined ? P.hat : 0; hat.visible = hv > .01; hat.scale.setScalar(back(clamp(hv), 2.2)); hat.position.y = .22 + (1 - clamp(hv)) * .4;
    const hands = P.hands || [V(-.22, .38, .4), V(.22, .38, .4)];
    arms.forEach((a, k) => { const s = V(a.d * .25, .5, 0), h = hands[k], mid = s.clone().lerp(h, .5), dir = h.clone().sub(s), len = dir.length(); dir.normalize();
      const bend = V(a.d, -1, -.3); bend.addScaledVector(dir, -bend.dot(dir)).normalize(); const el = mid.addScaledVector(bend, Math.sqrt(Math.max(.0004, .23 * .23 - (len / 2) ** 2)));
      a.sh.position.copy(s); a.el.position.copy(el); a.hand.position.copy(h); bone(a.up, s, el); bone(a.lo, el, h); }); }
  return { g, head, pose, eyes, hat };
}
const lerp = (a, b, u) => a + (b - a) * u, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), back = (u, s = 1.7) => 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2);
// ---------- OFFICE (x = 0) ----------
export const OF = {};
{ const o = new THREE.Group(); scene.add(o); OF.o = o;
  mesh(new THREE.PlaneGeometry(10, 10), M('#ffffff', { map: planks('#6a3a22', [4, 4]), roughness: .7 }), V(0, 0, 0), o, false).rotation.x = -Math.PI / 2;
  const wall = M('#ffffff', { map: stripes('#7a1f2b', '#6a1824', 10, [5, 2]), roughness: .9 });
  mesh(new THREE.PlaneGeometry(10, 5), wall, V(0, 2.5, -2.2), o, false); mesh(new THREE.BoxGeometry(10, .14, .05), M('#3a0e14'), V(0, .07, -2.17), o, false);
  [-3.2, 3.2].forEach(x => { const w = mesh(new THREE.PlaneGeometry(6, 5), wall, V(x, 2.5, 0), o, false); w.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; });
  OF.clock = ledClock(o, V(-.75, 2.05, -2.12), 1.25);
  // desk
  const wood = M('#ffffff', { map: planks('#a0623a', [2, 1]), roughness: .5 }); mesh(new RoundedBoxGeometry(2.2, .07, 1.0, 3, .02), wood, V(0, .74, .05), o);
  [[-1, -.35], [1, -.35], [-1, .45], [1, .45]].forEach(([x, z]) => mesh(new THREE.BoxGeometry(.06, .72, .06), M('#5a3420'), V(x, .36, z), o));
  OF.lap = laptop(o, V(.42, .775, .02), -2.55);
  // mug, sticky notes, mini tree, papers, desk lamp
  const mug = mesh(new THREE.CylinderGeometry(.06, .055, .13, 20), M('#f2efe8', { roughness: .3 }), V(-.55, .84, .25), o); mesh(new THREE.TorusGeometry(.04, .012, 8, 16), M('#f2efe8'), V(-.61, .845, .25), o).rotation.y = Math.PI / 2;
  mesh(new THREE.CylinderGeometry(.052, .052, .01, 20), M('#3a2010'), V(-.55, .9, .25), o, false);
  [['#ffd23a', -.78, .05], ['#7fd6ff', -.7, -.05]].forEach(([c, x, z], k) => { const n = mesh(new THREE.BoxGeometry(.12, .005, .12), M(c), V(x, .78, z), o); n.rotation.y = .3 * k - .2; });
  const tr = new THREE.Group(); tr.position.set(-.82, .775, -.3); o.add(tr); [[.16, .2, .05], [.12, .17, .17], [.08, .13, .27]].forEach(([r, h, y]) => mesh(new THREE.ConeGeometry(r, h, 14), M('#1f7a45'), V(0, y + h / 2, 0), tr));
  mesh(new THREE.CylinderGeometry(.05, .06, .06, 12), M('#8a2a2a'), V(0, .03, 0), tr); OF.treeB = glows(tr, 7, [-.1, .08, -.1, .2, .25, .2], ['#ffd23a', '#ff4a5a', '#7fd6ff'], .02);
  mesh(new THREE.BoxGeometry(.32, .01, .42), M('#f7f4ec'), V(.05, .78, .35), o).rotation.y = .2;
  const lamp = new THREE.Group(); lamp.position.set(.95, .775, -.32); o.add(lamp); mesh(new THREE.CylinderGeometry(.09, .1, .03, 20), M('#2a2a2e', { metalness: .5, roughness: .3 }), V(0, .015, 0), lamp);
  mesh(new THREE.CylinderGeometry(.015, .015, .42, 8), M('#2a2a2e', { metalness: .5 }), V(0, .22, 0), lamp); const sh = mesh(new THREE.ConeGeometry(.12, .14, 20, 1, true), M('#2a2a2e', { side: THREE.DoubleSide, metalness: .5 }), V(-.06, .44, 0), lamp); sh.rotation.z = .6;
  mesh(new THREE.SphereGeometry(.04, 10, 8), E('#fff1c8', 3), V(-.1, .41, 0), lamp, false);
  OF.fairy = fairy(o, [V(-3, 3.2, -2.1), V(-1.5, 2.85, -2.1), V(0, 3.1, -2.1), V(1.5, 2.8, -2.1), V(3, 3.15, -2.1)], 22, ['#ffcf6a', '#ff5a6a', '#7fd6ff', '#9bff9b']);
  OF.glow = glows(o, 16, [-3, .9, -2.1, 6, 1.4, .05], ['#ffcf6a', '#ff8a5a', '#ffd9a0'], .06);
  // shelf with binders behind
  mesh(new THREE.BoxGeometry(1.4, .05, .3), M('#4a2416'), V(1.5, 1.6, -2.05), o); for (let k = 0; k < 7; k++) mesh(new THREE.BoxGeometry(.09, .34, .26), M(['#e8c86a', '#5a8ad8', '#e85a5a', '#6ac88a'][k % 4]), V(1.0 + k * .13, 1.8, -2.05), o);
  // lights
  const key = new THREE.SpotLight('#ffd9b0', 11, 9, .6, .6, 1.6); key.position.set(1.6, 3.2, 2.2); key.target.position.set(0, 1, -.6); o.add(key, key.target); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.0005;
  const lampL = new THREE.PointLight('#ffcf8a', 2.4, 3, 1.6); lampL.position.set(.85, 1.2, -.2); o.add(lampL); lampL.castShadow = true;
  const rim = new THREE.PointLight('#ff5a6a', 3.5, 5, 1.6); rim.position.set(-1.6, 2.2, -1.6); o.add(rim); const fill = new THREE.PointLight('#8aa6ff', 1.2, 6, 1.5); fill.position.set(-1.8, 1.3, 1.8); o.add(fill);
  o.add(new THREE.HemisphereLight('#ffd6c0', '#3a1a10', .35)); OF.key = key; }
// ---------- LIVING ROOM (x = 30) ----------
export const LV = {};
{ const o = new THREE.Group(); scene.add(o); o.position.set(30, 0, 0); LV.o = o;
  mesh(new THREE.PlaneGeometry(10, 10), M('#ffffff', { map: planks('#b56a3a', [4, 4]), roughness: .55 }), V(0, 0, 0), o, false).rotation.x = -Math.PI / 2;
  const wall = M('#ffffff', { map: stripes('#5a1e5e', '#4c1850', 12, [5, 2]), roughness: .9 });
  mesh(new THREE.PlaneGeometry(10, 5), wall, V(0, 2.5, -3), o, false); mesh(new THREE.BoxGeometry(10, .16, .05), M('#f0d8e8'), V(0, .08, -2.97), o, false);
  [-3.4, 3.4].forEach(x => { const w = mesh(new THREE.PlaneGeometry(7, 5), wall, V(x, 2.5, 0), o, false); w.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; });
  // window with snow
  const wt = canvasTex(512, 640); LV.winT = wt; mesh(new THREE.PlaneGeometry(1.5, 1.7), new THREE.MeshBasicMaterial({ map: wt.tx, toneMapped: false, color: '#cfd6ff' }), V(.1, 1.75, -2.98), o, false);
  const fm = M('#f4f0f4'); [[0, .87, 1.62, .08], [0, -.87, 1.62, .08], [-.77, 0, .08, 1.82], [.77, 0, .08, 1.82], [0, 0, .05, 1.7], [0, .1, 1.5, .05]].forEach(([x, y, w, h]) => mesh(new THREE.BoxGeometry(w, h, .06), fm, V(.1 + x, 1.75 + y, -2.95), o));
  mesh(new THREE.BoxGeometry(1.8, .06, .2), fm, V(.1, .85, -2.88), o);
  [-1, 1].forEach(d => { const c = mesh(new THREE.CylinderGeometry(.22, .3, 2.4, 16, 1, true, 0, Math.PI), M('#c41f45', { roughness: .9, side: THREE.DoubleSide }), V(.1 + d * 1.05, 1.5, -2.85), o); c.rotation.y = Math.PI; c.scale.z = .5; });
  // tree
  const tr = new THREE.Group(); tr.position.set(-1.55, 0, -2.0); o.add(tr); LV.tree = tr; const tm = M('#2f9a4e', { roughness: .75 });
  [[.95, 1.0, .35], [.78, .85, .95], [.6, .75, 1.45], [.4, .6, 1.9]].forEach(([r, h, y]) => mesh(new THREE.ConeGeometry(r, h, 24), tm, V(0, y + h / 2 - .1, 0), tr));
  mesh(new THREE.CylinderGeometry(.09, .11, .3, 12), M('#6a3a1a'), V(0, .15, 0), tr);
  const star = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU + Math.PI / 2, r = k % 2 ? .07 : .17; k ? star.lineTo(Math.cos(a) * r, Math.sin(a) * r) : star.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  mesh(new THREE.ExtrudeGeometry(star, { depth: .04, bevelEnabled: true, bevelSize: .015, bevelThickness: .015 }), E('#ffd23a', 1.6), V(0, 2.5, 0), tr, false);
  LV.baubles = []; for (let k = 0; k < 34; k++) { const y = .35 + hash(k) * 1.75, rr = (1 - (y - .25) / 2.2) * .9 + .05, a = hash(k + 9) * TAU;
    LV.baubles.push(mesh(new THREE.SphereGeometry(k % 3 ? .045 : .065, 12, 10), k % 3 ? E(['#ffd23a', '#ff4a6a', '#8ad8ff', '#ffffff'][k % 4], 2.4) : M(['#e2333f', '#ffd23a', '#4a8af0'][k % 3], { metalness: .7, roughness: .2 }), V(Math.cos(a) * rr, y, Math.sin(a) * rr), tr, false)); }
  const tl = new THREE.PointLight('#ffcf8a', 3, 3.5, 1.6); tl.position.set(-1.2, 1.3, -1.4); o.add(tl);
  // sofa
  const sofaM = M('#1f9a86', { roughness: .85 }); mesh(new RoundedBoxGeometry(2.2, .42, .9, 4, .1), sofaM, V(.4, .3, -2.25), o); mesh(new RoundedBoxGeometry(2.2, .75, .28, 4, .1), sofaM, V(.4, .72, -2.62), o);
  [-.6, 1.4].forEach(x => mesh(new RoundedBoxGeometry(.26, .62, .9, 4, .1), sofaM, V(x, .45, -2.25), o)); mesh(new RoundedBoxGeometry(.44, .4, .14, 4, .06), M('#ffd23a', { roughness: .9 }), V(1.05, .72, -2.45), o).rotation.z = -.2;
  // rug, coffee table, laptop, mug, gift boxes later
  const rugT = canvasTex(512, 512); { const g = rugT.g; g.fillStyle = '#e0337a'; g.fillRect(0, 0, 512, 512); g.strokeStyle = '#ffffff'; g.lineWidth = 16; [200, 150, 100].forEach(r => { g.beginPath(); g.arc(256, 256, r, 0, TAU); g.stroke(); }); }
  const rug = mesh(new THREE.CircleGeometry(1.5, 64), M('#ffffff', { map: rugT.tx, roughness: 1 }), V(.4, .006, -1.0), o, false); rug.rotation.x = -Math.PI / 2; rug.scale.set(1.3, 1, 1);
  const tbm = M('#e8487a', { roughness: .5 }); mesh(new RoundedBoxGeometry(1.2, .06, .6, 3, .02), tbm, V(.4, .44, -1.2), o); [[-.15, -1.42], [.95, -1.42], [-.15, -.98], [.95, -.98]].forEach(([x, z]) => mesh(new THREE.CylinderGeometry(.03, .03, .42, 10), M('#3a2a3a'), V(x, .21, z), o));
  LV.lap = laptop(o, V(.42, .47, -1.28), Math.PI);
  mesh(new THREE.CylinderGeometry(.05, .045, .11, 20), M('#ffffff', { roughness: .3 }), V(.0, .52, -1.1), o);
  // wall calendar + clock
  const ct = canvasTex(256, 300); LV.drawCal = () => { const g = ct.g; g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 300); g.fillStyle = '#e2333f'; g.fillRect(0, 0, 256, 80); g.fillStyle = '#fff'; g.font = "56px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DIC', 128, 44);
    g.fillStyle = '#2a2233'; g.font = "150px 'Lilita One'"; g.fillText('23', 128, 180); g.font = "22px 'Lilita One'"; g.fillStyle = '#8a7f9c'; g.fillText('2 giorni a Natale', 128, 268); ct.tx.needsUpdate = true; };
  LV.cal = mesh(new RoundedBoxGeometry(.5, .6, .03, 2, .02), [M('#fff'), M('#fff'), M('#fff'), M('#fff'), new THREE.MeshStandardMaterial({ map: ct.tx, roughness: .6 }), M('#fff')], V(1.75, 1.85, -2.96), o);
  LV.clock = ledClock(o, V(.1, 3.05, -2.94), 1.3);
  LV.fairy = fairy(o, [V(-3.3, 3.5, -2.9), V(-1.8, 3.2, -2.9), V(-.2, 3.55, -2.9), V(1.6, 3.2, -2.9), V(3.3, 3.5, -2.9)], 24, ['#ffcf6a', '#ff5a8a', '#7fd6ff', '#9bff9b']);
  LV.glow = glows(o, 12, [-3, 1.0, -2.9, 6, 1.6, .05], ['#ffcf6a', '#ff8ac0', '#ffd9a0'], .05);
  LV.gifts = [giftBox(o, V(-1.1, 0, -1.45), .8, '#e2333f', '#ffd23a'), giftBox(o, V(-1.75, 0, -1.25), .65, '#3a8af0', '#ffffff'), giftBox(o, V(-1.35, 0, -1.0), 1.1, '#ffd23a', '#e2333f')];
  LV.gifts[2].visible = false;
  const key = new THREE.SpotLight('#ffe0c0', 20, 10, .65, .6, 1.6); key.position.set(1.8, 3.4, 2.2); key.target.position.set(.3, .9, -1.8); o.add(key, key.target); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.0005;
  const rim = new THREE.PointLight('#c86aff', 3, 6, 1.5); rim.position.set(2.2, 2.4, -2.2); o.add(rim); const fill = new THREE.PointLight('#8aa6ff', 1.2, 6, 1.5); fill.position.set(-2, 1.4, 1.5); o.add(fill);
  o.add(new THREE.HemisphereLight('#ffd6e8', '#3a1030', .35)); }
export function drawSnow(t) { const g = LV.winT.g; const gr = g.createLinearGradient(0, 0, 0, 640); gr.addColorStop(0, '#0a1238'); gr.addColorStop(1, '#2a3a7a'); g.fillStyle = gr; g.fillRect(0, 0, 512, 640);
  g.fillStyle = '#141c48'; for (let k = 0; k < 7; k++) g.fillRect(k * 80 - 10, 470 - hash(k) * 150, 66, 300); g.fillStyle = '#ffd27a'; for (let k = 0; k < 18; k++) g.fillRect(hash(k + 5) * 500, 380 + hash(k + 8) * 200, 10, 14);
  g.fillStyle = '#eef2ff'; g.fillRect(0, 600, 512, 40); g.fillStyle = '#ffffff'; for (let k = 0; k < 70; k++) { const x = (hash(k) * 512 + Math.sin(t * 1.2 + k) * 14 + 512) % 512, y = (hash(k + 50) * 640 + t * (40 + hash(k + 9) * 60)) % 640; g.globalAlpha = .5 + hash(k + 3) * .5; g.beginPath(); g.arc(x, y, 2 + hash(k + 7) * 4, 0, TAU); g.fill(); }
  g.globalAlpha = 1; LV.winT.tx.needsUpdate = true; }
let _st = false;
export function twinkle(t) { if (!_st && document.fonts.check("150px 'Lilita One'")) { _st = true; LV.drawCal(); drawEuro(); } [...OF.fairy, ...LV.fairy, ...LV.baubles.filter(b => b.material.emissiveIntensity)].forEach((b, k) => { if (b.material.emissive) b.material.emissiveIntensity = 1.4 + 1.4 * (.5 + .5 * Math.sin(t * 2.2 + k * 1.7)); }); }
// ---------- coins ----------
const euroT = canvasTex(256, 256); const drawEuro = () => { const g = euroT.g; const gr = g.createRadialGradient(100, 90, 20, 128, 128, 140); gr.addColorStop(0, '#ffe58a'); gr.addColorStop(1, '#e0a012'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = '#b8780a'; g.lineWidth = 12; g.beginPath(); g.arc(128, 128, 104, 0, TAU); g.stroke(); g.font = "150px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#b8780a'; g.fillText('€', 132, 140); g.fillStyle = '#fff4c0'; g.fillText('€', 124, 132); euroT.tx.needsUpdate = true; };
const goldM = M('#ffc23a', { metalness: 1, roughness: .25 }), faceM = new THREE.MeshStandardMaterial({ map: euroT.tx, metalness: .6, roughness: .3 });
export const RAIN = new THREE.InstancedMesh(new THREE.CylinderGeometry(.06, .06, .012, 28), goldM, 70); cam.add(RAIN); RAIN.visible = false;
const dummy = new THREE.Object3D();
export function coinRain(t, t0, a = 1) { if (t < t0 || a <= 0) { RAIN.visible = false; return; } RAIN.visible = true;
  for (let k = 0; k < 70; k++) { const sp = .7 + hash(k + 3) * .5, u = ((t - t0) * sp * .45 + hash(k) * (t - t0 < 1.5 ? .3 : 1)) % 1, z = -1.3 - hash(k + 9) * 1.4, f = -z;
    dummy.position.set((hash(k + 17) - .5) * .9 * f, lerp(.75, -.75, u) * f, z); dummy.rotation.set(t * (3 + hash(k + 5) * 4) + k, k, t * 2 + k); dummy.scale.setScalar(clamp(a)); dummy.updateMatrix(); RAIN.setMatrixAt(k, dummy.matrix); }
  RAIN.instanceMatrix.needsUpdate = true; }
export const COIN = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .02, 48), [goldM, faceM, faceM]); scene.add(COIN); COIN.visible = false;
// ---------- laptop screens (800 x 500) ----------
const T2 = (g, s, x, y, px, c, al = 'center', f = 'Lilita One') => { g.font = `${px}px '${f}'`; g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const RR = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
export function scrChat(g, t, a1, a2) { RR(g, 0, 0, 800, 500, 0, '#f4f2f8'); RR(g, 0, 0, 800, 70, 0, '#ffffff'); g.fillStyle = '#e04a7a'; g.beginPath(); g.arc(50, 35, 22, 0, TAU); g.fill(); T2(g, 'L', 50, 37, 26, '#fff');
  T2(g, 'Laura · Amministrazione', 86, 28, 26, '#2a2233', 'left'); T2(g, 'ultimo messaggio: 3 ottobre', 86, 52, 17, '#9a92a8', 'left');
  if (a1 > 0) { g.globalAlpha = Math.min(1, a1); T2(g, '12 MARZO', 400, 110, 18, '#a8a0b8'); RR(g, 30, 135, 440, 70, 24, '#ffffff'); T2(g, 'Hai la fattura 214?', 56, 171, 30, '#2a2233', 'left'); g.globalAlpha = 1; }
  if (a2 > 0) { g.globalAlpha = Math.min(1, a2); T2(g, '3 OTTOBRE', 400, 250, 18, '#a8a0b8'); RR(g, 400, 275, 370, 70, 24, '#6a4af0'); T2(g, 'Fatto, grazie!', 585, 311, 32, '#ffffff'); g.globalAlpha = 1; }
  RR(g, 20, 430, 760, 50, 25, '#ffffff'); T2(g, 'Scrivi un messaggio…', 50, 456, 20, '#b0a8c0', 'left'); }
export function scrBal(g, t, amt, sub = 'Saldo disponibile', col = '#e2333f') { RR(g, 0, 0, 800, 500, 0, '#f7f5fb'); RR(g, 0, 0, 800, 70, 0, '#2a2233'); T2(g, 'Il mio conto', 30, 36, 26, '#fff', 'left'); T2(g, '23:1' + (Math.floor(t) % 2 ? '0' : '0'), 770, 36, 20, '#a8a0b8', 'right');
  T2(g, sub, 400, 150, 30, '#8a7f9c'); T2(g, amt, 400, 250, 120, col); RR(g, 120, 340, 560, 6, 3, '#e6e0ee'); RR(g, 120, 340, 560 * .12, 6, 3, col); T2(g, 'Dicembre: speso 88%', 400, 380, 22, '#8a7f9c'); }
export function scrShop(g, t, tabs, sel = -1) { RR(g, 0, 0, 800, 500, 0, '#ffffff'); RR(g, 0, 0, 800, 46, 0, '#dcd8e4'); const n = 16; for (let k = 0; k < n; k++) { RR(g, 6 + k * 47, 8, 44, 38, 8, k === n - 1 ? '#ffffff' : '#ece8f2'); RR(g, 14 + k * 47, 20, 14, 14, 3, ['#ff9a3a', '#4a8af0', '#e2333f', '#22b462'][k % 4]); }
  g.fillStyle = '#e2333f'; g.beginPath(); g.arc(770, 26, 20, 0, TAU); g.fill(); T2(g, String(tabs), 770, 27, 20, '#fff');
  RR(g, 0, 46, 800, 46, 0, '#2a2233'); RR(g, 150, 54, 500, 30, 15, '#ffffff'); T2(g, 'idee regalo papà', 170, 70, 17, '#8a7f9c', 'left');
  for (let k = 0; k < 8; k++) { const x = 20 + (k % 4) * 192, y = 108 + Math.floor(k / 4) * 192; RR(g, x, y, 178, 178, 14, k === sel ? '#fff4d6' : '#f4f2f8'); if (k === sel) { g.strokeStyle = '#ffb02a'; g.lineWidth = 5; g.strokeRect(x + 2, y + 2, 174, 174); }
    RR(g, x + 34, y + 18, 110, 92, 14, ['#ffd0a0', '#bfe0ff', '#ffc0d0', '#d0f0c0', '#e8d8ff', '#ffe6a0', '#c8f0f0', '#f0d0c0'][k]); RR(g, x + 16, y + 124, 120, 12, 6, '#d8d0e4'); T2(g, (19 + hash(k) * 90).toFixed(0) + ',99 €', x + 16, y + 156, 22, '#2a2233', 'left'); } }
export function scrProd(g, t, price = '80,00 €') { RR(g, 0, 0, 800, 500, 0, '#ffffff'); RR(g, 0, 0, 800, 46, 0, '#2a2233'); T2(g, '‹  Torna ai risultati', 20, 24, 18, '#fff', 'left');
  RR(g, 40, 80, 340, 340, 22, '#eef3ff'); g.strokeStyle = '#2a2233'; g.lineWidth = 18; g.beginPath(); g.arc(210, 250, 95, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); RR(g, 98, 240, 56, 100, 22, '#4a8af0'); RR(g, 266, 240, 56, 100, 22, '#4a8af0');
  T2(g, 'Cuffie wireless', 420, 110, 36, '#2a2233', 'left'); T2(g, '★★★★★  2.184 recensioni', 420, 152, 20, '#ffb02a', 'left'); T2(g, price, 420, 230, 72, '#2a2233', 'left'); T2(g, 'Consegna entro il 24 dicembre', 420, 290, 20, '#22b462', 'left');
  RR(g, 420, 340, 330, 64, 32, '#ffb02a'); T2(g, 'Aggiungi al carrello', 585, 373, 26, '#2a2233'); }
export function scrSteps(g, t, CODE, tc, ta, t50, green = '#22b462') { RR(g, 0, 0, 800, 500, 0, '#fffaf0'); RR(g, 0, 0, 800, 84, 0, '#ffd23a'); g.fillStyle = '#fff'; g.beginPath(); g.arc(56, 42, 28, 0, TAU); g.fill(); g.strokeStyle = '#2a2233'; g.lineWidth = 5; g.stroke(); T2(g, 'B', 56, 45, 34, '#2a2233'); T2(g, 'Buddy', 100, 44, 40, '#2a2233', 'left');
  T2(g, 'Codice amico', 40, 125, 22, '#8a7f9c', 'left'); RR(g, 30, 145, 460, 66, 16, '#ffffff'); g.strokeStyle = '#d8cfe6'; g.lineWidth = 3; g.strokeRect(31, 146, 458, 64); T2(g, CODE.slice(0, Math.floor(clamp((t - tc) * 4) * CODE.length)), 260, 179, 30, '#2a2233', 'center', 'JB Mono');
  if (t > tc + 1.1) { g.fillStyle = green; g.beginPath(); g.arc(462, 178, 20, 0, TAU); g.fill(); T2(g, '✓', 462, 180, 26, '#fff'); }
  const ka = clamp((t - ta + .2) / .3); if (ka > 0) { g.globalAlpha = ka; RR(g, 30, 240, 460, 90, 18, '#e9fbef'); T2(g, 'Acquisto ≥ 10 € con la carta', 56, 272, 26, '#2a2233', 'left'); T2(g, 'entro 30 giorni', 56, 306, 20, '#8a7f9c', 'left'); g.fillStyle = green; g.beginPath(); g.arc(456, 285, 20, 0, TAU); g.fill(); T2(g, '✓', 456, 287, 26, '#fff'); g.globalAlpha = 1; }
  RR(g, 530, 145, 240, 160, 18, '#4a6cf7'); RR(g, 556, 175, 46, 34, 6, '#ffd23a'); T2(g, '•••• 2026', 650, 270, 22, '#ffffff');
  const ba = clamp((t - t50 + .2) / .35); if (ba > 0) { g.save(); g.translate(400, 410); const k = back(ba, 2.4); g.scale(k, k); T2(g, 'Bonus di benvenuto', 0, -42, 22, '#8a7f9c'); T2(g, '+50,00 €', 0, 14, 64, green); g.restore(); } }
export { THREE, TAU };
