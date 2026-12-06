import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {
  budgets,
  forbiddenPhrases,
  htmlLang,
  legacyHexes,
  locales,
  pageKeys,
  textExtensions,
  widths,
} from './audit-rules.mjs';
import { launchBrowser } from './lib/browser.mjs';
import { serveDirectory } from './lib/static-server.mjs';
import { root } from './paths.mjs';

const dist = path.join(root, 'dist');
const siteUrl = process.env.SITE_URL || 'http://localhost:4321';
const siteBase = process.env.SITE_BASE || '/';
const basePrefix = siteBase.replace(/\/$/, '');
const stripBase = (urlPath) =>
  basePrefix && urlPath.startsWith(`${basePrefix}/`) ? urlPath.slice(basePrefix.length) : urlPath;
const options = new Set(process.argv.slice(2));
const failures = [];
const warnings = [];

const pass = (group, detail) => console.log(`ok   ${group.padEnd(16)} ${detail}`);
const fail = (group, detail) => {
  failures.push(`${group}: ${detail}`);
  console.log(`FAIL ${group.padEnd(16)} ${detail}`);
};
const warn = (group, detail) => {
  warnings.push(`${group}: ${detail}`);
  console.log(`warn ${group.padEnd(16)} ${detail}`);
};
const verdict = (group, problems, successDetail) => {
  if (problems.length === 0) {
    pass(group, successDetail);
    return;
  }
  problems.slice(0, 12).forEach((problem) => fail(group, problem));
  if (problems.length > 12) fail(group, `... and ${problems.length - 12} more`);
};

const walk = (directory, skip = new Set()) =>
  fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (skip.has(entry.name)) return [];
    const full = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(full, skip) : [full];
  });

const build = () => {
  console.log('building...');
  const result = spawnSync('npm', ['run', 'build'], {
    cwd: root,
    shell: true,
    encoding: 'utf8',
    env: { ...process.env, SITE_URL: siteUrl, SITE_BASE: siteBase },
  });
  const output = `${result.stdout}${result.stderr}`;
  if (result.status !== 0) {
    fail('build', 'npm run build failed');
    console.log(output);
    return;
  }
  const noisy = output.split('\n').filter((line) => /\b(warn|warning|error)\b/i.test(line));
  if (noisy.length > 0) fail('build', `warnings in build output: ${noisy[0].trim()}`);
  else pass('build', 'no errors or warnings');
};

const decode = (text) =>
  text
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/[‘’]/g, "'");

const visibleText = (html) =>
  decode(
    html
      .replace(/<style[\s\S]*?<\/style>/g, ' ')
      .replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .toLowerCase();

const loadPages = () =>
  walk(dist)
    .filter((file) => file.endsWith('.html') && !/google[0-9a-f]+\.html$/.test(file))
    .map((file) => {
      const relative = path.relative(dist, file).replaceAll('\\', '/');
      const urlPath =
        relative === '404.html' ? '/404.html' : `/${relative.replace(/index\.html$/, '')}`;
      const html = fs.readFileSync(file, 'utf8');
      return {
        file,
        urlPath,
        html,
        noindex: /<meta name="robots" content="noindex"/.test(html),
        hreflang: [
          ...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g),
        ].map((match) => ({ code: match[1], path: stripBase(new URL(match[2]).pathname) })),
      };
    });

const fileForPath = (urlPath) => {
  const clean = decodeURIComponent(stripBase(urlPath).split('#')[0].split('?')[0]);
  const direct = path.join(dist, clean);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;
  const index = path.join(direct, 'index.html');
  return fs.existsSync(index) ? index : null;
};

