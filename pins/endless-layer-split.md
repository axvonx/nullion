---
kind: work
pinned: 2026-12-05
reviewed: 2026-12-05
size: sweeping
---
# Build the decided Endless layer changes

> owner, 2026-12-05: "settle all outstanding reviews with the recommendations you've set, I agree on them"

Decided on the layers sheet (`design/layers/review-2026-12-03.md`, every `[x]` item), nothing built yet:

- **A1:** "Kernel Core" splits into five layers along one disk request: System call entry · Virtual file system ·
  Memory management · Block layer · Scheduler, then Interrupts. Two new modules (Virtual file system, Block layer);
  today's props move as the sheet's table says. Watch the risk the sheet names: bands of about 55 frames, so a Bit
  Flip jumps three layers.
- **B1:** a Microcode layer between the ME's MINIX kernel and Microarchitecture.
- **C1-C22:** the renames (text only: `src/core/layers.ts`, the Field Manual pages and `writing/` that name them).

The renames are the cheap part and can go first. The order in `ROADMAP.md` puts this ahead of the prop pools.
