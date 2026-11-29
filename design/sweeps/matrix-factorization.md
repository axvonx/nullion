# Precision sweep: matrix-factorization

57 unconfirmed answers judged; 7 moved to the Inbox. Put one back by moving its line to its tier and dropping `(suggested: ...)` (or run promote-inbox.py --any-source).

## Moved to the Inbox

- LUP decomposition (Null pointer exception): LUP (PLU) is an abbreviated name for LU with partial pivoting, which the scope already covers under LU. It is a variant of the LU decomposition answer, so it is a duplicate, not a new entry.
- Householder QR decomposition (Memory leak): Householder is a method for computing QR, a variant of the QR decomposition answer. Evidence is memory only. Tier should be off-by-one, not leak.
- Complex Schur decomposition (Memory leak): A complex-valued form of the Schur decomposition, so a variant of that answer. Tier should be npe, not leak.
- Real Schur decomposition (Memory leak): A real-valued form of the Schur decomposition, so a variant of that answer. Tier should be npe, not leak.
- LDU decomposition (Race condition): An LU variant with a diagonal factor. Its only evidence redirects to LU decomposition. Tier should be off-by-one.
- Pivoted Cholesky decomposition (Race condition): A pivoted variant of Cholesky, so a variant of that answer. Tier should be off-by-one.
- Sparse NMF (Heisenbug): A descriptive phrase (NMF with a sparsity constraint), not a single named method. It is a generic description rather than a name.

## Kept

- LU decomposition (tier doubted: Triangular LU is a named kind in the Wikipedia decomposition category. Scope example places it off-by-one, not npe.)
- Cholesky decomposition (tier doubted: Cholesky is a named triangular factorization in the Wikipedia category. Scope example places it off-by-one, not npe.)
- QR decomposition (tier doubted: QR is a named orthogonal factorization in the Wikipedia category. Scope example places it off-by-one, not npe.)
- singular value decomposition (tier doubted: SVD is named in the scikit-learn and mlpack sources and has a Wikipedia article. Scope example places it off-by-one, not npe.)
- eigendecomposition (tier doubted: Named in the Wikipedia decomposition category as 'Eigendecomposition of a matrix'. Scope example places it off-by-one, not npe.)
- non-negative matrix factorization
- Hessenberg reduction
- LDL decomposition
- probabilistic matrix factorization (tier doubted: PMF is named in scope as a learned low-rank factorization. The disambiguation page supports the existence. Scope example places it leak, not npe.)
- SVD++ (tier doubted: Named in scope as a learned factorization. The mlpack bias_svd source is a weak line but scope names it directly. Scope example places it leak, not npe.)
- polar decomposition (tier doubted: Named in scope as a polar form and in the Wikipedia category. Scope example places it npe, not memory leak.)
- Schur decomposition (tier doubted: Named in scope as a spectral form and in the Wikipedia category. Scope example places it npe, not memory leak.)
- truncated SVD
- rank-revealing QR
- generalized singular value decomposition (tier doubted: Named in scope's singular-value family and in the Wikipedia category. Scope example places it race, not memory leak.)
- CUR decomposition
- interpolative decomposition
- rank factorization
- dynamic mode decomposition
- Tridiagonal reduction (tier doubted: Named symmetric reduction form, parallel to Hessenberg reduction. Evidence is memory only, and it exists. Tier is closer to npe or race than leak.)
- alternating least squares
- Doolittle decomposition
- complete orthogonal decomposition
- bidiagonal reduction
- BiasSVD
- Lanczos decomposition
- LQ decomposition (tier doubted: Named orthogonal form, the transpose-analogue of QR. Evidence is memory only. Scope places sibling forms RQ and QL at heisenbug, so race is too high.)
- Incomplete LU factorization (ILU)
- Hessenberg-triangular reduction
- Takagi factorization
- Funk SVD
- RQ decomposition
- QL decomposition
- two-dimensional singular-value decomposition
- Birkhoff factorization
- Arnoldi decomposition (tier doubted: Kept from memory. Arnoldi decomposition (AV_k = V_{k+1}H_k) is a standard partial Hessenberg reduction named in Saad and in ARPACK, and the alias 'Arnoldi factorization' is a plain synonym. It is a specialist term, closer to race than heisenbug.)
- Bunch–Parlett factorization
- Aasen factorization
- Parlett–Reid factorization
- UTV decomposition
- Weyr canonical form
- Lanczos bidiagonalization
- Bayesian probabilistic matrix factorization (tier doubted: Kept from memory. Salakhutdinov and Mnih (2008) named BPMF as a distinct fully Bayesian method, not a spelling variant of PMF. The entry is in scope, but it is known to ML specialists, so race fits better than heisenbug.)
- Semi-NMF
- Convex NMF
- Hierarchical alternating least squares (HALS)
- Orthogonal NMF
- Modified Cholesky decomposition
- Incomplete Cholesky factorization (IC) (tier doubted: Wikipedia article 'Incomplete Cholesky factorization' exists, and the IC abbreviation is an alias of the same entry. It is a standard sparse preconditioner known to solver specialists, so race fits better than heisenbug.)
- Rank-revealing LU factorization
