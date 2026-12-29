"""Original little songs under a finished film: every sound is synthesized here (no samples, no existing melodies).
The tune stops on "Aspetta.", restarts with the clever person and changes gear on the payoff, which always falls on a downbeat.
Usage: python3 shared-music/canzoncine.py <proj> <pizza|calcetto|multa|valigia|cane|patatine>   needs out/mix.wav (voice + effects) → out/mix_musica.wav"""
import json, re, sys, wave
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt
from scipy.ndimage import uniform_filter1d, minimum_filter1d
SR = 48000; R = np.random.default_rng(4); P, SONG = sys.argv[1], sys.argv[2]
L = json.load(open(f'{P}/timeline.json'))['lines']; DUR = json.load(open(f'{P}/events.json'))['dur']
WD = [w for l in L for w in l['words']]; IA = next((i for i, w in enumerate(WD) if w['w'].startswith('Aspetta')), None)
if IA is None: IF = next(i for i, w in enumerate(WD) if w['w'].startswith('furba')); STOP, BACK = WD[IF - 2]['t0'] - .06, WD[IF]['t0'] - .02  # no "Aspetta": the band stops on "La persona" and comes back on "furba"
else: STOP, BACK = WD[IA]['t0'] - .06, WD[IA + 1]['t0'] - .02
WIN = next(w['t0'] for w in WD if re.match('guadagna', w['w'], re.I))
T = lambda d: np.arange(int(d * SR)) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def filt(x, a, b=None, kind=None): return sosfilt(butter(2, [a, b] if b else a, kind or 'bandpass', fs=SR, output='sos'), x)
def edge(x, a=.004, r=.03):
    n, m = int(a * SR), int(r * SR); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x
def noise(d): return R.standard_normal(int(d * SR))
CACHE = {}
def memo(f):
    def g(*a):
        k = (f.__name__,) + a
        if k not in CACHE: y = f(*a); CACHE[k] = y / (np.abs(y).max() + 1e-9)
        return CACHE[k]
    return g
def partials(f, d, amps, det=0): t = T(d); return sum(a(t) * np.sin(2 * np.pi * f * (1 + det) * k * t + k * k * .7) for k, a in amps if f * k < 9000)
def pluck(f, d, tau, pos, tilt, det=0): return partials(f, d, [(k, lambda t, k=k: np.sin(np.pi * k * pos) / k ** tilt * np.exp(-t / tau * (1 + .16 * k))) for k in range(1, 24)], det)
@memo
def mandolin(m, d): d = max(d, .3); return edge(pluck(hz(m), d, .42, .13, .75, .0012) + pluck(hz(m), d, .42, .15, .75, -.0012) + np.pad(filt(noise(.012), 2500, 7000) * .35, (0, len(T(d)) - int(.012 * SR))))
@memo
def guitar(m, d): return edge(pluck(hz(m), d + .1, .5, .22, 1.1))
@memo
def pizz(m, d): return edge(pluck(hz(m), .4, .16, .3, 1.25))
@memo
def bass(m, d): return edge(pluck(hz(m), d + .05, .7, .28, 1.25) + .5 * np.sin(2 * np.pi * hz(m) * T(d + .05)) * np.exp(-T(d + .05) / .5))
@memo
def accordion(m, d):
    t = T(d); y = sum(partials(hz(m), d, [(k, lambda t, k=k: 1 / k ** 1.15) for k in range(1, 14)], q) for q in (-.0022, .0022)); return edge(y * (1 + .1 * np.sin(2 * np.pi * 5.5 * t)), .018, .04)
@memo
def brass(m, d):
    e = lambda t: np.minimum(t / .035, 1) * (.55 + .45 * np.exp(-t / .12)); return edge(sum(partials(hz(m), d, [(k, lambda t, k=k: e(t) ** (1 + k * .22) / k ** .72) for k in range(1, 15)], q) for q in (-.0016, .0018)), .006, .05)
