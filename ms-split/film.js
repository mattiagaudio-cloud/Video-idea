// Matteo vs Sofia — split screen, flat vector (no outlines, soft shapes). Left: Matteo pays. Right: Sofia earns. Same beats, side by side.
import { clamp, lerp, seg, eo, ei, back, hash, TAU } from '/core/lib.js';
import { chunks, captions } from './tkcap.js';
const W = 1080, H = 1920, CODE = 'B2601M2FCQ7OBC';
const cv = document.getElementById('c'); cv.width = innerWidth || W; cv.height = innerHeight || H;
const SC = cv.width / W, X = cv.getContext('2d');
const A = (t, t0, d = .3) => seg(t, t0, t0 + d);
const wt = (l, re, k = 0) => { const m = l.words.filter(w => re.test(w.w)); return (m[k] || m[0] || l.words[0]).t0; };
const LEFT = { x0: 0, bg0: '#41507a', bg1: '#2c3654', floor: '#232b43', shirt: '#e8605a', shirt2: '#c44a46', hair: '#2a1d16', pants: '#2b2f45' };
const RIGHT = { x0: 540, bg0: '#1f8a7a', bg1: '#156259', floor: '#0f4a43', shirt: '#ffc23a', shirt2: '#e0a21f', hair: '#4a2a18', pants: '#22324a' };
const SKIN = '#f3c2a0', SKIN2 = '#dda07e', RED = '#ff5a5a', GREEN = '#3ee07a', FLOOR = 1390;
const pop = (t, t0, d = .3) => back(A(t, t0, d), 2.4);

function rr(x, y, w, h, r, c) { X.fillStyle = c; X.beginPath(); X.roundRect(x, y, w, h, r); X.fill(); }
function circle(x, y, r, c) { X.fillStyle = c; X.beginPath(); X.arc(x, y, r, 0, TAU); X.fill(); }
function side(S, t, f) { X.save(); X.beginPath(); X.rect(S.x0, 0, 540, H); X.clip();
  const g = X.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, S.bg0); g.addColorStop(1, S.bg1); X.fillStyle = g; X.fillRect(S.x0, 0, 540, FLOOR); X.fillStyle = S.floor; X.fillRect(S.x0, FLOOR, 540, H - FLOOR);
  X.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 3; i++) { X.beginPath(); X.arc(S.x0 + 100 + i * 170, 520 + (i % 2) * 90, 60 + i * 20, 0, TAU); X.fill(); }
  f(); X.restore(); }
// the TV with GTA 6 on the wall of each room
function tv(cx, t, s = 1) { s *= .86; X.save(); X.translate(cx, 470); X.scale(s, s); X.globalCompositeOperation = 'source-over';
  X.fillStyle = 'rgba(255,190,120,.16)'; X.beginPath(); X.ellipse(0, 20, 260, 190, 0, 0, TAU); X.fill();
  rr(-190, -120, 380, 240, 22, '#15161f'); const g = X.createLinearGradient(0, -100, 0, 100); g.addColorStop(0, '#5a1b7a'); g.addColorStop(.6, '#ff5d8f'); g.addColorStop(1, '#ff9a4a'); X.fillStyle = g; X.beginPath(); X.roundRect(-172, -102, 344, 204, 12); X.fill();
  X.fillStyle = '#ffe28a'; X.beginPath(); X.arc(0, 60, 56, Math.PI, 0); X.fill(); X.fillStyle = '#26103f'; for (let i = 0; i < 6; i++) X.fillRect(-168 + i * 58, 30 - (i % 2) * 34, 38, 72);
  X.font = "86px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#26103f'; X.fillText('GTA 6', 4, -36); X.fillStyle = '#fff6c8'; X.fillText('GTA 6', 0, -40);
  rr(-14, 120, 28, 40, 4, '#15161f'); rr(-80, 156, 160, 14, 7, '#15161f'); X.restore(); }
