# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: IEEE, 802.

## ieee-802-standard

79 candidates; 24 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| 802.15 ⚠ counts said off-by-one | 25 | 2237 | 224 | 1.00 | race | judge (override) | race | — |
| 802.15.4 | 25 | 1479 | 172 | 0.96 | womm | pin | npe | — |
| 802.11 | 11 | 4348 | 498 | 0.95 | off-by-one | counts | off-by-one | — |
| 802.11s ⚠ counts said off-by-one | 11 | 4348 | 498 | 0.95 | race | judge (override) | race | — |
| 802.3 | 69 | 73 | 55 | 0.72 | npe | counts | off-by-one | — |
| 802.11ac | 3 | 266 | 61 | 0.68 | npe | counts | npe | — |
| 802.11p | 0 | 523 | 89 | 0.66 | npe | counts | leak | — |
| 802.11a | 3 | 259 | 35 | 0.64 | npe | counts | npe | — |
| 802.16 ⚠ counts said npe | 0 | 698 | 44 | 0.62 | race | judge (override) | race | — |
| 802.11b | 2 | 288 | 25 | 0.60 | npe | counts | npe | — |
| 802.11n | 0 | 427 | 39 | 0.59 | npe | counts | npe | — |
| 802.11e | 0 | 754 | 24 | 0.58 | npe | counts | leak | — |
| 802.11ad | 0 | 192 | 64 | 0.58 | npe | counts | leak | — |
| 802.11g | 1 | 131 | 25 | 0.54 | leak | counts | npe | — |
| Time-Sensitive Networking | 0 | 52 | 56 | 0.50 | leak | counts | race | — |
| 802.11ah | 0 | 245 | 18 | 0.50 | leak | counts | race | — |
| Bluetooth | 1 | 89 | 20 | 0.50 | leak | counts | npe | — |
| 802.1X | 12 | 37 | 7 | 0.50 | womm | pin | npe | — |
| 802.15.6 | 0 | 214 | 14 | 0.48 | leak | counts | race | — |
| 802.1Q ⚠ counts said leak | 39 | 5 | 6 | 0.44 | off-by-one | judge (override) | off-by-one | — |
| 802.1 | 0 | 50 | 21 | 0.43 | leak | counts | race | — |
| 802.22 ⚠ counts said leak | 0 | 141 | 8 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| 802.15.4a | 0 | 114 | 8 | 0.41 | leak | counts | race | — |
| 802.21 | 0 | 110 | 4 | 0.36 | leak | counts | race | — |
| 802.11ai | 0 | 35 | 10 | 0.36 | leak | counts | race | — |
| 802.11i | 0 | 47 | 4 | 0.32 | race | counts | leak | — |
| 802.11af | 0 | 33 | 2 | 0.26 | race | counts | leak | — |
| Token Ring | 2 | 11 | 1 | 0.25 | womm | pin | heisenbug | — |
| Energy-Efficient Ethernet | 3 | 2 | 3 | 0.24 | race | judge | race | — |
| 802.20 | 0 | 8 | 4 | 0.23 | race | judge | race | — |
| 802.11mc | 0 | 11 | 3 | 0.23 | race | counts | heisenbug | — |
| 802.11k | 0 | 14 | 2 | 0.22 | race | counts | race | — |
| Gigabit Ethernet | 0 | 3 | 5 | 0.20 | leak | judge | leak | — |
| Audio Video Bridging | 0 | 6 | 3 | 0.20 | race | judge | race | — |
| 802.1ad ⚠ counts said heisenbug | 17 | 0 | 0 | 0.18 | leak | judge (override) | leak | — |
| 802.6 | 0 | 26 | 0 | 0.17 | heisenbug | counts | race | — |
| 802.1D | 4 | 3 | 0 | 0.17 | npe | judge | npe | — |
| 802.11r | 0 | 8 | 1 | 0.17 | race | judge | race | — |
| 802.1p | 5 | 0 | 1 | 0.16 | leak | judge | leak | — |
| 802.11v | 0 | 5 | 1 | 0.14 | race | judge | race | — |
| 802.2 | 1 | 6 | 0 | 0.14 | leak | judge | leak | — |
| 10 Gigabit Ethernet | 0 | 0 | 4 | 0.12 | race | judge | race | — |
| 802.19 | 0 | 7 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| 802.11w | 0 | 6 | 0 | 0.10 | race | judge | race | — |
| 802.11bb | 0 | 5 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| 10G-EPON | 0 | 1 | 1 | 0.09 | race | judge | race | — |
| Resilient Packet Ring | 0 | 4 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Multiple Spanning Tree Protocol | 1 | 1 | 0 | 0.08 | race | judge | race | — |
| 802.11h | 0 | 3 | 0 | 0.07 | leak | judge | leak | — |
| 802.11u | 0 | 2 | 0 | 0.06 | race | judge | race | — |
| 802.1AE | 0 | 2 | 0 | 0.06 | race | judge | race | — |
| 802.1aq | 0 | 2 | 0 | 0.06 | race | judge | race | — |
| Provider Backbone Bridge Traffic Engineering | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Token bus network | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Stream Reservation Protocol | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 10BASE2 | 1 | 0 | 0 | 0.04 | leak | judge | leak | — |
| Power over Ethernet | 1 | 0 | 0 | 0.04 | npe | judge | npe | — |
| Data center bridging | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| 802.11d | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| 802.11y | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| 802.10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 802.11c ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 802.11j ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 802.1ag ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 802.1ah ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 802.9 | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Link Layer Discovery Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 100BaseVG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 10BROAD36 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 10BASE5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Fast Ethernet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 100 Gigabit Ethernet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 25 Gigabit Ethernet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Terabit Ethernet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 2.5GBASE-T and 5GBASE-T ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BroadR-Reach ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ethernet in the first mile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EPON Protocol over Coax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inter-Access Point Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): 802.11s (counts said off-by-one, now race), 802.16 (counts said npe, now race), 802.1Q (counts said leak, now off-by-one), 802.1ad (counts said heisenbug, now leak), 802.22 (counts said leak, now heisenbug), 802.15 (counts said off-by-one, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## ieee-802-standard
_Name an IEEE 802 standard_

Works on my machine:
- [ ] 802.15.4
- [ ] 802.1X
- [ ] 802.22
- [ ] Token Ring
- [ ] Token bus network
- [ ] Resilient Packet Ring
- [ ] other: 

Bit Flip:
- [ ] 802.9
- [ ] 802.10
- [ ] 802.8
- [ ] 10BROAD36
- [ ] Inter-Access Point Protocol
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 11 |
| filter | done | 139 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 7 |
| obvious | done | 17 |
| recall | failed | 45 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 17/20 also have an acceptable tier. Not members: 802.1 (Bare 802.1 names a working group, not a specific standard; existence as a standard is unclear.).

## Pipeline report

Generated 2026-11-29 07:47 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/ieee-802-standard.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (802.9; 802.15.4, 802.1X, Token Ring): the owner vets them
- scripts/bank/obvious-draft/ieee-802-standard.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 53, pass B kept 77 of 832 harvested lines |
| obvious coverage | PASS | 26/26 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/ieee-802-standard-probe.md) |
| duplicates | WARN | 1 likely duplicate pairs: '802.11s' duplicates '802.11' |
| link coverage | PASS | 90/105 answers have a verified link (86%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 17/20 with acceptable tier |
| answer count | PASS | 105 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 20 | 20 |
| Memory leak | 18 | 18 |
| Race condition | 33 | 33 |
| Heisenbug | 28 | 28 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## ieee-802-standard
_Name an IEEE 802 standard_

Works on my machine:
- [ ] 802.15.4
- [ ] 802.1X
- [ ] 802.22
- [ ] Token Ring
- [ ] Token bus network
- [ ] Resilient Packet Ring
- [ ] other: 

Bit Flip:
- [ ] 802.9
- [ ] 802.10
- [ ] 802.8
- [ ] 10BROAD36
- [ ] Inter-Access Point Protocol
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 11 |
| filter | done | 139 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 7 |
| obvious | done | 17 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 30 |
| precision | done | 45 |
| report | running |  |
