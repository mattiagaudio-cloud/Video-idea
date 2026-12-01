// "Sara ha 19 anni" — flat illustration: soft pastel shapes, no outlines, one scene per beat of the story.
import { clamp, lerp, seg, eo, ei, back, hash, TAU } from '/core/lib.js';
import { chunks, captions } from './tkcap.js';
const W = 1080, H = 1920, CODE = 'B2601M2FCQ7OBC';
const cv = document.getElementById('c'); cv.width = innerWidth || W; cv.height = innerHeight || H;
const SC = cv.width / W, X = cv.getContext('2d');
const A = (t, t0, d = .3) => seg(t, t0, t0 + d);
const pop = (t, t0, d = .3) => back(A(t, t0, d), 2.4);
const wt = (l, re, k = 0) => { const m = l.words.filter(w => re.test(w.w)); return (m[k] || m[0] || l.words[0]).t0; };
const SKIN = '#f6c7a6', SKIN2 = '#e4a989', INK = '#2b2440', GREEN = '#2fbf71', RED = '#ff6b6b', FLOOR = 1430;
const SARA = { shirt: '#ffb347', shirt2: '#f29a2e', hair: '#5a3524', pants: '#3e4a7a' };
const FR = [{ shirt: '#9b8cff', shirt2: '#7f6fe6', hair: '#2a1d16', pants: '#34405f' }, { shirt: '#ff8fb1', shirt2: '#ee7299', hair: '#c46a2c', pants: '#34405f' }, { shirt: '#6fd3c1', shirt2: '#4fbba8', hair: '#1d1a24', pants: '#34405f' }];
function rr(x, y, w, h, r, c) { X.fillStyle = c; X.beginPath(); X.roundRect(x, y, w, h, r); X.fill(); }
function circle(x, y, r, c) { X.fillStyle = c; X.beginPath(); X.arc(x, y, r, 0, TAU); X.fill(); }
function txt(s, x, y, px, c, align = 'center') { X.font = `${px}px 'Lilita One'`; X.textAlign = align; X.textBaseline = 'middle'; X.fillStyle = c; X.fillText(s, x, y); }
// a soft flat character; o.mood -1..1, o.arms 'down' | 'up' | 'phone' | 'shrug' | 'wave'
function girl(x, t, P, o = {}) {
  const s = o.s || 1, y = FLOOR - (o.jump || 0); X.save(); X.translate(x, y); X.scale(s, s);
  X.fillStyle = 'rgba(40,30,60,.12)'; X.beginPath(); X.ellipse(0, 6, 110, 18, 0, 0, TAU); X.fill();
  rr(-52, -220, 46, 220, 22, P.pants); rr(6, -220, 46, 220, 22, P.pants);
  rr(-92, -480, 184, 290, 70, P.shirt); X.fillStyle = P.shirt2; X.beginPath(); X.roundRect(10, -480, 82, 290, [0, 70, 70, 0]); X.fill();
  const arm = (sd, ang) => { X.save(); X.translate(sd * 80, -440); X.rotate(ang); rr(-23, 0, 46, 180, 23, sd > 0 ? P.shirt2 : P.shirt); circle(0, 186, 26, SKIN); X.restore(); };
  const a = o.arms || 'down', sw = Math.sin(t * 3) * .05;
  if (a === 'up') { arm(-1, 2.7 + sw); arm(1, -2.7 - sw); } else if (a === 'phone') { arm(-1, .15); arm(1, 2.3); rr(80, -700, 90, 160, 18, '#2b2440'); rr(90, -686, 70, 132, 12, '#8fd8ff'); }
  else if (a === 'shrug') { arm(-1, 1.1); arm(1, -1.1); } else if (a === 'wave') { arm(-1, .15); arm(1, -2.4 + Math.sin(t * 10) * .3); } else { arm(-1, .15 + sw); arm(1, -.15 - sw); }
  circle(0, -570, 90, SKIN); X.fillStyle = SKIN2; X.beginPath(); X.arc(0, -570, 90, -.6, 1.3); X.arc(10, -570, 80, 1.3, -.6, true); X.fill();
  X.fillStyle = P.hair; X.beginPath(); X.arc(0, -596, 94, Math.PI * 1.02, Math.PI * 1.98); X.quadraticCurveTo(70, -620, 0, -628); X.quadraticCurveTo(-70, -620, -92, -580); X.fill(); X.beginPath(); X.ellipse(104, -584, 30, 70, -.3, 0, TAU); X.fill();
  const blink = Math.floor(t * 12) % 41 < 2; X.fillStyle = INK; for (const sd of [-1, 1]) { X.beginPath(); X.ellipse(sd * 32, -578, 9, blink ? 2 : 12, 0, 0, TAU); X.fill(); }
  X.fillStyle = 'rgba(255,120,140,.35)'; for (const sd of [-1, 1]) { X.beginPath(); X.ellipse(sd * 52, -548, 18, 10, 0, 0, TAU); X.fill(); }
  const md = o.mood || 0; X.strokeStyle = INK; X.lineWidth = 8; X.lineCap = 'round'; X.beginPath(); X.moveTo(-24, -527 - md * 5); X.quadraticCurveTo(0, -527 + md * 20, 24, -527 - md * 5); X.stroke();
  X.restore();
}
function tag(s, x, y, a, bg, px = 84, fg = '#fff') { if (a <= 0) return; const k = back(clamp(a), 2.4); X.save(); X.translate(x, y); X.scale(k, k); X.font = `${px}px 'Lilita One'`; const w = X.measureText(s).width + px * .8;
  X.fillStyle = 'rgba(40,30,60,.15)'; X.beginPath(); X.roundRect(-w / 2 + 6, -px * .72 + 10, w, px * 1.44, px * .5); X.fill(); rr(-w / 2, -px * .72, w, px * 1.44, px * .5, bg); txt(s, 0, 4, px, fg); X.restore(); }
