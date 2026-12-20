// "FERMO!" comparison template: dark hook with a POS terminal and a red FERMO! slab, then a paper-grid story —
// same purchase, two people: one pays with the usual card, the other opens Buddy with a friend code → bonus notification,
// ledger (−price, +50, in tasca), friend-code ticket with two friends (+50 each, up to 100), group chat, "COME FUNZIONA", DM end.
import { clamp, lerp, back, X, SC, wt, CODE } from './kit.js';
import { ease } from './flat.js';
import { dmEnd } from './fx.js';
import { h, cam, pop, emoji, coinFall, check, capGroups3 } from './lt.js';
export const INK = '#1d1b1a', PAPER = '#f3ebdd', CORAL = '#e8553e', RED = '#e33b2e', GRN = '#21a35b', YEL = '#ffd23f';
const F = (px, f = 'Inter', w = 700, it = '') => `${it}${w} ${px}px '${f}'`;
export function T(s, x, y, px, col = INK, f = 'Anton', w = 400, al = 'center', it = '') { X.font = F(px, f, w, it); X.textAlign = al; X.textBaseline = 'middle'; X.fillStyle = col; X.fillText(s, x, y); }
const rr = (x, y, w, hh, r, c) => { X.fillStyle = c; X.beginPath(); X.roundRect(x, y, w, hh, r); X.fill(); };
function paper(t) { X.fillStyle = PAPER; X.fillRect(-300, -300, 1700, 2600); X.strokeStyle = 'rgba(120,90,60,.07)'; X.lineWidth = 2;
  for (let x = 0; x <= 1080; x += 60) { X.beginPath(); X.moveTo(x, 0); X.lineTo(x, 1920); X.stroke(); } for (let y = 0; y <= 1920; y += 60) { X.beginPath(); X.moveTo(0, y); X.lineTo(1080, y); X.stroke(); } }
function dark(t) { const g = X.createRadialGradient(540, 760, 80, 540, 900, 1200); g.addColorStop(0, '#6b4430'); g.addColorStop(1, '#1e140f'); X.fillStyle = g; X.fillRect(-300, -300, 1700, 2600); }
function rays(x, y, t, col = '#ffd23f', n = 12, r0 = 330, r1 = 420) { X.save(); X.translate(x, y); X.strokeStyle = col; X.lineWidth = 10; X.lineCap = 'round';
  for (let k = 0; k < n; k++) { const a = k / n * 6.283 + .2, p = (Math.sin(t * 6 + k) + 1) * .5; X.beginPath(); X.moveTo(Math.cos(a) * (r0 + p * 20), Math.sin(a) * (r0 + p * 20)); X.lineTo(Math.cos(a) * (r1 + p * 30), Math.sin(a) * (r1 + p * 30)); X.stroke(); } X.restore(); }
export function bankCard(x, y, s, rot, buddy) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 30; X.shadowOffsetY = 14;
  const g = X.createLinearGradient(-170, -105, 170, 105); if (buddy) { g.addColorStop(0, '#2fbf71'); g.addColorStop(1, '#0d6b3c'); } else { g.addColorStop(0, '#c9ccd2'); g.addColorStop(1, '#7d828c'); }
  rr(-170, -105, 340, 210, 22, g); X.shadowColor = 'transparent'; rr(-130, -40, 58, 44, 8, '#e9c46a'); T('•••• 4821', -130, 60, 26, 'rgba(255,255,255,.85)', 'Inter', 700, 'left');
  if (buddy) T('Buddy', 150, -70, 34, '#fff', 'Inter', 700, 'right'); X.restore(); }
