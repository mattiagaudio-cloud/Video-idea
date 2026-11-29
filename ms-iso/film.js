// Matteo vs Sofia — isometric diorama: two little rooms side by side, the camera moves between them. Flat colours, soft shading.
import { clamp, lerp, seg, eo, ei, back, hash, TAU } from '/core/lib.js';
import { chunks, captions } from './tkcap.js';
const W = 1080, H = 1920, CODE = 'B2601M2FCQ7OBC';
const cv = document.getElementById('c'); cv.width = innerWidth || W; cv.height = innerHeight || H;
const SC = cv.width / W, X = cv.getContext('2d');
const A = (t, t0, d = .3) => seg(t, t0, t0 + d);
const wt = (l, re, k = 0) => { const m = l.words.filter(w => re.test(w.w)); return (m[k] || m[0] || l.words[0]).t0; };
const pop = (t, t0, d = .3) => back(A(t, t0, d), 2.4);
const U = 98, C30 = Math.cos(Math.PI / 6), S30 = .5, OX = 710, OY = 1040;
const iso = (x, y, z = 0) => [OX + (x - y) * C30 * U, OY + (x + y) * S30 * U - z * U];
function poly(pts, c) { X.fillStyle = c; X.beginPath(); pts.forEach((p, i) => { const [a, b] = iso(...p); i ? X.lineTo(a, b) : X.moveTo(a, b); }); X.closePath(); X.fill(); }
function box(x, y, z, w, d, h, top, left, right) { poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], top); poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], left); poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], right); }
// rooms: Matteo at x 0..4, Sofia at x 4.6..8.6 (y 0..4)
const ROOMS = { M: { x: -4.3, wall: '#9fb0cf', wall2: '#8394b5', floor: '#d9dfea', floor2: '#c8d0df', rug: '#e8605a' }, S: { x: .3, wall: '#9fd8c6', wall2: '#82c2ae', floor: '#eaf3e4', floor2: '#d8e8cf', rug: '#ffc23a' } };
function room(R, t) { const x = R.x;
  poly([[x, 0, 0], [x + 4, 0, 0], [x + 4, 4, 0], [x, 4, 0]], R.floor); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) poly([[x + i, j, 0], [x + i + 1, j, 0], [x + i + 1, j + 1, 0], [x + i, j + 1, 0]], R.floor2);
  poly([[x, 0, 0], [x, 4, 0], [x, 4, 3], [x, 0, 3]], R.wall2); poly([[x, 0, 0], [x + 4, 0, 0], [x + 4, 0, 3], [x, 0, 3]], R.wall);
  box(x, 4, 0, 4, .15, .25, '#cfc6b8', '#b8ad9c', '#a89c8a');                                                           // floor edge
  poly([[x + 1, 1.2, .01], [x + 3.2, 1.2, .01], [x + 3.2, 3.2, .01], [x + 1, 3.2, .01]], R.rug);
  // the TV on the back wall with GTA 6
  const [a, b] = iso(x + 2, 0, 2.05); X.save(); X.translate(a, b); X.transform(1, -.5 * 0 + .0, 0, 1, 0, 0);
  X.fillStyle = '#16161e'; X.beginPath(); X.moveTo(-C30 * U * 1.15, -S30 * U * 1.15 - 70); X.lineTo(C30 * U * 1.15, S30 * U * 1.15 - 70); X.lineTo(C30 * U * 1.15, S30 * U * 1.15 + 60); X.lineTo(-C30 * U * 1.15, -S30 * U * 1.15 + 60); X.closePath(); X.fill();
  X.save(); X.clip(); const g = X.createLinearGradient(0, -110, 0, 110); g.addColorStop(0, '#5a1b7a'); g.addColorStop(.6, '#ff5d8f'); g.addColorStop(1, '#ff9a4a'); X.fillStyle = g; X.fill();
  X.transform(1, .577, 0, 1, 0, 0); X.font = "54px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#fff6c8'; X.fillText('GTA 6', 0, -10); X.restore(); X.restore();
  box(x + .3, .3, 0, 1, 1.4, .6, '#e7e1d6', '#cfc7b8', '#bdb4a3');                                                     // a shelf
  // window on the left wall
  const wpts = [[x, 1.2, 1.3], [x, 2.6, 1.3], [x, 2.6, 2.4], [x, 1.2, 2.4]]; poly(wpts, '#c8ecff'); poly([[x, 1.85, 1.3], [x, 1.95, 1.3], [x, 1.95, 2.4], [x, 1.85, 2.4]], R.wall2);
}
// a little iso person (drawn as a flat figure at its floor point)
function person(px, py, t, o = {}) { const [a, b] = iso(px, py, 0); const s = o.s || 1; X.save(); X.translate(a, b - (o.jump || 0)); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.18)'; X.beginPath(); X.ellipse(0, 0, 46, 18, 0, 0, TAU); X.fill();
  X.fillStyle = o.pants || '#2b2f45'; X.beginPath(); X.roundRect(-26, -90, 22, 90, 10); X.roundRect(4, -90, 22, 90, 10); X.fill();
  X.fillStyle = o.shirt; X.beginPath(); X.roundRect(-40, -200, 80, 120, 30); X.fill(); X.fillStyle = 'rgba(0,0,0,.12)'; X.beginPath(); X.roundRect(5, -200, 35, 120, [0, 30, 30, 0]); X.fill();
  X.fillStyle = o.shirt; const arm = (sd, ang) => { X.save(); X.translate(sd * 34, -186); X.rotate(ang); X.beginPath(); X.roundRect(-11, 0, 22, 84, 11); X.fill(); X.fillStyle = '#f3c2a0'; X.beginPath(); X.arc(0, 88, 12, 0, TAU); X.fill(); X.restore(); };
  if (o.up) { arm(-1, 2.6); arm(1, -2.6); } else if (o.ctrl) { arm(-1, -.7); arm(1, .7); X.fillStyle = '#3a3d52'; X.beginPath(); X.roundRect(-36, -150, 72, 28, 14); X.fill(); } else { arm(-1, .15); arm(1, -.15); }
  X.fillStyle = '#f3c2a0'; X.beginPath(); X.arc(0, -240, 42, 0, TAU); X.fill(); X.fillStyle = o.hair; X.beginPath(); X.arc(0, -252, 44, Math.PI * 1.05, Math.PI * 1.95); X.fill(); if (o.girl) { X.beginPath(); X.ellipse(48, -250, 14, 32, -.3, 0, TAU); X.fill(); }
  X.fillStyle = '#1d1a24'; for (const sd of [-1, 1]) { X.beginPath(); X.ellipse(sd * 15, -244, 4.5, 6, 0, 0, TAU); X.fill(); } const md = o.mood || 0; X.strokeStyle = '#1d1a24'; X.lineWidth = 4; X.lineCap = 'round'; X.beginPath(); X.moveTo(-12, -222 - md * 3); X.quadraticCurveTo(0, -222 + md * 10, 12, -222 - md * 3); X.stroke();
  X.restore(); }
