# nullion

A daily computing trivia game in the style of krillion.io. There are 7 prompts a day ("Name a type of lock"). Each accepted answer pushes stack frames, and the player's cursor descends the software stack, from Application down to Ring −3. Pixel art. The site is static, with GitHub Pages as the target.

Current stage: **offline playtest prototype.** The open question is which answer dataset and rarity strategy to use, and playtesting decides it. Don't build backend infrastructure before playtests justify it.

The owner's open review queue (content approvals, naming, writing, feel checks) is `REVIEW.md`; check it first, and keep it current in the same commit as any work that adds, resolves or changes an owner decision (`docs/review-sheets.md`). Review sheets (`REVIEW-*.md`) are always presented in priority order, with reasons and examples per item; the format is in `docs/review-sheets.md` (WIP). What's next lives in `ROADMAP.md`.

**This file loads every session, so it holds only commands, conventions, locked decisions and pointers.** Feature reference lives in `docs/` (map below). `src/docs.test.ts` fails if this file grows past 16 KB: move detail to the matching doc instead of adding it here.

## Version

Two tracks (owner, 2026-12-02: one number had mixed bank growth with game changes).

- **Game version:** `package.json`'s `version` (semver, `0.x`; the pre-release tag is the stage: `0.4.0-alpha`), read from `src/version.ts` (`VERSION`, `STAGE`, `VERSION_LABEL`).
- **Bank version:** derived, never bumped. It is the date and hash of the last commit touching `bank/` (`vite.config.ts` → `BANK`, `BANK_LABEL` "bank 2026-11-30", `+dirty` for uncommitted bank edits; `BANK_URL` links the commit's bank). A shallow clone fails the build, so CI checks out with `fetch-depth: 0`.
- **Where they show:** the game version on the title; both in Settings, at the foot of the end card, in missed-answer reports (`BUILD_LINE`) and as `nullion.version` / `nullion.bank` in the console.

Game-version rules (owner, 2026-11-30; versioning had stalled because "release-worthy" never prompted anyone):

- **Player-visible** means the shipped game changes: `src/` outside `src/debug/` and tests, `writing/`, or the art. Bank content (categories, tiers, picks, aliases) is the bank version's and needs no line or bump. Scripts, docs, `design/`, drafts, the debug build and tests are neither.
- **Same commit:** a player-visible commit adds one line under `## Unreleased` in `CHANGELOG.md`, ending with its bump, `(minor)` or `(patch)` (owner, 2026-12-08: `npm run bump` reads the level off them and refuses an unmarked line).
- **Which bump** a line takes: **minor** for a new mode, screen or feature, a rule change that alters results (scoring, the tier table, layers, matching), or a save-format change; **patch** for fixes and copy only; none otherwise.
- **Call it out, proactively:** when a task the owner calls done leaves player-visible lines in Unreleased, and before any push, say in one line which bump it warrants and why, and ask. Cutting it: `npm run bump` (`scripts/bump.mjs`; `-- minor|patch` overrides the lines, `--dry-run` shows the plan, `--push` pushes branch and tag, `--trailer` adds commit trailers) sets the version in `package.json` and `package-lock.json`'s two root fields, moves Unreleased under `## <version> — <date>`, commits only those edits (from HEAD's copies, so other sessions' dirty or staged edits stay out) and tags `v<version>`. The tag and its push wait for the owner's yes.
- **Player-facing release notes** don't exist yet; when they do, their prose lives in `writing/` like all the game's words (`CHANGELOG.md` is the dev log).
- **Stages** (alpha, beta, 1.0) are not pre-set goals or checklists: they are moments the owner and Claude decide together. Never propose one from a bar being met.

## Commands

- `npm run dev`: dev server with the 🐞 debug inspector (`src/debug/`, see `docs/debug.md`): ` opens it, / searches every control; tabs Now (changes from defaults, pins) · Run · World · Looks · Events (the demos) · Quips · Data. Every control is declared once in `entries.ts`.
- `npm test`: vitest. Covers core rules, matching, data integrity, obvious-answer checks, the game loop, Card Catalog registry/store (`src/game/catalog.test.ts`), reaction timelines (`src/render/reaction-fx.test.ts`), reveal layout overlaps (`src/ui/reveal/reveal-layout.test.ts`), RHS layer stack (`src/ui/layer-stack.test.ts`), the HUD flow in happy-dom (`src/ui/hud.test.ts`), and the content pipeline's regression tests (`scripts/bank/tests`, stdlib unittest, run by `src/pipeline-scripts.test.ts`: a pipeline fix gets a test there).
- `npm run typecheck`
- `npm run build`: production build into `dist/`. The debug menu is stripped out.
- `npm run build:debug`: same, with the debug menu, into `dist-debug/`.
- `npm run hooks` (once per clone): installs `scripts/hooks/pre-push`, which refuses a push whose `bank/index.md` doesn't match the commit's own bank files (it checks the commit in a throwaway worktree, not your working tree).
- `npm run review`: the review surface for the `REVIEW-*.md` sheets (`review/`, http://127.0.0.1:4871); it writes ticks and `owner:` lines into the sheets (`docs/review-sheets.md`).
- Debug deep links: `?depth=N` opens scroll-only mode parked at depth N. `?look.<slot>=<value>` sets a look (saved like the menu does), e.g. `?look.cursor=block`. Both stacks are drawn as 3D rooms (`docs/rooms.md`).
- More debug links: `?perf=1` times 120 scene frames and writes `PERF avg/p95/max` into the title and a box on the page (headless only schedules frames for screenshots, and virtual time freezes `performance.now()`, so measure over the DevTools protocol in real time).

## Locked design decisions

- **Tiers.** Rarer means harder to reproduce. Frames per answer:

  | Tier | Frames |
  |---|---|
  | Off-by-one | 1 |
  | Works on my machine | 1 |
  | Null pointer exception | 2 |
  | Memory leak | 3 |
  | Race condition | 5 |
  | Heisenbug | 8 |
  | Bit Flip | 13 |

  - Works on my machine mirrors krillion's "Too Clever": the answer a player types to be cute: a pun, a gotcha, a joke pick (TempleOS, bogosort) or the "obscure" pick everyone reaches for (Dvorak); never one that only rewards knowing the field (rerere, futex: owner, 2026-12-08, from krillion's real picks, `docs/research/krillion-internals.md` §7.4). None is the default (people categories: always); as many as are equally good (owner, 2026-12-08: bogosort and sleep sort; it was at most two), each with a quip aimed at the player; owner-picked puns that aren't members (krillion's Dr Pepper) are allowed (`WOMM_RULE` and the Sonnet `womm_sceptic` in `scripts/bank/pipeline.py`; the krillion-style re-pick, applied 2026-12-24, is `design/womm/krillion-repick-2026-12-08.md`).
  - Bit Flip is exactly one hand-picked answer per question. Data loading enforces this. It is rare AND storied: almost nobody types it, and it has a story (a first, a feat, an oddity, a cautionary tale) that makes the reveal land, like the Atlas Supervisor (operating system) or mrustc (compiler); obscurity alone is not a story (`BITFLIP_RULE` and the Opus `bitflip_judge` in `scripts/bank/pipeline.py`, 2026-12-02).
- **Layers** (in `src/core/layers.ts`):
  - Thresholds: Application 0, Runtime 3, Libraries 6, OS userspace 10, Kernel 15 (syscall boundary), Drivers 22, Firmware 31, Ring −1 42, Ring −2 58, Ring −3 91. Rebalanced 2026-11-26 after a player-profile simulation showed the old ones kept typical players above the syscall and made the rings near-unreachable.
  - Intended feel: a typical day crosses into the kernel; a day of mostly deep cuts reaches Ring −1; Ring −2 needs at least one Bit Flip; Ring −3 needs a perfect day.
  - Only a perfect day (7 × 13 frames) reaches Ring −3. Tests pin these properties; change a test only on purpose.
- **Data model.** A term is stored once, with tags. Each tag carries that term's tier for that category, so "heisenbug" is Works-on-my-machine for "Name a type of bug". Each question queries one tag.
  - Duplicate keys within a category are a data bug and throw at load time.
- **Answer sets are swappable** (`AnswerSet` in `src/core/answers.ts`). Register new ones in `SETS` in `src/main.ts` to compare them in the debug menu.
- **Missed-answer reports and question submissions** go through prefilled GitHub Issue links. A GitHub account is required, and that's acceptable. Reports are never auto-accepted.
- **Day rollover:** local midnight, Wordle-style. `src/core/day.ts` has the epoch.

## Conventions

- Invariants use `enforce()` from `src/core/enforce.ts` and throw loudly. Expected conditions are handled explicitly, never with silent defaults. Missing localStorage is an expected condition.
- Keep game rules in `src/core` and `src/game`, free of DOM code, and test them.
- **Group by context, sort by behavior** (owner, 2026-12-28): a folder is a part of the game, a file one job in it, with its test and stylesheet beside it. A file is worth having if it hides something or changes for its own reason; `src/style.css` only lists the sheets.
- Imports: `./` in the same folder, else `#src/…`, never `../`. Sums, easings, timelines, boxes, hashes: `src/math/`. Letters, sprites: `src/pixel/`. Shared colors: `src/palette.ts`. Look there before writing one; tests fail on a copy.
- There is no hand-written answer set: the game, the debug build (its Events demos and `?endcard=1` play real answers from the live day's prompts) and the tests (`src/test-support/bank-set.ts`: seven approved categories loaded from `bank/`) all use the real answer bank. A test that names an answer names a real one.

## Research

- `docs/research/krillion-internals.md`: how krillion and algillion validate and score answers, plus a survey of clones.
- `docs/research/data-sources-and-hosting.md`: knowledge-base coverage of deep terms, rarity signals, GitHub Pages and Actions constraints.
- `docs/research/category-definition.md`: formal category definitions (genus–differentia, N/S conditions, disagreement as a measure, ambiguity, metonymy); basis of `docs/category-card.md`.

## Where things live (read the doc before working in that area)

- `docs/rooms.md`: the 3D rooms, the daily's and Endless's: living rooms and stills, the fall, packing (`scripts/world/`).
- `docs/world.md`: layers (`src/layers/`: `meta.ts`, `sound.ts`, adding a layer), render and HUD parts.
- `docs/debug.md`: the debug inspector: registry, entries, pins, the Now diff, adding a control or demo, shortcuts, phone layout.
- `docs/gameplay-ui.md`: looks (`LOOK_SLOTS`), reduced motion, the end card, in-play animation (title, dives, tier reactions, reveal, RHS stack), Card Catalog UI and files, console forms, art and UI style pointers. Style guides: `docs/art-style.md`, `docs/ui-style.md`; Card Catalog: `docs/card-catalog.md` (+ `card-catalog-style.md`).
- `docs/answer-bank.md`: the bank format, matching, outside answers, what counts as an answer, the rules every bank edit obeys, and the map of the bank docs: `docs/bank-harvest.md` (building and re-sourcing with `scripts/bank/pipeline.py`, sources, recall, misses, Inbox, proposing, vetting), `docs/bank-names.md` (aliases, short forms, casing, search queries), `docs/bank-scoring.md` (tier evidence, recency).
- `docs/archive/`: finished plans and settled items, history only.
- `docs/modes.md`: stack modes (`src/core/modes.ts`) and Endless (hearts, frames, saved runs, end card). The original Endless design is archived in `docs/archive/endless-plan.md`.
- `docs/persistence.md`: daily save, anti-cheese deadlines, Card Catalog save.
- `docs/sound.md`: the sound language (the game is in C, the three kinds of trigger, what background noise is acceptable), then the engine: procedural Web Audio, the finale score, background silence, favicon. What each layer should sound like and why: `docs/sound-direction.md`. Real recordings and chip copies derived from them: `docs/sound-derivation.md`.
- `docs/performance.md`: what makes the game stutter, how to measure it (`scripts/perf/`), rooms in workers.
- `docs/devices.md`: phones (visual viewport, keyboard) and big screens (pixel and UI scale).
- `docs/writing.md`: the game's words in `writing/<surface>.md` and how code reads them.
- `docs/events.md`: event days, a spec with nothing built (the Cyber Monday pilot was 2D): `bank/themes.md`'s `event` column names them.
- `docs/house.md`: the house of a finished run, the way back up its stack (`src/ui/house/`).
- `docs/loading.md`: the loading screen (`src/entry.ts`, `src/loading/`), and baking its drawings again when a room changes.
- `docs/intro.md`: the first-run intro (`src/ui/intro/`): who sees it, its shots, what it asks of the world.
- `docs/pins.md`: pins, the owner's "pin this" (`pins/<slug>.md`, one each: deferred work and watch-outs; a settled rule goes to its doc, a brainstorm to a design doc). The finishing commit deletes the pin and wakes what waits on it; `src/pins.test.ts` fails on a dangling `wake: pin:`.
- `docs/art-process/`: the owner's "art process" for anything seen or heard (references, named takes, thumbnails, passes, checks, review, landed): the loop AP-0 to AP-11, the recurring critiques, agent briefs. The `art-process` skill loads it.
- `docs/void.md`: the Nulland Void's spec (story, door, worlds, stroll, lines, look, tech, scope, open). `docs/void-art-pipeline.md`: how the Void's 3D characters and sets are made (personality card → thumbnails → procedural build → rig → textures → sets → viewer), with its lessons; scripts and cards snapshot in `art/void/`, the runnable copy in `.lavish/void-achievements/`. Cast settled on the WIP blend (2026-12-15).
- `docs/decisions.md`: deferred decisions (don't lose these): world cull, hosting, other players' answers, achievements and True Endless, hearts and revives, Card Catalog as a book, Settings, past runs, odd prompts (WIP).

## Rules that bite without reading the docs

- **Import boundaries:** `src/architecture.test.ts` enforces `.dependency-cruiser.cjs`: `src/core` imports only itself and `src/text.ts`; `src/game` doesn't import ui/render/audio/layers/debug and uses no DOM globals (DOM bindings live in `src/ui`, e.g. `ui/dynamic-quips.ts` drives the pure `game/quip-engine.ts`); shipped code never imports tests; no runtime import cycles. Fix the import, or add an exception with its reason in the config, never a silent one.

- **Answer bank:** `bank/<domain>/<id>.md` is the source of truth (strict grammar in `src/data/bank-format.ts`); `npm run bank:index` regenerates `bank/index.md`, and `npm test` fails if it is stale. `(auto)` marks an unconfirmed line; the Inbox is never played; scripts never move or delete a confirmed line ("your edits win"); Bit Flip and Works on my machine are the owner's picks. Duplicate keys within a category throw at load. Scripts edit a bank file only through `scripts/bank/bankedit.py` (`write()` checks these rules and keeps `bank/links` + `bank/search` keyed to the tiers). `bank/drafts/<domain>/<id>.md` links every draft for the owner (never edit there; picks go on root `REVIEW-picks.md`). New category proposals are deduplicated against the live bank before the owner sees them (`scripts/bank/overlap.py sheet`, phases in `docs/review-sheets.md`).
- **Canonical answers:** only an entry's name as written (any case, no leading spaces) submits at once; every other accepted guess (alias, other spelling, typo) is shown corrected and waits for Enter (`isNonCanonical` in `src/core/match.ts`).
- **Scripted Claude calls run lean** (`scripts/bank/llm.py`: `--setting-sources ""`, a short `--system-prompt`, no tools): the defaults load this file and Claude Code's prompt into every call (~40x the tokens).
- **Keys never enter the repo:** `TYPESAFE_API_KEY` and others come from the environment, the Stack Exchange key from `~/.config/nullion/stackexchange-key`. Corpora live in `~/nullion-corpora`; the owner runs `scripts/backup-corpora.sh` (it stamps `~/.config/nullion/last-corpora-backup`): never run it, and only say so when that stamp is over 7 days old. They may be absent locally (`scripts/delete-corpora.sh` frees the disk once the backup is current); `scripts/restore-corpora.sh` brings them back from the Development SSD.
