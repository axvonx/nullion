// node save-server.mjs: keeps the owner's picks and notes in ../saves. Reached from this Mac and over the owner's Tailscale only, and only with the page's token.
import fs from 'node:fs'; import http from 'node:http'; import { execFileSync } from 'node:child_process';
const dir = process.env.DIR ?? new URL('../saves/', import.meta.url).pathname, port = +(process.env.PORT ?? 4894), hist = dir + 'history/', token = fs.readFileSync(dir + 'token', 'utf8').trim(); if (token.length < 16) throw new Error('no token'); fs.mkdirSync(hist, { recursive: true });
const serve = (q, a) => { const u = new URL(q.url, 'http://x'), end = (c, s = '') => { a.statusCode = c; a.end(s); }; a.setHeader('access-control-allow-origin', '*'); a.setHeader('cache-control', 'no-store'); a.setHeader('content-type', 'application/json');
  if (u.searchParams.get('t') !== token) return end(403); const f = dir + 'latest.json';
  if (q.method === 'GET' && u.pathname === '/load') return end(200, fs.existsSync(f) ? fs.readFileSync(f) : 'null');
  if (q.method === 'POST' && u.pathname === '/save') { let b = '', big = false; q.setEncoding('utf8'); q.on('data', (d) => { b += d; if (b.length > 1e5 && !big) { big = true; end(413); q.destroy(); } }); q.on('end', () => { if (big) return; let o; try { o = JSON.parse(b); } catch { return end(400); } if (!o || typeof o.picks !== 'object' || !(o.at > 0)) return end(400);
    try { fs.writeFileSync(f + '.tmp', b); fs.renameSync(f + '.tmp', f); fs.writeFileSync(`${hist}${Math.floor(o.at / 60000) * 60000}.json`, b); } catch (e) { console.error(e); return end(500); } end(200, '{}'); }); return; }
  end(404); };
const listen = (h, later) => { const w = http.createServer(serve); w.on('error', (e) => { if (!later || e.code !== 'EADDRNOTAVAIL') throw e; if (later === 1) console.log('Tailscale is off: only this Mac can save for now'); setTimeout(() => listen(h, 2), 10000); }); w.listen(port, h, () => console.log('saving to', dir, 'on', h, port)); };
listen('127.0.0.1'); if (!process.env.LOCAL) listen(execFileSync('tailscale', ['ip', '-4']).toString().trim(), 1); // Tailscale may be off: it is tried again until it is there
