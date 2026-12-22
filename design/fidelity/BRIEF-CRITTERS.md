# Brief: the game's critters in 3D, for your layers (nullion fidelity, critters batch)

**Owner's direction (verbatim, 2026-12-22):**
- "also add critters to this prototype. ring -1 I think already has critters as the little moving guys like [the scene's
  3D wisps], so make those props in the form of critters and add more elsewhere"
- "critters look great" (the pilot: Runtime's Heap Hoppers, Kernel's Thread-Bots, Ring −1's Mirror-Wisps and visitors)
- "certain models seem to have clipping issues and such. resolve those and make sure to check that before presenting new ones"
- "let's plan out making all the critters and their layer variants with probably ~10 subagents"

F = /Users/axvon/nullion/.lavish/fidelity, T = F/tools/props (the check tools; README.md there). Your layers and your
work folder (T/work/a<N>/) are named at the end of the message that sent you this brief.

## What a critter is here
The game's own critter species for the layer, rebuilt in 3D, never a new creature: `src/layers/<layer>.ts` → `critters`
(motions, count, `draw` = the 2D sprite: shape, colours, variants by `variant`; `alt` = its rare alternate species), its
Field Manual entry (`writing/manual/<layer>/crit-*.md`: the description and sightings), the motion types in
`src/render/motion.ts`, how critters move in `src/render/critters.ts`. Keep the species' identity: silhouette, colours
(its variants), its way of moving. A sublayer whose `critters` spreads a parent's (`...kernel.critters`) shows the
parent's species.

## The pilot to copy from (read these first)
- `F/props3t-kit.js` header: `P3.def`, `P3.seat`, routes (`mount: 'roam'`, `count`, `path(t)`, `only`, `prefer`), `rare`.
- `F/props3t/kernel.critters.js` (Thread-Bots: zip and perch, three colour variants, routes kept clear of the props'
  seats), `F/props3t/runtime.critters.js` (Heap Hoppers: hop and perch on prop tops), `F/props3t/ring-1.critters.js`
  (Mirror-Wisps, plus the Drivers beetle and Firmware sentinel as visitors; interleaved routes; a load-time clearance check).
- Where the scene calls the kit: `F/scenes/kernel/z6-3t.js` (search `P3.furnish`), and how Ring −1 hides its own built-in
  critters in props mode (`F/scenes/ring-1/z3t.js`, search `SP_MODE`).

## What to write
1. `F/props3t/<layer>.critters.js` per layer. A layer with no `props3t/<layer>.js` (all of yours) declares its routes
   with `P3.seat('<version id>', [routes])`; the version id is the layer's accepted version in `F/grade.js` `SETTLED`
   (e.g. `kernel-mm/z3t`). One route per individual: count 3 needs 3 routes.
2. In the layer's accepted scene file (`F/scenes/<version id>.js`), only: the one guarded line
   `if (window.SP_MODE === 'props') P3.furnish('<version id>', scene, camera, t, { K, PAL, R })` in its paint before
   `K.frame` (copy the Kernel/Runtime form; call `scene.updateMatrixWorld()` first if the scene moves groups), and, if the
   scene draws its own critters, hide them when `window.SP_MODE === 'props'`. Nothing else in the scene changes:
   the set piece is accepted.
3. A species shown in more than one layer (a parent's critter in its sublayers, a visitor) is built once in
   `F/props3t/species/<species>.js` (build.py loads that folder first), exporting its build for each layer's def; each
   layer still has its own def (its own id, e.g. `crit-threadbot@kernel-mm`, `game:` the Field Manual name) and routes.

## Hard checks before you report (look at every image yourself)
1. **Models:** no clipping, no floating parts, nothing missing from any angle. Contact sheet per species:
   `cd $F && python3 -I build.py --props3t --only <layer> --out $T/work/a<N>/p.html >/dev/null`, then
   `cd $T && ./slot.sh node sheet.mjs work/a<N>/p.html work/a<N>/s.png <layer> 1 <critter id>`
   → `work/a<N>/s-<layer>.png` (7 views). Must print `"errors":[]`.
2. **Routes:** a critter never passes through the set, a prop or another critter, never floats (feet on what it walks),
   never goes behind the camera, and stays mostly in view, for the whole loop. Interleave routes so the mix's consecutive
   routes don't all land on one species (the Ring −1 lesson). Throw at load if a route breaks a clearance you can compute
   (Ring −1's `checkRoutes` pattern).
3. **Page:** `$T/pp.sh <layer> <day> '' $T/work/a<N>` for days 1–3 prints `"errors":[]` and writes the card and view PNGs.
4. **Look:** the critter reads in the 300 × 170 frame from the accepted camera ("logically larger" is fine: Ring −1's wisp
   is 1.9 m); with the settled visibility (thin outline, bloom) it stands apart from the set piece.

## Rules
- Headless Chrome only through `$T/slot.sh` (4 slots, shared with nine other agents; always `--mute-audio`, which
  the tools already pass). No Blender. A 16 GB machine.
- Edit only your layers' files named above and your work folder. Not `props3t-kit.js`, `props3t-fx.js`, `page.js`,
  `three/kit.js`, `build.py`, other layers' files (agent 11 alone: the bridge lines named below): report what you need instead.
- Fail loudly: throw on a bad route or missing ramp, never a silent fallback. No git.
- Keep each layer's mood; don't converge looks across layers.
- Watch for reversed lathe outlines (a LatheGeometry profile drawn the wrong way shows inside-out: the Kernel lesson).

## Coordinator's reading (depart from it if you have something better)
- Colours (owner chose, 2026-12-22: "Give each scene a small critter ramp so critters keep the game’s colours"): add
  ONE band named `critter` to your layer's scene palette, holding ramps built from the game sprite's own colours (each
  variant's colour as a short dark-to-light ramp), used only by critters; nothing in the set piece uses it, so the accepted
  look doesn't change. This is the one other edit allowed in the scene file. If the palette is already at its 32 bands,
  add the ramps to an existing band instead and say which. Check the set piece's card before and after looks the same.
- Rare alternate species (owner chose: "Build them as their own species, out on about 1 day in 3, always viewable alone"):
  a layer whose `critters` has `alt` gets a second def with `rare: 3` (props3t-kit.js header), the alternate's own
  count, motion and routes; its Field Manual name is in the alt's comment or its manual entry if one exists.
- Sizes: start near the pilot's (0.7–0.9 m for ground critters at Kernel/Runtime depths) and adjust until it reads.

## The Libraries bridge (agent 11 only)
Libraries' accepted version `libraries/y` (built on `libraries/a2` → `libraries/a`) is not three.js: `F/engine.js`
is a small deferred renderer (a `Frame` of per-pixel depth, normal, ramp id, tone, spec; a light pass; a palette snap),
and `F/scenes/libraries/a.js` casts each pixel from a pinhole camera at the origin looking down +Z, X right, Y DOWN,
vanishing point (G.vx, G.vy), focal G.f px, `F.depth = Z / G.zE` (read `cast` and `proj` there). Owner chose: "Extend
the kit with a bridge". Build `F/props3t-bridge.js` (add it to `build.py` after `props3t-fx.js`: you own those lines,
and the Libraries lines in `page.js`'s paint, below) that:
1. keeps a three.js scene and a camera matched to the room's pinhole (the kit's `K.pinhole` takes vx, vy, f; mind the
   Y-down and +Z conventions), holding the critters (`P3.def` / routes as everywhere else, version id `libraries/y`);
2. renders their depth, world normal and material id, and writes them into the engine's Frame before the light pass,
   pixel by pixel, wherever the critter is nearer than the room's `F.depth` (same depth units), with the ramp of a
   `critter` ramp you add to the Libraries palette; so the room's light, haze and palette snap shade them;
3. sets the props page's masks for those pixels (critter mask for the bloom and outline, fx mask for the indicators):
   read how `page.js` paints the 3t stage (`T3.lastPropMask`, `T3.lastFxMask`, `visPre`/`visPost`, `P3FX.post`) and give
   the Libraries stage the same, through the bridge, without touching other stages;
4. throws on any mismatch it can detect (a critter pixel with no ramp; camera parameters it can't read).
The species is the Bookworm Blob (`src/layers/libraries.ts`, `writing/manual/libraries/crit-bookworm.md`). Same checks
as everyone (sheet, routes, pp.sh). Also show that the set piece's card is unchanged on the main page
(`python3 -I build.py --only libraries --out ...` before and after, compared).

## Report back (short)
Per layer: the species and what of the game's sprite and motion you kept; size; where the routes go; what the checks
showed (checked vs inferred, per claim); paths of each final contact sheet and one view PNG; anything you needed from a
file outside your scope.
