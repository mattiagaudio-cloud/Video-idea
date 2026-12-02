// "Ultimo giorno del mese: 3 €. Il giorno dopo: 83 €." — a bedroom at night that turns into morning; the balance rolls from 3 to 83, then Buddy is revealed.
import { clamp, lerp, seg, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, person, tag, confetti, codeCard, vignette } from './kit.js';
import { phoneHow, phoneBonus, planes, codeEnd } from './common.js';
const FEET = 1420;
function room(t, day) {
  const sky = X.createLinearGradient(0, 470, 0, 820); sky.addColorStop(0, `rgb(${lerp(16, 120, day)},${lerp(20, 200, day)},${lerp(60, 255, day)})`); sky.addColorStop(1, `rgb(${lerp(50, 255, day)},${lerp(40, 225, day)},${lerp(110, 180, day)})`);
  X.fillStyle = '#e9dcc6'; X.fillRect(0, 0, W, 1250); X.fillStyle = '#dccbb0'; for (let x = 0; x < W; x += 90) X.fillRect(x, 0, 4, 1250);
  X.fillStyle = sky; X.fillRect(360, 470, 360, 330); if (day < .5) { X.fillStyle = '#fff6d0'; X.beginPath(); X.arc(640, 540, 34, 0, TAU); X.fill(); X.fillStyle = '#ffffff'; for (let i = 0; i < 12; i++) X.fillRect(370 + hash(i) * 340, 480 + hash(i + 3) * 300, 3, 3); } else { X.fillStyle = '#ffe27a'; X.beginPath(); X.arc(430, 560, 44, 0, TAU); X.fill(); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(600 + Math.sin(t * .3) * 20, 640, 34, 0, TAU); X.arc(640 + Math.sin(t * .3) * 20, 620, 42, 0, TAU); X.arc(680 + Math.sin(t * .3) * 20, 640, 30, 0, TAU); X.fill(); }
  X.fillStyle = '#8fa8d6'; X.fillRect(360, 400, 360, 40); for (let k = 0; k < 6; k++) X.fillRect(360 + k * 60, 440, 50, 120 - k * 6);
  X.strokeStyle = '#ffffff'; X.lineWidth = 16; X.strokeRect(360, 470, 360, 330); X.lineWidth = 10; X.beginPath(); X.moveTo(540, 470); X.lineTo(540, 800); X.moveTo(360, 635); X.lineTo(720, 635); X.stroke();
  fillO(() => X.roundRect(60, 520, 200, 270, 10), '#ff8fb1'); fillO(() => X.arc(160, 640, 60, 0, TAU), '#ffd23a', 5); txt('★', 160, 646, 70, '#ff5d8f');
  X.fillStyle = '#a8754f'; X.fillRect(0, 1250, W, 680); X.fillStyle = '#946543'; for (let y = 1250; y < H; y += 70) X.fillRect(0, y, W, 5);
  fillO(() => X.roundRect(640, 1080, 440, 200, 20), '#ffffff'); fillO(() => X.roundRect(620, 1180, 470, 120, 20), '#7fb6ff'); fillO(() => X.roundRect(660, 1060, 140, 70, 24), '#ffe9a8');
  fillO(() => X.roundRect(-20, 1100, 300, 30, 6), '#c98b6b'); fillO(() => X.rect(10, 1130, 24, 170), '#a46c50'); fillO(() => X.rect(230, 1130, 24, 170), '#a46c50');
  X.save(); X.translate(170, 1100); fillO(() => X.rect(-6, -120, 12, 120), '#3a3f4c', 4); fillO(() => { X.moveTo(-50, -110); X.lineTo(-24, -170); X.lineTo(24, -170); X.lineTo(50, -110); X.closePath(); }, '#ffd23a', 5); X.restore();
  if (day < 1) { X.fillStyle = `rgba(14,12,48,${.6 * (1 - day)})`; X.fillRect(0, 0, W, H); const g = X.createRadialGradient(170, 1000, 20, 170, 1000, 420); g.addColorStop(0, `rgba(255,220,140,${.45 * (1 - day)})`); g.addColorStop(1, 'rgba(255,220,140,0)'); X.fillStyle = g; X.fillRect(0, 600, 700, 900); } }
function calendar(x, y, flip) { X.save(); X.translate(x, y); fillO(() => X.roundRect(-90, -100, 180, 200, 16), '#ffffff'); X.fillStyle = RED; X.fillRect(-88, -98, 176, 50); txt(flip < .5 ? 'GENNAIO' : 'FEBBRAIO', 0, -72, 28, '#fff'); txt(flip < .5 ? '31' : '1', 0, 26, 96, OUT);
  if (flip > 0 && flip < 1) { const u = flip; X.save(); X.translate(0, -48); X.scale(1, Math.cos(u * Math.PI)); fillO(() => X.roundRect(-88, 0, 176, 146, 10), '#ffffff', 4); X.restore(); } X.restore(); }
