# Void art pipeline: how the 3D characters and their sets are made

This is the 3D instance of the general art process (`docs/art-process/`); the steps below map onto its anchors AP-1 to AP-10.

The Void's characters (reaper, NaN, kernel bot, COW) and the places they live in were drafted as rigged, animated 3D
models in headless Blender, over rounds 6 to 10. This doc records the process so a new character or set
can be made the same way. The owner settled the cast on the "WIP blend" language (id `wip`): lantern-creature forms,
printed like a screen print, with flowing cloth, living motion and lights the clips act with.

## Where things are

- **The record (in the repo):** the scripts and briefs are in `art/void/pipeline/`, the settled cast's cards in
  `art/void/cards/`: `art/void/cards/wip/card.json`, `art/void/cards/wip/report.json`,
  `art/void/cards/wip/texture-review.md`, one folder per set (`art/void/cards/env-<id>/card.json` and
  `art/void/cards/env-<id>/refs.json`) and `art/void/cards/textures-manifest.jsonl`.
- **The working copy:** `.lavish/void-achievements/` (gitignored). It holds the models, renders, reference images and
  downloaded textures, and it is the only place the scripts run: they resolve their data relative to that folder.
  Run them from there as `blender/<script>`, not from `art/void/`.
- Paths below written without `art/`, `docs/`, `src/` or `.lavish/` in front are relative to
  `.lavish/void-achievements/`. A script such as `blender/rig.py` there is `art/void/pipeline/rig.py` in the record.

The briefs the subagents worked from are the most precise statement of each step; read them before repeating a step:
`blender/R8_BRIEF.md` (rig, clips, card schema), `blender/R8_PASS2.md` (calm cloth, texture checks),
`blender/R8_TEXTURE_REVIEW.md` (the reviewer's brief), `blender/R10_WIP_BRIEF.md` (the blend, thumbnails, lights),
`blender/R10_TEXTURES.md` (photo textures, budgets, RAM) and `blender/R10_ENV_BRIEF.md` (sets).

All Blender runs are headless (`Blender -b --factory-startup --python <script> -- <args>`). The live Blender MCP is
not used for this work: one Blender was shared by many agents.

## The steps

**References are used, not collected (owner, 2026-12-16).** Every step that starts from references (a language's
palettes and forms, an environment, a set piece) follows these rules:

- **References come first.** No thumbnail or sketch starts before its reference board exists.
- **The designer looks.** Whoever designs opens every image and writes the takes. An agent that fetches references
  reports what is in each image (shapes, light, values, scale), never takes.
- **Takes are named and concrete:** `id`, `name`, `seen` (what is in the picture, where), `rule` (what carries over),
  `apply` (which element it changes). A take from a link-only work is written from memory and says so. Example:
  `art/void/cards/worlds/takes.json`.
- **Drafts cite takes.** Each draft lists the takes it uses; after rendering, the designer records which landed
  (visible in the render) and which didn't, and why (example: `art/void/cards/worlds/drafts-landed.json`). A miss is
  either fixed or left as a named next step; the review page shows the takes and what landed beside each draft.
- **Numbers where a photo allows:** palettes extracted from the photo, proportions measured off it, values from a
  downsampled copy, as the turned language did with the kokeshi and matryoshka.
- **The kit follows the take.** When a take needs a shape the sketch kit can't make, add the helper (lanes, a
  horseshoe isle, a hanging cable) instead of dropping the take.

There is no check script for this yet; add one if takes start reaching no draft.

| # | Step | Decides | Gate |
|---|---|---|---|
| 1 | Personality card | owner veto | none in code |
| 2 | Thumbnails | owner pick (agent pick in round 10) | none in code |
| 3 | Master study | owner reviews the match | not run yet |
| 4 | Procedural build | agent | `kit.py` contact and silhouette checks |
| 5 | Rig and clips | agent | `rig.py` weight check, `check_r8.py` |
| 6 | Screen print and texture review | agent, then an independent reviewer | `check_r8.py`, budgets, `glb_colors.py` |
| 7 | Environments | agent (owner may re-pick the thumbnail) | `check_env.py` |
| 8 | The viewer | owner looks | `inline.py` and the viewer fail loudly; the viewer checks (below) |

### 1. Personality card

