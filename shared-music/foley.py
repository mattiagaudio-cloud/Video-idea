"""Theme foley: realistic sound effects keyed to the words in timeline.json (same anchors film.js uses for its visuals)
→ <proj>/audio/foley.wav (stereo 48k). Mixed by mix.py above the music, lightly ducked under the voice.
Usage: python foley.py <proj> <theme>   themes: perche | mattina | capodanno | calcetto"""
import json, os, re, sys
import numpy as np, soundfile as sf
LIB = os.environ.get('LIB', '/root/lemo-opuscar'); sys.path.insert(0, LIB); sys.path.insert(0, os.path.join(LIB, 'core/audio'))
from core.audio import sampler as S
from sfx import SR, noise, lp, hp, bp, add, t_, env_exp, norm, click, clack, whoosh, thump, pop, heartbeat
S.seed(3); R = np.random.default_rng(9)
PROJ, THEME = sys.argv[1], sys.argv[2]
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', PROJ)
L = json.load(open(os.path.join(HERE, 'timeline.json')))['lines']
DUR = json.load(open(os.path.join(HERE, 'events.json')))['dur']
N = int((DUR + .5) * SR); out = np.zeros((N, 2))

def wt(i, rx, end=False):
    for w in L[i]['words']:
        if re.search(rx, w['w'], re.I): return w['t1'] if end else w['t0']
    return L[i]['t0']
def cat(*xs): return np.concatenate(xs)
def at(x, d): y = np.zeros(int(d * SR) + len(x)); y[int(d * SR):] += x; return y
def mixl(*parts):
    n = max(len(p) for p in parts); y = np.zeros(n)
    for p in parts: y[:len(p)] += p
    return y
def sine(f0, f1, d, tau=None):
    tt = t_(d); f = np.linspace(f0, f1, len(tt)); x = np.sin(2 * np.pi * np.cumsum(f) / SR); return x * (env_exp(d, tau) if tau else 1)

# ---------- sound library ----------
def buzz():          # phone vibrating on a table, two pulses
    one = (np.sign(np.sin(2 * np.pi * 170 * t_(.32))) * .5 + lp(noise(.32), 900) * .5) * np.sin(np.pi * t_(.32) / .32) ** .3
    one = lp(one, 1400); return norm(cat(one, np.zeros(int(.12 * SR)), one))
def notif():         # bright two-note message tone (real kalimba)
    return norm(mixl(S.note('kalimba', 'E6', .3, .8), at(S.note('kalimba', 'B6', .5, .8), .1)))
def tap(): return norm(mixl(click(1.5, 1) * .7, lp(noise(.03), 3000) * env_exp(.03, .004) * .3))
def swipe(d=.22): return norm(bp(noise(d), 1200, 6000) * np.sin(np.pi * t_(d) / d) ** 2)
def typing(n=8, gap=.075):
    y = np.zeros(int((n * gap + .1) * SR))
    for k in range(n): c = clack(R.uniform(1.4, 2.0), R.uniform(.6, 1)); s = int((k * gap + R.uniform(0, .02)) * SR); y[s:s + len(c)] += c[:len(y) - s]
    return norm(y)
def send(): return norm(mixl(sine(500, 1400, .18, .08) * .8, swipe(.15) * .3))
def bloop(): return norm(sine(700, 1100, .12, .05))
def coin1(p=1.0):
    d = .5; return norm(sum(a * np.sin(2 * np.pi * f * p * t_(d)) * env_exp(d, tau) for f, a, tau in [(2650, 1, .12), (4010, .6, .08), (5850, .35, .05)]) + hp(noise(d), 5000) * env_exp(d, .003) * .8)
def coins(n=7, span=.6):
    y = np.zeros(int((span + .6) * SR))
    for k in range(n): c = coin1(R.uniform(.85, 1.25)) * R.uniform(.5, 1); s = int(R.uniform(0, span) * SR); y[s:s + len(c)] += c
    return norm(y)
