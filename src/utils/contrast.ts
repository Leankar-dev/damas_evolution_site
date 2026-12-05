export interface Scope {
  name: string;
  layers: readonly string[];
}

export interface Check {
  scope: string;
  label: string;
  foreground: string;
  background: string;
  ratio: number;
  minimum: number;
  passes: boolean;
}

export const scopes: readonly Scope[] = [
  { name: 'reading-light', layers: [':root'] },
  { name: 'reading-dark', layers: [':root', ":root[data-theme='dark']"] },
  { name: 'reading-dark-system', layers: [':root', ":root:not([data-theme='light'])"] },
  { name: 'product', layers: [':root', '.tone-product'] },
  { name: 'gold', layers: [':root', '.tone-gold'] },
  { name: 'red', layers: [':root', '.tone-red'] },
  { name: 'blue', layers: [':root', '.tone-blue'] },
  { name: 'teal', layers: [':root', '.tone-teal'] },
];

const pairs: readonly [string, string, string, number][] = [
  ['text', '--color-text', '--color-bg', 4.5],
  ['muted text', '--color-text-muted', '--color-bg', 4.5],
  ['link', '--color-link', '--color-bg', 4.5],
  ['accent text', '--color-accent', '--color-bg', 4.5],
  ['control border', '--color-line', '--color-bg', 3],
  ['focus ring', '--color-focus', '--color-bg', 3],
  ['button text', '--color-button-text', '--color-button-bg', 4.5],
  ['button edge', '--color-button-bg', '--color-bg', 3],
  ['text on surface', '--color-text', '--color-surface', 4.5],
  ['muted on surface', '--color-text-muted', '--color-surface', 4.5],
  ['link on surface', '--color-link', '--color-surface', 4.5],
];

const rulePattern = /([^{}]+)\{([^{}]*)\}/g;

export const declarationsFor = (css: string, selector: string): Record<string, string> => {
  const declarations: Record<string, string> = {};
  for (const [, selectors = '', body = ''] of css.matchAll(rulePattern)) {
    const names = selectors.split(',').map((name) => name.trim());
    if (!names.includes(selector)) continue;
    for (const [, property = '', value = ''] of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
      declarations[property] = value.trim();
    }
  }
  return declarations;
};

const resolve = (value: string, declarations: Record<string, string>, depth = 0): string => {
  const reference = /^var\((--[\w-]+)\)$/.exec(value);
  if (!reference || depth > 10) return value;
  const next = declarations[reference[1] ?? ''];
  return next === undefined ? value : resolve(next, declarations, depth + 1);
};

export const luminance = (hex: string): number => {
  const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);
  const [red = 0, green = 0, blue = 0] = channels.map((channel) =>
    channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

export const contrastRatio = (first: string, second: string): number => {
  const [light = 0, dark = 0] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
};

const isHex = (value: string): boolean => /^#[0-9a-f]{6}$/i.test(value);

export const auditContrast = (css: string): Check[] =>
  scopes.flatMap((scope) => {
    const merged = scope.layers.reduce<Record<string, string>>(
      (accumulator, layer) => ({ ...accumulator, ...declarationsFor(css, layer) }),
      {},
    );
    return pairs.map(([label, foregroundToken, backgroundToken, minimum]) => {
      const foreground = resolve(merged[foregroundToken] ?? '', merged);
      const background = resolve(merged[backgroundToken] ?? '', merged);
      const valid = isHex(foreground) && isHex(background);
      const ratio = valid ? contrastRatio(foreground, background) : 0;
      return {
        scope: scope.name,
        label,
        foreground,
        background,
        ratio,
        minimum,
        passes: valid && ratio >= minimum,
      };
    });
  });
