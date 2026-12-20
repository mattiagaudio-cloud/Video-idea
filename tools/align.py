"""Forced-align a finished voice take to the project's lines.json and write timeline.json (lines + words with t0/t1).
Usage: python tools/align.py <projectDir> <audio>   (ElevenLabs key is injected by the network proxy)"""
import json, os, subprocess, sys
d, audio = sys.argv[1], sys.argv[2]
L = json.load(open(os.path.join(d, 'lines.json')))
text = ' '.join(l['text'] for l in L)
r = subprocess.run(['curl', '-s', '-X', 'POST', 'https://api.elevenlabs.io/v1/forced-alignment', '-H', 'xi-api-key: proxy-injected',
                    '-F', 'file=@' + audio, '--form-string', 'text=' + text], capture_output=True, text=True)
A = [w for w in json.loads(r.stdout)['words'] if w['text'].strip()]
toks = [w for l in L for w in l['text'].split()]
assert len(A) == len(toks), (len(A), len(toks), [a['text'] for a in A][:20])
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', audio], capture_output=True, text=True).stdout)
out, k = [], 0
for l in L:
    ws = []
    for w in l['text'].split(): ws.append({'w': w, 't0': round(A[k]['start'], 2), 't1': round(A[k]['end'], 2)}); k += 1
    out.append({'id': l['id'], 'text': l['text'], 't0': ws[0]['t0'], 't1': ws[-1]['t1'], 'words': ws})
json.dump({'dur': round(dur, 2), 'lines': out}, open(os.path.join(d, 'timeline.json'), 'w'), ensure_ascii=False)
print('lines', [(o['t0'], o['t1']) for o in out], 'dur', round(dur, 2))
