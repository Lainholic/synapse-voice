#!/usr/bin/env node
'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { exec } = require('node:child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const INDEX_PATH = path.join(ROOT_DIR, 'index.html');

const args = process.argv.slice(2);
if (args.includes('--check')) {
  if (!fs.existsSync(INDEX_PATH)) {
    console.error('Missing index.html');
    process.exit(1);
  }
  console.log('OK: index.html found (' + fs.statSync(INDEX_PATH).size + ' bytes)');
  process.exit(0);
}

const noOpen = args.includes('--no-open');
const portArgIndex = args.indexOf('--port');
let targetPort = 4173;
if (portArgIndex !== -1) {
  const rawPort = args[portArgIndex + 1];
  if (!rawPort || !/^\d+$/.test(rawPort)) {
    console.error(`Invalid --port value: ${rawPort || '(missing)'}`);
    process.exit(1);
  }
  const parsed = Number(rawPort);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    console.error(`Port out of range (1-65535): ${rawPort}`);
    process.exit(1);
  }
  targetPort = parsed;
}

function openBrowser(url) {
  const cmd = process.platform === 'win32'
    ? `start "" "${url}"`
    : process.platform === 'darwin'
      ? `open "${url}"`
      : `xdg-open "${url}"`;
  exec(cmd, () => {});
}

function isAllowedHost(hostHeader, port) {
  if (!hostHeader || typeof hostHeader !== 'string') return false;
  const h = hostHeader.trim().toLowerCase();
  return h === `127.0.0.1:${port}` || h === `localhost:${port}` || h === '127.0.0.1' || h === 'localhost';
}

function startServer(port) {
  const server = http.createServer((req, res) => {
    if (!isAllowedHost(req.headers.host, port)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Method Not Allowed');
      return;
    }

    const rawPath = (req.url || '/').split('?')[0];
    if (rawPath !== '/' && rawPath !== '/index.html') {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    fs.stat(INDEX_PATH, (statErr, stats) => {
      if (statErr || !stats.isFile()) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('index.html not found');
        return;
      }

      if (req.method === 'HEAD') {
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Content-Length': stats.size,
          'Cache-Control': 'no-store',
          'X-Synapse-App': 'synapse-voice'
        });
        res.end();
        return;
      }

      const stream = fs.createReadStream(INDEX_PATH);
      stream.once('open', () => {
        if (res.destroyed) {
          stream.destroy();
          return;
        }
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Content-Length': stats.size,
          'Cache-Control': 'no-store',
          'X-Synapse-App': 'synapse-voice'
        });
        stream.pipe(res);
      });
      stream.on('error', () => {
        if (!res.headersSent) {
          res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Internal Server Error');
        } else {
          res.destroy();
        }
      });
      res.on('close', () => {
        if (!stream.destroyed) stream.destroy();
      });
    });
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      const url = `http://127.0.0.1:${port}/`;
      const probe = http.request({
        hostname: '127.0.0.1',
        port,
        path: '/',
        method: 'HEAD',
        timeout: 1500
      }, (probeRes) => {
        probeRes.resume();
        if (probeRes.statusCode === 200 && probeRes.headers['x-synapse-app'] === 'synapse-voice') {
          console.log(`Synapse Voice is already running at ${url}`);
          if (!noOpen) openBrowser(url);
          process.exit(0);
        } else {
          console.error(`Port ${port} is already in use by another process. Pass --port <port> to use a different port (note: IndexedDB data is origin-scoped).`);
          process.exit(1);
        }
      });
      probe.on('timeout', () => {
        probe.destroy();
        console.error(`Port ${port} is in use (health probe timed out). Pass --port <port> to choose another port.`);
        process.exit(1);
      });
      probe.on('error', () => {
        console.error(`Port ${port} is in use. Pass --port <port> to choose another port.`);
        process.exit(1);
      });
      probe.end();
      return;
    }
    console.error('Failed to start server:', err.message);
    process.exit(1);
  });

  server.listen(port, '127.0.0.1', () => {
    const url = `http://127.0.0.1:${port}/`;
    console.log(`Synapse Voice running at ${url}`);
    console.log('Press Ctrl+C to stop.');
    if (!noOpen) openBrowser(url);
  });
}

startServer(targetPort);
