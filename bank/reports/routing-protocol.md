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
| precision | failed | 0 |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 15:31 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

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
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 76 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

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
| precision | done | 27 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:15 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/routing-protocol.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:07 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (14): ADMR, AMRIS, ARA, CAMP, CEDAR, CTP, Hierarchical State Routing, IARP, IERP, LANMAR, MCEDAR, PARO, RDMAR, SCION.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/routing-protocol.md: 1.
- Left for you in the Inbox: 5 (1 unsure, 4 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:47 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): PIM-SSM, AMRoute, GeoGRID, GeoTORA, Terminode Routing.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/routing-protocol.md: 0.
- Left for you in the Inbox: 4 (0 unsure, 4 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:30 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): FSPF, GGP, Netsukuku, PAROLI.
- Folded into an existing answer as an alias (1): Segment Routing -> SR-MPLS.
- Rejected to design/inbox-rejected/routing-protocol.md: 0.
- Left for you in the Inbox: 8 (4 unsure, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 03:01 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 2/3; flagged (stayed in the Inbox): MORE (MORE protocol on Wikipedia is MAC-independent Opportunistic Routing & Encoding, which is a network-coding-based opportunistic routing scheme for wireless mesh networks. Yet the listed name 'MORE' is ambiguous and the evidence page is a disambiguation. It is closer to a forwarding/coding scheme than a protocol exchanging routing info to build forwarding tables.))

- Accepted into their suggested tiers as (auto), no source names them (2): LISP, MeshCore.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/routing-protocol.md: 1.
- Left for you in the Inbox: 5 (1 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:52 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): HELLO, PEGASIS, RIFT, Rumor Routing, SPIN, TEEN, VINES RTP.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/routing-protocol.md: 0.
- Left for you in the Inbox: 5 (1 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:39 UTC (Sonnet; its 7 unsure to Opus, which answered 6; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (34): A-STAR, APPN, APTEEN, BGP-SPF, BMX6, BMX7, BUBBLE Rap, Contact Graph Routing, DGP, ES-IS, Epidemic routing, Firepath, GEDIR, GPCR, GyTAR, HEED, LOADng, MaxProp, MintRoute, OSPF-MDR, Open/R, OpenFabric, PRoPHET, RAPID, SDRP, SPEED, Spray and Focus, Spray and Wait, TTDD, VBF, VINES SRTP, Yggdrasil, batman-adv, cjdns.
- Folded into an existing answer as an alias (4): BGP EVPN -> BGP, BGP-1 -> BGP, BGP-2 -> BGP, BGP-3 -> BGP.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/routing-protocol.md: 11.
- Left for you in the Inbox: 6 (2 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): DSDV (Destination-Sequenced Distance-Vector) -> DSDV.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/routing-protocol.md: 1.
- Left for you in the Inbox: 4 (1 unsure, 0 proposed aliases, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
