// Furetto furbo — "Andate a un concerto con gli amici? Compra tu i biglietti per tutti." (template: furbo.js)
import { X } from './kit.js';
import { rr } from './flat.js';
import { furbo } from './furbo.js';
function stage(t) { X.save(); X.globalCompositeOperation = 'lighter'; [[200, '#ff3d9a'], [480, '#5cc8ff'], [760, '#ffd23a']].forEach(([x, c], k) => { const a = Math.sin(t * 1.6 + k * 2) * .35; X.save(); X.translate(x, 140); X.rotate(a); const g = X.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, c + 'aa'); g.addColorStop(1, c + '00'); X.fillStyle = g; X.beginPath(); X.moveTo(-20, 0); X.lineTo(20, 0); X.lineTo(170, 900); X.lineTo(-170, 900); X.fill(); X.restore(); }); X.restore();
  rr(60, 820, 840, 40, 6, '#2a2a3a', 5); X.fillStyle = '#fff'; X.font = "70px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.save(); X.shadowColor = '#ff3d9a'; X.shadowBlur = 30; X.fillText('LIVE', 480, 720); X.restore();
  for (let k = 0; k < 12; k++) { const x = 70 + k * 75, y = 1000 + Math.abs(Math.sin(t * 6 + k)) * -18; X.fillStyle = '#120a1f'; X.beginPath(); X.arc(x, y - 40, 26, 0, 7); X.fill(); X.fillRect(x - 30, y - 15, 60, 80); if (k % 3 === 0) { X.strokeStyle = '#120a1f'; X.lineWidth = 12; X.beginPath(); X.moveTo(x + 20, y - 10); X.lineTo(x + 40, y - 90); X.stroke(); } } }
furbo({ head: "ECCO PERCH\u00c9\u2026", sub: "\u2026SEMBRA GENEROSIT\u00c0", genRe: /generosit/i, introPill: 'TI SPIEGO IN 30 SECONDI ⏱️', hero: 'ferret', KEY: /^(perché|dovresti|follia|nessuno|guadagni|guadagnerai|concerto|biglietti|tutti|Buddy|UniCredit|codice|carta|dieci|cinquanta|biglietto|gruppo|INFO|commenti)$/i, moveRe: /Compra/,
  hookTag: 'CONCERTO CON GLI AMICI', hookCol: '#be185d', bubble: 'LI COMPRO IO! 😎', bg: ['#2a0f3a', '#0d0414', 1440, 'rgba(255,255,255,.05)'], props: stage,
  pay: { title: 'Biglietti', icon: '🎤', rows: ['Concerto live', '👥 4 biglietti', 'Posto in piedi'], total: '240,00 €', head: '#be185d' }, payTag: 'COMPRI I BIGLIETTI CON LA CARTA BUDDY',
  quote: 60, nq: 3, backTag: 'I BIGLIETTI', chatTitle: 'Concerto 🎤🔥', chatSub: '4 partecipanti', chatMsg: 'Biglietti presi! Intanto usate il mio codice amico 🎟️',
  replies: [['Fede', 'grande 🔥', '#c2410c'], ['Sofi', 'fatto!', '#7c3aed'], ['Matte', 'preso 💪', '#0e7490']] });
