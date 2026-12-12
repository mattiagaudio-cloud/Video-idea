// "Ho chiesto un aumento. Il mio capo si è messo a ridere." — three.js office, my POV across the boss's desk: a rubber stamp slams NEGATO on the request,
// the boss laughs (HA HA); the Buddy coin flips onto the desk and he freezes; sign-up (+50 €); colleagues pop in (+50 € each); +500 €, the boss stops laughing; code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, drawWins, room, PZ, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, project, FULL, setViews, draw , eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
const EMAT = [GOLD_M, eFaceM, eFaceM], BMAT = [GOLD_M, FACE_B, FACE_B];
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';

room(0, { wall: '#56687c', stripe: 'rgba(255,255,255,.05)', rug: '#2f3b4c', sofa: '#3b2a22', sofa2: '#4a3428', led: '#4cc3ff', ledI: 1.6, lampC: '#ffcf8a', lampI: 5, key: '#fff1dd', keyI: 2.2, fill: '#9fc4ff', sky: '#dfe9ff' });
const BOSS = person(0, { skin: '#f0c4a0', top: '#2b3242', top2: '#1f2533', pants: '#1f2533', hair: '#a8a8a8' });
BOSS.pad.children.forEach(c => c.visible = false);
mesh(new THREE.BoxGeometry(.06, .3, .02), M('#d8333f'), V(0, .93, .2), BOSS.g).rotation.x = -.12;
const CO = [person(-.82, { skin: '#8d5b3e', top: '#3fb07a', top2: '#2f8f60', pants: '#2d3550', hair: '#16110e' }), person(.82, { skin: '#f5cfae', top: '#9b7cf0', top2: '#7c5fd4', pants: '#3a3a4a', hair: '#c2662d', long: true }),
  person(-1.25, { skin: '#e8b48c', top: '#4cc3ff', top2: '#2f9fd8', pants: '#34466e', hair: '#5a3a22' }), person(1.25, { skin: '#f2c29b', top: '#ffb534', top2: '#dc922a', pants: '#2d3550', hair: '#e0b040', long: true })];
