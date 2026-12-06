import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
].filter(Boolean);

export const findBrowser = () => {
  const found = candidates.find((candidate) => fs.existsSync(candidate));
  if (!found) {
    throw new Error('No Chromium-based browser found. Set CHROME_PATH to its executable.');
  }
  return found;
};

const sleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

const waitForDebugPort = async (profile) => {
  const portFile = path.join(profile, 'DevToolsActivePort');
  for (let attempt = 0; attempt < 80; attempt++) {
    if (fs.existsSync(portFile)) {
      const [port] = fs.readFileSync(portFile, 'utf8').split('\n');
      if (port) return Number(port);
    }
    await sleep(250);
  }
  throw new Error('The browser did not expose a debugging port.');
};

const connect = async (url) => {
  const socket = new WebSocket(url);
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = reject;
  });

  let counter = 0;
  const pending = new Map();
  const listeners = new Map();

  socket.onmessage = (message) => {
    const data = JSON.parse(message.data);
    if (data.id) {
      const entry = pending.get(data.id);
      pending.delete(data.id);
      if (!entry) return;
      if (data.error) entry.reject(new Error(`${data.error.message}`));
      else entry.resolve(data.result);
      return;
    }
    (listeners.get(data.method) ?? []).forEach((listener) => listener(data.params));
  };

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++counter;
      pending.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });

  const on = (method, listener) => {
    listeners.set(method, [...(listeners.get(method) ?? []), listener]);
  };

  const clearListeners = () => listeners.clear();

  const evaluate = async (expression) => {
    const result = await send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (result.exceptionDetails) {
      throw new Error(result.exceptionDetails.exception?.description ?? 'Evaluation failed');
    }
    return result.result.value;
  };

  const navigate = async (target, timeout = 30000) => {
    const loaded = new Promise((resolve) => {
      const timer = setTimeout(resolve, timeout);
      on('Page.loadEventFired', () => {
        clearTimeout(timer);
        resolve();
      });
    });
    await send('Page.navigate', { url: target });
    await loaded;
  };

  const setViewport = (width, height = 900, scale = 1) =>
    send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: scale,
      mobile: width < 700,
    });

  return { send, on, clearListeners, evaluate, navigate, setViewport, socket };
};

export const launchBrowser = async () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'damas-audit-'));
  const process_ = spawn(
    findBrowser(),
    [
      '--headless=new',
      '--hide-scrollbars',
      '--no-first-run',
      '--no-default-browser-check',
      '--autoplay-policy=no-user-gesture-required',
      '--remote-debugging-port=0',
      `--user-data-dir=${profile}`,
      'about:blank',
    ],
    { stdio: 'ignore' },
  );

  const port = await waitForDebugPort(profile);
  const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const target = targets.find((entry) => entry.type === 'page');
  const page = await connect(target.webSocketDebuggerUrl);
  await page.send('Page.enable');
  await page.send('Runtime.enable');
  await page.send('Network.enable');
  await page.send('Log.enable');

  const close = async () => {
    page.socket.close();
    process_.kill();
    await sleep(500);
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
  };

  return { page, close };
};
