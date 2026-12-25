# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: hash, DHT.

## distributed-hash-table

12 candidates; 4 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Kademlia | 0 | 8 | 23 | 0.80 | npe | counts | off-by-one | — |
| Consistent hashing | 1 | 101 | 38 | 0.80 | npe | counts | npe | — |
| Chord | 0 | 14 | 14 | 0.80 | npe | counts | off-by-one | — |
| Rendezvous hashing | 0 | 3 | 4 | 0.49 | womm | pin | npe | — |
| Pastry | 0 | 1 | 4 | 0.36 | off-by-one | judge | off-by-one | — |
| Koorde | 0 | 1 | 0 | 0.13 | womm | pin | race | — |
| Kelips | 0 | 1 | 0 | 0.13 | bitflip | pin | heisenbug | — |
| Symphony | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Content-addressable network ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Viceroy ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| RandomPartitioner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Murmur3Partitioner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## distributed-hash-table
_Name a distributed hash table_

Works on my machine:
- [ ] Koorde
- [ ] Rendezvous hashing
- [ ] RandomPartitioner
- [ ] Chord
- [ ] Kademlia
- [ ] other: 

Bit Flip:
- [ ] Murmur3Partitioner
- [ ] Content-addressable network
- [ ] Consistent hashing
- [ ] Kelips
- [ ] Symphony
- [ ] Koorde
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 11 |
| filter | done | 25 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 6 |
| obvious | done | 13 |
| recall | failed | 89 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 17/20 also have an acceptable tier. Not members: Murmur3Partitioner (Cassandra partitioner class/config value built on the MurmurHash function, so it is a config symbol and hash function name, both excluded.).

## Pipeline report

Generated 2026-11-29 07:52 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/distributed-hash-table.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Kelips; Koorde, Rendezvous hashing): the owner vets them
- scripts/bank/obvious-draft/distributed-hash-table.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 7, pass B kept 10 of 147 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | 58/59 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: Vivaldi (design/recall/distributed-hash-table-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 23/59 answers have a verified link (39%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 17/20 with acceptable tier |
| answer count | PASS | 59 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 9 | 9 |
| Race condition | 19 | 19 |
| Heisenbug | 18 | 18 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## distributed-hash-table
_Name a distributed hash table_

Works on my machine:
- [ ] Koorde
- [ ] Rendezvous hashing
- [ ] RandomPartitioner
- [ ] Chord
- [ ] Kademlia
- [ ] other: 

Bit Flip:
- [ ] Murmur3Partitioner
- [ ] Content-addressable network
- [ ] Consistent hashing
- [ ] Kelips
- [ ] Symphony
- [ ] Koorde
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 11 |
| filter | done | 25 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 6 |
| obvious | done | 13 |
| recall | done | 5 |
| dupes | done | 0 |
| links | done | 14 |
| precision | done | 21 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/distributed-hash-table.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:09 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Vivaldi-coordinate overlays.
- Folded into an existing answer as an alias (1): Distributed sloppy hash table (DSHT) -> Coral.
- Rejected to design/inbox-rejected/distributed-hash-table.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:19 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): ScyllaDB, OpenStack Swift ring, BATON, P-Grid, TomP2P, Kad network.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/distributed-hash-table.md: 4.
- Left for you in the Inbox: 14 (14 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:18 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/distributed-hash-table.md: 0.
- Left for you in the Inbox: 16 (16 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:33 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Simple Sloppy Semantic Database, Prefix hash tree.
- Folded into an existing answer as an alias (1): Skip Graph -> skip graphs.
- Rejected to design/inbox-rejected/distributed-hash-table.md: 4.
- Left for you in the Inbox: 12 (12 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:27 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 1/3; flagged (stayed in the Inbox): GNUnet (GNUnet is a P2P framework/network, not itself a DHT. Its R5N DHT is the named design, but 'GNUnet' alone is a project, and no source line backs it. Tier 'race' would also be too shallow.); Chimera (Chimera is a disambiguation page. The Category:Distributed_data_storage listing doesn't show a DHT. The Chimera I know from P2P research is a Tapestry-derived C library, but that is not established here, so I can't confirm it as a DHT.))

- Accepted into their suggested tiers as (auto), no source names them (1): Elliptics.
- Folded into an existing answer as an alias (1): IPFS -> IPFS Kademlia DHT.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/distributed-hash-table.md: 7.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:23 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 8/10, second sample 3/4; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): Ulysses (Ulysses is a butterfly-based overlay proposed for P2P (Kumar et al.) with logarithmic diameter, but I am unsure it is a DHT as such, and nothing confirms it exists as one. The Wikipedia hit is a namesake.); Chimera (Listed in Wikipedia's Distributed data storage category, but the evidence is only a disambiguation page, and I know of no DHT named Chimera. Likely a namesake.); HyperDex (HyperDex is a real distributed key-value store, but it uses hyperspace hashing with a coordinator, not a DHT ring. It is not usually called a DHT, so it is out of scope. If kept, leak would fit better than race.))

- Accepted into their suggested tiers as (auto), no source names them (11): Chord#, D1HT, DHash, Distance Halving DHT, Dynomite, GlusterFS elastic hash, HyperCup, I2P NetDB, Meghdoot, Rainbow Skip Graph, ZHT.
- Folded into an existing answer as an alias (2): Storj Kademlia -> Kademlia, libp2p Kademlia DHT -> Kademlia.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/distributed-hash-table.md: 3.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:05 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/distributed-hash-table.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:03 UTC (Sonnet; its 19 unsure to Opus, which answered 19; precision check 9/10; flagged (stayed in the Inbox): rrDHT (No source line names it. Holochain's DHT is called rrDHT (relay-routed DHT) in its docs, but I'm not sure the name is established, so I'm rejecting it as unverified.))

- Accepted into their suggested tiers as (auto), no source names them (19): Freenet, GNUnet, Beehive, Broose, Canon, Entangled, GlusterFS DHT, Holochain, HyperDHT, Khashmir, Mercury, OneHop, Open Chord, P-Ring, RELOAD, Swarm, TON DHT, Whānau, Znet.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/distributed-hash-table.md: 13.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/distributed-hash-table.md: 4.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
