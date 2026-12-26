// Furetto furbo — "Fate la colletta per il compleanno di un amico? Offriti di comprare tu la sorpresa." (template: furbo.js)
import { X } from './kit.js';
import { furbo } from './furbo.js';
import { gift, cake } from './more.js';
function party(t) { [[110, 330, '#e0232c'], [830, 300, '#2f6bff'], [200, 560, '#f4c518']].forEach(([x, y, c], k) => { const yy = y + Math.sin(t * 1.5 + k) * 14; X.strokeStyle = 'rgba(0,0,0,.35)'; X.lineWidth = 3; X.beginPath(); X.moveTo(x, yy + 60); X.lineTo(x, yy + 200); X.stroke(); X.fillStyle = c; X.beginPath(); X.ellipse(x, yy, 46, 58, 0, 0, 7); X.fill(); X.lineWidth = 5; X.strokeStyle = '#1d1d24'; X.stroke(); });
  gift(560, 760, 1.1, 0); X.save(); X.translate(560, 560); X.font = "90px 'Anton'"; X.fillStyle = '#1d1d24'; X.textAlign = 'center'; X.fillText('?', 0, 0); X.restore(); }
furbo({ hero: 'ferret', KEY: /^(motivo|generoso|guadagno|guadagnerai|colletta|compleanno|sorpresa|Buddy|UniCredit|codice|carta|dieci|cinquanta|quota|più|gruppo|INFO|commenti)$/i, moveRe: /Offriti/,
  hookTag: 'COLLETTA PER UN COMPLEANNO', hookCol: '#7c3aed', bubble: 'LA COMPRO IO! 😎', bg: ['#ffe4ef', '#f7b6cf', 1440, 'rgba(0,0,0,.08)'], props: party,
  pay: { title: 'Ordine online', icon: '🎁', rows: ['Sorpresa per Marco', '👥 4 amici'], total: '120,00 €', head: '#7c3aed' }, payTag: 'PAGHI LA SORPRESA CON LA CARTA BUDDY',
  quote: 30, nq: 3, backTag: 'LE QUOTE', chatTitle: 'Compleanno Marco 🎂', chatSub: '4 partecipanti (Marco escluso 🤫)', chatMsg: 'Sorpresa presa! Usate il mio codice amico 🎁',
  replies: [['Ale', 'fatto 🔥', '#c2410c'], ['Giulia', 'anche io!', '#7c3aed'], ['Davide', 'fatto 🎉', '#0e7490']] });
