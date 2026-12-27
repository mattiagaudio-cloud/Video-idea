"""Voice (the user's ElevenLabs track) + foley from events.json → out/mix.wav. No music: the user adds a track in TikTok.
Usage: python mix.py <keynote|news|stick>"""
import json, os, sys, subprocess, wave
import numpy as np
LIB = os.environ.get('LIB', '/root/lemo-opuscar'); sys.path.insert(0, os.path.join(LIB, 'core/audio'))
from sfx import *   # noqa
from scipy.ndimage import uniform_filter1d
STYLE = sys.argv[1] if len(sys.argv) > 1 else 'keynote'
HERE = os.path.dirname(os.path.abspath(__file__))
E = json.load(open(os.path.join(HERE, 'events.json'))); DUR = E['dur']
N = int((DUR + .5) * SR)

def tone(f0, f1, d, tau):
    tt = t_(d); f = np.linspace(f0, f1, len(tt)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(d, tau)
def bell(f, d=.9, tau=.25):
    tt = t_(d); return norm(sum(a * np.sin(2 * np.pi * f * m * tt) * env_exp(d, tau * k) for m, a, k in [(1, 1, 1), (2, .35, .6), (3.01, .15, .35)]))
def coin(p=1.0):
    d = .45; tt = t_(d); return norm(sum(a * np.sin(2 * np.pi * f * p * tt) * env_exp(d, tau) for f, a, tau in [(2400, 1, .09), (3720, .6, .06), (5100, .4, .04)]) + hp(noise(d), 4000) * env_exp(d, .004) * .6)
def soft_whoosh(d=.28): return lp(whoosh(d), 3000)
def mixat(a, b, dt):
    b = np.pad(b, (int(dt * SR), 0)); n = max(len(a), len(b)); return np.pad(a, (0, n - len(a))) + np.pad(b, (0, n - len(b)))

def sq(f0, f1, d, duty=.5, tau=None):
    tt = t_(d); f = np.linspace(f0, f1, len(tt)); ph = np.cumsum(f) / SR; x = np.where((ph % 1) < duty, 1.0, -1.0)
    return x * (env_exp(d, tau) if tau else 1.0) * .5
def seq(notes, dur=.07, duty=.5):
    out = [sq(f, f, dur, duty, dur * .8) for f in notes]; return np.concatenate(out)
def crush(x, bits=4): return np.round(x * (2 ** bits)) / (2 ** bits)
def boom(): return norm(tone(90, 45, 1.2, .35) + lp(noise(1.2), 200) * env_exp(1.2, .08) * .4)
def sweepfx(): return norm(bp(noise(.5), 2000, 9000) * np.sin(np.pi * t_(.5) / .5) ** 2)
def flap(n=6):
    out = np.zeros(int(.05 * n * SR) + int(.1 * SR))
    for k in range(n): c = clack(1.3 + .05 * k, .6); s = int(k * .05 * SR); out[s:s + len(c)] += c[:len(out) - s]
    return out
def timp(): return norm(tone(110, 95, 1.0, .25) + lp(noise(1.0), 400) * env_exp(1.0, .03) * .5)
def pencil(d=.35): return norm(bp(noise(d), 2500, 7000) * (.6 + .4 * np.abs(np.sin(2 * np.pi * 9 * t_(d)))) * np.sin(np.pi * t_(d) / d))

MAPS = {
  'keynote': {'boom': (boom, .45), 'sweep': (sweepfx, .16), 'tick': (lambda: click(1.6, .6), .22), 'swoosh': (soft_whoosh, .14),
              'toggle': (lambda: click(1.2), .3), 'confirm': (lambda: bell(1568, .9, .2), .16), 'key': (lambda: click(2.0, .5), .14),
              'notif': (lambda: mixat(bell(1046, .7, .15), bell(1568, .6, .15), .09), .18),
              'cash': (lambda: bell(1318, 1.2, .3), .2), 'strike': (lambda: soft_whoosh(.18), .2), 'coin': (lambda: coin(1.0), .2)},
  'news':    {'sting': (lambda: norm(mixat(timp(), bell(880, 1.4, .4) * .6, 0)), .5), 'slash': (lambda: whoosh(.18), .3), 'wipe': (lambda: whoosh(.3), .26),
              'flip': (lambda: flap(3), .3), 'flap': (lambda: flap(8), .32), 'stamp': (lambda: thump(1, 80), .5),
              'timp': (timp, .45), 'tick': (lambda: click(1.4, .6), .3), 'key': (lambda: clack(1.2, .5), .2), 'coin': (lambda: coin(1.0), .22),
              'ding': (lambda: bell(1318, 1.0, .25), .2)},
  'stick':   {'pop': (lambda: pop(), .3), 'pencil': (lambda: pencil(.35), .14), 'clasp': (lambda: click(1.0, .8), .35), 'coin': (lambda: coin(1.0), .2),
              'swoosh': (lambda: soft_whoosh(.22), .12), 'ding': (lambda: bell(1046, 1.0, .25), .18), 'thump': (lambda: thump(.8, 90), .3),
              'key': (lambda: click(1.6, .5), .14), 'pulse': (lambda: tone(400, 900, .35, .12), .12)},
}
MAPS['pixel'] = {'alert': (lambda: seq([880, 1320, 1760], .05), .5), 'boom': (lambda: crush(boom(), 5), .35), 'blip': (lambda: sq(1200, 1200, .05, .25, .03), .3),
    'shatter': (lambda: crush(norm(hp(noise(.4), 800) * env_exp(.4, .1)), 3), .35), 'fanfare': (lambda: seq([523, 659, 784, 1046, 784, 1046], .08), .4),
    'menu': (lambda: sq(660, 990, .06, .5, .05), .25), 'ok': (lambda: seq([784, 1175], .07), .35), 'type': (lambda: sq(1500, 1500, .025, .5, .015), .2),
    'chest': (lambda: seq([392, 494, 587, 784], .05), .35), 'coins': (lambda: seq([1318, 1568] * 4, .045, .25), .3), 'coin': (lambda: seq([988, 1318], .06, .25), .35),
    'coinUp': (lambda: seq([988, 1318, 1760], .06, .25), .35), 'step': (lambda: seq([200, 0.001, 200], .04), .2)}
MAPS['toon'] = {'zap': (lambda: norm(mixat(tone(1800, 200, .35, .12), boom() * .5, 0)), .45), 'whoosh': (lambda: soft_whoosh(.25), .25), 'pop': (lambda: pop(), .35),
    'click': (lambda: click(1.2, .7), .3), 'snap': (lambda: norm(mixat(clack(1.6, 1), tone(900, 300, .2, .06), .01)), .45), 'thud': (lambda: thump(.9, 70), .45),
    'ding': (lambda: bell(1318, .9, .2), .22), 'portal': (lambda: norm(tone(200, 1400, .6, .4) * np.sin(np.pi * t_(.6) / .6) + bp(noise(.6), 1500, 6000) * .2), .3),
    'coin': (lambda: coin(1.0), .2), 'cash': (lambda: mixat(bell(1046, 1.0, .25), bell(1568, .8, .2), .08), .25), 'ting': (lambda: coin(1.4), .35),
    'holo': (lambda: norm(tone(600, 1200, .3, .15) + tone(900, 1800, .3, .1) * .5), .2), 'boing': (lambda: norm(tone(180, 520, .35, .2) * (1 + .3 * np.sin(2 * np.pi * 18 * t_(.35)))), .35)}
MAPS['anime'] = {'hit': (lambda: norm(mixat(boom(), bp(noise(.3), 2000, 8000) * env_exp(.3, .05), 0)), .5), 'neon': (lambda: norm((bp(noise(.35), 100, 400) * .6 + tone(120, 120, .35, .3)) * (np.floor(t_(.35) * 30) % 3 > 0)), .3),
    'swish': (lambda: whoosh(.22), .3), 'shine': (lambda: mixat(bell(2093, 1.0, .25), bell(3136, .8, .2), .05), .22), 'tap': (lambda: click(1.3, .7), .3),
    'ok': (lambda: mixat(bell(1046, .7, .2), bell(1568, .7, .2), .07), .22), 'ting': (lambda: coin(1.3), .3), 'buzz': (lambda: norm(tone(120, 120, .12, .08) + bp(noise(.12), 300, 900) * .3), .18),
    'coin': (lambda: mixat(coin(1.0), bell(1568, .6, .15), .03), .25)}
MAPS['neon'] = {'strike': (lambda: norm(mixat(click(.8, 1) * .8, (np.sin(2 * np.pi * 100 * t_(.4)) * .5 + bp(noise(.4), 2000, 6000) * .15) * env_exp(.4, .15) * (np.floor(t_(.4) * 60) % 2), .0)), .35),
    'hum': (lambda: norm(np.sin(2 * np.pi * 100 * t_(.9)) + .4 * np.sin(2 * np.pi * 200 * t_(.9))) * np.sin(np.pi * t_(.9) / .9), .18), 'click': (lambda: click(1.1, .8), .3),
    'tick': (lambda: click(1.8, .5), .2), 'fail': (lambda: norm(bp(noise(.5), 1500, 7000) * (np.random.default_rng(3).random(int(.5 * SR)) > .7)), .3)}
def slidew(f0, f1, d): tt = t_(d); f = np.linspace(f0, f1, len(tt)) * (1 + .01 * np.sin(2 * np.pi * 6 * tt)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / d) ** .5
def honk(): tt = t_(.3); x = np.sign(np.sin(2 * np.pi * 330 * tt)) * .6 + np.sign(np.sin(2 * np.pi * 415 * tt)) * .4; return norm(lp(x, 2500) * np.sin(np.pi * tt / .3) ** .3)
def block(p=1.0): tt = t_(.12); return norm(np.sin(2 * np.pi * 900 * p * tt) * env_exp(.12, .02) + bp(noise(.12), 1500, 4000) * env_exp(.12, .004) * .5)
MAPS['thirties'] = {'iris': (lambda: soft_whoosh(.4), .25), 'boing': (lambda: norm(tone(160, 480, .4, .25) * (1 + .4 * np.sin(2 * np.pi * 16 * t_(.4)))), .35), 'pop': (lambda: pop(), .35),
    'slide': (lambda: slidew(400, 1400, .45), .25), 'whistle': (lambda: slidew(1500, 500, .5), .25), 'honk': (honk, .35), 'giggle': (lambda: np.concatenate([slidew(900, 1200, .08), slidew(1000, 1300, .08), slidew(900, 1250, .1)]), .25),
    'ding': (lambda: bell(1318, .9, .25), .25), 'block': (lambda: block(1.0), .3), 'gulp': (lambda: norm(tone(300, 120, .15, .06)), .35)}
def vib(f, d=1.2): tt = t_(d); return norm(np.sin(2 * np.pi * f * tt) * env_exp(d, .45) * (1 + .3 * np.sin(2 * np.pi * 5.5 * tt)) + np.sin(2 * np.pi * f * 4 * tt) * env_exp(d, .05) * .2)
MAPS['fifties'] = {'boom': (lambda: lp(boom(), 800), .35), 'pop': (lambda: pop(), .3), 'tink': (lambda: vib(1568, .6), .2), 'vibe': (lambda: norm(mixat(mixat(vib(523), vib(659), .04), vib(784), .08)), .3),
    'iris': (lambda: soft_whoosh(.3), .22), 'tap': (lambda: block(1.3) if 'block' in globals() else click(1.3), .25)}
def siren(d=1.2): tt = t_(d); f = 700 + 250 * np.sign(np.sin(2 * np.pi * 1.6 * tt)); return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / d))
def engine(d=1.0): tt = t_(d); f = np.linspace(55, 120, len(tt)); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .5 + lp(noise(d), 300) * .5; return norm(lp(x, 900) * np.sin(np.pi * tt / d) ** .5)
def riser(d=.8): tt = t_(d); return norm(bp(noise(d), 1500, 8000) * (tt / d) ** 2 + tone(200, 900, d, 10) * (tt / d) * .4)
MAPS['trailer'] = {'boom': (lambda: norm(mixat(boom(), bp(noise(.4), 100, 3000) * env_exp(.4, .06), 0)), .55), 'riser': (riser, .25), 'engine': (engine, .3), 'siren': (siren, .12),
    'cut': (lambda: thump(.8, 60), .3), 'tap': (lambda: click(1.3, .7), .28), 'ok': (lambda: mixat(bell(1046, .6, .15), bell(1568, .6, .15), .07), .2),
    'cash': (lambda: mixat(bp(noise(.35), 1000, 6000) * env_exp(.35, .08), bell(2093, .5, .1) * .5, .05), .3), 'hit': (lambda: thump(1, 80), .45),
    'slap': (lambda: norm(bp(noise(.08), 800, 5000) * env_exp(.08, .015)), .35), 'ting': (lambda: coin(1.4), .35), 'whoosh': (lambda: soft_whoosh(.35), .3)}