const allowedHosts = () => {
  const config = fs.readFileSync(path.join(root, 'src', 'config', 'site.ts'), 'utf8');
  const hosts = [...config.matchAll(/https?:\/\/([^/'"\s]+)/g)].map((match) => match[1]);
  return new Set([...hosts, new URL(siteUrl).host, 'localhost:4321', 'localhost', '127.0.0.1']);
};

const auditStructure = (pages) => {
  const indexable = pages.filter((page) => !page.noindex && page.urlPath !== '/404.html');
  const byPath = new Map(pages.map((page) => [page.urlPath, page]));

  verdict(
    'pages',
    pageKeys.flatMap((key) =>
      locales
        .filter((locale) => !byPath.has(`/${locale}/${key}`))
        .map((locale) => `missing /${locale}/${key}`),
    ),
    `${locales.length * pageKeys.length} pages present (${pageKeys.length} per language)`,
  );

  verdict(
    'h1',
    pages.flatMap((page) => {
      const count = (page.html.match(/<h1[\s>]/g) ?? []).length;
      return count === 1 || (page.urlPath === '/404.html' && count === 1)
        ? []
        : [`${page.urlPath} has ${count} h1`];
    }),
    'exactly one h1 per page',
  );

  verdict(
    'images',
    pages.flatMap((page) =>
      (page.html.match(/<img\b[^>]*>/g) ?? [])
        .filter((tag) => !/\salt[\s=>]/.test(tag))
        .map((tag) => `${page.urlPath} img without alt: ${tag.slice(0, 80)}`),
    ),
    'every img has an alt attribute',
  );

  verdict(
    'html lang',
    indexable.flatMap((page) => {
      const locale = page.urlPath.split('/')[1];
      const expected = htmlLang[locale];
      if (!expected) return [];
      return page.html.includes(`<html lang="${expected}"`)
        ? []
        : [`${page.urlPath} lang is not ${expected}`];
    }),
    'lang attribute matches the route',
  );

  const reciprocity = indexable
    .filter((page) => page.hreflang.length > 0)
    .flatMap((page) => {
      const problems = [];
      const codes = page.hreflang
        .map((entry) => entry.code)
        .sort()
        .join(',');
      if (codes !== 'en,es,fr,it,pt-BR,x-default')
        problems.push(`${page.urlPath} hreflang set is ${codes}`);
      for (const alternate of page.hreflang) {
        const target = byPath.get(alternate.path);
        if (!target) {
          problems.push(
            `${page.urlPath} hreflang ${alternate.code} points to missing ${alternate.path}`,
          );
          continue;
        }
        if (alternate.code === 'x-default') continue;
        if (!target.hreflang.some((entry) => entry.path === page.urlPath)) {
          problems.push(`${alternate.path} does not link back to ${page.urlPath}`);
        }
      }
      return problems;
    });
  verdict('hreflang', reciprocity, 'reciprocal in all 5 languages, x-default resolves');

  const hosts = allowedHosts();
  const brokenLinks = [];
  const externalHosts = new Set();
  for (const page of pages) {
    const anchors = [...page.html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)].map((match) =>
      decode(match[1]),
    );
    const references = [
      ...page.html.matchAll(
        /<(?:link|script|img|source|video|audio)\b[^>]*?\s(?:href|src)="([^"]+)"/g,
      ),
    ].map((match) => decode(match[1]));
    const srcsets = [...page.html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((match) =>
      match[1].split(',').map((entry) => decode(entry.trim().split(/\s+/)[0])),
    );
    for (const reference of [...anchors, ...references, ...srcsets]) {
      if (/^(mailto:|tel:|data:)/.test(reference)) continue;
      if (/^https?:\/\//.test(reference)) {
        if (!anchors.includes(reference)) externalHosts.add(new URL(reference).host);
        continue;
      }
      if (reference.startsWith('#')) {
        const id = reference.slice(1);
        if (id && !page.html.includes(`id="${id}"`))
          brokenLinks.push(`${page.urlPath} ${reference} has no target`);
        continue;
      }
      if (!reference.startsWith('/')) continue;
      const target = fileForPath(reference);
      if (!target) {
        brokenLinks.push(`${page.urlPath} -> ${reference} does not exist`);
        continue;
      }
      const hash = reference.split('#')[1];
      if (
        hash &&
        target.endsWith('.html') &&
        !fs.readFileSync(target, 'utf8').includes(`id="${hash}"`)
      ) {
        brokenLinks.push(`${page.urlPath} -> ${reference} has no target id`);
      }
    }
  }
  verdict('links', brokenLinks, 'internal links, assets and anchors all resolve');

  const foreign = [...externalHosts].filter((host) => !hosts.has(host));
  verdict(
    'third parties',
    foreign.map((host) => `resource loaded from ${host}`),
    `no resource loaded from another host (${[...externalHosts].sort().join(', ') || 'none'})`,
  );

  const sitemapFile = path.join(dist, 'sitemap-0.xml');
  if (!fs.existsSync(sitemapFile)) {
    fail('sitemap', 'sitemap-0.xml is missing');
  } else {
    const locations = [
      ...fs.readFileSync(sitemapFile, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g),
    ].map((match) => stripBase(new URL(match[1]).pathname));
    const expected = locales.length * pageKeys.length;
    const problems = [
      ...(locations.length === expected
        ? []
        : [`has ${locations.length} urls, expected ${expected}`]),
      ...locations
        .filter((location) => location.includes('_assets'))
        .map((location) => `lists ${location}`),
      ...locations
        .filter((location) => !byPath.has(location))
        .map((location) => `${location} is not a page`),
    ];
    verdict('sitemap', problems, `${locations.length} urls, none from the asset showcase`);
  }
};

const auditContent = (pages) => {
  const problems = [];
  const claimPages = pages.filter((page) => !page.urlPath.endsWith('/privacy/'));
  for (const page of claimPages) {
    const text = visibleText(page.html);
    for (const phrase of forbiddenPhrases) {
      if (text.includes(phrase.toLowerCase()))
        problems.push(`${page.urlPath} contains "${phrase}"`);
    }
  }
  verdict(
    'claims',
    problems,
    `${forbiddenPhrases.length} forbidden phrases absent from ${claimPages.length} pages (privacy policy excluded: legal text synced from the app)`,
  );

  const skip = new Set(['node_modules', '.astro', 'audit-output']);
  const ownRules = path.join(root, 'scripts', 'audit-rules.mjs');
  const scanned = ['src', 'scripts', 'public', 'dist']
    .map((directory) => path.join(root, directory))
    .filter((directory) => fs.existsSync(directory))
    .flatMap((directory) => walk(directory, skip))
    .filter((file) => textExtensions.has(path.extname(file)) && file !== ownRules);
  const found = scanned.flatMap((file) => {
    const content = fs.readFileSync(file, 'utf8').toLowerCase();
    return legacyHexes
      .filter((hex) => content.includes(hex))
      .map((hex) => `${path.relative(root, file)} has ${hex}`);
  });
  verdict('palette', found, `no legacy brown or beige hex in ${scanned.length} files`);
};

const inspection = `(() => {
  const root = document.documentElement;
  const visible = (element) => {
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && getComputedStyle(element).visibility !== 'hidden';
  };
  const smallTargets = [...document.querySelectorAll('button, summary, .button, .segmented label, .step label')]
    .filter(visible)
    .filter((element) => element.getBoundingClientRect().height < 43.5)
    .map((element) => (element.textContent || element.className).trim().slice(0, 24));
  const ids = [...document.querySelectorAll('header [id], main [id], footer [id]')].map((element) => element.id);
  const duplicateIds = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
  const levels = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((heading) => Number(heading.tagName[1]));
  const skippedLevel = levels.some((level, index) => index > 0 && level - levels[index - 1] > 1);
  const overflowing =
    root.scrollWidth > root.clientWidth
      ? [...document.querySelectorAll('body *')]
          .filter((element) => visible(element) && element.getBoundingClientRect().right > root.clientWidth + 1)
          .slice(0, 3)
          .map((element) => element.tagName.toLowerCase() + '.' + String(element.className).slice(0, 30))
      : [];
  return {
    scrollWidth: root.scrollWidth,
    clientWidth: root.clientWidth,
    overflowing,
    smallTargets,
    duplicateIds,
    skippedLevel,
    mains: document.querySelectorAll('main').length,
    title: document.title.trim().length > 0,
  };
})()`;

const auditBrowser = async (page, origin) => {
  const events = [];
  page.on('Runtime.exceptionThrown', (params) =>
    events.push(
      `exception: ${params.exceptionDetails.exception?.description ?? params.exceptionDetails.text}`,
    ),
  );
  page.on('Log.entryAdded', (params) => {
    if (params.entry.level === 'error')
      events.push(`console: ${params.entry.text} ${params.entry.url ?? ''}`);
  });
  page.on('Network.loadingFailed', (params) => {
    if (params.errorText !== 'net::ERR_ABORTED') events.push(`request failed: ${params.errorText}`);
  });
  page.on('Network.responseReceived', (params) => {
    if (params.response.status >= 400)
      events.push(`http ${params.response.status}: ${params.response.url}`);
  });

  const overflow = [];
  const targets = [];
  const structure = [];
  const runtime = [];
  let combinations = 0;

  for (const key of pageKeys) {
    for (const locale of locales) {
      for (const width of widths) {
        events.length = 0;
        await page.setViewport(width);
        await page.navigate(`${origin}/${locale}/${key}`);
        await page.evaluate('new Promise((resolve) => setTimeout(resolve, 400))');
        const result = await page.evaluate(inspection);
        const label = `/${locale}/${key} @${width}`;
        combinations++;
        if (result.scrollWidth > result.clientWidth) {
          overflow.push(
            `${label}: ${result.scrollWidth} > ${result.clientWidth} ${result.overflowing.join(' ')}`,
          );
        }
        if (result.smallTargets.length > 0)
          targets.push(`${label}: ${result.smallTargets.join(' | ')}`);
        if (result.duplicateIds.length > 0)
          structure.push(`${label}: duplicate ids ${result.duplicateIds.join(', ')}`);
        if (result.skippedLevel) structure.push(`${label}: heading level skipped`);
        if (result.mains !== 1) structure.push(`${label}: ${result.mains} main landmarks`);
        if (!result.title) structure.push(`${label}: empty title`);
        events.forEach((event) => runtime.push(`${label}: ${event}`));
      }
    }
  }

  verdict('overflow', overflow, `no horizontal scroll in ${combinations} page/width combinations`);
  verdict('touch targets', targets, 'every button, summary and option is at least 44 px tall');
  verdict('dom structure', structure, 'unique ids, heading order, one main, titles present');
  verdict('runtime', runtime, 'no console errors, exceptions or failed requests');
};

const metricsScript = `
window.__metrics = { lcp: 0, lcpElement: '', shift: 0, shiftSources: [] };
new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    window.__metrics.lcp = entry.startTime;
    window.__metrics.lcpElement = (entry.element ? entry.element.tagName.toLowerCase() : '') + ' ' + (entry.url || '').split('/').pop();
  }
}).observe({ type: 'largest-contentful-paint', buffered: true });
new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    if (entry.hadRecentInput) continue;
    window.__metrics.shift += entry.value;
    for (const source of entry.sources || []) {
      const node = source.node;
      window.__metrics.shiftSources.push(node ? node.nodeName.toLowerCase() + '.' + String(node.className).slice(0, 30) : '?');
    }
  }
}).observe({ type: 'layout-shift', buffered: true });
`;

const kilobytes = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;

const measureLoad = async (page, url, profile) => {
  const requests = new Map();
  let loaded = false;
  const before = { total: 0, byType: {} };
  const media = { total: 0 };

  page.clearListeners();
  page.on('Network.responseReceived', (params) =>
    requests.set(params.requestId, { type: params.type, url: params.response.url }),
  );
  page.on('Network.loadingFinished', (params) => {
    const request = requests.get(params.requestId);
    if (!request) return;
    if (request.type === 'Media') {
      media.total += params.encodedDataLength;
    } else if (!loaded) {
      before.total += params.encodedDataLength;
      before.byType[request.type] = (before.byType[request.type] ?? 0) + params.encodedDataLength;
    }
  });
  page.on('Page.loadEventFired', () => {
    loaded = true;
  });

  await page.setViewport(profile.width, 900, profile.scale);
  await page.send('Network.setCacheDisabled', { cacheDisabled: true });
  await page.send('Network.emulateNetworkConditions', profile.network);
  await page.send('Emulation.setCPUThrottlingRate', { rate: profile.cpu });
  const script = await page.send('Page.addScriptToEvaluateOnNewDocument', {
    source: metricsScript,
  });
  await page.navigate('about:blank');
  loaded = false;
  requests.clear();
  await page.navigate(url, 60000);
  await page.evaluate('new Promise((resolve) => setTimeout(resolve, 3000))');
  const paint = await page.evaluate('window.__metrics');
  await page.evaluate(
    `(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo({ top: 0, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 600)); })()`,
  );
  const scrolled = await page.evaluate('window.__metrics');
  const metrics = { ...paint, shift: scrolled.shift, shiftSources: scrolled.shiftSources };
  await page.send('Page.removeScriptToEvaluateOnNewDocument', { identifier: script.identifier });
  await page.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  await page.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: 0,
    downloadThroughput: -1,
    uploadThroughput: -1,
  });
  return { before, media, metrics };
};

