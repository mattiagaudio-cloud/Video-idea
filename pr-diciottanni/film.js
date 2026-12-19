// "Qual è il modo migliore per risparmiare a diciotto anni?" — motion graphics, no characters: a giant 18 slams in with a wobbling
// piggy bank; tip 1: money arrives, a pie chart pops out 20 % straight into savings; tip 2 "the trick almost nobody uses": Buddy,
// friend code typed on the phone, 30-day calendar, card tap on the POS (10 €), +50 € counter; the 50 € coin drops into the piggy
// bank; friend network +50 € each up to 100 €; tip 3: spending screen with the wasteful rows struck out → "Scrivimi".
import { clamp, lerp, back, X, SC, A, wt, CODE } from './kit.js';
import { capGroups, bigCaps } from './caps.js';
import { ease, rr, INK, phone, codeScreen, buddyHeader, pos, cardShape, coinRain2, coinShape } from './flat.js';
import { rays, sparkles, flash, coinBurst, speedLines, dmEnd } from './fx.js';
import { h, cam, bg, slam, chip, badge, counter, calendarCard, wipe, piggy, pie, network, meter } from './mg.js';
const ROWS = [['Delivery', 86, 1], ['Abbonamenti', 54, 1], ['Spesa', 40, 0], ['Trasporti', 30, 0], ['Shopping online', 72, 1]];
function spendScreen(w, hh, t, t0, tX) { buddyHeader(w, 'Movimenti'); X.textBaseline = 'middle';
  ROWS.forEach(([s, v, bad], k) => { const y = 200 + k * 92, a = clamp((t - t0 - k * .12) / .25); if (a <= 0) return; X.globalAlpha = a;
    X.fillStyle = '#14101f'; X.font = "26px 'Lilita One'"; X.textAlign = 'left'; X.fillText(s, 26, y); X.textAlign = 'right'; X.fillStyle = bad ? '#e0232c' : '#14101f'; X.fillText('-' + v + ' €', w - 26, y);
    rr(26, y + 22, (w - 52) * (v / 90) * a, 16, 8, bad ? '#ff6b6b' : '#8aa0ff', 0);
    if (bad && t > tX + k * .1) { const u = clamp((t - tX - k * .1) / .15); X.strokeStyle = '#e0232c'; X.lineWidth = 6; X.beginPath(); X.moveTo(20, y); X.lineTo(20 + (w - 40) * u, y); X.stroke(); } X.globalAlpha = 1; }); }
