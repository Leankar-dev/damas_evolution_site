import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import ffmpeg from '@ffmpeg-installer/ffmpeg';
import { loopCropRight, loopMaxBytes, loopSources, loopWidth, paths } from './paths.mjs';

const run = promisify(execFile);
const filter = `crop=iw-${loopCropRight}:ih:0:0,scale=${loopWidth}:-2:flags=lanczos`;

await fs.mkdir(paths.srcLoops, { recursive: true });

const encode = (loop, codecArguments, extension) =>
  run(ffmpeg.path, [
    '-y',
    '-ss',
    String(loop.start),
    '-t',
    String(loop.duration),
    '-i',
    path.join(paths.mediaRecordings, loop.input),
    '-an',
    '-vf',
    `fps=30,${filter}`,
    ...codecArguments,
    path.join(paths.srcLoops, `${loop.name}.${extension}`),
  ]);

const webmArguments = ['-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '34', '-pix_fmt', 'yuv420p'];
const mp4Arguments = [
  '-c:v',
  'libx264',
  '-preset',
  'slower',
  '-crf',
  '24',
  '-pix_fmt',
  'yuv420p',
  '-movflags',
  '+faststart',
];

const poster = (loop) =>
  run(ffmpeg.path, [
    '-y',
    '-ss',
    String(loop.start),
    '-i',
    path.join(paths.mediaRecordings, loop.input),
    '-frames:v',
    '1',
    '-vf',
    filter,
    '-q:v',
    '4',
    path.join(paths.srcLoops, `${loop.name}.jpg`),
  ]);

const oversized = [];

for (const loop of loopSources) {
  await Promise.all([
    encode(loop, webmArguments, 'webm'),
    encode(loop, mp4Arguments, 'mp4'),
    poster(loop),
  ]);
  for (const extension of ['webm', 'mp4', 'jpg']) {
    const file = `${loop.name}.${extension}`;
    const { size } = await fs.stat(path.join(paths.srcLoops, file));
    console.log(`loops/${file} ${Math.round(size / 1024)} KB`);
    if (size > loopMaxBytes) {
      oversized.push(file);
    }
  }
}

if (oversized.length > 0) {
  throw new Error(`Over ${loopMaxBytes} bytes: ${oversized.join(', ')}`);
}
