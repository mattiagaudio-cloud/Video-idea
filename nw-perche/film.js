// "Perché una banca dovrebbe darti cinquanta euro solo perché ti registri?" — three.js: I read a news article on my phone (big phone: "Banca online ti dà 50 €
// se ti registri"); the phone drops away → my puzzled face + PERCHÉ?; a billboard (PUBBLICITÀ) appears with a cost bar (ads €€€€ vs a friend 50+50);
// a friend pops onto the sofa, a 100 € stack splits into two 50 € coins; generic sign-up; avatars multiply (fino a 100 amici); coins pour from the billboard
// into my pocket ("budget pubblicitario → in tasca tua"); only then "La banca? Si chiama Buddy."; code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, drawWins, room, person, drawCoin, bCoin, rainMesh, coinRain, bigPh, bScr, dim, scrSteps, setCam, FULL, setViews, draw, rrect, T2, eFaceM, faceM as FACE_B, goldM as GOLD_M } from './k3d.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';
const EMAT = [GOLD_M, eFaceM, eFaceM], BMAT = [GOLD_M, FACE_B, FACE_B];

room(0, { wall: '#2c3e5a', stripe: 'rgba(255,255,255,.05)', rug: '#e8b04a', sofa: '#7a8a9a', sofa2: '#8d9cab', led: '#7dc8ff', ledI: 1.6, lampC: '#ffb860', lampI: 6, key: '#fff0dc', keyI: 2.1, fill: '#ffc8a0', sky: '#e8eeff' });
const MX = .2, ME = person(MX, { skin: '#f2c29b', top: '#e8732a', top2: '#c25a1a', pants: '#2d3550', hair: '#2a1a12' }); ME.pad.children.forEach(c => c.visible = false);
const ph = new THREE.Group(); ME.pad.add(ph); mesh(new RoundedBoxGeometry(.1, .014, .19, 3, .008), M('#1d1a26', { roughness: .3, metalness: .3 }), V(0, 0, 0), ph);
mesh(new THREE.PlaneGeometry(.088, .175), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#cfe0ff', emissiveIntensity: 1 }), V(0, .0075, 0), ph, false).rotation.x = -Math.PI / 2;
const glow = new THREE.PointLight('#bcd4ff', 0, 1.2, 2); scene.add(glow);
const FR = person(.88, { skin: '#8d5b3e', top: '#22b462', top2: '#178a4a', pants: '#3a3550', hair: '#16110e' }); FR.g.visible = false; FR.pad.visible = false;
// billboard
const bb = new THREE.Group(); scene.add(bb); bb.position.set(-1.12, 0, -1.75); bb.rotation.y = .45; const post = M('#3a3f4c', { metalness: .6, roughness: .4 });
[-1, 1].forEach(d => mesh(new THREE.CylinderGeometry(.025, .025, 1.15, 10), post, V(d * .3, .575, -.02), bb));
mesh(new RoundedBoxGeometry(.86, .6, .05, 3, .02), M('#f4f4f6'), V(0, 1.38, -.04), bb); const bbT = canvasTex(512, 352); mesh(new THREE.PlaneGeometry(.8, .55), new THREE.MeshBasicMaterial({ map: bbT.tx, color: '#e8e8e8' }), V(0, 1.38, -.01), bb, false);
const bbL = new THREE.SpotLight('#fff3d6', 0, 3, .5, .5, 1); bbL.position.set(-1.0, 2.4, -.9); bbL.target = bb; scene.add(bbL);
function drawBB() { const g = bbT.g; const gr = g.createLinearGradient(0, 0, 512, 352); gr.addColorStop(0, '#2b5bd7'); gr.addColorStop(1, '#7a5cff'); g.fillStyle = gr; g.fillRect(0, 0, 512, 352);
  T2(g, 'PUBBLICITÀ', 256, 70, 64, '#fff'); g.save(); g.translate(150, 210); g.fillStyle = '#ffd23a'; g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.moveTo(-60, -30); g.lineTo(20, -70); g.lineTo(20, 70); g.lineTo(-60, 30); g.closePath(); g.fill(); g.stroke(); g.fillRect(-90, -30, 32, 60); g.strokeRect(-90, -30, 32, 60); g.restore();
  T2(g, '€€€€', 350, 210, 90, '#ffd23a'); T2(g, 'spot · cartelloni · social', 256, 315, 30, 'rgba(255,255,255,.8)'); bbT.tx.needsUpdate = true; }
// little avatars for "fino a 100 amici"
const SK = ['#f2c29b', '#8d5b3e', '#f5cfae', '#e8b48c', '#c68a62'], HC = ['#16110e', '#c2662d', '#5a3a22', '#e0b040', '#2a1a12', '#7a3a8a'];
const AV = [...Array(14)].map((_, k) => { const g = new THREE.Group(); scene.add(g); g.visible = false; mesh(new THREE.SphereGeometry(.09, 20, 14), M(SK[k % 5], { roughness: .55 }), V(0, 0, 0), g);
  const h = mesh(new THREE.SphereGeometry(.094, 20, 10, 0, TAU, 0, Math.PI * .5), M(HC[k % 6], { roughness: .7 }), V(0, .01, -.006), g); h.rotation.x = -.35; [-1, 1].forEach(d => mesh(new THREE.SphereGeometry(.012, 8, 6), M('#1a1420'), V(d * .032, .008, .084), g, false));
  const mo = mesh(new THREE.TorusGeometry(.022, .006, 6, 12, Math.PI), M('#6a2630'), V(0, -.03, .084), g, false); mo.rotation.z = Math.PI; const a = Math.PI * (.08 + .84 * k / 13); return { g, p: V(Math.cos(a) * 1.05, 1.15 + Math.sin(a) * .62, -1.75), k }; });
const COINS = [...Array(12)].map(() => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .018, 32), EMAT); c.visible = false; scene.add(c); return c; });
const BIG = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .03, 40), EMAT); BIG.visible = false; scene.add(BIG);
const rain = rainMesh(camM);
const SHOT = { face: [V(.2, 1.38, -.85), V(.2, 1.22, -2.3), 50], two: [V(-.3, 1.45, 1.05), V(-.3, 1.15, -2.1), 60], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50], wide: [V(-.22, 1.5, 1.85), V(-.2, 1.15, -2.2), 60] };
const ARC = (a, b, u, h) => a.clone().lerp(b, u).add(V(0, Math.sin(Math.PI * u) * h, 0));

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { c50: wt(L[0], /cinquanta/i), reg: wt(L[0], /registri/i), con: wt(L[1], /conviene/i), pub: wt(L[1], /pubblicità/i), mol: wt(L[1], /molto/i),
    ami: wt(L[2], /amico/i), div: wt(L[2], /divide/i), te: wt(L[2], /te\b/i), inv: wt(L[2], /invitato/i), tc: wt(L[3], /codice/i), tt: wt(L[3], /transazione/i),
    tu: wt(L[4], /tu:/i), ogn: wt(L[4], /ogni/i), cen: wt(L[4], /cento/i), reg5: wt(L[5], /regalo/i), bud: wt(L[5], /budget/i), tas: wt(L[5], /tasca/i), rev: wt(L[6], /buddy/i), cod: wt(L[7], /codice/i) };
  T.t50 = L[3].t1 - .2;
  const PH0 = L[0].t1 - .3; // big article phone leaves
  const SHOTS = [[0, 0, 'face'], [PH0, .01, 'face'], [L[1].t0 - .1, 1.0, 'two'], [L[3].t0 - .15, .5, 'ui'], [L[4].t0 - .15, .6, 'wide']];
  function cam(t) { let p = SHOT.face[0].clone(), q = SHOT.face[1].clone(), f = SHOT.face[2]; for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); } setCam(camM, [p, q, f], 1, t); }
  const meChest = V(MX, 1.12, -1.95), frChest = V(.88, 1.15, -2.0);
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); drawWins(t); setViews([{ cam: camM, ...FULL }]);
    const cheer = (i === 5 && t > T.tas - .1) || i === 6 ? 1 : i === 4 ? eo(A(t, T.ogn, .3)) * (t < T.cen + .6 ? 1 : 1) : 0;
    const puzzled = i === 0 || (i === 1 && t < T.pub);
    ME.pose(t, { cheer, jump: cheer * Math.abs(Math.sin(t * 7)) * .05, sad: 0, happy: puzzled ? 0 : 1, shock: i === 0 && t > PH0 ? 1 : 0, look: i === 0 && t < PH0 ? 0 : .55, turn: i === 1 && t > T.pub ? -.5 : i === 5 && t < T.tas ? -.45 : 0 });
    ME.pad.visible = cheer < .5; glow.intensity = i === 0 ? .35 : 0; ph.getWorldPosition(glow.position); glow.position.y += .1; glow.position.z += .1;
    // billboard
    const ba = A(t, T.pub - .2, .5); bb.visible = i >= 1 && i !== 3 && ba > 0; bb.scale.setScalar(back(clamp(ba), 1.8)); bbL.intensity = bb.visible ? 6 : 0;
    // friend + split coin
    const fa = A(t, T.ami - .1, .4); FR.g.visible = i >= 2 && i <= 6 && i !== 3 && fa > 0; if (FR.g.visible) { FR.g.scale.setScalar(back(clamp(fa), 2.2)); const fc = (i === 2 && t > T.inv - .1) || i >= 4 ? 1 : 0; FR.pose(t, { cheer: fc, jump: fc * Math.abs(Math.sin(t * 7 + 1)) * .05, happy: 1, look: .5, turn: -.3 }); FR.pad.visible = false; }
    BIG.visible = i === 2 && t > T.div - .4 && t < T.div + .2; if (BIG.visible) { BIG.position.set(.55, 1.55, -1.9); BIG.scale.setScalar(back(clamp(A(t, T.div - .4, .3)), 2) * 1.2); BIG.quaternion.copy(camM.quaternion); BIG.rotateX(Math.PI / 2); BIG.rotateY(t * 3); }
    COINS.forEach((c, k) => { let vis = false, p;
      if (k < 2) { const u = clamp((t - T.div - .1) / .6); vis = i === 2 && t > T.div + .1; if (vis) p = ARC(V(.55, 1.55, -1.9), k ? frChest : meChest, eo(u), .15); }
      else { const t0 = T.bud + (k - 2) * .14, u = clamp((t - t0) / .7); vis = i === 5 && t > t0 && u < 1; if (vis) { bb.updateMatrixWorld(); p = ARC(V(-1.12 + Math.sin(k) * .15, 1.4, -1.75), V(MX + .12, .85, -1.85), eo(u), .35); } }
      c.visible = vis; if (!vis) return; c.position.copy(p); c.quaternion.copy(camM.quaternion); c.rotateX(Math.PI / 2); c.rotateY(t * 5 + k); });
    // avatars (line 4)
    AV.forEach(a => { const s = A(t, T.ogn - .2 + a.k * .1, .35); a.g.visible = i === 4 && s > 0; if (!a.g.visible) return; a.g.position.copy(a.p); a.g.position.y += Math.sin(t * 2 + a.k) * .02; a.g.scale.setScalar(back(clamp(s), 2.2)); a.g.quaternion.copy(camM.quaternion); });
    // big phone: news article (line 0), sign-up (line 3)
    const pa0 = i === 0 ? 1 - clamp((t - PH0) / .35) : 0, pa3 = i === 3 ? A(t, l.t0 - .1, .45) : 0, pa = Math.max(pa0, pa3);
    bigPh.visible = pa > 0; dim.visible = pa > 0; dim.material.opacity = .55 * clamp(pa); dim.position.z = i === 0 ? -.85 : -2.1;
    if (bigPh.visible) { const k = i === 0 ? eo(pa) : back(clamp(pa), 1.8); bigPh.position.set(0, i === 0 ? -.06 - (1 - pa) * .4 : -.11, i === 0 ? -.75 : -1.7); bigPh.scale.setScalar((i === 0 ? .43 : .84) * k); bigPh.rotation.set(Math.sin(t * 1.1) * .04, (i === 3 ? (1 - clamp(pa)) * -.9 : 0) + Math.sin(t * .8) * .06, i === 3 ? (1 - clamp(pa)) * .2 : 0);
      if (i === 0) news(bScr.g, t); else scrSteps(bScr.g, t, T.tc, T.tt, T.t50, false); bScr.tx.needsUpdate = true; }
    bCoin.material = BMAT; bCoin.visible = false;
    if (i === 6) { const a = A(t, T.rev - .4, .45); bCoin.visible = a > 0; if (bCoin.visible) { const fw = V(0, 0, -1).applyQuaternion(camM.quaternion); bCoin.position.copy(camM.position).addScaledVector(fw, 1.6); bCoin.position.y += Math.sin(t * 2) * .02;
      bCoin.scale.setScalar(.8 * back(clamp(a), 1.8)); bCoin.quaternion.copy(camM.quaternion); bCoin.rotateX(Math.PI / 2); bCoin.rotateY(TAU * 2 * eo(A(t, T.rev - .4, 1.2)) + Math.sin(t * 1.5) * .25); } }
    if (i === 6 && t > T.rev) coinRain(rain, t, T.rev - .1, A(t, T.rev, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) { if (t > PH0 - .1) neon('PERCHÉ?', 540, 1500, 150, '#ffffff', A(t, PH0 - .1, .3)); }
    if (i === 1) { if (t < T.pub - .1) neon('PERCHÉ?', 540, 1500, 150, '#ffffff', 1); else costBars(t, false); }
    if (i === 2) { costBars(t, true); if (t > T.te - .1) tag('50 € A TE', 330, 1760, A(t, T.te - .1, .3), GREEN, 52); if (t > T.inv - .2) tag('50 € A CHI TI INVITA', 640, 1840, A(t, T.inv - .2, .3), GOLD, 46, OUT); }
    if (i === 3) { neon('COSA DEVI FARE', 540, 470, 60, GREEN, A(t, l.t0, .3)); codeCard(560, 345, .5, 1, t); if (t > T.t50) confetti(t, T.t50, 30); }
    if (i === 4) { codeCard(560, 345, .5, 1, t); tag('+50 € PER OGNI AMICO', 540, 1600, A(t, T.ogn - .1, .3), GREEN, 58); if (t > T.cen - .2) tag('FINO A 100 AMICI = 5.000 €', 540, 1720, A(t, T.cen - .2, .3), OUT, 56, GOLD); }
    if (i === 5) { if (t < T.bud - .1) stamp('NON È UN REGALO', 540, 1560, A(t, T.reg5 - .1, .25), RED); else { tag('BUDGET PUBBLICITARIO', 540, 1560, A(t, T.bud - .1, .3), '#2b5bd7', 56); if (t > T.tas - .2) { tag('→ IN TASCA TUA', 540, 1680, A(t, T.tas - .2, .3), GREEN, 62); confetti(t, T.tas, 30); } } }
    if (i === 6) { if (t > T.rev - .1) { tag('BUDDY', 540, 1330, A(t, T.rev - .1, .3), OUT, 140, GOLD); confetti(t, T.rev, 50); } else if (t < T.rev - .4) neon('?', 540, 960, 220, '#ffffff', A(t, l.t0, .3)); }
    if (i === 7) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  // news article on the big phone
  function news(g, t) { const sy = -Math.min(120, Math.max(0, t - T.c50) * 60); rrect(g, 0, 0, 540, 1080, 0, '#ffffff');
    g.save(); g.translate(0, sy); T2(g, '13 dicembre · Economia', 40, 150, 26, '#8a8a99', 'left', 'JB Mono');
    const hl = ['Banca online:', '50 € a chi si', 'registra'], hk = clamp((t + .2) / .5); g.globalAlpha = hk; hl.forEach((s, k) => T2(g, s, 40, 215 + k * 64, 58, '#111', 'left'));
    g.globalAlpha = 1; const iy = 420, ig = g.createLinearGradient(0, iy, 0, iy + 300); ig.addColorStop(0, '#ffe7a8'); ig.addColorStop(1, '#ffc24a'); rrect(g, 40, iy, 460, 300, 18, ig);
    const sp = Math.cos(t * 3); g.save(); g.translate(270, iy + 150); g.scale(Math.abs(sp) * .85 + .15, 1); g.fillStyle = '#ffd23a'; g.strokeStyle = OUT; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 100, 0, TAU); g.fill(); g.stroke(); g.restore(); if (Math.abs(sp) > .4) T2(g, '50 €', 270, iy + 154, 60, OUT);
    g.fillStyle = '#d6d6de'; for (let k = 0; k < 7; k++) g.fillRect(40, 760 + k * 40, k === 6 ? 260 : 460 - (k % 3) * 30, 16);
    T2(g, 'Ti iscrivi con il codice di un amico…', 40, 1060, 26, '#555', 'left'); g.restore();
    rrect(g, 0, 0, 540, 100, 0, '#d32f2f'); T2(g, 'NOTIZIE', 40, 54, 44, '#fff', 'left'); g.fillStyle = '#fff'; [0, 1, 2].forEach(k => g.fillRect(450, 36 + k * 14, 50, 6)); }
  function costBars(t, split) { const a = A(t, T.pub - .1, .35); if (a <= 0) return; const k = back(clamp(a), 2); X.save(); X.translate(540, 1490); X.scale(k, k); X.fillStyle = '#fff'; X.strokeStyle = OUT; X.lineWidth = 8; X.beginPath(); X.roundRect(-430, -170, 860, 250, 40); X.fill(); X.stroke();
    X.font = "36px 'Lilita One'"; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillStyle = '#6a6a80'; X.fillText('QUANTO COSTA UN CLIENTE', -390, -130);
    const g1 = eo(clamp((t - T.pub) / .6)), g2 = eo(clamp((t - T.mol) / .5));
    const row = (y, lab, w, txt, col) => { X.fillStyle = OUT; X.font = "40px 'Lilita One'"; X.textAlign = 'left'; X.fillText(lab, -390, y); X.fillStyle = '#e6e6ee'; X.beginPath(); X.roundRect(-150, y - 24, 540, 48, 24); X.fill(); X.fillStyle = col; X.beginPath(); X.roundRect(-150, y - 24, Math.max(48, 540 * w), 48, 24); X.fill(); X.fillStyle = '#fff'; X.font = "32px 'Lilita One'"; X.fillText(txt, -130, y + 2); };
    row(-60, 'Pubblicità', g1, '€€€€', '#e8384f'); if (split || t > T.mol) row(30, 'Un amico', .3 * (split ? 1 : g2), '50 + 50 €', '#22b462'); X.restore(); }
  function stamp(s, x, y, a, col) { if (a <= 0) return; const k = lerp(2.2, 1, eo(clamp(a))); X.save(); X.translate(x, y); X.rotate(-.1); X.scale(k, k); X.globalAlpha = clamp(a * 2); X.font = "84px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle';
    const w = X.measureText(s).width + 70; X.strokeStyle = col; X.lineWidth = 12; X.beginPath(); X.roundRect(-w / 2, -70, w, 140, 20); X.stroke(); X.fillStyle = col; X.fillText(s, 0, 6); X.restore(); }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(.05, 'ding'); at(T.c50, 'coin'); at(PH0, 'whoosh'); at(PH0 + .1, 'boing'); at(T.pub - .2, 'pop'); at(T.pub + .3, 'cash'); at(T.ami - .1, 'pop'); at(T.div - .4, 'pop'); at(T.div + .1, 'snap'); at(T.div + .7, 'coin'); at(T.div + .75, 'coin');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); for (let k = 0; k < 14; k += 3) at(T.ogn - .2 + k * .1, 'pop'); at(T.cen, 'cash'); at(T.reg5 - .1, 'snap'); for (let k = 0; k < 10; k += 2) at(T.bud + k * .14 + .7, 'coin'); at(T.tas, 'ding');
  at(T.rev - .4, 'whoosh'); at(T.rev, 'cash'); at(T.rev + .05, 'ding'); at(wt(L[7], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { drawCoin(); drawBB(); render(0); window.READY = true; });
});