@memo
def clarinet(m, d): t = T(d); return edge(partials(hz(m), d, [(k, lambda t, k=k: (1 if k % 2 else .14) / k ** 1.05) for k in range(1, 14)]) * (.75 + .25 * np.exp(-t / .1)), .014, .035)
@memo
def bell(m, d): return edge(partials(hz(m), .7, [(1, lambda t: np.exp(-t / .25)), (4, lambda t: .35 * np.exp(-t / .07)), (2, lambda t: .2 * np.exp(-t / .15))]), .002)
def drum(f):
    f.__name__ = 'drum_' + f.__name__; return memo(f)
@drum
def kick(): t = T(.28); return edge(np.sin(2 * np.pi * (48 * t + 5.2 * (1 - np.exp(-t / .028)))) * np.exp(-t / .09), .001)
@drum
def surdo(): t = T(.5); return edge(np.sin(2 * np.pi * (62 * t + 1.2 * (1 - np.exp(-t / .04)))) * np.exp(-t / .19), .002)
@drum
def snare(): t = T(.2); return edge(filt(noise(.2), 1200, 8000) * np.exp(-t / .05) + .5 * np.sin(2 * np.pi * 190 * t) * np.exp(-t / .04), .001)
@drum
def hat(): return edge(filt(noise(.06), 7000, kind='highpass') * np.exp(-T(.06) / .014), .001, .01)
@drum
def tamb(): t = T(.14); return edge(filt(noise(.14), 6000, 13000) * (np.exp(-t / .03) + .3 * np.exp(-t / .07)), .002)
@drum
def clap(): t = T(.22); return edge(filt(noise(.22), 900, 3800) * sum(np.where(t >= o, np.exp(-(t - o) / (.008 if o < .025 else .05)), 0) for o in (0, .011, .022, .03)), .001)
@drum
def snap(): t = T(.12); return edge(filt(noise(.12), 1700, 3600) * np.exp(-t / .014) + .25 * np.sin(2 * np.pi * 2300 * t) * np.exp(-t / .012), .001)
@drum
def agoA(): t = T(.18); return edge((np.sin(2 * np.pi * 880 * t) + .6 * np.sin(2 * np.pi * 2210 * t)) * np.exp(-t / .05), .001)
@drum
def agoB(): t = T(.18); return edge((np.sin(2 * np.pi * 1175 * t) + .6 * np.sin(2 * np.pi * 2950 * t)) * np.exp(-t / .05), .001)
@drum
def crash(): t = T(1.3); return edge(filt(noise(1.3), 4000, kind='highpass') * np.exp(-t / .35), .001, .2)
N = int(DUR * SR); BUS = np.zeros((N + 3 * SR, 2))
def put(t, y, g, pan=0):
    if t < 0 or t >= DUR - .05: return
    i = int(t * SR); BUS[i:i + len(y), 0] += y * g * np.cos((pan + 1) * np.pi / 4); BUS[i:i + len(y), 1] += y * g * np.sin((pan + 1) * np.pi / 4)
hum = lambda: float(R.uniform(-.005, .005))
# tempo: as close as possible to the wanted one, with a whole number of bars between the restart and the payoff
def tempo(want, beats): return min((beats * 60 * n / (WIN - BACK) for n in range(1, 40)), key=lambda b: abs(b - want))
CH = {'M': [0, 4, 7], 'm': [0, 3, 7], '7': [0, 4, 10]}
def sections(BAR):
    """yields (bar start, bar index inside the section, section) with a() telling whether a time may sound"""
    out = [(b * BAR, b, 'A') for b in range(int(STOP / BAR) + 1)]; b = 0
    while BACK + b * BAR < DUR: t = BACK + b * BAR; out.append((t, b, 'B' if t < WIN - .05 else 'C')); b += 1
    return out
END = DUR - 1.15   # closing chord
def ok(t, s): return (t < STOP - .03 if s == 'A' else BACK - .01 <= t < END - .02)
def N_(s, t, f, m, d, g, pan=0):
    if ok(t, s): put(t + hum(), f(m, round(min(d, (STOP - t) if s == 'A' else 9), 3) if d > .06 else d), g, pan)
def D_(s, t, f, g, pan=0):
    if ok(t, s): put(t, f(), g * R.uniform(.88, 1), pan)
