// TikTok Shop: panno che non lascia aloni né pelucchi. Problema → normale → Aspetta → furbo.
import { cine, pill, CX, back, clamp, lerp, ease, X, rr, sparkles, rays } from './cine.js';
import { ST } from './story.js';
import { HERO, GRAY, setWarm, setCold } from './cine.js';
const hsh = k => { const v = Math.sin(k * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
function setBath(t, cold) { X.fillStyle = cold ? '#9aa1ab' : '#cfe3e6'; X.fillRect(-1500, -1500, 4100, 5000);
  X.strokeStyle = cold ? 'rgba(60,65,75,.35)' : 'rgba(90,130,140,.3)'; X.lineWidth = 4; for (let x = -1500; x < 2600; x += 120) { X.beginPath(); X.moveTo(x, -1500); X.lineTo(x, 1440); X.stroke(); } for (let y = -1500; y < 1440; y += 120) { X.beginPath(); X.moveTo(-1500, y); X.lineTo(2600, y); X.stroke(); }
  X.fillStyle = cold ? '#5b6068' : '#8aa7ad'; X.fillRect(-1500, 1440, 4100, 2000); if (cold) { X.fillStyle = 'rgba(30,32,38,.35)'; X.fillRect(-1500, -1500, 4100, 5000); } }
// surface: kind mirror|window|steel; dirt 0..1; clean = wipe progress 0..1 (left→right); beam = light sweep x
function surface(kind, x, y, w, h, t, dirt, clean, beam) { X.save(); X.translate(x, y);
  const fr = kind === 'steel' ? '#6b7280' : kind === 'window' ? '#f5f5f0' : '#c9a24a'; rr(-w / 2 - 22, -h / 2 - 22, w + 44, h + 44, kind === 'mirror' ? 40 : 14, fr, 7);
  const g = X.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); if (kind === 'steel') { g.addColorStop(0, '#8d949e'); g.addColorStop(.5, '#b9c0c8'); g.addColorStop(1, '#7a828c'); } else { g.addColorStop(0, '#bfe3f2'); g.addColorStop(.5, '#e8f7fc'); g.addColorStop(1, '#a9d3e6'); }
  X.beginPath(); X.roundRect(-w / 2, -h / 2, w, h, kind === 'mirror' ? 24 : 6); X.fillStyle = g; X.fill(); X.save(); X.clip();
  if (kind === 'window') { X.fillStyle = '#7cc4e8'; X.fillRect(-w / 2, -h / 2, w, h * .6); X.fillStyle = '#6ab04c'; X.fillRect(-w / 2, h * .1, w, h * .4); }
  // dirty layer, clipped to the not-yet-cleaned part
  const cx = -w / 2 + clean * (w + 40); X.save(); X.beginPath(); X.rect(cx, -h / 2, w + 40, h); X.clip();
  const vis = dirt * (.55 + .45 * (beam !== undefined ? clamp(1 - Math.abs(beam) / 220) : 0));
  X.lineCap = 'round'; for (let k = 0; k < 9; k++) { X.strokeStyle = `rgba(255,255,255,${.55 * vis})`; X.lineWidth = 16 + hsh(k) * 18; X.beginPath(); const yy = -h / 2 + 60 + hsh(k + 3) * (h - 120), r = 80 + hsh(k + 5) * 90; X.arc(-w / 2 + 60 + hsh(k + 7) * (w - 120), yy + r, r, -2.5, -.6); X.stroke(); }
  for (let k = 0; k < 7; k++) { X.strokeStyle = `rgba(120,110,95,${.35 * dirt})`; X.lineWidth = 10; X.beginPath(); const yy = -h / 2 + 40 + hsh(k + 11) * (h - 80); X.moveTo(-w / 2 + 30, yy); X.bezierCurveTo(-w / 6, yy - 40, w / 6, yy + 40, w / 2 - 30, yy - 10); X.stroke(); }
  for (let k = 0; k < 34; k++) { const px = -w / 2 + hsh(k + 20) * w, py = -h / 2 + hsh(k + 40) * h, a = hsh(k + 60) * 6.28; X.strokeStyle = `rgba(70,60,55,${.85 * dirt})`; X.lineWidth = 3.5; X.beginPath(); X.moveTo(px, py); X.quadraticCurveTo(px + Math.cos(a) * 14, py + Math.sin(a + 1) * 14, px + Math.cos(a) * 26, py + Math.sin(a) * 26); X.stroke(); }
  X.restore();
  // clean shine
  if (clean > 0) { X.save(); X.beginPath(); X.rect(-w / 2, -h / 2, cx + w / 2, h); X.clip(); const s = ((t * .6) % 1.6) - .3; X.fillStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.moveTo(-w / 2 + s * w * 1.6, -h / 2); X.lineTo(-w / 2 + s * w * 1.6 + 70, -h / 2); X.lineTo(-w / 2 + s * w * 1.6 - 130, h / 2); X.lineTo(-w / 2 + s * w * 1.6 - 200, h / 2); X.fill(); X.restore(); }
  if (beam !== undefined) { X.fillStyle = 'rgba(255,250,220,.25)'; X.beginPath(); X.moveTo(beam - 60, -h / 2); X.lineTo(beam + 60, -h / 2); X.lineTo(beam - 60, h / 2); X.lineTo(beam - 180, h / 2); X.fill(); }
  X.restore();
  if (kind === 'window') { X.fillStyle = '#f5f5f0'; X.fillRect(-8, -h / 2, 16, h); X.fillRect(-w / 2, -8, w, 16); }
  X.restore(); }
const cloth = (s = 1, grey) => () => { X.save(); X.rotate(-.5); X.scale(s, s); if (grey) { X.fillStyle = '#8b8f96'; X.beginPath(); X.moveTo(-60, -40); for (let k = 0; k <= 8; k++) X.lineTo(-60 + k * 15, 40 + (k % 2 ? 14 : 0)); X.lineTo(60, -40); X.closePath(); X.fill(); X.strokeStyle = '#141418'; X.lineWidth = 5; X.stroke(); }
  else { rr(-70, -55, 140, 110, 18, '#14b8a6', 6); X.strokeStyle = 'rgba(255,255,255,.7)'; X.setLineDash([8, 7]); X.lineWidth = 3; X.strokeRect(-56, -41, 112, 82); X.setLineDash([]); X.fillStyle = 'rgba(255,255,255,.25)'; for (let i = -50; i < 60; i += 14) X.fillRect(i, -41, 5, 82); } X.restore(); };
const wipe = (t0, t1, grey) => (t) => { const on = t > t0 && t < t1, k = on ? Math.sin((t - t0) * 11) : 0; return { armR: [72 + 12 * k, 4 - 10 * Math.cos((t - t0) * 11) * (on ? 1 : 0), 'fist'], hold: cloth(1, grey) }; };
const M = (kind = 'mirror') => ({ x: 690, y: 820, w: kind === 'steel' ? 340 : 360, h: kind === 'window' ? 460 : 540 });
const S = (kind, dirt, clean, beam) => (t) => { const m = M(kind); surface(kind, m.x, m.y, m.w, m.h, t, dirt(t), clean(t), beam && beam(t)); if (clean(t) > .05) sparkles(t, 0, m.x, m.y, m.w * .45, m.h * .45, 10, clean(t)); };
const C = (t0, d = 1.1) => t => ease(clamp((t - t0) / d));
cine({ KEY: /^(aloni|pelucchi|ovunque|dappertutto|restano|Aspetta|panno|passata|lucido|Niente|carrello|sotto|indietro)$/i,
  words: { luc: [0, /luce/], alo: [0, /aloni/], pel: [0, /pelucchi/], sol: [1, /solito/], car: [1, /carta/], spr: [1, /spray/], res: [1, /restano/], usa: [3, /usa/], una: [3, /passata/], luc2: [3, /lucido/], nie: [3, /Niente/], pel2: [3, /pelucchi/], spe: [4, /Specchi/], vet: [4, /vetri/], acc: [4, /acciaio/], via: [4, /via/], car2: [5, /carrello/], pro: [5, /Provalo/] },
  shots: T => [
    [0, ST.hero(null, { set: t => setBath(t), back: S('mirror', () => 1, () => 0, t => lerp(-260, 260, clamp((t - T.luc + .3) / 1.6))), pose: () => ({ armR: [72, 2, 'point'], face: { sad: 1 } }),
      ui: (t, u) => { if (t > T.alo) pill('ALONI OVUNQUE 😩', CX, 250, back(clamp((t - T.alo) / .3), 2.2), '#c4121c', 54); if (t > T.pel) pill('PELUCCHI DAPPERTUTTO', CX, 360, back(clamp((t - T.pel) / .3), 2.2), '#1d1d24', 48); } })],
    [T.pel + .55, { c: [690, 820], z: [1.9, 2.1], draw: (t, u) => { setBath(t); S('mirror', () => 1, () => 0, t => lerp(-200, 200, clamp(u / 1.2)))(t); }, ui: () => {} }],
    [T.L(1), ST.gray(null, { set: t => setBath(t, 1), back: S('mirror', t => t > T.res ? 1 : .9, () => 0), pose: wipe(T.L(1) + .2, T.res, 1),
      ui: (t, u) => { const n = t > T.spr ? '3ª PASSATA: SPRAY' : t > T.car ? '2ª PASSATA: CARTA' : '1ª PASSATA: STRACCIO'; pill(n, CX, 300, back(clamp(u / .3), 2.2), '#4b5563', 46); } })],
    [T.res, ST.grayClose('😩')],
    [T.L(2), ST.aspetta()],
    [T.usa, ST.hero(null, { set: t => setBath(t), back: S('mirror', () => 1, () => 0), pose: () => ({ armR: [150, 40, 'fist'], hold: cloth(1.5), face: { grin: 1 } }),
      ui: (t, u) => { sparkles(t, t - u, 470, 520, 120, 90, 10, 1); pill('IL PANNO FURBO ✨', CX, 300, back(clamp(u / .3), 2.2), '#0f766e', 54); } })],
    [T.una - .1, ST.hero(null, { set: t => setBath(t), back: S('mirror', () => 1, C(T.una)), pose: wipe(T.una, T.una + 1.1),
      ui: (t, u) => pill('UNA PASSATA ✨', CX, 300, back(clamp(u / .3), 2.2), '#0f766e', 54) })],
    [T.nie - .15, { c: [690, 820], z: [1.6, 1.75], draw: (t, u) => { setBath(t); S('mirror', () => 1, () => 1)(t); },
      ui: (t, u) => { pill('✔ NIENTE ALONI', CX, 300, back(clamp(u / .3), 2.2), '#16a34a', 56); if (t > T.pel2) pill('✔ NIENTE PELUCCHI', CX, 420, back(clamp((t - T.pel2) / .3), 2.2), '#16a34a', 56); } }],
    ...[['mirror', T.spe, 'SPECCHI'], ['window', T.vet, 'VETRI'], ['steel', T.acc, 'ACCIAIO']].map(([k, t0, lb]) => [t0 - .1, ST.hero(null, { set: k === 'steel' ? setWarm : t => setBath(t), back: S(k, () => 1, C(t0, .55)), pose: wipe(t0, t0 + .6), ui: (t, u) => pill(lb + ' ✔', CX, 300, back(clamp(u / .3), 2.2), '#0f766e', 56) })]),
    [T.L(5), { c: [540, 960], z: [1, 1.04], draw: (t, u) => { setWarm(t); rays(540, 760, .4, t, '94,234,212'); X.save(); X.translate(420, 600); cloth(2.3)(); X.restore(); sparkles(t, t - u, 420, 600, 260, 180, 16, 1);
        HERO(640, 1460, .5, { t, armR: [150, 30, 'open'], face: { grin: 1, shades: 1 } }); },
      ui: (t, u) => { pill('NIENTE ALONI · NIENTE PELUCCHI', CX, 300, back(clamp(u / .3), 2.2), '#0f766e', 42); if (t > T.car2 - .1) { pill('🛒 LO TROVI NEL CARRELLO', CX, 1110, back(clamp((t - T.car2 + .1) / .3), 2.2), '#f97316', 52); const b = Math.sin(t * 8) * 14;  } } }] ],
  shakes: T => [[T.L(2), 14, .35], [T.nie - .15, 10, .3]],
  sounds: (T, at) => { at(0, 'drone', .6); at(T.luc, 'shine', .4); at(T.alo, 'fail', .6); at(T.pel, 'thud');
    [T.L(1) + .2, T.car, T.spr].forEach(x => at(x, 'squeak')); at(T.res, 'fail', .7); at(T.L(2), 'hit'); at(T.L(2), 'boom', .5);
    at(T.usa, 'shine'); at(T.una, 'squeak'); at(T.una + .9, 'shine'); at(T.nie - .15, 'ding'); at(T.pel2, 'ding'); [T.spe, T.vet, T.acc].forEach(x => { at(x, 'squeak', .6); at(x + .5, 'shine', .5); }); at(T.car2, 'pop'); } });
