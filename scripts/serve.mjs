// Tiny static server for local testing. Behaves like the host: unknown paths get 404.html with status 404.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..', 'site');
const port = Number(process.env.PORT || 4173);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
};

http
  .createServer(async (req, res) => {
    const path = new URL(req.url, 'http://localhost').pathname;
    const clean = normalize(path === '/' ? '/index.html' : path).replace(/^(\.\.[/\\])+/, '');
    try {
      const body = await readFile(join(root, clean));
      res.writeHead(200, { 'Content-Type': types[extname(clean)] || 'application/octet-stream' });
      res.end(body);
    } catch {
      const body = await readFile(join(root, '404.html'));
      res.writeHead(404, { 'Content-Type': types['.html'] });
      res.end(body);
    }
  })
  .listen(port, () => console.log(`http://localhost:${port}`));
