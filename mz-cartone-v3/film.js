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

const S = [
  (t, l) => { const z = lerp(1.35, 1, eo(A(t, l.t0, 1.2))); cam(540, lerp(700, 1000, eo(A(t, l.t0, 1.2))), z, () => { set(t); marco(t); luca(t); }); name('MARCO', MX, 1650, A(t, l.t0 + .6, .3)); name('LUCA', LX, 1650, A(t, l.t0 + .8, .3)); },
  (t, l) => { cam(540, 1000, 1, () => { set(t); marco(t, { lid: .5 }); luca(t, { smile: 1 }); }); bubble('−80 €', MX, 780, A(t, wt(l, /pagato/i), .25), '#ff6a6a', '#fff'); bubble('+150 €', LX, 780, A(t, wt(l, /guadagn/i), .25), '#3ad17a', '#fff'); },
  (t, l) => { const k = eo(A(t, l.t0, .5)); cam(lerp(540, MX, k), lerp(1000, 1060, k), lerp(1, 1.5, k), () => { set(t); luca(t); marco(t, { armR: WAVE(t), smile: .5, lid: .2 }); }); name('MARCO', 540, 1640, A(t, l.t0 + .2, .3)); },
  (t, l) => { const to = wt(l, /ottanta/i); cam(540, 1000, 1, () => { set(t); luca(t); marco(t, { lid: lerp(.2, .6, A(t, to + .5, .3)), brow: -.2, armR: [80, -60] });
      const u = seg(t, to, to + .9); if (u > 0 && u < 1) for (let i = 0; i < 5; i++) { const v = clamp(u * 1.4 - i * .1); coin(lerp(MX + 60, 540, v), lerp(1150, 620, v) - Math.sin(v * Math.PI) * 150, 30, t * 8 + i, '€'); } });
      bubble('−80 €', MX, 760, A(t, to + .3, .25), '#ff6a6a', '#fff'); if (t > wt(l, /tutti/i) - .1) for (let i = 0; i < 3; i++) bubble('−80 €', [180, 540, 900][i], [1700, 1760, 1700][i], A(t, wt(l, /tutti/i) - .1 + i * .12, .25), '#ff6a6a', '#fff', 54); },
  (t, l) => { const k = eo(A(t, l.t0, .5)); cam(lerp(540, LX, k), lerp(1000, 1060, k), lerp(1, 1.5, k), () => { set(t); marco(t); luca(t, { armL: [-60 - Math.sin(t * 12) * 30, -230], smile: 1 }); }); name('LUCA', 540, 1640, A(t, l.t0 + .2, .3)); },
  (t, l) => { const tg = wt(l, /gratis/i); cam(540, 1000, 1, () => { set(t); marco(t, { look: 1 }); luca(t, { armL: [-120, -40] }); });
      priceTag(lerp(540, LX - 40, eo(A(t, l.t0, .5))), 900, -.06, 1, '79,99 €', A(t, tg - .1, .3)); if (t > tg) bubble('GRATIS', LX - 20, 780, A(t, tg, .25), '#3ad17a', '#fff', 90); },
  (t, l) => { const tc = wt(l, /centocinq/i); cam(540, 1000, 1, () => { set(t); marco(t, { look: 1, brow: .8, lid: 0, mouth: .5 }); luca(t, { armL: UP[0], armR: UP[1], smile: 1, jump: Math.abs(Math.sin(seg(t, tc, tc + .9) * Math.PI * 2)) * 40 });
      for (let i = 0; i < 8; i++) if (t > tc + i * .05) coin(LX + 190, 1500 - i * 30, 40, 0, ''); }); bubble('+150 €', LX, 760, A(t, tc, .25), '#3ad17a', '#fff', 96); },
  (t, l) => { cam(MX + 60, 980, 1.45, () => { set(t); luca(t, { smile: 1 }); marco(t, { look: 1, brow: 1, lid: 0, mouth: .6 }); }); bubble('?', MX + 180, 620, A(t, l.t0, .2), '#ffffff', C.line, 140); },
  (t, l) => { const to = wt(l, /ottanta/i); cam(LX - 60, 1000, 1.3, () => { set(t); marco(t, { look: 1 }); luca(t, { armR: [10, -200] });
      phone(LX + 70, 1030, .7, .1, () => { if (t < to) { shape(rrect(-55, -60, 110, 110, 26), C.gold, C.gold2); font(80, "'Lilita One'"); X.fillStyle = C.line; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('B', 0, -2); } else { X.fillStyle = '#3ad17a'; X.fillRect(-100, -180, 200, 360); checkMark(0, 0, 60); } }); });
      bubble('+80 €', 560, 760, A(t, to, .25), '#3ad17a', '#fff', 100); },
  (t, l) => { const tc = wt(l, /centesimo/i), ts = wt(l, /settanta/i); cam(540, 1000, 1, () => { set(t); marco(t, { look: 1 }); luca(t, { armL: [-90, -90], smile: t > tc ? 1 : .6 });
      if (t > ts + .6) for (let i = 0; i < 6; i++) { const v = clamp((t - ts - .6) * 1.4 - i * .1); if (v > 0 && v < 1) coin(lerp(LX - 80, 540, v), lerp(1150, 640, v) - Math.sin(v * Math.PI) * 140, 28, t * 8 + i, '€'); }
      if (t > tc - .2) coin(LX - 140, 1130 - 20 * Math.abs(Math.sin(t * 5)), 26, Math.sin(t * 3) * .5, '1'); });
      priceTag(540, 900, -.06, A(t, ts - .1, .25)); bubble('0,01 €', LX, 760, A(t, tc, .25), '#ffffff', C.line, 84); },
  (t, l) => { const tt = [wt(l, /invitato/i), wt(l, /tre/i), wt(l, /amici/i)], tc = wt(l, /cinquanta/i), xs = [140, 940, 540];
      cam(540, 1060, .95, () => { set(t); luca(t, { x: 380, armL: UP[0], armR: UP[1], smile: 1 }); [0, 2, 3].forEach((k, i) => friend(xs[i] === 540 ? 700 : xs[i], 1480, .55, FRIENDS[k], t, A(t, tt[i] - .2, .3))); });
      [0, 1, 2].forEach(i => bubble('+50 €', [150, 930, 690][i], 880, A(t, tc + i * .22, .25), '#3ad17a', '#fff', 64)); },
  (t, l) => { cam(540, 1000, 1, () => { set(t); luca(t, { x: 480, armL: UP[0], armR: UP[1], smile: 1, jump: Math.abs(Math.sin(t * 8)) * 20 }); for (let i = 0; i < 12; i++) if (t > l.t0 + i * .05) coin(720, 1500 - i * 30, 44, 0, ''); }); bubble('+150 €', 540, 760, A(t, l.t0, .25), '#3ad17a', '#fff', 110); },
  (t, l) => { const ti = wt(l, /incassato/i); cam(540, 1000, 1, () => { set(t); marco(t, { lid: .7, brow: -.4, mouth: 0 }); luca(t, { armL: t > ti ? UP[0] : undefined, armR: t > ti ? UP[1] : undefined, smile: 1 }); });
      bubble('−80 €', MX, 780, A(t, l.t0, .25), '#ff6a6a', '#fff'); bubble('+150 €', LX, 780, A(t, ti, .25), '#3ad17a', '#fff'); name('MARCO', MX, 1650, 1); name('LUCA', LX, 1650, 1); },
  (t, l) => { cam(540, 1000, 1, () => { set(t); marco(t, { lookY: 0, armR: [40, -170] }); luca(t, { armL: [-40, -170], smile: 1 }); }); bubble('E tu?', 540, 820, A(t, l.t0 + .1, .25), '#ffffff', C.line, 110); },
  (t, l) => { cam(540, 1000, 1, () => { set(t); marco(t, { armR: WAVE(t), smile: .6, lid: .2 }); luca(t, { armL: [-60 - Math.sin(t * 12) * 30, -230], smile: 1 }); });
      const a = A(t, l.t0, .3); X.save(); X.globalAlpha = a; X.translate(540, 760); shape(rrect(-480, -110, 960, 220, 30), '#ffffff', null); font(32, "'Lilita One'"); X.fillStyle = '#9a8fb0'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('CODICE AMICO', 0, -66);
      font(86, "'JB Mono'"); X.fillStyle = C.line; const cw = 60, x0 = -(CODE.length - 1) * cw / 2; for (let i = 0; i < CODE.length; i++) { const k = A(t, l.t0 + .1 + i * .07, .12); if (k <= 0) continue; X.globalAlpha = a * k; X.fillText(CODE[i], x0 + i * cw, 26); } X.restore();
      bubble('LINK IN BIO ↑', 540, 1020, A(t, wt(l, /link/i) - .1, .25), '#3ad17a', '#fff', 80); },
];


