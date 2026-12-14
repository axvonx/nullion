# Scope: Name a clustering algorithm
id: clustering-algorithm · by: claude (draft: the owner may veto any line)

A named algorithm that partitions or groups unlabeled data points by similarity, from statistics, machine learning, data mining, bioinformatics or information retrieval, whether classical or recent. Each algorithm counts by its published or canonical name (the algorithm, not a specific trained model or run), including named variants and extensions.

## Sub-kinds
- Partitioning: k-means, k-medoids (PAM, CLARANS), k-modes, fuzzy c-means, bisecting k-means; split the data into a fixed number of groups.
- Hierarchical: single-linkage, complete-linkage, UPGMA, Ward's method, BIRCH's CF-tree, CURE, Chameleon; build a tree of nested groups.
- Density-based: DBSCAN, OPTICS, HDBSCAN, DENCLUE; grow groups from dense regions and leave sparse points as noise.
- Mode-seeking and exemplar-based: Mean Shift, Affinity Propagation, Quick Shift; find density peaks or representative exemplars.
- Model-based: Gaussian mixture models fit by EM, latent class analysis, COBWEB, Dirichlet process mixtures; assign points to probabilistic components.
- Grid and subspace: STING, WaveCluster, CLIQUE, PROCLUS; cluster over grid cells or in selected feature subspaces.
- Spectral and graph-similarity: spectral clustering, normalized cut (Shi–Malik), Markov clustering (MCL), ROCK; cluster using a similarity matrix or its eigenvectors.
- Competitive and neural: self-organising maps, adaptive resonance theory (ART), growing neural gas; learn prototype groupings by competitive updates.

## In
- Any named algorithm, from papers, textbooks or libraries, that groups unlabeled points by similarity.
- Named variants and extensions of the above (bisecting k-means, OPTICS-xi, DBSCAN++).
- Algorithms named by their authors or by a short project name (Ward, Shi–Malik, Chameleon).
- Co-clustering algorithms that group rows and columns together (spectral co-clustering).
- Leiden algorithm (align 2026-12-14: Players call it graph clustering; Chinese whispering and MCL already count.)
- Louvain method (align 2026-12-14: Players call it graph clustering; Chinese whispering and MCL already count.)

## Out
- Supervised classifiers and nearest-neighbour methods (k-NN, SVM, decision trees).
- Dimensionality reduction and embedding methods (PCA, t-SNE, UMAP), even when plotted as clusters.
- Cluster validity measures and indices (silhouette score, Davies–Bouldin, Dunn index, adjusted Rand).
- Anomaly and outlier detectors (Isolation Forest, Local Outlier Factor).
- Graph community detection (Louvain, Leiden, Infomap), unless the owner rules it in.
- Library classes and functions (scikit-learn's KMeans, sklearn.cluster.DBSCAN) and their parameters.
- Individual models, runs or results (a particular k-means fit, a named cluster).

## Examples
- off-by-one: k-means, DBSCAN, agglomerative clustering, Gaussian mixture models, spectral clustering
- npe: OPTICS, Ward's method, Affinity Propagation, CLARANS, Markov clustering
- leak: HDBSCAN, k-medoids, CLIQUE, STING, Chameleon
- race: BIRCH, Mean Shift, CURE, DENCLUE, self-organising maps
- heisenbug: WaveCluster, COBWEB, ROCK, adaptive resonance theory, PROCLUS

## Rulings
- 2026-12-14 · Leiden algorithm is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Louvain method is in · by: align (two Sonnet calls agreed) · owner may veto