function coinStack(px, py, n, t, t0) { for (let i = 0; i < n; i++) { const a = A(t, t0 + i * .05, .15); if (a <= 0) continue; const [x, y] = iso(px, py, i * .12 + (1 - eo(a)) * 1.5); X.fillStyle = '#c8901a'; X.beginPath(); X.ellipse(x, y + 6, 30, 15, 0, 0, TAU); X.fill(); X.fillStyle = '#ffc23a'; X.beginPath(); X.ellipse(x, y, 30, 15, 0, 0, TAU); X.fill(); } }
function tag(txt, x, y, a, bg, px = 80) { if (a <= 0) return; const k = back(clamp(a), 2.4); X.save(); X.translate(x, y); X.scale(k, k); X.font = `${px}px 'Lilita One'`; const w = X.measureText(txt).width + px * .8; X.fillStyle = bg; X.beginPath(); X.roundRect(-w / 2, -px * .72, w, px * 1.44, px * .5); X.fill();
  X.fillStyle = 'rgba(0,0,0,.2)'; X.beginPath(); X.moveTo(-14, px * .7); X.lineTo(14, px * .7); X.lineTo(0, px * .7 + 22); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(txt, 0, 4); X.restore(); }
function at(px, py, pz) { return iso(px, py, pz); }
const M = { x: -2.3, y: 2.3 }, S = { x: 2.3, y: 2.3 }, MS = { shirt: '#e8605a', hair: '#2a1d16' }, SS = { shirt: '#ffc23a', hair: '#4a2a18', girl: true };
// camera: the whole diorama, or one room
function cam(t, target, k) { const c0 = [540, 960], z0 = 1, c1 = target === 'M' ? iso(-2.3, 2, 1) : target === 'S' ? iso(2.3, 2, 1) : c0, z1 = target ? 1.45 : 1; const c = [lerp(c0[0], c1[0], k), lerp(c0[1], c1[1], k)], z = lerp(z0, z1, k);
  X.translate(540, 1000); X.scale(z, z); X.translate(-c[0], -c[1]); }
