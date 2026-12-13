// "Il mio Capodanno quest'anno lo pagano i miei amici. E sono pure contenti." — three.js New Year's Eve terrace: night sky with a city skyline, string lights,
// fireworks, a lounge sofa, a table with a sparkling-wine bottle (the cork pops at the hook), 2027 balloons; me + friends in party hats; "+50 € anche a loro";
// generic sign-up; friends pop in, coins to me; checklist CENONE / SPUMANTE / FUOCHI → PAGATI with a fireworks finale; only then "Il conto? Si chiama Buddy."; code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const EMAT = [GOLD_M, eFaceM, eFaceM], BMAT = [GOLD_M, FACE_B, FACE_B];
scene.background = new THREE.Color('#0a0c24');

// ---------- sky, skyline ----------
const skyT = canvasTex(1024, 1024); { const g = skyT.g, gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, '#050718'); gr.addColorStop(.6, '#1a1d4a'); gr.addColorStop(1, '#3a2a5a'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  for (let k = 0; k < 220; k++) { g.fillStyle = `rgba(255,255,255,${.3 + hash(k + 4) * .7})`; g.beginPath(); g.arc(hash(k) * 1024, hash(k + 300) * 700, .8 + hash(k + 9) * 1.8, 0, TAU); g.fill(); }
  g.fillStyle = '#fff6d8'; g.beginPath(); g.arc(800, 180, 46, 0, TAU); g.fill(); g.fillStyle = '#1a1d4a'; g.beginPath(); g.arc(822, 168, 42, 0, TAU); g.fill(); }
mesh(new THREE.PlaneGeometry(16, 10), new THREE.MeshBasicMaterial({ map: skyT.tx, color: '#ffffff' }), V(0, 4, -8), scene, false);
const cityT = canvasTex(1024, 256); { const g = cityT.g; g.clearRect(0, 0, 1024, 256); for (let k = 0; k < 26; k++) { const x = k * 40 + hash(k) * 10, w = 30 + hash(k + 1) * 26, h = 70 + hash(k + 2) * 170; g.fillStyle = `hsl(240,30%,${10 + hash(k + 3) * 8}%)`; g.fillRect(x, 256 - h, w, h);
  for (let y = 256 - h + 8; y < 250; y += 14) for (let xx = x + 4; xx < x + w - 6; xx += 10) if (hash(xx * 7 + y) > .55) { g.fillStyle = hash(xx + y) > .5 ? '#ffd27a' : '#ffe9b0'; g.fillRect(xx, y, 5, 7); } } }