export function pos(x, y, s, icon, price, paid, t) { X.save(); X.translate(x, y); X.scale(s, s); X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 40; X.shadowOffsetY = 20;
  rr(-150, -230, 300, 460, 44, '#24252b'); X.shadowColor = 'transparent'; rr(-118, -196, 236, 190, 20, paid ? '#e6f7ec' : '#eef1ee');
  if (paid) { T('PAGATO', 0, -160, 26, GRN, 'Inter', 700); T(price, 0, -100, 64, INK); T('))) ', 0, -40, 30, GRN, 'Inter', 700); }
  else { emoji(icon, 0, -150, 44); T(price, 0, -80, 64, INK); }
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) rr(-96 + c * 68, 30 + r * 56, 56, 40, 10, '#3a3c44'); X.restore(); }
export function nameTag(s, x, y, a, col = YEL) { pop(a, x, y, () => { X.font = F(60, 'Anton', 400); const w = X.measureText(s).width + 50; rr(-w / 2, -44, w, 88, 6, col); T(s, 0, 4, 60, INK); }, -.04); }
function badge(s, x, y, a, col, px = 64, rot = .06) { pop(a, x, y, () => { X.font = F(px, 'Anton', 400); const w = X.measureText(s).width + px * .8; rr(-w / 2, -px * .72, w, px * 1.44, px * .72, col); T(s, 0, 3, px, '#fff'); }, rot); }
function plate(x, y, icon, price, a, grey, t) { pop(a, x, y, () => { X.globalAlpha *= grey ? .45 : 1; X.fillStyle = 'rgba(0,0,0,.12)'; X.beginPath(); X.arc(8, 16, 190, 0, 7); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(0, 0, 190, 0, 7); X.fill();
  X.fillStyle = grey ? '#d9d4cc' : '#fbe9d9'; X.beginPath(); X.arc(0, 0, 150, 0, 7); X.fill(); emoji(icon, 0, 0, 170); if (grey) T('?', 0, -260, 90, '#9a948c', 'Anton');
  rr(-110, 210, 220, 74, 37, '#fff'); X.strokeStyle = INK; X.lineWidth = 4; X.beginPath(); X.roundRect(-110, 210, 220, 74, 37); X.stroke(); T(price, 0, 249, 40, INK, 'Inter', 700); }); }
function phoneSignup(x, y, t, name, tc) { X.save(); X.translate(x, y); X.shadowColor = 'rgba(0,0,0,.3)'; X.shadowBlur = 40; X.shadowOffsetY = 20; rr(-230, -420, 460, 840, 60, '#16161a'); X.shadowColor = 'transparent';
  rr(-208, -398, 416, 796, 44, '#fff'); rr(-70, -386, 140, 32, 16, '#16161a'); T('Apri il conto', -170, -280, 46, INK, 'Inter', 700, 'left'); T('Conto Buddy · dall\'app', -170, -232, 24, '#8b8b8b', 'Inter', 700, 'left');
  T('NOME', -170, -160, 22, '#8b8b8b', 'Inter', 700, 'left'); T(name, -170, -116, 36, INK, 'Inter', 700, 'left'); X.fillStyle = '#ddd'; X.fillRect(-170, -88, 340, 3);
  T('CODICE AMICO', -170, -30, 22, '#8b8b8b', 'Inter', 700, 'left'); const n = clamp(Math.floor((t - tc) / .07), 0, CODE.length); X.strokeStyle = n ? INK : '#ccc'; X.lineWidth = 4; X.beginPath(); X.roundRect(-176, 0, 352, 78, 14); X.stroke();
  T(CODE.slice(0, n) + (Math.floor(t * 3) % 2 && n < CODE.length ? '|' : ''), -156, 40, 32, INK, 'Inter', 700, 'left'); rr(-176, 140, 352, 84, 42, n >= CODE.length ? INK : '#bbb'); T('Continua', 0, 183, 34, '#fff', 'Inter', 700); X.restore(); }
function notif(y, a, t) { if (a <= 0) return; X.save(); X.translate(540, lerp(-200, y, back(clamp(a), 1.6))); X.shadowColor = 'rgba(0,0,0,.25)'; X.shadowBlur = 30; X.shadowOffsetY = 12; rr(-470, -80, 940, 160, 34, '#fff'); X.shadowColor = 'transparent';
  rr(-440, -46, 92, 92, 22, GRN); T('€', -394, 2, 56, '#fff', 'Inter', 700); T('Accredito ricevuto', -326, -22, 38, INK, 'Inter', 700, 'left'); T('Bonus di benvenuto', -326, 26, 28, '#8b8b8b', 'Inter', 700, 'left'); T('+50,00 €', 440, 0, 50, GRN, 'Inter', 700, 'right'); X.restore(); }
