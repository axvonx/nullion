# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: ELF, section.

## elf-section

15 candidates; 4 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| .text | 71 | 31 | 581 | 1.00 | off-by-one | counts | off-by-one | — |
| .data | 226 | 467 | 2033 | 1.00 | off-by-one | counts | off-by-one | — |
| .dynamic | 34 | 99 | 644 | 0.98 | off-by-one | counts | off-by-one | — |
| .BTF | 48 | 0 | 0 | 0.20 | heisenbug | counts | race | — |
| .bss | 2 | 0 | 6 | 0.18 | off-by-one | judge | off-by-one | — |
| .BTF_ids | 8 | 0 | 0 | 0.11 | bitflip | pin | heisenbug | — |
| .debug_info | 5 | 0 | 0 | 0.09 | leak | judge | leak | — |
| .rodata | 3 | 0 | 0 | 0.07 | off-by-one | judge | off-by-one | — |
| .stack_sizes | 1 | 0 | 0 | 0.04 | race | judge | race | — |
| .llvm_stackmaps ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .llvm_faultmaps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .llvm.callgraph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ARM.attributes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .linker-options | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| .deplibs | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## elf-section
_Name an ELF section_

Works on my machine:
- [ ] .rodata
- [ ] .dynamic
- [ ] .bss
- [ ] .deplibs
- [ ] .linker-options
- [ ] .BTF_ids
- [ ] other: 

Bit Flip:
- [ ] .BTF_ids
- [ ] .BTF
- [ ] .debug_info
- [ ] .llvm_stackmaps
- [ ] .stack_sizes
- [ ] .llvm.callgraph
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 20 |
| harvest | done | 9 |
| filter | done | 40 |
| compare | done | 0 |
| escalate | done | 27 |
| merge | done | 23 |
| obvious | done | 8 |
| recall | failed | 70 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:24 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/elf-section.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (.BTF_ids; .deplibs, .linker-options): the owner vets them
- scripts/bank/obvious-draft/elf-section.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 8, pass B kept 15 of 360 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/elf-section-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 50/71 answers have a verified link (70%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 71 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 2 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 15 | 15 |
| Race condition | 19 | 19 |
| Heisenbug | 18 | 18 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## elf-section
_Name an ELF section_

Works on my machine:
- [ ] .rodata
- [ ] .dynamic
- [ ] .bss
- [ ] .deplibs
- [ ] .linker-options
- [ ] .BTF_ids
- [ ] other: 

Bit Flip:
- [ ] .BTF_ids
- [ ] .BTF
- [ ] .debug_info
- [ ] .llvm_stackmaps
- [ ] .stack_sizes
- [ ] .llvm.callgraph
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 20 |
| harvest | done | 9 |
| filter | done | 40 |
| compare | done | 0 |
| escalate | done | 27 |
| merge | done | 23 |
| obvious | done | 8 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 32 |
| precision | done | 31 |
| report | running |  |
