// "Sei così FUSO che..." (2D): a sleepy big-head guy in a hoodie. 1) looks for his phone lighting the room with the phone's
// torch; 2) waiter says "buon appetito" → "anche a lei!" → cringe; 3) stares into the open fridge for two minutes, closes it
// empty-handed; 4) "eppure ieri hai fatto la mossa più furba dell'anno" → light bulb; then the shared Buddy part.
import { clamp, lerp, back, X, SC, wt } from './kit.js';
import { ease } from './flat.js';
import { h, cam, pop, emoji } from './lt.js';
import { T, RED, YEL, GRN, INK } from './fermo.js';
import { stroked, groups2, capBig, hookTitle, topCard, buddyPart, buddyTimes, buddyEvents } from './ov.js';
const rr = (x, y, w, hh, r, c) => { X.fillStyle = c; X.beginPath(); X.roundRect(x, y, w, hh, r); X.fill(); };
function bg(t, top = '#3d3f96', bot = '#1b1c4a') { const g = X.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, top); g.addColorStop(1, bot); X.fillStyle = g; X.fillRect(-300, -300, 1700, 2600);
  X.fillStyle = 'rgba(255,255,255,.06)'; for (let k = 0; k < 40; k++) { X.beginPath(); X.arc(h(k) * 1080, h(k + 9) * 1100, 2 + h(k + 3) * 3, 0, 7); X.fill(); } }
// the guy: o.lid 0..1 (1 = closed), o.arm: 'phone' | 'face' | null, o.blush
function guy(x, y, s, t, o = {}) { X.save(); X.translate(x, y); X.scale(s, s); X.rotate(Math.sin(t * 1.3) * .035);
  const sk = '#c98f6b', sk2 = '#a8714f', hood = '#3c5fd6', hood2 = '#2c48b0';
  rr(-260, 170, 520, 520, 120, hood2); rr(-240, 160, 480, 500, 110, hood); rr(-110, 150, 220, 70, 30, hood2); X.strokeStyle = '#dfe6ff'; X.lineWidth = 8; X.beginPath(); X.moveTo(-50, 220); X.lineTo(-60, 330); X.moveTo(50, 220); X.lineTo(60, 330); X.stroke();
  [-90, 90].forEach(dx => { X.fillStyle = '#e8ecff'; X.beginPath(); X.arc(dx, 260, 0, 0, 7); X.fill(); });
  rr(-215, -260, 430, 430, 70, sk); rr(-215, 60, 430, 110, [0, 0, 70, 70], sk2);
  X.fillStyle = '#1e2246'; X.beginPath(); X.roundRect(-235, -300, 470, 150, [60, 60, 20, 20]); X.fill(); for (let k = 0; k < 7; k++) { X.beginPath(); X.roundRect(-235 + k * 66, -330 + (k % 2) * 20, 80, 90, 24); X.fill(); }
  rr(-250, -170, 36, 120, 18, '#1e2246'); rr(214, -170, 36, 120, 18, '#1e2246');
  const lid = clamp(o.lid ?? .55), bl = Math.sin(t * 1.7) > .97 ? 1 : lid;
  [-95, 95].forEach(dx => { X.save(); X.translate(dx, -40); X.fillStyle = 'rgba(90,40,90,.35)'; X.beginPath(); X.ellipse(0, 52, 70, 30, 0, 0, 7); X.fill();
    X.fillStyle = '#fff'; X.beginPath(); X.ellipse(0, 0, 72, 58, 0, 0, 7); X.fill(); X.save(); X.beginPath(); X.ellipse(0, 0, 72, 58, 0, 0, 7); X.clip();
    X.fillStyle = '#4caf6e'; X.beginPath(); X.arc(Math.sin(t * .7 + dx) * 10, 14, 30, 0, 7); X.fill(); X.fillStyle = '#111'; X.beginPath(); X.arc(Math.sin(t * .7 + dx) * 10, 14, 14, 0, 7); X.fill();
    X.fillStyle = sk2; X.fillRect(-80, -70, 160, 128 * bl); X.restore(); X.strokeStyle = '#3a2a24'; X.lineWidth = 9; X.beginPath(); X.moveTo(-76, -58 + 116 * bl); X.lineTo(76, -58 + 116 * bl); X.stroke(); X.restore(); });
  X.strokeStyle = '#3a2a24'; X.lineWidth = 9; X.lineCap = 'round'; X.beginPath(); X.moveTo(-60, 100); X.quadraticCurveTo(0, o.smile === false ? 80 : 125, 60, 96); X.stroke();
  if (o.blush) { X.fillStyle = `rgba(255,60,80,${.45 * o.blush})`; [-140, 140].forEach(dx => { X.beginPath(); X.ellipse(dx, 50, 55, 30, 0, 0, 7); X.fill(); }); }
  if (o.arm === 'phone') { X.save(); X.translate(250, 120); X.rotate(-.3); rr(-50, -100, 100, 190, 18, '#15151a'); rr(-40, -88, 80, 160, 10, '#2b2f45'); X.fillStyle = '#fff8c0'; X.beginPath(); X.arc(26, -76, 9, 0, 7); X.fill(); rr(-60, 50, 120, 90, 40, sk); X.restore(); }
  if (o.arm === 'face') { rr(-150, -40, 300, 150, 70, sk); X.strokeStyle = sk2; X.lineWidth = 6; for (let k = 0; k < 3; k++) { X.beginPath(); X.moveTo(-90 + k * 60, -30); X.lineTo(-90 + k * 60, 40); X.stroke(); } }
  X.restore(); }
