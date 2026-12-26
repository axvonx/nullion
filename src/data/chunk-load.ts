/**
 * Loading the bank's lazy chunks without falling over. Endless imports every approved category at once (its file and
 * search queries: ~450 chunks; sources are bundled), and GitHub Pages answers part of such a burst with 503s (measured
 * 2026-12-07: 2 of 1,048 in one parallel sweep; repeated sweeps got the IP 429'd for minutes). One failed import used to kill the run with "Failed to fetch
 * dynamically imported module". So imports run a few at a time and a failed one is retried: Chrome re-fetches a
 * module whose fetch failed (checked in headless Chrome, 2026-12-07), so a plain retry is enough.
 *
 * A failure that outlives the retries is an expected I/O error, not a bug: it propagates with a message saying
 * what failed and that a tab opened before a deploy needs a reload (a changed bank file gets a new chunk name and
 * the old one is gone).
 */

export interface ChunkLoadOptions {
  /** Waits before each retry, in ms; their count is the number of retries. */
  backoff: readonly number[];
  /** Imports in flight at once, across every caller. */
  concurrency: number;
  sleep: (ms: number) => Promise<void>;
}

const DEFAULTS: ChunkLoadOptions = {
  backoff: [300, 1000, 3000],
  concurrency: 24,
  sleep: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
};

export class ChunkLoadError extends Error {
  constructor(what: string, tries: number, cause: unknown) {
    const why = cause instanceof Error ? cause.message : String(cause);
    super(`couldn't load ${what} after ${tries} tries (${why}). If nullion was updated since this tab opened, reload the page.`, { cause });
    this.name = 'ChunkLoadError';
  }
}

/** How each browser (Chrome, Firefox, Safari), then Vite's stylesheet preload, words a lazy file that didn't load. */
const LOAD_FAILED =
  /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|Unable to preload CSS/;

/** Whether an import() failed because its file didn't load, and not because of what the file did once it had. */
export function didNotLoad(err: unknown): boolean {
  return err instanceof ChunkLoadError || (err instanceof Error && LOAD_FAILED.test(err.message));
}

/** A loader of lazy chunks sharing one concurrency limit. */
export function chunkLoader(options: Partial<ChunkLoadOptions> = {}) {
  const o = { ...DEFAULTS, ...options };
  let active = 0;
  const waiting: (() => void)[] = [];

  async function slot<T>(run: () => Promise<T>): Promise<T> {
    if (active >= o.concurrency) await new Promise<void>((resolve) => waiting.push(resolve));
    active++;
    try {
      return await run();
    } finally {
      active--;
      waiting.shift()?.();
    }
  }

  return async function load<T>(what: string, importer: () => Promise<T>): Promise<T> {
    for (let attempt = 0; ; attempt++) {
      try {
        return await slot(importer);
      } catch (err) {
        const wait = o.backoff[attempt];
        if (wait === undefined) throw new ChunkLoadError(what, attempt + 1, err);
        await o.sleep(wait);
      }
    }
  };
}

/** The bank's shared loader. */
export const loadChunk = chunkLoader();
