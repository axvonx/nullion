import { describe, expect, it } from 'vitest';
import { BANK_QUESTIONS } from '#src/data/bank';
import { ENDLESS_POOL, layerById } from './modes';
import { drawPooled, poolFields, stretchAt } from './pool-draw';
import { rng } from '#src/math/hash';

/** 2,000 draws at a fixed depth with no cooldown: the draw's own distribution there (cached: the tests share them). */
const samples = new Map<number, ReturnType<typeof drawPooled>[]>();
function sample(depth: number) {
  let qs = samples.get(depth);
  if (!qs) {
    const rand = rng(12345);
    qs = Array.from({ length: 2000 }, () => drawPooled(BANK_QUESTIONS, ENDLESS_POOL, depth, [], rand));
    samples.set(depth, qs);
  }
  return qs;
}

const kernel = layerById('kernel-entry', 'endless').from;
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

describe('Endless draw (the real bank)', () => {
  it('every approved category has a topic and an entry level, and every home topic has categories', () => {
    for (const q of BANK_QUESTIONS) expect(() => poolFields(q)).not.toThrow();
    const topics = new Set(BANK_QUESTIONS.map((q) => poolFields(q).topic));
    for (const s of ENDLESS_POOL.stretches) expect(topics.has(s.home!), `${s.home}`).toBe(true);
  });

  // Owner, 2026-12-06: the rings served "Name a woman in computing", filed under hardware-security-history.
  it('the hardware stretches ask hardware and security, not computing history and people', () => {
    const hist = BANK_QUESTIONS.filter((q) => poolFields(q).topic === 'computing-history').map((q) => q.id);
    expect(hist).toEqual(expect.arrayContaining(['woman-in-computing', 'turing-award-winner', 'dec-computer', 'video-game-console-1990s']));
    expect(hist).not.toContain('block-cipher');
    expect(hist).not.toContain('microprocessor');
  });

  it('never asks a category above entry 3 above the kernel', () => {
    for (const s of ENDLESS_POOL.stretches.filter((x) => x.from < kernel)) {
      for (const q of sample(s.from)) expect(poolFields(q).entry, `${q.id} at depth ${s.from}`).toBeLessThanOrEqual(3);
    }
    for (const q of sample(kernel - 1)) expect(poolFields(q).entry).toBeLessThanOrEqual(3);
  });

  it('each stretch asks mostly its home topic, and still mixes in the others', () => {
    for (const s of ENDLESS_POOL.stretches) {
      const qs = sample(s.from);
      const home = qs.filter((q) => poolFields(q).topic === s.home).length / qs.length;
      // Away picks never take the home topic, so its share is the home share.
      expect(home, `stretch at ${s.from} (${s.home})`).toBeGreaterThan(ENDLESS_POOL.homeShare - 0.06);
      expect(home, `stretch at ${s.from} (${s.home})`).toBeLessThan(ENDLESS_POOL.homeShare + 0.06);
      expect(new Set(qs.map((q) => poolFields(q).topic)).size, `stretch at ${s.from}`).toBe(6);
    }
  });

  it('gets harder with depth: the mean entry level climbs stretch by stretch', () => {
    const means = ENDLESS_POOL.stretches.map((s) => mean(sample(s.from).map((q) => poolFields(q).entry)));
    for (let i = 1; i < means.length; i++) expect(means[i]!, `stretch ${i}: ${means.join(', ')}`).toBeGreaterThanOrEqual(means[i - 1]! - 0.05);
    expect(means.at(-1)! - means[0]!).toBeGreaterThan(1.5);
  });

  it('skips categories cooling down while a fresh one is eligible, else asks the one seen longest ago', () => {
    const surface = BANK_QUESTIONS.filter((q) => poolFields(q).entry <= stretchAt(ENDLESS_POOL, 0).maxEntry);
    const rand = rng(7);
    const recent = surface.slice(0, surface.length - 1).map((q) => q.id);
    for (let i = 0; i < 50; i++) expect(drawPooled(BANK_QUESTIONS, ENDLESS_POOL, 0, recent, rand).id).toBe(surface.at(-1)!.id);
    const all = surface.map((q) => q.id);
    expect(drawPooled(BANK_QUESTIONS, ENDLESS_POOL, 0, all, rand).id).toBe(all[0]);
  });

  it('a pool with nothing under the ceiling asks its easiest categories', () => {
    const hard = BANK_QUESTIONS.filter((q) => poolFields(q).entry >= 4);
    const lowest = Math.min(...hard.map((q) => poolFields(q).entry));
    const rand = rng(3);
    for (let i = 0; i < 200; i++) expect(poolFields(drawPooled(hard, ENDLESS_POOL, 0, [], rand)).entry).toBe(lowest);
  });
});
