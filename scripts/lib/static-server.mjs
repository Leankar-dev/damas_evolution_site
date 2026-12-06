import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import zlib from 'node:zlib';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};

const compressible = new Set([
  '.html',
  '.css',
  '.js',
  '.json',
  '.webmanifest',
  '.xml',
  '.txt',
  '.svg',
]);

const resolveFile = (directory, pathname) => {
  const candidate = path.join(directory, decodeURIComponent(pathname));
  if (!candidate.startsWith(directory)) return null;
  if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) {
    const index = path.join(candidate, 'index.html');
    return fs.existsSync(index) ? index : null;
  }
  return fs.existsSync(candidate) ? candidate : null;
};

export const serveDirectory = (directory) =>
  new Promise((resolve) => {
    const server = http.createServer((request, response) => {
      const { pathname } = new URL(request.url, 'http://localhost');
      const file = resolveFile(directory, pathname);
      const notFound = !file;
      const target = file ?? path.join(directory, '404.html');
      const extension = path.extname(target);
      const body = fs.readFileSync(target);
      const headers = { 'Content-Type': types[extension] ?? 'application/octet-stream' };

      if (!notFound && request.headers.range && !compressible.has(extension)) {
        const match = /bytes=(\d*)-(\d*)/.exec(request.headers.range);
        const start = match?.[1] ? Number(match[1]) : 0;
        const end = match?.[2] ? Number(match[2]) : body.length - 1;
        response.writeHead(206, {
          ...headers,
          'Accept-Ranges': 'bytes',
          'Content-Range': `bytes ${start}-${end}/${body.length}`,
          'Content-Length': end - start + 1,
        });
        response.end(body.subarray(start, end + 1));
        return;
      }

      const status = notFound ? 404 : 200;
      if (
        compressible.has(extension) &&
        /\bgzip\b/.test(request.headers['accept-encoding'] ?? '')
      ) {
        const compressed = zlib.gzipSync(body);
        response.writeHead(status, {
          ...headers,
          'Content-Encoding': 'gzip',
          'Content-Length': compressed.length,
        });
        response.end(compressed);
        return;
      }
      response.writeHead(status, {
        ...headers,
        'Accept-Ranges': 'bytes',
        'Content-Length': body.length,
      });
      response.end(body);
    });

    server.listen(0, '127.0.0.1', () => {
      resolve({
        origin: `http://127.0.0.1:${server.address().port}`,
        close: () => new Promise((done) => server.close(done)),
      });
    });
  });
