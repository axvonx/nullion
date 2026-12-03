# Owner review queue

Updated 2026-12-03 (0.5.2-alpha). Things only the owner can decide, most important first. Tick or delete items as
they're done; tell Claude which ones passed and it does the mechanical part (pinning, approving, moving files,
re-running the pipeline). Claude keeps this file current as part of every task (`docs/review-sheets.md`, "Keep the
queue current").

## Review sheets, most important first

Format: `docs/review-sheets.md` (WIP). Each sheet is ranked inside too: read from the top, stop anywhere.

1. **`REVIEW-bitflips.md`: every Bit Flip re-judged as rare AND storied (2026-12-02).** 221 categories (approved and
   passing drafts) judged by Opus: 56 tricky ones first (no clean candidate, or a close call), then 112 picks that fail
   the new rule with a replacement ticked, then 53 that pass. Tick one per category, then tell Claude to pin them (it
   rewrites each `note:` from the story). For the drafts it supersedes the Bit Flip lines in `REVIEW-picks.md`.
2. **`REVIEW-picks.md`: Works on my machine, and approval, for the round-3 drafts (2026-12-02).** The 19 drafts that
   passed the calibrated head-recall gate, closest to approval first, each with an approve box; read them in full under
   `bank/drafts/`. Regenerate with `python3 -I scripts/bank/picks-review.py`.
3. **`REVIEW-tiers.md`: answers both probe models call common but banked as Heisenbug (2026-12-02).** 8 ranked cases
   with view evidence (3DO, Neo Geo AES ticked). Tick, then tell Claude: it moves them as owner edits.

4. **`REVIEW-layers.md`: the Endless kernel split, four candidate layers and 22 renames (2026-12-03).** Kernel Core
   split along one disk request (five layers recommended, with a warning that thin bands get jumped), Microcode and
   three other additions, and every compound name reduced to one noun phrase. Tick, then tell Claude: nothing is
   renamed or built until you do. The rules are pinned in `docs/decisions.md` ("Machines, zones and layer names").

Archived (decided): round 3's category sheet at `design/discover/round-3-sheet-2026-12-02.md` (20 ticked, all built),
round 2's at `design/discover/round-2-sheet-2026-12-02.md`, round 2's picks at `design/womm/picks-round2-2026-11-30.md`.

## 0. Open decisions from the bank work

- **Recency lift (dry-run, 2026-12-03):** `design/recency/summary.md` lists every `(auto)` tail line a confirmed
  two-year rise would lift one tier (`scripts/bank/recency.py`, rule in `docs/answer-bank.md`). On 44 categories
  (3,923 answers): 10 lifts (402 Payment Required, GPQA, Humanity's Last Exam, Richard Sutton, Comet, Waterfox, Kimi,
  Forgejo Actions, MXFP4, NVFP4), each with the people behind its mentions; none in 14 of the 15 static control
  categories (floating-point-format's two are new formats). Nothing is applied: `score.py --recency --apply` waits
  for your yes, after the whole-bank dry-run.
- **Wrong or borrowed Wikipedia links the recency run surfaced** (each report's section 5; they feed the scorer's
  tier today): image-file-format's WPG is linked to Winnipeg (48,603 readers a month); game-engine's Sherlock engine
  to Apple's Sherlock; five game engines to their studio's article (EGO: Codemasters, Kinetica: Santa Monica Studio,
  Enforce: Bohemia Interactive, Cobra: Frontier Developments, Jade: Ubisoft Montpellier); window-manager's dtwm to
  Common Desktop Environment. Unlink the wrong two? Does a maker's article count as the answer's own renown?
- **Luanti has no Minetest alias** (game-engine): the name it had until 2024-10 is not accepted. Add it?
- **system-on-chip scope (blocks the draft):** it fails head recall (69%) because the probe counts Intel laptop chips
  (Lunar Lake, Meteor Lake) and server chips (Ampere Altra, A64FX) as SoCs, and the scope doesn't say. In or out?
- **game-ai-technique scope:** the gap sweep's judge let general ML and search into its Inbox (Kalman filter, policy
  gradient, breadth-first search) because the Out list doesn't exclude them. Add "general ML and search algorithms"
  to Out before promoting?
- **Inbox lines to promote: 468 from the gap sweep** (`design/recall/gaps-claude-sonnet-5-5.md`, banks with the most
  real gaps first: game-ai-technique, windows-version, image-filter, serialization-format). Well-known answers the
  approved banks lacked (WebSocket, Unix philosophy, Lisa Su). Inbox lines never play. Promote by hand, or ask Claude
  for a ranked promotion sheet.
- **Two leftover merge proposals** (Claude recommends no change to either): block-cipher keeps the alias **Magma** on
  GOST 28147-89 (it is the cipher's official name); bug keeps **stack overflow** and **Stack-based buffer overflow**
  apart (exhausting the stack is not overrunning a buffer on it).
- **Notes to vet:** every Bit Flip and Works on my machine pick has a `note:` whisper, written from model memory; a
  skim for anything wrong is worth it (the Bit Flip review rewrites the ones you change).
- Keep copying Settings → Missed guesses into `design/misses/<date>.md` as you play; `scripts/bank/misses.py` triages it.

## 1. Naming desk: 221 new entities

`npm run naming` → http://127.0.0.1:4870, status filter **"new in the art pass"**. Each has Gemini's
proposed name as a write-in. Named entities get draft Field Manual pages from `python3 -I scripts/manual-from-desk.py`.

## 2. Smaller decisions

- **True Endless's name (2026-12-03):** working names agreed: the Nulland Void, nicknamed Nothing, with
  Nulltopia as its main region. Also agreed: it is a stroll, arrivals have forms,
  corruption is a rare event, and the Field Manual becomes three volumes (one home volume per
  entry, one habitat strip per page), which can be built first. Still open: the copy lines, whether an
  answer calls its subject into the scene, and which lore threads to keep. All of it is pinned in `docs/decisions.md` ("True Endless: name, fiction and shape").

- **Setpieces (2026-12-02):** the reworks run in batches (`docs/art-style.md`, "Setpieces"); look at each batch in
  the browser as it lands. S5 is agreed and True Endless is exempt.
- **Field Manual gaps (2026-12-02):** 58 world things have no page. They are listed exactly in `KNOWN_UNPAGED`
  (`src/game/manual-registry.test.ts`): 26 Daily props, 1 copy of one of them, 29 True Endless props and both True
  Endless critters. Name them in the naming desk (`npm run naming`), then `python3 -I scripts/manual-from-desk.py`
  drafts their pages. The True Endless ones first need an inventory rebuild (`scripts/naming-inventory.mjs`).
  A new prop without a page now fails `npm test`.
- **Duplicate answers in approved categories:** `python3 -I scripts/bank-dupes.py` lists 60 (e.g. "Sinusoidal" vs
  "Sinusoidal projection"; RISC-V "M" vs "M extension"). Each should become one entry with the other as an alias.
  A few are false alarms (`logins` and `login` are different commands).
- **Reference links left out:** `design/links/review.txt` lists 2,498 links on 878 hosts outside the allowlist
  (mysql.com, redis.io, …). Say which hosts to trust and they get added.
- **Outside answers (debug, Wikipedia check):** ship it or not, and at what tier (4 of 18 wrong guesses got through in
  the probe; it sends guesses to Wikipedia).
- **Domain weighting:** which domains are first-class (202 approved categories now).

## 3. Writing (whenever you want to start)

- `writing/VOICE.md`: yours to write: what the game sounds like.
- `writing/*.md`: 106 strings extracted verbatim, all `status: draft`. Rewrite any and mark it `status: owner`;
  agents never overwrite those. `npm run writing:report` shows draft vs owner counts.
- `writing/manual/`: 38 approved Field Manual pages (with recorded style debt) and 347 LLM drafts (debug builds
  only). Promote a draft by editing it and setting `status: approved`.

## 4. Feel checks in the browser (can't be judged from screenshots)

- The reveal's background flicker (black region still, world refreshed at most every 250 ms). Enough, or calmer?
- The end card on a phone: long prompts, the stack flying in, hide/show, tap targets.
- The cursor's lean toward the mouse (up to 3 px), and the reached layer's glow and pointers.
- Endless: pacing (`ENDLESS_FRAME_CURVE`, two numbers), the teleport card (the empty console shows under it), the
  button's glow and pixel pops, the history bar past 14 rounds, hearts, badges flying into the stack.
- Big screens (1440p, 4K): the UI zoom (`src/ui/ui-scale.ts`), and the badge flights and reveal under zoom (only the
  end card was checked).
- Prop pills: flashing "???", the snapshot, gray seen names, "Already seen".
- UI-STYLE pass (`docs/ui-style.md` §12 lists the checks): the header book and its snapshot catch, Settings switches and volume bars,
  How to play modal, key clicks and the rare glitch, the Endless pager and pixel hearts; at 1280×800, 2560×1440 and phones.

## Reference: what links out on hover (end card and title)

| Where | Links to |
|---|---|
| "stack frames" in the end card's summary line | Call stack (Wikipedia) |
| Each layer badge in the end card's stack (bitmaps, so the link carries the name for hover and screen readers) | that layer's article (`wiki` in `src/layers/<id>.ts`, all checked to exist) |
| Tier names: backtrace hover line, answer-sheet group heads, all-time stats rows, title "How to play" tier guide | Off-by-one error, Null pointer, Memory leak, Race condition, Heisenbug, Soft error (Bit Flip) |
| Answers in the answer sheet, and the row's ↗ | checked reference links (`bank/links/`), else a Wikipedia search |

Left unlinked on purpose (accepted by the owner 2026-11-27):

- **"Works on my machine"**: no article exists.
- **The reveal** (tier name, answer, "+N stack frames"): it sits over play and takes no pointer input, so a link
  there would invite accidental clicks mid-round.
- **The right-hand stack during play**: it already has plain-English tooltips, and it's part of the playfield.
- **The header's "N stack frames" chip and the round slots**: live play UI; the slots already expand on hover.
- **The share text**: plain text by design.
