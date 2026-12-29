import { sound } from '#src/audio/sound';
import { AGAIN, HEAVES, KNOCKS, SLAM, STILL } from '#src/game/stuck';

/** Two bursts of the locked closet's rattle, cut where it is quiet, and how loud each heave's is. */
const RATTLES = [{ from: 0.035, dur: 0.17 }, { from: 0.37, dur: 0.09 }] as const, EFFORT = [0.5, 0.7, 0.9] as const;
/** A drawer beginning to slide. */
const SCRAPE = { from: 0.06, dur: 0.1475 } as const;
/** The slam in its recording, just before it hits. */
const SHUTS = { from: 0.5, lead: 0.008 } as const;

/** A drawer that will not open (game/stuck.ts): at each heave it scrapes out and rattles, it knocks as it shakes, and slams home. */
export function playStuck(pan: number, still: boolean): void {
  if (still) {
    sound.drawers.play('locked', { ...RATTLES[0], pan, gap: 0 });
    sound.drawers.play('wood', { wait: STILL.secs, gain: 0.7, pan, gap: 0 });
    return;
  }
  HEAVES.forEach(({ at }, i) => {
    sound.drawers.play('open2', { ...SCRAPE, wait: at - HEAVES[0].at, gain: 1.8 * EFFORT[i]!, pan, gap: 0 });
    sound.drawers.play('locked', { ...RATTLES[i % 2]!, wait: at, gain: EFFORT[i]!, pan, gap: 0 });
  });
  KNOCKS.forEach(({ at, hard }, i) => sound.drawers.play(i % 2 ? 'wood' : 'wood2', { wait: at, gain: 0.15 + 0.35 * hard, rate: 1.15 - 0.2 * hard, pan, gap: 0 }));
  sound.drawers.play('shut', { from: SHUTS.from, wait: SLAM - SHUTS.lead, gain: 1.5, pan, gap: 0 });
  sound.drawers.play('wood2', { wait: SLAM, gain: 1.2, rate: 0.62, pan, gap: 0 });
  sound.drawers.play('wood', { wait: AGAIN, gain: 0.25, rate: 0.85, pan, gap: 0 });
}
