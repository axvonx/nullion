# Scoring: matrix-factorization (Name a matrix factorization)

55 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 2 | 0 |
| npe | 5 (9%) | 5 | 0 |
| leak | 1 (2%) | 1 | 0 |
| race | 2 (4%) | 2 | 0 |
| heisenbug | 45 (82%) | 45 | 0 |

Same tier as today: 55/55 (100%).

## Off-by-one (2)

singular value decomposition 4.0* [0c 0q 0f 0s 0p], LU decomposition 3.6 [0c 0q 0f 0s 9p]

## Null pointer exception (5)

QR decomposition 3.3 [5914c 71q 0f 0s 6p], eigendecomposition 3.1 [6345c 0q 0f 0s 13p], Cholesky decomposition 3.0 [8212c 0q 0f 0s 3p], truncated SVD 2.8 [0c 0q 0f 0s 5p], non-negative matrix factorization 2.1 [0c 0q 0f 0s 1p]

## Memory leak (1)

Jordan normal form 1.5 [5741c 0q 0f 0s 0p]

## Race condition (2)

Schur decomposition 1.5 [1919c 0q 0f 0s 1p], polar decomposition 1.5 [1687c 0q 0f 0s 0p]

## Heisenbug (45)

LDU decomposition 1.9 [0c 0q 0f 0s 0p], alternating least squares 1.8 [0c 0q 0f 0s 0p], LDL decomposition 1.8 [0c 0q 0f 0s 0p], incomplete LU factorization (ILU) 1.8 [242c 0q 0f 0s 0p], Doolittle decomposition 1.8 [0c 0q 0f 0s 0p], probabilistic matrix factorization 1.7 [0c 0q 0f 0s 0p], LQ decomposition 1.7 [0c 0q 0f 0s 0p], incomplete Cholesky factorization (IC) 1.5 [0c 0q 0f 0s 0p], Funk SVD 1.5 [0c 0q 0f 0s 0p], RQ decomposition 1.4 [0c 0q 0f 0s 0p], modified Cholesky decomposition 1.3 [0c 0q 0f 0s 0p], SVD++ 1.3 [0c 0q 0f 0s 1p], Lanczos decomposition 1.3 [0c 0q 0f 0s 0p], Crout decomposition 1.3 [181c 0q 0f 0s 0p], rank factorization 1.2 [292c 0q 0f 0s 0p], QL decomposition 1.2 [0c 0q 0f 0s 0p], tridiagonal reduction 1.1 [0c 0q 0f 0s 0p], rank-revealing QR 1.1 [237c 0q 0f 0s 1p], QZ decomposition 1.1 [0c 0q 0f 0s 0p], Hessenberg reduction 1.1 [1400c 0q 0f 0s 0p], Arnoldi decomposition 1.1 [927c 0q 0f 0s 0p], BiasSVD 1.1 [0c 0q 0f 0s 0p], bidiagonal reduction 1.1 [86c 0q 0f 0s 0p], UTV decomposition 1.0 [0c 0q 0f 0s 0p], rank-revealing LU factorization 0.9 [0c 0q 0f 0s 0p], generalized singular value decomposition 0.9 [184c 0q 0f 0s 0p], Lanczos bidiagonalization 0.8 [0c 0q 0f 0s 0p], Semi-NMF 0.8 [0c 0q 0f 0s 0p], convex NMF 0.8 [0c 0q 0f 0s 0p], two-dimensional singular-value decomposition 0.8 [0c 0q 0f 0s 0p], Bayesian probabilistic matrix factorization 0.7 [0c 0q 0f 0s 0p], orthogonal NMF 0.7 [0c 0q 0f 0s 0p], Hessenberg-triangular reduction 0.7 [0c 0q 0f 0s 0p], CUR decomposition 0.7 [212c 0q 0f 0s 0p], hierarchical alternating least squares (HALS) 0.7 [0c 0q 0f 0s 0p], Aasen factorization 0.6 [0c 0q 0f 0s 0p], interpolative decomposition 0.6 [79c 0q 0f 0s 0p], Bunch–Kaufman factorization 0.5 [0c 0q 0f 0s 0p], dynamic mode decomposition 0.5 [956c 0q 0f 0s 0p], complete orthogonal decomposition 0.5 [125c 0q 0f 0s 0p], Bunch–Parlett factorization 0.3 [0c 0q 0f 0s 0p], Takagi factorization 0.3 [0c 0q 0f 0s 0p], Birkhoff factorization 0.3 [0c 0q 0f 0s 0p], Parlett–Reid factorization 0.2 [0c 0q 0f 0s 0p], Weyr canonical form 0.2 [74c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
