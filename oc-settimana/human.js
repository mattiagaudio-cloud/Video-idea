// Blocky voxel-style 3D person (original design): cube head with a pixel-art face, box limbs, pixel-noise clothes.
// Same rig/API as before: h.root, h.walk(phase, amt), h.sit(a), h.rest(), h.face({happy, shock, sad}), h.handR / h.handL, joints AL/AR/LL/LR, head, spine, pelvis.
import { THREE, V, M } from './k3d.js';
function pix(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; return t; }
const shade = (hex, k) => { const c = new THREE.Color(hex); c.multiplyScalar(k); return '#' + c.getHexString(); };
function noiseTex(base, seed = 1, n = 8) { return pix(n, n, g => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const r = Math.abs(Math.sin((x + 1) * 12.9898 + (y + 1) * 78.233 + seed) * 43758.5453) % 1; g.fillStyle = shade(base, .86 + r * .22); g.fillRect(x, y, 1, 1); } }); }
const mat = (tex, o = {}) => new THREE.MeshStandardMaterial({ map: tex, roughness: .85, ...o });
function box(w, h, d, m, parent, pos) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); if (pos) b.position.copy(pos); b.castShadow = true; b.receiveShadow = true; parent.add(b); return b; }

export function human(o) {
  const seed = (o.top || '').length + (o.skin || '').charCodeAt(1);
  const skinM = mat(noiseTex(o.skin, seed, 4), { roughness: .7 }), topM = mat(noiseTex(o.top, seed + 3)), pantM = mat(noiseTex(o.pants, seed + 5)), shoeM = mat(noiseTex(o.shoes || '#eeeeee', seed + 7, 4)), hairM = mat(noiseTex(o.hair, seed + 9));
  const coatM = o.coat ? mat(noiseTex(o.coat, seed + 11)) : null, sleeveM = coatM || topM;
  const hs = o.hairStyle || 'short';
  // pixel faces (8×8)
  const faces = {};
  function faceTex(kind) { if (faces[kind]) return faces[kind]; faces[kind] = pix(8, 8, g => {
    const P = (x, y, c) => { g.fillStyle = c; g.fillRect(x, y, 1, 1); };
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) P(x, y, shade(o.skin, .95 + ((x * 7 + y * 3) % 5) * .025));
    if (hs !== 'bald') { for (let x = 0; x < 8; x++) { P(x, 0, o.hair); P(x, 1, o.hair); } P(0, 2, o.hair); P(7, 2, o.hair); if (hs === 'long' || hs === 'curly') { P(0, 3, o.hair); P(7, 3, o.hair); } }
    if (o.beanie) for (let x = 0; x < 8; x++) { P(x, 0, o.beanie); P(x, 1, shade(o.beanie, .8)); }
    const eye = o.eyes || '#3a2a1e'; const shock = kind === 'shock';
    [[1, 2], [5, 6]].forEach(([a, b]) => { P(a, 4, '#ffffff'); P(b, 4, '#ffffff'); P(a === 1 ? 2 : 5, 4, eye); if (shock) { P(a, 3, '#ffffff'); P(b, 3, '#ffffff'); } });
    const brow = shade(o.hair, .8); if (kind === 'sad') { P(1, 2, brow); P(2, 3, brow); P(6, 2, brow); P(5, 3, brow); } else if (!shock) { P(1, 3, brow); P(2, 3, brow); P(5, 3, brow); P(6, 3, brow); } else { P(1, 2, brow); P(2, 2, brow); P(5, 2, brow); P(6, 2, brow); }
    if (o.glasses) { ['#151515'].forEach(c => { P(0, 4, c); P(3, 4, c); P(4, 4, c); P(7, 4, c); P(1, 3, c); P(2, 3, c); P(5, 3, c); P(6, 3, c); P(1, 5, c); P(2, 5, c); P(5, 5, c); P(6, 5, c); }); }
    P(3, 5, shade(o.skin, .8)); P(4, 5, shade(o.skin, .8));
    const lip = '#7a2a2a';
    if (kind === 'happy') { P(2, 6, lip); P(5, 6, lip); P(3, 7, lip); P(4, 7, lip); P(3, 6, '#ffffff'); P(4, 6, '#ffffff'); }
    else if (shock) { P(3, 6, '#2a0a0a'); P(4, 6, '#2a0a0a'); P(3, 7, '#2a0a0a'); P(4, 7, '#2a0a0a'); }
    else if (kind === 'sad') { P(3, 6, lip); P(4, 6, lip); P(2, 7, lip); P(5, 7, lip); }
    else { P(3, 6, lip); P(4, 6, lip); P(2, 6, shade(lip, 1.3)); P(5, 6, shade(lip, 1.3)); }
    if (o.beard) for (let x = 1; x < 7; x++) P(x, 7, o.hair);
  }); return faces[kind]; }
  const sideT = pix(8, 8, g => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = shade(o.skin, .93 + ((x + y * 3) % 4) * .03); g.fillRect(x, y, 1, 1); } if (hs !== 'bald') { g.fillStyle = o.hair; g.fillRect(0, 0, 8, 2); g.fillRect(hs === 'long' ? 3 : 5, 2, 8, hs === 'long' ? 6 : 2); } if (o.beanie) { g.fillStyle = o.beanie; g.fillRect(0, 0, 8, 2); } g.fillStyle = shade(o.skin, .8); g.fillRect(3, 4, 1, 2); });
  const backT = pix(8, 8, g => { g.fillStyle = hs === 'bald' ? o.skin : o.hair; g.fillRect(0, 0, 8, 8); if (hs === 'short') { g.fillStyle = o.skin; g.fillRect(0, 6, 8, 2); } if (o.beanie) { g.fillStyle = o.beanie; g.fillRect(0, 0, 8, 2); } });
  const topT = o.beanie ? noiseTex(o.beanie, seed, 8) : hs === 'bald' ? noiseTex(o.skin, seed, 4) : noiseTex(o.hair, seed + 1);
  const sideM = mat(sideT, { roughness: .7 }), sideMf = sideM.clone(); sideMf.map = sideT.clone(); sideMf.map.repeat.x = -1; sideMf.map.offset.x = 1; sideMf.map.wrapS = THREE.RepeatWrapping; sideMf.map.needsUpdate = true;
  const faceM = mat(faceTex('neutral'), { roughness: .7 });
  const root = new THREE.Group();
  const pelvis = new THREE.Group(); root.add(pelvis); const P0 = 1.01; pelvis.position.y = P0;
  box(.34, .14, .2, pantM, pelvis, V(0, .02, 0));
  const spine = new THREE.Group(); spine.position.y = .06; pelvis.add(spine);
  box(.34, .42, .2, topM, spine, V(0, .21, 0));
  if (coatM) { box(.36, .5, .215, coatM, spine, V(0, .17, -.005)); box(.1, .4, .02, topM, spine, V(0, .23, .105)); }
  if (o.scarf) { const sm = mat(noiseTex(o.scarf, seed + 13, 4)); box(.3, .07, .24, sm, spine, V(0, .44, 0)); box(.07, .2, .03, sm, spine, V(.07, .32, .125)); }
  if (o.hood) box(.26, .1, .1, topM, spine, V(0, .44, -.12));
  const head = new THREE.Group(); head.position.set(0, .44, 0); spine.add(head);
  const hm = [sideM, sideMf, mat(topT, { roughness: .7 }), mat(noiseTex(o.skin, seed, 4)), faceM, mat(backT, { roughness: .7 })];
  box(.28, .28, .28, hm, head, V(0, .15, 0));
  if (hs === 'curly' || hs === 'long') box(.3, .06, .3, hairM, head, V(0, .29, -.005));
  if (hs === 'long') box(.3, .22, .05, hairM, head, V(0, .1, -.155));
  if (o.beanie) box(.3, .08, .3, mat(noiseTex(o.beanie, seed, 4)), head, V(0, .29, 0));
  if (o.glasses) { const gm = M('#151515', { roughness: .4 }); box(.3, .02, .02, gm, head, V(0, .17, .148)); }
  const arm = d => { const sh = new THREE.Group(); sh.position.set(d * .23, .4, 0); spine.add(sh); box(.12, .3, .12, sleeveM, sh, V(0, -.12, 0)); const el = new THREE.Group(); el.position.y = -.27; sh.add(el);
    box(.115, .28, .115, o.short ? skinM : sleeveM, el, V(0, -.12, 0)); const wr = new THREE.Group(); wr.position.y = -.25; el.add(wr); box(.11, .1, .11, skinM, wr, V(0, -.04, 0));
    const hand = new THREE.Group(); hand.position.y = -.08; wr.add(hand); return { sh, el, wr, hand }; };
  const AL = arm(-1), AR = arm(1);
  const leg = d => { const hip = new THREE.Group(); hip.position.set(d * .085, -.03, 0); pelvis.add(hip); box(.15, .46, .17, pantM, hip, V(0, -.21, 0));
    const kn = new THREE.Group(); kn.position.y = -.45; hip.add(kn); box(.145, .45, .165, pantM, kn, V(0, -.2, 0)); const an = new THREE.Group(); an.position.y = -.44; kn.add(an);
    box(.16, .09, .23, shoeM, an, V(0, -.035, .03)); return { hip, kn, an }; };
  const LL = leg(-1), LR = leg(1);
  function rest() { pelvis.position.y = P0; pelvis.rotation.set(0, 0, 0); spine.rotation.set(0, 0, 0); head.rotation.set(0, 0, 0);
    [AL, AR].forEach((a, k) => { a.sh.rotation.set(.04, 0, (k ? 1 : -1) * -.05); a.el.rotation.set(-.08, 0, 0); a.wr.rotation.set(0, 0, 0); });
    [LL, LR].forEach(l => { l.hip.rotation.set(0, 0, 0); l.kn.rotation.set(0, 0, 0); l.an.rotation.set(0, 0, 0); }); }
  function walk(ph, amt = 1) { [[LL, 0], [LR, Math.PI]].forEach(([l, o2]) => { const p = ph + o2; l.hip.rotation.x = -.5 * Math.sin(p) * amt; l.kn.rotation.x = amt * (.05 + .55 * Math.max(0, Math.cos(p - .2)) ** 1.6); });
    [[AL, Math.PI], [AR, 0]].forEach(([a, o2]) => { a.sh.rotation.x = -.55 * Math.sin(ph + o2) * amt + .04; a.el.rotation.x = -.1; });
    pelvis.position.y = P0 - .02 * amt + .02 * Math.abs(Math.cos(ph)) * amt; head.rotation.y = .04 * Math.sin(ph) * amt; }
  function sit(a = 1, seatY = .46) { pelvis.position.y = THREE.MathUtils.lerp(P0, seatY + .07, a); [LL, LR].forEach(l => { l.hip.rotation.x = -Math.PI / 2 * a; l.kn.rotation.x = Math.PI / 2 * a; l.an.rotation.x = 0; }); }
  let cur = 'neutral'; function face(f = {}) { const k = f.shock > .5 ? 'shock' : f.happy > .5 ? 'happy' : f.sad > .5 ? 'sad' : 'neutral'; if (k !== cur) { cur = k; faceM.map = faceTex(k); faceM.needsUpdate = true; } }
  rest(); face();
  return { root, pelvis, spine, head, AL, AR, LL, LR, rest, walk, sit, face, handR: AR.hand, handL: AL.hand, headTop: .29 };
}
export function holdPhone(h, a = 1, side = 'R') { const A = side === 'R' ? h.AR : h.AL, d = side === 'R' ? 1 : -1; A.sh.rotation.x = THREE.MathUtils.lerp(A.sh.rotation.x, -.3, a); A.sh.rotation.z = THREE.MathUtils.lerp(A.sh.rotation.z, d * .15, a); A.el.rotation.x = THREE.MathUtils.lerp(A.el.rotation.x, -1.4, a); A.el.rotation.y = THREE.MathUtils.lerp(0, -d * .5, a); A.wr.rotation.x = THREE.MathUtils.lerp(0, .25, a); }
export function phoneProp(col = '#9a9ca4', scr = '#cfe0ff') { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(.09, .17, .014), M(col, { metalness: .6, roughness: .35 })); b.castShadow = true; g.add(b);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(.08, .155), new THREE.MeshStandardMaterial({ color: '#000', emissive: scr, emissiveIntensity: 1.1 })); s.position.z = .0072; g.add(s); g.userData.scr = s; return g; }