function coin(x, y, r, spin = 0) { const sx = Math.abs(Math.cos(spin)) * .85 + .15; X.save(); X.translate(x, y); X.scale(sx, 1); circle(0, 0, r, '#ffc23a'); circle(0, 0, r * .76, '#ffd86a'); if (sx > .5) txt('€', 0, 3, r, '#d99a1a'); X.restore(); }
function rain(t, t0) { for (let i = 0; i < 14; i++) { const u = (t - t0) * 1.1 - hash(i) * .4; if (u <= 0) continue; const y = -60 + ((u * 1300 + hash(i + 3) * 400) % 1500); coin(60 + hash(i + 7) * 960, y, 34, t * 7 + i); } }
// backgrounds: one soft colour plane per place
function bedroom(t) { const g = X.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#ffe9dc'); g.addColorStop(1, '#ffd9c7'); X.fillStyle = g; X.fillRect(0, 0, W, FLOOR); rr(0, FLOOR, W, H - FLOOR, 0, '#e8b9a3');
  rr(700, 500, 260, 320, 20, '#bfe6ff'); rr(700, 650, 260, 14, 0, '#ffffff'); rr(824, 500, 14, 320, 0, '#ffffff'); circle(780, 570, 30, '#fff7c2');
  rr(80, 560, 220, 22, 10, '#c98b6b'); [['#ff8fb1', 70], ['#9b8cff', 90], ['#6fd3c1', 80]].forEach(([c, h], i) => rr(100 + i * 50, 560 - h, 40, h, 8, c)); circle(260, 520, 40, '#7ccf8a'); rr(240, 520, 40, 40, 10, '#e58a5a'); }
function shop(t) { X.fillStyle = '#e8f6ef'; X.fillRect(0, 0, W, FLOOR); rr(0, FLOOR, W, H - FLOOR, 0, '#c9e3d6'); for (let r = 0; r < 3; r++) { rr(40, 520 + r * 200, 1000, 20, 8, '#9fcbb6'); for (let i = 0; i < 12; i++) rr(60 + i * 82, 440 + r * 200, 60, 80, 10, ['#ff8fb1', '#ffc23a', '#9b8cff', '#6fd3c1'][(i + r) % 4]); } }
function campus(t) { X.fillStyle = '#e6ecff'; X.fillRect(0, 0, W, FLOOR); rr(0, FLOOR, W, H - FLOOR, 0, '#c8d2f2'); rr(120, 460, 840, 120, 30, '#c8d2f2'); txt('UNIVERSITÀ', 540, 520, 64, '#8a96c8'); }
function plain(c1, c2) { const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); X.fillStyle = g; X.fillRect(0, 0, W, H); }
function bigPhone(x, y, s, a, fn) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.fillStyle = 'rgba(40,30,60,.15)'; X.beginPath(); X.roundRect(-150, -270, 320, 560, 50); X.fill(); rr(-160, -280, 320, 560, 50, INK); rr(-140, -250, 280, 500, 32, '#f7f5ff'); fn && fn(); X.restore(); }
function strike(x0, y0, x1, y1, k) { if (k <= 0) return; X.save(); X.strokeStyle = RED; X.lineWidth = 18; X.lineCap = 'round'; X.beginPath(); X.moveTo(x0, y0); X.lineTo(lerp(x0, x1, eo(k)), lerp(y0, y1, eo(k))); X.stroke(); X.restore(); }
function codeCard(x, y, s, a, t, t0 = -9) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.fillStyle = 'rgba(40,30,60,.15)'; X.beginPath(); X.roundRect(-480, -105, 980, 230, 30); X.fill(); rr(-490, -115, 980, 230, 30, '#ffffff');
  txt('CODICE AMICO', 0, -64, 32, '#9a8fb0'); X.font = "700 84px 'JB Mono'"; X.fillStyle = INK; X.textAlign = 'center'; X.textBaseline = 'middle'; const cw = 60, x0 = -(CODE.length - 1) * cw / 2; for (let i = 0; i < CODE.length; i++) { if (t < t0 + i * .05) break; X.fillText(CODE[i], x0 + i * cw, 28); } X.restore(); }

