// Furetto furbo — "Organizzate un viaggio con gli amici? Offriti di prenotare tu… e ci guadagnerai." (template: furbo.js)
import { X } from './kit.js';
import { rr } from './flat.js';
import { furbo } from './furbo.js';
function suitcase(x, y, s, col) { X.save(); X.translate(x, y); X.scale(s, s); rr(-60, -150, 120, 150, 14, col, 6); X.strokeStyle = '#1d1d24'; X.lineWidth = 6; X.beginPath(); X.moveTo(-25, -150); X.lineTo(-25, -185); X.lineTo(25, -185); X.lineTo(25, -150); X.stroke(); X.fillStyle = '#1d1d24'; X.beginPath(); X.arc(-35, 8, 10, 0, 7); X.arc(35, 8, 10, 0, 7); X.fill(); X.restore(); }
function trip(t) { const pl = (t * 220) % 1500 - 300; X.save(); X.translate(pl, 560); X.font = "120px 'Lilita One'"; X.textAlign = 'center'; X.fillText('✈️', 0, 0); X.restore();
  [[610, '#e0232c'], [750, '#16a34a'], [890, '#f59e0b'], [330, '#6d4bff']].forEach(([x, c]) => suitcase(x, 1440, .7, c)); }
furbo({ head: "ECCO PERCH\u00c9\u2026", sub: "\u2026NESSUNO LO FA", genRe: /Nessuno/i, introPill: 'TI SPIEGO IN 30 SECONDI ⏱️', hero: 'ferret', KEY: /^(perché|dovresti|follia|nessuno|guadagni|viaggio|prenotare|guadagnerai|Buddy|UniCredit|codice|carta|dieci|cinquanta|quota|più|gruppo|INFO|commenti)$/i, moveRe: /Offriti/,
  hookTag: 'VIAGGIO CON GLI AMICI', hookCol: '#1e40af', bubble: 'PRENOTO IO! 😎', bg: ['#bfe3ff', '#7cc4ff', 1440, 'rgba(0,0,0,.08)'], props: trip,
  pay: { title: 'Prenotazione', icon: '✈️', rows: ['Volo + hotel', '👥 4 persone', '3 notti'], total: '480,00 €' }, payTag: 'PRENOTI CON LA CARTA BUDDY',
  quote: 120, nq: 3, backTag: 'LE QUOTE', chatTitle: 'Barcellona 2027 ✈️', chatSub: '4 partecipanti', chatMsg: 'Prima di partire: usate il mio codice amico ✈️',
  replies: [['Ale', 'fatto 🔥', '#c2410c'], ['Giulia', 'anche io!', '#7c3aed'], ['Davide', 'fatto 💪', '#0e7490']] });
