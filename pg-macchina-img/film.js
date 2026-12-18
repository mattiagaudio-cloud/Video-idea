// "Fai retromarcia... e senti un colpo. Hai appena urtato la macchina dietro." — wolf 2D v2: wide shot of the wolf's car reversing
// (reverse lights, parking beeps), CRASH on "colpo" with a big shake and a zoom onto the dent; the owner points at the scratch, 200 €
// stamp; the normal one calls the insurance and the premium graph climbs for three years; "La persona furba, invece" sparkle/bulb,
// Buddy, zoomed card payment, bonus; a +50 € plaster on the scratch + friends; same scratch, premium stays put → code.
import { clamp, lerp, back, X, A, tag, GREEN, RED } from './kit.js';
import { figure, ease, rr, INK, phone } from './flat.js';
import { friends, stamp, car } from './shots.js';
import { run } from './tpl2.js';
import { wolf, burst, flash, sparkles, sweat, rays } from './fx.js';
const GY = 1700, CS = 1.2, OX = -100, FRONT = OX + 445 * CS; // owner car x, its front bumper
function lot(t) { const g = X.createLinearGradient(0, -600, 0, 1700); g.addColorStop(0, '#8ec0ea'); g.addColorStop(1, '#dbe9f5'); X.fillStyle = g; X.fillRect(-1500, -1500, 4500, 3300);
  for (let k = 0; k < 6; k++) { const x = -900 + k * 520; rr(x, 500 - (k % 3) * 140, 440, 1300, 10, ['#e9c9a8', '#c7d0dc', '#e8dcb2', '#d8b0a0', '#cfd8c4', '#e3c7d8'][k], 5); for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) rr(x + 60 + c * 180, 600 - (k % 3) * 140 + r * 230, 120, 150, 8, '#bcd8ee', 4); }
  X.fillStyle = '#6d7079'; X.fillRect(-1500, GY - 60, 4500, 1600); X.fillStyle = '#f4f4f4'; for (let x = -1500; x < 3000; x += 700) X.fillRect(x, GY + 140, 20, 300); }
