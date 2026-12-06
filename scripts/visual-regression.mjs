import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { widths } from './audit-rules.mjs';
import { launchBrowser } from './lib/browser.mjs';
import { serveDirectory } from './lib/static-server.mjs';
import { root } from './paths.mjs';

const dist = path.join(root, 'dist');
const outputRoot = path.join(root, 'audit-output');
const baselineDirectory = path.join(outputRoot, 'baseline');
const currentDirectory = path.join(outputRoot, 'current');
const update = process.argv.includes('--update');
const tolerance = 0.025;
const maxHeight = 16000;

const pages = [
  { name: 'home', route: '' },
  { name: 'rules', route: 'rules/' },
];
const locales = ['pt', 'en'];
const themes = ['light', 'dark'];

const stabilize = `(async () => {
  const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));
  const style = document.createElement('style');
  style.textContent = '*, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; caret-color: transparent !important; } video { display: none !important; } [data-loop-toggle] { visibility: hidden !important; }';
  document.head.appendChild(style);
  document.querySelectorAll('img[loading="lazy"]').forEach((image) => { image.loading = 'eager'; });
  for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
    window.scrollTo(0, y);
    await wait(50);
  }
  window.scrollTo(0, 0);
  document.querySelectorAll('body *').forEach((element) => {
    if (getComputedStyle(element).position === 'sticky') element.style.position = 'static';
  });
  await Promise.all([...document.images].map((image) => image.decode().catch(() => undefined)));
  await document.fonts.ready;
  await wait(500);
  return document.documentElement.scrollHeight;
})()`;

const changedRatio = async (baselineFile, currentFile) => {
  const [baseline, current] = await Promise.all(
    [baselineFile, currentFile].map((file) =>
      sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true }),
    ),
  );
  if (baseline.info.width !== current.info.width || baseline.info.height !== current.info.height) {
    return {
      resized: `${baseline.info.width}x${baseline.info.height} -> ${current.info.width}x${current.info.height}`,
    };
  }
  let changed = 0;
  for (let index = 0; index < baseline.data.length; index += 4) {
    const difference = Math.max(
      Math.abs(baseline.data[index] - current.data[index]),
      Math.abs(baseline.data[index + 1] - current.data[index + 1]),
      Math.abs(baseline.data[index + 2] - current.data[index + 2]),
    );
    if (difference > 8) changed++;
  }
  return { ratio: changed / (baseline.data.length / 4) };
};

if (!fs.existsSync(dist)) {
  console.log('dist/ does not exist; run npm run build first');
  process.exit(1);
}

fs.rmSync(currentDirectory, { recursive: true, force: true });
fs.mkdirSync(currentDirectory, { recursive: true });
if (update) fs.mkdirSync(baselineDirectory, { recursive: true });

const server = await serveDirectory(dist);
const browser = await launchBrowser();
const regressions = [];
const missing = [];
let captured = 0;

try {
  for (const { name, route } of pages) {
    for (const locale of locales) {
      for (const theme of themes) {
        for (const width of widths) {
          await browser.page.setViewport(width, 900);
          await browser.page.navigate(`${server.origin}/${locale}/${route}`);
          await browser.page.evaluate(`document.documentElement.dataset.theme = '${theme}'`);
          const height = Math.min(await browser.page.evaluate(stabilize), maxHeight);
          const shot = await browser.page.send('Page.captureScreenshot', {
            format: 'png',
            captureBeyondViewport: true,
            clip: { x: 0, y: 0, width, height, scale: 1 },
          });
          const fileName = `${name}-${locale}-${theme}-${width}.png`;
          const currentFile = path.join(currentDirectory, fileName);
          fs.writeFileSync(currentFile, Buffer.from(shot.data, 'base64'));
          captured++;

          const baselineFile = path.join(baselineDirectory, fileName);
          if (update) {
            fs.copyFileSync(currentFile, baselineFile);
          } else if (!fs.existsSync(baselineFile)) {
            missing.push(fileName);
          } else {
            const result = await changedRatio(baselineFile, currentFile);
            if (result.resized) regressions.push(`${fileName}: size ${result.resized}`);
            else if (result.ratio > tolerance) {
              regressions.push(
                `${fileName}: ${(result.ratio * 100).toFixed(2)}% of pixels changed`,
              );
            }
          }
        }
      }
    }
  }
} finally {
  await browser.close();
  await server.close();
}

console.log(`${captured} screenshots saved in ${path.relative(root, currentDirectory)}`);
if (update) {
  console.log(`baseline updated in ${path.relative(root, baselineDirectory)}`);
} else {
  if (missing.length > 0) {
    console.log(`no baseline for ${missing.length} screenshots; run with --update to create it`);
  }
  regressions.forEach((regression) => console.log(`CHANGED ${regression}`));
  if (regressions.length === 0 && missing.length === 0) {
    console.log(`all screenshots within ${tolerance * 100}% of the baseline`);
  }
  if (regressions.length > 0) process.exitCode = 1;
}
