// "Ti regalo 80 €? Pensi a una truffa." — paper cut-out stop-motion: cardboard pieces with soft shadows, 8 fps wobble.
import { clamp, lerp, seg, eo, back, hash, TAU } from '/core/lib.js';
import { chunks, captions } from './tkcap.js';
const W = 1080, H = 1920, CODE = 'B2601M2FCQ7OBC';
const cv = document.getElementById('c'); cv.width = innerWidth || W; cv.height = innerHeight || H;
const SC = cv.width / W, X = cv.getContext('2d');
const A = (t, t0, d = .3) => seg(t, t0, t0 + d);
const wt = (l, re, k = 0) => { const m = l.words.filter(w => re.test(w.w)); return (m[k] || m[0] || l.words[0]).t0; };
const INK = '#3a2e2a', GREEN = '#2fae66', RED = '#e8524a', GROUND = 1330;
const step = t => Math.floor(t * 8);                                         // stop-motion clock
const jit = (t, id, a = 1) => (hash(step(t) * 13 + id * 7) - .5) * a;
function shade(on = true) { X.shadowColor = on ? 'rgba(60,40,20,.28)' : 'transparent'; X.shadowOffsetX = on ? 5 : 0; X.shadowOffsetY = on ? 9 : 0; X.shadowBlur = on ? 8 : 0; }
// a paper piece: slides in from below with a little overshoot, wobbles at 8 fps
function piece(id, x, y, a, t, fn, s = 1) { if (a <= 0) return; const k = clamp(a), q = Math.floor(k * 6) / 6; X.save(); X.translate(x + jit(t, id, 4), y + (1 - eo(q)) * 260 + jit(t, id + 1, 3)); X.rotate(jit(t, id + 2, .035) + (1 - q) * .3); X.scale(s, s); X.globalAlpha = Math.min(1, k * 3); shade(); fn(); X.restore(); }
function blob(pts, c) { X.fillStyle = c; X.beginPath(); pts.forEach(([a, b], i) => i ? X.lineTo(a, b) : X.moveTo(a, b)); X.closePath(); X.fill(); }
function rr(x, y, w, h, r, c) { X.fillStyle = c; X.beginPath(); X.roundRect(x, y, w, h, r); X.fill(); }
function circ(x, y, r, c) { X.fillStyle = c; X.beginPath(); X.arc(x, y, r, 0, TAU); X.fill(); }
function txt(s, x, y, px, c, f = 'Lilita One') { X.font = `${px}px '${f}'`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = c; X.fillText(s, x, y); }

