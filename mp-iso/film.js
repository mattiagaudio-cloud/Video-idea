// "3 cose che avrei voluto sapere a 18 anni" — isometric diorama: Luca's bedroom as a tabletop model, objects pop into the room.
import { clamp, lerp, seg, eo, ei, back, hash, TAU } from '/core/lib.js';
import { chunks, captions } from './tkcap.js';
const W = 1080, H = 1920, CODE = 'B2601M2FCQ7OBC';
const cv = document.getElementById('c'); cv.width = innerWidth || W; cv.height = innerHeight || H;
const SC = cv.width / W, X = cv.getContext('2d');
const A = (t, t0, d = .3) => seg(t, t0, t0 + d);
const pop = (t, t0, d = .3) => back(A(t, t0, d), 2.4);
const wt = (l, re, k = 0) => { const m = l.words.filter(w => re.test(w.w)); return (m[k] || m[0] || l.words[0]).t0; };
const U = 130, C30 = Math.cos(Math.PI / 6), S30 = .5, OX = 540, OY = 930;
const iso = (x, y, z = 0) => [OX + (x - y) * C30 * U, OY + (x + y) * S30 * U - z * U];
function poly(pts, c) { X.fillStyle = c; X.beginPath(); pts.forEach((p, i) => { const [a, b] = iso(...p); i ? X.lineTo(a, b) : X.moveTo(a, b); }); X.closePath(); X.fill(); }
function box(x, y, z, w, d, h, top, left, right) { poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], top); poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], left); poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], right); }
function rr(x, y, w, h, r, c) { X.fillStyle = c; X.beginPath(); X.roundRect(x, y, w, h, r); X.fill(); }
function circle(x, y, r, c) { X.fillStyle = c; X.beginPath(); X.arc(x, y, r, 0, TAU); X.fill(); }
function txt(s, x, y, px, c) { X.font = `${px}px 'Lilita One'`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = c; X.fillText(s, x, y); }
const INK = '#2b2440', GREEN = '#1fb560', RED = '#ff5a5a';

