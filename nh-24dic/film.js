// "È quasi il 24 dicembre, e io non ho ancora fatto un regalo." — three.js: a desk calendar flips from 23 to 24, the gift list is all crosses,
// the bank app says 15 €; Buddy coin; sign-up (+50 €); cousins and friends pop onto the sofa (+50 € each); 200 €, gifts pile up; code.
import { THREE, RoundedBoxGeometry, scene, camM, V, M, mesh, canvasTex, drawWins, room, PZ, person, drawCoin, goldM, bCoin, rainMesh, coinRain, bigPh, bScr, dim, rrect, T2, scrSteps, setCam, project, FULL, setViews, draw } from './k3d.js';
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard, vignette } from './kit.js';
import { codeEnd } from './common.js';
import { GOLD, neon } from './promo.js';

room(0, { wall: '#7a2f3a', stripe: 'rgba(255,230,200,.07)', rug: '#e8b04a', sofa: '#2f6f8a', sofa2: '#3a83a1', led: '#ff3b3b', ledI: 2.2, lampC: '#ffb860', lampI: 6, key: '#ffe2c4', keyI: 2.1, fill: '#ff9f7a', sky: '#ffd9c2' });
const ME = person(0, { skin: '#f2c29b', top: '#ffb534', top2: '#dc922a', pants: '#34466e', hair: '#3a2418' });
const FR = [person(-.82, { skin: '#8d5b3e', top: '#3fb07a', top2: '#2f8f60', pants: '#2d3550', hair: '#16110e' }), person(.82, { skin: '#f5cfae', top: '#9b7cf0', top2: '#7c5fd4', pants: '#3a3a4a', hair: '#c2662d', long: true }),
  person(-1.6, { skin: '#e8b48c', top: '#ff6f91', top2: '#d9567a', pants: '#2d3550', hair: '#5a3a22', long: true })];
FR[2].g.position.set(1.0, 0, PZ + .85); FR[2].g.rotation.y = -.5;
const pouf = mesh(new THREE.CylinderGeometry(.3, .32, .5, 32), M('#e8b04a', { roughness: .9 }), V(1.0, .25, PZ + .85)); pouf.visible = false;
// phone in my hands instead of the gamepad
ME.pad.children.forEach(c => c.visible = false);
const myPh = new THREE.Group(); ME.pad.add(myPh); mesh(new RoundedBoxGeometry(.1, .014, .19, 3, .008), M('#1d1a26', { roughness: .3, metalness: .3 }), V(0, 0, 0), myPh);
const phScr = canvasTex(270, 540); mesh(new THREE.PlaneGeometry(.088, .175), new THREE.MeshBasicMaterial({ map: phScr.tx, color: '#dddddd' }), V(0, .0075, 0), myPh, false).rotation.x = -Math.PI / 2;
FR.forEach(f => f.g.visible = false);

// desk calendar on a floating stand (pages flip 21 → 22 → 23 → 24)
const calPage = d => { const t = canvasTex(400, 460), g = t.g; g.fillStyle = '#fff'; g.fillRect(0, 0, 400, 460); g.fillStyle = '#e8384f'; g.fillRect(0, 0, 400, 110); g.font = "64px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('DICEMBRE', 200, 60);
  g.font = "250px 'Lilita One'"; g.fillStyle = d === 24 ? '#e8384f' : '#2a2233'; g.fillText(String(d), 200, 290); if (d === 24) { g.strokeStyle = '#e8384f'; g.lineWidth = 12; g.beginPath(); g.ellipse(200, 290, 150, 120, 0, 0, TAU); g.stroke(); } t.tx.needsUpdate = true; return t; };
const cal = new THREE.Group(); cal.position.set(-.85, 1.75, -1.45); scene.add(cal);
mesh(new RoundedBoxGeometry(.62, .72, .08, 3, .02), M('#2b2230'), V(0, -.02, -.05), cal); [-.18, .18].forEach(x => mesh(new THREE.TorusGeometry(.03, .008, 8, 16), M('#c9cfdc', { metalness: .8, roughness: .3 }), V(x, .33, 0), cal));
const pages = {}; [21, 22, 23, 24].forEach(d => { const pv = new THREE.Group(); pv.position.set(0, .33, .0 + (24 - d) * .004); cal.add(pv); const pl = mesh(new THREE.PlaneGeometry(.56, .64), new THREE.MeshStandardMaterial({ roughness: .8, side: THREE.DoubleSide }), V(0, -.32, 0), pv, false); pages[d] = { pv, pl, d }; });
// gift list on a clipboard
const listT = canvasTex(400, 520);
function drawList(t, tx) { const g = listT.g; g.fillStyle = '#fffaf0'; g.fillRect(0, 0, 400, 520); g.font = "54px 'Lilita One'"; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#2a2233'; g.fillText('REGALI', 40, 60);
  ['Mamma', 'Papà', 'Sara', 'Nonna'].forEach((n, k) => { const y = 150 + k * 92; g.font = "46px 'Lilita One'"; g.fillStyle = '#2a2233'; g.fillText(n, 40, y); const a = clamp((t - tx - k * .18) / .2); if (a > 0) { g.strokeStyle = '#e8384f'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(300, y - 22); g.lineTo(300 + 50 * a, y + 22 * a - 22 * (1 - a)); g.stroke(); if (a > .5) { g.beginPath(); g.moveTo(350, y - 22); g.lineTo(350 - 50 * clamp(a * 2 - 1), y - 22 + 44 * clamp(a * 2 - 1)); g.stroke(); } } }); listT.tx.needsUpdate = true; }
