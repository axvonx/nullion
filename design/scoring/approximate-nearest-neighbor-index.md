# Scoring: approximate-nearest-neighbor-index (Name an approximate nearest neighbor index)

59 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 7 (12%) | 7 | 0 |
| leak | 1 (2%) | 1 | 0 |
| race | 5 (8%) | 3 | 0 |
| heisenbug | 44 (75%) | 46 | 0 |

Same tier as today: 57/59 (97%).

## Off-by-one (2)

KD-tree 3.5 [4989c 461q 0f 0s 10p], FAISS 2.9 [0c 122q 12f 0s 157p]

## Null pointer exception (7)

HNSW 2.8 [0c 0q 0f 0s 195p], LSH 2.7 [2042c 0q 0f 0s 15p], hnswlib 2.5 [0c 3q 5f 5372s 12p], NSW 2.4 [0c 0q 0f 0s 0p], NGT 2.3 [0c 0q 0f 1376s 0p], FLANN 2.2 [0c 162q 27f 2382s 9p], ball tree 2.2 [362c 0q 0f 0s 0p]

## Memory leak (1)

SPTAG 1.0 [0c 0q 1f 5025s 0p]

## Race condition (5)

NMSLIB 1.7 [0c 4q 2f 3590s 1p], SimHash 1.7 [538c 22q 1f 0s 11p], DiskANN 1.6 [0c 0q 0f 0s 23p], USearch 1.2 [0c 0q 6f 4394s 31p], RaBitQ 0.7 [0c 0q 0f 0s 18p]

## Heisenbug (44)

KD-tree forest 2.0 [0c 0q 0f 0s 0p], ScaNN 2.0 [0c 4q 0f 0s 15p], Bolt 1.9 [0c 0q 0f 0s 0p], IVF 1.9 [0c 0q 0f 0s 0p], SONG 1.8 [0c 0q 0f 0s 0p], HNSW+PQ 1.7 [0c 0q 0f 0s 0p], SPANN 1.7 [0c 0q 0f 0s 0p], vp-tree 1.7 [186c 0q 0f 0s 0p], NSG 1.6 [0c 0q 0f 0s 0p], product quantization 1.6 [0c 0q 0f 0s 0p], IVF-PQ 1.5 [0c 0q 0f 0s 9p], LSH Forest 1.5 [0c 0q 0f 0s 0p], FANNG 1.5 [0c 0q 0f 0s 0p], hierarchical k-means tree 1.5 [0c 0q 0f 0s 2p], NSSG 1.4 [0c 0q 0f 0s 0p], NN-Descent 1.3 [0c 0q 0f 0s 0p], spectral hashing 1.3 [0c 0q 0f 0s 0p], random projection trees 1.3 [0c 0q 0f 0s 0p], EFANNA 1.2 [0c 0q 0f 0s 0p], Vamana 1.2 [0c 0q 0f 0s 4p], inverted multi-index 1.2 [0c 0q 0f 0s 0p], multi-probe LSH 1.2 [0c 0q 0f 0s 0p], Puffinn 1.1 [0c 0q 0f 0s 0p], OPQ 1.1 [0c 0q 0f 0s 0p], GGNN 1.0 [0c 0q 0f 0s 0p], spill tree 1.0 [0c 0q 0f 0s 0p], CAGRA 1.0 [0c 0q 0f 0s 3p], iterative quantization 1.0 [0c 0q 0f 0s 0p], composite quantization 1.0 [0c 0q 0f 0s 0p], additive quantization 1.0 [0c 0q 0f 0s 0p], FALCONN 0.9 [0c 0q 0f 0s 0p], KGraph 0.9 [0c 0q 0f 0s 0p], IVF-Flat 0.9 [0c 0q 0f 0s 8p], Starling 0.8 [0c 0q 0f 0s 0p], E2LSH 0.8 [0c 0q 0f 0s 0p], Quick ADC 0.8 [0c 0q 0f 0s 0p], BLISS 0.8 [0c 0q 0f 0s 0p], kernelized LSH 0.7 [0c 0q 0f 0s 0p], NeuralLSH 0.7 [0c 0q 0f 0s 0p], locally-adaptive vector quantization 0.6 [0c 0q 0f 0s 0p], FreshDiskANN 0.6 [0c 0q 0f 0s 0p], priority search k-means tree 0.5 [0c 0q 0f 0s 0p], anisotropic quantization 0.4 [0c 0q 0f 0s 0p], cross-polytope LSH 0.3 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