function room(t) {
  poly([[0, 0, 0], [4, 0, 0], [4, 4, 0], [0, 4, 0]], '#e9dcc8'); for (let i = 0; i < 8; i++) poly([[i * .5, 0, .001], [i * .5 + .04, 0, .001], [i * .5 + .04, 4, .001], [i * .5, 4, .001]], '#ddcdb5');   // wooden floor
  poly([[0, 0, 0], [0, 4, 0], [0, 4, 3], [0, 0, 3]], '#9fd2c8'); poly([[0, 0, 0], [4, 0, 0], [4, 0, 3], [0, 0, 3]], '#b9e2da');
  box(0, 4, 0, 4, .12, .2, '#d6c6ad', '#c2b093', '#b19e80'); box(4, 0, 0, .12, 4.12, .2, '#d6c6ad', '#c2b093', '#b19e80');
  poly([[0, 1.2, 1.3], [0, 2.7, 1.3], [0, 2.7, 2.5], [0, 1.2, 2.5]], '#dff4ff'); poly([[0, 1.9, 1.3], [0, 2, 1.3], [0, 2, 2.5], [0, 1.9, 2.5]], '#9fd2c8');                       // window
  poly([[1.1, 0, 1.4], [2.2, 0, 1.4], [2.2, 0, 2.5], [1.1, 0, 2.5]], '#ff8fb1'); poly([[1.3, 0, 1.6], [2, 0, 1.6], [2, 0, 2.3], [1.3, 0, 2.3]], '#ffd23a');                     // poster
  box(2.7, .15, 0, 1.2, 2.1, .45, '#ffffff', '#e6e6ee', '#d6d6e2'); box(2.8, .2, .45, 1, .6, .15, '#ffe9a8', '#f2d98c', '#e8cc7c'); poly([[2.7, 1.1, .46], [3.9, 1.1, .46], [3.9, 2.25, .46], [2.7, 2.25, .46]], '#7fb6ff');   // bed
  box(.2, .3, 0, .9, 1.6, .8, '#c98b6b', '#b57a5c', '#a46c50'); box(.35, .5, .8, .5, .6, .4, '#2b2440', '#22203a', '#1b192e');                                            // desk + screen
  box(.3, 3.1, 0, .6, .6, .45, '#e58a5a', '#d17a4c', '#bf6c40'); const [px, py] = iso(.6, 3.4, .45); circle(px, py - 40, 50, '#7ccf8a');                                       // plant
}
function person(px, py, t, o = {}) { const [a, b] = iso(px, py, 0); const s = (o.s || 1) * 1.5; X.save(); X.translate(a, b - (o.jump || 0)); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.15)'; X.beginPath(); X.ellipse(0, 0, 46, 18, 0, 0, TAU); X.fill();
  X.fillStyle = o.pants || '#34405f'; X.beginPath(); X.roundRect(-26, -90, 22, 90, 10); X.roundRect(4, -90, 22, 90, 10); X.fill();
  X.fillStyle = o.shirt || '#ffc23a'; X.beginPath(); X.roundRect(-40, -200, 80, 120, 30); X.fill(); X.fillStyle = 'rgba(0,0,0,.1)'; X.beginPath(); X.roundRect(5, -200, 35, 120, [0, 30, 30, 0]); X.fill();
  X.fillStyle = o.shirt || '#ffc23a'; const arm = (sd, ang) => { X.save(); X.translate(sd * 34, -186); X.rotate(ang); X.beginPath(); X.roundRect(-11, 0, 22, 84, 11); X.fill(); X.fillStyle = '#f3c2a0'; X.beginPath(); X.arc(0, 88, 12, 0, TAU); X.fill(); X.restore(); };
  const ar = o.arms || 'down'; if (ar === 'up') { arm(-1, 2.6); arm(1, -2.6); } else if (ar === 'shrug') { arm(-1, 1.1); arm(1, -1.1); } else if (ar === 'wave') { arm(-1, .15); arm(1, -2.4 + Math.sin(t * 10) * .3); } else { arm(-1, .15); arm(1, -.15); }
  X.fillStyle = '#f3c2a0'; X.beginPath(); X.arc(0, -240, 42, 0, TAU); X.fill(); X.fillStyle = o.hair || '#5a3524'; X.beginPath(); X.arc(0, -252, 44, Math.PI * 1.05, Math.PI * 1.95); X.fill(); X.beginPath(); X.arc(-10, -282, 18, 0, TAU); X.arc(14, -284, 16, 0, TAU); X.fill();
  const blink = Math.floor(t * 12) % 41 < 2; X.fillStyle = INK; for (const sd of [-1, 1]) { X.beginPath(); X.ellipse(sd * 15, -244, 4.5, blink ? 1 : 6, 0, 0, TAU); X.fill(); } const md = o.mood ?? .6; X.strokeStyle = INK; X.lineWidth = 4; X.lineCap = 'round'; X.beginPath(); X.moveTo(-12, -222 - md * 3); X.quadraticCurveTo(0, -222 + md * 10, 12, -222 - md * 3); X.stroke();
  X.restore(); }
function tag(s, x, y, a, bg, px = 80, fg = '#fff') { if (a <= 0) return; const k = back(clamp(a), 2.4); X.save(); X.translate(x, y); X.scale(k, k); X.font = `${px}px 'Lilita One'`; const w = X.measureText(s).width + px * .8; X.fillStyle = 'rgba(0,0,0,.15)'; X.beginPath(); X.roundRect(-w / 2 + 6, -px * .72 + 10, w, px * 1.44, px * .5); X.fill(); rr(-w / 2, -px * .72, w, px * 1.44, px * .5, bg); txt(s, 0, 4, px, fg); X.restore(); }
function badge(n, a) { if (a <= 0) return; const k = back(clamp(a), 2.6); X.save(); X.translate(150, 470); X.scale(k, k); circle(0, 0, 80, '#ffd23a'); circle(0, 0, 66, '#ffe78a'); txt(String(n), 0, 6, 100, INK); X.restore(); }
function coinAt(x, y, r, spin = 0) { const sx = Math.abs(Math.cos(spin)) * .85 + .15; X.save(); X.translate(x, y); X.scale(sx, 1); circle(0, 0, r, '#ffc23a'); circle(0, 0, r * .76, '#ffd86a'); if (sx > .5) txt('€', 0, 3, r, '#d99a1a'); X.restore(); }
function stack(px, py, n, t, t0) { for (let i = 0; i < n; i++) { const a = A(t, t0 + i * .05, .15); if (a <= 0) continue; const [x, y] = iso(px, py, i * .1 + (1 - eo(a)) * 1.5); X.fillStyle = '#d99a1a'; X.beginPath(); X.ellipse(x, y + 7, 36, 18, 0, 0, TAU); X.fill(); X.fillStyle = '#ffc23a'; X.beginPath(); X.ellipse(x, y, 36, 18, 0, 0, TAU); X.fill(); } }
function cake(px, py, a, t) { if (a <= 0) return; const [x, y] = iso(px, py, 0); const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(k, k); X.fillStyle = '#ff9ec0'; X.fillRect(-90, -110, 180, 90); X.beginPath(); X.ellipse(0, -20, 90, 40, 0, 0, Math.PI); X.fill(); X.fillStyle = '#ffffff'; X.beginPath(); X.ellipse(0, -110, 90, 40, 0, 0, TAU); X.fill();
  txt('18', 0, -66, 56, '#c2426f'); for (const cx of [-30, 30]) { rr(cx - 7, -190, 14, 70, 5, '#7fd6ff'); X.fillStyle = '#ffb02e'; X.beginPath(); X.ellipse(cx + Math.sin(t * 20 + cx) * 3, -205, 9, 18, 0, 0, TAU); X.fill(); } X.restore(); }
