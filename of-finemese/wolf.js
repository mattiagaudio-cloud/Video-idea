// Shared kit for the "persona normale vs persona furba" mystery videos (original designs):
// - the smart one: a 3D toy-style wolf in a navy pinstripe suit, white shirt, red tie, white gloves, bushy tail, half-closed smug amber eyes
// - the normal one: a faceless gray mannequin
// - a spotlit studio stage (dark or light backdrop), floating props with canvas screens, and big word-by-word captions (white + red keywords).
import { THREE, RoundedBoxGeometry, scene, V, M, mesh, canvasTex } from './k3d.js';
import { human } from './human.js';
import { clamp, lerp, eo, back, W, H, X } from './kit.js';
const plast = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .5, clearcoat: .35, clearcoatRoughness: .4, ...o });
const RB = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 4, r);
function part(geo, m, parent, pos, sc, rot) { const x = new THREE.Mesh(geo, m); if (pos) x.position.copy(pos); if (sc) x.scale.set(...sc); if (rot) x.rotation.set(...rot); x.castShadow = true; x.receiveShadow = true; parent.add(x); return x; }
export const ease = u => u * u * (3 - 2 * u);

// ---------- stage ----------
export function stage() {
  scene.children.filter(o => !o.isCamera).forEach(o => o.visible = false);
  const gT = canvasTex(512, 512); { const g = gT.g, r = g.createRadialGradient(256, 230, 10, 256, 256, 300); r.addColorStop(0, '#ffffff'); r.addColorStop(.45, '#c8c8c8'); r.addColorStop(1, '#3a3a3a'); g.fillStyle = r; g.fillRect(0, 0, 512, 512); }
  const back = mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshBasicMaterial({ map: gT.tx, color: '#ffffff' }), V(0, 2.2, -2.6), scene, false);
  const fT = canvasTex(512, 512); { const g = fT.g, r = g.createRadialGradient(256, 256, 10, 256, 256, 256); r.addColorStop(0, '#ffffff'); r.addColorStop(.5, '#9a9a9a'); r.addColorStop(1, '#202020'); g.fillStyle = r; g.fillRect(0, 0, 512, 512); }
  const floor = mesh(new THREE.PlaneGeometry(9, 9), M('#ffffff', { map: fT.tx, roughness: .9 }), V(0, 0, 0), scene, false); floor.rotation.x = -Math.PI / 2;
  const hemi = new THREE.HemisphereLight('#ffffff', '#404048', 1.1); scene.add(hemi);
  const key = new THREE.SpotLight('#fff6ea', 38, 14, .55, .6, 1.4); key.position.set(1.2, 5.5, 4.2); key.target.position.set(0, .8, 0); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0004; scene.add(key, key.target);
  const rim = new THREE.DirectionalLight('#b8c8ff', 1.6); rim.position.set(-3, 4, -4); scene.add(rim);
  const fill = new THREE.DirectionalLight('#ffffff', .6); fill.position.set(-2, 2, 4); scene.add(fill);
  const DARK = { back: new THREE.Color('#2a2a31'), floor: new THREE.Color('#2c2c33'), bg: new THREE.Color('#08080a') }, LIGHT = { back: new THREE.Color('#ececec'), floor: new THREE.Color('#d0d0d0'), bg: new THREE.Color('#7a7a7a') };
  scene.background = new THREE.Color('#08080a');
  // light = 0 dark (mystery), 1 light (the smart one)
  return { back, floor, key, hemi, set(light, spot = 1) { back.material.color.copy(DARK.back).lerp(LIGHT.back, light); floor.material.color.copy(DARK.floor).lerp(LIGHT.floor, light); scene.background.copy(DARK.bg).lerp(LIGHT.bg, light);
    key.intensity = 38 * spot; hemi.intensity = lerp(.5, 1.3, light) * (.6 + .4 * spot); } };
}

