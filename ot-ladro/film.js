// "Sono le tre di notte. L'app delle telecamere ti avvisa: movimento in soggiorno." — horror three.js: notification on the phone in the dark bedroom,
// then the night-vision security feed: a hooded intruder walks in, stares into the camera (glowing eyes), steals nothing, raises a sign that spells
// out the Buddy offer, flips it to +50 €, leaves a note with his code on the table and vanishes in static. Code card.
import { cam, U, draw, V, B, LR, T as TH, pose, clockDraw, phoneScreen, bedroomAnim } from './h3d.js';
import { clamp, lerp, eo, chunks, captions, W, H, X, SC, A, wt, GREEN, RED, tag, codeCard } from './kit.js';
import { codeEnd } from './common.js';
import { bigWord, cctvHUD, banner, shakeV } from './hor2d.js';
const OX = 20, CAMP = V(OX + 2.7, 2.65, 1.8), P_PHONE = V(1.57, .61, -2.39);
function look(p, l, fov, sh = 0, t = 0) { cam.position.copy(p).add(shakeV(t, sh)); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(l); }
function sign(lines, big) { const g = TH.signT.g; g.fillStyle = '#ece6d4'; g.fillRect(0, 0, 600, 420); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#111';
  if (big) { g.font = "170px 'Lilita One'"; g.fillText(big, 300, 215); } else { g.font = "54px 'Lilita One'"; lines.forEach((s, k) => g.fillText(s, 300, 70 + k * 92)); } TH.signT.tx.needsUpdate = true; }
