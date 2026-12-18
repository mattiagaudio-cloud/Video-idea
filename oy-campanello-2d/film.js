// 3:30 doorbell story, flat 2D, dark and quiet: HUD with clock + heart rate that keeps climbing; the phone buzzes on the nightstand;
// "Campanello: movimento rilevato"; you live alone; the live feed shows an empty landing; the history says "Persona rilevata · Cucina,
// two minutes ago"; the kitchen in the dark, a note on the table under the phone light; the note spells out the Buddy offer;
// "il codice è già sul tuo schermo" → glitch → code. Something with faint eyes stands in the doorway the whole time.
import { clamp, lerp, eo, back, chunks, captions, W, H, X, SC, A, wt, GREEN, RED, codeCard, tag } from './kit.js';
import { codeEnd } from './common.js';
import { lockScr, liveScr, histScr, noteDraw, CODE } from './scr.js';
const h1 = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const INK = '#07060c';
const NZ = document.createElement('canvas'); NZ.width = 540; NZ.height = 960; { const g = NZ.getContext('2d'), d = g.createImageData(540, 960); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }
function grain(t, a = .07) { X.save(); X.globalAlpha = a; X.globalCompositeOperation = 'overlay'; const k = Math.floor(t * 24); X.drawImage(NZ, -h1(k) * 200, -h1(k + 1) * 200, 1480, 2400); X.restore(); }
function vignette(a = .75) { const g = X.createRadialGradient(540, 900, 300, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); X.fillStyle = g; X.fillRect(0, 0, W, H); }
function txtC(s, x, y, px, c, f = 'Lilita One', al = 'center') { X.font = `${px}px '${f}'`; X.textAlign = al; X.textBaseline = 'middle'; X.fillStyle = c; X.fillText(s, x, y); }
// ---------- HUD ----------
function hud(t, clock, bpm) { X.save(); X.lineWidth = 10; X.strokeStyle = '#000'; X.font = "112px 'Lilita One'"; X.textAlign = 'left'; X.textBaseline = 'middle'; X.strokeText(clock, 46, 120); X.fillStyle = '#fff'; X.fillText(clock, 46, 120);
  const beat = (t * bpm / 60) % 1; X.fillStyle = '#ff3b4a'; X.globalAlpha = beat < .15 ? 1 : .55; X.beginPath(); X.arc(64, 215, 13 + (beat < .15 ? 4 : 0), 0, 7); X.fill(); X.globalAlpha = 1;
  X.font = "46px 'Lilita One'"; X.fillStyle = '#ff8a94'; X.fillText(Math.round(bpm) + ' bpm', 92, 217); X.restore(); }