function piggy(px, py, a) { if (a <= 0) return; const [x, y] = iso(px, py, 0); const k = back(clamp(a), 2.2); X.save(); X.translate(x, y - 90); X.scale(k * .8, k * .8); X.fillStyle = '#ff9ec0'; X.beginPath(); X.ellipse(0, 0, 130, 100, 0, 0, TAU); X.fill(); X.beginPath(); X.ellipse(125, -10, 34, 30, 0, 0, TAU); X.fill(); X.fillStyle = '#e57aa0'; X.beginPath(); X.arc(117, -12, 5, 0, TAU); X.arc(135, -12, 5, 0, TAU); X.fill();
  X.fillStyle = '#ff9ec0'; for (const lx of [-70, -20, 40, 90]) X.fillRect(lx - 14, 70, 28, 44); X.beginPath(); X.moveTo(50, -90); X.lineTo(85, -135); X.lineTo(95, -80); X.fill(); X.fillStyle = INK; X.beginPath(); X.arc(55, -30, 8, 0, TAU); X.fill(); rr(-36, -104, 72, 12, 6, '#c2426f'); X.restore(); }
function walletMoth(px, py, a, t, t0) { if (a <= 0) return; const [x, y] = iso(px, py, 0); X.save(); X.translate(x, y - 50); rr(-100, -70, 200, 140, 22, '#8a5a3c'); rr(-90, -110, 180, 50, 16, '#a8754f'); X.restore(); if (t > t0) { const u = t - t0; X.save(); X.translate(x + Math.sin(u * 3) * 120, y - 160 - u * 140); const f = Math.sin(t * 30) * .6; X.fillStyle = '#b8b0c8'; for (const sd of [-1, 1]) { X.save(); X.scale(sd, 1); X.rotate(f); X.beginPath(); X.ellipse(26, -8, 30, 18, -.4, 0, TAU); X.fill(); X.restore(); } X.fillStyle = INK; X.beginPath(); X.ellipse(0, 0, 8, 18, 0, 0, TAU); X.fill(); X.restore(); } }
function panel(x, y, s, a, fn) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.fillStyle = 'rgba(0,0,0,.15)'; X.beginPath(); X.roundRect(-150, -270, 320, 560, 50); X.fill(); rr(-160, -280, 320, 560, 50, INK); rr(-140, -250, 280, 500, 32, '#f7f5ff'); fn && fn(); X.restore(); }
function appIcon(x, y, c, g, cross) { rr(x - 55, y - 55, 110, 110, 28, c); txt(g, x, y + 4, 64, '#fff'); if (cross > 0) { X.save(); X.strokeStyle = RED; X.lineWidth = 16; X.lineCap = 'round'; X.beginPath(); X.moveTo(x - 65, y - 65); X.lineTo(x - 65 + 130 * eo(cross), y - 65 + 130 * eo(cross)); X.stroke(); X.restore(); } }
function bankModel(px, py, a) { if (a <= 0) return; const k = clamp(a); box(px, py, 0, 1.2, 1.2, .2 * k, '#f4efe3', '#d8d0bf', '#c9c0ad'); for (let i = 0; i < 3; i++) box(px + .1 + i * .4, py + 1, .2, .18, .18, .9 * k, '#ffffff', '#e8e1d2', '#d8d0bf'); box(px, py, 1.1 * k, 1.2, 1.2, .25 * k, '#e8e1d2', '#d8d0bf', '#c9c0ad');
  const [x, y] = iso(px + .6, py + .6, 1.35 * k + .4); if (k >= 1) { X.fillStyle = '#e8e1d2'; X.beginPath(); X.moveTo(x - 110, y + 40); X.lineTo(x, y - 30); X.lineTo(x + 110, y + 40); X.fill(); } }
