// "Il trucco della benzina": one narrator, neon gas station, the bank stays unnamed (curiosity → DM).
import { clamp, lerp, X, SC, CODE } from './kit.js';
import { ease } from './flat.js';
import { dmEnd } from './fx.js';
import { h, cam, pop, emoji, coinFall, check, capGroups3 } from './lt.js';
import { T, bankCard } from './fermo.js';
import { NEON, CY, PINK, RED, YEL, INK, rr, glow, NT, sky, station, pump, eur, neonCap } from './notte.js';
const KEY = /^(benzina|trucco|risparmiare|soldi|banca|cinquanta|codice|acquisto|dieci|carta|arrivano|pagata|quaranta|tasca|finita|amico|cento|scrivimi|promo|breve|affrettati|fare)$/i;
const wt = (l, re, k = 0) => { const m = l.words.filter(w => re.test(w.w)); return (m[k] || m[0] || l.words[0]).t0; };
function chip(s, x, y, a, col, rot = 0) { pop(a, x, y, () => { X.font = "700 56px 'Inter'"; const w = X.measureText(s).width + 90; glow(col, 30, () => rr(-w / 2, -54, w, 108, 54, col)); T(s, 0, 4, 56, INK, 'Inter', 700); }, rot); }
function bank(x, y, a, t) { pop(a, x, y, () => { glow(CY, 50, () => rr(-300, -230, 600, 460, 40, '#151329')); X.strokeStyle = CY; X.lineWidth = 6; X.beginPath(); X.roundRect(-300, -230, 600, 460, 40); X.stroke();
  emoji('🏦', 0, -70, 170); NT('BANCA ???', 0, 130, 84, CY); }); }
function notif(y, a) { if (a <= 0) return; X.save(); X.translate(540, lerp(-200, y, ease(clamp(a)))); glow(NEON, 40, () => rr(-460, -80, 920, 160, 34, '#fff'));
  rr(-430, -46, 92, 92, 22, '#21a35b'); T('€', -384, 2, 56, '#fff', 'Inter', 700); T('Accredito ricevuto', -316, -20, 38, INK, 'Inter', 700, 'left'); T('dalla banca ???', -316, 26, 28, '#8b8b8b', 'Inter', 700, 'left'); T('+50,00 €', 430, 0, 50, '#21a35b', 'Inter', 700, 'right'); X.restore(); }
