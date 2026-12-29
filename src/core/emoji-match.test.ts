import { beforeAll, describe, expect, it } from 'vitest';
import { buildAnswerSet, type AnswerSet } from './answers';
import { CategoryIndex, normalize } from './match';
import { BANK_QUESTIONS, loadBankTerms, withBankStrip } from '#src/data/bank';

const entry = (name: string, ...aliases: string[]) => ({ name, tier: 'npe' as const, keys: [name, ...aliases].map(normalize), forms: [name, ...aliases] });

describe('pasted emoji (every one was rejected until 2026-12-27: normalize dropped all of it)', () => {
  const index = new CategoryIndex([entry('thumbs up', '👍'), entry('technologist', '🧑‍💻'), entry('keycap 1', '1️⃣'), entry('mage', '🧙')]);
  const name = (g: string) => {
    const r = index.check(g);
    return r.kind === 'accepted' ? `${r.entry.name}${r.corrected ? ' (corrected)' : ''}` : null;
  };

  it('matches the emoji as it is, whatever its skin tone or variation selector', () => {
    expect([name('👍'), name(' 👍🏽 '), name('👍️'), name('1️⃣'), name('1⃣')]).toEqual(['thumbs up', 'thumbs up', 'thumbs up', 'keycap 1', 'keycap 1']);
  });

  it('is never corrected into another emoji, and a plain digit is no keycap', () => {
    expect([name('👎'), name('👩‍💻'), name('🧙‍♂'), name('1')]).toEqual([null, null, null, null]);
  });

  it('an emoji beside a name does not change the name', () => {
    expect(normalize('video game 🎮')).toBe('videogame');
  });
});

describe('the emoji category keeps what its scope promises', () => {
  let set: AnswerSet;
  beforeAll(async () => {
    const terms = await loadBankTerms(['emoji']);
    set = buildAnswerSet('emoji', 'Emoji', terms, withBankStrip(BANK_QUESTIONS.filter((q) => q.id === 'emoji')));
  });
  const is = (g: string) => {
    const r = set.check('emoji', g);
    return r.kind === 'accepted' && !r.corrected ? r.entry.name : null;
  };

  it('takes pasted glyphs, gender variants as their base emoji', () => {
    expect([is('😂'), is('❤️'), is('❤'), is('👩🏽‍💻'), is('🇫🇷'), is('#️⃣')]).toEqual([
      'face with tears of joy', 'red heart', 'red heart', 'technologist 🧑‍💻', 'flag: France', 'keycap number sign']);
  });

  it('takes chat shortcodes with their colons, each on its own emoji (:chile: was "child", :niger: was "tiger")', () => {
    expect([':joy:', ':chile:', ':niger:', ':disappointed:', ':dog:', ':cat:', ':raised_hands:', ':-1:', ':sunglasses:', ':rocket:'].map(is)).toEqual([
      'face with tears of joy', 'flag: Chile', 'flag: Niger', 'disappointed face', 'dog face', 'cat face', 'raising hands',
      'thumbs down', 'smiling face with sunglasses', 'rocket']);
  });

  it('a shortcode claims nothing for its bare word (:bow: is a person bowing, "bow" is not)', () => {
    // The plain word is the common emoji, whatever the shortcode of that name points at.
    expect([is(':bow:'), is('bow'), is(':moon:'), is('moon')]).toEqual(['person bowing', 'ribbon', 'waxing gibbous moon', 'crescent moon']);
    expect(is(':not_an_emoji:')).toBeNull();
  });
});
