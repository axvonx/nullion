// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Model } from './files';
import { Missing } from './missing';

// No graphics chip here: what is asked of the model and of the context is the same without one.
vi.mock('three', async (real) => ({
  ...(await real<typeof import('three')>()),
  WebGLRenderer: class {
    domElement = document.createElement('canvas');
    clippingPlanes = [];
    setClearColor() {}
    setSize() {}
    render() {}
  },
}));
const { BoxGeometry, Mesh, MeshBasicMaterial } = await import('three'), { ModelLook } = await import('./look');

let lost: boolean;
beforeEach(() => {
  lost = false;
  const flat = { clearRect() {}, drawImage() {}, putImageData() {}, getImageData: (_x: number, _y: number, width: number, height: number) => ({ width, height, data: new Uint8ClampedArray(width * height * 4) }) };
  HTMLCanvasElement.prototype.getContext = ((kind: string) => (kind === '2d' ? flat : { isContextLost: () => lost })) as never;
});
const model = () => {
  const tick = vi.fn(), m: Model = { object: new Mesh(new BoxGeometry(), new MeshBasicMaterial()), tick, secs: 4, at: 1, view: { yaw: 0.5, pitch: 0.3, half: 1, cx: 0, cy: 0, light: 1 } };
  return { m, tick };
};
const into = () => document.createElement('canvas').getContext('2d')!;

describe('drawing a model', () => {
  // Checked on a graphics chip (2026-12-26): some take 45 ms to pose. Turned by hand, they stand at one moment.
  it('poses it once for a moment, however often that is drawn', () => {
    const look = new ModelLook(), { m, tick } = model();
    for (const yaw of [0.5, 0.6, 0.7]) look.draw(m, yaw, 0.3, 1, into());
    expect(tick.mock.calls).toEqual([[1]]);
    look.draw(m, 0.7, 0.3, 1.5, into());
    look.draw(m, 0.7, 0.3, 1, into());
    expect(tick.mock.calls).toEqual([[1], [1.5], [1]]);
    const other = model();
    look.draw(other.m, 0.5, 0.3, 1, into());
    expect(other.tick.mock.calls).toEqual([[1]]);
  });

  // Bug (final review, 2026-12-26): a context that was lost already when the browser handed it over broke three.js, and so the page.
  it('takes a WebGL context that is lost already for none', () => {
    lost = true;
    expect(() => new ModelLook()).toThrow(Missing);
  });
});
