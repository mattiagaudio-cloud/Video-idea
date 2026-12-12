// "Le PS5 sono così introvabili che in America Sony manda notifiche per ricomprarsi quelle usate." — three.js: a claw on a cable comes down from the ceiling
// with a sign (RICOMPRIAMO PS5 USATE · fino a 400 $ · USA) and grabs my console; I pull it back, the claw leaves empty ("NON IN VENDITA"); generic sign-up on the phone;
// two friends pop onto the sofa, coins fly (+50 each); a "PS5" bar fills to 550 € → RIPAGATA; only then "Il conto? Si chiama Buddy."; the claw tries again, I say no; code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, drawWins, room, PZ, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { clamp, lerp, eo, back, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const EMAT = [GOLD_M, eFaceM, eFaceM], BMAT = [GOLD_M, FACE_B, FACE_B];

room(0, { wall: '#3a3f8f', stripe: 'rgba(255,255,255,.05)', rug: '#4cc3ff', sofa: '#2b2b3a', sofa2: '#3a3a4e', led: '#4c7dff', ledI: 2.4, lampC: '#ffb860', lampI: 5, key: '#e8ecff', keyI: 2.1, fill: '#8aa0ff', sky: '#dde4ff' });
const ME = person(-.35, { skin: '#f2c29b', top: '#e8384f', top2: '#b82a3d', pants: '#2d3550', hair: '#2a1a12' });
const FR = [person(-1.0, { skin: '#8d5b3e', top: '#22b462', top2: '#178a4a', pants: '#3a3550', hair: '#16110e' }), person(.45, { skin: '#f5cfae', top: '#ffd23a', top2: '#d9ad22', pants: '#2d3550', hair: '#c2662d', long: true })];
FR.forEach(f => { f.g.visible = false; f.pad.visible = false; });
// console on a small stand (generic white tower, no logos)
const CX = .78, CZ = -1.55, con = new THREE.Group(); scene.add(con); con.position.set(CX, .34, CZ); con.rotation.y = -.5;
mesh(new RoundedBoxGeometry(.5, .34, .4, 3, .03), M('#f4e7d4'), V(0, -.17, 0), scene).position.set(CX, .17, CZ);
const white = M('#f6f6f8', { roughness: .35 }), black = M('#15151c', { roughness: .3, metalness: .3 });
mesh(new RoundedBoxGeometry(.1, .4, .3, 3, .02), black, V(0, .2, 0), con);
[-1, 1].forEach(d => { const s = mesh(new RoundedBoxGeometry(.035, .46, .32, 3, .015), white, V(d * .066, .23, 0), con); s.rotation.z = d * .06; });
const led = mesh(new THREE.BoxGeometry(.012, .38, .01), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#4c9dff', emissiveIntensity: 3 }), V(0, .21, .152), con, false);
// claw
const claw = new THREE.Group(); scene.add(claw); const steel = M('#b9c0cc', { roughness: .25, metalness: .8 }), dark = M('#3a3f4c', { roughness: .4, metalness: .6 });
const cable = mesh(new THREE.CylinderGeometry(.012, .012, 1, 8), steel, V(0, 0, 0), claw); mesh(new THREE.CylinderGeometry(.11, .14, .14, 20), dark, V(0, 0, 0), claw);
mesh(new THREE.SphereGeometry(.05, 12, 10), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ff3a3a', emissiveIntensity: 2.5 }), V(0, -.02, .12), claw, false);
const PR = [0, 1, 2].map(k => { const p = new THREE.Group(); claw.add(p); p.rotation.y = k * TAU / 3; const h = new THREE.Group(); h.position.set(0, -.06, .1); p.add(h);
  mesh(new THREE.BoxGeometry(.035, .2, .035), steel, V(0, -.1, 0), h); const tip = mesh(new THREE.BoxGeometry(.035, .1, .035), steel, V(0, -.22, -.04), h); tip.rotation.x = .7; return h; });
const signT = canvasTex(512, 300), sign = new THREE.Mesh(new THREE.PlaneGeometry(.62, .363), new THREE.MeshBasicMaterial({ map: signT.tx, color: '#e8e8e8', transparent: true, side: THREE.DoubleSide })); claw.add(sign); sign.position.set(0, .42, 0);
function drawSign() { const g = signT.g; g.clearRect(0, 0, 512, 300); rrect(g, 6, 6, 500, 288, 30, '#ffffff'); g.strokeStyle = OUT; g.lineWidth = 10; g.beginPath(); g.roundRect(6, 6, 500, 288, 30); g.stroke();
  T2(g, 'RICOMPRIAMO', 256, 62, 58, OUT); T2(g, 'PS5 USATE', 256, 130, 66, '#e8384f'); rrect(g, 70, 180, 372, 72, 20, '#22b462'); T2(g, 'fino a 400 $', 256, 218, 50, '#fff'); T2(g, 'USA', 256, 272, 28, '#6a6a80'); signT.tx.needsUpdate = true; }
function setClaw(y, open, t) { const top = 3.4; claw.position.set(CX, y, CZ); cable.scale.y = top - y; cable.position.y = (top - y) / 2; claw.rotation.y = Math.sin(t * 1.3) * .15; PR.forEach(h => h.rotation.x = lerp(-.05, .55, open)); }
// phone + coins
const ph = new THREE.Group(); ME.pad.add(ph); ph.visible = false; mesh(new RoundedBoxGeometry(.1, .014, .19, 3, .008), M('#1d1a26', { roughness: .3, metalness: .3 }), V(0, 0, 0), ph);
const COINS = [...Array(6)].map(() => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .018, 32), EMAT); c.visible = false; scene.add(c); return c; });
const rain = rainMesh(camM);
const SHOT = { hook: [V(.12, 1.4, 1.0), V(.25, 1.05, -2.0), 58], wide: [V(-.22, 1.5, 1.8), V(-.18, 1.1, -2.2), 58], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50], con: [V(.05, 1.35, 1.2), V(.35, 1.0, -2.0), 56] };
const ARC = (a, b, u, h) => a.clone().lerp(b, u).add(V(0, Math.sin(Math.PI * u) * h, 0));

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { not: wt(L[0], /notifiche/i), ric: wt(L[0], /ricomprarsi/i), use: wt(L[0], /usate/i), q4: wt(L[1], /quattrocento/i), ven: wt(L[1], /vendo/i), rip: wt(L[1], /ripagare/i), b: wt(L[1], /come/i),
    tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i), cod3: wt(L[3], /codice/i), lui: wt(L[3], /lui/i), me: wt(L[3], /me\./i),
    die: wt(L[4], /dieci/i), c500: wt(L[4], /cinquecento/i), miei: wt(L[4], /cinquanta/i), ps5: wt(L[4], /ps5/i), prat: wt(L[4], /praticamente/i),
    rev: wt(L[5], /buddy/i), sc: wt(L[6], /sony/i), res: wt(L[6], /resta/i), cod: wt(L[6], /codice/i) };
  const SHOTS = [[0, 0, 'hook'], [T.q4 - .2, .9, 'con'], [L[2].t0 - .15, .5, 'ui'], [L[3].t0 - .15, .6, 'wide'], [L[6].t0 - .15, .6, 'con']];
  function cam(t) { let p = SHOT.hook[0].clone(), q = SHOT.hook[1].clone(), f = SHOT.hook[2]; for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); } setCam(camM, [p, q, f], 1, t); }
  // claw track: [y, open]
  const GRAB = .78, UP = 3.3;
  function clawState(t) {
    if (t < L[2].t0 - .2) { if (t < T.ric) return [lerp(1.75, GRAB + .1, eo(clamp(t / T.ric))), 1, 0]; if (t < T.ven) { const lift = eo(clamp((t - T.ric - .3) / 1.2)) * .35; return [GRAB + lift, 1 - clamp((t - T.ric) / .25), lift]; }
      const u = clamp((t - T.ven) / .9); return [lerp(GRAB + .35, UP, eo(u)), 1, Math.max(0, .35 - (t - T.ven) * 1.4)]; }
    if (t > L[6].t0 - .1 && t < T.cod) { const a = clamp((t - L[6].t0 + .1) / .6), r = clamp((t - T.res - .2) / .7); return [lerp(UP, GRAB + .25, eo(a) - eo(r)), 1, 0]; }
    return [UP + 1, 1, 0]; }
  const wp = V(), meChest = V(-.35, 1.15, -2.0);
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); drawWins(t); setViews([{ cam: camM, ...FULL }]);
    const [cy, op, lift] = clawState(t); setClaw(cy, op, t); claw.visible = cy < UP + .5; con.position.y = .34 + lift; con.rotation.z = lift > 0 ? Math.sin(t * 9) * .04 : 0;
    led.material.emissiveIntensity = 2.2 + Math.sin(t * 3) * .8;
    const cheer = (i === 4 && t > T.prat - .1) || i === 5 ? 1 : i === 3 ? eo(A(t, T.me - .2, .3)) : 0;
    const shock = i === 0 && t > T.not - .2 ? 1 : i === 1 && t < T.ven ? 1 : 0;
    ME.pose(t, { cheer, jump: cheer * Math.abs(Math.sin(t * 7)) * .05, sad: 0, happy: !shock && (i >= 1) ? 1 : 0, shock, look: i <= 1 || i === 6 ? .9 : .55, turn: i <= 1 || i === 6 ? -.55 : 0 });
    ME.pad.visible = cheer < .5; ph.visible = false;
    FR.forEach((f, k) => { const a = A(t, T.cod3 + .2 + k * .25, .4); f.g.visible = i >= 3 && i <= 5 && a > 0; if (!f.g.visible) return; f.g.scale.setScalar(back(clamp(a), 2.2)); f.pad.visible = false;
      const ch = i >= 4 ? 1 : eo(A(t, T.lui - .1, .3)); f.pose(t, { cheer: ch, jump: ch * Math.abs(Math.sin(t * 7 + k)) * .05, happy: 1, look: .5, turn: k ? -.3 : .3 }); f.pad.visible = false; });
    // coins: friend k → friend (lui), friend k → me (me)
    COINS.forEach((c, j) => { const k = j % 2, toMe = j >= 2 && j < 4, t0 = (toMe ? T.me - .15 : T.lui - .2) + k * .15, u = clamp((t - t0) / .55); c.visible = i === 3 && j < 4 && t > t0 && u < 1; if (!c.visible) return;
      const fp = V(FR[k].g.position.x, 1.2, -2.0), from = toMe ? fp : fp.clone().add(V(0, .9, .3)); c.position.copy(ARC(from, toMe ? meChest : fp, eo(u), .3)); c.quaternion.copy(camM.quaternion); c.rotateX(Math.PI / 2); c.rotateY(t * 5 + j); });
    const pa = i === 2 ? A(t, l.t0 - .1, .45) : 0; bigPh.visible = pa > 0; dim.material.opacity = .55 * clamp(pa); dim.visible = pa > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.tc, T.tt, T.t50, false); bScr.tx.needsUpdate = true; }
    bCoin.material = BMAT; bCoin.visible = false;
    if (i === 5) { const a = A(t, T.rev - .4, .45); bCoin.visible = a > 0; if (bCoin.visible) { const fw = V(0, 0, -1).applyQuaternion(camM.quaternion); bCoin.position.copy(camM.position).addScaledVector(fw, 1.6); bCoin.position.y += Math.sin(t * 2) * .02;
      bCoin.scale.setScalar(.8 * back(clamp(a), 1.8)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.rev - .4, 1.2)) + Math.sin(t * 1.5) * .25); } }
    if (i === 4 && t > T.prat - .1) coinRain(rain, t, T.prat - .4, A(t, T.prat, .3), W / H); else if (i === 5 && t > T.rev) coinRain(rain, t, T.rev - .1, A(t, T.rev, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) { tag('PS5: SOLD OUT', 540, 1640, A(t, .1, .3), RED, 66); if (t > T.not - .1) notif(t, T.not - .1); }
    if (i === 1) { if (t < T.ven - .1) { notif(t, -9); tag('FINO A 400 $ · USA', 540, 1640, A(t, T.q4 - .1, .3), GREEN, 60); }
      else if (t < T.b - .1) stamp('NON IN VENDITA', 540, 1560, A(t, T.ven, .25), RED); else neon('COME?', 540, 1560, 130, '#ffffff', A(t, T.b - .1, .3)); }
    if (i === 2) { neon('MI ISCRIVO', 540, 470, 64, GREEN, A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
    if (i === 3) { codeCard(560, 345, .5, 1, t); if (t > T.lui - .1) tag('+50 € A LORO', 540, 1560, A(t, T.lui + .3, .3), GREEN, 60); if (t > T.me - .1) tag('+50 € A ME', 540, 1680, A(t, T.me + .3, .3), GOLD, 66, OUT); }
    if (i === 4) bar(t);
    if (i === 5) { if (t > T.rev - .1) { tag('BUDDY', 540, 1330, A(t, T.rev - .1, .3), OUT, 140, GOLD); confetti(t, T.rev, 50); } else if (t < T.rev - .4) neon('?', 540, 960, 220, '#ffffff', A(t, l.t0, .3)); }
    if (i === 6) { if (t < T.cod - .1) { tag('SCUSA SONY', 540, 1560, A(t, T.sc - .1, .3), OUT, 66); if (t > T.res - .1) stamp('LA MIA RESTA QUI', 540, 1700, A(t, T.res, .25), GREEN); } else { confetti(t, T.cod, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); } }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  function notif(t, t0) { const a = A(t, t0, .4); if (a <= 0) return; const k = back(clamp(a), 2), y = lerp(260, 430, eo(clamp(a))); X.save(); X.translate(540, y); X.scale(k, k);
    X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.roundRect(-424, -86, 860, 184, 40); X.fill(); X.fillStyle = 'rgba(255,255,255,.96)'; X.strokeStyle = OUT; X.lineWidth = 6; X.beginPath(); X.roundRect(-430, -96, 860, 184, 40); X.fill(); X.stroke();
    X.fillStyle = '#2b5bd7'; X.beginPath(); X.roundRect(-400, -66, 110, 110, 26); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.roundRect(-385, -30, 80, 40, 20); X.arc(-370, 6, 17, 0, TAU); X.arc(-320, 6, 17, 0, TAU); X.fill(); X.fillStyle = '#2b5bd7'; X.fillRect(-372, -16, 16, 5); X.fillRect(-366, -22, 5, 16); X.beginPath(); X.arc(-326, -12, 5, 0, TAU); X.fill();
    X.textAlign = 'left'; X.fillStyle = '#6a6a80'; X.font = "34px 'Lilita One'"; X.fillText('NOTIFICA · ora', -262, -48); X.fillStyle = OUT; X.font = "46px 'Lilita One'"; X.fillText('Vendi la tua PS5 usata', -262, 4); X.fillStyle = '#22b462'; X.fillText('fino a 400 $', -262, 54); X.restore(); }
  function stamp(s, x, y, a, col) { if (a <= 0) return; const k = lerp(2.2, 1, eo(clamp(a))); X.save(); X.translate(x, y); X.rotate(-.1); X.scale(k, k); X.globalAlpha = clamp(a * 2); X.font = "84px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle';
    const w = X.measureText(s).width + 70; X.strokeStyle = col; X.lineWidth = 12; X.beginPath(); X.roundRect(-w / 2, -70, w, 140, 20); X.stroke(); X.fillStyle = col; X.fillText(s, 0, 6); X.restore(); }
  function bar(t) { const a = A(t, L[4].t0 - .1, .35); if (a <= 0) return; const v = t < T.c500 ? 0 : t < T.miei ? 500 * eo(clamp((t - T.c500) / .7)) : 500 + 50 * eo(clamp((t - T.miei) / .5));
    const k = back(clamp(a), 2); X.save(); X.translate(540, 1560); X.scale(k, k); X.fillStyle = '#ffffff'; X.strokeStyle = OUT; X.lineWidth = 8; X.beginPath(); X.roundRect(-430, -110, 860, 230, 40); X.fill(); X.stroke();
    X.font = "52px 'Lilita One'"; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillStyle = OUT; X.fillText('PS5', -390, -52); X.textAlign = 'right'; X.fillStyle = '#22b462'; X.fillText(Math.round(v) + ' €', 390, -52);
    X.fillStyle = '#e6e6ee'; X.beginPath(); X.roundRect(-390, 6, 780, 70, 35); X.fill(); X.fillStyle = '#22b462'; X.beginPath(); X.roundRect(-390, 6, Math.max(70, 780 * Math.min(1, v / 550)), 70, 35); X.fill(); X.lineWidth = 6; X.beginPath(); X.roundRect(-390, 6, 780, 70, 35); X.stroke(); X.restore();
    if (t > T.prat - .1) { stamp('RIPAGATA', 540, 1330, A(t, T.prat, .25), GREEN); confetti(t, T.prat, 40); } }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(.1, 'boing'); at(T.not - .1, 'ding'); at(T.ric, 'snap'); at(T.q4 - .1, 'cash'); at(T.ven, 'snap'); at(T.ven + .1, 'whoosh'); at(T.b - .1, 'pop');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); at(T.cod3 + .2, 'pop'); at(T.cod3 + .45, 'pop'); for (let j = 0; j < 2; j++) { at(T.lui - .2 + j * .15 + .55, 'coin'); at(T.me - .15 + j * .15 + .55, 'coin'); }
  at(T.c500, 'cash'); at(T.miei, 'coin'); at(T.prat, 'ding'); at(T.rev - .4, 'whoosh'); at(T.rev, 'cash'); at(T.rev + .05, 'ding'); at(L[6].t0, 'whoosh'); at(T.res, 'snap'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); drawSign(); render(0); window.READY = true; });
});