const city = mesh(new THREE.PlaneGeometry(14, 3.5), new THREE.MeshBasicMaterial({ map: cityT.tx, transparent: true, color: '#cccccc' }), V(0, 1.2, -6.5), scene, false);
// ---------- terrace ----------
const rail = M('#c9ced8', { metalness: .7, roughness: .3 }), glassM = new THREE.MeshStandardMaterial({ color: '#9ad0ff', transparent: true, opacity: .12, roughness: .05, depthWrite: false });
mesh(new THREE.BoxGeometry(6, .04, .06), rail, V(0, 1.0, -3.3)); for (let k = -6; k <= 6; k++) mesh(new THREE.BoxGeometry(.04, 1.0, .04), rail, V(k * .45, .5, -3.3)); mesh(new THREE.PlaneGeometry(6, .9), glassM, V(0, .48, -3.31), scene, false);
// planters
[-1.9, 1.9].forEach(x => { mesh(new RoundedBoxGeometry(.5, .5, .5, 3, .04), M('#3a3f4c'), V(x, .25, -2.7)); for (let k = 0; k < 6; k++) { const l = mesh(new THREE.SphereGeometry(.14, 10, 8), M('#2f7a4a', { flatShading: true }), V(x + Math.sin(k * 2) * .12, .62 + k * .06, -2.7 + Math.cos(k * 2) * .1)); l.scale.y = .8; } });
// lounge sofa
const sm = M('#e8e4dc', { roughness: .85 }), sm2 = M('#f4f0e8', { roughness: .85 }), SZ = -2.3;
mesh(new RoundedBoxGeometry(2.5, .3, .95, 4, .08), M('#6a4a3a'), V(0, .2, SZ)); [-.8, 0, .8].forEach(dx => mesh(new RoundedBoxGeometry(.8, .18, .86, 4, .08), sm2, V(dx, .43, SZ + .04)));
mesh(new RoundedBoxGeometry(2.5, .75, .26, 4, .1), sm, V(0, .78, SZ - .36)); [-1.2, 1.2].forEach(dx => mesh(new RoundedBoxGeometry(.24, .56, .98, 4, .1), sm, V(dx, .5, SZ)));
[[-.6, '#e8384f'], [.65, '#ffd23a']].forEach(([x, c]) => { const p = mesh(new RoundedBoxGeometry(.34, .34, .12, 3, .06), M(c, { roughness: .9 }), V(x, .78, SZ - .2)); p.rotation.z = .2; });
// string lights
const BULB = new THREE.MeshBasicMaterial({ color: '#ffd98a' }); const bulbs = [];
[[-2.4, 2.4, 2.25]].forEach(([a, b, y]) => { for (let k = 0; k <= 22; k++) { const u = k / 22, x = lerp(a, b, u), yy = y - Math.sin(Math.PI * u) * .35; bulbs.push(mesh(new THREE.SphereGeometry(.03, 8, 6), BULB, V(x, yy, -2.85), scene, false)); } });
[-1.2, 1.2].forEach(x => { const pl = new THREE.PointLight('#ffc070', 2.2, 4, 1.6); pl.position.set(x, 2.0, -2.5); scene.add(pl); });
// table + bottle + glasses
const TZ = -1.4; mesh(new THREE.CylinderGeometry(.4, .4, .04, 40), M('#2a2a34', { roughness: .3, metalness: .4 }), V(0, .45, TZ)); mesh(new THREE.CylinderGeometry(.04, .06, .43, 12), M('#2a2a34'), V(0, .22, TZ));
const bot = new THREE.Group(); scene.add(bot); bot.position.set(-.1, .47, TZ); mesh(new THREE.CylinderGeometry(.045, .05, .2, 20), M('#1f5a3a', { roughness: .15, metalness: .3 }), V(0, .1, 0), bot); mesh(new THREE.CylinderGeometry(.018, .04, .08, 16), M('#1f5a3a', { roughness: .15 }), V(0, .24, 0), bot);
mesh(new THREE.CylinderGeometry(.02, .02, .05, 12), M('#d9b44a', { metalness: .8, roughness: .3 }), V(0, .29, 0), bot); mesh(new THREE.CylinderGeometry(.05, .05, .07, 20), M('#f4efe6'), V(0, .1, 0), bot);
const cork = mesh(new THREE.CylinderGeometry(.016, .014, .03, 10), M('#c9a070'), V(-.1, .79, TZ), scene);
const glassM2 = new THREE.MeshStandardMaterial({ color: '#e8f4ff', transparent: true, opacity: .35, roughness: .05, depthWrite: false }), bub = M('#f2d27a', { roughness: .2, emissive: '#5a4010', emissiveIntensity: .3 });
[.12, .24].forEach((x, k) => { const g = new THREE.Group(); scene.add(g); g.position.set(x, .47, TZ + .08 - k * .14); mesh(new THREE.CylinderGeometry(.006, .006, .1, 8), glassM2, V(0, .05, 0), g, false); mesh(new THREE.CylinderGeometry(.025, .02, .12, 16, 1, true), glassM2, V(0, .16, 0), g, false); mesh(new THREE.CylinderGeometry(.022, .018, .08, 16), bub, V(0, .14, 0), g, false); });
// 2027 balloons
const DIG = '2027'.split('').map((d, k) => { const tx = canvasTex(128, 128); const g = new THREE.Group(); scene.add(g); g.position.set(-.4 + k * .27, 1.95, -2.85);
  const b = mesh(new THREE.SphereGeometry(.12, 20, 16), M('#d9b44a', { metalness: .85, roughness: .25 }), V(0, 0, 0), g); b.scale.set(1, 1.15, 1); mesh(new THREE.PlaneGeometry(.15, .15), new THREE.MeshBasicMaterial({ map: tx.tx, transparent: true }), V(0, 0, .125), g, false);
  mesh(new THREE.CylinderGeometry(.002, .002, 1.1, 4), M('#ffffff'), V(0, -.68, 0), g, false); g.scale.setScalar(1.3); return { g, tx, d }; });
