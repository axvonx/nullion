import { describe, expect, it, vi } from 'vitest';
import { ALL_LAYER_IDS } from '../core/layers';
import { TIER_IDS } from '../core/tiers';
import { LAYER_ART } from '../layers';
import { SoundEngine, arrivalNotes, encodeWav, normalizeVolume } from './sound';

function makeMockAudioContext() {
  let oscCount = 0;
  let noiseCount = 0;
  let pannerCount = 0;
  let shaperCount = 0;
  let stopped = 0;
  const targets: number[][] = [];
  const gains: { value: number; first: null | [number, number] }[] = [];
  const param = () => ({
    setValueAtTime() {},
    setTargetAtTime(...args: number[]) {
      targets.push(args);
    },
    linearRampToValueAtTime() {},
    exponentialRampToValueAtTime() {},
    cancelScheduledValues() {},
  });
  class MockAudioContext {
    currentTime = 0;
    sampleRate = 44100;
    state = 'running';
    destination = {};
    resume() {
      this.state = 'running';
      return Promise.resolve();
    }
    suspend() {
      this.state = 'suspended';
      return Promise.resolve();
    }
    createGain() {
      // As in Web Audio: a gain param holds 1 until its first automation event (recorded for the starts-silent test).
      const gain = {
        ...param(),
        value: 1,
        first: null as null | [number, number],
        setValueAtTime(v: number, at: number) {
          gain.first ??= [v, at];
        },
      };
      gains.push(gain);
      return { gain, connect() {} };
    }
    createConvolver() {
      return { buffer: null, connect() {} };
    }
    createDelay() {
      return { delayTime: param(), connect() {} };
    }
    createWaveShaper() {
      shaperCount++;
      return { curve: null, oversample: 'none', connect() {} };
    }
    createStereoPanner() {
      pannerCount++;
      return { pan: param(), connect() {} };
    }
    createDynamicsCompressor() {
      return {
        threshold: param(),
        knee: param(),
        ratio: param(),
        attack: param(),
        release: param(),
        connect() {},
      };
    }
    createPeriodicWave() {
      return {};
    }
    createBiquadFilter() {
      return { type: 'lowpass', frequency: param(), Q: param(), connect() {} };
    }
    createOscillator() {
      oscCount++;
      return {
        type: 'square',
        frequency: param(),
        detune: param(),
        setPeriodicWave() {},
        connect() {},
        start() {},
        stop() {
          stopped++;
        },
      };
    }
    createBuffer(ch: number, len: number) {
      const channels = Array.from({ length: ch }, () => new Float32Array(len));
      return { numberOfChannels: ch, length: len, sampleRate: 44100, getChannelData: (i: number) => channels[i]! };
    }
    createBufferSource() {
      noiseCount++;
      return {
        buffer: null,
        loop: false,
        connect() {},
        start() {},
        stop() {
          stopped++;
        },
      };
    }
  }
  return { MockAudioContext, targets, gains, counts: () => ({ oscCount, noiseCount, pannerCount, shaperCount, stopped }) };
}