function scratch(a, plaster = 0, t = 0) { if (a <= 0) return; const x = FRONT - 70, y = GY - 190; X.save(); X.translate(x, y); X.globalAlpha = clamp(a);
  X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.ellipse(10, 10, 70, 40, .2, 0, 7); X.fill(); X.strokeStyle = '#f4f4f4'; X.lineWidth = 6; X.lineCap = 'round';
  [[-60, -20, 50, 30], [-50, 5, 60, 40], [-30, -35, 40, 0]].forEach(([a1, b1, a2, b2]) => { X.beginPath(); X.moveTo(a1, b1); X.lineTo((a1 + a2) / 2 + 8, (b1 + b2) / 2 - 10); X.lineTo(a2, b2); X.stroke(); });
  if (plaster > 0) { const k = back(clamp(plaster), 2.4); X.scale(k, k); X.rotate(-.25); rr(-110, -40, 220, 80, 30, '#22b462', 6); X.fillStyle = '#fff'; X.font = "44px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('+50 €', 0, 3); }
  X.restore(); }
function wolfCar(x, rev, t) { car(x, GY, CS, '#2b3a67'); if (rev) { X.fillStyle = `rgba(255,255,255,${.7 + .3 * Math.sin(t * 20)})`; X.beginPath(); X.ellipse(x - 425 * CS, GY - 150 * CS, 14, 30, 0, 0, 7); X.fill(); X.strokeStyle = INK; X.lineWidth = 5; X.stroke(); } }
function rataChart(t, t0, tUp) { const a = clamp((t - t0) / .3); if (a <= 0) return; X.save(); X.translate(560, 1000); X.scale(back(a, 1.8), back(a, 1.8)); rr(-330, -330, 660, 640, 30, '#fff', 7);
  X.fillStyle = '#1d1d24'; X.font = "46px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('RATA ASSICURAZIONE', 0, -270);
  const H = [140, 230, 330]; ['ANNO 1', 'ANNO 2', 'ANNO 3'].forEach((l, k) => { const g = ease(clamp((t - tUp - k * .25) / .35)), hh = lerp(100, H[k], g); rr(-240 + k * 180, 230 - hh, 120, hh, 12, k ? '#e0232c' : '#f08a3c', 5); X.fillStyle = '#55556a'; X.font = "26px 'Lilita One'"; X.fillText(l, -180 + k * 180, 265); });
  const g = ease(clamp((t - tUp) / .9)); if (g > 0) { X.strokeStyle = '#e0232c'; X.lineWidth = 16; X.lineCap = 'round'; X.beginPath(); X.moveTo(-250, 100); X.lineTo(lerp(-250, 220, g), lerp(100, -170, g)); X.stroke(); X.fillStyle = '#e0232c'; X.save(); X.translate(lerp(-250, 220, g), lerp(100, -170, g)); X.rotate(-.52); X.beginPath(); X.moveTo(40, 0); X.lineTo(-20, -30); X.lineTo(-20, 30); X.fill(); X.restore(); }
  X.restore(); }
run({
  KEY: /^(retromarcia|colpo|urtato|macchina|dietro|proprietario|graffio|duecento|normale|chiama|l'assicurazione|tre|anni|rata|sale|furba|Buddy|codice|amico|acquisto|dieci|carta|succede|cinquanta|bonus|mai|link)$/i,
  W: { ret: [0, /retromarcia/], col: [0, /colpo/], urt: [0, /urtato/], die0: [0, /dietro/], pro: [1, /proprietario/], gra: [1, /graffio/], due: [1, /duecento/], chi: [2, /chiama/], tre: [2, /tre/], sal: [2, /sale/],
    gr5: [5, /graffio/], ami: [5, /amico/], ste: [6, /Stesso/], mai: [6, /mai/] },
  setup(c) { const { T } = c; c.FT = k => T.ami - .05 + k * .45; c.carX = t => lerp(1500, FRONT + 430 * CS, ease(clamp(t / (T.col - .02)))) + (t > T.col ? Math.sin((t - T.col) * 30) * 12 * Math.exp(-(t - T.col) * 6) : 0); },
  shakes: ({ T }) => [[T.col - .02, 44, .7], [T.due - .05, 16]],
  cams: {
    0: (t, ctx) => { const { T } = ctx; if (t < T.col - .02) { const rear = ctx.carX(t) - 430 * CS; return [(FRONT + rear) / 2 + 60, GY - 330, lerp(.8, 1.05, ease(clamp(t / T.col)))]; } if (t < T.urt - .25) return [FRONT + 20, GY - 200, lerp(1.6, 1.4, clamp((t - T.col) / 1))]; const u = ease(clamp((t - T.urt + .25) / .5)); return [lerp(FRONT + 20, 520, u), lerp(GY - 200, 1250, u), lerp(1.4, .72, u)]; },
    1: (t, { T }) => t < T.gra - .1 ? [420, 1250, .72] : [lerp(420, FRONT, ease(clamp((t - T.gra + .1) / .4))), lerp(1250, 1400, ease(clamp((t - T.gra + .1) / .4))), lerp(.72, 1.1, ease(clamp((t - T.gra + .1) / .4)))],
    2: (t, { C }) => [540, 1050, lerp(1.0, 1.08, ease(clamp((t - C.c2) / 3)))],
    5: (t, { T }) => t < T.ami - .3 ? [FRONT, GY - 300, lerp(1.2, 1.35, ease(clamp((t - T.gr5 + .3) / 1.2)))] : [540, 1080, .8],
    6: (t, { C }) => [lerp(560, 480, ease(clamp((t - C.c6) / 2.5))), 1250, lerp(.8, .74, ease(clamp((t - C.c6) / 2.5)))] },
  s0(t, { T, carX }) { lot(t); car(OX, GY, CS, '#c8312b'); scratch(t > T.col ? 1 : 0); const x = carX(t); wolfCar(x, t < T.col + .3, t);
    if (t < T.col) { const u = (t * 3) % 1; X.globalAlpha = 1 - u; X.font = "170px 'Anton'"; X.textAlign = 'center'; X.lineWidth = 16; X.strokeStyle = INK; X.strokeText('BIP', x - 470 * CS, GY - 500 - u * 80); X.fillStyle = t > T.col - .6 ? '#ff4040' : '#ffd23a'; X.fillText('BIP', x - 470 * CS, GY - 500 - u * 80); X.globalAlpha = 1; }
    if (t > T.col - .02 && t < T.urt - .25) { burst(FRONT + 20, GY - 220, (t - T.col) / .2, 'CRASH!', '#ffd23a', '#e0232c', 260, -.12); flash(.7 * clamp(1 - (t - T.col) / .25), '255,60,40'); sparkles(t, T.col, FRONT + 20, GY - 200, 220, 160, 10, 1, 2); }
    if (t > T.urt - .25) { const p = back(clamp((t - T.urt + .25) / .35), 2); wolf(700, 1880, .75 * p, { t, armR: [150, 30, 'open'], armL: [140, 30, 'open'], face: { shock: 1, wide: 1 }, tilt: -6 }); sweat(800, 1080, t); } },
  s1(t, { T, carX }) { lot(t); car(OX, GY, CS, '#c8312b'); scratch(1); wolfCar(carX(9), 0, t); const pt = t > T.gra - .1;
    figure('gray', 230, 1880, .75, { t, armR: pt ? [70, 10, 'point'] : [8, 6, 'open'], armL: [42, -84, 'fist'], tilt: pt ? 4 : 0 });
    wolf(760, 1880, .75, { t, armR: [60, 40, 'open'], face: { sad: 1 }, tilt: 6, lean: 3 }); sweat(850, 1080, t);
    if (pt) { X.strokeStyle = '#e0232c'; X.lineWidth = 10; const r = clamp((t - T.gra + .1) / .4); X.beginPath(); X.ellipse(FRONT - 70, GY - 190, 110, 80, -.1, -1.6, -1.6 + r * 6.4); X.stroke(); } },
  s2(t, { T }) { lot(t); X.fillStyle = 'rgba(20,20,30,.35)'; X.fillRect(-1500, -1500, 4500, 3300);
    figure('gray', 300, 1880, .8, { t, armR: [150, 150, 'open'], armL: [8, 6, 'open'], tilt: -4, hold: () => { X.rotate(-1.2); X.scale(.3, .3); phone(0, 0, 1, (w, h) => { X.fillStyle = '#1d1d24'; X.fillRect(0, 0, w, h); X.fillStyle = '#22b462'; X.beginPath(); X.arc(w / 2, h - 120, 50, 0, 7); X.fill(); }); } });
    if (t > T.chi - .1 && t < T.tre) { const u = (t * 2) % 1; X.fillStyle = `rgba(255,255,255,${1 - u})`; X.font = "60px 'Anton'"; X.textAlign = 'center'; X.fillText('TU-TU...', 330, 700 - u * 50); }
    rataChart(t, T.tre - .25, T.sal - .5); if (t > T.sal - .1) burst(830, 520, (t - T.sal + .1) / .25, '+%', '#ffd23a', '#e0232c', 150, .12); },
  s5(t, { T, FT, carX }) { lot(t); if (t < T.ami - .3) { car(OX, GY, CS, '#c8312b'); scratch(1, clamp((t - T.gr5 + .1) / .3)); wolfCar(carX(9), 0, t); if (t > T.gr5) sparkles(t, T.gr5, FRONT - 70, GY - 190, 200, 140, 10, 1, 4); }
    else { friends(t, FT, 2, [[170, 1500], [910, 1500]]); wolf(540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) }, hop: t > FT(1) ? .5 : 0 }); } },
  s6(t, { T, carX }) { lot(t); car(OX, GY, CS, '#c8312b'); scratch(1, 1); wolfCar(carX(9), 0, t);
    wolf(560, 1880, .75, { t, armR: [42, -84, 'fist'], armL: [150, 30, 'open'], face: { grin: 1, shades: t > T.mai - .3 }, gest: .3, lean: -3 });
    if (t > T.mai - .3) { rays(560, 1100, clamp((t - T.mai) / .3) * .6, t); sparkles(t, T.mai - .3, 560, 1350, 280, 500, 10); } },
  over(t, i, { T, FT }) {
    if (i === 0 && t > T.col - .02) tag('HAI URTATO!', 540, 300, A(t, T.col - .02, .25), RED, 90);
    if (i === 1 && t > T.due - .05) stamp('200 €', 540, 340, A(t, T.due - .05, .25), '#e0232c', -.1, 170);
    if (i === 2 && t > T.sal - .1) tag('RATA SU PER 3 ANNI', 540, 1640, A(t, T.sal - .1, .3), RED, 70);
    if (i === 5 && t < T.ami - .3 && t > T.gr5 - .1) tag('GRAFFIO: -50 €', 540, 300, A(t, T.gr5 - .1, .3), GREEN, 84);
    if (i === 5 && t > FT(0)) tag('+50 € PER AMICO', 540, 300, A(t, FT(0), .3), GREEN, 84);
    if (i === 6 && t > T.mai - .3) stamp('RATA FERMA', 540, 340, A(t, T.mai - .3, .25), '#16a34a', -.06, 96); },
  capY: (t, i) => i === 0 || i === 1 || i === 5 || i === 6 ? 1560 : i === 2 ? 1800 : null,
  ev(at, { T, FT }) { at(.02, 'engine'); for (let k = 0; k * .33 < T.col - .1; k++) at(k * .33 + .05, 'tick'); at(T.col - .02, 'crash'); at(T.col, 'boom'); at(T.urt - .25, 'pop'); at(T.urt + .1, 'horn');
    at(T.pro - .1, 'step'); at(T.gra - .1, 'pencil'); at(T.due - .05, 'stamp'); at(T.chi - .1, 'tick'); at(T.chi + .4, 'tick'); at(T.tre - .25, 'pop'); at(T.sal - .5, 'riser'); at(T.sal - .1, 'fail');
    at(T.gr5, 'slap'); at(T.gr5 + .05, 'ding'); [0, 1].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.mai - .3, 'shine'); at(T.mai, 'cash'); }
});