// ———— v2: the hook first — no build-up, the contrast in the first frame ————
function rain(t, t0, x0, x1) { for (let i = 0; i < 16; i++) { const u = (t - t0) * 1.1 - hash(i) * .4; if (u <= 0) continue; const y = -100 + ((u * 1500 + hash(i + 3) * 300) % 1800), x = x0 + hash(i + 7) * (x1 - x0) + Math.sin(t * 3 + i) * 30;
  X.save(); X.translate(x, y); X.rotate(Math.sin(t * 5 + i * 2) * .7); X.scale(1, Math.abs(Math.cos(t * 6 + i)) * .8 + .2); shape(rrect(-55, -28, 110, 56, 8), '#7fd08a', null); X.fillStyle = '#3a8a4a'; X.beginPath(); X.arc(0, 0, 14, 0, TAU); X.fill(); X.restore(); } }
function gbox(x, y, s, glow) {   // a GTA 6 game box held in front of the chest
  X.save(); X.translate(x, y); X.scale(s, s);
  if (glow > 0) { X.save(); X.globalAlpha = .5 * glow; X.fillStyle = '#fff3b0'; X.beginPath(); X.arc(0, 0, 150, 0, TAU); X.fill(); X.restore(); }
  shape(rrect(-80, -105, 160, 210, 12), '#5a1b7a', null); X.save(); path(rrect(-80, -105, 160, 210, 12)); X.clip(); X.fillStyle = '#ff7a4a'; X.beginPath(); X.arc(0, 60, 62, Math.PI, 0); X.fill(); X.fillStyle = '#241044'; for (let i = 0; i < 4; i++) X.fillRect(-76 + i * 42, 40 - (i % 2) * 26, 26, 80); X.restore();
  font(46, "'Lilita One'"); X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 8; X.strokeStyle = C.line; X.strokeText('GTA 6', 0, -58); X.fillStyle = '#fff3b0'; X.fillText('GTA 6', 0, -58);
  for (const sd of [-1, 1]) { X.fillStyle = C.skin; X.strokeStyle = C.line; X.lineWidth = 6; X.beginPath(); X.arc(sd * 80, 10, 24, 0, TAU); X.fill(); X.stroke(); }
  X.restore(); }
