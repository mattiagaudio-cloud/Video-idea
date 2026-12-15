"""Original background music + ambience for a project → <proj>/audio/bgm.wav (stereo 48k).
Real-instrument samples (lemo-opuscar sampler: Salamander piano, FreePats bass/guitars/uke/kalimba/drum kit) + synthesized ambience.
Arrangement follows timeline.json: light during the hook, full groove from the "how" line, a breath before
"La banca? Si chiama Buddy." with a hit on the name, then groove to the end with a fade.
Usage: python bgm.py <proj> <theme>   themes: perche | mattina | capodanno | calcetto"""
import json, os, sys
import numpy as np, soundfile as sf
LIB = os.environ.get('LIB', '/root/lemo-opuscar'); sys.path.insert(0, LIB); sys.path.insert(0, os.path.join(LIB, 'core/audio'))
from core.audio import sampler as S
from sfx import SR, noise, lp, hp, bp, add, t_, env_exp
S.seed(7); R = np.random.default_rng(5)

PROJ, THEME = sys.argv[1], sys.argv[2]
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', PROJ)
TL = json.load(open(os.path.join(HERE, 'timeline.json'))); L = TL['lines']
DUR = json.load(open(os.path.join(HERE, 'events.json')))['dur']
T_FULL = L[1]['t1'] - .1        # groove kicks in as the "how" starts
T_REV = L[-2]['t0'] - .15                              # breath before "La banca? Si chiama Buddy."
w = L[-2].get('words') or []
T_HIT = next((x['t0'] for x in w if 'Buddy' in x.get('w', x.get('text', ''))), L[-2]['t1'] - .45)
T_BACK = L[-2]['t1'] + .1
if not any('Buddy' in x.get('w', '') for x in w): T_HIT = L[-2]['t1'] - .4; T_REV = T_HIT - .55; T_BACK = T_HIT   # no reveal line: short breath + hit on the payoff

THEMES = {
  # bpm, chords (root midi + quality per bar), lead instrument, chord instrument, bass, drum feel
  'perche':    dict(bpm=96,  key=[(53, 'M'), (57, 'm'), (58, 'M'), (60, 'M')], chord='piano', lead='kalimba', bass='electric_bass', feel='lofi'),
  'mattina':   dict(bpm=100, key=[(55, 'M'), (52, 'm'), (48, 'M'), (50, 'M')], chord='ukulele', lead='kalimba', bass='electric_bass', feel='light'),
  'capodanno': dict(bpm=120, key=[(57, 'm'), (53, 'M'), (48, 'M'), (55, 'M')], chord='piano', lead='piano', bass='electric_bass', feel='house'),
  'mezzanotte': dict(bpm=104, key=[(48, 'M'), (57, 'm'), (53, 'M'), (55, 'M')], chord='piano', lead='kalimba', bass='electric_bass', feel='light'),
  'iphone':    dict(bpm=122, key=[(50, 'm'), (46, 'M'), (53, 'M'), (48, 'M')], chord='piano', lead='piano', bass='electric_bass', feel='house'),
  'settimana': dict(bpm=106, key=[(55, 'M'), (52, 'm'), (48, 'M'), (50, 'M')], chord='piano', lead='kalimba', bass='electric_bass', feel='light'),
  'calcetto':  dict(bpm=110, key=[(52, 'm'), (48, 'M'), (55, 'M'), (50, 'M')], chord='electric_guitar', lead='piano', bass='electric_bass', feel='rock'),
}
C = THEMES['mezzanotte' if THEME == 'natale3d' else THEME]; BEAT = 60 / C['bpm']; BAR = 4 * BEAT
def triad(r, q): return [r, r + (4 if q == 'M' else 3), r + 7]
def sect(t):
    if T_REV <= t < T_BACK: return 'rev'
    return 'hook' if t < T_FULL else 'full'

ev = []
def E(t, inst, p, d, v, pan=0, g=1.0):
    if t < DUR - .2 and sect(t) != 'rev': ev.append((t, inst, p, d, v, pan, g))
