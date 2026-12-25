# Debug inspector

Debug builds only (`npm run dev`, `npm run build:debug`; `npm run build` drops `src/debug/` entirely). It replaced the
🐞 panel, the icon rail, the quip drawer and the header Endless select on 2026-11-29. The design brainstorm, with
screenshots of the old surfaces and the B × D hybrid prototypes, is in `.lavish/debug-overhaul/`.

## Shape

- **`src/debug/registry.ts`** (DOM-free, `registry.test.ts`): every control is an `Entry`, declared once: `toggle`,
  `select`, `date` (valued: they have a `default` and can be marked `restarts`), `range`, `action` (with explicit
  `args`: a picker each, never a hidden cycle counter), `readout`, and `panel` (renders itself: the quip inspector).
  It owns search, pins, the remembered args of each action, and `diffs()` (every valued control that differs from its
  default). Duplicate ids, a default that isn't an option and bad args all throw.
- **`src/debug/entries.ts`**: the entries themselves, grouped Run · World · Looks · Events · Quips · Data, plus the
  status line and `stateLink()`. Settings entries are all ↻: any settings change restarts the day (`settings.subscribe`
  in `main.ts`), and the UI says so instead of surprising you.
- **`src/debug/demos.ts`**: the demos (tier dives, sink, sample day, end card, watchdog, glitch lines, table check),
  playing real answers from the live game's prompts.
- **`src/debug/scroll-finale.ts`**: scrolling to the bottom of Endless in scroll-only mode plays the Singularity finale
  the way the Events button does (`playFinale` in `entries.ts`: a simulated run of real bank answers, so the end card
  has frames and answers). Toggle: Events → "Scrolling to the end of Endless plays the finale" (on by default; stored
  in `nullion.debug.scrollFinale`). Needed because the scroll stops at 2,560 frames, short of the hole's centre
  (2,562), and scroll-only mode never runs the answering loop that starts the finale in play.
- **`src/debug/inspector.ts` + `.css`**: the view. Status line, pins, one search, tabs. **Now** shows every change
  from the defaults as chips (✕ reverts one), Revert all, ⧉ Link, then your pins as full rows.
- **`src/debug/menu.ts`**: mounts it all (and the debug-only player icon and menu). `DebugHooks` is what `main.ts`
  hands over, including `stackMode()` / `setStackMode()` for Daily / Endless / True Endless.

- **`src/debug/desk.ts` + `desk-core.ts` (`desk-core.test.ts`) + `desk.css`**: the prompt desk (owner, 2026-12-07),
  for probing prompts with no clock. The wide button pinned under the inspector's body (the `data.desk` entry,
  passed as `footer` to `mountInspector`) opens it. Pick any approved prompt (search, or Random: drawn evenly from
  the pool), type answers: each is judged by the answer set play uses (Run → Answer set), so it shows the tier, the
  frames and whether play would ask to confirm. A rejected guess is looked up in this prompt's Inbox and, as an exact
  hit, in every other category (drafts and retired too), so it says *unplayed*, *elsewhere* or *nowhere*. Scope
  reveals the `>` line, hidden at first for a cold read. Rejected guesses go to the desk's own log (`desk.misses`,
  Copy log gives the same Markdown as play's export), never play's: desk misses are coverage evidence, play misses
  are how prompts read. Nothing on the desk touches the day, the save or the Field Manual. No bank edits from here:
  findings go to GitHub issues (label `blind-spot`).

## Use

