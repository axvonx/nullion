# Review sheets (WIP format)

A review sheet is a Markdown checklist that puts a batch of owner decisions in front of the owner at once: new
categories, picks, merges. `REVIEW.md` is the index: it lists the open sheets, most important first. The sheets
themselves are the `REVIEW-*.md` files in the repo root. They are tracked in git (owner, 2026-12-21), because the ticks
and `owner:` lines are decisions: commit a sheet when it is created, after the owner has worked through it, and before
a script regenerates it. They are temporary: a finished sheet moves to `design/<area>/`. This format is a work in
progress; change it when a round shows something works better.

## Rules

- **Priority order, always.** Items go best-first (or most-urgent-first), both across the sheet and within each
  section, and the sheet's header says what the ranking weighs. A sheet is never alphabetical or in harvest order.
  The owner reads from the top and may stop anywhere, so the top must be what matters most.
- **One decision per item.** Each item is a `- [ ] **N. Title** · meta · meta` line (or `- [x]` for one Claude
  recommends) that the owner ticks, unticks or annotates, then its fields as `  - key: value` lines (deeper lines
  belong to the field above). Any other line starting `- [` is a broken sheet: the review surface refuses it.
- **The owner's line.** The owner's note and verdict go in one `  - owner: …` line right under the item line,
  written by the review surface or by hand: `owner: reword ok`, `owner: hold: ask again next round` (don't build it
  yet; it is also unticked), `owner: object: build it anyway` (disagrees with Claude's call). Applying a sheet reads
  the tick and this line; later rounds keep it verbatim.
- **Split by reason (owner, 2026-12-05).** An item goes under "needs you" only when it carries a named reason, as a
  field: `needs you: <why>` (the general one), `held`, `vet`, or a `recommended fix`. Everything else is Claude's
  call, which stands unless the owner objects; a confidence rank is not a reason. Keep "needs you" short: it is the
  part the owner must read.
- **Reasons and examples with every item.** An item that asks for a yes/no carries why Claude recommends it, the
  risks, and concrete examples, so the decision can be made without opening another file.
- **Say how to hand it back.** The header says what to do when done ("tick, then tell Claude: it builds the ticked
  ones").
- **Keep the rejections.** Owner vetoes and their reasons move to a "Rejected before" footer (or into the brief for
  the next round), so a later round doesn't propose them again.
- **Don't keep sheets in `/tmp`.** A reboot wipes it, and the owner's notes with it. Earlier sheets were
  symlinks into `/tmp/nullion-review/`; new ones are real files.
- **Keep `REVIEW.md` short (2026-12-28).** It had grown to 35 KB because applied work stayed on it as "veto any line".
  One or two lines per open item: the decision, the recommendation, a pointer. What was applied, and how, goes to the
  design doc or the commit, never to the queue. A sheet leaves the root once nothing on it waits on the owner.
- **Keep the queue current (owner, 2026-12-02).** `REVIEW.md` is updated as part of the work, never as a separate
  chore the owner has to ask for. In the same commit as any task that creates, resolves or changes an owner decision:
  add the new sheet or item (ranked into place, with what to do), drop or archive what is decided or built (finished
  sheets move to `design/<area>/`, named in the "Archived" line), and refresh numbers the task changed (counts, bars,
  versions). At the end of a session, re-read `REVIEW.md` for anything the session made stale. Things to check:
  a sheet whose items are all built; counts that moved (approved categories, duplicates, links); commands or tools
  that were replaced; items blocked on the owner that the work raised (scope questions, failed gates).

## Where finished sheets are

Settled 2026-12-28: `design/categories/round-4-2026-12-05.md` (its sections B and C are 64 proposals never built, and its
"Rejected before" list feeds the next round), `design/subtitles/review-2026-12-07.md`, `design/chips/review-2026-12-14.md` and
`clash-review-2026-12-14.md`, `design/vet/2026-12-05/review.md` (the prompt vet) and its recheck `design/vet/prompts-recheck-2026-12-28.md`, `design/vet/stray-notes-review-2026-12-07.md`,
`design/aliases/short-forms-review-2026-12-14.md`. Live chips and subtitles are `bank/chips.json` and `bank/subtitles.json`;
a ship script only adds a sheet's ticked items to them.

## The review surface

`npm run review` (http://127.0.0.1:4871; `review/`, owner-picked 2026-12-05, replacing the old review desk) shows
any `REVIEW-*.md` in `REVIEW.md`'s order: a list (needs you first, then Claude's calls by section, each section's
prose as a page) and the item on bond paper, with its reason box, the picks with the game's tier icons, and a
pencil note. Keys: J/K move, X tick, H hold, O object, N note, / search. Every action writes the sheet itself
(`review/sheet.ts`, atomic rename) and the page re-reads a sheet when anything else changes it, so an agent can
edit a sheet the owner has open. Which items the owner has looked at is progress, not a decision: it lives in
`.review-seen/<sheet>.json` (gitignored). The tokens and binder palette are read from the game's stylesheets,
never copied. `review/sheet.test.ts` parses every sheet in the checkout: a sheet the surface can't read fails the
tests.

## Category proposals: the phases

1. **Mine (2026-12-02).** `python3 -I scripts/bank/discover.py` (about 30 s, local data only) scores Wikipedia
   categories reached from every ACM CCS 2012 concept and a few culture/people/theory roots. It measures size, head (the
   5th member's monthly clicks), how many members look like names, and how many the live bank already accepts. It writes
   `design/discover/<date>.md`: a breadth grid (published categories per CCS area) and a shortlist with the best 15 per
   area. Why: agents asked to "think of 20" converge on the same salient ideas (round 2: HTTP header, message broker
   and IaC three times each), lean to systems, and re-propose what the bank has.
2. **Brief.** The judging agents get a slice of the shortlist (by area), the live prompts and `> Accepts` lines, the
   owner's past rejections (the sheet's "Rejected before" footer) and the ranking weights below.
3. **Judge and draft**, fanned out per slice. The agents judge the mined candidates (named kind? playable head?), turn
   them into prompts and write the items; they add an unmined idea only when the mined members point at it, marked
   "(not mined)".
4. **Deduplicate (required, before the owner sees anything):** merge the candidates proposed more than once, then run
   `python3 -I scripts/bank/overlap.py sheet <sheet>` (`docs/bank-harvest.md`, "Deduplicate before proposing"). It exits 1 on
   a ticked near-duplicate. Record what it finds in each item's `risks` (`overlap: 9/44 in lossless-compression-algorithm
   (FLAC, ALAC…)`), and name twins of an existing category (same shape, different answers) there too.
5. **Vet the readings (flag, 2026-12-05):** `python3 -I scripts/bank/vet.py proposals --sheet <sheet> --run <name>`
   reads every ticked prompt cold as four player types and judges them against the item (`docs/bank-harvest.md`,
   "Vet how players read a prompt"). Record a flagged item's finding in its `risks` (`vet: reads as consensus
   mechanisms to 2 of 4 players; reword "…"`) and its rulings for the scope draft.
6. **Rank and tick**, then hand the sheet over.

## Category proposal item

```
- [x] **N. Name a web browser** · `web-browser` · everyday-computing · entry 1 · ~150 answers
  - head: Chrome, Firefox, Safari
  - tail: Opera Presto → Konqueror → Mosaic → Lynx → Ladybird
  - Bit Flip: <one> (why) · Works on my machine: <one or none> (why) · Works on my machine: <another> (why)
  - source: <what the pipeline would harvest>
  - why: <what makes it fun>
  - risks: <scope fuzz, overlap, thin head>
  - calendar: <pin or boost, or —>
  - mined: <Wikipedia category> · <members> members · head <n> · covered <pct>
```

Several Works on my machine picks each get their own ` · Works on my machine: ` label; the review surface shows one row per pick (`parsePicks`), and `none` for the Bit Flip shows only the picks.

**entry** is how easy the head is for a general player (1 anyone … 5 deep internals). The examples are drafts from
memory or a quick check, not harvested: the pipeline replaces them.

## Ranking weights for categories (owner-confirmed 2026-11-29)

1. A head everyone can enter, plus a real deep tail.
2. A clean source (pipeline precision depends on it).
3. No overlap with an existing bank.
4. Calendar value.
5. Low vetting load for the owner.
