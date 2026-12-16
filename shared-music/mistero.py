"""Original sneaky "mystery" bed for the wolf videos → <proj>/audio/bgm.wav (stereo 48k).
Pizzicato bass + violin pizz motif in C minor, low piano hits, clock-like ticks; a soft beat comes in on "furba",
a full stop with a deep hit on "E sai cosa succede dopo?", then the groove returns brighter for the payoff.
Usage: python mistero.py <proj>"""
import json, os, re, sys
import numpy as np, soundfile as sf
LIB = os.environ.get('LIB', '/root/lemo-opuscar'); sys.path.insert(0, LIB); sys.path.insert(0, os.path.join(LIB, 'core/audio'))
from core.audio import sampler as S
from sfx import SR, noise, lp, bp, t_, env_exp
S.seed(11)
PROJ = sys.argv[1]; HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', PROJ)
TL = json.load(open(os.path.join(HERE, 'timeline.json'))); L = TL['lines']; DUR = json.load(open(os.path.join(HERE, 'events.json')))['dur']
def wt(rx, after=0):
    for l in L:
        if l['t0'] < after: continue
        for w in l['words']:
            if re.search(rx, w['w'], re.I): return w['t0']
    return None
T_BEAT = wt(r'^furba') or L[3]['t0']; T_STOP = (wt(r'^sai$', T_BEAT) or L[4]['t0']) - .35; T_BACK = wt(r'^(riceve|arrivano)$', T_BEAT) or L[4]['t0'] + 1.2
BPM = 104; BEAT = 60 / BPM; BAR = 4 * BEAT
bass = [[48, None, 51, None, 55, None, 54, 55], [48, None, 51, None, 55, 56, 55, None], [44, None, 48, None, 51, None, 50, 51], [43, None, 47, None, 50, 49, 50, None]]
mel = [[(1, 67), (1.5, 68), (2.5, 67), (3.5, 63)], [(1, 63), (1.5, 62), (2.5, 63), (3, 67)], [(1, 68), (1.5, 67), (2.5, 65), (3.5, 63)], [(1, 62), (2, 63), (2.5, 65), (3, 67)]]
roots = [48, 48, 44, 43]
ev = []
def E(t, *a):
    if t < DUR - .15 and not (T_STOP <= t < T_BACK - .02): ev.append((t,) + a)
nb = int(DUR / BAR) + 2
for b in range(nb):
    t0 = b * BAR; k = b % 4; beat = t0 + .01 >= T_BEAT and not (T_STOP <= t0 < T_BACK); bright = t0 >= T_BACK
    for j, n in enumerate(bass[k]):
        if n: E(t0 + j * BEAT / 2, 'cellos_pizz', n - 12, BEAT * .45, .85 if j % 2 == 0 else .6, -.1, 1.0)
    for x, n in mel[k]: E(t0 + x * BEAT, 'violins_pizz', n + (12 if bright else 0), BEAT * .4, .55, .3, .8)
    E(t0, 'piano', roots[k] - 12, BAR * .9, .55, 0, .9); E(t0 + .01, 'piano', roots[k] - 24, BAR * .9, .45, 0, .8)
    for j in range(8): E(t0 + j * BEAT / 2, 'drum_kit', 'hi_hat_closed', None, .28 if j % 2 else .38, .35, .6)   # clock ticks
    if beat:
        for j in range(4):
            if j in (0, 2) or (j == 3 and k % 2): E(t0 + j * BEAT + (BEAT / 2 if j == 3 else 0), 'drum_kit', 'kick_drum_left', None, .7, 0, 1.0)
            if j in (1, 3): E(t0 + j * BEAT, 'drum_kit', 'snare_2', None, .42, .05, .9)
        if bright: [E(t0 + j * BEAT / 4, 'drum_kit', 'hi_hat_closed', None, .22, -.3, .5) for j in range(16) if j % 4 == 3]
    if bright and k % 2 == 0: E(t0, 'violins', 72 if k == 0 else 68, BAR * 1.8, .35, -.2, .5)
hits = [(T_STOP + .02, 'drum_kit', 'kick_drum_left', None, .9, 0, 1.0), (T_STOP + .02, 'piano', 24, 3.0, .8, 0, 1.0), (T_STOP + .02, 'piano', 36, 3.0, .6, 0, 1.0),
        (T_BACK, 'drum_kit', 'crash_left', None, .55, .1, 1.0), (T_BACK, 'drum_kit', 'kick_drum_left', None, .85, 0, 1.0)]
hits += [(T_BACK + i * .012, 'piano', n, 1.8, .55, -.2 + .15 * i, 1.0) for i, n in enumerate([60, 63, 67, 72])]
music = S.render(ev + hits, dur=DUR + .5)
music = S.room(music, size=.4, mix=.16)
music = music / (np.sqrt(np.mean(music ** 2)) + 1e-9) * .08
N = len(music); tt = np.arange(N) / SR
# tension riser into the stop (filtered noise), sub drone under the mystery part
d = 1.2; i0 = int((T_STOP - d) * SR); ris = bp(noise(d), 800, 6000) * (t_(d) / d) ** 2 * .05
if i0 > 0: music[i0:i0 + len(ris)] += ris[:, None]
dr = np.sin(2 * np.pi * 32.7 * tt) * .02 * np.clip(1 - tt / max(T_BEAT, 1), 0, 1); music += dr[:, None]
fade = np.clip((DUR - tt) / 1.2, 0, 1) * np.clip(tt / .15, 0, 1); music *= fade[:, None]
sf.write(os.path.join(HERE, 'audio/bgm.wav'), music.astype(np.float32), SR)
print(PROJ, 'mistero', round(DUR, 2), 'beat', round(T_BEAT, 2), 'stop', round(T_STOP, 2), 'back', round(T_BACK, 2))
