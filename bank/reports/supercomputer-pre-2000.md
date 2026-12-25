# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: supercomputer, vector processor, parallel computer.

## supercomputer-pre-2000

58 candidates; 27 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Cray-2 | 0 | 5 | 3 | 0.73 | race | judge | race | — |
| WARP ⚠ counts said npe | 0 | 5 | 12 | 0.73 | heisenbug | judge (override) | heisenbug | — |
| NEC SX | 0 | 9 | 2 | 0.72 | leak | judge | leak | — |
| Galaxy ⚠ counts said npe | 0 | 4 | 12 | 0.69 | heisenbug | judge (override) | heisenbug | — |
| nCUBE | 0 | 3 | 1 | 0.45 | race | judge | race | — |
| Cray X-MP | 0 | 11 | 0 | 0.40 | leak | counts | npe | — |
| Cray Y-MP | 0 | 8 | 0 | 0.40 | npe | judge | npe | — |
| S-1 | 0 | 2 | 1 | 0.40 | heisenbug | judge | heisenbug | — |
| Cray T3D | 0 | 6 | 0 | 0.35 | leak | judge | leak | — |
| Cray-1 | 0 | 1 | 1 | 0.33 | off-by-one | judge | off-by-one | — |
| MasPar | 0 | 5 | 0 | 0.33 | race | judge | race | — |
| Intel Paragon | 0 | 4 | 0 | 0.29 | npe | judge | npe | — |
| Fujitsu VP | 0 | 4 | 0 | 0.29 | race | judge | race | — |
| SUPRENUM | 0 | 4 | 0 | 0.29 | heisenbug | judge | heisenbug | — |
| PARAM | 0 | 3 | 0 | 0.25 | race | judge | race | — |
| CDC 6600 | 0 | 0 | 1 | 0.20 | off-by-one | judge | off-by-one | — |
| CDC STAR-100 | 0 | 0 | 1 | 0.20 | race | judge | race | — |
| Intel iPSC | 0 | 2 | 0 | 0.20 | race | judge | race | — |
| Edinburgh Concurrent Supercomputer | 0 | 2 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Cray C90 | 0 | 1 | 0 | 0.13 | leak | judge | leak | — |
| Cray J90 | 0 | 1 | 0 | 0.13 | race | judge | race | — |
| Cray T3E | 0 | 1 | 0 | 0.13 | leak | judge | leak | — |
| ETA-10 | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Connection Machine | 0 | 1 | 0 | 0.13 | off-by-one | judge | off-by-one | — |
| BESM-6 | 0 | 1 | 0 | 0.13 | race | judge | race | — |
| ICL Distributed Array Processor | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| NYU Ultracomputer | 0 | 1 | 0 | 0.13 | womm | pin | heisenbug | — |
| APE100 | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| QCDPAX | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Cydra-5 | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Cray-3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cray T90 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cray SV1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tera MTA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CDC 7600 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ILLIAC IV | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Goodyear MPP | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| J-Machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Burroughs Scientific Processor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BBN Butterfly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Finite Element Machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Numerical Wind Tunnel ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| HITAC S-810 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HITAC S-820 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anupam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Parallel Element Processing Ensemble ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Teramac ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UNIVAC LARC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Evans & Sutherland ES-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PS-2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elbrus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iWarp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HITAC S-3000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Heterogeneous Element Processor | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| TI Advanced Scientific Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Elbrus-3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cray-4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NEC SX-6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): WARP (counts said npe, now heisenbug), Galaxy (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## supercomputer-pre-2000
_Name a supercomputer built before 2000_

Works on my machine:
- [ ] NYU Ultracomputer
- [ ] Teramac
- [ ] Cydra-5
- [ ] ILLIAC IV
- [ ] Goodyear MPP
- [ ] other: 

Bit Flip:
- [ ] Heterogeneous Element Processor
- [ ] Parallel Element Processing Ensemble
- [ ] Finite Element Machine
- [ ] Elbrus-3
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 10 |
| filter | done | 95 |
| compare | done | 0 |
| escalate | done | 60 |
| merge | done | 12 |
| obvious | done | 26 |
| recall | failed | 69 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: PS-2000 (I cannot confirm a supercomputer by this name exists; unsure, so not a member.).

## Pipeline report

Generated 2026-11-29 02:55 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/supercomputer-pre-2000.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Heterogeneous Element Processor; ILLIAC IV, Goodyear MPP, NYU Ultracomputer): the owner vets them
- scripts/bank/obvious-draft/supercomputer-pre-2000.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 55, pass B kept 47 of 796 harvested lines |
| obvious coverage | PASS | 19/19 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/supercomputer-pre-2000-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 53/87 answers have a verified link (61%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 87 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 5 | 5 |
| Race condition | 32 | 32 |
| Heisenbug | 33 | 33 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## supercomputer-pre-2000
_Name a supercomputer built before 2000_

Works on my machine:
- [ ] NYU Ultracomputer
- [ ] Teramac
- [ ] Cydra-5
- [ ] ILLIAC IV
- [ ] Goodyear MPP
- [ ] other: 

Bit Flip:
- [ ] Heterogeneous Element Processor
- [ ] Parallel Element Processing Ensemble
- [ ] Finite Element Machine
- [ ] Elbrus-3
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 10 |
| filter | done | 95 |
| compare | done | 0 |
| escalate | done | 60 |
| merge | done | 12 |
| obvious | done | 26 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 28 |
| precision | done | 45 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:18 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): IBM 7030 Stretch.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/supercomputer-pre-2000.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:19 UTC (Sonnet; precision check 3/4; flagged (stayed in the Inbox): Origin 2000 (The SGI Origin 2000 is a ccNUMA server family. The scope excludes servers, and the Cray page listing does not make it a supercomputer in its own right. Only ASCI Blue Mountain, built from Origin 2000 systems, would count.))

