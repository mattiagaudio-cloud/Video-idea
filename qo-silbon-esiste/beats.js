// Video 2 timing: "El Silbón esiste davvero?" — curiosity hook (7 notes), then "una cosa che esiste davvero c'è" → 50 €.
export function beats(L) {
  const W_ = (i, re, k = 0) => { const m = L[i].words.filter(w => re.test(w.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
  const S = {
    esi: W_(0, /esiste/), dav: W_(0, /davvero/), lla: W_(1, /Llanos/), sette: W_(1, /sette/), notes: ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'].map(n => W_(1, new RegExp('^' + n + '[,.]'))),
    nes: W_(2, /Nessuno/), dim: W_(2, /dimostrato/), ma: W_(2, /^Ma$/), es2: W_(2, /esiste/), banca2: W_(2, /banca/), c50: W_(2, /cinquanta/),
    ti: W_(3, /^Ti$/), cod: W_(3, /codice/), acq: W_(3, /acquisto/), carta: W_(3, /carta/), guad: W_(3, /guadagni/), g50: W_(3, /cinquanta/),
    come: W_(4, /^come$/), conta: W_(4, /conta/), sacco: W_(4, /sacco/), tu: W_(4, /^tu$/), ogni: W_(4, /ogni/), alt: W_(4, /altri/), cen: W_(4, /cento/), cinq: W_(4, /cinquemila/),
    l5: L[5].t0, si5: W_(5, /^sì/), vuoi: W_(5, /Vuoi/),
  };
  Object.assign(S, { sil: S.nes, fis: S.nes + .3, banca: S.ti - .1, sac: S.come + .5, uno2: S.sacco + .1, fisc: S.tu, quindi: S.l5, scap: S.si5 });
  const T = { card: S.nes, walk: S.come - .35, how: S.ti }, END = S.vuoi - .1;
  const CUT = [0, L[1].t0 - .12, S.nes - .12, S.ma - .1, S.ti - .15, S.come - .15, S.tu - .1, S.l5 - .1];
  // scene to draw for each cut (index into scenes, or a function getting the shared helpers)
  const ORDER = [10, 11, (t, c) => { c.scenes[2](t); c.stamp(t, S.dim, 'NON CONFERMATO', '#ff3b4f', 540, 960, -.16); },
    (t, c) => { c.scenes[5](t); c.stamp(t, S.es2, 'ESISTE ✓', '#1f9e4f', 640, 340, -.08); }, 6, 3, 7, 9];
  function events(CUT) { const EV = [], at = (t, type, v) => EV.push({ t: +t.toFixed(3), type, ...(v !== undefined ? { v } : {}) });
    at(0, 'amb_night'); at(0, 'static'); at(.2, 'whistle_far'); at(S.esi - .1, 'boom'); at(S.esi, 'glitch');
    at(CUT[1], 'whoosh'); at(S.sette - .2, 'shimmer', .6); S.notes.forEach((x, k) => at(x - .03, 'wnote', k));
    at(CUT[2], 'whoosh'); at(T.card, 'thump'); for (let k = 0; k < 26; k += 2) at(S.sil - .4 + k / 26 * 1.1, 'tick', .5 + k / 52); at(S.dim, 'stamp');
    at(CUT[3], 'amb_hide'); at(CUT[3], 'whoosh'); at(S.es2, 'stamp'); at(S.es2 + .05, 'ding'); at(S.c50 - .4, 'riser', .5); at(S.c50 - .1, 'shimmer'); at(S.c50, 'coins'); at(S.c50 + .25, 'boom', .5);
    at(CUT[4], 'whoosh'); at(S.banca - .15, 'pop'); [S.cod, S.acq, S.guad].forEach(x => at(x - .1, 'pop')); at(S.carta, 'beep'); at(S.g50, 'coin');
    at(CUT[5], 'whoosh'); [0, .25, .5, .75].forEach(d => at(T.walk + d * 1.1, 'step', .5)); at(S.sac - .1, 'sackdown'); for (let k = 0; k < 9; k++) at(S.conta + .05 + k * (S.uno2 + .3 - S.conta) / 9, 'scratch');
    at(CUT[6], 'whoosh'); at(S.fisc - .1, 'whistle_mid'); at(S.ogni + .3, 'pop'); at(S.ogni + .35, 'coin'); at(S.alt + .05, 'pop'); at(S.alt + .1, 'coin'); at(S.cen - .6, 'riser', .8); for (let k = 0; k < 14; k++) at(S.cen - .05 + k * .07, 'pop', .35); at(S.cinq - .2, 'boom'); at(S.cinq, 'coins');
    at(CUT[7], 'amb_night'); at(CUT[7], 'whoosh'); at(S.quindi, 'whistle_far'); at(S.scap - .2, 'shimmer'); at(END, 'whoosh'); at(END + .5, 'notif'); at(END + 1.1, 'pop');
    return EV.sort((a, b) => a.t - b.t); }
  return { S, T, END, CUT, ORDER, SAME: [], events, TEASER: [.3, ['…E UNA BANCA CHE TI FA', 'GUADAGNARE 50 € 💰'], S.nes - .12, 205] };
}
