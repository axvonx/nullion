---
kind: work
pinned: 2026-11-28
reviewed: 2026-11-28
size: session
wake: pin:achievements
---
# Past runs as tape cartridges

> owner, 2026-11-28: "pin the ability to see cards for old runs, since that would be a part of achievements + user
> stuff … with saved runs being a user profile thing (and note in the pin that some indicator would be useful, like
> every run becoming a tape drive or floppy, although floppy indicates verb 'save' modifiable, not permanent records,
> and then animating itself into the user profile icon)"

Seeing the end cards of old Endless runs belongs to achievements and the user profile, not the run save (which holds
one run in progress). Indicator idea: each finished run becomes a **tape cartridge** (a permanent record; a floppy
reads as "save", which can be changed) that animates itself into the user profile icon.

Known since: every finished run leaves a compact record (`nullion.endless.runs`, `docs/modes.md`, 2026-12-03). It
holds counts, not the answers, so it can back achievements but cannot redraw an old end card: showing old cards
needs the record to keep the answers too (a save-format change, so a minor bump).

Moved from `docs/decisions.md` ("Past runs and the user profile") on 2026-12-03.