def kaching():       # cash drawer + bell
    drawer = mixl(bp(noise(.25), 300, 3000) * env_exp(.25, .06) * .6, thump(.6, 120) * .4)
    bell = mixl(S.note('glass', 'C6', 1.0, .9), at(S.note('glass', 'G6', 1.0, .8), .06))
    return norm(mixl(drawer, at(bell, .12), at(coins(4, .25) * .5, .1)))
def stamp(): return norm(mixl(thump(1, 65), bp(noise(.12), 400, 3000) * env_exp(.12, .02) * .7))
def riser(d=1.4):
    tt = t_(d); return norm(bp(noise(d), 800, 9000) * (tt / d) ** 2.5 + sine(180, 1200, d) * (tt / d) ** 2 * .35)
def impact():
    d = 1.8; tt = t_(d); sub = np.sin(2 * np.pi * 52 * tt * (1 - .12 * tt)) * env_exp(d, .45)
    cr = S.hit('drum_kit', 'crash_left', .7); cr = np.pad(cr, (0, max(0, len(tt) - len(cr))))[:len(tt)]
    return norm(sub + lp(noise(d), 2500) * env_exp(d, .06) * .6 + cr * .5)
def scratch():       # record scratch
    d = .45; tt = t_(d); f = 300 + 900 * np.abs(np.sin(2 * np.pi * 2.2 * tt)); x = bp(noise(d), 500, 5000) * (.5 + .5 * np.sin(2 * np.pi * np.cumsum(f) / SR))
    return norm(x * np.sin(np.pi * tt / d) ** .5)
def alarm():         # digital alarm clock beeps
    b = np.sign(np.sin(2 * np.pi * 2900 * t_(.09))) * .5; g = np.zeros(int(.06 * SR))
    four = cat(*[cat(b, g) for _ in range(4)]); return norm(lp(cat(four, np.zeros(int(.25 * SR)), four), 6000))
def rustle(d=.8): return norm(bp(noise(d), 600, 5000) * (.3 + .7 * np.abs(lp(R.standard_normal(int(d * SR)), 8)) * 8).clip(0, 1) * np.sin(np.pi * t_(d) / d))
def ticks(d=1.6, rate=12):
    y = np.zeros(int((d + .1) * SR))
    for k in range(int(d * rate)): c = click(2.2 if k % 2 else 1.8, .8); s = int(k / rate * SR); y[s:s + len(c)] += c
    return norm(y)
def clink():         # two glasses touching
    return norm(mixl(S.note('glass', 'A5', 1.2, .9), at(S.note('glass', 'E6', 1.0, .7), .015)))
def cork(): return norm(mixl(sine(900, 250, .06, .02), bp(noise(.08), 1000, 6000) * env_exp(.08, .01) * .8))
def fizz(d=1.4):
    y = bp(noise(d), 3000, 12000) * .25 * np.sin(np.pi * t_(d) / d) ** .5
    for k in range(int(d * 90)): c = click(R.uniform(2.5, 4), R.uniform(.1, .4)); s = int(R.uniform(0, d) * SR); y[s:s + len(c)] += c[:len(y) - s]
    return norm(y)
def firework():      # launch whistle → bang → crackle
    wh = sine(900, 2400, .7) * np.sin(np.pi * t_(.7) / .7) * .35 + bp(noise(.7), 2000, 6000) * .1
    bang = lp(noise(1.2), 1200) * env_exp(1.2, .18) + np.sin(2 * np.pi * 60 * t_(1.2)) * env_exp(1.2, .25)
    cr = np.zeros(int(1.4 * SR))
    for k in range(60): c = hp(noise(.012), 3000) * env_exp(.012, .002); s = int(R.uniform(.1, 1.3) * SR); cr[s:s + len(c)] += c * R.uniform(.2, .6)
    return norm(mixl(wh, at(bang, .7), at(cr, .8)))
def horn():          # party blowout horn
    d = .6; tt = t_(d); f = 420 * (1 + .03 * np.sin(2 * np.pi * 7 * tt)); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR))
    return norm(lp(x, 2500) * np.minimum(1, tt / .03) * np.minimum(1, (d - tt) / .08))
