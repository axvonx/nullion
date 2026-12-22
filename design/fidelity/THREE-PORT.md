# Porting a 3D take to three.js (`<v>3d.js` → `<v>3t.js`)

A **textured** version re-renders an existing 3D take of a set piece with three.js. It's a new version beside the
old one (B3D and B3T), not a replacement. The worked example is `scenes/browser/b3t.js` (the market day, from
`b3d.js`). Read it first, then `three/kit.js`. Everything else in SCENES.md still applies: the card, takes,
landed, the shots and the checker.

## What you get from `three/kit.js` (in scope as `T3`)

- **One shared WebGL2 renderer** for the page, at 300 × 170. Each version has its own `THREE.Scene` and camera.
- `T3.frame(scene, cam, img, { fl, pal, mask, spread, grain, edge, crease, ao })` renders the colour and id passes
  plus the post pass and writes palette pixels into `img`. The post pass does cheap AO, a 1 px dark silhouette and
  crease edge, static grain, and a Bayer 4×4 dither onto the material's **band** of the palette.
- `T3.palette(bands)`: a band is `{ name, ramps: [[hex…], …] }`, and band 0 is the background (sky: no edges,
  no AO, no grain). Each band also gets its ramps' cool twins (`coolOf`) and an in-game S2 row (`quietOf`), so
  the In the game pass keeps each material's hue. A band holds at most 32 colours, and there are at most 32 bands. Pass the scene's mode, `T3.palette(bands, { mode })`: any mode but `full` snaps every colour to the layer palette, which the checker requires. The cool twins can then collapse onto the same few colours, so check that the forms still read.
- **Material ids**: the page's grade (ripple, haze) scopes effects by the engine's ramp ids, and the kit writes each pixel's id from its band. A band maps to `band.ramp` if you give it (do that whenever the band is not one of the scene's ramps), else the band's name if that names a ramp, else the scene ramp equal to its first ramp, else the scene ramp sharing most of its colours. Give water its own band named for its ramp (`seaF`), or the ripple can't find it.
- `T3.mat(band, colour, { map, flat, side, phong })`: every material must come from here, because the id pass
  needs the band. A colour texture (stripes, produce) needs `flat:` for the untextured passes.
- Noisy textures, 64–128 px with nearest filtering: `T3.tex.cobbles / flagstones / plaster / tiles / planks /
  slats / ashlar / stripes / produce / weave / ripples / glass`. Write your own with `T3.canvasTex(size, (x, y) => grey
  | [r, g, b])`. Keep it light: noise of ±5–10 %, and patches and stains, not flat fills.
- Geometry in **scene coordinates: x right, y up, z away** (`T3.V(x, y, z)` converts): `box`, `poly` (with
  `face:` to orient it and `uv:` or `uvFn:` for the mapping), `boxes(mat)` for instanced boxes (windows, sills),
  `worldUV(geo, su, sv, { swap })` to tile a texture every `su × sv` metres.
- `T3.pinhole(cam, { vx, vy, f, eye })` matches the 3d takes' pinhole exactly (vanishing point in px, focal length
  in px). `T3.sun(scene, { toSun, centre, size })` is a directional light with a tight PCF soft shadow box.
  `T3.skyDome(scene, {...})` is a gradient sky with drifting noise clouds.

## Recipe

1. Copy the board: `cp -R scenes/<layer>/<v>3d scenes/<layer>/<v>3t` (refs). Add one line to
   `props/layers/<layer>.js`: `PL.maps['<layer>/<v>3t'] = (P, sc) => PL.maps['<layer>/<v>3d'](P, sc);`.
2. In `<v>3t.js` (wrapped in `{ }`): copy the 3d take's ramps (`ramp()` matches its `mk`), make the bands, and
   rebuild its layout as meshes from its own numbers (positions, sizes, light direction). Convert the light: the
   3d takes' `SUNW`/shadow ray gives `toSun` (y up, z away).
3. Make the details geometry wherever they would cast a shadow (sills, shutters, cornices, poles, awnings).
   Leave texture for the surface noise.
4. The scene object: `render()` draws nothing and returns `{ L, keepOut, notes: [] }`. `postSnap(img, fl, P, t, ex)`
   calls your `paint(img, fl, P, t, ex?.propMask)`, which updates motion (`t = 0` when `fl.motion` is false) and
   calls `T3.frame`. Honour the flags: the kit swaps materials itself (light off gives flat colour, tex off drops
   maps). Cache one world per shot (`JSON.stringify(P)`).
5. `name` must say it's the new renderer, e.g. `'<Title>: textured (three.js)'`, and the card starts `NEW (three.js):`.
6. Build and check your layer only: `python3 -I build.py --only <layer> --out out/<layer>.html`, then
   `node tools/check.mjs out/<layer>.html out/<layer>-shots <layer>/<v>3t`. Open every shot. For a side-by-side
   with the 3d take, compare `-v3.png` of both.

## Watch-outs

- **Contrast between bands is yours to set.** The dither keeps each material within its own ramp, but a pale
  stone on sunlit paving can still vanish (the market fountain did). Push the material colour toward its ramp's
  light end when a subject has to read.
- Keep the cursor lane (x 128–172) calm: no bright spots and no pennants or particles in it.
- Sub-pixel parts (wires, spokes) shimmer. Give them at least about 0.6 px at their distance, or leave them out.
- One draw costs about 4–5 ms on the owner's Mac (M4, Metal). The checker's budget is 60 ms. Don't add a second
  renderer, because the kit's one is shared.
- three.js r170 is vendored as `three/three.module.min.js`; build.py inlines it and `three/kit.js` as blob modules (the kit must import `'./three.module.js'` exactly once). Never import a sibling file or a CDN at runtime: Lavish serves the page sandboxed (origin null), the import fails CORS and the whole page goes blank.

## Round 2 lessons (from the first eight ports, 2026-12-20)

- **Small palettes want calm surfaces.** With 4–6 colours a texture can only become dither, and busy noise turns to speckle
  (cmos/b3t). On such layers keep textures to one step of contrast at low frequency (planks, courses, big patches);
  let cast shadows and AO do the work. Full-colour layers can carry more.
- **Don't go muddy.** Lit sides stay bright and warm; shade stays the material's own darker hue, not grey (application/a3t
  turns cool twins off; the market came out muddy with them on).
- **Light sources stay inside what holds them.** Fire, glow, embers and sparks are clipped to their furnace, crucible,
  lamp or window; no glow sprite or particle drawn over walls it shouldn't reach (the owner saw the jit foundry's fire
  escape its container).
- **Name materials honestly.** The page's grade matches water and hot materials by ramp name (water: sea, foam, pool,
  deep…; hot: melt, ember, flame, emit…). Name a water surface `water`/`sea`, a hot one `melt`/`ember`/`flame`; never use
  `emit`/`crack` for things that aren't hot, or heat haze lands on them.
- **No runtime imports.** build.py inlines three.js and the kit; never import a sibling file or a CDN.
- After building, open your v3 shot at ×2 and look for anything escaping, floating, clipped or blown out.
