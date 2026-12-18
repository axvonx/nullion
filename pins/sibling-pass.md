---
kind: work
pinned: 2026-12-14
reviewed: 2026-12-17
size: session
wake: when: inbox-triage's Opus second judge has run over the approved bank (its first drain), so the sibling pass's finds reach play instead of piling up in the Inbox
---
# Sibling pass: enumerate numbered families and sibling sets (GitHub #11)

> owner, 2026-12-14: "(4) agreed" (siblings with their own article or datasheet are their own answers; the rest are aliases of the family entry)

The harvest takes a family's famous member and nothing generates the rest: PowerPC 740/745/7410 beside the 750 and
7400, Macintosh SE/Plus/II beside the 128K, stack underflow beside stack overflow and integer underflow. All still
rejected on 2026-12-14, and none is in any Inbox.

The pass: for each tiered entry whose name has a model number or a paired counterpart (overflow/underflow,
stack/heap), ask a source-backed "which named family members or counterparts exist?" (the family's Wikipedia article
or list, a datasheet table, the local Wikipedia index for each candidate's own article), and send the answers to the
Inbox with that evidence; inbox-triage then sorts them. The rule above decides answer vs alias (docs/answer-bank.md,
"What counts as an answer").

Disproof check first (from #11): five numbered families in approved categories (PowerPC 7xx, Macintosh, Amiga, Alpha
21x64, MIPS Rxxxx), count the members a family article lists that the bank lacks. If most are complete, it is a
one-off.

**Disproof check run 2026-12-17: not a one-off, concentrated in `microprocessor`.** Each family's Wikipedia article
(PowerPC 7xx, DEC Alpha, MIPS architecture processors, List of Amiga models and variants, List of Mac models) gave
the members; the game's matcher (`src/data/align-match.test.ts`) judged them against the live bank:

- `microprocessor`: 26 of 53 rejected: PowerPC 740, 745, 755, the 750CL/CX/CXe/FX/GX/VX/FL/GL and 7410/7447/7448/7455;
  Alpha 21066, 21066A, 21068, 21464 (cancelled: maybe out of scope); MIPS R3051, R3900, R4300i (the Nintendo 64's
  CPU), R4650, R4700, R5432, R8000. Five more are corrected to a sibling (21264A/B/C → 21264), which the alias rule
  allows.
- `home-computer-1980s`: 11 Amiga models rejected, but 9 launched in the 1990s (out of scope); the real gaps are the
  A2500 and A1500.
- `apple-macintosh-model`: 105 of 117 accepted; the 12 rejected are line names (PowerBook, Quadra, Power Macintosh)
  and combined rows, not models.

So the pass is worth building, and `microprocessor` is where to start it.
