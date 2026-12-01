// "Questo codice vale 80 €" — dark pictogram version: the code itself is the hook, on screen from the first frame.
import { X, W, GROUND, WHITE, DIM, GREEN, A, person, pill, ground, line2, coin, phone, check, arrowUp, codeCard, glow, run, clamp, lerp, seg, eo, back, hash, TAU, CODE } from './stick.js';

const CAPS = [
  'Esiste un modo **LEGALE** per avere GTA 6 *gratis.*',
  'E quasi *nessuno* lo **CONOSCE.**',
  'Ecco il **TRUCCO.**',
  'Scarichi l’app **BUDDY** e apri il *conto.*',
  'Quando ti chiede il *codice amico,* metti **QUESTO.**',
  'Poi fai un *acquisto* con la carta di almeno **10 €.**',
  'Il primo acquisto può essere proprio **GTA 6.**',
  'Ti arrivano **+80 €** di *benvenuto…*',
  'e GTA ti è costato **ZERO.** Anzi, ti avanza *1 centesimo.*',
  'Ogni amico che *inviti:* **+50 €.**',
  '**SALVA** il video, così non lo *perdi.*',
  'Condizioni e info nel **LINK IN BIO.**',
];
const wt = (l, re) => (l.words.find(w => re.test(w.w)) || l.words[0]).t0;
const me = (t, o = {}) => person(o.x ?? 540, GROUND, { s: o.s ?? .9, label: 'TU', t, arms: o.arms, jump: o.jump, alpha: o.alpha ?? 1 });
function spot(x, a) { if (a <= 0) return; X.save(); X.globalAlpha = a * .5; const g = X.createLinearGradient(0, 700, 0, GROUND); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,.22)'); X.fillStyle = g; X.beginPath(); X.moveTo(x - 30, 700); X.lineTo(x + 30, 700); X.lineTo(x + 210, GROUND + 10); X.lineTo(x - 210, GROUND + 10); X.fill(); X.restore(); }
function box(x, y, s, a) { if (a <= 0) return; X.save(); X.globalAlpha = clamp(a); X.translate(x, y); X.scale(s, s); X.strokeStyle = WHITE; X.lineWidth = 5; glow(() => { X.beginPath(); X.roundRect(-90, -120, 180, 240, 12); X.stroke(); }, 20);
  X.font = "900 46px 'Montserrat'"; X.fillStyle = WHITE; X.textAlign = 'center'; X.textBaseline = 'middle'; glow(() => X.fillText('GTA 6', 0, -55), 16); X.fillRect(-60, 10, 120, 4); X.restore(); }
function bookmark(x, y, s, a) { if (a <= 0) return; const k = back(clamp(a), 2.4); X.save(); X.translate(x, y); X.scale(s * k, s * k); glow(() => { X.fillStyle = WHITE; X.beginPath(); X.moveTo(-80, -120); X.lineTo(80, -120); X.lineTo(80, 120); X.lineTo(0, 60); X.lineTo(-80, 120); X.closePath(); X.fill(); }, 30); X.restore(); }
const stack = (x, n, t, t0) => { for (let i = 0; i < n; i++) coin(x, GROUND - 30 - i * 34, 30, A(t, t0 + i * .06, .15)); };

