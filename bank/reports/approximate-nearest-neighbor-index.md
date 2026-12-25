# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: nearest neighbor.

## approximate-nearest-neighbor-index

18 candidates; 3 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| LSH | 0 | 36 | 112 | 0.80 | womm | pin | leak | — |
| product quantization | 0 | 31 | 45 | 0.80 | womm | pin | leak | — |
| HNSW | 0 | 9 | 105 | 0.75 | npe | counts | npe | — |
| KD-tree | 0 | 13 | 26 | 0.74 | womm | pin | off-by-one | — |
| IVF | 0 | 5 | 35 | 0.65 | npe | counts | npe | — |
| FAISS | 0 | 2 | 37 | 0.55 | leak | counts | npe | — |
| DiskANN ⚠ counts said leak | 0 | 2 | 33 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| RaBitQ ⚠ counts said leak | 0 | 4 | 13 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| SPANN | 0 | 3 | 7 | 0.43 | heisenbug | judge | heisenbug | — |
| ball tree | 0 | 4 | 4 | 0.41 | leak | judge | leak | — |
| NSG | 0 | 1 | 13 | 0.38 | leak | counts | race | — |
| NN-Descent | 0 | 3 | 4 | 0.38 | heisenbug | judge | heisenbug | — |
| vp-tree | 0 | 2 | 2 | 0.28 | leak | judge | leak | — |
| IVF-PQ | 0 | 0 | 8 | 0.23 | leak | judge | leak | — |
| ScaNN | 0 | 0 | 8 | 0.23 | race | judge | race | — |
| additive quantization | 0 | 1 | 0 | 0.11 | bitflip | pin | heisenbug | — |
| IVF-Flat | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| spectral hashing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): RaBitQ (counts said leak, now heisenbug), DiskANN (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## approximate-nearest-neighbor-index
_Name an approximate nearest neighbor index_

Works on my machine:
- [ ] LSH
- [ ] product quantization
- [ ] IVF
- [ ] KD-tree
- [ ] locality-sensitive hashing
- [ ] RaBitQ
- [ ] other: 

Bit Flip:
- [ ] RaBitQ
- [ ] NN-Descent
- [ ] spectral hashing
- [ ] additive quantization
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 44 |
| harvest | done | 3 |
| filter | done | 30 |
| compare | done | 0 |
| escalate | done | 14 |
| merge | done | 11 |
| obvious | done | 7 |
| recall | failed | 69 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 07:52 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/approximate-nearest-neighbor-index.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (additive quantization; LSH, KD-tree, product quantization): the owner vets them
- scripts/bank/obvious-draft/approximate-nearest-neighbor-index.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 14, pass B kept 14 of 144 harvested lines |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | PASS | 59/59 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/approximate-nearest-neighbor-index-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 19/61 answers have a verified link (31%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 61 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 0 | 0 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 3 | 3 |
| Memory leak | 13 | 13 |
| Race condition | 21 | 21 |
| Heisenbug | 20 | 20 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## approximate-nearest-neighbor-index
_Name an approximate nearest neighbor index_

Works on my machine:
- [ ] LSH
- [ ] product quantization
- [ ] IVF
- [ ] KD-tree
- [ ] locality-sensitive hashing
- [ ] RaBitQ
- [ ] other: 

Bit Flip:
- [ ] RaBitQ
- [ ] NN-Descent
- [ ] spectral hashing
- [ ] additive quantization
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 44 |
| harvest | done | 3 |
| filter | done | 30 |
| compare | done | 0 |
| escalate | done | 14 |
| merge | done | 11 |
| obvious | done | 7 |
| recall | done | 4 |
| dupes | done | 0 |
| links | done | 15 |
| precision | done | 19 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 04:38 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): GNAT (The only evidence is a Wikipedia article for the Ada compiler, a namesake. The Geometric Near-neighbor Access Tree is an exact metric-space index, which the scope excludes, and no source line names it. Its tier is also off because the Ada compiler name is widely known.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/approximate-nearest-neighbor-index.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:20 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Vald (Vald is a distributed vector search engine, i.e. a vector database product rather than an index design. The scope excludes vector DB products as products. The Wikipedia hit is a namesake.))

- Accepted into their suggested tiers as (auto), no source names them (26): GNAT, Intel SVS, IVF-SQ, Residual Quantization, LEANN, LeanVec, MRPT, N2, NGT-ONNG, NGT-PANNG, NearPy, SW-graph, Voyager, arroy, cuVS, Hora, JVector, nanopq, VSAG, Glass, NGT-qg, Voy, Best-Bin-First, datasketch, FAISS IVF, PyNNDescent.
- Folded into an existing answer as an alias (2): IndexLSH -> LSH, FAISS IVFPQfs -> IVF-PQ.
- Rejected to design/inbox-rejected/approximate-nearest-neighbor-index.md: 7.
- Left for you in the Inbox: 13 (13 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:21 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Elastiknn L2LSH.
- Folded into an existing answer as an alias (1): Lucene kNN -> HNSW.
- Rejected to design/inbox-rejected/approximate-nearest-neighbor-index.md: 3.
- Left for you in the Inbox: 9 (9 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:21 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): IVFPQR (Only evidence is the FAISS class name IndexIVFPQR, an API class; the underlying design is IVF-PQ with refinement, so it is not a separate kind. The tier is also implausible.))

- Accepted into their suggested tiers as (auto), no source names them (12): Vald, WoW, Dolphinn, EMVB, Elastiknn, IVFADC, MinHash, Multiscale Quantization, PilotANN, Projective Clustering Product Quantization, RPForest, Scalar Quantizer.
- Folded into an existing answer as an alias (2): Binary LSH -> LSH, TOROS N2 -> N2.
- Rejected to design/inbox-rejected/approximate-nearest-neighbor-index.md: 28.
- Left for you in the Inbox: 14 (14 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:36 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): pgvectorscale.
- Folded into an existing answer as an alias (1): IVFADC+R -> IVF-PQ.
- Rejected to design/inbox-rejected/approximate-nearest-neighbor-index.md: 2.
- Left for you in the Inbox: 11 (11 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:23 UTC (Sonnet; its 8 unsure to Opus, which answered 8; precision check 2/3; flagged (stayed in the Inbox): RAFT (No source line; the only Wikipedia match is a chemistry namesake. RAFT is a consensus protocol (Raft), and I don't know of an ANN index by that name.))

- Accepted into their suggested tiers as (auto), no source names them (2): VQLite, Knowhere.
- Folded into an existing answer as an alias (1): IVFPQR -> IVF-PQ.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/approximate-nearest-neighbor-index.md: 7.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Filtered-DiskANN, LOPQ, QALSH, SOAR, SPFresh.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/approximate-nearest-neighbor-index.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 22:56 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (41): ACORN, AiSAQ, Anchor Graph Hashing, BANG, BBAnn, C2LSH, CAPS, CXL-ANNS, Cartesian k-means, DB-LSH, DPG, ELPIS, Entropy-based LSH, FilteredVamana, GANNS, HCNNG, HM-ANN, HQANN, K-means Hashing, LM-DiskANN, LSB-tree, LazyLSH, MI-File, NAPP, NHQ, PANNG, PANNS, PM-LSH, PP-Index, PipeANN, R2LSH, SK-LSH, SRS, SeRF, Semantic Hashing, Spherical Hashing, Stitched-Vamana, SymphonyQG, iRangeGraph, ip-NSW, τ-MNG.
- Folded into an existing answer as an alias (1): randomized k-d trees -> FLANN.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/approximate-nearest-neighbor-index.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:09 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/approximate-nearest-neighbor-index.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
