# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Game of Life, Conway's Life, Conway, cellular automaton.

## game-of-life-pattern

14 candidates; 9 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| block | 0 | 3 | 20 | 0.80 | npe | counts | off-by-one | — |
| glider | 0 | 7 | 17 | 0.80 | npe | counts | off-by-one | — |
| beehive | 0 | 1 | 0 | 0.40 | off-by-one | judge | off-by-one | — |
| blinker | 0 | 0 | 1 | 0.40 | off-by-one | judge | off-by-one | — |
| loaf ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| boat ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| tub ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| toad ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| beacon ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| pulsar ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| pentadecathlon | 0 | 0 | 0 | 0.00 | bitflip | pin | leak | — |
| lightweight spaceship ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| middleweight spaceship ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| heavyweight spaceship ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## game-of-life-pattern
_Name a Game of Life pattern_

Works on my machine:
- [ ] pentadecathlon
- [ ] tub
- [ ] middleweight spaceship
- [ ] pulsar
- [ ] other: 

Bit Flip:
- [ ] heavyweight spaceship
- [ ] pentadecathlon
- [ ] tub
- [ ] beacon
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 0 |
| filter | done | 8 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 29 |
| aliases | done | 4 |
| recall | failed | 62 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## game-of-life-pattern
_Name a Game of Life pattern_

Works on my machine:
- [ ] pentadecathlon
- [ ] tub
- [ ] middleweight spaceship
- [ ] pulsar
- [ ] other: 

Bit Flip:
- [ ] heavyweight spaceship
- [ ] pentadecathlon
- [ ] tub
- [ ] beacon
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 0 |
| filter | done | 8 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 29 |
| aliases | done | 4 |
| recall | failed | 69 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Re-source report

2026-12-06 23:51 UTC, scripts/bank/resource.py (pipeline v1, 89501fba). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 14 -> 14 (0 added). Scope: existing.
- Head recall (probe of 41): 14 -> 14 playable. Still missed (no source names them; add by hand if they belong): Ship, Pond, Barge, Eater 1, Clock, Octagon IV, Tumbler, Galaxy, Copperhead, Loafer, Weekender, R-pentomino, Acorn, Diehard, Pi-heptomino, Rabbits, F-pentomino, Gosper glider gun, Simkin glider gun, Blinker puffer, Max, Breeder 1, Caterpillar, Gemini, OTCA metapixel, Sir Robin, Snark.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none.
- Cost: 1 calls, 5,741 tokens in, 7,971 out; 31 s wall (memory 31s).

### Added, by tier

## game-of-life-pattern
_Name a Game of Life pattern_

Works on my machine:
- [ ] pentadecathlon
- [ ] tub
- [ ] middleweight spaceship
- [ ] pulsar
- [ ] other: 

Bit Flip:
- [ ] heavyweight spaceship
- [ ] pentadecathlon
- [ ] tub
- [ ] beacon
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 0 |
| filter | done | 8 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 29 |
| aliases | done | 4 |
| recall | failed | 92 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## game-of-life-pattern
_Name a Game of Life pattern_

Works on my machine:
- [ ] pentadecathlon
- [ ] tub
- [ ] middleweight spaceship
- [ ] pulsar
- [ ] other: 

Bit Flip:
- [ ] heavyweight spaceship
- [ ] pentadecathlon
- [ ] tub
- [ ] beacon
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 0 |
| filter | done | 8 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 29 |
| aliases | done | 4 |
| recall | failed | 27 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:22 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (42): Pond, Aircraft carrier, Barge, Eater, Snake, Canoe, Clock, Kok's galaxy, Queen bee shuttle, Tumbler, Copperhead, Loafer, Weekender, Coe ship, Crab, R-pentomino, Acorn, Diehard, pi-heptomino, B-heptomino, Lidka, Iwona, Simkin glider gun, Blinker puffer, Max, Breeder 1, Gemini, OTCA metapixel, Caterpillar, Sir Robin, Snark, 0E0P metacell, Pre-pulsar, 10-engine Cordership, 2-engine Cordership, 3-engine Cordership, 4-engine Cordership, 5-engine Cordership, 6-engine Cordership, 6-engine Cordership gun, Caber tosser, Induction coil.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/game-of-life-pattern.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:52 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): 15-bent-paperclip, 31c/240 Herschel-pair climber, 4-8-12 diamond, 62P7, Eater 1, Herschel.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/game-of-life-pattern.md: 42.
- Left for you in the Inbox: 117 (117 unsure, 0 titles to name, 0 clash with a tiered name).

## game-of-life-pattern
_Name a Game of Life pattern_

Works on my machine:
- [ ] pentadecathlon
- [ ] tub
- [ ] middleweight spaceship
- [ ] pulsar
- [ ] other: 

Bit Flip:
- [ ] heavyweight spaceship
- [ ] pentadecathlon
- [ ] tub
- [ ] beacon
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 0 |
| filter | done | 8 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 29 |
| aliases | done | 19 |
| recall | done | 38 |
| links | done | 0 |
| precision | done | 22 |
| search | done | 4 |
| report | running |  |

## Precision sample

19/20 sampled answers are members (95%); 13/20 also have an acceptable tier. Not members: Aircraft carrier (Not a Life pattern; an ordinary noun with no LifeWiki or Life-specific evidence.).

## Pipeline report

Generated 2026-12-07 05:08 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/game-of-life-pattern.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (pentadecathlon; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 14, pass B kept 14 of 564 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | head 8/8 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 50/54 (93%); 4 Inbox-only, 0 added to the Inbox; misses: space rake, backrake, Bi-gun, Orthogonoid (design/recall/game-of-life-pattern-probe.md) |
| link coverage | WARN | 2/59 answers have an article (0 found now) (3%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 13/20 with acceptable tier |
| answer count | PASS | 59 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | common-password: 11/59 (19%) already score there, e.g. block, beacon, pulsar, toad, ship |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 10 | 10 |
| Race condition | 14 | 14 |
| Heisenbug | 23 | 23 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 4.

Source gaps (report only, adopting a source is the owner's call): 12 listed answers the bank lacks; 0 proposed sources exist (design/source-audit/game-of-life-pattern.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: pentadecathlon**: oddity: It is a period-15 oscillator that evolves from a single row of ten live cells.
- **Works on my machine: none**: No candidate is a show-off pick: the common ones (glider, blinker, pulsar) are sincere answers, and the rest are just small patterns with no in-joke or insider reputation.

Contenders:

- Bit Flip: heavyweight spaceship: oddity: The heavyweight spaceship is the largest of the standard c/2 orthogonal spaceships that can fly alone, because longer 'overweight' versions break apart unless smaller spaceships escort them.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## game-of-life-pattern
_Name a Game of Life pattern_

Works on my machine:
- [ ] pentadecathlon
- [ ] tub
- [ ] middleweight spaceship
- [ ] pulsar
- [ ] other: 

Bit Flip:
- [ ] heavyweight spaceship
- [ ] pentadecathlon
- [ ] tub
- [ ] beacon
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 0 |
| filter | done | 8 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 29 |
| aliases | done | 19 |
| recall | done | 30 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 16 |
| report | running |  |
