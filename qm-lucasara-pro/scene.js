// Luca & Sara at the pump — one continuous night gas-station set: canopy, two lanes, cars driving in, hoses in the tanks,
// a camera that travels between Luca's lane (left) and Sara's lane (right). Overlays live in screen space.
import { X, SC, CODE, clamp, lerp, eo, back, hash, TAU, P, sp, fade, tx, tw, box, glow, grp, popIn, slideIn, bg, grainFx, vignette, glass, shine, pill, odo, count,
  coin3, coinRain, burst, peopleGrid, gridTimes, sparkles, bills, phone, bankCard, nfc, pump, toast, ring, check, stopSign, person, nameChip, groups, caption, dmEnd, eio, hexA } from './motion.js';
const KEY = /^(fermo|così|perdi|soldi|dieci|guadagnato|quaranta|carta|buddy|codice|nuova|risultato|cinquanta|pagata|tasca|finita|amico|cento|indovina|pieno|fare|scrivimi)$/i;
const wt = (l, re, k = 0) => { const m = l.words.filter(w => re.test(w.w)); return (m[k] || m[0] || l.words[0]).t0; };
const GY = 1250;                                   // ground line (world)
const LANE = { Luca: { pump: 400, car: 760, dir: 1, who: 820, cap: 530, col: ['#4f8dff', '#2350c4'] }, Sara: { pump: 1760, car: 1400, dir: -1, who: 1340, cap: 1630, col: ['#ff7aa8', '#c93a70'] } };
const eur = v => v.toFixed(2).replace('.', ',') + ' €';

function car(x, col, dir, spin, lights = 1) { X.save(); X.translate(x, GY); X.scale(dir, 1);
  X.fillStyle = 'rgba(0,0,0,.45)'; X.beginPath(); X.ellipse(0, -4, 320, 26, 0, 0, TAU); X.fill();
  const g = X.createLinearGradient(0, -270, 0, -50); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]); X.fillStyle = g;
  X.beginPath(); X.moveTo(-285, -62); X.lineTo(-290, -150); X.quadraticCurveTo(-286, -178, -250, -182); X.lineTo(-175, -186); X.lineTo(-120, -268); X.quadraticCurveTo(-110, -276, -90, -276);
  X.lineTo(80, -276); X.quadraticCurveTo(100, -276, 112, -266); X.lineTo(178, -188); X.lineTo(262, -172); X.quadraticCurveTo(296, -160, 292, -110); X.lineTo(290, -62); X.closePath(); X.fill();
  const wg = X.createLinearGradient(0, -262, 0, -192); wg.addColorStop(0, '#2a3550'); wg.addColorStop(1, '#0f1424'); X.fillStyle = wg;
  X.beginPath(); X.moveTo(-108, -258); X.lineTo(-20, -258); X.lineTo(-20, -196); X.lineTo(-156, -196); X.closePath(); X.fill(); X.beginPath(); X.moveTo(-4, -258); X.lineTo(96, -258); X.lineTo(150, -196); X.lineTo(-4, -196); X.closePath(); X.fill();
  X.fillStyle = 'rgba(255,255,255,.18)'; X.beginPath(); X.moveTo(-90, -254); X.lineTo(-60, -254); X.lineTo(-100, -200); X.lineTo(-130, -200); X.closePath(); X.fill();
  X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = 4; X.beginPath(); X.moveTo(-275, -150); X.lineTo(270, -142); X.stroke();
  X.strokeStyle = 'rgba(0,0,0,.25)'; X.lineWidth = 3; X.beginPath(); X.moveTo(-12, -190); X.lineTo(-16, -70); X.moveTo(150, -186); X.lineTo(160, -80); X.stroke(); box(20, -132, 34, 8, 4, 'rgba(0,0,0,.35)'); box(-150, -132, 34, 8, 4, 'rgba(0,0,0,.35)');
  X.fillStyle = 'rgba(0,0,0,.35)'; X.beginPath(); X.arc(-230, -128, 15, 0, TAU); X.fill();
  glow('#ffe9a8', 40 * lights, () => { X.fillStyle = '#fff4c8'; X.beginPath(); X.ellipse(280, -136, 12, 18, 0, 0, TAU); X.fill(); }); glow('#ff3344', 30, () => { X.fillStyle = '#ff3344'; X.fillRect(-292, -160, 10, 34); });
  for (const wx of [-180, 180]) { X.fillStyle = 'rgba(0,0,0,.6)'; X.beginPath(); X.arc(wx, -62, 70, Math.PI, TAU); X.fill(); X.fillStyle = '#121218'; X.beginPath(); X.arc(wx, -56, 58, 0, TAU); X.fill();
    const rg = X.createRadialGradient(wx - 8, -64, 4, wx, -56, 34); rg.addColorStop(0, '#f2f4f8'); rg.addColorStop(1, '#8b93a3'); X.fillStyle = rg; X.beginPath(); X.arc(wx, -56, 34, 0, TAU); X.fill();
    X.strokeStyle = '#5b6273'; X.lineWidth = 5; for (let k = 0; k < 5; k++) { const a = spin + k * TAU / 5; X.beginPath(); X.moveTo(wx, -56); X.lineTo(wx + Math.cos(a) * 30, -56 + Math.sin(a) * 30); X.stroke(); } }
  X.restore(); }
