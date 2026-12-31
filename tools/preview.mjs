import {createServer} from 'node:http';
import {openAsBlob} from 'node:fs';
import {Readable} from 'node:stream';
import {extname,resolve,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import worker from '../worker.js';

const root = fileURLToPath(new URL('../public', import.meta.url));
const types = {
  '.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript',
  '.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.mp4':'video/mp4',
  '.json':'application/json','.geojson':'application/geo+json','.csv':'text/csv','.srt':'text/plain; charset=utf-8',
  '.md':'text/markdown; charset=utf-8','.txt':'text/plain'
};
const ASSETS = {
  async fetch(request) {
    const url = new URL(request.url);
    const name = url.pathname.slice(1) + (url.pathname.endsWith('/') ? 'index.html' : '');
    const path = resolve(root, decodeURIComponent(name));
    const type = types[extname(path)];
    if (!path.startsWith(root + sep) || !type) return new Response(null, {status:404});
    const file = await openAsBlob(path);
    return new Response(request.method === 'HEAD' ? null : file, {
      headers:{'Content-Type':type, 'Content-Length':String(file.size)}
    });
  }
};
const port = Number(process.env.PORT || 4719);
const host = "127.0.0.1";
const base = "http://" + host + ":" + port;
createServer(async (req, res) => {
  try {
    const request = new Request(new URL(req.url, base), {method:req.method, headers:req.headers});
    const response = await worker.fetch(request, {ASSETS});
    res.writeHead(response.status, Object.fromEntries(response.headers));
    if (!response.body) return res.end();
    const body = Readable.fromWeb(response.body);
    res.on('close', () => body.destroy());
    body.on('error', () => res.destroy()).pipe(res);
  } catch {
    res.writeHead(404).end();
  }
}).listen(port, host, () => console.log(base + '/'));
