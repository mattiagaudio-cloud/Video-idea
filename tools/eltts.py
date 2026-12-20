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
ap.add_argument('--voice', default='13Cuh3NuYvWOVQtLbRN8'); ap.add_argument('--model', default='eleven_v3'); ap.add_argument('--only', default=''); ap.add_argument('--squeeze', type=float, default=.12)
ap.add_argument('--stability', type=float, default=None); ap.add_argument('--similarity', type=float, default=None); ap.add_argument('--style', type=float, default=None); ap.add_argument('--boost', action='store_true'); ap.add_argument('--speed', type=float, default=None)
ap.add_argument('--raw', action='store_true'); ap.add_argument('--whole', action='store_true')  # one request for the whole script, like the ElevenLabs app (continuous, natural prosody)  # v3: 0.0 creative (most expressive), 0.5 natural, 1.0 robust
a = ap.parse_args(); P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', a.proj); SR = 48000
LINES = json.load(open(f'{P}/lines.json')); os.makedirs(f'{P}/audio/el', exist_ok=True)
only = {int(x) for x in a.only.split(',') if x}
def tts(text, key):
    js = f'{P}/audio/el/{key}.json'
    if os.path.exists(js) and not (only and int(key.split('_')[0]) in only): return json.load(open(js))
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{a.voice}/with-timestamps?output_format=mp3_44100_128',
        data=json.dumps({'text': text, 'model_id': a.model, **({'voice_settings': VS} if VS else {})}).encode(), headers={'Content-Type': 'application/json', 'xi-api-key': 'proxy-injected'})
    d = json.load(urllib.request.urlopen(req, timeout=120)); json.dump(d, open(js, 'w')); return d
