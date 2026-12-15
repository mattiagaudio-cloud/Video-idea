// Realistic-proportion 3D human (no cartoon head): FK skeleton with walk cycle, sitting pose, arm/hand rig, simple face states.
// Faces +z. Height ≈ 1.78 m. API: h.root, h.walk(phase, amt), h.sit(a), h.rest(), h.face({happy, shock, sad}), h.handR / h.handL (attach props), joints exposed.
import { THREE, RoundedBoxGeometry, V, M } from './k3d.js';
const TAU = Math.PI * 2;
function cloth(base, kind) { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  if (kind === 'denim') { for (let k = 0; k < 2600; k++) { g.fillStyle = `rgba(${Math.random() > .5 ? '255,255,255' : '0,0,0'},${.04 + Math.random() * .05})`; g.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 3, 1); } }
  else for (let k = 0; k < 1800; k++) { g.fillStyle = `rgba(${Math.random() > .5 ? '255,255,255' : '0,0,0'},${.02 + Math.random() * .04})`; g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2); return t; }
function part(geo, mat, parent, pos, sc) { const m = new THREE.Mesh(geo, mat); if (pos) m.position.copy(pos); if (sc) m.scale.set(...sc); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; }
const G = { cap: (r, l) => new THREE.CapsuleGeometry(r, l, 6, 18), sph: (r, w = 24, h = 18) => new THREE.SphereGeometry(r, w, h) };
const torsoProfile = (k = 1) => new THREE.LatheGeometry([[0, -.02], [.15, -.02], [.155, .08], [.158, .2], [.175, .33], [.19, .4], [.175, .45], [.1, .5], [0, .51]].map(([r, y]) => new THREE.Vector2(r * k, y)), 28);

