---
kind: work
pinned: 2026-12-14
reviewed: 2026-12-14
size: session
wake: pin:achievements
---
# Difficulty levels (a shrinking watchdog, and more)

> owner, 2026-12-14: "this should be turned off by default and not have a toggle today, but pin the idea of
> difficulties for later as achievements etc. get built out"

Until 2026-12-14 Endless shortened the per-prompt watchdog with depth (30 s above userspace, 25 s to the VMM, 20 s to
microcode, 16 s below). It is now one `ANSWER_MS` (25 s) in every mode at every depth. A tightening clock is a
candidate for an opt-in difficulty, alongside whatever achievements reward (a "hard mode" badge, harder Endless).
`ModeRules.answerMs(depth)` still takes the depth, so a difficulty can bring the curve back without changing callers.
