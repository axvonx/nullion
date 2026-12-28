import { describe, expect, it } from 'vitest';
import { ALL_LAYER_IDS } from '../core/layers';
import { TIER_IDS } from '../core/tiers';
import { C_MAJOR, C_PENTATONIC, pitchClass } from './tonal';
import { SoundEngine, type FmVoiceOpts, type VoiceOpts } from './sound';

/**
 * The game's sound effects are in C major (docs/sound.md, "Tonal map"; owner 2026-12-06): every note a player or
 * answer sound plays starts on a note of C major. Glides may end between notes; a thud's drop and the Bit Flip / WOMM
 * climb are marked `unkeyed` and exempt. The layers' own world sounds (critters, foley, setpieces, crossings) and the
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
  const e = engine as unknown as Record<string, unknown>;
  e.ctx = { currentTime: 0, state: 'running', sampleRate: 44100 };
  e.voice = (_ctx: unknown, o: VoiceOpts) => {
    if (!o.unkeyed) notes.push({ sound: current, hz: o.freq, cents: o.detune ?? 0 });
  };
  e.fmVoice = (_ctx: unknown, o: FmVoiceOpts) => notes.push({ sound: current, hz: o.carrierHz, cents: o.detune ?? 0 });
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
  play('uiSwitch', (s) => [0, 1, 2, 3].forEach((i) => s.uiSwitch(i)));
  play('diveStart', (s) => s.diveStart());
  play('countdownTick', (s) => [3, 2, 1].forEach((i) => s.countdownTick(i, 'kernel')));
  play('roundOpen', (s) => s.roundOpen('kernel'));
  play('lowTimeTick', (s) => s.lowTimeTick('kernel'));
  play('reject', (s) => s.reject('kernel'));
  play('suggest', (s) => s.suggest('kernel'));
  play('bark', (s) => s.bark());
  play('unwind', (s) => s.unwind('kernel'));
  play('endOfDay', (s) => s.endOfDay());
  play('playMorph', (s) => s.playMorph('kernel'));
  for (const rarity of ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic', 'error'] as const) play(`playRarity ${rarity}`, (s) => s.playRarity(rarity));
  for (let i = 0; i < 20; i++) play('playDrawerError', (s) => s.playDrawerError(i % 2 === 0));
  play('stackCrunch', (s) => s.stackCrunch('kernel'));
  play('playLayerCross (default blip)', (s) => s.playLayerCross('application'));
  for (const kind of ['mirror-flip', 'bitflip', 'mini-ghosts', 'hex-corrupt', 'cursor-blink'] as const) {
    play(`playTitleGlitch ${kind}`, (s) => s.playTitleGlitch(kind));
  }
  for (const beat of ['cell', 'tip', 'check', 'sag', 'deref', 'stamp', 'drop-back', 'drip', 'jitter', 'clash', 'ghost', 'comet', 'strike'] as const) {
    // Runs of beats walk their notes by `i`; the Heisenbug's ghosts pick at random, so play plenty.
    for (let i = 0; i < 40; i++) play(`playNameBeat ${beat} ${i}`, (s) => s.playNameBeat({ beat, i, n: 40 }));
  }
  for (const beat of ['key', 'pull', 'code', 'enter', 'print', 'wipe', 'rise', 'land', 'split', 'settle', 'over', 'jump', 'light', 'up', 'flip', 'button', 'press', 'open', 'arrive'] as const) {
    for (let i = 0; i < 20; i++) play(`playIntro ${beat} ${i}`, (s) => s.playIntro(beat, i));
  }
  for (const tier of TIER_IDS) {
    play(`playTier ${tier}`, (s) => s.playTier(tier, 'kernel'));
    for (const frames of [1, 3, 8, 13]) {
      play(`playDive ${tier} ${frames}`, (s) => s.playDive(frames, tier, 'kernel', 900));
      play(`playLand ${tier} ${frames}`, (s) => s.playLand(frames, tier, 'kernel'));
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
    expect(new Set(wide.map((n) => n.sound))).toEqual(new Set(['playTier race']));
    for (const n of wide) expect(n.cents).toBe(51);
  });
});

describe('critter calls and arrival flourishes are on C major pentatonic', () => {
  const { notes, play } = recordingEngine();
  for (const id of ALL_LAYER_IDS) {
    play(`playCritter ${id}`, (s) => s.playCritter(id, 0.2));
    play(`playArrival ${id}`, (s) => s.playArrival(id));
  }

  it('records the sounds it checks', () => {
    expect(notes.length).toBeGreaterThan(100);
  });

  it('every note starts on C D E G or A', () => {
    const off = notes.filter((n) => centsOffKey(n.hz, C_PENTATONIC) > 1).map((n) => `${n.sound}: ${n.hz.toFixed(2)} Hz`);
    expect(off).toEqual([]);
  });
});
