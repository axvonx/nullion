# Round 3: what every agent of this round shares

You are one of about twelve agents working in parallel on the set-piece page in `/Users/axvon/nullion/.lavish/fidelity/`
(local, gitignored). A coordinator owns the shared files and the owner page; you own only the files your brief names.

## Read first

1. `/Users/axvon/nullion/docs/art-process/README.md`, `steps.md`, `critiques.md`: the owner's art process. You run
   AP-1 to AP-9 for your subject; the coordinator runs AP-10 and AP-11.
2. `SCENES.md` in this folder: how a version is written, built and checked. Then `engine.js` (read-only).
3. `/Users/axvon/nullion/docs/art-style.md`: the world's style rules (set pieces: S1–S6).
4. For a layer: `/Users/axvon/nullion/src/layers/<layer>.ts` (today's set piece, palette, props) and
   `scenes/<layer>/now.jpg` (the game today at that layer). `/Users/axvon/nullion/docs/world.md` explains layers.

## What the owner said this round (2026-12-20, verbatim excerpts)

- Picks: "i agree with wallpaper hills, long room, engine room, and vault door". The other versions of those layers
  are archived (`archive/round3-unpicked/`).
- "ring -3 is still somewhat unreadable though, I still cannot tell what the die one is from a glance, and the
  lighthouse might be a better pick just for readability's sake."
- "do bring iterations even upon my picks for setpieces that involve simulations. remember the early fire work? it'd be
  nice to see that make a comeback in, say, the engine room."
- On props: "the primary issue is that they are now 2d items in 3d backdrops, so a direct overlay/random distribution
  looks awkward".

## Rules every agent keeps

- **Readable at a glance.** The owner judges first by a glance at the size it is seen (900 × 510 on the page, behind
  the props in play). Before detail, the forms pass alone must say what the place is. Test it: look at your v1 shot
  shrunk to 300 px wide; if you could not name the place, the composition is wrong, not the texture.
- **Build through the passes** (shape, light, ramps). No pixel painting in `postSnap` except overlays the engine can't
  make, said in the card.
- **In the game (S2):** dim per material (`~s2` ramps or the `s2` table), judged behind the props; `keepOut` over every
  moving part's whole travel.
- **Simulations** are welcome where they are the right tool (fire, smoke, water, wind, dust, cloth, ropes), never as
  decoration for its own sake. `engine.js` has `Fluid` (the fire lab's 2D fluid: velocity, heat, vorticity, pressure
  solve); copy and adapt it inside your own file if you need changes. A stateful sim must give the same picture for the
  same `t`: advance it to `t` in fixed steps (12 per second), reset and re-step when `t` goes backwards, and warm it up
  so `t = 0` already shows the developed state. Keep the grid small (the fire, not the frame); the 60 ms frame budget
  includes stepping. Stored heat or density maps to a ramp, so the palette still decides the colour.
- **Variants** of a version are versions too: `scenes/<layer>/a2.js` (and `a3.js`), each with its own board in
  `scenes/<layer>/a2/` (`refs.json` + `refs/`, at least 8 refs across 3 kinds: copy over what still applies, add the
  sim's own references, such as photographs of the real phenomenon and master works of it). Files concatenate in sorted
  order, so `a2.js` may extend the base: `SCENES['kernel/a2'] = { ...SCENES['kernel/a'], name: …, takes: [...base,
  …new] , render(F, fl, P, t) { … } }`. Expose what a variant needs from the base on the base's object (for example
  `SCENES['kernel/a'].lib = { … }`) instead of copying it. Build the whole layer (`--only kernel`), not `--only kernel/a2`.
- **References:** `tools/commons.py` (Wikimedia Commons) throttles when many agents search at once (HTTP 429). Spread
  your fetching: museum open-access APIs (Art Institute of Chicago `api.artic.edu`, Metropolitan Museum, Rijksmuseum,
  National Gallery of Art, Smithsonian, Library of Congress), ambientCG and Poly Haven (CC0), OpenGameArt (CC0/CC BY).
  Back off and retry on 429; never fill a board with whatever came back. Open every image you keep.
- **Review (AP-8):** before you finish, run a fresh reviewer agent (the Agent tool) with your references and renders
  only, not your reasoning; apply or decline each fix with a reason.
- **Machine:** this is a 16 GB Mac shared with about eleven other agents. The checker starts its own muted headless
  Chrome and stops it; don't start other browsers or servers, never Blender. Stop every program you start.
- **Never edit** `engine.js`, `page.js`, `build.py`, `tools/check.mjs`, `setpieces.html`, `base.html`, `index.html`,
  other agents' scene folders, or anything in the nullion repo outside your brief. If shared code needs a change, say so
  in your report with the exact change.
- **Done when:** `node tools/check.mjs out/<name>.html out/<name>-shots <ids>` exits 0 for your ids, and you have
  opened every shot it wrote with the Read tool.
- **Report back (short):** per version: the card in one line, the board (count by kind), takes and which landed, the
  pick and why, what you would do next, what you could not do. Every substitution (a stand-in for a reference, tool or
  method you were asked for) by name. Say how you know each claim: checked, inferred or guessed.
