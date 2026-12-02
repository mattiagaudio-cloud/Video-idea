// "Le PS5 sono introvabili" — electronics store at night: empty shelves, a scalper at 1.290 €; the math of Buddy bonuses (80 + 11 × 50 = 630 €) beats the 599,99 € list price.
import { clamp, lerp, seg, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, NPC, person, bubble, tag, coin, confetti, codeCard, vignette } from './kit.js';
import { phoneHow, codeEnd } from './common.js';
const FEET = 1400, SCALP = { skin: '#d9a47c', hair: '#1e1612', style: 'cap', cap: '#2a2a33', top: '#6b5a48', top2: '#55473a', pants: '#2a2a33', pants2: '#1f1f28', shoes: '#1f1f28', wear: 'jacket' };
let BG; function store() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 700); sky.addColorStop(0, '#10142e'); sky.addColorStop(1, '#2a3160'); g.fillStyle = sky; g.fillRect(0, 0, W, 700);
  g.fillStyle = '#2e3a52'; g.fillRect(0, 430, W, 820); g.fillStyle = '#1f6fd0'; g.fillRect(0, 470, W, 120); g.fillStyle = '#fff'; g.font = "92px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ELETTRONICA', 540, 534);
  g.fillStyle = '#f2f5fb'; g.fillRect(60, 650, 960, 560); g.fillStyle = '#dfe6f2'; for (let r = 0; r < 3; r++) g.fillRect(60, 820 + r * 150, 960, 14);
  g.strokeStyle = '#c3cad8'; g.lineWidth = 14; g.strokeRect(60, 650, 960, 560);
  g.fillStyle = '#c9ccd4'; g.fillRect(0, 1240, W, 230); g.fillStyle = '#9aa0ad'; g.fillRect(0, 1460, W, 26); g.fillStyle = '#2a2b36'; g.fillRect(0, 1486, W, 440); return c; }
function consoleBox(x, y, s, a, label = 'PS5 DIGITAL') { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(s * k, s * k); fillO(() => X.roundRect(-110, -150, 220, 300, 14), '#2a64d8'); X.fillStyle = '#ffffff'; X.fillRect(-110, -150, 220, 54);
  txt(label, 0, -122, 28, '#2a64d8'); fillO(() => { X.moveTo(-40, 110); X.quadraticCurveTo(-60, -20, -20, -70); X.lineTo(20, -70); X.quadraticCurveTo(60, -20, 40, 110); X.closePath(); }, '#ffffff', 5); fillO(() => X.rect(-10, -66, 20, 172), '#1d1f2a', 0); X.restore(); }
