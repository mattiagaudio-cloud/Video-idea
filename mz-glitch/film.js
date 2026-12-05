// "Ho trovato un glitch per farmi pagare la PS5" — a platform-game level: missions, rewards, a coin counter, and the PS5 as the final boss whose HP drains as the euros add up.
import { clamp, lerp, eo, back, hash, TAU, chunks, captions, W, H, X, SC, A, wt, OUT, GREEN, RED, fillO, rr, txt, TU, FR, person, tag, coin, confetti, codeCard, vignette, cv } from './kit.js';
import { codeEnd } from './common.js';
import { consoleBox } from './ps5kit.js';
const FEET = 1500, BOSS = 599.99;
let BG; function level() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, FEET); sky.addColorStop(0, '#2b1d5c'); sky.addColorStop(1, '#6a4fc8'); g.fillStyle = sky; g.fillRect(0, 0, W, FEET);
  g.fillStyle = 'rgba(255,255,255,.85)'; for (let k = 0; k < 40; k++) g.fillRect(Math.floor(hash(k) * 54) * 20, Math.floor(hash(k + 3) * 40) * 20, 6, 6);
  for (const [x, y] of [[120, 560], [760, 640]]) { g.fillStyle = '#ffffff'; for (const [dx, dy, w] of [[0, 20, 200], [40, 0, 120], [20, 40, 160]]) g.fillRect(x + dx, y + dy, w, 20); }
  g.fillStyle = '#3a2f7a'; for (let k = 0; k < 8; k++) { const h = 160 + hash(k + 11) * 220; g.fillRect(k * 140, FEET - h, 120, h); }
  for (let y = FEET; y < H; y += 70) for (let x = (y / 70 % 2) * 35 - 35; x < W; x += 70) { g.fillStyle = '#c0582c'; g.fillRect(x, y, 68, 68); g.fillStyle = '#a2461f'; g.fillRect(x, y + 60, 68, 8); g.fillRect(x + 60, y, 8, 68); }
  g.fillStyle = '#4cbb50'; g.fillRect(0, FEET - 14, W, 22); return c; }
