# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: consensus, agreement.

## consensus-protocol

16 candidates; 2 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Paxos | 0 | 29 | 83 | 0.80 | npe | counts | off-by-one | — |
| Multi-Paxos | 0 | 3 | 15 | 0.80 | npe | counts | leak | — |
| Raft | 0 | 67 | 87 | 0.80 | npe | counts | off-by-one | — |
| ABA | 0 | 3 | 5 | 0.66 | race | judge | race | — |
| Fast Paxos | 0 | 1 | 6 | 0.48 | leak | judge | leak | — |
| Bosco | 0 | 1 | 2 | 0.36 | bitflip | pin | heisenbug | — |
| Chandra-Toueg | 0 | 2 | 0 | 0.32 | race | judge | race | — |
| EPaxos | 0 | 0 | 7 | 0.30 | leak | judge | leak | — |
| Flexible Paxos | 0 | 0 | 4 | 0.23 | womm | pin | race | — |
| Byzantine Paxos | 0 | 0 | 2 | 0.16 | race | judge | race | — |
| Caesar | 0 | 0 | 2 | 0.16 | heisenbug | judge | heisenbug | — |
| ParallelRaft | 0 | 0 | 1 | 0.10 | leak | judge | leak | — |
| CASPaxos | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Disk Paxos | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| M2Paxos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slush ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## consensus-protocol
_Name a consensus protocol_

Works on my machine:
- [ ] Disk Paxos
- [ ] Byzantine Paxos
- [ ] CASPaxos
- [ ] Flexible Paxos
- [ ] other: 

Bit Flip:
- [ ] Bosco
- [ ] Slush
- [ ] ParallelRaft
- [ ] Caesar
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 503 |
| harvest | done | 2 |
| filter | done | 51 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 9 |
| obvious | done | 29 |
| recall | failed | 92 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 18:19 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/consensus-protocol.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Bosco; Disk Paxos, CASPaxos, Flexible Paxos): the owner vets them
- scripts/bank/obvious-draft/consensus-protocol.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 13, pass B kept 16 of 111 harvested lines |
| obvious coverage | PASS | 29/29 obvious answers accepted |
| head recall | PASS | 58/58 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/consensus-protocol-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 15/68 answers have a verified link (22%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 68 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 23 | 23 |
| Memory leak | 4 | 4 |
| Race condition | 12 | 12 |
| Heisenbug | 22 | 22 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## consensus-protocol
_Name a consensus protocol_

Works on my machine:
- [ ] Disk Paxos
- [ ] Byzantine Paxos
- [ ] CASPaxos
- [ ] Flexible Paxos
- [ ] other: 

Bit Flip:
- [ ] Bosco
- [ ] Slush
- [ ] ParallelRaft
- [ ] Caesar
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 503 |
| harvest | done | 2 |
| filter | done | 51 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 9 |
| obvious | done | 29 |
| recall | done | 7 |
| dupes | done | 0 |
| links | done | 62 |
| precision | done | 36 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:19 UTC (Sonnet; precision check 8/9; flagged (stayed in the Inbox): BEAT (BEAT is a real BFT storage/SMR system (Duan et al., asynchronous BFT: BEAT) but evidence is only a model's memory plus a namesake disambiguation page; BEAT is a family of asynchronous BFT protocols derived from HoneyBadgerBFT, so it is plausibly real. Judged true below.))

- Accepted into their suggested tiers as (auto), no source names them (8): CheapBFT, DAG-Rider, EZBFT, HQ, MinBFT, Q/U, RBFT, Katz-Koo.
- Folded into an existing answer as an alias (2): Nakamoto -> Nakamoto consensus, Basic Paxos -> Paxos.
- Rejected to design/inbox-rejected/consensus-protocol.md: 14.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:21 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): BEAT (No source line, only a model-memory suggestion and a disambiguation page. I know of no consensus protocol named BEAT. There is a BEAT asynchronous BFT family (Duan et al., 2018), but it is a variant of HoneyBadgerBFT, and I can't confirm it as a distinct named protocol here. Unsure it exists, so reject. Heisenbug tier would fit if it did.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/consensus-protocol.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 12:41 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): BEAT (BEAT is a family of asynchronous BFT storage/atomic broadcast protocols (BEAT0-BEAT4); bare 'BEAT' is a vague umbrella name with only a disambiguation page and no source naming it as an entry. Covered by the numbered variants.))

- Accepted into their suggested tiers as (auto), no source names them (14): BEAT0, BEAT1, BEAT2, BEAT3, BEAT4, Ben-Or Randomized Consensus, BFT-SMaRt, Feldman-Micali, King-Saia, ByzCoin, HQ Replication, Quantum Byzantine agreement, GHOST, GBCAST.
- Folded into an existing answer as an alias (1): Pease-Shostak-Lamport -> Oral Messages.
- Rejected to design/inbox-rejected/consensus-protocol.md: 137.
- Left for you in the Inbox: 7 (7 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): Ben-Or's Randomized Consensus -> Ben-Or, Ben-Or's Binary Consensus -> Ben-Or.
- Rejected to design/inbox-rejected/consensus-protocol.md: 3.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:26 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): SecureRing.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/consensus-protocol.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:18 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 9/10; flagged (stayed in the Inbox): Atlas (No source; Wikipedia 'Atlas' is a namesake. I know of no consensus protocol named Atlas (Atlas is a leaderless EPaxos-like SMR protocol from Enes et al., but unsure; not confident enough). Reject.))

- Accepted into their suggested tiers as (auto), no source names them (26): Blockmania, Canetti-Rabin, Casper CBC, Clock-RSM, Exponential Information Gathering, FloodSet, GHOSTDAG, Garay-Moses, Hurfin-Raynal, Lachesis, Mostefaoui-Raynal, NOPaxos, PHANTOM, QBFT, Rabia, Rabin's randomized consensus, Ring Paxos, SPECTRE, Snow White, Speculative Paxos, Stoppable Paxos, Tempo, Thunderella, TowerBFT, Turpin-Coan, WPaxos.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/consensus-protocol.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:01 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 9/10; flagged (stayed in the Inbox): Atlas (No source line; Atlas is not a known consensus protocol (Atlas is a leaderless EPaxos-like SMR protocol, but evidence here only shows a namesake and a 'None' line). Unsure it is the named protocol; reject.))

- Accepted into their suggested tiers as (auto), no source names them (33): EIG, ABCAST, Accord, Alpenglow, BABE, Bracha's randomized consensus, CRaft, Cachin-Kursawe-Shoup, Clique, Damysus, Dumbo-NG, FaB Paxos, Fast-HotStuff, FruitChains, GRANDPA, HotStuff-2, HovercRaft, Mahi-Mahi, MonadBFT, Mostefaoui-Moumen-Raynal, PaLa, Prime, Prism, Rabin's randomized Byzantine agreement, S-Paxos, Sailfish, Shoal, Shoal++, Speeding Dumbo, Totem, Trans/Total, VABA, Narwhal and Tusk.
- Folded into an existing answer as an alias (1): KRaft -> Raft.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/consensus-protocol.md: 5.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/consensus-protocol.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
