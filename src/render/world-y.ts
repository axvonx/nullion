import { enforce } from '#src/core/enforce';
import type { StackMode } from '#src/core/layers';
import { MODE_RULES, layerIndexAt, layersFor, rulesFor } from '#src/core/modes';

const TOP_PAD = 40;
/**
 * Visual height decoupled from frame span: each layer gets a base height plus a little per frame, so a 3-frame
 * layer still reads as a place and a 105-frame Endless layer doesn't drag on.
 */
const LAYER_BASE_H = 160;

function buildLayerY(mode: StackMode): number[] {
  const stack = layersFor(mode);
  const perFrame = rulesFor(mode).layerPerFrameH;
  const ys = [TOP_PAD];
  for (let i = 1; i < stack.length; i++) {
    const span = stack[i]!.from - stack[i - 1]!.from;
    enforce(span > 0, 'layer thresholds must strictly increase');
    ys.push(Math.round(ys[i - 1]! + LAYER_BASE_H + span * perFrame));
  }
  return ys;
}

const LAYER_Y_BY_MODE = Object.fromEntries(
  (Object.keys(MODE_RULES) as StackMode[]).map((m) => [m, buildLayerY(m)]),
) as Record<StackMode, number[]>;
/** World y of a depth in frames: piecewise linear through the layer thresholds. Dives, camera and deep links all use it. */
export function worldY(depth: number, mode: StackMode = 'daily'): number {
  const stack = layersFor(mode);
  const ys = LAYER_Y_BY_MODE[mode];
  const i = layerIndexAt(Math.max(0, depth), mode);
  const l = stack[i]!;
  if (i === stack.length - 1) return ys[i]! + (depth - l.from) * rulesFor(mode).lastLayerPxPerFrame;
  const span = stack[i + 1]!.from - l.from;
  return ys[i]! + ((depth - l.from) / span) * (ys[i + 1]! - ys[i]!);
}
