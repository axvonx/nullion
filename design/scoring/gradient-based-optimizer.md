# Scoring: gradient-based-optimizer (Name a gradient-based optimizer)

68 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 7 (10%) | 7 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 4 (6%) | 4 | 0 |
| heisenbug | 54 (79%) | 54 | 0 |

Same tier as today: 68/68 (100%).

## Off-by-one (2)

SGD 4.9 [0c 1456q 0f 0s 0p], Adam 4.5 [0c 182q 2f 0s 0p]

## Null pointer exception (7)

momentum 3.7 [0c 0q 1f 0s 0p], AdamW 3.4 [0c 0q 0f 0s 58p], RMSProp 3.2 [0c 0q 0f 0s 7p], Adagrad 3.0 [0c 0q 0f 0s 6p], Newton's method 2.4 [2978c 425q 0f 0s 0p], L-BFGS 2.0 [3458c 0q 0f 0s 3p], Nesterov accelerated gradient 2.0 [0c 0q 0f 0s 1p]

## Memory leak (1)

Levenberg-Marquardt 1.6 [5866c 90q 0f 0s 6p]

## Race condition (4)

conjugate gradient 2.0 [4216c 0q 0f 0s 0p], BFGS 2.0 [3369c 0q 0f 0s 10p], Gauss-Newton 1.2 [3412c 0q 0f 0s 0p], Ranger 0.6 [0c 0q 32f 0s 0p]

## Heisenbug (54)

Yogi 1.8 [0c 0q 0f 0s 0p], AMSGrad 1.8 [0c 0q 0f 0s 0p], ACProp 1.7 [0c 0q 0f 0s 0p], AdEMAMix 1.7 [0c 0q 0f 0s 0p], NAdam 1.7 [0c 0q 0f 0s 1p], coordinate descent 1.5 [660c 0q 0f 0s 4p], Rprop 1.4 [98c 0q 0f 0s 0p], AdaGrad-Norm 1.4 [0c 0q 0f 0s 0p], Adadelta 1.4 [0c 0q 0f 0s 0p], Signum 1.4 [0c 0q 0f 0s 0p], proximal gradient descent 1.2 [486c 0q 0f 0s 0p], nonlinear conjugate gradient 1.2 [362c 0q 0f 0s 0p], Lookahead 1.2 [0c 0q 0f 0s 0p], Adamax 1.2 [0c 0q 0f 0s 0p], AdaBelief 1.2 [0c 0q 0f 0s 0p], FTRL 1.1 [0c 0q 0f 0s 0p], Adafactor 1.1 [0c 0q 0f 0s 1p], RAdam 1.1 [0c 0q 3f 0s 0p], natural gradient 1.1 [0c 0q 0f 0s 0p], ASGD 1.0 [0c 0q 0f 0s 0p], AdaBound 1.0 [0c 0q 0f 0s 0p], SparseAdam 1.0 [0c 0q 0f 0s 1p], signSGD 0.9 [0c 0q 0f 0s 1p], ADOPT 0.9 [0c 0q 0f 0s 0p], Sharpness-Aware Minimization 0.9 [0c 0q 0f 0s 0p], Adam-mini 0.9 [0c 0q 0f 0s 0p], Apollo 0.9 [0c 0q 4f 0s 0p], Adan 0.8 [0c 0q 0f 0s 0p], D-Adaptation 0.7 [0c 0q 0f 0s 0p], K-FAC 0.7 [0c 0q 0f 0s 3p], mirror descent 0.7 [515c 0q 0f 0s 0p], diffGrad 0.7 [0c 0q 0f 0s 0p], Frank-Wolfe 0.7 [983c 0q 0f 0s 1p], Muon 0.7 [0c 3q 0f 0s 0p], LARS 0.6 [0c 0q 0f 0s 0p], Schedule-Free AdamW 0.6 [0c 0q 0f 0s 0p], Prodigy 0.6 [0c 0q 0f 0s 0p], SOAP 0.6 [0c 0q 1f 0s 0p], AdaHessian 0.6 [0c 0q 0f 0s 0p], QHAdam 0.6 [0c 0q 0f 0s 0p], LAMB 0.6 [0c 0q 2f 0s 0p], NovoGrad 0.6 [0c 0q 0f 0s 0p], COCOB 0.6 [0c 0q 0f 0s 0p], GaLore 0.5 [0c 0q 0f 0s 0p], Barzilai–Borwein method 0.5 [292c 0q 0f 0s 0p], MADGRAD 0.5 [0c 0q 0f 0s 0p], Hessian-free optimization 0.5 [0c 0q 0f 0s 0p], Lion 0.5 [0c 0q 0f 0s 1p], Fromage 0.4 [0c 0q 0f 0s 0p], SM3 0.4 [0c 0q 0f 0s 0p], DoG 0.3 [0c 0q 0f 0s 0p], Sophia 0.3 [0c 0q 3f 0s 0p], Landweber iteration 0.3 [218c 0q 0f 0s 0p], MoMo 0.0* [0c 0q 1f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
