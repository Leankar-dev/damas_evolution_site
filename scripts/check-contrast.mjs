import fs from 'node:fs/promises';
import path from 'node:path';
import { auditContrast } from '../src/utils/contrast.ts';
import { root } from './paths.mjs';

const styles = path.join(root, 'src', 'styles');
const css = (
  await Promise.all(
    ['tokens.css', 'zones.css'].map((file) => fs.readFile(path.join(styles, file), 'utf8')),
  )
).join('\n');

const checks = auditContrast(css);
const failures = checks.filter((check) => !check.passes);

for (const check of checks) {
  const status = check.passes ? 'ok  ' : 'FAIL';
  console.log(
    `${status} ${check.scope.padEnd(20)} ${check.label.padEnd(17)} ${check.foreground} on ${check.background} = ${check.ratio.toFixed(2)} (min ${check.minimum})`,
  );
}

console.log(`${checks.length - failures.length}/${checks.length} pairs pass`);
if (failures.length > 0) {
  process.exitCode = 1;
}
