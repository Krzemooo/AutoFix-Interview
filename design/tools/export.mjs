#!/usr/bin/env node
// Render every mockup*.html in a screen folder to PNG at 390x844 @2x (780x1688 px).
// Zero dependencies: Node >= 22 (global WebSocket) + any local Chrome/Chromium, driven over CDP.
// Usage: node design/tools/export.mjs design/<screen> [--dark] [--out <dir>]
//   mockup.html -> 01-default.png, mockup-<state>.html -> 02-<state>.png ... (alphabetical after default)
//   --dark  emulates prefers-color-scheme: dark and suffixes files with -dark
//   --out   write somewhere else (e.g. a tmp dir for in-session previews); default: the screen folder
// Chrome lookup: $CHROME_PATH, system Google Chrome, puppeteer caches (~/.omp/puppeteer, ~/.cache/puppeteer).
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

const VIEWPORT = { width: 390, height: 844, deviceScaleFactor: 2, mobile: true };

const args = process.argv.slice(2);
const dark = args.includes('--dark');
const outIdx = args.indexOf('--out');
const outArg = outIdx >= 0 ? args[outIdx + 1] : undefined;
const [screenArg] = args.filter((a, i) => !a.startsWith('--') && (outIdx < 0 || i !== outIdx + 1));
if (!screenArg) fail('Usage: node design/tools/export.mjs design/<screen> [--dark] [--out <dir>]');

const screenDir = resolve(screenArg);
if (!existsSync(screenDir)) fail(`No such folder: ${screenDir}`);
const outDir = resolve(outArg ?? screenDir);
const mockups = readdirSync(screenDir)
  .filter((f) => /^mockup(-[a-z0-9-]+)?\.html$/.test(f))
  .sort((a, b) => (a === 'mockup.html' ? -1 : b === 'mockup.html' ? 1 : a.localeCompare(b)));
if (mockups.length === 0) fail(`No mockup*.html in ${screenDir}`);

const chrome = findChrome();
if (!chrome) fail('No Chrome found. Set CHROME_PATH to a Chrome/Chromium binary.');

mkdirSync(outDir, { recursive: true });
const suffix = dark ? '-dark' : '';
for (const f of readdirSync(outDir)) {
  if (new RegExp(`^\\d{2}-[a-z0-9-]+${suffix}\\.png$`).test(f) && (dark || !f.endsWith('-dark.png'))) {
    rmSync(join(outDir, f)); // drop stale exports so renamed/removed states do not linger
  }
}

const profile = mkdtempSync(join(tmpdir(), 'design-export-'));
const proc = spawn(chrome, ['--headless', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
try {
  const cdp = await connect(await devtoolsUrl(profile));
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  const page = (method, params) => cdp.send(method, params, sessionId);
  await page('Page.enable');
  await page('Emulation.setDeviceMetricsOverride', VIEWPORT);
  await page('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-color-scheme', value: dark ? 'dark' : 'light' }] });
  for (const [i, file] of mockups.entries()) {
    const state = file === 'mockup.html' ? 'default' : file.slice('mockup-'.length, -'.html'.length);
    const loaded = cdp.once('Page.loadEventFired');
    await page('Page.navigate', { url: pathToFileURL(join(screenDir, file)).href });
    await loaded;
    await page('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => true)', awaitPromise: true });
    const { data } = await page('Page.captureScreenshot', { format: 'png' });
    const out = join(outDir, `${String(i + 1).padStart(2, '0')}-${state}${suffix}.png`);
    writeFileSync(out, Buffer.from(data, 'base64'));
    console.log(`${file} -> ${out}`);
  }
} finally {
  const exited = new Promise((ok) => proc.once('exit', ok));
  if (proc.exitCode === null) proc.kill();
  await Promise.race([exited, sleep(5000, undefined, { ref: false })]);
  rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
}

function findChrome() {
  const caches = [join(homedir(), '.omp/puppeteer/chrome'), join(homedir(), '.cache/puppeteer/chrome')];
  const cached = caches.filter(existsSync).flatMap((dir) => readdirSync(dir).flatMap((v) => [
    join(dir, v, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'),
    join(dir, v, 'chrome-mac-x64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'),
    join(dir, v, 'chrome-linux64/chrome')]));
  return [process.env.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ...cached,
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find((p) => p && existsSync(p));
}

async function devtoolsUrl(dir) {
  const file = join(dir, 'DevToolsActivePort');
  for (let t = 0; t < 100; t++) {
    if (existsSync(file)) {
      const [port, path] = readFileSync(file, 'utf8').trim().split('\n');
      if (path) return `ws://127.0.0.1:${port}${path}`;
    }
    await sleep(100);
  }
  throw new Error('Chrome did not expose a DevTools port within 10 s.');
}

async function connect(url) {
  const ws = new WebSocket(url);
  await new Promise((ok, ko) => { ws.onopen = ok; ws.onerror = ko; });
  let seq = 0;
  const pending = new Map();
  const waiters = new Map();
  ws.onmessage = ({ data }) => {
    const msg = JSON.parse(data);
    const p = pending.get(msg.id);
    if (p) { pending.delete(msg.id); msg.error ? p.ko(new Error(msg.error.message)) : p.ok(msg.result); }
    else if (waiters.has(msg.method)) { waiters.get(msg.method)(msg.params); waiters.delete(msg.method); }
  };
  return {
    send: (method, params = {}, sessionId) => new Promise((ok, ko) => {
      pending.set(++seq, { ok, ko });
      ws.send(JSON.stringify({ id: seq, method, params, sessionId }));
    }),
    once: (method) => new Promise((ok) => waiters.set(method, ok)),
  };
}

function fail(message) {
  console.error(`export: ${message}`);
  process.exit(1);
}
