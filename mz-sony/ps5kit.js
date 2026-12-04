// Store, scalper, console box and calculator pieces from mw-ps5.
import { clamp, lerp, seg, eo, back, hash, TAU, W, H, X, A, OUT, GREEN, RED, fillO, rr, txt, NPC, person, tag } from './kit.js';
export const FEET = 1400, SCALP = { skin: '#d9a47c', hair: '#1e1612', style: 'cap', cap: '#2a2a33', top: '#6b5a48', top2: '#55473a', pants: '#2a2a33', pants2: '#1f1f28', shoes: '#1f1f28', wear: 'jacket' };
let BG; export function store() { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 700); sky.addColorStop(0, '#10142e'); sky.addColorStop(1, '#2a3160'); g.fillStyle = sky; g.fillRect(0, 0, W, 700);
  g.fillStyle = '#2e3a52'; g.fillRect(0, 430, W, 820); g.fillStyle = '#1f6fd0'; g.fillRect(0, 470, W, 120); g.fillStyle = '#fff'; g.font = "92px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ELETTRONICA', 540, 534);
  g.fillStyle = '#f2f5fb'; g.fillRect(60, 650, 960, 560); g.fillStyle = '#dfe6f2'; for (let r = 0; r < 3; r++) g.fillRect(60, 820 + r * 150, 960, 14);
  g.strokeStyle = '#c3cad8'; g.lineWidth = 14; g.strokeRect(60, 650, 960, 560);
  g.fillStyle = '#c9ccd4'; g.fillRect(0, 1240, W, 230); g.fillStyle = '#9aa0ad'; g.fillRect(0, 1460, W, 26); g.fillStyle = '#2a2b36'; g.fillRect(0, 1486, W, 440); return c; }
export function consoleBox(x, y, s, a, label = 'PS5 DIGITAL') { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(x, y); X.scale(s * k, s * k); fillO(() => X.roundRect(-110, -150, 220, 300, 14), '#2a64d8'); X.fillStyle = '#ffffff'; X.fillRect(-110, -150, 220, 54);
  txt(label, 0, -122, 28, '#2a64d8'); fillO(() => { X.moveTo(-40, 110); X.quadraticCurveTo(-60, -20, -20, -70); X.lineTo(20, -70); X.quadraticCurveTo(60, -20, 40, 110); X.closePath(); }, '#ffffff', 5); fillO(() => X.rect(-10, -66, 20, 172), '#1d1f2a', 0); X.restore(); }
export function shelves(t, restock) { for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) { const x = 160 + k * 190, y = 810 + r * 150; if (restock > 0 && (r + k) % 2 === 0) { consoleBox(x, y - 60, .38, A(restock * 3, (r * 5 + k) * .1, .3)); } else { X.save(); X.translate(x, y - 50); X.rotate(-.12); fillO(() => X.roundRect(-70, -24, 140, 48, 8), RED, 4); txt('ESAURITO', 0, 3, 26, '#fff'); X.restore(); } } }
export function queue(t) { [[120, 0], [210, 1], [300, 2]].forEach(([x, k], i) => person({ x, y: 1290, s: .5, dir: 1, pal: NPC[k], mood: 'sus', smile: -.6 }, t)); }
export function calc(t, a, rows) { if (a <= 0) return; const k = back(clamp(a), 2.2); X.save(); X.translate(540, 760); X.scale(k, k); X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.roundRect(-382, -222, 780, 470, 36); X.fill(); fillO(() => X.roundRect(-390, -230, 780, 460, 36), '#ffffff', 7);
  rows.forEach(([lab, val, col, ra], j) => { if (ra <= 0) return; X.globalAlpha = clamp(ra * 2); const y = -150 + j * 105; X.font = "50px 'Lilita One'"; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillStyle = OUT; X.fillText(lab, -340, y); X.textAlign = 'right'; X.fillStyle = col; X.fillText(val, 340, y); X.globalAlpha = 1; if (j === rows.length - 2 && rows[j + 1][3] > 0) { X.fillStyle = '#d6d0e0'; X.fillRect(-340, y + 50, 680, 6); } });
  X.restore(); }

