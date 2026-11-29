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

## Pipeline report

Generated 2026-11-29 02:16 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage merge failed: `npm run bank:index` exited 1: ns-Traub" already appears at bank/data-graphics-algorithms/numerical-root-finding-method.md:11
 ❯ enforce src/core/enforce.ts:3:20
      1| /** Invariant check. A violation is a bug: throw loudly, never limp on…
      2| export function enforce(cond: unknown, msg: stri**

Needs a human look:
- scripts/bank/plans/routing-protocol.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 1, pass B kept 1 of 652 harvested lines |
| answer count | PASS | 53 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 8 | 8 |
| Race condition | 6 | 6 |
| Heisenbug | 23 | 23 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 2.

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
| merge | failed | 1 |
| obvious | pending |  |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |
