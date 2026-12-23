"""El Silbón: narrator voice (untouched) + synthesized sound design (no music): the 7-note whistle, plains ambience, crickets,
puppet-theatre drone, hits and coins. Reads events.json (from tools/render.mjs --only events) → out/mix.wav"""
import json, os, sys, wave
import numpy as np
from scipy.signal import fftconvolve
LIB = os.environ.get('LIB', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'tools')); sys.path.insert(0, os.path.join(LIB, 'core/audio'))
from sfx import *  # noqa
HERE = os.path.dirname(os.path.abspath(__file__))
E = json.load(open(os.path.join(HERE, 'events.json'))); DUR = E['dur']; EV = E['ev']
N = int((DUR + .5) * SR); buf = np.zeros((N, 2)); amb = np.zeros((N, 2))
rng = np.random.default_rng(11)

def tone(f0, f1, d, tau): tt = t_(d); f = np.linspace(f0, f1, len(tt)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(d, tau)
def bell(f, d=.9, tau=.25): tt = t_(d); return norm(sum(a * np.sin(2 * np.pi * f * m * tt) * env_exp(d, tau * k) for m, a, k in [(1, 1, 1), (2, .35, .6), (3.01, .15, .35)]))
def coin(p=1.0): d = .45; tt = t_(d); return norm(sum(a * np.sin(2 * np.pi * f * p * tt) * env_exp(d, tau) for f, a, tau in [(2400, 1, .09), (3720, .6, .06), (5100, .4, .04)]) + hp(noise(d), 4000) * env_exp(d, .004) * .6)
IR = noise(2.2) * np.exp(-t_(2.2) / .55); IR[:int(.02 * SR)] *= np.linspace(0, 1, int(.02 * SR)); IR = lp(IR, 5000); IR /= np.sqrt(np.sum(IR ** 2))
def verb(x, wet=.35): y = fftconvolve(x, IR)[:len(x) + int(1.5 * SR)]; x = np.pad(x, (0, len(y) - len(x))); return x * (1 - wet) + y * wet * .6

# ——— the whistle: 7 notes climbing, glides between them, vibrato + breath ———
MEL = [659.3, 740.0, 784.0, 880.0, 987.8, 1046.5, 1174.7]
def whistle(step=.23, last=.9, bright=0.0, down=False):
    notes = MEL[::-1] if down else MEL; durs = [step] * 6 + [last]; d = sum(durs) + .25; tt = t_(d); f = np.zeros(len(tt)); a = np.zeros(len(tt)); p = 0
    for k, (fr, du) in enumerate(zip(notes, durs)):
        i0, i1 = int(p * SR), int((p + du) * SR); f[i0:i1] = fr; seg_ = np.ones(i1 - i0); r = int(.03 * SR); seg_[:r] = np.linspace(.35, 1, r); seg_[-r:] = np.linspace(1, .5, r); a[i0:i1] = seg_ * (1.15 if k == 6 else 1); p += du
    f[int(p * SR):] = notes[-1]; a[int(p * SR):] = np.linspace(a[int(p * SR) - 1], 0, len(a) - int(p * SR))
    k = int(.04 * SR); f = np.convolve(f, np.ones(k) / k, mode='same'); f[f < 300] = notes[0]
    vib = 1 + .012 * np.sin(2 * np.pi * 5.6 * tt) * np.clip(tt / .5, 0, 1); ph = 2 * np.pi * np.cumsum(f * vib) / SR
    x = np.sin(ph) + .04 * np.sin(2 * ph) + bright * .22 * np.sin(4 * ph)
    breath = bp(noise(d), 900, 4200) * .05
    return norm((x + breath) * a)

def mixl(a, b): n = max(len(a), len(b)); return np.pad(a, (0, n - len(a))) + np.pad(b, (0, n - len(b)))
def place(target, x, t, g=1.0, pan=0.0): add(target, x, t, g, pan)

# ——— ambience beds ———
def wind(d, lo=300): x = lp(brown(d) + .3 * noise(d) * .2, lo); m = .6 + .4 * np.sin(2 * np.pi * .09 * t_(d) + 1) * np.sin(2 * np.pi * .023 * t_(d)); return norm(x * m)
def crickets(d, f=4700, rate=.62, seed=0):
    tt = t_(d); car = np.sin(2 * np.pi * f * tt); env = np.zeros(len(tt)); r = np.random.default_rng(seed); t0 = r.uniform(0, .3)
    while t0 < d - .2:
        for k in range(3): i = int((t0 + k * .034) * SR); n = int(.022 * SR); env[i:i + n] += np.sin(np.linspace(0, np.pi, n)) if i + n < len(env) else 0
        t0 += rate * r.uniform(.85, 1.2)
    return car * env
def drone(d): tt = t_(d); return norm(np.sin(2 * np.pi * 55 * tt) + .6 * np.sin(2 * np.pi * 82.4 * tt + .4 * np.sin(2 * np.pi * .2 * tt)) + .25 * np.sin(2 * np.pi * 58.3 * tt)) * (.75 + .25 * np.sin(2 * np.pi * .13 * tt))
def crackle(d):
    x = np.zeros(int(d * SR)); r = np.random.default_rng(3)
    for t0 in np.cumsum(r.exponential(.09, int(d / .09 * 1.3))):
        i = int(t0 * SR)
        if i + 400 < len(x): x[i:i + 400] += bp(noise(400 / SR), 1500, 6000) * env_exp(400 / SR, .002) * r.uniform(.2, 1)
    return lp(x, 5000)
def birds(d):
    x = np.zeros(int(d * SR)); r = np.random.default_rng(5)
    for t0 in np.arange(.4, d, 1.1):
        c = tone(2600 + r.uniform(-300, 600), 3400, .12, .05) * .5; i = int((t0 + r.uniform(0, .5)) * SR); x[i:i + len(c)] += c[:max(0, len(x) - i)]
    return x
regions = [(e['t'], e['type']) for e in EV if e['type'].startswith('amb_')]; END = max(e['t'] for e in EV if e['type'] == 'notif') - .5
for k, (t0, kind) in enumerate(regions):
    t1 = regions[k + 1][0] if k + 1 < len(regions) else DUR; t1e = min(t1 + .25, DUR); d = t1e - t0
    if kind == 'amb_sunset': L_ = wind(d, 500) * .5 + birds(d) * .12; R_ = wind(d, 450) * .5 + birds(d)[::-1] * .1
    elif kind == 'amb_night': L_ = wind(d, 260) * .35 + crickets(d, 4700, .62, 1) * .09 + crickets(d, 5200, .9, 4) * .04; R_ = wind(d, 240) * .35 + crickets(d, 4400, .7, 2) * .08
    else: dr = drone(d); L_ = dr * .4 + crackle(d) * .25 + wind(d, 200) * .2; R_ = dr * .4 + crackle(d)[::-1] * .25 + wind(d, 200) * .2
    fdn = int(.25 * SR); e_ = np.ones(len(L_)); e_[:fdn] = np.linspace(0, 1, fdn); e_[-fdn:] = np.linspace(1, 0, fdn)
    i = int(t0 * SR); n = min(len(L_), N - i); amb[i:i + n, 0] += (L_ * e_)[:n]; amb[i:i + n, 1] += (R_ * e_)[:n]
fade_end = np.ones(N); i = int(END * SR); fade_end[i:] = np.clip(1 - (np.arange(N - i) / SR) / .8, .25, 1); amb *= fade_end[:, None]
buf += amb * .16

# ——— one-shots ———
def boom(): return norm(tone(90, 38, 1.6, .45) + lp(noise(1.6), 180) * env_exp(1.6, .12) * .5)
def sting():
    d = 2.2; tt = t_(d); x = sum(np.sign(np.sin(2 * np.pi * f * tt)) * .3 + np.sin(2 * np.pi * f * tt) for f in [220, 233.1, 311.1, 466.2]); return norm(lp(x, 2600) * env_exp(d, .5) + np.pad(boom(), (0, len(tt)))[:len(tt)] * .8)
def riser(d=1.0): tt = t_(d); return norm(bp(noise(d), 800, 7000) * (tt / d) ** 2 + tone(300, 1200, d, 10) * (tt / d) ** 2 * .4)
def shimmer():
    out = np.zeros(int(1.6 * SR))
    for k in range(12): f = 1600 * 2 ** (rng.integers(0, 12) / 12) * (2 if k % 3 == 0 else 1); b = bell(f, .9, .18); i = int(k * .055 * SR); out[i:i + len(b)] += b[:len(out) - i] * (1 - k / 14)
    return norm(out)
def coins():
    out = np.zeros(int(1.4 * SR))
    for k in range(9): c = coin(.8 + rng.uniform(0, .6)); i = int((k * .07 + rng.uniform(0, .03)) * SR); out[i:i + len(c)] += c[:len(out) - i] * (1 - k / 12)
    return norm(out)
def scratch(): d = .13; return norm(bp(noise(d), 2200, 7000) * np.sin(np.pi * t_(d) / d) * (.6 + .4 * np.sin(2 * np.pi * 70 * t_(d))))
def rustle(d=.6): return norm(bp(noise(d), 600, 4000) * np.sin(np.pi * t_(d) / d) ** 2 * (.5 + .5 * np.abs(np.sin(2 * np.pi * 9 * t_(d)))))
def beep(): b = tone(1800, 1800, .09, 1) * np.hanning(int(.09 * SR)); out = np.zeros(int(.3 * SR)); out[:len(b)] += b; out[int(.14 * SR):int(.14 * SR) + len(b)] += b; return out

def static(d=1.2): return norm(hp(noise(d), 1200) * (.6 + .4 * (rng.random(int(d * SR)) > .97)) * np.clip(1 - t_(d) / d, 0, 1) ** .5)
def wnote(k):
    f = MEL[k]; d = .55; tt = t_(d); vib = 1 + .012 * np.sin(2 * np.pi * 5.6 * tt) * np.clip(tt / .2, 0, 1); a = np.clip(tt / .03, 0, 1) * np.exp(-np.clip(tt - .3, 0, None) / .12)
    return norm((np.sin(2 * np.pi * np.cumsum(f * vib) / SR) + bp(noise(d), 900, 4200) * .05) * a)
FX = {
  'static': (static, .14, 0), 'glitch': (lambda: norm(np.concatenate([hp(noise(.04), 2000), np.zeros(int(.03 * SR)), hp(noise(.06), 1500)])), .25, 0), 'ding': (lambda: bell(1568, .9, .2), .2, 0),
  'whistle_near': (lambda: verb(whistle(.23, .9), .22), .55, .25), 'whistle_far': (lambda: verb(lp(whistle(.2, .7), 2200), .7), .16, -.6),
  'whistle_mid': (lambda: verb(whistle(.17, .6, .5), .3), .42, .2), 'whistle_gold': (lambda: verb(whistle(.2, .9, 1.0), .35), .4, 0),
  'boom': (boom, .7, 0), 'heart': (heartbeat, .8, 0), 'sting': (lambda: verb(sting(), .3), .55, 0), 'whoosh': (lambda: lp(whoosh(.35), 3500), .22, 0),
  'thump': (lambda: thump(1, 70), .55, 0), 'stamp': (lambda: norm(mixl(thump(1, 80), clack(.8, .6))), .45, 0), 'tick': (lambda: click(1.5, .6), .25, 0),
  'step': (lambda: lp(thump(.6, 110), 900), .35, 0), 'sackdown': (lambda: norm(mixl(thump(1, 60), rustle(.4) * .5)), .6, 0), 'scratch': (scratch, .28, -.3),
  'rustle': (rustle, .35, 0), 'slash': (lambda: norm(hp(whoosh(.2), 1500)), .35, 0), 'pop': (pop, .3, 0), 'riser': (lambda: riser(1.0), .3, 0),
  'shimmer': (shimmer, .22, 0), 'coins': (coins, .28, 0), 'coin': (lambda: coin(1.0), .22, .2), 'beep': (beep, .18, 0),
  'notif': (lambda: norm(np.pad(bell(1046, .7, .15), (0, int(.1 * SR))) + np.pad(bell(1568, .6, .15), (int(.09 * SR), int(.11 * SR)))[:int(.8 * SR)]), .22, 0),
}
for e in EV:
    if e['type'] not in FX: continue
    if e['type'] == 'wnote': x = verb(wnote(int(e['v'])), .3); place(buf, x, e['t'], .45 / np.abs(x).max(), .2); continue
    fn, g, pan = FX[e['type']]; x = fn(); place(buf, x, e['t'], g * e.get('v', 1.0) / max(1e-9, np.abs(x).max()), pan)

# ——— voice (untouched) on top, ambience/FX ducked a little under it ———
w = wave.open(os.path.join(HERE, 'audio/voce.wav')); v = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768; v = v[:N]
from scipy.ndimage import uniform_filter1d
env = uniform_filter1d(np.abs(np.pad(v, (0, N - len(v)))), int(.15 * SR)); duck = 1 - .35 * np.clip(env / .08, 0, 1)
buf *= duck[:, None]; buf[:len(v), 0] += v * .9; buf[:len(v), 1] += v * .9
buf = limit(buf, .95)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True); o = wave.open(os.path.join(HERE, 'out/mix.wav'), 'wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR)
o.writeframes((np.clip(buf, -1, 1) * 32767).astype(np.int16).tobytes()); o.close(); print('mix ok', round(N / SR, 2))