nbar = int(DUR / BAR) + 2
for b in range(nbar):
    t0 = b * BAR; r, q = C['key'][b % 4]; tri = triad(r, q)
    full = sect(t0 + .01) == 'full' or sect(t0 + BAR * .5) == 'full'
    # ---- chords
    if C['chord'] == 'piano' and C['feel'] == 'house':          # offbeat stabs
        for k in range(4): [E(t0 + k * BEAT + BEAT / 2, 'piano', n, BEAT * .4, .5 if full else .35, -.15 + .1 * i) for i, n in enumerate(tri)]
    elif C['chord'] == 'piano':                                  # soft lo-fi block chords, 2 per bar
        for k in (0, 2.5): [E(t0 + k * BEAT + i * .012, 'piano', n, BEAT * 1.4, .42, -.2 + .15 * i) for i, n in enumerate(tri + [tri[0] + 12])]
    elif C['chord'] == 'ukulele':                                # island strum: D DU UDU
        for k, d in [(0, 1), (1, 1), (1.5, 0), (2.5, 0), (3, 1), (3.5, 0)]:
            for i, n in enumerate(tri + [tri[0] + 12] if d else [tri[0] + 12] + tri[::-1]): E(t0 + k * BEAT + i * .014, 'ukulele', n + 12 if n < 60 else n, BEAT * .45, .45, .25)
    else:                                                        # clean guitar 8th-note pulse
        for k in range(8):
            for i, n in enumerate([tri[0], tri[2], tri[0] + 12]): E(t0 + k * BEAT / 2 + i * .008, 'electric_guitar', n, BEAT * .42, .4 if full else .3, .3, .6)
    # ---- bass (full only)
    if full:
        if C['feel'] == 'house': [E(t0 + k * BEAT + BEAT / 2, C['bass'], r - 24, BEAT * .45, .75, 0) for k in range(4)]
        elif C['feel'] == 'rock': [E(t0 + k * BEAT / 2, C['bass'], r - 24, BEAT * .4, .7, 0) for k in range(8)]
        else: [E(t0 + k * BEAT, C['bass'], r - 24 + (7 if k == 3 else 0), BEAT * .8, .7, 0) for k in range(4)]
    # ---- lead motif (original 4-bar phrase on chord tones), every bar in full, every other in hook
    if full or b % 2 == 0:
        mot = [(0, 2), (.5, 1), (1, 0), (2, 1), (2.5, 2), (3, 3)] if b % 2 == 0 else [(0, 3), (1, 2), (1.5, 1), (3, 0)]
        for k, j in mot:
            n = (tri + [tri[0] + 12])[j] + (12 if C['lead'] != 'piano' else 12)
            E(t0 + k * BEAT, C['lead'], n, BEAT * .6, .5 if full else .4, -.3, .8)
    # ---- drums
    if full:
        f = C['feel']
        for k in range(4):
            tb = t0 + k * BEAT
            if f == 'house' or k in (0, 2) or (f == 'rock' and k == 2): E(tb, 'drum_kit', 'kick_drum_left', None, .7 if f != 'lofi' else .55)
            if k in (1, 3): E(tb, 'drum_kit', 'snare_2' if f != 'house' else 'snare_1', None, .45 if f != 'rock' else .6, .05)
            for h in (0, .5): E(tb + h * BEAT + (.02 if f == 'lofi' and h else 0), 'drum_kit', 'hi_hat_closed', None, .35 if h else .45, -.2)
            if f == 'house' and k % 2 == 1: E(tb + BEAT / 2, 'drum_kit', 'hi_hat_open', None, .3, .2)
        if f == 'light': E(t0 + 3.5 * BEAT, 'drum_kit', 'snare_rest_1', None, .3)
    elif C['feel'] in ('house', 'rock'):                          # hook: just a pulse
        for k in range(4): E(t0 + k * BEAT, 'drum_kit', 'kick_drum_left', None, .45)