const imageDelayMilliseconds = 800;

const measureShiftWithDelayedImages = async (page, url, width) => {
  page.clearListeners();
  await page.setViewport(width, 900, 1);
  await page.send('Network.setCacheDisabled', { cacheDisabled: true });
  await page.send('Fetch.enable', { patterns: [{ resourceType: 'Image' }] });
  page.on('Fetch.requestPaused', (params) => {
    setTimeout(
      () => page.send('Fetch.continueRequest', { requestId: params.requestId }).catch(() => {}),
      imageDelayMilliseconds,
    );
  });
  const script = await page.send('Page.addScriptToEvaluateOnNewDocument', {
    source: metricsScript,
  });
  await page.navigate('about:blank');
  await page.navigate(url, 60000);
  await page.evaluate('new Promise((resolve) => setTimeout(resolve, 2500))');
  const metrics = await page.evaluate('window.__metrics');
  await page.send('Page.removeScriptToEvaluateOnNewDocument', { identifier: script.identifier });
  await page.send('Fetch.disable');
  page.clearListeners();
  return metrics;
};

const auditPerformance = async (page, origin) => {
  const profiles = [
    {
      name: 'mobile 390 px, slow 4G, CPU x4',
      width: 390,
      scale: 2,
      cpu: 4,
      network: {
        offline: false,
        latency: 150,
        downloadThroughput: (1.6 * 1024 * 1024) / 8,
        uploadThroughput: (750 * 1024) / 8,
      },
      checksLcp: true,
    },
    {
      name: 'desktop 1440 px, no throttling',
      width: 1440,
      scale: 1,
      cpu: 1,
      network: { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 },
      checksLcp: false,
    },
  ];

  for (const profile of profiles) {
    const result = await measureLoad(page, `${origin}/pt/`, profile);
    const breakdown = Object.entries(result.before.byType)
      .sort((a, b) => b[1] - a[1])
      .map(([type, bytes]) => `${type} ${kilobytes(bytes)}`)
      .join(', ');
    const group = profile.width === 390 ? 'weight mobile' : 'weight desktop';
    const detail = `${kilobytes(result.before.total)} before load (${breakdown}); video after load ${kilobytes(result.media.total)}`;
    if (result.before.total > budgets.firstLoadBytes)
      fail(group, `${detail}, over ${kilobytes(budgets.firstLoadBytes)}`);
    else pass(group, detail);

    const shift = result.metrics.shift;
    const shiftGroup = profile.width === 390 ? 'CLS mobile' : 'CLS desktop';
    const sources = [...new Set(result.metrics.shiftSources)].join(' ');
    const shiftDetail = shift > 0 ? `${shift.toFixed(3)} (${sources})` : '0.000';
    if (shift > budgets.cumulativeLayoutShift)
      fail(shiftGroup, `${shiftDetail} over ${budgets.cumulativeLayoutShift}`);
    else pass(shiftGroup, shiftDetail);

    const lcp = Math.round(result.metrics.lcp);
    const lcpDetail = `${lcp} ms (${result.metrics.lcpElement.trim()}) on ${profile.name}`;
    if (profile.checksLcp && lcp > budgets.largestContentfulPaintMilliseconds) {
      fail('LCP', `${lcpDetail}, over ${budgets.largestContentfulPaintMilliseconds} ms`);
    } else {
      pass(profile.checksLcp ? 'LCP' : 'LCP desktop', lcpDetail);
    }
  }

  const delayedWidths = [320, 1024, 1440];
  const delayedFailures = [];
  for (const width of delayedWidths) {
    const metrics = await measureShiftWithDelayedImages(page, `${origin}/pt/`, width);
    if (metrics.shift > budgets.cumulativeLayoutShift) {
      const sources = [...new Set(metrics.shiftSources)].join(' ');
      delayedFailures.push(`${width} px: ${metrics.shift.toFixed(3)} (${sources})`);
    }
  }
  verdict(
    'CLS slow images',
    delayedFailures,
    `0.000 at ${delayedWidths.join(', ')} px with every image delayed ${imageDelayMilliseconds} ms`,
  );
};

const run = async () => {
  if (!options.has('--skip-build')) build();
  if (!fs.existsSync(dist)) {
    fail('dist', 'dist/ does not exist; run npm run build');
    return;
  }

  const pages = loadPages();
  auditStructure(pages);
  auditContent(pages);

  if (basePrefix) {
    warn(
      'browser',
      `skipped (SITE_BASE is ${siteBase}): the local server serves from /, so run the browser checks on a default build`,
    );
    return;
  }

  if (options.has('--no-browser')) {
    warn(
      'browser',
      'skipped (--no-browser): overflow, targets, runtime, weight, CLS and LCP not checked',
    );
    return;
  }

  const server = await serveDirectory(dist);
  const browser = await launchBrowser();
  try {
    await auditBrowser(browser.page, server.origin);
    await auditPerformance(browser.page, server.origin);
  } finally {
    await browser.close();
    await server.close();
  }
};

await run();

console.log(`\n${failures.length} failure(s), ${warnings.length} warning(s)`);
if (failures.length > 0) process.exitCode = 1;
