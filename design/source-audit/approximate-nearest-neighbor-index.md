# Source audit: approximate-nearest-neighbor-index (Name an approximate nearest neighbor index)

Status draft, 61 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## named libraries · ~12 in bank · 8 verified missing

Missing: Milvus, pgvector, Qdrant, Weaviate, Vespa, Chroma, LanceDB, Vald

- ✓ github `erikbern/ann-benchmarks ann_benchmarks/algorithms`: 55 entries, 13 already in the bank, 42 new; lists 6 of the missing (Milvus, pgvector, Qdrant, Weaviate, Vespa, Vald). New: init, base, bruteforce, ckdtree, datasketch, descartes, dolphinnpy, dummy algo, elasticsearch, elastiknn
- ✓ url `https://ann-benchmarks.com`: HTTP 200, 34443 bytes, naming 6 of the missing (Milvus, pgvector, Qdrant, Weaviate, Vespa, Vald): needs fetching (fetch-references.py) and an extract

## graph-based · ~19 in bank · 6 verified missing

Missing: SSG, DPG, DEG, ONNG, PANNG, ELPIS

- ✗ wiki `Category:Nearest neighbor search`: no such category in the local index
- ~ github `facebookresearch/faiss faiss`: 135 entries, 0 already in the bank, 135 new (shares almost nothing with the bank: probably not a list of this category). New: .flake8, AutoTune, AutoTune, CMakeLists, Clustering, Clustering, IVFlib, IVFlib, Index, Index
- ✓ github `erikbern/ann-benchmarks ann_benchmarks/algorithms`: 55 entries, 13 already in the bank, 42 new. New: init, base, bruteforce, ckdtree, datasketch, descartes, dolphinnpy, dummy algo, elasticsearch, elastiknn

## tree-based · ~10 in bank · 6 verified missing

Missing: Cover tree, M-tree, R*-tree, mvp-tree, X-tree, PCA tree

- ✓ wiki `Category:Trees (data structures)`: 207 entries, 3 already in the bank, 204 new; lists 4 of the missing (Cover tree, M-tree, R*-tree, X-tree). New: 2–3 heap, AA tree, AF heap, AVL tree, Abstract syntax tree, Adaptive heap sort, Adaptive k d tree, Addressable heap, Alternating decision tree, Anatree
- ✓ local `refs/wikipedia-lists/List_of_data_structures.json`: a file (14257 bytes) naming 4 of the missing (Cover tree, M-tree, R*-tree, X-tree): needs an extract regex to harvest
- ~ github `microsoft/SPTAG AnnService`: 30 entries, 0 already in the bank, 30 new (shares almost nothing with the bank: probably not a list of this category). New: Aggregator.vcxproj, Aggregator.vcxproj.filters, BalancedDataPartition.vcxproj, BalancedDataPartition.vcxproj.filters, CMakeLists, Client.vcxproj, Client.vcxproj.filters, CoreLibrary.vcxproj, CoreLibrary.vcxproj.filters, GPUCoreLibrary.vcxproj

## hashing · ~10 in bank · 5 verified missing

Missing: MinHash, Semantic hashing, Anchor graph hashing, Spherical LSH, Bit-sampling LSH

- ~ wiki `Category:Hash-based data structures`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: Bloom filter, Concurrent hash table, Content addressable network, Count sketch, Counting Bloom filter, Count–min sketch, Cuckoo filter, Distributed hash table, Gnutella, Hash table
- ✓ url `https://en.wikipedia.org/wiki/Locality-sensitive_hashing`: HTTP 200, 333338 bytes, naming 3 of the missing (MinHash, Semantic hashing, Spherical LSH): needs fetching (fetch-references.py) and an extract

## inverted file and partitioning · ~8 in bank · 5 verified missing

Missing: Multi-index hashing, SOAR, Cluster pruning, IVFADC, IVF-HNSW

- ~ github `facebookresearch/faiss faiss/invlists`: 14 entries, 0 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: BlockInvertedLists, BlockInvertedLists, DirectMap, DirectMap, DiskIOBackend, DiskIOBackend, InvertedLists, InvertedLists, InvertedListsIOHook, InvertedListsIOHook
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest

## research methods · ~14 in bank · 5 verified missing

Missing: HM-ANN, MRPT, ELPIS, DEG, SSG

- ✗ wiki `Category:Nearest neighbor search`: no such category in the local index
- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest

## quantization · ~12 in bank · 4 verified missing

Missing: Scalar quantization, Residual quantization, Polysemous codes, Lattice vector quantization

- ~ wiki `Category:Mathematical quantization`: 55 entries, 0 already in the bank, 55 new (shares almost nothing with the bank: probably not a list of this category). New: Algebraic holography, Algebraic quantum field theory, Axiomatic quantum field theory, Bogoliubov causality condition, Borchers algebra, Braided vector space, CCR and CAR algebras, Canonical basis, Canonical quantization, Cluster decomposition
- ✓ github `facebookresearch/faiss faiss/impl`: 98 entries, 8 already in the bank, 90 new. New: AdSampling, AdSampling, AdditiveQuantizer, AdditiveQuantizer, AuxIndexStructures, AuxIndexStructures, ClusteringHelpers, ClusteringHelpers, ClusteringInitialization, ClusteringInitialization

## disk-resident · ~4 in bank · 2 verified missing

Missing: Filtered-DiskANN, PipeANN

- ✗ github `microsoft/DiskANN src`: gh api: gh: Not Found (HTTP 404)
- ✗ github `microsoft/DiskANN include`: gh api: gh: Not Found (HTTP 404)