const HOLD = { armL: [30, 160], armR: [-30, 160] };
function duo(t, o = {}) { set(t, 1.05); marco(t, { ...HOLD, lid: o.mLid ?? .3, brow: o.mBrow ?? 0 }); luca(t, { ...(o.lUp ? { armL: UP[0], armR: UP[1] } : HOLD), smile: o.lSmile ?? .6, lid: o.lLid ?? .1, jump: o.lJump || 0 });
  gbox(MX, FY - 108, .72, o.glow || 0); if (!o.lUp) gbox(LX, FY - 108 - (o.lJump || 0), .72, o.glow || 0); }
// 0 · "Due amici. Stesso gioco." — both already holding GTA 6 in the first frame
const INTRO = (t, l) => { const punch = 1 + .14 * (1 - eo(A(t, 0, .35))), gl = A(t, wt(l, /stesso/i) - .05, .2);
  cam(540, 1000, punch, () => duo(t, { glow: gl * (.6 + .4 * Math.sin(t * 10)) })); name('MARCO', MX, 1650, 1); name('LUCA', LX, 1650, 1);
  if (t < .15) { X.fillStyle = `rgba(255,255,255,${.5 * (1 - t / .15)})`; X.fillRect(0, 0, W, H); } };
// 1 · "Uno ha pagato. L'altro… ci ha guadagnato." — −80 € slams on Marco, +150 € and a cash rain on Luca
const PAYOFF = (t, l) => { const tp = wt(l, /pagato/i), tg = wt(l, /guadagn/i) - .05, up = t > tg;
  const sh = (t > tp && t < tp + .25 ? Math.sin(t * 90) * 10 * (1 - (t - tp) / .25) : 0) + (t > tg && t < tg + .25 ? Math.sin(t * 90) * 10 * (1 - (t - tg) / .25) : 0);
  X.save(); X.translate(sh, 0); cam(540, 1000, 1, () => duo(t, { mLid: t > tp ? .75 : .3, mBrow: t > tp ? -.5 : 0, lUp: up, lSmile: up ? 1 : .6, lLid: up ? 0 : .1, lJump: up ? Math.abs(Math.sin((t - tg) * 9)) * 30 : 0 }));
  if (up) rain(t, tg, 560, 1060);
  bubble('−80 €', MX, 930, A(t, tp - .05, .2), '#ff4a4a', '#fff', 120); bubble('+150 €', LX, 930, A(t, tg, .2), '#2fd16f', '#fff', 130);
  name('MARCO', MX, 1650, 1); name('LUCA', LX, 1650, 1); X.restore();
  if (t > tp && t < tp + .2) { X.fillStyle = `rgba(255,60,60,${.45 * (1 - (t - tp) / .2)})`; X.fillRect(0, 0, W, H); }
  if (t > tg && t < tg + .2) { X.fillStyle = `rgba(80,255,140,${.4 * (1 - (t - tg) / .2)})`; X.fillRect(0, 0, W, H); } };
