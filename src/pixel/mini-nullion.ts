/** The game's name, a letter at a time. */
export const WORD = ['n', 'u', 'l', 'l', 'i', 'o', 'n'] as const;

/** Compact 3×5 pixel glyphs for tiny background "nullion" ghost stamps in the Scene world. */
const MINI_GLYPHS: Record<string, readonly string[]> = {
  n: ['###', '# #', '# #', '# #', '# #'],
  u: ['# #', '# #', '# #', '# #', '###'],
  l: [' # ', ' # ', ' # ', ' # ', ' ##'],
  i: [' # ', '   ', ' # ', ' # ', ' # '],
  o: ['###', '# #', '# #', '# #', '###'],
  '0': ['###', '# #', '###', '# #', '###'],
  '1': [' # ', '## ', ' # ', ' # ', '###'],
};

/**
 * Stamp a tiny pixel-art "nullion" directly onto a Scene canvas (in scene pixels).
 * `pxSize`: 1 = 27×5 tiny whisper, 2 = 54×10 medium ghost.
 */
export function drawMiniNullion(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  fill: string,
  outline: string | undefined,
  alpha: number,
  pxSize = 1,
  flipped = false,
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const ox = Math.round(x);
  const oy = Math.round(y);
  const step = 4 * pxSize;
  for (let i = 0; i < WORD.length; i++) {
    let ch: string = WORD[i]!;
    if (flipped && ch === 'o') ch = '0';
    else if (flipped && (ch === 'l' || ch === 'i')) ch = '1';
    const g = MINI_GLYPHS[ch]!;
    const gx = ox + i * step;
    if (outline) {
      ctx.fillStyle = outline;
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 3; c++) {
          if (g[r]![c] === '#') ctx.fillRect(gx + c * pxSize + 1, oy + r * pxSize + 1, pxSize, pxSize);
        }
      }
    }
    ctx.fillStyle = fill;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 3; c++) {
        if (g[r]![c] === '#') ctx.fillRect(gx + c * pxSize, oy + r * pxSize, pxSize, pxSize);
      }
    }
  }
  ctx.restore();
}
