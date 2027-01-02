"""Trim the recorded lines, lift the child's voice a touch, export word timings → audio/<name>.wav + voci.json"""
import json, subprocess, numpy as np, wave
T = '/tmp/claude-0/s/559428965262/scratchpad/tk/'; SR = 48000; J = {}
for n, src, k in (('uffa', 'ck_uffa', 1.07), ('hihi', 'ck_hihi', 1.07), ('io', 'ck_io2', 1.07), ('fatto', 'ck_fatto', 1.07), ('m1', 'ck_m1', 1), ('m2', 'ck_m2', 1.04)):
    f = f'asetrate={int(44100 * k)},aresample=48000' if k == 1.07 else f'atempo={k},aresample=48000'
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', T + src + '.mp3', '-af', f, '-ac', '1', '-f', 's16le', '-'], capture_output=True).stdout, 'i2') / 32768
    e = np.sqrt(np.convolve(x ** 2, np.ones(960) / 960, 'same')); on = np.where(e > e.max() * .03)[0]; a, b = max(0, on[0] - 1400), min(len(x), on[-1] + 4000); x = x[a:b] * np.minimum(1, np.minimum(np.arange(b - a), np.arange(b - a)[::-1]) / 400); x *= .11 / np.sqrt(np.mean(x[e[a:b] > e.max() * .1] ** 2)); x = np.tanh(x * 1.1) / 1.1
    w = wave.open(f'audio/{n}.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32000).astype('i2').tobytes()); w.close()
    al = json.load(open(T + src + '.json')); W = []; cur = ''; t0 = 0; br = 0
    for c, s, q in zip(al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']):
        if c == '[': br = 1
        if not br and c.strip():
            if not cur: t0 = s
            cur += c; t1 = q
        elif cur: W.append([cur, t0, t1]); cur = ''
        if c == ']': br = 0
    if cur: W.append([cur, t0, t1])
    J[n] = {'d': round(len(x) / SR, 3), 'w': [{'w': c, 't0': round(s / k - a / SR, 3), 't1': round(q / k - a / SR, 3)} for c, s, q in W]}; print(n, J[n]['d'], ' '.join(w['w'] for w in J[n]['w']))
json.dump(J, open('voci.json', 'w'))