const ORDER = [INTRO, PAYOFF, S[3], S[5], S[6], S[7], S[8], S[9], S[10], S[11], S[12], S[13], S[14]];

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
    ORDER[i](t, L[i]);
    captions(t, CH);
    const k = seg(t, L[i].t0 - .2, L[i].t0 - .12); if (i && k > 0 && k < 1) { X.fillStyle = `rgba(255,255,255,${.35 * (1 - k)})`; X.fillRect(0, 0, W, H); }
  }
  const EV = [{ t: 0, type: 'zap' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .2, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /stesso/i, 'ding'); at(1, /pagato/i, 'snap'); at(1, /guadagn/i, 'cash', -.05); at(1, /guadagn/i, 'boing', -.05);
  for (let i = 0; i < 5; i++) at(2, /ottanta/i, 'coin', i * .12); at(3, /gratis/i, 'snap'); at(4, /centocinq/i, 'cash'); at(5, /come/i, 'boing'); at(6, /ottanta/i, 'cash'); at(7, /centesimo/i, 'ting');
  at(8, /invitato/i, 'pop'); at(8, /tre/i, 'pop'); at(8, /amici/i, 'pop'); for (let i = 0; i < 3; i++) at(8, /cinquanta/i, 'coin', i * .22); at(9, /centocinq/i, 'cash'); at(10, /incassato/i, 'cash'); at(11, /tu/i, 'pop'); at(12, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
