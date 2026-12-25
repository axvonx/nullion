# Scoring: approximate-nearest-neighbor-index (Name an approximate nearest neighbor index)

148 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 8 (5%) | 8 | 0 |
| leak | 2 (1%) | 2 | 0 |
| race | 8 (5%) | 8 | 0 |
| heisenbug | 128 (86%) | 128 | 0 |

Same tier as today: 148/148 (100%).

## Off-by-one (2)

KD-tree 3.5 [4989c 461q 0f 0s 10p], FAISS 2.9 [0c 122q 12f 0s 157p]

## Null pointer exception (8)

HNSW 2.8 [3587c 0q 0f 0s 195p], LSH 2.7 [2042c 97q 0f 0s 15p], hnswlib 2.5 [0c 3q 5f 5372s 12p], NSW 2.4 [0c 0q 0f 0s 0p], Annoy 2.3 [0c 0q 4f 14342s 0p], NGT 2.3 [0c 0q 0f 1376s 0p], FLANN 2.2 [0c 162q 27f 2382s 9p], ball tree 2.2 [362c 0q 0f 0s 0p]

## Memory leak (2)

MinHash 1.9 [0c 81q 0f 0s 11p], SPTAG 1.0 [0c 0q 1f 5025s 0p]

## Race condition (8)

NMSLIB 1.7 [0c 4q 2f 3590s 1p], SimHash 1.7 [538c 22q 1f 0s 11p], DiskANN 1.6 [0c 0q 0f 0s 23p], USearch 1.2 [0c 0q 6f 4394s 31p], pgvectorscale 1.2 [0c 0q 0f 0s 25p], cuVS 1.0 [0c 0q 1f 923s 18p], RaBitQ 0.7 [0c 0q 0f 0s 18p], MRPT 0.6 [0c 27q 3f 0s 1p]

## Heisenbug (128)

FAISS IVF 2.0 [0c 0q 0f 0s 3p], KD-tree forest 2.0 [0c 0q 0f 0s 0p], ScaNN 2.0 [0c 4q 0f 0s 15p], Bolt 1.9 [0c 0q 0f 0s 0p], IVF 1.9 [0c 0q 0f 0s 0p], SONG 1.8 [0c 0q 0f 0s 0p], HNSW+PQ 1.7 [0c 0q 0f 0s 0p], SPANN 1.7 [0c 0q 0f 0s 0p], vp-tree 1.7 [186c 0q 0f 0s 0p], VQLite 1.7 [0c 0q 0f 0s 0p], NSG 1.6 [0c 0q 0f 0s 0p], product quantization 1.6 [0c 0q 0f 0s 0p], Semantic Hashing 1.6 [0c 0q 0f 0s 4p], Vald 1.6 [0c 0q 0f 0s 0p], IVF-PQ 1.5 [0c 0q 0f 0s 9p], LSH Forest 1.5 [0c 0q 0f 0s 0p], FANNG 1.5 [0c 0q 0f 0s 0p], GANNS 1.5 [0c 0q 0f 0s 5p], LEANN 1.5 [0c 0q 0f 0s 11p], hierarchical k-means tree 1.5 [0c 0q 0f 0s 2p], SeRF 1.4 [0c 0q 0f 0s 0p], Best-Bin-First 1.4 [0c 0q 0f 0s 0p], Glass 1.4 [0c 0q 2f 0s 0p], JVector 1.4 [0c 0q 0f 0s 4p], BANG 1.4 [0c 0q 0f 0s 0p], NSSG 1.4 [0c 0q 0f 0s 0p], SRS 1.3 [0c 0q 0f 0s 0p], NN-Descent 1.3 [0c 0q 0f 0s 0p], spectral hashing 1.3 [0c 0q 0f 0s 0p], random projection trees 1.3 [0c 0q 0f 0s 0p], DB-LSH 1.3 [0c 0q 0f 0s 0p], datasketch 1.3 [0c 0q 0f 0s 2p], EFANNA 1.2 [0c 0q 0f 0s 0p], Vamana 1.2 [0c 0q 0f 0s 4p], inverted multi-index 1.2 [0c 0q 0f 0s 0p], R2LSH 1.2 [0c 0q 0f 0s 0p], Hora 1.2 [0c 0q 0f 0s 0p], multi-probe LSH 1.2 [0c 0q 0f 0s 0p], GNAT 1.2 [0c 0q 0f 0s 0p], Voyager 1.2 [0c 0q 0f 0s 0p], LM-DiskANN 1.1 [0c 0q 0f 0s 0p], PM-LSH 1.1 [0c 0q 0f 0s 0p], IVF-SQ 1.1 [0c 0q 0f 0s 0p], Puffinn 1.1 [0c 0q 0f 0s 0p], SK-LSH 1.1 [0c 0q 0f 0s 0p], OPQ 1.1 [0c 0q 0f 0s 0p], PANNS 1.1 [0c 0q 0f 0s 0p], C2LSH 1.0 [0c 0q 0f 0s 0p], PyNNDescent 1.0 [0c 0q 0f 0s 3p], GGNN 1.0 [0c 0q 0f 0s 0p], spill tree 1.0 [0c 0q 0f 0s 0p], Dolphinn 1.0 [0c 0q 0f 0s 0p], Cartesian k-means 1.0 [0c 0q 0f 0s 0p], K-means Hashing 1.0 [0c 0q 0f 0s 0p], CAGRA 1.0 [0c 0q 0f 0s 3p], NGT-qg 1.0 [0c 0q 0f 0s 0p], PANNG 1.0 [0c 0q 0f 0s 1p], HM-ANN 1.0 [0c 0q 0f 0s 0p], iterative quantization 1.0 [0c 0q 0f 0s 0p], arroy 1.0* [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
