# Review sheets (WIP format)

A review sheet is a Markdown checklist that puts a batch of owner decisions in front of the owner at once: new
categories, picks, merges. `REVIEW.md` is the index: it lists the open sheets, most important first. The sheets
themselves are the `REVIEW-*.md` files in the repo root (untracked, temporary: deleted or regenerated once their
decisions are applied). This format is a work in progress; change it when a round shows something works better.

## Rules

- **Priority order, always.** Items go best-first (or most-urgent-first), both across the sheet and within each
  section, and the sheet's header says what the ranking weighs. A sheet is never alphabetical or in harvest order.
  The owner reads from the top and may stop anywhere, so the top must be what matters most.
- **One decision per item.** Each item is a `- [ ]` line (or `- [x]` for one Claude recommends) that the owner ticks,
  unticks or annotates. Owner notes go on the lines right under the item and are kept verbatim in later
  rounds.
- **Reasons and examples with every item.** An item that asks for a yes/no carries why Claude recommends it, the
  risks, and concrete examples, so the decision can be made without opening another file.
- **Say how to hand it back.** The header says what to do when done ("tick, then tell Claude: it builds the ticked
  ones").
- **Keep the rejections.** Owner vetoes and their reasons move to a "Rejected before" footer (or into the brief for
  the next round), so a later round doesn't propose them again.
- **Don't keep sheets in `/tmp`.** A reboot wipes it, and the owner's notes with it. Earlier sheets were
  symlinks into `/tmp/nullion-review/`; new ones are real files.
- **Keep the queue current (owner, 2026-12-02).** `REVIEW.md` is updated as part of the work, never as a separate
  chore the owner has to ask for. In the same commit as any task that creates, resolves or changes an owner decision:
  add the new sheet or item (ranked into place, with what to do), drop or archive what is decided or built (finished
  sheets move to `design/<area>/`, named in the "Archived" line), and refresh numbers the task changed (counts, bars,
  versions). At the end of a session, re-read `REVIEW.md` for anything the session made stale. Things to check:
  a sheet whose items are all built; counts that moved (approved categories, duplicates, links); commands or tools
  that were replaced; items blocked on the owner that the work raised (scope questions, failed gates).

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
   `python3 -I scripts/bank/overlap.py sheet <sheet>` (`docs/answer-bank.md`, "Deduplicate before proposing"). It exits 1 on
   a ticked near-duplicate. Record what it finds in each item's `risks` (`overlap: 9/44 in lossless-compression-algorithm
   (FLAC, ALAC…)`), and name twins of an existing category (same shape, different answers) there too.
5. **Vet the readings (flag, 2026-12-05):** `python3 -I scripts/bank/vet.py proposals --sheet <sheet> --run <name>`
   reads every ticked prompt cold as four player types and judges them against the item (`docs/answer-bank.md`,
   "Vet how players read a prompt"). Record a flagged item's finding in its `risks` (`vet: reads as consensus
   mechanisms to 2 of 4 players; reword "…"`) and its rulings for the scope draft.
6. **Rank and tick**, then hand the sheet over.

## Category proposal item

```
- [x] **N. Name a web browser** · `web-browser` · everyday-computing · entry 1 · ~150 answers
  - head: Chrome, Firefox, Safari
  - tail: Opera Presto → Konqueror → Mosaic → Lynx → Ladybird
  - Bit Flip: <one> (why) · Works on my machine: <one or none> (why)
  - source: <what the pipeline would harvest>
  - why: <what makes it fun>
  - risks: <scope fuzz, overlap, thin head>
  - calendar: <pin or boost, or —>
  - mined: <Wikipedia category> · <members> members · head <n> · covered <pct>
```

**entry** is how easy the head is for a general player (1 anyone … 5 deep internals). The examples are drafts from
memory or a quick check, not harvested: the pipeline replaces them.

## Ranking weights for categories (owner-confirmed 2026-11-29)

1. A head everyone can enter, plus a real deep tail.
2. A clean source (pipeline precision depends on it).
3. No overlap with an existing bank.
4. Calendar value.
5. Low vetting load for the owner.