- **Open:** the 🐞 (bottom-right) or the `` ` `` key. **Search:** `/`; Enter runs (or flips) the first result; Esc
  clears, then closes. ← / → step the glitch demo while its reveal is open.
- **Pins (◆ on a row):** one tap flips a toggle, steps a select, or reruns an action with its last args. They show
  in the inspector's pin row and on the Now tab; on desktop, closed, also as chips above the 🐞. Phones keep only
  the 🐞 when closed (chips would cover the console). Stored in `nullion.debug.registry`; first-run pins are
  `DEFAULT_PINS` in `entries.ts`.
- **Link** copies `?endless`, `?seed`, `?look.*` and (scroll mode) `?depth` for the current state; settings that a
  link can't carry yet are named in the notice. Clipboard writes fail on plain-http LAN addresses (a phone on the dev
  server): a prompt shows the text instead.
- **The first-run intro:** Run → First-run intro, or `?intro=1`; any other query keeps it from playing (`docs/intro.md`).
- **Phones** (≤ 720 px, or coarse pointer ≤ 1024 px): a bottom sheet above the keyboard, half or full height (▴/▾).
  Desktop: a dock on the right.

## Adding something

Add an entry to `debugEntries()` in `entries.ts` with a stable id (pins and remembered args are stored by it; a
renamed id drops its pin with a console warning). A demo's logic goes in `demos.ts`. Nothing else needs wiring: tabs,
search, pins and the Now diff all come from the registry.

## Next (pass 2)

Scenes: named starting states (a set of entry values plus where the game is, e.g. "Endless · 1 ♥ · Ring −1"),
saved from the Now diff and loadable as links. They need small game entry points (start at round N, set hearts).

## The 3D dive trial (`?world=3d`)

A trial of the dive through the finished 3D rooms, to settle its feel and the framing across screens before the real
version is built (owner, 2026-12-24: small camera moves only; the 3D world replaces the 2D one once all layers are done,
so there is no lasting way to mix them). `src/debug/world3d.ts` sets `Scene.backdrop`, which only a debug build does.

- It needs the dev server and the built layer pages in `.lavish/fidelity/` (not in git): each room is that page in a
  hidden frame. Until a room has loaded (about 20 s for all six), the 2D world shows. The dev server hands `.lavish/`
  out as it is and doesn't watch it (`vite.config.ts`, `workshop`), so reload the page after rebuilding a room.
- Options: `&day3d=N` (which day's critters), `&phone=shot|crop|pan|whole` (upright screens; `shot`, the
  default, is each room's own upright framing from `phone.js`), `&rooms=N` (how many rooms load at the start, default 6;
  `0` is the 2D world, for comparing), `&warm=N` (how often they are drawn while loading). The panel fetches a deeper
  room when a dive asks for it and lets go of the one unused for longest (`Dive.have`): ten at once fill a 16 GB Mac.
- **Rooms are taller than their approved picture** (owner, 2026-12-24): the approved picture is the arrival view, and each
  frame of depth slides the lens down into the room's own floor (`window.SP_DOWN` in `three/kit.js`; `ZONE` rows by the
  last frame, larger steps first). Depth still decides when a room changes.
- **The usual fall** (`blend`): both rooms slide up, each one's colours drift to the other's, then the new room comes
  through along a wide uneven front, its lit things last.
- **One-offs** (`src/debug/world3d-crossings.ts`): made for one pair, and played only as the last crossing of a fall. The
  ways down are real 3D in the arriving room's own scene (the kit in `dive/descents.js`, then that room's file in
  `dive/ways/`): the camera sinks from high above to exactly the approved eye, on phones to the upright shot. The first
  of each pair plays unless the panel picks another; `&dive=fall` plays the usual fall everywhere. Endless has other
  rooms in between, so a pair's one-off does not carry over to it.
- **The panel** at the bottom left picks a dive, plays it again (R) and slows it: 1, ½, ¼, ⅒, pause (P), one picture on
  (.), hide (H). It drives one clock for the game and the rooms (`world3d-clock.ts`); `&noviewer` leaves it out.
- `design/fidelity/dive/`: `drive.mjs` plays and films real days, `film.sh` makes the film, `stall.mjs` lists every
  pause over 100 ms, `exact.mjs` films single dives picture by picture on that clock, so no film stutters (it says nothing about real speed;
  don't edit `src/` meanwhile, the dev server reloads; `PHONE=390x844` films an upright phone), `way.mjs` films one way
  down from its room's page alone, `tall.mjs` draws rooms at any slide or moment of a way
  down, `arrive.mjs` fails if an approved picture changed or a way down does not end on it, `prof.mjs` says what the long frames do. All run through `tools/props/slot.sh`, one at a time:
  two together starve each other.
