---
kind: work
pinned: 2026-12-21
reviewed: 2026-12-21
size: sweeping
wake: when: the first new 3D layer is in the game
---
# Sound for each layer, once its new visuals land

> owner, 2026-12-21: "we should probably hold it till visuals land and then build around visuals, with notes on
> inspiration/sources/etc. being stated upfront so there is audio direction instead of 'random noises'"

A layer's sound starts when its new visuals are accepted and in the game, not when all 34 are (owner, 2026-12-21).
Firmware's vault door is the pilot: one layer finished completely, at most two directions, approved by ear in the real
game before the next. The direction, the steps and a card per accepted layer are in `docs/sound-direction.md`; add a card
whenever another layer is accepted.

This replaces the pin `prop-sounds` (2026-12-06, "props that make sounds"): props are now part of their layer's sound.
Carried over from it: a visible cause, the 1.8 s world-sound limit, ringing out on the bus, and a sound cue from the prop.
Engine work it will need: a hook for a prop's one-off moment (only hums and set-piece events exist), and clock
ticks outside the 1.8 s limit.
