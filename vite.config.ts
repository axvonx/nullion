import { execFileSync } from 'node:child_process';
import { createReadStream, existsSync, readdirSync, readFileSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { gzipSync } from 'node:zlib';
import { configDefaults, defineConfig, type Plugin } from 'vitest/config';
import { parseWritingFile } from '#src/data/writing-format';

const WRITING_DIR = resolve(import.meta.dirname, 'writing');
const CATALOG_DIR = resolve(WRITING_DIR, 'catalog');
const CATALOG_MODULE = 'virtual:catalog-files';

/**
 * `virtual:catalog-files`: the text of every writing/catalog/<layer>/<id>.md, keyed by `writing/catalog/<layer>/<id>.md`.
 */
function catalogFiles(): Plugin {
  const resolved = `\0${CATALOG_MODULE}`;
  return {
    name: 'nullion-catalog-files',
    resolveId: (id) => (id === CATALOG_MODULE ? resolved : undefined),
    load(id) {
      if (id !== resolved) return undefined;
      const files: Record<string, string> = {};
      for (const layer of readdirSync(CATALOG_DIR, { withFileTypes: true })) {
        if (!layer.isDirectory()) continue;
        for (const f of readdirSync(resolve(CATALOG_DIR, layer.name))) {
          if (!f.endsWith('.md')) continue;
          const abs = resolve(CATALOG_DIR, layer.name, f);
          this.addWatchFile(abs);
          files[`writing/catalog/${layer.name}/${f}`] = readFileSync(abs, 'utf8');
        }
      }
      return `export default ${JSON.stringify(files)};`;
    },
    configureServer(server) {
      server.watcher.add(CATALOG_DIR);
      const reload = (file: string) => {
        if (!file.startsWith(CATALOG_DIR)) return;
        const mod = server.moduleGraph.getModuleById(resolved);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      for (const ev of ['add', 'unlink', 'change'] as const) server.watcher.on(ev, reload);
    },
  };
}

const WRITING_MODULE = 'virtual:writing';
/** Top-level writing/ files that are about the writing, not game text. */
const WRITING_GUIDES = new Set(['README.md', 'VOICE.md']);

/**
 * `virtual:writing`: the text of every top-level writing/<surface>.md (not README.md / VOICE.md, not writing/catalog/,
 * which `virtual:catalog-files` carries), keyed by `writing/<surface>.md`. Drafts ship: this is
 * the game's own text. Debug-only text stays in code, so nothing here is debug-only. `virtual:writing/loading` is
 * loading.md alone, for the loading screen, which is there before the rest.
 */
function writingFiles(): Plugin {
  const resolved = `\0${WRITING_MODULE}`;
  const loading = `${resolved}/loading`;
  return {
    name: 'nullion-writing',
    resolveId: (id) => (id === WRITING_MODULE || id === `${WRITING_MODULE}/loading` ? `\0${id}` : undefined),
    load(id) {
      if (id !== resolved && id !== loading) return undefined;
      const files: Record<string, string> = {};
      for (const f of readdirSync(WRITING_DIR, { withFileTypes: true })) {
        if (!f.isFile() || !f.name.endsWith('.md') || WRITING_GUIDES.has(f.name) || (id === loading && f.name !== 'loading.md')) continue;
        const abs = resolve(WRITING_DIR, f.name);
        this.addWatchFile(abs);
        files[`writing/${f.name}`] = readFileSync(abs, 'utf8');
      }
      return `export default ${JSON.stringify(files)};`;
    },
    configureServer(server) {
      server.watcher.add(WRITING_DIR);
      const reload = (file: string) => {
        if (!file.startsWith(WRITING_DIR) || file.startsWith(CATALOG_DIR)) return;
        for (const m of [resolved, loading]) {
          const mod = server.moduleGraph.getModuleById(m);
          if (mod) server.moduleGraph.invalidateModule(mod);
        }
        server.ws.send({ type: 'full-reload' });
      };
      for (const ev of ['add', 'unlink', 'change'] as const) server.watcher.on(ev, reload);
    },
  };
}

/**
 * Fills index.html's `%site.description%` from writing/site.md (link previews never run the game's JS, so the text
 * has to be in the HTML). A placeholder left unfilled fails the build.
 */
function siteText(): Plugin {
  const text = (key: string): string => {
    const path = resolve(WRITING_DIR, 'site.md');
    const s = parseWritingFile('writing/site.md', readFileSync(path, 'utf8')).find((x) => x.key === key);
    if (!s || s.list) throw new Error(`writing/site.md: no paragraph '${key}'`);
    return s.texts[0]!.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  };
  return {
    name: 'nullion-site-text',
    transformIndexHtml(html) {
      const out = html.replaceAll('%site.description%', text('site.description'));
      const left = /%site\.[a-z.-]+%/.exec(out);
      if (left) throw new Error(`index.html: no writing for ${left[0]}`);
      return out;
    },
  };
}

/**
 * The art workshop (.lavish/, tens of thousands of files, rooms of 3 MB each) goes out as it is on disk. Watching it and
 * parsing its pages took the dev server to 4 GB and down while rooms were being rebuilt (2026-12-24).
 */
function workshop(): Plugin {
  const root = resolve(import.meta.dirname, '.lavish');
  const TYPES: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.svg': 'image/svg+xml' };
  return {
    name: 'nullion-workshop',
    apply: 'serve',
    config: () => ({ server: { watch: { ignored: ['**/.lavish/**'] } } }),
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = decodeURIComponent((req.url ?? '').split('?')[0]!);
        if (!path.startsWith('/.lavish/')) return next();
        const file = resolve(import.meta.dirname, `.${path}`);
        const type = TYPES[extname(file)];
        if (!file.startsWith(root + sep) || !type || !existsSync(file)) {
          res.statusCode = 404;
          return res.end(`no such workshop file: ${path}`);
        }
        res.setHeader('Content-Type', type);
        res.setHeader('Cache-Control', 'no-store');
        createReadStream(file).on('error', (e) => res.destroy(e)).pipe(res);
      });
    },
  };
}

