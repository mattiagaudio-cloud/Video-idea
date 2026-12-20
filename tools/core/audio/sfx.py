"""Minimal synthesized sound effects used by the projects' mix.py (import with sys.path pointing here)."""
import numpy as np
from scipy.signal import butter, sosfilt
SR = 48000
_rng = np.random.default_rng(7)
def t_(d): return np.arange(int(d * SR)) / SR
def env_exp(d, tau): return np.exp(-t_(d) / max(tau, 1e-4))
def noise(d): return _rng.uniform(-1, 1, int(d * SR))
def _f(x, kind, f): return sosfilt(butter(2, f, kind, fs=SR, output='sos'), x)
def lp(x, f): return _f(x, 'lowpass', min(f, SR / 2 - 100))
def hp(x, f): return _f(x, 'highpass', f)
def bp(x, f0, f1): return _f(x, 'bandpass', [f0, min(f1, SR / 2 - 100)])
def norm(x, peak=1.0): m = np.max(np.abs(x)) if len(x) else 0; return x / m * peak if m > 0 else x
def brown(d): return norm(lp(np.cumsum(noise(d)), 500))
def click(p=1.0, a=1.0): d = .05; return norm(bp(noise(d), 1500 * p, 6000 * p) * env_exp(d, .004)) * a
def clack(p=1.0, a=1.0): d = .08; tt = t_(d); return norm(np.sin(2 * np.pi * 1100 * p * tt) * env_exp(d, .012) + bp(noise(d), 1000, 5000) * env_exp(d, .005)) * a
def whoosh(d=.3): tt = t_(d); return norm(bp(noise(d), 400, 5000) * np.sin(np.pi * tt / d) ** 2)
def thump(a=1.0, f=80): d = .4; tt = t_(d); return norm(np.sin(2 * np.pi * f * tt * (1 - .3 * tt)) * env_exp(d, .09) + lp(noise(d), 300) * env_exp(d, .02) * .4) * a
def pop(): d = .12; tt = t_(d); f = np.linspace(900, 300, len(tt)); return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(d, .03))
def heartbeat(): b = thump(1, 55); out = np.zeros(int(.8 * SR)); out[:len(b)] += b; s = int(.22 * SR); out[s:s + len(b)] += b * .7; return norm(out)
def compress(x, thr=.2, ratio=3):
    from scipy.ndimage import uniform_filter1d
    e = uniform_filter1d(np.abs(x), int(.01 * SR)) + 1e-9; g = np.where(e > thr, (thr + (e - thr) / ratio) / e, 1.0); return x * g
def limit(x, ceil=.9): return np.tanh(x / ceil) * ceil
def add(buf, x, t, g=1.0, pan=0.0):
    s = int(t * SR)
    if s >= len(buf) or len(x) == 0: return
    x = x[:len(buf) - s] * g; l, r = np.sqrt((1 - pan) / 2), np.sqrt((1 + pan) / 2)
    buf[s:s + len(x), 0] += x * l * 1.414; buf[s:s + len(x), 1] += x * r * 1.414
