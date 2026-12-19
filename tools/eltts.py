#!/usr/bin/env python3
"""ElevenLabs v3 voice for a project: one request per line (with timestamps), trims each line, speeds it up and joins
them with short gaps, then writes <proj>/audio/voce.wav and <proj>/timeline.json with exact word times.

usage: python3 tools/eltts.py <proj> [--tempo 1.15] [--gap .14] [--voice ID] [--only 0,3]
lines.json entries may carry "tag": "[confident]" (default) — the v3 audio tag spoken before the line.
The API key is injected by the network proxy (header xi-api-key); nothing is read from the environment.
Generated line audio is cached in <proj>/audio/el/ (keyed by voice+tag+text), so re-runs cost nothing."""
import sys, json, re, os, base64, hashlib, subprocess, urllib.request, wave, argparse
import numpy as np
ap = argparse.ArgumentParser(); ap.add_argument('proj'); ap.add_argument('--tempo', type=float, default=1.15); ap.add_argument('--gap', type=float, default=.14)
ap.add_argument('--voice', default='13Cuh3NuYvWOVQtLbRN8'); ap.add_argument('--model', default='eleven_v3'); ap.add_argument('--only', default='')
a = ap.parse_args(); P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', a.proj); SR = 48000
LINES = json.load(open(f'{P}/lines.json')); os.makedirs(f'{P}/audio/el', exist_ok=True)
only = {int(x) for x in a.only.split(',') if x}
def tts(text, key):
    js = f'{P}/audio/el/{key}.json'
    if os.path.exists(js) and not (only and int(key.split('_')[0]) in only): return json.load(open(js))
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{a.voice}/with-timestamps?output_format=mp3_44100_128',
        data=json.dumps({'text': text, 'model_id': a.model}).encode(), headers={'Content-Type': 'application/json', 'xi-api-key': 'proxy-injected'})
    d = json.load(urllib.request.urlopen(req, timeout=120)); json.dump(d, open(js, 'w')); return d
def decode(b64):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'pipe:0', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], input=base64.b64decode(b64), capture_output=True).stdout, np.float32).astype(float)
def tempo(x):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', 'pipe:0', '-af', f'atempo={a.tempo}', '-f', 'f32le', '-'], input=x.astype(np.float32).tobytes(), capture_output=True).stdout, np.float32).astype(float)
out, t, lines = [], .1, []
for k, l in enumerate(LINES):
    tag = l.get('tag', '[confident]'); full = f"{tag} {l['text']}".strip()
    d = tts(full, f"{k:02d}_" + hashlib.md5(f"{a.voice}|{a.model}|{full}".encode()).hexdigest()[:10])
    al = d['alignment']; chars = ''.join(al['characters']); st, en = al['character_start_times_seconds'], al['character_end_times_seconds']
    off = chars.find(l['text'][:12]); off = off if off >= 0 else len(tag) + 1
    x = decode(d['audio_base64'])
    # words: positions of each whitespace-separated token inside the line text
    words = [(m.group(), off + m.start(), off + m.end() - 1) for m in re.finditer(r'\S+', l['text'])]
    w0, w1 = st[words[0][1]], en[min(words[-1][2], len(en) - 1)]
    # trim: a little before the first word, keep the tail until it decays (max +.35 s)
    a0 = max(0, w0 - .06); i1 = int(w1 * SR); env = np.abs(x)
    j = i1
    while j < min(len(x), i1 + int(.35 * SR)) and env[j:j + 480].max() > .01: j += 480
    seg = x[int(a0 * SR):j + int(.04 * SR)]; n = int(.008 * SR); seg[:n] *= np.linspace(0, 1, n); seg[-n:] *= np.linspace(1, 0, n)
    seg = tempo(seg)
    ws = [{'w': w, 't0': round(t + (st[s] - a0) / a.tempo, 3), 't1': round(t + (en[min(e, len(en) - 1)] - a0) / a.tempo, 3)} for w, s, e in words]
    lines.append({'id': l.get('id', f'l{k:02d}'), 'text': l['text'], 't0': ws[0]['t0'], 't1': ws[-1]['t1'], 'words': ws})
    out.append((t, seg)); t += len(seg) / SR + a.gap
dur = t - a.gap + .6; buf = np.zeros(int(dur * SR) + 1)
for s0, s in out: i = int(s0 * SR); buf[i:i + len(s)] += s
pk = np.abs(buf).max(); buf = buf / pk * .89 if pk > 0 else buf
w = wave.open(f'{P}/audio/voce.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((buf * 32767).astype(np.int16).tobytes()); w.close()
TL = json.load(open(f'{P}/timeline.json')) if os.path.exists(f'{P}/timeline.json') else {}
json.dump({**TL, 'dur': round(dur, 3), 'lines': lines}, open(f'{P}/timeline.json', 'w'), ensure_ascii=False)
print('dur', round(dur, 2)); [print(f"{l['t0']:6.2f} {l['text']}") for l in lines]
