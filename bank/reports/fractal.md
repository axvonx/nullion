# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: fractal, attractor, Mandelbrot, Cantor.

## fractal

5 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Mitchell-Green gravity set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sakarya chaotic attractor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sprott-Linz attractor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lakes of Wada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Genesio-Tesi chaotic attractor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: aizawa attractor, alexander horned sphere, antoine's necklace, apollonian gasket, apollonian sphere packing, barnsley fern, blancmange curve, brownian tree, buddhabrot, burke-shaw attractor, burning ship, cantor set, chen attractor, clifford attractor, de jong attractor, de rham curve, diffusion-limited aggregation, dragon curve, duffing attractor, fibonacci word fractal, fractal canopy, fractal flame, gosper curve, h-tree, halvorsen attractor, hilbert curve, hofstadter's butterfly, hopalong attractor, hénon attractor, ikeda attractor, julia set, koch snowflake, lichtenberg figure, lorenz attractor, lute of pythagoras, lyapunov fractal, lévy c curve, mandelbox, mandelbrot set, mandelbulb, menger sponge, minkowski sausage, moore curve, mosely snowflake, multibrot set, n-flake, newton fractal, nova fractal, peano curve, pythagoras tree, quaternion julia set, rauzy fractal, rikitake attractor, rucklidge attractor, rössler attractor, sierpiński carpet, sierpiński curve, sierpiński triangle, smith–volterra–cantor set, t-square, thomas' cyclically symmetric attractor, tinkerbell map, tricorn, vicsek fractal


## Precision sample

20/20 sampled answers are members (100%); 15/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 19:13 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/fractal.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- scripts/bank/obvious-draft/fractal.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 11, pass B kept 14 of 880 harvested lines |
| obvious coverage | PASS | 22/22 obvious answers accepted |
| head recall | PASS | head 24/28 well-known probe answers playable (86%, bar 80% for claude-sonnet-5-5); all depths 52/65 (80%); 0 Inbox-only, 13 added to the Inbox; misses: Phoenix fractal, Lambda fractal, Magnet fractal, Cesàro curve, Terdragon, McWorter's pentigree, Sierpiński arrowhead curve, Gosper island, Lebesgue curve, Jerusalem cube, Koch surface, Chua's attractor ... (design/recall/fractal-probe.md) |
| link coverage | PASS | 49/65 answers have an article (49 found now) (75%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 15/20 with acceptable tier |
| answer count | PASS | 65 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 0 | 0 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 12 | 12 |
| Memory leak | 7 | 7 |
| Race condition | 26 | 26 |
| Heisenbug | 18 | 18 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 23.

Source gaps (report only, adopting a source is the owner's call): 14 listed answers the bank lacks; 14 proposed sources exist (design/source-audit/fractal.md).

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## fractal
_Name a fractal_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 0 |
| filter | done | 17 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 1 |
| aliases | done | 10 |
| recall | done | 53 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:05 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (22): Lakes of Wada, Sakarya attractor, Gingerbreadman map, Lozi attractor, Arneodo attractor, Newton-Leipnik attractor, Pickover attractor, Sprott-Linz attractor, Genesio-Tesi chaotic attractor, Phoenix fractal, Lambda fractal, Magnet fractal, Cesàro curve, Terdragon, McWorter's pentigree, Sierpiński arrowhead curve, Gosper island, Lebesgue curve, Jerusalem cube, Koch surface, Chua's attractor, Brownian motion trail.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/fractal.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).
