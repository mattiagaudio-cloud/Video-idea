// "Cine" engine — fast-cut, shot-per-sentence montage for the ferret series (format: situation with a number → "la persona normale…" → "Aspetta." → the smart move).
// Every shot has its own set, framing and slow camera drift; hard cuts with a punch-in, whoosh and a quick flash. Safe zone: x 70–880, y 170–1400.
import { clamp, lerp, back, A, X, SC, W, H, tag } from './kit.js';
import { capGroups, bigCaps } from './caps.js';
import { ease, rr, phone, codeScreen, cardShape, pos } from './flat.js';
import { CODE } from './shots.js';
import { wolf as wolf0, rays, shake, coinBurst, sparkles } from './fx.js';
import { chatScreen, billNote, saldoScreen } from './more.js';
import { CX, cam, pill, bigNum, sayBubble, endCTA, vig, finish, miniPerson } from './duo.js';
export const HERO = (x, y, s, P = {}) => wolf0(x, y, s, { ...P, kind: 'ferret' });
export const GRAY = (x, y, s, P = {}) => wolf0(x, y, s, { ...P, kind: 'gray' });
// head centres (world) for close-ups
export const heroHead = (x, y, s) => [x + 36 * s, y - 1010 * s];
export const grayHead = (x, y, s) => [x, y - 1130 * s];
const hsh = k => { const v = Math.sin(k * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

// ---------- sets ----------
export function setWarm(t) { const g = X.createLinearGradient(0, -400, 0, 2300); g.addColorStop(0, '#33204a'); g.addColorStop(1, '#120b1f'); X.fillStyle = g; X.fillRect(-1500, -1500, 4100, 5000);
  // window with night city
  rr(600, 330, 330, 460, 10, '#0d1430', 10); X.save(); X.beginPath(); X.rect(606, 336, 318, 448); X.clip(); for (let k = 0; k < 9; k++) { const bx = 600 + k * 40, bh = 120 + hsh(k) * 220; X.fillStyle = '#1b2348'; X.fillRect(bx, 790 - bh, 36, bh); for (let j = 0; j < 8; j++) if (hsh(k * 9 + j) > .55) { X.fillStyle = `rgba(255,214,120,${.5 + .4 * Math.sin(t * 2 + k + j)})`; X.fillRect(bx + 6 + (j % 2) * 14, 790 - bh + 14 + Math.floor(j / 2) * 26, 8, 10); } } X.restore();
  X.strokeStyle = '#2a1a12'; X.lineWidth = 10; X.beginPath(); X.moveTo(765, 330); X.lineTo(765, 790); X.moveTo(600, 560); X.lineTo(930, 560); X.stroke();
  // lamp glow
  X.save(); X.globalCompositeOperation = 'lighter'; const r = X.createRadialGradient(200, 420, 10, 200, 420, 700); r.addColorStop(0, 'rgba(255,190,110,.28)'); r.addColorStop(1, 'rgba(255,190,110,0)'); X.fillStyle = r; X.fillRect(-500, -300, 1400, 1400); X.restore();
  X.fillStyle = '#2a1a12'; X.fillRect(-1500, 1440, 4100, 2000); X.strokeStyle = 'rgba(0,0,0,.25)'; X.lineWidth = 4; for (let k = -10; k < 30; k++) { X.beginPath(); X.moveTo(k * 90, 1440); X.lineTo(k * 90 - 200, 2100); X.stroke(); }
  X.fillStyle = 'rgba(255,190,110,.06)'; X.fillRect(-1500, 1440, 4100, 14); }
export function setCold(t) { const g = X.createLinearGradient(0, -400, 0, 2300); g.addColorStop(0, '#4a4f58'); g.addColorStop(1, '#23262c'); X.fillStyle = g; X.fillRect(-1500, -1500, 4100, 5000);
  X.fillStyle = 'rgba(255,255,255,.04)'; for (let k = 0; k < 6; k++) X.fillRect(80 + k * 170, -200, 70, 1640);
  X.fillStyle = '#2b2e34'; X.fillRect(-1500, 1440, 4100, 2000); X.fillStyle = 'rgba(255,255,255,.05)'; X.fillRect(-1500, 1440, 4100, 10); }
export function setDark(t, spotX = 540, spotY = 1000) { X.fillStyle = '#07060c'; X.fillRect(-1500, -1500, 4100, 5000);
  X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createLinearGradient(0, -100, 0, spotY); g.addColorStop(0, 'rgba(255,214,150,.2)'); g.addColorStop(1, 'rgba(255,214,150,.05)'); X.fillStyle = g; X.beginPath(); X.moveTo(spotX - 70, -200); X.lineTo(spotX + 70, -200); X.lineTo(spotX + 420, spotY + 100); X.lineTo(spotX - 420, spotY + 100); X.closePath(); X.fill();
  for (let k = 0; k < 36; k++) { const y = ((hsh(k) * 1200 + t * (12 + k % 5 * 7)) % 1200) - 150, x = spotX + (hsh(k + 50) - .5) * (160 + y * .7) + Math.sin(t + k) * 10; X.fillStyle = `rgba(255,230,190,${.2 + .35 * Math.abs(Math.sin(t * 1.3 + k))})`; X.beginPath(); X.arc(x, y, 2 + k % 3, 0, 7); X.fill(); } X.restore(); }
export function desk(x, y, w = 520, col = '#5a3620') { rr(x - w / 2, y, w, 40, 8, col, 6); rr(x - w / 2 + 30, y + 40, 26, 300, 4, '#2a1a12', 5); rr(x + w / 2 - 56, y + 40, 26, 300, 4, '#2a1a12', 5); }

// ---------- reusable shots: each returns { c:[cx,cy], z:[z0,z1], draw(t,u), ui(t,u) } ----------
export const SH = {
  // spotlit object in the dark (hook)
  spot: (drawObj, head, sub) => ({ c: [540, 960], z: [1.08, 1.0], draw: (t, u) => { setDark(t, 540, 1000); X.fillStyle = '#2b1a10'; X.beginPath(); X.ellipse(540, 1040, 470, 120, 0, 0, 7); X.fill(); drawObj(t, u); },
    ui: (t, u) => { if (head) { const n = Math.floor(clamp(u / .45) * head.length); X.save(); X.textAlign = 'center'; X.textBaseline = 'middle'; X.font = "92px 'Anton'"; X.shadowColor = 'rgba(255,214,150,.6)'; X.shadowBlur = 24; X.fillStyle = '#fff3dc'; X.fillText(head.slice(0, n), CX, 300); X.restore(); } if (sub) sub(t, u); } }),
  // hero extreme close-up (Aspetta / Fermati), finger up
  heroClose: (word, P = {}) => { const [hx, hy] = heroHead(380, 1500, .62); return { c: [hx + 40, hy + 110], z: [2.9, 3.1], draw: (t, u) => { setWarm(t); HERO(380, 1500, .62, { t, armR: P.armR || [140, 40, 'point'], armL: [8, 6, 'open'], face: P.face || { grin: 1 }, tilt: -4 }); },
    ui: (t, u) => { if (word) pill(word, CX, 290, back(clamp((u - .02) / .25), 2.4), P.col || '#e0232c', 76); } }; },
  heroMid: (P = {}) => ({ c: [480, 1050], z: [1.12, 1.2], draw: (t, u) => { setWarm(t); if (P.desk) desk(640, 1180); const en = P.enter ? ease(clamp(u / .4)) : 1; HERO(lerp(-200, 330, en), 1500, .62, { t, armR: P.armR || [40, -30, 'open'], armL: P.armL, face: P.face || { grin: 1 }, gest: P.gest ?? .3, hop: P.enter && en < 1 ? .3 : 0, hold: P.hold }); P.extra && P.extra(t, u); },
    ui: (t, u) => { tag(P.label || 'IL FURBO', CX, 250, A(t, t - u + .02, .25), '#16a34a', 58); P.ui && P.ui(t, u); } }),
  grayMid: (P = {}) => ({ c: [500, 1050], z: [1.15, 1.08], draw: (t, u) => { setCold(t); if (P.desk) desk(640, 1180, 520, '#4a4d55'); GRAY(380, 1500, .62, { t, armR: P.armR || [20, 10, 'open'], armL: P.armL, tilt: P.tilt || 0, hold: P.hold }); P.extra && P.extra(t, u); },
    ui: (t, u) => { tag('LA PERSONA NORMALE', CX, 250, A(t, t - u + .02, .25), '#6b7280', 54); P.ui && P.ui(t, u); } }),
  grayClose: (P = {}) => { const [hx, hy] = grayHead(420, 1500, .62); return { c: [hx, hy + 120], z: [2.1, 2.25], draw: (t, u) => { setCold(t); GRAY(420, 1500, .62, { t, armR: P.armR || [10, 6, 'open'], armL: P.armL || [10, 6, 'open'], tilt: -8 + Math.sin(t * 1.5) * 2 }); },
    ui: (t, u) => { if (P.word) pill(P.word, CX, 290, back(clamp((u - .05) / .25), 2.4), '#6b7280', 66); P.ui && P.ui(t, u); } }; },
  // inserts
  phone: (scr, P = {}) => ({ c: [540, 960], z: [1.0, 1.08], draw: (t, u) => { (P.cold ? setCold : setWarm)(t); X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(-1500, -1500, 4100, 5000); const k = ease(clamp(u / .3)); phone(480, lerp(1500, 820, k), 1.12, (w, h) => scr(w, h, t), lerp(.15, -.03, k)); },
    ui: (t, u) => { P.label && tag(P.label, CX, 210, A(t, t - u + .02, .25), P.col || '#6d4bff', 50); P.ui && P.ui(t, u); } }),
  pos: (kind, tOk, total, P = {}) => ({ c: [540, 900], z: [1.05, 1.15], draw: (t, u) => { (kind === 'buddy' ? setWarm : setCold)(t); X.fillStyle = 'rgba(0,0,0,.3)'; X.fillRect(-1500, -1500, 4100, 5000); const ok = t > tOk;
      pos(560, 860, 1.45, ok ? 'ok' : 'wait', total, P.lbl || 'TOTALE'); const q = ease(clamp((t - tOk + .55) / .45)); X.save(); X.translate(lerp(1250, 640, q), lerp(1300, 700, q)); X.rotate(-.35);
      // sleeve + glove + card
      X.fillStyle = kind === 'buddy' ? '#1f7a4a' : '#86888d'; X.strokeStyle = '#141418'; X.lineWidth = 8; X.beginPath(); X.roundRect(60, -40, 900, 110, 30); X.fill(); X.stroke(); X.fillStyle = kind === 'buddy' ? '#fff' : '#8d8f94'; X.beginPath(); X.ellipse(30, 15, 70, 60, 0, 0, 7); X.fill(); X.stroke();
      X.translate(-60, -10); X.rotate(-.2); cardShape(kind === 'buddy' ? 'buddy' : 'gray', 1.15); X.restore();
      if (ok && kind === 'buddy') coinBurst(t, tOk + .05, 560, 700, 16); },
    ui: (t, u) => { P.label && tag(P.label, CX, 210, A(t, t - u + .02, .25), kind === 'buddy' ? '#16a34a' : '#6b7280', 50); P.ui && P.ui(t, u); } }),
  money: (txt, P = {}) => ({ c: [540, 960], z: [1.0, 1.1], draw: (t, u) => { setDark(t, 540, 900); rays(540, 760, .6, t, '120,255,160'); coinBurst(t, t - u + .05, 540, 780, 22); },
    ui: (t, u) => { bigNum(txt, CX, 640, P.px || 210, '#4ade80', 60, back(clamp(u / .3), 2.4)); P.ui && P.ui(t, u); } }),
  grid: (t0, dur, P = {}) => ({ c: [540, 960], z: [1.0, 1.05], draw: (t, u) => { setWarm(t); X.fillStyle = 'rgba(0,0,0,.45)'; X.fillRect(-1500, -1500, 4100, 5000); },
    ui: (t, u) => { const k = clamp((t - t0) / dur), n = Math.floor(k * 100); for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), c = i % 10; miniPerson(CX - 315 + c * 70, 500 + r * 58, 1, i < n); }
      bigNum((n * 50).toLocaleString('it-IT') + ' €', CX, 330, 120, '#4ade80', 40, 1); P.ui && P.ui(t, u); } }),
  cta: (tInfo) => ({ c: [540, 960], z: [1.0, 1.0], draw: (t, u) => { setWarm(t); HERO(200, 1460, .55, { t, armR: [80, 6, 'point'], face: { grin: 1, shades: 1 }, gest: .4 }); }, ui: (t, u) => endCTA(t, t - u, tInfo, 470, 760) }),
};