export function human(o) {
  const root = new THREE.Group();
  const skinM = new THREE.MeshPhysicalMaterial({ color: o.skin, roughness: .5, sheen: .4, sheenColor: new THREE.Color('#ff9a80'), sheenRoughness: .6 });
  const topM = M('#ffffff', { map: cloth(o.top, 'knit'), roughness: .9 }), pantM = M('#ffffff', { map: cloth(o.pants, o.jeans === false ? 'knit' : 'denim'), roughness: .92 });
  const shoeM = M(o.shoes || '#f0f0f0', { roughness: .45 }), soleM = M(o.sole || '#ffffff', { roughness: .6 }), hairM = M(o.hair, { roughness: .55 });
  const pelvis = new THREE.Group(); root.add(pelvis); const P0 = 1.01; pelvis.position.y = P0;
  part(G.sph(.15), pantM, pelvis, V(0, .01, 0), [1.0, .6, .72]);
  const spine = new THREE.Group(); spine.position.y = .04; pelvis.add(spine);
  const torso = part(torsoProfile(o.bulk || 1), topM, spine, V(0, 0, 0), [1, 1, .66]);
  if (o.coat) { part(torsoProfile(1.06), M(o.coat, { roughness: .8 }), spine, V(0, -.12, 0), [1.02, 1.16, .7]); }
  if (o.scarf) { part(new THREE.TorusGeometry(.085, .035, 10, 24), M(o.scarf, { roughness: .95 }), spine, V(0, .5, .01), [1, 1, .9]).rotation.x = Math.PI / 2 - .2; part(new RoundedBoxGeometry(.09, .26, .03, 2, .012), M(o.scarf, { roughness: .95 }), spine, V(.05, .36, .13)); }
  if (o.hood) part(G.sph(.12), topM, spine, V(0, .47, -.1), [1.3, .6, .9]);
  part(new THREE.CylinderGeometry(.048, .055, .12, 16), skinM, spine, V(0, .55, 0));
  const head = new THREE.Group(); head.position.set(0, .62, .01); spine.add(head);
  part(G.sph(.1, 32, 24), skinM, head, V(0, .02, 0), [.9, 1.12, 1.02]);
  part(G.sph(.075, 24, 16), skinM, head, V(0, -.045, .022), [1.05, .8, 1.05]); // jaw
  [-1, 1].forEach(d => part(G.sph(.022, 12, 10), skinM, head, V(d * .09, .01, -.005), [.5, 1.2, .9])); // ears
  part(new THREE.ConeGeometry(.017, .05, 10), skinM, head, V(0, 0, .105), [1, 1, .8]).rotation.x = .25; // nose
  part(G.sph(.016, 12, 10), skinM, head, V(0, -.02, .1), [1.3, .7, 1]);
  const eyeW = M('#f4f1ec', { roughness: .15 }), irisM = M(o.eyes || '#3a2a1e', { roughness: .1 });
  const eyes = [-1, 1].map(d => { const e = new THREE.Group(); e.position.set(d * .036, .025, .083); head.add(e); part(G.sph(.0145, 16, 12), eyeW, e, V(0, 0, 0), [1.15, .8, .6]); part(G.sph(.0085, 12, 10), irisM, e, V(0, 0, .007), [1, 1, .5]); return e; });
  const lids = [-1, 1].map(d => part(G.sph(.016, 14, 10, ), skinM, head, V(d * .036, .036, .08), [1.15, .45, .7]));
  const brows = [-1, 1].map(d => part(new RoundedBoxGeometry(.038, .008, .012, 2, .003), hairM, head, V(d * .037, .052, .093)));
  const mouth = part(new RoundedBoxGeometry(.04, .007, .01, 2, .003), M('#9a4a48', { roughness: .5 }), head, V(0, -.048, .098));
  const smile = part(new THREE.TorusGeometry(.022, .0045, 8, 18, Math.PI), M('#9a4a48'), head, V(0, -.04, .097)); smile.rotation.z = Math.PI;
  const mouthO = part(G.sph(.014, 12, 10), M('#3a1418'), head, V(0, -.05, .096), [1, 1.3, .5]);
  // hair
  const hs = o.hairStyle || 'short';
  if (hs !== 'bald') { const cap = part(new THREE.SphereGeometry(.104, 32, 16, 0, TAU, 0, hs === 'long' ? 1.9 : 1.35), hairM, head, V(0, .03, -.006), [.93, 1.12, 1.05]); cap.rotation.x = -.35;
    part(G.sph(.05, 14, 10), hairM, head, V(-.02, .12, .05), [1.6, .45, 1]); if (hs === 'long') part(new RoundedBoxGeometry(.2, .22, .08, 3, .03), hairM, head, V(0, -.05, -.07)); if (hs === 'curly') for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; part(G.sph(.028, 10, 8), hairM, head, V(Math.cos(a) * .07, .11 + Math.sin(k * 2.3) * .01, Math.sin(a) * .07)); } }
  if (o.beard) part(new THREE.SphereGeometry(.08, 24, 12, 0, TAU, Math.PI * .45, Math.PI * .4), hairM, head, V(0, -.02, .015), [1, 1.1, 1.05]);
  if (o.beanie) { part(new THREE.SphereGeometry(.108, 28, 14, 0, TAU, 0, 1.45), M(o.beanie, { roughness: .95 }), head, V(0, .045, -.005), [.95, 1.15, 1.05]); part(new THREE.TorusGeometry(.1, .016, 8, 28), M(o.beanie, { roughness: .95 }), head, V(0, .06, -.005), [.95, 1.05, 1]).rotation.x = Math.PI / 2; }
  if (o.glasses) { const gm = M('#151515', { metalness: .5, roughness: .3 }); [-1, 1].forEach(d => { part(new THREE.TorusGeometry(.019, .0028, 6, 20), gm, head, V(d * .036, .024, .102)); part(new THREE.BoxGeometry(.004, .004, .09), gm, head, V(d * .056, .028, .06)); }); part(new THREE.BoxGeometry(.016, .003, .003), gm, head, V(0, .028, .104)); }
  // arms
  const arm = d => { const sh = new THREE.Group(); sh.position.set(d * .19, .42, 0); spine.add(sh); part(G.sph(.05), o.coat ? M(o.coat, { roughness: .8 }) : topM, sh, V(0, 0, 0));
    const sleeve = o.coat ? M(o.coat, { roughness: .8 }) : topM; part(G.cap(.047, .2), sleeve, sh, V(0, -.14, 0)); const el = new THREE.Group(); el.position.y = -.29; sh.add(el);
    part(G.cap(.04, .19), o.short ? skinM : sleeve, el, V(0, -.13, 0)); const wr = new THREE.Group(); wr.position.y = -.27; el.add(wr);
    part(new RoundedBoxGeometry(.06, .085, .028, 3, .012), skinM, wr, V(0, -.045, 0)); part(G.cap(.011, .035), skinM, wr, V(-d * .03, -.03, .018)).rotation.z = d * .5;
    const hand = new THREE.Group(); hand.position.y = -.07; wr.add(hand); return { sh, el, wr, hand }; };
  const AL = arm(-1), AR = arm(1);
  // legs
  const leg = d => { const hip = new THREE.Group(); hip.position.set(d * .09, -.03, 0); pelvis.add(hip); part(G.cap(.072, .3), pantM, hip, V(0, -.22, 0));
    const kn = new THREE.Group(); kn.position.y = -.45; hip.add(kn); part(G.cap(.056, .32), pantM, kn, V(0, -.2, 0)); const an = new THREE.Group(); an.position.y = -.44; kn.add(an);
    part(new RoundedBoxGeometry(.1, .07, .26, 3, .03), shoeM, an, V(0, -.035, .055)); part(new RoundedBoxGeometry(.105, .02, .27, 2, .008), soleM, an, V(0, -.07, .055)); return { hip, kn, an }; };
  const LL = leg(-1), LR = leg(1);
  const props = { handR: AR.hand, handL: AL.hand };
  function rest() { pelvis.position.y = P0; pelvis.rotation.set(0, 0, 0); spine.rotation.set(0, 0, 0); head.rotation.set(0, 0, 0);
    [AL, AR].forEach((a, k) => { a.sh.rotation.set(.05, 0, (k ? 1 : -1) * -.08); a.el.rotation.set(-.15, 0, 0); a.wr.rotation.set(0, 0, 0); });
    [LL, LR].forEach(l => { l.hip.rotation.set(0, 0, 0); l.kn.rotation.set(0, 0, 0); l.an.rotation.set(0, 0, 0); }); }
  function walk(ph, amt = 1) { [[LL, 0], [LR, Math.PI]].forEach(([l, o2]) => { const p = ph + o2; l.hip.rotation.x = -.42 * Math.sin(p) * amt; l.kn.rotation.x = amt * (.08 + .75 * Math.max(0, Math.cos(p - .2)) ** 1.6); l.an.rotation.x = amt * (-.15 * Math.sin(p) - .1 * Math.max(0, Math.cos(p))); });
    [[AL, Math.PI], [AR, 0]].forEach(([a, o2]) => { a.sh.rotation.x = -.38 * Math.sin(ph + o2) * amt + .05; a.el.rotation.x = -.2 - .25 * Math.max(0, -Math.sin(ph + o2)) * amt; });
    pelvis.position.y = P0 - .03 * amt + .025 * Math.abs(Math.cos(ph)) * amt; pelvis.rotation.y = .07 * Math.sin(ph) * amt; spine.rotation.y = -.12 * Math.sin(ph) * amt; spine.rotation.x = .04 * amt; head.rotation.y = .05 * Math.sin(ph) * amt; }
  function sit(a = 1, seatY = .46) { pelvis.position.y = THREE.MathUtils.lerp(P0, seatY + .06, a); [LL, LR].forEach((l, k) => { l.hip.rotation.x = -Math.PI / 2 * a; l.hip.rotation.y = (k ? -1 : 1) * .06 * a; l.kn.rotation.x = Math.PI / 2 * a; l.an.rotation.x = 0; }); spine.rotation.x = -.06 * a; }
  function face(f = {}) { const happy = f.happy || 0, shock = f.shock || 0, sad = f.sad || 0;
    smile.visible = happy > .5 && shock < .5; mouthO.visible = shock > .5; mouth.visible = !smile.visible && !mouthO.visible; mouth.rotation.z = 0; mouth.scale.set(sad > .5 ? .8 : 1, 1, 1); mouth.position.y = -.048 - (sad > .5 ? .003 : 0);
    brows.forEach((b, k) => { const d = k ? 1 : -1; b.position.y = .052 + shock * .012 + happy * .004; b.rotation.z = d * sad * .35; });
    lids.forEach(l => { l.position.y = .036 + shock * .01; l.scale.y = .45 - shock * .2 + (f.blink || 0) * .6; }); eyes.forEach(e => e.scale.setScalar(1 + shock * .15)); }
  rest(); face();
  return { root, pelvis, spine, head, AL, AR, LL, LR, rest, walk, sit, face, ...props };
}
// arm helpers: raise forearm to hold a phone in front of the chest (a: 0..1)
export function holdPhone(h, a = 1, side = 'R') { const A = side === 'R' ? h.AR : h.AL, d = side === 'R' ? 1 : -1; A.sh.rotation.x = THREE.MathUtils.lerp(A.sh.rotation.x, -.55, a); A.sh.rotation.z = THREE.MathUtils.lerp(A.sh.rotation.z, d * .12, a); A.el.rotation.x = THREE.MathUtils.lerp(A.el.rotation.x, -1.75, a); A.el.rotation.y = THREE.MathUtils.lerp(0, -d * .5, a); A.wr.rotation.x = THREE.MathUtils.lerp(0, .25, a); }
export function phoneProp(col = '#9a9ca4', scr = '#cfe0ff') { const g = new THREE.Group(); const b = new THREE.Mesh(new RoundedBoxGeometry(.075, .155, .009, 3, .01), M(col, { metalness: .9, roughness: .25 })); b.castShadow = true; g.add(b);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(.068, .146), new THREE.MeshStandardMaterial({ color: '#000', emissive: scr, emissiveIntensity: 1.1 })); s.position.z = .0047; g.add(s); g.userData.scr = s; return g; }
