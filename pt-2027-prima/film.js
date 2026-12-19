// "Se vuoi risparmiare nel 2027, fai queste tre cose. La prima vale subito cinquanta euro." — light infographic style. Three cards,
// the first glowing gold; 1) Buddy with a friend code typed on the phone, 30-day calendar + 10 € purchase, 50 € bonus with coins,
// friends +50 € up to 100 €; 2) keep pharmacy receipts and the transit pass: 730 form, deduct 19 %; 3) compare power, gas and phone
// offers every year: new-customer prices are lower (example card) → "Vuoi il tutorial completo? Scrivimi."
import { clamp, lerp, back, X, SC, A, wt, CODE } from './kit.js';
import { ease, phone, codeScreen } from './flat.js';
import { dmEnd } from './fx.js';
import { NAVY, BLUE, YEL, GREEN, RED, h, cam, bgL, txt, pop, title, banner, card, emoji, floaty, calendar, numHead, coinFall, check, capGroups3, capPill, swipe } from './lt.js';
function lockCard(n, y, a, gold, label, t) { card(540, y, 760, 128, a, () => { X.fillStyle = gold ? YEL : BLUE; X.beginPath(); X.arc(-300, 0, 44, 0, 7); X.fill(); txt(String(n), -300, 4, 56, gold ? NAVY : '#fff');
  txt(label || '? ? ?', -230, 4, 50, label ? NAVY : '#c2bcb4', 'left'); if (gold) { X.strokeStyle = '#f0b400'; X.lineWidth = 8; X.beginPath(); X.roundRect(-380, -64, 760, 128, 40); X.stroke(); emoji('⭐', 320, 0, 60, 1, Math.sin(t * 3) * .2); } else emoji('🔒', 320, 0, 52); }); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups3(TL);
  const KEY = /^(risparmiare|duemilaventisette|tre|prima|cinquanta|Buddy|codice|amico|trenta|dieci|carta|bonus|cento|scontrini|farmacia|mezzi|settecentotrenta|diciannove|luce|gas|telefono|nuovi|meno|tutorial|Scrivimi)$/i;
  const T = { tre: wt(L[0], /^tre/), pri: wt(L[0], /prima/), val: wt(L[0], /vale/), c0: wt(L[0], /cinquanta/), uno: wt(L[1], /Uno/), apr: wt(L[1], /apri/), bud: wt(L[1], /Buddy/), cod: wt(L[1], /codice/),
    tr2: wt(L[2], /trenta/), ac2: wt(L[2], /acquisto/), die: wt(L[2], /dieci/), crt: wt(L[2], /carta/), b50: wt(L[2], /cinquanta/), bon: wt(L[2], /bonus/), ami: wt(L[2], /amico/), cd2: wt(L[2], /codice/), alt: wt(L[2], /altri/), cen: wt(L[2], /cento/),
    due: wt(L[3], /Due/), sco: wt(L[3], /scontrini/), far: wt(L[3], /farmacia/), abb: wt(L[3], /abbonamento/), s730: wt(L[3], /settecento/), det: wt(L[3], /detrai/), d19: wt(L[3], /diciannove/),
    tre4: wt(L[4], /Tre/), con: wt(L[4], /confronta/), luc: wt(L[4], /luce/), gas: wt(L[4], /gas/), tel: wt(L[4], /telefono/), nuo: wt(L[4], /nuovi/), mem: wt(L[4], /meno/) };
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .12) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, 1080, 1920);
    const lt = t - L[i].t0; cam(1 + .02 * Math.exp(-Math.max(0, lt) * 5)); bgL(t);
    if (i === 0) { cam(lerp(1.12, 1, ease(clamp(t / .5)))); bgL(t); emoji('⏰', 540, 230 + Math.abs(Math.sin(t * 7)) * -16, 130, clamp(t / .2), Math.sin(t * 30) * .12 * clamp(1 - t / 1.5));
      title(['RISPARMIA', 'NEL [2027]'], 540, 470, 130, clamp((t - .05) / .3));
      [0, 1, 2].forEach(k => lockCard(k + 1, 760 + k * 160, clamp((t - T.tre + .1 - k * .12) / .3), k === 0 && t > T.pri - .1, k === 0 && t > T.c0 - .1 ? '50 € SUBITO' : '', t));
      if (t > T.val - .1) banner('LA PRIMA VALE 50 €', 540, 1215, 64, clamp((t - T.val + .1) / .35), -.04);
      if (t > T.c0) coinFall(t, T.c0, 10);
      [['💰', 140, 680], ['🎉', 950, 640], ['🐷', 120, 1180], ['💸', 960, 1240]].forEach(([e, x, y], k) => floaty(e, x, y, 84, t, k, clamp((t - .3 - k * .1) / .3))); }
    else if (i === 1) { numHead(1, 'CONTO BUDDY', clamp((t - T.uno + .1) / .3), 280);
      const pa = ease(clamp((t - T.apr + .2) / .35)); phone(540, lerp(2100, 800, pa), 1.05, (w, hh) => codeScreen(w, hh, t, T.cod, CODE), -.03);
      if (t > T.bud) floaty('✨', 840, 520, 80, t, 1, clamp((t - T.bud) / .3)); }
    else if (i === 2) { if (t < T.b50 - .05) { numHead(1, 'CONTO BUDDY', 1, 280); calendar(300, 680, 1.1, clamp((t - T.tr2 + .15) / .3), 'ENTRO', '30', -.05); txt('GIORNI', 300, 920, 50, NAVY);
        card(760, 700, 440, 360, clamp((t - T.ac2 + .1) / .3), () => { emoji('💳', 0, -70, 130, 1, -.1); txt('ACQUISTO', 0, 60, 52, NAVY); txt('≥ 10 €', 0, 130, 64, BLUE, 'center', 'Inter', 700); if (t > T.crt) check(160, -130, 1, clamp((t - T.crt) / .25)); }, .04); }
      else if (t < T.ami - .3) { coinFall(t, T.b50, 22); pop(clamp((t - T.b50 + .05) / .3), 540, 620, () => { txt('50 €', 0, 0, 300, NAVY); txt('di bonus', 0, 190, 80, BLUE); }); floaty('🎉', 180, 380, 110, t, 1); floaty('💰', 900, 900, 110, t, 2); }
      else { [[300, T.cd2 - .1, '🙋‍♂️'], [780, T.alt - .05, '🙋‍♀️']].forEach(([x, t0, e], k) => { card(x, 640, 400, 400, clamp((t - T.ami + .3 - k * .15) / .3), () => { emoji(e, 0, -40, 160); if (t > t0) pop(clamp((t - t0) / .25), 0, 130, () => { X.fillStyle = GREEN; X.beginPath(); X.roundRect(-120, -42, 240, 84, 42); X.fill(); txt('+50 €', 0, 4, 52, '#fff', 'center', 'Inter', 700); }); }, (k - .5) * .08); });
        txt('per ogni amico', 540, 340, 70, NAVY); if (t > T.cen - .15) banner('FINO A 100 €', 540, 1060, 90, clamp((t - T.cen + .15) / .3), -.04); } }
    else if (i === 3) { numHead(2, 'DETRAZIONI', clamp((t - T.due + .1) / .3), 280);
      if (t < T.s730 - .15) { card(300, 640, 420, 380, clamp((t - T.far + .15) / .3), () => { emoji('🧾', 0, -60, 150); txt('Farmacia', 0, 110, 54, NAVY); }, -.05); card(780, 660, 420, 380, clamp((t - T.abb + .1) / .3), () => { emoji('🚌', 0, -60, 150); txt('Abbonamento', 0, 100, 46, NAVY); txt('mezzi', 0, 150, 46, NAVY); }, .05);
        if (t > T.sco) floaty('📎', 540, 900, 80, t, 4, clamp((t - T.sco) / .3)); }
      else { card(380, 660, 460, 560, clamp((t - T.s730 + .15) / .3), () => { X.fillStyle = BLUE; X.beginPath(); X.roundRect(-230, -280, 460, 120, [40, 40, 0, 0]); X.fill(); txt('730', 0, -214, 90, '#fff'); for (let k = 0; k < 5; k++) { X.fillStyle = '#e6e1da'; X.beginPath(); X.roundRect(-180, -110 + k * 70, k % 2 ? 260 : 360, 26, 13); X.fill(); } }, -.04);
        if (t > T.d19 - .1) { pop(clamp((t - T.d19 + .1) / .3), 790, 640, () => { X.fillStyle = GREEN; X.beginPath(); X.arc(0, 0, 190, 0, 7); X.fill(); txt('19%', 0, 10, 130, '#fff'); }, .1); banner('DETRAI IL 19%', 540, 1120, 80, clamp((t - T.d19) / .3), -.04); } } }
    else if (i === 4) { numHead(3, 'CONFRONTA LE OFFERTE', clamp((t - T.tre4 + .1) / .3), 280);
      if (t < T.nuo - .2) [[T.luc, 220, '💡', 'Luce'], [T.gas, 540, '🔥', 'Gas'], [T.tel, 860, '📱', 'Telefono']].forEach(([t0, x, e, s], k) => card(x, 680, 290, 330, clamp((t - t0 + .15) / .3), () => { emoji(e, 0, -40, 130); txt(s, 0, 100, 48, NAVY); }, (k - 1) * .05));
      else { card(540, 700, 760, 460, clamp((t - T.nuo + .2) / .3), () => { txt('esempio', 0, -180, 40, '#b9b4ad', 'center', 'Inter', 700); txt('Il tuo prezzo', -180, -80, 44, NAVY, 'center', 'Inter', 700); txt('45 €/mese', -180, 0, 64, RED, 'center', 'Inter', 700);
          txt('Nuovi clienti', 180, -80, 44, NAVY, 'center', 'Inter', 700); txt('29 €/mese', 180, 0, 64, GREEN, 'center', 'Inter', 700); if (t > T.mem - .1) { const u = clamp((t - T.mem + .1) / .2); X.strokeStyle = RED; X.lineWidth = 10; X.beginPath(); X.moveTo(-330, 0); X.lineTo(-330 + 300 * u, 0); X.stroke(); check(180, 120, 1.1, u); } });
        if (t > T.mem - .1) banner('NUOVI CLIENTI = MENO', 540, 1120, 70, clamp((t - T.mem + .1) / .3), -.04); } }
    else { title(['RISPARMIA', 'NEL [2027]'], 540, 470, 130, 1); dmEnd(t, L[5].t0 - .1); }
    X.setTransform(SC, 0, 0, SC, 0, 0); [1, 3, 4].forEach(k => swipe(t, L[k].t0 - .26)); if (i < 5) capPill(t, G, KEY, 1400);
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(0, 'zap'); at(.02, 'boom'); for (let k = 0; k < 6; k++) at(.05 + k * .12, 'tick'); at(.3, 'pop'); [0, 1, 2].forEach(k => at(T.tre - .1 + k * .12, 'pop')); at(T.pri - .1, 'shine'); at(T.val - .1, 'swoosh'); at(T.c0, 'coins'); at(T.c0 + .05, 'cash');
  [1, 3, 4].forEach(k => at(L[k].t0 - .26, 'whoosh'));
  at(T.uno - .1, 'pop'); at(T.apr - .2, 'swoosh'); at(T.bud, 'ding'); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + CODE.length * .055, 'ok');
  at(T.tr2 - .15, 'pop'); at(T.ac2 - .1, 'pop'); at(T.crt, 'ok'); at(T.crt + .05, 'cash'); at(T.b50 - .1, 'riser'); at(T.b50, 'boom'); at(T.b50 + .05, 'cash'); at(T.b50 + .3, 'coins');
  at(T.ami - .3, 'swoosh'); [T.cd2 - .1, T.alt - .05].forEach(x => { at(x, 'pop'); at(x + .1, 'coin'); }); at(T.cen - .15, 'shine');
  at(T.due - .1, 'pop'); at(T.far - .15, 'pop'); at(T.abb - .1, 'pop'); at(T.s730 - .15, 'swoosh'); at(T.d19 - .1, 'boom'); at(T.d19, 'cash');
  at(T.tre4 - .1, 'pop'); [T.luc, T.gas, T.tel].forEach(x => at(x - .15, 'pop')); at(T.nuo - .2, 'swoosh'); at(T.mem - .1, 'slash'); at(T.mem, 'ok'); at(L[5].t0, 'ok');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'", "900 40px 'Mont'", "700 40px 'Inter'", "40px 'Noto Color Emoji'"].map(f => document.fonts.load(f, '⭐a'))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
