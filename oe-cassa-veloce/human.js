// Chunky toy-style 3D person (original design): big rounded-box head, sculpted block hair, glossy cartoon eyes with highlights, blush,
// rounded hoodie with pocket and drawstrings, capsule arms with mitten hands, rounded legs and chunky sneakers. Soft glossy plastic look.
// Rig/API: h.root, h.walk(phase, amt), h.sit(a), h.rest(), h.face({happy, shock, sad}), h.handR / h.handL, joints AL/AR/LL/LR, head, spine, pelvis, headTop.
import { THREE, RoundedBoxGeometry, V, M } from './k3d.js';
const TAU = Math.PI * 2;
const plast = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .5, clearcoat: .35, clearcoatRoughness: .4, ...o });
function part(geo, m, parent, pos, sc) { const x = new THREE.Mesh(geo, m); if (pos) x.position.copy(pos); if (sc) x.scale.set(...sc); x.castShadow = true; x.receiveShadow = true; parent.add(x); return x; }
const RB = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 4, r);

export function human(o) {
  const skinM = plast(o.skin, { roughness: .55, clearcoat: .15 }), topM = plast(o.top, { roughness: .7, clearcoat: .1 }), pantM = plast(o.pants, { roughness: .7, clearcoat: .1 });
  const shoeM = plast(o.shoes || '#f4f4f4', { roughness: .45 }), soleM = plast(o.sole || '#ffffff', { roughness: .5 }), hairM = plast(o.hair, { roughness: .4, clearcoat: .6 });
  const coatM = o.coat ? plast(o.coat, { roughness: .65, clearcoat: .1 }) : null, sleeveM = coatM || topM, darkM = plast('#141018', { roughness: .15, clearcoat: 1 }), whiteM = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const root = new THREE.Group();
  const pelvis = new THREE.Group(); root.add(pelvis); const P0 = .98; pelvis.position.y = P0;
  part(RB(.38, .18, .24, .07), pantM, pelvis, V(0, .02, 0));
  const spine = new THREE.Group(); spine.position.y = .06; pelvis.add(spine);
  // hoodie / coat
  part(RB(.42, .44, .26, .1), topM, spine, V(0, .22, 0));
  if (!o.coat) { part(RB(.24, .1, .03, .04), plast(o.top, { color: new THREE.Color(o.top).multiplyScalar(.85) }), spine, V(0, .1, .13)); // pocket
    [-1, 1].forEach(d => part(new THREE.CylinderGeometry(.009, .009, .12, 8), plast('#ffffff'), spine, V(d * .05, .36, .135)));
    part(RB(.36, .12, .14, .05), topM, spine, V(0, .44, -.1)); } // hood
  if (coatM) { part(RB(.45, .52, .28, .1), coatM, spine, V(0, .18, -.005)); part(RB(.12, .42, .03, .02), topM, spine, V(0, .24, .135)); }
  if (o.scarf) { const sm = plast(o.scarf, { roughness: .8, clearcoat: 0 }); part(new THREE.TorusGeometry(.12, .045, 12, 24), sm, spine, V(0, .46, 0), [1.1, 1, .85]).rotation.x = Math.PI / 2; part(RB(.08, .22, .04, .02), sm, spine, V(.08, .33, .15)); }
  part(new THREE.CylinderGeometry(.06, .07, .08, 16), skinM, spine, V(0, .47, 0));
  // head
  const head = new THREE.Group(); head.position.set(0, .5, 0); spine.add(head);
  part(RB(.38, .38, .36, .1), skinM, head, V(0, .2, 0));
  [-1, 1].forEach(d => part(new THREE.SphereGeometry(.04, 14, 10), skinM, head, V(d * .19, .18, 0), [.6, 1, .9])); // ears
  const hs = o.hairStyle || 'short';
  if (hs !== 'bald' && !o.beanie) { part(RB(.41, .12, .39, .05), hairM, head, V(0, .4, -.005)); part(RB(.41, .26, .1, .05), hairM, head, V(0, .28, -.15));
    [-1, 1].forEach(d => part(RB(.06, .16, .3, .03), hairM, head, V(d * .195, .3, -.03)));
    const lumps = hs === 'curly' ? 7 : 4; for (let k = 0; k < lumps; k++) { const x = (k - (lumps - 1) / 2) * (.36 / lumps); part(RB(.36 / lumps + .02, .1 + (k % 2) * .03, .12, .035), hairM, head, V(x, .36 - (k % 2) * .01, .15)).rotation.x = .2; }
    part(RB(.2, .09, .18, .04), hairM, head, V(.04, .47, .02)).rotation.z = .1;
    if (hs === 'long') { part(RB(.42, .36, .1, .05), hairM, head, V(0, .12, -.17)); [-1, 1].forEach(d => part(RB(.07, .3, .2, .03), hairM, head, V(d * .2, .15, -.06))); } }
  if (o.beanie) { const bm = plast(o.beanie, { roughness: .9, clearcoat: 0 }); part(RB(.42, .2, .4, .09), bm, head, V(0, .42, 0)); part(RB(.43, .07, .41, .03), bm, head, V(0, .33, 0)); part(new THREE.SphereGeometry(.06, 12, 10), bm, head, V(0, .55, 0)); }
  // face
  const F = new THREE.Group(); F.position.set(0, .2, .181); head.add(F);
  const eyes = [-1, 1].map(d => { const e = new THREE.Group(); e.position.set(d * .075, .02, 0); F.add(e); part(new THREE.SphereGeometry(.036, 20, 16), darkM, e, V(0, 0, 0), [.82, 1.15, .4]);
    part(new THREE.SphereGeometry(.011, 10, 8), whiteM, e, V(.012, .018, .014)); part(new THREE.SphereGeometry(.005, 8, 6), whiteM, e, V(-.01, -.012, .014)); return e; });
  const browM = plast(new THREE.Color(o.hair).multiplyScalar(.8), { roughness: .4 }); const brows = [-1, 1].map(d => part(RB(.07, .018, .02, .008), browM, F, V(d * .078, .085, .005)));
  const smile = part(new THREE.TorusGeometry(.03, .008, 8, 20, Math.PI), darkM, F, V(0, -.07, .004)); smile.rotation.z = Math.PI;
  const grin = part(new THREE.SphereGeometry(.035, 16, 10, 0, TAU, Math.PI / 2, Math.PI / 2), plast('#3a1018', { roughness: .4 }), F, V(0, -.06, .002), [1, .9, .3]);
  const tongue = part(new THREE.SphereGeometry(.016, 10, 8), plast('#ff6a7a'), F, V(0, -.085, .008), [1.2, .6, .4]);
  const mouthO = part(new THREE.SphereGeometry(.024, 14, 10), plast('#3a1018', { roughness: .4 }), F, V(0, -.075, .003), [.9, 1.2, .3]);
  const flat = part(RB(.045, .012, .01, .005), darkM, F, V(0, -.07, .003));
  const blushM = new THREE.MeshBasicMaterial({ color: '#ff8a9a', transparent: true, opacity: .55 }); [-1, 1].forEach(d => part(new THREE.CircleGeometry(.026, 20), blushM, F, V(d * .12, -.035, .002), [1.3, .8, 1]));
  if (o.glasses) { const gm = plast('#121212', { roughness: .3 }); [-1, 1].forEach(d => { const r = part(new THREE.TorusGeometry(.05, .009, 8, 24), gm, F, V(d * .075, .02, .012)); }); part(RB(.04, .012, .012, .004), gm, F, V(0, .03, .012)); }
  if (o.beard) part(RB(.3, .1, .06, .03), hairM, F, V(0, -.13, -.01));
  // arms
  const arm = d => { const sh = new THREE.Group(); sh.position.set(d * .25, .38, 0); spine.add(sh); part(new THREE.SphereGeometry(.075, 16, 12), sleeveM, sh, V(0, 0, 0));
    part(new THREE.CapsuleGeometry(.068, .17, 6, 16), sleeveM, sh, V(0, -.13, 0)); const el = new THREE.Group(); el.position.y = -.26; sh.add(el);
    part(new THREE.CapsuleGeometry(.064, .15, 6, 16), o.short ? skinM : sleeveM, el, V(0, -.11, 0)); const wr = new THREE.Group(); wr.position.y = -.23; el.add(wr);
    part(new THREE.SphereGeometry(.075, 18, 14), skinM, wr, V(0, -.05, 0), [.95, 1.05, .85]); part(new THREE.CapsuleGeometry(.025, .04, 4, 10), skinM, wr, V(-d * .06, -.03, .03)).rotation.z = d * .6;
    const hand = new THREE.Group(); hand.position.y = -.09; wr.add(hand); return { sh, el, wr, hand }; };
  const AL = arm(-1), AR = arm(1);
  const leg = d => { const hip = new THREE.Group(); hip.position.set(d * .095, -.02, 0); pelvis.add(hip); part(RB(.17, .46, .19, .07), pantM, hip, V(0, -.2, 0));
    const kn = new THREE.Group(); kn.position.y = -.43; hip.add(kn); part(RB(.16, .42, .18, .07), pantM, kn, V(0, -.18, 0)); const an = new THREE.Group(); an.position.y = -.42; kn.add(an);
    part(RB(.19, .1, .28, .05), shoeM, an, V(0, -.04, .04)); part(RB(.2, .04, .29, .02), soleM, an, V(0, -.09, .04)); part(RB(.12, .03, .1, .015), plast(o.shoes2 || '#cfd6e0'), an, V(0, .01, .1)); return { hip, kn, an }; };
  const LL = leg(-1), LR = leg(1);
  function rest() { pelvis.position.y = P0; pelvis.rotation.set(0, 0, 0); spine.rotation.set(0, 0, 0); head.rotation.set(0, 0, 0);
    [AL, AR].forEach((a, k) => { a.sh.rotation.set(.05, 0, (k ? 1 : -1) * -.12); a.el.rotation.set(-.15, 0, 0); a.wr.rotation.set(0, 0, 0); });
    [LL, LR].forEach(l => { l.hip.rotation.set(0, 0, 0); l.kn.rotation.set(0, 0, 0); l.an.rotation.set(0, 0, 0); }); }
  function walk(ph, amt = 1) { [[LL, 0], [LR, Math.PI]].forEach(([l, o2]) => { const p = ph + o2; l.hip.rotation.x = -.5 * Math.sin(p) * amt; l.kn.rotation.x = amt * (.06 + .65 * Math.max(0, Math.cos(p - .2)) ** 1.6); l.an.rotation.x = -.12 * Math.sin(p) * amt; });
    [[AL, Math.PI], [AR, 0]].forEach(([a, o2]) => { a.sh.rotation.x = -.5 * Math.sin(ph + o2) * amt + .05; a.el.rotation.x = -.25 - .2 * Math.max(0, -Math.sin(ph + o2)) * amt; });
    pelvis.position.y = P0 - .02 * amt + .03 * Math.abs(Math.cos(ph)) * amt; pelvis.rotation.y = .08 * Math.sin(ph) * amt; spine.rotation.y = -.1 * Math.sin(ph) * amt; head.rotation.z = .04 * Math.sin(ph) * amt; }
  function sit(a = 1, seatY = .46) { pelvis.position.y = THREE.MathUtils.lerp(P0, seatY + .08, a); [LL, LR].forEach((l, k) => { l.hip.rotation.x = -Math.PI / 2 * a; l.hip.rotation.y = (k ? -1 : 1) * .05 * a; l.kn.rotation.x = Math.PI / 2 * a; l.an.rotation.x = 0; }); }
  function face(f = {}) { const happy = f.happy > .5, shock = f.shock > .5, sad = f.sad > .5;
    smile.visible = happy && !shock && !f.grin; grin.visible = tongue.visible = happy && !shock && !!f.grin; mouthO.visible = shock; flat.visible = !happy && !shock; flat.rotation.z = 0; flat.scale.x = sad ? .8 : 1;
    brows.forEach((b, k) => { const d = k ? 1 : -1; b.position.y = .085 + (shock ? .025 : 0) + (happy ? .008 : 0); b.rotation.z = sad ? -d * .35 : shock ? 0 : 0; });
    eyes.forEach(e => e.scale.set(shock ? 1.15 : 1, shock ? 1.2 : happy ? .95 : 1, 1)); }
  rest(); face();
  return { root, pelvis, spine, head, AL, AR, LL, LR, rest, walk, sit, face, handR: AR.hand, handL: AL.hand, headTop: .5 };
}
export function holdPhone(h, a = 1, side = 'R') { const A = side === 'R' ? h.AR : h.AL, d = side === 'R' ? 1 : -1; A.sh.rotation.x = THREE.MathUtils.lerp(A.sh.rotation.x, -.4, a); A.sh.rotation.z = THREE.MathUtils.lerp(A.sh.rotation.z, d * .2, a); A.el.rotation.x = THREE.MathUtils.lerp(A.el.rotation.x, -1.45, a); A.el.rotation.y = THREE.MathUtils.lerp(0, -d * .5, a); A.wr.rotation.x = THREE.MathUtils.lerp(0, .25, a); }
export function phoneProp(col = '#9a9ca4', scr = '#cfe0ff') { const g = new THREE.Group(); const b = new THREE.Mesh(new RoundedBoxGeometry(.1, .19, .016, 3, .012), M(col, { metalness: .6, roughness: .35 })); b.castShadow = true; g.add(b);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(.088, .175), new THREE.MeshStandardMaterial({ color: '#000', emissive: scr, emissiveIntensity: 1.1 })); s.position.z = .0085; g.add(s); g.userData.scr = s; return g; }