def drone(d=44.0):
    tt = t_(d); x = sum(a * np.sin(2 * np.pi * f * tt + 3 * np.sin(2 * np.pi * .05 * tt * (k + 1))) for k, (f, a) in enumerate([(55, 1), (82.4, .5), (110, .35), (164.8, .12)]))
    x = x * (.7 + .3 * np.sin(2 * np.pi * .07 * tt)) + lp(noise(d), 400) * .15; fade = np.minimum(1, tt / 3) * np.minimum(1, (d - tt) / 3); return norm(x * fade)
def deephit():
    d = 2.2; tt = t_(d); x = np.sin(2 * np.pi * 48 * tt * (1 - .15 * tt)) * env_exp(d, .5) + lp(noise(d), 180) * env_exp(d, .12) * .6
    tail = lp(noise(d), 900) * env_exp(d, .7) * .08; return norm(x + tail)
MAPS['dark'] = {'whoosh': (lambda: lp(whoosh(.45), 2500), .22), 'hit': (deephit, .55), 'drone': (drone, .16), 'heart': (lambda: heartbeat(), .5),
    'cash': (lambda: mixat(coin(.9), coin(1.2), .06), .18)}
MAPS['toon'].update({'shine': (lambda: mixat(bell(2093, 1.0, .25), bell(3136, .8, .2), .05), .22), 'ok': (lambda: mixat(bell(1046, .7, .2), bell(1568, .7, .2), .07), .22),
    'buzz': (lambda: norm(tone(120, 120, .35, .3) + bp(noise(.35), 300, 900) * .3), .3), 'riser': (lambda: riser(.6), .18), 'boom': (lambda: boom(), .4), 'horn': (honk, .28),
    'crash': (lambda: norm(mixat(mixat(lp(noise(.7), 3500) * env_exp(.7, .14), mixat(bell(2600, .5, .08), bell(3400, .4, .06), .05) * .35, 0), tone(90, 40, .5, .15) * .8, 0)), .55),
    'bulb': (lambda: mixat(bell(1568, .9, .25), bell(2349, .8, .2), .06), .26)})
