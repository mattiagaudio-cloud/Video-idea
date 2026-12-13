// "Stamattina mi sveglio, prendo il telefono e leggo: banca che ti dà cinquanta euro se ti registri." — three.js bedroom at sunrise: the alarm clock rings (07:00),
// I sit up in bed, grab the phone, a news article fills the screen; skeptical "FREGATURA?" → "invece ho provato"; generic sign-up; notifications from the group chat
// stack up (+50 € each); the clock spins to 13:00, the sky turns to midday, +300 €, stamp ANCORA IN PIGIAMA; only then "Il conto? Si chiama Buddy."; code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const EMAT = [GOLD_M, eFaceM, eFaceM], BMAT = [GOLD_M, FACE_B, FACE_B];

// ---------- bedroom ----------
const wpT = canvasTex(512, 512); { const g = wpT.g; g.fillStyle = '#f3d9c4'; g.fillRect(0, 0, 512, 512); g.fillStyle = 'rgba(255,255,255,.45)'; for (let y = 0; y < 512; y += 64) for (let x = 0; x < 512; x += 64) { g.beginPath(); g.arc(x + ((y / 64) % 2) * 32 + 16, y + 16, 7, 0, TAU); g.fill(); } wpT.tx.wrapS = wpT.tx.wrapT = THREE.RepeatWrapping; wpT.tx.repeat.set(4, 4); }
const wallM = M('#ffffff', { map: wpT.tx, roughness: .9 });
mesh(new THREE.PlaneGeometry(6, 6), wallM, V(0, 3, -3), scene, false); [-2.7, 2.7].forEach(dx => { const w = mesh(new THREE.PlaneGeometry(8, 6), wallM, V(dx, 3, 1), scene, false); w.rotation.y = dx < 0 ? Math.PI / 2 : -Math.PI / 2; });
mesh(new THREE.BoxGeometry(6, .14, .05), M('#ffffff'), V(0, .07, -2.97), scene, false);
const rugT = canvasTex(256, 256); { const g = rugT.g; g.fillStyle = '#6aa8d8'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 8; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(0, 30 + k * 50); g.lineTo(256, 30 + k * 50); g.stroke(); } }
mesh(new THREE.PlaneGeometry(2.6, 1.3), M('#ffffff', { map: rugT.tx, roughness: 1 }), V(.2, .006, -.6), scene, false).rotation.x = -Math.PI / 2;
// window with a sky that goes from sunrise to midday
const skyT = canvasTex(256, 320), WX = 1.25, WY = 1.85;
mesh(new THREE.PlaneGeometry(.9, 1.12), new THREE.MeshBasicMaterial({ map: skyT.tx, color: '#e0e0e0' }), V(WX, WY, -2.985), scene, false);
const fm = M('#ffffff'); [[0, .6, 1.04, .08], [0, -.6, 1.04, .08], [-.49, 0, .08, 1.28], [.49, 0, .08, 1.28], [0, 0, .05, 1.2], [0, 0, .95, .05]].forEach(([x, y, w, h]) => mesh(new THREE.BoxGeometry(w, h, .08), fm, V(WX + x, WY + y, -2.95)));
[-1, 1].forEach(d => { const c = mesh(new THREE.BoxGeometry(.28, 1.5, .06), M('#e8738a', { roughness: .95 }), V(WX + d * .66, WY - .05, -2.9)); c.scale.z = .6; });
function drawSky(day) { const g = skyT.g, gr = g.createLinearGradient(0, 0, 0, 320); gr.addColorStop(0, day > .5 ? '#5fb4ff' : '#ffb27a'); gr.addColorStop(1, day > .5 ? '#bfe4ff' : '#ffe0b0'); g.fillStyle = gr; g.fillRect(0, 0, 256, 320);
  const sy = lerp(250, 70, day); g.fillStyle = day > .5 ? '#fff6c0' : '#ffd060'; g.beginPath(); g.arc(150, sy, 34, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.9)'; [[60, 90], [190, 140]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 20, 0, TAU); g.arc(x + 22, y - 8, 24, 0, TAU); g.arc(x + 46, y, 18, 0, TAU); g.fill(); });
  g.fillStyle = '#7a9a6a'; g.fillRect(0, 280, 256, 40); skyT.tx.needsUpdate = true; }