function torchCone(x, y, ang, a) { X.save(); X.translate(x, y); X.rotate(ang); const g = X.createRadialGradient(0, 0, 10, 0, 0, 900); g.addColorStop(0, `rgba(255,250,200,${.75 * a})`); g.addColorStop(1, 'rgba(255,250,200,0)');
  X.fillStyle = g; X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, 900, -.32, .32); X.closePath(); X.fill(); X.restore(); }
function bubble(s, x, y, a, col = '#fff', fg = INK, tail = -1) { pop(a, x, y, () => { X.font = "700 52px 'Inter'"; const w = X.measureText(s).width + 70; rr(-w / 2, -60, w, 120, 50, col); X.fillStyle = col; X.beginPath(); X.moveTo(tail * 40, 50); X.lineTo(tail * 90, 110); X.lineTo(tail * 100, 40); X.fill(); T(s, 0, 2, 52, fg, 'Inter', 700); }); }
function waiter(x, y, t) { X.save(); X.translate(x, y); X.rotate(Math.sin(t * 2) * .02); rr(-150, 90, 300, 420, 90, '#f4f4f4'); rr(-150, 90, 300, 420, 90, '#f4f4f4'); X.fillStyle = INK; X.beginPath(); X.moveTo(0, 120); X.lineTo(-50, 90); X.lineTo(-50, 150); X.closePath(); X.moveTo(0, 120); X.lineTo(50, 90); X.lineTo(50, 150); X.closePath(); X.fill();
  rr(-120, -170, 240, 250, 60, '#e6b48e'); rr(-130, -200, 260, 80, [40, 40, 10, 10], '#3a2a24'); X.fillStyle = '#111'; [-45, 45].forEach(dx => { X.beginPath(); X.arc(dx, -60, 12, 0, 7); X.fill(); }); X.strokeStyle = '#3a2a24'; X.lineWidth = 8; X.beginPath(); X.arc(0, 0, 40, .2, 2.9); X.stroke();
  X.fillStyle = '#3a2a24'; X.beginPath(); X.ellipse(-30, 30, 34, 10, .2, 0, 7); X.ellipse(30, 30, 34, 10, -.2, 0, 7); X.fill(); X.restore(); }
