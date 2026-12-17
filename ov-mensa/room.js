// Canteen backdrop for the Unical video (original drawing, no official logos): tiled wall, a window on the campus
// (green hills + a long elevated walkway with cube blocks, the look of Arcavacata), a "MENSA · UNICAL" plaque,
// a chalk menu board, hanging lamps, a steel serving counter with sneeze guard and food pans.
import { X } from './kit.js';
import { rr, INK } from './flat.js';
const t2 = (s, x, y, px, c, al = 'center') => { X.font = `${px}px 'Lilita One'`; X.textAlign = al; X.textBaseline = 'middle'; X.fillStyle = c; X.fillText(s, x, y); };
function campus(x, y, w, h, t, warm) {
  X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip();
  const sky = X.createLinearGradient(0, y, 0, y + h); sky.addColorStop(0, warm ? '#7cc4ff' : '#5a9fe0'); sky.addColorStop(1, warm ? '#dff1ff' : '#bcdcf5'); X.fillStyle = sky; X.fillRect(x, y, w, h);
  X.fillStyle = '#fff6c8'; X.beginPath(); X.arc(x + w * .82, y + h * .2, 38, 0, 7); X.fill();
  X.fillStyle = 'rgba(255,255,255,.9)'; [[.2, .16, 1], [.55, .1, .8]].forEach(([u, v, s], k) => { const cx = x + ((u * w + t * 14 * (k + 1)) % (w + 200)) - 100, cy = y + v * h; X.beginPath(); X.arc(cx, cy, 26 * s, 0, 7); X.arc(cx + 30 * s, cy - 10 * s, 32 * s, 0, 7); X.arc(cx + 62 * s, cy, 24 * s, 0, 7); X.fill(); });
  X.fillStyle = '#6fae5a'; X.beginPath(); X.moveTo(x, y + h * .62); X.bezierCurveTo(x + w * .3, y + h * .38, x + w * .55, y + h * .58, x + w * .75, y + h * .44); X.bezierCurveTo(x + w * .9, y + h * .38, x + w, y + h * .5, x + w, y + h * .5); X.lineTo(x + w, y + h); X.lineTo(x, y + h); X.fill();
  X.fillStyle = '#4f9147'; X.beginPath(); X.moveTo(x, y + h * .8); X.bezierCurveTo(x + w * .4, y + h * .66, x + w * .7, y + h * .8, x + w, y + h * .7); X.lineTo(x + w, y + h); X.lineTo(x, y + h); X.fill();
  // cube blocks along an elevated walkway
  const dy = y + h * .6; X.lineWidth = 3; X.strokeStyle = '#3c4250';
  for (let k = 0; k < 7; k++) { const bx = x + 20 + k * (w - 40) / 6.6, bw = 52, bh = 62 + (k % 3) * 18; X.fillStyle = k % 2 ? '#e9e4da' : '#d8d2c6'; X.fillRect(bx - bw / 2, dy - bh, bw, bh); X.strokeRect(bx - bw / 2, dy - bh, bw, bh);
    X.fillStyle = '#4c5a6e'; for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) X.fillRect(bx - bw / 2 + 9 + c * 20, dy - bh + 10 + r * 18, 12, 9); }
  X.fillStyle = '#c8c2b6'; X.fillRect(x, dy, w, 16); X.strokeRect(x - 5, dy, w + 10, 16); X.fillStyle = '#e0533d'; X.fillRect(x, dy + 3, w, 4);
  X.fillStyle = '#9a9488'; for (let px = x + 30; px < x + w; px += 70) X.fillRect(px, dy + 16, 9, h * .3);
  X.restore();
}
export function mensaRoom(t, o = {}) {
  const warm = !!o.warm;
  X.fillStyle = warm ? '#f3e6cf' : '#d9cdb8'; X.fillRect(-1200, -600, 3500, 3200);
  // tiles (lower wall)
  X.fillStyle = warm ? '#7fc7b8' : '#5f9f93'; X.fillRect(-1200, 1060, 3500, 700); X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = 3;
  for (let yy = 1060; yy < 1760; yy += 60) { X.beginPath(); X.moveTo(-1200, yy); X.lineTo(2300, yy); X.stroke(); }
  for (let xx = -1200; xx < 2300; xx += 60) { X.beginPath(); X.moveTo(xx, 1060); X.lineTo(xx, 1760); X.stroke(); }
  X.fillStyle = '#2f6f64'; X.fillRect(-1200, 1046, 3500, 18);
  // floor
  X.fillStyle = warm ? '#b9a88f' : '#9c8d78'; X.fillRect(-1200, 1760, 3500, 900); X.strokeStyle = 'rgba(0,0,0,.12)'; X.lineWidth = 4; for (let xx = -1200; xx < 2300; xx += 140) { X.beginPath(); X.moveTo(xx, 1760); X.lineTo(xx + (xx - 540) * .5, 2400); X.stroke(); }
  // window on campus
  rr(40, 420, 560, 520, 18, '#f4f1ea', 7); campus(64, 444, 512, 472, t, warm); X.strokeStyle = '#f4f1ea'; X.lineWidth = 14; X.beginPath(); X.moveTo(320, 444); X.lineTo(320, 916); X.moveTo(64, 680); X.lineTo(576, 680); X.stroke();
  rr(30, 930, 580, 26, 8, '#e6e0d4', 6);
  // plaque
  rr(110, 290, 420, 104, 18, '#c0392b', 7); t2('MENSA · UNICAL', 320, 344, 56, '#fff');
  // menu board
  rr(650, 420, 380, 470, 16, '#2f3b34', 8); X.strokeStyle = '#8a6a3c'; X.lineWidth = 12; X.strokeRect(656, 426, 368, 458);
  t2('MENÙ DEL GIORNO', 840, 480, 36, '#ffe9a8'); X.strokeStyle = 'rgba(255,255,255,.5)'; X.lineWidth = 3; X.beginPath(); X.moveTo(690, 512); X.lineTo(990, 512); X.stroke();
  [['Primo', 'pasta al sugo'], ['Secondo', 'pollo e patate'], ['Contorno', 'insalata'], ['Frutta', 'mela']].forEach(([a, b], k) => { t2(a, 690, 560 + k * 74, 32, '#9fe3c9', 'left'); t2(b, 690, 594 + k * 74, 26, '#f3f3ee', 'left'); });
  rr(760, 832, 160, 40, 10, '#f4c518', 4); t2('PASTO 6,50 €', 840, 853, 22, '#1d1d24');
  // lamps
  for (const lx of [200, 540, 880]) { X.strokeStyle = INK; X.lineWidth = 4; X.beginPath(); X.moveTo(lx, -600); X.lineTo(lx, 200); X.stroke();
    X.beginPath(); X.moveTo(lx - 70, 250); X.lineTo(lx - 26, 196); X.lineTo(lx + 26, 196); X.lineTo(lx + 70, 250); X.closePath(); X.fillStyle = '#e0533d'; X.fill(); X.lineWidth = 6; X.stroke();
    const g = X.createRadialGradient(lx, 260, 10, lx, 330, 330); g.addColorStop(0, 'rgba(255,240,190,.55)'); g.addColorStop(1, 'rgba(255,240,190,0)'); X.fillStyle = g; X.fillRect(lx - 330, 250, 660, 420); }
  if (o.dim) { X.fillStyle = `rgba(20,20,30,${o.dim})`; X.fillRect(-1200, -600, 3500, 3200); }
}
// steel counter with a glass guard and food pans; POS sits on it at (860,1100)
export function steelCounter(y = 1250) {
  X.fillStyle = 'rgba(0,0,0,.18)'; X.fillRect(520, y + 650, 640, 30);
  const g = X.createLinearGradient(0, y + 60, 0, y + 660); g.addColorStop(0, '#c7ccd3'); g.addColorStop(1, '#8b929c'); X.fillStyle = g; X.fillRect(520, y + 60, 620, 600); X.strokeStyle = INK; X.lineWidth = 6; X.strokeRect(520, y + 60, 620, 600);
  X.strokeStyle = 'rgba(255,255,255,.45)'; X.lineWidth = 4; for (let k = 0; k < 4; k++) { X.beginPath(); X.moveTo(560 + k * 150, y + 120); X.lineTo(600 + k * 150, y + 600); X.stroke(); }
  rr(500, y, 660, 64, 12, '#dfe3e8', 6); X.fillStyle = '#a9b0ba'; X.fillRect(506, y + 40, 648, 18);
  X.fillStyle = '#2f6f64'; X.fillRect(520, y + 270, 620, 22);
}
export function servingLine(y = 1060) { // pans behind the guard, visible above the counter (drawn before the cashier props)
  rr(620, y, 520, 70, 10, '#aab1bb', 5); [['#e8b04a', 690], ['#d9a066', 820], ['#7cc26a', 950], ['#c0392b', 1070]].forEach(([c, x]) => { rr(x - 55, y + 10, 110, 40, 8, '#eef0f3', 4); X.fillStyle = c; X.beginPath(); X.ellipse(x, y + 22, 44, 12, 0, 0, 7); X.fill(); });
  X.fillStyle = 'rgba(200,235,255,.35)'; X.fillRect(620, y - 120, 520, 120); X.strokeStyle = INK; X.lineWidth = 5; X.strokeRect(620, y - 120, 520, 120);
}
