// Luca & Sara at the pump — refined motion version with illustrated characters.
import { X, SC, CODE, clamp, lerp, eo, back, hash, TAU, P, sp, fade, tx, tw, box, glow, grp, popIn, slideIn, bg, grainFx, vignette, glass, shine, pill, odo, count,
  coin3, coinRain, burst, sparkles, bills, phone, bankCard, nfc, pump, toast, ring, check, stopSign, person, nameChip, groups, caption, dmEnd, wipe, eio, hexA } from './motion.js';
const KEY = /^(fermo|così|perdi|soldi|dieci|guadagnato|quaranta|carta|buddy|codice|nuova|risultato|cinquanta|pagata|tasca|finita|amico|cento|indovina|pieno|fare|scrivimi)$/i;
const wt = (l, re, k = 0) => { const m = l.words.filter(w => re.test(w.w)); return (m[k] || m[0] || l.words[0]).t0; };
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = groups(TL), w = (i, re, k) => wt(L[i], re, k);
  const S = { fermo: w(0, /FERMO/), non: w(0, /Non/), cosi: w(0, /così/), perdi: w(0, /perdi/), luca: w(1, /Luca/), sara: w(1, /Sara/), dieci: w(1, /dieci/), ma: w(1, /^ma$/), guad: w(1, /guadagnato/), q1: w(1, /QUARANTA/),
    carta1: w(2, /carta/), d2: w(2, /dieci/), end2: L[2].t1, apre: w(3, /apre/), buddy: w(3, /Buddy/), cod: w(3, /codice/), paga: w(3, /paga/), carta2: w(3, /carta/),
    ris: w(4, /Risultato/), arr: w(4, /arrivano/), c50: w(4, /cinquanta/), pag: w(4, /pagata/), q2: w(4, /QUARANTA/), tas: w(4, /tasca/),
    fin: w(5, /finita/), amico: w(5, /amico/), alt: w(5, /altri/), cen: w(5, /cento/), ind: w(5, /Indovina/), pieno: w(5, /pieno/) };
  const eur = v => v.toFixed(2).replace('.', ',') + ' €';
  const scenes = [
    t => { const fl = Math.max(0, 1 - (t - S.fermo) * 2.5); bg(t, ['#2a0610', '#12030a'], [[P.red, .35 + .2 * Math.sin(t * 10)], ['#ff8a3d', .12], [P.pink, .1]]);
      if (fl > 0) { X.fillStyle = `rgba(255,60,80,${.4 * fl})`; X.fillRect(-400, -400, 1900, 2800); }
      const k = sp(t, S.fermo - .05, 11, .38); grp(540, 640, lerp(3, 1, clamp(k)) * (1 + .02 * Math.sin(t * 9)), lerp(-.5, -.08, clamp(k)), clamp(k * 3), () => stopSign(0, 0, 250, 0));
      popIn(t, S.non - .1, 540, 1020, () => tx('NON FARE BENZINA', 0, 0, 92, '#fff', 'Anton'), -.03); popIn(t, S.cosi - .15, 540, 1120, () => glow(P.gold, 40, () => tx('COSÌ!', 0, 0, 110, P.gold, 'Anton')), .05);
      if (t > S.perdi - .2) { bills(t, S.perdi - .1, 540, 1500, 9, -1); bills(t, S.perdi, 540, 1500, 7, 1); popIn(t, S.perdi - .1, 540, 1330, () => pill('PERDI SOLDI 💸', 0, 0, 72, P.red, '#fff', 'Anton'), -.05, .2); } },
    t => { bg(t, ['#0d0b24', '#1b1240']); const lost = clamp((t - S.ma) / .4), won = clamp((t - S.guad) / .4);
      const g1 = X.createLinearGradient(0, 0, 540, 0); g1.addColorStop(0, `rgba(60,110,255,${.28 - .18 * lost})`); g1.addColorStop(1, 'rgba(60,110,255,0)'); X.fillStyle = g1; X.fillRect(0, 0, 540, 1920);
      const g2 = X.createLinearGradient(1080, 0, 540, 0); g2.addColorStop(0, hexA(won ? P.mint : P.pink, .28 + .15 * won)); g2.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g2; X.fillRect(540, 0, 540, 1920);
      X.save(); X.globalAlpha = .4; X.fillStyle = '#fff'; X.fillRect(538, 250, 4, 1250); X.restore();
      const inL = eo(clamp((t - S.luca + .3) / .5)), inR = eo(clamp((t - S.sara + .3) / .5));
      person(270 - (1 - inL) * 600, 800, 1.08, 'Luca', t > S.guad ? 'shock' : t > S.ma ? 'neutral' : 'happy', t, { grey: lost > .5 });
      person(810 + (1 - inR) * 600, 800, 1.08, 'Sara', t > S.q1 ? 'cool' : t > S.guad ? 'happy' : 'happy', t);
      nameChip('LUCA', 270, 380, (t - S.luca + .1) / .3, '#7fb0ff'); nameChip('SARA', 810, 380, (t - S.sara + .1) / .3, '#ffa7c9');
      const v = count(t, S.dieci, .9, 0, 10); slideIn(t, S.dieci - .5, 270, 1300, 0, 300, () => pump(0, 0, .5, eur(v)), .45); slideIn(t, S.dieci - .4, 810, 1300, 0, 300, () => pump(0, 0, .5, eur(v)), .45);
      if (t > S.q1 - .2) { const k = sp(t, S.q1 - .15, 9, .35); grp(810, 1250, lerp(.3, 1, k), .05, k, () => { glow(P.mint, 60, () => box(-220, -100, 440, 200, 100, 'rgba(10,30,25,.92)')); X.strokeStyle = P.mint; X.lineWidth = 5; X.beginPath(); X.roundRect(-220, -100, 440, 200, 100); X.stroke();
          odo(count(t, S.q1 - .1, .7, 0, 40), 0, 4, 120, P.mint, { pre: '+', glowc: P.mint }); }); burst(t, S.q1, 810, 1250, 40); sparkles(t, 810, 700, 230, 260, 6, 3); } },
    t => { bg(t, ['#0b1024', '#151a33'], [[P.sky, .14], ['#6d78a6', .12], [P.pink, .05]]); const paid = t > S.carta1 + .45, sad = t > S.d2 - .1;
      person(290, 800, 1.2, 'Luca', sad ? 'sad' : 'neutral', t, { tear: t > S.end2 }); nameChip('LUCA', 290, 400, (t - L[2].t0 + .1) / .3, '#7fb0ff');
      slideIn(t, L[2].t0 - .1, 790, 900, 400, 0, () => pump(0, 0, .82, paid ? '-10,00 €' : '10,00 €', paid ? { col: '#ff5d73', head: '#ff5d73', head2: '#d4152c' } : {}), .45);
      const ap = eo(clamp((t - S.carta1 + .2) / .5)); if (t > S.carta1 - .2) bankCard(lerp(380, 690, ap), lerp(1150, 880, ap), .75, lerp(.3, -.2, ap), 'old', '', 0); nfc(t, S.carta1 + .3, 700, 760, '#fff');
      if (t > S.d2 - .1) { bills(t, S.d2, 330, 1050, 8, 1); const k = sp(t, S.d2 - .05, 9, .4); grp(540, 1390, lerp(.4, 1, k), -.04, k, () => { odo(count(t, S.d2, .6, 0, 10), 0, 0, 150, '#ff5d73', { pre: '-', glowc: '#ff5d73' }); }); }
      if (t > S.end2) popIn(t, S.end2 + .05, 790, 1300, () => pill('ANDATI… 👋', 0, 0, 56, 'rgba(255,255,255,.14)', '#fff', 'Anton'), .08); },
    t => { bg(t, ['#1b0b2a', '#2b0f3f'], [[P.pink, .22], [P.mint, .12], ['#8b5cff', .14]]); const B = t > S.paga - .2, bo = eo(clamp((t - S.paga + .2) / .45));
      person(800, 760 + bo * 60, .95 - bo * .1, 'Sara', 'happy', t); nameChip('SARA', 800, 400, (t - L[3].t0 + .1) / .3, '#ffa7c9');
      if (bo < 1) grp(330 - bo * 700, 930, 1, 0, 1, () => slideIn(t, S.apre - .3, 0, 0, 0, 900, () => phone(0, 0, .78, () => {
        const hg = X.createLinearGradient(0, -478, 0, -300); hg.addColorStop(0, '#2fe29a'); hg.addColorStop(1, '#14a96c'); box(-228, -478, 456, 190, 0, hg); tx('Buddy', 0, -360, 64, '#fff', 'Inter');
        tx('Apri il conto', -190, -220, 42, P.ink, 'Inter', 700, 'left'); tx('in pochi minuti, dall\'app', -190, -176, 24, '#9a9aa8', 'Inter', 700, 'left');
        tx('CODICE AMICO', -190, -90, 24, '#9a9aa8', 'Inter', 700, 'left'); const n = clamp(Math.floor((t - S.cod) / .06), 0, CODE.length);
        X.strokeStyle = n ? '#14a96c' : '#d0d0da'; X.lineWidth = 4; X.beginPath(); X.roundRect(-190, -60, 380, 90, 20); X.stroke(); tx(CODE.slice(0, n) + (n < CODE.length && (t * 3) % 1 < .5 ? '|' : ''), -170, -14, 34, P.ink, 'JB Mono', 700, 'left');
        if (n >= CODE.length) check(150, -15, 26, (t - S.cod - CODE.length * .06) / .3);
        const pr = t > S.cod + CODE.length * .06 + .3, pk = pr ? 1 - .06 * Math.max(0, 1 - (t - S.cod - CODE.length * .06 - .3) * 5) : 1; grp(0, 120, pk, 0, 1, () => box(-190, -50, 380, 100, 50, pr ? '#14a96c' : '#c9c9d4')); tx('Continua', 0, 122, 36, '#fff', 'Inter');
        if (pr) { const u = clamp((t - S.cod - CODE.length * .06 - .3) / .5); X.save(); X.globalAlpha = 1 - u; X.fillStyle = '#fff'; X.beginPath(); X.arc(0, 120, u * 220, 0, TAU); X.fill(); X.restore(); } }), .5));
      if (B) { slideIn(t, S.paga - .2, 330, 980, -600, 0, () => pump(0, 0, .82, t > S.carta2 + .3 ? 'PAGATO' : '10,00 €'), .45); const ap = eo(clamp((t - S.carta2 + .35) / .5));
        bankCard(lerp(800, 560, ap), lerp(1260, 900, ap), .75, lerp(.3, -.2, ap), 'new', 'Buddy', (t - S.carta2) / 1); nfc(t, S.carta2 + .15, 560, 760, P.mint); check(470, 600, 60, (t - S.carta2 - .2) / .35); } },
    t => { bg(t, ['#081a17', '#0e2a3a'], [[P.mint, .2], [P.gold, .1], [P.sky, .12]]); toast(200, (t - S.arr + .25) / .35, 'Accredito ricevuto', 'Conto Buddy', '+50,00 €');
      popIn(t, S.ris - .1, 540, 420, () => glow(P.gold, 50, () => tx('RISULTATO?', 0, 0, 110, P.gold, 'Anton')), -.04);
      const a = sp(t, S.arr - .1); grp(540, 720, lerp(.6, 1, a), 0, a, () => { glass(-460, -150, 920, 300, 50);
        popIn(t, S.c50 - .1, -300, 0, () => tx('+50', 0, 0, 110, P.mint, 'Anton')); popIn(t, S.pag - .1, -90, 0, () => tx('−10', 0, 0, 110, '#ff5d73', 'Anton'));
        popIn(t, S.q2 - .25, 70, 0, () => tx('=', 0, 0, 100, '#fff', 'Anton')); if (t > S.q2 - .2) popIn(t, S.q2 - .15, 280, 0, () => { X.save(); X.shadowColor = hexA(P.gold, .9); X.shadowBlur = 50; tx('+40€', 0, 0, 130, P.gold, 'Anton'); X.restore(); }, .06, .2); });
      if (t > S.pag) popIn(t, S.pag, 540, 940, () => pill('BENZINA PAGATA ✓', 0, 0, 44, '#1fbf74', '#fff', 'Anton'), -.03);
      person(540, 1180, 1.0, 'Sara', t > S.tas - .2 ? 'cool' : 'happy', t); if (t > S.q2) { sparkles(t, 540, 1150, 300, 220, 8, 4); coinRain(t, S.tas - .2, 22, 6); } },
    t => { bg(t, ['#1a0b2a', '#2b0f3f'], [[P.pink, .2], [P.gold, .1], [P.sky, .12]]);
      if (t < S.ind - .2) { const tot = count(t, S.amico, .5, 0, 50) + count(t, S.alt, .5, 0, 50), a = sp(t, L[5].t0 - .1);
        grp(540, 600, lerp(.5, 1, a), 0, a, () => { glass(-230, -230, 460, 460, 230); ring(0, 0, 190, tot / 100, P.gold, 22); person(0, -60, .42, 'Sara', 'happy', t); X.save(); X.shadowColor = hexA(P.gold, .8); X.shadowBlur = 40; odo(tot, 0, 120, 70, P.gold, { pre: '+' }); X.restore(); });
        popIn(t, L[5].t0 + .3, 540, 885, () => pill('IL CODICE DI SARA', 0, 0, 34, 'rgba(255,255,255,.14)', '#fff'), 0);
        [[230, 1150, S.amico, '🙋‍♂️', P.sky], [850, 1150, S.alt, '🙋‍♀️', P.mint]].forEach(([x, y, t0, e, col], k) => { const u = eo(clamp((t - t0 + .3) / .45)); if (u <= 0) return;
          X.save(); X.strokeStyle = hexA(col, .7); X.lineWidth = 6; X.setLineDash([2, 18]); X.lineCap = 'round'; X.beginPath(); X.moveTo(540, 860); X.quadraticCurveTo((540 + x) / 2 + (k ? 120 : -120), 900, lerp(540, x, u), lerp(860, y - 110, u)); X.stroke(); X.restore();
          const cu = clamp((t - t0) / .6); if (cu > 0 && cu < 1) coin3(lerp(x, 540, eio(cu)), lerp(y - 110, 740, eio(cu)) - Math.sin(cu * Math.PI) * 120, 34, t * 9);
          popIn(t, t0 - .15, x, y, () => { glow(col, 40, () => { X.fillStyle = col; X.beginPath(); X.arc(0, 0, 105, 0, TAU); X.fill(); }); X.font = "120px 'Noto Color Emoji'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(e, 0, 8); });
          popIn(t, t0 + .1, x, y + 160, () => pill('+50 €', 0, 0, 50, col, P.ink, 'Anton'), k ? .06 : -.06); });
        if (t > S.cen - .25) { popIn(t, S.cen - .2, 540, 1420, () => pill('FINO A 100 €', 0, 0, 80, P.gold, P.ink, 'Anton'), -.04, .2); burst(t, S.cen - .1, 540, 600, 40); } }
      else { popIn(t, S.ind - .15, 540, 380, () => { tx('CHI OFFRE IL', 0, -60, 80, '#fff', 'Anton'); glow(P.gold, 40, () => tx('PROSSIMO PIENO?', 0, 40, 100, P.gold, 'Anton')); }, -.03);
        person(280, 900, 1.12, 'Luca', 'shock', t); person(800, 900, 1.12, 'Sara', 'cool', t);
        if (t > S.pieno - .1) { popIn(t, S.pieno - .05, 800, 1380, () => pill('OFFRE SARA 😎', 0, 0, 62, P.mint, P.ink, 'Anton'), .05); sparkles(t, 790, 820, 220, 240, 6, 9); } } },
  ];
  const endScene = t => { bg(t); dmEnd(t, L[6].t0 - .12, 'Vuoi sapere', 'come fare?', 'INFO');
    tx('Acquisto min. 10 € con la carta entro 30 giorni · bonifici e ricariche non valgono', 540, 1700, 24, 'rgba(255,255,255,.55)', 'Inter'); tx('Promo valida fino al 20/01/2027 per maggiorenni residenti in Italia', 540, 1740, 24, 'rgba(255,255,255,.5)', 'Inter'); };
  function render(t) { X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    const sh = Math.max(0, 1 - Math.abs(t - S.fermo) * 3) * 22; X.translate((hash(Math.floor(t * 30)) - .5) * sh, (hash(Math.floor(t * 30) + 7) - .5) * sh);
    if (i === 6) endScene(t); else if (i > 0) wipe(t, L[i].t0 - .15, () => scenes[i - 1](t), () => scenes[i](t), 540, 900); else scenes[0](t);
    X.setTransform(SC, 0, 0, SC, 0, 0); vignette(); if (i !== 6) caption(t, G, KEY); grainFx(t); }
  const EV = [], at = (t, type, v) => EV.push({ t, type, ...(v ? { v } : {}) });
  at(0, 'riser', .5); at(S.fermo - .05, 'boom'); at(S.fermo, 'stamp'); at(S.non - .1, 'pop'); at(S.cosi - .15, 'pop'); at(S.perdi - .1, 'fail'); at(S.perdi, 'swoosh');
  at(L[1].t0 - .15, 'whoosh'); at(S.luca - .3, 'swoosh'); at(S.sara - .3, 'swoosh'); at(S.dieci - .5, 'whoosh', .6); for (let k = 0; k < 6; k++) at(S.dieci + k * .15, 'tick', .5); at(S.ma, 'fail'); at(S.q1 - .15, 'boom'); at(S.q1, 'coins');
  at(L[2].t0 - .15, 'whoosh'); at(S.carta1 - .2, 'swoosh'); at(S.carta1 + .3, 'ok'); at(S.d2 - .05, 'fail'); at(S.d2, 'slash'); at(S.end2 + .05, 'boing', .7);
  at(L[3].t0 - .15, 'whoosh'); at(S.apre - .3, 'swoosh'); for (let k = 0; k < CODE.length; k += 2) at(S.cod + k * .06, 'click', .7); at(S.cod + CODE.length * .06 + .3, 'pop'); at(S.paga - .2, 'whoosh'); at(S.carta2 + .15, 'ok'); at(S.carta2 + .2, 'ding');
  at(L[4].t0 - .15, 'whoosh'); at(S.ris - .1, 'riser', .6); at(S.arr - .25, 'notif'); at(S.c50 - .1, 'pop'); at(S.pag - .1, 'pop'); at(S.q2 - .15, 'boom'); at(S.q2, 'cash'); at(S.tas - .2, 'coins');
  at(L[5].t0 - .15, 'whoosh'); [S.amico, S.alt].forEach(x => { at(x - .15, 'pop'); at(x + .5, 'coin'); }); at(S.cen - .2, 'shine'); at(S.cen - .1, 'coins'); at(S.ind - .15, 'swoosh'); at(S.pieno - .05, 'ding');
  at(L[6].t0 - .12, 'whoosh'); at(L[6].t0 + .5, 'click'); at(L[6].t0 + .85, 'ok'); at(L[6].t0 + 1, 'pop');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["700 40px 'Inter'", "40px 'Anton'", "700 40px 'JB Mono'", "40px 'Noto Color Emoji'"].map(f => document.fonts.load(f, 'a€⛽🏦'))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