- **In:** the character's role in the game. **Out:** one entry in `cast/personalities.json`: `verb` (one), three
  `adjectives`, `axes` from 0 to 1 (sharp–round, still–restless, sparse–dense, regular–erratic, smooth–rough,
  light–heavy), and one line each for `shape`, `surface` and `motion`. No literal props.
- **Decides:** the owner vetoes the cards before any thumbnail or 3D. A card holds across every design language.
  Every design and every clip must read as its card (the reaper "holds perfectly still, then moves once, fast").
- **Gate:** none in code; the owner's read.

### 2. Thumbnails first

- **In:** the personality card and the language. **Out:** `r8/wip/thumbs/<char>.png`, 8–12 flat black silhouettes
  on white, numbered. `blender/wip_thumbs.py` draws them with PIL (`python3 blender/wip_thumbs.py`); light is cut out
  of the silhouette in white so where the light sits shows on the sheet.
- Variants must differ in real ways (proportions, where the light sits, what flows), not be twelve tweaks of one idea.
- **Decides:** the owner picks, and only picks are built. In round 10 the owner asked the work to keep moving, so the
  agent picked and recorded it in `r8/wip/card.json` as `characters.<char>.thumb` and `thumb_why` (reaper 8, NaN 7, bot 2,
  COW 6); the owner may re-pick.
- **Gate:** none in code; `check_r8.py` does not check `thumb`.

### 3. Master study

- The owner's rule (2026-12-15): for a language the owner picks, first reproduce one of its references faithfully and
  report how closely the silhouette matches the photo, to calibrate the translation from coordinates to form.
- **Status:** decided but not yet run. No master-study output exists in the working copy (checked). Do it first when
  the next language or character starts.

### 4. Procedural build

- **In:** the picked thumbnail. **Out:** a builder script, for the cast `blender/lang_wip_r8.py` (helpers `blender/wip_print.py`,
  `blender/wip_thumbs.py`, `blender/wip_card.py`), that draws each character with a `kit.Model`.
- **Forms from drawings, not stock primitives** (`blender/kit.py`): `lathe` (a turned profile), `slab` (a cut-out
  with depth), `carve` (front and side outlines intersected), `tube` (a tapering limb along a path), `stick` (a detail
  dropped onto the surface). `box` and `ball` are for small details only.
- **Detail from rules** (`blender/proc.py`): noise displacement, scatter (cones, studs), jagged and fringed hems,
  value textures with normal and alpha maps. Parameters carry personality: `count`/`min_dist` for sparse–dense,
  `jitter` for regular–erratic, cone `tip` for sharp–round, `amp` for smooth–rough.
- **Character bible, not game asset:** build detailed; no triangle budget and no 32 px squint gate. A detailed model
  can be reduced later; a lossy one can't get detail back.
- **Gate:** kit's checks fail the run with `SystemExit`: every part touches the rest of its character (contact), and
  the front, side and three-quarter silhouettes are each one piece.

### 5. Rig and clips

The contract is the docstring at the top of `blender/rig.py`; the viewer relies on it. A character function returns
a `Rig(bones, deform, rigid, cloth, clips, ...)`, and the script ends with `rig.main("wip", {...})`.

- **Run:** `/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python blender/lang_wip_r8.py -- r8 [char]`.
- **Out:** `r8/wip/<char>.glb` (top node is the armature `wip-<char>`), `r8/wip/<char>-strip.png` (a row per clip,
  six frames, three-quarter view), `r8/wip/<char>-close.png` (front and three-quarter at rest, EEVEE, real
  materials) and `r8/wip/report.json`.
- **Shaped for rigging:** parts that bend are continuous closed meshes with edge loops at the joints and bones inside.
  Hard props ride one bone (`rigid`). `carry` bones hold props without taking body weights; `fill_unweighted=True`
  lets scattered detail copy the nearest weight.