function ticket(x, y, who, a) { pop(a, x, y, () => { X.fillStyle = '#211f24'; X.beginPath(); X.roundRect(-430, -150, 860, 300, 26); X.fill(); X.globalCompositeOperation = 'destination-out'; X.beginPath(); X.arc(-430, 0, 34, 0, 7); X.arc(430, 0, 34, 0, 7); X.fill(); X.globalCompositeOperation = 'source-over';
  T('IL CODICE DI ' + who.toUpperCase(), 0, -88, 44, '#fff'); T(CODE.slice(0, 5) + ' • • • • • • • • •', 0, 4, 58, 'rgba(255,255,255,.92)', 'Inter', 700); X.setLineDash([10, 10]); X.strokeStyle = 'rgba(255,255,255,.3)'; X.lineWidth = 3; X.beginPath(); X.moveTo(-380, 70); X.lineTo(380, 70); X.stroke(); X.setLineDash([]);
  T('condividilo con chi vuoi', 0, 108, 28, 'rgba(255,255,255,.6)', 'Inter', 700); }); }
function chat(x, y, a, title, msg, t) { pop(a, x, y, () => { X.shadowColor = 'rgba(0,0,0,.25)'; X.shadowBlur = 40; rr(-380, -300, 760, 600, 50, '#fff'); X.shadowColor = 'transparent'; X.fillStyle = RED; X.beginPath(); X.arc(-300, -220, 36, 0, 7); X.fill(); T('G', -300, -218, 38, '#fff', 'Inter', 700);
  T(title, -244, -236, 34, INK, 'Inter', 700, 'left'); T('tu, Luca, Sara, Ale', -244, -196, 24, '#999', 'Inter', 700, 'left'); X.font = F(34); const w = Math.min(640, X.measureText(msg).width + 60); rr(-w / 2, -120, w, 80, 40, GRN); T(msg, 0, -80, 34, '#fff', 'Inter', 700);
  T('Luca', -330, 10, 24, '#999', 'Inter', 700, 'left'); T('aspetta... COME?', -330, 50, 36, INK, 'Inter', 700, 'left'); T('Ale', -330, 120, 24, RED, 'Inter', 700, 'left'); T('spiega SUBITO 😳', -330, 160, 36, INK, 'Inter', 700, 'left'); }); }
function checklist(t, rows, a, ts) { pop(a, 540, 820, () => { X.shadowColor = 'rgba(0,0,0,.15)'; X.shadowBlur = 40; rr(-470, -250, 940, 500, 40, '#fff'); X.shadowColor = 'transparent';
  rows.forEach(([s, sub], k) => { const y = -170 + k * 160, on = t > ts[k]; if (on) check(-390, y + 10, .8, clamp((t - ts[k]) / .25)); else { X.fillStyle = '#e4e0da'; X.beginPath(); X.arc(-390, y + 10, 34, 0, 7); X.fill(); }
    T(s, -330, y, 40, INK, 'Inter', 700, 'left'); T(sub, -330, y + 46, 26, '#999', 'Inter', 700, 'left'); }); }); }
