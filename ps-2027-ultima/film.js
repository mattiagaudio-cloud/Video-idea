// "Se vuoi risparmiare nel 2027, fai queste tre cose. E l'ultima è la più importante!" — light infographic style (cream, pastel
// circles, navy Montserrat, blue 2027 box, yellow tilted banners, emoji stickers, caption pill with yellow keyword). Three locked
// cards, the third glowing; 1) the 48-hour rule: countdown pill + cart card, the item gets struck out "risparmiati"; 2) call to
// cancel: customer-service call with chat bubbles → "sconto per restare"; 3) the most important: Buddy with a friend code, 30-day
// calendar + 10 € purchase, 50 € bonus with falling coins, friends +50 € up to 100 €, promo until 20 January → "Scrivimi".
import { clamp, lerp, back, X, SC, A, wt, CODE } from './kit.js';
import { ease, phone, codeScreen } from './flat.js';
import { dmEnd } from './fx.js';
import { NAVY, BLUE, YEL, GREEN, RED, h, cam, bgL, txt, pop, title, banner, card, emoji, floaty, timerPill, calendar, numHead, coin, coinFall, check, capGroups3, capPill, swipe } from './lt.js';
function lockCard(n, y, a, open, label, gold, t) { card(540, y, 760, 128, a, () => { X.fillStyle = gold ? YEL : BLUE; X.beginPath(); X.arc(-300, 0, 44, 0, 7); X.fill(); txt(String(n), -300, 4, 56, gold ? NAVY : '#fff');
  txt(open ? label : '? ? ?', -230, 4, 50, open ? NAVY : '#c2bcb4', 'left'); if (gold) { X.strokeStyle = '#f0b400'; X.lineWidth = 8; X.beginPath(); X.roundRect(-380, -64, 760, 128, 40); X.stroke(); emoji('⭐', 320, 0, 60, 1, Math.sin(t * 3) * .2); } else emoji('🔒', 320, 0, 52); }); }