function hose(px, cx, flow, t, col = P.mint) { const x0 = px + Math.sign(cx - px) * 120, y0 = 1010, x1 = cx, y1 = GY - 128; X.save(); X.strokeStyle = '#1d1b26'; X.lineWidth = 16; X.lineCap = 'round';
  const mx = (x0 + x1) / 2; X.beginPath(); X.moveTo(x0, y0); X.bezierCurveTo(x0 + Math.sign(cx - px) * 20, y0 + 220, mx, y1 + 150, x1, y1); X.stroke();
  if (flow) for (let k = 0; k < 5; k++) { const u = ((t * 1.4 + k / 5) % 1), it = 1 - u; const bx = it ** 3 * x0 + 3 * it * it * u * (x0 + Math.sign(cx - px) * 20) + 3 * it * u * u * mx + u ** 3 * x1, by = it ** 3 * y0 + 3 * it * it * u * (y0 + 220) + 3 * it * u * u * (y1 + 150) + u ** 3 * y1;
    glow(col, 20, () => { X.fillStyle = col; X.beginPath(); X.arc(bx, by, 6, 0, TAU); X.fill(); }); }
  box(x1 - 34, y1 - 16, 52, 32, 10, '#2b2838'); X.restore(); }
function set(t, st) {
  const sky = X.createLinearGradient(0, -1500, 0, GY); sky.addColorStop(0, '#05061a'); sky.addColorStop(.6, '#1d1150'); sky.addColorStop(1, '#3a1d5e'); X.fillStyle = sky; X.fillRect(-1200, -2500, 4600, GY + 2500);
  for (let k = 0; k < 80; k++) { X.fillStyle = `rgba(255,255,255,${.2 + .5 * Math.abs(Math.sin(t * 1.2 + k))})`; X.fillRect(-900 + hash(k) * 4000, -1400 + hash(k + 40) * 1700, 3, 3); }
  for (let k = 0; k < 44; k++) { const x = -1000 + k * 95, h = 180 + hash(k + 3) * 420; X.fillStyle = k % 2 ? '#150f33' : '#1a1340'; X.fillRect(x, GY - h, 92, h);
    for (let j = 0; j < 14; j++) if (hash(k * 31 + j) > .55) { X.fillStyle = `rgba(255,214,120,${.3 + .4 * hash(k + j)})`; X.fillRect(x + 14 + (j % 3) * 24, GY - h + 24 + Math.floor(j / 3) * 46, 12, 20); } }
  const gr = X.createLinearGradient(0, GY, 0, GY + 1500); gr.addColorStop(0, '#24213a'); gr.addColorStop(1, '#0a0912'); X.fillStyle = gr; X.fillRect(-1200, GY, 4600, 3000);
  for (const lx of [540, 1620]) { const rg = X.createRadialGradient(lx, GY + 60, 0, lx, GY + 60, 700); rg.addColorStop(0, 'rgba(190,220,255,.28)'); rg.addColorStop(1, 'rgba(190,220,255,0)'); X.fillStyle = rg; X.fillRect(lx - 800, GY, 1600, 900); }
  X.fillStyle = 'rgba(255,255,255,.14)'; for (let x = -1000; x < 3200; x += 260) X.fillRect(x, GY + 330, 150, 14);
  for (const lx of [540, 1620]) { const cg = X.createLinearGradient(0, 430, 0, GY); cg.addColorStop(0, 'rgba(200,230,255,.22)'); cg.addColorStop(1, 'rgba(200,230,255,0)'); X.fillStyle = cg; X.beginPath(); X.moveTo(lx - 380, 430); X.lineTo(lx + 380, 430); X.lineTo(lx + 620, GY); X.lineTo(lx - 620, GY); X.fill(); }
  box(1050, 420, 60, GY - 420, 10, '#2c2846'); box(-90, 420, 60, GY - 420, 10, '#2c2846'); box(2190, 420, 60, GY - 420, 10, '#2c2846');
  const fg = X.createLinearGradient(0, 300, 0, 430); fg.addColorStop(0, '#f6f4ff'); fg.addColorStop(1, '#c9c3e6'); box(-400, 300, 2960, 130, 0, fg); glow(P.mint, 40, () => box(-400, 418, 2960, 12, 0, P.mint));
  for (let x = -360; x < 2560; x += 120) glow('#fff', 20, () => box(x, 432, 60, 8, 4, '#fff'));
  for (const lx of [540, 1620]) { tx('SELF SERVICE · 24H', lx, 362, 58, '#2b2350', 'Anton'); }
  for (const nm of ['Luca', 'Sara']) { const L = LANE[nm]; box(L.pump - 150, GY - 10, 300, 40, 10, '#3a3556'); for (let k = 0; k < 6; k++) box(L.pump - 150 + k * 50, GY + 18, 25, 12, 0, '#ffc94d'); }
  for (const nm of ['Luca', 'Sara']) { const L = LANE[nm], s = st[nm]; if (!s.car) continue;
    const cx = s.carX ?? L.car; if (s.person) person(L.who + (s.carX != null ? cx - L.car : 0), 860 + (1 - clamp(s.person)) * 300, .95, nm, s.mood, t, { grey: s.grey, tear: s.tear });
    car(cx, L.col, L.dir, s.spin || 0, 1); }
  for (const nm of ['Luca', 'Sara']) { const L = LANE[nm], s = st[nm]; pump(L.pump, 1000, .85, s.disp || '0,00 €', { noHose: true, ...(s.pcol || {}) }); if (s.car && (s.carX == null || Math.abs(s.carX - L.car) < 2)) hose(L.pump, L.cap, s.flow, t, s.flowCol); }
  X.save(); X.translate(0, 2 * GY + 40); X.scale(1, -1); X.globalAlpha = .2; X.filter = 'blur(3px)';
  for (const nm of ['Luca', 'Sara']) { const L = LANE[nm], s = st[nm]; pump(L.pump, 1000, .85, s.disp || '0,00 €', { noHose: true, ...(s.pcol || {}) }); if (s.car) car(s.carX ?? L.car, L.col, L.dir, s.spin || 0, 0); }
  X.restore(); const fd = X.createLinearGradient(0, GY + 40, 0, GY + 700); fd.addColorStop(0, 'rgba(10,9,18,0)'); fd.addColorStop(1, 'rgba(10,9,18,.9)'); X.fillStyle = fd; X.fillRect(-1200, GY + 40, 4600, 3000);
  X.fillStyle = 'rgba(255,255,255,.1)'; for (let x = -1000; x < 3200; x += 260) X.fillRect(x, GY + 330, 150, 14);
}
fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = groups(TL), w = (i, re, k) => wt(L[i], re, k);
  const S = { fermo: w(0, /FERMO/), non: w(0, /Non/), cosi: w(0, /così/), perdi: w(0, /perdi/), luca: w(1, /Luca/), sara: w(1, /Sara/), dieci: w(1, /dieci/), ma: w(1, /^ma$/), guad: w(1, /guadagnato/), q1: w(1, /QUARANTA/),
    carta1: w(2, /carta/), d2: w(2, /dieci/), end2: L[2].t1, apre: w(3, /apre/), buddy: w(3, /Buddy/), cod: w(3, /codice/), paga: w(3, /paga/), carta2: w(3, /carta/),
    ris: w(4, /Risultato/), arr: w(4, /arrivano/), c50: w(4, /cinquanta/), pag: w(4, /pagata/), q2: w(4, /QUARANTA/), tas: w(4, /tasca/),
    fin: w(5, /finita/), amico: w(5, /amico/), alt: w(5, /altri/), cen: w(5, /cento/), ind: w(5, /Indovina/), pieno: w(5, /pieno/) };
  const typed = S.cod + CODE.length * .06;
  const MOVES = [[L[1].t0 - .25, .9, [1080, 900, .61]], [S.guad - .35, .7, [1500, 880, 1]], [L[2].t0 - .25, .7, [660, 880, 1]], [L[3].t0 - .25, .7, [1500, 880, 1]], [L[4].t0 - .2, 1, [1520, 890, 1.04]],
    [L[5].t0 - .2, .8, [1500, 900, .86]], [S.ind - .25, .8, [1080, 900, .61]]];
  function camAt(t) { let c = [660, 900, 1.16]; for (const [t0, d, to] of MOVES) { if (t < t0) break; const u = eio((t - t0) / d); c = c.map((v, k) => lerp(v, to[k], u)); } return [c[0] + Math.sin(t * .7) * 6, c[1] + Math.cos(t * .5) * 5, c[2]]; }
  let CAM = [0, 0, 1]; const ws = (x, y) => [(x - CAM[0]) * CAM[2] + 540, (y - CAM[1]) * CAM[2] + 960];
  function state(t) {
    const arrS = eo(clamp((t - S.sara + .7) / 1.1)), lucaPaid = t > S.carta1 + .35, saraPaid = t > S.carta2 + .3;
    const Luca = { car: 1, person: 1, mood: t < S.ma ? 'neutral' : t < L[2].t0 - .2 ? 'shock' : t < S.d2 - .1 ? 'neutral' : t < L[3].t0 ? 'sad' : t < S.ind ? 'sad' : 'shock', grey: t > S.ma + .3 && t < L[2].t0 - .3,
      tear: t > S.end2 && t < L[3].t0, flow: t < S.fermo || (t > S.dieci && t < S.dieci + 1.2), disp: lucaPaid ? '-10,00 €' : t < L[1].t0 ? '10,00 €' : eur(count(t, S.dieci, 1.1, 0, 10)), pcol: lucaPaid ? { col: '#ff5d73', head: '#ff5d73', head2: '#d4152c' } : {} };
    const Sara = { car: t > S.sara - .8 ? 1 : 0, carX: arrS < 1 ? lerp(2900, LANE.Sara.car, arrS) : null, spin: -(1 - arrS) * 30, person: clamp((t - S.sara - .35) / .35),
      mood: t < S.guad ? 'happy' : t < S.q1 + .1 ? 'happy' : t < L[3].t0 ? 'cool' : t < S.tas - .2 ? 'happy' : 'cool', flow: t > S.dieci && t < S.dieci + 1.2, flowCol: P.mint,
      disp: t < S.dieci ? '0,00 €' : t < L[4].t0 - .2 ? (saraPaid ? 'PAGATO ✓' : eur(count(t, S.dieci, 1.1, 0, 10))) : t < S.c50 - .1 ? '-10,00 €' : t < S.q2 - .2 ? '+50,00 €' : '+40,00 €',
      pcol: t > L[4].t0 - .2 ? (t < S.c50 - .1 ? { col: '#ff5d73' } : t < S.q2 - .2 ? { col: P.mint } : { col: P.gold }) : {} };
    return { Luca, Sara }; }
  function render(t) { X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    CAM = camAt(t); const sh = Math.max(0, 1 - Math.abs(t - S.fermo) * 3) * 24 + Math.max(0, 1 - Math.abs(t - S.q2) * 4) * 10;
    X.save(); X.translate(540 + (hash(Math.floor(t * 30)) - .5) * sh, 960 + (hash(Math.floor(t * 30) + 7) - .5) * sh); X.scale(CAM[2], CAM[2]); X.translate(-CAM[0], -CAM[1]);
    const st = state(t); set(t, st);
    // world-space actions
    if (i === 0) { const cy = 1060 + Math.sin(t * 20) * (t > S.fermo ? 6 : 0); bankCard(540, cy, .55, -.25, 'old', '', 0); }
    if (i === 2 || (i === 3 && t < L[3].t0 + .3)) { const ap = eo(clamp((t - S.carta1 + .25) / .5)); if (t > S.carta1 - .25) bankCard(lerp(880, 450, ap), lerp(930, 1060, ap), .55, lerp(.3, -.25, ap), 'old', '', 0); nfc(t, S.carta1 + .3, 400, 900, '#fff');
      if (t > S.d2 - .1) bills(t, S.d2, 820, 760, 9, -1); }
    if (i === 3 && t > S.paga - .3) { const ap = eo(clamp((t - S.carta2 + .35) / .5)); bankCard(lerp(1320, 1710, ap), lerp(930, 1060, ap), .55, lerp(-.3, .25, ap), 'new', 'Buddy', (t - S.carta2) / 1); nfc(t, S.carta2 + .15, 1760, 900, P.mint); }
    X.restore();
    // screen-space overlays
    if (i === 0) { const fl = Math.max(0, 1 - (t - S.fermo) * 2.5); if (fl > 0) { X.fillStyle = `rgba(255,40,60,${.45 * fl})`; X.fillRect(0, 0, 1080, 1920); }
      X.fillStyle = 'rgba(40,0,10,.25)'; X.fillRect(0, 0, 1080, 1920);
      const k = sp(t, S.fermo - .05, 11, .38); grp(540, 300, lerp(3, 1, clamp(k)), lerp(-.5, -.08, clamp(k)), clamp(k * 3), () => stopSign(0, 0, 190, 0));
      popIn(t, S.non - .1, 540, 1340, () => { X.save(); X.lineWidth = 14; X.strokeStyle = 'rgba(10,6,20,.85)'; X.lineJoin = 'round'; X.font = "84px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.strokeText('NON FARE BENZINA COSÌ!', 0, 0); X.restore(); tx('NON FARE BENZINA COSÌ!', 0, 0, 84, '#fff', 'Anton'); }, -.03);
      if (t > S.perdi - .2) { const [bx, by] = ws(400, 900); bills(t, S.perdi - .1, bx, by, 9, 1); popIn(t, S.perdi - .1, 540, 1470, () => pill('PERDI SOLDI 💸', 0, 0, 64, P.red, '#fff', 'Anton'), -.05, .2); } }
    if (i === 1) { for (const nm of ['Luca', 'Sara']) { const [x, y] = ws(LANE[nm].who, 640); nameChip(nm.toUpperCase(), x, y, (t - (nm === 'Luca' ? S.luca : S.sara + .3) + .1) / .3, nm === 'Luca' ? '#7fb0ff' : '#ffa7c9'); }
      if (t > S.dieci - .1 && t < S.guad - .3) popIn(t, S.dieci - .1, 540, 1380, () => pill('10 € A TESTA ⛽', 0, 0, 60, '#fff', P.ink, 'Anton'), .03);
      if (t > S.q1 - .2) { const k = sp(t, S.q1 - .15, 9, .35); const [x] = ws(LANE.Sara.who, 0); grp(x + 60, 250, lerp(.3, 1, k), .05, k, () => { glow(P.mint, 60, () => box(-230, -100, 460, 200, 100, 'rgba(10,30,25,.92)')); X.strokeStyle = P.mint; X.lineWidth = 5; X.beginPath(); X.roundRect(-230, -100, 460, 200, 100); X.stroke();
          odo(count(t, S.q1 - .1, .7, 0, 40), 0, 4, 120, P.mint, { pre: '+', glowc: P.mint }); }); burst(t, S.q1, x + 60, 250, 40); const [sx, sy] = ws(LANE.Sara.who, 820); sparkles(t, sx, sy, 200, 200, 6, 3); } }
    if (i === 2) { if (t > S.d2 - .1) { const k = sp(t, S.d2 - .05, 9, .4); grp(540, 250, lerp(.4, 1, k), -.04, k, () => odo(count(t, S.d2, .6, 0, 10), 0, 0, 150, '#ff5d73', { pre: '-', glowc: '#ff5d73' })); }
      if (t > S.end2) popIn(t, S.end2 + .05, 540, 1400, () => pill('ANDATI… 👋', 0, 0, 60, 'rgba(255,255,255,.16)', '#fff', 'Anton'), .06); }
    if (i === 3) { const out = eo(clamp((t - S.paga + .3) / .4)); if (out < 1 && t > S.apre - .4) grp(760 + out * 700, 860, 1, 0, 1, () => slideIn(t, S.apre - .35, 0, 0, 0, 1100, () => phone(0, 0, .74, () => {
        const hg = X.createLinearGradient(0, -478, 0, -300); hg.addColorStop(0, '#2fe29a'); hg.addColorStop(1, '#14a96c'); box(-228, -478, 456, 190, 0, hg); tx('Buddy', 0, -360, 64, '#fff', 'Inter');
        tx('Apri il conto', -190, -220, 42, P.ink, 'Inter', 700, 'left'); tx('in pochi minuti, dall\'app', -190, -176, 24, '#9a9aa8', 'Inter', 700, 'left');
        tx('CODICE AMICO', -190, -90, 24, '#9a9aa8', 'Inter', 700, 'left'); const n = clamp(Math.floor((t - S.cod) / .06), 0, CODE.length);
        X.strokeStyle = n ? '#14a96c' : '#d0d0da'; X.lineWidth = 4; X.beginPath(); X.roundRect(-190, -60, 380, 90, 20); X.stroke(); tx(CODE.slice(0, n) + (n < CODE.length && (t * 3) % 1 < .5 ? '|' : ''), -170, -14, 34, P.ink, 'JB Mono', 700, 'left');
        if (n >= CODE.length) check(150, -15, 26, (t - typed) / .3); const pr = t > typed + .3; box(-190, 70, 380, 100, 50, pr ? '#14a96c' : '#c9c9d4'); tx('Continua', 0, 122, 36, '#fff', 'Inter');
        if (pr) { const u = clamp((t - typed - .3) / .5); X.save(); X.globalAlpha = 1 - u; X.fillStyle = '#fff'; X.beginPath(); X.arc(0, 120, u * 220, 0, TAU); X.fill(); X.restore(); } }), .5));
      if (t > S.carta2 + .2) { const [x, y] = ws(LANE.Sara.pump, 700); check(x, y, 60, (t - S.carta2 - .2) / .35); popIn(t, S.carta2 + .3, 540, 1400, () => pill('NUOVA CARTA ✓', 0, 0, 60, P.mint, P.ink, 'Anton'), -.03); } }
    if (i === 4) { toast(110, (t - S.arr + .25) / .35, 'Accredito ricevuto', 'Conto Buddy', '+50,00 €'); popIn(t, S.ris - .1, 540, 255, () => glow(P.gold, 50, () => tx('RISULTATO?', 0, 0, 100, P.gold, 'Anton')), -.04);
      if (t > S.c50 - .2) { const a = sp(t, S.c50 - .15); grp(540, 640, lerp(.6, 1, a), 0, a, () => { glass(-440, -110, 880, 220, 50);
        popIn(t, S.c50 - .1, -290, 0, () => tx('+50', 0, 0, 100, P.mint, 'Anton')); popIn(t, S.pag - .1, -90, 0, () => tx('−10', 0, 0, 100, '#ff5d73', 'Anton'));
        popIn(t, S.q2 - .25, 60, 0, () => tx('=', 0, 0, 90, '#fff', 'Anton')); if (t > S.q2 - .2) popIn(t, S.q2 - .15, 270, 0, () => { X.save(); X.shadowColor = hexA(P.gold, .9); X.shadowBlur = 50; tx('+40€', 0, 0, 120, P.gold, 'Anton'); X.restore(); }, .06, .2); }); }
      if (t > S.pag) popIn(t, S.pag, 540, 1400, () => pill('BENZINA PAGATA ✓', 0, 0, 56, '#1fbf74', '#fff', 'Anton'), -.03); if (t > S.q2) coinRain(t, S.tas - .2, 22, 6); }
    if (i === 5) { if (t < S.ind + .45) { const GT = gridTimes(S.amico, S.alt, S.cen - .15, .55), a = sp(t, L[5].t0), tot = count(t, S.amico, .5, 0, 50) + count(t, S.alt, .5, 0, 50) + count(t, S.cen - .15, .7, 0, 4900);
        X.fillStyle = `rgba(8,6,20,${.6 * clamp(a)})`; X.fillRect(0, 0, 1080, 1920);
        popIn(t, L[5].t0, 540, 200, () => pill('IL CODICE DI SARA · +50 € PER AMICO', 0, 0, 36, 'rgba(255,255,255,.16)', '#fff', 'Anton'), 0);
        popIn(t, L[5].t0 + .15, 540, 360, () => { X.save(); X.shadowColor = hexA(P.gold, .8); X.shadowBlur = 50; odo(tot, 0, 0, 150, P.gold, { pre: '+' }); X.restore(); });
        grp(540, 880, lerp(.7, 1, a), 0, a, () => { box(-420, -420, 840, 840, 50, 'rgba(16,12,40,.93)'); glass(-420, -420, 840, 840, 50); peopleGrid(t, 0, 0, 80, GT); });
        [[S.amico, 0], [S.alt, 1]].forEach(([t0, k]) => popIn(t, t0 + .05, k ? 800 : 280, 470, () => pill('+50 €', 0, 0, 44, k ? P.mint : P.sky, P.ink, 'Anton'), k ? .06 : -.06));
        if (t > S.cen - .25) { popIn(t, S.cen + .1, 540, 1400, () => pill('100 AMICI = 5.000 €', 0, 0, 70, P.gold, P.ink, 'Anton'), -.04, .2); burst(t, S.cen + .4, 540, 360, 50); } }
      else { popIn(t, S.ind + .45, 540, 300, () => { tx('CHI OFFRE IL', 0, -55, 74, '#fff', 'Anton'); glow(P.gold, 40, () => tx('PROSSIMO PIENO?', 0, 40, 96, P.gold, 'Anton')); }, -.03);
        if (t > S.pieno - .1) { const [x, y] = ws(LANE.Sara.who, 640); popIn(t, S.pieno - .05, x, y - 40, () => pill('OFFRE SARA 😎', 0, 0, 50, P.mint, P.ink, 'Anton'), .05); } } }
    if (i === 6) { dmEnd(t, L[6].t0 - .12, 'Vuoi sapere', 'come fare?', 'INFO');
      tx('Acquisto min. 10 € con la carta entro 30 giorni · bonifici e ricariche non valgono', 540, 1700, 24, 'rgba(255,255,255,.55)', 'Inter'); tx('Promo valida fino al 20/01/2027 per maggiorenni residenti in Italia', 540, 1740, 24, 'rgba(255,255,255,.5)', 'Inter'); }
    vignette(); if (i !== 6) caption(t, G, KEY); grainFx(t); }
  const EV = [], at = (t, type, v) => EV.push({ t, type, ...(v ? { v } : {}) });
  at(0, 'engine', .5); at(S.fermo - .05, 'boom'); at(S.fermo, 'stamp'); at(S.non - .1, 'pop'); at(S.perdi - .1, 'fail'); at(S.perdi, 'swoosh');
  at(L[1].t0 - .25, 'whoosh'); at(S.sara - .7, 'engine'); at(S.sara + .3, 'pop'); for (let k = 0; k < 6; k++) at(S.dieci + k * .18, 'tick', .5); at(S.ma, 'fail'); at(S.guad - .35, 'whoosh'); at(S.q1 - .15, 'boom'); at(S.q1, 'coins');
  at(L[2].t0 - .25, 'whoosh'); at(S.carta1 - .25, 'swoosh'); at(S.carta1 + .3, 'ok'); at(S.d2 - .05, 'fail'); at(S.d2, 'slash'); at(S.end2 + .05, 'boing', .7);
  at(L[3].t0 - .25, 'whoosh'); at(S.apre - .35, 'swoosh'); for (let k = 0; k < CODE.length; k += 2) at(S.cod + k * .06, 'click', .7); at(typed + .3, 'pop'); at(S.paga - .3, 'whoosh'); at(S.carta2 + .15, 'ok'); at(S.carta2 + .2, 'ding');
  at(L[4].t0 - .2, 'whoosh', .6); at(S.ris - .1, 'riser', .6); at(S.arr - .25, 'notif'); at(S.c50 - .1, 'pop'); at(S.pag - .1, 'pop'); at(S.q2 - .15, 'boom'); at(S.q2, 'cash'); at(S.tas - .2, 'coins');
  at(L[5].t0 - .2, 'whoosh'); [S.amico, S.alt].forEach(x => { at(x, 'pop'); at(x + .05, 'coin'); }); at(S.cen - .2, 'riser', .7); at(S.cen + .1, 'boom'); at(S.cen + .2, 'coins'); at(S.ind + .4, 'whoosh'); at(S.pieno - .05, 'ding');
  at(L[6].t0 - .12, 'whoosh'); at(L[6].t0 + .5, 'click'); at(L[6].t0 + .85, 'ok'); at(L[6].t0 + 1, 'pop');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["700 40px 'Inter'", "40px 'Anton'", "700 40px 'JB Mono'", "40px 'Noto Color Emoji'"].map(f => document.fonts.load(f, 'a€⛽🏦'))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
});
