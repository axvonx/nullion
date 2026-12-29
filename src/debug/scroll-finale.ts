import { rulesFor } from '#src/core/modes';
import { sameShape, store } from '#src/storage';

/**
 * Debug build only: scrolling to the bottom of Endless in scroll-only mode plays the Singularity finale, the same way
 * the Events button does (a run of real bank answers simulated down to the Landauer hole, so the finale has frames
 * and answers to show). Without this, scrolling never gets there: scroll-only mode stops at Endless's maximum depth
 * plus the scroll cap's extra (2,560), short of the hole's centre (`ENDLESS_SINGULARITY_DEPTH`, 2,562), and it never
 * runs the answering loop that starts the finale in play.
 */
const saved = store.live('scrollFinale', sameShape({ on: true }), { on: true });
/** How close to the scroll cap counts as the end: the camera eases toward the cap and never quite lands on it. */
const NEAR_END = 3;
/** Scrolling back up this far arms the trigger again. */
const REARM = 40;

export const scrollFinale = {
  isOn: () => saved.get().on,
  set: (on: boolean) => saved.set({ on }),
  /** The depth that counts as the end of Endless's scroll. */
  endDepth: () => rulesFor('endless').maxDepth + rulesFor('endless').scroll.capExtra - NEAR_END,
  /**
   * Watch the camera every frame. `active` says whether scrolling is what moves it (scroll-only mode in Endless);
   * `play` is the Events button's finale. Fires once per arrival at the end.
   */
  watch(o: { depth: () => number; active: () => boolean; play: () => void }) {
    const end = scrollFinale.endDepth();
    let armed = true;
    const step = () => {
      const d = o.depth();
      if (d < end - REARM) armed = true;
      else if (armed && d >= end && saved.get().on && o.active()) {
        armed = false;
        o.play();
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  },
};