if SONG == 'pizza':            # quick 6/8 in G: mandolin, accordion, tambourine
    BPM = tempo(132, 2); Q = 60 / BPM; BAR = 2 * Q; e = Q / 3
    PRG = [(55, 'M'), (55, 'M'), (60, 'M'), (55, 'M'), (57, 'm'), (62, '7'), (62, '7'), (55, 'M')]
    MEL = [[74, None, 71, 74, 76, 78], [79, None, 78, 76, None, 74], [76, 79, 76, 72, None, 76], [74, None, None, 71, 72, 73], [72, None, 76, 81, None, 79], [78, 76, 74, 72, None, 74], [72, 71, 69, 66, 69, 72], [71, None, 74, 79, None, None]]
    for t0, b, s in sections(BAR):
        r, q = PRG[b % 8]; tri = [r + x for x in CH[q]]
        for k in range(2):
            N_(s, t0 + k * Q, bass, r - 12 - (5 if k and q != '7' else 0) - (12 if r > 60 else 0), Q * .8, .34)
            for j in (1, 2):
                for i, n in enumerate(tri): N_(s, t0 + k * Q + j * e, accordion if s != 'A' else guitar, n + 5 * 0, e * .7, .055 if s != 'A' else .12, -.35 + .1 * i)
            D_(s, t0 + k * Q, kick, .3)
            for j in range(3): D_(s, t0 + k * Q + j * e, tamb, .15 if j else .24, .4)
            if s == 'C' and k: D_(s, t0 + k * Q, clap, .24, .1)
        for j, n in enumerate(MEL[b % 8]):
            if n: N_(s, t0 + j * e, mandolin, n, e * 1.6, .25, .2)
            if n and s == 'C': N_(s, t0 + j * e, accordion, n - 12 + 12 * (b % 8 > 3), e * .9, .07, -.3)
    LAST = [(43, bass, .4), (55, accordion, .09), (59, accordion, .09), (62, accordion, .09), (79, mandolin, .28), (74, mandolin, .2), (71, mandolin, .2)]
elif SONG == 'calcetto':       # samba-funk in F: surdo, agogo, claps, brass
    BPM = tempo(126, 4); Q = 60 / BPM; BAR = 4 * Q; e = Q / 4
    PRG = [(53, 'M'), (50, 'm'), (55, 'm'), (48, '7')]
    AG = [1, 0, 1, 0, 2, 2, 0, 1, 0, 1, 0, 2, 0, 2, 2, 0]; ST = [[0, 3, 6, 10], [0, 3, 6, 12, 14], [0, 3, 6, 10], [2, 4, 7, 10, 12]]
    RIF = [[(0, 77), (3, 81), (6, 84), (10, 81), (12, 79)], [(0, 77), (3, 81), (6, 77), (10, 74), (12, 77)], [(0, 79), (3, 82), (6, 86), (10, 82), (12, 81)], [(0, 79), (2, 76), (4, 79), (7, 82), (10, 84), (14, 76)]]
    for t0, b, s in sections(BAR):
        r, q = PRG[b % 4]; tri = [r + x for x in CH[q]]
        for j in (0, 3, 6, 8, 11, 14): N_(s, t0 + j * e, bass, r - 12 + (7 if j in (6, 14) else 0) - (12 if r > 52 else 0), e * 2, .32)
        for j in ST[b % 4]:
            for i, n in enumerate(tri): N_(s, t0 + j * e, brass if s != 'A' else guitar, n + 12, e * 1.3, .055 if s != 'A' else .12, -.4 + .2 * i)
        for j in range(16):
            D_(s, t0 + j * e, hat, .12 if j % 4 != 2 else .2, .35)
            if AG[j]: D_(s, t0 + j * e, agoA if AG[j] == 1 else agoB, .1, -.5)
        for k in range(4):
            D_(s, t0 + k * Q, surdo if k % 2 else kick, .42 if k % 2 else .3)
            if k % 2: D_(s, t0 + k * Q, snare if s == 'A' else clap, .2, .1)
        if s == 'C': [D_(s, t0 + j * e, clap, .16, -.2) for j in (10, 14)]
        for j, n in RIF[b % 4]:
            N_(s, t0 + j * e, bell, n, e * 2, .16, .25)
            if s == 'C': N_(s, t0 + j * e, brass, n - 12, e * 2.2, .11, .2)
    LAST = [(29 + 12, bass, .4)] + [(n, brass, .1) for n in (65, 69, 72, 77)] + [(89, bell, .16)]
