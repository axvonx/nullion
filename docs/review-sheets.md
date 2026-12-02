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
```

**entry** is how easy the head is for a general player (1 anyone … 5 deep internals). The examples are drafts from
memory or a quick check, not harvested: the pipeline replaces them.

## Ranking weights for categories (owner-confirmed 2026-11-29)

1. A head everyone can enter, plus a real deep tail.
2. A clean source (pipeline precision depends on it).
3. No overlap with an existing bank.
4. Calendar value.
5. Low vetting load for the owner.
