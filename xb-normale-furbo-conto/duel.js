// "Persona normale vs persona furba" — every shot has the characters on screen. Split-screen hook with VS, alternating normal (cold) / furbo (warm) scenes
// where the characters handle the props themselves, split-screen result (0 € vs +50 €). Built on the cine engine (cuts, punch-in, captions).
import { SH, HERO, GRAY, setWarm, setCold, X, CX, clamp, lerp, back, ease, tag, pill, bigNum, rays, coinBurst, rr, phone, cardShape, sayBubble } from './cine.js';
import { pos } from './flat.js';
export const holdCard = kind => () => { X.rotate(-1.4); X.translate(0, 70); cardShape(kind, .8); };
const CH = { x: 250, y: 1500, s: .6 };
function half(side, t, fn) { X.save(); X.beginPath(); if (side < 0) X.rect(-1500, -1500, 1980, 5000); else X.rect(480, -1500, 3000, 5000); X.clip(); fn(); X.restore(); }
function divider(t) { X.save(); X.strokeStyle = '#fff'; X.lineWidth = 10; X.shadowColor = '#fff'; X.shadowBlur = 20; X.beginPath(); for (let k = 0; k <= 20; k++) { const y = -200 + k * 120; X.lineTo(480 + (k % 2 ? 16 : -16), y); } X.stroke(); X.restore(); }
function vs(t, k) { if (k <= 0) return; X.save(); X.translate(CX, 690); X.scale(k, k); X.rotate(-.08); X.fillStyle = '#e0232c'; X.beginPath(); X.arc(0, 0, 82, 0, 7); X.fill(); X.lineWidth = 8; X.strokeStyle = '#fff'; X.stroke(); X.fillStyle = '#fff'; X.font = "78px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('VS', 0, 6); X.restore(); }
function splitScene(t, P) { half(-1, t, () => { setCold(t); GRAY(250, 1430, .6, { t, ...(P.grayPose ? P.grayPose(t) : {}) }); });
  half(1, t, () => { setWarm(t); HERO(700, 1430, .6, { t, face: { grin: 1, ...(P.heroFace ? P.heroFace(t) : {}) }, ...(P.heroPose ? P.heroPose(t) : {}) }); }); divider(t); }
export const DU = {
  // hook: split screen, NORMALE vs FURBO, situation pill, reveal pill
  split: (P = {}) => ({ c: [540, 960], z: [1.0, 1.06], draw: (t, u) => { splitScene(t, P); P.extra && P.extra(t, u); },
    ui: (t, u) => { tag('NORMALE', 270, 230, clamp(u / .25), '#6b7280', 52); tag('FURBO', 690, 230, clamp((u - .15) / .25), '#16a34a', 52); vs(t, back(clamp((u - .25) / .3), 2.4));
      if (P.sit) pill(P.sit, CX, 380, back(clamp((t - P.tSit) / .3), 2.2), '#1d1d24', 54); if (P.rev && t > P.tRev) pill(P.rev, CX, 500, back(clamp((t - P.tRev) / .3), 2.2), '#16a34a', 50); } }),
  // normal person scene: gray character + prop he handles
  normal: (prop, P = {}) => ({ c: [520, 1000], z: [1.1, 1.18], draw: (t, u) => { setCold(t); GRAY(CH.x, CH.y, CH.s, { t, armR: [20, 10, 'open'], ...(P.pose ? P.pose(t, u) : {}) }); prop && prop(t, u); },
    ui: (t, u) => { tag('NORMALE', CX, 230, clamp(u / .2), '#6b7280', 54); P.ui && P.ui(t, u); } }),
  furbo: (prop, P = {}) => ({ c: [520, 1000], z: [1.1, 1.18], draw: (t, u) => { setWarm(t); HERO(CH.x, CH.y, CH.s, { t, armR: [40, -30, 'open'], face: { grin: 1 }, gest: .2, ...(P.pose ? P.pose(t, u) : {}) }); prop && prop(t, u); },
    ui: (t, u) => { tag('FURBO', CX, 230, clamp(u / .2), '#16a34a', 54); P.ui && P.ui(t, u); } }),
  // result split: 0 € vs +50 € (+50 per friend at the given times)
  result: (steps, P = {}) => ({ c: [540, 960], z: [1.0, 1.04], draw: (t, u) => { splitScene(t, { grayPose: () => ({ armR: [30, 100, 'open'], armL: [30, 100, 'open'], tilt: -8 }), heroPose: () => ({ armR: [150, 20, 'fist'], armL: [150, 20, 'fist'], hop: .25 }), heroFace: () => ({ shades: 1 }) });
      const n = steps.filter(x => t > x).length; if (n) coinBurst(t, steps[n - 1], 690, 560, 14); },
    ui: (t, u) => { tag('NORMALE', 270, 230, 1, '#6b7280', 52); tag('FURBO', 690, 230, 1, '#16a34a', 52); tag('RISULTATO', CX, 340, clamp(u / .25), '#1d1d24', 50);
      bigNum('0 €', 270, 520, 120, '#c9ccd2', 10, back(clamp((u - .2) / .3), 2.4)); const n = steps.filter(x => t > x).length;
      if (n) { rays(690, 520, .35, t, '120,255,160'); bigNum('+' + (n * 50) + ' €', 690, 520, 120, '#4ade80', 40, back(clamp((t - steps[n - 1]) / .25), 2.4)); }
      P.ui && P.ui(t, u); } }),
  grayClose: (word) => SH.grayClose({ word, armR: [30, 100, 'open'], armL: [30, 100, 'open'] }),
  heroWin: (txt) => ({ c: [520, 1000], z: [1.12, 1.2], draw: (t, u) => { setWarm(t); rays(560, 640, .5, t, '120,255,160'); HERO(CH.x, CH.y, CH.s, { t, armR: [150, 20, 'fist'], armL: [150, 20, 'fist'], face: { grin: 1, shades: 1 }, hop: .3 }); coinBurst(t, t - u + .05, 600, 700, 18); },
    ui: (t, u) => { tag('FURBO', CX, 230, 1, '#16a34a', 54); bigNum(txt, 600, 520, 150, '#4ade80', 50, back(clamp(u / .3), 2.4)); } }),
  cta: SH.cta,
};
// props (world space, right side of the frame)
export const PR = {
  phone: scr => (t, u) => { const k = ease(clamp(u / .3)); phone(650, lerp(1300, 860, k), .72, (w, h) => scr(w, h, t), .05); },
  pos: (kind, tOk, total, lbl = 'TOTALE') => (t, u) => { X.fillStyle = '#2a2a2e'; X.fillRect(652, 1120, 16, 380); pos(660, 900, 1.0, t > tOk ? 'ok' : 'wait', total, lbl); if (kind === 'buddy' && t > tOk) coinBurst(t, tOk + .05, 660, 760, 14); },
};
export const payPose = (kind, tOk) => (t, u) => { const r = ease(clamp((t - tOk + .55) / .4)) * (1 - ease(clamp((t - tOk - .35) / .3))); return { armR: [lerp(20, 72, r), lerp(10, 2, r), 'fist'], hold: r > .05 ? holdCard(kind) : null }; };
export const pointPose = () => ({ armR: [72, 2, 'point'] });
