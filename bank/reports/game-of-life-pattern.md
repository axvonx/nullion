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

## Pipeline report

Generated 2026-12-06 19:32 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: sonnet failed after 2 attempts: ValueError: expected a JSON list of 5 to 7 answer groups**

Needs a human look:
- scripts/bank/plans/game-of-life-pattern.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (pentadecathlon; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 14, pass B kept 14 of 564 harvested lines |
| answer count | WARN | 14 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | WARN | common-password: 5/14 (36%) already score there, e.g. toad, block, boat, beacon, pulsar (a near-duplicate day: keep it only as a deliberate narrower or sibling category) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 2 | 2 |
| Race condition | 0 | 0 |
| Heisenbug | 0 | 0 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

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
| aliases | done | 4 |
| recall | failed | 69 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