def cheer(d=2.2):    # small crowd cheering
    tt = t_(d); env = np.minimum(1, tt / .15) * np.exp(-np.maximum(0, tt - .5) / .9)
    x = bp(noise(d), 300, 3500) * (.7 + .3 * lp(R.standard_normal(len(tt)), 6) * 20)
    voices = sum(sine(f, f * R.uniform(1.1, 1.4), d) * .08 for f in R.uniform(250, 600, 6))
    return norm((x + voices) * env)
def whistle():       # referee whistle (pea trill)
    d = .7; tt = t_(d); f = 3100 * (1 + .025 * np.sign(np.sin(2 * np.pi * 26 * tt))); x = np.sin(2 * np.pi * np.cumsum(f) / SR) + bp(noise(d), 2500, 4500) * .3
    return norm(x * np.minimum(1, tt / .02) * np.minimum(1, (d - tt) / .05))
def kick(): return norm(mixl(thump(1, 95), bp(noise(.05), 800, 4000) * env_exp(.05, .01) * .6))
def net(): return norm(bp(noise(.5), 500, 4000) * env_exp(.5, .12) * (1 + .5 * np.sin(2 * np.pi * 30 * t_(.5))))
def claps(n=3, gap=.32):
    y = np.zeros(int((n * gap + .5) * SR))
    for k in range(n):
        for j in range(5): c = S.hit('world_perc', 'hand_clap', R.uniform(.6, .9)); s = int((k * gap + R.uniform(0, .03)) * SR); y[s:s + len(c)] += c[:len(y) - s]
    return norm(y)
def page(): return norm(bp(noise(.35), 900, 7000) * np.sin(np.pi * t_(.35) / .35) ** 3 * (1 + .6 * np.sin(2 * np.pi * 14 * t_(.35))))
def neon(): d = .5; return norm((np.sin(2 * np.pi * 100 * t_(d)) + .4 * bp(noise(d), 100, 400)) * (np.floor(t_(d) * 25) % 3 > 0) * np.minimum(1, t_(d) / .01))
def slice_(): return norm(cat(sine(2400, 600, .12, .05) * .4 + hp(noise(.12), 3000) * env_exp(.12, .03), np.zeros(1)))
def pocket(): return norm(mixl(rustle(.35) * .6, at(coins(3, .15), .1)))
def tick_up(n=6, gap=.09):
    y = np.zeros(int((n * gap + .3) * SR))
    for k in range(n): c = S.note('kalimba', 72 + [0, 2, 4, 7, 9, 12, 14, 16][k % 8], .2, .7); s = int(k * gap * SR); y[s:s + len(c)] += c[:len(y) - s]
    return norm(y)
def yawn(): d = 1.0; tt = t_(d); return norm(bp(noise(d), 300, 1500) * np.sin(np.pi * tt / d) ** 2 * .6 + sine(320, 220, d) * np.sin(np.pi * tt / d) ** 3 * .3)

# ---------- cue sheets: (time, sound, gain, pan) ----------
cues = []
def q(t, f, g=.5, pan=0): cues.append((t, f, g, pan))
nL = len(L); rev = wt(nL - 2, r'buddy'); cod = L[nL - 1]['t0']
# common ending: riser into the name, impact on it, code typed in, final check
q(rev - 1.4, riser(1.4), .35); q(rev, impact(), .55)
q(cod + .15, typing(10, .07), .3, .2); q(L[-1]['t1'] - .2, notif(), .3)
# the phone steps (sign-up line): tap on code, card tap on purchase, ka-ching on the 50
sign = 3 if THEME == 'perche' else 1 if THEME == 'natale3d' else 2
q(wt(sign, r'codice') - .05, tap(), .45, .1); q(wt(sign, r'codice') + .15, typing(6, .06), .25, .1)
q(wt(sign, r'acquisto'), mixl(tap(), at(bloop(), .12)), .45, -.1)
t50 = L[sign]['t1'] - .2 if THEME == 'perche' else wt(sign, r'cinquanta')
q(t50, kaching(), .55)