function cash(x, y, s, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-150, -70, 300, 140, 12, '#7fd18b', 6); rr(-130, -52, 260, 104, 8, '#a8e6b0', 3); X.fillStyle = '#1f6a2e'; X.beginPath(); X.arc(0, 0, 38, 0, 7); X.fill();
  X.fillStyle = '#a8e6b0'; X.font = "46px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('€', 0, 3); X.restore(); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL);
  const KEY = /^(migliore|risparmiare|diciotto|anni|venti|cento|subito|trucco|nessuno|Buddy|codice|amico|trenta|acquisto|dieci|carta|cinquanta|bonus|salvadanaio|spesa|sprecarli|tutorial|scrivimi)$/i;
  const T = { mod: wt(L[0], /modo/), ris: wt(L[0], /risparmiare/), dic: wt(L[0], /diciotto/), pri: wt(L[1], /Primo/), sol: wt(L[1], /soldi/), met: wt(L[1], /metti/), sub: wt(L[1], /subito/), ven: wt(L[1], /venti/),
    sec: wt(L[2], /Secondo/), tru: wt(L[2], /trucco/), nes: wt(L[2], /nessuno/), apr: wt(L[2], /apri/), bud: wt(L[2], /Buddy/), cod: wt(L[2], /codice/),
    tre: wt(L[3], /trenta/), acq: wt(L[3], /acquisto/), die: wt(L[3], /dieci/), car: wt(L[3], /carta/), arr: wt(L[3], /arrivano/), b50: wt(L[3], /cinquanta/),
    ecc: wt(L[4], /Ecco/), c4: wt(L[4], /cinquanta/), sal: wt(L[4], /salvadanaio/), ami: wt(L[5], /amico/), cd5: wt(L[5], /codice/), alt: wt(L[5], /altri/), cen: wt(L[5], /cento/),
    ter: wt(L[6], /Terzo/), con: wt(L[6], /controlla/), app: wt(L[6], /app/), qua: wt(L[6], /Quando/), spr: wt(L[6], /sprecarli/) };
  const FT = k => k === 0 ? T.cd5 - .1 : T.alt - .05;
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .12) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, 1080, 1920);
    const lt = t - L[i].t0, pulse = 1 + .025 * Math.exp(-lt * 6);
    if (i === 0) { cam(lerp(1.3, 1, ease(clamp(t / .5))) * pulse, 0, 0, Math.sin(t * 2) * .012); bg(t, '#073b4c', '#02141c', '80,220,255');
      const a = clamp((t - .05) / .3); rays(540, 640, a * .5, t, '80,220,255'); slam('18', 540, 600, 460, a, '#2fe37f'); slam('ANNI', 820, 800, 110, clamp((t - .25) / .25), '#fff', '#14101f', .1);
      piggy(540, lerp(-400, 1180, back(clamp((t - T.ris + .3) / .4), 1.5)), .9, t); coinBurst(t, T.ris, 540, 1100, 14);
      slam('COME RISPARMIARE?', 540, 1460, 92, clamp((t - T.ris + .1) / .25), '#f4c518', '#14101f', -.03);
      ['?', '?', '?'].forEach((q, k) => slam(q, [150, 930, 880][k], [380, 330, 1200][k] + Math.sin(t * 5 + k) * 14, 130, clamp((t - T.dic - k * .1) / .2), '#ff3b6b', '#14101f', (k - 1) * .3));
      if (t < .18) flash(1 - t / .18, '200,255,255'); }
    else if (i === 1) { cam(pulse); bg(t, '#0b3d2e', '#04140f', '47,227,127'); badge(1, 180, 330, clamp((t - T.pri + .1) / .25)); slam('PRIMO', 480, 330, 120, clamp((t - T.pri) / .25), '#fff', '#14101f', -.04);
      const pp = t > T.met - .1; [0, 1, 2].forEach(k => { const u = ease(clamp((t - T.pri - .15 - k * .12) / .35)); if (u > 0 && !pp) cash(lerp(-300, 540, u) + k * 20, 900 - k * 40, 1.4, -.1 + k * .08); });
      if (pp) { pie(470, 960, 280, .2, ease(clamp((t - T.ven + .1) / .3)), clamp((t - T.met + .1) / .3)); piggy(860, 1300, .5, t, t > T.ven + .3 ? 20 : 0);
        if (t > T.ven) { const u = ease(clamp((t - T.ven - .1) / .4)); X.save(); X.translate(lerp(640, 840, u), lerp(800, 1180, u)); X.scale(1 - u * .6, 1 - u * .6); coinShape(0, 0, 50, t * 6); X.restore(); }
        chip('20% SUBITO DA PARTE', 540, 1440, A(t, T.ven - .05, .25), '#2fe37f', '#14101f', 62); } }
    else if (i === 2) { cam(pulse); bg(t, '#2a0b5e', '#0b0420', '200,120,255'); const ph = t > T.apr - .25;
      badge(2, 180, 330, clamp((t - T.sec + .1) / .25)); slam('IL TRUCCO', 560, 330, 120, clamp((t - T.tru) / .25), '#f4c518', '#14101f', -.04);
      if (!ph) { X.save(); X.translate(540, 920); const k = back(clamp((t - T.nes + .1) / .3), 2); X.scale(k, k); rr(-300, -200, 600, 400, 40, '#14101f', 8); X.fillStyle = '#f4c518'; X.font = "84px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('QUASI NESSUNO', 0, -50); X.fillText('LO USA', 0, 60); X.restore(); if (t > T.nes) sparkles(t, T.nes, 540, 920, 340, 240, 10, 1, 4); }
      else { const pa = ease(clamp((t - T.apr + .25) / .35)); phone(540, lerp(2300, 980, pa), 1.2, (w, hh) => codeScreen(w, hh, t, T.cod, CODE), -.04); if (t > T.bud) sparkles(t, T.bud, 540, 980, 320, 420, 12, 1, 5); } }
    else if (i === 3) { const ok = t > T.car, got = t > T.b50 - .05; cam(pulse * (ok ? 1 + .04 * Math.exp(-(t - T.car) * 5) : 1) * (got ? 1 + .05 * Math.exp(-(t - T.b50) * 4) : 1)); bg(t, got ? '#0b4a2a' : '#4a1d0a', got ? '#03170c' : '#140703', got ? '47,227,127' : '255,140,60');
      if (!got) { if (t < T.acq - .1) calendarCard(540, 900, 1.2, (t - T.tre + .15) / .3, 'ENTRO', '30', 'GIORNI');
        else { const pa = ease(clamp((t - T.acq + .1) / .35)); pos(lerp(1300, 640, pa), 960, 1.05, ok ? 'ok' : 'wait', '10,00 €', 'ACQUISTO'); const ca = ease(clamp((t - T.car + .45) / .4)); X.save(); X.translate(lerp(-200, 470, ca), lerp(1400, 1000, ca)); X.rotate(lerp(-.6, -.25, ca)); cardShape('buddy', 1.6); X.restore();
          if (ok) { coinBurst(t, T.car, 640, 820, 16); speedLines(640, 900, .5 * clamp(1 - (t - T.car) / .6), t); } if (t > T.die - .1) chip('ALMENO 10 €', 540, 470, A(t, T.die - .1, .25), '#f4c518', '#14101f', 64); } }
      else { rays(540, 800, clamp((t - T.b50) / .3) * .8, t, '120,255,160'); coinRain2(t, T.b50, 30); flash(.5 * clamp(1 - (t - T.b50) / .25)); counter(t, T.b50 - .05, .5, 0, 50, 540, 800, 300); chip('BONUS', 540, 1080, A(t, T.b50 + .1, .25), '#f4c518', '#14101f', 70); } }
    else if (i === 4) { cam(pulse); bg(t, '#0b4a2a', '#03170c', '47,227,127'); const drop = clamp((t - T.c4 + .3) / .45), inn = t > T.c4 + .15;
      piggy(540, 1050, 1.25, t, inn ? lerp(0, 50, ease(clamp((t - T.c4 - .15) / .4))) : 0);
      if (!inn) { X.save(); X.translate(470, lerp(200, 800, ease(drop))); X.rotate(t * 8); X.scale(Math.abs(Math.cos(t * 8)) * .7 + .3, 1); coinShape(0, 0, 80, 0); X.restore(); }
      if (inn) { sparkles(t, T.c4 + .15, 540, 900, 380, 300, 14, 1, 8); rays(540, 1000, clamp((t - T.c4 - .15) / .3) * .5, t, '255,160,200'); }
      if (t > T.sal - .15) chip('IL TUO SALVADANAIO', 540, 520, A(t, T.sal - .15, .25), '#ff8fb1', '#14101f', 64); }
    else if (i === 5) { cam(pulse * .98); bg(t, '#1a1a4a', '#07071c', '120,160,255'); network(t, FT, 2, T.cen);
      const v = (t > FT(0) ? 50 : 0) + (t > FT(1) ? 50 : 0); meter(t, T.cen, v, 100, 1520, clamp((t - FT(0)) / .3)); if (t > T.cen - .1) sparkles(t, T.cen - .1, 540, 1520, 420, 60, 12, 1, 2); }
    else if (i === 6) { cam(pulse); bg(t, '#4a0d2a', '#14030c', '255,80,160'); badge(3, 180, 330, clamp((t - T.ter + .1) / .25)); slam('TERZO', 480, 330, 120, clamp((t - T.ter) / .25), '#fff', '#14101f', -.04);
      const pa = ease(clamp((t - T.con + .2) / .35)); phone(540, lerp(2300, 1000, pa), 1.15, (w, hh) => spendScreen(w, hh, t, T.con + .1, T.spr - .2), .03);
      if (t > T.qua - .1) chip('DOVE FINISCONO I SOLDI?', 540, 520, A(t, T.qua - .1, .25), '#f4c518', '#14101f', 58, -.03); if (t > T.spr) sparkles(t, T.spr, 540, 1000, 320, 400, 10, 1, 6); }
    else { cam(1); bg(t, '#073b4c', '#02141c', '80,220,255'); piggy(540, 1050, 1.25, t, 50); dmEnd(t, L[7].t0 - .1); }
    X.setTransform(SC, 0, 0, SC, 0, 0);
    for (let k = 1; k < L.length; k++) wipe(t, L[k].t0 - .28, ['#2fe37f', '#b48cff', '#ff8c3c', '#ff8fb1', '#8aa0ff', '#ff3b8b', '#2fe37f'][k - 1]);
    if (i < 7) bigCaps(t, G, KEY, 1700, 120);
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(0, 'zap'); at(.05, 'boom'); at(.25, 'pop'); at(T.ris - .3, 'swoosh'); at(T.ris + .05, 'boing'); at(T.ris + .1, 'coin'); [0, 1, 2].forEach(k => at(T.dic + k * .1, 'pop'));
  L.slice(1).forEach(l => at(l.t0 - .28, 'whoosh'));
  at(T.pri - .1, 'stamp'); at(T.pri + .15, 'swoosh'); at(T.pri + .45, 'cash'); at(T.met - .1, 'pop'); at(T.ven, 'snap'); at(T.ven + .3, 'coin'); at(T.ven + .4, 'ding');
  at(T.sec - .1, 'stamp'); at(T.tru, 'riser'); at(T.nes - .1, 'thud'); at(T.apr - .25, 'swoosh'); at(T.bud, 'shine'); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + CODE.length * .055, 'ding');
  at(T.tre - .15, 'pop'); at(T.acq - .1, 'swoosh'); at(T.die - .1, 'pop'); at(T.car, 'ok'); at(T.car + .05, 'cash'); at(T.b50 - .1, 'riser'); at(T.b50, 'boom'); at(T.b50 + .05, 'cash'); at(T.b50 + .3, 'coin');
  at(T.c4 - .3, 'whoosh'); at(T.c4 + .15, 'coins'); at(T.c4 + .2, 'cash'); at(T.sal - .15, 'pop');
  [0, 1].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.cen - .1, 'shine');
  at(T.ter - .1, 'stamp'); at(T.con - .2, 'swoosh'); at(T.qua - .1, 'pop'); [0, 1, 4].forEach(k => at(T.spr - .2 + k * .1, 'slash')); at(L[7].t0, 'ok');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
