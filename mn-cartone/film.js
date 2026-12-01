// Marco vs Luca — cartoon: boiling outlines, flat colour, big-eyed characters who react to the narration. Text only for names and numbers.
import { X, W, H, C, ST, ell, rrect, path, shape, tube, hero, friend, FRIENDS, room, tvSet, couch, phone, coin, priceTag, checkMark, font, A, clamp, lerp, seg, eo, ei, back, hash, TAU } from './toon.js';
const CODE = 'B2601M2FCQ7OBC';
const SC = (innerWidth || 1080) / W;
Object.assign(C, { wall: '#e9b872', wall2: '#dfa95e', floor: '#7a4e36' });       // a warm living room at night, lamp light
const MAR = { hood: '#2bb5a8', hood2: '#1d8a80' }, LUC = { hood: '#ffcf3a', hood2: '#d9a514', hair: '#6a3c1e', hair2: '#4a2810' };
const MX = 280, LX = 800, FY = 1530;
const wt = (l, re) => (l.words.find(w => re.test(w.w)) || l.words[0]).t0;

function bubble(txt, x, y, a, fill = '#ffffff', col = C.line, px = 84) { if (a <= 0) return; const k = back(clamp(a), 2.4); X.save(); X.translate(x, y); X.scale(k, k); font(px, "'Lilita One'"); const w = X.measureText(txt).width + px * .9;
  shape(rrect(-w / 2, -px * .75, w, px * 1.5, px * .5), fill, null); X.fillStyle = col; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(txt, 0, 4); X.restore(); }
function name(txt, x, y, a) { if (a <= 0) return; X.save(); X.globalAlpha = clamp(a); font(56, "'Lilita One'"); X.textAlign = 'center'; X.lineWidth = 12; X.strokeStyle = C.line; X.lineJoin = 'round'; X.strokeText(txt, x, y); X.fillStyle = '#fff'; X.fillText(txt, x, y); X.restore(); }
const marco = (t, o = {}) => hero({ x: o.x ?? MX, y: FY, s: o.s ?? .74, stand: true, t, pal: MAR, lid: o.lid ?? .35, smile: o.smile ?? 0, brow: o.brow ?? 0, look: o.look ?? 0, armL: o.armL, armR: o.armR, mouth: o.mouth ?? 0, bob: o.bob });
const luca = (t, o = {}) => hero({ x: o.x ?? LX, y: FY - (o.jump || 0), s: o.s ?? .74, stand: true, t, pal: LUC, lid: o.lid ?? .1, smile: o.smile ?? .7, brow: o.brow ?? .3, look: o.look ?? 0, armL: o.armL, armR: o.armR, mouth: o.mouth ?? 0, bob: o.bob });
function cam(cx, cy, z, f) { X.save(); X.translate(W / 2, H / 2); X.scale(z, z); X.translate(-cx, -cy); ST.ZOOM = z; f(); X.restore(); ST.ZOOM = 1; }
function set(t, tvs = .7) { X.fillStyle = C.wall; X.fillRect(-1500, -1500, 4100, 2830); X.fillStyle = C.floor; X.fillRect(-1500, 1330, 4100, 3000); room(t);
  shape(rrect(330, 640, 420, 26, 8), '#8a5a3c', null); [['#ff5d8f', 60], ['#7fd6ff', 80], ['#ffd23a', 70], ['#3ad17a', 90], ['#7b6cff', 64]].forEach(([c, h], i) => shape(rrect(350 + i * 46, 640 - h, 38, h, 6), c, null)); shape(rrect(620, 560, 70, 80, 14), '#c96a3a', null); shape(ell(655, 520, 60, 50), '#3ad17a', null); }
const UP = [[-90, -210], [90, -210]], WAVE = t => [60 + Math.sin(t * 12) * 30, -230];