if THEME == 'perche':
    q(L[0]['t0'] - .1, buzz(), .45, -.2); q(L[0]['t0'] + .25, page(), .3)
    q(wt(0, r'cinquanta'), coin1(), .35, .2); q(wt(0, r'registri'), tap(), .35)
    q(wt(1, r'pubblicità') - .05, neon(), .4, -.3); q(wt(1, r'molto'), kaching(), .35, .3); q(wt(1, r'più'), coins(5, .4), .3, .3)
    q(wt(2, r'amico') - .1, swipe(), .35); q(wt(2, r'divide'), slice_(), .5); q(wt(2, r'^te\b'), coin1(1.1), .45, -.4); q(wt(2, r'invitato'), coin1(.9), .45, .4)
    q(wt(4, r'tu:'), pop(), .35); q(wt(4, r'ogni'), tick_up(7, .1), .35); q(wt(4, r'cento'), coins(14, 1.0), .4)
    q(wt(5, r'regalo') - .1, scratch(), .35); q(wt(5, r'budget'), stamp(), .45); q(wt(5, r'tasca'), pocket(), .5)
if THEME == 'mattina':
    q(.7, alarm(), .2, .3); q(wt(0, r'sveglio'), rustle(.9), .4); q(wt(0, r'sveglio') + .5, yawn(), .2)
    q(wt(0, r'prendo'), mixl(rustle(.3), at(tap(), .2)), .4, .3); q(wt(0, r'leggo'), notif(), .35, .2); q(wt(0, r'cinquanta'), coin1(), .35)
    q(wt(1, r'fregatura') - .05, scratch(), .4); q(wt(1, r'invece'), swipe(), .3); q(wt(1, r'provato'), tap(), .4)
    q(wt(3, r'gruppo') - .1, send(), .45, .2)
    for k in range(5): q(wt(3, r'ogni') + k * .38, notif(), .28, (-1) ** k * .4)
    q(wt(3, r'me\.'), coins(6, .4), .45)
    q(wt(4, r'pranzo') - .2, ticks(1.4, 14), .3); q(wt(4, r'trecento'), kaching(), .45); q(wt(4, r'pigiama'), stamp(), .45)
if THEME == 'capodanno':
    q(.3, fizz(1.2), .25, .2); q(wt(0, r'amici'), cheer(1.6), .25); q(wt(0, r'contenti'), clink(), .45)
    q(wt(1, r'arrivano'), coins(4, .3), .35); q(wt(1, r'come'), swipe(), .3)
    q(wt(3, r'codice') + .1, send(), .45); q(wt(3, r'lui'), coin1(.95), .45, -.4); q(wt(3, r'me\.'), coin1(1.1), .45, .4)
    q(wt(4, r'otto'), tick_up(8, .07), .35); q(wt(4, r'quattrocento'), kaching(), .45)
    q(wt(4, r'cenone'), mixl(clink() * .7, at(tap(), .05)), .35, -.3); q(wt(4, r'spumante'), mixl(cork(), at(fizz(.8), .05)), .4, .2)
    q(wt(4, r'fuochi') - .4, firework(), .45, -.3); q(wt(4, r'fuochi') + .2, firework(), .35, .4); q(wt(4, r'pagati'), horn(), .35); q(wt(4, r'pagati'), cheer(2.0), .35)
if THEME == 'calcetto':
    q(.45, kick(), .5); q(.75, net(), .3, .2)
    q(wt(0, r'conti'), typing(4, .08), .3); q(wt(0, r'chat'), notif(), .35); q(wt(0, r'cinquecento'), kaching(), .4)
    q(wt(1, r'dieci'), claps(3, .3), .3); q(wt(1, r'accordo'), mixl(*[at(bloop(), k * .12) for k in range(5)]), .3); q(wt(1, r'tranne') - .1, scratch(), .35); q(wt(1, r'questo'), stamp(), .4)
    q(wt(3, r'chat') - .05, send(), .45, .2)
    for k in range(6): q(wt(3, r'ognuno') + k * .3, bloop(), .3, (-1) ** k * .4)
    q(wt(3, r'me\.'), coins(6, .4), .45)
    q(wt(4, r'iscritti'), tick_up(8, .07), .35); q(wt(4, r'cinquecento'), kaching(), .45)
    q(L[4]['t1'] - .3, cheer(2.4), .45); q(wt(4, r'campo'), kick(), .45); q(wt(4, r'offro'), whistle(), .25)