function qblock(x, y, t, hit) { const by = y - (hit > 0 && hit < 1 ? Math.sin(hit * Math.PI) * 30 : 0); fillO(() => X.rect(x - 45, by - 45, 90, 90), hit >= 1 ? '#a2461f' : '#ffc23a', 6); if (hit < 1) txt('?', x, by + 4, 64, '#a2461f'); }
function glitch(amt, t) { if (amt <= 0) return; X.save(); X.setTransform(1, 0, 0, 1, 0, 0); const n = 7; for (let k = 0; k < n; k++) { const r = hash(k + Math.floor(t * 20) * 13), sy = r * cv.height, h = 20 + hash(k + 5) * 90 * SC, dx = (hash(k + 9 + Math.floor(t * 20)) - .5) * 120 * amt * SC; X.drawImage(cv, 0, sy, cv.width, h, dx, sy, cv.width, h); X.fillStyle = k % 2 ? `rgba(255,0,90,${.25 * amt})` : `rgba(0,230,255,${.25 * amt})`; X.fillRect(0, sy, cv.width, h * .3); } X.restore(); }
function hud(money, a) { if (a <= 0) return; X.save(); X.globalAlpha = clamp(a); fillO(() => X.roundRect(40, 420, 300, 92, 24), 'rgba(20,14,40,.85)', 5); coin(100, 466, 30, 0); X.font = "700 52px 'JB Mono'"; X.fillStyle = '#ffd23a'; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText(`${Math.round(money)} €`, 144, 470); X.restore(); }
function hpBar(hp, a, shake) { if (a <= 0) return; X.save(); X.globalAlpha = clamp(a); X.translate(shake, 0); txt('BOSS · PS5 DIGITAL', 760, 430, 34, '#ffffff'); fillO(() => X.roundRect(560, 456, 400, 46, 12), '#1d1530', 5); X.fillStyle = hp > .3 ? '#ff4b5c' : '#ff9f3a'; X.fillRect(566, 462, 388 * clamp(hp), 34); txt(`${(BOSS * clamp(hp)).toFixed(2).replace('.', ',')} €`, 760, 480, 28, '#fff'); X.restore(); }
function achievement(s, sub, a) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(540, 650); X.scale(k, k); fillO(() => X.roundRect(-400, -70, 800, 140, 70), '#1d1530', 6); fillO(() => X.arc(-330, 0, 50, 0, TAU), '#ffd23a', 5); txt('🏆', -330, 4, 52, OUT); X.textAlign = 'left'; X.textBaseline = 'middle'; X.font = "30px 'Lilita One'"; X.fillStyle = '#b9a8ff'; X.fillText(sub, -260, -24); X.font = "50px 'Lilita One'"; X.fillStyle = '#ffffff'; X.fillText(s, -260, 22); X.restore(); }
function quest(a, title, rows, t, reward, ra) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(540, 820); X.scale(k, k); X.fillStyle = 'rgba(0,0,0,.3)'; X.beginPath(); X.roundRect(-412, -222, 840, 470, 34); X.fill(); fillO(() => X.roundRect(-420, -230, 840, 460, 34), '#fff7e0', 7);
  X.fillStyle = '#c0582c'; X.beginPath(); X.roundRect(-420, -230, 840, 96, [34, 34, 0, 0]); X.fill(); txt(title, 0, -180, 56, '#fff');
  rows.forEach(([s, tc], j) => { const y = -80 + j * 90, done = t > tc; fillO(() => X.roundRect(-370, y - 28, 56, 56, 12), done ? GREEN : '#ffffff', 5); if (done) txt('✓', -342, y + 2, 44, '#fff'); X.textAlign = 'left'; X.textBaseline = 'middle'; X.font = "40px 'Lilita One'"; X.fillStyle = done ? '#8a7f9c' : OUT; X.fillText(s, -290, y + 2); });
  X.restore(); if (ra > 0) tag(reward, 540, 1010, ra, GREEN, 60); }

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  function render(t) {
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; if (!BG) BG = level(); X.drawImage(BG, 0, 0);
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k; const l = L[i];
    const tg = wt(L[0], /glitch/i), til = wt(L[1], /illegale/i), tb = wt(L[1], /buddy/i), tr1 = wt(L[2], /ottanta/i), tr2 = wt(L[3], /cinquanta/i), tu = wt(L[4], /undici/i), t630 = wt(L[4], /seicentotrenta/i), tbs = wt(L[4], /boss/i);
    const money = t < tr1 ? 0 : t < tr2 ? 80 : t < tu ? 130 : lerp(130, 630, eo(A(t, tu, Math.max(.5, t630 - tu))));
    const hp = 1 - Math.min(1, money / BOSS), dead = A(t, tbs - .1, .5);
    qblock(250, 790, t, A(t, tr1 - .2, .3)); qblock(340, 790, t, A(t, tr2 - .2, .3));
    // the boss
    if (dead < 1) { const sh = i === 4 && t > tu && t < tbs ? Math.sin(t * 40) * 8 : 0, bs = 1.25 * (1 - dead * .9); X.save(); X.globalAlpha = 1 - dead; consoleBox(800 + sh, 1180 + Math.sin(t * 2.4) * 14, bs, A(t, -.4, .3)); X.restore();
      if (i <= 4) { fillO(() => X.ellipse(760, 1060 + Math.sin(t * 2.4) * 14, 10, 14, 0, 0, TAU), RED, 0); } }
    hpBar(hp, A(t, -.4, .3) * (1 - dead), i === 4 && t > tu && t < tbs ? Math.sin(t * 40) * 6 : 0);
    hud(money, A(t, -.4, .3));
    person({ x: 300, y: FEET, s: 1.1, dir: 1, pal: TU, mood: i === 0 && t < tg ? 'sus' : 'happy', smile: 1, hold: i >= 2 && i <= 3 ? 'phone' : null, hF: i >= 2 && i <= 3 ? [70, -330] : i === 4 && t > tbs ? [80, -520] : [110, -320], hB: i === 4 && t > tbs ? [-80, -520] : undefined, lookCam: i === 1 || i === 5, jump: (i === 4 && t > tbs) ? Math.abs(Math.sin(t * 8)) * 26 : (t > tr1 - .2 && t < tr1 + .2) || (t > tr2 - .2 && t < tr2 + .2) ? 40 : 0 }, t);
    if (i === 4 && t > tbs) { consoleBox(320, FEET - 650 - Math.abs(Math.sin(t * 8)) * 26, .6, A(t, tbs + .2, .3)); }
    if (i === 0) achievement('GLITCH TROVATO', 'OBIETTIVO SBLOCCATO', A(t, tg - .1, .3));
    if (i === 1) { achievement('100% LEGALE', 'NESSUN BAN', A(t, til - .2, .3) * (1 - A(t, tb - .4, .2)));
      const k = back(A(t, tb - .2, .35), 2.6); if (k > 0) { X.save(); X.translate(540, 680); X.scale(k, k); fillO(() => X.arc(0, 0, 110, 0, TAU), '#ffd23a', 7); txt('B', 0, 8, 140, OUT); X.restore(); tag('BUDDY', 540, 830, A(t, tb, .3), OUT, 56, '#ffd23a'); } }
    if (i === 2) quest(A(t, l.t0 - .1, .35), 'MISSIONE 1', [['Iscriviti con un codice amico', wt(l, /amico/i)], ['Acquisto ≥ 10 € con la carta', wt(l, /carta/i)]], t, 'RICOMPENSA: +80 €', A(t, tr1 - .2, .3));
    if (i === 3) quest(A(t, l.t0 - .1, .35), 'MISSIONE 2', [['Recluta amici col tuo codice', wt(l, /codice/i)], ['Loro: +80 € a testa', wt(l, /ottanta/i)]], t, 'A TE: +50 € PER OGNUNO', A(t, tr2 - .2, .3));
    if (i === 4) { tag('11 AMICI RECLUTATI', 540, 600, A(t, tu - .1, .3), '#ffffff', 56, OUT); if (t > tbs - .1) { tag('BOSS SCONFITTO', 640, 1010, A(t, tbs - .1, .3), GREEN, 80); confetti(t, tbs, 40); } }
    if (i >= 2 && i <= 4) codeCard(560, 345, .5, 1, t);
    if (i === 5) codeEnd(t, l, codeCard);
    glitch(Math.max(1 - A(t, 0, .5), (t > tg - .1 && t < tg + .45) ? 1 : 0, i === 4 && t > tbs - .1 && t < tbs + .3 ? .8 : 0), t);
    vignette(); captions(X, t, CH, { y: 215, stroke: OUT });
  }
  const EV = [{ t: 0, type: 'snap' }, { t: .1, type: 'whoosh' }]; L.forEach((l, k) => { if (k) EV.push({ t: l.t0 - .15, type: 'whoosh' }); });
  const at = (k, re, type, d = 0) => EV.push({ t: wt(L[k], re) + d, type });
  at(0, /glitch/i, 'snap'); at(0, /glitch/i, 'ding', .2); at(1, /illegale/i, 'pop'); at(1, /buddy/i, 'ding'); at(2, /missione/i, 'pop'); at(2, /amico/i, 'pop'); at(2, /carta/i, 'pop'); at(2, /ottanta/i, 'coin'); at(2, /ottanta/i, 'cash', .1);
  at(3, /missione/i, 'pop'); at(3, /codice/i, 'pop'); at(3, /ottanta/i, 'pop'); at(3, /cinquanta/i, 'coin'); for (let k = 0; k < 8; k++) at(4, /undici/i, 'coin', k * .15); at(4, /seicentotrenta/i, 'cash'); at(4, /boss/i, 'snap'); at(4, /sconfitto/i, 'ding'); at(5, /link/i, 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
