# pause.py <proj> "line:word=seconds" ...  adds silence after a word (word = index, -1 last), cutting at the middle of the existing gap
import json, subprocess, sys
p = sys.argv[1]; T = json.load(open(p + '/timeline.json')); L = T['lines']; W = [w for l in L for w in l['words']]; C = []
for a in sys.argv[2:]:
    k, g = a.split('='); i, j = map(int, k.split(':')); w = L[i]['words'][j]; n = W[next(q for q, x in enumerate(W) if x is w) + 1]; C.append(((w['t1'] + n['t0']) / 2 if n['t0'] > w['t1'] else n['t0'] - .01, float(g)))
C.sort(); s = p + '/audio/voce.wav'; E = [0] + [c for c, _ in C]; f = ''; o = ''
for k, a in enumerate(E):
    b = f":{E[k + 1]}" if k + 1 < len(E) else ''; d = (E[k + 1] - a) if b else None
    f += f"[0]atrim={a}{b},asetpts=PTS-STARTPTS" + (f",afade=t=in:d=0.008" if k else '') + (f",afade=t=out:st={d - .012}:d=0.012" if b else '') + f"[a{k}];"; o += f'[a{k}]'
    if b: f += f"aevalsrc=0:d={C[k][1]}:s=48000[s{k}];"; o += f'[s{k}]'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', s, '-filter_complex', f + o + f"concat=n={2 * len(E) - 1}:v=0:a=1[o]", '-map', '[o]', '-ar', '48000', '-ac', '1', p + '/audio/v2.wav'], check=True); subprocess.run(['mv', p + '/audio/v2.wav', s])
for w in W:
    d = sum(g for c, g in C if c <= w['t0'] + .02); w['t0'] = round(w['t0'] + d, 3); w['t1'] = round(w['t1'] + d, 3)
for l in L: l['t0'], l['t1'] = l['words'][0]['t0'], l['words'][-1]['t1']
T['dur'] = round(T['dur'] + sum(g for _, g in C), 3); json.dump(T, open(p + '/timeline.json', 'w'), ensure_ascii=False); print('dur', T['dur'])
