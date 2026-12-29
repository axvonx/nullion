/** What the quip engine measures a run with. */

/** Rises from 0 at the first observation towards 1, `tau` observations to get most of the way. */
export function weibullRamp(observations: number, tau: number): number {
  const r = observations - 1;
  if (r <= 0) return 0;
  return 1 - Math.exp(-Math.pow(r / tau, 1.5));
}

/** 1 for no spread, a half where the spread is `ref`, towards 0 above. */
export function stability(sigma: number, ref: number): number {
  const q = sigma / ref;
  return 1 / (1 + q * q);
}

/** Exponentially weighted mean and unbiased variance, newest last. An outlier counts half, unless it is the newest. */
export function expMeanVar(vals: readonly number[], alpha: number, outlierMask?: readonly boolean[]): [mean: number, variance: number] {
  const m = vals.length;
  if (m === 0) return [0.5, 0];
  if (m === 1) return [vals[0]!, 0];
  const decay = 1 - alpha;
  let wSum = 0;
  let uSum = 0;
  const ws = new Array<number>(m);
  for (let i = 0; i < m; i++) {
    let w = Math.pow(decay, m - 1 - i);
    if (outlierMask && outlierMask[i] && i < m - 1) w *= 0.5;
    ws[i] = w;
    wSum += w;
    uSum += w * vals[i]!;
  }
  const mean = uSum / wSum;
  let sumP2 = 0;
  let vSum = 0;
  for (let i = 0; i < m; i++) {
    const p = ws[i]! / wSum;
    sumP2 += p * p;
    const d = vals[i]! - mean;
    vSum += p * d * d;
  }
  return [mean, vSum / Math.max(1 - sumP2, 1e-4)];
}
