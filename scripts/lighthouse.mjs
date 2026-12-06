import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { findBrowser } from './lib/browser.mjs';
import { serveDirectory } from './lib/static-server.mjs';
import { root } from './paths.mjs';

const dist = path.join(root, 'dist');
const outputDirectory = path.join(root, 'audit-output', 'lighthouse');
const [target] = process.argv.slice(2);

const categories = ['performance', 'accessibility', 'best-practices', 'seo'];
const formFactors = ['mobile', 'desktop'];

const server = target ? null : await serveDirectory(dist);
const base = target ?? `${server.origin}/pt/`;
fs.mkdirSync(outputDirectory, { recursive: true });

const rows = [];
for (const formFactor of formFactors) {
  const reportFile = path.join(outputDirectory, `${formFactor}.json`);
  const flags = [
    'lighthouse',
    base,
    '--output=json',
    `--output-path=${reportFile}`,
    '--quiet',
    `--only-categories=${categories.join(',')}`,
    `--chrome-flags=--headless=new`,
    ...(formFactor === 'desktop' ? ['--preset=desktop'] : []),
  ];
  const status = await new Promise((resolve) => {
    const child = spawn('npx', ['-y', ...flags], {
      shell: true,
      stdio: 'ignore',
      env: { ...process.env, CHROME_PATH: findBrowser() },
    });
    child.on('close', resolve);
  });
  if (status !== 0 || !fs.existsSync(reportFile)) {
    console.log(`lighthouse failed for ${formFactor}`);
    process.exitCode = 1;
    continue;
  }
  const report = JSON.parse(fs.readFileSync(reportFile, 'utf8'));
  const score = (id) => Math.round((report.categories[id]?.score ?? 0) * 100);
  const metric = (id) => report.audits[id]?.displayValue ?? 'n/a';
  rows.push({
    formFactor,
    performance: score('performance'),
    accessibility: score('accessibility'),
    bestPractices: score('best-practices'),
    seo: score('seo'),
    lcp: metric('largest-contentful-paint'),
    cls: metric('cumulative-layout-shift'),
    tbt: metric('total-blocking-time'),
  });
}

await server?.close();

console.log(`\n${base}`);
console.table(rows);
if (
  rows.some((row) =>
    [row.performance, row.accessibility, row.bestPractices, row.seo].some((score) => score < 95),
  )
) {
  console.log('below the 95 target in at least one category');
  process.exitCode = 1;
}
