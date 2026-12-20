// Benzina, night version: neon gas station, LUCA vs SARA at two pumps, a neon scoreboard for the result.
import { clamp, lerp, back, X, SC, CODE, car } from './kit.js';
import { ease } from './flat.js';
import { dmEnd } from './fx.js';
import { h, cam, pop, emoji, coinFall, check, capGroups3 } from './lt.js';
import { T, bankCard, nameTag } from './fermo.js';
import { beats, KEY } from './beats.js';
export const NEON = '#39ff88', CY = '#3de0ff', PINK = '#ff4fa3', RED = '#ff3b3b', YEL = '#ffd23f', INK = '#14121c';
export const rr = (x, y, w, hh, r, c) => { X.fillStyle = c; X.beginPath(); X.roundRect(x, y, w, hh, r); X.fill(); };
export function glow(col, b, fn) { X.save(); X.shadowColor = col; X.shadowBlur = b; fn(); X.restore(); }
export const NT = (s, x, y, px, col, f = 'Anton', al = 'center') => glow(col, 28, () => T(s, x, y, px, col, f, f === 'Inter' ? 700 : 400, al));
export function sky(t) { const g = X.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#070a22'); g.addColorStop(.55, '#22104a'); g.addColorStop(1, '#0c0a14'); X.fillStyle = g; X.fillRect(-300, -300, 1700, 2600);
  for (let k = 0; k < 60; k++) { X.globalAlpha = .3 + .5 * Math.abs(Math.sin(t * 1.5 + k)); X.fillStyle = '#fff'; X.fillRect(h(k) * 1080, h(k + 9) * 520, 3, 3); } X.globalAlpha = 1; }
export function station(t, dimL = 0, dimR = 0, sign = true) { sky(t);
  X.fillStyle = '#17151f'; X.fillRect(-300, 1240, 1700, 900); X.fillStyle = 'rgba(255,255,255,.12)'; for (let x = -40; x < 1100; x += 180) X.fillRect(x + (t * 0) % 180, 1420, 100, 10);
  if (sign) { rr(40, 330, 1000, 110, 18, '#1d1a2c'); glow(CY, 40, () => { X.strokeStyle = CY; X.lineWidth = 8; X.beginPath(); X.roundRect(40, 330, 1000, 110, 18); X.stroke(); });
  NT('DISTRIBUTORE · 24H', 540, 388, 62, CY); } for (const x of [120, 960]) rr(x - 18, 440, 36, 800, 6, '#2a2638');
  const lg = X.createLinearGradient(0, 440, 0, 1300); lg.addColorStop(0, 'rgba(160,220,255,.22)'); lg.addColorStop(1, 'rgba(160,220,255,0)'); X.fillStyle = lg; X.fillRect(60, 440, 960, 860);
  if (dimL) { X.fillStyle = `rgba(5,5,15,${.6 * dimL})`; X.fillRect(-300, 440, 840, 1500); } if (dimR) { X.fillStyle = `rgba(5,5,15,${.6 * dimR})`; X.fillRect(540, 440, 840, 1500); } }
export function pump(x, y, s, val, col = NEON, label = 'BENZINA') { X.save(); X.translate(x, y); X.scale(s, s);
  rr(-120, -230, 240, 470, 30, '#e9e6f2'); rr(-120, -230, 240, 70, [30, 30, 0, 0], col === RED ? '#c23434' : '#21a35b'); T(label, 0, -194, 34, '#fff', 'Anton');
  rr(-104, -140, 208, 120, 14, '#0a0d10'); X.font = "700 58px 'JB Mono'"; const fw = X.measureText(val).width; NT(val, 0, -80, Math.min(58, 58 * 180 / fw), col, 'JB Mono');
  rr(-80, 10, 160, 120, 14, '#cfcbdb'); emoji('⛽', 0, 70, 70); X.strokeStyle = '#2a2638'; X.lineWidth = 12; X.lineCap = 'round'; X.beginPath(); X.moveTo(120, 40); X.bezierCurveTo(190, 80, 180, 220, 130, 260); X.stroke(); X.restore(); }