const P = [
  (t, l) => { bedroom(t); girl(330, t, SARA, { mood: -1, s: 1.05 }); bigPhone(780, 1050, .75, A(t, -.2, .3), () => { txt('SALDO', 0, -150, 40, '#9a8fb0'); txt('12 €', 0, -50, 120, RED); rr(-100, 60, 200, 26, 13, '#ece8ff'); });
      tag('19 anni', 330, 740, A(t, wt(l, /diciannove/i) - .1, .25), '#9b8cff', 64); const k = pop(t, wt(l, /fine/i) - .1); if (k > 0) { X.save(); X.translate(780, 640); X.scale(k, k); rr(-90, -70, 180, 160, 20, '#ffffff'); rr(-90, -70, 180, 46, [20, 20, 0, 0], RED); txt('30', 0, 30, 80, INK); X.restore(); } },
  (t, l) => { plain('#f1edff', '#e3dcff'); [['lavoretti strani', /lavoretti/i, '#ff8fb1'], ['trading', /trading/i, '#9b8cff'], ['promesse', /promesse/i, '#ffc23a']].forEach(([w, re, c], i) => { const y = 700 + i * 260, tw = wt(l, re); const k = pop(t, tw - .15);
      if (k <= 0) return; X.save(); X.translate(540, y); X.scale(k, k); rr(-360, -90, 720, 180, 40, '#ffffff'); circle(-270, 0, 50, c); txt(w, 40, 4, 70, INK); X.restore(); strike(200, y + 40, 880, y - 40, A(t, tw + .3, .25)); }); },
  (t, l) => { bedroom(t); girl(290, t, SARA, { arms: 'phone', mood: 1 }); bigPhone(760, 980, .9, A(t, wt(l, /buddy/i) - .3, .3), () => { rr(-80, -150, 160, 160, 40, '#ffc23a'); txt('B', 0, -66, 120, INK); txt('codice amico', 0, 90, 42, '#9a8fb0'); rr(-110, 130, 220, 60, 20, '#ece8ff'); if (t > wt(l, /amico/i)) { X.save(); X.globalAlpha = A(t, wt(l, /amico/i), .3); X.font = "700 22px 'JB Mono'"; X.fillStyle = INK; X.textAlign = 'center'; X.fillText(CODE, 0, 162); X.restore(); } }); },
  (t, l) => { shop(t); girl(330, t, SARA, { mood: 1, arms: 'wave' }); const k = pop(t, wt(l, /spesa/i) - .2); if (k > 0) { X.save(); X.translate(760, 1270); X.scale(k, k); rr(-150, -160, 300, 200, 30, '#ffffff'); X.fillStyle = '#ffffff'; for (const sd of [-1, 1]) { X.beginPath(); X.arc(sd * 70, 70, 26, 0, TAU); X.fill(); } circle(-60, -180, 40, '#ffc23a'); circle(30, -190, 46, '#ff8fb1'); circle(100, -170, 36, '#6fd3c1'); X.restore(); }
      const c = pop(t, wt(l, /carta/i) - .1); if (c > 0) { X.save(); X.translate(560, 1000); X.rotate(-.15); X.scale(c, c); rr(-130, -80, 260, 160, 22, '#4a6cf7'); rr(-100, -40, 50, 36, 8, '#ffd23a'); X.restore(); } tag('+ di 10 €', 760, 820, A(t, wt(l, /dieci/i) - .1, .25), '#4a6cf7', 70); },
  (t, l) => { plain('#e9fbf1', '#c8f0da'); const to = wt(l, /ottanta/i); if (t > to) rain(t, to); girl(540, t, SARA, { arms: t > to ? 'up' : 'down', mood: 1, jump: t > to ? Math.abs(Math.sin((t - to) * 8)) * 30 : 0 }); tag('+80 €', 540, 680, A(t, to - .05, .25), GREEN, 150); },
  (t, l) => { campus(t); girl(250, t, SARA, { arms: 'phone', mood: 1, s: .9 }); bigPhone(720, 1050, 1, A(t, l.t0 - .1, .3), () => { txt('Gruppo Uni 🎓', 0, -200, 36, INK);
      [[-40, -110, '#ece8ff', 'chi esce stasera?'], [30, -20, '#ece8ff', 'io!! 🙋'], [-10, 90, '#c8f0da', '']].forEach(([x, y, c, w], i) => { const k = A(t, l.t0 + .3 + i * .35, .25); if (k <= 0) return; X.save(); X.globalAlpha = k; rr(x - 110, y - 36, 220, 72, 26, c); if (w) txt(w, x, y + 2, 26, INK); else { X.font = "700 20px 'JB Mono'"; X.fillStyle = '#167a48'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(CODE, x, y + 2); } X.restore(); }); }); },
  (t, l) => { plain('#fff1f5', '#ffe0ea'); const tc = wt(l, /cinquanta/i); const xs = [150, 930, 760];
      [2, 0, 1].forEach(i => { const a = pop(t, wt(l, /amiche/i) + i * .25 - .1); if (a <= 0) return; X.save(); X.translate(xs[i], FLOOR); X.scale(a, a); X.translate(-xs[i], -FLOOR); girl(xs[i], t, FR[i], { s: i === 2 ? .55 : .62, mood: 1, arms: 'wave' }); X.restore(); if (i === 2) girl(480, t, SARA, { arms: t > tc + .5 ? 'up' : 'down', mood: 1 }); });
      if (t < wt(l, /amiche/i) + .4) girl(480, t, SARA, { arms: 'down', mood: 1 });
      xs.forEach((x, i) => tag('+50 €', x, i === 2 ? 820 : 900, A(t, tc + i * .25, .2), GREEN, 60)); },
  (t, l) => { bedroom(t); girl(540, t, SARA, { arms: 'shrug', mood: 0 }); tag('non è un lavoro', 540, 560, A(t, l.t0, .25), '#ffffff', 60, INK); tag('non diventa ricca', 540, 700, A(t, wt(l, /ricca/i) - .4, .25), '#ffffff', 60, INK); },
  (t, l) => { plain('#e9fbf1', '#c8f0da'); const td = wt(l, /duecento/i); girl(330, t, SARA, { arms: t > td ? 'up' : 'down', mood: 1 }); for (let i = 0; i < 9; i++) if (t > td + i * .06) coin(780, 1400 - i * 40, 56, Math.PI / 2 * 0); tag('80 + 150', 760, 680, A(t, l.t0, .25), '#ffffff', 64, INK); tag('= 230 €', 760, 860, A(t, td - .05, .25), GREEN, 120); },
  (t, l) => { plain('#f1edff', '#e3dcff'); girl(540, t, SARA, { arms: 'wave', mood: 1, s: .7 }); codeCard(540, 620, 1, A(t, l.t0, .3), t, l.t0); tag('LINK IN BIO ↑', 540, 850, A(t, wt(l, /link/i) - .1, .25), GREEN, 84); },
];
function mini(t, i) { if (i < 2 || i === 5 || i === 9) return; codeCard(560, 345, .5, 1, t); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1;
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    // a soft circular reveal into every new scene
    const r = eo(seg(t, L[i].t0 - .15, L[i].t0 + .2)); X.save(); if (i && r < 1) { X.fillStyle = '#ffffff'; X.fillRect(0, 0, W, H); X.beginPath(); X.arc(540, 1000, r * 1300, 0, TAU); X.clip(); } P[i](t, L[i]); X.restore();
    mini(t, i); captions(X, t, CH, { y: 215, stroke: '#2b2440' });
  }
  const EV = [{ t: 0, type: 'pop' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /dodici/i, 'thump'); at(1, /lavoretti/i, 'snap', .3); at(1, /trading/i, 'snap', .3); at(1, /promesse/i, 'snap', .3); at(2, /buddy/i, 'pop'); at(3, /carta/i, 'pop'); at(3, /dieci/i, 'ding'); at(4, /ottanta/i, 'cash');
  for (let i = 0; i < 3; i++) at(5, /universit/i, 'pop', -.6 + i * .35); for (let i = 0; i < 3; i++) at(6, /amiche/i, 'boing', i * .25); for (let i = 0; i < 3; i++) at(6, /cinquanta/i, 'coin', i * .25); at(8, /duecento/i, 'cash'); at(9, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
