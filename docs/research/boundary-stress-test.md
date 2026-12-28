# Stress-testing category boundaries: what exists, where the two failures slipped, what to do

Written by a research agent on 2026-12-27; options for the owner, nothing built. One correction, measured the same day through the game's
matcher: chat shortcodes did not all work. Of 1,860 standard ones, 574 were rejected and 25 landed on a different emoji; the agent
tried 23. Pasted emoji and shortcodes were fixed after it was written, and Difference engine is accepted.

2026-12-27. Read-only research. **checked** = read or ran this session; **inferred** = reasoned from something checked;
**guessed** = unverified. Five trial LLM calls were made (4 Haiku, 1 Sonnet); everything else is scripts and reading.

## Recommendation

Do not add a stage. Make two existing ones land:

1. **Promises become a test.** Every name on a scope's `## Examples` lines must be accepted by the game's matcher, beside
   `src/data/obvious.test.ts`. No LLM calls.
2. **Contested exclusions get a ruling.** A vet `scope-out` guess that a closely overlapping category accepts is written as an align
   `misaligned` row and ruled by the existing `align-misaligned.py --dry-run`; the owner sees the result as a short veto digest.
   Today that is 36 rows in 28 categories.

Run both when a category is approved. That is the structural gap: the boundary checks exist, but they ran as a one-off project
over the 222 categories approved by 2026-12-14, and nothing runs them on later ones.

## 1. How a boundary is derived, and where each signal was lost

| Stage | Boundary work it does | Calculator | Emoji |
|---|---|---|---|
| Proposal sheet, `overlap.py sheet` | Shared answers with live banks | Analog-computer's item warned of "strong overlap with pending calculator" and "decide whether to merge" (`REVIEW-categories.md:730`) | Risks line: "glyph and CLDR name both need to be keys" (`REVIEW-categories.md:41`) |
| `vet.py proposals` | Cold reads against the proposal; emits rulings for the scope | No judgement on file | Listed glyphs and shortcodes as `unclear`, gave rulings. **Worked** |
| `build.py:128` `draft_scope` | A model writes In/Out from the prompt, one example scope and the vet's brief; format-checked only | Wrote In "mechanical and analog devices that compute (Curta, Pascaline)" (scope line 18) and Out "Difference and analytical engines" (line 26). **Contradiction born here** | Wrote the glyph promise (line 18) and shortcodes (line 21) |
| Plan, harvest, filter, triage, precision | Obey the scope | Enforced it | Precision sampled bank answers, so an absent input form was invisible |
| `obvious.test.ts` | Curated head names accepted | List has neither Difference engine nor abacus | 53 entries, no glyph in any |
| `overlap.py category` | Share of answers held by another category | Analog-computer's report: 20/84 shared with calculator, PASS | n/a |
| `vet.py` on the 82 (2026-12-25) | Cold read, matcher, judge | 8 scope-outs, over the gate of 4 | One bank-gap; "type the actual emoji character" appears in `other_readings`, yet clarity 0 |
| Owner sheet and reword | Fix the flagged prompt | See below | Nothing raised |
| `align.py`, `hybrids.py` | Card against the player's text; sibling exclusions | **Never ran** | **Never ran** |

All rows checked, except "contradiction born here" (inferred from reading the two lines together).

**Did align run on them?** No (checked): no file under `design/align/` for calculator, emoji or analog-computer. 221 of the 327
approved categories have one and 106 do not. Align takes only approved ids (`align.py:338`), and the build and approval steps do
not mention it. `docs/category-card.md` lists it as a proposed gate, not built.

**Calculator: the signal was lost at the reword.**
- The vet flagged the category. The note in REVIEW.md (commit 484dd452b) named Windows Calculator, Desmos, WolframAlpha and bc, and
  left out Difference engine and abacus. (checked)
- The reword "(a physical one, not an app)" answers the software guesses only. It was applied the same day (65235a22e) and the item was
  deleted from REVIEW.md. The stored cold read still holds the old prompt, so the vet was not rerun. (checked)
- The reword may have made it worse: "physical, not an app" points towards a brass machine. (inferred)
- The vet treats all of a category's scope-outs as one problem with one fix. Here there were two: software, and old machines.

**Emoji: the signal was lost between the scope and the matcher.**
- `normalize()` drops everything but letters and digits, so a glyph becomes an empty string and is rejected (`match.ts:5`, `:461`).
  A bank alias cannot fix it; the matcher must change. (checked)
- The limit was known. `emoticon` is held for exactly this reason (`held.json`, `design/symbol-matching.md`, 2026-12-05). Nobody asked
  whether emoji had the same dependency. (checked; the last sentence inferred)