- **Clips:** at least `idle` (loops), `signature` (the card's verb acted out) and `react` (when clicked). Rotations
  in degrees, bone-local; every bone is keyed in every clip. Motion comes from joints: no whole-body bob, scale or
  wobble in place of acting.
- **Rubber** (`Rig.rubber`, 0 to 1; the Void's motion rule, `docs/void.md` "Motion: rubber"): after the clips are
  keyed, `rig._rubber` reads each bone's turning velocity and keys its scale every 2 frames, across the bone in the
  direction its tip travels: longer that way while it moves fast, flatter that way on the stop frame, gathered against
  the next move just before a burst; the bone's length gives back the volume. Carry bones
  are left rigid. `RUBBER_SCALE=0` in the environment builds without it, for a before and after; `RIG_VIDEO=1` also
  writes every frame of every clip (`r8/<lang>/<char>-<clip>/`) for videos. `Clip.interp` is `BEZIER`, `LINEAR` or `CONSTANT` (on twos).
- **Cloth** (`Cloth(...)`): a single-layer subdivided sheet, pinned near the top (`pin`, `pin_z`, `pin_fade` or
  `pin_fn`), simulated per clip against the body and rigid parts (and `colliders`), exported as morph targets on an
  unskinned mesh. `gust` and `air` tune it; stiff materials are stiff cloth, not rigid. Idle cloth hangs and breathes;
  the body's motion moves it.
- **Lights** (`r8/wip/card.json`, `characters.<char>.lights`): at most two per character, each
  `{node, color, intensity, radius, pulse: {hz, depth}}`. `node` is an emissive mesh's exact name in the GLB (check
  with `npx @gltf-transform/cli inspect r8/wip/<char>.glb`). Light that changes within a clip is animated on the
  emissive part itself (scale, panels, shutters); glTF does not carry animated emission strength reliably.
- **Card:** `blender/wip_card.py` writes `r8/wip/card.json` (palettes, shading, motion, characters, `blend`, lights).
  Palettes are written by colour role, so every colour in `r8/wip/report.json` is mapped; it fails on a colour without a
  role. Palettes, shading and motion come from this language's own cited references, not a shared menu.
- **Gate:** `rig.build` fails if a body vertex gets no weight. `python3 blender/check_r8.py wip` must print `ok wip`;
  it fails on a missing character, GLB or strip, a missing `idle`/`signature`/`react`, a clip without a one-line
  description, a palette that misses a built colour, 3–5 palettes not met, 2–4 shading modes not met, an unknown
  `screen`, and a motion `hold` outside 1–3. Then the builder reads every strip and close-up and revises until each
  clip reads as described and the cloth neither clips nor crumples.

### 6. Screen print, photo textures and the texture review

- **The print** (`blender/wip_print.py`): colour stays in vertex colours, so palettes recolour it. Each part is one
  flat ink; `plates` prints a darker ink on the side away from the key light; halftone dots on a 45° screen (pitch
  about 1.6 cm on a 2 m figure); the tone is shifted a few millimetres off-register (`reg`); ink skips show the paper.
  The value image only darkens; normal relief stays near 0.3.
- **Photo textures** (`blender/R10_TEXTURES.md`): CC0 only, from ambientCG or Poly Haven, into
  `refs/textures/<library>-<asset>/`, one line per asset in `refs/textures/manifest.jsonl` (record copy
  `art/void/cards/textures-manifest.jsonl`). Tile at the surface's real size, under the inks (paper fibre, wool,
  knit, twill), mixed so palettes still recolour. The cast uses `polyhaven-caban`, `polyhaven-wool_boucle`,
  `ambientcg-Paper001` and `polyhaven-denim_fabric` through `wp.photo(...)`.
- **Budgets:** each character GLB grows by at most 1.5 MB from textures; textures at most 2048 px.
- **Review:** an independent agent follows `blender/R8_TEXTURE_REVIEW.md`, reads every close-up (and crops) and writes
  `r8/wip/texture-review.md`: one line per surface, `fitting | overdone | underdone | artefact`, with a concrete fix,
  judged on scale, strength, fit, coverage and artefacts. The builder applies the fixes.
- **Gate:** `check_r8.py wip` still prints ok after any texture pass.

### 7. Environments

Three sets were built, one per stack layer: `geode` (Bandgap), `engine` (Kernel), `abyss` (Landauer). Builders are
`blender/env_<id>.py` with helpers such as `blender/env_abyss_set.py`; outputs are in `env/<id>/`. Brief: `blender/R10_ENV_BRIEF.md`.