let PRICE = 20, GAIN = '30';
export const eur = v => v.toFixed(2).replace('.', ',') + ' €';
function phone(x, y, t, tc, a) { pop(a, x, y, () => { glow(NEON, 50, () => rr(-230, -420, 460, 840, 60, '#0f0f14')); rr(-208, -398, 416, 796, 44, '#f6f7f9'); rr(-208, -398, 416, 150, [44, 44, 0, 0], '#21a35b');
  T('🏦 La banca ???', 0, -310, 52, '#fff', 'Inter', 700); T('Apri il conto', -170, -190, 44, INK, 'Inter', 700, 'left'); T('dall\'app, in pochi minuti', -170, -146, 24, '#8b8b8b', 'Inter', 700, 'left');
  T('CODICE AMICO', -170, -60, 24, '#8b8b8b', 'Inter', 700, 'left'); const n = clamp(Math.floor((t - tc) / .07), 0, CODE.length); X.strokeStyle = n ? '#21a35b' : '#ccc'; X.lineWidth = 5; X.beginPath(); X.roundRect(-176, -30, 352, 84, 16); X.stroke();
  T(CODE.slice(0, n) + (Math.floor(t * 3) % 2 && n < CODE.length ? '|' : ''), -156, 13, 32, INK, 'JB Mono', 700, 'left');
  if (n >= CODE.length) check(150, 13, .6, clamp((t - tc - CODE.length * .07) / .25)); rr(-176, 120, 352, 90, 45, n >= CODE.length ? '#21a35b' : '#bbb'); T('Continua', 0, 166, 36, '#fff', 'Inter', 700); }); }
function board(t, S, L) { rr(60, 470, 960, 760, 40, 'rgba(10,10,24,.85)'); glow(PINK, 40, () => { X.strokeStyle = PINK; X.lineWidth = 6; X.beginPath(); X.roundRect(60, 470, 960, 760, 40); X.stroke(); });
  NT('LUCA', 610, 560, 70, CY); NT('SARA', 880, 560, 70, PINK); X.fillStyle = 'rgba(255,255,255,.15)'; X.fillRect(100, 610, 880, 4);
  const row = (y, lab, a, b, ca, cb, tt) => { const u = clamp((t - tt) / .25); if (u <= 0) return; X.globalAlpha = u; T(lab, 110, y, 56, '#fff', 'Anton', 400, 'left'); NT(a, 610, y, 70, ca); NT(b, 880, y, 70, cb); X.globalAlpha = 1; };
  row(700, 'BENZINA', '-' + PRICE, '-' + PRICE, RED, RED, L.t0 + .2); row(840, 'ARRIVANO', '0', '+50', 'rgba(255,255,255,.5)', NEON, S.arr - .1);
  if (t > S.pag - .1) { X.fillStyle = '#fff'; X.fillRect(100, 920, 880 * ease(clamp((t - S.pag + .1) / .3)), 6); }
  const tu = clamp((t - S.tre4 + .2) / .3); if (tu > 0) { X.globalAlpha = tu; T('TOTALE', 110, 1040, 64, '#fff', 'Anton', 400, 'left'); X.globalAlpha = 1;
    pop(tu, 610, 1040, () => NT('-' + PRICE + ' €', 0, 0, 84, RED)); pop(tu, 880, 1040, () => NT('+' + GAIN + ' €', 0, 0, 96, NEON), -.05);
    if (t > S.tas - .2) pop(clamp((t - S.tas + .2) / .3), 880, 1150, () => { rr(-110, -32, 220, 64, 32, NEON); T('IN TASCA', 0, 3, 38, INK); }, .06); } }
export function neonCap(t, G, KEY) { const g = G.find(g => t >= g.t0 && t < g.t1); if (!g) return; const px = 60; X.font = `700 ${px}px 'Inter'`;
  const ws = g.ws.map(w => ({ s: w.w.replace(/[.,:;]+$/, ''), on: t >= w.t0 - .03, key: KEY.test(w.w.replace(/[^\wàèéìòù]/gi, '')) })), sp = px * .3, wd = ws.map(w => X.measureText(w.s).width), tot = wd.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
  rr(540 - tot / 2 - 34, 1600 - 58, tot + 68, 116, 58, 'rgba(8,8,20,.78)'); let x = 540 - tot / 2;
  ws.forEach((w, k) => { const col = !w.on ? 'rgba(255,255,255,.35)' : w.key ? YEL : '#fff'; if (w.on && w.key) NT(w.s, x, 1602, px, col, 'Inter', 'left'); else T(w.s, x, 1602, px, col, 'Inter', 700, 'left'); x += wd[k] + sp; }); }
