# Round 4: every layer, lean

You are one of several Sonnet agents drafting set pieces in parallel on the page in
`/Users/axvon/nullion/.lavish/fidelity/` (local, gitignored). A coordinator owns the shared files and the owner page; you
own only the scene files your brief names. This round covers all 34 layers of the stack (Endless), two versions each,
and is run to save usage: do what makes the picture better, skip ceremony.

## Read first (and only these)

1. `/Users/axvon/nullion/docs/art-process/steps.md` and `critiques.md`: the art process. You run AP-1 to AP-9.
2. `SCENES.md` in this folder: how a version is written, built and checked. Skim `engine.js` (read-only).
3. `SUBJECTS.md`: the planned subject, light and starting references for each of your layers. The coordinator checked
   them against every other layer: do not swap a subject for a different place; if one does not work, say so in your
   report and do your best with it, or use its listed b-alt.
4. Per layer: `/Users/axvon/nullion/src/layers/<layer>.ts` (its meaning and palette) and `scenes/<layer>/now.jpg`
   (the game today).
5. Learn from finished versions instead of starting blank: `scenes/libraries/a.js`, `scenes/kernel/a.js`,
   `scenes/firmware/a.js` (the owner's picks) and `scenes/userspace/a.js`.

## What the owner said (2026-12-20, verbatim excerpts)

- "do the art process and do this for all layers, including endless. since we already have a lot of source imagery to
  pull from, you can encourage the subagents to pull from that and trim whatever work isn't striclty necessary so we
  don't eat up usage limits."
- "feel free to also revise color palettes: the drivers world is very undecipherable and choosing ship locks would've
  never been what i thought that was."
- Palette rule they approved: a layer keeps its **colour count** (the stack loses colour as it descends), but which
  colours may be chosen from your references (a scene-level custom palette, see `SCENES.md` `customPal`), when the
  layer's named palette makes the place unreadable.

## Rules

- **Readable at a glance.** Shrink your forms pass (v1) to 300 px and to 75 px wide; if you could not name the place,
  fix the composition before any texture. This is the bar the owner judges by.
- **References from the pool first.** `refs-pool.json` indexes 397 images already fetched (file path, title, author,
  licence, url, kind). Copy the ones you use into your board (`scenes/<layer>/<v>/refs/` + `refs.json`). Fetch only
  what the pool lacks (museum open-access APIs, Commons with back-off on 429). A board needs at least 8 refs across 3
  kinds; open every image you keep.
- **Trimmed this round:** no variants (a2, a3); no simulation unless the place cannot read without one (water, fire or
  smoke that is the subject); 4–6 thumbnails, not 8; one AP-8 reviewer for all your versions together (a fresh Sonnet
  agent given only refs and renders), not one per version.
- **Kept:** takes with refs, the passes (shape, light, ramps; no pixel painting in `postSnap` beyond what the engine
  cannot make), S2 per material with `keepOut` over moving parts, one slow motion, the checker.
- **Machine:** a 16 GB Mac shared with other agents. The checker starts and stops its own muted headless Chrome; start
  no other browsers or servers, never Blender. Stop every program you start.
- **Own scratch folder:** `/private/tmp/claude-501/s/327319849897/scratchpad/r4-<your layers>/`; never another's.
- **Never edit** `engine.js`, `page.js`, `build.py`, `tools/`, `setpieces.html`, `base.html`, `index.html`,
  `SUBJECTS.md`, `refs-pool.json`, other layers' folders, or anything in the nullion repo. If shared code needs a
  change, say so in your report with the exact change.
- **Done when:** `python3 -I build.py --only <your layers> --out out/<name>.html && node tools/check.mjs
  out/<name>.html out/<name>-shots <your ids>` exits 0, and you have opened the v1, v3 and props shots of each version.
- **Report (short, under 25 lines):** per version: the card in one line, board count (pool reused / fetched), the pick,
  readable at 75 px yes/no (by your eye), what you would do next. Every substitution by name. Say how you know each
  claim: checked, inferred or guessed.
