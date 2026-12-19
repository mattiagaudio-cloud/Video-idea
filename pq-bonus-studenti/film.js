// "Cinquanta euro di bonus per studenti? Resta fino alla fine per sapere come riscattarli." — motion graphics, no characters:
// a giant 50 € slams in with a graduation cap and coin burst, a retention progress bar with a lock runs along the top; Buddy is
// named in the 2nd line (app of a bank, valid for every adult resident in Italy → "anche per te" check); step 1 code typed on the
// phone; step 2 calendar 30 days + card tap on the POS (10 €); +50 € counter with rays and coin rain; friend network +50 € each up
// to 100 €; calendar 20 GENNAIO 2027; the lock opens → "Vuoi il tutorial completo? Scrivimi."
import { clamp, lerp, back, X, SC, A, wt, CODE } from './kit.js';
import { capGroups, bigCaps, movimenti } from './caps.js';
import { ease, rr, phone, codeScreen, buddyHeader, pos, cardShape, coinRain2 } from './flat.js';
import { rays, sparkles, flash, coinBurst, speedLines, dmEnd } from './fx.js';
import { h, cam, bg, slam, chip, badge, counter, checklist, progress, calendarCard, wipe, grad, network, meter } from './mg.js';
function appHome(w, hh, t, t0) { buddyHeader(w, 'Buddy'); X.fillStyle = '#14101f'; X.font = "40px 'Lilita One'"; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText('Ciao!', 30, 210);
  rr(30, 260, w - 60, 170, 24, '#14101f', 0); X.fillStyle = '#f4c518'; X.font = "26px 'Lilita One'"; X.fillText('Saldo', 56, 300); X.fillStyle = '#fff'; X.font = "700 54px 'JB Mono'"; X.fillText('0,00 €', 56, 370);
  ['Carta', 'Invita', 'Movimenti'].forEach((s, k) => { rr(30 + k * 92 + k * 4, 470, 86, 86, 20, '#f4f4f6', 0); X.fillStyle = '#55556a'; X.font = "18px 'Lilita One'"; X.textAlign = 'center'; X.fillText(s, 73 + k * 96, 590); X.textAlign = 'left'; }); }
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL);
  const KEY = /^(cinquanta|bonus|studenti|fine|riscattarli|Buddy|banca|maggiorenni|Italia|te|codice|amico|trenta|acquisto|dieci|carta|spesa|amico|cento|promo|gennaio|duemilaventisette|tutorial|scrivimi)$/i;
  const T = { cin: wt(L[0], /Cinquanta/), stu: wt(L[0], /studenti/), res: wt(L[0], /Resta/), fin: wt(L[0], /fine/), ris: wt(L[0], /riscattarli/),
    bud: wt(L[1], /Buddy/), ban: wt(L[1], /banca/), tut: wt(L[1], /tutti/), mag: wt(L[1], /maggiorenni/), ita: wt(L[1], /Italia/), qui: wt(L[1], /Quindi/), te: wt(L[1], /^te/),
    pri: wt(L[2], /Primo/), sca: wt(L[2], /scarichi/), cod: wt(L[2], /codice/), sec: wt(L[3], /Secondo/), tre: wt(L[3], /trenta/), acq: wt(L[3], /acquisto/), die: wt(L[3], /dieci/), car: wt(L[3], /carta/), spe: wt(L[3], /spesa/),
    arr: wt(L[4], /arrivano/), b50: wt(L[4], /cinquanta/), fin5: wt(L[5], /finisce/), ami: wt(L[5], /amico/), isc: wt(L[5], /iscrive/), alt: wt(L[5], /altri/), cen: wt(L[5], /cento/),
    pro: wt(L[6], /promo/), ven: wt(L[6], /venti/), gen: wt(L[6], /gennaio/), end: L[7].t0 };
  const FT = k => k === 0 ? T.isc - .05 : T.alt - .05;
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .12) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, 1080, 1920);
    const lt = t - L[i].t0, pulse = 1 + .025 * Math.exp(-lt * 6);
    if (i === 0) { cam(lerp(1.25, 1, ease(clamp(t / .5))) * pulse, 0, 0, Math.sin(t * 2) * .01); bg(t, '#2a0b5e', '#0b0420', '200,120,255');
      const a50 = clamp((t - .05) / .3); rays(540, 700, a50 * .6, t, '255,210,80'); coinBurst(t, .2, 540, 700, 22);
      slam('50 €', 540, 680, 330, a50, '#f4c518'); grad(700, lerp(-300, 470, back(clamp((t - T.stu + .25) / .35), 1.6)), .9, .25 + Math.sin(t * 3) * .04);
      slam('BONUS STUDENTI', 500, 980, 108, clamp((t - T.stu + .2) / .25), '#fff', '#14101f', -.03); slam('?', 990, 960 + Math.sin(t * 8) * 10, 200, clamp((t - T.stu) / .25), '#ff3b6b', '#14101f', .2);
      if (t > T.res - .1) chip('RESTA FINO ALLA FINE', 540, 1250, A(t, T.res - .1, .3), '#ff3b6b', '#fff', 60, -.02);
      if (t < .18) flash(1 - t / .18, '255,230,150'); }
    else if (i === 1) { cam(pulse); bg(t, '#1d1340', '#0c0a1e', '244,197,24'); const pa = ease(clamp((t - L[1].t0 + .1) / .4));
      phone(lerp(1400, 540, pa), lerp(1000, 760, ease(clamp((t - T.mag + .3) / .4))), lerp(1.15, .8, ease(clamp((t - T.mag + .3) / .4))), (w, hh) => appHome(w, hh, t, L[1].t0), lerp(.3, -.05, pa));
      if (t > T.bud) sparkles(t, T.bud, 540, 700, 300, 400, 10, 1, 3);
      if (t > T.ban - .1 && t < T.mag - .3) chip("L'APP DI UNA BANCA", 540, 1380, A(t, T.ban - .1, .25), '#f4c518', '#14101f', 60);
      if (t > T.mag - .3) checklist(t, [['MAGGIORENNE', T.mag + .1], ['RESIDENTE IN ITALIA', T.ita + .05], ['STUDENTE? ANCHE TU', T.te - .15]], 540, 1270, clamp((t - T.mag + .3) / .3)); }
    else if (i === 2) { cam(pulse); bg(t, '#0b3d2e', '#04140f', '47,227,127'); badge(1, 180, 330, clamp((t - T.pri + .1) / .25)); slam('PRIMO PASSO', 590, 330, 110, clamp((t - T.pri) / .25), '#fff', '#14101f', -.04);
      const pa = ease(clamp((t - T.sca + .2) / .4)); phone(540, lerp(2300, 980, pa), 1.2, (w, hh) => codeScreen(w, hh, t, T.cod, CODE), -.04);
      if (t > T.cod + CODE.length * .055) { sparkles(t, T.cod + CODE.length * .055, 540, 1000, 320, 420, 12, 1, 5); chip('CODICE AMICO ✓', 540, 1480, A(t, T.cod + CODE.length * .055, .25), '#2fe37f', '#14101f', 60); } }
    else if (i === 3) { const ok = t > T.car; cam(pulse * (ok ? 1 + .04 * Math.exp(-(t - T.car) * 5) : 1)); bg(t, '#4a1d0a', '#140703', '255,140,60'); badge(2, 180, 330, clamp((t - T.sec + .1) / .25)); slam('SECONDO PASSO', 610, 330, 100, clamp((t - T.sec) / .25), '#fff', '#14101f', -.04);
      if (t < T.acq - .1) calendarCard(540, 900, 1.2, (t - T.tre + .15) / .3, 'ENTRO', '30', 'GIORNI');
      else { const pa = ease(clamp((t - T.acq + .1) / .35)); pos(lerp(1300, 640, pa), 960, 1.05, ok ? 'ok' : 'wait', '10,00 €', 'ACQUISTO');
        const ca = ease(clamp((t - T.car + .45) / .4)); X.save(); X.translate(lerp(-200, 470, ca), lerp(1400, 1000, ca)); X.rotate(lerp(-.6, -.25, ca)); cardShape('buddy', 1.6); X.restore();
        if (ok) { coinBurst(t, T.car, 640, 820, 16); sparkles(t, T.car, 640, 900, 300, 300, 10, 1, 9); speedLines(640, 900, .5 * clamp(1 - (t - T.car) / .6), t); }
        if (t > T.die - .1) chip('ALMENO 10 €', 540, 470, A(t, T.die - .1, .25), '#f4c518', '#14101f', 64); if (t > T.spe - .15) chip('ANCHE SOLO LA SPESA', 540, 1440, A(t, T.spe - .15, .25), '#fff', '#14101f', 54, .03); } }
    else if (i === 4) { const got = t > T.b50 - .05; cam(pulse * (got ? 1 + .05 * Math.exp(-(t - T.b50) * 4) : 1)); bg(t, '#0b4a2a', '#03170c', '47,227,127');
      if (got) { rays(540, 640, clamp((t - T.b50) / .3) * .8, t, '120,255,160'); coinRain2(t, T.b50, 34); flash(.5 * clamp(1 - (t - T.b50) / .25)); }
      counter(t, T.b50 - .05, .5, 0, 50, 540, 640, 300); if (t > T.arr - .1) movimenti(t, T.arr, T.b50 + .25, A(t, T.arr - .1, .35), 1000, 'Bonus benvenuto', '+50,00 €', 'Spesa'); }
    else if (i === 5) { cam(pulse * .98); bg(t, '#1a1a4a', '#07071c', '120,160,255'); network(t, FT, 2, T.cen);
      if (t < T.ami - .1) slam('NON FINISCE QUI', 540, 330, 110, clamp((t - T.fin5 + .15) / .25), '#f4c518', '#14101f', -.03);
      const v = (t > FT(0) ? 50 : 0) + (t > FT(1) ? 50 : 0); meter(t, T.cen, v, 100, 1520, clamp((t - FT(0)) / .3)); if (t > T.cen - .1) { sparkles(t, T.cen - .1, 540, 1520, 420, 60, 12, 1, 2); } }
    else if (i === 6) { cam(pulse); bg(t, '#5a0d1a', '#1a0308', '255,80,100'); chip('PROMO VALIDA FINO AL', 540, 420, A(t, T.pro - .1, .3), '#fff', '#14101f', 60);
      calendarCard(540, 960, 1.35, (t - T.ven + .15) / .3, 'GENNAIO', '20', '2027', -.03); if (t > T.ven) sparkles(t, T.ven, 540, 960, 300, 300, 10, 1, 6); }
    else { cam(1); bg(t, '#2a0b5e', '#0b0420', '200,120,255'); slam('50 €', 540, 700, 330, 1, '#f4c518'); dmEnd(t, L[7].t0 - .1); }
    X.setTransform(SC, 0, 0, SC, 0, 0);
    for (let k = 1; k < L.length; k++) wipe(t, L[k].t0 - .28, ['#f4c518', '#2fe37f', '#ff8c3c', '#2fe37f', '#8aa0ff', '#ff3b6b', '#f4c518'][k - 1]);
    progress(t, T.end, T.end - .1, clamp((t - T.res + .2) / .3), t < T.end ? 'COME RISCATTARLI →' : '');
    if (i < 7) bigCaps(t, G, KEY, 1700, 120);
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(0, 'zap'); at(.05, 'boom'); at(.2, 'coin'); at(T.stu - .25, 'swoosh'); at(T.stu - .2, 'thud'); at(T.stu, 'boing'); at(T.res - .1, 'riser'); at(T.res + .2, 'pop');
  L.slice(1).forEach(l => at(l.t0 - .28, 'whoosh'));
  at(T.bud, 'shine'); at(T.ban - .1, 'pop'); at(T.mag + .1, 'ok'); at(T.ita + .05, 'ok'); at(T.te - .15, 'ding');
  at(T.pri - .1, 'stamp'); at(T.sca - .2, 'swoosh'); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + CODE.length * .055, 'ding');
  at(T.sec - .1, 'stamp'); at(T.tre - .15, 'pop'); at(T.acq - .1, 'swoosh'); at(T.die - .1, 'pop'); at(T.car, 'ok'); at(T.car + .05, 'cash'); at(T.spe - .15, 'pop');
  at(T.arr - .1, 'notif'); at(T.b50 - .1, 'riser'); at(T.b50, 'boom'); at(T.b50 + .05, 'cash'); at(T.b50 + .3, 'coin'); at(T.fin5 - .15, 'thud');
  [0, 1].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.cen - .1, 'shine');
  at(T.pro - .1, 'pop'); at(T.ven - .15, 'stamp'); at(T.end - .1, 'ok');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