// ---------- bedroom ----------
function bedroom(t, o) { X.fillStyle = '#1d1636'; X.fillRect(-200, -200, 1500, 2400); X.fillStyle = '#140f28'; X.fillRect(-200, 1500, 1500, 700);
  // window + moonlight
  X.fillStyle = '#3c3270'; X.fillRect(640, 330, 320, 400); X.fillStyle = '#5b4fa0'; X.fillRect(656, 346, 288, 368); X.strokeStyle = '#1d1636'; X.lineWidth = 14; X.beginPath(); X.moveTo(800, 346); X.lineTo(800, 714); X.moveTo(656, 530); X.lineTo(944, 530); X.stroke();
  X.save(); X.globalAlpha = .18; X.fillStyle = '#8f85d8'; X.beginPath(); X.moveTo(656, 714); X.lineTo(944, 714); X.lineTo(1100, 1700); X.lineTo(420, 1700); X.closePath(); X.fill(); X.restore();
  // bed
  X.fillStyle = '#2a2250'; X.fillRect(150, 780, 780, 140); X.fillStyle = '#b8b0ea'; X.beginPath(); X.roundRect(250, 820, 580, 220, 60); X.fill();
  const sit = o.sit || 0, fy = lerp(930, 860, sit);
  X.fillStyle = '#d7d1f7'; X.strokeStyle = INK; X.lineWidth = 8; X.beginPath(); X.arc(540, fy, 120, 0, 7); X.fill(); X.stroke();
  X.lineWidth = 7; if (o.eyes) { X.fillStyle = INK; [-40, 40].forEach(dx => { X.beginPath(); X.arc(540 + dx, fy - 10, 9, 0, 7); X.fill(); }); X.beginPath(); X.moveTo(510, fy + 50); X.lineTo(570, fy + 50); X.stroke(); }
  else { [-40, 40].forEach(dx => { X.beginPath(); X.arc(540 + dx, fy - 14, 20, .3, Math.PI - .3); X.stroke(); }); X.beginPath(); X.moveTo(518, fy + 48); X.lineTo(562, fy + 48); X.stroke(); }
  const bg = X.createLinearGradient(0, 1000, 0, 1600); bg.addColorStop(0, '#4a43b8'); bg.addColorStop(1, '#2c2780'); X.fillStyle = bg; X.beginPath(); X.roundRect(170, lerp(1010, 1050, sit), 740, 640, 50); X.fill();
  X.strokeStyle = 'rgba(0,0,0,.25)'; X.lineWidth = 6; X.beginPath(); X.moveTo(170, 1140); X.lineTo(910, 1140); X.stroke();
  // nightstand phone (vibrating) or phone in hands
  if (!o.hold) { X.fillStyle = '#251d47'; X.fillRect(-20, 1100, 190, 280); const vib = o.vib ? Math.sin(t * 90) * 5 : 0; X.save(); X.translate(80 + vib, 1086); X.rotate(-.1); X.fillStyle = '#0b0a12'; X.beginPath(); X.roundRect(-46, -14, 92, 26, 6); X.fill();
      if (o.glow) { X.fillStyle = '#c7c0ff'; X.fillRect(-40, -12, 80, 6); } X.restore();
    if (o.glow) { const g = X.createRadialGradient(80, 1080, 10, 80, 1080, 420); g.addColorStop(0, `rgba(170,160,255,${.35 * o.glow})`); g.addColorStop(1, 'rgba(170,160,255,0)'); X.fillStyle = g; X.fillRect(-340, 660, 840, 840); } }
  else { X.lineCap = 'round'; X.strokeStyle = INK; X.lineWidth = 60; [[-1], [1]].forEach(([d]) => { X.beginPath(); X.moveTo(540 + d * 190, 1160); X.lineTo(540 + d * 60, 1060); X.stroke(); });
    X.strokeStyle = '#4a43b8'; X.lineWidth = 46; [[-1], [1]].forEach(([d]) => { X.beginPath(); X.moveTo(540 + d * 190, 1160); X.lineTo(540 + d * 60, 1060); X.stroke(); });
    X.fillStyle = INK; X.beginPath(); X.roundRect(480, 990, 120, 200, 18); X.fill(); const g = X.createRadialGradient(540, 960, 20, 540, 940, 380); g.addColorStop(0, 'rgba(190,180,255,.32)'); g.addColorStop(1, 'rgba(190,180,255,0)'); X.fillStyle = g; X.fillRect(160, 560, 760, 760); }
  // doorway on the left wall, ajar, with something in it
  X.fillStyle = '#0d0a1a'; X.fillRect(30, 380, 120, 420); if (o.eyes2 > 0) { X.fillStyle = `rgba(255,60,70,${o.eyes2})`; [62, 96].forEach(x => { X.beginPath(); X.arc(x, 470, 5, 0, 7); X.fill(); }); } }
