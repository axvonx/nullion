---
kind: work
pinned: 2026-12-03
reviewed: 2026-12-03
size: session
wake: woke: 2026-12-06 the tier icons and name effects are in src/ui/reveal.ts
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
- in C major from C5 like every game sound effect (`N`/`N4` in `src/audio/sound.ts`; the key test checks it);
- it ducks the hum (there is no bed any more).

> owner, 2026-12-06 (SFX revision): yes to "the in-world tier reaction keeps the music, and the reveal gets light
> foley synced to its icon and name effect". Draft it in the SFX lab (`.lavish/sfx-lab/`) before it ships.

It also has to sit with what already plays: the tier reaction sounds in `src/audio/sound.ts`, including WOMM's
18-step fake-out crescendo and Bit Flip's inversion chord. Decide which sound leads at each moment so the two don't
double up.