function drawDigits() { DIG.forEach(o => { const g = o.tx.g; g.clearRect(0, 0, 128, 128); T2(g, o.d, 64, 70, 110, '#5a3a10'); o.tx.tx.needsUpdate = true; }); }
// lights
const key = new THREE.DirectionalLight('#b8c8ff', 1.2); key.position.set(2, 4, 3); key.target.position.set(0, .6, -2); scene.add(key, key.target); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -2.6, right: 2.6, top: 3, bottom: -1.5, near: .5, far: 12 }); key.shadow.bias = -.0004;
const hemi = new THREE.HemisphereLight('#8a9aff', '#2a1a2a', .55); scene.add(hemi); const fw = new THREE.PointLight('#ffffff', 0, 12, 1.2); fw.position.set(0, 4, -4); scene.add(fw); const front = new THREE.PointLight('#ffd8b0', 1.4, 6, 1.5); front.position.set(.5, 1.8, .6); scene.add(front);
// fireworks (points)
const FW = [...Array(6)].map(() => { const n = 90, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); const m = new THREE.PointsMaterial({ size: .13, color: '#ffffff', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const p = new THREE.Points(g, m); p.visible = false; scene.add(p); return { p, n, dirs: [...Array(n)].map((_, k) => { const a = hash(k + 1) * TAU, z = hash(k + 2) * 2 - 1, r = Math.sqrt(1 - z * z); return V(Math.cos(a) * r, z, Math.sin(a) * r * .4); }) }; });
const FCOL = ['#ff4a6a', '#ffd23a', '#4cc3ff', '#7dff8a', '#ff8a3a', '#d07aff'];
function firework(f, t, t0, c, col) { const u = t - t0; f.p.visible = u > 0 && u < 1.6; if (!f.p.visible) return 0; const a = f.p.geometry.attributes.position, R = 1.9 * (1 - Math.exp(-u * 3.5));
  f.dirs.forEach((d, k) => a.setXYZ(k, c.x + d.x * R, c.y + d.y * R - u * u * .35, c.z + d.z * R)); a.needsUpdate = true; f.p.material.color.set(col); f.p.material.opacity = clamp(1.6 - u) * .95; return clamp(1 - u * 1.5); }
// people with party hats
const hat = (p, c) => { const h = mesh(new THREE.ConeGeometry(.09, .24, 18), M(c, { roughness: .6 }), V(.03, .27, 0), p.head); h.rotation.z = -.2; mesh(new THREE.SphereGeometry(.03, 8, 6), M('#ffffff'), V(.055, .39, 0), p.head); };
const ME = person(-.15, { skin: '#f2c29b', top: '#2a2a3a', top2: '#1a1a26', pants: '#2d3550', hair: '#2a1a12' }); ME.pad.children.forEach(c => c.visible = false); hat(ME, '#ffd23a');
const ph = new THREE.Group(); ME.pad.add(ph); mesh(new RoundedBoxGeometry(.1, .014, .19, 3, .008), M('#1d1a26', { roughness: .3, metalness: .3 }), V(0, 0, 0), ph);
const FR = [person(-.85, { skin: '#8d5b3e', top: '#e8384f', top2: '#b82a3d', pants: '#3a3550', hair: '#16110e' }), person(.55, { skin: '#f5cfae', top: '#d9b44a', top2: '#b8922a', pants: '#2d3550', hair: '#c2662d', long: true }), person(1.05, { skin: '#e8b48c', top: '#4cc3ff', top2: '#2f9fd8', pants: '#2d3550', hair: '#5a3a22' })];
FR.forEach((f, k) => { f.pad.visible = false; hat(f, ['#4cc3ff', '#ff4f8b', '#7dff8a'][k]); });
const COINS = [...Array(8)].map(() => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .018, 32), EMAT); c.visible = false; scene.add(c); return c; });
const rain = rainMesh(camM);
const SHOT = { hook: [V(-.05, 1.2, -.15), V(-.05, 1.35, -2.4), 60], wide: [V(.05, 1.45, 1.6), V(.05, 1.25, -2.4), 58], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50] };
const ARC = (a, b, u, h) => a.clone().lerp(b, u).add(V(0, Math.sin(Math.PI * u) * h, 0));

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { cap: wt(L[0], /capodanno/i), pag: wt(L[0], /pagano/i), ami: wt(L[0], /amici/i), con: wt(L[0], /contenti/i), gua: wt(L[1], /guadagnano/i), b: wt(L[1], /come/i),
    tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i), cod3: wt(L[3], /codice/i), lui: wt(L[3], /lui/i), me: wt(L[3], /me\./i),
    ott: wt(L[4], /otto/i), c400: wt(L[4], /quattrocento/i), cen: wt(L[4], /cenone/i), spu: wt(L[4], /spumante/i), fuo: wt(L[4], /fuochi/i), pagt: wt(L[4], /pagati/i), rev: wt(L[5], /buddy/i), cod: wt(L[6], /codice/i) };
  const SHOTS = [[0, 0, 'hook'], [T.pag - .2, 1.3, 'wide'], [L[2].t0 - .15, .5, 'ui'], [L[3].t0 - .15, .6, 'wide']];
  function cam(t) { let p = SHOT.hook[0].clone(), q = SHOT.hook[1].clone(), f = SHOT.hook[2]; for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); } setCam(camM, [p, q, f], 1, t); }
  // fireworks schedule
  const BURSTS = [[.35, V(-1.2, 3.2, -5.5)], [1.1, V(1.4, 3.6, -6)], [T.con, V(0, 3.4, -5.8)], [T.gua, V(-1.6, 3.0, -6)], [T.me, V(1.2, 3.3, -5.5)], [T.c400, V(-1, 3.5, -6)], [T.cen, V(1.5, 3.1, -5.6)], [T.spu, V(-.3, 3.8, -6.2)], [T.fuo, V(-1.7, 3.4, -5.8)], [T.fuo + .3, V(1.3, 3.7, -6)], [T.pagt, V(0, 3.2, -5.4)], [T.rev, V(-1.2, 3.5, -6)], [T.rev + .35, V(1.2, 3.3, -5.8)]];
  const meChest = V(-.15, 1.15, -2.0);
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); setViews([{ cam: camM, ...FULL }]);
    // fireworks: up to 6 at once, cycle buffers
    let flash = 0; FW.forEach(f => f.p.visible = false); BURSTS.forEach(([t0, c], k) => { if (t > t0 && t < t0 + 1.6) { const f = FW[k % 6]; flash = Math.max(flash, firework(f, t, t0, c, FCOL[k % 6])); } }); fw.intensity = flash * 18; fw.color.set(FCOL[Math.floor(t) % 6]);
    bulbs.forEach((b, k) => b.visible = Math.sin(t * 4 + k * 1.3) > -.7);
    // cork pop
    const cu = t - .15; cork.visible = cu < 1.2; if (cork.visible) { if (cu < 0) cork.position.set(-.1, .79, TZ); else cork.position.set(-.1 - cu * .5, .79 + cu * 2.2 - cu * cu * 2.2, TZ + cu * .6); cork.rotation.z = Math.max(0, cu) * 12; }
    DIG.forEach((o, k) => { o.g.position.y = 1.95 + (k % 2) * .08 + Math.sin(t * 1.3 + k) * .03; o.g.rotation.z = Math.sin(t * .9 + k) * .08; });
    const cheer = i === 0 || (i === 1 && t < T.b - .1) || (i === 4) || i === 5 ? 1 : i === 3 ? eo(A(t, T.me - .2, .3)) : 0;
    ME.pose(t, { cheer, jump: cheer * Math.abs(Math.sin(t * 7)) * .05, happy: 1, shock: i === 0 && t < .6 ? 1 : 0, look: .6 }); ME.pad.visible = cheer < .5;
    FR.forEach((f, k) => { const pop = k === 2 ? A(t, T.cod3 + .1, .4) : 1; f.g.visible = pop > 0 && i !== 2 && i !== 6; if (!f.g.visible) return; f.g.scale.setScalar(k === 2 ? back(clamp(pop), 2.2) : 1); const ch = cheer || (i === 3 && t > T.lui - .1) ? 1 : 0; f.pose(t, { cheer: ch, jump: ch * Math.abs(Math.sin(t * 7 + k)) * .05, happy: 1, look: .55, turn: k ? -.2 : .2 }); f.pad.visible = false; });
    COINS.forEach((c, k) => { const fk = k % 3, toMe = k >= 3 && k < 6, t0 = (toMe ? T.me - .15 : T.lui - .2) + fk * .15, u = clamp((t - t0) / .55); c.visible = i === 3 && k < 6 && t > t0 && u < 1; if (!c.visible) return;
      const fp = V(FR[fk].g.position.x, 1.2, -2.0); c.position.copy(ARC(toMe ? fp : fp.clone().add(V(0, .9, .3)), toMe ? meChest : fp, eo(u), .3)); c.quaternion.copy(camM.quaternion); c.rotateX(Math.PI / 2); c.rotateY(t * 5 + k); });
    const pa = i === 2 ? A(t, l.t0 - .1, .45) : 0; bigPh.visible = pa > 0; dim.material.opacity = .55 * clamp(pa); dim.visible = pa > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.tc, T.tt, T.t50, false); bScr.tx.needsUpdate = true; }
    bCoin.material = BMAT; bCoin.visible = false;
    if (i === 5) { const a = A(t, T.rev - .4, .45); bCoin.visible = a > 0; if (bCoin.visible) { const fwd = V(0, 0, -1).applyQuaternion(camM.quaternion); bCoin.position.copy(camM.position).addScaledVector(fwd, 1.6); bCoin.position.y += Math.sin(t * 2) * .02;
      bCoin.scale.setScalar(.8 * back(clamp(a), 1.8)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.rev - .4, 1.2)) + Math.sin(t * 1.5) * .25); } }
    if (i === 4 && t > T.c400 - .1) coinRain(rain, t, T.c400 - .4, A(t, T.c400, .3), W / H); else if (i === 5 && t > T.rev) coinRain(rain, t, T.rev - .1, A(t, T.rev, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) { tag('CAPODANNO OFFERTO', 540, 1600, A(t, T.cap - .1, .3), OUT, 66, GOLD); if (t > T.ami - .1) tag('DAI MIEI AMICI', 540, 1720, A(t, T.ami - .1, .3), '#7a5cff', 60); if (t > T.con - .1) confetti(t, T.con, 30); }
    if (i === 1) { if (t < T.b - .1) tag('+50 € ANCHE A LORO', 540, 1620, A(t, T.gua - .1, .3), GREEN, 62); else neon('COME?', 540, 1560, 130, '#ffffff', A(t, T.b - .1, .3)); }
    if (i === 2) { neon('MI ISCRIVO', 540, 470, 64, GREEN, A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
    if (i === 3) { codeCard(560, 345, .5, 1, t); if (t > T.lui - .1) tag('+50 € A LORO', 540, 1560, A(t, T.lui + .3, .3), GREEN, 60); if (t > T.me - .1) tag('+50 € A ME', 540, 1680, A(t, T.me + .3, .3), GOLD, 66, OUT); }
    if (i === 4) checklist(t);
    if (i === 5) { if (t > T.rev - .1) { tag('BUDDY', 540, 1330, A(t, T.rev - .1, .3), OUT, 140, GOLD); confetti(t, T.rev, 50); } else if (t < T.rev - .4) neon('?', 540, 960, 220, '#ffffff', A(t, l.t0, .3)); }
    if (i === 6) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  function checklist(t) { const a = A(t, L[4].t0 - .1, .35); if (a <= 0) return; const k = back(clamp(a), 2); X.save(); X.translate(540, 1470); X.scale(k, k); X.fillStyle = '#fff'; X.strokeStyle = OUT; X.lineWidth = 8; X.beginPath(); X.roundRect(-400, -200, 800, 400, 40); X.fill(); X.stroke();
    X.font = "48px 'Lilita One'"; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillStyle = OUT; X.fillText('8 AMICI', -350, -140); X.textAlign = 'right'; X.fillStyle = '#22b462'; X.fillText(t > T.c400 - .1 ? '+400 €' : '…', 350, -140);
    [['Cenone', T.cen], ['Spumante', T.spu], ['Fuochi', T.fuo]].forEach(([s, tt], j) => { const y = -40 + j * 90; X.textAlign = 'left'; X.fillStyle = OUT; X.font = "52px 'Lilita One'"; X.fillText(s, -300, y); X.strokeStyle = '#c8c8d4'; X.lineWidth = 6; X.strokeRect(-370, y - 26, 52, 52);
      if (t > tt) { const s2 = back(A(t, tt, .25), 2.5); X.save(); X.translate(-344, y); X.scale(s2, s2); X.strokeStyle = '#22b462'; X.lineWidth = 12; X.beginPath(); X.moveTo(-18, 0); X.lineTo(-4, 16); X.lineTo(24, -20); X.stroke(); X.restore(); X.textAlign = 'right'; X.fillStyle = '#22b462'; X.font = "44px 'Lilita One'"; X.fillText('PAGATO', 350, y); } });
    X.restore(); if (t > T.pagt - .1) confetti(t, T.pagt, 50); }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(.15, 'snap'); at(.2, 'pop'); BURSTS.forEach(([t0]) => at(t0, 'boing')); at(T.gua - .1, 'cash'); at(T.b - .1, 'pop');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); at(T.cod3 + .1, 'pop'); for (let j = 0; j < 3; j++) { at(T.lui - .2 + j * .15 + .55, 'coin'); at(T.me - .15 + j * .15 + .55, 'coin'); }
  at(T.c400, 'cash'); [T.cen, T.spu, T.fuo].forEach(x => at(x, 'ding')); at(T.rev - .4, 'whoosh'); at(T.rev, 'cash'); at(T.rev + .05, 'ding'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); drawDigits(); render(0); window.READY = true; });
});
