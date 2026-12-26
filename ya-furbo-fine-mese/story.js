// "Problema → persona normale → Aspetta → soluzione" scenes: the characters are always on screen and handle the props (phone, receipt, POS).
import { SH, HERO, GRAY, setWarm, setCold, X, CX, clamp, lerp, back, ease, tag, pill, bigNum, rays, coinBurst, rr, phone, cardShape } from './cine.js';
import { pos } from './flat.js';
const CH = { x: 250, y: 1500, s: .6 };
const hsh = k => { const v = Math.sin(k * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
export function setShop(t) { const g = X.createLinearGradient(0, -400, 0, 2300); g.addColorStop(0, '#f4efe3'); g.addColorStop(1, '#d9cfba'); X.fillStyle = g; X.fillRect(-1500, -1500, 4100, 5000);
  const C = ['#e0232c', '#f59e0b', '#16a34a', '#2563eb', '#7c3aed', '#f4c518'];
  for (let r = 0; r < 4; r++) { const y = 250 + r * 290; rr(-100, y + 200, 1300, 26, 6, '#8b6b4a', 5); for (let k = 0; k < 16; k++) { const w = 50 + hsh(r * 16 + k) * 30, h = 90 + hsh(k + r * 7) * 90; rr(-80 + k * 80, y + 200 - h, w, h, 6, C[(k + r) % 6], 4); } }
  X.fillStyle = '#cbbfa6'; X.fillRect(-1500, 1440, 4100, 2000); X.fillStyle = 'rgba(0,0,0,.08)'; X.fillRect(-1500, 1440, 4100, 12); X.fillStyle = 'rgba(244,239,227,.55)'; X.fillRect(-1500, -1500, 4100, 5000); }
export function wallCal(x, y, s, day) { X.save(); X.translate(x, y); X.scale(s, s); rr(-110, -120, 220, 240, 14, '#fbfbf6', 6); X.fillStyle = '#c4121c'; X.beginPath(); X.roundRect(-107, -117, 214, 60, [10, 10, 0, 0]); X.fill();
  X.fillStyle = '#fff'; X.font = "34px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('MESE', 0, -86); X.fillStyle = '#1d1d24'; X.font = "120px 'Anton'"; X.fillText(String(day), 0, 30); X.restore(); }
export function receipt(x, y, s, rot, rows, total) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.fillStyle = 'rgba(0,0,0,.25)'; X.fillRect(-112, -178, 240, 370); X.fillStyle = '#fbf8f0'; X.fillRect(-120, -188, 240, 370); X.strokeStyle = '#141418'; X.lineWidth = 4; X.strokeRect(-120, -188, 240, 370);
  X.fillStyle = '#1d1d24'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.font = "30px 'Lilita One'"; X.fillText('SCONTRINO', 0, -150); X.font = "20px 'JB Mono'"; rows.forEach((r, k) => { X.textAlign = 'left'; X.fillText(r[0], -100, -100 + k * 34); X.textAlign = 'right'; X.fillText(r[1], 100, -100 + k * 34); });
  X.setLineDash([6, 6]); X.beginPath(); X.moveTo(-100, 90); X.lineTo(100, 90); X.stroke(); X.setLineDash([]); X.font = "700 32px 'JB Mono'"; X.textAlign = 'center'; X.fillText(total, 0, 135); X.restore(); }
// scenes
export const ST = {
  hero: (prop, P = {}) => ({ c: P.c || [520, 1000], z: P.z || [1.1, 1.18], draw: (t, u) => { (P.set || setWarm)(t); P.back && P.back(t, u); HERO(CH.x, CH.y, CH.s, { t, armR: [40, -30, 'open'], face: { grin: 1 }, gest: .2, ...(P.pose ? P.pose(t, u) : {}) }); prop && prop(t, u); },
    ui: (t, u) => P.ui && P.ui(t, u) }),
  gray: (prop, P = {}) => ({ c: P.c || [520, 1000], z: P.z || [1.1, 1.18], draw: (t, u) => { (P.set || setCold)(t); P.back && P.back(t, u); GRAY(CH.x, CH.y, CH.s, { t, armR: [20, 10, 'open'], ...(P.pose ? P.pose(t, u) : {}) }); prop && prop(t, u); },
    ui: (t, u) => P.ui && P.ui(t, u) }),
  grayClose: (word) => SH.grayClose({ word, armR: [30, 100, 'open'], armL: [30, 100, 'open'] }),
  aspetta: (word = 'ASPETTA ☝️') => SH.heroClose(word, { face: { grin: 1 }, armR: [140, 40, 'point'] }),
  win: (txt) => ({ c: [520, 1000], z: [1.12, 1.2], draw: (t, u) => { setWarm(t); rays(560, 640, .5, t, '120,255,160'); HERO(CH.x, CH.y, CH.s, { t, armR: [150, 20, 'fist'], armL: [150, 20, 'fist'], face: { grin: 1, shades: 1 }, hop: .3 }); coinBurst(t, t - u + .05, 600, 700, 18); },
    ui: (t, u) => bigNum(txt, 600, 500, 150, '#4ade80', 50, back(clamp(u / .3), 2.4)) }),
  cta: SH.cta,
};
export const PR = {
  phone: scr => (t, u) => { const k = ease(clamp(u / .3)); phone(650, lerp(1300, 860, k), .72, (w, h) => scr(w, h, t), .05); },
  pos: (kind, tOk, total, lbl = 'TOTALE') => (t, u) => { X.fillStyle = '#2a2a2e'; X.fillRect(652, 1120, 16, 380); pos(660, 900, 1.0, t > tOk ? 'ok' : 'wait', total, lbl); if (kind === 'buddy' && t > tOk) coinBurst(t, tOk + .05, 660, 760, 14); },
  receipt: (rows, total) => (t, u) => { const k = ease(clamp(u / .3)); receipt(660, lerp(1300, 880, k), 1.25, .06, rows, total); },
};
export const holdCard = kind => () => { X.rotate(-1.4); X.translate(0, 70); cardShape(kind, .8); };
export const payPose = (kind, tOk) => (t, u) => { const r = ease(clamp((t - tOk + .55) / .4)) * (1 - ease(clamp((t - tOk - .35) / .3))); return { armR: [lerp(20, 72, r), lerp(10, 2, r), 'fist'], hold: r > .05 ? holdCard(kind) : null }; };
export const pointPose = (face) => () => ({ armR: [72, 2, 'point'], ...(face ? { face } : {}) });