elif SONG == 'valigia':        # sunny holiday cha-cha in D: marimba bells, guitar, shaker
    BPM = tempo(122, 4); Q = 60 / BPM; BAR = 4 * Q; e = Q / 2
    PRG = [(50, 'M'), (59, 'm'), (55, 'M'), (57, '7')]
    MEL = [[(0, 78), (1, 81), (3, 78), (4, 76), (6, 74)], [(0, 78), (1, 81), (3, 83), (4, 81), (6, 78)], [(0, 79), (1, 83), (3, 79), (4, 78), (6, 74)], [(0, 76), (2, 73), (3, 76), (4, 79), (6, 81), (7, 79)]]
    for t0, b, s in sections(BAR):
        r, q = PRG[b % 4]; tri = [r + x + (12 if r < 53 else 0) for x in CH[q]]
        for j, o in ((0, 0), (3, 7), (4, 0), (6, 7)): N_(s, t0 + j * e, bass, r - 12 + o - (12 if r > 56 else 0), e * 1.6, .34)
        for j in (1, 2, 5, 6):
            for i, n in enumerate(tri): N_(s, t0 + j * e, guitar, n, e * .8, .12, -.4 + .12 * i)
        for j in range(16): D_(s, t0 + j * e / 2, hat, .16 if j % 4 == 2 else .08, .4)
        for k in range(4): D_(s, t0 + k * Q, kick, .26 if k % 2 == 0 else .14)
        for j in (2, 6, 7): D_(s, t0 + j * e, agoB if j == 7 else snap, .13, -.3)
        if s == 'C': [D_(s, t0 + j * e, clap, .2, .1) for j in (2, 6)]
        for j, n in MEL[b % 4]:
            N_(s, t0 + j * e, bell, n, .5, .2, .2)
            if s == 'C': N_(s, t0 + j * e, accordion, n - 12, e * 1.2, .08, -.25)
    LAST = [(38, bass, .4)] + [(n, guitar, .16) for n in (62, 66, 69)] + [(86, bell, .2), (78, bell, .16)]
elif SONG == 'cane':           # posh little promenade in F: pizzicato strut, clarinet, finger snaps
    BPM = tempo(126, 4); Q = 60 / BPM; BAR = 4 * Q; sw = Q * .62
    PRG = [(53, 'M'), (50, '7'), (55, 'm'), (48, '7')]
    MEL = [[(0, 81), (sw, 77), (Q, 72), (2 * Q, 77), (2 * Q + sw, 81), (3 * Q, 84)], [(0, 82), (sw, 81), (Q, 78), (2 * Q, 74), (3 * Q, 78)], [(0, 79), (sw, 82), (Q, 86), (2 * Q, 82), (2 * Q + sw, 79), (3 * Q, 74)], [(0, 76), (Q, 79), (Q + sw, 82), (2 * Q, 81), (2 * Q + sw, 79), (3 * Q, 76)]]
    for t0, b, s in sections(BAR):
        r, q = PRG[b % 4]; tri = [r + x for x in CH[q]]
        for k in range(4):
            if k % 2 == 0: N_(s, t0 + k * Q, bass, r - 12 - (5 if k else 0), Q * .7, .34); D_(s, t0 + k * Q, kick, .26)
            else:
                for i, n in enumerate(tri): N_(s, t0 + k * Q, pizz, n + 12, .3, .13, -.4 + .15 * i)
                D_(s, t0 + k * Q, snap, .26, .3)
                if s == 'C': D_(s, t0 + k * Q, clap, .16)
            D_(s, t0 + k * Q, hat, .1, .3); D_(s, t0 + k * Q + sw, tamb, .1, .35)
        for x, n in MEL[b % 4]:
            N_(s, t0 + x, clarinet, n, .2, .13, .2)
            if s != 'A': N_(s, t0 + x, bell, n, .4, .08 + .06 * (s == 'C'), -.2)
    LAST = [(41, bass, .4)] + [(n, pizz, .2) for n in (65, 69, 72)] + [(89, bell, .18), (77, clarinet, .12)]