const S = [
  (lt, t, l) => { const tg = wt(l, /gratis/i); box(540, 900, 1.6, 1); pill('79,99 €', 540, 1160, 54, 1); if (t > tg - .1) { X.save(); X.strokeStyle = '#ff5a5f'; X.lineWidth = 10; X.lineCap = 'round'; glow(() => { X.beginPath(); X.moveTo(420, 1180); X.lineTo(420 + 240 * eo(A(t, tg - .1, .25)), 1140); X.stroke(); }, 16, '#ff5a5f'); X.restore(); }
      pill('0 €', 540, 1290, 80, A(t, tg + .1, .25), true, GREEN); },
  (lt, t, l) => { ground(); box(540, 820, .8, 1); pill('0 €', 540, 1000, 40, 1, true, GREEN); [140, 280, 420, 660, 800, 940].forEach((x, i) => { person(x, GROUND, { s: .55, dim: true, t }); pill('?', x, GROUND - 300, 30, A(t, l.t0 + .2 + i * .08, .2), false, DIM); }); },
  (lt, t, l) => { ground(); spot(540, A(t, l.t0, .3)); me(t, { s: lerp(.8, 1, eo(A(t, l.t0, .5))) }); },
  (lt, t, l) => { ground(); me(t, { x: 300, arms: [.12, -1.2] }); phone(740, 990, 1.1, 1, () => { if (t < wt(l, /conto/i)) { X.font = "900 110px 'Montserrat'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = WHITE; glow(() => X.fillText('B', 0, -20), 20); } else check(0, -10, 1.2, A(t, wt(l, /conto/i), .3)); }, t); },
  (lt, t, l) => { ground(); me(t, { x: 300, arms: [.12, -1.2] }); phone(740, 990, 1.1, 1, () => { X.font = "900 18px 'Montserrat'"; X.textAlign = 'center'; X.fillStyle = DIM; X.fillText('CODICE AMICO', 0, -70); X.font = "700 19px 'JB Mono'"; X.fillStyle = WHITE;
      const n = Math.floor(clamp((t - wt(l, /metti/i)) / .05, 0, CODE.length)); X.fillText(CODE.slice(0, n), 0, -30); if (t > wt(l, /questo/i) + .4) check(0, 50, .9, A(t, wt(l, /questo/i) + .4, .3)); }, t); },
  (lt, t, l) => { ground(); me(t, { x: 300, arms: [.12, -1.2] }); const k = back(A(t, wt(l, /carta/i) - .2, .3), 2.2); if (k > 0) { X.save(); X.translate(760, 980); X.scale(k, k); X.rotate(-.08); X.strokeStyle = WHITE; X.lineWidth = 6; glow(() => { X.beginPath(); X.roundRect(-170, -105, 340, 210, 22); X.stroke(); }, 20); X.fillStyle = WHITE; X.fillRect(-130, -50, 60, 44); X.fillRect(-130, 40, 200, 12); X.restore(); }
      pill('MIN. 10 €', 760, 1190, 40, A(t, wt(l, /dieci/i) - .1, .25), true, WHITE); },
  (lt, t, l) => { ground(); me(t, { x: 300, arms: [.12, -1.2] }); box(760, 930, 1.1, A(t, wt(l, /gta/i) - .3, .3)); pill('79,99 €', 760, 1130, 40, A(t, wt(l, /gta/i), .3)); const u = eo(A(t, wt(l, /primo/i), .5)); if (u > 0) { X.save(); X.translate(lerp(420, 640, u), lerp(980, 900, u)); X.rotate(-.2); X.strokeStyle = WHITE; X.lineWidth = 5; glow(() => { X.beginPath(); X.roundRect(-70, -44, 140, 88, 12); X.stroke(); }, 14); X.restore(); } },
  (lt, t, l) => { ground(); const k = eo(A(t, wt(l, /ottanta/i) - .1, .5)); me(t, { x: 300, arms: k >= 1 ? [2.6, -2.6] : [.12, -1.2], jump: k >= 1 ? 14 * Math.abs(Math.sin(t * 7)) : 0 }); pill('+80 €', lerp(760, 300, k), lerp(900, 850, k), 56, k > 0 ? 1 : 0, true, GREEN); if (k >= 1) stack(470, 8, t, wt(l, /benvenuto/i) - .3); box(760, 930, .8, 1 - k); },
  (lt, t, l) => { ground(); me(t, { x: 300 }); stack(470, 8, t, -9); X.save(); X.translate(720, 0); const r = (txt, y, a, col = WHITE, px = 60) => { if (a <= 0) return; X.save(); X.globalAlpha = a; X.font = `900 ${px}px 'Montserrat'`; X.textAlign = 'right'; X.textBaseline = 'middle'; X.fillStyle = col; glow(() => X.fillText(txt, 260, y), 16, col); X.restore(); };
      r('GTA 6: 79,99 €', 760, A(t, l.t0, .25)); r('+80,00 €', 860, A(t, l.t0 + .3, .25), GREEN); if (t > wt(l, /zero/i) - .1) { X.fillStyle = WHITE; X.fillRect(-180, 920, 440 * eo(A(t, wt(l, /zero/i) - .1, .3)), 4); } r('0,01 €', 1000, A(t, wt(l, /centesimo/i) - .1, .25), GREEN, 84); X.restore(); },
  (lt, t, l) => { ground(); me(t, { arms: t > wt(l, /cinquanta/i) + .5 ? [2.6, -2.6] : undefined }); const xs = [180, 360, 900];
      xs.forEach((x, i) => { const ti = wt(l, /inviti/i) + i * .2; line2(540, GROUND - 200, x, GROUND - 170, A(t, ti - .2, .3), WHITE, 2, 10); person(x, GROUND, { s: .62, t, alpha: A(t, ti, .2) }); const c = wt(l, /cinquanta/i) + i * .2, u = seg(t, c, c + .5); if (u > 0 && u < 1) coin(lerp(x, 540, u), GROUND - 260 - Math.sin(u * Math.PI) * 110, 24); pill('+50 €', x, GROUND - 330, 28, A(t, c, .2), true, GREEN); }); },
  (lt, t, l) => { bookmark(540, 950, 1.3, A(t, l.t0, .3)); },
  (lt, t, l) => { codeCard(540, 900, .95, t, -1, 1); arrowUp(540, 1200, 1, A(t, wt(l, /link/i), .3)); },
];
// the code stays visible after the hook, small, above TikTok's caption area
function extra(t, i) { if (i < 2 || i === 4 || i === 11) return; codeCard(540, 1420, .55, t, -1, .9); }

fetch('timeline.json').then(r => r.json()).then(TL => run({ TL, scenes: S, caps: CAPS, extra, ev: [{ t: 0, type: 'hit' }, { t: TL.lines[7].t0 + .3, type: 'cash' }, { t: TL.lines[8].t0 + 3.5, type: 'cash' }, { t: TL.lines[9].t0 + 2, type: 'cash' }] }));
