// "Il trucco della benzina" — refined motion version. The bank is never named on screen.
import { X, SC, clamp, lerp, eo, back, hash, TAU, P, sp, fade, tx, tw, box, glow, grp, popIn, slideIn, bg, grainFx, vignette, glass, shine, pill, odo, count,
  coin3, coinRain, burst, sparkles, phone, bankCard, pump, toast, ring, check, groups, caption, dmEnd, wipe, eio, hexA } from './motion.js';
const KEY = /^(benzina|trucco|risparmiare|soldi|banca|cinquanta|codice|acquisto|dieci|carta|pagata|quaranta|tasca|finita|amico|cento|fare|Scrivimi|promo|breve|affrettati)$/i;
const wt = (l, re, k = 0) => { const m = l.words.filter(w => re.test(w.w)); return (m[k] || m[0] || l.words[0]).t0; };
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = groups(TL), w = (i, re, k) => wt(L[i], re, k);
  const S = { benz: w(0, /benzina/), truc: w(0, /trucco/), risp: w(0, /risparmiare/), sold: w(0, /soldi/), banca: w(1, /banca/), c50: w(1, /cinquanta/), cod: w(1, /codice/), acq: w(1, /acquisto/), carta: w(1, /carta/),
    pag: w(2, /pagata/), q: w(2, /quaranta/), tas: w(2, /tasca/), fin: w(3, /finita/), amico: w(3, /amico/), alt: w(3, /altri/), cen: w(3, /cento/), promo: w(5, /promo/), aff: w(5, /affrettati/) };
  function city(t) { for (let k = 0; k < 14; k++) { const x = k * 82 - 20, h = 160 + hash(k + 3) * 260; X.fillStyle = '#120f2a'; X.fillRect(x, 1330 - h, 78, h + 600);
    for (let j = 0; j < 12; j++) if (hash(k * 31 + j) > .55) { X.fillStyle = `rgba(255,214,120,${.25 + .5 * hash(k + j + Math.floor(t * .5))})`; X.fillRect(x + 12 + (j % 3) * 22, 1350 - h + Math.floor(j / 3) * 40, 12, 18); } } }
  function station(t) { city(t); const g = X.createLinearGradient(0, 1300, 0, 1920); g.addColorStop(0, '#1a1730'); g.addColorStop(1, '#0a0914'); X.fillStyle = g; X.fillRect(-400, 1300, 1900, 900);
    X.fillStyle = 'rgba(255,255,255,.12)'; for (let x = -60; x < 1200; x += 220) X.fillRect(x, 1560, 120, 10);
    glow(P.sky, 60, () => box(80, 560, 920, 46, 23, '#1c1838')); X.strokeStyle = P.sky; X.lineWidth = 5; X.beginPath(); X.roundRect(80, 560, 920, 46, 23); X.stroke();
    const lg = X.createLinearGradient(0, 600, 0, 1400); lg.addColorStop(0, 'rgba(170,220,255,.28)'); lg.addColorStop(1, 'rgba(170,220,255,0)'); X.fillStyle = lg; X.beginPath(); X.moveTo(140, 606); X.lineTo(940, 606); X.lineTo(1080, 1400); X.lineTo(0, 1400); X.fill(); }
  const scenes = [
    t => { bg(t); X.save(); const z = 1 + .05 * clamp(t / 5); X.translate(540, 1000); X.scale(z, z); X.translate(-540, -1000); station(t);
      const v = count(t, S.benz, 1.1, 0, 10); pump(540, 1060, 1.05, v.toFixed(2).replace('.', ',') + ' €'); if (t > S.risp - .1) coinRain(t, S.risp - .1, 14, 4, 250, 830); X.restore();
      const out = eo(clamp((t - S.truc + .25) / .3));
      grp(540, 300 - out * 200, 1, 0, 1 - out, () => { popIn(t, L[0].t0, 0, 0, () => tx('LA PROSSIMA VOLTA', 0, 0, 74, '#fff', 'Anton'), -.04);
        popIn(t, S.benz - .35, 0, 100, () => glow(P.gold, 40, () => tx('CHE FAI BENZINA ⛽', 0, 0, 92, P.gold, 'Anton')), .04); });
      if (t > S.truc - .25) { popIn(t, S.truc - .2, 540, 230, () => tx('USA QUESTO', 0, 0, 72, '#fff', 'Anton'), -.03);
        popIn(t, S.truc - .05, 540, 370, () => { const s = 1 + .03 * Math.sin(t * 6); X.scale(s, s); X.rotate(-.04); pill('TRUCCO 🤫', 0, 0, 110, P.pink, '#fff', 'Anton'); }, .2, .2); sparkles(t, 540, 370, 340, 110, 6, 2); }
      if (t > S.risp - .2) popIn(t, S.risp - .15, 540, 1440, () => pill('RISPARMI UN SACCO 💸', 0, 0, 66, P.mint, P.ink, 'Anton'), .05); },
    t => { bg(t, ['#0c0b22', '#1b1446'], [[P.sky, .2], [P.mint, .12], [P.pink, .12]]);
      const a = sp(t, S.banca - .25), shake = Math.max(0, 1 - Math.abs(t - S.c50) * 5) * 14;
      grp(540 + (hash(Math.floor(t * 30)) - .5) * shake, 560, lerp(.6, 1, a), 0, a, () => { glass(-380, -190, 760, 380, 50); X.font = "150px 'Noto Color Emoji'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('🏦', -220, 0);
        tx('UNA BANCA', -90, -60, 64, '#fff', 'Anton', 400, 'left'); const chars = 'ABCDEFGHKLMNOPRSTUVZ?#', sc = t < S.c50 ? Array.from({ length: 6 }, (_, k) => chars[Math.floor(hash(k + Math.floor(t * 14)) * chars.length)]).join('') : '? ? ? ?';
        glow(P.sky, 30, () => tx(sc, -90, 40, 70, P.sky, 'JB Mono', 700, 'left')); shine(-380, -190, 760, 380, 50, (t - S.banca) / 1.2); });
      if (t > S.c50 - .15) { const k = sp(t, S.c50 - .1, 9, .35); coin3(850, 380 - (1 - clamp(k)) * 300, 70, (t - S.c50) * 7, clamp(k * 2));
        grp(540, 900, lerp(.3, 1, k), -.03, k, () => { X.save(); X.shadowColor = hexA(P.mint, .8); X.shadowBlur = 60; odo(count(t, S.c50 - .05, .6, 0, 50), 0, 0, 190, P.mint, { pre: '+' }); X.restore(); tx('DALLA BANCA', 0, 125, 36, 'rgba(255,255,255,.7)', 'Inter'); });
        burst(t, S.c50, 540, 900, 46); }
      [['🔑', 'Apri il conto con un codice amico', S.cod], ['🛒', 'Un acquisto da almeno 10 €', S.acq], ['💳', 'Con la sua carta', S.carta]].forEach(([ic, s, t0], k) => {
        slideIn(t, t0 - .15, 540, 1130 + k * 140, 700, 0, () => { glass(-440, -56, 880, 112, 30); X.font = "56px 'Noto Color Emoji'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(ic, -370, 4); tx(s, -310, 3, 40, '#fff', 'Inter', 700, 'left'); check(395, 0, 30, (t - t0) / .35); }, .45); }); },
    t => { bg(t, ['#081a17', '#0e2a3a'], [[P.mint, .2], [P.sky, .14], [P.gold, .08]]);
      const ph = sp(t, L[2].t0 - .3, 8, .5); grp(540, 860 + (1 - clamp(ph)) * 700, .86, 0, 1, () => phone(0, 0, 1, () => {
        tx('Il tuo conto', -190, -390, 30, '#8b8b98', 'Inter', 700, 'left'); X.save(); odo(count(t, L[2].t0 + .15, .9, 0, 40), -190, -320, 96, P.ink, { al: 'left' }); X.restore(); tx('saldo disponibile', -190, -255, 24, '#a0a0ad', 'Inter', 700, 'left');
        const row = (y, ic, s, v, col, t0) => slideIn(t, t0, 0, y, 0, 40, () => { box(-200, -60, 400, 120, 26, '#fff'); X.font = "48px 'Noto Color Emoji'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(ic, -150, 2); tx(s, -100, 2, 30, P.ink, 'Inter', 700, 'left'); tx(v, 186, 2, 30, col, 'Inter', 700, 'right'); }, .35);
        row(-110, '🎁', 'Accredito', '+50,00 €', '#18a865', L[2].t0 + .1); row(30, '⛽', 'Benzina', '-10,00 €', '#e5384f', L[2].t0 + .35);
        if (t > S.pag - .1) popIn(t, S.pag - .1, 120, 92, () => pill('PAGATA ✓', 0, 0, 24, '#1fbf74', '#fff'), .1);
        bankCard(0, 300, .95, -.06, 'new', '', (t - L[2].t0) / 1.4); }));
      toast(220, (t - L[2].t0 + .35) / .35, 'Accredito ricevuto', 'dalla banca', '+50,00 €');
      if (t > S.q - .2) { const k = sp(t, S.q - .15, 9, .38); grp(540, 1410, lerp(.3, 1, k), .03, k, () => { glow(P.gold, 60, () => box(-330, -120, 660, 240, 60, 'rgba(20,16,40,.88)')); X.strokeStyle = P.gold; X.lineWidth = 5; X.beginPath(); X.roundRect(-330, -120, 660, 240, 60); X.stroke();
          tx('IN TASCA', 0, -64, 44, 'rgba(255,255,255,.8)', 'Anton'); X.save(); X.shadowColor = hexA(P.gold, .9); X.shadowBlur = 50; odo(count(t, S.q - .1, .7, 0, 40), 0, 30, 140, P.gold, { pre: '+' }); X.restore(); });
        sparkles(t, 540, 1410, 380, 150, 8, 5); coinRain(t, S.tas - .2, 22, 8); } },
    t => { bg(t, ['#1a0b2a', '#2b0f3f'], [[P.pink, .2], [P.gold, .1], [P.sky, .12]]);
      const tot = count(t, S.amico, .5, 0, 50) + count(t, S.alt, .5, 0, 50), a = sp(t, L[3].t0 - .1);
      grp(540, 620, lerp(.5, 1, a), 0, a, () => { glass(-230, -230, 460, 460, 230); ring(0, 0, 190, tot / 100, P.gold, 22); tx('TU', 0, -78, 44, 'rgba(255,255,255,.8)', 'Anton'); X.save(); X.shadowColor = hexA(P.gold, .8); X.shadowBlur = 40; odo(tot, 0, 22, 104, P.gold, { pre: '+' }); X.restore(); });
      popIn(t, L[3].t0 + .2, 540, 905, () => pill('IL TUO CODICE: B2601•••', 0, 0, 34, 'rgba(255,255,255,.14)', '#fff'), 0);
      [[230, 1150, S.amico, '🙋‍♂️', P.sky], [850, 1150, S.alt, '🙋‍♀️', P.mint]].forEach(([x, y, t0, e, col], k) => { const u = eo(clamp((t - t0 + .3) / .45)); if (u <= 0) return;
        X.save(); X.strokeStyle = hexA(col, .7); X.lineWidth = 6; X.setLineDash([2, 18]); X.lineCap = 'round'; X.beginPath(); X.moveTo(540, 880); X.quadraticCurveTo((540 + x) / 2 + (k ? 120 : -120), 900, lerp(540, x, u), lerp(880, y - 110, u)); X.stroke(); X.restore();
        const cu = clamp((t - t0) / .6); if (cu > 0 && cu < 1) coin3(lerp(x, 540, eio(cu)), lerp(y - 110, 760, eio(cu)) - Math.sin(cu * Math.PI) * 120, 34, t * 9);
        popIn(t, t0 - .15, x, y, () => { glow(col, 40, () => { X.fillStyle = col; X.beginPath(); X.arc(0, 0, 105, 0, TAU); X.fill(); }); X.font = "120px 'Noto Color Emoji'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(e, 0, 8); });
        popIn(t, t0 + .1, x, y + 160, () => pill('+50 €', 0, 0, 50, col, P.ink, 'Anton'), k ? .06 : -.06); });
      if (t > S.cen - .25) { popIn(t, S.cen - .2, 540, 1400, () => pill('FINO A 100 €', 0, 0, 80, P.gold, P.ink, 'Anton'), -.04, .2); burst(t, S.cen - .1, 540, 620, 40); } },
  ];
  const endScene = t => { bg(t, ['#0b0a1d', '#20123f']); dmEnd(t, L[4].t0 - .1, 'Vuoi sapere', 'come fare?', 'INFO');
    if (t > S.promo - .2) { const k = sp(t, S.promo - .15, 9, .35); grp(540, 760, lerp(2.4, 1, clamp(k)), -.12, clamp(k * 2), () => { glow(P.red, 70, () => box(-400, -95, 800, 190, 24, P.red)); X.strokeStyle = '#fff'; X.lineWidth = 6; X.beginPath(); X.roundRect(-384, -79, 768, 158, 16); X.stroke(); tx('SCADE A BREVE ⏳', 0, 8, 96, '#fff', 'Anton'); });
      tx('Promo valida fino al 20/01/2027 · maggiorenni residenti in Italia', 540, 1700, 26, 'rgba(255,255,255,.6)', 'Inter'); tx('Acquisto min. 10 € con la carta entro 30 giorni · bonifici e ricariche non valgono', 540, 1740, 24, 'rgba(255,255,255,.5)', 'Inter'); } };
  function render(t) { X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    if (i >= 4) endScene(t); else if (i > 0) wipe(t, L[i].t0 - .15, () => scenes[i - 1](t), () => scenes[i](t), i === 1 ? 540 : 540, i === 1 ? 1000 : 900); else scenes[0](t);
    vignette(); if (i !== 4) caption(t, G, KEY); grainFx(t); }
  const EV = [], at = (t, type, v) => EV.push({ t, type, ...(v ? { v } : {}) });
  at(0, 'whoosh'); at(L[0].t0, 'pop'); at(S.benz - .35, 'pop'); for (let k = 0; k < 7; k++) at(S.benz + k * .15, 'tick', .5); at(S.truc - .2, 'swoosh'); at(S.truc - .05, 'boing'); at(S.risp - .15, 'pop'); at(S.risp, 'coins');
  at(L[1].t0 - .15, 'whoosh'); at(S.banca - .25, 'pop'); at(S.c50 - .1, 'boom'); at(S.c50, 'coins'); at(S.c50 + .05, 'shine'); [S.cod, S.acq, S.carta].forEach(x => { at(x - .15, 'swoosh'); at(x + .1, 'ok'); });
  at(L[2].t0 - .35, 'notif'); at(L[2].t0 - .15, 'whoosh'); at(L[2].t0 + .1, 'pop'); at(L[2].t0 + .35, 'pop'); at(S.pag - .1, 'ding'); at(S.q - .15, 'boom'); at(S.q, 'cash'); at(S.tas - .2, 'coins');
  at(L[3].t0 - .15, 'whoosh'); [S.amico, S.alt].forEach(x => { at(x - .15, 'pop'); at(x + .5, 'coin'); }); at(S.cen - .2, 'shine'); at(S.cen - .1, 'coins');
  at(L[4].t0 - .1, 'whoosh'); at(L[4].t0 + .6, 'click'); at(L[4].t0 + .95, 'ok'); at(L[4].t0 + 1.1, 'pop'); at(S.promo - .15, 'stamp'); at(S.aff, 'riser', .6);
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["700 40px 'Inter'", "40px 'Anton'", "700 40px 'JB Mono'", "40px 'Noto Color Emoji'"].map(f => document.fonts.load(f, 'a€⛽🏦'))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
