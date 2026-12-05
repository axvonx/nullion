/**
 * A failure after boot is a bug too: show it on the page, not just in a console nobody has open. An `enforce()` that
 * fails inside a frame, a listener or a promise would otherwise stop the game loop and leave a silent, frozen page.
 */

/** Replace the page with the error. Keeps the first error shown: later ones are usually its fallout. */
export function renderFatal(err: unknown, doc: Document = document): void {
  if (doc.body.dataset.fatal === '1') return;
  const pre = doc.createElement('pre');
  pre.style.cssText = 'color:#ff5f7a;padding:16px;white-space:pre-wrap';
  pre.textContent = `nullion failed:\n${String(err instanceof Error ? (err.stack ?? err.message) : err)}`;
  doc.body.replaceChildren(pre);
  doc.body.dataset.fatal = '1';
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