// captions: short groups, plain words in ink, key words in big coral italic serif underneath
function caption(t, G, KEY, darkBg) { const g = G.find(g => t >= g.t0 && t < g.t1); if (!g) return; const k = g.ws.find(w => KEY.test(w.w.replace(/[^\wàèéìòù€]/gi, '')) && t >= w.t0 - .05);
  const s = g.ws.map(w => w.w).join(' '); X.font = F(54); const tw = X.measureText(s).width; if (!darkBg) { rr(540 - tw / 2 - 26, 1452, tw + 52, 84, 18, 'rgba(255,255,255,.75)'); }
  let x = 540 - tw / 2; g.ws.forEach(w => { const on = t >= w.t0 - .05; X.font = F(54); T(w.w, x, 1495, 54, darkBg ? (on ? '#fff' : 'rgba(255,255,255,.45)') : (on ? INK : 'rgba(29,27,26,.35)'), 'Inter', 700, 'left'); x += X.measureText(w.w + ' ').width; });
  if (k) { const a = clamp((t - k.t0 + .05) / .18); X.save(); X.translate(540, 1640); X.scale(lerp(.6, 1, back(a, 2)), lerp(.6, 1, back(a, 2))); X.globalAlpha = a; T(k.w.replace(/[.,:!?…]+$/, ''), 0, 0, 130, CORAL, 'Playfair', 400, 'center', 'italic '); X.restore(); } }
