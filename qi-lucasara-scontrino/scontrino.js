// Benzina, receipt version: thermal receipts on a desk. Same 20 € fill-up, LUCA's receipt vs SARA's receipt, rubber stamps and marker.
import { clamp, lerp, back, X, SC, CODE } from './kit.js';
import { ease } from './flat.js';
import { dmEnd } from './fx.js';
import { h, cam, pop, emoji, coinFall, check, capGroups3, capPill } from './lt.js';
import { T, nameTag } from './fermo.js';
import { beats, KEY } from './beats.js';
const INK = '#26221e', RED = '#d6332a', GRN = '#1e9a55', MARK = 'rgba(120,235,140,.55)', YEL = '#ffd84a', PAPER = '#fffdf6';
const rr = (x, y, w, hh, r, c) => { X.fillStyle = c; X.beginPath(); X.roundRect(x, y, w, hh, r); X.fill(); };
function desk(t) { const g = X.createLinearGradient(0, 0, 1080, 1920); g.addColorStop(0, '#d8c3a0'); g.addColorStop(1, '#b89a72'); X.fillStyle = g; X.fillRect(-300, -300, 1700, 2600);
  X.strokeStyle = 'rgba(90,60,30,.08)'; X.lineWidth = 3; for (let k = 0; k < 40; k++) { const y = h(k) * 1920; X.beginPath(); X.moveTo(-50, y); X.bezierCurveTo(300, y + 30 * h(k + 1), 700, y - 30, 1130, y + 20 * h(k + 2)); X.stroke(); } }
// rows: [left, right, opts{col, mark, big, t}] ; rows show once t > row.t
function receipt(x, y, w, title, rows, t, o = {}) { const sh = rows.filter(r => t > r[2].t), rowH = o.rowH || 74, hh = 150 + sh.reduce((s, r) => s + (r[2].big ? rowH * 1.5 : rowH), 0) + 40;
  X.save(); X.translate(x, y); X.rotate(o.rot || 0); X.globalAlpha = o.alpha ?? 1; X.shadowColor = 'rgba(60,40,20,.3)'; X.shadowBlur = 30; X.shadowOffsetY = 12;
  X.fillStyle = o.grey ? '#e6e2da' : PAPER; X.beginPath(); X.moveTo(-w / 2, 0); X.lineTo(w / 2, 0); const n = Math.round(w / 30);
  X.lineTo(w / 2, hh); for (let k = 0; k <= n; k++) X.lineTo(w / 2 - k * w / n, hh + (k % 2 ? 16 : 0)); X.closePath(); X.fill(); X.shadowColor = 'transparent';
  T(title, 0, 60, o.tpx || 48, INK, 'JB Mono', 700); X.setLineDash([8, 10]); X.strokeStyle = 'rgba(38,34,30,.4)'; X.lineWidth = 3; X.beginPath(); X.moveTo(-w / 2 + 30, 112); X.lineTo(w / 2 - 30, 112); X.stroke(); X.setLineDash([]);
  let yy = 150; const px = o.px || 40;
  sh.forEach(([l, r, op]) => { const a = clamp((t - op.t) / .2), H = op.big ? rowH * 1.5 : rowH, cy = yy + H / 2; X.globalAlpha = (o.alpha ?? 1) * a;
    if (op.line) { X.setLineDash([8, 10]); X.beginPath(); X.moveTo(-w / 2 + 30, cy); X.lineTo(w / 2 - 30, cy); X.stroke(); X.setLineDash([]); }
    else { if (op.mark) { const u = ease(clamp((t - op.t - .15) / .35)); X.fillStyle = MARK; X.beginPath(); X.roundRect(-w / 2 + 20, cy - H * .4, (w - 40) * u, H * .8, 10); X.fill(); }
      const p = op.big ? px * 1.45 : px; T(l, -w / 2 + 36, cy, p, INK, 'JB Mono', 700, 'left'); if (r) T(r, w / 2 - 36, cy, p, op.col || INK, 'JB Mono', 700, 'right'); }
    yy += H; });
  X.restore(); X.globalAlpha = 1; return hh; }
function stamp(s, x, y, a, col = RED, rot = -.14, px = 120) { if (a <= 0) return; const k = lerp(2.2, 1, ease(clamp(a))); X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k); X.globalAlpha = clamp(a * 2) * .92;
  X.font = `${px}px 'Anton'`; const w = X.measureText(s).width + px * .7, hh = px * 1.35; X.strokeStyle = col; X.lineWidth = px * .09; X.strokeRect(-w / 2, -hh / 2, w, hh); X.lineWidth = px * .03; X.strokeRect(-w / 2 + px * .12, -hh / 2 + px * .12, w - px * .24, hh - px * .24);
  T(s, 0, px * .05, px, col, 'Anton'); X.fillStyle = '#efe4cf'; for (let k = 0; k < 70; k++) { X.globalAlpha = .55; X.beginPath(); X.arc((h(k + px) - .5) * w, (h(k * 3 + 1) - .5) * hh, 2 + h(k * 7) * 6, 0, 7); X.fill(); }
  X.restore(); X.globalAlpha = 1; }
