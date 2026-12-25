# Scoring: gradient-based-optimizer (Name a gradient-based optimizer)

182 answers (Bit Flip and Works on my machine left out); 15 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 9 (5%) | 9 | 0 |
| leak | 3 (2%) | 3 | 0 |
| race | 6 (3%) | 6 | 0 |
| heisenbug | 162 (89%) | 162 | 0 |

Same tier as today: 182/182 (100%).

## Off-by-one (2)

SGD 4.9 [0c 1456q 0f 0s 0p], Adam 4.5 [0c 182q 2f 0s 0p]

## Null pointer exception (9)

momentum 3.7 [0c 0q 1f 0s 0p], AdamW 3.4 [0c 0q 0f 0s 58p], RMSProp 3.2 [0c 0q 0f 0s 7p], Adai 3.1 [0c 0q 0f 0s 0p], Adagrad 3.0 [0c 0q 0f 0s 6p], Newton's method 2.4 [2978c 425q 0f 0s 0p], MSVAG 2.1 [0c 0q 0f 0s 0p], L-BFGS 2.0 [3458c 0q 0f 0s 3p], Nesterov accelerated gradient 2.0 [0c 0q 0f 0s 1p]

## Memory leak (3)

Levenberg-Marquardt 1.6 [5866c 90q 0f 0s 6p], Nero 1.0* [0c 40q 0f 0s 0p], MARS 0.6 [0c 46q 12f 0s 0p]

## Race condition (6)

conjugate gradient 2.0 [4216c 0q 0f 0s 0p], BFGS 2.0 [3369c 0q 0f 0s 10p], Gauss-Newton 1.2 [3412c 0q 0f 0s 0p], AMOS 0.9 [0c 16q 0f 0s 0p], Ranger 0.6 [0c 0q 32f 0s 0p], SPlus 0.5 [0c 26q 0f 0s 0p]

## Heisenbug (162)

Yogi 1.8 [0c 0q 0f 0s 0p], AMSGrad 1.8 [0c 0q 0f 0s 0p], Cautious AdamW 1.7 [0c 0q 0f 0s 0p], ACProp 1.7 [0c 0q 0f 0s 0p], Projected gradient descent 1.7 [0c 0q 0f 0s 1p], SGDW 1.7 [0c 0q 0f 0s 0p], AdEMAMix 1.7 [0c 0q 0f 0s 0p], NAdam 1.7 [0c 0q 0f 0s 1p], AdaNorm 1.6 [0c 0q 0f 0s 0p], CAME 1.6 [0c 0q 0f 0s 0p], coordinate descent 1.5 [660c 0q 0f 0s 4p], Subgradient method 1.5 [0c 0q 0f 0s 0p], Padam 1.5 [0c 0q 0f 0s 1p], Rprop 1.4 [98c 0q 0f 0s 0p], AdaGrad-Norm 1.4 [0c 0q 0f 0s 0p], Adadelta 1.4 [0c 0q 0f 0s 0p], Signum 1.4 [0c 0q 0f 0s 0p], AdamP 1.2 [0c 0q 0f 0s 0p], AccSGD 1.2 [0c 0q 0f 0s 0p], proximal gradient descent 1.2 [486c 0q 0f 0s 0p], nonlinear conjugate gradient 1.2 [362c 0q 0f 0s 0p], Lookahead 1.2 [0c 0q 0f 0s 0p], SVRG 1.2 [89c 0q 0f 0s 0p], Adamax 1.2 [0c 0q 0f 0s 0p], ROSE 1.2 [0c 0q 1f 0s 0p], AdaBelief 1.2 [0c 0q 0f 0s 0p], ALI-G 1.2 [0c 0q 0f 0s 10p], DP-Adam 1.2 [0c 0q 0f 0s 0p], LazyAdam 1.2 [0c 0q 0f 0s 0p], Dion 1.2 [0c 0q 1f 0s 0p], GSAM 1.1 [0c 0q 0f 0s 0p], RACS 1.1 [0c 0q 2f 0s 0p], FTRL 1.1 [0c 0q 0f 0s 0p], Adafactor 1.1 [0c 0q 0f 0s 1p], RAdam 1.1 [0c 0q 3f 0s 0p], SAG 1.1 [0c 0q 0f 0s 0p], natural gradient 1.1 [0c 0q 0f 0s 0p], Dual averaging 1.1 [0c 0q 0f 0s 0p], Full-matrix Adagrad 1.1 [0c 0q 0f 0s 1p], Paged AdamW 1.0 [0c 0q 0f 0s 0p], ASGD 1.0 [0c 0q 0f 0s 0p], LOMO 1.0 [0c 0q 0f 0s 0p], AdaBound 1.0 [0c 0q 0f 0s 0p], SNSM 1.0 [0c 0q 0f 0s 0p], Local SGD 1.0 [0c 0q 0f 0s 1p], LaProp 1.0* [0c 0q 0f 0s 2p], SAGA 1.0 [0c 0q 0f 0s 0p], SparseAdam 1.0 [0c 0q 0f 0s 1p], SPAM 0.9 [0c 0q 0f 0s 0p], signSGD 0.9 [0c 0q 0f 0s 1p], ADOPT 0.9 [0c 0q 0f 0s 0p], SARA 0.9 [0c 0q 1f 0s 0p], FedAdam 0.9 [0c 0q 0f 0s 0p], Sharpness-Aware Minimization 0.9 [0c 0q 0f 0s 0p], Adam-mini 0.9 [0c 0q 0f 0s 0p], Apollo 0.9 [0c 0q 4f 0s 0p], AdaPNM 0.9 [0c 0q 0f 0s 0p], AvaGrad 0.9 [0c 0q 0f 0s 0p], Exponentiated gradient 0.9 [0c 0q 0f 0s 0p], Kron 0.8 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
