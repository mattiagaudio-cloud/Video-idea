// Furetto furbo — "Affittate una casa per Capodanno con gli amici? Offriti di pagarla tu." (template: furbo.js)
import { X } from './kit.js';
import { rr } from './flat.js';
import { furbo } from './furbo.js';
function fireworks(t) { [[200, 380, '#ffd23a', 0], [760, 330, '#ff5fa2', .7], [480, 250, '#5cc8ff', 1.4]].forEach(([x, y, c, ph]) => { const q = ((t + ph) % 2.1) / 2.1; if (q > .75) return; X.save(); X.globalAlpha = 1 - q / .75; X.strokeStyle = c; X.lineWidth = 6; X.lineCap = 'round';
  for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283, r = 30 + q * 150; X.beginPath(); X.moveTo(x + Math.cos(a) * r * .6, y + Math.sin(a) * r * .6); X.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); X.stroke(); } X.restore(); }); }
function house(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); rr(-200, -260, 400, 260, 8, '#f6e7c8', 7); X.fillStyle = '#c0392b'; X.strokeStyle = '#1d1d24'; X.lineWidth = 7; X.beginPath(); X.moveTo(-240, -250); X.lineTo(0, -430); X.lineTo(240, -250); X.closePath(); X.fill(); X.stroke();
  [[-110, -170], [110, -170]].forEach(([wx, wy]) => rr(wx - 50, wy - 45, 100, 90, 6, '#ffd76a', 5)); rr(-45, -120, 90, 120, 6, '#8b5a2b', 5); X.fillStyle = '#fff'; X.font = "58px 'Anton'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('2027', 0, -310); X.restore(); }
furbo({ head: "ECCO PERCH\u00c9\u2026", sub: "\u2026SEMBRA UNA FOLLIA", genRe: /follia/i, introPill: 'TI SPIEGO IN 30 SECONDI ⏱️', hero: 'ferret', KEY: /^(perché|dovresti|follia|nessuno|guadagni|guadagnerai|Capodanno|pagarla|Buddy|UniCredit|codice|carta|casa|dieci|cinquanta|parte|anno|gruppo|INFO|commenti)$/i, moveRe: /Offriti/,
  hookTag: 'CAPODANNO CON GLI AMICI', hookCol: '#7c3aed', bubble: 'PAGO IO! 😎', bg: ['#1b1440', '#0b0820', 1440, 'rgba(255,255,255,.05)'],
  props: (t) => { fireworks(t); house(640, 1000, .9); },
  pay: { title: 'Casa vacanze', icon: '🏠', rows: ['Capodanno', '👥 4 persone', '2 notti'], total: '400,00 €', head: '#7c3aed' }, payTag: 'PAGHI LA CASA CON LA CARTA BUDDY',
  quote: 100, nq: 3, backTag: 'LE PARTI', backPill: '+50 € PER IL 2027', chatTitle: 'Capodanno 🎆', chatSub: '4 partecipanti', chatMsg: 'Prima di Capodanno usate il mio codice amico 🎆',
  replies: [['Ale', 'fatto 🔥', '#c2410c'], ['Giulia', 'anche io!', '#7c3aed'], ['Davide', 'fatto 🥂', '#0e7490']] });