function note(lines, x, y, a, rot = .05, col = YEL, px = 64) { pop(a, x, y, () => { X.shadowColor = 'rgba(60,40,20,.3)'; X.shadowBlur = 24; X.shadowOffsetY = 10; X.fillStyle = col; X.fillRect(-300, -60 - lines.length * px * .55, 600, 120 + lines.length * px * 1.1); X.shadowColor = 'transparent';
  lines.forEach((l, k) => T(l, 0, (k - (lines.length - 1) / 2) * px * 1.1, px, INK, 'Anton')); }, rot); }
function circle(x, y, rx, ry, a, col = GRN) { if (a <= 0) return; X.strokeStyle = col; X.lineWidth = 9; X.lineCap = 'round'; X.beginPath(); for (let k = 0; k <= 60 * a; k++) { const u = k / 60 * 6.6 + .3, r = 1 + .05 * Math.sin(u * 3); X.lineTo(x + Math.cos(u) * rx * r, y + Math.sin(u) * ry * r); } X.stroke(); }
export function run(C) { fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups3(TL), S = beats(L, C), P = C.price + ',00 €';
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .1) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; const sh = Math.max(0, 1 - Math.abs(t - S.fermo) * 4) * 16 + Math.max(0, 1 - Math.abs(t - S.and) * 5) * 10 + Math.max(0, 1 - Math.abs(t - S.tas + .2) * 5) * 8;
    const z = i === 1 || i === 7 ? 1 : 1.1; cam(z * (1 + .025 * Math.exp(-Math.max(0, t - L[i].t0) * 5)), (h(Math.floor(t * 30)) - .5) * sh, (h(Math.floor(t * 30) + 7) - .5) * sh + (z > 1 ? 60 : 0)); desk(t);
    if (i === 0) { const y0 = lerp(-500, 380, ease(clamp(t / .5)));
      receipt(540, y0, 660, 'DISTRIBUTORE 24H', [['BENZINA', P, { t: .2 }], ['LITRI', (C.price / 1.79).toFixed(1).replace('.', ','), { t: .4 }], ['', '', { t: .55, line: 1 }], ['TOTALE', P, { t: .7, big: 1 }], ['CARTA', 'SOLITA', { t: 1.0 }]], t, { rot: -.02 });
      stamp('FERMO!', 540, 760, clamp((t - S.fermo + .05) / .18), RED, -.16, 190);
      note(['NON PAGARE COSÌ'], 560, 1060, clamp((t - S.cosi + .2) / .25), .05, YEL, 72);
      stamp('PERDI SOLDI', 560, 1270, clamp((t - S.perdi + .1) / .18), RED, .06, 100); }
    else if (i === 1) { const lost = clamp((t - S.ma) / .3);
      [[C.who1, 290, -.04, 0], [C.who2, 790, .03, 1]].forEach(([n, x, rot, k]) => { const yy = lerp(-600, 360, ease(clamp((t - L[1].t0 - k * .2) / .5)));
        const rows = [['BENZINA', P, { t: S.venti - .1 + k * .1 }]]; if (k === 1) rows.push(['', '', { t: S.bon - .1, line: 1 }], ['GUADAGNO', '+' + C.gain + ' €', { t: S.c50 - .1, col: GRN, mark: 1 }]);
        receipt(x, yy, 480, n.toUpperCase(), rows, t, { rot, px: 36, tpx: 54, grey: k === 0 && lost > 0, alpha: k === 0 ? 1 - .35 * lost : 1 }); });
      nameTag(C.who1.toUpperCase(), 290, 300, clamp((t - S.n1 + .1) / .25), '#9fd8ff'); nameTag(C.who2.toUpperCase(), 790, 300, clamp((t - S.n2 + .1) / .25), '#ffb3c1');
      if (t > S.c50 - .1) { pop(clamp((t - S.c50 + .1) / .3), 790, 1100, () => { T(C.who2 + ' ci ha guadagnato', 0, -60, 40, INK, 'Inter', 700); T('+' + C.gain + ' €', 0, 50, 150, GRN, 'Anton'); }, -.03); coinFall(t, S.c50, 10); }
      if (lost > 0) emoji('😐', 290, 900, 110, lost); }
    else if (i === 2) { nameTag(C.who1.toUpperCase(), 230, 280, clamp((t - L[2].t0 + .1) / .25), '#9fd8ff');
      receipt(540, lerp(-700, 380, ease(clamp((t - L[2].t0) / .45))), 720, 'SCONTRINO DI ' + C.who1.toUpperCase(), [['BENZINA', P, { t: L[2].t0 + .3 }], ['PAGATO CON', 'CARTA SOLITA', { t: S.carta1 }], ['', '', { t: S.ven2 - .2, line: 1 }], ['TOTALE', '-' + P, { t: S.ven2 - .1, col: RED, big: 1 }], ['RESTO', '0,00 €', { t: S.ven2 + .3 }]], t, { rot: -.02, px: 38 });
      stamp('ANDATI', 540, 1150, clamp((t - S.and + .1) / .18), RED, -.12, 150);
      if (t > S.ciao - .1) emoji('👋', 850, 1380, 140, clamp((t - S.ciao + .1) / .25), Math.sin(t * 14) * .35); }
    else if (i === 3) { nameTag(C.who2.toUpperCase(), 230, 280, clamp((t - L[3].t0 + .1) / .25), '#ffb3c1'); const n = clamp(Math.floor((t - S.cod - .2) / .06), 0, CODE.length);
      receipt(540, lerp(-700, 380, ease(clamp((t - L[3].t0) / .45))), 760, 'SCONTRINO DI ' + C.who2.toUpperCase(), [['CONTO NUOVO', 'APERTO', { t: S.conto, col: GRN }], ['CODICE AMICO', '', { t: S.cod - .1 }], [CODE.slice(0, n) + (n < CODE.length && Math.floor(t * 3) % 2 ? '_' : ''), '', { t: S.cod + .1, mark: n >= CODE.length }],
        ['', '', { t: S.paga2 - .2, line: 1 }], ['BENZINA', P, { t: S.paga2 - .1 }], ['PAGATO CON', 'CARTA NUOVA', { t: S.carta2 - .1, col: GRN }]], t, { rot: .02, px: 38 });
      if (t > S.carta2) { check(860, 1180, 1.5, clamp((t - S.carta2) / .25)); stamp('PAGATO', 470, 1240, clamp((t - S.carta2 - .1) / .18), GRN, -.1, 120); } }
    else if (i === 4) { pop(clamp((t - S.ris + .15) / .3), 540, 260, () => T('RISULTATO?', 0, 0, 120, INK, 'Anton'), -.03);
      receipt(540, lerp(-700, 400, ease(clamp((t - L[4].t0) / .45))), 760, 'ESTRATTO DI ' + C.who2.toUpperCase(), [['BENZINA', '-' + P, { t: L[4].t0 + .3, col: RED }], ['ARRIVANO', '+50,00 €', { t: S.arr - .1, col: GRN }], ['', '', { t: S.pag - .1, line: 1 }],
        ['IN TASCA', '+' + C.gain + ',00 €', { t: S.tre4 - .15, col: GRN, mark: 1, big: 1 }]], t, { px: 40 });
      if (t > S.pag) stamp('BENZINA PAGATA', 540, 1080, clamp((t - S.pag) / .18), RED, -.08, 80);
      if (t > S.tas - .2) { pop(clamp((t - S.tas + .2) / .3), 540, 1300, () => T('+' + C.gain + ' €', 0, 0, 200, GRN, 'Anton'), .04); coinFall(t, S.tas - .1, 16); } }
    else if (i === 5) {
      if (t < S.ind - .15) { pop(clamp((t - L[5].t0 + .1) / .3), 540, 460, () => { X.shadowColor = 'rgba(60,40,20,.3)'; X.shadowBlur = 24; rr(-420, -150, 840, 300, 20, PAPER); X.shadowColor = 'transparent';
          X.setLineDash([14, 12]); X.strokeStyle = 'rgba(38,34,30,.45)'; X.lineWidth = 4; X.strokeRect(-395, -125, 790, 250); X.setLineDash([]);
          T('BUONO · CODICE DI ' + C.who2.toUpperCase(), 0, -60, 40, INK, 'JB Mono', 700); T(CODE.slice(0, 5) + '•••••••••', 0, 30, 60, INK, 'JB Mono', 700); T('+50 € a chi lo usa', 0, 96, 30, '#8a8070', 'Inter', 700); }, -.02);
        [[300, S.amico, -.08], [780, S.alt, .07]].forEach(([x, t0, rot], k) => { const a = clamp((t - t0) / .35); if (a <= 0) return;
          pop(a, x, 900, () => { X.shadowColor = 'rgba(60,40,20,.3)'; X.shadowBlur = 20; rr(-180, -110, 360, 220, 14, PAPER); X.shadowColor = 'transparent'; emoji(['🙋‍♂️', '🙋‍♀️'][k], 0, -30, 100); T('AMICO ' + (k + 1), 0, 70, 36, INK, 'JB Mono', 700); }, rot);
          stamp('+50 €', x, 1080, clamp((t - t0 - .25) / .18), GRN, rot * 2, 80); });
        if (t > S.cen - .2) stamp('FINO A 100 €', 540, 1300, clamp((t - S.cen + .2) / .18), RED, -.06, 110); }
      else { note(['CHI OFFRE IL', 'PROSSIMO PIENO?'], 540, 560, clamp((t - S.ind + .15) / .3), -.03, YEL, 80);
        receipt(540, lerp(2000, 860, ease(clamp((t - S.pieno + .2) / .4))), 640, 'PROSSIMO PIENO', [['OFFRE', C.who2.toUpperCase(), { t: S.pieno, col: GRN, big: 1 }]], t, { rot: .03 });
        emoji('😎', 860, 1100, 150, clamp((t - S.pieno) / .3)); } }
    else if (i === 6) { receipt(540, lerp(-900, 260, ease(clamp((t - L[6].t0) / .45))), 860, 'COME FUNZIONA', [['1 APRI IL CONTO', 'CODICE AMICO', { t: L[6].t0 + .2 }], ['2 ACQUISTO', 'MIN. 10 €', { t: S.dieci - .1, mark: 1 }], ['3 ENTRO', '30 GIORNI', { t: S.tre - .1 }], ['', '', { t: S.tre, line: 1 }],
        ['TU', '+50 €', { t: S.tre + .1, col: GRN }], ['PER AMICO', '+50 € (MAX 100)', { t: S.tre + .3, col: GRN }]], t, { px: 38, rowH: 80 });
      if (t > S.ven - .2) stamp('SCADE 20/01', 700, 1180, clamp((t - S.ven + .2) / .18), RED, -.1, 100);
      T('Bonifici e ricariche non contano come acquisto. Regolamento completo nell\'app.', 540, 1380, 24, 'rgba(38,34,30,.65)', 'Inter', 700); }
    else dmEnd(t, L[7].t0 - .1);
    X.setTransform(SC, 0, 0, SC, 0, 0); if (i < 7) capPill(t, G, KEY, 1600);
  }
  const EV = [], at = (t, type, v) => EV.push({ t, type, ...(v ? { v } : {}) });
  at(0, 'whoosh'); for (let k = 0; k < 5; k++) at(.2 + k * .2, 'tick', .7); at(S.fermo, 'stamp'); at(S.fermo + .02, 'boom'); at(S.cosi - .2, 'pop'); at(S.perdi - .05, 'fail');
  at(L[1].t0, 'whoosh'); at(L[1].t0 + .2, 'whoosh', .7); at(S.n1 - .1, 'pop'); at(S.n2 - .1, 'pop'); at(S.ma, 'fail'); at(S.c50 - .1, 'pencil'); at(S.c50, 'cash'); at(S.c50 + .1, 'coins');
  at(L[2].t0, 'whoosh'); at(S.carta1, 'tick'); at(S.ven2 - .1, 'tick'); at(S.and - .1, 'stamp'); at(S.and, 'fail'); at(S.ciao - .1, 'boing');
  at(L[3].t0, 'whoosh'); at(S.conto, 'tick'); for (let k = 0; k < CODE.length; k += 2) at(S.cod + .2 + k * .06, 'click'); at(S.paga2 - .1, 'tick'); at(S.carta2 - .1, 'ok'); at(S.carta2 + .1, 'stamp');
  at(L[4].t0, 'whoosh'); at(S.ris - .15, 'pop'); at(S.arr - .1, 'tick'); at(S.pag, 'stamp'); at(S.tre4 - .15, 'pencil'); at(S.tas - .2, 'boom'); at(S.tas - .1, 'coins');
  at(L[5].t0, 'whoosh'); [S.amico, S.alt].forEach(x => { at(x, 'pop'); at(x + .25, 'stamp', .7); }); at(S.cen - .2, 'stamp'); at(S.ind - .15, 'whoosh'); at(S.pieno - .2, 'swoosh'); at(S.pieno, 'ding');
  at(L[6].t0, 'whoosh'); at(L[6].t0 + .2, 'tick'); at(S.dieci - .1, 'pencil'); at(S.tre - .1, 'tick'); at(S.tre + .1, 'coin'); at(S.ven - .2, 'stamp'); at(L[7].t0, 'ok');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'Inter'", "40px 'Anton'", "700 40px 'JB Mono'", "italic 400 40px 'Playfair'", "40px 'Noto Color Emoji'"].map(f => document.fonts.load(f, 'a€⛽'))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
}); }