1. **Reference board:** `env/<id>/refs.json`, 6–10 real works, each with `title`, `artist` or `maker`, `year`,
   `url`, `license`, `take`; images in `env/<id>/refs/` only when the licence allows. Unconfirmed dates or URLs are
   marked "(guessed)". Then the takes, by the rules above, before step 2.
2. **Value thumbnails:** `env/<id>/thumbs.png`, 8–12 greyscale block-outs from the stage camera with the four cast
   positions and light sources marked (for example `blender/env_abyss_thumbs.py`, laid out by
   `blender/env_abyss_sheet.py`). Agent picks; `env/<id>/card.json` records `thumb` and `thumb_why`; the owner may re-pick.
3. **Colour key:** `env/<id>/colorkey.png`, the pick in colour with its light sources labelled.
4. **The set:** built from rules (height fields, scatter, growth, noise, crystal and rock grammars), not
   hand-placed primitives. Photo textures go on large surfaces (rock, rust, iron, grit); then re-bake.
5. **Bake and export:** the viewer shows the set unlit, so its light is baked (Cycles) into vertex colours or a
   base-colour texture, with the cast's lights off; static set lights stay baked in. Export `env/<id>/set.glb`
   without cast, cameras or lights, then optimise it with `npx @gltf-transform/cli optimize ... --compress meshopt
   --texture-compress webp --texture-size 2048` (`env/<id>/set.opt.glb`, at most 6 MB).
6. **Stage contract:** metres, Z up. Cast on the floor at z = 0, at x = −3.15, −1.05, 1.05, 3.15 (y = 0), 1.5–2.4 m
   tall. Camera about (0, −7.7, 1.3) looking at (0, 0, 0.9), about 67° by 28°, dragged ±40° around Z. The box
   x ∈ [−4.3, 4.3], y ∈ [−1.6, 1.6], z ∈ [0, 2.8] stays clear except floor detail below z = 0.08.
7. **Card** (`env/<id>/card.json`): `id`, `name`, `layer`, `line`, `why_here`, `thumb`, `thumb_why`, `background`,
   `fog {color, near, far}`, `key {dir, color, shadow}`, `glow` (0–2), optional `motes {color, count, size, drift}`,
   `palette`, `refs`.
8. **Shots with the cast:** `env/<id>/shot-<cast>-1.png` (the stage row) and `-2`, `-3` (the creatures where they
   would live), rendered with `-- cast lantern` and again with `-- cast wip`; the creatures' emissive cores light
   the set.

- **Gate:** `python3 blender/check_env.py <id>` prints `ok <id>`. It fails on missing card fields, a `layer` that
  `src/layers/meta.ts` doesn't have, malformed hex, fog, key, glow or motes, fewer than 3 palette colours, a missing
  thumbnail sheet, colour key, set, optimised set, ref board or any of the three lantern shots, an optimised set over 6 MB, and a ref board outside 6–10 entries or with missing fields or files.

### 8. The viewer

- `samples/r8-cast.src.html` is the viewer; `python3 blender/inline.py` builds every source page in `samples/` into a
  self-contained page (`samples/r8-cast.src.html` becomes `samples/r8-cast.html`) (fonts, GLBs and data inlined, because the review page sandboxes its frames). The owner sees
  it in `void-achievements.html`, which frames `samples/r8-cast.html`. `blender/r6_panel.py` writes the character
  bible section of that page.
- For each language in `R8_ORDER` with a card, `inline.py` meshopt-compresses each `r8/<lang>/<char>.glb` to
  `r8/<lang>/<char>.opt.glb` when stale. For each set in `ENV_ORDER` it runs `check_env.py` and fails the
  build if a set fails (`ENV_PARTIAL=1` leaves unfinished sets out instead). It makes `env/<id>/set.view.glb` with vertex colours kept at
  16 bits.
- The viewer lights the cast with the set's `key`, draws the set unlit, and adds each character's declared lights
  every frame from the light node's position, on the body, the floor and the set (scaled by the set's `glow`). It
  throws if a light node is missing from the GLB, has no mesh, or a character declares more than two lights.

## Checks along the way

Each checkpoint below has to pass before its step counts as done. A check that only prints is not a check: report
what it found to the owner, or stop on it. The probes live in `art/void/pipeline/viewer-checks/`. `run.sh <out>
'<steps>'` starts a static server and a muted headless Chrome on a fresh profile, shoots each step to
`r11-<name>.png`, prints the step's value and any console errors, and always stops both programs.