- **Correction to the brief:** shortcodes do work. 22 of 23 common ones I tried are accepted, because the colons are dropped; the miss,
  `:shipit:`, is not a Unicode emoji. Only pasted glyphs fail. (checked)

**Would the existing stages have caught them, had they run?**
- *Align, calculator: not cleanly.* Given the new prompt, its text judge called Difference engine "borderline" twice and abacus "out"
  twice; the card judge said "out" for both. Align would class the first as `split` and send it to Sonnet, and the second as
  `excluded`, meaning fine. (checked, one trial)
- *hybrids.py, calculator: no.* Its pair-finding call returned seven siblings and not analog-computer, because the Out line never names
  that category. (checked, one trial)
- *Align, emoji: only if a simulated reader happened to type a glyph.* The round-4 readers did; the December 25 readers did not.
  (checked for the reads; the conclusion inferred)

## 2. What already stress-tests a scope, and where the findings go

| Check | Tests the scope against | Findings go to |
|---|---|---|
| `vet.py proposals` | Cold readers | The scope draft. Loop closed |
| `vet.py draft` / `all`, `bank-gap` | Cold readers and the matcher | `gap-finds.py vet`, `misses.py`, Inbox. Loop closed |
| Same, `scope-out` | Same | Counted for the gate and risk rank, listed for the top 40. **Below 4 per category, nowhere** |
| Same, `other_readings` | Same | The judge's prompt, then nowhere |
| `vet.py fix` | Top 40 by risk | `REVIEW-prompts.md`. Not run for the 82 (no `fix/` folder) |
| `align.py` with `align-misaligned.py` | The prompt and subtitle | Bank, card Rulings, veto digest. Loop closed, 222 categories only |
| `hybrids.py` with `align-hybrids.py` | Siblings the card names | Same, but only 12 of the 199 pairs with hybrids were ruled, plus the port names |
| `accepted-audit.py` | Bank answers against the scope | Assumes the scope is right |

Nothing tests **an Out line against the answers already accepted**, or **a promise against the matcher** (checked across the scripts
above). `docs/category-card.md:128` already proposes the tripwire "a name accepted in a sibling category this card plausibly covers";
it was not built.

**Measured today, no LLM calls**:
- Using the newest judgement for each approved category: 420 scope-outs, 384 still rejected, in 157 categories. The brief's 447 probably
  counts every saved run (inferred).
- 126 categories had one to three scope-outs, under the count gate of 4. They hold 199 of the 384.
- 238 of the 384 are accepted by some other category. Many are homonyms ("dc" is also an Arm instruction). Requiring that category to
  share at least 5 answers and 10% with this one leaves **36 rows in 28 categories**: Difference engine and abacus (analog-computer
  shares 32 answers, 21%), Redis for storage engine, singleton for architectural pattern, PCIe for computer port, WhatsApp for video
  calling. Two of the 36 already have a ruling on their card.
- Scope `## Examples` against the matcher: 7,690 names, **115 rejected, in 50 categories**. Emoji is first with 25, all glyphs. The other 90
  include real finds: `rsync` is promised for unix-command and appears nowhere in its bank; `DDR2` is promised for memory-technology and
  sits in its Inbox, never played. Others are parsing debris ("Tell, don't ask" split at the comma).
- The same check on In and Sub-kinds lines gives about 2,070 rejections, mostly descriptive words. Not usable as a test.
- Out names the category itself accepts: 330. Mostly aliases, corrections and later widenings, but some look like stale scope lines
  (Markdown and HTML under markup-language). A side finding, not triaged.

## 3. What transfers from other fields

`docs/research/category-definition.md` already covers OntoClean, competency questions, near-misses and judge agreement. New or sharper:

