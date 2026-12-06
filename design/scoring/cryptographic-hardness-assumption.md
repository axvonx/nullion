# Scoring: cryptographic-hardness-assumption (Name a cryptographic hardness assumption)

62 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 6 (10%) | 6 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 1 (2%) | 1 | 0 |
| heisenbug | 54 (87%) | 54 | 0 |

Same tier as today: 62/62 (100%).

## Off-by-one (1)

integer factorization 4.7 [5680c 59q 0f 0s 0p]

## Null pointer exception (6)

RSA problem 3.9 [957c 0q 0f 0s 4p], discrete logarithm 3.8 [3438c 0q 0f 0s 0p], ECDLP 2.9 [0c 0q 0f 0s 31p], Diffie-Hellman problem 2.8 [446c 0q 0f 0s 1p], elliptic curve Diffie-Hellman problem 2.5 [0c 0q 0f 0s 0p], decisional Diffie-Hellman 2.1 [334c 0q 0f 0s 1p]

## Memory leak (0)



## Race condition (1)

subset sum problem 1.9 [3481c 0q 0f 0s 0p]

## Heisenbug (54)

square root modulo n problem (SQROOT) 1.8 [0c 0q 0f 0s 0p], quadratic residuosity problem 1.6 [0c 0q 0f 0s 0p], learning with errors 1.6 [0c 0q 0f 0s 12p], strong RSA 1.5 [73c 0q 0f 0s 0p], elliptic curve decisional Diffie-Hellman 1.5 [0c 0q 0f 0s 0p], ring-LWE 1.4 [0c 0q 0f 0s 11p], Merkle-Hellman knapsack problem 1.3 [484c 0q 0f 0s 0p], decisional RSA assumption 1.2 [0c 0q 0f 0s 0p], bilinear Diffie-Hellman 1.1 [0c 0q 0f 0s 0p], Diffie-Hellman inversion problem 1.1 [0c 0q 0f 0s 0p], shortest vector problem 1.1 [0c 0q 0f 0s 4p], closest vector problem 0.9 [0c 0q 0f 0s 1p], learning parity with noise 0.9 [0c 0q 0f 0s 0p], gap Diffie-Hellman 0.9 [0c 0q 0f 0s 1p], MQ problem 0.9 [255c 0q 0f 0s 0p], shortest independent vectors problem 0.9 [0c 0q 1f 0s 3p], sub-group hiding 0.8 [0c 0q 0f 0s 0p], supersingular isogeny problem 0.8 [0c 0q 0f 0s 0p], ring short integer solution 0.7 [0c 0q 3f 0s 0p], NTRU problem 0.7 [558c 0q 0f 0s 2p], module learning with errors 0.7 [0c 0q 0f 0s 10p], decisional composite residuosity 0.7 [588c 0q 0f 0s 0p], unique shortest vector problem 0.7 [0c 0q 0f 0s 0p], short integer solution 0.7 [335c 0q 0f 0s 0p], syndrome decoding problem 0.7 [0c 0q 0f 0s 1p], McEliece assumption 0.7 [1365c 0q 0f 0s 0p], bounded distance decoding problem 0.6 [0c 0q 0f 0s 0p], decisional linear 0.6 [44c 0q 0f 0s 1p], XDH assumption 0.6 [49c 0q 0f 0s 0p], higher residuosity problem 0.6 [10c 0q 0f 0s 0p], phi-hiding 0.6 [17c 0q 0f 0s 0p], knowledge of exponent assumption 0.6 [0c 0q 0f 0s 0p], ideal shortest vector problem 0.6 [0c 0q 0f 0s 1p], ideal learning with errors 0.6 [0c 0q 0f 0s 0p], k-linear assumption 0.6 [0c 0q 0f 0s 0p], module short integer solution 0.5 [0c 0q 0f 0s 0p], decisional bilinear Diffie-Hellman 0.5 [0c 0q 0f 0s 1p], ring learning parity with noise 0.5 [0c 0q 0f 0s 0p], co-CDH 0.5 [0c 0q 0f 0s 0p], gap shortest vector problem 0.5 [0c 0q 0f 0s 1p], SXDH 0.5 [0c 0q 0f 0s 0p], q-strong Diffie-Hellman 0.5 [0c 0q 0f 0s 0p], one-more RSA inversion 0.5 [0c 0q 0f 0s 0p], q-Diffie-Hellman exponent problem 0.5 [0c 0q 0f 0s 0p], hyperelliptic curve discrete logarithm problem 0.4 [0c 0q 0f 0s 0p], Isomorphism of polynomials problem 0.4 [0c 0q 0f 0s 0p], gap closest vector problem 0.4 [0c 0q 0f 0s 2p], Hidden number problem 0.3 [0c 0q 0f 0s 0p], supersingular endomorphism ring problem 0.3 [0c 0q 0f 0s 0p], Hidden Field Equations problem 0.3 [0c 0q 0f 0s 0p], rank syndrome decoding problem 0.3 [0c 0q 0f 0s 0p], bilinear Diffie-Hellman inversion 0.2 [0c 0q 0f 0s 0p], quasi-cyclic syndrome decoding problem 0.2 [0c 0q 0f 0s 0p], CSIDH group action problem 0.2 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