// ---------- big phone ----------
function phoneBig(t, fn, o = {}) { const k = o.k || 1, sh = o.shake || 0; X.save(); X.translate(540 + Math.sin(t * 41) * sh, 1010 + Math.cos(t * 37) * sh); X.scale(k, k);
  X.fillStyle = '#000'; X.beginPath(); X.roundRect(-390, -800, 780, 1600, 90); X.fill(); X.strokeStyle = '#3a3550'; X.lineWidth = 6; X.stroke();
  X.save(); X.beginPath(); X.roundRect(-366, -776, 732, 1552, 72); X.clip(); X.translate(-366, -776); X.scale(732 / 360, 1552 / 740); fn(X, 360, 740); X.restore();
  X.fillStyle = '#000'; X.beginPath(); X.roundRect(-90, -752, 180, 46, 23); X.fill(); X.restore(); }
// ---------- kitchen ----------
function kitchen(t, o) { X.fillStyle = '#0c0a15'; X.fillRect(-200, -200, 1500, 2400); X.fillStyle = '#08070e'; X.fillRect(-200, 1250, 1500, 900);
  X.fillStyle = '#14111f'; X.fillRect(40, 640, 360, 610); X.fillRect(40, 380, 360, 200); X.fillStyle = '#100d1a'; X.fillRect(820, 460, 220, 790); X.fillStyle = '#1a1628'; X.fillRect(830, 470, 200, 300);
  X.fillStyle = '#1f1a33'; X.fillRect(470, 420, 240, 300); X.strokeStyle = '#0c0a15'; X.lineWidth = 10; X.beginPath(); X.moveTo(590, 420); X.lineTo(590, 720); X.moveTo(470, 570); X.lineTo(710, 570); X.stroke();
  // doorway at the back with the figure
  X.fillStyle = '#050409'; X.fillRect(720, 520, 90, 380); if (o.fig > 0) { X.globalAlpha = o.fig; X.fillStyle = '#000'; X.beginPath(); X.ellipse(765, 600, 26, 34, 0, 0, 7); X.fill(); X.fillRect(735, 630, 60, 270); X.globalAlpha = 1;
    if (o.eyes > 0) { X.fillStyle = `rgba(255,60,70,${o.eyes})`; [754, 776].forEach(x => { X.beginPath(); X.arc(x, 598, 4, 0, 7); X.fill(); }); } }
  // table + note under the phone light
  X.fillStyle = '#17131f'; X.beginPath(); X.ellipse(540, 1240, 380, 120, 0, 0, 7); X.fill(); X.fillRect(520, 1240, 40, 420);
  const lt = o.light || 0, g = X.createRadialGradient(540, 1230, 20, 540, 1240, 420); g.addColorStop(0, `rgba(210,205,255,${.55 * lt})`); g.addColorStop(1, 'rgba(210,205,255,0)'); X.fillStyle = g; X.fillRect(100, 880, 880, 720);
  X.save(); X.translate(560, 1232); X.rotate(-.12); X.fillStyle = `rgba(239,232,214,${.3 + .7 * lt})`; X.beginPath(); X.moveTo(-70, -40); X.lineTo(70, -46); X.lineTo(78, 40); X.lineTo(-64, 46); X.closePath(); X.fill(); X.fillStyle = `rgba(28,26,36,${.6 * lt})`; for (let k = 0; k < 4; k++) X.fillRect(-50, -22 + k * 16, 70 + (k % 2) * 20, 5); X.restore();
  for (let k = 0; k < 30; k++) { const u = (t * .05 + h1(k)) % 1; X.fillStyle = `rgba(220,215,255,${.25 * lt * Math.sin(u * Math.PI)})`; X.beginPath(); X.arc(300 + h1(k + 3) * 480, 1300 - u * 500, 2 + h1(k) * 2, 0, 7); X.fill(); } }
