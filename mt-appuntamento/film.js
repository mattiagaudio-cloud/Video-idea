// "Il primo appuntamento l'ha offerto Buddy" — a park at sunset: bench, gelato cart, fairy lights; hook = stamped "SERATA" ticket on frame 0.
import { clamp, lerp, seg, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, GIRL, NPC, person, bubble, tag, confetti, codeCard, vignette } from './kit.js';
import { phoneHow, phoneBonus, ticket, planes, heart, codeEnd } from './common.js';
const FEET = 1400;
let BG; function park() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 1100); sky.addColorStop(0, '#5a3b8c'); sky.addColorStop(.55, '#ff8a6b'); sky.addColorStop(1, '#ffd29a'); g.fillStyle = sky; g.fillRect(0, 0, W, 1300);
  g.fillStyle = '#fff3c4'; g.beginPath(); g.arc(540, 980, 140, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,240,190,.25)'; g.beginPath(); g.arc(540, 980, 220, 0, TAU); g.fill();
  g.fillStyle = '#8c5a8a'; for (let i = 0; i < 12; i++) { const x = i * 95 - 20, h = 90 + hash(i + 2) * 150; g.fillRect(x, 1030 - h, 80, h); }
  g.fillStyle = '#5fae6a'; g.fillRect(0, 1030, W, 470); g.fillStyle = '#e8d2a8'; g.beginPath(); g.moveTo(380, 1030); g.lineTo(700, 1030); g.lineTo(1080, 1500); g.lineTo(0, 1500); g.fill();
  g.fillStyle = '#4f9a5c'; g.fillRect(0, 1460, W, 470);
  for (const [x, s] of [[70, 1.2], [980, 1.1], [220, .8]]) { g.fillStyle = '#6b4226'; g.fillRect(x - 16 * s, 1080 - 200 * s, 32 * s, 260 * s); g.fillStyle = '#3f8f4f'; for (const [dx, dy, r] of [[0, -260, 110], [-70, -200, 80], [70, -200, 85], [0, -170, 90]]) { g.beginPath(); g.arc(x + dx * s, 1080 + dy * s, r * s, 0, TAU); g.fill(); } }
  return c; }
function bench() { fillO(() => X.roundRect(400, 1180, 300, 26, 8), '#a8754f', 5); fillO(() => X.roundRect(400, 1130, 300, 24, 8), '#a8754f', 5); for (const x of [420, 680]) fillO(() => X.rect(x - 8, 1200, 16, 70), '#3a3f4c', 4); }
function lights(t) { X.strokeStyle = '#2a2233'; X.lineWidth = 3; X.beginPath(); X.moveTo(0, 700); X.quadraticCurveTo(540, 860, 1080, 700); X.stroke(); for (let k = 0; k < 16; k++) { const u = k / 15, x = u * 1080, y = (1 - u) * (1 - u) * 700 + 2 * u * (1 - u) * 860 + u * u * 700; X.fillStyle = (Math.floor(t * 2) + k) % 3 ? '#fff1b8' : '#ffd23a'; X.beginPath(); X.arc(x, y + 10, 9, 0, TAU); X.fill(); } }
function cart(t) { X.save(); X.translate(880, 1290); fillO(() => X.roundRect(-110, -170, 220, 150, 18), '#ffffff'); X.fillStyle = '#ff8fb1'; X.fillRect(-110, -120, 220, 30); txt('GELATI', 0, -142, 34, OUT); for (const wx of [-70, 70]) fillO(() => X.arc(wx, -10, 24, 0, TAU), '#3a3a48', 4);
  X.strokeStyle = '#2a2233'; X.lineWidth = 6; X.beginPath(); X.moveTo(0, -170); X.lineTo(0, -330); X.stroke(); for (let k = 0; k < 6; k++) { X.fillStyle = k % 2 ? '#ffffff' : '#ff5d8f'; X.beginPath(); X.moveTo(0, -360); X.arc(0, -330, 150, Math.PI + k * Math.PI / 6, Math.PI + (k + 1) * Math.PI / 6); X.closePath(); X.fill(); } X.restore(); }
