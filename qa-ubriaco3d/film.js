// "Sei così UBRIACO che..." (three.js): a toon guy (big head, red nose, droopy eyes) at 4 a.m. in a night street.
// 1) tries to open the front door with his gym card; 2) double vision: two doors, walks into the wall where the fake one is;
// 3) sits on the kerb sending a 7-minute voice note to the kebab shop; 4) "eppure l'unica cosa sensata…" close-up, bulb;
// then the shared Buddy part (2D overlay) over the kebab shop / next morning bedroom. Post: wobble + double vision + vignette.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { clamp, lerp, X, SC, wt } from './kit.js';
import { ease } from './flat.js';
import { emoji } from './lt.js';
import { YEL } from './fermo.js';
import { stroked, groups2, capBig, hookTitle, topCard, voiceMsg, stars, buddyPart, buddyTimes, buddyEvents } from './ov.js';
const W = 1080, H = 1920, gc = document.getElementById('g'), PW = innerWidth || W, PH = innerHeight || H;
const R = new THREE.WebGLRenderer({ canvas: gc, antialias: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(PW, PH, false);
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.25; R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#0b1030'); scene.fog = new THREE.Fog('#0b1030', 9, 26);
const cam = new THREE.PerspectiveCamera(42, W / H, .05, 80);
const FX = { uniforms: { tDiffuse: { value: null }, time: { value: 0 }, wob: { value: .4 }, dbl: { value: 0 }, vig: { value: .7 }, dim: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float time, wob, dbl, vig, dim; varying vec2 vUv;
  void main(){ vec2 uv = vUv; uv.x += sin(uv.y * 5. + time * 1.7) * .006 * wob; uv.y += sin(uv.x * 4. + time * 1.3) * .004 * wob;
    vec2 o = vec2(.075 * dbl, .01 * dbl); vec3 c = texture2D(tDiffuse, uv).rgb; if (dbl > 0.) c = mix(c, .5 * (texture2D(tDiffuse, uv - o).rgb + texture2D(tDiffuse, uv + o).rgb), min(1., dbl * 1.5));
    float d = distance(vUv, vec2(.5)); c *= 1. - vig * smoothstep(.35, .95, d); c *= 1. - dim; gl_FragColor = vec4(c, 1.); }` };
const comp = new EffectComposer(R); comp.addPass(new RenderPass(scene, cam)); comp.addPass(new UnrealBloomPass(new THREE.Vector2(PW / 2, PH / 2), .55, .5, .75)); comp.addPass(new OutputPass());
const fxp = new ShaderPass(FX); comp.addPass(fxp); const U = fxp.uniforms;
const V = (x, y, z) => new THREE.Vector3(x, y, z), M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .75, ...o });
function mesh(g, m, p, parent = scene) { const o = new THREE.Mesh(g, m); if (p) o.position.copy(p); o.castShadow = true; o.receiveShadow = true; parent.add(o); return o; }
function ctex(w, hh, fn) { const c = document.createElement('canvas'); c.width = w; c.height = hh; fn(c.getContext('2d'), w, hh); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
scene.add(new THREE.HemisphereLight('#7f8fd8', '#2a2030', 1.1)); const moon = new THREE.DirectionalLight('#9fb2ff', 1.2); moon.position.set(-4, 8, 6); moon.castShadow = true; moon.shadow.mapSize.set(1024, 1024);
Object.assign(moon.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); scene.add(moon);
// ---- street (x 0..10): pavement, kerb, road, building facade with the front door, street lamp, kebab shop at x=6.5
const brick = ctex(512, 512, (g, w, hh) => { g.fillStyle = '#8a4b3a'; g.fillRect(0, 0, w, hh); for (let y = 0; y < hh; y += 32) for (let x = -(y / 32 % 2) * 32; x < w; x += 64) { g.fillStyle = `hsl(12,${35 + Math.random() * 10}%,${30 + Math.random() * 8}%)`; g.fillRect(x + 2, y + 2, 60, 28); } }); brick.wrapS = brick.wrapT = THREE.RepeatWrapping; brick.repeat.set(6, 3);
mesh(new THREE.PlaneGeometry(40, 6), M('#ffffff', { map: brick }), V(3, 3, -1.5)); mesh(new THREE.BoxGeometry(40, .15, 3), M('#6e6a73'), V(3, .075, 0)); mesh(new THREE.BoxGeometry(40, .02, 8), M('#26262e'), V(3, 0, 5.4));
for (let k = 0; k < 10; k++) mesh(new THREE.BoxGeometry(1, .03, .12), M('#d8d2b0'), V(-6 + k * 3, .02, 5.2));
const door = new THREE.Group(); scene.add(door); door.position.set(0, 0, -1.45); mesh(new THREE.BoxGeometry(1.7, 2.7, .2), M('#3a2a20'), V(0, 1.35, 0), door); mesh(new THREE.BoxGeometry(1.45, 2.5, .12), M('#6b4026'), V(0, 1.3, .1), door);
[[-.36, 1.85], [.36, 1.85], [-.36, .8], [.36, .8]].forEach(([x, y]) => mesh(new THREE.BoxGeometry(.6, y > 1 ? .9 : .9, .04), M('#5a361f'), V(x, y, .17), door));
mesh(new THREE.CylinderGeometry(.07, .07, .05, 20), M('#d4af37', { metalness: .9, roughness: .25 }), V(.5, 1.3, .2), door).rotation.x = Math.PI / 2; mesh(new THREE.BoxGeometry(.05, .12, .02), M('#111'), V(.5, 1.16, .2), door);
const num = ctex(128, 128, (g) => { g.fillStyle = '#1b2a6b'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#fff'; g.font = 'bold 90px sans-serif'; g.textAlign = 'center'; g.fillText('17', 64, 98); }); mesh(new THREE.PlaneGeometry(.3, .3), new THREE.MeshBasicMaterial({ map: num }), V(1.1, 2.3, .01), door);
const lamp = new THREE.Group(); scene.add(lamp); lamp.position.set(2.4, 0, .6); mesh(new THREE.CylinderGeometry(.07, .1, 4.2, 12), M('#1f3a2c', { metalness: .5 }), V(0, 2.1, 0), lamp); mesh(new THREE.CylinderGeometry(.02, .3, .35, 16, 1, true), M('#1f3a2c', { side: THREE.DoubleSide }), V(0, 4.15, 0), lamp);
mesh(new THREE.SphereGeometry(.16, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffe7a8' }), V(0, 4.05, 0), lamp); const ll = new THREE.PointLight('#ffcf7a', 14, 9, 1.6); ll.position.set(0, 3.8, 0); ll.castShadow = true; lamp.add(ll);
const kshop = new THREE.Group(); scene.add(kshop); kshop.position.set(6.8, 0, -1.4); mesh(new THREE.BoxGeometry(3.2, 3, .2), M('#2c2c34'), V(0, 1.5, 0), kshop);
const win = mesh(new THREE.PlaneGeometry(2.4, 1.4), new THREE.MeshBasicMaterial({ color: '#ffb35c' }), V(0, 1.35, .12), kshop);
const sign = ctex(512, 128, (g) => { g.fillStyle = '#c0182b'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#ffe14d'; g.font = 'bold 92px sans-serif'; g.textAlign = 'center'; g.fillText('KEBAB 24h', 256, 98); });
mesh(new THREE.PlaneGeometry(2.6, .65), new THREE.MeshBasicMaterial({ map: sign, toneMapped: false }), V(0, 2.55, .15), kshop); const kl = new THREE.PointLight('#ff9a4a', 10, 7, 1.5); kl.position.set(0, 1.6, 1.4); kshop.add(kl);
// ---- bedroom at x=30
const room = new THREE.Group(); scene.add(room); room.position.set(30, 0, 0); mesh(new THREE.PlaneGeometry(10, 10), M('#7a5a40'), V(0, 0, 0), room).rotation.x = -Math.PI / 2; mesh(new THREE.PlaneGeometry(10, 5), M('#e8d9c0'), V(0, 2.5, -2), room);
mesh(new RoundedBoxGeometry(2.2, .45, 3, 3, .1), M('#ffffff'), V(0, .35, 0), room); mesh(new RoundedBoxGeometry(2.2, .2, 2, 3, .1), M('#4d79d8'), V(0, .62, .45), room); mesh(new RoundedBoxGeometry(.9, .22, .5, 3, .1), M('#f4f0e8'), V(-.4, .68, -1.1), room);
const sunWin = mesh(new THREE.PlaneGeometry(1.6, 1.4), new THREE.MeshBasicMaterial({ color: '#fff4c8' }), V(1.8, 2.2, -1.98), room); const sun = new THREE.SpotLight('#ffe7b0', 14, 12, .7, .5, 1); sun.position.set(32.5, 4, 2); sun.target.position.set(30, .5, 0); scene.add(sun, sun.target);
// ---- the guy
const G = new THREE.Group(); scene.add(G); const skin = M('#f2b48f', { roughness: .6 }), shirt = M('#f3f1ec'), jeans = M('#3d4f86');
const body = mesh(new RoundedBoxGeometry(.62, .7, .38, 4, .16), shirt, V(0, 1.0, 0), G); mesh(new THREE.SphereGeometry(.07, 12, 8), M('#b03030'), V(.12, 1.12, .19), G).scale.set(1.4, 1, .3);
const legs = [-.15, .15].map(x => mesh(new THREE.CapsuleGeometry(.11, .45, 6, 12), jeans, V(x, .4, 0), G)); legs.forEach(l => mesh(new RoundedBoxGeometry(.2, .1, .32, 2, .04), M('#222'), V(0, -.33, .06), l));
const arms = [-1, 1].map(s => { const pv = new THREE.Group(); G.add(pv); pv.position.set(s * .38, 1.28, 0); mesh(new THREE.CapsuleGeometry(.08, .45, 6, 12), shirt, V(0, -.3, 0), pv); mesh(new THREE.SphereGeometry(.09, 12, 10), skin, V(0, -.6, 0), pv); return pv; });
const head = new THREE.Group(); G.add(head); head.position.set(0, 1.72, 0); mesh(new THREE.SphereGeometry(.42, 32, 24), skin, V(0, 0, 0), head);
for (let k = 0; k < 22; k++) { const a = k / 22 * Math.PI * 2, r = .3 + (k % 3) * .04; mesh(new THREE.SphereGeometry(.13, 12, 10), M('#d9643a'), V(Math.cos(a) * r, .3 + Math.sin(k * 1.7) * .05, Math.sin(a) * r * .9 - .05), head); }
mesh(new THREE.SphereGeometry(.12, 20, 16), M('#ff4a4a', { roughness: .35 }), V(0, -.06, .42), head);
const eyes = [-.15, .15].map(x => { const e = new THREE.Group(); head.add(e); e.position.set(x, .06, .35); mesh(new THREE.SphereGeometry(.1, 20, 16), M('#ffffff', { roughness: .3 }), V(0, 0, 0), e); const p = mesh(new THREE.SphereGeometry(.045, 12, 10), M('#1a1a1a'), V(0, -.02, .08), e);
  const lid = mesh(new THREE.SphereGeometry(.108, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), skin, V(0, 0, 0), e); lid.rotation.x = .9; return { e, p, lid }; });
const mouth = mesh(new THREE.TorusGeometry(.09, .018, 8, 20, Math.PI), M('#6a2a2a'), V(0, -.22, .37), head); mouth.rotation.z = Math.PI; [-.24, .24].forEach(x => mesh(new THREE.SphereGeometry(.07, 12, 10), M('#ff7a8a', { transparent: true, opacity: .6 }), V(x, -.1, .33), head));
const card = mesh(new RoundedBoxGeometry(.2, .13, .01, 2, .01), M('#ff7a1a'), V(0, -.66, .06), arms[1]); const phone = mesh(new RoundedBoxGeometry(.09, .17, .015, 2, .01), M('#111', { metalness: .5, roughness: .3 }), V(0, -.66, .06), arms[0]);
function pose(t, o) { G.position.copy(o.p); G.rotation.set(0, o.ry || 0, Math.sin(t * 1.4) * .06 * (o.sway ?? 1)); head.rotation.set(Math.sin(t * 1.1) * .08 + (o.hx || 0), Math.sin(t * .9) * .12, Math.sin(t * 1.6) * .1);
  eyes.forEach((e, k) => { e.lid.rotation.x = lerp(.15, 1.2, 1 - (o.lid ?? .55)); e.p.position.x = Math.sin(t * .8 + k) * .03; });
  arms[0].rotation.set(o.a0x || 0, 0, o.a0z ?? .15); arms[1].rotation.set(o.a1x || 0, 0, o.a1z ?? -.15); card.visible = !!o.card; phone.visible = !!o.phone;
  legs.forEach((l, k) => { l.rotation.x = o.walk ? Math.sin(t * 8 + k * Math.PI) * .45 : (o.sit ? -1.45 : 0); l.position.z = o.sit ? .2 : 0; l.position.y = o.sit ? .25 : .4; }); }
function look(p, l, fov = 42) { cam.position.copy(p); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(l); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CG = groups2(TL), w = (i, re, k) => wt(L[i], re, k);
  const S = { ubr: w(0, /UBRIACO/), quattro: w(1, /quattro/), port: w(1, /portone/), tess: w(1, /tessera/), pal: w(1, /palestra/), vedi: w(2, /vedi/), due: w(2, /DUE/), scegli: w(2, /scegli/), esiste: w(2, /esiste/), bam: w(2, /Bam/),
    siedi: w(3, /siedi/), vocale: w(3, /vocale/), sette: w(3, /SETTE/), keb: w(3, /kebab/), eppure: w(4, /Eppure/), sens: w(4, /sensata/), tu: w(4, /tu!/), ...buddyTimes(L, wt) };
  const KEY = /^(UBRIACO|quattro|portone|palestra|DUE|esiste|Bam|vocale|SETTE|kebabbaro|sensata|Buddy|codice|carta|NIENTE|CINQUANTA|bonus|cento|tutorial|Scrivimi)$/i;
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .1) i = k;
    U.time.value = t; U.wob.value = i >= 6 ? .15 : 1; U.dbl.value = 0; U.dim.value = 0; scene.background.set('#0b1030'); scene.fog.color.set('#0b1030');
    if (i === 0) { pose(t, { p: V(0, .15, .9), lid: .45 }); const u = ease(clamp(t / 1.6)); look(V(lerp(.5, .2, u), 1.95, lerp(3.6, 3.0, u)), V(0, 1.75, .9), 40); }
    else if (i === 1) { const pk = Math.sin(t * 9) * .04 * (t > S.tess ? 1 : 0); pose(t, { p: V(.25, .15, -.6), ry: -.2, lid: .5, card: t > S.tess - .3, a1x: -1.5 + pk, a1z: .1 });
      look(V(1.9, 1.9, 2.6), V(.3, 1.35, -.9), 40); }
    else if (i === 2) { U.dbl.value = clamp((t - S.vedi + .2) / .6) * (t > S.esiste + .1 ? lerp(1, .3, clamp((t - S.esiste) / .6)) : 1); const wk = ease(clamp((t - S.scegli) / (S.esiste - S.scegli + .1)));
      const bonk = t > S.esiste + .05; pose(t, { p: V(lerp(.2, -1.75, wk), .15, bonk ? -.82 - Math.min(.3, (t - S.esiste) * .5) : lerp(-.4, -1.05, wk)), ry: bonk ? .2 : lerp(-.4, -1.2, Math.min(1, wk * 3)) * (1 - wk) + Math.PI * .0, walk: wk > 0 && wk < 1, lid: .5, hx: bonk ? -.35 : 0, sway: bonk ? 3 : 1 });
      const sh = bonk ? Math.exp(-(t - S.esiste) * 5) * .08 : 0; look(V(-.6 + Math.sin(t * 40) * sh, 1.7, 3.6), V(-.8, 1.3, -1), 44); }
    else if (i === 3) { pose(t, { p: V(5.6, -.1, .9), ry: .25, sit: true, lid: .5, phone: t > S.vocale - .4, a0x: t > S.vocale - .4 ? -2.4 : 0, a0z: .4 }); look(V(4.4, 1.7, 5.0), V(5.9, 1.1, .6), 44); }
    else if (i === 4) { pose(t, { p: V(5.6, -.1, .9), ry: .25, sit: true, lid: t > S.sens ? .9 : .4, sway: .3 }); const u = ease(clamp((t - L[4].t0) / 2.5)); look(V(lerp(5.1, 5.5, u), 1.75, lerp(4.9, 4.0, u)), V(5.6, 1.5, .9), 38); U.wob.value = .3; }
    else if (i === 5) { pose(t, { p: V(6.3, .15, .2), ry: Math.PI * .02, lid: .55, card: true, a1x: -1.2 }); look(V(6.6, 1.6, 4.3), V(6.6, 1.4, -1), 44); U.dim.value = .55; }
    else { scene.background.set('#f3e6cc'); scene.fog.color.set('#f3e6cc'); pose(t, { p: V(30, .62, .15), ry: Math.PI, lid: i === 6 && t < S.notif ? .05 : .6, sway: .2 }); G.rotation.x = Math.PI / 2; G.position.y = .95; G.position.z = -.95;
      look(V(32.2, 3.3, 3.9), V(30, .7, 0), 44); U.dim.value = i >= 7 ? .55 : (t > S.notif - .3 ? .35 : 0); }
    if (i < 6) G.rotation.x = 0;
    comp.render();
    X.setTransform(SC, 0, 0, SC, 0, 0); X.clearRect(0, 0, 1080, 1920); X.globalAlpha = 1;
    if (i === 0) hookTitle(t, 'SEI COSÌ', 'UBRIACO', S.ubr - .4);
    if (i === 1) { topCard('ORA', '04:00', 'tentativo n° 7', clamp((t - S.quattro + .1) / .3)); if (t > S.tess) { const a = clamp((t - S.tess) / .25); X.save(); X.globalAlpha = a; X.translate(540, 560); X.rotate(-.05); X.fillStyle = '#ff7a1a'; X.beginPath(); X.roundRect(-230, -70, 460, 140, 20); X.fill(); stroked('GYM CARD 💪', 0, 4, 64, '#fff', 'Anton', .1); X.restore(); } }
    if (i === 2) { topCard('PORTONI', t > S.due ? '2' : '1', t > S.esiste ? 'quello vero: 1' : null, clamp((t - S.vedi) / .3)); stars(540, 820, t, S.esiste + .05); if (t > S.bam - .1) { const a = clamp((t - S.bam + .1) / .15); X.save(); X.translate(540, 600); X.scale(lerp(2, 1, a), lerp(2, 1, a)); stroked('BAM!', 0, 0, 200, YEL, 'Anton', .12, -.08); X.restore(); } }
    if (i === 3) { voiceMsg(t, S.vocale, clamp((t - S.vocale + .1) / .3), 560); if (t > S.keb - .1) topCard('DESTINATARIO', 'KEBABBARO 🥙', null, clamp((t - S.keb + .1) / .3), 230); }
    if (i === 4 && t > S.sens - .1) { emoji('💡', 540, 380, 200, clamp((t - S.sens + .1) / .25)); topCard('SCELTE SENSATE', '1', 'su 47', clamp((t - S.sens) / .3), 1250); }
    if (i >= 5) buddyPart(t, i, L, S, { icon: '🥙', price: '10,00 €' });
    if (i > 0 && i < 8) capBig(t, CG, KEY, 1640);
  }
  const EV = [], at = (t, type) => EV.push({ t, type });
  at(0, 'whoosh'); at(S.ubr - .4, 'boom'); at(S.ubr - .05, 'boom'); at(L[1].t0, 'whoosh'); at(S.quattro, 'pop'); for (let k = 0; k < 8; k++) at(S.tess + k * .14, 'tap'); at(S.pal, 'fail');
  at(L[2].t0, 'whoosh'); at(S.vedi, 'zap'); at(S.scegli, 'step'); at(S.scegli + .3, 'step'); at(S.scegli + .6, 'step'); at(S.esiste, 'thump'); at(S.esiste + .03, 'boom'); at(S.bam - .1, 'slash');
  at(L[3].t0, 'whoosh'); at(S.vocale - .1, 'pop'); at(S.vocale, 'hum'); at(S.keb - .1, 'pop'); at(L[4].t0, 'whoosh'); at(S.sens - .1, 'ding'); at(S.sens, 'shine');
  buddyEvents(at, L, S); EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["700 40px 'Inter'", "40px 'Anton'", "700 40px 'JB Mono'", "40px 'Lilita One'", "40px 'Noto Color Emoji'"].map(f => document.fonts.load(f, 'a€🥙'))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
