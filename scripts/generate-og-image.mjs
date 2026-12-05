import path from 'node:path';
import sharp from 'sharp';
import { locales, paths, shareImageSize } from './paths.mjs';

const { width, height } = shareImageSize;

for (const locale of locales) {
  const source = path.join(paths.mediaGraphics, `feature_graphic_${locale}.png`);

  const backdrop = await sharp(source)
    .resize(width, height, { fit: 'cover' })
    .blur(24)
    .modulate({ brightness: 0.7 })
    .toBuffer();

  const graphic = await sharp(source).resize({ width }).toBuffer();
  const graphicMeta = await sharp(graphic).metadata();

  await sharp(backdrop)
    .composite([{ input: graphic, left: 0, top: Math.round((height - graphicMeta.height) / 2) }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(paths.publicDir, `og-image-${locale}.jpg`));

  console.log(`og-image-${locale}.jpg`);
}
