// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { playTierName } from './tier-name-fx';

describe('playTierName', () => {
  it('keeps each word unbreakable, so a long name wraps only between words, and leaves the text unchanged', () => {
    const name = document.createElement('div');
    const layer = document.createElement('div');
    name.textContent = 'Null pointer exception';
    playTierName(name, layer, 'npe', true);
    expect(name.textContent).toBe('Null pointer exception');
    expect([...name.querySelectorAll('.nf-w')].map((w) => w.textContent)).toEqual(['Null', 'pointer', 'exception']);
    expect(name.querySelectorAll('.nf-w .nf-l')).toHaveLength(20);
  });
});