function bubble(s, x, y, a, mine) { if (a <= 0) return; pop(a, x, y, () => { X.font = "700 46px 'Inter'"; const w = X.measureText(s).width + 70; X.fillStyle = mine ? BLUE : '#fff'; X.beginPath(); X.roundRect(-w / 2, -50, w, 100, 34); X.fill();
  X.beginPath(); mine ? (X.moveTo(w / 2 - 50, 40), X.lineTo(w / 2 + 10, 70), X.lineTo(w / 2 - 20, 30)) : (X.moveTo(-w / 2 + 50, 40), X.lineTo(-w / 2 - 10, 70), X.lineTo(-w / 2 + 20, 30)); X.fill(); txt(s, 0, 4, 46, mine ? '#fff' : NAVY, 'center', 'Inter', 700); }); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups3(TL);
  const KEY = /^(risparmiare|duemilaventisette|tre|ultima|importante|quarantotto|ore|carrello|giorni|voglia|disdire|palestra|telefono|sconto|Buddy|codice|amico|trenta|dieci|carta|cinquanta|bonus|cento|gennaio|tutorial|Scrivimi)$/i;
  const T = { dem: wt(L[0], /duemila/), tre: wt(L[0], /^tre/), cos: wt(L[0], /cose/), ult: wt(L[0], /ultima/), imp: wt(L[0], /importante/),
    uno: wt(L[1], /Uno/), reg: wt(L[1], /regola/), q48: wt(L[1], /quarantotto/), acq: wt(L[1], /acquisto/), car: wt(L[1], /carrello/), due1: wt(L[1], /^due/), qua: wt(L[1], /quasi/), pas: wt(L[1], /passa/),
    due: wt(L[2], /Due/), chi: wt(L[2], /chiama/), dis: wt(L[2], /disdire/), pal: wt(L[2], /palestra/), tel: wt(L[2], /telefono/), per: wt(L[2], /perderti/), off: wt(L[2], /offrono/), sco: wt(L[2], /sconto/),
    tre3: wt(L[3], /Tre/), imp3: wt(L[3], /importante/), apr: wt(L[3], /apri/), bud: wt(L[3], /Buddy/), cod: wt(L[3], /codice/),
    tr4: wt(L[4], /trenta/), ac4: wt(L[4], /acquisto/), die: wt(L[4], /dieci/), crt: wt(L[4], /carta/), arr: wt(L[4], /arrivano/), b50: wt(L[4], /cinquanta/),
    ami: wt(L[5], /amico/), cd5: wt(L[5], /codice/), alt: wt(L[5], /altri/), cen: wt(L[5], /cento/), pro: wt(L[6], /promo/), ven: wt(L[6], /venti/) };
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .12) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, 1080, 1920);
    const lt = t - L[i].t0; cam(1 + .02 * Math.exp(-Math.max(0, lt) * 5)); bgL(t);
    if (i === 0) { cam(lerp(1.12, 1, ease(clamp(t / .5)))); bgL(t); emoji('⏰', 540, 230 + Math.abs(Math.sin(t * 7)) * -16, 130, clamp(t / .2), Math.sin(t * 30) * .12 * clamp(1 - t / 1.5));
      title(['RISPARMIA', 'NEL [2027]'], 540, 470, 130, clamp((t - .05) / .3));
      [0, 1, 2].forEach(k => lockCard(k + 1, 760 + k * 160, clamp((t - T.tre + .1 - k * .12) / .3), false, '', k === 2 && t > T.ult - .1, t));
      if (t > T.ult - .1) banner("L'ULTIMA È LA PIÙ IMPORTANTE", 540, 1215, 50, clamp((t - T.ult + .1) / .35), -.04);
      [['💰', 140, 680], ['🎉', 950, 640], ['🐷', 120, 1180], ['💸', 960, 1240]].forEach(([e, x, y], k) => floaty(e, x, y, 84, t, k, clamp((t - .3 - k * .1) / .3))); }
    else if (i === 1) { numHead(1, 'REGOLA 48 ORE', clamp((t - T.uno + .1) / .3)); timerPill(t, T.q48, 540, 560, clamp((t - T.q48 + .1) / .3));
      const gone = t > T.qua - .05; card(540, 920, 760, 300, clamp((t - T.acq + .1) / .3), () => { emoji('👟', -240, 0, 150); txt('Sneakers', -120, -50, 56, gone ? '#b9b4ad' : NAVY, 'left'); txt('129,00 €', -120, 30, 60, gone ? '#b9b4ad' : RED, 'left', 'Inter', 700);
        if (t > T.car - .1) emoji('🛒', 290, -80, 80, clamp((t - T.car + .1) / .25)); if (gone) { const u = clamp((t - T.qua + .05) / .2); X.strokeStyle = RED; X.lineWidth = 12; X.beginPath(); X.moveTo(-330, 0); X.lineTo(-330 + 660 * u, 0); X.stroke(); } });
      if (t > T.due1 - .1) emoji('⏳', 975, 560, 90, clamp((t - T.due1 + .1) / .25), Math.sin(t * 4) * .2);
      if (gone) { banner('RISPARMIATI 129 €', 540, 1170, 60, clamp((t - T.pas + .05) / .3), -.04, GREEN, '#fff'); floaty('😌', 900, 860, 80, t, 2, clamp((t - T.pas) / .3)); } }
    else if (i === 2) { numHead(2, 'CHIAMA E DISDICI', clamp((t - T.due + .1) / .3));
      card(540, 560, 700, 170, clamp((t - T.chi + .1) / .3), () => { emoji('📞', -260, 0, 90, 1, Math.sin(t * 25) * .15); txt('Servizio clienti', -180, -26, 46, NAVY, 'left'); const s = Math.max(0, Math.floor((t - T.chi) * 9)); txt('00:' + String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'), -180, 38, 40, GREEN, 'left', 'Inter', 700); });
      bubble('Vorrei disdire.', 640, 790, clamp((t - T.dis + .1) / .25), true);
      [['🏋️', T.pal, 220], ['📱', T.tel, 400]].forEach(([e, t0, x]) => emoji(e, x, 800, 90, clamp((t - t0 + .05) / .25)));
      bubble('Aspetti! Le facciamo -30%', 470, 960, clamp((t - T.off + .1) / .25), false);
      if (t > T.sco - .1) banner('SCONTO PER RESTARE', 540, 1180, 66, clamp((t - T.sco + .1) / .3), -.04); }
    else if (i === 3) { const ph = t > T.apr - .3;
      if (!ph) { title(['LA PIÙ', '[IMPORTANTE]'], 540, 700, 120, clamp((t - T.tre3 + .1) / .3)); emoji('⭐', 540, 380, 150, clamp((t - T.tre3) / .3), Math.sin(t * 3) * .2); [['✨', 180, 540], ['✨', 900, 900]].forEach(([e, x, y], k) => floaty(e, x, y, 80, t, k)); }
      else { numHead(3, 'LA PIÙ IMPORTANTE', 1, 280); const pa = ease(clamp((t - T.apr + .3) / .35)); phone(540, lerp(2100, 800, pa), 1.05, (w, hh) => codeScreen(w, hh, t, T.cod, CODE), -.03);
        if (t > T.cod + CODE.length * .055) check(800, 580, 1.2, clamp((t - T.cod - CODE.length * .055) / .25)); } }
    else if (i === 4) { const got = t > T.b50 - .05;
      if (!got) { calendar(300, 620, 1.1, clamp((t - T.tr4 + .15) / .3), 'ENTRO', '30', -.05); txt('GIORNI', 300, 860, 50, NAVY);
        card(760, 640, 440, 360, clamp((t - T.ac4 + .1) / .3), () => { emoji('💳', 0, -70, 130, 1, -.1); txt('ACQUISTO', 0, 60, 52, NAVY); txt('≥ 10 €', 0, 130, 64, BLUE, 'center', 'Inter', 700); if (t > T.crt) check(160, -130, 1, clamp((t - T.crt) / .25)); }, .04); }
      else { coinFall(t, T.b50, 22); pop(clamp((t - T.b50 + .05) / .3), 540, 620, () => { txt('50 €', 0, 0, 300, NAVY); txt('di bonus', 0, 190, 80, BLUE); }); floaty('🎉', 180, 380, 110, t, 1); floaty('💰', 900, 900, 110, t, 2); } }
    else if (i === 5) { [[300, T.cd5 - .1, '🙋‍♂️'], [780, T.alt - .05, '🙋‍♀️']].forEach(([x, t0, e], k) => { card(x, 640, 400, 400, clamp((t - T.ami + .1 - k * .15) / .3), () => { emoji(e, 0, -40, 160); if (t > t0) pop(clamp((t - t0) / .25), 0, 130, () => { X.fillStyle = GREEN; X.beginPath(); X.roundRect(-120, -42, 240, 84, 42); X.fill(); txt('+50 €', 0, 4, 52, '#fff', 'center', 'Inter', 700); }); }, (k - .5) * .08); });
      txt('per ogni amico', 540, 340, 70, NAVY); if (t > T.cen - .15) banner('FINO A 100 €', 540, 1060, 90, clamp((t - T.cen + .15) / .3), -.04); }
    else if (i === 6) { txt('PROMO VALIDA', 540, 380, 96, NAVY); txt('FINO AL', 540, 490, 96, NAVY); calendar(540, 850, 1.3, clamp((t - T.ven + .15) / .3), 'GENNAIO', '20', .04); floaty('⏰', 860, 1050, 100, t, 3, clamp((t - T.ven) / .3)); }
    else { title(['RISPARMIA', 'NEL [2027]'], 540, 470, 130, 1); dmEnd(t, L[7].t0 - .1); }
    X.setTransform(SC, 0, 0, SC, 0, 0); [1, 2, 3].forEach(k => swipe(t, L[k].t0 - .26)); if (i < 7) capPill(t, G, KEY, 1400);
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(0, 'zap'); at(.02, 'boom'); for (let k = 0; k < 6; k++) at(.05 + k * .12, 'tick'); at(.3, 'pop'); [0, 1, 2].forEach(k => at(T.tre - .1 + k * .12, 'pop')); at(T.ult - .1, 'riser'); at(T.ult + .2, 'shine'); at(T.imp, 'swoosh');
  [1, 2, 3].forEach(k => at(L[k].t0 - .26, 'whoosh')); at(L[4].t0 - .1, 'swoosh'); at(L[5].t0 - .1, 'swoosh'); at(L[6].t0 - .1, 'swoosh');
  at(T.uno - .1, 'pop'); at(T.q48 - .1, 'pop'); for (let k = 0; k < 10; k++) at(T.q48 + k * .25, 'tick'); at(T.acq - .1, 'pop'); at(T.car - .1, 'click'); at(T.due1, 'pop'); at(T.qua - .05, 'slash'); at(T.pas, 'ok'); at(T.pas + .05, 'cash');
  at(T.due - .1, 'pop'); at(T.chi - .1, 'buzz'); at(T.chi + .3, 'buzz'); at(T.dis - .1, 'pop'); at(T.pal, 'tap'); at(T.tel, 'tap'); at(T.off - .1, 'ding'); at(T.sco - .1, 'shine'); at(T.sco, 'cash');
  at(T.tre3 - .1, 'riser'); at(T.tre3 + .1, 'shine'); at(T.apr - .3, 'swoosh'); at(T.bud, 'ding'); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + CODE.length * .055, 'ok');
  at(T.tr4 - .15, 'pop'); at(T.ac4 - .1, 'pop'); at(T.crt, 'ok'); at(T.crt + .05, 'cash'); at(T.b50 - .1, 'riser'); at(T.b50, 'boom'); at(T.b50 + .05, 'cash'); at(T.b50 + .3, 'coins');
  at(T.ami - .1, 'pop'); [T.cd5 - .1, T.alt - .05].forEach(x => { at(x, 'pop'); at(x + .1, 'coin'); }); at(T.cen - .15, 'shine'); at(T.ven - .15, 'stamp'); at(L[7].t0, 'ok');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'", "900 40px 'Mont'", "700 40px 'Inter'", "40px 'Noto Color Emoji'"].map(f => document.fonts.load(f, '⭐a'))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