MAPS['toon'].update({'step': (lambda: thump(.5, 110), .22), 'fail': (lambda: norm(mixat(tone(420, 180, .45, .3), tone(330, 140, .45, .3) * .7, .06)), .32),
    'engine': (lambda: engine(1.0), .26), 'notif': (lambda: mixat(bell(1046, .7, .15), bell(1568, .6, .15), .09), .24), 'swoosh': (lambda: soft_whoosh(.25), .25),
    'gulp': (lambda: norm(tone(300, 120, .15, .06)), .35), 'thump': (lambda: thump(.9, 60), .5), 'timp': (timp, .4)})
for _k, _v in {'stamp': (lambda: thump(1, 80), .5), 'shatter': (lambda: norm(mixat(hp(noise(.5), 1200) * env_exp(.5, .12), mixat(bell(2600, .5, .08), bell(3400, .4, .06), .04) * .5, 0)), .4),
    'fanfare': (lambda: mixat(mixat(bell(784, .8, .3), bell(1046, .8, .3), .1), bell(1568, 1.0, .4), .2), .3), 'pencil': (lambda: pencil(.3), .16), 'heart': (lambda: thump(.9, 60), .5), 'hum': (lambda: lp(engine(1.2), 900), .14), 'tick': (lambda: click(1.8, .5), .25), 'tap': (lambda: click(1.3, .7), .3)}.items(): MAPS['toon'].setdefault(_k, _v)
