# Scoring: approximate-nearest-neighbor-index (Name an approximate nearest neighbor index)

60 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 8 (13%) | 8 | 0 |
| leak | 1 (2%) | 1 | 0 |
| race | 3 (5%) | 3 | 0 |
| heisenbug | 46 (77%) | 46 | 0 |

Same tier as today: 60/60 (100%).

## Off-by-one (2)

KD-tree 3.5 [4989c 461q 0f 0s], FAISS 2.9 [0c 122q 12f 0s]

## Null pointer exception (8)

HNSW 2.8 [0c 0q 0f 0s], LSH 2.7 [2042c 0q 0f 0s], hnswlib 2.5 [0c 3q 5f 5372s], NSW 2.4 [0c 0q 0f 0s], Annoy 2.3 [0c 0q 4f 14342s], NGT 2.3 [0c 0q 0f 1376s], FLANN 2.2 [0c 162q 27f 2382s], ball tree 2.2 [362c 0q 0f 0s]

## Memory leak (1)

SPTAG 1.0 [0c 0q 1f 5025s]

## Race condition (3)

NMSLIB 1.7 [0c 4q 2f 3590s], SimHash 1.7 [538c 22q 1f 0s], USearch 1.2 [0c 0q 6f 4394s]

## Heisenbug (46)

KD-tree forest 2.0 [0c 0q 0f 0s], ScaNN 2.0 [0c 4q 0f 0s], Bolt 1.9 [0c 0q 0f 0s], IVF 1.9 [0c 0q 0f 0s], SONG 1.8 [0c 0q 0f 0s], HNSW+PQ 1.7 [0c 0q 0f 0s], SPANN 1.7 [0c 0q 0f 0s], vp-tree 1.7 [186c 0q 0f 0s], NSG 1.6 [0c 0q 0f 0s], product quantization 1.6 [0c 0q 0f 0s], DiskANN 1.6 [0c 0q 0f 0s], IVF-PQ 1.5 [0c 0q 0f 0s], LSH Forest 1.5 [0c 0q 0f 0s], FANNG 1.5 [0c 0q 0f 0s], Hierarchical k-means tree 1.5 [0c 0q 0f 0s], NSSG 1.4 [0c 0q 0f 0s], NN-Descent 1.3 [0c 0q 0f 0s], spectral hashing 1.3 [0c 0q 0f 0s], Random projection trees 1.3 [0c 0q 0f 0s], EFANNA 1.2 [0c 0q 0f 0s], Vamana 1.2 [0c 0q 0f 0s], Inverted multi-index 1.2 [0c 0q 0f 0s], Multi-probe LSH 1.2 [0c 0q 0f 0s], Puffinn 1.1 [0c 0q 0f 0s], OPQ 1.1 [0c 0q 0f 0s], GGNN 1.0 [0c 0q 0f 0s], Spill tree 1.0 [0c 0q 0f 0s], CAGRA 1.0 [0c 0q 0f 0s], Iterative quantization 1.0 [0c 0q 0f 0s], Composite quantization 1.0 [0c 0q 0f 0s], FALCONN 0.9 [0c 0q 0f 0s], KGraph 0.9 [0c 0q 0f 0s], IVF-Flat 0.9 [0c 0q 0f 0s], Starling 0.8 [0c 0q 0f 0s], E2LSH 0.8 [0c 0q 0f 0s], Quick ADC 0.8 [0c 0q 0f 0s], BLISS 0.8 [0c 0q 0f 0s], Kernelized LSH 0.7 [0c 0q 0f 0s], NeuralLSH 0.7 [0c 0q 0f 0s], RaBitQ 0.7 [0c 0q 0f 0s], Balanced box-decomposition tree 0.6 [0c 0q 0f 0s], Locally-adaptive vector quantization 0.6 [0c 0q 0f 0s], FreshDiskANN 0.6 [0c 0q 0f 0s], Priority search k-means tree 0.5 [0c 0q 0f 0s], Anisotropic quantization 0.4 [0c 0q 0f 0s], Cross-polytope LSH 0.3 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
