// "Il mio coinquilino ha pagato l'affitto con la rubrica del telefono." — three.js living room: my roommate grins at his phone, contact cards burst out
// and swirl around him; I turn: "Buddy" (coin pops out of his phone); sign-up (+50 €); the cards fan out over the sofa and flip to +50 € one by one;
// 550 €; the rent envelope on the wall gets stamped PAGATO; code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, drawWins, room, PZ, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, project, FULL, setViews, draw, rrect, T2 , eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
const EMAT = [GOLD_M, eFaceM, eFaceM], BMAT = [GOLD_M, FACE_B, FACE_B];
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';

room(0, { wall: '#d9a441', stripe: 'rgba(255,255,255,.08)', rug: '#2f6f8a', sofa: '#5b4fa8', sofa2: '#6d61bd', led: '#ff5d8f', ledI: 2, lampC: '#ffb860', lampI: 6, key: '#ffe9cc', keyI: 2.1, fill: '#ffb08a', sky: '#ffe2c8' });
const ME = person(-.45, { skin: '#f2c29b', top: '#3fb07a', top2: '#2f8f60', pants: '#2d3550', hair: '#2a1a12' });
const RM = person(.45, { skin: '#d9a07a', top: '#ff6f91', top2: '#d9567a', pants: '#34466e', hair: '#16110e' });
ME.pad.visible = false; ME.pad.children.forEach(c => c.visible = false); RM.pad.children.forEach(c => c.visible = false);
const rPh = new THREE.Group(); RM.pad.add(rPh); mesh(new RoundedBoxGeometry(.1, .014, .19, 3, .008), M('#1d1a26', { roughness: .3, metalness: .3 }), V(0, 0, 0), rPh);
mesh(new THREE.PlaneGeometry(.088, .175), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#7fb8ff', emissiveIntensity: .9 }), V(0, .0075, 0), rPh, false).rotation.x = -Math.PI / 2;
// rent envelope on the wall
const envT = canvasTex(512, 320);
function drawEnv(t, tp) { const g = envT.g; g.fillStyle = '#fff4dc'; g.fillRect(0, 0, 512, 320); g.strokeStyle = '#d8c39a'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(256, 150); g.lineTo(512, 0); g.stroke();
  g.font = "64px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = OUT; g.fillText('AFFITTO', 256, 200); g.font = "54px 'Lilita One'"; g.fillStyle = '#e8384f'; g.fillText('550 €', 256, 268);
  const a = A(t, tp, .08); if (a > 0) { g.save(); g.translate(256, 190); g.rotate(-.15); const k = 1 + (1 - clamp(a)) * .5; g.scale(k, k); g.globalAlpha = clamp(a) * .92; g.strokeStyle = GREEN; g.lineWidth = 14; g.strokeRect(-200, -62, 400, 124); g.font = "100px 'Lilita One'"; g.fillStyle = GREEN; g.fillText('PAGATO', 0, 8); g.restore(); } envT.tx.needsUpdate = true; }
const env = new THREE.Group(); env.position.set(-.35, 1.95, -2.93); env.rotation.z = .04; scene.add(env); mesh(new THREE.PlaneGeometry(.56, .35), new THREE.MeshBasicMaterial({ map: envT.tx, color: '#e2e2e2' }), V(0, 0, 0), env, false);
mesh(new THREE.SphereGeometry(.02, 10, 8), M('#e8384f'), V(0, .15, .01), env);
// contact cards
const NAMES = ['Marco', 'Giulia', 'Sara', 'Luca', 'Ale', 'Fede', 'Chiara', 'Paolo', 'Nico', 'Marta'], CC = ['#3fb07a', '#9b7cf0', '#4cc3ff', '#ff6f91', '#ffb534'];
const CARDS = NAMES.map((n, k) => { const ct = canvasTex(320, 120); const m = new THREE.Mesh(new THREE.PlaneGeometry(.34, .1275), new THREE.MeshBasicMaterial({ map: ct.tx, color: '#e6e6e6', transparent: true })); m.visible = false; scene.add(m); return { n, k, ct, m, st: -1 }; });
function drawCard(c, ok) { const g = c.ct.g; g.clearRect(0, 0, 320, 120); rrect(g, 4, 4, 312, 112, 28, ok ? '#e9fbef' : '#ffffff'); g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.roundRect(4, 4, 312, 112, 28); g.stroke();
  g.fillStyle = CC[c.k % 5]; g.beginPath(); g.arc(60, 60, 36, 0, TAU); g.fill(); T2(g, c.n[0], 60, 63, 40, '#fff'); T2(g, c.n, 112, 60, 40, OUT, 'left'); if (ok) { T2(g, '+50 €', 300, 62, 34, GREEN, 'right'); } c.ct.tx.needsUpdate = true; c.st = ok ? 1 : 0; }
const rain = rainMesh(camM);
const SHOT = { rm: [V(.3, 1.45, -.15), V(.4, 1.22, -2.3), 48], two: [V(0, 1.45, .5), V(0, 1.2, -2.3), 50], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50], fan: [V(0, 1.5, 1.5), V(0, 1.45, -2.3), 56], env: [V(-.35, 1.85, -1.55), V(-.35, 1.92, -2.93), 46] };

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { pag: wt(L[0], /pagato/i), aff: wt(L[0], /affitto/i), rub: wt(L[0], /rubrica/i), chi: wt(L[1], /chiesto/i), det: wt(L[1], /fatto/i), b: wt(L[1], /vedere/i), rev: wt(L[5], /buddy/i), tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i),
    man: wt(L[3], /mandato/i), rub2: wt(L[3], /rubrica/i), c50: wt(L[3], /cinquanta/i), die: wt(L[4], /dieci/i), c550: wt(L[4], /cinquecento/i), ap: wt(L[4], /affitto/i), pg: wt(L[4], /pagato/i), cod: wt(L[6], /codice/i) };
  const SHOTS = [[0, 0, 'rm'], [L[1].t0 - .2, .6, 'two'], [L[2].t0 - .15, .5, 'ui'], [L[3].t0 - .15, .6, 'fan'], [T.ap - .45, .5, 'env'], [L[5].t0 - .1, .6, 'two']];
  function cam(t) { let p = SHOT.rm[0].clone(), q = SHOT.rm[1].clone(), f = SHOT.rm[2]; if (t < L[1].t0) p.z += (1 - eo(clamp(t / 3))) * .25;
    for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); } setCam(camM, [p, q, f], 1, t); }
  const wp = V();
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); drawWins(t); setViews([{ cam: camM, ...FULL }]); drawEnv(t, T.pg);
    // roommate: smug, cheering later; me: shocked, then happy
    const rmCheer = i >= 4 ? 1 : 0; RM.pose(t, { cheer: rmCheer, jump: rmCheer * Math.abs(Math.sin(t * 7 + 1)) * .05, sad: 0, happy: 1, shock: 0, look: i === 1 && t > T.det - .2 ? .8 : .25, turn: i === 1 && t > T.chi && t < T.det ? -.5 : 0 }); RM.pad.visible = rmCheer < .5;
    const meCheer = i >= 4 ? 1 : i === 1 ? eo(A(t, T.b + .1, .35)) * (1 - A(t, l.t1 + .1, .3)) : 0;
    ME.pose(t, { cheer: meCheer, jump: meCheer * Math.abs(Math.sin(t * 7)) * .05, sad: 0, happy: t > T.b ? 1 : 0, shock: t > T.rub && t < T.b ? 1 : 0, look: .5, turn: i <= 1 && t > T.aff ? .55 : 0 }); ME.pad.visible = false;
    // contact cards: swirl around him (lines 0–1) → into the phone at Buddy → fan out (line 3) and flip to +50 € → gone (line 4)
    rPh.getWorldPosition(wp);
    CARDS.forEach(c => { const k = c.k, m = c.m; let p = null, s = 0;
      const t0 = T.rub - .1 + k * .08, tin = T.b - .35;
      if (t > t0 && t < tin + .4 && i <= 1) { const ang = t * 1.6 + k / 10 * TAU, r = .42 + (k % 3) * .06, u = eo(clamp((t - t0) / .4)); const orb = V(.45 + Math.cos(ang) * r, 1.3 + Math.sin(t * 2 + k) * .1 + (k % 2) * .18, -1.95 + Math.sin(ang) * r * .6);
        p = wp.clone().lerp(orb, u); const ui = clamp((t - tin) / .4); if (ui > 0) p.lerp(wp, eo(ui)); s = back(clamp((t - t0) / .35), 2) * (1 - ui); }
      const f0 = T.man - .1 + k * .07; if (i === 3 && t > f0) { const a = Math.PI * (.92 - k / 9 * .84), u = eo(clamp((t - f0) / .5)); const slot = V(Math.cos(a) * .82, 1.18 + Math.sin(a) * .55 + (k % 2) * .07, -1.35);
        p = wp.clone().lerp(slot, u); p.y += Math.sin(Math.PI * u) * .15; s = back(clamp((t - f0) / .4), 2); }
      if (i === 4 && t < T.die + .4) { const a = Math.PI * (.92 - k / 9 * .84); p = V(Math.cos(a) * .82, 1.18 + Math.sin(a) * .55 + (k % 2) * .07, -1.35); s = 1 - clamp((t - T.die) / .4); }
      const ok = (i === 3 && t > T.c50 + k * .1) || i === 4; if (c.st !== (ok ? 1 : 0)) drawCard(c, ok);
      m.visible = !!p && s > .01; if (m.visible) { m.position.copy(p); m.quaternion.copy(camM.quaternion); m.scale.setScalar(s * (i >= 3 ? 1.3 : 1) * (ok && i === 3 ? 1 + Math.max(0, .25 - Math.abs(t - T.c50 - k * .1)) * 1.6 : 1)); } });
    // Buddy coin pops out of his phone
    { const a = A(t, T.b - .3, .5); bCoin.visible = i === 1 && a > 0; if (bCoin.visible) { const tgt = V(0, 1.68 + Math.sin(t * 2) * .02, -1.7); bCoin.position.copy(wp.clone().lerp(tgt, eo(clamp(a)))); bCoin.scale.setScalar(lerp(.08, .38, back(clamp(a), 1.8)));
      bCoin.rotation.set(Math.PI / 2, 0, 0); bCoin.rotateZ(TAU * 2 * eo(A(t, T.b - .3, 1.2)) + Math.sin(t * 1.5) * .25); } }
    const pa = i === 2 ? A(t, l.t0 - .1, .45) : 0; bigPh.visible = pa > 0; dim.material.opacity = .55 * clamp(pa); dim.visible = pa > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.tc, T.tt, T.t50, false); bScr.tx.needsUpdate = true; }
    if (i === 1 && t > T.b) coinRain(rain, t, T.b - .1, A(t, T.b, .3), W / H); else if (i === 4 && t > T.c550 - .1 && t < T.ap - .3) coinRain(rain, t, T.c550 - .4, A(t, T.c550, .3), W / H); else if (i === 5 && t > T.rev) coinRain(rain, t, T.rev - .1, A(t, T.rev, .3), W / H); else rain.visible = false;
    bCoin.material = i === 5 ? BMAT : EMAT;
    if (i === 5) { const a = A(t, T.rev - .4, .45); bCoin.visible = a > 0; if (bCoin.visible) { const fw = V(0, 0, -1).applyQuaternion(camM.quaternion); bCoin.position.copy(camM.position).addScaledVector(fw, 1.6); bCoin.position.y += Math.sin(t * 2) * .02;
      bCoin.scale.setScalar(.8 * back(clamp(a), 1.8)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.rev - .4, 1.2)) + Math.sin(t * 1.5) * .25); } }
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) { tag('AFFITTO: PAGATO ✓', 540, 1600, A(t, T.pag, .3), GREEN, 60); if (t > T.rub) tag('???', 540, 1730, A(t, T.rub + .2, .3), OUT, 60, GOLD); }
    if (i === 1 && t > T.b - .1) { tag('COME?', ...project(V(0, 1.98, -1.7), camM, FULL), A(t, T.b - .1, .3), OUT, 66, GOLD); confetti(t, T.b, 40);  }
    if (i === 2) { neon('PASSO 1', 540, 470, 64, '#ffffff', A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
    if (i === 3) { codeCard(560, 345, .5, 1, t); neon('PASSO 2', 540, 470, 64, '#ffffff', A(t, l.t0, .3)); const n = CARDS.filter(c => t > T.c50 + c.k * .1).length; if (n) tag('+' + n * 50 + ' €', 540, 1640, A(t, T.c50, .3), GREEN, 90); }
    if (i === 4) { const s = back(A(t, T.die - .1, .35), 1.8) * (1 - A(t, T.ap - .45, .3)); if (s > 0) { X.save(); X.translate(540, 760); X.scale(s, s); X.fillStyle = '#fffaf0'; X.strokeStyle = OUT; X.lineWidth = 7; X.beginPath(); X.roundRect(-330, -150, 660, 300, 26); X.fill(); X.stroke();
        X.font = "44px 'Lilita One'"; X.textBaseline = 'middle'; X.textAlign = 'left'; X.fillStyle = OUT; X.fillText('Bonus iscrizione', -290, -90); X.fillText('10 iscritti × 50 €', -290, -20); X.textAlign = 'right'; X.fillStyle = GREEN; X.fillText('+50 €', 290, -90); X.fillText('+500 €', 290, -20);
        X.fillStyle = OUT; X.fillRect(-290, 25, 580, 6); X.textAlign = 'left'; X.font = "52px 'Lilita One'"; X.fillText('Totale', -290, 85); X.textAlign = 'right'; X.fillStyle = GREEN; X.font = "80px 'Lilita One'"; X.fillText('550 €', 290, 85); X.restore(); }
      if (t > T.c550) confetti(t, T.c550, 40); if (t > T.pg) { tag('AFFITTO PAGATO ✓', 540, 1560, A(t, T.pg + .1, .3), GREEN, 66); confetti(t, T.pg, 30); } }
    if (i === 5) { if (t > T.rev - .1) { tag('BUDDY', 540, 1330, A(t, T.rev - .1, .3), OUT, 140, GOLD); confetti(t, T.rev, 50); } else if (t < T.rev - .4) neon('?', 540, 960, 220, '#ffffff', A(t, l.t0, .3)); }
    if (i === 6) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(T.pag, 'ding'); for (let k = 0; k < 10; k += 2) at(T.rub - .1 + k * .08, 'pop'); at(T.chi, 'pop'); at(T.b - .35, 'whoosh'); at(T.b - .3, 'cash'); at(T.b, 'ding');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); at(T.man - .1, 'whoosh'); for (let k = 0; k < 10; k++) at(T.c50 + k * .1, 'coin');
  at(T.die - .1, 'pop'); at(T.c550, 'cash'); at(T.ap - .45, 'whoosh'); at(T.pg, 'snap'); at(T.pg + .05, 'ding'); at(wt(L[6], /link/i), 'ding');
  at(T.rev - .4, 'whoosh'); at(T.rev, 'cash'); at(T.rev + .05, 'ding'); EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); CARDS.forEach(c => drawCard(c, false)); render(0); window.READY = true; });
});
