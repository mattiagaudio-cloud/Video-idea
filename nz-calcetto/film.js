// "Ho fatto i conti: la chat del calcetto vale cinquecento euro." — three.js five-a-side pitch at night: turf, floodlights, goal, fence; ten players (two teams) line up
// like a team photo, I sit on the bench in front with my phone; a ball bounces at the camera; group-chat overlay (10 partecipanti) with the usual arguments, then
// everyone agrees ✓; generic sign-up; +50 € badges pop over each player, coins to me; scoreboard 0 → 500 €; stamp CAMPO OFFERTO; only then "Il conto? Si chiama Buddy."; code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const EMAT = [GOLD_M, eFaceM, eFaceM], BMAT = [GOLD_M, FACE_B, FACE_B];
scene.background = new THREE.Color('#0b1024');

// ---------- pitch ----------
const turfT = canvasTex(1024, 1024); { const g = turfT.g; for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#2f9a4a' : '#2a8a42'; g.fillRect(0, k * 128, 1024, 128); }
  g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 10; g.strokeRect(60, 60, 904, 904); g.beginPath(); g.moveTo(60, 512); g.lineTo(964, 512); g.stroke(); g.beginPath(); g.arc(512, 512, 110, 0, TAU); g.stroke(); g.strokeRect(330, 60, 364, 150); g.strokeRect(330, 814, 364, 150); }
mesh(new THREE.PlaneGeometry(7, 7), M('#ffffff', { map: turfT.tx, roughness: .95 }), V(0, .005, -2.6), scene, false).rotation.x = -Math.PI / 2;
mesh(new THREE.PlaneGeometry(30, 30), M('#1a3a24', { roughness: 1 }), V(0, .002, -2), scene, false).rotation.x = -Math.PI / 2;
// goal
const gw = M('#ffffff', { roughness: .4 }); const GZ = -5.2; [[-1.0, .5], [1.0, .5]].forEach(([x, y]) => mesh(new THREE.CylinderGeometry(.04, .04, 1.0, 12), gw, V(x, y, GZ))); const cb = mesh(new THREE.CylinderGeometry(.04, .04, 2.04, 12), gw, V(0, 1.0, GZ)); cb.rotation.z = Math.PI / 2;
const netT = canvasTex(256, 128); { const g = netT.g; g.clearRect(0, 0, 256, 128); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2; for (let x = 0; x <= 256; x += 12) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 128); g.stroke(); } for (let y = 0; y <= 128; y += 12) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); } }
mesh(new THREE.PlaneGeometry(2, 1), new THREE.MeshBasicMaterial({ map: netT.tx, transparent: true, side: THREE.DoubleSide }), V(0, .5, GZ - .45), scene, false);
// fence
const fT = canvasTex(256, 256); { const g = fT.g; g.clearRect(0, 0, 256, 256); g.strokeStyle = 'rgba(200,220,255,.35)'; g.lineWidth = 3; for (let k = -256; k < 512; k += 24) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 256, 256); g.stroke(); g.beginPath(); g.moveTo(k + 256, 0); g.lineTo(k, 256); g.stroke(); } fT.tx.wrapS = fT.tx.wrapT = THREE.RepeatWrapping; fT.tx.repeat.set(8, 2); }
mesh(new THREE.PlaneGeometry(14, 3.2), new THREE.MeshBasicMaterial({ map: fT.tx, transparent: true }), V(0, 1.6, -6.2), scene, false);
// floodlights
const FL = [-2.6, 2.6].map(x => { mesh(new THREE.CylinderGeometry(.05, .07, 4.2, 10), M('#5a5f6c', { metalness: .6 }), V(x, 2.1, -5.6)); mesh(new THREE.BoxGeometry(.7, .4, .1), new THREE.MeshBasicMaterial({ color: '#fffbe8' }), V(x, 4.2, -5.55), scene, false);
  const s = new THREE.SpotLight('#f4f6ff', 22, 14, .75, .5, 1.1); s.position.set(x, 4.2, -5.2); s.target.position.set(0, 0, -2); s.castShadow = x < 0; if (s.castShadow) { s.shadow.mapSize.set(1024, 1024); s.shadow.bias = -.0004; } scene.add(s, s.target); return s; });
