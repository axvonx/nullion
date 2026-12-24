# Six props for Application

The owner has approved building four layers with props, critters and rolled days, Application first ("yes to all four, start with application"). Props are the part you make. The owner's rule (2026-12-24): a prop stays in its place and has no face; a critter has a face or limbs and does something.

Earlier directions from the owner that hold for props (their words): "props should never grow tiny, when too small, just make the model itself logically larger"; no props "overlapping on top of things to create impossible geometry"; collisions, clipping and connections must be fine; "no need for the dots and spikes".

**Make**, as three.js objects in the settled style of the pilot layers, one file `props3t/application.js`: `app-batterypack` (Power Brick), `app-launcher` (Exec Grid), `app-corkboard` (Pinboard), `app-odometer` (Progress Drum), `app-palette` (Theme Palette), `app-intercom` (Ping Box). Their pages are in `/Users/axvon/nullion/writing/manual/application/`, their 2D drawings in `/Users/axvon/nullion/src/layers/application.ts` (read only). Same thing, same idea, so a player who knows the 2D prop recognises it.

**Read first:** the head of `props3t-kit.js` (the interface), `props3t/runtime.js` and `props3t/ring-1.js` (settled examples), "Props and critters" in `SETTLED.md`, `tools/props/README.md` (the tools), and the scene `scenes/application/z4-3t.js` (version id `application/z4-3t`; do not edit it). Work in `F = /Users/axvon/nullion/.lavish/fidelity`.

**Seats:** `props3t/application.critters.js` already calls `P3.seat` for this version, and it may be called only once per version. Put yours in `P3.PROP_SEATS = { 'application/z4-3t': [ ... ] }` in your file; while you test, use a temporary copy of the build where you like, but leave `application.critters.js` as it is: the coordinator joins them. Give 5 or 6 seats where such a thing can logically stand, hang or be fixed in this alpine station (wall, floor, table, post), plus a seat for each prop seen alone.

**Leave room:** critters will stand on the pavement in the front third of the picture and are the stars. Keep props to the buildings, the kerb and the edges; the middle (x 128 to 172 of 300) stays empty. Another person is adding the trash bin, bell, loading ring and a wall screen: leave the pavement by the left lamp post and one wall spot on the right building free for them.

**Checks:** `pp.sh application <day> <id> <outdir>` for each prop alone and for days 1 to 4; look at the pictures yourself; `sheet.mjs` from all sides: nothing loose, nothing clipping; each prop recognisable at the picture's own size (300 x 170). Your own test outputs go to `tools/props/work/app-props/`. All headless Chrome only through `tools/props/slot.sh`; never run Blender; write only in the places named here; stop what you start.

Report briefly: what each is, where it sits, what is still weak.