MAPS['toon'].update({'drone': (lambda: drone(7.0), .3), 'sting': MAPS['news']['sting'], 'heart': (lambda: mixat(thump(1, 55), thump(.7, 50) * .7, .17), .6), 'type': (lambda: sq(1500, 1500, .025, .5, .015), .2)})
MAPS['toon'].update({'hit': (lambda: thump(1, 80), .5), 'coins': (lambda: mixat(coin(1.0), coin(1.3), .06), .3), 'menu': (lambda: sq(660, 990, .06, .5, .05), .25)})
MAPS['toon'].update({'whip': (lambda: whoosh(.2), .3), 'rip': (lambda: norm(hp(noise(.16), 1800) * env_exp(.16, .06)), .16),
    'scratch': (lambda: norm(np.concatenate([bp(noise(.09), 700, 2600), bp(noise(.07), 1500, 5200), bp(noise(.16), 400, 1800) * env_exp(.16, .07)])), .4),
    'roll': (lambda: seq([1500 + 60 * k for k in range(14)], .035, .12), .13), 'print': (lambda: norm(np.concatenate([click(1.5, .5)[:int(.045 * SR)] for _ in range(14)])), .16),
    'step2': (lambda: thump(.5, 120), .16), 'rainfx': (lambda: norm(bp(noise(1.5), 900, 6000) * np.sin(np.pi * np.linspace(0, 1, int(1.5 * SR)))), .07), 'cheer': (lambda: seq([1046, 1318, 1568, 2093], .05, .3), .24)})
