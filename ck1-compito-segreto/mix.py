"""Soundtrack: recorded voices + synthesised foley + an original pizzicato/glockenspiel score that follows the story.
Writes out/mix.wav (voices + effects) and out/mix_musica.wav (same, with music). Shot times come from film.js."""
import json, os, re, wave, numpy as np
P = os.path.dirname(os.path.abspath(__file__)); SR = 48000
J = json.load(open(P + '/events.json')); V = json.load(open(P + '/voci.json')); DUR = J['dur']; N = int(DUR * SR)
src = open(P + '/film.js').read(); tab = src[src.index('const D = {') + 11:src.index('}, T = {}')]; T = {}; q = 0.0
for k, x in re.findall(r'(\w+): ([^,]+)', tab): T[k] = q; q += eval(x.replace('VO.io.d', str(V['io']['d'])).replace('VO.m2.d', str(V['m2']['d'])))
rng = np.random.default_rng(7)
def tt(d): return np.arange(int(d * SR)) / SR
def env(x, a=.004, r=.03): n = len(x); i = np.arange(n) / SR; return x * np.clip(i / a, 0, 1) * np.clip((n / SR - i) / r, 0, 1)
def noise(d, lo, hi):
    x = rng.standard_normal(int(d * SR)); F = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); F[(f < lo) | (f > hi)] = 0; y = np.fft.irfft(F, len(x)); return y / (np.abs(y).max() + 1e-9)
def sw(f0, f1, d): f = np.linspace(f0, f1, int(d * SR)); return np.sin(2 * np.pi * np.cumsum(f) / SR)
def bell(f, d=.9): t = tt(d); return env((np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9) + .15*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*18)) * np.exp(-t*5.5), .002)
def pluck(f, d=.5):
    t = tt(d); return env(sum(np.sin(2*np.pi*f*k*t) * np.exp(-t*(7+4*k)) / k**1.4 for k in range(1, 7)), .003)
def pad(f, d): t = tt(d); return env(sum(np.sin(2*np.pi*f*m*t) * a for m, a in ((1, 1), (1.004, .7), (2, .18), (3, .06))), .35, .5)
def add(b, x, t, g=1.0):
    i = int(t * SR)
    if i < 0: x, i = x[-i:], 0
    n = min(len(x), len(b) - i)
    if n > 0: b[i:i+n] += x[:n] * g
def seq(*notes):
    d = max(o + len(x) / SR for o, x in notes); b = np.zeros(int(d * SR) + 1)
    for o, x in notes: add(b, x, o)
    return b
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def sfx(s):
    if s == 'pop': return env(sw(320, 900, .11), .002, .05) * .35
    if s == 'porta': t = tt(1.1); return env(sw(190, 300, 1.1) * (.5 + .5*np.sign(np.sin(2*np.pi*23*t))) * .10 + noise(1.1, 200, 900) * .05, .08, .25)
    if s == 'gratta': return env(noise(.13, 2200, 6500), .02, .05) * .14
    if s == 'tap': return env(noise(.07, 300, 2500) * np.exp(-tt(.07)*60), .001) * .5
    if s in ('fruscio', 'carta'): return env(noise(.45, 1200, 7000) * np.sin(np.pi * tt(.45) / .45) * (1 + .6*np.sin(2*np.pi*17*tt(.45))), .03, .08) * .13
    if s == 'ding': return seq((0, bell(hz(93))), (.09, bell(hz(100)) * .6)) * .20
    if s == 'magia': return seq(*[(i*.055, bell(hz(m), .7)) for i, m in enumerate((79, 84, 88, 91, 96, 100))]) * .11
    if s == 'sale': return seq(*[(i*.16, pluck(hz(m), .3)) for i, m in enumerate((55, 56, 57, 58, 59, 60, 61))]) * .18
    if s == 'matita': return env(noise(.3, 2500, 8000) * np.abs(np.sin(2*np.pi*9*tt(.3))), .01, .05) * .085
    if s == 'boing': t = tt(.45); return env(np.sin(2*np.pi*np.cumsum(260 + 110*np.sin(2*np.pi*13*t)*np.exp(-t*5))/SR) * np.exp(-t*6), .004) * .30
    if s == 'passo': return env(sw(150, 60, .16) * np.exp(-tt(.16)*22) + noise(.16, 100, 900) * np.exp(-tt(.16)*45) * .4, .002) * .55
    if s == 'freno': return env(sw(1500, 500, .35), .005, .1) * .13
    if s == 'cupo': t = tt(1.5); return env((np.sin(2*np.pi*55*t) + np.sin(2*np.pi*58.3*t) + .5*np.sin(2*np.pi*110*t)) * np.exp(-t*1.8), .02, .2) * .20
    if s == 'swish': return env(noise(.25, 800, 5000) * np.sin(np.pi*tt(.25)/.25)**2) * .25
    if s == 'wah': return seq((0, env(sw(hz(58), hz(57), .28), .02)), (.32, env(sw(hz(55), hz(54), .28), .02)), (.64, env(sw(hz(53), hz(49), .6), .02, .3))) * .14
    if s == 'rossore': return env(sw(420, 1100, .7) * (1 + .4*np.sin(2*np.pi*11*tt(.7))), .1, .3) * .07
    if s == 'colata': t = tt(.9); return env(sw(520, 130, .9) * .10 + noise(.9, 80, 600) * (.5 + .5*np.sin(2*np.pi*9*t)) * .16, .06, .25)
    if s == 'clap': return env(noise(.09, 700, 4200) * np.exp(-tt(.09)*55), .001) * .34
    raise SystemExit('unknown sound ' + s)
