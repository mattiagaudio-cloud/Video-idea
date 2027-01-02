// Render a project folder (index.html exposing window.DUR, render(t), EV, READY) to out/video.mp4 and events.json.
// Usage: node tools/render.mjs <projectDir> [--fps 30] [--workers 4] [--only events|video] [--still t1,t2 --stillOut dir]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process';
import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node-tools/node_modules/playwright'); }
const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2); const dir = path.resolve(args[0]);
const opt = k => { const i = args.indexOf('--' + k); return i > 0 ? args[i + 1] : undefined; };
const FPS = +(opt('fps') || 30), [W, H] = (opt('size') || '1080x1920').split('x').map(Number), WORKERS = +(opt('workers') || 4), ONLY = opt('only');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.wav': 'audio/wav', '.bin': 'application/octet-stream' };
const roots = [['/core/', path.join(HERE, 'core')], ['/node_modules/', path.join(HERE, 'node_modules')], ['/', dir]];
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]); const [pre, root] = roots.find(([p]) => u.startsWith(p));
  const f = path.join(root, u.slice(pre.length) || 'index.html');
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const URL_ = `http://127.0.0.1:${srv.address().port}/index.html${opt('pagina') ? '#' + opt('pagina') : ''}`;
const launch = () => pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const browser = await launch();
async function open(br = browser) {
  const p = await br.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  p.on('requestfailed', r => console.error('reqfail', r.url())); p.on('response', r => { if (r.status() >= 400) console.error('http', r.status(), r.url()); }); p.on('pageerror', e => console.error('pageerror:', e.message)); p.on('console', m => { if (m.type() !== 'log') console.error('console:', m.type(), m.text()); });
  if (args.includes('--cover')) await p.addInitScript(() => { window.COVER = 1; });
  await p.goto(URL_); let bad; const fail = new Promise((_, no) => { bad = e => no(new Error('page failed before READY: ' + e.message)); }); p.on('pageerror', bad); await Promise.race([p.waitForFunction(() => window.READY === true, null, { timeout: 300000 }), fail]); p.off('pageerror', bad); fail.catch(() => {}); return p;
}
const p0 = await open(); const DUR = await p0.evaluate(() => window.DUR);
if (ONLY !== 'video') {
  const ev = await p0.evaluate(() => (window.EV || []).map(e => ({ ...e }))).catch(() => []);
  fs.writeFileSync(path.join(dir, 'events.json'), JSON.stringify({ dur: DUR, ev: ev.sort((a, b) => a.t - b.t) }));
  console.log('events', ev.length, 'dur', DUR);
}
if (opt('still')) {
  const out = opt('stillOut') || path.join(dir, 'out'); fs.mkdirSync(out, { recursive: true });
  for (const t of opt('still').split(',').map(Number)) { await p0.evaluate(t => window.render(t), t); await p0.screenshot({ path: path.join(out, `still_${t}.jpg`), quality: 85 }); }
  console.log('stills in', out);
} else if (opt('seg')) {
  const [k, n] = opt('seg').split('/').map(Number), N = Math.ceil(DUR * FPS), a = Math.round(k * N / n), b = Math.round((k + 1) * N / n), outDir = path.join(dir, 'out'); fs.mkdirSync(outDir, { recursive: true });
  const tmp = path.join(outDir, `tmp_${k}.mp4`), t0 = Date.now();
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(FPS), tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = a; i < b; i++) { await p0.evaluate(t => window.render(t), i / FPS); const buf = await p0.screenshot({ type: 'jpeg', quality: 93 }); if (!ff.stdin.write(buf)) await new Promise(ok => ff.stdin.once('drain', ok)); }
  ff.stdin.end(); const code = await new Promise(ok => ff.on('close', ok)); if (code) process.exit(1);
  fs.renameSync(tmp, path.join(outDir, `seg_${String(k).padStart(2, '0')}.mp4`)); console.log(`seg ${k}/${n} ${b - a} frames ${((Date.now() - t0) / 1000).toFixed(0)} s`);
} else if (ONLY !== 'events') {
  const N = Math.ceil(DUR * FPS), outDir = path.join(dir, 'out'); fs.mkdirSync(outDir, { recursive: true });
  const per = Math.ceil(N / WORKERS); let done = 0; const t0 = Date.now();
  const part = async k => {
    const a = k * per, b = Math.min(N, a + per); if (a >= b) return null; const p = k === 0 ? p0 : await open();
    const file = path.join(outDir, `part${k}.mp4`);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(FPS), file], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = a; i < b; i++) {
      await p.evaluate(t => window.render(t), i / FPS);
      const buf = await p.screenshot({ type: 'jpeg', quality: 93 });
      if (!ff.stdin.write(buf)) await new Promise(ok => ff.stdin.once('drain', ok));
      if (++done % 150 === 0) console.log(`${done}/${N} frames, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
    ff.stdin.end(); await new Promise(ok => ff.on('close', ok)); return file;
  };
  const files = (await Promise.all([...Array(WORKERS).keys()].map(part))).filter(Boolean);
  const list = path.join(outDir, 'parts.txt'); fs.writeFileSync(list, files.map(f => `file '${f}'`).join('\n'));
  await new Promise(ok => spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', path.join(outDir, 'video.mp4')], { stdio: 'inherit' }).on('close', ok));
  files.forEach(f => fs.unlinkSync(f)); fs.unlinkSync(list); console.log('video', path.join(outDir, 'video.mp4'), N, 'frames');
}
await browser.close(); srv.close();
