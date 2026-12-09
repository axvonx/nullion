# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Intel.

## intel-microarchitecture

33 candidates; 8 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Skylake | 7 | 16 | 45 | 1.00 | off-by-one | counts | off-by-one | — |
| Haswell | 2 | 12 | 48 | 0.92 | off-by-one | counts | off-by-one | — |
| Sandy Bridge | 4 | 9 | 15 | 0.89 | off-by-one | counts | off-by-one | — |
| Cascade Lake | 1 | 6 | 24 | 0.79 | npe | counts | leak | — |
| Nehalem | 5 | 7 | 5 | 0.76 | off-by-one | judge | off-by-one | — |
| Broadwell ⚠ counts said npe | 0 | 11 | 15 | 0.74 | race | judge (override) | race | — |
| Ivy Bridge | 2 | 3 | 12 | 0.66 | npe | counts | npe | — |
| Ice Lake ⚠ counts said npe | 1 | 4 | 12 | 0.66 | race | judge (override) | race | — |
| Alder Lake | 5 | 4 | 2 | 0.60 | npe | judge | npe | — |
| Westmere | 0 | 1 | 3 | 0.28 | leak | judge | leak | — |
| Tiger Lake | 3 | 1 | 0 | 0.27 | race | judge | race | — |
| Kaby Lake | 2 | 0 | 1 | 0.21 | leak | judge | leak | — |
| Coffee Lake | 0 | 0 | 4 | 0.20 | leak | judge | leak | — |
| P6 | 5 | 0 | 0 | 0.20 | leak | judge | leak | — |
| Larrabee | 0 | 2 | 0 | 0.18 | bitflip | pin | heisenbug | — |
| Comet Lake | 1 | 0 | 1 | 0.16 | leak | judge | leak | — |
| Golden Cove | 1 | 0 | 1 | 0.16 | race | judge | race | — |
| Cooper Lake | 0 | 0 | 1 | 0.09 | race | judge | race | — |
| Goldmont | 0 | 0 | 1 | 0.09 | npe | judge | npe | — |
| Whiskey Lake | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| Cannon Lake | 1 | 0 | 0 | 0.08 | leak | judge | leak | — |
| Nova Lake | 1 | 0 | 0 | 0.08 | race | judge | race | — |
| Panther Lake | 1 | 0 | 0 | 0.08 | race | judge | race | — |
| Silvermont | 1 | 0 | 0 | 0.08 | npe | judge | npe | — |
| Bonnell ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Goldmont Plus | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Gracemont | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Lion Cove ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NetBurst ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Penryn | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Sunny Cove ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tremont ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Willow Cove ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Broadwell (counts said npe, now race), Ice Lake (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## intel-microarchitecture
_Name an Intel microarchitecture_

Works on my machine:
- [ ] Gracemont
- [ ] Larrabee
- [ ] Penryn
- [ ] Goldmont Plus
- [ ] Cooper Lake
- [ ] Whiskey Lake
- [ ] other: 

Bit Flip:
- [ ] Willow Cove
- [ ] Cooper Lake
- [ ] Goldmont Plus
- [ ] Larrabee
- [ ] Penryn
- [ ] Gracemont
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 44 |
| harvest | done | 0 |
| filter | done | 56 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 17 |
| obvious | done | 13 |
| recall | failed | 66 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:31 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/intel-microarchitecture.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Larrabee; Penryn, Gracemont, Goldmont Plus): the owner vets them
- scripts/bank/obvious-draft/intel-microarchitecture.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 33, pass B kept 33 of 325 harvested lines |
| obvious coverage | PASS | 12/12 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/intel-microarchitecture-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 56/65 answers have a verified link (86%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 65 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 11 | 11 |
| Race condition | 19 | 19 |
| Heisenbug | 17 | 17 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## intel-microarchitecture
_Name an Intel microarchitecture_

Works on my machine:
- [ ] Gracemont
- [ ] Larrabee
- [ ] Penryn
- [ ] Goldmont Plus
- [ ] Cooper Lake
- [ ] Whiskey Lake
- [ ] other: 

Bit Flip:
- [ ] Willow Cove
- [ ] Cooper Lake
- [ ] Goldmont Plus
- [ ] Larrabee
- [ ] Penryn
- [ ] Gracemont
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 44 |
| harvest | done | 0 |
| filter | done | 56 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 17 |
| obvious | done | 13 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 29 |
| precision | done | 21 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:12 UTC (Sonnet; precision check 0/2; flagged (stayed in the Inbox): Meteor Lake (Intel's codename for a client processor platform (the Core Ultra Series 1 SoC), not a core microarchitecture. The scope excludes platforms. The only evidence is a same-titled Wikipedia article, and the names of its cores (Redwood Cove, Crestmont) are the designs that should be named instead. Specialist-level tier is plausible.); Lunar Lake (Intel's codename for a low-power client platform (Core Ultra Series 2), not a core microarchitecture. The scope excludes platforms. The only evidence is a same-titled Wikipedia article, and its cores (Lion Cove, Skymont) are the designs that should be named instead. Specialist-level tier is plausible.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/intel-microarchitecture.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:25 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (16): Meteor Lake, Lunar Lake, Amber Lake, Arrow Lake, Cougar Cove, Coyote Cove, Darkmont, Diamond Rapids, Emerald Rapids, Granite Rapids, Palm Cove, Panther Cove, Quark, Raptor Cove, Saltwell, Tukwila.
- Folded into an existing answer as an alias (3): Broadwell-E -> Broadwell, Comet Lake-W -> Comet Lake, Skylake-X -> Skylake.
- Rejected to design/inbox-rejected/intel-microarchitecture.md: 4.
- Left for you in the Inbox: 43 (43 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:25 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (10): Cedar Mill, Kittson, Presler, Sapphire Rapids, Sierra Forest, Silverthorne, Smithfield, Wildcat Lake, iAPX 432, Core.
- Folded into an existing answer as an alias (3): Bonnell Saltwell -> Bonnell, Coffee Lake Refresh -> Coffee Lake, Gemini Lake Refresh -> Goldmont Plus.
- Rejected to design/inbox-rejected/intel-microarchitecture.md: 0.
- Left for you in the Inbox: 36 (36 unsure, 0 titles to name, 0 clash with a tiered name).