function rain(t, t0, x0, x1) { for (let i = 0; i < 16; i++) { const u = (t - t0) * 1.1 - hash(i) * .4; if (u <= 0) continue; const y = -100 + ((u * 1500 + hash(i + 3) * 300) % 1800), x = x0 + hash(i + 7) * (x1 - x0) + Math.sin(t * 3 + i) * 30;
  X.save(); X.translate(x, y); X.rotate(Math.sin(t * 5 + i * 2) * .7); X.scale(1, Math.abs(Math.cos(t * 6 + i)) * .8 + .2); shape(rrect(-55, -28, 110, 56, 8), '#7fd08a', null); X.fillStyle = '#3a8a4a'; X.beginPath(); X.arc(0, 0, 14, 0, TAU); X.fill(); X.restore(); } }
function gbox(x, y, s, glow) {   // a GTA 6 game box held in front of the chest
  X.save(); X.translate(x, y); X.scale(s, s);
  if (glow > 0) { X.save(); X.globalAlpha = .5 * glow; X.fillStyle = '#fff3b0'; X.beginPath(); X.arc(0, 0, 150, 0, TAU); X.fill(); X.restore(); }
  shape(rrect(-80, -105, 160, 210, 12), '#5a1b7a', null); X.save(); path(rrect(-80, -105, 160, 210, 12)); X.clip(); X.fillStyle = '#ff7a4a'; X.beginPath(); X.arc(0, 60, 62, Math.PI, 0); X.fill(); X.fillStyle = '#241044'; for (let i = 0; i < 4; i++) X.fillRect(-76 + i * 42, 40 - (i % 2) * 26, 26, 80); X.restore();
  font(46, "'Lilita One'"); X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 8; X.strokeStyle = C.line; X.strokeText('GTA 6', 0, -58); X.fillStyle = '#fff3b0'; X.fillText('GTA 6', 0, -58);
  for (const sd of [-1, 1]) { X.fillStyle = C.skin; X.strokeStyle = C.line; X.lineWidth = 6; X.beginPath(); X.arc(sd * 80, 10, 24, 0, TAU); X.fill(); X.stroke(); }
  X.restore(); }

// ———— "Questo codice vale 80 €" — Luca shows the code to camera ————
function card(x, y, s, a, t, t0 = -9) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(-.04);
  shape(rrect(-470, -120, 940, 240, 30), '#ffffff', null); font(32, "'Lilita One'"); X.fillStyle = '#9a8fb0'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('CODICE AMICO', 0, -72);
  font(86, "'JB Mono'"); X.fillStyle = C.line; const cw = 60, x0 = -(CODE.length - 1) * cw / 2; for (let i = 0; i < CODE.length; i++) { if (t < t0 + i * .05) break; X.fillText(CODE[i], x0 + i * cw, 26); } X.restore(); }
const L1 = (t, o = {}) => luca(t, { x: o.x ?? 540, s: o.s ?? .9, ...o });
function mini(t) { card(560, 345, .5, 1, t); }
function badge(n, a) { bubble(String(n), 150, 430, a, '#ffd23a', C.line, 120); }
function cake(x, y, s, a, t) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  shape(rrect(-160, -40, 320, 150, 24), '#ff8fb8', null); shape(rrect(-160, -40, 320, 40, 20), '#ffffff', null); shape(rrect(-120, -150, 240, 115, 20), '#ffb3cf', null);
  font(90, "'Lilita One'"); X.fillStyle = C.line; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('18', 0, 50);
  for (const cx of [-50, 50]) { shape(rrect(cx - 10, -230, 20, 85, 6), '#7fd6ff', null); X.fillStyle = '#ffb02e'; X.beginPath(); X.ellipse(cx + Math.sin(t * 20 + cx) * 3, -250, 12, 22, 0, 0, TAU); X.fill(); } X.restore(); }
