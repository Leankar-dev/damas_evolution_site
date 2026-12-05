import type { ImageMetadata } from 'astro';

interface Loop {
  poster: ImageMetadata;
  webm: string;
  mp4: string;
}

const posters = import.meta.glob<{ default: ImageMetadata }>('./*.jpg', { eager: true });
const webms = import.meta.glob<string>('./*.webm', {
  eager: true,
  query: '?url',
  import: 'default',
});
const mp4s = import.meta.glob<string>('./*.mp4', {
  eager: true,
  query: '?url',
  import: 'default',
});

export type LoopName = 'chain-capture' | 'difficulty-and-start';

export const getLoop = (name: LoopName): Loop => {
  const poster = posters[`./${name}.jpg`];
  const webm = webms[`./${name}.webm`];
  const mp4 = mp4s[`./${name}.mp4`];
  if (!poster || !webm || !mp4) {
    throw new Error(`Missing loop: ${name}`);
  }
  return { poster: poster.default, webm, mp4 };
};