// ---------- characters ----------
export function wolf() {
  const SUIT = '#1c2240';
  const h = human({ skin: '#e4e4e2', hair: '#7d8593', hairStyle: 'bald', top: '#c4c4c4', coat: SUIT, pants: SUIT, shoes: '#141414', sole: '#2a2a2a', shoes2: '#3a3a3a' });
  // pinstripes on suit + trousers
  const pT = canvasTex(256, 256); { const g = pT.g; g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(70,80,120,.9)'; for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 3, 256); pT.tx.wrapS = pT.tx.wrapT = THREE.RepeatWrapping; pT.tx.repeat.set(3, 2); }
  const seen = new Set(); h.root.traverse(o => { if (o.isMesh && o.material.color && o.material.color.getHexString() === SUIT.slice(1) && !seen.has(o.material)) { seen.add(o.material); o.material.map = pT.tx; o.material.needsUpdate = true; } });
  const suitM = [...seen][0] || plast(SUIT);
  // lapels, tie, pocket square
  [-1, 1].forEach(d => part(RB(.07, .26, .02, .01), plast('#252c52'), h.spine, V(d * .055, .3, .143), null, [0, 0, -d * .32]));
  const tieM = plast('#d01c24', { roughness: .35 }); part(RB(.05, .045, .03, .012), tieM, h.spine, V(0, .44, .148)); part(RB(.055, .24, .02, .012), tieM, h.spine, V(0, .3, .15)); part(new THREE.ConeGeometry(.034, .05, 4), tieM, h.spine, V(0, .165, .15), [1, 1, .4], [Math.PI, Math.PI / 4, 0]);
  part(RB(.06, .025, .012, .005), plast('#ffffff'), h.spine, V(-.14, .37, .148), null, [0, 0, .15]);
  // replace the toy head with a wolf head
  h.head.children.forEach(c => c.visible = false);
  const furM = plast('#8b93a1', { roughness: .75, clearcoat: .1 }), furD = plast('#5f6674', { roughness: .75, clearcoat: .1 }), whiteF = plast('#f2f2f4', { roughness: .8, clearcoat: .05 }), darkM = plast('#141018', { roughness: .2, clearcoat: 1 }), pinkM = plast('#e0a0a8', { roughness: .7 });
  const WH = new THREE.Group(); WH.position.y = -.08; WH.scale.setScalar(1.18); h.head.add(WH);
  part(new THREE.SphereGeometry(.17, 28, 22), furM, WH, V(0, .22, -.01), [1, 1.02, 1.05]);
  part(new THREE.SphereGeometry(.15, 24, 18), furD, WH, V(0, .29, -.04), [1.02, .7, 1.05]); // darker crown
  part(RB(.15, .1, .27, .045), furM, WH, V(0, .2, .2), null, [.1, 0, 0]);           // snout
  part(RB(.115, .05, .25, .022), whiteF, WH, V(0, .135, .18), null, [.05, 0, 0]);     // lower jaw / muzzle
  part(new THREE.SphereGeometry(.034, 16, 12), darkM, WH, V(0, .22, .335), [1.25, .8, .9]); // nose
  part(new THREE.SphereGeometry(.12, 20, 16), whiteF, WH, V(0, .15, .07), [1.1, .7, .8]);   // white cheeks / throat
  part(new THREE.SphereGeometry(.12, 18, 12), whiteF, WH, V(0, .04, .01), [1.05, .7, .95]); // neck ruff
  [-1, 1].forEach(d => { // ears
    part(new THREE.ConeGeometry(.075, .22, 4), furD, WH, V(d * .1, .42, -.04), [1, 1, .55], [0, Math.PI / 4, -d * .28]);
    part(new THREE.ConeGeometry(.045, .15, 4), pinkM, WH, V(d * .097, .41, -.015), [1, 1, .3], [0, Math.PI / 4, -d * .28]);
    for (let k = 0; k < 3; k++) part(new THREE.ConeGeometry(.035, .14 - k * .02, 5), whiteF, WH, V(d * (.15 + k * .01), .16 - k * .04, .02 - k * .02), null, [0, 0, d * (1.9 + k * .25)]); // cheek tufts
  });
  const eyeM = plast('#f0b52a', { roughness: .2, clearcoat: 1 });
  const eyes = [-1, 1].map(d => { const g = new THREE.Group(); g.position.set(d * .07, .27, .135); g.rotation.y = d * .3; WH.add(g);
    part(new THREE.SphereGeometry(.032, 18, 14), eyeM, g, V(0, 0, 0), [1.1, .9, .5]); part(new THREE.SphereGeometry(.014, 12, 10), darkM, g, V(-d * .004, 0, .014), [1, 1.2, .5]);
    part(new THREE.SphereGeometry(.006, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff' }), g, V(.006, .008, .02));
    const lid = new THREE.Group(); g.add(lid); part(new THREE.SphereGeometry(.036, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), furD, lid, V(0, 0, 0), [1.1, .9, .6], [Math.PI / 2, 0, 0]); lid.rotation.x = -.2;
    const brow = part(RB(.07, .018, .02, .008), darkM, g, V(0, .042, .01)); return { g, lid, brow, d }; });
  const smirk = part(new THREE.TorusGeometry(.035, .006, 6, 16, Math.PI * .7), darkM, WH, V(.03, .16, .3), null, [-.3, 0, Math.PI * 1.1]);
  const grin = part(new THREE.SphereGeometry(.04, 16, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), plast('#3a1018'), WH, V(0, .15, .3), [1.2, .8, .4]);
  // tail
  const tail = new THREE.Group(); tail.position.set(0, -.02, -.14); h.pelvis.add(tail);
  part(new THREE.CapsuleGeometry(.065, .3, 8, 16), furM, tail, V(0, -.18, -.05), [1, 1, 1], [.35, 0, 0]); part(new THREE.SphereGeometry(.07, 14, 10), whiteF, tail, V(0, -.37, -.12), [1, 1.2, 1]);
  // index fingers (shown when pointing)
  const fingers = [h.AL, h.AR].map(a => { const f = part(new THREE.CapsuleGeometry(.022, .07, 4, 10), plast('#f6f6f4'), a.wr, V(0, -.14, .02)); f.visible = false; return f; });
  function face(o = {}) { const lid = o.shock ? -.9 : o.wide ? -.55 : o.closed ? .9 : -.12; eyes.forEach(e => { e.lid.rotation.x = lid; e.brow.rotation.z = (o.shock ? 0 : o.sad ? -.35 : .25) * e.d; e.brow.position.y = o.shock ? .055 : .042; e.g.scale.setScalar(o.shock ? 1.15 : 1); });
    smirk.visible = !o.grin && !o.shock; grin.visible = !!o.grin || !!o.shock; grin.scale.set(o.shock ? .8 : 1.2, o.shock ? 1.2 : .8, .4); }
  face();
  // poses (call after h.rest())
  const P = {
    point(a, side = 'R', up = 0) { const A = side === 'R' ? h.AR : h.AL, d = side === 'R' ? 1 : -1; A.sh.rotation.z = lerp(A.sh.rotation.z, d * 1.25, a); A.sh.rotation.x = lerp(A.sh.rotation.x, -.25 - up, a); A.el.rotation.x = lerp(A.el.rotation.x, -.1, a); fingers[side === 'R' ? 1 : 0].visible = a > .5; },
    finger(a) { const A = h.AR; A.sh.rotation.z = lerp(A.sh.rotation.z, .55, a); A.sh.rotation.x = lerp(A.sh.rotation.x, -.15, a); A.el.rotation.x = lerp(A.el.rotation.x, -2.0, a); A.el.rotation.y = lerp(0, -.4, a); fingers[1].visible = a > .5; fingers[1].rotation.x = Math.PI; },
    chin(a) { const A = h.AR; A.sh.rotation.z = lerp(A.sh.rotation.z, -.15, a); A.sh.rotation.x = lerp(A.sh.rotation.x, -.6, a); A.el.rotation.x = lerp(A.el.rotation.x, -2.25, a); A.el.rotation.y = lerp(0, .5, a);
      const B = h.AL; B.sh.rotation.x = lerp(B.sh.rotation.x, -.35, a); B.el.rotation.x = lerp(B.el.rotation.x, -1.5, a); B.el.rotation.y = lerp(0, -.9, a); h.head.rotation.x = lerp(0, -.08, a); },
    hold(a, side = 'R') { const A = side === 'R' ? h.AR : h.AL, d = side === 'R' ? 1 : -1; A.sh.rotation.x = lerp(A.sh.rotation.x, -.75, a); A.sh.rotation.z = lerp(A.sh.rotation.z, d * .35, a); A.el.rotation.x = lerp(A.el.rotation.x, -.9, a); },
    hips(a) { [h.AL, h.AR].forEach((A, k) => { const d = k ? 1 : -1; A.sh.rotation.z = lerp(A.sh.rotation.z, d * .55, a); A.el.rotation.x = lerp(A.el.rotation.x, -1.3, a); A.el.rotation.y = lerp(0, d * 1.2, a); }); },
  };
  return { ...h, face, P, WH, tail, fingers, suitM };
}
export function dummy(col = '#8d9096') {
  const h = human({ skin: col, hair: col, hairStyle: 'bald', top: col, pants: new THREE.Color(col).multiplyScalar(.9).getStyle(), shoes: new THREE.Color(col).multiplyScalar(.8).getStyle(), sole: new THREE.Color(col).multiplyScalar(.75).getStyle(), shoes2: col });
  h.head.children.filter(c => c.isGroup).forEach(c => c.visible = false);
  h.root.traverse(o => { if (o.isMesh && o.material.color && o.material.color.getHexString() === 'ffffff') o.material = plast(col); });
  return h;
}

// ---------- props ----------
export const plastic = plast;
export function screenDev(w, h, depth, col, px = 512) { // rounded device with a canvas screen on +z
  const g = new THREE.Group(), body = part(RB(w, h, depth, Math.min(w, h) * .12), plast(col, { roughness: .35 }), g, V(0, 0, 0));
  const T = canvasTex(px, Math.round(px * h / w)); const s = new THREE.Mesh(new THREE.PlaneGeometry(w * .88, h * .9), new THREE.MeshBasicMaterial({ map: T.tx, toneMapped: false })); s.position.z = depth / 2 + .001; g.add(s);
  return { g, T, body, scr: s };
}
export function card(kind) { // 'gray' generic card or 'buddy' (original design, no official logo)
  const T = canvasTex(256, 160), g = T.g;
  if (kind === 'buddy') { const gr = g.createLinearGradient(0, 0, 256, 160); gr.addColorStop(0, '#1d1d24'); gr.addColorStop(1, '#3a3a46'); g.fillStyle = gr; g.fillRect(0, 0, 256, 160); g.fillStyle = '#f4c518'; g.beginPath(); g.arc(40, 40, 22, 0, 7); g.fill(); g.fillStyle = '#1d1d24'; g.font = "900 26px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('B', 40, 42);
    g.fillStyle = '#ffffff'; g.font = "34px 'Lilita One'"; g.textAlign = 'left'; g.fillText('Buddy', 72, 44); }
  else { g.fillStyle = '#9aa3b2'; g.fillRect(0, 0, 256, 160); g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.arc(220, 20, 120, 0, 7); g.fill(); }
  g.fillStyle = '#d8b25a'; g.fillRect(28, 70, 40, 30); g.fillStyle = 'rgba(255,255,255,.85)'; g.font = "700 18px 'JB Mono'"; g.textAlign = 'left'; g.fillText('•••• •••• •••• 4821', 28, 135);
  const m = new THREE.Mesh(new RoundedBoxGeometry(.17, .107, .006, 2, .01), [plast('#888'), plast('#888'), plast('#888'), plast('#888'), new THREE.MeshStandardMaterial({ map: T.tx, roughness: .4 }), plast('#777')]);
  m.castShadow = true; return m;
}
export function banknote() { const T = canvasTex(256, 128), g = T.g; g.fillStyle = '#e88a5c'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#f6c7a8'; g.fillRect(10, 10, 236, 108); g.fillStyle = '#c65a2e'; g.font = "64px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('10', 70, 66);
  g.font = "26px 'Lilita One'"; g.fillText('EURO', 175, 66); g.strokeStyle = '#c65a2e'; g.lineWidth = 3; g.strokeRect(18, 18, 220, 92);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(.2, .1), new THREE.MeshStandardMaterial({ map: T.tx, side: THREE.DoubleSide, roughness: .8 })); m.castShadow = true; return m; }
export function wallet() { const g = new THREE.Group(), lM = plast('#5a3420', { roughness: .6 }); const L = new THREE.Group(), Rr = new THREE.Group(); g.add(L, Rr);
  part(RB(.13, .1, .012, .01), lM, L, V(-.065, 0, 0)); part(RB(.13, .1, .012, .01), lM, Rr, V(.065, 0, 0)); part(RB(.1, .02, .004, .003), plast('#7a4a30'), Rr, V(.065, .02, .008));
  const note = banknote(); note.scale.setScalar(.6); note.position.set(.06, .025, .01); Rr.add(note); return { g, L, R: Rr, note, open(a) { L.rotation.y = -(1 - a) * Math.PI * .95; } }; }
export function coinsPile(n, r = .3) { const g = new THREE.Group(), m = plast('#d9a520', { metalness: .9, roughness: .3, clearcoat: .2 }); for (let k = 0; k < n; k++) { const c = part(new THREE.CylinderGeometry(.03, .03, .008, 20), m, g, V((Math.random() - .5) * r, .004 + Math.random() * .03, (Math.random() - .5) * r * .6)); c.rotation.set(Math.random() * .4, 0, Math.random() * .4); } return g; }

// ---------- big captions ----------
// word groups of ≤2 words (break after punctuation or long words); each word pops in when spoken; keywords in red
export function capGroups(TL) { const G = []; let cur = null;
  TL.lines.forEach((l, li) => l.words.forEach((w, k) => { const txt = w.w; if (!cur || cur.words.length >= 2 || (cur.words.length === 1 && (txt.length + cur.words[0].w.length > 15))) { cur = { li, words: [] }; G.push(cur); }
    cur.words.push(w); if (/[.,:!?…]$/.test(txt) || k === l.words.length - 1) cur = null; }));
  G.forEach(g => g.t0 = g.words[0].t0 - .04); G.forEach((g, k) => { g.t1 = k + 1 < G.length ? Math.min(G[k + 1].t0, g.words.at(-1).t1 + .6) : g.words.at(-1).t1 + .6; }); return G; }
export function bigCaps(t, G, key, y = 1180, px = 150) {
  const g = G.find(g => t >= g.t0 && t < g.t1); if (!g) return;
  const ws = g.words.filter(w => t >= w.t0 - .04).map(w => ({ s: w.w.replace(/[.,:!?…]+$/, '').toUpperCase(), red: key.test(w.w.replace(/[.,:!?…]+$/, '')), t0: w.t0 }));
  if (!ws.length) return; X.save(); X.font = `${px}px 'Anton'`; X.textBaseline = 'middle'; X.lineJoin = 'round';
  const sp = px * .32, wd = ws.map(w => X.measureText(w.s).width), tot = wd.reduce((a, b) => a + b, 0) + sp * (ws.length - 1), sc = Math.min(1, 980 / tot);
  X.translate(540, y); X.scale(sc, sc); let x = -tot / 2;
  ws.forEach((w, k) => { const a = clamp((t - w.t0 + .04) / .12), s = lerp(1.35, 1, eo(a)); X.save(); X.translate(x + wd[k] / 2, 0); X.scale(s, s); X.textAlign = 'center';
    X.lineWidth = px * .16; X.strokeStyle = '#000'; X.fillStyle = 'rgba(0,0,0,.5)'; X.fillText(w.s, 6, 9); X.strokeText(w.s, 0, 0); X.fillStyle = w.red ? '#ee1d25' : '#ffffff'; X.fillText(w.s, 0, 0); X.restore(); x += wd[k] + sp; });
  X.restore();
}
// flat UI card helpers (2D overlay)
export function rr(x, y, w, h, r, fill, stroke, lw = 6) { X.beginPath(); X.roundRect(x, y, w, h, r); if (fill) { X.fillStyle = fill; X.fill(); } if (stroke) { X.strokeStyle = stroke; X.lineWidth = lw; X.stroke(); } }
export function movimenti(t, t0, tCircle, a, y = 330, label = 'Bonus benvenuto', amt = '+50,00 €', row1 = 'Spesa') { if (a <= 0) return; const k = back(clamp(a), 1.6); X.save(); X.translate(540, y + 230); X.scale(k, k); X.translate(-540, -(y + 230));
  rr(70, y, 940, 470, 40, '#0e0e12', '#ffffff', 10); X.fillStyle = '#fff'; X.textAlign = 'left'; X.textBaseline = 'middle'; X.font = "54px 'Lilita One'"; X.fillText('Movimenti', 120, y + 75);
  X.font = "38px 'Lilita One'"; X.fillStyle = '#c9c9d2'; X.fillText('Oggi', 120, y + 160);
  [[y + 250, row1, '-10,00 €', '#e6e6ee', '#3a3a46'], [y + 370, label, amt, '#2fd36a', '#1c5c34']].forEach(([yy, l, v, c, bg], i) => { X.fillStyle = bg; X.beginPath(); X.arc(160, yy, 40, 0, 7); X.fill(); X.fillStyle = '#fff'; X.font = "40px 'Lilita One'"; X.textAlign = 'center'; X.fillText(i ? '€' : '-', 160, yy + 2);
    X.textAlign = 'left'; X.fillText(l, 225, yy - 14); X.font = "28px 'Lilita One'"; X.fillStyle = '#8d8d99'; X.fillText(i ? 'Accredito' : 'Carta Buddy', 225, yy + 24); X.font = "50px 'Lilita One'"; X.fillStyle = c; X.textAlign = 'right'; X.fillText(v, 960, yy); });
  if (t > tCircle) { const u = clamp((t - tCircle) / .45); X.strokeStyle = '#ee1d25'; X.lineWidth = 9; X.beginPath(); X.ellipse(860, y + 370, 140, 58, -.05, -1.2, -1.2 + u * 6.6); X.stroke(); }
  X.restore(); }