// bed
const BX = .15, wood = M('#b07a4a', { roughness: .6 });
mesh(new RoundedBoxGeometry(1.5, 1.0, .1, 3, .04), wood, V(BX, .62, -2.85)); mesh(new RoundedBoxGeometry(1.5, .28, 2.0, 3, .04), wood, V(BX, .18, -1.85));
mesh(new RoundedBoxGeometry(1.42, .16, 1.94, 3, .06), M('#ffffff', { roughness: .9 }), V(BX, .4, -1.85));
mesh(new RoundedBoxGeometry(.62, .16, .32, 4, .07), M('#ffffff', { roughness: .9 }), V(BX + .35, .56, -2.6)); mesh(new RoundedBoxGeometry(.62, .16, .32, 4, .07), M('#f6f6ff', { roughness: .9 }), V(BX - .35, .56, -2.6));
const duvT = canvasTex(256, 256); { const g = duvT.g; g.fillStyle = '#ffd23a'; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(255,255,255,.55)'; for (let y = 0; y < 256; y += 32) for (let x = 0; x < 256; x += 32) if ((x + y) % 64 === 0) g.fillRect(x, y, 32, 32); duvT.tx.wrapS = duvT.tx.wrapT = THREE.RepeatWrapping; duvT.tx.repeat.set(3, 3); }
const duvet = mesh(new RoundedBoxGeometry(1.5, .22, 1.3, 4, .1), M('#ffffff', { map: duvT.tx, roughness: .95 }), V(BX, .56, -1.5));
// nightstand + digital clock + lamp
const NX = -.95; mesh(new RoundedBoxGeometry(.45, .5, .4, 3, .03), wood, V(NX, .25, -2.55)); mesh(new THREE.BoxGeometry(.3, .02, .02), M('#e8d0a0', { metalness: .6 }), V(NX, .35, -2.345));
const clk = new THREE.Group(); scene.add(clk); clk.position.set(NX + .08, .5, -2.45); clk.rotation.y = .35;
mesh(new RoundedBoxGeometry(.24, .13, .1, 3, .03), M('#2a2a3a', { roughness: .4 }), V(0, .065, 0), clk); const clkT = canvasTex(256, 128); mesh(new THREE.PlaneGeometry(.2, .1), new THREE.MeshBasicMaterial({ map: clkT.tx }), V(0, .068, .051), clk, false);
function drawClock(s, on) { const g = clkT.g; g.fillStyle = '#0c0c14'; g.fillRect(0, 0, 256, 128); g.font = "700 92px 'JB Mono'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = on ? '#ff3a3a' : '#5a1a1a'; g.fillText(s, 128, 68); clkT.tx.needsUpdate = true; }
mesh(new THREE.CylinderGeometry(.04, .06, .2, 16), M('#e8e0d0'), V(NX - .1, .6, -2.62)); mesh(new THREE.CylinderGeometry(.08, .13, .16, 20, 1, true), M('#fff3d6', { emissive: '#ffcf8a', emissiveIntensity: .6, side: THREE.DoubleSide }), V(NX - .1, .78, -2.62), scene, false);
// picture frame
mesh(new THREE.BoxGeometry(.5, .38, .03), M('#ffffff'), V(-.5, 1.75, -2.98)); const art = canvasTex(128, 96); { const g = art.g; g.fillStyle = '#4cc3ff'; g.fillRect(0, 0, 128, 96); g.fillStyle = '#ffd23a'; g.beginPath(); g.arc(90, 30, 16, 0, TAU); g.fill(); g.fillStyle = '#2f8a5a'; g.beginPath(); g.moveTo(0, 96); g.lineTo(50, 40); g.lineTo(100, 96); g.fill(); }
mesh(new THREE.PlaneGeometry(.42, .3), new THREE.MeshBasicMaterial({ map: art.tx, color: '#dddddd' }), V(-.5, 1.75, -2.96), scene, false);
// lights
const key = new THREE.DirectionalLight('#ffd8a8', 1.6); key.position.set(2.4, 3.2, 1.5); key.target.position.set(0, .6, -2); scene.add(key, key.target); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -2.6, right: 2.6, top: 3, bottom: -1.5, near: .5, far: 12 }); key.shadow.bias = -.0004; key.shadow.radius = 4;
const sun = new THREE.SpotLight('#ffcf8a', 6, 6, .5, .6, 1.2); sun.position.set(WX, WY, -2.7); sun.target.position.set(0, .6, -1.5); scene.add(sun, sun.target);
const hemi = new THREE.HemisphereLight('#fff0e0', '#8a6a5a', .55); scene.add(hemi); const fill = new THREE.PointLight('#ffd0b0', 1.2, 6, 1.5); fill.position.set(-1.2, 2.2, .6); scene.add(fill);
// me in pyjamas, sitting up in bed
const ME = person(BX, { skin: '#f2c29b', top: '#7fb8ff', top2: '#5a9ae0', pants: '#7fb8ff', hair: '#2a1a12' }); ME.g.position.z = -2.25; ME.pad.children.forEach(c => c.visible = false);
const ph = new THREE.Group(); ME.pad.add(ph); mesh(new RoundedBoxGeometry(.1, .014, .19, 3, .008), M('#1d1a26', { roughness: .3, metalness: .3 }), V(0, 0, 0), ph);
mesh(new THREE.PlaneGeometry(.088, .175), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#cfe0ff', emissiveIntensity: 1 }), V(0, .0075, 0), ph, false).rotation.x = -Math.PI / 2;
const COINS = [...Array(6)].map(() => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .018, 32), EMAT); c.visible = false; scene.add(c); return c; });
const rain = rainMesh(camM);
const SHOT = { clock: [V(-.75, .72, -1.9), V(NX + .08, .56, -2.45), 46], bed: [V(.12, 1.55, .15), V(.12, 1.0, -2.3), 54], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50], wide: [V(.05, 1.75, 1.0), V(.05, 1.05, -2.3), 58] };

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { sve: wt(L[0], /sveglio/i), pre: wt(L[0], /prendo/i), leg: wt(L[0], /leggo/i), ban: wt(L[0], /banca/i), c50: wt(L[0], /cinquanta/i), fre: wt(L[1], /fregatura/i), inv: wt(L[1], /invece/i), pro: wt(L[1], /provato/i),
    tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i), gru: wt(L[3], /gruppo/i), ogn: wt(L[3], /ogni/i), me: wt(L[3], /me\./i),
    pra: wt(L[4], /pranzo/i), c300: wt(L[4], /trecento/i), pig: wt(L[4], /pigiama/i), rev: wt(L[5], /buddy/i), cod: wt(L[6], /codice/i) };
  const PH0 = T.leg - .25, PH1 = L[0].t1 + .1;
  const SHOTS = [[0, 0, 'clock'], [T.sve - .2, .9, 'bed'], [L[2].t0 - .15, .5, 'ui'], [L[3].t0 - .15, .6, 'wide']];
  function cam(t) { let p = SHOT.clock[0].clone(), q = SHOT.clock[1].clone(), f = SHOT.clock[2]; for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); } setCam(camM, [p, q, f], 1, t); }
  let lastClk = '', lastDay = -1; const meChest = V(BX, 1.0, -1.95);
  const NOTE = [['Marco', 'fatto! ✓'], ['Giulia', 'iscritta 👍'], ['Luca', 'fatto anche io'], ['Sara', 'arrivati i 50 €!'], ['Ale', 'fatto ✓']];
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); setViews([{ cam: camM, ...FULL }]);
    // clock time + ringing
    const ring = t < T.sve + .2; clk.position.x = NX + .08 + (ring ? Math.sin(t * 60) * .006 : 0); clk.rotation.z = ring ? Math.sin(t * 47) * .06 : 0;
    const hrs = i === 4 ? Math.min(13, 7 + Math.floor(clamp((t - T.pra + .3) / .9) * 6)) : i > 4 ? 13 : 7, mins = i === 4 && hrs < 13 ? Math.floor((t * 97) % 60) : i < 4 ? Math.min(59, Math.floor(Math.max(0, t - T.sve) * .4)) : 0;
    const s = String(hrs).padStart(2, '0') + ':' + String(mins).padStart(2, '0'), on = !ring || Math.sin(t * 12) > -.3; if (s + on !== lastClk) { drawClock(s, on); lastClk = s + on; }
    const day = i >= 4 ? eo(clamp((t - T.pra) / 1.0)) : 0; if (Math.abs(day - lastDay) > .02) { drawSky(day); lastDay = day; }
    key.color.set(day > .5 ? '#fff6e8' : '#ffd8a8'); key.intensity = 1.6 + day * .6; sun.intensity = 6 - day * 3;
    const up = eo(A(t, T.sve - .2, .5)); duvet.position.y = .56; duvet.scale.y = 1;
    const cheer = (i === 4 && t > T.c300 - .1) || i === 5 ? 1 : i === 3 ? eo(A(t, T.me - .2, .3)) : 0;
    const skept = i === 1 && t < T.inv;
    ME.pose(t, { cheer, jump: -.08 - (1 - up) * .35 + cheer * Math.abs(Math.sin(t * 7)) * .04, sad: skept ? 1 : 0, happy: skept || ring ? 0 : 1, shock: (ring && t > .2) || (i === 0 && t > T.c50) ? 1 : 0, look: i === 0 && t > T.pre ? 0 : .6, turn: ring ? -.5 : 0 });
    ME.g.rotation.x = -(1 - up) * .9; ME.pad.visible = cheer < .5 && t > T.pre - .1;
    // coins from notifications (line 3)
    COINS.forEach((c, k) => { const t0 = T.ogn + k * .35, u = clamp((t - t0) / .6); c.visible = i === 3 && k < 5 && t > t0 && u < 1; if (!c.visible) return; c.position.copy(V(-1.2 + k * .2, 2.0, -1.6).lerp(meChest, eo(u))); c.position.y += Math.sin(Math.PI * u) * .2; c.quaternion.copy(camM.quaternion); c.rotateX(Math.PI / 2); c.rotateY(t * 5 + k); });
    // big phone: article (line 0) / sign-up (line 2)
    const pa0 = i === 0 ? A(t, PH0, .4) * (1 - clamp((t - PH1) / .3)) : i === 1 && t < L[1].t0 + .2 ? 1 - clamp((t - PH1) / .3) : 0, pa2 = i === 2 ? A(t, l.t0 - .1, .45) : 0, pa = Math.max(pa0, pa2);
    bigPh.visible = pa > 0; dim.visible = pa > 0; dim.material.opacity = .5 * clamp(pa);
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .04, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .06, (1 - clamp(pa)) * .2);
      if (i <= 1) news(bScr.g, t); else scrSteps(bScr.g, t, T.tc, T.tt, T.t50, false); bScr.tx.needsUpdate = true; }
    bCoin.material = BMAT; bCoin.visible = false;
    if (i === 5) { const a = A(t, T.rev - .4, .45); bCoin.visible = a > 0; if (bCoin.visible) { const fw = V(0, 0, -1).applyQuaternion(camM.quaternion); bCoin.position.copy(camM.position).addScaledVector(fw, 1.6); bCoin.position.y += Math.sin(t * 2) * .02;
      bCoin.scale.setScalar(.8 * back(clamp(a), 1.8)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.rev - .4, 1.2)) + Math.sin(t * 1.5) * .25); } }
    if (i === 4 && t > T.c300 - .1) coinRain(rain, t, T.c300 - .4, A(t, T.c300, .3), W / H); else if (i === 5 && t > T.rev) coinRain(rain, t, T.rev - .1, A(t, T.rev, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0 && ring) { const s = back(A(t, 0, .25), 2.5); X.save(); X.translate(540, 1500); X.rotate(Math.sin(t * 30) * .06); X.scale(s, s); neon('DRIIIN!', 0, 0, 150, '#ff4a4a', 1); X.restore(); tag('ORE 07:00', 540, 1680, A(t, .1, .3), OUT, 60, GOLD); }
    if (i === 1) { if (t < T.inv - .1) { const s = back(A(t, T.fre - .3, .3), 2); X.save(); X.translate(560, 1520); X.scale(s, s); X.fillStyle = '#fff'; X.strokeStyle = OUT; X.lineWidth = 8; X.beginPath(); X.ellipse(0, 0, 300, 110, 0, 0, TAU); X.fill(); X.stroke();
        [[-200, 140, 26], [-250, 195, 16]].forEach(([x, y, r]) => { X.beginPath(); X.arc(x, y, r, 0, TAU); X.fill(); X.stroke(); }); X.font = "70px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = RED; X.fillText('FREGATURA?', 0, 6); X.restore(); }
      else tag('INVECE HO PROVATO', 540, 1600, A(t, T.inv - .1, .3), GREEN, 62); }
    if (i === 2) { neon('MI ISCRIVO', 540, 470, 64, GREEN, A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
    if (i === 3) { codeCard(560, 345, .5, 1, t); notes(t); }
    if (i === 4) { const v = t < T.c300 ? 0 : 300 * eo(clamp((t - T.c300) / .6)); if (t > T.c300 - .2) tag('+' + Math.round(v / 10) * 10 + ' €', 540, 1560, A(t, T.c300 - .2, .3), GREEN, 96); if (t > T.c300) confetti(t, T.c300, 40); if (t > T.pig - .2) stamp('ANCORA IN PIGIAMA', 540, 1330, A(t, T.pig - .1, .25), '#2f6fd8'); tag('ORE 13:00', 540, 1720, A(t, T.pra, .3), OUT, 56, GOLD); }
    if (i === 5) { if (t > T.rev - .1) { tag('BUDDY', 540, 1330, A(t, T.rev - .1, .3), OUT, 140, GOLD); confetti(t, T.rev, 50); } else if (t < T.rev - .4) neon('?', 540, 960, 220, '#ffffff', A(t, l.t0, .3)); }
    if (i === 6) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  function notes(t) { NOTE.forEach(([n, m], k) => { const t0 = T.gru + k * .4, a = A(t, t0, .35); if (a <= 0) return; const y = 1150 + k * 120 - Math.max(0, (t - T.gru - 1.6)) * 0, s = back(clamp(a), 2); X.save(); X.translate(540, y); X.scale(s, s);
    X.fillStyle = 'rgba(255,255,255,.96)'; X.strokeStyle = OUT; X.lineWidth = 5; X.beginPath(); X.roundRect(-420, -50, 840, 100, 30); X.fill(); X.stroke(); X.fillStyle = ['#22b462', '#ff4f8b', '#7a5cff', '#e8732a', '#2f9fd8'][k]; X.beginPath(); X.arc(-360, 0, 34, 0, TAU); X.fill();
    X.font = "40px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#fff'; X.fillText(n[0], -360, 3); X.textAlign = 'left'; X.fillStyle = OUT; X.font = "36px 'Lilita One'"; X.fillText(n + ': ' + m, -305, 2); X.textAlign = 'right'; X.fillStyle = '#22b462'; X.font = "40px 'Lilita One'"; if (t > T.ogn + k * .35 + .6) X.fillText('+50 €', 395, 2); X.restore(); }); }
  function news(g, t) { const sy = -Math.min(120, Math.max(0, t - T.c50) * 60); rrect(g, 0, 0, 540, 1080, 0, '#ffffff');
    g.save(); g.translate(0, sy); T2(g, 'Oggi · 07:02 · Economia', 40, 150, 26, '#8a8a99', 'left', 'JB Mono');
    ['Banca online:', '50 € a chi si', 'registra'].forEach((s, k) => T2(g, s, 40, 215 + k * 64, 58, '#111', 'left'));
    const iy = 420, ig = g.createLinearGradient(0, iy, 0, iy + 300); ig.addColorStop(0, '#ffe7a8'); ig.addColorStop(1, '#ffc24a'); rrect(g, 40, iy, 460, 300, 18, ig);
    const sp = Math.cos(t * 3); g.save(); g.translate(270, iy + 150); g.scale(Math.abs(sp) * .85 + .15, 1); g.fillStyle = '#ffd23a'; g.strokeStyle = OUT; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 100, 0, TAU); g.fill(); g.stroke(); g.restore(); if (Math.abs(sp) > .4) T2(g, '50 €', 270, iy + 154, 60, OUT);
    g.fillStyle = '#d6d6de'; for (let k = 0; k < 7; k++) g.fillRect(40, 760 + k * 40, k === 6 ? 260 : 460 - (k % 3) * 30, 16); g.restore();
    rrect(g, 0, 0, 540, 100, 0, '#d32f2f'); T2(g, 'NOTIZIE', 40, 54, 44, '#fff', 'left'); g.fillStyle = '#fff'; [0, 1, 2].forEach(k => g.fillRect(450, 36 + k * 14, 50, 6)); }
  function stamp(s, x, y, a, col) { if (a <= 0) return; const k = lerp(2.2, 1, eo(clamp(a))); X.save(); X.translate(x, y); X.rotate(-.1); X.scale(k, k); X.globalAlpha = clamp(a * 2); X.font = "84px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle';
    const w = X.measureText(s).width + 70; X.strokeStyle = col; X.lineWidth = 12; X.beginPath(); X.roundRect(-w / 2, -70, w, 140, 20); X.stroke(); X.fillStyle = col; X.fillText(s, 0, 6); X.restore(); }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  for (let k = 0; k < 4; k++) at(.05 + k * .3, 'ding'); at(T.sve - .2, 'boing'); at(PH0, 'pop'); at(T.c50, 'coin'); at(T.fre - .3, 'boing'); at(T.inv - .1, 'pop');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); for (let k = 0; k < 5; k++) { at(T.gru + k * .4, 'ding'); at(T.ogn + k * .35 + .6, 'coin'); }
  at(T.pra - .3, 'whoosh'); at(T.c300, 'cash'); at(T.pig - .1, 'snap'); at(T.rev - .4, 'whoosh'); at(T.rev, 'cash'); at(T.rev + .05, 'ding'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); drawSky(0); drawClock('07:00', true); render(0); window.READY = true; });
});