function confetti(t, t0) { if (t < t0) return; for (let i = 0; i < 40; i++) { const u = (t - t0) * .9 + hash(i) * .2, x = 540 + (hash(i + 1) - .5) * 1100 * Math.min(1, u * 2), y = 300 + u * 900 + hash(i + 2) * 200; X.save(); X.translate(x, y); X.rotate(t * 6 + i); X.fillStyle = ['#ff5d8f', '#ffd23a', '#3ad17a', '#7fd6ff'][i % 4]; X.fillRect(-8, -4, 16, 8); X.restore(); } }
function piggy(x, y, s, a, t) { if (a <= 0) return; X.save(); X.translate(x, y); X.scale(s, s); shape(ell(0, 0, 160, 120), '#ff9ec0', '#e57aa0'); shape(ell(150, -10, 40, 34), '#ff9ec0', null); X.fillStyle = C.line; X.beginPath(); X.arc(140, -14, 6, 0, TAU); X.arc(162, -14, 6, 0, TAU); X.fill();
  shape([[60, -110], [100, -160], [110, -100]], '#ff9ec0', null); for (const lx of [-90, -30, 40, 100]) shape(rrect(lx - 18, 90, 36, 50, 10), '#ff9ec0', null); X.fillStyle = C.line; X.beginPath(); X.arc(60, -40, 9, 0, TAU); X.fill(); shape(rrect(-40, -122, 80, 14, 7), C.line, null); X.restore(); }
function wallet(x, y, s, open) { X.save(); X.translate(x, y); X.scale(s, s); shape(rrect(-150, -100, 300, 200, 26), '#8a5a3c', '#6d4429'); if (open) shape(rrect(-130, -150, 260, 70, 18), '#a8754f', null); shape(rrect(60, -30, 90, 60, 20), '#6d4429', null); X.restore(); }
function moth(x, y, t) { X.save(); X.translate(x, y); const f = Math.sin(t * 30) * .6; X.fillStyle = '#b8b0c8'; X.strokeStyle = C.line; X.lineWidth = 4; for (const sd of [-1, 1]) { X.save(); X.scale(sd, 1); X.rotate(f); X.beginPath(); X.ellipse(30, -10, 34, 22, -.4, 0, TAU); X.fill(); X.stroke(); X.restore(); } X.fillStyle = C.line; X.beginPath(); X.ellipse(0, 0, 9, 22, 0, 0, TAU); X.fill(); X.restore(); }
function appIcon(x, y, col, glyph, cross) { shape(rrect(x - 60, y - 60, 120, 120, 28), col, null); font(70, "'Lilita One'"); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(glyph, x, y + 4);
  if (cross > 0) { X.save(); X.strokeStyle = '#ff3b3b'; X.lineWidth = 16; X.lineCap = 'round'; X.beginPath(); X.moveTo(x - 70, y - 70); X.lineTo(x - 70 + 140 * eo(cross), y - 70 + 140 * eo(cross)); X.stroke(); X.restore(); } }