// a flat character: o.mood (-1..1), o.arms ('down' | 'up' | 'ctrl' | 'phone' | 'point'), o.girl (ponytail)
function person(S, cx, t, o = {}) {
  const s = (o.s || 1) * .92, y = FLOOR - (o.jump || 0); X.save(); X.translate(cx, y); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.ellipse(0, 6, 110, 18, 0, 0, TAU); X.fill();
  rr(-58, -230, 50, 230, 24, S.pants); rr(8, -230, 50, 230, 24, S.pants);                                    // legs
  rr(-95, -500, 190, 300, 70, S.shirt); X.fillStyle = S.shirt2; X.beginPath(); X.roundRect(10, -500, 85, 300, [0, 70, 70, 0]); X.fill();   // body + shade
  const arm = (sd, ang) => { X.save(); X.translate(sd * 82, -460); X.rotate(ang); rr(-24, 0, 48, 190, 24, sd > 0 ? S.shirt2 : S.shirt); circle(0, 196, 28, SKIN); X.restore(); };
  const a = o.arms || 'down', sw = Math.sin(t * 3) * .04;
  if (a === 'up') { arm(-1, 2.7 + sw); arm(1, -2.7 - sw); } else if (a === 'ctrl') { arm(-1, -.6); arm(1, .6); rr(-80, -360, 160, 62, 30, '#3a3d52'); circle(-40, -330, 10, '#ff5d8f'); circle(40, -335, 8, '#7fd6ff'); circle(52, -322, 8, '#ffd23a'); }
  else if (a === 'phone') { arm(-1, .15); arm(1, 2.2); rr(70, -720, 90, 160, 16, '#1b1c26'); rr(80, -706, 70, 132, 10, '#7fd6ff'); } else if (a === 'point') { arm(-1, .15); arm(1, 1.6); } else { arm(-1, .15 + sw); arm(1, -.15 - sw); }
  // head
  circle(0, -590, 92, SKIN); X.fillStyle = SKIN2; X.beginPath(); X.arc(0, -590, 92, -.6, 1.3); X.arc(10, -590, 82, 1.3, -.6, true); X.fill();
  X.fillStyle = S.hair; X.beginPath(); X.arc(0, -615, 96, Math.PI * 1.02, Math.PI * 1.98); X.quadraticCurveTo(70, -640, 0, -650); X.quadraticCurveTo(-70, -640, -94, -600); X.fill();
  if (o.girl) { X.beginPath(); X.ellipse(108, -600, 32, 70, -.3, 0, TAU); X.fill(); }
  const blink = Math.floor(t * 12) % 41 < 2; X.fillStyle = '#1d1a24'; for (const sd of [-1, 1]) { X.beginPath(); X.ellipse(sd * 34 + (o.look || 0) * 8, -598, 10, blink ? 2 : 13, 0, 0, TAU); X.fill(); }
  const md = o.mood || 0; X.strokeStyle = '#1d1a24'; X.lineWidth = 8; X.lineCap = 'round'; X.beginPath(); X.moveTo(-28, -545 - md * 6); X.quadraticCurveTo(0, -545 + md * 22, 28, -545 - md * 6); X.stroke();
  X.restore();
}
function tag(txt, x, y, a, bg, px = 92) { if (a <= 0) return; const k = back(clamp(a), 2.4); X.save(); X.translate(x, y); X.scale(k, k); X.font = `${px}px 'Lilita One'`; const w = X.measureText(txt).width + px * .8; rr(-w / 2, -px * .72, w, px * 1.44, px * .5, bg); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(txt, 0, 4); X.restore(); }
function coin(x, y, r, spin = 0, label = '€') { const sx = Math.abs(Math.cos(spin)) * .85 + .15; X.save(); X.translate(x, y); X.scale(sx, 1); circle(0, 0, r, '#ffc23a'); circle(0, 0, r * .78, '#ffd86a'); if (sx > .5) { X.font = `${r}px 'Lilita One'`; X.fillStyle = '#c8901a'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(label, 0, 3); } X.restore(); }
function rain(t, t0, x0, x1) { for (let i = 0; i < 12; i++) { const u = (t - t0) * 1.2 - hash(i) * .4; if (u <= 0) continue; const y = -60 + ((u * 1300 + hash(i + 3) * 400) % 1500); coin(x0 + hash(i + 7) * (x1 - x0), y, 30, t * 7 + i); } }
function dim(S, a) { if (a <= 0) return; X.fillStyle = `rgba(10,12,22,${.6 * a})`; X.fillRect(S.x0, 0, 540, H); }
function vs(a) { if (a <= 0) return; const k = back(clamp(a), 2.6); X.save(); X.translate(540, 1000); X.scale(k, k); circle(0, 0, 86, '#ffffff'); circle(0, 0, 74, '#1b1c26'); X.font = "78px 'Lilita One'"; X.fillStyle = '#ffd23a'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('VS', 0, 5); X.restore(); }
function nameTag(txt, x, a) { if (a <= 0) return; X.save(); X.globalAlpha = clamp(a); X.font = "52px 'Lilita One'"; X.textAlign = 'center'; X.fillStyle = 'rgba(0,0,0,.35)'; X.fillText(txt, x + 3, 1463); X.fillStyle = '#fff'; X.fillText(txt, x, 1460); X.restore(); }
const MC = 270, SCX = 810;