describe('sound engine', () => {
  it('maps all 29 Daily & Endless layers to valid timbres', () => {
    for (const id of ALL_LAYER_IDS) {
      const tm = LAYER_ART[id].sound.timbre;
      expect(tm.gainScale).toBeGreaterThan(0);
    }
    expect(LAYER_ART.application.sound.timbre.wave).toBe('triangle');
    expect(LAYER_ART.kernel.sound.timbre.wave).toBe('pulse12');
    expect(LAYER_ART['ring-3'].sound.timbre.short).toBe(true);
    expect(LAYER_ART.landauer.sound.timbre.wave).toBe('sine');
  });

  it('plays no bed by itself; a humming thing on screen plays its layer\'s voices (voice and twin) until it leaves', () => {
    const { MockAudioContext, counts } = makeMockAudioContext();
    const prevWin = globalThis.window;
    (globalThis as unknown as { window: { AudioContext: unknown } }).window = { AudioContext: MockAudioContext };
    try {
      const engine = new SoundEngine();
      engine.unlock();
      engine.setLayer('kernel');
      expect(counts().oscCount).toBe(0);
      const at = { layer: 'kernel' as const, pan: -0.4, level: 0.8, distance: 0.2 };
      engine.setHum(at);
      const voices = 2 * LAYER_ART.kernel.sound.drones.length;
      expect(counts().oscCount).toBe(voices);
      engine.setHum({ ...at, level: 0.3, distance: 0.5 }); // the same thing moving: no new voices
      expect(counts().oscCount).toBe(voices);
      const stoppedBefore = counts().stopped;
      engine.setHum(null);
      expect(counts().stopped - stoppedBefore).toBe(voices);
      engine.setHum({ ...at, layer: 'ring-2' }); // frozen and silent
      expect(counts().oscCount).toBe(voices);
      engine.setMode('sfx'); // SFX only: no hum
      engine.setHum(at);
      expect(counts().oscCount).toBe(voices);
    } finally {
      (globalThis as unknown as { window: unknown }).window = prevWin;
    }
  });

  it('arrival flourish: six of the layer\'s own sounds within 2 s, none on a frozen layer, cut by the next answer', () => {
    const notes = arrivalNotes('application');
    expect(notes).toHaveLength(6);
    expect(notes.at(-1)!.at).toBeLessThan(2);
    for (const n of notes) expect(['critter', 'foley', 'setpiece', 'cross']).toContain(n.kind);
    expect(arrivalNotes('ring-2')).toEqual([]);
    const { MockAudioContext, counts } = makeMockAudioContext();
    const prevWin = globalThis.window;
    (globalThis as unknown as { window: { AudioContext: unknown } }).window = { AudioContext: MockAudioContext };
    try {
      const engine = new SoundEngine();
      engine.unlock();
      engine.playArrival('application');
      const started = counts().oscCount + counts().noiseCount;
      expect(started).toBeGreaterThan(0);
      const before = counts().stopped;
      engine.stopReactions();
      expect(counts().stopped - before).toBeGreaterThanOrEqual(started);
    } finally {
      (globalThis as unknown as { window: unknown }).window = prevWin;
    }
  });

  it('goes fully silent in the background (tab hidden or window unfocused) and comes back with the page', () => {
    const { MockAudioContext, counts } = makeMockAudioContext();
    const prevWin = globalThis.window;
    (globalThis as unknown as { window: { AudioContext: unknown } }).window = { AudioContext: MockAudioContext };
    try {
      const engine = new SoundEngine();
      engine.unlock();
      engine.playTier('bitflip', 'kernel');
      const before = counts().oscCount;
      expect(before).toBeGreaterThan(0);
      const ctx = (engine as unknown as { ctx: { state: string } }).ctx;
      engine.setBackground(true);
      expect(ctx.state).toBe('suspended');
      engine.unlock(); // a stray gesture or timer while away never wakes it
      engine.playTier('bitflip', 'kernel');
      engine.roundOpen('kernel');
      expect(ctx.state).toBe('suspended');
      expect(counts().oscCount).toBe(before);
      engine.setBackground(false);
      expect(ctx.state).toBe('running');
      engine.playTier('bitflip', 'kernel');
      expect(counts().oscCount).toBeGreaterThan(before);
    } finally {
      (globalThis as unknown as { window: unknown }).window = prevWin;
    }
  });

  describe('built while the game loads (docs/sound.md)', () => {
    /** A page nobody has touched yet; `made` lists the contexts the engine made. */
    const untouched = (run: (engine: SoundEngine, made: { state: string }[], work: () => number, touch: () => void) => void) => {
      const { MockAudioContext, counts } = makeMockAudioContext();
      const made: { state: string }[] = [];
      let convolvers = 0;
      class Counted extends MockAudioContext {
        constructor() {
          super();
          made.push(this);
        }
        override createConvolver() {
          convolvers++;
          return super.createConvolver();
        }
      }
      const userActivation = { hasBeenActive: false };
      vi.stubGlobal('window', { AudioContext: Counted });
      vi.stubGlobal('navigator', { userActivation });
      try {
        run(new SoundEngine(), made, () => convolvers + counts().oscCount + counts().noiseCount, () => (userActivation.hasBeenActive = true));
      } finally {
        vi.unstubAllGlobals();
      }
    };

    it('stands asleep, and the first touch wakes that one: neither it nor the reverbs are built in the middle of play', () =>
      untouched((engine, made, _work, touch) => {
        engine.prepare();
        expect(made.map((c) => c.state)).toEqual(['suspended']); // even where the browser would let it sound at once
        const inner = engine as unknown as { worldBus: unknown; noiseBuf: unknown };
        const { worldBus, noiseBuf } = inner;
        expect(worldBus).toBeTruthy();
        expect(noiseBuf).toBeTruthy();
        touch();
        engine.unlock();
        engine.playTier('bitflip', 'kernel');
        expect(made.map((c) => c.state)).toEqual(['running']);
        expect(inner.worldBus).toBe(worldBus);
        expect(inner.noiseBuf).toBe(noiseBuf);
      }));

    it('plays nothing before the first touch: it would all pile up on the stopped clock and burst out at once', () =>
      untouched((engine, made, work) => {
        engine.prepare();
        const before = work();
        engine.uiClick();
        engine.playTier('bitflip', 'kernel');
        engine.roundOpen('kernel');
        engine.playIntro('key', 0);
        expect(work()).toBe(before);
        expect(made[0]!.state).toBe('suspended');
      }));

    it('is not built at all with sound off', () =>
      untouched((engine, made) => {
        engine.setMode('off');
        engine.prepare();
        expect(made).toEqual([]);
      }));
  });

  it('one-shot voices start silent: no gain sits at 1 until an envelope that starts later (a sample would leak)', () => {
    // A gain node holds 1 until its first automation event, and a source started between two samples can put one sample
    // out before that event: a full-level click on a highpass noise burst, measured in about 1 in 200 renders (2026-12-18).
    const { MockAudioContext, gains } = makeMockAudioContext();
    const prevWin = globalThis.window;
    (globalThis as unknown as { window: { AudioContext: unknown } }).window = { AudioContext: MockAudioContext };
    try {
      const engine = new SoundEngine();
      engine.unlock();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const E = engine as any;
      const ctx = E.ensureCtx();
      expect(ctx).toBeTruthy();
      const kit = E.kit(ctx);
      const before = gains.length;
      kit.voice({ freq: 440, at: 0.5, dur: 0.1 });
      kit.voice({ freq: 440, at: 0.5, dur: 0.3, swell: true });
      kit.fmVoice({ carrierHz: 440, modRatio: 2, modIndex: 300, at: 0.5, dur: 0.2 });
      kit.noiseBurst({ at: 0.5, dur: 0.01, filterHz: 4000, type: 'highpass' });
      const later = gains.slice(before).filter((g) => g.first && g.first[1] > ctx.currentTime);
      expect(later.length).toBeGreaterThanOrEqual(5);
      for (const g of later) expect(g.value, `a gain first automated at ${g.first![1]} s to ${g.first![0]}`).toBe(g.first![0]);
    } finally {
      (globalThis as unknown as { window: unknown }).window = prevWin;
    }
  });

  it('safely no-ops when AudioContext is unavailable', () => {
    const engine = new SoundEngine();
    expect(() => {
      engine.unlock();
      engine.diveStart();
      engine.countdownTick(3, 'application');
      engine.roundOpen('application');
      engine.reject('application');
      engine.playTier('bitflip', 'kernel');
      engine.playLayerCross('firmware');
      engine.stopReactions();
    }).not.toThrow();
  });

  it('schedules tones for every tier and layer crossing when enabled, and silences when muted', () => {
    const { MockAudioContext, counts } = makeMockAudioContext();
    const prevWin = globalThis.window;
    (globalThis as unknown as { window: { AudioContext: unknown } }).window = { AudioContext: MockAudioContext };
    try {
      const engine = new SoundEngine();
      engine.diveStart();
      engine.countdownTick(3, 'application');
      engine.roundOpen('application');
      engine.lowTimeTick('kernel');
      engine.reject('kernel');
      engine.suggest('kernel');
      engine.bark();
      engine.unwind('firmware');
      engine.endOfDay();
      for (const tier of TIER_IDS) {
        engine.playTier(tier, 'kernel');
        engine.playDive(tier === 'bitflip' ? 13 : 1, tier, 'kernel', 1000);
        engine.playLand(tier === 'bitflip' ? 13 : 1, tier, 'kernel');
      }
      engine.playMorph('kernel');
      engine.setVolume(4);
      engine.setVolume('high');
      expect(normalizeVolume('low')).toBe(1);
      expect(normalizeVolume('medium')).toBe(3);
      expect(normalizeVolume('high')).toBe(4);
      expect(normalizeVolume(2)).toBe(2);
      engine.uiClick();
      engine.uiSwitch(2);
      engine.playTitleGlitch('mirror-flip');
      engine.playTitleGlitch('bitflip');
      engine.playTitleGlitch('mini-ghosts');
      engine.playAmbientEvent('kernel');
      engine.setAmbienceFrozen(true);
      engine.setAmbienceFrozen(false);
      for (const id of ALL_LAYER_IDS) {
        engine.playLayerCross(id);
        engine.playCritter(id, -0.4);
        engine.playCritterExit(id, 0.3);
      }

      const afterPlay = counts();
      expect(afterPlay.oscCount).toBeGreaterThan(40);
      expect(afterPlay.noiseCount).toBeGreaterThan(0);
      expect(afterPlay.pannerCount).toBeGreaterThan(0);
      expect(afterPlay.shaperCount).toBeGreaterThan(0);

      // SFX-only mode keeps SFX working while disabling ambience.
      engine.setMode('sfx');
      const beforeSfx = counts().oscCount;
      engine.unwind('application');
      expect(counts().oscCount).toBeGreaterThan(beforeSfx);

      // Muting stops active reaction nodes and prevents further scheduling.
      engine.setMode('off');
      const beforeMuted = counts().oscCount;
      engine.playTier('bitflip', 'kernel');
      engine.playLayerCross('firmware');
      expect(counts().oscCount).toBe(beforeMuted);
    } finally {
      (globalThis as unknown as { window: unknown }).window = prevWin;
    }
  });

  it('encodes an AudioBuffer into a valid 16-bit PCM WAV Blob', async () => {
    const ch0 = new Float32Array([0, 0.5, -0.5, 1]);
    const ch1 = new Float32Array([0, -0.5, 0.5, -1]);
    const fakeBuf = {
      numberOfChannels: 2,
      length: 4,
      sampleRate: 44100,
      getChannelData: (i: number) => (i === 0 ? ch0 : ch1),
    } as unknown as AudioBuffer;
    const blob = encodeWav(fakeBuf);
    expect(blob.type).toBe('audio/wav');
    // 44-byte WAV header + 4 samples * 2 channels * 2 bytes = 60 bytes
    expect(blob.size).toBe(60);
  });
});
