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
  of `RATE_WINDOW` (1,461) seeded days, and the manual shows that number. `src/render/v4/rarity-world.test.ts` checks
  that placement follows the gates.
- **Gated props are non-anchors**, or the placement rules get an explicit "may be absent" case.
- **Critters.** A layer's core species is always present (common). The alternate species
  (`critters.alt` in a layer's module) become the uncommon and rare critters, gated the same way, each with its own entry.
- **Reach is separate from rarity.** The page shows the habitat; it doesn't fold the odds of reaching a layer into
  the %.

## The book: an archive binder of manual pages

- **The object.** A slate vinyl ring binder of punched bond pages, with index-tab dividers per chapter.
- **The palette.** Bond (`#f1f0ec`), toner ink, slate. Stamp red and blue pencil mark only what the player adds. No
  yellows or ambers outside the plates.
- **Type.**
  - Body: TeX Gyre Termes, regular, bold and italic, self-hosted. It's a free Times Roman revival (GUST Font License;
    check the current wording before shipping), and Times was troff's default face.
  - Stamps: Courier Prime.
  - Pencil: a hand font.
  - Text renders smooth; the plates are pixel art at integer scale. The binder is a real object laid over the pixel
    world.
- **On screen.** The binder opens over the dimmed game: a two-page spread on wide screens, one leaf on phones,
  Escape closes. It opens on the page you last read.
- **Motion.** The cover swings open in 3–4 stepped frames. Page turns are a 4-frame stepped leaf flip. A chapter jump
  riffles the pages. All of it is instant under reduced motion.

## Structure

- **Front matter.** A title page, then `intro(7)` ("how to read this manual", which explains rarity, habitats and
  sealed chapters), then the contents.
- **Chapters are layers**, in descent order: Application 1 … Ring −3 10.
  - A man tag's number is its chapter: `LOCK-NESS(4)`.
  - Page numbers are section-style: `4-6`.
  - A chapter you haven't reached is **sealed**: the divider carries a blue SEALED stamp and the depth needed, and
    its pages are blank.
- **Families** (entries that appear in several layers) live in the chapter of their shallowest sighting. Each deeper
  chapter gets a cross-listed stub. An entry's kind stays its current name, shown as a small glyph.
- **Permuted index (KWIC)** is the search page:
  - every word of every logged entry's NAME line, rotated and alphabetised;
  - typing filters the rows;
  - locked entries index only their rumour.

## An entry page

- **Left leaf.**
  - The plate: the real sprite at integer scale with its animation overlay. Critters are drawn by the critter
    renderer, not separate doodles.
  - The appearance strip: one figure per layer, with silhouettes for appearances not yet seen.
- **Rarity, under the left leaf's figures.** A hand-pencilled note, e.g. "rare · 20%", with the tier word
  scrawled over by a highlighter mark. There is no SYNOPSIS section.
- **Right leaf**, as a man page:
  - **NAME:** one line.
  - **HABITAT:** a 10-cell stack strip.
  - **BEHAVIOR:** critters only, from the layer's `critters.motions`.
  - **DESCRIPTION.**
  - **BUGS:** one dry line.
  - **SEE ALSO.**
- **The first-sighting stamp is a date only** (e.g. `26 NOV 2026`).
  - A fresh stamp is **wet**: bright and glossy until you view the page, then it dries.
  - A chapter tab with wet stamps carries a small red dot.
  - The stamp thunks down, with a shake and a sound, the first time you open that page.
- **A locked entry** reads "This page intentionally left blank.", with a faint silhouette and a one-line pencilled
  rumour giving the habitat hint.
- **Not included:** field marks, sighting counters, errata slips, dog-ears.

## Variations (owner's idea, 2026-11-27)

- **Many props and critters are the same character** in another colour or size: the critter colour variants, and
  near-copies of a prop across layers.
