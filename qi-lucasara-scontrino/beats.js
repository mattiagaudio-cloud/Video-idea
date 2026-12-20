// Word-level beats of the benzina script (from timeline.json), shared by the alternative benzina videos.
import { wt } from './kit.js';
export function beats(L, C) {
  const w = (i, re, k) => wt(L[i], re, k);
  return { fermo: w(0, /FERMO|Fermo/), cosi: w(0, /così/), perdi: w(0, /perdi/), soldi: w(0, /soldi/), n1: w(1, new RegExp(C.who1)), n2: w(1, new RegExp(C.who2)), venti: w(1, /venti|dieci/), ma: w(1, /^ma$/), bon: w(1, /guadagnato/), c50: w(1, /TRENTA|trenta|QUARANTA|quaranta/),
    p1: w(2, /paga/), carta1: w(2, /carta/), ven2: w(2, /venti|dieci/), and: w(2, /andati/i), ciao: w(2, /Ciao/),
    apre: w(3, /apre/), conto: w(3, /conto/), cod: w(3, /codice/), paga2: w(3, /^paga/), carta2: w(3, /carta/),
    ris: w(4, /Risultato/), arr: w(4, /arrivano/), cin: w(4, /cinquanta/), pag: w(4, /pagat/), tre4: w(4, /TRENTA|QUARANTA/), tas: w(4, /tasca/),
    fin: w(5, /finita/), amico: w(5, /amico/), alt: w(5, /altri/), cen: w(5, /cento/), ind: w(5, /Indovina/), pieno: w(5, /pieno/),
    acq: w(6, /acquisto/), dieci: w(6, /dieci/), tre: w(6, /trenta/), vale: w(6, /Vale/), ven: w(6, /venti/) };
}
export const KEY = /^(fermo|così|perdi|soldi|guadagnato|trenta|quaranta|carta|andati|ciao|banca|nuova|codice|risultato|cinquanta|pagata|tasca|finita|amico|cento|indovina|pieno|acquisto|dieci|giorni|venti|gennaio|tutorial|scrivimi)$/i;
