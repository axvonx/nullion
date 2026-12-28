# Field Manual plan

Decisions from the design session on 2026-11-26 (the working page was `.lavish/field-manual.html`). The
current approved `writing/manual/**/*.md` entries (names, blurbs, notes) are scaffolding. Every word of them gets rewritten.

## Rarity is real

- **Gates.** Each `(entry, layer)` appearance spawns on a share of days picked by hashing `(puzzle, entry id, layer)`:
  - common: every day;
  - uncommon: 1 in 2;
  - rare: 1 in 5;
  - mythic: 1 in 14.
  
  It's the same for every player, like the world. On an off day the prop is **absent from the world**, not just
  unclickable.
- **The shown % is measured, never typed.** `presenceRate` (`src/game/rarity.ts`) measures each appearance's share
  of `RATE_WINDOW` (1,461) seeded days. `src/render/v4/rarity-world.test.ts` checks
  that placement follows the gates.
- **Gated props are non-anchors**, or the placement rules get an explicit "may be absent" case.
- **Critters.** A layer's core species is always present (common). The alternate species
  (`critters.alt` in a layer's module) become the uncommon and rare critters, gated the same way, each with its own entry.
- **Reach is separate from rarity.** The page shows the habitat; it doesn't fold the odds of reaching a layer into
  the %.

## The card catalog: a wall of drawers in 3D (2026-12-28)

What players see, on computers and phones. They know it as the **Card Catalog** (owner, 2026-12-28); the code, its files and these docs still say Field Manual. Design: `docs/superpowers/specs/2026-12-28-card-catalog-design.md`; four rounds of prototype with the owner
are in `.lavish/field-guide-drawers` (not in git). The flat cabinet below is what a browser without WebGL gets, or one that loses it.

- **Three parts.** `src/game/catalog-file.ts` says which drawers stand where (no DOM). `src/render/catalog/` draws them. `src/ui/manual/catalog.ts` is what
  a press, a key and the drum do, and has an unseen button or line of text for all that is only drawn. `manual.ts` picks the catalog or the cabinet (`Shelf`).
- **A drawer in every layer** a creature lives in, with a tab for each of those layers and this drawer's own lit. In any layer but its first it is a
  visitor: the same drawer in red wood. Filed any other way it has one drawer.
- **Not found:** a keyhole. **Not reached:** one sealed drawer a layer. Either, when tried, gives a little, catches, shakes three times and slams shut, and says nothing (owner, 2026-12-28;
  it gave a slip of paper with a hint before): `src/game/stuck.ts` has the motion and its timing, `src/ui/manual/stuck-sound.ts` its sounds.
  It strains more than it shakes (owner, 2026-12-28: the first shaking was "a bit too violent"): at most an inch out and a tenth of an inch to either side.
- **The page** is the drawer unfolded: the creature alive in its layer's room (`public/catalog/rooms/`), its words on the sheets beside or below it, and tabs in the drawer's
  back for its other layers. While one is open the wall is not filed again; it is once that is shut.
- **What a page says** (owner, 2026-12-28), in order: the name, "also called …", the description, In real life with a link out, Takes after, Bugs, See also,
  then during what it was found, and the date. The real term stands in the corner. Not on it, for they said again what the tabs and the room show, or little: the layer's name, the man tag,
  the sighting's detail note, Behavior, Lives in. The flat cabinet's page says the same. The unseen text for screen readers does name the layer.
- **A link out** is underlined, with an arrow. A press on it clicks its unseen twin in `catalog.ts`, a real link that opens a new tab.
- **Rarity** is an enamel key with its letter in the rarity's colour. An Error's is a glitching mess, and so is its card.
- **Wear** (`wear.ts`): wood, paper and paint are worn by a seed from the drawer's own name, so no two hidden drawers have the same scratch in the same place.
- **Handwriting** (`pen.ts`) is the game's own letters copied by hand, with every letter drawn a little differently.
- **Kept as pictures** (`bake.ts`): a drawer that stands still is drawn once with its lamps and shadows, and a frame lays those pictures side by side. Only what moves is
  drawn live, and nothing is drawn when nothing moves. Anything new on the wall has to go through `Baker.shot`, or a phone pays for it every frame.
- **On a phone** (narrower than 620 px) three plain buttons stand under the wall in place of the dial, the latch, the switch and the drum: Go to, Sort, Show (`bar.ts`), each of which
  raises a list (owner, 2026-12-28: "the phone should use something less tactile and more practical"). The wall and the drawers are the same.
- **Sounds:** `docs/sound.md`, "The card catalog".

## The flat cabinet: drawers of cards, and paper pages (2026-12-25)

It replaced the ring binder, and since the card catalog it is the fallback. Design and the owner's decisions: `docs/superpowers/specs/2026-12-25-field-guide-cabinet-design.md`; plan and pictures:
`design/field-manual/`.

- **The object.** An oak card cabinet with brass fittings. A drawer holds cream cards; a page is bond paper, two leaves side by side on a computer
  and one column on a phone. It lies over the dimmed game, and the game's clock goes on.
- **The palette.**
  - Cabinet: oak, brass, dark tray, cream card, manila letter tabs. **Warm wood and brass are for the cabinet only** (owner, 2026-12-25).
  - Page: bond (`#f1f0ec`), toner ink, slate, as before; no oak and no brass on it but the close key.
  - Stamp red and blue pencil mark only what the player adds, what is new and what is chosen. One light, from the upper left.
  - The oak is drawn by `scripts/field-manual/oak.py` (`src/assets/manual/oak.webp`), tiles both ways and has no licence. Brass is gradients in
    `src/ui/manual/shell.css`, which holds the shared colours.
- **Type.** Body TeX Gyre Termes (GUST Font License), stamps and card keys Courier Prime, pencil Caveat; smooth text, pixel pictures at whole-number scale.
- **Drawers** (`src/game/manual-file.ts`, `src/ui/manual/drawer.ts`). The plates at the head file everything by Layer, A to Z or Rarity; it always opens
  by Layer. In a drawer: found things first, by name or rarest first, then a "?" for each unfound one, which shakes and stays shut when tried. Letters down the side run along it; where
  the drawer is too low for all, every other one is a dot, and the finger still reaches it. A thing of
  several layers has a card in each of their drawers, and all open its one page.
- **The wheel** (`src/game/drum.ts`, `src/ui/manual/wheel.ts`) chooses the drawer: beside it on a computer, under it on a phone.
- **A lifted card** shows the creature alive, its rarity and a line of its page. Drag the creature to turn it; swipe the rest of the card, or a
  picture that is not alive, or press left and right, for the next one.
- **Sealed.** The drawer of a layer you haven't reached is sealed and says what depth opens it. What lives only in sealed layers is left out of search,
  A to Z and Rarity. Opened during a dive, the layers the cursor has come to are
  unsealed (`Hud.openManual`); those still ahead wait for the reveal. Under the last drawer is a black one that does not open: the Void's.
- **New.** A red dot marks a drawer, a card and a page whose stamp is wet, and "New" beside the search line lists them.
- **Finding** (`src/game/manual-search.ts`): the line at the head, and the finder over the game (/ or Ctrl/⌘ + K). `docs/gameplay-ui.md`, "Finding a page".
- **Opening** (`FieldManual.open(entryId?, layer?)`): at an entry's page; in play, at the drawer of the layer the player is at; else where it was left
  (`manual.spread`, `src/ui/manual/place.ts`, which still reads the binder's places).
- **Held keys.** One press of Enter or Escape does one thing in the manual and the finder: its repeats go nowhere, not even to the game once they have
  closed (`FocusHold`).
- **Motion.** Keys and the stamp move in steps; a card rises in 200 ms; the wheel and a turned creature coast. None of it under reduced motion.
- **Loading.** Only the frame is in the first load; drawers, styles and oak come when it is first opened, three.js and a layer's models when something 3D
  is first shown (below, "Creatures you can turn").

## Structure

- **Drawers are layers**, in stack order, Daily and Endless in one cabinet. Nothing is numbered, neither layers nor
  man tags (owner, 2026-12-28); `chapterNo` (`src/game/manual-book.ts`) stays only to read the place an older save was left at.
- **An entry's home** is its shallowest Daily layer, else its shallowest layer.
- **`intro`**, how to read this manual, is the first card of the first drawer.

## An entry page

- **Left leaf.**
  - The plate: the thing itself, alive and turning where it stands in a 3D room, else its 2D drawing at whole-number scale.
  - One figure for each layer it appears in, with silhouettes for appearances not yet seen; choosing one shows what stands there.
- **Rarity, under the left leaf's figures.** A hand-pencilled note, e.g. "rare · 20%", with the tier word
  scrawled over by a highlighter mark. There is no SYNOPSIS section.
- **Right leaf**, as a man page:
  - since 2026-12-28 in the order of "What a page says" above; until then NAME with the man tag, HABITAT, BEHAVIOR, DESCRIPTION, BUGS and SEE ALSO.
- **The first-sighting stamp is a date only** (e.g. `26 NOV 2026`).
  - A fresh stamp is **wet**: bright and glossy until you view the page, then it dries.
  - The stamp thunks down, with a shake and a sound, the first time you open that page.
- **A locked entry** reads "This page intentionally left blank.", with a faint silhouette and a one-line pencilled
  rumour giving the habitat hint.
- **Not included:** field marks, sighting counters, errata slips, dog-ears.

## Variations (owner's idea, 2026-11-27)

- **Many props and critters are the same character** in another colour or size: the critter colour variants, and
  near-copies of a prop across layers.
- **These can merge into one entry with variations.** In a page's figure strip each thumbnail is outlined in its
  layer's colour, so several variations from the same layer sit side by side with the same outline. This replaces
  "one figure per layer".
- **The naming desk records these as "Variation of…" decisions.**

## Naming desk

- **Purpose:** a local page for working through every entity (props, anchors, and critter species with their colour variants).
- **For each one:**
  - images, with a dropdown of its appearances;
  - three proposed names from Gemini, with the reasoning shown on hover;
  - a write-in name;
  - a decision: keep, variation of…, merge into…, catalogue only, rework the art, delete, or other, with a note;
  - free design notes.
- **Run it:** `node scripts/naming-desk.mjs` serves it at http://127.0.0.1:4870.
- **Decisions** autosave to `design/naming/decisions.json`. Every entity is listed, explicitly "open" until decided.
- **Regenerating its inputs:**
  - `scripts/naming-inventory.mjs` rebuilds `inventory.json` and `sprites/` (it needs the dev server and a
    debuggable Chrome);
  - `design/naming/run-proposals.sh` fills `proposals/<layer>.json` through agy (Gemini);
  - the proposal prompt is `design/naming/prompt.md`.
- **Triage.** `design/naming/run-priority.sh` gives every entity a priority from 1 (green) to 5 (red). Gemini's
  recommendations are pre-selected as `by: "llm"`; anything the owner touches becomes `by: "owner"`.
- **Deduplication.**
  - `design/naming/dedup.json` is a 2026-11-27 snapshot of duplicates proven from the code (Endless donor reuse) and
    the pixels. Its generator was retired with the library builder: borrowed copies keep the `<prefix>-<donor id>`
    scheme, and the art-pass inventory rebuild folds new pixel-identical copies the same way.
  - `scripts/naming-apply-dedup.py` folds the proven ones into their donor as `by: "verified"` merges (308 on
    2026-11-27). It never touches owner decisions, and `--undo` reverses them.
  - Unproven pairs show as red, with the evidence.
- **Cull.**
  - `design/naming/run-cull.sh` (hydrogen-low) and `scripts/naming-apply-cull.py` marked 163 entities for deletion
    (`by: "cull"`; `--undo` reverses them).
  - The world keeps them as unnamed scenery until replacement art restores each layer to 20 prop types. Then they
    leave the world. Details are in `docs/decisions.md`.
- **Concurrent edits.** The server merges saves entity by entity, and the newer `updatedAt` wins, so a script and an
  open page never overwrite each other.

## Writing entries

- **Entries are Markdown files, one per entry:** `writing/manual/<layer of first sighting>/<entry id>.md`. The grammar is strict
  and every error names file and line (`src/data/manual-format.ts`, modelled on `bank-format.ts`):

  ```
  # Sky Sprite

  id: crit-songbird · tag: SONGBIRD(1) · kind: critter · rarity: common · status: approved · page: 1

  also: Titlebar sprite · term: animation

  <!-- optional comment lines -->
  Glides lazily over sunlit app windows and perches on anything with a flat titlebar.

  > Represents lightweight UI animations and foreground events fluttering above the stack.
  [Animation, MDN](https://developer.mozilla.org/en-US/docs/Glossary/Animation)

  ## Sightings
  - application · critter · Sunlit blue & gold feathers gliding across the desktop sky.
  - application · app-spinner
  - application · topic:tp-dsa-tree · Appears on screens during Data Structures & Algorithms prompts.

  ## Takes after  (optional, one line, and under it, optional, <https://…>)
  ## Bugs         (optional, one line)
  ## Rumour       (optional, one line)
  ## See also     (optional, "- <entry id>" lines)
  ```

  - Optional too: `also` (its old name) and `term` (the real one), on one line, either or both, and the link under the note. What goes in
    them: `docs/field-manual-style.md`, §3. Links are https; `npm run manual:links` asks each whether it still answers.
  - `page` is optional; entries with one come first in their chapter, lowest first, then the rest by id.
  - A sighting's second field is an entity id in that layer's library, `critter` (the layer's core
    species), `topic:<topic prop id>`, or `cast:<key>` (a critter or prop of that layer's 3D room). The detail note is optional. Sightings run shallowest layer first, one per layer.
  - `status: preliminary` pages ship. An agent wrote their words so that the thing can be logged, they are held to every
    style rule, and they wait for the owner's rewrite (`npm run writing:report -- --pages` lists them).
  - `status: draft` pages are shown in debug builds only, and a shipped page may not name one under SEE ALSO. The `virtual:manual-files` plugin in `vite.config.ts` leaves
    them out of production bundles, so unfinished copy never ships.
  - At load, `manual-registry.ts` `enforce()`s that every sighting resolves (entity in that layer's library, critter
    species, topic prop, the room's cast), that nothing is claimed twice, and that SEE ALSO names real entries.
- **Drafts come from the naming desk:** `python3 -I scripts/manual-from-desk.py` writes a draft for every desk record
  whose entity still exists, is not deleted or folded into another record, has a resolved name, and has no manual file
  yet. Verified merges and variants become extra sightings. It never edits an existing file, so rerunning it only adds
  pages for new records. Promote a draft by editing it and setting `status: approved`.
- **The style guide is `docs/field-manual-style.md`.** `styleProblems()` in `src/game/manual-style.ts`
  checks its rules. `manual-registry.test.ts` runs it over every loaded entry: approved entries must match their
  recorded `LEGACY_STYLE_DEBT` exactly (the debt can only shrink), and drafts are exempt only from the rules that need
  hand-written prose (name wording, blurb and note shape and length, detail note length).
- The owner may hand-write the entries.

## The 3D rooms' cast (2026-12-25)

- **Who is in a room** is `src/render/world3d/cast.json`, the keys of each room's critters and props.
  `scripts/world3d/cast.mjs` writes it from the finished rooms; every `cast:` sighting is checked against it at load.
- **A click** asks `entryForCast(key, room)` in `src/game/manual.ts`: the page with that `cast:` sighting, else the page of
  the 2D prop with that id in the same layer, else the page of that id (a layer's own species). A test holds every key
  to a page that ships.
- **Their pages** come from `scripts/manual-from-cast.mjs` (`status: preliminary`), which never touches a page that
  exists. A character in several rooms has one page, filed under the first, with a sighting for each room.
- **Rarity.** Seven steps: common, uncommon, rare, epic, legendary, mythic, error. The rooms deal their own critters
  (`design/fidelity/ideas/lib/roll.js`); a page shows the rarity's share of them after the word (`RARITY_SHARE`, dealt again by `rarity.test.ts`). The gates at the top of this
  document still place the 2D world, and refuse epic, legendary and error.
- **Plates** are stills in `public/cast/`, one for every key in `cast.json`, fetched when a page first shows one;
  `src/render/models/cast-plates.json` has their sizes. They lie on slate, because they are drawn with a dark outline. An
  appearance in a layer with a room shows what stands there (`castKeyOf` in `src/game/manual.ts`); any other keeps its 2D
  drawing. After a room's cast changes, run `scripts/world3d/cast.mjs`, then `scripts/world3d/prop-stills.mjs` (draws the
  props and the 2D game's own critters from the rooms), then `scripts/world3d/plates.py --sheet out.png`, and look at the
  sheet. Their models, which can be turned, come after the stills: `scripts/world3d/models.mjs`, then `scripts/world3d/reach.mjs`.
- **What the drawers list** (`isListed` in `src/game/manual-book.ts`): pages of what the rooms hold, and any page already
  logged. An old page that is neither is left out until it is logged. The save is never touched.

## Creatures you can turn (2026-12-25)

- **Packs.** `public/models/<layer>.<hash>.js`, one a layer, plus `shared`; `src/render/models/models.json` says where each key is. A key is in one pack, that
  of the layer its still was drawn in. `files.ts` fetches them, `look.ts` draws them with the game's own three.js.
- **The still shows first,** and the live model takes its place at the same size, side and moment. No WebGL, or a file that doesn't arrive: the still
  stays and the page works. One plate (`src/ui/manual/live.ts`) serves the whole manual and asks for frames only while something moves.
  The model is built once the still has been painted, also when its pack is there already.
- **A model with a fault** (its pack throws as it is loaded, built or drawn) stays a still in the shipped game: the log gets the fault itself, that one
  isn't tried again before the page is loaded anew, and the others still come alive (owner, 2026-12-26; as a room does, `Dive.fail`). The debug build and
  the tests fail loudly. A WebGL context that is lost already when the browser gives it counts as none.
- **A model that is dear to draw** (more than 12 ms a step, by its own time) moves less often, so that the game keeps its frames; turned by hand it is still
  drawn every frame, at the moment it stands at (`LivePlate.frame`). Dear: the golem and the leshy, whose skin is meshed anew at every step.
- **One that can never move** has `still` in `models.json` and asks for no frames. `reach.mjs` puts it there for a tick that looks at no time, clock or
  chance and changes nothing; one that moves now and then looks at the time, and doesn't get it.
- **After a room's cast changes,** once `cast.mjs`, `prop-stills.mjs` and `plates.py` have run (above):

  ```
  zsh <workshop>/tools/props/slot.sh node scripts/world3d/models.mjs --workshop <workshop> --sheet out.png <layer>
  zsh <workshop>/tools/props/slot.sh node scripts/world3d/reach.mjs --workshop <workshop> <layer>
  ```

  `<workshop>` is `.lavish/fidelity`, in the main checkout only. Look at the sheet: the still, the model just so, and its four sides. `reach.mjs`
  measures the room each needs to turn, and finds those that never move; a test fails until it has run. Name no layer to pack them all.

## Save v2

- `nullion.manual.v2`: per `(entry, layer)` appearance, the first-seen `{ puzzle, at }`, plus the wet-stamp set.
- Migrate v1 once: its sightings get `puzzle: null`, shown undated.
- Unknown ids are dropped and a corrupt save is quarantined, each with a visible notice. Never silent.
- Included in the planned JSON export.

## Around the manual

- **Explore after the run.** Once the day ends, the end card offers scroll-only exploration down to the deepest
  layer you reached + 1.
- **"Today in the stack"** on the end card counts today's gated rarities by tier and layer, without naming them.
- **The hover pill** loses its %. A logged sprite flies into the book icon.

## Volumes (2026-12-14 to 2026-12-25)

Until the cabinet the manual was three volumes on a shelf: Daily, Endless, and a blank one for The Nulland Void (`docs/decisions.md`, True Endless). One
cabinet holds Daily and Endless now, and the black drawer keeps the third's place. Numbers, tags and homes did not change.

## What gets a page

- **Written pages:**
  - all 40 species (a core species on each of the 29 layers (the five split layers of 2026-12-06 share their family's), plus 11 alternates);
  - the 38 anchors;
  - about 2 signature props per layer;
  
  That's roughly 135 pages. Every other scatter prop goes into **Appendix A · Specimen Catalogue**: plates only,
  auto-named, collectible, no prose.
- **Daily-only rares.** Draw an alternate species for each of the 9 Daily layers that lack one (today only
  Application has one, the butterfly). Those 10 are the Daily-only rare critters, and they never spawn in Endless.
- **Sprite pass first.** Before any Endless page is written, every species gets a distinct silhouette with at least
  a 6×6 px body. As of 2026-11-26, SMRAM, Landauer and Bandgap are specks; and the two
  MINIX species are recolours of each other.

## Build order

1. **Rarity gates in placement, plus the measuring test. Done 2026-11-26.**
   - `src/game/rarity.ts`: `spawnsOn`, `gateFor`, `presenceRate`.
   - `PlaceGeom.gate` in `v4/place.ts`, wired up in `v4/world.ts`.
   - Tests: `src/game/rarity.test.ts` and `src/render/v4/rarity-world.test.ts`. The second checks phone, laptop and
     desktop viewports: an off-day prop is never placed, bleed included, and an on-day prop is placed on at least
     95% of its days.
   - Scaffolding changes:
     - critter entries are common (core species);
     - the four entries with an anchor appearance (small-ben, silicon-heart, kernel-furnace, vault-keeper) are
       common, because anchors are landmarks and never gated;
     - question-reactive anomalies show no %, since no honest day-share describes them.
2. **Save v2. Done 2026-11-26.**
   - `src/game/manual-save.ts`: strict parse, the v1 migration, and pruning of entries or layers that no longer
     exist.
   - `ManualStore` stamps `{ at, puzzle, prompt? }` and tracks wet stamps.
   - `main.ts` supplies the context and shows load notices.
   - Tests: `src/game/manual-save.test.ts`.
3. **The UI.** The binder, 2026-11-27, with volumes from 2026-12-14; replaced by the cabinet 2026-12-25.
4. Entry content: hand-written against the style guide.