function floatHearts(t, t0, n = 8) { if (t < t0) return; for (let k = 0; k < n; k++) { const u = ((t - t0) * .5 + k / n) % 1; X.globalAlpha = 1 - u; heart(380 + hash(k) * 320 + Math.sin(t * 3 + k) * 20, 1000 - u * 500, 18 + hash(k + 3) * 14); X.globalAlpha = 1; } }
function icon(kind, x, y, a, price) { if (a <= 0) return; const k = back(clamp(a), 2.6); X.save(); X.translate(x, y); X.scale(k, k); fillO(() => X.arc(0, 0, 86, 0, TAU), '#ffffff', 6);
  if (kind === 0) { fillO(() => { X.moveTo(-30, -6); X.lineTo(30, -6); X.lineTo(0, 60); X.closePath(); }, '#e3a85b', 4); fillO(() => X.arc(0, -26, 30, 0, TAU), '#ff8fb1', 4); }
  if (kind === 1) { X.rotate(-.2); fillO(() => X.roundRect(-58, -30, 116, 60, 8), '#ffd23a', 4); txt('CINE', 0, 3, 30, OUT); }
  if (kind === 2) { X.scale(1, 1); fillO(() => { X.moveTo(0, -50); X.lineTo(46, 40); X.lineTo(-46, 40); X.closePath(); }, '#e9a94a', 4); X.fillStyle = '#e0452c'; X.beginPath(); X.moveTo(0, -34); X.lineTo(34, 30); X.lineTo(-34, 30); X.fill(); }
  X.restore(); tag(price, x, y + 110, a, RED, 38); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; if (!BG) BG = park(); X.drawImage(BG, 0, 0); lights(t); cart(t); bench();
    [[60, 0], [-50, 1]].forEach(([v, k], j) => { const span = 1500, x = ((t * v + j * 700) % span + span) % span - 210; person({ x, y: 1230, s: .45, dir: Math.sign(v), walk: t * 7 + k, pal: NPC[k + 1] }, t); });
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const t80 = wt(L[3], /ottanta/i), tsec = wt(L[5], /secondo/i), love = i === 0 || i === 3 || i >= 5;
    person({ x: 380, y: FEET, s: 1, dir: 1, pal: TU, mood: i === 1 ? 'sus' : love ? 'happy' : 'ok', smile: i === 1 ? -.4 : 1, hold: i === 1 || i === 2 || i === 4 ? 'phone' : null, hF: i === 1 || i === 2 || i === 4 ? [70, -330] : undefined, jump: i === 3 && t > t80 ? Math.abs(Math.sin((t - t80) * 8)) * 20 : 0, lookCam: i === 6 }, t);
    person({ x: 700, y: FEET, s: .95, dir: -1, pal: GIRL, mood: love ? 'happy' : 'ok', smile: 1, hold: i === 5 ? 'phone' : null, hF: i === 5 ? [70, -330] : [90, -280], talk: i === 5 && t > tsec ? .5 + .5 * Math.abs(Math.sin(t * 14)) : 0 }, t);
    if (love) floatHearts(t, i === 0 ? 0 : l.t0);
    if (i === 0) { ticket(540, 620, .95, A(t, -.3, .3), 'SERATA', 'GELATO · CINEMA · PIZZA', '80 €', A(t, .25, .3)); }
    if (i === 1) { [/gelato/i, /cinema/i, /pizza/i].forEach((re, k) => icon(k, 300 + k * 240, 640, A(t, wt(l, re) - .1, .3), ['5 €', '18 €', '30 €'][k])); tag('SUL CONTO: 12 €', 540, 940, A(t, wt(l, /dodici/i) - .1, .3), RED, 60); }
    if (i === 2) phoneHow(t, l, A(t, l.t0 - .1, .4));
    if (i === 3) { const ts = wt(l, /serata/i); phoneBonus(t, t80, 1 - A(t, ts - .3, .3)); tag('SERATA SALVATA', 540, 700, A(t, ts - .2, .3), GREEN, 80); confetti(t, t80); }
    if (i === 4) planes(t, wt(l, /passato/i), 450, 1030, [690], 1030);
    if (i === 5) { tag('+80 € a lei', 720, 820, A(t, wt(l, /lei/i) - .1, .3), GREEN, 50); tag('+50 € a me', 360, 820, A(t, wt(l, /cinquanta/i) - .1, .3), GREEN, 50); bubble('IL PROSSIMO LO OFFRO IO!', 620, 620, A(t, tsec - .2, .3), 700, 800, 50); }
    if (i >= 4 && i <= 5) codeCard(560, 345, .5, 1, t);
    if (i === 6) codeEnd(t, l, codeCard);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'pop' }, { t: .25, type: 'snap' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /ottanta/i, 'cash'); [/gelato/i, /cinema/i, /pizza/i].forEach(re => at(1, re, 'pop')); at(1, /dodici/i, 'boing'); at(2, /codice/i, 'ding', 1); at(2, /acquisto/i, 'pop'); at(2, /dieci/i, 'ding'); at(3, /ottanta/i, 'cash'); at(3, /serata/i, 'ding');
  at(4, /passato/i, 'pop', .5); at(5, /lei/i, 'cash'); at(5, /cinquanta/i, 'coin'); at(5, /secondo/i, 'pop'); at(6, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