- **These can merge into one entry with variations.** In the binder's figure strip each thumbnail is outlined in its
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

  <!-- optional comment lines -->
  Glides lazily over sunlit app windows and perches on anything with a flat titlebar.

  > Represents lightweight UI animations and foreground events fluttering above the stack.

  ## Sightings
  - application · critter · Sunlit blue & gold feathers gliding across the desktop sky.
  - application · app-spinner
  - application · topic:tp-dsa-tree · Appears on screens during Data Structures & Algorithms prompts.

  ## Bugs         (optional, one line)
  ## Rumour       (optional, one line)
  ## See also     (optional, "- <entry id>" lines)
  ```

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
  hand-written prose (rumour, name wording, blurb and note shape and length, detail note length).
- The owner may hand-write the entries.

## The 3D rooms' cast (2026-12-25)

- **Who is in a room** is `src/render/world3d/cast.json`, the keys of each room's critters and props.
  `scripts/world3d/cast.mjs` writes it from the finished rooms; every `cast:` sighting is checked against it at load.
- **A click** asks `entryForCast(key, room)` in `src/game/manual.ts`: the page with that `cast:` sighting, else the page of
  the 2D prop with that id in the same layer, else the page of that id (a layer's own species). A test holds every key
  to a page that ships.
- **Their pages** come from `scripts/manual-from-cast.mjs` (`status: preliminary`), which never touches a page that
  exists. A character in several rooms has one page, filed under the first, with a sighting for each room.
- **Rarity.** Seven steps: common, uncommon, rare, epic, legendary, mythic, error. The rooms deal their own cast, and
  nobody has measured the shares, so a page of a layer with a room shows the word and no rate. The gates at the top of this
  document still place the 2D world, and refuse epic, legendary and error.
- **Plates** are stills in `public/cast/`, one for every key in `cast.json`, fetched when a page first shows one;
  `src/render/models/cast-plates.json` has their sizes. They lie on slate, because they are drawn with a dark outline. An
  appearance in a layer with a room shows what stands there (`castKeyOf` in `src/game/manual.ts`); any other keeps its 2D
  drawing. After a room's cast changes, run `scripts/world3d/cast.mjs`, then `scripts/world3d/prop-stills.mjs` (draws the
  props and the 2D game's own critters from the rooms), then `scripts/world3d/plates.py --sheet out.png`, and look at the
  sheet. Their models, which can be turned, come after the stills: `scripts/world3d/models.mjs`, then `scripts/world3d/reach.mjs`.
- **What the volumes list** (`isListed` in `src/game/manual-book.ts`): pages of what the rooms hold, and any page already
  logged. An old page that is neither is left out until it is logged. The save is never touched.

## Save v2

- `nullion.manual.v2`: per `(entry, layer)` appearance, the first-seen `{ puzzle, at }`, plus the wet-stamp set.
- Migrate v1 once: its sightings get `puzzle: null`, shown undated.
- Unknown ids are dropped and a corrupt save is quarantined, each with a visible notice. Never silent.
- Included in the planned JSON export.

## Around the manual

- **Explore after the run.** Once the day ends, the end card offers scroll-only exploration down to the deepest
  layer you reached + 1.
- **"Today in the stack"** on the end card counts today's gated rarities by tier and layer, without naming them.
- **The hover pill** loses its %. A logged sprite flies into the book icon (like the REACHED badges).
- **Volume scope.** Volume I is the Daily stack; Volume II the rest of Endless (Volumes, next section).

## Volumes (built 2026-12-14)

Superseded 2026-12-25: the manual is one cabinet with a drawer for every layer of the stack
(`docs/superpowers/specs/2026-12-25-field-guide-cabinet-design.md`). Chapter numbers and man tags stay as below.

The manual is three volumes on a shelf (decided 2026-12-03, `docs/decisions.md`, True Endless): **I Daily**,
**II Endless**, **III The Nulland Void**. The "Show Endless creatures" toggle this section used to plan is gone.

- **The model** (`src/game/manual-book.ts`): a list held each volume's layers (its chapters) and the layers it
  owns. An entry's **home volume** is the first that owns one of its appearances (`homeLayer`), so anything seen in a
  Daily layer lives in I, the rest of Endless in II. Volume III owns the True Endless layers but has no book: an entry whose home would be III throws at load, and its spine stays blank.
- **Chapters.** Volume I: the ten Daily layers. Volume II: every layer of the stack in `STACK_ORDER` (Daily's Kernel
  before the Endless kernel run), so the stack reads in order; its Daily chapters hold only stubs, which open Volume
  I ("see Vol. I" on its contents). Endless-only chapters are lettered beside their Daily neighbour: `0a`, `0b`
  above Application; `2a`, `2b`, `3a`, `5a`–`5f` (the Endless kernel), `6a`, `8a`, `8b`, `9a`, `10a`, `10b`; the
  silicon and physics layers below Ring −3 are `11`–`17` (`ENDLESS_CHAPTER_NO`). Man tags are the home chapter's,
  so Daily numbers never change.
- **Front matter.** Volume I: title, `intro(7)`, contents, notes. Volume II: title and contents. Each volume has its
  own index.
- **A page** shows only its home volume's habitat strip (10 cells in I, the whole stack in II) and figures, and under
  the strip the **I · II · III spine mark**: the open volume inked, another lit (a link) where the entry appears in
  that volume's own layers. II jumps to the page, or to the chapter list holding the stub of its first Endless-only
  appearance; III lights grey and is not a link until the Void has a book.
- **Rarity** reads "% of days" in I and "% of runs" in II (the same measured share: gates roll on the world seed,
  the run seed in Endless).
- **Opening** (`FieldManualBinder.open(entryId?, layer?)`): at an entry's page in its home volume; in play, at the
  chapter of the layer the player is at, in the volume that owns it, staying on the last page read when it is in
  that chapter; on the title screen where it was left; the first time, the shelf. The **Shelf** bookmark zooms out.
  The saved place (`manual.spread`) is `{ last, pages }`, one folio per volume; the pre-volume bare folio reads as
  Volume I's page.
- Endless chapters seal like Daily ones, by `ManualStore.hasReached` (Internet, the top of Endless, is always open).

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
   - `src/game/rarity.ts`: `spawnsOn`, `gateFor`, `presenceRate`, `shownRate`.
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
3. **The binder UI. First cut done 2026-11-27.**
   - Replaced 2026-12-25 by the cabinet of drawers in `src/ui/manual/`, laid out by `src/game/manual-file.ts`; what follows is history.
   - It is the only Field Manual UI (the old card grid is gone).
   - Done:
     - front matter, contents and chapter dividers (sealed by reached layers: `ManualStore.noteReached` is called
       from the HUD's REACHED badges and from logging);
     - chapter lists with cross-listed stubs;
     - entry spreads with animated real-sprite plates (critters via `CritterSystem.portrait`), the figure strip and
       pencilled rarity under the figures;
     - man-page text, the HABITAT bar and BEHAVIOR;
     - date stamps that stay wet until viewed and thunk on first view;
     - locked and sealed pages;
     - the permuted index with search;
     - stepped open, turn and riffle motion; remembering the last page; one leaf at a time on phones.
   - Still to do: BUGS and SEE ALSO content (the fields exist and are rendered when set).
   - Volumes: done 2026-12-14 (the Volumes section above).
4. Entry content: hand-written against the style guide.
