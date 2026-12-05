# Scoring: matrix-factorization (Name a matrix factorization)

55 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 2 | 0 |
| npe | 5 (9%) | 5 | 0 |
| leak | 1 (2%) | 1 | 0 |
| race | 2 (4%) | 2 | 0 |
| heisenbug | 45 (82%) | 45 | 0 |

Same tier as today: 55/55 (100%).

## Off-by-one (2)

singular value decomposition 4.0* [0c 0q 0f 0s], LU decomposition 3.6 [0c 0q 0f 0s]

## Null pointer exception (5)

QR decomposition 3.3 [5914c 71q 0f 0s], eigendecomposition 3.1 [6345c 0q 0f 0s], Cholesky decomposition 3.0 [8212c 0q 0f 0s], truncated SVD 2.8 [0c 0q 0f 0s], non-negative matrix factorization 2.1 [0c 0q 0f 0s]

## Memory leak (1)

Jordan normal form 1.5 [5741c 0q 0f 0s]

## Race condition (2)

Schur decomposition 1.5 [1919c 0q 0f 0s], polar decomposition 1.5 [1687c 0q 0f 0s]

## Heisenbug (45)

LDU decomposition 1.9 [0c 0q 0f 0s], alternating least squares 1.8 [0c 0q 0f 0s], LDL decomposition 1.8 [0c 0q 0f 0s], incomplete LU factorization (ILU) 1.8 [242c 0q 0f 0s], Doolittle decomposition 1.8 [0c 0q 0f 0s], probabilistic matrix factorization 1.7 [0c 0q 0f 0s], LQ decomposition 1.7 [0c 0q 0f 0s], incomplete Cholesky factorization (IC) 1.5 [0c 0q 0f 0s], Funk SVD 1.5 [0c 0q 0f 0s], RQ decomposition 1.4 [0c 0q 0f 0s], modified Cholesky decomposition 1.3 [0c 0q 0f 0s], SVD++ 1.3 [0c 0q 0f 0s], Lanczos decomposition 1.3 [0c 0q 0f 0s], Crout decomposition 1.3 [181c 0q 0f 0s], rank factorization 1.2 [292c 0q 0f 0s], QL decomposition 1.2 [0c 0q 0f 0s], tridiagonal reduction 1.1 [0c 0q 0f 0s], rank-revealing QR 1.1 [237c 0q 0f 0s], QZ decomposition 1.1 [0c 0q 0f 0s], Hessenberg reduction 1.1 [1400c 0q 0f 0s], Arnoldi decomposition 1.1 [927c 0q 0f 0s], BiasSVD 1.1 [0c 0q 0f 0s], bidiagonal reduction 1.1 [86c 0q 0f 0s], UTV decomposition 1.0 [0c 0q 0f 0s], rank-revealing LU factorization 0.9 [0c 0q 0f 0s], generalized singular value decomposition 0.9 [184c 0q 0f 0s], Lanczos bidiagonalization 0.8 [0c 0q 0f 0s], Semi-NMF 0.8 [0c 0q 0f 0s], convex NMF 0.8 [0c 0q 0f 0s], two-dimensional singular-value decomposition 0.8 [0c 0q 0f 0s], Bayesian probabilistic matrix factorization 0.7 [0c 0q 0f 0s], orthogonal NMF 0.7 [0c 0q 0f 0s], Hessenberg-triangular reduction 0.7 [0c 0q 0f 0s], CUR decomposition 0.7 [212c 0q 0f 0s], hierarchical alternating least squares (HALS) 0.7 [0c 0q 0f 0s], Aasen factorization 0.6 [0c 0q 0f 0s], interpolative decomposition 0.6 [79c 0q 0f 0s], Bunch–Kaufman factorization 0.5 [0c 0q 0f 0s], dynamic mode decomposition 0.5 [956c 0q 0f 0s], complete orthogonal decomposition 0.5 [125c 0q 0f 0s], Bunch–Parlett factorization 0.3 [0c 0q 0f 0s], Takagi factorization 0.3 [0c 0q 0f 0s], Birkhoff factorization 0.3 [0c 0q 0f 0s], Parlett–Reid factorization 0.2 [0c 0q 0f 0s], Weyr canonical form 0.2 [74c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
