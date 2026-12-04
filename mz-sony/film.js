// "Le PS5 sono così sold out che Sony le rivuole indietro usate" — a living room: the TV shows a SOLD OUT store page while a buy-back claw drops from the ceiling to grab the hero's console; he holds on: Buddy paid for it.
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, NPC, person, bubble, tag, confetti, codeCard, vignette } from './kit.js';
import { phoneHow, codeEnd } from './common.js';
import { consoleBox, calc } from './ps5kit.js';
const FEET = 1640, HX = 330, BX = 450;
const PALS = [...FR, ...NPC, { ...FR[0], top: '#ffd23a' }, { ...FR[1], top: '#ff8f6b' }, { ...FR[2], top: '#9b7cf0' }, { ...NPC[0], top: '#4cc3ff' }, { ...NPC[1], top: '#8ad86b' }];
let BG; function room() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  g.fillStyle = '#3b3560'; g.fillRect(0, 0, W, 1450); g.fillStyle = '#433c6b'; for (let x = 0; x < W; x += 120) g.fillRect(x, 0, 60, 1450);
  g.strokeStyle = '#2a2233'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 470); g.quadraticCurveTo(540, 560, W, 470); g.stroke();
  for (let k = 0; k < 14; k++) { const u = k / 13, x = u * W, y = (1 - u) * (1 - u) * 470 + 2 * u * (1 - u) * 560 + u * u * 470; g.fillStyle = ['#ffd23a', '#ff5d8f', '#4cc3ff', '#8ad86b'][k % 4]; g.beginPath(); g.arc(x, y + 12, 10, 0, TAU); g.fill(); }
  g.fillStyle = '#2a2233'; g.fillRect(600, 1180, 420, 270); g.fillStyle = '#1d1828'; g.fillRect(620, 1200, 380, 110); g.fillRect(620, 1320, 380, 110);
  g.fillStyle = '#5a4a3a'; g.fillRect(0, 1450, W, 500); g.fillStyle = '#4d3f31'; for (let y = 1450; y < H; y += 70) g.fillRect(0, y, W, 5);
  g.fillStyle = '#e94f5c'; g.beginPath(); g.ellipse(420, 1680, 420, 110, 0, 0, TAU); g.fill(); g.fillStyle = '#ff6f7a'; g.beginPath(); g.ellipse(420, 1680, 330, 80, 0, 0, TAU); g.fill(); return c; }
// TV with an online-store page: PS5 → SOLD OUT
function tv(t, stamp) { fillO(() => X.roundRect(560, 780, 500, 380, 18), '#14121c'); X.save(); X.beginPath(); X.rect(580, 800, 460, 340); X.clip(); X.fillStyle = '#f4f6fb'; X.fillRect(580, 800, 460, 340);
  X.fillStyle = '#1f6fd0'; X.fillRect(580, 800, 460, 50); txt('NEGOZIO ONLINE', 810, 826, 28, '#fff'); consoleBox(680, 980, .55, 1); X.textAlign = 'left'; X.font = "40px 'Lilita One'"; X.fillStyle = OUT; X.fillText('PS5', 780, 910); X.font = "30px 'Lilita One'"; X.fillStyle = '#8a7f9c'; X.fillText('Disponibilità:', 780, 960);
  rr(780, 1000, 220, 56, 12, '#c9ccd4'); txt('AGGIUNGI', 890, 1030, 30, '#fff');
  if (stamp > 0) { const k = lerp(2.2, 1, eo(clamp(stamp))); X.save(); X.translate(810, 990); X.rotate(-.18); X.scale(k, k); X.globalAlpha = clamp(stamp * 2); X.strokeStyle = RED; X.lineWidth = 10; X.strokeRect(-190, -54, 380, 108); txt('SOLD OUT', 0, 4, 84, RED); X.restore(); }
  X.restore(); }
