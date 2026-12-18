# Name a matrix factorization
id: matrix-factorization · domain: data-graphics-algorithms · status: approved
> Any named decomposition that writes a matrix as a product of structured matrices, from numerical linear algebra.

## Off-by-one
- LU decomposition | LU factorization | Block LU decomposition | block LU factorization | LU factorisation | lower-upper decomposition | LUP decomposition | PLU decomposition | LU reduction | LUP | PLU (auto)
- singular value decomposition | SVD | singular value factorization | SVD decomposition (auto)

## Works on my machine

## Null pointer exception
- Cholesky decomposition | Cholesky factorization | Cholesky factorisation | Block Cholesky decomposition | Pivoted Cholesky decomposition | Cholesky (auto)
- QR decomposition | QR factorization | QR factorisation | Householder QR decomposition | Householder QR | Givens QR | givens | QR (auto)
- eigendecomposition | Eigendecomposition of a matrix | eigenvalue decomposition | diagonalization | spectral decomposition | Generalized eigendecomposition | GeneralizedEigen (auto)
- non-negative matrix factorization | NMF | Sparse NMF (auto)
- truncated SVD | truncated singular value decomposition | randomized SVD | block Krylov SVD (auto)

## Memory leak
- Jordan normal form | Jordan canonical form | Jordan decomposition | Jordan form (auto)
- Rank decomposition (auto)
- LDLᵀ (auto)
- Pivoted Cholesky | CholeskyPivoted (auto)

## Race condition
- polar decomposition | polar factorization (auto)
- Schur decomposition | Schur factorization | Schur form | Complex Schur decomposition | Real Schur decomposition | Generalized Schur decomposition (auto)
- Polynomial matrix spectral factorization (auto)
- Smith normal form | SmithDecomposition (auto)
- LQ (auto)
- Generalized Schur (QZ) | LinearAlgebra.GeneralizedSchur (auto)
- LQ factorization | LinearAlgebra.LQ (auto)

## Heisenbug
- Takagi factorization | Takagi decomposition (auto)
- Funk SVD | Funk singular value decomposition | regularized SVD (auto)
- RQ decomposition | RQ factorization (auto)
- QL decomposition | QL factorization (auto)
- two-dimensional singular-value decomposition | 2DSVD | two-dimensional SVD (auto)
- Birkhoff factorization (auto)
- Arnoldi decomposition | Arnoldi factorization (auto)
- Bunch–Parlett factorization (auto)
- Aasen factorization | Aasen decomposition (auto)
- Parlett–Reid factorization (auto)
- UTV decomposition | UTV factorization (auto)
- Weyr canonical form | Weyr form (auto)
- Lanczos bidiagonalization (auto)
- Bayesian probabilistic matrix factorization | BPMF (auto)
- Semi-NMF (auto)
- convex NMF (auto)
- hierarchical alternating least squares (HALS) | Hierarchical alternating least squares (auto)
- orthogonal NMF (auto)
- modified Cholesky decomposition (auto)
- incomplete Cholesky factorization (IC) | Incomplete Cholesky factorization (auto)
- rank-revealing LU factorization (auto)
- Hessenberg reduction | Hessenberg decomposition (auto)
- LDL decomposition | LDL factorization | LDL^T factorization | LDLT factorization | LDLT decomposition (auto)
- probabilistic matrix factorization | PMF (auto)
- SVD++ | svdplusplus | SVDpp (auto)
- Crout decomposition | Crout matrix decomposition | Crout factorization (auto)
- Bunch–Kaufman factorization | Bunch-Kaufman decomposition | Bunch-Kaufman (auto)
- rank-revealing QR | RRQR | RRQR factorization | rank-revealing QR decomposition | pivoted QR decomposition | LinearAlgebra.QRPivoted | QR with column pivoting | QRPivoted (auto)
- generalized singular value decomposition | GSVD | Quotient singular value decomposition | Generalized SVD | LinearAlgebra.GeneralizedSVD | Generalized singular value decomposition (GGSVD3) | xGGSVD3 (auto)
- CUR decomposition | CUR matrix approximation | CUR factorization (auto)
- interpolative decomposition | interpolative matrix decomposition (auto)
- rank factorization (auto)
- dynamic mode decomposition | DMD (auto)
- tridiagonal reduction | tridiagonalization (auto)
- alternating least squares | ALS (auto)
- Doolittle decomposition | Doolittle factorization (auto)
- complete orthogonal decomposition | COD | complete orthogonal factorization (auto)
- bidiagonal reduction | bidiagonalization (auto)
- BiasSVD (auto)
- Lanczos decomposition | Lanczos factorization (auto)
- LQ decomposition (auto)
- incomplete LU factorization (ILU) | Incomplete LU factorization (auto)
- Hessenberg-triangular reduction (auto)
- QZ decomposition | QZ factorization (auto)
- LDU decomposition | LDU (auto)
- Hermite decomposition (auto)
- UL decomposition | ul (auto)
- RZ factorization | LinearAlgebra.LAPACK.tzrzf! (auto)
- Schmidt decomposition | Schmidt (auto)
- Jordan–Chevalley decomposition (auto)
- Tomasi–Kanade factorization (auto)

## Bit Flip
- CS decomposition | cosine-sine decomposition | CS factorization
  note: Quantum compilers use it to break arbitrary multi-qubit unitaries into gates (Möttönen et al., 2004); its roots go back to Camille Jordan's 1875 work on angles between subspaces.

## Inbox
- SVD of bidiagonal matrix (bdsdc) | LinearAlgebra.LAPACK.bdsdc! (suggested: heisenbug)
- SVD of bidiagonal matrix (bdsqr) | LinearAlgebra.LAPACK.bdsqr! (suggested: heisenbug)
- banded LU (gbtrf) | LinearAlgebra.LAPACK.gbtrf! (suggested: heisenbug)
- bidiagonal reduction (gebrd) | LinearAlgebra.LAPACK.gebrd! (suggested: heisenbug)
- Schur decomposition (gees) | LinearAlgebra.LAPACK.gees! (suggested: race)
- eigendecomposition (geev) | LinearAlgebra.LAPACK.geev! (suggested: race)
- eigendecomposition, expert driver (geevx) | LinearAlgebra.LAPACK.geevx! (suggested: heisenbug)
- Hessenberg reduction (gehrd) | LinearAlgebra.LAPACK.gehrd! (suggested: heisenbug)
- LQ decomposition (gelqf) | LinearAlgebra.LAPACK.gelqf! (suggested: race)
- QL decomposition (geqlf) | LinearAlgebra.LAPACK.geqlf! (suggested: heisenbug)
- QR with column pivoting (geqp3) | LinearAlgebra.LAPACK.geqp3! (suggested: race)
- QR decomposition (geqrf) | LinearAlgebra.LAPACK.geqrf! (suggested: leak)
- blocked QR (geqrt) | LinearAlgebra.LAPACK.geqrt! (suggested: heisenbug)
- recursive QR (geqrt3) | LinearAlgebra.LAPACK.geqrt3! (suggested: heisenbug)
- RQ decomposition (gerqf) | LinearAlgebra.LAPACK.gerqf! (suggested: heisenbug)
- singular value decomposition (gesdd) | LinearAlgebra.LAPACK.gesdd! (suggested: race)
- LU decomposition (tridiagonal) | LinearAlgebra.LAPACK.gttrf! (suggested: heisenbug)
- Archetypal analysis (suggested: race)
