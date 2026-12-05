// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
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
