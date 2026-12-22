# Props for every layer: 4–5 small 3D forms, on every version

The owner (2026-12-20, verbatim): "add some demo props constructed with the new look (as shown in the top library
section) so "In the game" shows THOSE props … "In the game, new props" as a separate card … make 4-5 props per layer,
applying them across all versions (no need for too many)". Earlier: props are "2d items in 3d backdrops, so a direct
overlay/random distribution looks awkward"; they should stand on the scene's floors and hang on its walls, facing right.

## What exists (read, don't edit)

- `props/00-core.js`: the kit. `PL.K` primitives in centimetres (box, cyl, sph, cap, prism, ring; a `tex(p, n)` hook
  for painted detail), `PL.model(id, { name, layer, mount: 'floor' | 'wall' | 'hang', prims })`, placement off the
  cursor lane (x 128–172) and the scene's `keepOut`, contact shadows, and method C: the forms are ray-cast into the
  scene's own buffers before its light pass, so the room's light, haze and palette reach them.
- `props/20-models.js`: the finished examples, the engine room's and the long room's props (models and materials).
  Read both before modelling: their size, detail and material habits are the bar.
- `props/10-maps.js`: `PL.quickMap` (at the end) makes a map from numbers read off the picked shot: the horizon's
  screen y, how tall a 170 cm person is at a given screen y near the front, and floor bands, walls and rails in screen
  coordinates. `PL.sameMap(id, base)` for a variant that shares its base's room.
- The new pass, "In the game, new props (picked shot)", renders the picked shot with the layer's props on its map.

## What you write: `props/layers/<layer>.js`, one per layer you own

1. `PL.ramps.<layer>`: the props' materials (`'p.<name>'`), each a short ramp dark → light in the layer's palette
   (they are snapped to it, at the page's colour depth). One step brighter at the top than the room's own: props sit
   in front and are not dimmed in play. `PL.fill.<layer>`: the least a prop pixel is lit (0.3–0.45).
2. Four or five `PL.model(...)` props, `layer: '<layer>'`. Pick them from the layer's own game props (`own` and
   `anchors` in `/Users/axvon/nullion/src/layers/<layer>.ts`, the things the player meets at that depth), and give
   each a form that belongs in **every** version of the layer, as the engine room turned the mutex into a lock-out
   valve: an object a person there would use. Mix mounts (some stand on the floor, one or two on a wall or hung).
   Real sizes in cm. Fewer, readable primitives beat many: each prop must read at its on-screen size (often 12–30 px).
3. A map for **every** version of the layer: `PL.maps['<layer>/<v>'] = (P, sc) => PL.quickMap({ … })`, fitted to that
   version's picked shot. Put floors where the scene's ground really is (props must stand on it, never float above
   a floor or sink into a wall), walls where a flat surface faces the viewer, rails where something could hang.
   Outdoors, the ground band is the floor. Keep spots off water, sky and moving parts.

## Done when

`python3 -I build.py --only <your layers> --out out/<name>.html && node tools/check.mjs out/<name>.html
out/<name>-shots <ids>` exits 0 (it fails a version with no map or fewer than 3 props seated), and you have opened
every `*-props3d.png` and judged it at ×2: every prop stands on a surface, at a size that matches the people and doors
of the scene, facing a sensible way, and reads as what it is. Fix the map, not the checker.

Report in under 12 lines: per layer, the props (name, mount, which game prop it is), anything that would not seat,
and every substitution.