1. **Card and thumbnails (steps 1–2).** The owner has seen and answered them; nothing is built on a pick the owner
   has not made.
2. **Build (step 4).** `kit.py` contact and silhouette checks pass. Look at one render from the camera the viewer
   will use, not only the build camera.
3. **Rig and clips (step 5).** `rig.py` weight check and `check_r8.py` pass. Play every clip once in the viewer
   and look at its first, middle and last frame.
4. **Textures (step 6).** `glb_colors.py` reads the colour attribute you meant to export. Look at the grain at
   viewer distance as well as in the close-up. Write each downloaded texture into `refs/textures/manifest.jsonl`
   (library, licence, URL, tile size, what it is used for) in the same step.
5. **Sets (step 7).** `check_env.py` passes. Look at the set from the viewer's resting camera and from its
   pulled-back camera; a cut or a missing bake shows as holes or smeared streaks at the edge.
6. **Viewer, after every change:**
   - **No console errors** (`shoot.mjs` prints them).
   - **The subject is lit, measured on the subject.** `front-brightness.js` reads each character's front
     (0–255). A dark figure against a lit set still averages fine over the whole frame, so the frame's mean is
     not evidence. Round 11 had a reaper at about 20–40 while the frame was fine.
   - **Each lamp lands where it is.** `lights-one-at-a-time.js` pauses the scene and turns on one light slot at a
     time, then reports how much it lit and how far that lit patch's centre sits from the lamp on screen.
     `ash-under-lamps.js` reads the ash directly under a lamp with it off and on. A lamp that adds nothing to the
     ground under it is a bug; in round 11 it was a light radius commented out by a misplaced comment.
   - **Colour cast.** Look for a tint that the textures don't explain. A teal key light times a warm photo texture
     reads as olive or green; the set's fill and grade are kept near neutral for that reason.
   - **Every view, looked at:** at rest, part-way, pulled back to the island, the layer below, and a close-up of
     anything new (a pose, a behaviour, a texture). Pause (`S.paused`) before comparing two frames, or the
     animation shows up as the difference.
   - **Poses checked by eye from the side.** A bone's bend direction is a guess until a side-on shot shows it;
     the cow's neck sign was found that way.
   - **Behaviours return home.** With "living in the set" switched off, every character is back on its mark.
7. **Stop your own programs.** Every headless Chrome and static server you started is stopped after the run;
   check with `ps -p`.

## Lessons

- **References gathered alongside the sketches don't reach them.** In the worlds round (2026-12-16) the boards
  arrived after the block-outs and changed none of them; the one-line takes were the fetcher's, and the kit could
  not draw what they asked. Rebuilt from named takes, seven drafts changed visibly (the rules under "The steps").
- **A glow-only part must not take light.** A white emissive material lit by the sun stays bright whatever its
  emission, so a "dim" half never reads dim: give lights a near-black base, and measure brightness off the render
  when a value difference is the point.
- **`gltf-transform optimize` merges flat materials into palette textures** (`PaletteMaterial001`...), so a viewer
  that recolours by material name finds none: pass `--palette false` as well as `--flatten false --join false
  --instance false`. (Worlds round, 2026-12-16.)
- **A lamp mesh round a point light hides it.** Glow parts must not cast shadows (`visible_shadow = False`, set by
  role in `pipeline/worlds_kit.py`); the kernel's lamp lit nothing until they didn't.

- **Cloth crumples when pinned inside or right next to a rigid part.** Start the free rows clear of the part and
  join them with a small rigid piece (a knot, a cast-on row, a cap band). (`R10_WIP_BRIEF.md`)
- **One streaming cape on a rigid figure reads as jarring.** Make more garments cloth, keep idle cloth calm, and let
  the body's acting move it. (`R8_PASS2.md`)
- **Rebuild every cloth character after a `rig.py` cloth fix.** An earlier bug left earlier clips' shapes switched on,
  so clips 2+ exported wrong morphs. (`R8_PASS2.md`)
- **The Blender glTF exporter can write the wrong colour attribute as `COLOR_0`.** With albedo and emission
  attributes present, it exported albedo even with `baked` active. Export copies that carry only the baked attribute,
  then verify with `python3 blender/glb_colors.py env/<id>/set.glb`. (`blender/env_abyss.py`)