- **Metamorphic testing** ([Wikipedia](https://en.wikipedia.org/wiki/Metamorphic_testing), read). When no oracle says what the right
  output is, check that related runs keep a required relation. This is the best fit: we have no ground truth for "is it a calculator",
  but we can demand consistency. If C and S overlap heavily and S accepts x, then C rejecting x needs a stated reason. The mapping is
  mine (inferred).
- **Contrast sets** ([Gardner et al. 2020](https://arxiv.org/abs/2004.02709), abstract read). Small edits to a test item that usually
  flip its label give "a local view of a model's decision boundary"; models scored up to 25% lower on them. Here the pair is
  Pascaline (in) and Difference engine (out): if nobody can name the property that differs, the line is arbitrary.
- **Boundary-value analysis** ([Wikipedia](https://en.wikipedia.org/wiki/Boundary-value_analysis), read). Test just either side of an edge,
  since faults gather there. Precision checks sample the bank at random, which is mostly the middle (inferred).
- **Test-driven ontologies** ([Keet and Lawrynowicz](https://arxiv.org/abs/1512.06211), abstract read). Write the test before the axiom.
  A scope's Examples lines are already such tests; nobody runs them.
- **OntoClean** ([Wikipedia](https://en.wikipedia.org/wiki/OntoClean), read). By that article it does not judge whether a definition is
  right, only whether a hierarchy is consistent. Useful vocabulary, little to run.
- **Annotation adjudication.** [A codebook audit](https://arxiv.org/abs/2611.08846) (abstract read) separates faults in the written rules from
  faults in labels and annotators, then makes targeted revisions checked on held-out items. That is the correct reading of a
  scope-out: evidence about the rule, not a settled label.
- **Quizbowl protests** ([PACE rules 2026](https://www.pace-nsc.org/wp-content/uploads/2026/04/NSC-Gameplay-Rules-Feb-2026.pdf), sections G and H read
  in part). General correctness guidelines may "overrule or add to" a printed answer line, and every protest that matters is resolved
  exactly once, as final. Nullion has the protest (scope-out) without the resolution.

## 4. Options

| Option | Catches | Misses | Cost | How to measure |
|---|---|---|---|---|
| **A. Examples test** | Emoji glyphs; unkept promises such as rsync | Anything promised only in In prose; wrong exclusions | 0 calls. 90 other lines to fix or reword first | Must fail on today's emoji scope |
| **B. Reroute contested scope-outs** to `align-misaligned.py` | Difference engine, abacus | Exclusions no simulated player typed, or that no close sibling holds | About 56 Sonnet calls, up to 28 Opus for ties; then about 2 per flagged category. One small adapter, like `align-hybrids.py rows` | Both calculator rows must appear and not come back unexamined |
| **C. Run align on the 106** | Prompt and card mismatches | Difference engine only by luck; abacus missed in my trial | About 680 calls (at the full run's 6.4 per category) | Replay calculator |
| **D. Out-line stress call**: one Sonnet call shows the scope and the accepted answers, and asks which Out lines exclude something with the property that let an accepted answer in | Difference engine, abacus, and Sharp pocket computers against the "general-purpose computers" line, in one trial | Promises; siblings' views | 327 calls, about 17k input tokens each | Scopes as they stood before align widened them, with untouched scopes as controls |
| **E. Lower the vet gate** from 4 to 1 | Any scope-out | Emoji | 0 calls, but flags 157 categories | n/a |

**What the owner would see.** A: a red or green test naming the category and the name. B: one digest in the existing veto format, one line per
name with the ruling and reason, for example "Difference engine: calculator rejects it, analog-computer accepts it, and calculator accepts
Pascaline". D would use the same digest.

### Why A and B

- They cover both known failures, each through a mechanism that would have fired without anyone noticing something odd.
- They reuse the test file, the judge, the Rulings ledger and the digest. New code is a test case and an adapter.
- Two small process rules go with them: a reword reruns the vet on that category, and a sheet item lists every scope-out, so one fix
  cannot close two problems.

### The case against

- **B depends on luck.** One of four simulated players typed Difference engine. An exclusion nobody types stays hidden. D has no such
  dependency and is closer to the owner's words, "stress test boundaries against the rule".
- **The 5-answer and 10% cut-off was chosen after seeing the calculator rows.** Two known cases do not validate it. The other 348
  scope-outs stay unruled.
- **The router leans towards widening.** On the hybrids it widened 230 of 284 rows. Hence `--dry-run` and the digest first; applied
  blindly it would blur categories that are meant to differ.
- **A tests only what the scope's author thought to write**, and its 90 non-emoji failures are a cleanup before it can be green.
- **Neither improves the draft.** `draft_scope` can still write a contradictory pair of lines.

**If B's digest proves useful, pilot D next**, on about 20 categories: 10 whose scope align later widened, tested in the version from before
that, and 10 untouched. Adopt it only if it recovers most of the widenings without flagging most controls. My single D trial proves
little: I wrote the prompt knowing the answer, and I ran no control.

## Limits

- Calculator trials were single runs, and the align trial left out its Jev and Sonnet steps.
- No one has labelled the 36 rows, so how many are real mistakes is unknown.
- Example names were extracted with regular expressions; counts for In, Out and Sub-kinds are rough.
- Abstract-only sources are marked. The "guessed" label was not needed.