function bankCard(x, y, s, a) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(-.12); rr(-150, -95, 300, 190, 22, '#4a6cf7'); rr(-110, -45, 56, 42, 8, '#ffd23a'); X.restore(); }
function codeCard(x, y, s, a, t, t0 = -9) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.fillStyle = 'rgba(0,0,0,.15)'; X.beginPath(); X.roundRect(-480, -105, 980, 230, 30); X.fill(); rr(-490, -115, 980, 230, 30, '#ffffff');
  txt('CODICE AMICO', 0, -64, 32, '#9a8fb0'); X.font = "700 84px 'JB Mono'"; X.fillStyle = INK; X.textAlign = 'center'; X.textBaseline = 'middle'; const cw = 60, x0 = -(CODE.length - 1) * cw / 2; for (let i = 0; i < CODE.length; i++) { if (t < t0 + i * .05) break; X.fillText(CODE[i], x0 + i * cw, 28); } X.restore(); }
function confetti(t, t0) { if (t < t0) return; for (let i = 0; i < 40; i++) { const u = (t - t0) * .9 + hash(i) * .2, x = 540 + (hash(i + 1) - .5) * 1100 * Math.min(1, u * 2), y = 300 + u * 900 + hash(i + 2) * 200; X.save(); X.translate(x, y); X.rotate(t * 6 + i); X.fillStyle = ['#ff5d8f', '#ffd23a', '#1fb560', '#7fd6ff'][i % 4]; X.fillRect(-8, -4, 16, 8); X.restore(); } }
// camera: whole room or a closer look at a point of the room
function cam(t, k, cx, cy, z) { X.translate(540, 1000); X.scale(lerp(1, z, k), lerp(1, z, k)); X.translate(-lerp(540, cx, k), -lerp(1000, cy, k)); }
const ME = [2.1, 2.4];