let TEX; function paperTex() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.fillStyle = '#f3e6cf'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${hash(i) > .5 ? '255,255,255' : '120,90,50'},${.05 + hash(i + 3) * .06})`; g.fillRect(hash(i + 1) * W, hash(i + 2) * H, 2 + hash(i + 4) * 3, 1 + hash(i + 5) * 2); }
  g.fillStyle = '#d9b98f'; g.beginPath(); g.moveTo(0, GROUND); for (let x = 0; x <= W; x += 60) g.lineTo(x, GROUND + Math.sin(x * .02) * 10); g.lineTo(W, H); g.lineTo(0, H); g.fill(); return c; }
function cloud(x, y, s, t, id) { X.save(); X.translate(x + Math.sin(t * .3 + id) * 30, y); X.scale(s, s); shade(); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(-60, 10, 50, 0, TAU); X.arc(0, -20, 70, 0, TAU); X.arc(70, 10, 50, 0, TAU); X.fill(); X.restore(); }
function bg(t) { X.drawImage(TEX, 0, 0); cloud(220, 560, .8, t, 0); cloud(860, 470, .6, t, 2); }

// paper person: body trapezoid, round head, stub arms
function kid(x, t, o = {}) { const s = o.s || 1, a = o.a ?? 1; piece(o.id || 1, x, GROUND - (o.jump || 0), a, t, () => {
  X.fillStyle = 'rgba(60,40,20,.18)'; shade(false); X.beginPath(); X.ellipse(0, 0, 70, 14, 0, 0, TAU); X.fill(); shade();
  rr(-38, -110, 30, 110, 12, o.pants || '#4b5a8a'); rr(8, -110, 30, 110, 12, o.pants || '#4b5a8a');
  blob([[-62, -100], [62, -100], [48, -270], [-48, -270]], o.shirt || '#f2a33a');
  const arm = (sd, ang) => { X.save(); X.translate(sd * 50, -255); X.rotate(ang); rr(-14, 0, 28, 110, 14, o.shirt || '#f2a33a'); circ(0, 112, 16, '#f0c09c'); X.restore(); };
  const ar = o.arms || 'down'; if (ar === 'up') { arm(-1, 2.6); arm(1, -2.6); } else if (ar === 'give') { arm(-1, .2); arm(1, -1.4); } else if (ar === 'think') { arm(-1, .2); arm(1, -2.9); } else { arm(-1, .25); arm(1, -.25); }
  circ(0, -330, 62, '#f0c09c'); X.fillStyle = o.hair || '#6b3e26'; X.beginPath(); X.arc(0, -340, 64, Math.PI * 1.02, Math.PI * 1.98); X.fill();
  shade(false); const md = o.mood ?? .6; X.fillStyle = INK; for (const sd of [-1, 1]) { X.beginPath(); X.arc(sd * 22, -330, 7, 0, TAU); X.fill(); }
  if (o.sus) { X.fillRect(-36, -352, 26, 6); X.fillRect(12, -348, 26, 6); } X.strokeStyle = INK; X.lineWidth = 5; X.lineCap = 'round'; X.beginPath(); X.moveTo(-18, -300 - md * 4); X.quadraticCurveTo(0, -300 + md * 12, 18, -300 - md * 4); X.stroke();
  if (o.label) { shade(); rr(-46, -205, 92, 50, 14, '#fff'); shade(false); txt(o.label, 0, -178, 34, INK); }
  if (o.hat) { shade(); rr(-70, -392, 140, 22, 8, INK); rr(-46, -460, 92, 76, 10, INK); }
}, s); }
function note(x, y, s, a, t, id, label = '80 €') { piece(id, x, y, a, t, () => { rr(-130, -70, 260, 140, 12, '#9fd8a8'); X.strokeStyle = '#5fae70'; X.lineWidth = 6; shade(false); X.beginPath(); X.roundRect(-112, -52, 224, 104, 8); X.stroke(); txt(label, 0, 4, 64, '#2a6a3a'); }, s); }
function warnSign(x, y, a, t) { piece(30, x, y, a, t, () => { blob([[0, -130], [140, 110], [-140, 110]], RED); shade(false); blob([[0, -90], [104, 88], [-104, 88]], '#ffe6c8'); txt('!', 0, 30, 130, RED); }); }
function bulb(x, y, a, t) { piece(31, x, y, a, t, () => { circ(0, 0, 80, '#ffd84a'); rr(-34, 70, 68, 50, 10, '#a9a39a'); shade(false); for (let i = 0; i < 8; i++) { X.save(); X.rotate(i * TAU / 8); rr(-7, -150, 14, 46, 7, '#ffbf2a'); X.restore(); } }); }
function bank(x, y, a, t) { piece(32, x, y, a, t, () => { blob([[-170, -150], [0, -260], [170, -150]], '#c7d3e6'); rr(-170, -150, 340, 30, 6, '#aebdd6'); for (let i = 0; i < 4; i++) rr(-140 + i * 84, -112, 40, 190, 8, '#ffffff'); rr(-190, 80, 380, 36, 8, '#aebdd6'); shade(false); txt('BANCA', 0, -176, 36, '#4b5a8a'); }); }
function billboard(x, y, a, t, cut = 0) { piece(33, x, y, a, t, () => { rr(-16, 40, 32, 230, 6, '#8a6a4a'); rr(-180, -150, 360, 210, 16, '#ff8fb1'); shade(false); txt('PUBBLICITÀ', 0, -50, 56, '#ffffff');
  if (cut > 0) { shade(); X.save(); X.rotate(-.5); rr(-220 * eo(cut), -24, 440 * eo(cut), 48, 6, RED); X.restore(); X.save(); X.rotate(.5); rr(-220 * eo(cut), -24, 440 * eo(cut), 48, 6, RED); X.restore(); } }); }
function coin(x, y, r, t, i) { X.save(); X.translate(x, y); X.scale(Math.abs(Math.cos(step(t) * .7 + i)) * .8 + .2, 1); shade(); circ(0, 0, r, '#f4b92e'); shade(false); circ(0, 0, r * .74, '#ffd45e'); txt('€', 0, 3, r, '#c98a12'); X.restore(); }
function flow(x0, y0, x1, y1, t, t0, n = 6) { if (t < t0) return; for (let i = 0; i < n; i++) { const u = (Math.floor(((t - t0) * .8 + i / n) * 24) / 24) % 1; coin(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * Math.PI) * 160, 30, t, i); } }
function phone(x, y, a, t, fn) { piece(34, x, y, a, t, () => { rr(-160, -290, 320, 580, 44, INK); shade(false); rr(-140, -260, 280, 520, 30, '#fffaf0'); fn && fn(); }); }
function card(x, y, a, t) { piece(35, x, y, a, t, () => { X.rotate(-.12); rr(-150, -95, 300, 190, 20, '#4a6cf7'); shade(false); rr(-112, -45, 56, 42, 8, '#ffd23a'); rr(-112, 40, 180, 12, 6, 'rgba(255,255,255,.6)'); }); }
function tag(s, x, y, a, t, id, bg, px = 70, fg = '#fff') { piece(id, x, y, a, t, () => { X.font = `${px}px 'Lilita One'`; const w = X.measureText(s).width + px * .9; rr(-w / 2, -px * .72, w, px * 1.44, px * .3, bg); shade(false); txt(s, 0, 4, px, fg); }); }
function stamp(s, x, y, a) { if (a <= 0) return; const k = clamp(a), sc = lerp(2.2, 1, eo(k)); X.save(); X.translate(x, y); X.rotate(-.14); X.scale(sc, sc); X.globalAlpha = Math.min(1, k * 2); X.strokeStyle = GREEN; X.lineWidth = 12; X.beginPath(); X.roundRect(-330, -80, 660, 160, 20); X.stroke(); txt(s, 0, 6, 92, GREEN); X.restore(); }
function codeCard(x, y, s, a, t, t0 = -9) { piece(36, x, y, a, t, () => { rr(-490, -115, 980, 230, 26, '#ffffff'); shade(false); txt('CODICE AMICO', 0, -64, 32, '#a08c78');
  X.font = "700 84px 'JB Mono'"; X.fillStyle = INK; X.textAlign = 'center'; X.textBaseline = 'middle'; const cw = 60, x0 = -(CODE.length - 1) * cw / 2; for (let i = 0; i < CODE.length; i++) { if (t < t0 + i * .05) break; X.fillText(CODE[i], x0 + i * cw, 28); } }, s); }
function bills(x, n, t, t0) { for (let i = 0; i < n; i++) note(x + jit(0, i, 30), GROUND - 40 - i * 26, .6, A(t, t0 + i * .08, .2), t, 60 + i, '€'); }

const P = [
  (t, l) => { const tt = wt(l, /truffa/i); kid(300, t, { id: 1, label: 'TU', sus: t > tt - .1, mood: t > tt - .1 ? -.6 : .3 }); kid(790, t, { id: 2, shirt: '#7b6cb0', pants: '#3a3550', hair: '#2a1d16', hat: true, arms: 'give', mood: 1, label: '?' });
      note(555, 1110, .75, A(t, -.2, .3), t, 3); warnSign(540, 640, A(t, tt - .1, .3), t); if (t > tt - .1 && t < tt + .15) { X.fillStyle = 'rgba(232,82,74,.16)'; X.fillRect(0, 0, W, H); } },
  (t, l) => { const tc = wt(l, /capito/i); kid(540, t, { id: 1, label: 'TU', arms: t > tc ? 'think' : 'down', mood: t > tc ? 1 : -.3 }); bulb(540, 720, A(t, tc - .1, .35), t); },
  (t, l) => { bank(270, 1140, A(t, wt(l, /banca/i) - .3, .4), t); billboard(800, 1010, A(t, wt(l, /pubblicit/i) - .4, .4), t); flow(330, 950, 760, 900, t, wt(l, /spende/i)); },
  (t, l) => { const td = wt(l, /d[aà]/i); bank(270, 1140, 1, t); billboard(800, 1010, 1 - A(t, td, .3), t, A(t, l.t0, .35)); if (t > td) kid(800, t, { id: 1, label: 'TU', a: A(t, td, .3), arms: t > td + .6 ? 'up' : 'down', mood: 1 }); flow(330, 950, 800, 900, t, td + .2); },
  (t, l) => { const tc = wt(l, /codice/i), tk = wt(l, /carta/i), td = wt(l, /dieci/i); kid(250, t, { id: 1, label: 'TU', arms: 'give', mood: .6, s: .9 });
      phone(640, 930, A(t, tc - .3, .35), t, () => { txt('CODICE AMICO', 0, -170, 28, '#a08c78'); X.font = "700 21px 'JB Mono'"; X.fillStyle = INK; X.fillText(CODE, 0, -125); if (t > tc + .8) { circ(0, 0, 70, GREEN); txt('✓', 0, 6, 80, '#fff'); } });
      card(870, 1260, A(t, tk - .3, .35), t); tag('MIN. 10 €', 870, 1120, A(t, td - .2, .3), t, 40, '#ffffff', 54, INK); },
  (t, l) => { const to = wt(l, /ottanta/i); kid(330, t, { id: 1, label: 'TU', arms: t > to ? 'up' : 'down', mood: 1, jump: t > to ? Math.abs(Math.sin(step(t) * .9)) * 26 : 0 }); tag('+80 €', 540, 760, A(t, to - .1, .3), t, 41, GREEN, 140); bills(760, 8, t, to + .2); },
  (t, l) => { const ti = wt(l, /amici/i), tc = wt(l, /cinquanta/i); kid(540, t, { id: 1, label: 'TU', arms: 'up', mood: 1, s: .9 });
      [[180, '#e86f8f'], [380, '#4bb3a0'], [900, '#7b6cb0']].forEach(([x, c], i) => { kid(x, t, { id: 10 + i, s: .62, shirt: c, hair: '#2a1d16', mood: 1, a: A(t, ti + i * .22 - .2, .3) }); tag('+50 €', x, GROUND - 330, A(t, tc + i * .22, .25), t, 42 + i, GREEN, 44); }); },
  (t, l) => { bank(540, 1080, 1, t); [190, 340, 740, 890].forEach((x, i) => kid(x, t, { id: 20 + i, s: .55, label: i === 1 ? 'TU' : null, shirt: ['#e86f8f', '#f2a33a', '#4bb3a0', '#7b6cb0'][i], arms: 'up', mood: 1 })); stamp('NESSUN TRUCCO', 540, 700, A(t, wt(l, /trucco/i) - .1, .25)); },
  (t, l) => { codeCard(540, 740, 1, A(t, l.t0, .35), t, l.t0 + .1); tag('LINK IN BIO ↑', 540, 950, A(t, wt(l, /link/i) - .2, .3), t, 45, GREEN, 84); kid(540, t, { id: 1, s: .7, label: 'TU', arms: 'up', mood: 1 }); },
];
function mini(t, i) { if (i < 5 || i === 8) return; codeCard(560, 345, .5, 1, t); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; shade(false); if (!TEX) TEX = paperTex(); bg(t);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    P[i](t, L[i]); mini(t, i); shade(false); X.globalAlpha = 1; captions(X, t, CH, { y: 215, stroke: '#3a2e2a' });
  }
  const EV = [{ t: 0, type: 'pop' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /truffa/i, 'boing'); at(1, /capito/i, 'ding'); at(2, /banca/i, 'pop'); at(2, /spende/i, 'cash'); at(3, /d[aà]/i, 'cash'); at(4, /codice/i, 'pop'); at(4, /carta/i, 'pop'); at(4, /dieci/i, 'ding');
  at(5, /ottanta/i, 'cash'); for (let i = 0; i < 3; i++) at(6, /cinquanta/i, 'coin', i * .22); at(7, /trucco/i, 'snap'); at(8, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
