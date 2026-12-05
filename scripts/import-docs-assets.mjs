import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { paths, pieceSources, screenSources } from './paths.mjs';

const ptScreens = path.join(paths.srcScreens, 'pt');

await fs.rm(ptScreens, { recursive: true, force: true });
await fs.mkdir(ptScreens, { recursive: true });
await fs.mkdir(paths.srcPieces, { recursive: true });

await fs.copyFile(
  path.join(paths.mediaIcon, 'icon_512.png'),
  path.join(paths.srcAssets, 'logo.png'),
);
console.log('logo.png');

for (const [source, target] of Object.entries(pieceSources)) {
  await fs.copyFile(
    path.join(paths.docsImages, 'pieces', source),
    path.join(paths.srcPieces, target),
  );
  console.log(`pieces/${target}`);
}

for (const [source, name] of Object.entries(screenSources)) {
  await sharp(path.join(paths.mediaScreens, source))
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(ptScreens, `${name}.jpg`));
  console.log(`screens/pt/${name}.jpg`);
}
