# Props for <Layer> (copy, fill in the <...>, send)

The owner approved four finished layers and wants the rest made the same way. <Layer> has no 3D props yet; you make them. The owner's rule: a prop stays in its place and has no face; a critter has a face or limbs and does something.

The owner's words that hold for props: "props should never grow tiny, when too small, just make the model itself logically larger"; none "overlapping on top of things to create impossible geometry"; "no need for the dots and spikes"; "space them out and also make some critters and props naturally smaller and make sure to color everything accordingly".

**Coordinator's reading (depart from it if you have something better):** make these eight, as three.js objects in the settled style, in one file `props3t/<layer>.js`: <id (name), ... from the layer's row, column 1, in PROPS-PLAN.md>. Another from the same list may replace one that will not read in 3D; say so. Their pages: `/Users/axvon/nullion/writing/manual/<layer>/`; their 2D drawings: `/Users/axvon/nullion/src/layers/<layer>.ts` and what it imports (read only). Same thing, same idea, so a player who knows the 2D prop recognises it.

**Read first:** the head of `props3t-kit.js`; `props3t/application.js` (the settled example, including its scene ramps); `props3t/<ring-1.js for a scene of one colour, else application.js>`; "Props and critters" in `SETTLED.md`; `tools/props/README.md`; the scene `scenes/<vid>.js` (do not edit it).

**Seats:** `props3t/<layer>.critters.js` already calls `P3.seat` for this version, and it may be called only once, so put yours in `P3.PROP_SEATS = { '<vid>': [ ... ] }`. Four or five seats that show at once, where such a thing can logically be, and a nearer one for each prop seen alone (`mix: false`).

**Leave room:** critters are the stars. They stand here (x, y on the 300 x 170 picture): <the boxes in tools/props/out/places-<layer>.json>. Keep off those, off the title <its box>, and off the middle (x 128 to 172). Do not make <the props of settled pairs>: they are made with their critters.

**Checks:** `pp.sh <layer> <day> <id> <outdir>` for each prop alone and for days 1 to 4; look at the pictures yourself; `sheet.mjs` from all sides: nothing loose, nothing clipping; each recognisable at 300 x 170 in the scene's colours. Watch a whole loop of what moves (`strip.mjs`): nothing blinks out, jumps or leaves the picture. Outputs go to `tools/props/work/<layer>-props/`. Browsers only through `tools/props/slot.sh`, two at a time at most; never run Blender; write only in the places named here; stop what you start; do not commit.

Report briefly: what each is, where it sits, what is still weak.
