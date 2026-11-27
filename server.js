// Minimaler Webserver ohne Abhängigkeiten: node server.js  →  http://localhost:8790
// Mit HOST=0.0.0.0 ist die App im Heimnetz erreichbar (z. B. zum Testen am iPhone).
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 8790;
const HOST = process.env.HOST || '127.0.0.1';
const ROOT = __dirname;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
};
const ALLOWED = new Set(['.html', '.js', '.css', '.json', '.svg', '.png', '.ico']);

http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400).end(); return; }
  if (urlPath === '/') urlPath = '/index.html';
  const file = path.normalize(path.join(ROOT, urlPath));
  const ext = path.extname(file).toLowerCase();
  if (!file.startsWith(ROOT + path.sep) || !ALLOWED.has(ext) || path.basename(file) === 'server.js') {
    res.writeHead(404).end('Nicht gefunden'); return;
  }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404).end('Nicht gefunden'); return; }
    res.writeHead(200, { 'Content-Type': TYPES[ext], 'Cache-Control': 'no-cache' });
    res.end(data);
  });
}).listen(PORT, HOST, () => console.log(`AthletikApp läuft auf http://${HOST === '0.0.0.0' ? 'localhost' : HOST}:${PORT}`));
