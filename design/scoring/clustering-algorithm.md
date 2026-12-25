# Scoring: clustering-algorithm (Name a clustering algorithm)

205 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (0%) | 1 | 0 |
| npe | 11 (5%) | 11 | 0 |
| leak | 4 (2%) | 4 | 0 |
| race | 5 (2%) | 6 | 0 |
| heisenbug | 184 (90%) | 183 | 0 |

Same tier as today: 204/205 (100%).

## Off-by-one (1)

k-means 5.2 [12048c 3492q 0f 0s 124p]

## Null pointer exception (11)

DBSCAN 3.4 [3396c 550q 0f 0s 21p], k-means++ 3.3 [1054c 0q 0f 0s 3p], DBCLASD 3.2 [0c 0q 0f 0s 0p], hierarchical clustering 3.1 [0c 1199q 0f 0s 0p], GriDBSCAN 3.1 [0c 0q 0f 0s 0p], Gaussian mixture model 2.8 [0c 125q 0f 0s 4p], FDBSCAN 2.7 [0c 0q 0f 0s 0p], Expectation–maximization algorithm 2.5 [5690c 0q 0f 0s 0p], spectral clustering 2.2 [1222c 15q 0f 0s 0p], agglomerative clustering 2.2 [0c 0q 0f 0s 0p], HDBSCAN 2.2 [0c 82q 0f 0s 23p]

## Memory leak (4)

fuzzy c-means 1.9 [584c 41q 0f 0s 1p], mean shift 1.7 [415c 54q 0f 0s 0p], OPTICS 1.4 [270c 52q 0f 0s 0p], D-Stream 0.6 [0c 108q 0f 0s 0p]

## Race condition (5)

self-organizing map 1.8 [2224c 0q 0f 0s 3p], Leiden algorithm 1.4 [1991c 6q 0f 0s 2p], CACTUS 0.8 [0c 24q 0f 0s 0p], Information bottleneck method 0.6 [645c 0q 0f 0s 18p], SAMBA 0.4 [0c 0q 43f 0s 0p]

## Heisenbug (184)

k-medians 2.0 [469c 0q 0f 0s 0p], mini-batch k-means 2.0 [0c 0q 0f 0s 2p], single-linkage clustering 1.8 [451c 0q 0f 0s 0p], k-medoids 1.8 [970c 0q 0f 0s 1p], Louvain method 1.8 [0c 0q 1f 0s 0p], complete-linkage clustering 1.8 [431c 0q 0f 0s 0p], kernel k-means 1.7 [0c 0q 0f 0s 0p], PAMSIL 1.7 [0c 0q 0f 0s 0p], Ward's method 1.6 [1188c 0q 0f 0s 0p], X-means 1.6 [0c 7q 0f 0s 0p], affinity propagation 1.5 [184c 0q 0f 0s 0p], CLICK 1.5 [0c 0q 0f 0s 0p], Swarm 1.5 [0c 0q 0f 0s 0p], HACAM 1.5 [0c 0q 0f 0s 0p], Quick Shift 1.5 [0c 0q 0f 0s 0p], SpectralNet 1.4 [0c 0q 0f 0s 0p], Web-scale k-means clustering 1.4 [0c 0q 0f 0s 0p], LSDBC 1.4 [0c 0q 0f 0s 0p], spherical k-means 1.4 [0c 9q 0f 0s 0p], G-means 1.4 [0c 0q 0f 0s 0p], HCS clustering 1.4 [0c 0q 0f 0s 0p], Normalized cut 1.3 [0c 0q 0f 0s 0p], SCAN 1.3 [0c 0q 0f 0s 0p], STREAM 1.3 [0c 0q 5f 0s 0p], bisecting k-means 1.2 [0c 0q 0f 0s 0p], COOLCAT 1.2 [0c 0q 0f 0s 0p], Bayesian Hierarchical Clustering 1.2 [0c 0q 0f 0s 0p], latent class analysis 1.2 [832c 0q 0f 0s 0p], density peaks clustering 1.2 [0c 0q 0f 0s 0p], ROCK 1.2 [0c 0q 1f 0s 0p], Ckmeans 1.2 [0c 0q 0f 0s 0p], k-modes 1.2 [0c 5q 0f 0s 1p], STIRR 1.1 [0c 0q 0f 0s 0p], SNN clustering 1.1 [0c 0q 0f 0s 0p], UPGMA 1.1 [842c 0q 0f 0s 0p], X-shift 1.1 [0c 0q 0f 0s 0p], farthest-first traversal 1.1 [143c 0q 0f 0s 0p], Markov clustering 1.1 [0c 0q 0f 0s 1p], canopy clustering 1.1 [34c 0q 2f 0s 0p], DeepCluster 1.1 [0c 0q 0f 0s 0p], DIANA 1.1 [0c 0q 1f 0s 0p], Support Vector Clustering 1.1 [0c 0q 0f 0s 0p], Dirichlet Process Mixture Model 1.1 [0c 0q 0f 0s 0p], CLARA 1.1 [0c 0q 6f 0s 0p], biclustering 1.1 [112c 0q 0f 0s 0p], Rough k-means 1.1 [0c 0q 0f 0s 0p], FANNY 1.0 [0c 0q 1f 0s 0p], TwoStep cluster 1.0 [0c 0q 0f 0s 0p], CLIQUE 1.0 [0c 0q 0f 0s 0p], Consensus clustering 1.0 [140c 0q 0f 0s 0p], BICO 1.0 [0c 0q 0f 0s 0p], PAMMEDSIL 1.0 [0c 0q 0f 0s 0p], HCS clustering algorithm 1.0 [83c 0q 0f 0s 0p], Hartigan-Wong 1.0 [0c 0q 0f 0s 0p], ISODATA 1.0 [28c 0q 0f 0s 0p], PreDeCon 0.9 [0c 0q 0f 0s 0p], KHOPCA 0.9 [16c 0q 0f 0s 0p], FastOPTICS 0.9 [0c 0q 0f 0s 0p], COBWEB 0.9 [85c 0q 0f 0s 0p], Jenks natural breaks 0.9 [1129c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