CO[2].g.position.z = PZ + .55; CO[2].g.rotation.y = .35; CO[3].g.position.z = PZ + .55; CO[3].g.rotation.y = -.35;
const CHAIRS = [-1.25, 1.25].map(x => { const c = new THREE.Group(); c.position.set(x, 0, PZ + .55); scene.add(c); mesh(new THREE.CylinderGeometry(.3, .3, .1, 24), M('#2b2b36'), V(0, .48, 0), c); mesh(new THREE.CylinderGeometry(.04, .04, .45, 10), M('#888'), V(0, .23, 0), c); c.visible = false; return c; });
CO.forEach(c => { c.g.visible = false; c.pad.visible = false; });
// desk
const DZ = -1.5, deskM = M('#8a5a3a', { roughness: .5 });
mesh(new RoundedBoxGeometry(1.9, .06, .72, 3, .02), deskM, V(0, .82, DZ)); mesh(new THREE.BoxGeometry(1.84, .8, .04), M('#6e4530'), V(0, .41, DZ + .33));
const plateT = canvasTex(512, 128); function drawPlate() { const g = plateT.g; g.fillStyle = '#d9b35a'; g.fillRect(0, 0, 512, 128); g.strokeStyle = '#8a6a20'; g.lineWidth = 10; g.strokeRect(5, 5, 502, 118); g.font = "80px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#3a2a10'; g.fillText('IL CAPO', 256, 70); plateT.tx.needsUpdate = true; }
const plate = new THREE.Group(); plate.position.set(.55, .85, DZ + .2); plate.rotation.y = -.25; scene.add(plate); mesh(new THREE.BoxGeometry(.4, .1, .05), M('#2b2230'), V(0, .05, 0), plate); const plM = new THREE.MeshStandardMaterial({ map: plateT.tx, roughness: .4, metalness: .3 }); mesh(new THREE.PlaneGeometry(.38, .09), plM, V(0, .05, .026), plate, false);
mesh(new THREE.CylinderGeometry(.05, .045, .11, 20), M('#c9c9d0'), V(-.6, .905, DZ - .05)); mesh(new THREE.TorusGeometry(.03, .01, 8, 16), M('#c9c9d0'), V(-.55, .91, DZ - .05));
// the request (canvas paper) + rubber stamp
const papT = canvasTex(400, 520);
function drawPaper(t, tNo, tOk) { const g = papT.g; g.fillStyle = '#fffdf6'; g.fillRect(0, 0, 400, 520); g.font = "44px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = OUT; g.fillText('RICHIESTA', 200, 60); g.fillText('AUMENTO', 200, 110);
  g.fillStyle = '#cfc8d8'; for (let k = 0; k < 6; k++) g.fillRect(50, 170 + k * 40, 300 - (k % 3) * 50, 12); g.fillStyle = OUT; g.font = "30px 'Lilita One'"; g.textAlign = 'left'; g.fillText('Firma: ______', 50, 470);
  const st = (s, col, a, rot) => { if (a <= 0) return; g.save(); g.translate(200, 310); g.rotate(rot); const k = 1 + (1 - clamp(a)) * .4; g.scale(k, k); g.globalAlpha = clamp(a) * .9; g.strokeStyle = col; g.lineWidth = 12; g.strokeRect(-160, -60, 320, 120); g.font = "92px 'Lilita One'"; g.textAlign = 'center'; g.fillStyle = col; g.fillText(s, 0, 8); g.restore(); };
  st('NEGATO', '#d8333f', A(t, tNo, .08), -.18); st('OK!', '#22b462', A(t, tOk, .08), .15); papT.tx.needsUpdate = true; }
const paper = mesh(new THREE.PlaneGeometry(.34, .44), new THREE.MeshBasicMaterial({ map: papT.tx, color: '#d6d6d6' }), V(0, .853, DZ + .08), scene, false); paper.rotation.x = -Math.PI / 2; paper.rotation.z = .06;
const stamp = new THREE.Group(); scene.add(stamp); mesh(new RoundedBoxGeometry(.2, .05, .13, 2, .01), M('#c22a40'), V(0, .025, 0), stamp); mesh(new THREE.CylinderGeometry(.025, .03, .12, 12), M('#5a3a22'), V(0, .11, 0), stamp); mesh(new THREE.SphereGeometry(.05, 16, 12), M('#5a3a22'), V(0, .19, 0), stamp);
const rain = rainMesh(camM);
const SHOT = { paper: [V(0, 1.55, -.6), V(0, .86, -1.42), 46], pov: [V(0, 1.38, .25), V(0, 1.2, -2.3), 48], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50], group: [V(0, 1.5, 1.9), V(0, 1.05, -2.3), 58], boss: [V(0, 1.5, -.1), V(0, 1.05, -2.0), 50] };

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { aum: wt(L[0], /aumento/i), capo: wt(L[0], /capo/i), rid: wt(L[0], /ridere/i), sol: wt(L[1], /solo/i), b: wt(L[1], /come/i), rev: wt(L[5], /buddy/i), tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i),
    col: wt(L[3], /colleghi/i), c50: wt(L[3], /cinquanta/i), die: wt(L[4], /dieci/i), d500: wt(L[4], /cinquecento/i), ades: wt(L[4], /adesso/i), ride: wt(L[4], /ride/i), cod: wt(L[6], /codice/i) };
  T.no = T.aum + .25;
  const SHOTS = [[0, 0, 'paper'], [T.capo - .3, .55, 'pov'], [L[2].t0 - .15, .5, 'ui'], [L[3].t0 - .15, .6, 'group'], [T.ades - .25, .6, 'boss'], [L[5].t0 - .1, .6, 'group']];
  function cam(t) { let p = SHOT.paper[0].clone(), q = SHOT.paper[1].clone(), f = SHOT.paper[2]; for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); }
    const sh = Math.max(0, 1 - Math.abs(t - T.no) * 8) * .02; p.y += Math.sin(t * 90) * sh; setCam(camM, [p, q, f], 1, t); }
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); drawWins(t); setViews([{ cam: camM, ...FULL }]); drawPaper(t, T.no, T.ride);
    // stamp: hovers, slams NEGATO on "aumento", lifts away; slams OK on "ride"
    { const slam = (t0) => { const u = (t - t0 + .25) / .25; return u < 0 ? .3 : u < 1 ? .3 * (1 - eo(u)) : Math.min(.3, (t - t0) * 1.2); };
      const near = Math.abs(t - T.no) < Math.abs(t - T.ride) ? T.no : T.ride; stamp.visible = t < T.no + .5 || (t > T.ride - .6 && t < T.ride + .5); stamp.position.set(.02, .855 + slam(near), DZ + .08); stamp.rotation.y = near === T.no ? -.18 : .15; }
    // boss: neutral → laughing → frozen at Buddy → sad on "non ride più" → neutral
    const laugh = t > T.rid - .1 && t < T.b - .1, frozen = t >= T.b - .1 && i <= 2, sad = i === 4 && t > T.ades - .2;
    BOSS.pose(t, { cheer: 0, jump: laugh ? Math.abs(Math.sin(t * 14)) * .025 : 0, sad: sad ? 1 : 0, happy: laugh ? 1 : 0, shock: laugh || frozen ? 1 : 0, look: laugh ? .9 : .3 });
    if (laugh) { BOSS.head.rotation.x = -.25 + Math.sin(t * 14) * .08; BOSS.g.rotation.z = Math.sin(t * 7) * .03; } else BOSS.g.rotation.z = 0;
    BOSS.pad.visible = false;
    CO.forEach((c, j) => { const a = A(t, T.col - .15 + j * .18, .4); c.g.visible = i >= 3 && a > 0; if (j >= 2) CHAIRS[j - 2].visible = c.g.visible; if (!c.g.visible) return; c.g.scale.setScalar(back(clamp(a), 2.2));
      c.pose(t, { cheer: i >= 4 ? 1 : 0, jump: (i >= 4 ? 1 : 0) * Math.abs(Math.sin(t * 7 + j * 2)) * .05, sad: 0, happy: 1, shock: 0, look: .6 }); c.pad.visible = false; });
    // Buddy coin flips up from the desk
    { const a = A(t, T.b - .4, .45); bCoin.visible = i === 1 && a > 0; if (bCoin.visible) { bCoin.position.set(.42, lerp(.9, 1.22, eo(clamp(a))) + Math.sin(t * 2) * .02, DZ + .3); bCoin.scale.setScalar(.34 * back(clamp(a), 1.6)); bCoin.rotation.set(Math.PI / 2, 0, 0); bCoin.rotateZ(TAU * 2 * eo(A(t, T.b - .4, 1.1)) + Math.sin(t * 1.5) * .2); } }
    const pa = i === 2 ? A(t, l.t0 - .1, .45) : 0; bigPh.visible = pa > 0; dim.material.opacity = .55 * clamp(pa); dim.visible = pa > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2); scrSteps(bScr.g, t, T.tc, T.tt, T.t50, false); bScr.tx.needsUpdate = true; }
    if (i === 1 && t > T.b) coinRain(rain, t, T.b - .1, A(t, T.b, .3), W / H); else if (i === 4 && t > T.d500 - .1 && t < T.ades - .2) coinRain(rain, t, T.d500 - .4, A(t, T.d500, .3), W / H); else if (i === 5 && t > T.rev) coinRain(rain, t, T.rev - .1, A(t, T.rev, .3), W / H); else rain.visible = false;
    bCoin.material = i === 5 ? BMAT : EMAT;
    if (i === 5) { const a = A(t, T.rev - .4, .45); bCoin.visible = a > 0; if (bCoin.visible) { const fw = V(0, 0, -1).applyQuaternion(camM.quaternion); bCoin.position.copy(camM.position).addScaledVector(fw, 1.6); bCoin.position.y += Math.sin(t * 2) * .02;
      bCoin.scale.setScalar(.8 * back(clamp(a), 1.8)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.rev - .4, 1.2)) + Math.sin(t * 1.5) * .25); } }
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0 && t > T.no) { tag('AUMENTO: NEGATO', 540, 1600, A(t, T.no, .25), RED, 66); }
    if (laugh) { const [hx, hy] = project(V(0, 1.4, PZ), camM, FULL); for (let k = 0; k < 4; k++) { const t0 = T.rid - .1 + k * .3; if (t < t0) continue; const u = (t - t0) / 1.2; if (u > 1) continue; X.save(); X.globalAlpha = 1 - clamp((u - .6) / .4);
        X.translate(hx + (k % 2 ? 1 : -1) * (190 + k * 25), hy - 120 - u * 140 - k * 30); X.rotate((k % 2 ? .2 : -.2)); X.font = `${86 - k * 6}px 'Lilita One'`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 14; X.strokeStyle = OUT; X.strokeText('HA', 0, 0); X.fillStyle = '#ffd23a'; X.fillText('HA', 0, 0); X.restore(); } }
    if (i === 1 && t > T.b - .1) { tag('COME?', ...project(V(.42, 1.5, DZ + .3), camM, FULL), A(t, T.b - .1, .3), OUT, 66, GOLD); confetti(t, T.b, 40);  }
    if (i === 1 && t < T.b - .1) tag('AUMENTO: FAI DA TE', 540, 1600, A(t, T.sol - .1, .3), OUT, 60, GOLD);
    if (i === 2) { neon('PASSO 1', 540, 470, 64, '#ffffff', A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
    if (i === 3) { codeCard(560, 345, .5, 1, t); neon('PASSO 2', 540, 470, 64, '#ffffff', A(t, l.t0, .3));
      CO.forEach((c, j) => { if (!c.g.visible) return; const p = c.g.position; const [x, y] = project(V(p.x, 1.85, p.z), camM, FULL); tag('+50 €', x, y, A(t, T.c50 + j * .2, .3), GREEN, 46); }); }
    if (i === 4) { if (t < T.ades - .2) { for (let k = 0; k < 10; k++) { const a = A(t, T.die - .1 + k * .06, .3); if (a <= 0) continue; const x = 180 + (k % 5) * 180, y = 480 + Math.floor(k / 5) * 150, s = back(clamp(a), 2.2) * .8;
          X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = ['#3fb07a', '#9b7cf0', '#4cc3ff', '#ff6f91', '#ffb534'][k % 5]; X.strokeStyle = OUT; X.lineWidth = 6; X.beginPath(); X.arc(0, 40, 62, Math.PI, 0); X.fill(); X.stroke();
          X.fillStyle = ['#f2c29b', '#8d5b3e', '#f5cfae', '#e8b48c'][k % 4]; X.beginPath(); X.arc(0, -20, 48, 0, TAU); X.fill(); X.stroke(); X.fillStyle = OUT; [-1, 1].forEach(d => { X.beginPath(); X.arc(d * 16, -26, 6, 0, TAU); X.fill(); }); X.lineWidth = 5; X.beginPath(); X.arc(0, -14, 16, .3, Math.PI - .3); X.stroke(); X.restore(); }
        tag('+500 €', 540, 1560, A(t, T.d500, .3), GREEN, 110); if (t > T.d500) confetti(t, T.d500, 40); }
      else tag('AUMENTO: APPROVATO ✓', 540, 1600, A(t, T.ride - .05, .3), GREEN, 60); }
    if (i === 5) { if (t > T.rev - .1) { tag('BUDDY', 540, 1330, A(t, T.rev - .1, .3), OUT, 140, GOLD); confetti(t, T.rev, 50); } else if (t < T.rev - .4) neon('?', 540, 960, 220, '#ffffff', A(t, l.t0, .3)); }
    if (i === 6) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(T.no, 'snap'); at(T.no + .02, 'boing'); at(T.capo - .3, 'whoosh'); for (let k = 0; k < 4; k++) at(T.rid - .1 + k * .3, 'pop'); at(T.sol, 'pop'); at(T.b - .4, 'cash'); at(T.b, 'ding');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); for (let j = 0; j < 4; j++) { at(T.col - .15 + j * .18, 'pop'); at(T.c50 + j * .2, 'coin'); }
  for (let k = 0; k < 10; k += 2) at(T.die - .1 + k * .06, 'pop'); at(T.d500, 'cash'); at(T.ride, 'snap'); at(T.ride + .05, 'ding'); at(wt(L[6], /link/i), 'ding');
  at(T.rev - .4, 'whoosh'); at(T.rev, 'cash'); at(T.rev + .05, 'ding'); EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); drawPlate(); render(0); window.READY = true; });
});