def chime(n=3):      # wall clock striking (real glass samples, low)
    y = np.zeros(int((n * .55 + 1.5) * SR))
    for k in range(n): c = mixl(S.note('glass', 'C5', 1.4, .8), S.note('glass', 'G5', 1.2, .5) * .5); s_ = int(k * .55 * SR); y[s_:s_ + len(c)] += c[:len(y) - s_]
    return norm(y)
def shutter():       # metal shop shutter rolling down
    d = .9; tt = t_(d); x = bp(noise(d), 300, 4000) * (.5 + .5 * np.abs(np.sin(2 * np.pi * 22 * tt))) * np.minimum(1, tt / .05)
    return norm(mixl(x * .7, at(thump(.9, 80), d - .05)))
def wahwah():        # sad descending "womp womp"
    return norm(cat(sine(392, 370, .35, .5), sine(370, 349, .35, .5), sine(349, 311, .8, .6)) * .9)
if THEME == 'mezzanotte':
    q(0, ticks(.9, 2), .35); q(.9, chime(3), .3); q(wt(0, r'non'), heartbeat(), .35); q(wt(0, r'regali') - .1, thump(.9, 60), .45)
    q(wt(1, r'negozi') - .1, shutter(), .4); q(wt(1, r'zero'), wahwah(), .25)
    q(wt(1, r'scrive') - .15, buzz(), .4); q(wt(1, r'scrive') + .1, notif(), .4); q(wt(1, r'tieni') - .1, bloop(), .35); q(wt(1, r'tieni') + .5, mixl(bloop(), at(coin1(1.2), .05)), .35)
    q(wt(3, r'parenti') - .1, send(), .45, .2)
    for k in range(5): q(wt(3, r'parenti') + k * .4, notif(), .26, (-1) ** k * .4)
    q(wt(3, r'me\.'), coins(6, .4), .45)
    q(wt(4, r'una') - .3, ticks(1.0, 16), .3); q(wt(4, r'trecento'), kaching(), .45)
    for k in range(6): q(wt(4, r'presi') - .5 + k * .16, mixl(pop(), at(S.note('kalimba', 72 + [0, 4, 7, 12, 16, 19][k], .3, .7), .01)), .3, (k - 2.5) * .15)
    q(wt(4, r'babbo') - .5, swipe(.4), .3); q(wt(4, r'babbo') - .1, stamp(), .45); q(wt(4, r'babbo'), cheer(1.8), .2)

def bigbell():       # tower bell: inharmonic partials, long tail
    d = 3.0; tt = t_(d); f = 196
    return norm(sum(a * np.sin(2 * np.pi * f * m * tt) * env_exp(d, tau) for m, a, tau in [(1, 1, 1.4), (2.0, .6, .9), (2.4, .45, .7), (3.0, .3, .5), (4.2, .2, .3), (5.4, .12, .2)]) + lp(noise(d), 800) * env_exp(d, .02) * .3)
def sparkle(n=10):
    y = np.zeros(int((n * .05 + .6) * SR))
    for k in range(n): c = S.note('kalimba', 84 + [0, 4, 7, 11, 12, 16, 19, 23, 24, 28][k % 10], .25, .6); s_ = int(k * .05 * SR); y[s_:s_ + len(c)] += c[:len(y) - s_]
    return norm(mixl(y, hp(noise(len(y) / SR), 6000) * np.exp(-np.arange(len(y)) / SR / .3) * .15))
def zing(): return norm(sine(400, 2400, .55) * np.sin(np.pi * t_(.55) / .55) ** .5 * .7 + bp(noise(.55), 2000, 8000) * np.sin(np.pi * t_(.55) / .55) * .3)
def jingle(d=1.2):
    y = np.zeros(int(d * SR))
    for k in range(int(d * 30)): c = sine(R.uniform(5000, 8000), R.uniform(5000, 8000), .08, .02) + hp(noise(.08), 6000) * env_exp(.08, .01) * .4; s_ = int(R.uniform(0, d - .1) * SR); y[s_:s_ + len(c)] += c * (.5 + .5 * np.sin(np.pi * s_ / len(y)))
    return norm(y)
