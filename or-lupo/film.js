// "Come mai il lupo non è mai a corto di soldi?" — same salary and bills as you, yet he smiles at month end;
// you count coins and eat plain pasta from the 20th. His secret: Buddy bonus + friends. "Il lupo non caccia mai da solo. Caccia con il branco."
import { clamp, lerp, back, X, A, tag, GREEN, RED } from './kit.js';
import { figure, ease, coinRain2, coinShape, rr } from './flat.js';
import { friends, stamp } from './shots.js';
import { run } from './tpl.js';
import { billNote } from './more.js';
function bowl(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); X.strokeStyle = '#f2d16b'; X.lineWidth = 7; for (let k = 0; k < 9; k++) { X.beginPath(); X.arc(-60 + k * 15, -20, 40 + (k % 3) * 8, Math.PI * 1.1, Math.PI * 1.9); X.stroke(); }
  X.beginPath(); X.moveTo(-150, -20); X.lineTo(150, -20); X.quadraticCurveTo(140, 90, 0, 95); X.quadraticCurveTo(-140, 90, -150, -20); X.closePath(); X.fillStyle = '#f4f1e8'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#141418'; X.stroke(); X.restore(); }
function fan(x, y, s, a) { if (a <= 0) return; const k = back(clamp(a), 2); [-.5, -.25, 0, .25, .5].forEach((r, i) => { X.save(); X.translate(x, y); X.rotate(r * k); billNote(0, -90 * s, s * k, 0, '50'); X.restore(); }); }
run({
  KEY: /^(lupo|soldi|stipendio|bollette|affitto|sorride|spiccioli|venti|pasta|segreto|Buddy|codice|amico|acquisto|dieci|carta|cinquanta|bonus|solo|branco|link)$/i,
  W: { lup: [0, /lupo/], sol0: [0, /soldi/], sti: [1, /stipendio/], bol: [1, /bollette/], aff: [1, /affitto/], epp: [1, /eppure/], sor: [1, /sorride/], spi: [2, /spiccioli/], ven: [2, /venti/], pas: [2, /pasta/],
    gir: [5, /gira/], ami: [5, /amico/], alt: [5, /altri/], sol6: [6, /solo/], bra: [6, /branco/], cac: [6, /^Caccia/] },
  setup(c) { const { T } = c; c.FT = k => T.ami - .15 + k * .32; },
  cams: {
    0: (t) => [540, lerp(900, 980, ease(clamp(t / 2.5))), lerp(1.3, 1, ease(clamp(t / 2.5)))],
    1: (t, { C }) => [540, 960, lerp(1, 1.06, ease(clamp((t - C.c1) / 4)))],
    2: (t, { C }) => [540, 1060, lerp(1, 1.08, ease(clamp((t - C.c2) / 4)))],
    5: (t, { C }) => [540, lerp(980, 1080, ease(clamp((t - C.c5) / .8))), lerp(1.05, .78, ease(clamp((t - C.c5) / .8)))],
    6: (t, { C, T }) => t > T.cac - .1 ? [540, 1100, lerp(1, .82, ease(clamp((t - T.bra + .15) / .5)))] : [540, 980, lerp(1.1, 1.18, ease(clamp((t - C.c6) / 2)))] },
  s0(t, { T }) { if (t > T.sol0 - .1) coinRain2(t, T.sol0 - .1, 16);
    figure('wolf', 540, 1800, .95, { t, armR: [24, 120, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1, shades: t > T.lup } });
    fan(905, 930, .85, (t - T.sol0 + .1) / .35); },
  s1(t, { T }) { const sm = t > T.sor - .1; figure('wolf', 760, 1800, .95, { t, armR: [42, -84, 'fist'], armL: sm ? [24, 120, 'fist'] : [8, 6, 'open'], face: sm ? { grin: 1, shades: 1 } : {} });
    if (sm) coinRain2(t, T.sor - .1, 10); },
  s2(t, { T }) { figure('gray', 330, 1800, .95, { t, armR: [60, 40, 'open'], armL: [8, 6, 'open'], tilt: 6 });
    rr(560, 1300, 460, 30, 8, '#7a5230', 5); X.fillStyle = '#5a3a20'; X.fillRect(600, 1330, 26, 470); X.fillRect(955, 1330, 26, 470);
    if (t > T.spi - .1) [[650, 1280], [700, 1285], [745, 1278]].forEach(([x, y], k) => { if (t > T.spi - .1 + k * .12) coinShape(x, y, 22, t * 3 + k); });
    if (t > T.pas - .15) { const k = back(clamp((t - T.pas + .15) / .35), 2); bowl(880, 1255, k * .8); } },
  s5(t, { FT }) { friends(t, FT, 3, [[160, 1500], [920, 1500], [540, 1380]]); figure('wolf', 540, 1800, .95, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: t > FT(0) } }); },
  s6(t, { T }) { const p = t > T.cac - .1;
    if (p) [[120, 1720, .62], [330, 1690, .68], [750, 1690, .68], [960, 1720, .62]].forEach(([x, y, s], k) => { const j = back(clamp((t - T.bra + .15 - k * .08) / .35), 2); if (j > 0) figure('wolf', x, y, s * j, { t: t + k, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1 } }); });
    figure('wolf', 540, 1800, .95, { t, armR: p ? [24, 120, 'fist'] : [28, 148, 'point'], armL: [42, -84, 'fist'], face: { grin: 1, shades: p } });
    if (p) coinRain2(t, T.cac - .1, 16); },
  over(t, i, { T, FT }) {
    if (i === 0 && t > T.sol0 - .1) tag('MAI A CORTO', 540, 300, A(t, T.sol0 - .1, .3), GREEN, 84);
    if (i === 1) [['STESSO STIPENDIO', T.sti], ['STESSE BOLLETTE', T.bol], ['STESSO AFFITTO', T.aff]].forEach(([s, t0], k) => { if (t > t0 - .1 && t < T.epp) tag(s, 330, 330 + k * 140, A(t, t0 - .1, .3), '#2b2b33', 60); });
    if (i === 1 && t > T.sor - .1) tag('LUI? SORRIDE', 540, 300, A(t, T.sor - .1, .3), GREEN, 72);
    if (i === 2 && t > T.ven - .1) tag('DAL 20 DEL MESE', 540, 300, A(t, T.ven - .1, .3), RED, 72);
    if (i === 5 && t > FT(0)) { const n = [0, 1, 2].filter(k => t > FT(k)).length; tag('+' + (50 + n * 50) + ' €', 540, 300, A(t, FT(0), .3), GREEN, 90); }
    if (i === 6 && t > T.sol6 - .1 && t < T.cac - .1) tag('DA SOLO? MAI.', 540, 300, A(t, T.sol6 - .1, .3), '#2b2b33', 76);
    if (i === 6 && t > T.bra - .1) stamp('IL BRANCO', 540, 320, A(t, T.bra - .1, .25), '#16a34a', -.06, 110); },
  capY: (t, i) => i === 2 ? 1560 : i === 6 ? 1000 : null,
  dark56: 1,
  ev(at, { T, FT }) { at(T.lup, 'snap'); at(T.sol0 - .1, 'cash'); [T.sti, T.bol, T.aff].forEach(x => at(x - .1, 'pop')); at(T.sor - .1, 'ding'); at(T.spi - .1, 'coin'); at(T.ven - .1, 'thud'); at(T.pas - .15, 'pop');
    [0, 1, 2].forEach(k => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(T.sol6 - .1, 'whoosh'); at(T.cac - .1, 'thud'); at(T.bra, 'cash'); }
});