export function run(C) { fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups3(TL), S = beats(L, C), PR = +(C.price || 20); PRICE = PR; GAIN = C.gain;
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .1) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; const sh = Math.max(0, 1 - Math.abs(t - S.fermo) * 4) * 16 + Math.max(0, 1 - Math.abs(t - S.and) * 5) * 8;
    cam(1 + .03 * Math.exp(-Math.max(0, t - L[i].t0) * 5), (h(Math.floor(t * 30)) - .5) * sh, (h(Math.floor(t * 30) + 7) - .5) * sh + (i >= 1 && i <= 5 ? 70 : 0));
    if (i === 0) { station(t); const v = Math.min(PR, ease(clamp(t / 1.2)) * PR); X.save(); X.translate(540, 900); X.scale(1.5, 1.5); X.translate(-540, -900); pump(540, 900, 1.25, eur(v)); X.restore();
      if (t > S.fermo - .05) { X.fillStyle = `rgba(255,40,40,${.35 * Math.max(0, 1 - (t - S.fermo) * 3)})`; X.fillRect(-300, -300, 1700, 2600); }
      pop(clamp((t - S.fermo + .05) / .2), 540, 330, () => { glow(RED, 60, () => rr(-390, -125, 780, 250, 20, RED)); T('FERMO!', 0, 8, 200, '#fff'); }, -.05, 2.2);
      pop(clamp((t - S.cosi + .2) / .25), 540, 520, () => { rr(-330, -46, 660, 92, 10, YEL); T('NON FARE BENZINA COSÌ', 0, 4, 54, INK); }, .04);
      pop(clamp((t - S.perdi + .1) / .25), 540, 1380, () => { glow(RED, 40, () => rr(-300, -60, 600, 120, 60, RED)); T('PERDI SOLDI 💸', 0, 5, 68, '#fff'); }, -.04); }
    else if (i === 1) { const lost = clamp((t - S.ma) / .3), won = clamp((t - S.bon + .1) / .3); station(t, lost, 0);
      const fill = k => Math.min(PR, ease(clamp((t - S.venti + .2 + k * .1) / 1.1)) * PR);
      pump(300, 800, .95, eur(fill(0)), NEON); pump(780, 800, .95, eur(fill(1)), NEON);
      const drive = k => lerp(-700, 0, ease(clamp((t - L[1].t0 - k * .25) / .7)));
      car(300 + drive(0), 1250, '#4cc3ff', 1); car(780 - drive(1), 1250, '#ff6b9a', -1);
      nameTag(C.who1.toUpperCase(), 300, 1340, clamp((t - S.n1 + .1) / .25), '#7fdcff'); nameTag(C.who2.toUpperCase(), 780, 1340, clamp((t - S.n2 + .1) / .25), '#ffb3c1');
      if (won > 0) { glow(NEON, 60, () => { X.strokeStyle = NEON; X.lineWidth = 8; X.globalAlpha = won; X.beginPath(); X.roundRect(590, 520, 380, 900, 40); X.stroke(); }); X.globalAlpha = 1;
        pop(clamp((t - S.c50 + .1) / .3), 780, 570, () => { rr(-210, -80, 420, 160, 80, NEON); T('+' + C.gain + ' €', 0, 6, 120, INK); }, .06); coinFall(t, S.c50, 12); }
      if (lost > 0) emoji('😐', 300, 570, 110, clamp((t - S.c50) / .3)); }
    else if (i === 2) { station(t, 0, 1); nameTag(C.who1.toUpperCase(), 200, 560, clamp((t - L[2].t0 + .1) / .25), '#7fdcff');
      const ap = ease(clamp((t - S.carta1 + .3) / .4)), paid = t > S.carta1 + .3; pump(540, 900, 1.35, paid ? '-' + eur(PR) : eur(PR), paid ? RED : NEON);
      bankCard(lerp(1000, 700, ap), lerp(1300, 1000, ap), 1.0, -.25, false);
      if (t > S.and - .1) { for (let k = 0; k < 9; k++) { const u = t - S.and - h(k) * .4; if (u > 0) emoji('💸', 540 + (h(k + 2) - .5) * 300 - u * 300 * (h(k + 4) + .3), 900 - u * (500 + h(k) * 400), 80, 1, Math.sin(u * 6 + k) * .4); }
        pop(clamp((t - S.and + .1) / .25), 540, 1300, () => { glow(RED, 40, () => rr(-250, -80, 500, 160, 20, RED)); T('ANDATI', 0, 6, 120, '#fff'); }, -.06, 2); }
      if (t > S.ciao - .1) emoji('👋', 860, 520, 130, clamp((t - S.ciao + .1) / .25), Math.sin(t * 14) * .35); }
    else if (i === 3) { station(t, 1, 0); nameTag(C.who2.toUpperCase(), 200, 560, clamp((t - L[3].t0 + .1) / .25), '#ffb3c1');
      if (t < S.paga2 - .15) phone(540, lerp(1600, 960, ease(clamp((t - S.apre + .3) / .45))), t, S.cod - .1, 1);
      else { const ap = ease(clamp((t - S.paga2 + .15) / .4)), ok = t > S.carta2; pump(540, 900, 1.35, ok ? 'PAGATO' : eur(PR), NEON); bankCard(lerp(1000, 700, ap), lerp(1300, 1000, ap), 1.0, -.25, true);
        if (ok) { check(800, 600, 1.4, clamp((t - S.carta2) / .25)); pop(clamp((t - S.carta2 - .1) / .3), 540, 1350, () => NT('NUOVA CARTA', 0, 0, 90, NEON)); } } }
    else if (i === 4) { station(t, .8, .8, false); pop(clamp((t - S.ris + .15) / .3), 540, 360, () => NT('RISULTATO?', 0, 0, 120, YEL), -.03); pop(clamp((t - L[4].t0) / .3), 540, 850, () => { X.scale(1.12, 1.12); X.translate(-540, -850); board(t, S, L[4]); }, 0, .7);
      if (t > S.tas - .2) coinFall(t, S.tas - .1, 16); }
    else if (i === 5) { station(t, .85, .85, t < S.ind - .15);
      if (t < S.ind - .15) { pop(clamp((t - L[5].t0 + .1) / .3), 540, 560, () => { rr(-420, -130, 840, 260, 30, '#1b1830'); glow(PINK, 40, () => { X.strokeStyle = PINK; X.lineWidth = 6; X.beginPath(); X.roundRect(-420, -130, 840, 260, 30); X.stroke(); });
          T('IL CODICE DI ' + C.who2.toUpperCase(), 0, -60, 48, '#fff'); NT(CODE.slice(0, 5) + ' • • • • • • • • •', 0, 40, 54, PINK, 'JB Mono'); });
        [[300, S.amico], [780, S.alt]].forEach(([x, t0], k) => { const a = clamp((t - t0) / .3); if (a <= 0) return; X.strokeStyle = 'rgba(255,255,255,.5)'; X.setLineDash([12, 12]); X.lineWidth = 4; X.beginPath(); X.moveTo(540, 690); X.lineTo(lerp(540, x, a), lerp(690, 880, a)); X.stroke(); X.setLineDash([]);
          pop(a, x, 900, () => { glow([CY, YEL][k], 40, () => { X.fillStyle = [CY, YEL][k]; X.beginPath(); X.arc(0, 0, 90, 0, 7); X.fill(); }); emoji(['🙋‍♂️', '🙋‍♀️'][k], 0, 4, 110); });
          pop(clamp((t - t0 - .25) / .25), x, 1060, () => { rr(-120, -46, 240, 92, 46, NEON); T('+50 €', 0, 4, 64, INK); }); });
        const m = clamp((t - S.amico) / .4) * .5 + clamp((t - S.alt) / .4) * .5; rr(140, 1190, 800, 50, 25, '#2a2638'); glow(NEON, 30, () => rr(140, 1190, 800 * m, 50, 25, NEON));
        if (t > S.cen - .2) pop(clamp((t - S.cen + .2) / .3), 540, 1320, () => NT('FINO A 100 €', 0, 0, 96, YEL), -.03); }
      else { const a = clamp((t - S.ind + .15) / .3); pop(a, 540, 520, () => { NT('CHI OFFRE IL', 0, -60, 84, '#fff'); NT('PROSSIMO PIENO?', 0, 50, 96, YEL); });
        car(330, 1150, '#4cc3ff', 1); car(760, 1150, '#ff6b9a', -1); emoji('😳', 330, 920, 120, clamp((t - S.ind) / .3)); emoji('😎', 760, 920, 130, clamp((t - S.pieno + .1) / .3));
        pop(clamp((t - S.pieno) / .3), 760, 1300, () => { rr(-200, -50, 400, 100, 50, NEON); T('OFFRE ' + C.who2.toUpperCase(), 0, 4, 60, INK); }, .05); } }
    else if (i === 6) { sky(t); pop(clamp((t - L[6].t0 + .1) / .3), 540, 380, () => NT('COME FUNZIONA', 0, 0, 120, CY));
      pop(clamp((t - L[6].t0) / .3), 540, 830, () => { rr(-470, -260, 940, 520, 40, 'rgba(255,255,255,.07)'); glow(CY, 30, () => { X.strokeStyle = CY; X.lineWidth = 5; X.beginPath(); X.roundRect(-470, -260, 940, 520, 40); X.stroke(); });
        [['Apri il conto con un codice amico', 'dall\'app, in pochi minuti', L[6].t0 + .1], ['Acquisto da almeno 10 € con la carta', 'in negozio, online o con lo smartphone', S.dieci], ['Entro 30 giorni → +50 €', '+50 € per ogni amico, fino a 100 €', S.tre]].forEach(([s, sub, tt], k) => {
          const y = -170 + k * 165; if (t > tt) check(-390, y + 12, .8, clamp((t - tt) / .25)); else { X.fillStyle = 'rgba(255,255,255,.15)'; X.beginPath(); X.arc(-390, y + 12, 34, 0, 7); X.fill(); }
          T(s, -330, y, 40, '#fff', 'Inter', 700, 'left'); T(sub, -330, y + 48, 26, 'rgba(255,255,255,.55)', 'Inter', 700, 'left'); }); });
      if (t > S.ven - .2) pop(clamp((t - S.ven + .2) / .25), 820, 520, () => { glow(RED, 40, () => rr(-170, -50, 340, 100, 14, RED)); T('SCADE 20/01', 0, 4, 58, '#fff'); }, .1, 2);
      T('Bonifici e ricariche non contano come acquisto. Regolamento completo nell\'app.', 540, 1150, 24, 'rgba(255,255,255,.5)', 'Inter', 700); }
    else { sky(t); dmEnd(t, L[7].t0 - .1); }
    X.setTransform(SC, 0, 0, SC, 0, 0); if (i < 7) neonCap(t, G, KEY);
  }
  const EV = [], at = (t, type, v) => EV.push({ t, type, ...(v ? { v } : {}) });
  at(0, 'whoosh'); for (let k = 0; k < 8; k++) at(.1 + k * .14, 'tick', .6); at(S.fermo, 'boom'); at(S.fermo + .02, 'zap'); at(S.cosi - .2, 'pop'); at(S.perdi - .05, 'fail');
  at(L[1].t0, 'engine'); at(L[1].t0 + .3, 'engine', .7); at(S.n1 - .1, 'pop'); at(S.n2 - .1, 'pop'); at(S.ma, 'fail'); at(S.bon - .1, 'shine'); at(S.c50 - .1, 'cash'); at(S.c50, 'coins');
  at(L[2].t0, 'whoosh'); at(L[2].t0 + .1, 'pop'); at(S.carta1 + .3, 'ok'); at(S.and - .1, 'slash'); at(S.and, 'fail'); at(S.ciao - .1, 'boing');
  at(L[3].t0, 'whoosh'); at(L[3].t0 + .1, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(S.cod - .1 + k * .07, 'click'); at(S.paga2 - .15, 'swoosh'); at(S.carta2, 'ok'); at(S.carta2 + .05, 'ding');
  at(L[4].t0, 'riser'); at(S.ris - .15, 'boom'); at(L[4].t0 + .2, 'pop'); at(S.arr - .1, 'pop'); at(S.pag - .1, 'swoosh'); at(S.tre4 - .2, 'stamp'); at(S.tas - .2, 'cash'); at(S.tas - .1, 'coins');
  at(L[5].t0, 'whoosh'); at(L[5].t0 + .1, 'pop'); [S.amico, S.alt].forEach(x => { at(x, 'pop'); at(x + .25, 'coin'); }); at(S.cen - .2, 'shine'); at(S.ind - .15, 'whoosh'); at(S.pieno, 'ding');
  at(L[6].t0, 'whoosh'); at(L[6].t0 + .1, 'ok'); at(S.dieci, 'ok'); at(S.tre, 'ok'); at(S.ven - .2, 'stamp'); at(L[7].t0, 'ok');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'Inter'", "40px 'Anton'", "700 40px 'JB Mono'", "italic 400 40px 'Playfair'", "40px 'Noto Color Emoji'"].map(f => document.fonts.load(f, 'a€⛽'))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
}); }
