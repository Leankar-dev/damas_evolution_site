import fs from 'node:fs';
import path from 'node:path';
import { locales, pageKeys } from './audit-rules.mjs';
import { root } from './paths.mjs';

const [argument] = process.argv.slice(2);
const target =
  argument ??
  (process.env.SITE_URL
    ? `${process.env.SITE_URL.replace(/\/$/, '')}${process.env.SITE_BASE || '/'}`
    : 'https://leankar-dev.github.io/damas_evolution_site/');
const base = target.endsWith('/') ? target : `${target}/`;
const origin = new URL(base).origin;
const failures = [];

const pass = (group, detail) => console.log(`ok   ${group.padEnd(14)} ${detail}`);
const fail = (group, detail) => {
  failures.push(`${group}: ${detail}`);
  console.log(`FAIL ${group.padEnd(14)} ${detail}`);
};
const verdict = (group, problems, successDetail) => {
  if (problems.length === 0) return pass(group, successDetail);
  problems.slice(0, 8).forEach((problem) => fail(group, problem));
  if (problems.length > 8) fail(group, `... and ${problems.length - 8} more`);
};

const get = async (url) => {
  try {
    const response = await fetch(url, { cache: 'no-store', redirect: 'manual' });
    return { status: response.status, body: await response.text(), headers: response.headers };
  } catch (error) {
    return { status: 0, body: '', error: error.message, headers: new Headers() };
  }
};

const decode = (text) => text.replace(/&amp;/g, '&').replace(/&quot;/g, '"');
const attribute = (html, pattern) => {
  const match = html.match(pattern);
  return match ? decode(match[1]) : null;
};

console.log(`checking ${base}\n`);

const robots = await get(new URL('robots.txt', base));
const sitemapLine = robots.body.match(/^Sitemap:\s*(\S+)/im)?.[1];
verdict(
  'robots.txt',
  [
    ...(robots.status === 200 ? [] : [`status ${robots.status}`]),
    ...(sitemapLine ? [] : ['no Sitemap line']),
    ...(sitemapLine && !sitemapLine.startsWith(base) ? [`Sitemap points to ${sitemapLine}`] : []),
  ],
  `200, Sitemap: ${sitemapLine}`,
);

const index = await get(new URL('sitemap-index.xml', base));
const sitemapUrls = [...index.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const sitemapBodies = await Promise.all(sitemapUrls.map((url) => get(url)));
const pages = sitemapBodies.flatMap((response) =>
  [...response.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]),
);
const expectedPages = locales.length * pageKeys.length;
verdict(
  'sitemap',
  [
    ...(index.status === 200 ? [] : [`sitemap-index.xml status ${index.status}`]),
    ...sitemapUrls.filter((url) => !url.startsWith(base)).map((url) => `index lists ${url}`),
    ...(pages.length === expectedPages ? [] : [`${pages.length} urls, expected ${expectedPages}`]),
    ...pages.filter((url) => !url.startsWith(base)).map((url) => `lists ${url}`),
    ...pages.filter((url) => url.includes('_assets')).map((url) => `lists ${url}`),
  ],
  `${pages.length} urls, all under ${base}`,
);

const fetched = new Map(await Promise.all(pages.map(async (url) => [url, await get(url)])));
const statusProblems = [...fetched]
  .filter(([, r]) => r.status !== 200)
  .map(([u, r]) => `${u} status ${r.status}`);
verdict('pages', statusProblems, `${fetched.size} sitemap urls answer 200`);

const canonicalProblems = [];
const hreflangProblems = [];
const resourceProblems = [];
const imageUrls = new Set();
for (const [url, response] of fetched) {
  const canonical = attribute(response.body, /<link rel="canonical" href="([^"]+)"/);
  if (canonical !== url) canonicalProblems.push(`${url} canonical is ${canonical}`);

  const alternates = [
    ...response.body.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g),
  ].map((match) => ({ code: match[1], url: decode(match[2]) }));
  const codes = alternates
    .map((entry) => entry.code)
    .sort()
    .join(',');
  if (codes !== 'en,es,fr,it,pt-BR,x-default') hreflangProblems.push(`${url} set is ${codes}`);
  for (const alternate of alternates) {
    if (alternate.code === 'x-default') continue;
    const other = fetched.get(alternate.url);
    if (!other)
      hreflangProblems.push(`${url} ${alternate.code} -> ${alternate.url} not in sitemap`);
    else if (
      !other.body.includes(
        `hreflang="${alternates.find((entry) => entry.url === url)?.code}" href="${url}"`,
      )
    )
      hreflangProblems.push(`${alternate.url} does not link back to ${url}`);
  }

  const shareImage = attribute(response.body, /<meta property="og:image" content="([^"]+)"/);
  if (shareImage) imageUrls.add(shareImage);
  else resourceProblems.push(`${url} has no og:image`);
  if (!response.body.includes('rel="manifest"'))
    resourceProblems.push(`${url} has no manifest link`);
}
verdict('canonical', canonicalProblems, 'every canonical equals its own sitemap url');
verdict('hreflang', hreflangProblems, 'reciprocal in all 5 languages');

const imageResults = await Promise.all([...imageUrls].map(async (url) => [url, await get(url)]));
for (const [url, response] of imageResults) {
  if (response.status !== 200) resourceProblems.push(`${url} status ${response.status}`);
}
const manifest = await get(new URL('manifest.webmanifest', base));
if (manifest.status !== 200) resourceProblems.push(`manifest status ${manifest.status}`);
verdict(
  'share assets',
  resourceProblems,
  `${imageUrls.size} og:image files and the manifest answer 200`,
);

const publicDirectory = path.join(root, 'public');
const verificationFiles = fs.existsSync(publicDirectory)
  ? fs.readdirSync(publicDirectory).filter((file) => /^google[0-9a-f]+\.html$/.test(file))
  : [];
const verificationProblems = [];
for (const file of verificationFiles) {
  const response = await get(new URL(file, base));
  if (response.status !== 200) verificationProblems.push(`${file} status ${response.status}`);
  else if (
    response.body.trim() !== fs.readFileSync(path.join(publicDirectory, file), 'utf8').trim()
  )
    verificationProblems.push(`${file} differs from public/${file}`);
}
verdict(
  'search console',
  verificationProblems,
  verificationFiles.length > 0
    ? `${verificationFiles.join(', ')} is served unchanged`
    : 'no verification file in public/',
);

const root404 = await get(new URL('nao-existe-xyz/', base));
verdict(
  '404',
  root404.status === 404 ? [] : [`unknown path answers ${root404.status}, expected 404`],
  'unknown path answers 404',
);

const hostRobots = await get(`${origin}/robots.txt`);
console.log(
  hostRobots.status === 200
    ? `info ${'host robots'.padEnd(14)} ${origin}/robots.txt answers 200`
    : `info ${'host robots'.padEnd(14)} ${origin}/robots.txt answers ${hostRobots.status}: crawlers only read this one, so submit the sitemap in Search Console (PENDING item 19)`,
);

console.log(`\n${failures.length} failure(s)`);
if (failures.length > 0) process.exitCode = 1;