elif SONG == 'patatine':       # beach surf-rock in A: twangy riff, driving toms, hand claps
    BPM = tempo(144, 4); Q = 60 / BPM; BAR = 4 * Q; e = Q / 2
    PRG = [(57, 'M'), (57, 'M'), (50, 'M'), (52, '7')]
    RIF = [[69, 69, 73, 76, 78, 76, 73, 71], [69, 69, 73, 76, 81, 78, 76, 73], [74, 74, 78, 81, 83, 81, 78, 76], [76, 76, 80, 83, 86, 83, 80, 74]]
    for t0, b, s in sections(BAR):
        r, q = PRG[b % 4]; tri = [r + x + (12 if r < 53 else 0) for x in CH[q]]
        for j in range(8): N_(s, t0 + j * e, bass, r - (24 if r > 53 else 12) + (7 if j in (3, 7) else 0), e * .8, .3)
        for j in (1, 3, 5, 7):
            for i, n in enumerate(tri): N_(s, t0 + j * e, guitar, n, e * .5, .1, -.45 + .1 * i)
        for k in range(4):
            D_(s, t0 + k * Q, kick, .28 if k % 2 == 0 else .08); D_(s, t0 + k * Q, hat, .14, .35); D_(s, t0 + k * Q + e, hat, .1, .35)
            if k % 2: D_(s, t0 + k * Q, snare, .2)
            if k == 1: D_(s, t0 + k * Q + e, snare, .13)
            if s == 'C' and k % 2: D_(s, t0 + k * Q, clap, .24, .1); D_(s, t0 + k * Q + e, clap, .14, -.1)
        for j, n in enumerate(RIF[b % 4]):
            N_(s, t0 + j * e, mandolin, n - 12 * (s == 'A'), e * 1.3, .2, .2)
            if s == 'C' and j % 2 == 0: N_(s, t0 + j * e, brass, n - 12, e * 1.4, .09, -.25)
    LAST = [(45 - 12, bass, .4)] + [(n, guitar, .18) for n in (57, 61, 64, 69)] + [(81, mandolin, .24), (76, mandolin, .18)]
else:                          # sneaky swing: C minor, then C major once the fine is covered
    BPM = tempo(120, 4); Q = 60 / BPM; BAR = 4 * Q; sw = Q * .64
    WALK = {0: [[48, 51, 55, 54], [53, 56, 55, 51], [50, 53, 55, 59], [48, 55, 48, 47]], 1: [[48, 52, 55, 57], [53, 57, 60, 57], [55, 59, 62, 59], [48, 55, 52, 50]]}
    MEL = {0: [[(0, 72), (sw, 75), (Q, 78), (Q + sw, 79), (3 * Q, 75)], [(0, 80), (sw, 79), (Q, 77), (2 * Q, 75), (2 * Q + sw, 72)], [(0, 74), (Q, 77), (Q + sw, 74), (2 * Q, 71), (3 * Q, 74)], [(0, 72), (Q + sw, 67), (2 * Q, 72)]],
           1: [[(0, 76), (sw, 79), (Q, 84), (2 * Q, 83), (2 * Q + sw, 79), (3 * Q, 81)], [(0, 81), (sw, 77), (Q, 84), (2 * Q, 81), (3 * Q, 77)], [(0, 79), (sw, 83), (Q, 86), (2 * Q, 83), (3 * Q, 81), (3 * Q + sw, 83)], [(0, 84), (Q, 79), (Q + sw, 76), (2 * Q, 72)]]}
    CHD = {0: [[60, 63, 67], [60, 65, 68], [59, 62, 65], [60, 63, 67]], 1: [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67]]}
    for t0, b, s in sections(BAR):
        M = int(s == 'C'); bb = b - (round((WIN - BACK) / BAR) if M else 0); c = bb % 4
        for k in range(4):
            N_(s, t0 + k * Q, bass, WALK[M][c][k] - 12, Q * .8, .34); N_(s, t0 + k * Q, pizz, WALK[M][c][k], .3, .16, -.25)
            if k % 2: D_(s, t0 + k * Q, snap, .3, .3); D_(s, t0 + k * Q, snare, .07 + .1 * M)
            else: D_(s, t0 + k * Q, kick, .26)
            D_(s, t0 + k * Q, hat, .12, .3); D_(s, t0 + k * Q + sw, hat, .16, .3)
            if s != 'A': [N_(s, t0 + k * Q + sw, pizz if not M else brass, n, .16, .1 if not M else .045, -.4 + .15 * i) for i, n in enumerate(CHD[M][c])]
        for x, n in MEL[M][c]: N_(s, t0 + x, clarinet, n, .2, .12, .2); N_(s, t0 + x, pizz, n, .3, .12, .1)
    LAST = [(36, bass, .4)] + [(n, brass, .07) for n in (60, 64, 67)] + [(84, bell, .16), (72, clarinet, .1)]
