# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: routing.

## routing-protocol

1 candidates; 0 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Etch | 0 | 1 | 1 | 0.80 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: abiding geocast, aodv, associativity-based routing, augmented tree-based routing, b.a.t.m.a.n., babel, bgmp, bgp, cbrp, collection tree protocol, decnet phase iv routing, directed diffusion, dream, dsdv, dsr, dsrflow, dvmrp, dymo, egp, eigrp, eramobile, exor, fisheye state routing, gpsr, hsls, idrp, igrp, ipx rip, is-is, leach, mospf, msdp, multipath on-demand routing, narada, nlsp, odmrp, olsr, on demand routing, order one network protocol, ospf, pim, pim-sm, pnni, rip, rpl, rtmp, scalable source routing, tbrpf, tora, vehicular reactive routing, wireless routing protocol, zhls-gf, zrp

## routing-protocol
_Name a routing protocol_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 52 |
| harvest | done | 9 |
| filter | done | 42 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 2 |
| obvious | done | 23 |
| recall | failed | 69 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

17/20 sampled answers are members (85%); 16/20 also have an acceptable tier. Not members: Multipath On-demand Routing (Reads as a descriptive phrase for a family of on-demand multipath schemes rather than a single named protocol. Unsure it appears in a source under this name.), EraMobile (I cannot confirm this name exists as a routing protocol in any source. Strictly, unsure it exists, so false.), Augmented tree-based routing (A descriptive phrase for a family of tree-based schemes, which the Out list excludes as an algorithm or family. Not a proper protocol name I can confirm in a source.).

## Pipeline report

Generated 2026-11-29 02:36 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage precision failed: GATE FAILED: precision: precision 85% < 90%: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/sample-precision.py routing-protocol` exited 1: routing-protocol: below 90%; fix the source plan or the filter before approving**

Needs a human look:
- scripts/bank/plans/routing-protocol.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- scripts/bank/obvious-draft/routing-protocol.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 1, pass B kept 1 of 652 harvested lines |
| obvious coverage | PASS | 17/17 obvious answers accepted |
| head recall | PASS | 58/59 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: PIM-SSM (design/recall/routing-protocol-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 38/76 answers have a verified link (50%); prompt link yes |
| precision | FAIL | precision 85% < 90%: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/sample-precision.py routing-protocol` exited 1: routing-protocol: below 90%; fix the source plan or the filter before approving |
| answer count | PASS | 76 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 10 | 10 |
| Race condition | 9 | 9 |
| Heisenbug | 39 | 39 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## routing-protocol
_Name a routing protocol_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 52 |
| harvest | done | 9 |
| filter | done | 42 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 2 |
| obvious | done | 23 |
| recall | done | 9 |
| dupes | done | 0 |
| links | done | 29 |
| precision | failed | 22 |
| report | pending |  |