function glitch(t, a) { if (a <= 0) return; for (let k = 0; k < 14; k++) { const y = h1(k + Math.floor(t * 30)) * H, hh = 10 + h1(k * 3) * 60; X.fillStyle = ['rgba(255,40,60,', 'rgba(80,220,255,', 'rgba(255,255,255,'][k % 3] + (a * .35) + ')'; X.fillRect((h1(k * 5 + Math.floor(t * 30)) - .5) * 200, y, W, hh); } }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { vib: wt(L[0], /vibra/), cam: wt(L[1], /Campanello/), sol: wt(L[1], /solo/), nes: wt(L[1], /nessuno/), dir: wt(L[2], /diretta/), vuo: wt(L[2], /vuoto/),
    cro: wt(L[3], /cronologia/), per: wt(L[3], /Persona/), due: wt(L[3], /due/), den: wt(L[3], /dentro/), alz: wt(L[4], /alzi/), cuc: wt(L[4], /cucina/), tav: wt(L[4], /tavolo/), big: wt(L[4], /biglietto/),
    apr: wt(L[5], /apri/), cod: wt(L[5], /codice/), acq: wt(L[5], /acquisto/), die: wt(L[5], /dieci/), car: wt(L[5], /carta/), cin: wt(L[5], /cinquanta/), fon: wt(L[6], /fondo/), sch: wt(L[6], /schermo/) };
  const SP = [[T.vib, 14], [T.cam, 10], [T.sol, 12], [T.den, 26], [T.big, 14], [T.sch, 22]];
  const bpmAt = t => 62 + 58 * Math.pow(clamp(t / TL.dur), 1.2) + SP.reduce((s, [t0, a]) => s + (t > t0 ? a * Math.exp(-(t - t0) / 2.5) : 0), 0);
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .12) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    const z = (s, cx, cy) => X.setTransform(SC * s, 0, 0, SC * s, SC * (540 - cx * s), SC * (960 - cy * s));
    let gl = 0;
    if (i === 0) { z(lerp(1.0, 1.12, eo(clamp(t / 3))), 420, 1000); bedroom(t, { vib: t > T.vib - .15, glow: t > T.vib - .15 ? .6 + .4 * Math.sin(t * 12) : 0 }); }
    else if (i === 1 && t < T.sol - .15) phoneBig(t, (g, w, h) => lockScr(g, w, h, t, T.cam - .15), { k: lerp(.96, 1, eo(clamp((t - L[1].t0) / .4))), shake: t < T.cam + .6 ? 2 : 0 });
    else if (i === 1) { z(lerp(1.05, 1.3, eo(clamp((t - T.sol + .15) / 3))), 540, 960); bedroom(t, { sit: 1, eyes: 1, hold: 1, eyes2: t > T.nes ? .5 + .5 * Math.sin(t * 3) : 0 }); }
    else if (i === 2) phoneBig(t, (g, w, h) => liveScr(g, w, h, t, 1), { k: lerp(.96, 1, eo(clamp((t - L[2].t0) / .4))) });
    else if (i === 3) { phoneBig(t, (g, w, h) => histScr(g, w, h, t, t > T.per - .1 ? 1 : 0), { k: t > T.den ? lerp(1, 1.06, eo(clamp((t - T.den) / .4))) : 1, shake: t > T.den ? 6 * Math.exp(-(t - T.den) * 2) : 0 }); gl = t > T.den - .05 ? Math.exp(-(t - T.den) * 3) : 0;
      if (t > T.den) { X.setTransform(SC, 0, 0, SC, 0, 0); X.fillStyle = `rgba(120,0,10,${.35 * Math.exp(-(t - T.den) * 1.5)})`; X.fillRect(0, 0, W, H); } }
    else if (i === 4) { z(lerp(1.0, 1.35, eo(clamp((t - L[4].t0) / (L[4].t1 - L[4].t0 + .4)))), 560, 1150); kitchen(t, { light: clamp((t - T.cuc + .2) / .6), fig: .9, eyes: t > T.big + .2 ? clamp((t - T.big - .2) / .3) : 0 }); }
    else if (i === 5 || i === 6) { X.fillStyle = '#0a0812'; X.fillRect(0, 0, W, H); const g = X.createRadialGradient(540, 960, 50, 540, 960, 900); g.addColorStop(0, 'rgba(200,195,255,.18)'); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
      const up = i === 6 ? eo(clamp((t - L[6].t0) / .8)) : 0; X.save(); X.translate(540 + Math.sin(t * 2.1) * 6, lerp(960, 720, up) + Math.sin(t * 1.7) * 6); X.rotate(-.035); X.scale(2.3, 2.3);
      X.fillStyle = 'rgba(0,0,0,.4)'; X.fillRect(-176, -246, 360, 520); X.translate(-180, -260); noteDraw(X, 360, 520, t, [T.apr - .05, T.cod - .05, T.acq - .05, T.die - .05, T.car - .05, T.cin - .05], i === 6 ? clamp((t - T.fon) / .4) : 0); X.restore();
      if (i === 6 && t > T.sch - .1) { gl = Math.exp(-(t - T.sch + .1) * 2.5); X.fillStyle = `rgba(0,0,0,${clamp((t - T.sch + .1) / .3) * .75})`; X.fillRect(0, 0, W, H);
        X.save(); X.translate(540, 980); const k = back(clamp((t - T.sch) / .35), 2); X.scale(k, k); X.fillStyle = '#fff'; X.font = "700 64px 'JB Mono'"; X.textAlign = 'center'; X.textBaseline = 'middle'; const n = Math.floor(clamp((t - T.sch) / .9) * CODE.length);
        X.shadowColor = '#ff2a3a'; X.shadowBlur = 24; X.fillText(CODE.slice(0, n) + (Math.floor(t * 4) % 2 ? '_' : ' '), 0, 0); X.shadowBlur = 0; X.restore(); [508, 572].forEach(x => { X.fillStyle = `rgba(255,50,60,${.6 + .4 * Math.sin(t * 6)})`; X.beginPath(); X.arc(x, 420, 6, 0, 7); X.fill(); }); } }
    else { X.fillStyle = '#0a0812'; X.fillRect(0, 0, W, H); }
    X.setTransform(SC, 0, 0, SC, 0, 0);
    if (i === 7) codeEnd(t, L[7], codeCard);
    // overlays
    if (i === 2 && t > T.vuo - .1) tag('VUOTO', 540, 1350, A(t, T.vuo - .1, .3), '#2a2737', 84);
    if (i === 3 && t > T.due - .1 && t < T.den) tag('2 MINUTI FA', 540, 330, A(t, T.due - .1, .3), RED, 80);
    if (i === 3 && t > T.den) tag('DENTRO CASA', 540, 330, A(t, T.den, .2), RED, 88);
    glitch(t, gl); grain(t, i >= 4 ? .09 : .06); vignette(i === 4 ? .9 : .7);
    hud(t, i < 2 || (i === 1 && t < T.sol) ? '03:30' : '03:31', bpmAt(t));
    captions(X, t, CH, { y: 1560, stroke: '#000000', hi: '#ff3b4a', px: 96 });
  }
  const EV = []; const at = (t, type, v) => EV.push(v ? { t, type, v } : { t, type });
  at(0, 'drone'); at(T.vib - .15, 'buzz'); at(T.vib + .8, 'buzz'); at(T.cam - .15, 'notif'); at(T.sol - .15, 'heart'); at(T.nes, 'creak'); at(L[2].t0, 'click'); at(L[2].t0 + .05, 'static', .6); at(T.vuo, 'heart');
  at(L[3].t0, 'click'); at(T.per - .1, 'tick'); at(T.den - .05, 'hit'); at(T.den, 'static'); at(T.den + .3, 'heart'); for (let k = 0; k < 4; k++) at(L[4].t0 + .2 + k * .35, 'step'); at(T.cuc, 'creak'); at(T.big + .2, 'heart');
  [T.apr, T.cod, T.acq, T.car].forEach(x => at(x - .05, 'tick')); at(T.cin - .05, 'cash'); at(T.fon, 'heart'); at(T.sch - .1, 'hit'); at(T.sch, 'static'); for (let k = 0; k < CODE.length; k += 2) at(T.sch + k * .065, 'tick'); at(L[7].t0, 'whoosh'); at(wt(L[7], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