const hemi = new THREE.HemisphereLight('#c8d4ff', '#1a3a24', .6); scene.add(hemi); const front = new THREE.PointLight('#ffe8d0', 2.2, 7, 1.4); front.position.set(.3, 2.2, 1.2); scene.add(front);
// bench + me
const BZ = -1.25; mesh(new RoundedBoxGeometry(1.6, .08, .45, 3, .03), M('#3a7ad8', { roughness: .5 }), V(-.55, .45, BZ)); [-1.2, .1].forEach(x => mesh(new THREE.BoxGeometry(.06, .45, .4), M('#5a5f6c'), V(x, .22, BZ)));
const ME = person(-.75, { skin: '#f2c29b', top: '#e8732a', top2: '#c25a1a', pants: '#2d3550', hair: '#2a1a12' }); ME.g.position.z = BZ + .02; ME.g.position.y = -.12; ME.pad.children.forEach(c => c.visible = false);
const ph = new THREE.Group(); ME.pad.add(ph); mesh(new RoundedBoxGeometry(.1, .014, .19, 3, .008), M('#1d1a26', { roughness: .3, metalness: .3 }), V(0, 0, 0), ph);
mesh(new THREE.PlaneGeometry(.088, .175), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#7fb8ff', emissiveIntensity: .9 }), V(0, .0075, 0), ph, false).rotation.x = -Math.PI / 2;
// players (team photo: two rows)
const SK = ['#f2c29b', '#8d5b3e', '#f5cfae', '#e8b48c', '#c68a62'], HC = ['#16110e', '#c2662d', '#5a3a22', '#e0b040', '#2a1a12', '#7a3a8a'];
const PL = [...Array(10)].map((_, k) => { const row = k < 5 ? 0 : 1, c = k % 5, x = (c - 2) * .55 + (row ? .27 : 0) - (row ? .1 : 0), z = row ? -3.05 : -2.35; const team = row ? '#e8384f' : '#2f6fd8';
  const g = new THREE.Group(); scene.add(g); g.position.set(x, 0, z); const body = M(team, { roughness: .7 });
  mesh(new THREE.CapsuleGeometry(.13, .3, 8, 16), body, V(0, .58, 0), g).scale.set(1.1, 1, .8); [-1, 1].forEach(d => { mesh(new THREE.CylinderGeometry(.05, .045, .36, 10), M('#f4f4f6'), V(d * .07, .18, 0), g); mesh(new RoundedBoxGeometry(.09, .06, .16, 2, .02), M('#1a1a22'), V(d * .07, .03, .03), g); });
  mesh(new THREE.CylinderGeometry(.085, .085, .2, 12), M('#ffffff', { roughness: .8 }), V(0, .36, 0), g); const nT = canvasTex(64, 64); T2(nT.g, String(k + 1), 32, 36, 44, '#fff'); mesh(new THREE.PlaneGeometry(.12, .12), new THREE.MeshBasicMaterial({ map: nT.tx, transparent: true }), V(0, .62, .115), g, false);
  const arms = [-1, 1].map(d => { const a = new THREE.Group(); a.position.set(d * .15, .82, 0); g.add(a); mesh(new THREE.CylinderGeometry(.04, .035, .3, 10), body, V(0, -.15, 0), a); mesh(new THREE.SphereGeometry(.045, 10, 8), M(SK[k % 5]), V(0, -.31, 0), a); return a; });
  const head = new THREE.Group(); head.position.set(0, 1.0, 0); g.add(head); mesh(new THREE.SphereGeometry(.14, 22, 16), M(SK[k % 5], { roughness: .55 }), V(0, 0, 0), head);
  const hr = mesh(new THREE.SphereGeometry(.146, 22, 10, 0, TAU, 0, Math.PI * .5), M(HC[k % 6], { roughness: .7 }), V(0, .015, -.01), head); hr.rotation.x = -.35;
  [-1, 1].forEach(d => mesh(new THREE.SphereGeometry(.018, 8, 6), M('#1a1420'), V(d * .05, .01, .13), head, false)); const mo = mesh(new THREE.TorusGeometry(.035, .009, 8, 14, Math.PI), M('#6a2630'), V(0, -.045, .13), head, false); mo.rotation.z = Math.PI;
  const bt = canvasTex(240, 84), badge = new THREE.Mesh(new THREE.PlaneGeometry(.44, .155), new THREE.MeshBasicMaterial({ map: bt.tx, transparent: true, color: '#e6e6e6' })); badge.visible = false; scene.add(badge);
  return { k, g, arms, head, mo, bt, badge, st: '', base: V(x, 0, z) }; });
function drawBadge(p, st) { const g = p.bt.g; g.clearRect(0, 0, 240, 84); const C = { no: ['#e8384f', '#fff', '✗'], ok: ['#22b462', '#fff', '✓'], e50: ['#ffd23a', OUT, '+50 €'] }[st]; rrect(g, 4, 4, 232, 76, 34, C[0]); g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.roundRect(4, 4, 232, 76, 34); g.stroke(); T2(g, C[2], 120, 46, 48, C[1]); p.bt.tx.needsUpdate = true; p.st = st; }
// ball
const ballT = canvasTex(256, 128); { const g = ballT.g; g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#1a1a22'; for (let k = 0; k < 10; k++) { const x = hash(k) * 256, y = hash(k + 5) * 128; g.beginPath(); for (let a = 0; a < 5; a++) g.lineTo(x + Math.cos(a * TAU / 5) * 14, y + Math.sin(a * TAU / 5) * 14); g.fill(); } }
const ball = mesh(new THREE.SphereGeometry(.11, 24, 18), M('#ffffff', { map: ballT.tx, roughness: .5 }), V(0, .11, -2), scene);
const COINS = [...Array(10)].map(() => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .018, 32), EMAT); c.visible = false; scene.add(c); return c; });
const rain = rainMesh(camM);
const SHOT = { hook: [V(.45, 1.05, -.25), V(.05, .8, -2.8), 60], wide: [V(-.35, 1.45, 1.4), V(-.3, .85, -2.6), 60], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50] };
const ARC = (a, b, u, h) => a.clone().lerp(b, u).add(V(0, Math.sin(Math.PI * u) * h, 0));

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { con: wt(L[0], /conti/i), cha: wt(L[0], /chat/i), cal: wt(L[0], /calcetto/i), c500: wt(L[0], /cinquecento/i), die: wt(L[1], /dieci/i), acc: wt(L[1], /accordo/i), tra: wt(L[1], /tranne/i), que: wt(L[1], /questo/i),
    tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i), cha3: wt(L[3], /chat/i), ogn: wt(L[3], /ognuno/i), me: wt(L[3], /me\./i),
    isc: wt(L[4], /iscritti/i), c5: wt(L[4], /cinquecento/i), cam: wt(L[4], /campo/i), off: wt(L[4], /offro/i), rev: wt(L[5], /buddy/i), cod: wt(L[6], /codice/i) };
  const SHOTS = [[0, 0, 'hook'], [T.cha - .2, 1.3, 'wide'], [L[2].t0 - .15, .5, 'ui'], [L[3].t0 - .15, .6, 'wide']];
  function cam(t) { let p = SHOT.hook[0].clone(), q = SHOT.hook[1].clone(), f = SHOT.hook[2]; for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); } setCam(camM, [p, q, f], 1, t); }
  const meChest = V(-.75, 1.0, BZ + .3);
  const MSG = [['Luca', 'Giovedì alle 21?'], ['Marco', 'No, io alle 22'], ['Pietro', 'Chi porta il pallone?'], ['Ale', 'Io non posso 😅']];
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); setViews([{ cam: camM, ...FULL }]);
    // ball: kicked from the back, bounces towards the camera, then rests by the bench
    const bu = clamp(t / 1.6); ball.position.set(lerp(.1, .45, bu), .11 + Math.abs(Math.sin(bu * Math.PI * 3)) * .35 * (1 - bu), lerp(-4.2, -.7, eo(bu))); ball.rotation.x = -t * 9 * (1 - bu * .8);
    const agree = (i === 1 && t > T.tra - .1) || i >= 3; const cheer = (i === 4 && t > T.off - .1) || i === 5 ? 1 : i === 3 ? eo(A(t, T.me - .2, .3)) : 0;
    ME.pose(t, { cheer, jump: -.12 + cheer * Math.abs(Math.sin(t * 7)) * .05, happy: 1, shock: i === 0 && t > T.c500 - .1 ? 1 : 0, look: .55, turn: i === 1 ? .35 : 0 }); ME.pad.visible = cheer < .5;
    PL.forEach(p => { const k = p.k; let st = ''; if (i === 1 && t > T.acc - .3 && t < T.tra - .1) st = 'no'; if (agree && i === 1) st = 'ok'; if (i === 3 && t > T.ogn - .1 + k * .1) st = 'e50'; if (i === 4) st = 'e50';
      const up = (st === 'ok' || st === 'e50' || i === 0 || i === 5) ? 1 : 0, j = up * Math.abs(Math.sin(t * 7 + k)) * .06; p.g.position.y = j;
      p.arms.forEach((a, d) => { a.rotation.z = up ? (d ? 3.0 : -3.0) + Math.sin(t * 7 + k) * .1 : (d ? .15 : -.15); }); p.head.rotation.y = st === 'no' ? Math.sin(t * 9 + k) * .4 : 0; p.mo.rotation.z = st === 'no' ? 0 : Math.PI; p.mo.position.y = st === 'no' ? -.06 : -.045;
      p.badge.visible = !!st && i <= 4; if (p.badge.visible) { if (p.st !== st) drawBadge(p, st); p.badge.position.set(p.base.x, (p.k < 5 ? 1.33 : 1.42) + j, p.base.z); p.badge.quaternion.copy(camM.quaternion); } });
    COINS.forEach((c, k) => { const t0 = T.me - .1 + k * .09, u = clamp((t - t0) / .55); c.visible = i === 3 && t > t0 && u < 1; if (!c.visible) return; c.position.copy(ARC(V(PL[k].base.x, 1.15, PL[k].base.z), meChest, eo(u), .35)); c.quaternion.copy(camM.quaternion); c.rotateX(Math.PI / 2); c.rotateY(t * 5 + k); });
    const pa = i === 2 ? A(t, l.t0 - .1, .45) : 0; bigPh.visible = pa > 0; dim.material.opacity = .55 * clamp(pa); dim.visible = pa > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.tc, T.tt, T.t50, false); bScr.tx.needsUpdate = true; }
    bCoin.material = BMAT; bCoin.visible = false;
    if (i === 5) { const a = A(t, T.rev - .4, .45); bCoin.visible = a > 0; if (bCoin.visible) { const fw = V(0, 0, -1).applyQuaternion(camM.quaternion); bCoin.position.copy(camM.position).addScaledVector(fw, 1.6); bCoin.position.y += Math.sin(t * 2) * .02;
      bCoin.scale.setScalar(.8 * back(clamp(a), 1.8)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.rev - .4, 1.2)) + Math.sin(t * 1.5) * .25); } }
    if (i === 4 && t > T.c5 - .1) coinRain(rain, t, T.c5 - .4, A(t, T.c5, .3), W / H); else if (i === 5 && t > T.rev) coinRain(rain, t, T.rev - .1, A(t, T.rev, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) { chatHead(t, T.cha - .2); if (t > T.c500 - .2) tag('VALE 500 €', 540, 1640, A(t, T.c500 - .2, .3), GREEN, 84); }
    if (i === 1) { chatHead(t, -9); chatMsgs(t); if (t > T.tra - .1) tag('TUTTI D\'ACCORDO ✓'.replace(' ✓', ''), 540, 1660, A(t, T.tra - .1, .3), GREEN, 62); }
    if (i === 2) { neon('MI ISCRIVO', 540, 470, 64, GREEN, A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
    if (i === 3) { codeCard(560, 345, .5, 1, t); const n = [...Array(10)].filter((_, k) => t > T.me - .1 + k * .09 + .55).length; if (n) tag('A ME: +' + n * 50 + ' €', 540, 1660, A(t, T.me + .45, .3), GOLD, 70, OUT); }
    if (i === 4) { board(t); if (t > T.c5) confetti(t, T.c5, 40); if (t > T.cam - .2) stamp('CAMPO OFFERTO', 540, 1650, A(t, T.cam - .1, .25), GREEN); }
    if (i === 5) { if (t > T.rev - .1) { tag('BUDDY', 540, 1330, A(t, T.rev - .1, .3), OUT, 140, GOLD); confetti(t, T.rev, 50); } else if (t < T.rev - .4) neon('?', 540, 960, 220, '#ffffff', A(t, l.t0, .3)); }
    if (i === 6) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  function chatHead(t, t0) { const a = A(t, t0, .35); if (a <= 0) return; const k = back(clamp(a), 2); X.save(); X.translate(540, 420); X.scale(k, k); X.fillStyle = '#075e54'; X.strokeStyle = OUT; X.lineWidth = 6; X.beginPath(); X.roundRect(-430, -80, 860, 160, 36); X.fill(); X.stroke();
    X.fillStyle = '#ffffff'; X.beginPath(); X.arc(-350, 0, 50, 0, TAU); X.fill(); X.fillStyle = '#1a1a22'; for (let q = 0; q < 5; q++) { X.beginPath(); X.arc(-350 + Math.cos(q * TAU / 5 - 1.57) * 24, Math.sin(q * TAU / 5 - 1.57) * 24, 10, 0, TAU); X.fill(); }
    X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillStyle = '#fff'; X.font = "52px 'Lilita One'"; X.fillText('CALCETTO GIOVEDÌ', -275, -18); X.font = "34px 'Lilita One'"; X.fillStyle = 'rgba(255,255,255,.75)'; X.fillText('10 partecipanti', -275, 34); X.restore(); }
  function chatMsgs(t) { MSG.forEach(([n, m], k) => { const t0 = L[1].t0 + k * .45, a = A(t, t0, .3); if (a <= 0) return; const s = back(clamp(a), 2), right = k % 2; X.save(); X.translate(right ? 600 : 470, 600 + k * 110); X.scale(s, s);
    X.fillStyle = right ? '#dcf8c6' : '#ffffff'; X.strokeStyle = OUT; X.lineWidth = 5; X.beginPath(); X.roundRect(-330, -45, 660, 90, 26); X.fill(); X.stroke(); X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillStyle = ['#e8384f', '#2f6fd8', '#22b462', '#e8732a'][k]; X.font = "30px 'Lilita One'"; X.fillText(n, -300, -16); X.fillStyle = OUT; X.font = "36px 'Lilita One'"; X.fillText(m, -300, 18); X.restore(); }); }
  function board(t) { const a = A(t, L[4].t0 - .1, .35); if (a <= 0) return; const v = t < T.c5 ? 0 : 500 * eo(clamp((t - T.c5) / .7)), k = back(clamp(a), 2); X.save(); X.translate(540, 1420); X.scale(k, k); X.fillStyle = '#14161e'; X.strokeStyle = '#ffd23a'; X.lineWidth = 8; X.beginPath(); X.roundRect(-360, -120, 720, 240, 30); X.fill(); X.stroke();
    X.font = "36px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#9aa0b0'; X.fillText('10 ISCRITTI × 50 €', 0, -70); X.font = "700 120px 'JB Mono'"; X.fillStyle = '#ffd23a'; X.fillText(Math.round(v) + ' €', 0, 30); X.restore(); }
  function stamp(s, x, y, a, col) { if (a <= 0) return; const k = lerp(2.2, 1, eo(clamp(a))); X.save(); X.translate(x, y); X.rotate(-.1); X.scale(k, k); X.globalAlpha = clamp(a * 2); X.font = "84px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle';
    const w = X.measureText(s).width + 70; X.fillStyle = 'rgba(255,255,255,.85)'; X.beginPath(); X.roundRect(-w / 2, -70, w, 140, 20); X.fill(); X.strokeStyle = col; X.lineWidth = 12; X.stroke(); X.fillStyle = col; X.fillText(s, 0, 6); X.restore(); }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(.05, 'snap'); [.53, 1.07].forEach(x => at(x, 'boing')); at(T.cha - .2, 'pop'); at(T.c500 - .2, 'cash'); for (let k = 0; k < 4; k++) at(L[1].t0 + k * .45, 'ding'); at(T.acc - .3, 'snap'); at(T.tra - .1, 'pop'); at(T.tra, 'ding');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); for (let k = 0; k < 10; k += 2) { at(T.ogn - .1 + k * .1, 'pop'); at(T.me - .1 + k * .09 + .55, 'coin'); }
  at(T.c5, 'cash'); at(T.cam - .1, 'snap'); at(T.rev - .4, 'whoosh'); at(T.rev, 'cash'); at(T.rev + .05, 'ding'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); render(0); window.READY = true; });
});