export function run(C) { fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups3(TL), w = (i, re, k) => wt(L[i], re, k);
  const S = { benz: w(0, /benzina/), truc: w(0, /trucco/), risp: w(0, /risparmiare/), sold: w(0, /soldi/), banca: w(1, /banca/), c50: w(1, /cinquanta/), cod: w(1, /codice/), acq: w(1, /acquisto/), dieci: w(1, /dieci/), carta: w(1, /carta/),
    pag: w(2, /pagata/), q: w(2, /quaranta/), tas: w(2, /tasca/), arr: L[2].t0 + .35,
    fin: w(3, /finita/), amico: w(3, /amico/), alt: w(3, /altri/), cen: w(3, /cento/), scr: w(4, /Scrivimi/), promo: w(5, /promo/), breve: w(5, /breve/), aff: w(5, /affrettati/) };
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .1) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; const sh = Math.max(0, 1 - Math.abs(t - S.c50) * 4) * 14 + Math.max(0, 1 - Math.abs(t - S.tas) * 5) * 8;
    cam(1 + .03 * Math.exp(-Math.max(0, t - L[i].t0) * 5), (h(Math.floor(t * 30)) - .5) * sh, (h(Math.floor(t * 30) + 7) - .5) * sh);
    if (i === 0) { station(t, 0, 0, false); const v = Math.min(10, ease(clamp((t - S.benz) / 1.0)) * 10); pump(540, 930, 1.3, eur(v));
      pop(clamp((t - L[0].t0 + .1) / .25), 540, 560, () => { rr(-380, -50, 760, 100, 12, YEL); T('LA PROSSIMA VOLTA CHE FAI BENZINA', 0, 4, 44, INK); }, -.03);
      pop(clamp((t - S.truc + .1) / .25), 540, 300, () => { glow(PINK, 50, () => rr(-330, -110, 660, 220, 30, PINK)); T('IL TRUCCO 🤫', 0, 6, 130, '#fff'); }, .04, 2);
      if (t > S.sold - .3) { pop(clamp((t - S.risp + .1) / .25), 540, 1380, () => { glow(NEON, 40, () => rr(-340, -62, 680, 124, 62, NEON)); T('RISPARMI UN SACCO 💸', 0, 5, 66, INK); }, -.04); } }
    else if (i === 1) { sky(t); bank(540, 560, clamp((t - S.banca + .15) / .3), t);
      if (t > S.c50 - .1) { X.fillStyle = `rgba(57,255,136,${.3 * Math.max(0, 1 - (t - S.c50) * 3)})`; X.fillRect(-300, -300, 1700, 2600);
        pop(clamp((t - S.c50 + .1) / .25), 820, 360, () => { glow(NEON, 60, () => rr(-200, -90, 400, 180, 90, NEON)); T('+50 €', 0, 8, 130, INK); }, .1, 2.2); coinFall(t, S.c50, 14); }
      chip('CODICE AMICO', 540, 980, clamp((t - S.cod + .1) / .25), YEL, -.03); chip('ACQUISTO MIN. 10 €', 540, 1150, clamp((t - S.acq + .1) / .25), CY, .03); chip('CON LA SUA CARTA', 540, 1320, clamp((t - S.carta + .1) / .25), PINK, -.02); }
    else if (i === 2) { station(t, 0, 0, false); notif(260, clamp((t - L[2].t0 + .3) / .35));
      const row = (y, lab, v, col, tt) => pop(clamp((t - tt) / .25), 540, y, () => { T(lab, -380, 0, 70, '#fff', 'Anton', 400, 'left'); NT(v, 380, 0, 90, col, 'Anton', 'right'); });
      row(560, 'BENZINA', '-10 €', RED, L[2].t0); row(720, 'ARRIVANO', '+50 €', NEON, S.arr);
      if (t > S.pag - .1) { X.fillStyle = '#fff'; X.fillRect(160, 820, 760 * ease(clamp((t - S.pag + .1) / .3)), 6); pop(clamp((t - S.pag + .1) / .25), 300, 460, () => { rr(-170, -40, 340, 80, 12, YEL); T('PAGATA ✓', 0, 4, 50, INK); }, .08); }
      if (t > S.q - .2) { pop(clamp((t - S.q + .2) / .3), 540, 1080, () => { NT('IN TASCA', 0, -130, 64, '#fff'); NT('+40 €', 0, 30, 230, NEON); }, -.03); coinFall(t, S.tas - .1, 18); } }
    else if (i === 3) { sky(t); pop(clamp((t - L[3].t0 + .1) / .3), 540, 480, () => { rr(-420, -130, 840, 260, 30, '#1b1830'); glow(PINK, 40, () => { X.strokeStyle = PINK; X.lineWidth = 6; X.beginPath(); X.roundRect(-420, -130, 840, 260, 30); X.stroke(); });
        T('IL TUO CODICE', 0, -60, 52, '#fff'); NT(CODE.slice(0, 5) + ' • • • • • • • • •', 0, 40, 54, PINK, 'JB Mono'); });
      [[300, S.amico], [780, S.alt]].forEach(([x, t0], k) => { const a = clamp((t - t0) / .3); if (a <= 0) return; X.strokeStyle = 'rgba(255,255,255,.5)'; X.setLineDash([12, 12]); X.lineWidth = 4; X.beginPath(); X.moveTo(540, 610); X.lineTo(lerp(540, x, a), lerp(610, 820, a)); X.stroke(); X.setLineDash([]);
        pop(a, x, 840, () => { glow([CY, YEL][k], 40, () => { X.fillStyle = [CY, YEL][k]; X.beginPath(); X.arc(0, 0, 90, 0, 7); X.fill(); }); emoji(['🙋‍♂️', '🙋‍♀️'][k], 0, 4, 110); });
        pop(clamp((t - t0 - .25) / .25), x, 1000, () => { rr(-120, -46, 240, 92, 46, NEON); T('+50 €', 0, 4, 64, INK); }); });
      const m = clamp((t - S.amico) / .4) * .5 + clamp((t - S.alt) / .4) * .5; rr(140, 1130, 800, 50, 25, '#2a2638'); glow(NEON, 30, () => rr(140, 1130, 800 * m, 50, 25, NEON));
      if (t > S.cen - .2) pop(clamp((t - S.cen + .2) / .3), 540, 1290, () => NT('FINO A 100 €', 0, 0, 100, YEL), -.03); }
    else { sky(t); dmEnd(t, L[4].t0 - .1);
      if (i === 5) { pop(clamp((t - S.promo + .1) / .25), 540, 380, () => { glow(RED, 50, () => rr(-380, -70, 760, 140, 16, RED)); T('SCADE A BREVE ⏳', 0, 6, 90, '#fff'); }, -.05, 2);
        pop(clamp((t - S.aff + .1) / .25), 540, 1330, () => { rr(-210, -46, 420, 92, 10, YEL); T('VALE FINO AL 20/01', 0, 4, 50, INK); }, .04);
        T('Acquisto min. 10 € entro 30 giorni. Bonifici e ricariche non valgono.', 540, 1440, 26, 'rgba(255,255,255,.6)', 'Inter', 700); T('Solo maggiorenni residenti in Italia. Regolamento nell\'app.', 540, 1480, 24, 'rgba(255,255,255,.5)', 'Inter', 700); } }
    X.setTransform(SC, 0, 0, SC, 0, 0); if (i !== 4) neonCap(t, G, KEY);
  }
  const EV = [], at = (t, type, v) => EV.push({ t, type, ...(v ? { v } : {}) });
  at(0, 'whoosh'); at(L[0].t0, 'pop'); for (let k = 0; k < 6; k++) at(S.benz + k * .16, 'tick', .6); at(S.truc - .1, 'boing'); at(S.risp - .1, 'pop'); at(S.sold, 'cash');
  at(L[1].t0, 'whoosh'); at(S.banca - .15, 'pop'); at(S.c50 - .1, 'boom'); at(S.c50, 'coins'); at(S.cod - .1, 'pop'); at(S.acq - .1, 'pop'); at(S.carta - .1, 'pop');
  at(L[2].t0 - .3, 'notif'); at(L[2].t0, 'pop'); at(S.arr, 'pop'); at(S.pag - .1, 'swoosh'); at(S.q - .2, 'boom'); at(S.tas - .1, 'coins');
  at(L[3].t0, 'whoosh'); at(L[3].t0 + .1, 'pop'); [S.amico, S.alt].forEach(x => { at(x, 'pop'); at(x + .25, 'coin'); }); at(S.cen - .2, 'shine');
  at(L[4].t0 - .1, 'whoosh'); at(L[4].t0 + .1, 'ok'); at(S.promo - .1, 'stamp'); at(S.aff - .1, 'pop');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'Inter'", "40px 'Anton'", "700 40px 'JB Mono'", "40px 'Noto Color Emoji'"].map(f => document.fonts.load(f, 'a€⛽🏦'))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
}); }
