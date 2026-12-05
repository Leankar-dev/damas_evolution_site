import fs from 'node:fs';
import path from 'node:path';
import prettier from 'prettier';
import { root } from './paths.mjs';

const defaultSource =
  'https://raw.githubusercontent.com/leankar-dev/damas_evolution_privacy_policy/main/index.md';

const privacyDir = path.join(root, 'src', 'i18n', 'privacy');
const additions = JSON.parse(fs.readFileSync(path.join(privacyDir, 'site-additions.json'), 'utf8'));

const expectedSectionCount = 12;
const siteSectionNumber = 7;
const replacedSectionNumber = 7;

const anchorLocales = {
  português: 'pt',
  english: 'en',
  español: 'es',
  italiano: 'it',
  français: 'fr',
};

const exportNames = {
  pt: 'privacyPt',
  en: 'privacyEn',
  es: 'privacyEs',
  fr: 'privacyFr',
  it: 'privacyIt',
};

const portugueseMonths = {
  janeiro: 1,
  fevereiro: 2,
  março: 3,
  abril: 4,
  maio: 5,
  junho: 6,
  julho: 7,
  agosto: 8,
  setembro: 9,
  outubro: 10,
  novembro: 11,
  dezembro: 12,
};

const sectionReference = /(seção|section|sección|sezione)(\s+)(\d+)/g;
const developerUrlPattern = /https:\/\/leankar\.dev(?![\w/-])/g;
const emailPattern = /leankar\.dev@gmail\.com/g;

const fail = (message) => {
  console.error(`sync-privacy: ${message}`);
  process.exit(1);
};

const readSource = async (source) => {
  if (/^https?:\/\//.test(source)) {
    const response = await fetch(source);
    if (!response.ok) fail(`could not download ${source} (HTTP ${response.status})`);
    return response.text();
  }
  return fs.readFileSync(path.resolve(source), 'utf8');
};