- Accepted into their suggested tiers as (auto), no source names them (3): Atlas, CP-PACS, Cray EL90.
- Folded into an existing answer as an alias (5): CM-5/1024 -> Connection Machine, Paragon XP/S 140 -> Intel Paragon, NEC SX-3/44 -> NEC SX-3, Cray X-MP/4 -> Cray X-MP, Cray Y-MP/832 -> Cray Y-MP.
- Rejected to design/inbox-rejected/supercomputer-pre-2000.md: 5.
- Left for you in the Inbox: 12 (12 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:22 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Supertek S-1, Fujitsu VP2600/10, Connection Machine CM-200, Connection Machine CM-5.
- Folded into an existing answer as an alias (35): Hitachi S-3800/380 -> Hitachi S-3800, Hitachi S-3800/480 -> Hitachi S-3800, IBM SP2/160 -> IBM SP2, IBM SP2/256 -> IBM SP2, IBM SP2/400 -> IBM SP2, IBM SP2/512 -> IBM SP2, IBM SP2/55 -> IBM SP2, T3D MC1024-8, -> Cray T3D, T3D MC128-8, -> Cray T3D, T3D MC256-8, -> Cray T3D, T3D MC320-8, -> Cray T3D, T3D MC512-8, -> Cray T3D, T3D MCA128-2, -> Cray T3D, T3D MCA128-8, -> Cray T3D, T3D SC192-8/464, -> Cray T3D, T3D SC256-8/264, -> Cray T3D, T3D SC256-8/364, -> Cray T3D, T3D SC256-8/464, -> Cray T3D, Fujitsu VPP500/10 -> Fujitsu VPP500, Fujitsu VPP500/16 -> Fujitsu VPP500, Fujitsu VPP500/28 -> Fujitsu VPP500, Fujitsu VPP500/30 -> Fujitsu VPP500, Fujitsu VPP500/42 -> Fujitsu VPP500, Fujitsu VPP500/7 -> Fujitsu VPP500, Fujitsu VPP500/80 -> Fujitsu VPP500, Intel Paragon XP/S-MP 14 -> Intel Paragon, Intel Paragon XP/S-MP 150 -> Intel Paragon, Intel Paragon XP/S-MP 41 -> Intel Paragon, Intel Paragon XP/S 140 -> Intel Paragon, Intel Paragon XP/S 25 -> Intel Paragon, Intel Paragon XP/S 30 -> Intel Paragon, Intel Paragon XP/S 35 -> Intel Paragon, Cray Y-MP C916/1024 -> Cray Y-MP, Cray Y-MP C916/256 -> Cray Y-MP, Cray Y-MP C916/512 -> Cray Y-MP.
- Rejected to design/inbox-rejected/supercomputer-pre-2000.md: 8.
- Left for you in the Inbox: 11 (11 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:28 UTC (Sonnet; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): ASCI Blue Mountain, ASCI Blue Pacific, Blitzen, Cray APP, GRAPE, IBM Naval Ordnance Research Calculator, IBM System/360 Model 195, ILLIAC II.
- Folded into an existing answer as an alias (2): CDC 6000 series -> CDC 6600, IBM RS/6000 SP -> IBM SP2.
- Rejected to design/inbox-rejected/supercomputer-pre-2000.md: 4.
- Left for you in the Inbox: 15 (15 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:02 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 2/5; flagged (stayed in the Inbox): CDC Cyber (Cyber was a range of mainframes for general and business work; the scope excludes general-purpose mainframes. Only the CDC 6600/7600 and STAR-100 are in scope as separate entries.); Origin 2000 (SGI Origin 2000 (1996) is a scalable ccNUMA server line, not usually called a supercomputer in the sense of fastest-available machine; ASCI Blue Mountain was built from it but that is a separate installation. Listed on the Cray page only as a Cray-related product.); STARAN (STARAN (Goodyear, 1972) is an associative array processor, not usually called a supercomputer; the evidence line only names it without that classification.))

- Accepted into their suggested tiers as (auto), no source names them (2): Cray XMS, IBM 7950 Harvest.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/supercomputer-pre-2000.md: 9.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:02 UTC (Sonnet; its 9 unsure to Opus, which answered 8; precision check 8/10, second sample 2/3; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): NEC SX-5 (SX-5 was first delivered in 1998 (announced 1998), so it is before 2000 and counts as a vector supercomputer in the NEC SX family; it is a real model. Member true by scope.); SGI Origin 2000 (Origin 2000 is a ccNUMA server line (1996), listed on the Cray page as a product; not generally called a supercomputer by design. Borderline, but a server family; out as server.); CDC 6400 (CDC 6400 was a general-purpose member of the CDC 6000 series, not a machine called a supercomputer; only the 6600 (and 7600) was. Wikipedia covers it under CDC 6000 series. No source line names it.))

- Accepted into their suggested tiers as (auto), no source names them (10): CDC Cyber, CM-1, Hyglac, IBM GF11, IBM RP3, IBM SP1, M-10, M-13, MIT Alewife, Stanford DASH.
- Folded into an existing answer as an alias (3): CM-200 -> Connection Machine, Cray T3E-1200 -> Cray T3E, Intel Touchstone Sigma -> Intel Paragon.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/supercomputer-pre-2000.md: 1.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:17 UTC (Sonnet; its 14 unsure to Opus, which answered 14; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (30): ACPMAPS, BBN TC2000, CDC Cyber 203, CPlant, Caltech Mark III, Chiba City, Cm*, Convex C3, Convex C4, Convex Exemplar, Dawning 1000, Deep Blue, Digital Orrery, Elektronika SS BIS, FACOM 230-75 APU, Flosolver, GRAPE-1, GRAPE-5, Goodyear STARAN, MVS-100, MVS-1000, Manna, PACE, PARAM 10000, PASM, PS-3000, QCDSP, Shenwei I, Yinhe-I, Yinhe-II.
- Folded into an existing answer as an alias (1): Intel iPSC/2 -> Intel iPSC.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/supercomputer-pre-2000.md: 7.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/supercomputer-pre-2000.md: 4.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