const P = [
  (t, l) => { side(LEFT, t, () => { tv(MC, t, .95); person(LEFT, MC, t, { arms: 'ctrl', s: .95 }); }); side(RIGHT, t, () => { tv(SCX, t, .95); person(RIGHT, SCX, t, { arms: 'ctrl', s: .95, girl: true }); }); vs(A(t, -.2, .35)); },
  (t, l) => { const ts = wt(l, /ottanta/i), tg = wt(l, /centocinq/i);
      side(LEFT, t, () => { tv(MC, t, .95); person(LEFT, MC, t, { arms: 'ctrl', s: .95, mood: t > ts ? -1 : 0 }); tag('−80 €', MC, 700, A(t, ts - .05, .2), RED, 100); });
      side(RIGHT, t, () => { tv(SCX, t, .95); if (t > tg) rain(t, tg, 560, 1060); person(RIGHT, SCX, t, { arms: t > tg ? 'up' : 'ctrl', s: .95, girl: true, mood: t > tg ? 1 : 0, jump: t > tg ? Math.abs(Math.sin((t - tg) * 8)) * 26 : 0 }); tag('+150 €', SCX, 700, A(t, tg - .05, .2), '#1fb560', 100); }); vs(1); },
  (t, l) => { const tp = wt(l, /pagato/i);
      side(LEFT, t, () => { tv(MC, t, .95); person(LEFT, MC, t, { arms: 'point', s: 1, mood: -1 }); const a = A(t, tp - .2, .3); if (a > 0) { X.save(); X.translate(420, 1080); X.scale(back(a, 2), back(a, 2)); rr(-70, -110, 140, 220, 18, '#2b2f45'); rr(-55, -95, 110, 70, 8, '#a6ffcf'); X.font = "34px 'Lilita One'"; X.fillStyle = '#1b1c26'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('79,99', 0, -60); X.restore(); }
        tag('−80 €', MC, 700, 1, RED, 100); nameTag('MATTEO', MC, A(t, wt(l, /matteo/i), .3)); });
      side(RIGHT, t, () => { tv(SCX, t, .95); person(RIGHT, SCX, t, { arms: 'ctrl', s: .95, girl: true }); }); dim(RIGHT, A(t, l.t0 - .1, .3)); },
  (t, l) => { side(LEFT, t, () => { tv(MC, t, .95); person(LEFT, MC, t, { arms: 'ctrl', s: .95, mood: -1 }); }); dim(LEFT, A(t, l.t0 - .1, .3));
      side(RIGHT, t, () => { tv(SCX, t, .95); person(RIGHT, SCX, t, { arms: 'point', s: 1, girl: true, mood: 1 }); nameTag('SOFIA', SCX, A(t, wt(l, /sofia/i), .3));
        const k = pop(t, wt(l, /diversa/i) - .2); if (k > 0) { X.save(); X.translate(SCX + 150, 690); X.scale(k, k); X.fillStyle = 'rgba(255,230,120,.3)'; X.beginPath(); X.arc(0, 0, 90, 0, TAU); X.fill(); circle(0, 0, 50, '#ffe066'); rr(-22, 40, 44, 30, 6, '#c8c8d0'); X.restore(); } }); },
  (t, l) => { side(LEFT, t, () => { tv(MC, t, .95); person(LEFT, MC, t, { arms: 'ctrl', s: .95 }); }); dim(LEFT, 1);
      side(RIGHT, t, () => { tv(SCX, t, .95); person(RIGHT, SCX, t, { arms: 'phone', s: 1, girl: true, mood: 1 }); const k = pop(t, wt(l, /buddy/i) - .2);
        if (k > 0) { X.save(); X.translate(SCX - 60, 900); X.scale(k, k); rr(-110, -190, 220, 380, 34, '#1b1c26'); rr(-94, -170, 188, 340, 22, t > wt(l, /amico/i) ? '#2fd16f' : '#2a2f45'); X.font = "120px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#fff';
          if (t > wt(l, /amico/i)) { X.strokeStyle = '#fff'; X.lineWidth = 24; X.lineCap = 'round'; X.beginPath(); X.moveTo(-50, 0); X.lineTo(-10, 40); X.lineTo(60, -50); X.stroke(); } else { X.fillStyle = '#ffc23a'; X.fillText('B', 0, -10); } X.restore(); } }); },
  (t, l) => { side(LEFT, t, () => { tv(MC, t, .95); person(LEFT, MC, t, { arms: 'ctrl', s: .95 }); }); dim(LEFT, 1);
      side(RIGHT, t, () => { tv(SCX, t, .95); person(RIGHT, SCX, t, { arms: 'up', s: .95, girl: true, mood: 1 }); tag('+80 €', SCX, 700, A(t, wt(l, /ottanta/i) - .05, .2), '#1fb560', 100); tag('−79,99 €', SCX, 1080, A(t, wt(l, /settanta/i) - .05, .2), RED, 74); }); },
  (t, l) => { side(LEFT, t, () => { tv(MC, t, .95); person(LEFT, MC, t, { arms: 'ctrl', s: .95 }); }); dim(LEFT, 1);
      side(RIGHT, t, () => { tv(SCX, t, .95); person(RIGHT, SCX, t, { arms: 'point', s: .95, girl: true, mood: 1 }); tag('+80 €', SCX, 700, 1, '#1fb560', 100); tag('−79,99 €', SCX, 1080, 1, RED, 74);
        const tc = wt(l, /centesimo/i); if (t > tc - .2) { coin(SCX + 170, 1240 - Math.abs(Math.sin((t - tc) * 6)) * 30 * Math.max(0, 1 - (t - tc)), 34, t * 4, '1'); tag('0,01 €', SCX, 1230, A(t, tc - .05, .2), '#1b1c26', 64); X.save(); X.font = "64px 'Lilita One'"; X.restore(); } }); },
  (t, l) => { side(LEFT, t, () => { tv(MC, t, .95); person(LEFT, MC, t, { arms: 'ctrl', s: .95 }); }); dim(LEFT, 1);
      side(RIGHT, t, () => { tv(SCX, t, .95); person(RIGHT, SCX, t, { arms: 'phone', s: .9, girl: true, mood: 1 }); const tc = wt(l, /codice/i), xs = [620, 810, 1000];
        xs.forEach((x, i) => { const k = pop(t, tc + i * .25); if (k <= 0) return; X.save(); X.translate(x, 960); X.scale(k * .8, k * .8); circle(0, -40, 46, SKIN); rr(-56, 10, 112, 110, 40, ['#7b6cff', '#ff6fa8', '#5ad1ff'][i]); X.restore(); }); }); },
  (t, l) => { side(LEFT, t, () => { tv(MC, t, .95); person(LEFT, MC, t, { arms: 'ctrl', s: .95 }); }); dim(LEFT, 1);
      side(RIGHT, t, () => { tv(SCX, t, .95); const tc = wt(l, /centocinq/i); person(RIGHT, SCX, t, { arms: t > tc ? 'up' : 'point', s: .9, girl: true, mood: 1, jump: t > tc ? Math.abs(Math.sin((t - tc) * 8)) * 22 : 0 });
        [620, 810, 1000].forEach((x, i) => { X.save(); X.translate(x, 960); X.scale(.8, .8); circle(0, -40, 46, SKIN); rr(-56, 10, 112, 110, 40, ['#7b6cff', '#ff6fa8', '#5ad1ff'][i]); X.restore(); tag('+50 €', x, 830, A(t, wt(l, /cinquanta/i) + i * .25, .2), '#1fb560', 50); });
        tag('150 €', SCX, 1180, A(t, tc - .05, .2), '#1fb560', 110); if (t > tc) rain(t, tc, 560, 1060); }); },
  (t, l) => { side(LEFT, t, () => { tv(MC, t, .95); person(LEFT, MC, t, { arms: 'ctrl', s: .95, mood: -.4 }); tag('GTA 6', MC, 700, A(t, wt(l, /gioco/i, 0) - .1, .2), '#5a1b7a', 70); nameTag('MATTEO', MC, 1); });
      side(RIGHT, t, () => { tv(SCX, t, .95); person(RIGHT, SCX, t, { arms: 'up', s: .95, girl: true, mood: 1 }); tag('GTA 6', SCX, 700, A(t, wt(l, /gioco/i, 1) - .1, .2), '#5a1b7a', 70); tag('+150 €', SCX, 1080, A(t, wt(l, /centocinq/i) - .05, .2), '#1fb560', 84); nameTag('SOFIA', SCX, 1); }); vs(1); },
  (t, l) => { side(LEFT, t, () => { tv(MC, t, .95); person(LEFT, MC, t, { s: .95, look: 1 }); tag('−80 €', MC, 700, 1, RED, 84); }); side(RIGHT, t, () => { tv(SCX, t, .95); person(RIGHT, SCX, t, { s: .95, girl: true, look: -1, mood: 1 }); tag('+150 €', SCX, 700, 1, '#1fb560', 84); });
      const k = pop(t, l.t0); if (k > 0) { X.save(); X.translate(540, 1000); X.scale(k, k); circle(0, 0, 150, '#ffffff'); circle(0, 0, 136, '#1b1c26'); X.font = "96px 'Lilita One'"; X.fillStyle = '#ffd23a'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('E TU?', 0, 6); X.restore(); } },
  (t, l) => { side(LEFT, t, () => { tv(MC, t, .95); person(LEFT, MC, t, { s: .95 }); }); side(RIGHT, t, () => { tv(SCX, t, .95); person(RIGHT, SCX, t, { s: .95, girl: true, mood: 1, arms: 'up' }); }); dim(LEFT, .6); dim(RIGHT, .6);
      const a = A(t, l.t0, .3); X.save(); X.globalAlpha = a; X.translate(540, 760); rr(-490, -120, 980, 240, 34, '#ffffff'); X.font = "34px 'Lilita One'"; X.fillStyle = '#7a7f95'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('CODICE AMICO', 0, -70);
      X.font = "700 84px 'JB Mono'"; X.fillStyle = '#1b1c26'; const cw = 60, x0 = -(CODE.length - 1) * cw / 2; for (let i = 0; i < CODE.length; i++) { const k = A(t, l.t0 + .1 + i * .07, .12); if (k <= 0) continue; X.globalAlpha = a * k; X.fillText(CODE[i], x0 + i * cw, 28); } X.restore();
      tag('LINK IN BIO ↑', 540, 1010, A(t, wt(l, /link/i) - .1, .25), '#1fb560', 84); },
];

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.fillStyle = '#000'; X.fillRect(0, 0, W, H);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    P[i](t, L[i]);
    X.fillStyle = '#ffffff'; X.fillRect(536, 0, 8, H);                                     // the split
    captions(X, t, CH, { y: 230 });
    if (t < .12) { X.fillStyle = `rgba(255,255,255,${.5 * (1 - t / .12)})`; X.fillRect(0, 0, W, H); }
  }
  const EV = [{ t: 0, type: 'zap' }, { t: .05, type: 'pop' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(1, /ottanta/i, 'snap'); at(1, /centocinq/i, 'cash'); at(2, /pagato/i, 'click'); at(3, /diversa/i, 'ding'); at(4, /buddy/i, 'pop'); at(4, /amico/i, 'ding'); at(5, /ottanta/i, 'cash'); at(6, /centesimo/i, 'ting');
  for (let i = 0; i < 3; i++) at(7, /codice/i, 'pop', i * .25); for (let i = 0; i < 3; i++) at(8, /cinquanta/i, 'coin', i * .25); at(8, /centocinq/i, 'cash'); at(10, /tu/i, 'boing'); at(11, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