export function run(C) { fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups3(TL);
  const w = (i, re) => wt(L[i], re);
  const S = { fermo: w(0, /FERMO|Fermo/), n1: w(1, new RegExp(C.who1)), n2: w(1, new RegExp(C.who2)), cosi: w(0, /così/), stesso: w(1, /Stess/), ma: w(1, /^ma$/), bon: w(1, /guadagnato/), c50: w(1, /QUARANTA|TRENTA|quaranta|trenta/), p1: w(2, /paga/), carta1: w(2, /carta/), and: w(2, /andati/),
    apre: w(3, /apre/), cod: w(3, /codice/), paga2: w(3, /^paga|^fa$/), carta2: w(3, /Buddy/, 1), pag: w(4, /pagat/), tas: w(4, /tasca/), amico: w(5, /amico/), alt: w(5, /altri/), cen: w(5, /cento/), ind: w(5, /Indovina/),
    acq: w(6, /acquisto/), tre: w(6, /trenta/), vale: w(6, /Vale/), ven: w(6, /venti/) };
  const KEY = /^(guadagnato|Fermo|così|bonus|cinquanta|carta|andati|Buddy|codice|pagato|tasca|amico|cento|Indovina|acquisto|dieci|trenta|venti|tutorial|Scrivimi|quaranta|venti)$/i;
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .1) i = k;
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; const sh = Math.max(0, 1 - Math.abs(t - S.fermo) * 4) * 14;
    cam(1 + .03 * Math.exp(-Math.max(0, t - L[i].t0) * 5), (h(Math.floor(t * 30)) - .5) * sh, (h(Math.floor(t * 30) + 7) - .5) * sh);
    if (i === 0) { dark(t); rays(540, 820, t); pos(540, 820, 1.25, C.icon, C.price + ',00 €', false, t); bankCard(lerp(1000, 790, ease(clamp(t / .6))), lerp(1000, 930, ease(clamp(t / .6))), 1.05, -.25 + Math.sin(t * 2) * .04, false);
      pop(clamp((t - S.fermo + .05) / .2), 540, 330, () => { X.fillStyle = RED; X.fillRect(-380, -120, 760, 240); T('FERMO!', 0, 8, 200, '#fff'); }, -.05, 2.2);
      pop(clamp((t - S.cosi + .2) / .25), 540, 500, () => { X.fillStyle = YEL; X.fillRect(-260, -42, 520, 84); T(C.sticker, 0, 4, 52, INK); }, .04); }
    else if (i === 1) { paper(t); const gone = t > S.ma, won = t > S.bon - .1; plate(290, 760, C.icon, C.price + ',00 €', clamp((t - L[1].t0 + .1) / .3), gone, t); plate(790, 760, C.icon, C.price + ',00 €', clamp((t - L[1].t0) / .3), false, t);
      T('=', 540, 760, 110, INK); nameTag(C.who1.toUpperCase(), 290, 1100, clamp((t - S.n1 + .1) / .25)); nameTag(C.who2.toUpperCase(), 790, 1100, clamp((t - S.n2 + .1) / .25), '#ffb3c1');
      if (won) { badge('+' + C.gain + ' €', 880, 520, clamp((t - S.bon + .1) / .25), GRN, 80, .1); pop(clamp((t - S.c50 + .1) / .3), 540, 1220, () => { T(C.who2 + ' ci ha guadagnato', 0, -80, 50, INK, 'Inter', 700); T('+' + C.gain + ' €', 0, 40, 170, GRN); }); coinFall(t, S.c50, 14); } }
    else if (i === 2) { paper(t); nameTag(C.who1.toUpperCase(), 200, 300, clamp((t - L[2].t0 + .1) / .25)); const ap = ease(clamp((t - S.carta1 + .3) / .4)); pos(540, 820, 1.25, C.icon, C.price + ',00 €', t > S.carta1 + .3, t); bankCard(lerp(900, 640, ap), lerp(1150, 900, ap), 1.05, -.2, false);
      if (t > S.and - .1) { badge('-' + C.price + ' €', 860, 520, clamp((t - S.and + .1) / .25), RED, 72); pop(clamp((t - S.and) / .3), 540, 1260, () => { T(C.price + ' €', 0, 0, 150, CORAL); X.strokeStyle = CORAL; X.lineWidth = 12; X.beginPath(); X.moveTo(-150, 0); X.lineTo(150, 0); X.stroke(); }); } }
    else if (i === 3) { paper(t); nameTag(C.who2.toUpperCase(), 200, 300, clamp((t - L[3].t0 + .1) / .25), '#ffb3c1');
      if (t < S.paga2 - .1) phoneSignup(540, lerp(1500, 860, ease(clamp((t - L[3].t0) / .4))), t, C.who2, S.cod - .1);
      else { const ap = ease(clamp((t - S.paga2 + .1) / .4)); pos(540, 820, 1.25, C.icon, C.price + ',00 €', t > S.carta2, t); bankCard(lerp(900, 640, ap), lerp(1150, 900, ap), 1.05, -.2, true); if (t > S.carta2) check(820, 560, 1.3, clamp((t - S.carta2) / .25)); } }
    else if (i === 4) { paper(t); notif(230, clamp((t - L[4].t0 + .35) / .4), t); const r1 = clamp((t - L[4].t0 - .3) / .3), r2 = clamp((t - L[4].t0 - .6) / .3);
      pop(r1, 540, 600, () => { T(C.item.toUpperCase(), -380, 0, 70, INK, 'Anton', 400, 'left'); T('-' + C.price + ' €', 380, 0, 90, RED, 'Anton', 400, 'right'); });
      pop(r2, 540, 760, () => { T('ARRIVANO', -380, 0, 70, INK, 'Anton', 400, 'left'); T('+50 €', 380, 0, 90, GRN, 'Anton', 400, 'right'); });
      if (t > S.pag - .1) { X.fillStyle = INK; X.fillRect(160, 870, 760 * ease(clamp((t - S.pag + .1) / .3)), 6); }
      if (t > S.tas - .3) { pop(clamp((t - S.tas + .3) / .3), 540, 1100, () => { T('IN TASCA', 0, -110, 60, INK); T('+' + C.gain + ' €', 0, 40, 230, GRN); }, -.03); coinFall(t, S.tas - .2, 18); } }
    else if (i === 5) { paper(t); if (t < S.ind - .15) { ticket(540, 430, C.who2, clamp((t - L[5].t0 + .1) / .3));
        [[300, S.amico], [780, S.alt]].forEach(([x, t0], k) => { const a = clamp((t - t0) / .3); if (a <= 0) return; X.strokeStyle = 'rgba(29,27,26,.4)'; X.setLineDash([12, 12]); X.lineWidth = 4; X.beginPath(); X.moveTo(540, 580); X.lineTo(lerp(540, x, a), lerp(580, 840, a)); X.stroke(); X.setLineDash([]);
          pop(a, x, 860, () => { X.fillStyle = [CORAL, '#6c5ce7'][k]; X.beginPath(); X.arc(0, 0, 80, 0, 7); X.fill(); T(['A', 'S'][k], 0, 4, 80, '#fff'); }); badge('+50 €', x, 1000, clamp((t - t0 - .2) / .25), GRN, 54, 0); });
        if (t > S.cen - .2) pop(clamp((t - S.cen + .2) / .3), 540, 1200, () => { X.fillStyle = YEL; X.fillRect(-300, -60, 600, 120); T('FINO A 100 €', 0, 5, 84, INK); }, -.04); }
      else X.save(); X.translate(540, 760); X.scale(1.25, 1.25); X.translate(-540, -760); chat(540, 760, clamp((t - S.ind + .15) / .3), C.group, C.msg, t); X.restore(); }
    else if (i === 6) { paper(t); pop(clamp((t - L[6].t0 + .1) / .3), 540, 360, () => T('COME FUNZIONA', 0, 0, 120, INK));
      checklist(t, [['Apri Buddy con un codice amico', 'dall\'app, in pochi minuti'], ['Acquisto da almeno 10 € con la carta', 'in negozio, online o con lo smartphone'], ['Entro 30 giorni → bonus 50 €', '+50 € per ogni amico, fino a 100 €']], clamp((t - L[6].t0) / .3), [L[6].t0 + .1, S.acq, S.tre]);
      if (t > S.ven - .2) pop(clamp((t - S.ven + .2) / .25), 860, 560, () => { X.fillStyle = RED; X.fillRect(-150, -46, 300, 92); T('SCADE 20/01', 0, 4, 56, '#fff'); }, .12, 2);
      T('Bonifici e ricariche non contano come acquisto. Regolamento completo nell\'app.', 540, 1120, 24, '#9a948c', 'Inter', 700); }
    else { paper(t); dmEnd(t, L[7].t0 - .1); }
    X.setTransform(SC, 0, 0, SC, 0, 0); if (i < 7) caption(t, G, KEY, i === 0);
  }
  const EV = [], at = (t, type, v) => EV.push({ t, type, ...(v ? { v } : {}) });
  at(0, 'whoosh'); at(S.fermo, 'boom'); at(S.fermo + .02, 'zap'); at(S.cosi - .2, 'pop'); at(L[1].t0, 'swoosh'); at(L[1].t0 + .1, 'pop'); at(S.ma, 'fail'); at(S.bon - .1, 'pop'); at(S.c50 - .1, 'cash'); at(S.c50, 'coins');
  at(L[2].t0, 'whoosh'); at(L[2].t0 + .1, 'pop'); at(S.carta1 + .3, 'ok'); at(S.and - .1, 'slash'); at(S.and, 'fail');
  at(L[3].t0, 'whoosh'); at(L[3].t0 + .1, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(S.cod - .1 + k * .07, 'click'); at(S.paga2 - .1, 'swoosh'); at(S.carta2, 'ok'); at(S.carta2 + .05, 'ding');
  at(L[4].t0, 'notif'); at(L[4].t0 + .3, 'pop'); at(L[4].t0 + .6, 'pop'); at(S.pag - .1, 'swoosh'); at(S.tas - .3, 'boom'); at(S.tas - .2, 'cash'); at(S.tas, 'coins');
  at(L[5].t0, 'whoosh'); at(L[5].t0 + .1, 'pop'); [S.amico, S.alt].forEach(x => { at(x, 'pop'); at(x + .2, 'coin'); }); at(S.cen - .2, 'shine'); at(S.ind - .15, 'notif');
  at(L[6].t0, 'whoosh'); at(L[6].t0 + .1, 'ok'); at(S.acq, 'ok'); at(S.tre, 'ok'); at(S.ven - .2, 'stamp'); at(L[7].t0, 'ok');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'Inter'", "40px 'Anton'", "700 40px 'JB Mono'", "italic 400 40px 'Playfair'", "40px 'Noto Color Emoji'"].map(f => document.fonts.load(f, 'a€🎬'))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
}); }