- **8-bit vertex colours band in dark sets.** The viewer's copy keeps them at 16 bits (`env/<id>/set.view.glb`,
  made by `blender/inline.py`).
- **`key.dir` points from the cast toward the light**, in Blender coordinates; it is not the light's travel
  direction. The abyss's was flipped for this. (`env/abyss/card.json`, `notes.key_dir`)
- **Blender byte images return sRGB-encoded pixels.** Linearise before averaging. (`blender/env_abyss_set.py`)
- **Photo grain finer than one print texel disappears.** `wip_print.py` block-averages a photo to the print's texel
  size (`mm`, 2.5 mm) before use, and a vertex bake averaged the abyss floor's grit away, so that floor bakes to a
  2K texture instead (`bake_floor` in `blender/env_abyss.py`). Check grain at viewer distance, not only in the
  close-up (the viewer-distance part is from the owner's session notes, unverified in the sources).
- **The stray icosphere is the importer's bone shape, not cast geometry.** The env scripts drop an unparented,
  material-less `Icosphere` after importing a character GLB. Their comments say the GLB carries it, but
  `r8/wip/reaper.glb` has no such mesh (checked), so it comes from Blender's glTF importer, matching the coordinator's
  note that it is the importer's bone display shape (unverified beyond that).
- **All glow parts share one emissive material** (`MAT-glow`, strength 2.0), so close-ups ignore per-light
  intensities. (`r8/wip/texture-review.md`, inferred there from `kit.py`)
- **Some photo tile sizes are guessed** where the asset gives no dimensions; the manifest says so per asset.
- **RAM.** The owner's 16 GB Mac froze when three headless Blenders baked at about 6.5–7 GB each. Rules: one headless
  Blender at a time, through the lock script; keep a run under about 3 GB: 4 fixed threads
  (`threads_mode = "FIXED"`), at most 32 samples, bakes at most 2048 px, `bpy.data.orphans_purge(do_recursive=True)`
  between steps, rebuild only what changed. The lock script lived in a session scratchpad
  (`/private/tmp/claude-501/s/565673579107/scratchpad/locks/blender1.sh`) and will not survive; recreate it as a
  `mkdir` lock that clears a dead holder's lock and then runs Blender with the given arguments:

  ```zsh
  L=<scratch>/locks/blender.lock
  until mkdir $L 2>/dev/null; do
    if [[ -f $L/pid ]] && ! kill -0 $(cat $L/pid) 2>/dev/null; then rm -rf $L; continue; fi
    sleep 5
  done
  echo $$ > $L/pid; trap 'rm -rf $L' EXIT INT TERM
  /Applications/Blender.app/Contents/MacOS/Blender "$@"
  ```

## Status

- The cast is settled on `wip` (owner, 2026-12-15).
- The other nine round-8 languages (turned, cloak, costume, lantern, planes, appliance, tubes, spirits, paper) and the
  three environments (geode, engine, abyss) are archived; the archive page will be
  `.lavish/void-achievements/archive-character-design.html`.
- The master study (step 3) has not been run.
- Worlds (owner, 2026-12-16): a set piece is a world that holds several layers as islands; set pieces are picked at
  random, and each draws a few islands from its own pool. The first, the black hole ("Below the horizon", the
  deepest four layers), has a card, an island pool of 15, two reference boards, value thumbnails and colour keys
  (`art/void/cards/setpiece-blackhole/`; renders by `pipeline/bh_thumbs.py`, sheets by `pipeline/bh_sheet.py`). The
  scroll and layout blockouts are `pipeline/r12-worlds.src.html`.
- The three worlds are built in 3D (2026-12-16): user space (the event loop), kernel and drivers (the scheduler) and
  the black hole, with four or five islands each, from `pipeline/world_*.py` on the shared `pipeline/worlds_kit.py`
  (geometry tagged by role; a design language maps roles to colours and shading). `pipeline/world_run.py` renders
  every world in every language; `pipeline/r13-worlds.src.html` is the live viewer. Six design languages, each with
  references, takes and a palette taken from the references (`pipeline/extract_palettes.py`), are in
  `cards/worlds/languages.json` and `palettes.json`, waiting on the owner's pick.
