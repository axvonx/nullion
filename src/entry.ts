import { loading } from '#src/loading/screen';
import { progress } from '#src/loading/progress';
import { ChunkLoadError } from '#src/data/chunk-load';
import { renderFatal } from './fatal';
import { store } from './storage';

/**
 * The page's first code, small enough to be there at once. It puts the loading screen up, fetches the game
 * telling how far it is, and then runs it. The build fills in the game's own files (vite.config.ts, `gameFiles`).
 */
const FILES = '%GAME_FILES%';
interface GameFiles { js: string; sent: number; whole: number; css: string[] }

async function run() {
  const at = FILES.startsWith('%') ? undefined : (JSON.parse(FILES) as GameFiles); // the dev server has no such file
  // a new player goes straight to the intro, which has a beginning of its own (owner, 2026-12-25)
  if (store.usage() !== 'empty') loading.start('application', at?.sent ?? 1, 'title');
  if (at) {
    for (const c of at.css) void fetch(import.meta.env.BASE_URL + c);
    const r = await fetch(import.meta.env.BASE_URL + at.js);
    if (!r.ok || !r.body) throw new ChunkLoadError("the game's code", 1, r.status);
    const reader = r.body.getReader();
    for (let n = 0; ; ) {
      const { done, value } = await reader.read();
      if (done) break;
      n += value.length;
      progress.part('game', Math.min(0.99, n / at.whole));
    }
  }
  const t = performance.now();
  await import('./main');
  progress.ran(performance.now() - t);
  progress.part('game', 1);
}

run().catch((e: unknown) => {
  loading.drop();
  renderFatal(e);
  throw e;
});