function fridge(x, y, open, t) { X.save(); X.translate(x, y); rr(-260, -520, 520, 1040, 30, '#e9eef5'); if (open > 0) { const g = X.createRadialGradient(0, -100, 20, 0, -100, 700); g.addColorStop(0, `rgba(230,245,255,${.9 * open})`); g.addColorStop(1, 'rgba(180,210,255,0)'); X.fillStyle = g; X.fillRect(-900, -900, 1800, 1800);
    rr(-230, -490, 460, 980, 20, '#f7fbff'); X.fillStyle = '#c8d6e6'; [-260, -20, 220].forEach(yy => X.fillRect(-230, yy, 460, 10)); emoji('🍋', -120, -310, 90); emoji('🧃', 110, -320, 90); emoji('🥚', -100, -70, 80); emoji('🧀', 90, -70, 90); emoji('🫙', 0, 170, 90); }
  const w = 520 * (1 - open * .85); X.save(); X.translate(260, 0); X.scale(-1, 1); rr(0, -520, w, 1040, 30, '#dbe2ec'); rr(w - 60, -200, 22, 260, 11, '#9aa7b8'); X.restore(); X.restore(); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = groups2(TL), w = (i, re, k) => wt(L[i], re, k);
  const S = { fuso: w(0, /FUSO/), cerchi: w(1, /cerchi/), luce: w(1, /luce/), tel2: w(1, /telefono/, 1), buon: w(2, /buon/), anche: w(2, /anche/), perche: w(2, /perch/), apri: w(3, /Apri/), fissi: w(3, /fissi/), richiudi: w(3, /richiudi/), niente: w(3, /niente/),
    eppure: w(4, /Eppure/), furba: w(4, /furba/), ...buddyTimes(L, wt) };
  const KEY = /^(FUSO|telefono|torcia|appetito|lei|perché|frigo|DUE|niente|furba|Buddy|codice|carta|CINQUANTA|bonus|cento|tutorial|Scrivimi)$/i;
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .1) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; cam(1 + .03 * Math.exp(-Math.max(0, t - L[i].t0) * 5), Math.sin(t * 1.1) * 6, 0);
    if (i === 0) { bg(t); guy(540, 1000, 1.5, t, { lid: .62 }); hookTitle(t, 'SEI COSÌ', 'FUSO', S.fuso - .45); }
    else if (i === 1) { bg(t, '#141533', '#07070f'); const ang = Math.PI + Math.sin((t - L[1].t0) * 1.6) * .9; torchCone(780, 1080, ang, clamp((t - S.luce + .2) / .3)); guy(500, 1050, 1.05, t, { lid: .6, arm: 'phone' });
      [['?', 200, 500], ['?', 880, 420], ['?', 760, 640]].forEach(([s, x, y], k) => { if (t > S.cerchi + k * .3) stroked(s, x, y + Math.sin(t * 3 + k) * 14, 110, YEL); });
      topCard('OGGETTO CERCATO', 'TELEFONO', 'posizione: sconosciuta', clamp((t - S.cerchi) / .3), 210);
      if (t > S.tel2 - .1) { const a = clamp((t - S.tel2 + .1) / .25); X.strokeStyle = RED; X.lineWidth = 12; X.globalAlpha = a; X.beginPath(); X.arc(730, 1130, 150, 0, 7); X.stroke(); X.globalAlpha = 1; pop(a, 740, 880, () => { X.fillStyle = RED; X.fillRect(-170, -45, 340, 90); T('È IN MANO!', 0, 4, 60, '#fff'); }, .06); } }
    else if (i === 2) { bg(t, '#6b3a2e', '#2a1712'); rr(-50, 1300, 1180, 700, 0, '#f2ece4'); emoji('🍝', 540, 1380, 200); waiter(820, 760, t); guy(290, 1000, .8, t, { lid: .6, blush: clamp((t - S.perche + .1) / .3), arm: t > S.perche ? 'face' : null });
      bubble('Buon appetito!', 760, 420, clamp((t - S.buon + .1) / .25), '#fff', INK, -1); bubble('Anche a lei! 😃', 330, 560, clamp((t - S.anche + .1) / .25), YEL, INK, 1);
      if (t > S.perche) { emoji('😖', 560, 760, 110, clamp((t - S.perche) / .25)); topCard('IMBARAZZO', '100%', null, clamp((t - S.perche) / .3), 210); } }
    else if (i === 3) { bg(t, '#22264f', '#0d0e22'); const open = t < S.richiudi + .1 ? ease(clamp((t - S.apri + .1) / .35)) : 1 - ease(clamp((t - S.richiudi - .1) / .3)); fridge(700, 900, open, t); guy(300, 1150, .75, t, { lid: .7, smile: false });
      const sec = clamp((t - S.fissi) / (S.richiudi - S.fissi)) * 120; topCard('DAVANTI AL FRIGO', `0${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`, t > S.niente - .1 ? 'preso: niente' : null, clamp((t - S.fissi + .2) / .3), 210); }
    else if (i === 4) { bg(t, '#1a1b40', '#070712'); const g = X.createRadialGradient(540, 900, 50, 540, 900, 700); g.addColorStop(0, 'rgba(255,240,180,.35)'); g.addColorStop(1, 'rgba(255,240,180,0)'); X.fillStyle = g; X.fillRect(0, 0, 1080, 1920);
      guy(540, 1050, 1.1, t, { lid: t > S.furba ? .1 : .6 }); if (t > S.furba - .1) { emoji('💡', 540, 380, 200, clamp((t - S.furba + .1) / .25)); topCard('MOSSA PIÙ FURBA', "DELL'ANNO", null, clamp((t - S.furba) / .3), 640); } }
    else { bg(t, '#2b2d70', '#111232'); if (i >= 5) { X.fillStyle = 'rgba(0,0,0,.25)'; X.fillRect(0, 0, 1080, 1920); } buddyPart(t, i, L, S, { icon: '🛒', price: '10,00 €' }); }
    X.setTransform(SC, 0, 0, SC, 0, 0); if (i > 0 && i < 8) capBig(t, G, KEY, 1640);
  }
  const EV = [], at = (t, type) => EV.push({ t, type });
  at(0, 'whoosh'); at(S.fuso - .45, 'boom'); at(S.fuso - .1, 'boom'); at(L[1].t0, 'whoosh'); at(S.luce - .2, 'zap'); [0, 1, 2].forEach(k => at(S.cerchi + k * .3, 'pop')); at(S.tel2 - .1, 'fail'); at(S.tel2, 'boom');
  at(L[2].t0, 'whoosh'); at(S.buon - .1, 'pop'); at(S.anche - .1, 'pop'); at(S.perche, 'slash'); at(S.perche + .05, 'fail');
  at(L[3].t0, 'whoosh'); at(S.apri - .1, 'swoosh'); at(S.fissi, 'hum'); for (let k = 0; k < 6; k++) at(S.fissi + k * .25, 'tick'); at(S.richiudi + .1, 'thump'); at(L[4].t0, 'whoosh'); at(S.furba - .1, 'ding'); at(S.furba, 'shine');
  buddyEvents(at, L, S); EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["700 40px 'Inter'", "40px 'Anton'", "700 40px 'JB Mono'", "40px 'Lilita One'", "40px 'Noto Color Emoji'"].map(f => document.fonts.load(f, 'a€🍝'))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