function bankB(x, y, s, a) { if (a <= 0) return; X.save(); X.translate(x, y); X.scale(s, s); shape([[-200, -170], [0, -290], [200, -170]], '#e8e1d2', '#c9c0ad'); shape(rrect(-200, -175, 400, 36, 6), '#d8d0bf', null); for (let i = 0; i < 4; i++) shape(rrect(-170 + i * 100, -130, 40, 230, 8), '#f4efe3', '#d8d0bf'); shape(rrect(-230, 100, 460, 44, 8), '#d8d0bf', null); X.restore(); }
function bankCard(x, y, s, a) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(-.12); shape(rrect(-150, -95, 300, 190, 22), '#2a5bd7', null); shape(rrect(-110, -45, 56, 42, 8), '#ffd23a', null); X.fillStyle = '#fff'; X.fillRect(-110, 40, 180, 12); X.restore(); }
const P = [
  (t, l) => { const punch = 1 + .12 * (1 - eo(A(t, 0, .35))); cam(540, 1000, punch, () => { set(t); L1(t, { x: 360, armR: [60 + Math.sin(t * 12) * 30, -230], smile: 1, lid: 0 }); cake(760, 1300, 1, A(t, -.2, .3), t); }); confetti(t, 0);
      bubble('18 ANNI', 700, 860, A(t, wt(l, /diciotto/i) - .1, .25), '#ff5d8f', '#fff', 100); if (t < .15) { X.fillStyle = `rgba(255,255,255,${.5 * (1 - t / .15)})`; X.fillRect(0, 0, W, H); } },
  (t, l) => { const ta = wt(l, /arrivano/i); cam(540, 1000, 1, () => { set(t); L1(t, { x: 320, armR: [140, -60], smile: .8 }); piggy(780, 1300, .9, 1, t); if (t > ta - .3) for (let i = 0; i < 5; i++) { const u = clamp((t - ta + .3) * 1.6 - i * .15); if (u > 0 && u < 1) coin(lerp(430, 790, u), lerp(1050, 1170, u) - Math.sin(u * Math.PI) * 200, 30, t * 8 + i, '€'); } }); badge(1, A(t, l.t0 - .1, .25)); },
  (t, l) => { cam(540, 1000, 1.25, () => { set(t); L1(t, { x: 420, armR: [150, -40], lid: .7, smile: 0, brow: -.3 }); wallet(720, 1180, .8, true); if (t > l.t0 + .2) moth(720 + Math.sin((t - l.t0) * 3) * 120, 1080 - (t - l.t0) * 160, t); }); badge(1, 1); },
  (t, l) => { const tu = wt(l, /usi/i); cam(540, 1000, 1, () => { set(t); L1(t, { x: 300, armR: [10, -200], smile: .4 }); phone(720, 1020, 1.25, .05, () => { appIcon(-42, -90, '#ff5d8f', '♪', 0); appIcon(42, -90, '#ff3b3b', '▶', 0); appIcon(-42, 20, '#3ad17a', '+', A(t, tu - .1, .3)); appIcon(42, 20, '#7b6cff', '★', 0); }); });
      bubble('−9,99 €/mese', 720, 760, A(t, tu, .25), '#ff3b3b', '#fff', 60); badge(2, A(t, l.t0 - .1, .25)); },
  (t, l) => { const tp = wt(l, /pagano/i); cam(540, 1000, 1, () => { set(t); bankB(750, 1250, .9, A(t, wt(l, /banche/i) - .2, .3)); L1(t, { x: 300, armL: t > tp + .5 ? UP[0] : undefined, armR: t > tp + .5 ? UP[1] : undefined, smile: 1 });
      if (t > tp) for (let i = 0; i < 6; i++) { const u = clamp((t - tp) * 1.4 - i * .12); if (u > 0 && u < 1) coin(lerp(700, 330, u), lerp(1000, 1000, u) - Math.sin(u * Math.PI) * 220, 28, t * 8 + i, '€'); } }); badge(3, A(t, l.t0 - .1, .25)); },
  (t, l) => { const tb = wt(l, /buddy/i), tc = wt(l, /codice/i), td = wt(l, /dieci/i), to = wt(l, /ottanta/i); cam(540, 1000, 1, () => { set(t); L1(t, { x: 300, armL: t > to ? UP[0] : undefined, armR: t > to ? UP[1] : [10, -200], smile: 1, jump: t > to ? Math.abs(Math.sin((t - to) * 8)) * 26 : 0 });
      if (t < to) phone(760, 1040, .85, .06, () => { if (t < tc + .8) { shape(rrect(-55, -60, 110, 110, 26), C.gold, C.gold2); font(80, "'Lilita One'"); X.fillStyle = C.line; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('B', 0, -2); } else { X.fillStyle = '#3ad17a'; X.fillRect(-100, -180, 200, 360); checkMark(0, 0, 60); } }); });
      if (t > tc && t < to) card(540, 700, .7, A(t, tc, .25), t); if (t < to) { bankCard(820, 1300, .6, A(t, td - .4, .3)); bubble('MIN. 10 €', 820, 1180, A(t, td - .1, .25), '#ffffff', C.line, 56); }
      if (t > to) { rain(t, to, 80, 1000); bubble('+80 €', 540, 760, A(t, to - .05, .2), '#2fd16f', '#fff', 150); } mini(t); },
  (t, l) => { const ti = wt(l, /amici/i), tc = wt(l, /cinquanta/i), xs = [140, 940, 700]; cam(540, 1060, .95, () => { set(t); L1(t, { x: 380, armL: UP[0], armR: UP[1], smile: 1 }); [0, 2, 3].forEach((k, i) => friend(xs[i], 1480, .55, FRIENDS[k], t, A(t, ti + i * .25 - .2, .3))); });
      [0, 1, 2].forEach(i => bubble('+50 €', [150, 930, 690][i], 880, A(t, tc + i * .22, .25), '#3ad17a', '#fff', 64)); mini(t); },
  (t, l) => { const to = wt(l, /ottanta/i); cam(540, 1000, 1.1, () => { set(t); L1(t, { armL: t < to ? [-170, 30] : [-40, 170], armR: t < to ? [170, 30] : [60, -240], smile: t > to ? 1 : .2, lid: t > to ? .1 : .4, brow: t < to ? .6 : 0 }); });
      bubble('🤷', 540, 760, 0, '#fff', C.line, 1); bubble('80 € = 80 €', 540, 780, A(t, to - .1, .25), '#2fd16f', '#fff', 100); mini(t); },
  (t, l) => { cam(540, 1000, 1, () => { set(t); L1(t, { armL: [-60 - Math.sin(t * 12) * 30, -230], smile: 1 }); }); card(540, 720, 1, A(t, l.t0, .3), t, l.t0); bubble('LINK IN BIO ↑', 540, 980, A(t, wt(l, /link/i) - .1, .25), '#3ad17a', '#fff', 84); },
];
// ———— TikTok-style captions: 2–3 words at a time, the spoken word in yellow ————
function chunks(L) { const out = []; for (const l of L) { let cur = []; l.words.forEach((w, i) => { cur.push(w); const end = /[.,:?!…]$/.test(w.w) || cur.length >= 3 || cur.map(x => x.w).join(' ').length > 15 || i === l.words.length - 1; if (end) { out.push(cur); cur = []; } }); } return out; }
function captions(t, CH) {
  let c = null; for (const ch of CH) if (t >= ch[0].t0 - .05 && t < ch[ch.length - 1].t1 + .25) c = ch; if (!c) return;
  const words = c.map(w => w.w.replace(/\.\.\.$/, '…')), px = 96; font(px, "'Lilita One'"); X.textBaseline = 'middle'; X.lineJoin = 'round';
  const sp = X.measureText(' ').width * 1.9, ws = words.map(w => X.measureText(w).width); let tot = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1), sc = Math.min(1, 980 / tot);
  const y = 215, appear = back(clamp((t - c[0].t0 + .05) / .12), 2.2);
  X.save(); X.translate(540, y); X.scale(sc * appear, sc * appear); let x = -tot / 2;
  words.forEach((w, i) => { const on = t >= c[i].t0 - .03 && t < (c[i + 1] ? c[i + 1].t0 - .03 : 1e9), k = on ? 1 + .1 * (1 - clamp((t - c[i].t0) / .12)) : 1;
    X.save(); X.translate(x + ws[i] / 2, 0); X.scale(k, k); X.textAlign = 'center'; X.lineWidth = 18; X.strokeStyle = '#140c1c'; X.strokeText(w, 0, 0); X.fillStyle = on ? '#ffd23a' : '#ffffff'; X.fillText(w, 0, 0); X.restore(); x += ws[i] + sp; });
  X.restore();
}

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); ST.BOIL = Math.floor(t * 12) % 3; ST.ZOOM = 1; X.fillStyle = '#000'; X.fillRect(0, 0, W, H);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .2) i = k;
    P[i](t, L[i]);
    captions(t, CH);
    const k = seg(t, L[i].t0 - .2, L[i].t0 - .12); if (i && k > 0 && k < 1) { X.fillStyle = `rgba(255,255,255,${.35 * (1 - k)})`; X.fillRect(0, 0, W, H); }
  }
  const EV = [{ t: 0, type: 'zap' }, { t: .05, type: 'pop' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .2, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /diciotto/i, 'ding'); at(1, /uno/i, 'boing'); for (let i = 0; i < 5; i++) at(1, /arrivano/i, 'coin', -.2 + i * .1); at(2, /mai/i, 'boing'); at(3, /due/i, 'boing'); at(3, /usi/i, 'snap'); at(4, /tre/i, 'boing'); at(4, /pagano/i, 'cash');
  at(5, /buddy/i, 'pop'); at(5, /codice/i, 'ding'); at(5, /dieci/i, 'pop'); at(5, /ottanta/i, 'cash'); for (let i = 0; i < 3; i++) at(6, /amici/i, 'pop', i * .25); for (let i = 0; i < 3; i++) at(6, /cinquanta/i, 'coin', i * .22); at(7, /ottanta/i, 'ding'); at(8, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
