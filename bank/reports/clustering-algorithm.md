# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: clustering.

## clustering-algorithm

13 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| FLAME ⚠ counts said npe | 0 | 29 | 13 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| k-medians | 0 | 92 | 267 | 0.80 | npe | counts | leak | — |
| quantum clustering ⚠ counts said npe | 0 | 55 | 19 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Brown clustering ⚠ counts said npe | 0 | 9 | 10 | 0.63 | heisenbug | judge (override) | heisenbug | — |
| Cluster-weighted modeling ⚠ counts said leak | 0 | 23 | 2 | 0.54 | heisenbug | judge (override) | heisenbug | — |
| Neighbor joining | 0 | 4 | 3 | 0.40 | race | judge | race | — |
| Farthest-first traversal | 0 | 1 | 5 | 0.35 | heisenbug | judge | heisenbug | — |
| WACA | 0 | 1 | 1 | 0.19 | heisenbug | judge | heisenbug | — |
| Linde-Buzo-Gray | 0 | 0 | 2 | 0.17 | heisenbug | judge | heisenbug | — |
| Jenks natural breaks | 0 | 0 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| WPGMA | 0 | 0 | 1 | 0.11 | race | judge | race | — |
| BFR | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| K q-flats ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): FLAME (counts said npe, now heisenbug), Brown clustering (counts said npe, now heisenbug), Cluster-weighted modeling (counts said leak, now heisenbug), quantum clustering (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: affinity propagation, agglomerative clustering, biclustering, birch, bisecting k-means, canopy clustering, chameleon, chinese whispering, clara, clarans, clink, clique, cobweb, complete-linkage clustering, cure, dbscan, denclue, density peaks clustering, diana, elkan's k-means, feature agglomeration, fuzzy c-means, g-means, gaussian mixture model, growing neural gas, hdbscan, hierarchical clustering, jarvis-patrick clustering, k-means, k-means++, k-medoids, k-modes, k-prototypes, kernel k-means, leader algorithm, markov clustering, mean shift, mini-batch k-means, neural gas, optics, proclus, rock, self-organizing map, single-linkage clustering, slink, spectral clustering, spherical k-means, sting, subclu, upgma, ward's method, x-means

## Re-source report

2026-11-30 06:21 UTC, scripts/bank/resource.py (pipeline v1, 05bdfb8+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 52 -> 65 (13 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 59): 38 -> 40 playable. Still missed (no source names them; add by hand if they belong): Gustafson-Kessel, OPTICS-xi, DBSCAN++, GDBSCAN, Quick Shift, Medoid shift, latent class analysis, Dirichlet process mixture, AutoClass, WaveCluster, MAFIA, ENCLUS, DOC, normalized cut, spectral co-clustering, power iteration clustering, spectral biclustering, adaptive resonance theory, Fuzzy ART.
- Precision on added answers: 10/10 members; tier questionable: Brown clustering.
- Sources added to the plan: Category:Cluster analysis. Note: kept plan source scikit-learn/scikit-learn/sklearn/cluster lists 2 entries now (below the floor of 8 for a new source).
- Cost: 7 calls, 29,963 tokens in, 32,908 out; 138 s wall (scope 18s, memory 41s, sources 5s, pipeline 44s, names 14s, precision 16s).

### Added, by tier

- **Null pointer exception** (1): k-medians
- **Race condition** (2): Neighbor joining, WPGMA
- **Heisenbug** (10): BFR, Linde-Buzo-Gray, FLAME, Farthest-first traversal, Brown clustering, Cluster-weighted modeling, K q-flats, Jenks natural breaks, WACA, quantum clustering

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (2): HCS clustering, Latent class analysis.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/clustering-algorithm.md: 1.
- Left for you in the Inbox: 3.

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/clustering-algorithm.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 04:41 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Possibilistic c-means.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/clustering-algorithm.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:21 UTC (Sonnet; precision check 6/7; flagged (stayed in the Inbox): Web-scale k-means clustering (Sculley's paper describes mini-batch k-means, a variant of k-means. The name is a paper-title fragment rather than a canonical name, and no source evidence was recorded.))

- Accepted into their suggested tiers as (auto), no source names them (6): Consensus clustering, LEACH, Nearest-neighbor chain algorithm, Normalized cut, HCS clustering algorithm, Correlation clustering.
- Folded into an existing answer as an alias (2): Multiclass spectral clustering -> spectral clustering, Ward hierarchical clustering -> Ward's method.
- Rejected to design/inbox-rejected/clustering-algorithm.md: 0.
- Left for you in the Inbox: 9 (9 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:47 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Web-scale k-means clustering, Genie.
- Folded into an existing answer as an alias (1): Forgy's algorithm -> k-means.
- Rejected to design/inbox-rejected/clustering-algorithm.md: 4.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:31 UTC (Sonnet; precision check 4/5; flagged (stayed in the Inbox): Expectation–maximization algorithm (EM is a general parameter-estimation method, not itself a clustering algorithm; the scope names Gaussian mixture models fit by EM as the clustering entry. Listing in the Cluster analysis category does not make it a clustering algorithm by name.))

- Accepted into their suggested tiers as (auto), no source names them (4): Hybrid Kohonen self-organizing map, KHOPCA, Suffix tree clustering, UCLUST.
- Folded into an existing answer as an alias (1): Normalized cuts -> spectral clustering.
- Rejected to design/inbox-rejected/clustering-algorithm.md: 0.
- Left for you in the Inbox: 7 (7 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:23 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 2/3; flagged (stayed in the Inbox): Dendrite method (No source line and no article; I can't confirm it exists as a named clustering algorithm, so it is rejected as unverified.))

- Accepted into their suggested tiers as (auto), no source names them (2): Expectation–maximization algorithm, Information bottleneck method.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/clustering-algorithm.md: 4.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:13 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): AutoClass, Bayesian Hierarchical Clustering, DBCLASD, DBSCAN++, GDBSCAN, OPTICS-Xi, ORCLUS, Quick Shift, WaveCluster, Adaptive Resonance Theory, Spectral Co-clustering.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/clustering-algorithm.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 22:56 UTC (Sonnet; its 18 unsure to Opus, which answered 18; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (111): 4C, BICO, BLASTClust, BiMax, Buckshot, CACTUS, CD-HIT, CLICK, CLOPE, COOLCAT, COPAC, Cheng and Church, CluStream, ClusTree, ClusterGAN, Contrastive Clustering, D-Stream, DBSTREAM, DNACLUST, DOC, Deep Clustering Network, Deep Embedded Clustering, DeepCluster, DenStream, DiSH, ENCLUS, ERiC, Evidential c-means, FABIA, FANNY, FlowSOM, Fractionation, Gath–Geva, Gustafson–Kessel, HPStream, Hartigan-Wong, HiSC, ISA, ISODATA, Improved Deep Embedded Clustering, Invariant Information Clustering, Iterative Signature Algorithm, JULE, Kernel fuzzy c-means, LIMBO, Linclust, Lingo, MAFIA, MCODE, OPSM, P3C, PhenoGraph, Plaid model, Possibilistic fuzzy c-means, PreDeCon, QUBIC, Rough k-means, SAMBA, SC3, SCAN, SPADE, SPICi, STIRR, STREAM, Scatter/Gather, SpectralNet, Squeezer, StreamKM++, Swarm, TextClust, TwoStep cluster, Variational Deep Embedding, X-shift, Yinyang k-means, evoStream, K-harmonic means, Trimmed k-means, xMOTIFs, Alternating k-medoids, Anderberg, BETULA k-Means, CASH, Ckmeans, DeLiClu, EagerPAM, Exponion, FDBSCAN, FastCLARA, FastCLARANS, FastDOC, FastMSC, FastOPTICS, FastPAM, FasterCLARA, FasterMSC, FasterPAM, GriDBSCAN, HACAM, Hamerly's k-means, HiCO, LMCLUS, LSDBC, Medoid Linkage Clustering, Minimax clustering, PAMMEDSIL, PAMSIL, RepresentativeUncertainClustering, SNN clustering, Shallot, Support Vector Clustering, UK-means.
- Folded into an existing answer as an alias (22): Hamerly's algorithm -> k-means, TribeMCL -> Markov clustering, HDBSCAN* -> HDBSCAN, Linear Memory NN-Chain -> hierarchical clustering, Lloyd's k-means -> k-means, Lloyd's k-medians -> k-medians, MacQueen's k-means -> k-means, OPTICS with Heap -> OPTICS, OPTICS with List -> OPTICS, ParalleGeneralizedDBSCAN -> DBSCAN, Parallel Lloyd's Algorithm -> k-means, Reynolds’ PAM -> k-medoids, SLINK-based HDBSCAN* -> HDBSCAN, Simplified Elkan -> k-means, Spherical Elkan k-means -> k-means, Spherical Hamerly k-means -> k-means, Spherical Lloyd k-means -> k-means, Spherical simplified Elkan k-means -> k-means, Spherical simplified Hamerly k-means -> k-means, Spherical single-assignment k-means -> k-means, k-d-tree filtering -> k-means, k-d-tree Pruning -> k-means.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (2): BIRCH Leaf Clustering -> BIRCH, BIRCH k-Means -> BIRCH.
- Rejected to design/inbox-rejected/clustering-algorithm.md: 17.
- Left for you in the Inbox: 9 (6 unsure, 2 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:08 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Dirichlet Process Mixture Model.
- Folded into an existing answer as an alias (4): CFSFDP (Density Peak Clustering) -> density peaks clustering, FastPAM1 -> FastPAM, MiniMax with Anderberg acceleration -> Minimax clustering, MiniMax with NN-Chain -> Minimax clustering.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/clustering-algorithm.md: 1.
- Left for you in the Inbox: 3 (1 unsure, 2 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
