# Owner review queue

Updated 2026-12-05 (0.8.2-alpha). Things only the owner can decide, most important first. Tick or delete items as
they're done; tell Claude which ones passed and it does the mechanical part (pinning, approving, moving files,
re-running the pipeline). Claude keeps this file current as part of every task (`docs/review-sheets.md`, "Keep the
queue current").

## Review sheets, most important first

Format: `docs/review-sheets.md` (WIP). Each sheet is ranked inside too: read from the top, stop anywhere.

1. **`REVIEW-bitflips.md`: every Bit Flip re-judged as rare AND storied (2026-12-02).** 221 categories (approved and
   passing drafts) judged by Opus: 56 tricky ones first (no clean candidate, or a close call), then 112 picks that fail
   the new rule with a replacement ticked, then 53 that pass. Tick one per category, then tell Claude to pin them (it
   rewrites each `note:` from the story). For the drafts it supersedes the Bit Flip lines in `REVIEW-picks.md`.
2. **`REVIEW-picks.md`: the picks of the 20 categories approved 2026-12-05 are still the pipeline's.** All 20
   drafts are approved on your word ("approve them"; the bank has 222 approved categories and no draft), each with the
   Bit Flip and Works on my machine pick the pipeline had pinned (the ticked boxes on the sheet; 9 of the 20 have a
   Works on my machine). The sheet keeps the contenders: to swap a pick, tick another and tell Claude, it repins as
   an owner edit. The approve boxes on it no longer mean anything.
3. **`REVIEW-tiers.md`: answers both probe models call common but banked as Heisenbug (2026-12-02).** 8 ranked cases
   with view evidence (3DO, Neo Geo AES ticked). Tick, then tell Claude: it moves them as owner edits.

4. **`REVIEW-layers.md`: the Endless kernel split, four candidate layers and 22 renames (2026-12-03).** Kernel Core
   split along one disk request (five layers recommended, with a warning that thin bands get jumped), Microcode and
   three other additions, and every compound name reduced to one noun phrase. Tick, then tell Claude: nothing is
   renamed or built until you do. The rules are pinned in `docs/decisions.md` ("Machines, zones and layer names").

5. **`REVIEW-inbox.md`: what is left of the gap sweep's 468 Inbox lines (2026-12-04).** 293 are promoted (262 new
   `(auto)` answers and 31 aliases, on your yes). Left for you: 113 the Sonnet judge would not call (43 ticked on
   Claude's own call, from memory), 4 that need a name, 46 the precision reviewer or a name clash held back, and 12
   rejects. Tick, then tell Claude.

6. **`REVIEW-casing.md`: the casing rule over the whole bank (2026-12-05, dry run; nothing applied).** 222
   categories read, 1,598 case-only renames proposed in 111 of them. 1,484 `(auto)` renames nobody objected to
   are listed in `design/casing/passed.md` and wait for your go: 380 of them are title-cased catalogue names in
   refactoring, design-pattern, code-smell and architectural-pattern (Extract Method, Null Object), and 44 add
   capitals instead (Sil Gentium to SIL Gentium, Limerat to LimeRAT). On the sheet: 96 a check objected to
   (unticked) and 18 confirmed lines or picks (ticked). Tick, then `python3 -I scripts/bank/casing.py --apply`;
   `--keep-unticked` records the rest as keeping their capitals. Done so far: 165 renames in the five trial
   categories, 10 names kept (`scripts/bank/casing-keep.json`).

Archived (decided): round 3's category sheet at `design/discover/round-3-sheet-2026-12-02.md` (20 ticked, all built),
round 2's at `design/discover/round-2-sheet-2026-12-02.md`, round 2's picks at `design/womm/picks-round2-2026-11-30.md`.

## 0. Open decisions from the bank work

- **Entry levels now steer every daily (live 2026-12-03, unvetted):** `bank/entry.md` rates each category 1 (anyone)
  to 5 (deep internals), and the schedule uses it: one prompt at 1-2 opens each day, at most two are at 4-5, and the
  day runs broad to deep. All 241 ratings are Haiku's. The ones most likely wrong, since they decide who can enter a
  day: rated too easy (color-space 1, markup-language 1, complexity-class 2, quantum-algorithm 2, woman-in-computing 1
  while black-computing-pioneer is 3 and aapi-computing-pioneer 4) and too hard (timekeeping-bug 3, it-outage 2).
  Edit the file directly (or tell Claude the changes), then `npm run bank:schedule`: only days after today move.
- **Re-score applied (2026-12-04): pin anything you disagree with.** `score.py --recency --apply` moved 859 `(auto)`
  lines in 145 approved categories (675 toward rarer, 184 toward commoner; 42 are recency lifts,
  `design/recency/summary.md`), after 339 borrowed Wikipedia articles stopped counting
  (`scripts/bank/not-this-article.json`, `design/links/not-own.md`). Five answers fell three tiers, from Null
  pointer exception to Heisenbug, when a parent's article stopped counting: HolyC (TempleOS), Jai (Jonathan Blow),
  Apex (Salesforce), `.pizza`, livepatch. Remove `(auto)` from a line at the tier you want and no script moves it.
  GitHub stars stay sufficient evidence on their own (owner; 301 tail lines rest on them).
- **Borrowed Stack Exchange tags taken away (2026-12-04): pin anything you disagree with.** 481 tags that were a
  namesake's or a differently named parent's (`design/links/not-own-tags.md`, `scripts/bank/not-this-tag.json`) no
  longer count, and the re-score moved 429 more `(auto)` lines in 92 categories, all toward rarer (Memory leak to
  Heisenbug 338). Six fell from Null pointer exception: Object Pascal ([delphi]) and Whitespace to Race condition;
  Jsonnet ([json.net]), Wolfram Language ([wolfram-mathematica]), FreeDOS ([dos]) and SunOS ([solaris]) to Memory
  leak. A parent's tag with the answer's own name still counts (owner; 280 tags, listed at the foot of the report:
  the Rust crate `numpy` on [numpy]'s Python questions is the weakest kind).
- **system-on-chip approved with the other drafts (2026-12-05); its picks were never on a sheet:** the Bit Flip is
  the pipeline's preliminary one (Sony Handheld Engine) and there is no Works on my machine. `REVIEW-picks.md` lists
  the other 19; say if you want it regenerated with this one's contenders.
- **Notes to vet:** every Bit Flip and Works on my machine pick has a `note:` whisper, written from model memory; a
  skim for anything wrong is worth it (the Bit Flip review rewrites the ones you change).
- Keep copying Settings → Missed guesses into `design/misses/<date>.md` as you play; `scripts/bank/misses.py` triages it.

## 1. Naming desk: 221 new entities

`npm run naming` → http://127.0.0.1:4870, status filter **"new in the art pass"**. Each has Gemini's
proposed name as a write-in. **Name Daily-layer entities only for now (decided 2026-12-03):** the prop pools
(`docs/decisions.md`, "Props for Endless layers") remove the borrowed copies. Of the desk's 632 entries without an
owner name, 201 are borrowed copies, 252 are Endless-only props and 179 appear in a Daily layer (counted from
`design/naming/inventory.json` and `decisions.json`; a wider set than the 221 the filter shows). Named entities get draft Field Manual pages from `python3 -I scripts/manual-from-desk.py`.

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

## 3. Writing (whenever you want to start)

- `writing/VOICE.md`: yours to write: what the game sounds like.
- `writing/*.md`: 106 strings extracted verbatim, all `status: draft`. Rewrite any and mark it `status: owner`;
  agents never overwrite those. `npm run writing:report` shows draft vs owner counts.
- `writing/manual/`: 38 approved Field Manual pages (with recorded style debt) and 347 LLM drafts (debug builds
  only). Promote a draft by editing it and setting `status: approved`.

## Achievements (design settled 2026-12-03, building)

The look is built in the debug build: open the cursor icon (top left) → Achievements, on Real or Sample. Feel-check
the gold lock's rattle and the unlock drop, the pop-up, and the shelves on a phone. The list is placeholders (lorem
ipsum) until you write the real one; decisions are in `USER-PROFILE-PLAN.md`. Five pins still wait on the real list:
revives, past runs as tape cartridges, "The Full Stack", the fast-dive button, and machine unlocks.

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
| Answers in the answer sheet, and the row's ↗ | a web search for the answer (engine chosen in Settings); `bank/links/` is scoring evidence only since 2026-11-29 |

Left unlinked on purpose (accepted by the owner 2026-11-27):

- **"Works on my machine"**: no article exists.
- **The reveal** (tier name, answer, "+N stack frames"): it sits over play and takes no pointer input, so a link
  there would invite accidental clicks mid-round.
- **The right-hand stack during play**: it already has plain-English tooltips, and it's part of the playfield.
- **The header's "N stack frames" chip and the round slots**: live play UI; the slots already expand on hover.
- **The share text**: plain text by design.
