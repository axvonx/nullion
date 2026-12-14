# Scope: Name an approximate nearest neighbor index
id: approximate-nearest-neighbor-index · by: claude (draft: the owner may veto any line)
source kinds: papers

An index structure or named search method that answers nearest-neighbour queries approximately, trading a small recall loss for much faster search over high-dimensional vectors or metric spaces, on any scale from in-memory to disk-resident. Accepted answers are the published designs, the named algorithms behind them, and the libraries or systems people call by name when they discuss those designs. Players are judged on the index or method, not on a particular parameter, class or call.

## Sub-kinds
- graph-based: HNSW, NSW, NSG, Vamana, FANNG, SPTAG
- tree-based: Annoy, KD-tree forests, FLANN randomized KD-trees, ball tree, vp-tree
- hashing: LSH, E2LSH, SimHash, multi-probe LSH, FALCONN
- inverted file and partitioning: IVF, IVF-Flat, SPANN, cell-probe partitioning
- quantization: product quantization (PQ), OPQ, IVF-PQ, ScaNN's anisotropic quantization
- disk-resident: DiskANN, FreshDiskANN, SPANN
- named libraries: FAISS, hnswlib, ScaNN, NMSLIB, USearch
- research methods: LSH-based sketches and learned indexes for ANN, such as learned hashing (e.g. NeuralLSH)

## In
- Published index designs and their named algorithms, from the original papers and from surveys such as ann-benchmarks.
- Libraries or systems known by project name when that is how people refer to them (FAISS, hnswlib, Annoy).
- Named composite designs (IVF-PQ, HNSW+PQ, DiskANN).

## Out
- Exact search: brute-force flat scan, exact k-NN, linear scan.
- Clustering algorithms used on their own, such as k-means or DBSCAN.
- Exact spatial indexes used exactly, such as B-trees, R-trees or plain KD-tree queries.
- Distance metrics and similarity functions: cosine, L2, dot product, Hamming.
- Embedding models and vectorisers: word2vec, CLIP, sentence transformers.
- Vector database products as products: Milvus, Pinecone, Weaviate, Qdrant.
- Parameter and config names: M, efConstruction, efSearch, nprobe, nlist.
- API classes and function names, such as FAISS's IndexHNSWFlat or IndexIVFPQ.

## Examples
- off-by-one: KD-tree
- npe: HNSW
- leak: LSH
- race: Annoy
- heisenbug: DiskANN