fx = np.zeros(N); voice = np.zeros(N); mus = np.zeros(N)
for e in J['ev']:
    if e['s'] == 'voce':
        w = wave.open(f"{P}/audio/{e['n']}.wav"); x = np.frombuffer(w.readframes(w.getnframes()), 'i2') / 32768; add(voice, x, e['t'], 1.35)
    else: add(fx, sfx(e['s']), e['t'], e.get('g', 1))
# ---------- score ----------
BEAT = 60 / 112
def groove(a, b, chords, mel=None, g=1.0, bass=True, off=True):
    i = 0; t = a
    while t < b - .05:
        ch = chords[(i // 4) % len(chords)]
        if bass and i % 2 == 0: add(mus, pluck(hz(ch[0] - 12 + (7 if i % 4 == 2 else 0)), .55), t, .22 * g)
        if off and i % 2 == 1:
            for m in ch[1:]: add(mus, pluck(hz(m), .3), t, .065 * g)
        if mel:
            m = mel[i % len(mel)]
            if m: add(mus, bell(hz(m), .8), t, .075 * g)
        t += BEAT; i += 1
C_, F_, G_, Am, Dm, Em = (48, 60, 64, 67), (53, 60, 65, 69), (55, 59, 62, 67), (57, 60, 64, 69), (50, 62, 65, 69), (52, 59, 64, 67)
TEMA = [84, 0, 88, 91, 0, 88, 86, 0, 89, 0, 93, 89, 0, 88, 86, 0]
groove(0.1, T['guarda'], [C_, F_, G_, C_], TEMA)
groove(T['guarda'], T['uffa'], [Am, Dm], [76, 0, 0, 0, 74, 0, 0, 0], .75)
for m in (57, 60, 64): add(mus, pad(hz(m), T['pieno'] - T['uffa']), T['uffa'], .030)
groove(T['pieno'], T['sbircia'], [F_, G_], [81, 84, 89, 0, 83, 86, 91, 0], .8, off=False)
for i in range(int((T['ombra'] + 1.0 - T['sbircia']) / (BEAT / 2))):     # sneaking: tiptoe bass
    t = T['sbircia'] + i * BEAT / 2
    if i % 2 == 0: add(mus, pluck(hz((45, 48, 47, 46, 45, 52, 51, 50)[(i // 2) % 8]), .35), t, .25)
    elif i % 8 == 5: add(mus, bell(hz(81), .4), t, .045)
for m in (45, 51): add(mus, pad(hz(m), T['m1'] - T['gelo']), T['gelo'], .035)
groove(T['m1'], T['nasconde'], [F_, C_], None, .55)
groove(T['io'], T['prende'], [Dm, G_], [0, 0, 0, 77, 0, 0, 0, 79], .45, off=False)
groove(T['prende'], T['uguali'], [Am, Em], None, .5)
for m in (53, 57, 60): add(mus, pad(hz(m), T['m2'] - T['rossa']), T['rossa'], .030)
groove(T['m2'], T['aiuto'], [F_, G_, C_, Am], [0, 84, 0, 0, 0, 86, 0, 0], .6)
for m in (52, 55, 59): add(mus, pad(hz(m), T['studia'] - T['aiuto']), T['aiuto'], .030)
groove(T['studia'], T['fine'], [C_, Am, F_, G_], TEMA, .95)
groove(T['fine'] + .7, DUR - 1.2, [C_, F_, G_, C_], [91, 88, 93, 91, 95, 93, 96, 0], 1.05)
for m in (72, 76, 79, 84): add(mus, bell(hz(m), 1.4), DUR - 1.2, .09)
# duck the score under the voices
env_v = np.convolve(np.abs(voice), np.ones(SR // 8) / (SR // 8), 'same'); duck = 1 - .6 * np.clip(env_v / .03, 0, 1); duck = np.convolve(duck, np.ones(SR // 6) / (SR // 6), 'same')
fade = np.minimum(1, (N - np.arange(N)) / (SR * .5)); os.makedirs(P + '/out', exist_ok=True)
for name, x in (('mix', voice + fx * .8), ('mix_musica', voice + fx * .8 + mus * duck * .9)):
    y = np.tanh(x * fade * 1.05) / 1.05
    w = wave.open(f'{P}/out/{name}.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -1, 1) * 32000).astype('i2').tobytes()); w.close()
    print(name, round(len(y) / SR, 2), 's, peak', round(float(np.abs(y).max()), 2))
