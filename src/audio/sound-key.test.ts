import { describe, expect, it } from 'vitest';
import { STACK_ORDER } from '#src/core/layers';
import { TIER_IDS } from '#src/core/tiers';
import { C_MAJOR, C_PENTATONIC, pitchClass } from './tonal';
import { SoundEngine } from './sound';
import type { FmVoiceOpts, VoiceOpts } from './voices';

/**
 * The game's sound effects are in C major (docs/sound.md, "Tonal map"; owner 2026-12-06): every note a player or
 * answer sound plays starts on a note of C major. Glides may end between notes; a thud's drop and the Bit Flip / WOMM
 * climb are marked `unkeyed` and exempt. The layers' own sounds (their arrival flourishes and crossings) and the
 * finale are not game SFX and are not checked here.
 */

interface Note {
  sound: string;
  hz: number;
  cents: number;
}

/** An engine whose voices record their starting pitch instead of making audio nodes. */
function recordingEngine() {
  const notes: Note[] = [];
  let current = '';
  const engine = new SoundEngine();
  const e = engine.voices;
  e.now = e.nowIfRunning = () => 0;
  e.voice = (o: VoiceOpts) => {
    if (!o.unkeyed) notes.push({ sound: current, hz: o.freq, cents: o.detune ?? 0 });
  };
  e.fmVoice = (o: FmVoiceOpts) => void notes.push({ sound: current, hz: o.carrierHz, cents: o.detune ?? 0 });
  e.noiseBurst = () => {};
  const play = (name: string, fn: (s: SoundEngine) => void) => {
    current = name;
    fn(engine);
  };
  return { notes, play };
}

/** Distance in cents from `hz` to the nearest note of `key` (C major unless given). */
function centsOffKey(hz: number, key: readonly number[] = C_MAJOR): number {
  const m = 69 + 12 * Math.log2(hz / 440);
  let best = Infinity;
  for (let c = Math.floor(m) - 1; c <= Math.ceil(m) + 1; c++) {
    if (key.includes(pitchClass(c))) best = Math.min(best, Math.abs(m - c) * 100);
  }
  return best;
}

describe('game sound effects are in C major', () => {
  const { notes, play } = recordingEngine();
  play('uiSwitch', (s) => [0, 1, 2, 3].forEach((i) => s.game.switchTo(i)));
  play('diveStart', (s) => s.game.diveStart());
  play('countdownTick', (s) => [3, 2, 1].forEach((i) => s.game.countdownTick(i, 'kernel')));
  play('roundOpen', (s) => s.game.roundOpen('kernel'));
  play('lowTimeTick', (s) => s.game.lowTimeTick('kernel'));
  play('reject', (s) => s.game.reject('kernel'));
  play('suggest', (s) => s.game.suggest('kernel'));
  play('bark', (s) => s.game.bark());
  play('unwind', (s) => s.game.unwind('kernel'));
  play('endOfDay', (s) => s.game.endOfDay());
  play('playMorph', (s) => s.answer.morph('kernel'));
  for (const rarity of ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic', 'error'] as const) play(`playRarity ${rarity}`, (s) => s.drawers.rarity(rarity));
  for (let i = 0; i < 20; i++) play('playDrawerError', (s) => s.drawers.error(i % 2 === 0));
  play('stackCrunch', (s) => s.game.stackCrunch('kernel'));
  play('crossing (default blip)', (s) => s.game.crossing('application'));
  for (const kind of ['mirror-flip', 'bitflip', 'mini-ghosts', 'hex-corrupt', 'cursor-blink'] as const) {
    play(`playTitleGlitch ${kind}`, (s) => s.game.titleGlitch(kind));
  }
  for (const beat of ['cell', 'tip', 'check', 'sag', 'deref', 'stamp', 'drop-back', 'drip', 'jitter', 'clash', 'ghost', 'comet', 'strike'] as const) {
    // Runs of beats walk their notes by `i`; the Heisenbug's ghosts pick at random, so play plenty.
    for (let i = 0; i < 40; i++) play(`nameBeat ${beat} ${i}`, (s) => s.answer.nameBeat({ beat, i, n: 40 }));
  }
  for (const beat of ['key', 'pull', 'code', 'enter', 'print', 'wipe', 'rise', 'land', 'split', 'settle', 'over', 'jump', 'light', 'up', 'flip', 'button', 'press', 'open', 'arrive'] as const) {
    for (let i = 0; i < 20; i++) play(`playIntro ${beat} ${i}`, (s) => s.game.intro(beat, i));
  }
  for (const tier of TIER_IDS) {
    play(`tier ${tier}`, (s) => s.answer.tier(tier, 'kernel'));
    for (const frames of [1, 3, 8, 13]) {
      play(`dive ${tier} ${frames}`, (s) => s.answer.dive(frames, tier, 'kernel', 900));
      play(`land ${tier} ${frames}`, (s) => s.answer.land(frames, tier, 'kernel'));
    }
  }

  it('records the sounds it checks (the recorder is wired up)', () => {
    expect(notes.length).toBeGreaterThan(150);
  });

  it('every note starts on C major (a deliberate detune aside)', () => {
    const off = notes.filter((n) => centsOffKey(n.hz) > 1).map((n) => `${n.sound}: ${n.hz.toFixed(2)} Hz`);
    expect(off).toEqual([]);
  });

  it('detunes are a chorus (10 cents at most), except the Race condition copy, half a semitone sharp', () => {
    const wide = notes.filter((n) => Math.abs(n.cents) > 10);
    expect(new Set(wide.map((n) => n.sound))).toEqual(new Set(['tier race']));
    for (const n of wide) expect(n.cents).toBe(51);
  });
});

describe('arrival flourishes are on C major pentatonic', () => {
  const { notes, play } = recordingEngine();
  for (const id of STACK_ORDER) {
    play(`arrival ${id}`, (s) => s.game.arrival(id));
  }

  it('records the sounds it checks', () => {
    expect(notes.length).toBeGreaterThan(100);
  });

  it('every note starts on C D E G or A', () => {
    const off = notes.filter((n) => centsOffKey(n.hz, C_PENTATONIC) > 1).map((n) => `${n.sound}: ${n.hz.toFixed(2)} Hz`);
    expect(off).toEqual([]);
  });
});
