// "Ti regalo 80 €? Pensi a una truffa." — dark pictogram explainer: starts from the viewer's suspicion and resolves it.
import { X, W, GROUND, WHITE, DIM, GREEN, A, person, pill, ground, line2, coin, phone, check, arrowUp, codeCard, glow, run, clamp, lerp, seg, eo, back, hash, TAU, CODE } from './stick.js';
const RED = '#ff5a5f';
const CAPS = [
  'Se qualcuno ti dice *“ti regalo 80 €”*, pensi subito a una **TRUFFA.**',
  'Anche io. Poi ho capito come **FUNZIONA.**',
  'Una banca, per trovare *nuovi clienti,* spende soldi in **PUBBLICITÀ.**',
  'Buddy invece quei soldi li dà **A TE.**',
  'Ti iscrivi con un *codice amico,* fai un acquisto con la carta di almeno **10 €…**',
  'e ricevi **+80 €** di *benvenuto.*',
  'Se inviti i tuoi *amici:* **+50 €** ciascuno.',
  'Nessun *trucco:* è il loro modo di farsi **CONOSCERE.**',
  'Condizioni e info nel **LINK IN BIO.**',
];
const wt = (l, re) => (l.words.find(w => re.test(w.w)) || l.words[0]).t0;
const me = (t, o = {}) => person(o.x ?? 540, GROUND, { s: o.s ?? .9, label: 'TU', t, arms: o.arms, jump: o.jump, alpha: o.alpha ?? 1, dim: o.dim });
const stack = (x, n, t, t0) => { for (let i = 0; i < n; i++) coin(x, GROUND - 30 - i * 34, 30, A(t, t0 + i * .06, .15)); };
function warn(x, y, s, a) { if (a <= 0) return; const k = back(clamp(a), 2.4); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = RED; X.lineWidth = 10; X.lineJoin = 'round';
  glow(() => { X.beginPath(); X.moveTo(0, -110); X.lineTo(115, 90); X.lineTo(-115, 90); X.closePath(); X.stroke(); }, 24, RED); X.fillStyle = RED; X.font = "900 120px 'Montserrat'"; X.textAlign = 'center'; X.textBaseline = 'middle'; glow(() => X.fillText('!', 0, 20), 20, RED); X.restore(); }
function bank(x, y, s, a, col = WHITE) { if (a <= 0) return; X.save(); X.globalAlpha = clamp(a); X.translate(x, y); X.scale(s, s); X.fillStyle = col;
  glow(() => { X.beginPath(); X.moveTo(-150, -130); X.lineTo(0, -220); X.lineTo(150, -130); X.closePath(); X.fill(); X.fillRect(-150, -120, 300, 24); for (let i = 0; i < 4; i++) X.fillRect(-130 + i * 80, -86, 30, 160); X.fillRect(-170, 80, 340, 30); }, 20, col); X.restore(); }
function billboard(x, y, s, a, off = 0) { if (a <= 0) return; X.save(); X.globalAlpha = clamp(a) * (1 - .7 * off); X.translate(x, y); X.scale(s, s); X.strokeStyle = WHITE; X.lineWidth = 6;
  glow(() => { X.beginPath(); X.roundRect(-150, -120, 300, 170, 16); X.stroke(); X.beginPath(); X.moveTo(0, 50); X.lineTo(0, 200); X.stroke(); }, 16); X.font = "900 60px 'Montserrat'"; X.fillStyle = WHITE; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('AD', 0, -35); X.restore();
  if (off > 0) { X.save(); X.strokeStyle = RED; X.lineWidth = 12; X.lineCap = 'round'; glow(() => { X.beginPath(); X.moveTo(x - 160 * s, y - 130 * s); X.lineTo(x - 160 * s + 320 * s * off, y - 130 * s + 260 * s * off); X.stroke(); }, 14, RED); X.restore(); } }
function card(x, y, s, a) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(-.08); X.strokeStyle = WHITE; X.lineWidth = 6; glow(() => { X.beginPath(); X.roundRect(-150, -95, 300, 190, 20); X.stroke(); }, 18); X.fillStyle = WHITE; X.fillRect(-115, -45, 54, 40); X.fillRect(-115, 40, 180, 10); X.restore(); }
function flow(x0, y0, x1, y1, t, t0, n = 6, col = GREEN) { for (let i = 0; i < n; i++) { const u = ((t - t0) * .9 + i / n) % 1; if (t < t0) return; coin(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * Math.PI) * 120, 20, 1, col, ''); } }

