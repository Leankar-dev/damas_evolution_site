import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const paths = {
  docsImages: path.join(root, 'docs', 'assets', 'images'),
  docsAudio: path.join(root, 'docs', 'assets', 'audio'),
  mediaScreens: path.join(root, 'docs', 'midia', 'telas'),
  mediaGraphics: path.join(root, 'docs', 'midia', 'graficos'),
  mediaIcon: path.join(root, 'docs', 'midia', 'icone'),
  mediaRecordings: path.join(root, 'docs', 'midia', 'gravacoes'),
  srcAssets: path.join(root, 'src', 'assets'),
  srcScreens: path.join(root, 'src', 'assets', 'screens'),
  srcPieces: path.join(root, 'src', 'assets', 'pieces'),
  srcLoops: path.join(root, 'src', 'assets', 'loops'),
  publicDir: path.join(root, 'public'),
};

export const screenSources = {
  '01_home.png': 'home',
  '02_difficulty.png': 'difficulty',
  '03_game_2d.png': 'game',
  '04_game_3d.png': 'game-3d',
  '05_statistics.png': 'stats',
  '06_settings.png': 'settings',
  '07_language.png': 'language',
  '08_statistics_history.png': 'stats-history',
};

export const pieceSources = {
  'red_regular.webp': 'red-regular.webp',
  'red_king.webp': 'red-king.webp',
  'blue_regular.webp': 'blue-regular.webp',
  'blue_king.webp': 'blue-king.webp',
};

export const loopSources = [
  {
    name: 'chain-capture',
    input: '03_partida_2_jogadores_completa.mp4',
    start: 36,
    duration: 11,
  },
  {
    name: 'difficulty-and-start',
    input: '02_dificuldade_e_partida_vs_ia.mp4',
    start: 2,
    duration: 14,
  },
];

export const loopWidth = 540;
export const loopCropRight = 12;
export const loopMaxBytes = 1.5 * 1024 * 1024;

export const locales = ['pt', 'en', 'es', 'fr', 'it'];

export const shareImageSize = { width: 1200, height: 630 };
