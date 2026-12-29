/** Invariant check. A violation is a bug: throw loudly, never limp on. */
export function enforce(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(`invariant violated: ${msg}`);
}

/**
 * The `default` of a switch that handles every case of its type. A case added to the type and not to the switch fails to compile here, and a
 * value from outside the type (an old save, another build) throws. src/architecture.test.ts holds every switch to it.
 */
export function unreachable(v: never, what: string): never {
  throw new Error(`invariant violated: ${what}: no case for ${JSON.stringify(v)}`);
}