function diorama(t, fn, target = null, k = 0) { X.save(); cam(t, target, k); room(ROOMS.M, t); room(ROOMS.S, t); fn(); X.restore(); }

const P = [
  (t, l) => diorama(t, () => { person(M.x, M.y, t, { ...MS, ctrl: true }); person(S.x, S.y, t, { ...SS, ctrl: true }); }),
  (t, l) => { const ts = wt(l, /ottanta/i), tg = wt(l, /centocinq/i); diorama(t, () => { person(M.x, M.y, t, { ...MS, ctrl: true, mood: t > ts ? -1 : 0 }); person(S.x, S.y, t, { ...SS, up: t > tg, mood: t > tg ? 1 : 0, jump: t > tg ? Math.abs(Math.sin((t - tg) * 8)) * 18 : 0 }); coinStack(S.x + 1, S.y - .6, 8, t, tg);
      const [mx, my] = at(M.x, M.y, 3.6), [sx, sy] = at(S.x, S.y, 3.6); tag('−80 €', mx, my, A(t, ts - .05, .2), '#ff5a5a', 84); tag('+150 €', sx, sy, A(t, tg - .05, .2), '#1fb560', 84); }); },
  (t, l) => { const k = eo(A(t, l.t0 - .15, .5)); diorama(t, () => { person(M.x, M.y, t, { ...MS, mood: -1 }); person(S.x, S.y, t, { ...SS, ctrl: true }); const [x, y] = at(M.x + 1.1, M.y - .2, 0); const a = pop(t, wt(l, /pagato/i) - .2);
      if (a > 0) { X.save(); X.translate(x, y); X.scale(a, a); X.fillStyle = '#2b2f45'; X.beginPath(); X.roundRect(-34, -120, 68, 110, 10); X.fill(); X.fillStyle = '#a6ffcf'; X.fillRect(-26, -110, 52, 34); X.font = "22px 'Lilita One'"; X.fillStyle = '#1b1c26'; X.textAlign = 'center'; X.fillText('79,99', 0, -86); X.restore(); }
      const [mx, my] = at(M.x, M.y, 3.5); tag('MATTEO', mx, my, A(t, wt(l, /matteo/i), .25), '#3b4a6b', 50); tag('−80 €', mx + 150, my + 120, A(t, wt(l, /pieno/i) - .1, .25), '#ff5a5a', 50); }, 'M', k); },
  (t, l) => { const k = eo(A(t, l.t0 - .15, .5)); diorama(t, () => { person(M.x, M.y, t, { ...MS, ctrl: true, mood: -1 }); person(S.x, S.y, t, { ...SS, mood: 1 }); const [sx, sy] = at(S.x, S.y, 3.5); tag('SOFIA', sx, sy, A(t, wt(l, /sofia/i), .25), '#156259', 50);
      const b = pop(t, wt(l, /diversa/i) - .2); if (b > 0) { const [x, y] = at(S.x + .6, S.y, 3.3); X.save(); X.translate(x + 90, y); X.scale(b, b); X.fillStyle = 'rgba(255,230,120,.35)'; X.beginPath(); X.arc(0, 0, 60, 0, TAU); X.fill(); X.fillStyle = '#ffe066'; X.beginPath(); X.arc(0, 0, 34, 0, TAU); X.fill(); X.fillStyle = '#c8c8d0'; X.fillRect(-14, 28, 28, 20); X.restore(); } }, 'S', k); },
  (t, l) => diorama(t, () => { person(M.x, M.y, t, { ...MS, ctrl: true }); person(S.x, S.y, t, { ...SS, mood: 1 }); const [x, y] = at(S.x + .9, S.y - .3, 2.2); const a = pop(t, wt(l, /buddy/i) - .2);
      if (a > 0) { X.save(); X.translate(x, y); X.scale(a, a); X.fillStyle = '#1b1c26'; X.beginPath(); X.roundRect(-62, -110, 124, 220, 20); X.fill(); X.fillStyle = t > wt(l, /amico/i) ? '#2fd16f' : '#2a2f45'; X.beginPath(); X.roundRect(-52, -98, 104, 196, 12); X.fill();
        if (t > wt(l, /amico/i)) { X.strokeStyle = '#fff'; X.lineWidth = 14; X.lineCap = 'round'; X.beginPath(); X.moveTo(-28, 0); X.lineTo(-6, 22); X.lineTo(32, -26); X.stroke(); } else { X.font = "72px 'Lilita One'"; X.fillStyle = '#ffc23a'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('B', 0, -4); } X.restore(); } }, 'S', 1),
  (t, l) => diorama(t, () => { person(M.x, M.y, t, { ...MS, ctrl: true }); person(S.x, S.y, t, { ...SS, up: true, mood: 1 }); coinStack(S.x + 1, S.y - .6, 8, t, wt(l, /ottanta/i)); const [sx, sy] = at(S.x, S.y, 3.5);
      tag('+80 €', sx, sy, A(t, wt(l, /ottanta/i) - .05, .2), '#1fb560', 60); tag('−79,99 €', sx + 10, sy + 120, A(t, wt(l, /settanta/i) - .05, .2), '#ff5a5a', 44); }, 'S', 1),
  (t, l) => diorama(t, () => { person(M.x, M.y, t, { ...MS, ctrl: true }); person(S.x, S.y, t, { ...SS, mood: 1 }); const tc = wt(l, /centesimo/i); if (t > tc - .2) { coinStack(S.x + 1.1, S.y + .5, 1, t, tc - .2); const [x, y] = at(S.x + 1.1, S.y + .5, 1.2); tag('0,01 €', x, y, A(t, tc - .05, .2), '#1b1c26', 44); } }, 'S', 1),
  (t, l) => { const k = 1 - eo(A(t, l.t0 - .15, .5)) * .5; diorama(t, () => { person(M.x, M.y, t, { ...MS, ctrl: true }); person(S.x, S.y, t, { ...SS, mood: 1 }); const tc = wt(l, /codice/i);
      [[S.x - 1.2, S.y + 1], [S.x + 1.2, S.y + 1.1], [S.x + 1.3, S.y - 1]].forEach(([x, y], i) => { const a = pop(t, tc + i * .3); if (a > 0) person(x, y, t, { s: .75 * a, shirt: ['#7b6cff', '#ff6fa8', '#5ad1ff'][i], hair: '#2a1d16' }); }); }, 'S', k); },
  (t, l) => diorama(t, () => { person(M.x, M.y, t, { ...MS, ctrl: true }); const tc = wt(l, /centocinq/i); person(S.x, S.y, t, { ...SS, up: t > tc, mood: 1, jump: t > tc ? Math.abs(Math.sin((t - tc) * 8)) * 18 : 0 });
      [[S.x - 1.2, S.y + 1], [S.x + 1.2, S.y + 1.1], [S.x + 1.3, S.y - 1]].forEach(([x, y], i) => { person(x, y, t, { s: .75, shirt: ['#7b6cff', '#ff6fa8', '#5ad1ff'][i], hair: '#2a1d16', up: t > tc }); const [a, b] = at(x, y, 2.4); tag('+50 €', a, b, A(t, wt(l, /cinquanta/i) + i * .25, .2), '#1fb560', 34); });
      const [sx, sy] = at(S.x, S.y, 3.6); tag('150 €', sx, sy, A(t, tc - .05, .2), '#1fb560', 64); coinStack(S.x + 1, S.y - .6, 12, t, tc - .5); }, 'S', .5),
  (t, l) => diorama(t, () => { person(M.x, M.y, t, { ...MS, ctrl: true, mood: -.5 }); person(S.x, S.y, t, { ...SS, up: true, mood: 1 }); coinStack(S.x + 1, S.y - .6, 12, t, -9);
      const [mx, my] = at(M.x, M.y, 3.6), [sx, sy] = at(S.x, S.y, 3.6); tag('MATTEO', mx, my, 1, '#3b4a6b', 50); tag('SOFIA', sx, sy, 1, '#156259', 50); tag('+150 €', sx, sy + 110, A(t, wt(l, /centocinq/i) - .05, .2), '#1fb560', 64); }),
  (t, l) => { diorama(t, () => { person(M.x, M.y, t, { ...MS, mood: -.5 }); person(S.x, S.y, t, { ...SS, mood: 1 }); const [mx, my] = at(M.x, M.y, 3.6), [sx, sy] = at(S.x, S.y, 3.6); tag('−80 €', mx, my, 1, '#ff5a5a', 60); tag('+150 €', sx, sy, 1, '#1fb560', 60); });
      const k = pop(t, l.t0); if (k > 0) { X.save(); X.translate(540, 1500); X.scale(k, k); X.fillStyle = '#1b1c26'; X.beginPath(); X.arc(0, 0, 130, 0, TAU); X.fill(); X.font = "92px 'Lilita One'"; X.fillStyle = '#ffd23a'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('E TU?', 0, 6); X.restore(); } },
  (t, l) => { diorama(t, () => { person(M.x, M.y, t, { ...MS }); person(S.x, S.y, t, { ...SS, up: true, mood: 1 }); }); const a = A(t, l.t0, .3); X.save(); X.globalAlpha = a; X.translate(540, 560); X.fillStyle = '#ffffff'; X.beginPath(); X.roundRect(-490, -120, 980, 240, 34); X.fill();
      X.font = "34px 'Lilita One'"; X.fillStyle = '#7a7f95'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('CODICE AMICO', 0, -70); X.font = "700 84px 'JB Mono'"; X.fillStyle = '#1b1c26'; const cw = 60, x0 = -(CODE.length - 1) * cw / 2; for (let i = 0; i < CODE.length; i++) { const k = A(t, l.t0 + .1 + i * .07, .12); if (k <= 0) continue; X.globalAlpha = a * k; X.fillText(CODE[i], x0 + i * cw, 28); } X.restore();
      tag('LINK IN BIO ↑', 540, 1500, A(t, wt(l, /link/i) - .1, .25), '#1fb560', 80); },
];

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2b2d4a'); g.addColorStop(1, '#4b3b6b'); X.fillStyle = g; X.fillRect(0, 0, W, H);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    P[i](t, L[i]);
    captions(X, t, CH, { y: 230 });
    if (t < .12) { X.fillStyle = `rgba(255,255,255,${.5 * (1 - t / .12)})`; X.fillRect(0, 0, W, H); }
  }
  const EV = [{ t: 0, type: 'zap' }, { t: .05, type: 'pop' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at2 = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at2(1, /ottanta/i, 'snap'); at2(1, /centocinq/i, 'cash'); at2(2, /pagato/i, 'click'); at2(3, /diversa/i, 'ding'); at2(4, /buddy/i, 'pop'); at2(4, /amico/i, 'ding'); at2(5, /ottanta/i, 'cash'); at2(6, /centesimo/i, 'ting');
  for (let i = 0; i < 3; i++) at2(7, /codice/i, 'pop', i * .3); for (let i = 0; i < 3; i++) at2(8, /cinquanta/i, 'coin', i * .25); at2(8, /centocinq/i, 'cash'); at2(10, /tu/i, 'boing'); at2(11, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