// the balance panel; amount rolls between values
function balance(t, a, amount, col, note) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(540, 660); X.scale(k, k); X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.roundRect(-292, -132, 600, 280, 36); X.fill(); fillO(() => X.roundRect(-300, -140, 600, 280, 36), '#ffffff', 7);
  txt('SALDO DISPONIBILE', 0, -88, 34, '#8a7f9c'); txt(amount, 0, 10, 130, col); if (note) txt(note, 0, 100, 32, '#8a7f9c'); X.restore(); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1;
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const day = eo(A(t, L[1].t0 - .4, .9)), roll = eo(A(t, wt(L[1], /ottantatr/i) - .3, 1.1)), t80 = wt(L[4], /ottanta/i);
    room(t, day); calendar(965, 620, A(t, L[1].t0 - .4, .6));
    person({ x: 470, y: FEET, s: 1.05, dir: 1, pal: TU, mood: i === 0 ? 'sus' : i === 1 ? 'wide' : 'happy', smile: i === 0 ? -.5 : 1, hold: i <= 3 || i === 5 ? 'phone' : null, hF: i <= 3 || i === 5 ? [70, -330] : [110, -430], hB: i === 4 && t > t80 ? [-80, -420] : undefined, jump: (i === 1 && roll >= 1) || (i === 4 && t > t80) ? Math.abs(Math.sin(t * 8)) * 22 : 0, lookCam: i === 2 || i === 6 }, t);
    if (i === 0) balance(t, A(t, -.3, .3), '3,00 €', RED);
    if (i === 1) { const v = Math.round(lerp(3, 83, roll)); balance(t, 1, `${v},00 €`, roll >= 1 ? GREEN : OUT); if (roll >= 1) confetti(t, wt(L[1], /ottantatr/i) + .8, 36); }
    if (i === 2) { const ts = wt(l, /stipendio/i), tb = wt(l, /buddy/i); balance(t, 1, '83,00 €', GREEN, t > tb - .1 ? 'Bonus di benvenuto · Buddy' : '');
      if (t < tb - .1) { const k = back(A(t, ts - .3, .3), 2.2); X.save(); X.translate(820, 960); X.scale(k, k); X.rotate(.08); fillO(() => X.roundRect(-110, -140, 220, 280, 12), '#ffffff'); txt('BUSTA', 0, -90, 34, OUT); txt('PAGA', 0, -54, 34, OUT); for (let r = 0; r < 4; r++) rr(-80, -20 + r * 30, 160, 10, 5, '#d6d0e0');
        const x = A(t, ts + .2, .3); if (x > 0) { X.strokeStyle = RED; X.lineWidth = 18; X.lineCap = 'round'; X.beginPath(); X.moveTo(-100, -120); X.lineTo(-100 + 200 * x, -120 + 240 * x); X.moveTo(100, -120); X.lineTo(100 - 200 * x, -120 + 240 * x); X.stroke(); } X.restore(); }
      else { const k = back(A(t, tb - .1, .35), 2.6); X.save(); X.translate(820, 960); X.scale(k, k); fillO(() => X.arc(0, 0, 100, 0, TAU), '#ffd23a', 7); txt('B', 0, 6, 120, OUT); X.restore(); tag('Buddy', 820, 1100, A(t, tb, .3), OUT, 54, '#ffd23a'); } }
    if (i === 3) phoneHow(t, l, A(t, l.t0 - .1, .4));
    if (i === 4) { phoneBonus(t, t80, 1 - A(t, l.t1 + .1, .3)); confetti(t, t80); }
    if (i === 5) { const tc = wt(l, /codice/i), tf = wt(l, /cinquanta/i); [200, 540, 880].forEach((x, k) => { const a = back(A(t, tc - .2 + k * .2, .3), 2.4); if (a > 0) { X.save(); X.translate(x, 640); X.scale(a, a); fillO(() => X.arc(0, 0, 80, 0, TAU), FR[k].top, 7); fillO(() => X.arc(0, -10, 36, 0, TAU), FR[k].skin, 5); fillO(() => X.ellipse(0, 60, 56, 34, 0, Math.PI, 0), FR[k].top2, 0); X.restore(); } tag('+50 €', x, 770, A(t, tf + k * .2, .25), GREEN, 46); });
      planes(t, tc + .1, 560, 1050, [200, 540, 880], 700); }
    if (i === 5) codeCard(560, 345, .5, 1, t);
    if (i === 6) codeEnd(t, l, codeCard);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'pop' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /tre/i, 'boing'); at(1, /ottantatr/i, 'cash', -.2); at(1, /ottantatr/i, 'ding', .8); at(2, /stipendio/i, 'snap', .2); at(2, /buddy/i, 'pop'); at(3, /codice/i, 'ding', 1); at(3, /acquisto/i, 'pop'); at(3, /dieci/i, 'ding');
  at(4, /ottanta/i, 'cash'); for (let k = 0; k < 3; k++) at(5, /codice/i, 'pop', k * .2); for (let k = 0; k < 3; k++) at(5, /cinquanta/i, 'coin', k * .2); at(6, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
