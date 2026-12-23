#!/usr/bin/env python3
"""Shorten long silences in <proj>/audio/voce.wav (voice itself untouched) and remap timeline.json word times.
usage: python3 tools/squeeze.py <proj> [--hook 8 --keep-hook .5 --keep .32 --tail 2.4]
Original take is kept as audio/voce_raw.wav + timeline_raw.json (re-runs start from those)."""
import wave, json, os, sys, argparse, shutil
import numpy as np
ap = argparse.ArgumentParser(); ap.add_argument('proj'); ap.add_argument('--hook', type=float, default=8); ap.add_argument('--keep-hook', type=float, default=.5)
ap.add_argument('--keep', type=float, default=.32); ap.add_argument('--tail', type=float, default=2.4); a = ap.parse_args()
P = a.proj
if not os.path.exists(f'{P}/audio/voce_raw.wav') or os.path.getmtime(f'{P}/audio/voce.wav') > os.path.getmtime(f'{P}/audio/voce_raw.wav') + 1:
    shutil.copy(f'{P}/audio/voce.wav', f'{P}/audio/voce_raw.wav'); shutil.copy(f'{P}/timeline.json', f'{P}/timeline_raw.json')
w = wave.open(f'{P}/audio/voce_raw.wav'); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
h = int(.02 * sr); e = np.array([np.sqrt(np.mean(x[i:i + h] ** 2)) for i in range(0, len(x) - h, h)]); s = 20 * np.log10(e + 1e-9) < -40
cuts = []; i = 0
while i < len(s):
    if s[i]:
        j = i
        while j < len(s) and s[j]: j += 1
        keep = a.keep_hook if i * .02 < a.hook else a.keep
        if (j - i) * .02 > keep + .05 and j < len(s): cuts.append((i * .02 + keep / 2, j * .02 - keep / 2))
        i = j
    else: i += 1
parts, prev, f = [], 0, int(.01 * sr)
for c0, c1 in cuts: parts.append(x[int(prev * sr):int(c0 * sr)].copy()); prev = c1
parts.append(x[int(prev * sr):])
for q in parts[1:]: q[:f] *= np.linspace(0, 1, f)
for q in parts[:-1]: q[-f:] *= np.linspace(1, 0, f)
y = np.concatenate(parts)
def mp(t):
    r = 0
    for c0, c1 in cuts:
        if t >= c1: r += c1 - c0
        elif t > c0: r += t - c0
    return round(t - r, 3)
T = json.load(open(f'{P}/timeline_raw.json'))
for L in T['lines']:
    for wd in L['words']: wd['t0'] = mp(wd['t0']); wd['t1'] = mp(wd['t1'])
    L['t0'], L['t1'] = L['words'][0]['t0'], L['words'][-1]['t1']
y = np.pad(y, (0, int(.8 * sr))); T['dur'] = round(len(y) / sr + a.tail - .8, 3)
o = wave.open(f'{P}/audio/voce.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((y * 32767).astype(np.int16).tobytes()); o.close()
json.dump(T, open(f'{P}/timeline.json', 'w'), ensure_ascii=False)
print(len(cuts), 'cuts, dur', T['dur']); [print(f"{L['t0']:6.2f} {L['text'][:60]}") for L in T['lines']]
