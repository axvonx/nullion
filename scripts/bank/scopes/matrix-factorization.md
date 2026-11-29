# Scope: Name a matrix factorization
id: matrix-factorization · by: claude (draft: the owner may veto any line)

A named way of writing a matrix as a product of simpler matrices, as used in linear algebra, numerical computing, signal processing and recommender systems. This covers the classical decompositions (triangular, orthogonal, spectral, singular value), the reduction forms experts name as decompositions in their own right, and the learned low-rank factorizations of machine learning. Only the kind counts: the name of a method or a form, not a routine, a library, or a particular matrix.

## Sub-kinds
- Triangular: LU (with partial or full pivoting), LDLᵀ, Cholesky for positive-definite matrices, and the named variants Crout and Doolittle.
- Orthogonal: QR (Householder and Givens), rank-revealing QR, RQ, QL.
- Spectral: eigendecomposition (diagonalization), Jordan normal form, Schur decomposition, Takagi factorization for complex symmetric matrices.
- Singular value family: singular value decomposition, truncated SVD, generalized singular value decomposition, CS decomposition.
- Polar and reduction forms: polar decomposition, Hessenberg reduction, bidiagonal reduction.
- Pivoted symmetric forms: Bunch–Kaufman factorization.
- Learned low-rank factorizations: non-negative matrix factorization (NMF), probabilistic matrix factorization, SVD++, Funk SVD, alternating least squares (ALS).

## In
- Any named factorization of a dense or sparse matrix, real or complex, that a textbook, library documentation or paper names as a kind of decomposition, including its common variants and abbreviations ("LU", "QR", "SVD", "eigen decomposition" with or without the hyphen).
- Learned factorizations used in recommender systems and topic models when the method has its own name (ALS, PMF, SVD++, Funk SVD, NMF).

## Out
- Library routines and software: numpy.linalg.svd, LAPACK's dgetrf, scipy.linalg.lu, Eigen, MKL, cuSOLVER, and the packages themselves.
- Methods that use a factorization but are not one: Gaussian elimination, back-substitution, Gram–Schmidt (a process that yields QR), least squares, principal component analysis (PCA), latent semantic indexing.
- Tensor decompositions: CP/PARAFAC, Tucker, tensor train. These factor tensors, not matrices.
- Per-instance results and named matrices: "the LU of our Jacobian", the Hilbert matrix, sparse matrix, orthogonal matrix.
- Factorizations of integers and polynomials: prime factorization, polynomial factorization.

## Examples
- off-by-one: LU decomposition, Cholesky decomposition, QR decomposition, singular value decomposition, eigendecomposition
- npe: non-negative matrix factorization, polar decomposition, Schur decomposition, Hessenberg decomposition, LDL decomposition
- leak: truncated SVD, rank-revealing QR, Bunch–Kaufman factorization, probabilistic matrix factorization, SVD++
- race: alternating least squares, generalized singular value decomposition, Crout decomposition, Jordan normal form, Doolittle decomposition
- heisenbug: CS decomposition, Takagi factorization, Funk SVD, RQ decomposition, QL decomposition