put(WIN, crash(), .16, .2); put(STOP, kick(), .3)
for m, f, g in LAST: put(END, f(m, 1.0), g)
put(END, kick(), .35); put(END, crash(), .1, -.2)
if '--solo' in sys.argv: print('bpm', round(BPM, 1), 'bars to win', round((WIN - BACK) / BAR, 3))
# room, then a gentle dip where consonants live
t = T(.7); ir = np.stack([filt(noise(.7), 300, 6000) * np.exp(-t / .13) for _ in range(2)], 1); ir /= np.sqrt((ir ** 2).sum(0)); wet = np.stack([fftconvolve(BUS[:, c], ir[:, c])[:len(BUS)] for c in range(2)], 1)
mus = (BUS + .16 * wet)[:N]; F = np.fft.rfftfreq(N, 1 / SR); dip = 1 - .38 * np.exp(-(np.log2(np.maximum(F, 1) / 2100) / .8) ** 2); mus = np.stack([np.fft.irfft(np.fft.rfft(mus[:, c]) * dip, N) for c in range(2)], 1)
act = np.abs(mus).max(1) > .01; mus *= .1 / np.sqrt(np.mean(mus[act] ** 2)); mus *= np.clip((DUR - np.arange(N) / SR) / .25, 0, 1)[:, None]
def rd(f):
    w = wave.open(f); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()) / 32768; assert w.getframerate() == SR; x = x if x.shape[1] == 2 else np.repeat(x, 2, 1); return np.pad(x, ((0, max(0, N - len(x))), (0, 0)))[:N]
base, v = rd(f'{P}/out/mix.wav'), rd(f'{P}/audio/voce.wav')[:, 0]
env = uniform_filter1d(np.abs(v), int(.16 * SR)); env = np.clip(env / (.35 * np.percentile(env, 90)), 0, 1); env = uniform_filter1d(env, int(.12 * SR)); G = .62 * (1 - .52 * env)
bed = mus * G[:, None]; mix = base + bed; pk = np.abs(mix).max(1); lim = np.minimum(1, .92 / np.maximum(minimum_filter1d(-pk, 960) * -1, 1e-6)); mix *= uniform_filter1d(lim, 480)[:, None]
sp = env > .8; db = lambda x: 10 * np.log10(np.mean(x ** 2) + 1e-12)
print(P, SONG, 'bpm', round(BPM, 1), 'bars', round((WIN - BACK) / BAR, 2), 'stop', round(STOP, 2), 'back', round(BACK, 2), 'win', round(WIN, 2), '| voice over music', round(db(base[sp]) - db(bed[sp]), 1), 'dB')
def wr(f, x):
    w = wave.open(f, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
wr(f'{P}/out/mix_musica.wav', mix); wr(f'{P}/audio/musica.wav', mus * 2)
