// Локальный просмотр готовой сборки через встроенные модули Node.js.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css',
  '.js': 'text/javascript', '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml', '.jpg': 'image/jpeg'
};
const server = createServer(async (req, res) => {
  const path = req.url.split('?')[0];
  const file = path === '/' ? '/index.html' : path;
  const type = types[extname(file)];
  if (!type || !/^\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.[a-z0-9]+$/.test(file)) {
    res.writeHead(404).end();
    return;
  }
  try {
    const body = await readFile(new URL('./dist' + file, import.meta.url));
    res.writeHead(200, { 'Content-Type': type }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
server.on('error', () => console.error('Порт 4173 занят или недоступен. Закройте предыдущий просмотр.'));
server.listen(4173, '127.0.0.1', () => console.log('КиноМан — http://127.0.0.1:4173/'));