def decode(b64):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'pipe:0', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], input=base64.b64decode(b64), capture_output=True).stdout, np.float32).astype(float)
def tempo(x):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', 'pipe:0', '-af', f'atempo={a.tempo}', '-f', 'f32le', '-'], input=x.astype(np.float32).tobytes(), capture_output=True).stdout, np.float32).astype(float)
VS = {k: v for k, v in {'stability': a.stability, 'similarity_boost': a.similarity, 'style': a.style, 'use_speaker_boost': True if a.boost else None, 'speed': a.speed}.items() if v is not None}
out, t, lines = [], .1, []
SKEY = lambda full: hashlib.md5((f"{a.voice}|{a.model}|{full}" + (f"|s{a.stability}" if a.stability is not None and len(VS) == 1 else (f"|{json.dumps(VS, sort_keys=True)}" if VS else ""))).encode()).hexdigest()[:10]
if a.whole:
    FULL = (' ' if a.raw else '\n').join(f"{l.get('tag', '[confident]')} {l['text']}".strip() for l in LINES)
    BIG = tts(FULL, '99_whole_' + SKEY(FULL)); XB = decode(BIG['audio_base64']); BCH = ''.join(BIG['alignment']['characters']); cur = 0
    if a.raw:  # keep the take exactly as generated: no cuts, no tempo, no pause changes; only lead-in trimmed
        al = BIG['alignment']; st, en = al['character_start_times_seconds'], al['character_end_times_seconds']; lines = []
        for k, l in enumerate(LINES):
            off = BCH.find(l['text'], cur); assert off >= 0, l['text']; cur = off + len(l['text'])
            ws = [{'w': m.group(), 't0': st[off + m.start()], 't1': en[min(off + m.end() - 1, len(en) - 1)]} for m in re.finditer(r'\S+', l['text'])]
            lines.append({'id': l.get('id', f'l{k:02d}'), 'text': l['text'], 'words': ws})
        lead = max(0, lines[0]['words'][0]['t0'] - .1); i0 = int(lead * SR); buf = XB[i0:]
        for L_ in lines:
            for w in L_['words']: w['t0'] = round(w['t0'] - lead, 3); w['t1'] = round(w['t1'] - lead, 3)
            L_['t0'], L_['t1'] = L_['words'][0]['t0'], L_['words'][-1]['t1']
        dur = len(buf) / SR + .4; buf = np.pad(buf, (0, int(.4 * SR))); pk = np.abs(buf).max(); buf = buf / pk * .89
        w = wave.open(f'{P}/audio/voce.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((buf * 32767).astype(np.int16).tobytes()); w.close()
        TL = json.load(open(f'{P}/timeline.json')) if os.path.exists(f'{P}/timeline.json') else {}
        json.dump({**TL, 'dur': round(dur, 3), 'lines': lines}, open(f'{P}/timeline.json', 'w'), ensure_ascii=False)
        print('raw dur', round(dur, 2)); [print(f"{L_['t0']:6.2f} {L_['text']}") for L_ in lines]; sys.exit()
for k, l in enumerate(LINES):
    tag = l.get('tag', '[confident]'); full = f"{tag} {l['text']}".strip()
    if a.whole:
        d = BIG; off = BCH.find(l['text'], cur); assert off >= 0, l['text']; cur = off + len(l['text']); x = XB.copy()
        al = d['alignment']; st, en = al['character_start_times_seconds'], al['character_end_times_seconds']
        nxt = BCH.find(LINES[k + 1]['text'], cur) if k + 1 < len(LINES) else -1
        lim = (st[nxt] - .04) if nxt >= 0 else len(x) / SR
    else:
        d = tts(full, f"{k:02d}_" + SKEY(full))
        al = d['alignment']; chars = ''.join(al['characters']); st, en = al['character_start_times_seconds'], al['character_end_times_seconds']
        off = chars.find(l['text'][:12]); off = off if off >= 0 else len(tag) + 1
        x = decode(d['audio_base64']); lim = len(x) / SR
    # inline [tags] inside the text are spoken as direction, not words: skip them for timing/captions
    # words: positions of each whitespace-separated token inside the line text
    words = [(m.group(), off + m.start(), off + m.end() - 1) for m in re.finditer(r'\[[^\]]*\]|\S+', l['text']) if not m.group().startswith('[')]
    w0, w1 = st[words[0][1]], en[min(words[-1][2], len(en) - 1)]
    # trim: a little before the first word, keep the tail until it decays (max +.35 s)
    a0 = max(0, w0 - .06); i1 = int(w1 * SR); env = np.abs(x)
    j = i1
    while j < min(len(x), i1 + int(.35 * SR), int(lim * SR)) and env[j:j + 480].max() > .01: j += 480
    seg = x[int(a0 * SR):min(j + int(.04 * SR), int(lim * SR))]; n = int(.008 * SR); seg[:n] *= np.linspace(0, 1, n); seg[-n:] *= np.linspace(1, 0, n)
    seg = tempo(seg)
    ws = [{'w': w, 't0': (st[s] - a0) / a.tempo, 't1': (en[min(e, len(en) - 1)] - a0) / a.tempo} for w, s, e in words]
    # squeeze silent pauses inside the line down to --squeeze seconds (fast dialogue), remapping word times
    if a.squeeze > 0:
        hop = 240; E = np.array([np.sqrt(np.mean(seg[i:i + hop] ** 2) + 1e-12) for i in range(0, len(seg) - hop, hop)]); db = 20 * np.log10(E / E.max())
        sil = db < -38; cuts = []; i = int(ws[0]['t1'] * SR / hop)
        while i < len(sil):
            if sil[i]:
                j = i
                while j < len(sil) and sil[j]: j += 1
                if j < len(sil) and (j - i) * hop / SR > a.squeeze + .04: keep = int(a.squeeze * SR / hop); cuts.append(((i + keep // 2) * hop, (j - (keep - keep // 2)) * hop))
                i = j
            else: i += 1
        if cuts:
            parts, prev = [], 0
            for c0, c1 in cuts: parts.append(seg[prev:c0]); prev = c1
            parts.append(seg[prev:]); f = int(.005 * SR)
            for q in parts[1:]: q[:f] *= np.linspace(0, 1, f)
            for q in parts[:-1]: q[-f:] *= np.linspace(1, 0, f)
            seg = np.concatenate(parts)
            def mp(x):
                r = 0
                for c0, c1 in cuts:
                    if x * SR >= c1: r += (c1 - c0) / SR
                    elif x * SR > c0: r += x - c0 / SR
                return x - r
            for w in ws: w['t0'], w['t1'] = mp(w['t0']), mp(w['t1'])
    ws = [{'w': w['w'], 't0': round(t + w['t0'], 3), 't1': round(t + w['t1'], 3)} for w in ws]
    lines.append({'id': l.get('id', f'l{k:02d}'), 'text': re.sub(r'\s*\[[^\]]*\]\s*', ' ', l['text']).strip(), 't0': ws[0]['t0'], 't1': ws[-1]['t1'], 'words': ws})
    out.append((t, seg)); t += len(seg) / SR + a.gap
dur = t - a.gap + .6; buf = np.zeros(int(dur * SR) + 1)
for s0, s in out: i = int(s0 * SR); buf[i:i + len(s)] += s
pk = np.abs(buf).max(); buf = buf / pk * .89 if pk > 0 else buf
w = wave.open(f'{P}/audio/voce.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((buf * 32767).astype(np.int16).tobytes()); w.close()
TL = json.load(open(f'{P}/timeline.json')) if os.path.exists(f'{P}/timeline.json') else {}
json.dump({**TL, 'dur': round(dur, 3), 'lines': lines}, open(f'{P}/timeline.json', 'w'), ensure_ascii=False)
print('dur', round(dur, 2)); [print(f"{l['t0']:6.2f} {l['text']}") for l in lines]
