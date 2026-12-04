# Scoring: cryptographic-hardness-assumption (Name a cryptographic hardness assumption)

62 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 6 (10%) | 6 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 1 (2%) | 1 | 0 |
| heisenbug | 54 (87%) | 54 | 0 |

Same tier as today: 62/62 (100%).

## Off-by-one (1)

integer factorization 4.7 [5680c 59q 0f 0s]

## Null pointer exception (6)

RSA problem 3.9 [957c 0q 0f 0s], discrete logarithm 3.8 [3438c 0q 0f 0s], ECDLP 2.9 [0c 0q 0f 0s], Diffie-Hellman problem 2.8 [446c 0q 0f 0s], Elliptic Curve Diffie-Hellman Problem 2.5 [0c 0q 0f 0s], decisional Diffie-Hellman 2.1 [334c 0q 0f 0s]

## Memory leak (0)



## Race condition (1)

Subset Sum Problem 1.9 [3481c 0q 0f 0s]

## Heisenbug (54)

Square root modulo n problem (SQROOT) 1.8 [0c 0q 0f 0s], quadratic residuosity problem 1.6 [0c 0q 0f 0s], Learning With Errors 1.6 [0c 0q 0f 0s], Strong RSA 1.5 [73c 0q 0f 0s], Elliptic Curve Decisional Diffie-Hellman 1.5 [0c 0q 0f 0s], Ring-LWE 1.4 [0c 0q 0f 0s], Merkle-Hellman Knapsack Problem 1.3 [484c 0q 0f 0s], Decisional RSA Assumption 1.2 [0c 0q 0f 0s], Bilinear Diffie-Hellman 1.1 [0c 0q 0f 0s], Diffie-Hellman Inversion Problem 1.1 [0c 0q 0f 0s], Shortest Vector Problem 1.1 [0c 0q 0f 0s], Closest Vector Problem 0.9 [0c 0q 0f 0s], Learning Parity with Noise 0.9 [0c 0q 0f 0s], Gap Diffie-Hellman 0.9 [0c 0q 0f 0s], MQ problem 0.9 [255c 0q 0f 0s], Shortest independent vectors problem 0.9 [0c 0q 1f 0s], Supersingular isogeny problem 0.8 [0c 0q 0f 0s], Ring Short Integer Solution 0.7 [0c 0q 3f 0s], NTRU Problem 0.7 [558c 0q 0f 0s], Module Learning With Errors 0.7 [0c 0q 0f 0s], decisional composite residuosity 0.7 [588c 0q 0f 0s], Unique shortest vector problem 0.7 [0c 0q 0f 0s], Short Integer Solution 0.7 [335c 0q 0f 0s], Syndrome Decoding Problem 0.7 [0c 0q 0f 0s], McEliece Assumption 0.7 [1365c 0q 0f 0s], Bounded distance decoding problem 0.6 [0c 0q 0f 0s], decisional linear 0.6 [44c 0q 0f 0s], XDH assumption 0.6 [49c 0q 0f 0s], higher residuosity problem 0.6 [10c 0q 0f 0s], phi-hiding 0.6 [17c 0q 0f 0s], Knowledge of Exponent Assumption 0.6 [0c 0q 0f 0s], Ideal shortest vector problem 0.6 [0c 0q 0f 0s], Ideal Learning With Errors 0.6 [0c 0q 0f 0s], k-Linear assumption 0.6 [0c 0q 0f 0s], Module Short Integer Solution 0.5 [0c 0q 0f 0s], Decisional Bilinear Diffie-Hellman 0.5 [0c 0q 0f 0s], Ring Learning Parity with Noise 0.5 [0c 0q 0f 0s], co-CDH 0.5 [0c 0q 0f 0s], Gap Shortest Vector Problem 0.5 [0c 0q 0f 0s], SXDH 0.5 [0c 0q 0f 0s], Computational supersingular isogeny problem 0.5 [0c 0q 0f 0s], q-Strong Diffie-Hellman 0.5 [0c 0q 0f 0s], One-More RSA Inversion 0.5 [0c 0q 0f 0s], q-Diffie-Hellman exponent problem 0.5 [0c 0q 0f 0s], Hyperelliptic Curve Discrete Logarithm Problem 0.4 [0c 0q 0f 0s], Isomorphism of polynomials problem 0.4 [0c 0q 0f 0s], Gap closest vector problem 0.4 [0c 0q 0f 0s], Hidden number problem 0.3 [0c 0q 0f 0s], Supersingular endomorphism ring problem 0.3 [0c 0q 0f 0s], Hidden Field Equations Problem 0.3 [0c 0q 0f 0s], Rank syndrome decoding problem 0.3 [0c 0q 0f 0s], Bilinear Diffie-Hellman inversion 0.2 [0c 0q 0f 0s], Quasi-cyclic syndrome decoding problem 0.2 [0c 0q 0f 0s], CSIDH group action problem 0.2 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
