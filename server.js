import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const port = Number(process.env.PORT || 3000);
const rootDir = __dirname;
const accessSecret = process.env.ACCESS_GATE_SECRET || 'ARMYHUB_SECRET_2026_NEXUS';
const correctCode = process.env.ACCESS_GATE_CODE || 'US_ARMY_2026_FAILED';

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function serveFile(res, filePath) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const types = {
      '.html': 'text/html; charset=utf-8',
      '.js': 'application/javascript; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.json': 'application/json; charset=utf-8',
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.svg': 'image/svg+xml',
      '.ico': 'image/x-icon',
      '.txt': 'text/plain; charset=utf-8'
    };

    res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
    res.end(data);
  });
}

function getFilePath(urlPath) {
  const decoded = decodeURIComponent(urlPath);
  const safePath = decoded === '/' ? '/website.html' : decoded;
  const relativePath = safePath.replace(/^\//, '');
  const candidate = path.join(rootDir, relativePath);

  if (!candidate.startsWith(rootDir)) {
    return null;
  }

  return candidate;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'GET' && url.pathname === '/api/access-challenge') {
    const nonce = crypto.randomBytes(16).toString('hex');
    sendJson(res, 200, { nonce });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/verify-access') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const { nonce, response } = payload;
        if (!nonce || !response) {
          sendJson(res, 400, { ok: false, error: 'Invalid payload' });
          return;
        }
        const ok = String(response).trim().toUpperCase() === correctCode.toUpperCase();
        sendJson(res, 200, { ok });
      } catch {
        sendJson(res, 400, { ok: false, error: 'Invalid JSON' });
      }
    });
    return;
  }

  const filePath = getFilePath(url.pathname);
  if (!filePath) {
    sendJson(res, 403, { error: 'Forbidden' });
    return;
  }

  if (!fs.existsSync(filePath)) {
    const fallback = path.join(rootDir, 'website.html');
    if (fs.existsSync(fallback)) {
      serveFile(res, fallback);
      return;
    }
  }

  serveFile(res, filePath);
});

server.listen(port, () => {
  console.log(`Gate server running at http://localhost:${port}`);
});