const P = [
  (t, l) => { X.save(); cam(t, 1 - eo(A(t, 0, .5)), 600, 1100, 1.35); room(t); person(...ME, t, { arms: 'wave', mood: 1 }); cake(3.6, 2.6, A(t, -.2, .3), t); X.restore(); confetti(t, 0); tag('18 ANNI', 700, 640, A(t, wt(l, /diciotto/i) - .1, .25), '#ff5d8f', 90); },
  (t, l) => { const ta = wt(l, /arrivano/i); X.save(); cam(t, eo(A(t, l.t0 - .15, .5)), 620, 1100, 1.3); room(t); piggy(3, 3.2, pop(t, l.t0)); person(...ME, t, {}); X.restore();
      if (t > ta - .3) for (let i = 0; i < 5; i++) { const u = clamp((t - ta + .3) * 1.6 - i * .15); if (u > 0 && u < 1) coinAt(lerp(400, 760, u), lerp(700, 1120, u) - Math.sin(u * Math.PI) * 160, 34, t * 8 + i); } badge(1, A(t, l.t0 - .1, .25)); },
  (t, l) => { X.save(); cam(t, 1, 620, 1100, 1.3); room(t); walletMoth(3, 3.2, 1, t, l.t0 + .2); person(...ME, t, { mood: -.8 }); X.restore(); badge(1, 1); },
  (t, l) => { X.save(); room(t); person(...ME, t, {}); X.restore(); const tu = wt(l, /usi/i); panel(540, 1000, 1.1, A(t, l.t0, .3), () => { appIcon(-70, -110, '#ff5d8f', '♪', 0); appIcon(70, -110, '#ff3b3b', '▶', 0); appIcon(-70, 40, '#1fb560', '+', A(t, tu - .1, .3)); appIcon(70, 40, '#7b6cff', '★', 0); });
      tag('−9,99 €/mese', 540, 1420, A(t, tu, .25), RED, 60); badge(2, A(t, l.t0 - .1, .25)); },
  (t, l) => { const tp = wt(l, /pagano/i); X.save(); room(t); bankModel(2.7, 2.6, A(t, wt(l, /banche/i) - .2, .5)); person(1.6, 2.6, t, { arms: t > tp + .5 ? 'up' : 'down', mood: 1 }); X.restore(); const [bx, by] = iso(3.3, 3.2, 1.5), [mx, my] = iso(1.6, 2.6, 2.4);
      if (t > tp) for (let i = 0; i < 6; i++) { const u = clamp((t - tp) * 1.4 - i * .12); if (u > 0 && u < 1) coinAt(lerp(bx, mx, u), lerp(by, my, u) - Math.sin(u * Math.PI) * 160, 30, t * 8 + i); } badge(3, A(t, l.t0 - .1, .25)); },
  (t, l) => { const tb = wt(l, /buddy/i), tc = wt(l, /codice/i), td = wt(l, /dieci/i), to = wt(l, /ottanta/i); X.save(); room(t); person(...ME, t, { arms: t > to ? 'up' : 'down', mood: 1, jump: t > to ? Math.abs(Math.sin((t - to) * 8)) * 22 : 0 }); if (t > to) stack(1, 3, 10, t, to); X.restore();
      if (t < to) { panel(780, 980, .8, A(t, tb - .3, .3), () => { rr(-80, -150, 160, 160, 40, '#ffc23a'); txt('B', 0, -66, 120, INK); if (t > tc + .5) { X.save(); X.globalAlpha = A(t, tc + .5, .3); rr(-120, 40, 240, 110, 24, '#c8f0da'); txt('✓', 0, 96, 80, GREEN); X.restore(); } }); bankCard(300, 1180, .7, A(t, td - .4, .3)); tag('MIN. 10 €', 300, 1040, A(t, td - .1, .25), '#ffffff', 56, INK); if (t > tc) codeCard(540, 640, .7, A(t, tc, .25), t); }
      tag('+80 €', 540, 700, A(t, to - .05, .25), GREEN, 140); },
  (t, l) => { const ti = wt(l, /amici/i), tc = wt(l, /cinquanta/i); X.save(); room(t); person(...ME, t, { arms: 'up', mood: 1 }); [[1, 1.4, '#9b8cff'], [3.2, 2.7, '#ff8fb1'], [1.2, 3.3, '#6fd3c1']].forEach(([x, y, c], i) => { const a = pop(t, ti + i * .25 - .2); if (a > 0) person(x, y, t, { s: .8 * a, shirt: c, hair: '#2a1d16', arms: 'wave' }); }); X.restore();
      [[1, 1.4], [3.2, 2.7], [1.2, 3.3]].forEach(([x, y], i) => { const [a, b] = iso(x, y, 2.7); tag('+50 €', a, b, A(t, tc + i * .22, .2), GREEN, 50); }); },
  (t, l) => { const to = wt(l, /ottanta/i); X.save(); cam(t, eo(A(t, l.t0 - .15, .5)), 600, 1050, 1.35); room(t); person(...ME, t, { arms: t < to ? 'shrug' : 'up', mood: t < to ? 0 : 1 }); if (t > to) stack(3, 3.2, 8, t, to); X.restore(); tag('80 € = 80 €', 540, 680, A(t, to - .1, .25), GREEN, 100); },
  (t, l) => { X.save(); room(t); person(...ME, t, { arms: 'wave', mood: 1 }); X.restore(); codeCard(540, 640, 1, A(t, l.t0, .3), t, l.t0); tag('LINK IN BIO ↑', 540, 880, A(t, wt(l, /link/i) - .1, .25), GREEN, 84); },
];
function mini(t, i) { if (i < 6 || i === 8) return; codeCard(560, 345, .5, 1, t); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#fff4ea'); g.addColorStop(1, '#ffe2cc'); X.fillStyle = g; X.fillRect(0, 0, W, H);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    P[i](t, L[i]); mini(t, i); captions(X, t, CH, { y: 215, stroke: '#2b2440' });
    if (t < .12) { X.fillStyle = `rgba(255,255,255,${.6 * (1 - t / .12)})`; X.fillRect(0, 0, W, H); }
  }
  const EV = [{ t: 0, type: 'pop' }, { t: .05, type: 'ding' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(1, /uno/i, 'boing'); for (let i = 0; i < 5; i++) at(1, /arrivano/i, 'coin', -.2 + i * .1); at(2, /mai/i, 'boing'); at(3, /due/i, 'boing'); at(3, /usi/i, 'snap'); at(4, /tre/i, 'boing'); at(4, /pagano/i, 'cash');
  at(5, /buddy/i, 'pop'); at(5, /codice/i, 'ding'); at(5, /dieci/i, 'pop'); at(5, /ottanta/i, 'cash'); for (let i = 0; i < 3; i++) at(6, /amici/i, 'pop', i * .25); for (let i = 0; i < 3; i++) at(6, /cinquanta/i, 'coin', i * .22); at(7, /ottanta/i, 'ding'); at(8, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