if THEME == 'natale3d':
    strike = wt(0, r'mezzanotte') + .15; cut1 = wt(0, r'^io') + .25; cut2 = L[2]['t0'] - .1; cut3 = wt(3, r'due') - .15
    q(0, lp(noise(2.0), 900) * np.sin(np.pi * t_(2.0) / 2.0), .12); q(strike, bigbell(), .55); q(strike, thump(1, 50), .4); q(strike + 1.3, bigbell(), .25, .3)
    q(wt(0, r'dicembre') + .05, whoosh(.6), .35); q(cut1 - .2, swipe(.3), .3); q(cut1, thump(.7, 90), .3)
    q(wt(0, r'regali') - .2, wahwah(), .25)
    q(wt(1, r'amico') - .1, sparkle(10), .4, -.3); q(wt(1, r'amico'), whoosh(.9), .25, -.2); q(wt(1, r'registro') - .3, tap(), .4)
    q(wt(1, r'cinquanta') - .45, riser(.45), .3)
    q(cut2 - .3, riser(.35), .3); q(cut2, whoosh(.5), .35)
    for k in range(5):
        t0 = wt(2, r'quartiere') + .3 + k * .45; q(t0, zing(), .28, (k - 2) * .3); q(t0 + .6, notif(), .3, (k - 2) * .3)
        q(wt(2, r'ognuno') + k * .3 + .9, coin1(R.uniform(.9, 1.2)), .35, (k - 2) * .2)
    q(wt(2, r'me\.'), coins(6, .4), .4)
    q(cut3 - .2, swipe(.3), .3); q(cut3, jingle(1.4), .25, .3)
    for k in range(9): q(wt(3, r'trecento') - .3 + k * .14 + .4, thump(.6, 120 + k * 8), .3, (k - 4) * .1)
    q(wt(3, r'babbo') - .5, swipe(.4), .3); q(wt(3, r'babbo') - .1, jingle(1.6), .3, -.3); q(wt(3, r'scansati') - .2, stamp(), .45); q(wt(3, r'scansati'), cheer(1.8), .2)

def clank(): return norm(mixl(*[at(sine(f, f * .98, .5, .12) * .5 + hp(noise(.5), 3000) * env_exp(.5, .02) * .6, k * .05) for k, f in enumerate([1900, 2600, 1500])]))
def shatter(): return norm(mixl(hp(noise(.9), 2500) * env_exp(.9, .15), *[at(sine(f, f, .4, .08) * .3, R.uniform(0, .3)) for f in R.uniform(2500, 6000, 10)]))
def siren2(n=3): return norm(cat(*[cat(sine(880, 880, .14, .2), np.zeros(int(.1 * SR)), sine(660, 660, .14, .2), np.zeros(int(.1 * SR))) for _ in range(n)]))
def subdrop(): d = 1.6; tt = t_(d); return norm(np.sin(2 * np.pi * np.cumsum(np.linspace(120, 35, len(tt))) / SR) * env_exp(d, .6))
def tornado(d=1.8):
    y = bp(noise(d), 300, 3000) * np.sin(np.pi * t_(d) / d) ** .7 * (1 + .5 * np.sin(2 * np.pi * 7 * t_(d))); return norm(mixl(y * .6, coins(18, d - .3) * .7))