const board = new THREE.Group(); board.position.set(.85, 1.72, -1.45); scene.add(board);
mesh(new RoundedBoxGeometry(.5, .64, .03, 3, .02), M('#a8754f'), V(0, 0, -.02), board); mesh(new THREE.PlaneGeometry(.44, .56), new THREE.MeshStandardMaterial({ map: listT.tx, roughness: .9 }), V(0, -.02, .0), board, false); mesh(new RoundedBoxGeometry(.18, .06, .04, 2, .01), M('#c9cfdc', { metalness: .8, roughness: .3 }), V(0, .3, .01), board);
// gifts (pop in at the end)
function gift(c, rib, s = 1) { const g = new THREE.Group(); const bm = M(c, { roughness: .5 }), rm = M(rib, { roughness: .35, metalness: .3 });
  mesh(new RoundedBoxGeometry(.32 * s, .26 * s, .32 * s, 3, .02), bm, V(0, .13 * s, 0), g); mesh(new THREE.BoxGeometry(.06 * s, .265 * s, .325 * s), rm, V(0, .13 * s, 0), g); mesh(new THREE.BoxGeometry(.325 * s, .265 * s, .06 * s), rm, V(0, .13 * s, 0), g);
  [-1, 1].forEach(d => { const bw = mesh(new THREE.TorusGeometry(.05 * s, .018 * s, 8, 16), rm, V(d * .045 * s, .29 * s, 0), g); bw.rotation.y = Math.PI / 2; bw.scale.set(1, 1, .6); bw.rotation.z = d * .5; });
  g.visible = false; scene.add(g); return g; }
const GIFTS = [[gift('#ff5d8f', '#ffd23a', 1.2), -.6, -1.1], [gift('#4cc3ff', '#ffffff', 1), -.15, -.85], [gift('#ffc23a', '#e8384f', 1.1), .3, -1.05], [gift('#9b7cf0', '#7dff8a', .9), .7, -.8], [gift('#7dff8a', '#ff5d8f', .8), .05, -1.35]];
const rain = rainMesh(camM);
function scrBank(g, t, tz) { rrect(g, 0, 0, 540, 1080, 0, '#f6f3fa'); rrect(g, 0, 0, 540, 220, 0, '#5b6b8c'); T2(g, '23:41', 270, 50, 30, 'rgba(255,255,255,.8)'); T2(g, 'Il mio conto', 270, 140, 56, '#fff');
  T2(g, 'Saldo disponibile', 270, 320, 40, '#8a7f9c'); const v = lerp(215.4, 15, eo(A(t, tz - .7, .8))); T2(g, v.toFixed(2).replace('.', ',') + ' €', 270, 430, 118, v < 20 ? '#e8384f' : OUT);
  [['Affitto', '-150,00'], ['Bollette', '-38,40'], ['Spesa', '-12,00']].forEach((r, j) => { const a = clamp(A(t, tz - .7 + j * .15, .25)); if (a <= 0) return; g.globalAlpha = a; rrect(g, 40, 560 + j * 120, 460, 96, 22, '#ece6f4'); T2(g, r[0], 70, 608 + j * 120, 40, OUT, 'left'); T2(g, r[1] + ' €', 470, 608 + j * 120, 40, '#e8384f', 'right'); g.globalAlpha = 1; }); }