function note() { const g = LR.noteT.g; g.fillStyle = '#f6f1e2'; g.fillRect(0, 0, 256, 180); g.fillStyle = '#111'; g.textAlign = 'center'; g.font = "26px 'Lilita One'"; g.fillText('CODICE AMICO', 128, 50); g.font = "700 22px 'JB Mono'"; g.fillText('B2601M2FCQ7OBC', 128, 100); g.font = "22px 'Lilita One'"; g.fillText(':)', 128, 145); LR.noteT.tx.needsUpdate = true; }
function lock(g, w, h, t) { g.fillStyle = '#0a0d16'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = "96px 'Lilita One'"; g.fillText('03:00', w / 2, 170); g.fillStyle = 'rgba(40,44,54,.95)'; g.beginPath(); g.roundRect(20, 260, w - 40, 120, 22); g.fill();
  g.fillStyle = '#e5484d'; g.beginPath(); g.arc(60, 300, 18, 0, 7); g.fill(); g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = "24px 'Lilita One'"; g.fillText('Movimento rilevato', 90, 308); g.fillStyle = '#b8bcc8'; g.font = "20px 'Lilita One'"; g.fillText('Soggiorno · ora', 90, 350); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { tel: wt(L[0], /telecamere/), mov: wt(L[0], /movimento/), dir: wt(L[1], /diretta/), inc: wt(L[1], /incappucciato/), fis: wt(L[1], /fissando/), non: wt(L[2], /Non/), alz: wt(L[2], /Alza/),
    apr: wt(L[3], /apri/), cod: wt(L[3], /codice/), acq: wt(L[3], /acquisto/), car: wt(L[3], /carta/), c50: wt(L[4], /Cinquanta/), las: wt(L[4], /lascia/), tav: wt(L[4], /tavolo/), col: wt(L[4], /^col$/), spa: wt(L[4], /sparisce/) };
  const live = T.dir - .1, P0 = [-2.6, -.2], P1 = [-.3, .1], P2 = [-.55, -.62], RYC = Math.atan2(2.7 - P1[0], 1.8 - P1[1]);
  note();
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .12) i = k;
    clockDraw('03:00'); bedroomAnim(t, {});
    const cc = t >= live;
    if (!cc) { U.nv.value = 0; U.barrel.value = 0; U.glitch.value = 0; U.grain.value = .08; U.vig.value = .8; U.red.value = 0; U.flash.value = 0;
      phoneScreen(t > T.tel - .2 ? 1 : 0, (g, w, h) => lock(g, w, h, t)); const u = eo(clamp(t / live)); look(V(lerp(2.1, 1.65, u), lerp(1.4, 1.0, u), lerp(-.6, -1.9, u)), P_PHONE, lerp(48, 38, u), .003, t); }
    else {
      phoneScreen(0); const sw = t < live + .25 || (t > T.spa && t < T.spa + .45) || (t > L[5].t0 - .15 && t < L[5].t0 + .2);
      U.nv.value = 1; U.barrel.value = .55; U.vig.value = .55; U.grain.value = .05; U.red.value = 0; U.glitch.value = sw ? .9 : (Math.sin(t * 3.1) > .985 ? .25 : 0); U.flash.value = sw ? .08 : 0;
      // intruder
      let p = { x: P1[0], z: P1[1], ry: RYC, tilt: -.22 }, vis = t < T.spa + .15;
      if (t < T.inc + .4) { const u = clamp((t - live) / (T.inc + .4 - live)); p = { x: lerp(P0[0], P1[0], u), z: lerp(P0[1], P1[1], u), ry: Math.PI / 2, walk: (t - live) * 7.5 }; }
      else if (t < T.fis - .1) { const u = eo(clamp((t - T.inc - .4) / .5)); p = { x: P1[0], z: P1[1], ry: lerp(Math.PI / 2, RYC, u), tilt: 0 }; }
      if (i === 2 && t < T.alz) p.head = Math.sin(clamp((t - T.non) / 1) * Math.PI) * .9;
      p.sign = t > T.alz - .1 && t < T.las ? eo(clamp((t - T.alz + .1) / .5)) : t >= T.las ? 1 - eo(clamp((t - T.las) / .35)) : 0;
      if (t > T.las + .2) { const u = clamp((t - T.las - .2) / .9); p = { ...p, x: lerp(P1[0], P2[0], u), z: lerp(P1[1], P2[1], u), ry: u < 1 ? Math.PI * 1.08 : Math.PI, walk: u < 1 ? (t - T.las) * 7 : undefined, sign: 0 }; if (u >= 1) { p.lean = eo(clamp((t - T.las - 1.1) / .4)) * .5; if (t > T.col) { p.lean = .5 - eo(clamp((t - T.col) / .4)) * .5; p.ry = lerp(Math.PI, Math.atan2(2.7 - P2[0], 1.8 - P2[1]), eo(clamp((t - T.col) / .5))); } } }
      p.vis = vis; pose(p); TH.eyes.forEach(e => e.scale.setScalar(t > T.fis - .2 && t < T.non ? 1.6 : 1));
      LR.note.visible = t > T.tav;
      sign(t < T.c50 - .05 ? [t > T.apr ? 'APRI UN CONTO BUDDY' : '', t > T.cod ? 'CON UN CODICE AMICO' : '', t > T.acq ? 'ACQUISTO ≥ 10 €' : '', t > T.car ? 'CON LA CARTA BUDDY' : ''] : [], t >= T.c50 - .05 ? '+50 €' : null);
      // camera: fixed CCTV + digital zoom on head / sign / note
      const hx = OX + p.x, head = V(hx, 1.85, p.z), sgn = V(hx + Math.sin(RYC) * .45, 1.62, p.z + Math.cos(RYC) * .45), nt = V(OX - .35, .46, -1.15), wide = V(OX - .7, .75, -1.0);
      let tgt = wide, fov = 78;
      const zin = (a, b, d = .45) => eo(clamp((t - a) / d)) * (1 - eo(clamp((t - b) / d)));
      const zh = zin(T.fis - .15, T.non), zs = zin(L[3].t0 - .1, T.c50 + .9), zn = zin(T.col - .2, T.spa + .1);
      if (zh > 0) { tgt = wide.clone().lerp(head, zh); fov = lerp(78, 26, zh); } else if (zs > 0) { tgt = wide.clone().lerp(sgn, zs); fov = lerp(78, 30, zs); } else if (zn > 0) { tgt = wide.clone().lerp(nt, zn); fov = lerp(78, 22, zn); }
      if (i === 5) { const u = eo(clamp((t - L[5].t0) / 1)); tgt = wide.clone().lerp(nt, u); fov = lerp(78, 30, u); }
      look(CAMP, tgt, fov, 0, t);
    }
    draw(t);
    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (!cc) { banner(A(t, T.tel - .2, .4), 'Movimento rilevato', 'Soggiorno · 03:00'); if (t > T.mov) bigWord('03:00', 540, 640, A(t, T.mov, .4), '#ff2a2a', 170); }
    else { cctvHUD(t, '03:00:' + String(Math.floor((t - live) + 12) % 60).padStart(2, '0'), 'CAM 01 · SOGGIORNO', 78 / cam.fov);
      if (i === 1 && t > T.fis - .1) tag('TI STA FISSANDO', 540, 1240, A(t, T.fis - .1, .3), RED, 72);
      if (i === 2 && t < T.alz) tag('NON RUBA NIENTE', 540, 1240, A(t, T.non, .3), '#2b2f3a', 72);
      if (i === 4 && t > T.c50 - .05 && t < T.las) tag('BONUS', 540, 1240, A(t, T.c50, .3), GREEN, 80);
      if (i === 4 && t > T.spa) bigWord('SPARITO.', 540, 640, A(t, T.spa + .1, .3), '#ffffff', 120);
      if (i === 5) { X.fillStyle = 'rgba(0,0,0,.3)'; X.fillRect(0, 0, W, H); codeEnd(t, L[5], codeCard); } }
    captions(X, t, CH, { y: 1480, stroke: '#000000', hi: '#ff3b3b', px: 92 });
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(0, 'drone'); at(.2, 'heart'); at(T.tel - .2, 'notif'); at(T.mov, 'heart'); at(live, 'static'); for (let k = 0; k < 6; k++) at(live + .25 + k * .26, 'step');
  at(T.fis - .15, 'hit'); at(T.non, 'whoosh'); at(T.alz, 'whoosh'); at(L[3].t0 - .1, 'click'); [T.apr, T.cod, T.acq, T.car].forEach(x => at(x, 'tick')); at(T.c50, 'cash');
  for (let k = 0; k < 4; k++) at(T.las + .25 + k * .25, 'step'); at(T.tav, 'tick'); at(T.col - .2, 'click'); at(T.spa, 'static'); at(T.spa + .05, 'hit'); at(L[5].t0 - .15, 'static'); at(wt(L[5], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { note(); render(0); window.READY = true; });
});