const S = [
  (lt, t, l) => { ground(); me(t, { x: 300 }); person(800, GROUND, { s: .9, t, label: '?', arms: [.12, -1.3] }); pill('80 €', 650, 1010, 60, A(t, -.1, .25), true, GREEN); warn(650, 820, .8, A(t, wt(l, /truffa/i) - .1, .25));
      if (t > wt(l, /truffa/i) - .1 && t < wt(l, /truffa/i) + .15) { X.fillStyle = 'rgba(255,60,60,.18)'; X.fillRect(0, 0, W, 1920); } },
  (lt, t, l) => { ground(); me(t, { s: lerp(.9, 1, eo(A(t, l.t0, .4))) }); const k = A(t, wt(l, /capito/i) - .1, .3); if (k > 0) { X.save(); X.globalAlpha = k; glow(() => { X.fillStyle = '#ffe58a'; X.beginPath(); X.arc(540, 860, 46 * back(k, 2.4), 0, TAU); X.fill(); }, 40, '#ffe58a'); X.restore(); } },
  (lt, t, l) => { ground(); bank(260, 1120, .9, A(t, wt(l, /banca/i) - .1, .3)); billboard(820, 980, 1, A(t, wt(l, /pubblicit/i) - .2, .3)); flow(330, 1000, 760, 960, t, wt(l, /spende/i), 6, WHITE); pill('€€€', 540, 820, 34, A(t, wt(l, /spende/i), .3), false, WHITE); },
  (lt, t, l) => { ground(); bank(260, 1120, .9, 1); billboard(820, 980, 1, 1, A(t, l.t0, .3)); me(t, { x: 640, s: .8, arms: t > wt(l, /te/i) ? [2.6, -2.6] : undefined }); flow(330, 1000, 640, 1000, t, wt(l, /d[aà]/i), 6, GREEN); },
  (lt, t, l) => { ground(); me(t, { x: 260, arms: [.12, -1.2] }); phone(620, 980, .95, A(t, wt(l, /codice/i) - .2, .3), () => { X.font = "900 16px 'Montserrat'"; X.fillStyle = DIM; X.textAlign = 'center'; X.fillText('CODICE AMICO', 0, -60); X.font = "700 17px 'JB Mono'"; X.fillStyle = WHITE; X.fillText(CODE, 0, -25); check(0, 50, .8, A(t, wt(l, /amico/i) + .3, .3)); }, t);
      card(880, 1040, .7, A(t, wt(l, /carta/i) - .2, .3)); pill('MIN. 10 €', 880, 1190, 30, A(t, wt(l, /dieci/i) - .1, .25), true, WHITE); },
  (lt, t, l) => { ground(); const k = eo(A(t, wt(l, /ottanta/i) - .1, .5)); me(t, { x: 300, arms: k >= 1 ? [2.6, -2.6] : [.12, -1.2], jump: k >= 1 ? 14 * Math.abs(Math.sin(t * 7)) : 0 }); pill('+80 €', lerp(760, 300, k), lerp(900, 850, k), 60, k > 0 ? 1 : 0, true, GREEN); if (k >= 1) stack(470, 8, t, wt(l, /benvenuto/i) - .3); },
  (lt, t, l) => { ground(); me(t, { arms: t > wt(l, /cinquanta/i) + .5 ? [2.6, -2.6] : undefined }); [180, 360, 900].forEach((x, i) => { const ti = wt(l, /amici/i) + i * .2; line2(540, GROUND - 200, x, GROUND - 170, A(t, ti - .2, .3), WHITE, 2, 10); person(x, GROUND, { s: .62, t, alpha: A(t, ti, .2) });
      const c = wt(l, /cinquanta/i) + i * .2, u = seg(t, c, c + .5); if (u > 0 && u < 1) coin(lerp(x, 540, u), GROUND - 260 - Math.sin(u * Math.PI) * 110, 24); pill('+50 €', x, GROUND - 330, 28, A(t, c, .2), true, GREEN); }); },
  (lt, t, l) => { ground(); bank(540, 1000, .8, 1, WHITE); [220, 380, 700, 860].forEach((x, i) => person(x, GROUND, { s: .55, t, label: i === 1 ? 'TU' : null, arms: [2.6, -2.6] })); pill('NESSUN TRUCCO', 540, 760, 44, A(t, wt(l, /trucco/i) - .1, .25), true, GREEN); },
  (lt, t, l) => { codeCard(540, 900, .95, t, l.t0 + .1, A(t, l.t0, .3)); arrowUp(540, 1200, 1, A(t, wt(l, /link/i), .3)); },
];
function extra(t, i) { if (i < 5 || i === 8) return; codeCard(540, 1420, .55, t, -1, .9); }
fetch('timeline.json').then(r => r.json()).then(TL => run({ TL, scenes: S, caps: CAPS, extra, ev: [{ t: 0, type: 'heart' }, { t: TL.lines[3].t0 + .8, type: 'cash' }, { t: TL.lines[5].t0 + .3, type: 'cash' }, { t: TL.lines[6].t0 + 2, type: 'cash' }] }));