const SHOT = { cal: [V(-.55, 1.72, -.35), V(-.8, 1.72, -1.45), 40], wide: [V(0, 1.45, 1.4), V(0, 1.2, -2.3), 50], me: [V(.05, 1.45, .55), V(0, 1.2, -2.3), 46], ui: [V(.1, 1.5, 1.4), V(0, 1.1, -2.3), 50], group: [V(.2, 1.45, 2.6), V(.2, 1.0, -2.3), 54] };

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { q: wt(L[0], /quasi/i), v24: wt(L[0], /ventiquattro/i), non: wt(L[0], /non/i), reg: wt(L[0], /regalo/i), conto: wt(L[1], /conto/i), q15: wt(L[1], /quindici/i), sc: wt(L[1], /scoperto/i), b: wt(L[1], /buddy/i),
    tc: wt(L[2], /codice/i), tt: wt(L[2], /transazione/i), t50: wt(L[2], /cinquanta/i), cug: wt(L[3], /cugini/i), am: wt(L[3], /amici/i), c50: wt(L[3], /cinquanta/i), tre: wt(L[4], /tre/i), d200: wt(L[4], /duecento/i), rf: wt(L[4], /regali/i), cod: wt(L[5], /codice/i) };
  const SHOTS = [[0, 0, 'cal'], [T.non - .3, .8, 'wide'], [T.conto - .25, .5, 'me'], [L[2].t0 - .15, .5, 'ui'], [L[3].t0 - .15, .6, 'group']];
  function cam(t) { let p = SHOT.cal[0].clone(), q = SHOT.cal[1].clone(), f = SHOT.cal[2]; for (const [t0, d, n] of SHOTS) { if (t < t0) break; const u = d ? eo(clamp((t - t0) / d)) : 1; p.lerp(SHOT[n][0], u); q.lerp(SHOT[n][1], u); f = lerp(f, SHOT[n][2], u); } setCam(camM, [p, q, f], 1, t); }
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    cam(t); drawWins(t); setViews([{ cam: camM, ...FULL }]);
    // calendar flips: 21→22→23 quickly at the start, 23→24 on "ventiquattro"
    const flips = { 21: .25, 22: .6, 23: T.v24 - .1 };
    Object.values(pages).forEach(p => { const tf = flips[p.d]; const u = tf == null ? 0 : eo(clamp((t - tf) / .35)); p.pv.rotation.x = -u * Math.PI * .95; p.pv.visible = u < .99; p.pl.material.map = p.pl.material.map || null; });
    cal.visible = i <= 1; board.visible = i <= 1; cal.rotation.y = .25 + Math.sin(t) * .04; board.rotation.y = -.25 + Math.sin(t + 1) * .04; drawList(t, T.non);
    // people
    const cheer = i === 1 ? eo(A(t, T.b - .1, .35)) : i >= 3 ? 1 : 0, sad = i === 0 || (i === 1 && t < T.b - .1);
    ME.pose(t, { cheer: i === 2 ? 0 : cheer, jump: cheer * Math.abs(Math.sin(t * 7)) * .05, sad: sad ? 1 : 0, happy: sad ? 0 : 1, shock: i === 0 && t > T.v24 && t < T.non ? 1 : 0, look: Math.max(cheer, i === 0 ? .4 : 0) });
    FR.forEach((f, j) => { const a = A(t, (j < 2 ? T.cug : T.am) - .2 + (j === 1 ? .25 : 0), .4); f.g.visible = i >= 3 && a > 0; if (j === 2) pouf.visible = f.g.visible; if (!f.g.visible) return; f.g.scale.setScalar(back(clamp(a), 2.2)); f.pose(t, { cheer: i >= 4 ? 1 : 0, jump: (i >= 4 ? 1 : 0) * Math.abs(Math.sin(t * 7 + j * 2)) * .05, sad: 0, happy: 1, shock: 0, look: .6 }); });
    // my phone screen: bank (line 1)
    { const g = phScr.g; g.save(); g.scale(.5, .5); scrBank(g, t, T.q15); g.restore(); phScr.tx.needsUpdate = true; }
    // big phone: bank on "conto" until Buddy, then sign-up steps (line 2)
    const showBank = i === 1 && t > T.conto - .2 && t < T.b - .25, pa = showBank ? A(t, T.conto - .2, .4) : i === 2 ? A(t, l.t0 - .1, .45) : 0;
    bigPh.visible = pa > 0; dim.material.opacity = (i === 2 ? .55 : showBank ? .35 : 0) * clamp(pa); dim.visible = dim.material.opacity > 0;
    if (bigPh.visible) { const k = back(clamp(pa), 1.8); bigPh.position.set(0, -.11, -1.7); bigPh.scale.setScalar(.84 * k); bigPh.rotation.set(Math.sin(t * 1.1) * .05, (1 - clamp(pa)) * -.9 + Math.sin(t * .8) * .08, (1 - clamp(pa)) * .2);
      if (i === 2) scrSteps(bScr.g, t, T.tc, T.tt, T.t50); else scrBank(bScr.g, t, T.q15); bScr.tx.needsUpdate = true; }
    // Buddy coin
    { const a = A(t, T.b - .35, .4); bCoin.visible = i === 1 && a > 0; if (bCoin.visible) { bCoin.position.set(0, 1.85 + Math.sin(t * 2) * .03, -1.6); bCoin.scale.setScalar(back(clamp(a), 2.2) * .75); bCoin.rotation.set(Math.PI / 2, 0, 0); bCoin.rotateZ(TAU * 2 * eo(A(t, T.b - .35, 1.2)) + Math.sin(t * 1.5) * .25); } }
    // gifts pile up on "regali fatti"
    GIFTS.forEach(([g, x, z], j) => { const a = A(t, T.d200 + j * .15, .35); g.visible = i >= 4 && a > 0; if (!g.visible) return; g.position.set(x, (1 - clamp(a)) * 1.2, z); g.rotation.y = j * .9; g.scale.setScalar(back(clamp(a), 2)); });
    if (i === 1 && t > T.b) coinRain(rain, t, T.b - .1, A(t, T.b, .3), W / H); else if (i === 4 && t > T.d200 - .1) coinRain(rain, t, T.d200 - .4, A(t, T.d200, .3), W / H); else rain.visible = false;
    draw();

    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) { tag('MANCA 1 GIORNO', 540, 1540, A(t, T.v24 + .2, .3), RED, 64); if (t > T.reg - .2) tag('REGALI FATTI: 0', 540, 1680, A(t, T.reg - .2, .3), OUT, 56, '#fff'); }
    if (i === 1) { if (t < T.b - .25) tag('15 €', 540, 1720, A(t, T.q15 + .2, .3), RED, 70); if (t > T.b - .1) { tag('BUDDY', ...project(V(0, 1.55, -1.6), camM, FULL), A(t, T.b - .1, .3), OUT, 66, GOLD); confetti(t, T.b, 40); } }
    if (i === 2) { neon('PASSO 1', 540, 470, 64, '#ffffff', A(t, l.t0, .3)); if (t > T.t50) confetti(t, T.t50, 30); codeCard(560, 345, .5, 1, t); }
    if (i === 3) { codeCard(560, 345, .5, 1, t); neon('PASSO 2', 540, 470, 64, '#ffffff', A(t, l.t0, .3));
      FR.forEach((f, j) => { if (!f.g.visible) return; const p = f.g.position; const [x, y] = project(V(p.x, 1.75, p.z), camM, FULL); tag('+50 €', x, y, A(t, T.c50 + j * .25, .3), GREEN, 50); }); }
    if (i === 4) { const s = back(A(t, T.tre - .1, .35), 1.8); if (s > 0) { X.save(); X.translate(540, 560); X.scale(s, s); X.fillStyle = '#fffaf0'; X.strokeStyle = OUT; X.lineWidth = 7; X.beginPath(); X.roundRect(-330, -150, 660, 300, 26); X.fill(); X.stroke();
        X.font = "44px 'Lilita One'"; X.textBaseline = 'middle'; X.textAlign = 'left'; X.fillStyle = OUT; X.fillText('Bonus iscrizione', -290, -90); X.fillText('3 iscritti × 50 €', -290, -20); X.textAlign = 'right'; X.fillStyle = GREEN; X.fillText('+50 €', 290, -90); X.fillText('+150 €', 290, -20);
        X.fillStyle = OUT; X.fillRect(-290, 25, 580, 6); X.textAlign = 'left'; X.font = "52px 'Lilita One'"; X.fillText('Totale', -290, 85); X.textAlign = 'right'; X.fillStyle = GREEN; X.font = "80px 'Lilita One'"; X.fillText('200 €', 290, 85); X.restore(); }
      tag('REGALI FATTI ✓', 540, 1560, A(t, T.rf - .1, .3), GREEN, 66); if (t > T.d200) confetti(t, T.d200, 40); }
    if (i === 5) { confetti(t, l.t0, 30); codeEnd(t, { ...l, t0: T.cod - .1 }, codeCard); }
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (t, type) => EV.push({ t, type });
  at(.25, 'snap'); at(.6, 'snap'); at(T.v24 - .1, 'snap'); at(T.v24 + .2, 'boing'); for (let k = 0; k < 4; k++) at(T.non + k * .18, 'pop'); at(T.conto - .2, 'whoosh'); at(T.q15, 'boing'); at(T.b - .35, 'cash'); at(T.b, 'ding');
  at(T.tc + 1.1, 'ding'); at(T.tt, 'pop'); at(T.t50, 'cash'); at(T.cug - .2, 'pop'); at(T.cug + .05, 'pop'); at(T.am - .2, 'pop'); for (let k = 0; k < 3; k++) at(T.c50 + k * .25, 'coin'); at(T.tre, 'pop'); for (let k = 0; k < 5; k++) at(T.d200 + k * .15, 'pop'); at(T.d200, 'cash'); at(T.rf, 'ding'); at(wt(L[5], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => {
    drawCoin(); Object.values(pages).forEach(p => { p.pl.material.map = calPage(p.d).tx; p.pl.material.needsUpdate = true; }); render(0); window.READY = true; });
});
