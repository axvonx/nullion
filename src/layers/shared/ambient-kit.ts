import type { AmbientEnv } from '../types';

/** Horizontal IRQ pulses that stream across the band (Userspace, Kernel, Drivers); `color` is the layer's own. */
export function irqPulse(color: string) {
  return ({ ctx, W, H, t, col, i, s1, s2, s3, pulse }: AmbientEnv) => {
    const dir = i % 2 === 0 ? 1 : -1;
    const speed = 28 + s3 * 42;
    const x = Math.round((((s1 * W + dir * t * speed) % (W + 12)) + (W + 12)) % (W + 12) - 6);
    const y = Math.round(s2 * H);
    if (i === 0 && Math.abs(x - W / 2) < 2) pulse(x, y);
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = col(color);
    ctx.fillRect(x, y, 3, 1);
  };
}

/**
 * Every `period` seconds one of the first four particles glints for 0.2 s (a 2×2 flash in `color`) and asks for the
 * layer's micro-foley there: the visible cause of the sound (docs/sound.md: a world sound comes only from something
 * on screen). For layers whose dust otherwise never moves enough to make an event. Call after drawing the particle.
 */
export function glint({ ctx, t, i, col, pulse }: AmbientEnv, x: number, y: number, period: number, color: string) {
  const n = Math.floor(t / period);
  if (n % 4 !== i || t - n * period > 0.2) return;
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = col(color);
  ctx.fillRect(x - 1, y - 1, 2, 2);
  pulse(x, y);
}