function shelves(t, restock) { for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) { const x = 160 + k * 190, y = 810 + r * 150; if (restock > 0 && (r + k) % 2 === 0) { consoleBox(x, y - 60, .38, A(restock * 3, (r * 5 + k) * .1, .3)); } else { X.save(); X.translate(x, y - 50); X.rotate(-.12); fillO(() => X.roundRect(-70, -24, 140, 48, 8), RED, 4); txt('ESAURITO', 0, 3, 26, '#fff'); X.restore(); } } }
function queue(t) { [[120, 0], [210, 1], [300, 2]].forEach(([x, k], i) => person({ x, y: 1290, s: .5, dir: 1, pal: NPC[k], mood: 'sus', smile: -.6 }, t)); }
function calc(t, a, rows) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(540, 760); X.scale(k, k); X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.roundRect(-382, -222, 780, 470, 36); X.fill(); fillO(() => X.roundRect(-390, -230, 780, 460, 36), '#ffffff', 7);
  rows.forEach(([lab, val, col, ra], j) => { if (ra <= 0) return; X.globalAlpha = clamp(ra * 2); const y = -150 + j * 105; X.font = "50px 'Lilita One'"; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillStyle = OUT; X.fillText(lab, -340, y); X.textAlign = 'right'; X.fillStyle = col; X.fillText(val, 340, y); X.globalAlpha = 1; if (j === rows.length - 2 && rows[j + 1][3] > 0) { X.fillStyle = '#d6d0e0'; X.fillRect(-340, y + 50, 680, 6); } });
  X.restore(); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; if (!BG) BG = store(); X.drawImage(BG, 0, 0);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const restock = i >= 5 ? A(t, L[5].t0 + .2, 1) : 0; shelves(t, restock); if (i >= 5) { const k = A(t, wt(L[5], /torna/i) - .2, .3); if (k > 0) tag('DI NUOVO DISPONIBILE', 540, 650, k, GREEN, 50); }
    queue(t);
    // the scalper: opens his coat on a console at 1.290 €
    const sx = i >= 5 ? lerp(800, 1300, eo(A(t, L[5].t0 + 1, 1.2))) : 800; const open = eo(A(t, -.2, .4));
    if (sx < 1250) { person({ x: sx, y: FEET, s: 1, dir: -1, pal: SCALP, smile: i >= 5 ? -.6 : .9, mood: i >= 5 ? 'sus' : 'ok', hF: [lerp(60, 120, open), -300], walk: i >= 5 && sx > 805 ? sx / 30 : undefined }, t);
      if (i < 5) { consoleBox(sx - 70, FEET - 330, .6, open, 'PS5 PRO'); tag(i === 1 && t > wt(L[1], /bagarino/i) ? '1.290 € ✗' : '1.290 €', sx - 70, FEET - 520, A(t, .1, .3), RED, 60); } }
    const t80 = wt(L[2], /ottanta/i), tb = wt(L[1], /buddy/i);
    person({ x: i >= 5 ? 520 : 330, y: FEET, s: 1, dir: 1, pal: TU, mood: i === 0 ? 'wide' : i === 1 && t < tb ? 'sus' : 'happy', smile: 1, hold: i === 2 || i === 3 ? 'phone' : null, hF: i === 2 || i === 3 ? [70, -330] : i === 1 ? [100, -300] : undefined, jump: i === 5 && t > wt(L[5], /pagata/i) ? Math.abs(Math.sin(t * 8)) * 22 : 0, lookCam: i === 1 && t > tb - .2 || i === 6 }, t);
    if (i === 5 && t > wt(L[5], /pagata/i) - .3) consoleBox(620, FEET - 300, .55, A(t, wt(L[5], /pagata/i) - .3, .3));
    if (i === 1 && t > tb - .2) { const k = back(A(t, tb - .2, .35), 2.6); X.save(); X.translate(330, 700); X.scale(k, k); fillO(() => X.arc(0, 0, 90, 0, TAU), '#ffd23a', 7); txt('B', 0, 6, 110, OUT); X.restore(); tag('BONUS BUDDY', 330, 830, A(t, tb, .3), OUT, 46, '#ffd23a'); }
    if (i === 2) { phoneHow(t, l, A(t, l.t0 - .1, .4) * (1 - A(t, t80 - .2, .3))); tag('+80 €', 540, 760, A(t, t80 - .1, .3), GREEN, 140); if (t > t80) confetti(t, t80, 30); }
    if (i === 3) { const ta = wt(l, /amico/i), tc = wt(l, /cinquanta/i); fillO(() => X.roundRect(110, 560, 860, 470, 36), '#ffffff', 7); txt('AMICI ISCRITTI', 540, 610, 40, '#8a7f9c');
      for (let k = 0; k < 11; k++) { const a = back(A(t, tc - .2 + k * .14, .25), 2.4); if (a <= 0) continue; const x = 210 + (k % 6) * 132, y = 720 + Math.floor(k / 6) * 150; X.save(); X.translate(x, y); X.scale(a, a); fillO(() => X.arc(0, 0, 54, 0, TAU), FR[k % 3].top, 5); fillO(() => X.arc(0, -8, 24, 0, TAU), FR[k % 3].skin, 4); X.restore(); txt('+50', x, y + 72, 28, GREEN); }
      const n = Math.min(11, Math.max(0, Math.floor((t - tc + .2) / .14) + 1)); txt(`${n} × 50 € = ${n * 50} €`, 540, 980, 50, OUT); }
    if (i === 4) { const tu = wt(l, /undici/i), to = wt(l, /ottanta/i), tt = wt(l, /seicentotrenta/i); calc(t, A(t, l.t0 - .1, .35), [['Bonus benvenuto', '80 €', OUT, A(t, to - .2, .3)], ['11 amici × 50 €', '550 €', OUT, A(t, tu - .1, .3)], ['TOTALE', '630 €', GREEN, A(t, tt - .1, .3)]]); }
    if (i === 5) { const tl = wt(l, /listino/i); tag('LISTINO 599,99 €', 540, 770, A(t, wt(l, /seicento/i) - .1, .3) * (1 - A(t, wt(l, /torna/i) - .4, .2)), '#ffffff', 56, OUT); tag('630 € ≥ 599,99 € ✓', 540, 770, A(t, wt(l, /pagata/i) - .2, .3), GREEN, 56); if (t > wt(l, /pagata/i)) confetti(t, wt(l, /pagata/i), 30); }
    if (i >= 3 && i <= 5) codeCard(560, 345, .5, 1, t);
    if (i === 6) codeEnd(t, l, codeCard);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'pop' }, { t: .1, type: 'boing' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(1, /bagarino/i, 'snap'); at(1, /buddy/i, 'ding'); at(2, /codice/i, 'ding', 1); at(2, /acquisto/i, 'pop'); at(2, /ottanta/i, 'cash'); for (let k = 0; k < 11; k++) at(3, /cinquanta/i, 'coin', -.2 + k * .14);
  at(4, /undici/i, 'pop'); at(4, /ottanta/i, 'pop'); at(4, /seicentotrenta/i, 'cash'); at(5, /torna/i, 'ding'); at(5, /pagata/i, 'cash'); at(6, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