const parseLocale = (text) => {
  const policy = { title: '', updatedLabel: '', updatedDate: '', intro: [], sections: [] };
  let section = null;
  let list = null;
  for (const raw of text.split('\n')) {
    const line = raw.trimEnd();
    if (line === '---' || line === '') {
      list = null;
      continue;
    }
    const heading = line.match(/^# (.+)$/);
    if (heading) {
      policy.title = heading[1];
      continue;
    }
    const updated = line.match(/^\*\*(.+?):\*\* (.+)$/);
    if (updated && !section) {
      policy.updatedLabel = `${updated[1]}:`;
      policy.updatedDate = updated[2];
      continue;
    }
    const sectionHeading = line.match(/^## (?:\d+\. )?(.+)$/);
    if (sectionHeading) {
      section = { title: sectionHeading[1], blocks: [] };
      policy.sections.push(section);
      list = null;
      continue;
    }
    const item = line.match(/^- (.+)$/);
    if (item && section) {
      if (!list) {
        list = { type: 'list', items: [] };
        section.blocks.push(list);
      }
      list.items.push(item[1]);
      continue;
    }
    list = null;
    if (section) section.blocks.push({ type: 'paragraph', text: line });
    else policy.intro.push(line);
  }
  return policy;
};

const parseDocument = (markdown) => {
  const parts = markdown.replace(/\r\n/g, '\n').split(/<a id="([^"]+)"><\/a>/);
  const policies = {};
  for (let index = 1; index < parts.length; index += 2) {
    const locale = anchorLocales[parts[index]];
    if (!locale) fail(`unknown language anchor "${parts[index]}"`);
    policies[locale] = parseLocale(parts[index + 1]);
  }
  for (const locale of Object.values(anchorLocales)) {
    const policy = policies[locale];
    if (!policy) fail(`language "${locale}" is missing from the source`);
    if (!policy.title || !policy.updatedDate || policy.intro.length === 0) {
      fail(`"${locale}" is missing title, date or introduction`);
    }
    if (policy.sections.length !== expectedSectionCount) {
      fail(
        `"${locale}" has ${policy.sections.length} sections, expected ${expectedSectionCount}. ` +
          'Update scripts/sync-privacy.mjs and src/i18n/privacy/site-additions.json before syncing.',
      );
    }
  }
  return policies;
};

const mapStrings = (blocks, transform) =>
  blocks.map((block) =>
    block.type === 'paragraph'
      ? { ...block, text: transform(block.text) }
      : { ...block, items: block.items.map(transform) },
  );

const insertedIndex = siteSectionNumber - 1;

const finalNumber = (remoteNumber) =>
  remoteNumber >= siteSectionNumber ? remoteNumber + 1 : remoteNumber;

const applyPlaceholders = (text) =>
  text.replace(emailPattern, '{email}').replace(developerUrlPattern, '{developerUrl}');

const renumberReferences = (text) =>
  text.replace(
    sectionReference,
    (_, word, space, number) => `${word}${space}${finalNumber(Number(number))}`,
  );

const buildPolicy = (locale, remote) => {
  const extra = additions[locale];
  if (!extra) fail(`site-additions.json has no entry for "${locale}"`);
  const transform = (text) => renumberReferences(applyPlaceholders(text));

  const sections = remote.sections.map((section, index) => {
    if (index + 1 === replacedSectionNumber) return extra.externalLinksSection;
    return { title: section.title, blocks: mapStrings(section.blocks, transform) };
  });

  const summaryExtra = extra.summaryExtra.replace('{siteSectionNumber}', String(siteSectionNumber));
  sections[0].blocks.push({ type: 'paragraph', text: summaryExtra });
  sections.splice(insertedIndex, 0, extra.siteSection);

  return {
    title: remote.title,
    updatedLabel: remote.updatedLabel,
    updatedDate: remote.updatedDate,
    intro: extra.intro,
    sections: sections.map((section, index) => ({
      title: `${index + 1}. ${section.title}`,
      blocks: section.blocks,
    })),
  };
};

const toIsoDate = (portugueseDate) => {
  const match = portugueseDate.match(/^(\d{1,2}) de (\p{L}+) de (\d{4})$/u);
  const month = match && portugueseMonths[match[2].toLowerCase()];
  if (!match || !month) fail(`could not read the date "${portugueseDate}"`);
  return `${match[3]}-${String(month).padStart(2, '0')}-${match[1].padStart(2, '0')}`;
};

const format = async (code, filePath) => {
  const options = await prettier.resolveConfig(filePath);
  return prettier.format(code, { ...options, filepath: filePath });
};

const writeIfChanged = async (filePath, code) => {
  const formatted = await format(code, filePath);
  const current = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : null;
  if (current === formatted) return false;
  fs.writeFileSync(filePath, formatted);
  return true;
};

const source = process.argv[2] ?? defaultSource;
const policies = parseDocument(await readSource(source));

const isoDate = toIsoDate(policies.pt.updatedDate);
const changed = [];

for (const [locale, remote] of Object.entries(policies)) {
  const policy = buildPolicy(locale, remote);
  const code =
    `import type { PrivacyPolicy } from './types';\n\n` +
    `export const ${exportNames[locale]}: PrivacyPolicy = ${JSON.stringify(policy)};\n`;
  const filePath = path.join(privacyDir, `${locale}.ts`);
  if (await writeIfChanged(filePath, code)) changed.push(`${locale}.ts`);
}

const indexPath = path.join(privacyDir, 'index.ts');
const indexCode = fs.readFileSync(indexPath, 'utf8');
const updatedIndex = indexCode.replace(
  /export const privacyUpdatedIso = '[^']*';/,
  `export const privacyUpdatedIso = '${isoDate}';`,
);
if (updatedIndex !== indexCode) {
  fs.writeFileSync(indexPath, updatedIndex);
  changed.push('index.ts');
}

console.log(`sync-privacy: policy dated ${isoDate} from ${source}`);
console.log(changed.length ? `changed: ${changed.join(', ')}` : 'no changes');
