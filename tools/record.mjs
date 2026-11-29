// Records every step of every lesson screen as a 30 fps H.264 clip, one clip per click.
//   node tools/record.mjs <outDir> <port> <worker> <workers> [only=id,id]
// The page is opened in film mode (index.html?film) in a hidden Chrome. Each step's animations are
// paused and moved forward one frame at a time, so the clips are exact however slow the capture is.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const [, , OUT, PORT = '9341', WI = '0', WN = '1', ONLY = ''] = process.argv;
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const FFMPEG = process.env.FFMPEG;
const PAGE = 'file:///' + path.resolve(here, '..', 'index.html').replace(/\\/g, '/') + '?film';
const FPS = 30, STRETCH = 1.45, HOLD = 8;        // STRETCH > 1 plays every animation slower than on the web page
const sleep = ms => new Promise(r => setTimeout(r, ms));
if (!FFMPEG || !OUT) { console.error('set FFMPEG and give an output folder'); process.exit(2); }
fs.mkdirSync(OUT, { recursive: true });

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'g11film-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + PORT, '--user-data-dir=' + profile, '--hide-scrollbars',
  '--no-first-run', '--no-default-browser-check', '--force-color-profile=srgb', '--window-size=1280,720', 'about:blank'], { stdio: 'ignore' });

let target = null;
for (let i = 0; i < 60 && !target; i++) {
  await sleep(250);
  try { target = (await (await fetch('http://127.0.0.1:' + PORT + '/json/list')).json()).find(t => t.type === 'page'); } catch (e) { /* not up yet */ }
}
if (!target) { console.error('Chrome did not start'); chrome.kill(); process.exit(1); }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let seq = 0; const waiting = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); const w = m.id && waiting.get(m.id); if (!w) return; waiting.delete(m.id); m.error ? w.rej(new Error(m.error.message)) : w.res(m.result); };
const send = (method, params = {}) => new Promise((res, rej) => { const id = ++seq; waiting.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
const ev = async expr => {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error('page error in ' + expr + ': ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
  return r.result.value;
};
const shot = async () => Buffer.from((await send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true })).data, 'base64');

await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1.5, mobile: false });
await send('Page.enable');
await send('Page.navigate', { url: PAGE });
for (let i = 0; i < 80; i++) { await sleep(150); if (await ev('document.readyState==="complete"&&!!window.__film').catch(() => false)) break; }
const fonts = await ev(`Promise.all(['400 20px "STIX Two Text"','italic 400 20px "STIX Two Text"','600 20px "STIX Two Text"','400 20px Figtree','600 20px Figtree','700 20px Figtree','700 20px "Bricolage Grotesque"'].map(f=>document.fonts.load(f))).then(r=>r.map(x=>x.length))`);
if (fonts.some(n => !n)) console.error('WARNING: a web font did not load', fonts);
await ev('document.fonts.ready.then(()=>1)');

const encoder = file => {
  const p = spawn(FFMPEG, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
    '-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2:color=white,scale=out_color_matrix=bt709:out_range=tv',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '26', '-preset', 'slow', '-tune', 'animation',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', file], { stdio: ['pipe', 'ignore', 'inherit'] });
  const done = new Promise((res, rej) => p.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg failed for ' + file))));
  return { write: buf => new Promise(res => { if (p.stdin.write(buf)) res(); else p.stdin.once('drain', res); }), end: () => { p.stdin.end(); return done; } };
};

const all = await ev('__film.list()');
const only = ONLY ? new Set(ONLY.split(',')) : null;
const prefix = process.env.IDPREFIX || '';          // record only the screens whose id starts with this
const mine = all.filter(x => (!only || only.has(x.id)) && x.id.startsWith(prefix)).filter((x, i) => only ? true : i % +WN === +WI);
const manifest = [];
const t0 = Date.now(); let frames = 0;
for (const sc of mine) {
  const info = await ev(`__film.open(${sc.s},${sc.k})`);
  const rec = { ...sc, ...info, clips: [] };
  fs.writeFileSync(path.join(OUT, info.id + '_s00.png'), await shot());
  if (process.env.FITONLY) {            // layout check only: no clips, just the final picture
    for (let step = info.n0 + 1; step <= info.steps; step++) { await ev('__film.step()'); await ev('__film.settle()'); }
    fs.writeFileSync(path.join(OUT, info.id + '_final.png'), await shot());
    manifest.push(rec);
    console.log(`${info.id}: font ${info.fit.f}px, layout ${info.fit.mode}  ${JSON.stringify(info.fit.tried)}`);
    continue;
  }
  for (let step = info.n0 + 1; step <= info.steps; step++) {
    const D = await ev('__film.step()');
    const N = Math.max(12, Math.ceil(D * STRETCH / 1000 * FPS));
    const mp4 = path.join(OUT, `${info.id}_${String(step).padStart(2, '0')}.mp4`);
    const enc = encoder(mp4);
    for (let i = 0; i <= N; i++) { await ev(`__film.seek(${(i / N * D).toFixed(3)})`); await enc.write(await shot()); frames++; }
    await ev('__film.settle()');
    const last = await shot();
    for (let i = 0; i < HOLD; i++) await enc.write(last);
    await enc.end();
    spawnSync(FFMPEG, ['-y', '-loglevel', 'error', '-i', mp4, '-frames:v', '1', '-q:v', '3', mp4.slice(0, -4) + '_poster.jpg']);
    rec.clips.push(path.basename(mp4));
    if (step === info.steps) fs.writeFileSync(path.join(OUT, info.id + '_final.png'), last);
  }
  manifest.push(rec);
  console.log(`${info.id}: ${rec.clips.length} clips, font ${info.fit.f}px, layout ${info.fit.mode}${info.fit.over ? '  ** DOES NOT FIT **' : ''}  (${Math.round((Date.now() - t0) / 1000)} s, ${frames} frames)`);
}
fs.writeFileSync(path.join(OUT, `manifest_${process.env.TAG || ''}${WI}.json`), JSON.stringify(manifest, null, 1));
ws.close(); chrome.kill();
await sleep(400);
try { fs.rmSync(profile, { recursive: true, force: true }); } catch (e) { /* Chrome may still hold a file */ }
console.log('worker', WI, 'done:', manifest.length, 'screens,', frames, 'frames,', Math.round((Date.now() - t0) / 1000), 's');
process.exit(0);
