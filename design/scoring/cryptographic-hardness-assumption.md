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

RSA problem 3.9 [957c 0q 0f 0s], discrete logarithm 3.8 [3438c 0q 0f 0s], ECDLP 2.9 [0c 0q 0f 0s], Diffie-Hellman problem 2.8 [446c 0q 0f 0s], elliptic curve Diffie-Hellman problem 2.5 [0c 0q 0f 0s], decisional Diffie-Hellman 2.1 [334c 0q 0f 0s]

## Memory leak (0)



## Race condition (1)

subset sum problem 1.9 [3481c 0q 0f 0s]

## Heisenbug (54)

square root modulo n problem (SQROOT) 1.8 [0c 0q 0f 0s], quadratic residuosity problem 1.6 [0c 0q 0f 0s], learning with errors 1.6 [0c 0q 0f 0s], strong RSA 1.5 [73c 0q 0f 0s], elliptic curve decisional Diffie-Hellman 1.5 [0c 0q 0f 0s], ring-LWE 1.4 [0c 0q 0f 0s], Merkle-Hellman knapsack problem 1.3 [484c 0q 0f 0s], decisional RSA assumption 1.2 [0c 0q 0f 0s], bilinear Diffie-Hellman 1.1 [0c 0q 0f 0s], Diffie-Hellman inversion problem 1.1 [0c 0q 0f 0s], shortest vector problem 1.1 [0c 0q 0f 0s], closest vector problem 0.9 [0c 0q 0f 0s], learning parity with noise 0.9 [0c 0q 0f 0s], gap Diffie-Hellman 0.9 [0c 0q 0f 0s], MQ problem 0.9 [255c 0q 0f 0s], shortest independent vectors problem 0.9 [0c 0q 1f 0s], sub-group hiding 0.8 [0c 0q 0f 0s], supersingular isogeny problem 0.8 [0c 0q 0f 0s], ring short integer solution 0.7 [0c 0q 3f 0s], NTRU problem 0.7 [558c 0q 0f 0s], module learning with errors 0.7 [0c 0q 0f 0s], decisional composite residuosity 0.7 [588c 0q 0f 0s], unique shortest vector problem 0.7 [0c 0q 0f 0s], short integer solution 0.7 [335c 0q 0f 0s], syndrome decoding problem 0.7 [0c 0q 0f 0s], McEliece assumption 0.7 [1365c 0q 0f 0s], bounded distance decoding problem 0.6 [0c 0q 0f 0s], decisional linear 0.6 [44c 0q 0f 0s], XDH assumption 0.6 [49c 0q 0f 0s], higher residuosity problem 0.6 [10c 0q 0f 0s], phi-hiding 0.6 [17c 0q 0f 0s], knowledge of exponent assumption 0.6 [0c 0q 0f 0s], ideal shortest vector problem 0.6 [0c 0q 0f 0s], ideal learning with errors 0.6 [0c 0q 0f 0s], k-linear assumption 0.6 [0c 0q 0f 0s], module short integer solution 0.5 [0c 0q 0f 0s], decisional bilinear Diffie-Hellman 0.5 [0c 0q 0f 0s], ring learning parity with noise 0.5 [0c 0q 0f 0s], co-CDH 0.5 [0c 0q 0f 0s], gap shortest vector problem 0.5 [0c 0q 0f 0s], SXDH 0.5 [0c 0q 0f 0s], q-strong Diffie-Hellman 0.5 [0c 0q 0f 0s], one-more RSA inversion 0.5 [0c 0q 0f 0s], q-Diffie-Hellman exponent problem 0.5 [0c 0q 0f 0s], hyperelliptic curve discrete logarithm problem 0.4 [0c 0q 0f 0s], Isomorphism of polynomials problem 0.4 [0c 0q 0f 0s], gap closest vector problem 0.4 [0c 0q 0f 0s], Hidden number problem 0.3 [0c 0q 0f 0s], supersingular endomorphism ring problem 0.3 [0c 0q 0f 0s], Hidden Field Equations problem 0.3 [0c 0q 0f 0s], rank syndrome decoding problem 0.3 [0c 0q 0f 0s], bilinear Diffie-Hellman inversion 0.2 [0c 0q 0f 0s], quasi-cyclic syndrome decoding problem 0.2 [0c 0q 0f 0s], CSIDH group action problem 0.2 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
