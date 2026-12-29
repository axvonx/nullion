import { sound } from '#src/audio/sound';
import type { LayerId } from '#src/core/layers';
import type { FormId } from '#src/layers/types';
import { reducedMotion } from '#src/looks';
import { replay, setText } from './dom';
import { FORMS } from './forms';
import type { HudEls } from './hud-html';

/** Below this share of the answer time left, the watchdog goes into its low-time state. */
export const LOW_TIME = 0.25;
/** The reading phase types the call in at this many ms per character. */
const TYPE_MS = 28;

/** The panel with the prompt in it: the question typed out, the form the layer gives it, and the watchdog's bar. */
export class PromptPanel {
  form: FormId | undefined;
  /** The prompt line's identity (text + form); a new one restarts typing. */
  private shown = '';
  private lastLowSec = -1;

  constructor(private readonly els: Pick<HudEls, 'console' | 'caret' | 'plain' | 'watchdog' | 'secs'>) {}

  /** The next prompt is typed anew, even if it reads the same. */
  forget() {
    this.shown = '';
  }

  /** The seconds left are told from the start again. */
  rewind() {
    this.lastLowSec = -1;
  }

  /** Show the question in the current form, typed in over `elapsed` ms (all at once under reduced motion). */
  show(prompt: string, elapsed: number) {
    const form = this.form;
    if (!form) throw new Error('PromptPanel.show before the first update() picked a form');
    const view = FORMS[form];
    const key = `${form}|${prompt}`;
    if (key !== this.shown) {
      this.shown = key;
      setText(this.els.caret, view.caret());
      replay(this.els.plain, 'settle-in');
    }
    const n = reducedMotion() ? prompt.length : Math.max(0, Math.floor(elapsed / TYPE_MS));
    const typed = n >= prompt.length ? prompt : `${prompt.slice(0, n)}▌`;
    setText(this.els.plain, typed);
  }

  /** `stopped`: the world is frozen or hung by a reaction. */
  setForm(form: FormId, stopped: boolean) {
    const first = this.form === undefined;
    this.form = form;
    this.els.console.dataset.form = form;
    this.shown = '';
    // While the world is frozen/hung (WOMM's forced scroll), CSS pauses `.float` animations — starting `.morph`
    // then would freeze `.console` at its 0% `clip-path: inset(0 0 100% 0)` keyframe and hide "Unwind further".
    if (!first) {
      if (stopped) this.els.console.classList.remove('morph');
      else replay(this.els.console, 'morph');
    }
  }

  /**
   * Bar fill, low-time state and the seconds readout that only appears when time is short. `left` is the share of
   * the round's time left and `durationMs` the round's whole answer time. True in the low-time state.
   */
  setWatchdog(left: number, durationMs: number, timed: boolean, layer: LayerId): boolean {
    this.els.watchdog.style.transform = `scaleX(${left})`;
    const low = timed && left > 0 && left < LOW_TIME;
    this.els.watchdog.classList.toggle('low', low);
    this.els.console.classList.toggle('low', low);
    const lowSecs = low ? Math.ceil((left * durationMs) / 1000) : -1;
    if (lowSecs > 0 && lowSecs !== this.lastLowSec) {
      this.lastLowSec = lowSecs;
      sound.game.lowTimeTick(layer);
    } else if (!low) {
      this.lastLowSec = -1;
    }
    setText(this.els.secs, low ? `${lowSecs}s` : '');
    return low;
  }

  /** The card jolts and flashes red (only the flash, under reduced motion). */
  bark() {
    replay(this.els.console, 'bark');
    sound.game.bark();
  }
}