// buy-back claw from the ceiling; y = claw tip, open 0..1; sign on the cable
function claw(x, y, open, signA) { X.strokeStyle = '#2a2233'; X.lineWidth = 10; X.beginPath(); X.moveTo(x, -20); X.lineTo(x, y - 120); X.stroke();
  fillO(() => X.roundRect(x - 70, y - 140, 140, 70, 16), '#c9ccd4'); fillO(() => X.arc(x, y - 105, 18, 0, TAU), RED, 4);
  const a = lerp(.15, .7, open); for (const s of [-1, 1]) { X.save(); X.translate(x + s * 50, y - 80); X.rotate(s * a); fillO(() => { X.moveTo(-10, 0); X.lineTo(10, 0); X.lineTo(s * 26 + 8, 90); X.lineTo(s * -6, 110); X.lineTo(s * 6 - 6, 92); X.closePath(); }, '#9aa0ad', 5); X.restore(); }
  if (signA > 0) { const k = back(clamp(signA), 2.2), sy = Math.min(y - 330, 640); X.save(); X.translate(x, sy); X.rotate(Math.sin(y * .02) * .04); X.scale(k, k); X.strokeStyle = '#2a2233'; X.lineWidth = 4; X.beginPath(); X.moveTo(-150, -70); X.lineTo(0, -120); X.lineTo(150, -70); X.stroke();
    fillO(() => X.roundRect(-250, -70, 500, 150, 18), '#ffd23a', 6); txt('RICOMPRIAMO', 0, -28, 50, OUT); txt('PS5 USATE', 0, 26, 50, OUT); X.restore();
    tag('fino a 400 $ · USA', x, sy + 120, signA, '#ffffff', 32, OUT); } }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; if (!BG) BG = room(); X.drawImage(BG, 0, 0);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const tso = wt(L[0], /sold/i), tsy = wt(L[0], /sony/i), tus = wt(L[0], /usate/i), tmia = wt(L[1], /mia/i), tb = wt(L[1], /buddy/i);
    const tq = wt(L[5], /quindi/i), tgp = wt(L[5], /pagata/i), tcod = wt(L[5], /codice/i);
    const home = i <= 1 || i === 5;
    tv(t, A(t, tso - .1, .25));
    if (home) {
      // claw path: descends during line 0, grabs at "usate", yanked back up at "La mia?"; returns on "Quindi Sony", leaves at "pagata"
      let cy = -200, open = 1, tug = 0;
      if (i <= 1) { cy = lerp(800, 1110, eo(A(t, .2, Math.max(.5, tus - .4)))); open = 1 - A(t, tus - .2, .2); tug = t > tus ? Math.sin((t - tus) * 18) * 14 * (1 - A(t, tmia, .2)) : 0; const up = eo(A(t, tmia, .5)); cy = lerp(cy + tug, -260, up); open = Math.max(open, A(t, tmia, .1)); }
      else { cy = lerp(-200, 980, eo(A(t, tq - .2, .5))); cy = lerp(cy, -260, eo(A(t, tgp + .1, .5))); open = 1; }
      const lift = i <= 1 && t > tus && t < tmia ? -40 + tug : 0;
      person({ x: HX, y: FEET, s: 1.15, dir: 1, pal: TU, mood: i === 0 ? (t > tus ? 'wide' : 'sus') : 'happy', smile: 1, hF: [110, -380], hB: [0, -360], hold: null, lookCam: i === 1 || i === 5, jump: i === 1 && t > tb ? Math.abs(Math.sin(t * 8)) * 14 : 0 }, t);
      consoleBox(BX, FEET - 470 + lift, .72, 1);
      if (i === 5 && t > tgp - .2) tag('GIÀ PAGATA ✓', BX, FEET - 700, A(t, tgp - .2, .3) * (1 - A(t, tcod - .3, .2)), GREEN, 58);
      claw(BX, cy, open, i <= 1 ? A(t, -.4, .3) * (1 - A(t, tmia, .3)) : A(t, tq, .3) * (1 - A(t, tgp + .1, .3)));
      if (i === 1 && t > tb - .2) { const k = back(A(t, tb - .2, .35), 2.6); X.save(); X.translate(810, 620); X.scale(k, k); fillO(() => X.arc(0, 0, 100, 0, TAU), '#ffd23a', 7); txt('B', 0, 8, 130, OUT); X.restore(); tag('PAGATA DA BUDDY', 780, 760, A(t, tb, .3), OUT, 48, '#ffd23a'); }
      if (i === 5 && t > tcod - .1) codeEnd(t, { ...l, t0: tcod - .1 }, codeCard);
    } else {
      person({ x: HX, y: FEET, s: 1.15, dir: 1, pal: TU, mood: 'happy', smile: 1, hold: 'phone', hF: [70, -330] }, t);
      if (i === 2) { const t80 = wt(l, /ottanta/i); phoneHow(t, l, A(t, l.t0 - .1, .4) * (1 - A(t, t80 - .2, .3))); tag('+80 €', 600, 700, A(t, t80 - .1, .3), GREEN, 140); tag('BENVENUTO', 600, 840, A(t, t80 + .1, .3), '#ffffff', 50, OUT); if (t > t80) confetti(t, t80, 30); }
      if (i === 3) { const ta = wt(l, /ottanta/i), tc = wt(l, /cinquanta/i); fillO(() => X.roundRect(110, 560, 860, 500, 36), '#ffffff', 7); txt('OGNI AMICO CHE SI ISCRIVE', 540, 610, 38, '#8a7f9c');
        for (let k = 0; k < 11; k++) { const a = back(A(t, wt(l, /codice/i) + k * .12, .25), 2.4); if (a <= 0) continue; const x = 210 + (k % 6) * 132, y = 720 + Math.floor(k / 6) * 160; X.save(); X.translate(x, y); X.scale(a, a); fillO(() => X.arc(0, 0, 54, 0, TAU), PALS[k % PALS.length].top, 5); fillO(() => X.arc(0, -8, 24, 0, TAU), PALS[k % PALS.length].skin, 4); X.restore();
          if (t > ta - .1) txt('+80 lui', x, y + 70, 24, '#4a6cf7'); if (t > tc - .1) txt('+50 a te', x, y + 98, 24, GREEN); } }
      if (i === 4) { const tu = wt(l, /undici/i), tbn = wt(l, /benvenuto/i), tt = wt(l, /seicentotrenta/i), ts = wt(l, /costa/i) + .3;
        calc(t, A(t, l.t0 - .1, .35), [['11 amici × 50 €', '550 €', OUT, A(t, tu - .1, .3)], ['Benvenuto', '80 €', OUT, A(t, tbn - .2, .3)], ['TOTALE', '630 €', GREEN, A(t, tt - .1, .3)]]);
        tag('PS5 DIGITAL 599,99 €', 700, 1110, A(t, ts - .2, .3), '#ffffff', 46, OUT); if (t > ts + .3) { tag('PAGATA ✓', 800, 1230, A(t, ts + .3, .3), GREEN, 56); confetti(t, ts + .3, 30); } } }
    if (i >= 2 && i <= 4) codeCard(560, 345, .5, 1, t);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /sold/i, 'snap'); at(0, /sony/i, 'pop'); at(0, /usate/i, 'boing'); at(1, /mia/i, 'whoosh'); at(1, /buddy/i, 'ding'); at(2, /codice/i, 'ding', 1); at(2, /acquisto/i, 'pop'); at(2, /ottanta/i, 'cash');
  for (let k = 0; k < 11; k++) at(3, /codice/i, 'pop', k * .12); at(3, /cinquanta/i, 'cash'); at(4, /undici/i, 'pop'); at(4, /benvenuto/i, 'pop'); at(4, /seicentotrenta/i, 'cash'); at(4, /costa/i, 'ding', .6);
  at(5, /quindi/i, 'whoosh'); at(5, /pagata/i, 'snap'); at(5, /codice/i, 'pop'); at(5, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