// ---------- engine ----------
// cfg: { KEY, shots(T, L) -> [[tStart, shot], ...], words: {name: [line, regex, k]}, sounds(T, at) }
export function cine(cfg) {
  fetch('timeline.json').then(r => r.json()).then(TL => {
    const L = TL.lines, G = capGroups(TL), w = (i, re, k = 0) => { const m = L[i].words.filter(x => re.test(x.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
    const T = { L: i => L[i].t0, end: L[L.length - 1].t0, info: w(L.length - 1, /INFO/) }; Object.entries(cfg.words).forEach(([k, [i, re, n]]) => T[k] = w(i, re, n || 0));
    const S = cfg.shots(T, L).map(([t0, s]) => ({ t0: Math.max(0, t0 - .06), ...s })).sort((a, b) => a.t0 - b.t0); S[0].t0 = 0;
    const SHK = (cfg.shakes ? cfg.shakes(T) : []);
    function render(t) {
      let i = 0; for (let k = 0; k < S.length; k++) if (t >= S[k].t0) i = k; const s = S[i], u = t - s.t0, d = (S[i + 1] ? S[i + 1].t0 : TL.dur) - s.t0, q = ease(clamp(u / Math.max(.5, d)));
      X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
      let z = lerp(s.z[0], s.z[1], q) * (1 + .06 * Math.exp(-u * 9)); const [sx, sy] = shake(t, SHK); cam(s.c[0] - sx / z, s.c[1] - sy / z, z);
      s.draw(t, u); X.setTransform(SC, 0, 0, SC, 0, 0); s.ui && s.ui(t, u);
      X.setTransform(SC, 0, 0, SC, 0, 0); bigCaps(t, G, cfg.KEY, 1250, 104); vig(.38);
      if (i > 0 && u < .09) { X.fillStyle = `rgba(255,255,255,${(1 - u / .09) * .22})`; X.fillRect(0, 0, W, H); }
    }
    const EV = [], at = (t, type, v) => EV.push({ t: +Math.max(0, t).toFixed(3), type, ...(v !== undefined ? { v } : {}) });
    S.slice(1).forEach(s => at(s.t0, 'swoosh', .55)); cfg.sounds(T, at);
    at(T.end + .05, 'pop'); at(T.info - .25, 'pop'); for (let k = 0; k < 4; k++) at(T.info + k * .08, 'click'); at(T.info + .45, 'notif');
    finish(TL.dur, render, EV);
  });
}
export { clamp, lerp, back, A, X, tag, ease, rr, phone, codeScreen, cardShape, CODE, rays, coinBurst, sparkles, chatScreen, billNote, saldoScreen, CX, pill, bigNum, sayBubble };
