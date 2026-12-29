/**
 * The review surface's dev-server side (`npm run review`): lists the `REVIEW-*.md` sheets, serves one, applies the
 * owner's edits to it (atomic rename), keeps the "seen" sidecar, and tells open pages when a sheet changes on disk
 * (an agent editing it). It also serves the game's own tokens to the page, read from the game's stylesheets, so
 * there is no copy to drift.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin } from 'vite';
import { applyEdit, parseSheet, SheetError, type Edit } from './sheet';

const SHEET_NAME = /^REVIEW-[\w.-]+\.md$/;

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let s = '';
    req.on('data', (c) => (s += c));
    req.on('end', () => resolve(s));
    req.on('error', reject);
  });
}

function send(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function writeAtomic(file: string, text: string) {
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, text);
  fs.renameSync(tmp, file);
}

/** The `:root` block of src/ui/chrome/tokens.css and the Card Catalog's palette (`.cc` in shell.css), as one `:root` rule. */
export function gameTokens(repo: string): string {
  const style = fs.readFileSync(path.join(repo, 'src/ui/chrome/tokens.css'), 'utf8');
  const root = /^:root \{([\s\S]*?)^\}/m.exec(style);
  if (!root) throw new Error('review: no `:root { … }` block in src/ui/chrome/tokens.css (the game tokens moved?)');
  const catalog = fs.readFileSync(path.join(repo, 'src/ui/catalog/shell.css'), 'utf8');
  const block = /^\.cc \{([\s\S]*?)^\}/m.exec(catalog);
  if (!block) throw new Error('review: no `.cc { … }` block in src/ui/catalog/shell.css (the Card Catalog palette moved?)');
  const catalogVars = block[1]!.split(/;\s*/).map((d) => d.trim()).filter((d) => d.startsWith('--'));
  if (!catalogVars.some((d) => d.startsWith('--bond:'))) throw new Error('review: the Card Catalog palette has no --bond');
  return `:root {${root[1]}\n  ${catalogVars.join(';\n  ')};\n}\n`;
}

/** Sheets in the order REVIEW.md mentions them (its "most important first"), then any it doesn't. */
export function listSheets(repo: string): string[] {
  const names = fs.readdirSync(repo).filter((f) => SHEET_NAME.test(f));
  const queue = fs.existsSync(path.join(repo, 'REVIEW.md')) ? fs.readFileSync(path.join(repo, 'REVIEW.md'), 'utf8') : '';
  const pos = (n: string) => {
    const i = queue.indexOf(n);
    return i < 0 ? Infinity : i;
  };
  return names.sort((a, b) => pos(a) - pos(b) || a.localeCompare(b));
}

export function reviewApi(repo: string): Plugin {
  const seenDir = path.join(repo, '.review-seen');
  const sheetPath = (name: string | null) => {
    if (!name || !SHEET_NAME.test(name)) throw new SheetError(`not a review sheet: ${name}`);
    const p = path.join(repo, name);
    if (!fs.existsSync(p)) throw new SheetError(`${name} doesn't exist (finished and archived?)`);
    return p;
  };
  const seenPath = (name: string) => path.join(seenDir, name.replace(/\.md$/, '.json'));

  return {
    name: 'nullion-review-api',
    resolveId(id) {
      return id === 'virtual:game-tokens.css' ? '\0game-tokens.css' : null;
    },
    load(id) {
      return id === '\0game-tokens.css' ? gameTokens(repo) : null;
    },
    configureServer(server) {
      // An agent (or the owner's editor) changing a sheet: tell the open pages to re-read it.
      server.watcher.add(path.join(repo, 'REVIEW*.md'));
      server.watcher.on('all', (_ev, file) => {
        const name = path.basename(file);
        if (path.dirname(file) === repo && (SHEET_NAME.test(name) || name === 'REVIEW.md')) {
          server.ws.send({ type: 'custom', event: 'review:changed', data: { sheet: name } });
        }
      });

      server.middlewares.use('/api', async (req, res) => {
        const url = new URL(req.url ?? '/', 'http://x');
        try {
          if (req.method === 'GET' && url.pathname === '/sheets') {
            return send(res, 200, { sheets: listSheets(repo).map((name) => {
              const s = parseSheet(fs.readFileSync(path.join(repo, name), 'utf8'));
              return { name, title: s.title, items: s.items.length, needs: s.items.filter((i) => i.reason).length };
            }) });
          }
          if (req.method === 'GET' && url.pathname === '/sheet') {
            const name = url.searchParams.get('name');
            const text = fs.readFileSync(sheetPath(name), 'utf8');
            const seen = fs.existsSync(seenPath(name!)) ? JSON.parse(fs.readFileSync(seenPath(name!), 'utf8')) : {};
            return send(res, 200, { name, sheet: parseSheet(text), seen });
          }
          if (req.method === 'POST' && url.pathname === '/edit') {
            const { name, edit } = JSON.parse(await readBody(req)) as { name: string; edit: Edit };
            const p = sheetPath(name);
            const next = applyEdit(fs.readFileSync(p, 'utf8'), edit);
            parseSheet(next); // never write a sheet the page couldn't read back
            writeAtomic(p, next);
            return send(res, 200, { sheet: parseSheet(next) });
          }
          if (req.method === 'POST' && url.pathname === '/seen') {
            const { name, title } = JSON.parse(await readBody(req)) as { name: string; title: string };
            sheetPath(name);
            fs.mkdirSync(seenDir, { recursive: true });
            const p = seenPath(name);
            const seen = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : {};
            if (!seen[title]) {
              seen[title] = new Date().toISOString();
              writeAtomic(p, JSON.stringify(seen, null, 1) + '\n');
            }
            return send(res, 200, { ok: true });
          }
          send(res, 404, { error: `no route ${req.method} ${url.pathname}` });
        } catch (e) {
          // A stale item or a broken sheet is the owner's to see (409); anything else is a bug (500). Both reach the page.
          send(res, e instanceof SheetError ? 409 : 500, { error: e instanceof Error ? e.message : String(e) });
        }
      });
    },
  };
}
