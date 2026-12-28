---
kind: work
pinned: 2026-12-28
reviewed: 2026-12-28
size: sweeping
wake: when: nullion moves into its beta stages
---
# Remove the old 2D critters from the Card Catalog, and everything else 2D

> owner, 2026-12-28: "also, the card catalog still holds old 2D critters, slate this to be removed with a pin, in
> addition to everything else 2D related once nullion moves into beta stages, but that's for later"

Their example is Cipher Sentinel (Firmware): a flat screen drawing over the room's picture. No 3D room holds it, but a
page the player has already logged stays listed (`isListed` in `src/game/manual-book.ts`, `docs/field-manual.md`).

To settle when it wakes: what happens to such pages in players' saves; what a browser without WebGL gets, which today is
the 2D world and the flat cabinet (`src/ui/manual/cabinet.ts`); and True Endless, debug only, which is drawn only in 2D
(`docs/world.md`). `pins/world-redraft-void-process.md` redraws that 2D world, so it may fall away with it.
