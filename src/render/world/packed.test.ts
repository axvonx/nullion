import { existsSync } from 'node:fs';
import { expect, it } from 'vitest';
import rooms from './rooms.json';

it('every file the world loads is in public/world', () => {
  const names: string[] = [];
  const walk = (v: unknown) => {
    if (typeof v === 'string' && /\.\w{2,4}$/.test(v)) names.push(v);
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(rooms);
  expect(names.length).toBeGreaterThan(20);
  expect(names.filter((n) => !existsSync(`public/world/${n}`))).toEqual([]);
});