M = MAPS[STYLE]; fx = np.zeros((N, 2))
for i, e in enumerate(E['ev']):
    if e['type'] not in M: print('no sound for', e['type']); continue
    f, g = M[e['type']]; add(fx, np.asarray(f(), float), e['t'], g * e.get('v', 1.0), pan=((i * 37) % 9 - 4) / 14)
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(HERE, 'audio/voce.wav'), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
v = np.frombuffer(raw, dtype=np.float32).astype(float)
v = compress(hp(v, 80), thr=.18, ratio=3); v = v / (np.sqrt(np.mean(v[np.abs(v) > .01] ** 2)) + 1e-9) * .22
vb = np.zeros((N, 2)); add(vb, v, 0.0, 1.0, 0.0)
VU = bool(os.environ.get('VOICEUP'))  # voice forward: harder compression, effects lower and ducked more
if VU: vb = np.stack([compress(vb[:, c], thr=.12, ratio=4) for c in range(2)], 1) * 1.35
venv = uniform_filter1d(np.abs(vb[:, 0]), int(.08 * SR)); duck = (1 - (.72 if VU else .5) * np.clip(venv / .05, 0, 1)) * (.6 if VU else 1)
mix = vb + fx * duck[:, None]
bp_ = os.path.join(HERE, 'audio/bgm.wav')   # original music + ambience (shared-music/bgm.py), ducked under the voice
if os.path.exists(bp_) and not os.environ.get('NOBGM'):
    import soundfile as sf; bg, bsr = sf.read(bp_, always_2d=True); bg = bg[:N]; bg = np.pad(bg, ((0, N - len(bg)), (0, 0)))
    mix = mix + bg * .65 * (1 - .45 * np.clip(venv / .05, 0, 1))[:, None]
fp_ = os.path.join(HERE, 'audio/foley.wav')  # theme foley (shared-music/foley.py), only lightly ducked
if os.path.exists(fp_):
    import soundfile as sf; fo, _ = sf.read(fp_, always_2d=True); fo = fo[:N]; fo = np.pad(fo, ((0, N - len(fo)), (0, 0)))
    mix = mix + fo * (1 - .25 * np.clip(venv / .05, 0, 1))[:, None]
mix = np.stack([limit(mix[:, c], .9) for c in range(2)], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
with wave.open(os.path.join(HERE, 'out/mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())
print('mix', round(mix.shape[0] / SR, 2), 's')
