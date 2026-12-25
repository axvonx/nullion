# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: memory model, memory consistency, consistency model.

## memory-consistency-model

25 candidates; 10 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Causal memory | 0 | 8 | 22 | 0.80 | womm | pin | leak | — |
| C++11 memory model | 0 | 21 | 21 | 0.79 | npe | counts | off-by-one | — |
| Sequential consistency | 0 | 5 | 44 | 0.73 | npe | counts | off-by-one | — |
| x86-TSO | 0 | 4 | 23 | 0.69 | npe | counts | off-by-one | — |
| Java memory model | 0 | 25 | 5 | 0.63 | npe | counts | off-by-one | — |
| ARMv8 | 2 | 1 | 9 | 0.42 | npe | judge | npe | — |
| Release consistency | 0 | 2 | 4 | 0.41 | off-by-one | judge | off-by-one | — |
| OpenCL memory model | 0 | 1 | 2 | 0.27 | leak | judge | leak | — |
| Go memory model | 0 | 1 | 1 | 0.21 | npe | judge | npe | — |
| Entry consistency | 0 | 2 | 0 | 0.20 | bitflip | pin | heisenbug | — |
| Scope consistency | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Lazy release consistency | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Processor consistency | 0 | 0 | 1 | 0.09 | womm | pin | leak | — |
| RISC-V RVWMO | 0 | 0 | 1 | 0.09 | npe | judge | npe | — |
| PRAM consistency | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| LLVM memory model ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vulkan memory model ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMDGPU memory model ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPARC-V9 memory model ⚠ no evidence | 2 | 0 | 0 | 0.00 | race | judge | race | — |
| Linux kernel memory model ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PTX memory model ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DRF-0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Weak ordering ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slow memory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RCpc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## memory-consistency-model
_Name a memory consistency model_

Works on my machine:
- [ ] Causal memory
- [ ] Processor consistency
- [ ] PRAM consistency
- [ ] Slow memory
- [ ] PRAM
- [ ] other: 

Bit Flip:
- [ ] AMDGPU memory model
- [ ] SPARC-V9 memory model
- [ ] LLVM memory model
- [ ] Entry consistency
- [ ] Scope consistency
- [ ] Lazy release consistency
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 43 |
| harvest | done | 11 |
| filter | done | 37 |
| compare | done | 0 |
| escalate | done | 44 |
| merge | done | 9 |
| obvious | done | 19 |
| recall | failed | 148 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 17/20 also have an acceptable tier. Not members: SPARC-V9 memory model (The SPARC V9 spec's name for the umbrella over TSO, PSO and RMO, which are already separate entries. It names the family, not one model of its own, so it would double-score.).

## Pipeline report

Generated 2026-11-29 03:07 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/memory-consistency-model.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Entry consistency; Causal memory, Processor consistency, PRAM consistency): the owner vets them
- scripts/bank/obvious-draft/memory-consistency-model.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 10, pass B kept 25 of 78 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | 58/58 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/memory-consistency-model-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 23/61 answers have a verified link (38%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 17/20 with acceptable tier |
| answer count | PASS | 61 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 5 | 5 |
| Race condition | 16 | 16 |
| Heisenbug | 24 | 24 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## memory-consistency-model
_Name a memory consistency model_

Works on my machine:
- [ ] Causal memory
- [ ] Processor consistency
- [ ] PRAM consistency
- [ ] Slow memory
- [ ] PRAM
- [ ] other: 

Bit Flip:
- [ ] AMDGPU memory model
- [ ] SPARC-V9 memory model
- [ ] LLVM memory model
- [ ] Entry consistency
- [ ] Scope consistency
- [ ] Lazy release consistency
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 43 |
| harvest | done | 11 |
| filter | done | 37 |
| compare | done | 0 |
| escalate | done | 44 |
| merge | done | 9 |
| obvious | done | 19 |
| recall | done | 9 |
| dupes | done | 0 |
| links | done | 23 |
| precision | done | 35 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:20 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): z/Architecture memory model, UPC memory consistency model.
- Folded into an existing answer as an alias (2): Weak Memory Ordering (WMO) -> weak ordering, Weak consistency -> weak ordering.
- Rejected to design/inbox-rejected/memory-consistency-model.md: 3.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:22 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/memory-consistency-model.md: 1.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:15 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): ARMv7, OpenMP memory model.
- Folded into an existing answer as an alias (1): DEC Alpha -> Alpha memory model.
- Rejected to design/inbox-rejected/memory-consistency-model.md: 10.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/memory-consistency-model.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 03:01 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 0/1; flagged (stayed in the Inbox): Delta consistency (Delta consistency is a Wikipedia consistency model, but it is a replicated-service/distributed-storage guarantee (updates propagate within a bounded time delta), not an ordering model for shared-memory reads and writes. The scope spec puts replicated-database and service consistency levels like eventual consistency out of scope. The tier 'Race condition' also doesn't fit the tier names (race = specialists), so it's not a usable placement.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/memory-consistency-model.md: 5.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:41 UTC (Sonnet; its 8 unsure to Opus, which answered 8; precision check 4/7; flagged (stayed in the Inbox): Flat model (Generic phrase, not a recognized memory consistency model name; no evidence it exists as one.); Properly labeled models (Properly-labeled (PL) programs are a class of programs in Gharachorloo's work on release consistency, not a distinct named model; generic plural description.); Flowing model (Not a known memory consistency model; looks invented from memory with no source.))

- Accepted into their suggested tiers as (auto), no source names them (4): DRFrlx, RISC-V Ztso, Delayed consistency, z/Architecture storage model.
- Folded into an existing answer as an alias (3): DRF-SC -> DRF-0, Rust memory model -> C++11 memory model, Data-race-free -> DRF-0.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/memory-consistency-model.md: 4.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:15 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 9/10; flagged (stayed in the Inbox): Delta consistency (Wikipedia lists it under consistency models, but it is a replicated-service/distributed-systems time-bounded consistency level (eventual consistency variant), out of scope per spec's replicated-database consistency levels.))

- Accepted into their suggested tiers as (auto), no source names them (27): Flowing model, .NET memory model, Chapel memory consistency model, DRFx, Dag consistency, GAM, IBM 370 memory model, Kotlin memory model, MIPS memory model, MPI RMA memory model, Metal memory model, Modular relaxed dependencies, ORC11, OpenSHMEM memory model, PA-RISC memory model, PLpc, POP model, Pomsets with preconditions, Promising 2.0, Promising-ARM, SYCL memory model, Strong release-acquire, Titanium memory model, WeakestMO, WebGPU memory model, Local DRF, view-based consistency.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/memory-consistency-model.md: 1.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): IBM System/370 memory model -> IBM 370 memory model.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/memory-consistency-model.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
