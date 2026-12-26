import { describe, expect, it } from 'vitest';
import { InvalidRecord } from '../../storage';
import { PLACE } from './place';

const NONE = { layer: null, entry: null };

describe('where the manual was left', () => {
  it('reads what it writes', () => {
    for (const place of [{ layer: 'kernel', entry: null }, { layer: 'jit', entry: 'space-goose-smram' }, NONE] as const) expect(PLACE.decode(JSON.parse(JSON.stringify(place)))).toEqual(place);
  });

  it('reads the binder\'s places as the drawer of that chapter', () => {
    expect(PLACE.decode('4-6')).toEqual({ layer: 'userspace', entry: null }); // before volumes: a page of the Daily's book
    expect(PLACE.decode({ last: 'daily', pages: { daily: '4-63', endless: '5b-3' } })).toEqual({ layer: 'userspace', entry: null });
    expect(PLACE.decode({ last: 'endless', pages: { endless: '5b-3' } })).toEqual({ layer: 'kernel-vfs', entry: null });
    expect(PLACE.decode({ last: 'endless', pages: { endless: '10a-1' } })).toEqual({ layer: 'me-minix-user', entry: null });
  });

  it('reads the shelf, the front matter and the index as nowhere', () => {
    for (const old of [{ last: null, pages: {} }, { last: null, pages: { endless: '0a-1' } }, { last: 'daily', pages: { daily: 'iii' } }, { last: 'endless', pages: { endless: 'I-1' } }, { last: 'daily', pages: {} }, 'i'])
      expect(PLACE.decode(old), JSON.stringify(old)).toEqual(NONE);
  });

  it('refuses anything else', () => {
    for (const bad of [null, 3, [], {}, '99-1', 'kernel', { last: 'nowhere', pages: {} }, { last: 'daily', pages: { daily: 4 } }, { last: 'daily' }, { last: 'daily', pages: { daily: 'zz-1' } }, { layer: 'slab-spa', entry: null }, { layer: 'nowhere', entry: null }, { layer: 'kernel' }, { layer: null, entry: 7 }])
      expect(() => PLACE.decode(bad), JSON.stringify(bad)).toThrow(InvalidRecord);
  });
});
