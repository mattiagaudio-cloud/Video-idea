// Furetto furbo — "Cena a casa con gli amici? Offriti di fare tu la spesa." (template: furbo.js, POS payment)
import { X } from './kit.js';
import { rr } from './flat.js';
import { furbo } from './furbo.js';
function kitchen(t) { rr(60, 760, 840, 40, 8, '#8b5a2b', 6); [[230, '#e0232c'], [480, '#f59e0b'], [720, '#16a34a']].forEach(([x, c], k) => { rr(x - 70, 600, 140, 160, 10, '#f4e3c3', 6); X.fillStyle = c; X.beginPath(); X.arc(x - 20, 600, 30, Math.PI, 0); X.fill(); X.fillStyle = '#7a5a2a'; X.fillRect(x + 10, 540, 18, 70); });
  X.save(); X.translate(480, 420); const s = 1 + Math.sin(t * 3) * .03; X.scale(s, s); X.font = "120px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('🍝', 0, 0); X.restore(); }
furbo({ head: "ECCO PERCH\u00c9\u2026", sub: "\u2026SEMBRA UNA FOLLIA", genRe: /follia/i, introPill: 'TI SPIEGO IN 30 SECONDI ⏱️', hero: 'ferret', KEY: /^(perché|dovresti|follia|nessuno|guadagni|guadagnerai|cena|spesa|Buddy|UniCredit|codice|carta|dieci|cinquanta|scontrino|restano|gruppo|INFO|commenti)$/i, moveRe: /Offriti/,
  hookTag: 'CENA A CASA CON GLI AMICI', hookCol: '#c2410c', bubble: 'LA FACCIO IO! 😎', bg: ['#fff1dc', '#f5c98f', 1440, 'rgba(0,0,0,.08)'], props: kitchen,
  pay: { title: 'Spesa', icon: '🛒', rows: ['Cena per 4'], total: '80,00 €' }, payMode: 'pos', posLabel: 'SPESA', payTag: 'PAGHI LA SPESA CON LA CARTA BUDDY',
  quote: 20, nq: 3, backTag: 'LO SCONTRINO', chatTitle: 'Cena sabato 🍝', chatSub: '4 partecipanti', chatMsg: 'Spesa fatta! Ah, usate il mio codice amico 🍝',
  replies: [['Ale', 'fatto 🔥', '#c2410c'], ['Giulia', 'anche io!', '#7c3aed'], ['Davide', 'fatto 🍷', '#0e7490']] });
