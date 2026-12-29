import type { SaveStorage } from '#src/storage';

/** A Map-backed stand-in for localStorage. `full` makes every write throw the browser's quota error. */
export class MemStorage implements SaveStorage {
  private m = new Map<string, string>();
  full = false;
  get length() {
    return this.m.size;
  }
  key(i: number) {
    return [...this.m.keys()][i] ?? null;
  }
  getItem(k: string) {
    return this.m.get(k) ?? null;
  }
  setItem(k: string, v: string) {
    if (this.full) throw new DOMException('quota', 'QuotaExceededError');
    this.m.set(k, v);
  }
  removeItem(k: string) {
    this.m.delete(k);
  }
}
