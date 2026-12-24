# Five critters get a face

The owner's rule (2026-12-24): a prop stays in its place and has no face; a critter has a face or limbs and does something. Five critters the owner had kept have neither, and the owner chose "Give it a face" for each. Read `BRIEF-RARITY-4.md` first for the kit, the rules, the checks and the bar; what is here wins where they differ. These are not new critters: change as little as you can. Same scene, same timing, same colours, same meaning; only the face (and limbs, if a face alone looks stuck on).

Hand in `ideas/h24/sketches.js` (sketch ids `<sketch>--fix`), the `.webp` loops and `ideas/h24/redo.json`, in the same form as `ideas/g7/redo.json` (`sketch`, `redo`, `kind: "fix"`, `differs`, `done`, `means`). Read each drawing's own code (its folder's `sketches.js`; for `versions/<sketch>/v1` find it by the sketch id) and build on it; do not edit those folders.

Coordinator's reading (depart from it if you have something better):
- `drag-trunk-application` The dragged trunk: eyes on the lid of the solid trunk, which looks back at its own dashed ghost. The ghost has none.
- `dotted-route-internet` The dashed line: eyes on the blue ball that travels; it is startled by the icicle and proud of its detour.
- `loop-unroller-jit` The unrolling drum (its settled version is `ideas/c1/loop-unroller-jit--simple.webp`): it walks already and only lacks eyes, which must survive both the rolled-up and the flat shape.
- `squeezebox-internet` Squeezebox walker: a face on its front board.
- `sum-nutcracker-bytecode` The early adder: eyes at the hinge, reading the sum before it bites.

Done when: at any moment of the loop somebody can point at the face (short turns away are fine), the scene still reads as before, and `shoot.mjs h24` and `--parts` pass. Report briefly.
