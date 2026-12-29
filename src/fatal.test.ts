// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ChunkLoadError } from '#src/data/chunk-load';
import { installFatalHandlers, renderFatal } from './fatal';

describe('fatal errors reach the page', () => {
  it('an error escaping a frame or listener replaces the page with it (the loop would otherwise freeze silently)', () => {
    document.body.innerHTML = '<canvas></canvas>';
    delete document.body.dataset.fatal;
    installFatalHandlers(window);
    window.dispatchEvent(new ErrorEvent('error', { error: new Error('enforce failed: depth out of range'), message: 'x' }));
    expect(document.body.textContent).toContain('enforce failed: depth out of range');
    expect(document.querySelector('canvas')).toBeNull();
  });

  it('ignores error events without an error object (extension scripts, the ResizeObserver loop notice)', () => {
    document.body.innerHTML = '<canvas></canvas>';
    delete document.body.dataset.fatal;
    installFatalHandlers(window);
    window.dispatchEvent(new ErrorEvent('error', { message: 'ResizeObserver loop completed with undelivered notifications.' }));
    expect(document.querySelector('canvas')).not.toBeNull();
  });

  it('keeps the first error: later ones are its fallout', () => {
    delete document.body.dataset.fatal;
    renderFatal(new Error('first'));
    renderFatal(new Error('second'));
    expect(document.body.textContent).toContain('first');
    expect(document.body.textContent).not.toContain('second');
  });
});

describe('a file that failed to load reloads the page (a deploy deletes the files an older page asks for)', () => {
  const gone = () => new TypeError('Failed to fetch dynamically imported module: https://nullion.io/debug/assets/void-door-OqSPFsIC.js');
  let reload: ReturnType<typeof vi.spyOn>;
  /** What the reload does to the page's own state: a new document, the same tab. */
  const nextPage = () => delete document.body.dataset.fatal;

  beforeEach(() => {
    vi.useFakeTimers();
    sessionStorage.clear();
    nextPage();
    document.body.innerHTML = '<canvas></canvas>';
    reload = vi.spyOn(window.location, 'reload').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it.each([
    ['Chrome', gone()],
    ['Firefox', new TypeError('error loading dynamically imported module: https://nullion.io/assets/x.js')],
    ['Safari', new TypeError('Importing a module script failed.')],
    ["Vite's stylesheet preload", new Error('Unable to preload CSS for /assets/void-door-DD8TOx3H.css')],
    ['the bank loader, retries spent', new ChunkLoadError('bank/x.md', 4, gone())],
  ])('%s', (_, err) => {
    renderFatal(err);
    renderFatal(new Error('fallout while the page unloads'));
    expect(reload).toHaveBeenCalledTimes(1);
    expect(document.querySelector('canvas')).not.toBeNull();
  });

  it('shows the error when the reload did not help, instead of looping', () => {
    renderFatal(gone());
    nextPage();
    renderFatal(gone());
    expect(reload).toHaveBeenCalledTimes(1);
    expect(document.body.textContent).toContain('void-door-OqSPFsIC.js');
  });

  it('reloads again for a later deploy in the same tab', () => {
    renderFatal(gone());
    nextPage();
    vi.advanceTimersByTime(11 * 60_000);
    renderFatal(gone());
    expect(reload).toHaveBeenCalledTimes(2);
  });

  it('shows the error offline, or where the reload cannot be remembered', () => {
    const online = vi.spyOn(window.navigator, 'onLine', 'get').mockReturnValue(false);
    renderFatal(gone());
    expect(document.body.textContent).toContain('Failed to fetch');
    online.mockReturnValue(true);
    nextPage();
    vi.spyOn(window, 'sessionStorage', 'get').mockImplementation(() => {
      throw new DOMException('denied', 'SecurityError');
    });
    renderFatal(gone());
    expect(reload).not.toHaveBeenCalled();
  });

  it('never reloads for a bug', () => {
    renderFatal(new Error('enforce failed: depth out of range'));
    expect(reload).not.toHaveBeenCalled();
    expect(document.body.textContent).toContain('enforce failed');
  });
});
