# Writing a set-piece scene for this page

Each layer has several **versions** of its set piece: different ideas, not one idea from several angles. A version is
one file, `scenes/<layer>/<v>.js` (v = a, b, c…), registering `SCENES['<layer>/<v>']`, plus its board in
`scenes/<layer>/<v>/` (`refs.json`, `refs/`). `scenes/<layer>/now.jpg` is the game today, shared. `build.py`
concatenates `engine.js`, every version file and `page.js` into one module, so **wrap your whole file in a block
`{ … }`**: your helpers then can't collide with another version's.

On the page each layer has one viewer: version tabs, the shots (your thumbnails, shown in colour as alternatives), a
pass selector (the game today, forms, light, texture and motion, in the game). No annotation overlay: the owner
found it unnecessary (2026-12-20); `notes` from `render` is ignored unless they ask for it again.

Build and check your scene alone (never build `index.html`; the coordinator does):

```
python3 -I build.py --only <layer> --out out/<layer>.html          # every version of the layer
node tools/check.mjs out/<layer>.html out/<layer>-shots <layer>/a,<layer>/b,<layer>/c
```

The checker exits 1 and lists every problem; the shots (`<layer>-<v>-shots/-refs/-takes/-v1/-v2/-v3/-props/-motion-0..3.png`)
are what the owner will see. Open every one with the Read tool before you call a pass done.

## The engine (read `engine.js`; read-only)

The scene is `W × H = 300 × 170` scene pixels, shown at ×3. It is a full-bleed backdrop: the layer's props are drawn on
top of it in play, and the middle (x 128–172) is the cursor's lane.

