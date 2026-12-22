---
kind: work
pinned: 2026-12-14
reviewed: 2026-12-21
size: session
wake: when: ibm-computer is approved (the pass takes approved categories only)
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

**Built and run 2026-12-21** (`scripts/bank/sibling-pass.py`): `microprocessor` 608 to 843 answers, `home-computer-1980s`
286 to 308, `bug` got stack underflow. Of the 26 rejected chips above, 20 are accepted and 21066A is corrected to 21066. The rest: 21464 (cancelled),
R8000 (a multi-chip set), 750VX (never shown to exist), with 750GL and 750FL in the Inbox. The Amiga 1500 is from 1990
and the 2500 is a variant, so both stay out.

**Check after each run:** the judges accept one chip under two names (MC88110 beside 88110; a second source's R4600).
41 were merged by hand in `microprocessor`.

**Second run, 2026-12-22** (answers before and after): `graphics-card` 368 to 1,483, `system-on-chip` 1,157 to 1,662,
`dec-computer` 298 to 390, `gpu-microarchitecture` 115 to 140, `arm-core` 140 to 172. Duplicate names were merged by hand
in each (72 graphics cards, 31 SoCs). The counts include the probe names judged the same day.

Left: `ibm-computer`, which is still a draft.
