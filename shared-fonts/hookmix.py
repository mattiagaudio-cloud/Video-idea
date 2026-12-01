"""Hook + body voice track: two guide-voice hook lines and 'Ecco il trucco', then the user's ElevenLabs body lines.
Usage: python hookmix.py <project dir> <hook id 1> <hook id 2> <body wav>"""
import sys, json, re, subprocess, wave
import numpy as np
P, h1, h2, body = sys.argv[1:5]; SR = 48000; HD = 'mh-shared/audio/hooks'
HOOK = json.loads(sys.argv[5]) if len(sys.argv) > 5 else None   # optional: {"wav": path, "lines": [[a, b], [a, b], [a, b]]} — the user's own hook recording
TXT = {d['id']: d['text'] for d in json.load(open('mh-shared/hooks.json'))}
def kok(i):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{HD}/{i}.wav', '-af', 'asetrate=24000*0.93,aresample=48000,atempo=1.0753', '-f', 'f32le', '-ac', '1', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, dtype=np.float32).astype(float); return x / (np.abs(x).max() + 1e-9) * .6
src = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', body, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, dtype=np.float32).astype(float)
BODY = [[((6.83, 8.86), "Scarichi l'app Buddy e apri il conto.")],
 [((9.30, 10.69), "Quando ti chiede il codice amico,"), ((10.92, 11.83), "metti questo.")],
 [((12.27, 15.00), "Poi fai un acquisto con la carta di almeno dieci euro.")],
 [((15.36, 18.37), "E il primo acquisto può essere proprio GTA 6.")],
 [((19.13, 19.86), "Ti arrivano"), ((20.02, 21.31), "ottanta euro di benvenuto...")],
 [((21.49, 23.81), "e GTA ti è costato zero."), ((24.00, 25.30), "Anzi, ti avanza pure un centesimo.")],
 [((25.69, 27.05), "E per ogni amico che inviti,"), ((27.32, 28.71), "altri cinquanta euro.")],
 [((29.22, 30.91), "Salva il video, così non lo perdi.")],
 [((31.35, 33.27), "Condizioni e info nel link in bio.")]]
out, lines, t = [], [], 0.0
def words_for(txt, a, b):
    ws = txt.split(); wt = [max(1, len(re.findall('[aeiouàèéìòù]', w.lower()))) + (.6 if re.search('[.,:]$', w) else 0) for w in ws]; s = sum(wt); acc = a; d = b - a; r = []
    for w, q in zip(ws, wt): r.append({'w': w, 't0': round(acc, 3), 't1': round(acc + d * q / s, 3)}); acc += d * q / s
    return r
hsrc = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', HOOK['wav'], '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, dtype=np.float32).astype(float) if HOOK else None
for k, (hid, gap) in enumerate([(h1, 0), (h2, .45), ('trucco', .55)]):
    t += gap
    if HOOK: a, b = HOOK['lines'][k]; x = hsrc[int(max(0, a - .03) * SR):int((b + .06) * SR)].copy(); n = int(.01 * SR); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    else: x = kok(hid)
    out.append((t, x)); d = len(x) / SR
    lines.append({'id': f'l{k:02d}', 'text': TXT[hid], 't0': round(t, 3), 't1': round(t + d, 3), 'words': words_for(TXT[hid], t, t + d)}); t += d
for k, parts in enumerate(BODY):
    t += .45 if k else .4; words = []; t0 = None
    for j, ((a, b), txt) in enumerate(parts):
        if j: t += .2
        a0, b0 = a - .04, b + .06; clip = src[int(a0 * SR):int(b0 * SR)].copy(); n = int(.01 * SR); clip[:n] *= np.linspace(0, 1, n); clip[-n:] *= np.linspace(1, 0, n)
        out.append((t, clip)); s0 = t + .04; s1 = s0 + (b - a); t0 = s0 if t0 is None else t0; words += words_for(txt, s0, s1); t += len(clip) / SR
    lines.append({'id': f'l{k + 3:02d}', 'text': ' '.join(p[1] for p in parts), 't0': round(t0, 3), 't1': round(s1, 3), 'words': words})
buf = np.zeros(int((t + .1) * SR))
for st, c in out: s = int(st * SR); buf[s:s + len(c)] += c
with wave.open(f'{P}/audio/voce.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(buf, -1, 1) * 32767).astype(np.int16).tobytes())
json.dump({'dur': round(t + 1.5, 2), 'lines': lines}, open(f'{P}/timeline.json', 'w'), ensure_ascii=False, indent=1)
print(P, 'dur', round(t + 1.5, 2)); [print(' ', l['id'], l['t0'], l['text'][:50]) for l in lines[:4]]