/** Tells the page's first code (src/entry.ts) which file is the game, and how big, so it can show it arriving. */
function gameFiles(): Plugin {
  return {
    name: 'nullion-game-files',
    apply: 'build',
    generateBundle(_, bundle) {
      const chunks = Object.values(bundle).filter((c) => c.type === 'chunk');
      const game = chunks.find((c) => c.facadeModuleId?.endsWith('/src/main.ts'));
      const entry = chunks.find((c) => c.code.includes('%GAME_FILES%'));
      if (!game || !entry) throw new Error('game files: no chunk for src/main.ts or src/entry.ts');
      const css = [...((game as { viteMetadata?: { importedCss?: Set<string> } }).viteMetadata?.importedCss ?? [])];
      entry.code = entry.code.replace('%GAME_FILES%', JSON.stringify({ js: game.fileName, sent: gzipSync(game.code).length, whole: Buffer.byteLength(game.code), css }));
    },
  };
}

/** Every world script's size as sent and as unpacked. */
function worldSizes(): Record<string, [number, number]> {
  const dir = resolve(import.meta.dirname, 'public/world');
  return Object.fromEntries(readdirSync(dir).filter((f) => f.endsWith('.js')).map((f) => {
    const b = readFileSync(resolve(dir, f));
    return [f, [gzipSync(b, { level: 6 }).length, b.length]];
  }));
}

// base './' so the build works from any GitHub Pages path (user.github.io/nullion/ or a custom domain).
const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as { version: string };

const git = (...args: string[]): string => execFileSync('git', args, { encoding: 'utf8' }).trim();

/**
 * The bank's version: the date and hash of the last commit that touched bank/, with `dirty` when bank/ has
 * uncommitted changes. Derived, never bumped by hand. A shallow clone would silently date the bank by whatever
 * commit was checked out, so it fails the build instead (CI needs `fetch-depth: 0`).
 */
function bankVersion(): { date: string; sha: string; dirty: boolean } {
  if (git('rev-parse', '--is-shallow-repository') === 'true') {
    throw new Error('bank version: shallow git clone; fetch the full history (actions/checkout fetch-depth: 0)');
  }
  const [date, sha] = git('log', '-1', '--format=%cs %H', '--', 'bank/').split(' ');
  if (!date || !sha) throw new Error('bank version: no commit touches bank/');
  return { date, sha, dirty: git('status', '--porcelain', '--', 'bank/') !== '' };
}

export default defineConfig({
  base: './',
  // The version lives in package.json only, the bank's in git; src/version.ts is where the code reads them.
  define: { __APP_VERSION__: JSON.stringify(pkg.version), __BANK_VERSION__: JSON.stringify(bankVersion()), __WORLD_SIZES__: JSON.stringify(worldSizes()) },
  worker: { format: 'es' },
  plugins: [catalogFiles(), writingFiles(), siteText(), workshop(), gameFiles()],
  // Worktrees under .claude/worktrees are whole checkouts: without this, every test runs once per worktree (and the
  // pipeline's obvious-list check, which wants exactly one verdict, fails). .lavish is the workshop: git-ignored, and its
  // finished rounds import files the game has since moved.
  test: { environment: 'node', exclude: [...configDefaults.exclude, '.claude/**', '.lavish/**'] },
});
