/**
 * A failure after boot is a bug too: show it on the page, not just in a console nobody has open. An `enforce()` that
 * fails inside a frame, a listener or a promise would otherwise stop the game loop and leave a silent, frozen page.
 *
 * One failure is expected rather than a bug: a lazy file that won't load. Each deploy replaces every file on GitHub
 * Pages, so a page from before it (an open or restored tab, or the browser's ten-minute copy of index.html) asks for
 * file names that are gone. Reloading gets the new page, so that is done instead of showing the error.
 */
import { ChunkLoadError } from './data/chunk-load';

/** How each browser (Chrome, Firefox, Safari), then Vite's stylesheet preload, words a lazy file that didn't load. */
const LOAD_FAILED =
  /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|Unable to preload CSS/;
const RELOADED_AT = 'nullion.reloaded-at';
/** A load that fails again this soon after a reload wasn't fixed by it. */
const RELOAD_AGAIN_MS = 10 * 60_000;

/** Reload for a lazy file that didn't load. False when a reload can't help, or when it might loop. */
function reloadFor(err: unknown, win: Window): boolean {
  if (!(err instanceof ChunkLoadError || (err instanceof Error && LOAD_FAILED.test(err.message)))) return false;
  if (!win.navigator.onLine) return false;
  try {
    const last = win.sessionStorage.getItem(RELOADED_AT);
    if (last !== null && Date.now() - Number(last) < RELOAD_AGAIN_MS) return false;
    win.sessionStorage.setItem(RELOADED_AT, String(Date.now()));
  } catch (storageErr) {
    // Storage is blocked or full: a reload that can't be remembered could loop, so the load error is shown instead.
    console.warn('not reloading: sessionStorage is unavailable', storageErr);
    return false;
  }
  console.warn('a file failed to load; reloading for the current build', err);
  win.location.reload();
  return true;
}

/**
 * Replace the page with the error, or reload it if a lazy file didn't load. Keeps the first error: later ones are
 * usually its fallout.
 */
export function renderFatal(err: unknown, doc: Document = document): void {
  if (doc.body.dataset.fatal === '1') return;
  doc.body.dataset.fatal = '1';
  if (doc.defaultView && reloadFor(err, doc.defaultView)) return;
  const pre = doc.createElement('pre');
  pre.style.cssText = 'color:#ff5f7a;padding:16px;white-space:pre-wrap';
  pre.textContent = `nullion failed:\n${String(err instanceof Error ? (err.stack ?? err.message) : err)}`;
  for (const el of doc.querySelectorAll('.loading, .ld-late')) el.remove(); // the loading screen lies beside the body, over it
  doc.body.replaceChildren(pre);
}

/** Show an error that would otherwise escape: thrown in a frame callback, a DOM listener, or a rejected promise. */
export function installFatalHandlers(win: Window = window): void {
  // An error event with no error object isn't a throw from this code: a cross-origin script (an extension's
  // "Script error.") or the browser's benign "ResizeObserver loop" notice. Those never blank the page.
  win.addEventListener('error', (e) => {
    if (e.error != null) renderFatal(e.error, win.document);
  });
  win.addEventListener('unhandledrejection', (e) => renderFatal(e.reason, win.document));
}