# hit on the name + crash when the groove comes back
hit = [(T_HIT, 'drum_kit', 'crash_left', None, .55, .1, 1.0), (T_HIT, 'drum_kit', 'kick_drum_left', None, .85, 0, 1.0)]
hit += [(T_HIT + i * .012, 'piano', n, 1.6, .6, -.2 + .15 * i, 1.0) for i, n in enumerate(triad(*C['key'][0]) + [C['key'][0][0] + 12])]
music = S.render(ev + hit, dur=DUR + .5)
music = S.room(music, size=.35, mix=.14)
music = music / (np.sqrt(np.mean(music ** 2)) + 1e-9) * .075   # same bed level for every theme
N = len(music); tt = np.arange(N) / SR
fade = np.clip((DUR - tt) / 1.2, 0, 1) * np.clip(tt / .25, 0, 1)
music = music * fade[:, None]

# ---- ambience (synthesized)
amb = np.zeros((N, 2))
def chirp(f0, f1, d):
    x = t_(d); f = np.linspace(f0, f1, len(x)) * (1 + .06 * np.sin(2 * np.pi * 38 * x)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * x / d) ** 2
def crowd(d, lo=250, hi=2600):
    x = bp(noise(d), lo, hi); m = lp(R.standard_normal(len(x)), 3) ; m = .6 + .4 * m / (np.abs(m).max() + 1e-9); return x * m
if THEME == 'mattina':                                           # birds outside the window, fading as the day goes on
    t = .4
    while t < DUR - 1:
        n = R.integers(2, 5); f = R.uniform(2600, 4200)
        for k in range(n): add(amb, chirp(f, f * R.uniform(1.15, 1.5), .07) * .5, t + k * .11, .22 * max(.25, 1 - t / 22), pan=R.uniform(-.7, .7))
        t += R.uniform(.7, 1.9)
if THEME == 'calcetto':                                          # small pitch: crowd murmur + chants, swell on the payoff
    c = crowd(N / SR); g = .05 + .07 * np.exp(-((tt - L[4]['t1']) / 1.2) ** 2)
    amb[:, 0] += c * g; amb[:, 1] += np.roll(c, 2400) * g
if THEME == 'capodanno':                                         # party next door + distant crackles
    c = lp(crowd(N / SR, 200, 1800), 1400); amb[:, 0] += c * .035; amb[:, 1] += np.roll(c, 3000) * .035
    for t in np.arange(1.5, DUR - 1, 2.3):
        for k in range(R.integers(4, 9)): add(amb, hp(noise(.02), 2000) * np.exp(-np.arange(int(.02 * SR)) / 200), t + R.uniform(0, .5), .05, pan=R.uniform(-.8, .8))
if THEME in ('mezzanotte', 'natale3d', 'settimana'):                                       # sleigh-bell jingles on the groove + soft winter wind
    def jingle():
        d = .18; y = np.zeros(int(d * SR))
        for k in range(6): c = np.sin(2 * np.pi * R.uniform(5200, 7800) * t_(.08)) * env_exp(.08, .02) + hp(noise(.08), 6000) * env_exp(.08, .01) * .5; s_ = int(R.uniform(0, .05) * SR); y[s_:s_ + len(c)] += c[:len(y) - s_]
        return y
    for t in np.arange(T_FULL, DUR - .5, BEAT / 2):
        if not (T_REV <= t < T_BACK): add(amb, jingle(), t, .05 if (t - T_FULL) % BEAT < .01 else .03, pan=.3)
    wd = lp(noise(N / SR), 500) * (.6 + .4 * np.sin(2 * np.pi * .13 * tt)); amb[:, 0] += wd * .02; amb[:, 1] += np.roll(wd, 5000) * .02
amb = amb * fade[:, None]
sf.write(os.path.join(HERE, 'audio/bgm.wav'), (music + amb).astype(np.float32), SR)
print(PROJ, THEME, 'bgm', round(N / SR, 2), 's', 'hit', round(T_HIT, 2))