Each pixel gets a material ramp, a tone, a normal and a depth. `lightPass` lights it, `snap` picks a step on the
material's ramp with ordered dither, then snaps to the layer palette. Available in scope: `W H S TAU hash2 vnoise fbm
clamp01 shape setNormal addGlow rectD discD gearD gearR BAYER Fluid pal kit V4_LIBRARIES`.

- `shape(F, flags, box, dist, mat, { bevel = 2, depth = 0.5, relief = 1 })`: rasterise a distance shape
  (`dist(x, y) > 0` inside) inside `box = [x0, y0, x1, y1]`. The bevel turns distance into a height, so edges get
  normals. `mat(x, y, h, o, flags)` sets `o.r` (ramp name), `o.t` (tone offset, about −0.3 to 0.3), `o.s` (specular),
  `o.g` and `o.gr` (glow strength 0–1 and its ramp). Later shapes draw over earlier ones. An unknown ramp throws.
- `setNormal(F, i, nx, ny, nz)` and `addGlow(F, i, v, ramp)` edit one pixel (`i = y * W + x`).
- Light, returned by `render` as `L`: `{ amb, key: { dir: [x, y, z], i }, points: [{ x, y, z, i, r, warm }], haze: {
  pos, amt } }`. `dir` points from the surface toward the light (y down). A ramp named `name~w` is used instead of
  `name` where warm point lights dominate.
- `depth` (0 near, 1 far) feeds haze.

## The scene object

```js
{
SCENES['<id>'] = {
  title: 'Kernel: the machine room',
  name: 'The engine room',       // short, on the version's tab
  card: 'One or two sentences: what this place is, what it is made of, what happened here, its one slow motion.',
  layer: '<id>',                 // V4 library id for the props pass
  mode: 'cga16',                 // the layer's palette: src/layers/<id>.ts `palette`
  customPal: null,               // [[r,g,b], …] chosen from a reference, cited by a take; any mode, at most the mode's colour count
  ramps: { iron: ['#000000', '#555555', '#aaaaaa', '#ffffff'], 'iron~w': [ … ] },  // dark → light
  takes: [
    { id: 'K1', name: 'Movement in a frame', area: 'form', refs: ['r1', 'r3'],
      seen: 'What is in the picture and where.', rule: 'What carries over, stated so it could be wrong.',
      apply: 'Which element of the scene it changes.' },
  ],
  thumbs: [ { label: 'wheel right', /* your parameters */ }, … ],   // 6 to 12
  pick: 0, pickWhy: 'One line: why this composition.',
  landed: { K1: 'yes: what is visible in the render', K2: 'partly: …', K3: 'no: why, and the next step' },
  render(F, flags, P, t) { /* draw with shape(); return { L, notes, …anything post or fx needs } */ },
  post(F, flags, P, t, extra) {},                 // optional: edit light (F.I) or glow after lightPass
  postSnap(img, flags, P, t, extra, sc) {},       // optional: edit snapped pixels; write palette colours only
  fx(g, flags, P, t, extra) {},                   // optional: 600 × 340 overlay (2× finer); opaque palette colours only
};
}
```

- `notes` (returned by `render`) is the annotation layer: `[{ take: 'K1', x, y, w, h, text }]` in scene pixels, a box
  where the take landed (omit `w`/`h` for a pin on a small thing; `text` is a short label, default the take's name).
  Every take that landed yes or partly gets at least one note, computed from `P` so it follows the shot.
- **In the game (rule S2)** the pass dims the set piece behind the props. The engine's default scales every ramp
  position by `S2_DIM` (0.62), which walks a hue-shifting ramp into its dark end: greens go olive, water goes hard
  blue, wood goes mud. Per material, choose instead (owner asked for this, 2026-12-20):
  - a dimmed ramp of your own, `ramps['<name>~s2']`, used at the same position: quieter but keeps its hue family
    (best for anything whose identity is its colour: grass, water, sky, paper);
  - or a scale, `s2: { default: 0.62, grass: 0.8 }` on the scene (a ramp name, or `default`).
  Judge it in the props pass: the set piece must sit behind the props and still look like itself. If your own
  `post`/`postSnap` code dims with 0.62, read it from `S2_DIM` and your `s2` table (both in scope), or move that dim into ramps.
- Draw through `shape()`, the light pass and ramps. Painting final pixels in `postSnap` (two Kernel versions did, to
  meet pixel-exact review fixes) empties the pass selector, skips the per-material dim and reads as a diagram; use
  postSnap only for overlays the engine can't make, and say so in the card.
- **`keepOut`** (returned by `render`): `[{ x, y, w, h }]` in scene pixels, covering each moving part over its whole
  travel (a ladder's track, a door's swing, a lantern's beam, a carrier's shaft). The props pass never places a prop
  there. Ambient motion over a broad area (water, dust, wind in crops) is not a part: leave it open.
- `area` is one of `form`, `light`, `texture`, `palette`, `motion`; the checker wants each covered at least once.
- `flags`: `light` (off in the Forms pass: no lighting, flat), `tex` (off until the Texture pass), `motion` (off
  until the Texture pass; `t` is seconds), `s2` (the in-game pass, dimmed for you). Honour them: the passes are
  meant to show what each step adds.
- Shots (`thumbs`, 4 to 12) are shown in colour at the texture pass, as alternatives the owner can pick. Each is a
  real alternative composition of this version (where the mass sits, what the frame cuts, where the light is), not a
  nudge. A different idea is a different version, not a shot.
- Motion: one slow main motion plus secondary life across the set piece (steam, dust, light breathing, a small
  mechanism, water, a passing packet): the checker wants change in at least 3 of 24 regions of the frame between
  t = 0 and t = 3.5 s. No flicker, nothing fast, the cursor lane calm.
- Cost: one animated frame must stay under 60 ms in the checker (aim for 20). Cache static work keyed
  on `P` and `flags` if you need to.

## References

`refs.json` is a list of `{ id: 'r1', file, title, author, licence, url, kind }`, `kind` one of `real`, `master`,
`cg`, `material`. At least 8 images, at least 3 kinds, at least one master work. Keep only what we may store: public
domain, CC0, CC BY, CC BY-SA. Sources that work:

- `python3 -I tools/commons.py "<search>" scenes/<id>/refs <prefix> [n]`: Wikimedia Commons with licences
  (`candidates.json` records them).
- Museum open-access collections (Metropolitan Museum, Art Institute of Chicago, Rijksmuseum, National Gallery of
  Art, Smithsonian) publish public-domain works with CC0 images; Commons mirrors many.
- Materials: ambientCG and Poly Haven (CC0).
- CG: Blender Foundation open movies (CC BY: Sintel, Spring, Agent 327, Sprite Fright), OpenGameArt (CC0, CC BY),
  freely licensed pixel art on Commons.

Images up to about 1024 px wide; delete candidates you don't use.
