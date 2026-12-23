// Video 1 (v3): hook → threat card → map of Venezuela → the house in the Llanos → inside, the grandfather tells → shadow puppets → 50 €.
export function beats(L) {
  const W_ = (i, re, k = 0) => { const m = L[i].words.filter(w => re.test(w.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
  const S = {
    vic: W_(0, /vicino/), sic: W_(0, /sicuro/), lont: W_(1, /lontano/), gia: W_(1, /^è$/), die: W_(1, /dietro/), te: W_(1, /te\./),
    lla: W_(2, /Venezuela/), sil: W_(2, /Silbón/), llanos: W_(3, /Llanos/), casa: W_(3, /^a$/), mateo: W_(3, /Mateo/),
    suo: W_(4, /Suo/), notte: W_(4, /notte/), el4: W_(4, /^El$/), posa: W_(4, /posa/), sac: W_(4, /sacco/), conta: W_(4, /conta/), dentro: W_(4, /dentro/),
    qa: W_(5, /quest/), nel: W_(5, /sacco/), ossa: W_(5, /ossa/), c50: W_(6, /cinquanta/),
    banca: W_(7, /banca/), cod: W_(7, /codice/), acq: W_(7, /acquisto/), carta: W_(7, /carta/), guad: W_(7, /guadagnare/), g50: W_(7, /cinquanta/),
    fisc: W_(8, /fischiare/), ogni: W_(8, /ogni/), alt: W_(8, /altri/), cen: W_(8, /cento/), cinq: W_(8, /cinquemila/),
    ecco: W_(9, /Ecco/), quindi: W_(10, /Quindi/), scap: W_(10, /scappare/), vuoi: W_(10, /Vuoi/),
  };
  S.fis = S.sil + .35; S.uno2 = S.dentro;
  const T = { card: L[2].t0, map: L[3].t0 - .12, house: S.casa - .1, inside: L[4].t0 - .12, walk: S.el4 - .1, how: L[7].t0 }, END = S.vuoi - .1;
  const CUT = [0, L[1].t0 - .12, L[2].t0 - .15, T.map, T.house, T.inside, S.el4 - .12, L[5].t0 - .1, S.c50 - .4, L[7].t0 - .15, L[8].t0 - .15, L[9].t0 - .15, L[10].t0 - .1];
  const ORDER = [0, 1, 2, 12, 13, 14, 3, 4, 5, 6, 7, 8, 9];
  function events(CUT) { const EV = [], at = (t, type, v) => EV.push({ t: +t.toFixed(3), type, ...(v !== undefined ? { v } : {}) });
    at(0, 'amb_sunset'); at(.1, 'whistle_near'); at(S.sic - .25, 'whoosh'); at(CUT[1], 'amb_night'); at(S.lont - .2, 'whistle_far'); at(S.gia - .1, 'boom'); at(S.die, 'heart'); at(S.te, 'sting');
    at(CUT[2], 'whoosh'); at(T.card, 'thump'); for (let k = 0; k < 26; k += 2) at(S.sil - .4 + k / 26 * 1.1, 'tick', .5 + k / 52); at(S.sil + .75, 'thump'); at(S.fis - .1, 'stamp');
    at(CUT[3], 'amb_map'); at(CUT[3], 'whoosh'); at(T.map + .1, 'thump'); at(S.llanos, 'ding');
    at(CUT[4], 'amb_rain'); at(CUT[4], 'whoosh'); [0, .25, .5, .75].forEach(d => at(T.house + d, 'step', .35)); at(S.mateo, 'pop');
    at(CUT[5], 'whoosh');
    at(CUT[6], 'amb_hide'); at(CUT[6], 'whoosh'); [0, .25, .5, .75].forEach(d => at(T.walk + d * 1.1, 'step', .5)); at(S.sac - .1, 'sackdown'); for (let k = 0; k < 9; k++) at(S.conta + .05 + k * (S.uno2 + .3 - S.conta) / 9, 'scratch');
    at(S.nel - .05, 'rustle'); at(S.ossa, 'slash'); at(S.qa + .1, 'pop'); at(S.c50 - .4, 'riser', .5); at(S.c50 - .1, 'shimmer'); at(S.c50, 'coins'); at(S.c50 + .25, 'boom', .5);
    at(CUT[9], 'whoosh'); at(S.banca - .15, 'pop'); [S.cod, S.acq, S.guad].forEach(x => at(x - .1, 'pop')); at(S.carta, 'beep'); at(S.g50, 'coin');
    at(CUT[10], 'whoosh'); at(S.fisc - .3, 'whistle_mid'); at(S.ogni + .3, 'pop'); at(S.ogni + .35, 'coin'); at(S.alt + .05, 'pop'); at(S.alt + .1, 'coin'); at(S.cen - .6, 'riser', .8); for (let k = 0; k < 14; k++) at(S.cen - .05 + k * .07, 'pop', .35); at(S.cinq - .2, 'boom'); at(S.cinq, 'coins');
    at(CUT[11], 'amb_night'); at(CUT[11], 'whoosh'); at(S.ecco - .2, 'whistle_gold'); at(S.quindi, 'whistle_far'); at(S.scap - .2, 'shimmer'); at(END, 'whoosh'); at(END + .5, 'notif'); at(END + 1.1, 'pop');
    return EV.sort((a, b) => a.t - b.t); }
  return { S, T, END, CUT, ORDER, SAME: [7, 8], events };
}
