# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: CPU, processor.

## cpu-socket

76 candidates; 61 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| F ⚠ counts said off-by-one | 48 | 8 | 138 | 1.00 | race | judge (override) | race | — |
| F+ ⚠ counts said off-by-one | 48 | 8 | 138 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| P ⚠ counts said off-by-one | 234 | 58 | 344 | 1.00 | race | judge (override) | race | — |
| G1 | 3 | 0 | 3 | 0.18 | race | judge | race | — |
| AM3 | 1 | 1 | 0 | 0.16 | leak | judge | leak | — |
| AM3+ | 1 | 1 | 0 | 0.16 | leak | judge | leak | — |
| Socket 1 | 4 | 0 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| AM2 | 3 | 0 | 0 | 0.07 | leak | judge | leak | — |
| AM2+ | 3 | 0 | 0 | 0.07 | leak | judge | leak | — |
| Socket A | 0 | 0 | 1 | 0.06 | womm | pin | npe | — |
| Socket 2 | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Socket 3 | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Socket 7 | 1 | 0 | 0 | 0.04 | npe | judge | npe | — |
| Socket 423 | 1 | 0 | 0 | 0.04 | leak | judge | leak | — |
| Socket 478 | 1 | 0 | 0 | 0.04 | npe | judge | npe | — |
| AM4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| AM5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| LGA 1700 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| LGA 1151 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| LGA 775 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| LGA 1200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| LGA 1150 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| LGA 1851 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| LGA 1155 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| LGA 2011 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| LGA 2066 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LGA 3647 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LGA 4677 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LGA 1366 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LGA 771 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LGA 1248 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LGA 1356 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LGA 1567 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LGA 1954 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LGA 4189 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LGA 4710 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LGA 7529 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Intel Socket G3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Socket G3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PAC418 | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| PAC611 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Socket 6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Super Socket 7 | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Socket 8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Socket 370 | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Socket 479 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Socket 495 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Socket 603 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Socket 604 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Socket 754 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Socket 939 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Socket 940 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Socket 563 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AM1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FM1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FM2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FM2+ ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FT1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FT3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FP2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FP3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FS1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| G2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| G34 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| C32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SP3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SP5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SP6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TR4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| sTRX4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sTR5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sWRX8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LGA 1156 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Socket 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Socket 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Socket S1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): F (counts said off-by-one, now race), F+ (counts said off-by-one, now heisenbug), P (counts said off-by-one, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: LGA 1567 (Not in the scope's sub-kinds, and I am not certain it is a documented socket.).

## Pipeline report

Generated 2026-11-29 07:42 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/cpu-socket.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (PAC418; Super Socket 7, Socket A, Socket 370): the owner vets them
- scripts/bank/obvious-draft/cpu-socket.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 76, pass B kept 76 of 171 harvested lines |
| obvious coverage | PASS | 25/25 obvious answers accepted; skipped: FM2 (its names match 2 different answers) |
| head recall | PASS | 58/60 real probe answers playable (97%); 0 Inbox-only, 2 added to the Inbox; misses: rPGA988B, Socket 771 (design/recall/cpu-socket-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 65/77 answers have a verified link (84%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 77 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 19 | 19 |
| Race condition | 14 | 14 |
| Heisenbug | 26 | 26 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 3.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## cpu-socket
_Name a CPU socket_

Works on my machine:
- [ ] Super Socket 7
- [ ] Socket A
- [ ] Socket 370
- [ ] Socket 423
- [ ] Socket 603
- [ ] Socket 479
- [ ] other: 

Bit Flip:
- [ ] PAC418
- [ ] Socket 563
- [ ] Socket 495
- [ ] Socket FS1
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 36 |
| harvest | done | 0 |
| filter | done | 56 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 6 |
| obvious | done | 11 |
| recall | done | 40 |
| dupes | done | 0 |
| links | done | 35 |
| precision | done | 25 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:12 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Socket rPGA988B.
- Folded into an existing answer as an alias (1): Socket 771 -> LGA 771.
- Rejected to design/inbox-rejected/cpu-socket.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:07 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): Socket 615 (No source line names it. The only evidence is a Wikipedia title match whose note says it may be a namesake, and I cannot confirm a real Socket 615 CPU socket. Unsure it exists, so false. Heisenbug tier fits an obscure socket if it were real.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cpu-socket.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:25 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (11): Socket 1207FX -> F, Socket B2 -> LGA 1356, Socket H -> LGA 1156, Socket H2 -> LGA 1155, Socket H3 -> LGA 1150, Socket H4 -> LGA 1151, Socket LS -> LGA 1567, Socket R -> LGA 2011, Socket R4 -> LGA 2066, rPGA 946B/947 -> Intel Socket G3, rPGA988A -> G1.
- Rejected to design/inbox-rejected/cpu-socket.md: 8.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:47 UTC (Sonnet; precision check 2/3; flagged (stayed in the Inbox): mP6 (The Wikipedia CPU socket list names mP6 only as a package/connector designation for an AMD Mobile K6 line, not a documented socket name people use. The MP6 article is a namesake and doesn't establish it. Not confident it is a real named socket, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (2): Socket SP4, Socket 463.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cpu-socket.md: 4.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:53 UTC (Sonnet; its 2 unsure to Opus, which answered 2; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cpu-socket.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): LGA 2011-1 -> LGA 2011.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cpu-socket.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:02 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 8/10, second sample 4/5; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): PGA168 (A package-type name with a pin count, not a named socket; out of scope under the scope spec.); PGA68 (A package-type name with a pin count, not a named socket; out of scope under the scope spec.); Socket S1g3 (It is a generation variant of AMD Socket S1 (S1g1 to S1g4). Only a memory suggestion supports it, and the Wikipedia article is Socket S1, so it is an alias of that entry.))

- Accepted into their suggested tiers as (auto), no source names them (12): LGA 4926, Socket 0, Socket FS1r2, Socket S1g2, Socket S1g4, G3, PGA132, Socket 288, Socket 431, Socket 499, Socket 587, Socket N.
- Folded into an existing answer as an alias (10): LGA 1150 / Socket H3 -> LGA 1150, LGA 1151 / Socket H4 -> LGA 1151, LGA 1155 / Socket H2 -> LGA 1155, LGA 1156 / Socket H -> LGA 1156, LGA 1356 / Socket B2 -> LGA 1356, LGA 1366 / Socket B -> LGA 1366, Socket F (LGA 1207) -> F, Socket L -> F, Socket TR4 / Socket SP3r2 -> TR4, Socket sTRX4 / Socket SP3r3 -> sTRX4.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cpu-socket.md: 2.
- Left for you in the Inbox: 11 (3 unsure, 0 proposed aliases, 8 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:44 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): LGA 4129, LGA 5964, LGA 9324, Socket SP7, Socket SP8.
- Folded into an existing answer as an alias (2): Socket S1g3 -> Socket S1, Socket S1G1 -> Socket S1.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cpu-socket.md: 2.
- Left for you in the Inbox: 10 (2 unsure, 0 proposed aliases, 8 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:16 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (8): LGA 1567 (Socket LS) -> LGA 1567, LGA 2011 (Socket R) -> LGA 2011, LGA 2066 (Socket R4) -> LGA 2066, LGA 771 (Socket J) -> LGA 771, LGA 775 (Socket T) -> LGA 775, Socket G3 (rPGA946B/947) -> Intel Socket G3, Socket G1 (rPGA988A) -> G1, Socket G2 (rPGA988B) -> G2.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cpu-socket.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
