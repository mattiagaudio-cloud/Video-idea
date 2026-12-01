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
function set(t, tvs = .7) { X.fillStyle = C.wall; X.fillRect(-1500, -1500, 4100, 2830); X.fillStyle = C.floor; X.fillRect(-1500, 1330, 4100, 3000); room(t); tvSet(540, tvs > .7 ? 600 : 560, tvs, t, true); }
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
function mini(t) { card(540, 1450, .55, 1, t); }
const P = [
  (t, l) => { const en = eo(A(t, -.05, .25)), sh = t < .3 ? Math.sin(t * 90) * 12 * (1 - t / .3) : 0; X.save(); X.translate(sh, 0);
      cam(540, 1000, 1 + .1 * (1 - en), () => { set(t, 1.05); marco(t, { x: 300, armR: [150, -110], lid: 0, brow: .8, mouth: .4 }); L1(t, { x: lerp(1300, 820, en), armL: [-150, -230], smile: 0, brow: -.6, lid: .2, mouth: .6 }); });
      gbox(560, 1260, .95, 1); priceTag(560, 1060, -.06, 1); X.save(); X.translate(470, 1180); X.rotate(-.3); X.scale(.45, .45); shape(rrect(-150, -95, 300, 190, 22), '#2a5bd7', null); X.restore();
      bubble('STOP!', 760, 760, A(t, -.12, .2), '#ff3b3b', '#fff', 150); name('MARCO', 300, 1650, 1); name('LUCA', lerp(1300, 820, en), 1650, 1); X.restore();
      if (t < .18) { X.fillStyle = `rgba(255,50,50,${.45 * (1 - t / .18)})`; X.fillRect(0, 0, W, H); } },
  (t, l) => { const ts = wt(l, /soldi/i); cam(540, 1000, 1, () => { set(t, 1.05); marco(t, { x: 300, look: 1, brow: 1, lid: 0, mouth: .3 }); L1(t, { x: 820, armL: [-60 - Math.sin(t * 14) * 40, -240], smile: 1, lid: .3 }); });
      gbox(560, 1260, .95, 1); priceTag(560, 1060, -.06, 1, '79,99 €', A(t, ts - .1, .3)); bubble('?', 300, 860, A(t, l.t0 + .2, .2), '#ffffff', C.line, 110); name('MARCO', 300, 1650, 1); name('LUCA', 820, 1650, 1); },
  (t, l) => { const k = eo(A(t, l.t0 - .1, .5)); cam(540, lerp(1000, 1080, k), lerp(1, 1.3, k), () => { set(t); L1(t, { armR: [60, -260], smile: 1, brow: .5 }); }); },
  (t, l) => { const tc = wt(l, /conto/i); cam(540, 1000, 1, () => { set(t); L1(t, { x: 380, armR: [10, -200] }); phone(560, 1030, .9, .1, () => { if (t < tc) { shape(rrect(-55, -60, 110, 110, 26), C.gold, C.gold2); font(80, "'Lilita One'"); X.fillStyle = C.line; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('B', 0, -2); } else { X.fillStyle = '#3ad17a'; X.fillRect(-100, -180, 200, 360); checkMark(0, 0, 60); } }); }); mini(t); },
  (t, l) => { const tq = wt(l, /questo/i); cam(540, 1000, 1, () => { set(t); L1(t, { x: 300, armL: [-60, -200], smile: .8 }); phone(820, 1050, .9, .1, () => { X.fillStyle = '#ffffff'; X.fillRect(-90, -60, 180, 50); X.fillStyle = C.line; for (let i = 0; i < Math.min(8, Math.floor(clamp((t - wt(l, /metti/i)) / .06) * 8)); i++) { X.beginPath(); X.arc(-70 + i * 20, -35, 6, 0, TAU); X.fill(); } if (t > tq + .3) { X.fillStyle = '#3ad17a'; X.fillRect(-100, 20, 200, 150); checkMark(0, 90, 40); } }); });
      card(540, 700, .8, 1, t); X.save(); X.strokeStyle = '#ffd23a'; X.lineWidth = 12; X.setLineDash([24, 16]); X.lineDashOffset = -t * 60; X.beginPath(); X.moveTo(700, 800); X.quadraticCurveTo(900, 850, 840, 960); X.stroke(); X.restore(); },
  (t, l) => { cam(540, 1000, 1, () => { set(t); L1(t, { x: 380, armR: [10, -200], smile: .8 }); }); const k = back(A(t, wt(l, /carta/i) - .2, .3), 2.2); if (k > 0) { X.save(); X.translate(620, 980); X.scale(k, k); X.rotate(-.12); shape(rrect(-150, -95, 300, 190, 22), '#2a5bd7', null); shape(rrect(-110, -45, 56, 42, 8), '#ffd23a', null); X.fillStyle = '#fff'; X.fillRect(-110, 40, 180, 12); X.restore(); }
      bubble('MIN. 10 €', 620, 760, A(t, wt(l, /dieci/i) - .1, .25), '#ffffff', C.line, 90); mini(t); },
  (t, l) => { const tp = wt(l, /primo/i); cam(540, 1000, 1, () => { set(t, 1.05); L1(t, { x: 300, armR: [140, -120], smile: .8 }); }); gbox(780, 1250, 1.1, A(t, wt(l, /gta/i) - .3, .3)); priceTag(780, 1050, -.06, A(t, wt(l, /gta/i), .25));
      const u = eo(A(t, tp, .6)); if (u > 0) { X.save(); X.translate(lerp(460, 700, u), lerp(1050, 1180, u)); X.rotate(-.2); X.scale(.5, .5); shape(rrect(-150, -95, 300, 190, 22), '#2a5bd7', null); shape(rrect(-110, -45, 56, 42, 8), '#ffd23a', null); X.restore(); } mini(t); },
  (t, l) => { const to = wt(l, /ottanta/i); cam(540, 1000, 1, () => { set(t); L1(t, { armL: t > to ? UP[0] : undefined, armR: t > to ? UP[1] : undefined, smile: 1, lid: 0, jump: t > to ? Math.abs(Math.sin((t - to) * 8)) * 30 : 0 }); }); if (t > to) rain(t, to, 80, 1000); bubble('+80 €', 540, 760, A(t, to - .05, .2), '#2fd16f', '#fff', 140); mini(t);
      if (t > to && t < to + .2) { X.fillStyle = `rgba(80,255,140,${.4 * (1 - (t - to) / .2)})`; X.fillRect(0, 0, W, H); } },
  (t, l) => { const tc = wt(l, /centesimo/i), tz = wt(l, /zero/i); cam(540, 1000, 1, () => { set(t); L1(t, { x: 420, armR: [140, -40], smile: 1 }); if (t > tc - .2) coin(640, 1140 - 20 * Math.abs(Math.sin(t * 5)), 30, Math.sin(t * 3) * .5, '1'); });
      bubble('GTA 6 = 0 €', 540, 760, A(t, tz - .1, .25), '#2fd16f', '#fff', 100); bubble('0,01 €', 640, 960, A(t, tc, .25), '#ffffff', C.line, 90); mini(t); },
  (t, l) => { const ti = wt(l, /inviti/i), tc = wt(l, /cinquanta/i), xs = [140, 940, 700]; cam(540, 1060, .95, () => { set(t); L1(t, { x: 380, armL: UP[0], armR: UP[1], smile: 1 }); [0, 2, 3].forEach((k, i) => friend(xs[i], 1480, .55, FRIENDS[k], t, A(t, ti + i * .25 - .2, .3))); });
      [0, 1, 2].forEach(i => bubble('+50 €', [150, 930, 690][i], 880, A(t, tc + i * .22, .25), '#3ad17a', '#fff', 64)); mini(t); },
  (t, l) => { cam(540, 1000, 1, () => { set(t); L1(t, { armR: [60, -260], smile: 1 }); }); const a = A(t, l.t0, .3); if (a > 0) { const k = back(a, 2.4); X.save(); X.translate(540, 760); X.scale(k, k); shape([[-90, -130], [90, -130], [90, 130], [0, 60], [-90, 130]], '#ffd23a', null); X.restore(); } bubble('SALVA IL VIDEO', 540, 1000, A(t, wt(l, /salva/i), .25), '#2a5bd7', '#fff', 80); mini(t); },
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
  const EV = [{ t: 0, type: 'snap' }, { t: 0, type: 'zap' }, { t: .1, type: 'boing' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .2, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(1, /soldi/i, 'snap'); at(3, /conto/i, 'ding'); at(4, /questo/i, 'ding', .3); at(5, /carta/i, 'pop'); at(5, /dieci/i, 'ding'); at(6, /gta/i, 'pop'); at(6, /primo/i, 'snap', .6); at(7, /ottanta/i, 'cash'); at(8, /zero/i, 'cash'); at(8, /centesimo/i, 'ting'); for (let i = 0; i < 3; i++) at(9, /inviti/i, 'pop', i * .25); for (let i = 0; i < 3; i++) at(9, /cinquanta/i, 'coin', i * .22); at(10, /salva/i, 'snap'); at(11, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
