"""Original synth bed for the neon tutorials, everything synthesized here (no samples, no existing melodies).
Usage: python3 shared-music/neon.py <proj> <stop> <back> <win> <lull0> <lull1>   seconds; the bar grid runs from <back> to <win>
needs out/mix.wav (voice + effects) and audio/voce.wav -> out/mix_musica.wav"""
import json, sys, wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.ndimage import uniform_filter1d
SR = 48000; R = np.random.default_rng(3); P = sys.argv[1]; STOP, BACK, WIN, L0, L1 = map(float, sys.argv[2:7])
def rd(f):
    w = wave.open(f); c = w.getnchannels(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768; assert w.getframerate() == SR and w.getsampwidth() == 2; w.close(); return x.reshape(-1, c)
mix = rd(f'{P}/out/mix.wav'); N = len(mix); DUR = N / SR
bars = max(1, round((WIN - BACK) / (240 / 124))); BAR = (WIN - BACK) / bars; Q = BAR / 4; S16 = BAR / 16
T = lambda d: np.arange(int(d * SR)) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
lp = lambda x, f: sosfilt(butter(2, f, fs=SR, output='sos'), x)
hp = lambda x, f: sosfilt(butter(2, f, 'highpass', fs=SR, output='sos'), x)
def edge(x, a=.003, r=.02): n, m = int(a * SR), int(r * SR); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x
def saw(f, d, n=18, det=0): t = T(d); return sum(np.sin(2 * np.pi * f * (1 + det) * k * t) / k for k in range(1, n) if f * k < 9000)
buf = {k: np.zeros((N + SR, 2)) for k in ('bass', 'pad', 'arp', 'drum', 'lead')}
def put(k, t, x, g=1, pan=0):
    i = int(t * SR)
    if i < 0: x = x[-i:]; i = 0
    if i >= len(buf[k]) or not len(x): return
    x = x[:len(buf[k]) - i]; buf[k][i:i + len(x)] += np.outer(x, [g * (1 - max(0, pan)), g * (1 + min(0, pan))])
kick = edge(np.sin(2 * np.pi * (46 * T(.3) + 5 * (1 - np.exp(-T(.3) / .03)))) * np.exp(-T(.3) / .1)); nz = lambda d: R.standard_normal(int(d * SR))
clap = edge(hp(lp(nz(.22), 5200), 900) * np.exp(-T(.22) / .055)); hat = edge(hp(nz(.05), 7500) * np.exp(-T(.05) / .012))
CH = [(45, (57, 60, 64, 69)), (41, (57, 60, 65, 69)), (48, (55, 60, 64, 67)), (43, (55, 59, 62, 67))]; ARP = [0, 2, 1, 3, 2, 1, 3, 2]
MEL = [(0, 76), (3, 74), (6, 72), (8, 74), (11, 76), (14, 79), (16, 81), (22, 79), (24, 76), (28, 74), (32, 79), (35, 76), (38, 74), (40, 72), (44, 74), (48, 71), (52, 74), (56, 79), (60, 74)]
on = lambda t: t < STOP or t >= BACK - .001; lull = lambda t: L0 <= t < L1
b0 = -int(np.ceil(BACK / BAR)); nb = int((DUR - BACK) / BAR) + 1
for b in range(b0, nb + 1):
    t0 = BACK + b * BAR; root, ch = CH[b % 4]; full = t0 >= BACK - .01; won = t0 >= WIN - .01
    for m in ch:
        for q in (-.003, .003):
            d = BAR; x = lp(saw(hz(m), d, 14, q), 900 if not won else 1500); a = t0; y = edge(x, .05, .08)
            y *= np.array([on(a + i / 100) for i in range(int(d * 100) + 2)]).astype(float)[(np.arange(len(y)) * 100 // SR)]; put('pad', a, y, .16, q * 180)
    for s in range(16):
        t = t0 + s * S16
        if not on(t) or t > DUR: continue
        m = ch[ARP[s % 8]] + 12 + (12 if won and s % 4 == 3 else 0)
        if lull(t):
            if s % 2 == 0: d = .6; put('arp', t, edge((np.sin(2 * np.pi * hz(m + 12) * T(d)) + .3 * np.sin(8 * np.pi * hz(m + 12) * T(d)) * np.exp(-T(d) / .05)) * np.exp(-T(d) / .2)), .5, .4 * (-1) ** s)
            continue
        d = S16 * 1.5; put('arp', t, edge(lp(saw(hz(m), d, 12) * np.exp(-T(d) / .09), 2600)), .34 if s % 4 else .48, .45 * (-1) ** s)
        if s % 2 == 0 and full: d = S16 * 1.8; put('bass', t, edge(lp(saw(hz(root - 12 + (12 if s % 8 == 6 else 0)), d, 16) * np.exp(-T(d) / .16), 620)), .8)
        if full:
            if s % 4 == 0: put('drum', t, kick.copy(), 1)
            if s % 8 == 4: put('drum', t, clap.copy(), .5)
            if s % 4 == 2 or (won and s % 2): put('drum', t, hat.copy(), .22, .2)
for r in range(3):
    for s, m in MEL:
        t = WIN + r * 4 * BAR + s * S16
        if t > DUR - .3 or lull(t): continue
        d = .34; e = np.minimum(T(d) / .012, 1) * np.exp(-T(d) / .16); put('lead', t, edge(lp((saw(hz(m), d, 10, .002) + saw(hz(m), d, 10, -.002)) * e, 3200)), .2, -.15)
tt = np.arange(N + SR) / SR; ph = ((tt - BACK) % Q) / Q; duck = np.where((tt >= BACK) & ~((tt >= L0) & (tt < L1)), .45 + .55 * np.minimum(ph / .45, 1), 1)[:, None]
m = (buf['pad'] + buf['bass'] * .9) * duck + buf['arp'] * .8 + buf['lead'] + buf['drum'] * .85
ir = np.stack([R.standard_normal(int(1.1 * SR)) * np.exp(-T(1.1) / .28) for _ in range(2)], 1); ir /= np.sqrt((ir ** 2).sum(0)); wet = np.stack([fftconvolve(hp((buf['arp'] + buf['lead'])[:, c], 300), ir[:, c])[:len(m)] for c in (0, 1)], 1); m = np.tanh((m + .22 * wet) * .7)[:N]
fade = np.ones(N); k = int(.7 * SR); fade[-k:] = np.linspace(1, 0, k) ** 1.5; m *= fade[:, None]
v = rd(f'{P}/audio/voce.wav')[:, 0]; v = np.pad(v, (0, max(0, N - len(v))))[:N]; env = np.sqrt(uniform_filter1d(v ** 2, int(.12 * SR))); act = env > .02; rms = lambda x: np.sqrt((x ** 2).mean())
g = rms(v[act]) / rms(m.mean(1)[act]) * 10 ** (-15.5 / 20); m *= g; m *= (1 + .5 * (1 - uniform_filter1d(act.astype(float), int(.25 * SR))))[:, None]
o = (mix if mix.shape[1] == 2 else np.repeat(mix, 2, 1)) + m; pk = np.abs(o).max(); o *= min(1, .89 / pk)
w = wave.open(f'{P}/out/mix_musica.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((o * 32767).astype(np.int16).tobytes()); w.close()
print(P, 'bpm %.1f bars %d' % (240 / BAR, bars), 'voice over music %.1f dB' % (20 * np.log10(rms(v[act]) / rms(m.mean(1)[act]))))