if THEME == 'iphone':
    q(.25, whoosh(.6), .3); q(.3, S.note('glass', 'E6', .8, .6), .2); q(.95, whoosh(.4), .3)
    q(wt(0, r'millequattro') - .1, kaching(), .45); q(wt(0, r'oppure') - .1, pop(), .35); q(wt(0, r'comode') - .1, pop(), .3)
    q(wt(1, r'firmare') - .1, mixl(page() * .5, tap()), .35)
    q(wt(1, r'conti') - .1, mixl(whoosh(.5), subdrop()), .45); q(wt(1, r'trentasei'), page(), .3)
    for k in range(10): q(wt(1, r'trentasei') + .1 + k * .2, page(), .18, (k - 5) * .1)
    q(wt(1, r'mesi') - .2, whoosh(.3), .3); q(wt(1, r'mesi'), mixl(thump(1, 45), clank()), .6); q(wt(1, r'mesi') + .05, siren2(3), .16)
    q(wt(1, r'sarà') - .25, whoosh(.5), .35); q(wt(1, r'^21') - .2, mixl(stamp(), S.note('glass', 'C5', 1.0, .7)), .45)
    q(L[2]['t0'] - .15, mixl(sparkle(6), whoosh(.3)), .4); q(wt(2, r'poso') + .1, tap(), .45)
    q(wt(2, r'esco') - .1, whoosh(.5), .3); q(wt(2, r'buddy') - .3, sparkle(8), .35, .3); q(wt(2, r'buddy'), coin1(.9), .45)
    q(L[3]['t0'] - .1, whoosh(.6), .35); q(wt(3, r'acquisto'), mixl(tap(), send()), .35); q(wt(3, r'cinquanta'), kaching(), .45); q(wt(3, r'cinquanta') + .2, sparkle(8), .3)
    for k in range(8): q(wt(4, r'cinquanta') + .1 + k * .32, pop(), .25, (k - 4) * .2); q(wt(4, r'cinquanta') + 1.2 + k * .32, coin1(R.uniform(.9, 1.3)), .3, (k - 4) * .2)
    q(wt(4, r'fino') - .2, riser(.6), .3)
    for k in range(0, 30, 2): q(wt(4, r'fino') + k * .04, coin1(R.uniform(.9, 1.4)), .2, (k - 15) * .05)
    q(wt(4, r'cento') - .3, tick_up(8, .06), .35); q(wt(4, r'cento') - .3, zing(), .3)
    q(L[5]['t0'] - .15, whoosh(.5), .3); q(wt(5, r'negozio') + .25, whoosh(.4), .3); q(wt(5, r'quante') - .1, pop(), .35)
    q(wt(5, r'nessuna') - .1, stamp(), .55); q(wt(5, r'nessuna') + .1, kaching(), .45); q(wt(5, r'nessuna') + .3, cheer(1.8), .25)

if THEME == 'settimana':
    for k in range(4): q(.15 + k * .17, page(), .35, -.4)
    q(wt(0, r'settimana'), mixl(thump(1, 50), subdrop()), .45); q(wt(0, r'settimana') + .05, S.note('glass', 'G5', .8, .6), .25)
    q(wt(0, r'regali'), wahwah(), .4); q(wt(0, r'regali') + .1, jingle(), .15)
    q(wt(1, r'vuoto'), wahwah(), .35); q(wt(1, r'^ma'), sparkle(10), .4); q(wt(1, r'buddy'), coin1(.9), .4)
    q(wt(2, r'arrivano') - .2, whoosh(.5), .35); q(wt(2, r'cinquanta'), mixl(clank(), coin1(1.1)), .45); q(wt(2, r'cinquanta') + .35, mixl(pop(), sparkle(6)), .35)
    q(wt(3, r'mandi'), whoosh(.6), .3)
    for k in range(6): q(wt(3, r'amici') + k * .22, pop(), .3, (k - 2.5) * .25)
    for k in range(6): q(wt(3, r'ognuno') + k * .2, coin1(R.uniform(.95, 1.3)), .3, (k - 2.5) * .25)
    q(L[4]['t0'] - .1, mixl(rustle(), jingle()), .35); q(L[4]['t0'], tornado(1.4), .35)
    q(L[4]['t0'] + .1, sparkle(10), .4); q(wt(4, r'fatti'), stamp(), .5); q(wt(4, r'fatti') + .1, cheer(1.6), .22)
    q(wt(4, r'sette'), S.note('glass', 'D6', 1.0, .7), .3)

for i, (t, x, g, pan) in enumerate(cues): add(out, np.asarray(x, float), max(0, t), g, pan)
out[:, :] = np.clip(out, -1, 1)
sf.write(os.path.join(HERE, 'audio/foley.wav'), out.astype(np.float32), SR)
print(PROJ, len(cues), 'cues, peak', round(float(np.abs(out).max()), 2))
