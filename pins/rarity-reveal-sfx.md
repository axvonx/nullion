---
kind: work
pinned: 2026-12-03
reviewed: 2026-12-03
size: session
wake: when: the R2 rarity icons and the tier-name text effects are being built into the reveal
---
# Rarity SFX for the unwind, synced to the new rarity visuals

> owner, 2026-12-03: "make a pin to consider different audio designs for their SFX, inspired by our docs and convos
> about audio design directions and themes to keep them consistent across the board, this will be for the actual
> unwinding in game and nowhere else, ideally synchronized to visuals."

The achievements design session (2026-12-03) settled new rarity visuals: R2 icons that act out their bug (an index
one past the end, a smug desktop with a sheen, a list walking off into a 0 and SIGSEGV, dripping RAM, a cursor
splitting in two, a bug that's never under the glass, a 1 striking memory cells) and a matching text effect on the
reveal's tier name for each tier. The review page is local and gitignored: `.lavish/achievements/achievements.html`.

This pin is for a sound for each of those, and **only in the unwind** (the reveal after an answer). Achievement
toasts, menus and tooltips stay silent or use the UI clicks. To decide: one cue per tier, timed to its icon and text
frames (the drip, the SIGSEGV stamp and fall, the comet's impact). Keep it inside `docs/sound.md`'s language:
- a "game answers" trigger, so its weight scales with the tier (a tick for Off-by-one, an event for Bit Flip);
- pitched to the current layer's root in C minor (`src/audio/tonal.ts`);
- it ducks the bed.

It also has to sit with what already plays: the tier reaction sounds in `src/audio/sound.ts`, including WOMM's
18-step fake-out crescendo and Bit Flip's inversion chord. Decide which sound leads at each moment so the two don't
double up.
