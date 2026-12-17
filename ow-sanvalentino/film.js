// "A San Valentino quest'anno, la cena romantica te la paga Buddy." — three.js: candle-lit table for two, roses, heart balloons, string lights;
// the bill arrives (142 €); the normal one pays in silence and eats plain pasta all February; the smart one opens Buddy (phone on the table),
// +50 € notification, petals fall, the receipt gets "PAGATO DA BUDDY", the date's phone lights up too (+50); "muoviti: fino al 20 gennaio" → code.
import { cam, U, draw, V, animate, receipt, phoneScr, BILL, BLOOM } from './val3d.js';
import { clamp, lerp, eo, back, chunks, captions, W, H, X, SC, A, wt, GREEN, tag, codeCard, CODE } from './kit.js';
import { codeEnd } from './common.js';
import { stepsPanel, bigWord } from './hor2d.js';
const PINK = '#ff4d7d', RUBY = '#e0103a';
function look(p, l, fov) { cam.position.copy(p); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(l); }
const mixV = (a, b, u) => a.clone().lerp(b, u);
function hdr(g, w, title) { g.fillStyle = '#f4f4f6'; g.fillRect(0, 0, w, 740); g.fillStyle = '#f4c518'; g.fillRect(0, 0, w, 130); g.fillStyle = '#1d1d24'; g.beginPath(); g.arc(56, 76, 28, 0, 7); g.fill();
  g.fillStyle = '#f4c518'; g.font = "36px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('B', 56, 78); g.fillStyle = '#1d1d24'; g.textAlign = 'left'; g.fillText(title, 100, 78); }
function appScr(g, w, h, t, T) { hdr(g, w, 'Buddy'); g.fillStyle = '#1d1d24'; g.font = "34px 'Lilita One'"; g.textAlign = 'left'; g.fillText('Apri il conto', 26, 190); g.fillStyle = '#6a6a78'; g.font = "24px 'Lilita One'"; g.fillText('Codice amico', 26, 250);
  g.fillStyle = '#fff'; g.strokeStyle = '#c9c9d2'; g.lineWidth = 3; g.beginPath(); g.roundRect(22, 270, w - 44, 64, 14); g.fill(); g.stroke(); g.fillStyle = '#1d1d24'; g.font = "700 26px 'JB Mono'"; g.fillText(CODE.slice(0, Math.floor(clamp((t - T.cod) * 4) * CODE.length)), 36, 304);
  if (t > T.acq - .2) { g.fillStyle = '#1d1d24'; g.beginPath(); g.roundRect(50, 380, w - 100, 160, 18); g.fill(); g.fillStyle = '#f4c518'; g.fillRect(80, 420, 50, 36); g.fillStyle = '#fff'; g.font = "26px 'Lilita One'"; g.fillText('carta Buddy', 80, 500); }
  if (t > T.die - .1) { g.fillStyle = '#e9fbef'; g.beginPath(); g.roundRect(22, 580, w - 44, 80, 16); g.fill(); g.fillStyle = '#15803d'; g.font = "30px 'Lilita One'"; g.fillText('Acquisto ≥ 10 €  ✓', 40, 622); } }
function lockScr(g, w, h, t, t0, who = 'Bonus benvenuto') { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5a1030'); gr.addColorStop(1, '#14060b'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = "96px 'Lilita One'"; g.fillText('21:14', w / 2, 170); g.font = "26px 'Lilita One'"; g.fillStyle = '#ffd0dc'; g.fillText('venerdì 14 febbraio', w / 2, 240);
  if (t > t0) { const u = clamp((t - t0) / .3), y = lerp(250, 330, eo(u)); g.globalAlpha = u; g.fillStyle = 'rgba(255,255,255,.92)'; g.beginPath(); g.roundRect(18, y, w - 36, 150, 26); g.fill();
    g.fillStyle = '#f4c518'; g.beginPath(); g.roundRect(36, y + 22, 44, 44, 10); g.fill(); g.fillStyle = '#1d1d24'; g.font = "28px 'Lilita One'"; g.fillText('B', 58, y + 46); g.textAlign = 'left'; g.font = "22px 'Lilita One'"; g.fillStyle = '#6a6a78'; g.fillText('BUDDY · ora', 94, y + 44);
    g.fillStyle = '#1d1d24'; g.font = "28px 'Lilita One'"; g.fillText(who, 36, y + 92); g.fillStyle = '#15803d'; g.font = "34px 'Lilita One'"; g.fillText('+50,00 €', 36, y + 128); g.globalAlpha = 1; } }
function heart2d(x, y, r, col, a = 1) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(r / 30 * k, r / 30 * k); X.beginPath(); X.moveTo(0, 26); X.bezierCurveTo(-40, -4, -26, -36, 0, -16); X.bezierCurveTo(26, -36, 40, -4, 0, 26); X.fillStyle = col; X.fill(); X.lineWidth = 5; X.strokeStyle = '#fff'; X.stroke(); X.restore(); }
function calendar(t, a, t0) { if (a <= 0) return; const k = back(clamp(a), 1.8); X.save(); X.translate(540, 640); X.scale(k, k); X.rotate(-.04);
  X.fillStyle = 'rgba(0,0,0,.3)'; X.beginPath(); X.roundRect(-262, -232, 540, 500, 40); X.fill(); X.fillStyle = '#fffaf4'; X.beginPath(); X.roundRect(-270, -250, 540, 500, 40); X.fill();
  X.fillStyle = RUBY; X.beginPath(); X.roundRect(-270, -250, 540, 130, [40, 40, 0, 0]); X.fill(); X.fillStyle = '#fff'; X.font = "76px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('GENNAIO', 0, -184);
  X.fillStyle = '#2a1018'; X.font = "230px 'Lilita One'"; X.fillText('20', 0, 60); const u = clamp((t - t0) / .5); if (u > 0) { X.strokeStyle = RUBY; X.lineWidth = 14; X.beginPath(); X.ellipse(0, 60, 190, 140, -.1, -1.6, -1.6 + u * 6.4); X.stroke(); }
  X.fillStyle = '#9a7a7a'; X.font = "44px 'Lilita One'"; X.fillText('ultimo giorno', 0, 200); X.restore(); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, CH = chunks(L);
  const T = { sv: wt(L[0], /Valentino/), cena: wt(L[0], /cena/), bud: wt(L[0], /Buddy|gratis/), can: wt(L[1], /Candele/), ros: wt(L[1], /rose/), ris: wt(L[1], /ristorante/), con: wt(L[1], /conto/),
    sil: wt(L[2], /silenzio/), pas: wt(L[2], /pasta/), feb: wt(L[2], /febbraio/), apr: wt(L[3], /apre/), cod: wt(L[3], /codice/), acq: wt(L[3], /acquisto/), die: wt(L[3], /dieci/), car: wt(L[3], /carta/, 1),
    sai: wt(L[4], /sai/), arr: wt(L[4], /arrivano/), b50: wt(L[4], /cinquanta/), c5: wt(L[5], /Cinquanta/), pag: wt(L[5], /pagata/), dol: wt(L[5], /dolce/), alt: wt(L[5], /altri/), muo: wt(L[6], /muoviti/), ven: wt(L[6], /venti/) };
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .12) i = k;
    const open = i === 2 || i === 5 || i === 6 ? clamp((t - (i === 2 ? L[2].t0 : L[5].t0 - .3)) / .5) : 0;
    const drop = i === 1 && t > T.con - .15 ? 1 - eo(clamp((t - T.con + .15) / .35)) : (i < 1 || (i === 1 && t < T.con - .15) ? 1 : 0);
    const pasta = i === 2 && t > T.pas - .15;
    animate(t, { open, billUp: drop * .5, bill: !(pasta) && !(i === 1 && t < T.con - .15) && i !== 0 && i !== 3 && i !== 4, pasta, petals: i >= 4 && i <= 6 && t > T.b50 ? t - T.b50 : 0 });
    receipt(i >= 5 && t > T.pag - .05 ? (t - T.pag + .05) / .25 : 0);
    phoneScr(0, i === 3 ? clamp((t - T.apr + .3) / .3) : i === 4 || i === 5 ? 1 : 0, (g, w, h) => i === 3 ? appScr(g, w, h, t, T) : lockScr(g, w, h, t, T.b50 - .1));
    phoneScr(1, i === 5 && t > T.dol - .2 ? clamp((t - T.dol + .2) / .3) : 0, (g, w, h) => lockScr(g, w, h, t, T.alt - .15, 'Bonus amico'));
    U.warm.value = .4; BLOOM.strength = i === 4 || (i === 5 && t < T.dol - .25) || (i === 2) ? .12 : .55; U.dim.value = i === 4 ? .08 : i === 6 ? .35 * clamp((t - L[6].t0) / .4) : i === 7 ? .45 : 0; U.flash.value = Math.max(i === 4 ? .18 * (1 - clamp((t - T.b50) / .4)) * (t > T.b50 ? 1 : 0) : 0, 0);
    // camera
    if (i === 0) { const u = eo(clamp(t / 3.6)); look(mixV(V(-.3, 2.3, 4.4), V(.15, 1.3, 1.75), u), mixV(V(0, 1.4, -1.5), V(0, .92, -.2), u), 44); }
    else if (i === 1) { if (t < T.ros - .1) { const u = clamp((t - L[1].t0) / 1.2); look(V(lerp(.32, .22, u), 1.02, lerp(.42, .3, u)), V(0, .98, -.05), 34); }
      else if (t < T.ris - .1) { const u = clamp((t - T.ros + .1) / 1); look(V(lerp(.75, .62, u), 1.2, .2), V(.18, 1.04, -.32), 34); }
      else if (t < T.con - .2) { const u = eo(clamp((t - T.ris + .1) / 1.6)); look(V(lerp(-2.6, -1.9, u), lerp(1.9, 1.6, u), lerp(3, 2.4, u)), V(.3, 1, -.6), 46); }
      else { const u = eo(clamp((t - T.con + .2) / .6)); look(V(0, lerp(1.7, 1.42, u), lerp(1.3, 1.02, u)), V(0, .79, .46), 40); } }
    else if (i === 2) { if (!pasta) { const u = eo(clamp((t - L[2].t0) / 1.5)); look(V(0, lerp(1.42, 1.2, u), lerp(1.02, .76, u)), V(0, .79, .47), 40); }
      else { const u = eo(clamp((t - T.pas + .15) / 2)); look(V(0, lerp(1.45, 1.3, u), lerp(1.3, 1.1, u)), V(0, .8, .4), 36); } }
    else if (i === 3) { const a = -.7 + (t - L[3].t0) * .09; look(V(Math.sin(a) * 2.1, 1.55, Math.cos(a) * 2.1), V(0, .86, 0), 46); }
    else if (i === 4) { const u = eo(clamp((t - L[4].t0) / 1.4)); look(mixV(V(-1.2, 1.5, 1.6), V(-.5, 1.12, .72), u), V(-.55, .79, .4), lerp(44, 34, u)); }
    else if (i === 5) { if (t < T.dol - .25) { const u = eo(clamp((t - L[5].t0) / 1)); look(V(0, lerp(1.35, 1.2, u), lerp(1, .78, u)), V(0, .79, .47), 40); }
      else { const u = eo(clamp((t - T.dol + .25) / .9)); look(mixV(V(0, 1.6, 1.8), V(.2, 1.45, 1.55), u), V(.05, .82, .3), 42); } }
    else if (i === 6) { const u = (t - L[6].t0) * .05; look(V(.35 - u, 1.15, .7), V(0, .98, -.05), 38); }
    else look(V(0, 1.4, 1.9), V(0, .9, 0), 46);
    draw(t);
    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 0) { bigWord('SAN VALENTINO', 540, 430, A(t, T.sv - .1, .4), PINK, 120); heart2d(540, 590, 70, RUBY, A(t, T.sv + .2, .3)); if (t > T.bud - .1) tag(/gratis/i.test(L[0].text) ? 'LA CENA È GRATIS' : 'TE LA PAGA BUDDY', 540, 760, A(t, T.bud - .1, .3), RUBY, 76); }
    if (i === 1 && t > T.con - .1) tag('IL CONTO: 98 €', 540, 430, A(t, T.con - .1, .3), '#2a1018', 84);
    if (i === 2 && t > T.sil - .1 && !pasta) bigWord('−98 €', 540, 300, A(t, T.sil - .1, .3), '#ff3b3b', 150);
    if (i === 2 && pasta) { tag('FEBBRAIO:', 540, 380, A(t, T.pas - .1, .3), '#2a1018', 70); tag('PASTA IN BIANCO', 540, 500, A(t, T.pas + .1, .3), '#ff3b3b', 84); }
    if (i === 3) stepsPanel(t, A(t, L[3].t0 - .05, .35), [[T.apr, 'Conto Buddy', 'con un codice amico'], [T.acq, 'Acquisto ≥ 10 €', 'con la carta Buddy'], [L[3].t1 - .3, '+50 € di bonus', 'la cena è servita']], 330);
    if (i === 4 && t > T.b50 - .1) bigWord('+50 €', 540, 470, A(t, T.b50 - .1, .3), '#4ade80', 190);
    if (i === 5) { if (t > T.pag - .1 && t < T.dol - .2) tag('CENA PAGATA', 540, 430, A(t, T.pag - .1, .3), GREEN, 88);
      if (t > T.dol - .2) { heart2d(300, 440, 60, RUBY, A(t, T.dol - .2, .3)); heart2d(780, 440, 60, PINK, A(t, T.dol, .3)); tag('+50 €', 300, 580, A(t, T.dol - .1, .3), GREEN, 64); if (t > T.alt - .15) tag('+50 €', 780, 580, A(t, T.alt - .15, .3), GREEN, 64);
        if (t > T.alt + .3) bigWord('+100 €', 540, 760, A(t, T.alt + .3, .3), '#4ade80', 150); } }
    if (i === 6) { if (t > T.muo - .1) tag('MUOVITI', 540, 300, A(t, T.muo - .1, .3), RUBY, 80); calendar(t, A(t, T.muo + .1, .35), T.ven - .1); }
    if (i === 7) codeEnd(t, L[7], codeCard);
    captions(X, t, CH, { y: 1480, stroke: '#000000', hi: PINK, px: 92 });
  }
  const EV = []; const at = (t, type, v) => EV.push(v ? { t, type, v } : { t, type });
  at(.05, 'whoosh'); at(T.sv - .1, 'heart'); at(T.bud - .1, 'ding'); at(L[1].t0, 'whoosh'); at(T.ros - .1, 'pop'); at(T.ris - .1, 'whoosh'); at(T.con - .05, 'hit');
  at(L[2].t0, 'click'); at(T.sil - .1, 'cash'); at(T.pas - .15, 'pop'); at(L[3].t0 - .05, 'whoosh'); at(T.apr - .2, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .07, 'tick'); at(T.acq - .2, 'ding'); at(T.die - .1, 'ding'); at(L[3].t1 - .3, 'cash');
  at(L[4].t0, 'whoosh'); at(T.b50 - .1, 'notif'); at(T.b50, 'cash'); at(T.pag - .05, 'hit', .6); at(T.dol - .2, 'heart'); at(T.alt - .15, 'notif'); at(T.alt + .3, 'cash');
  at(L[6].t0, 'whoosh'); at(T.muo - .1, 'hit', .7); at(T.ven - .1, 'tick'); at(T.ven + .1, 'tick'); at(L[7].t0, 'whoosh'); at(wt(L[7], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
