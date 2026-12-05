# Scoring: elliptic-curve (Name an elliptic curve)

67 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 6 (9%) | 6 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 59 (88%) | 59 | 0 |

Same tier as today: 67/67 (100%).

## Off-by-one (2)

P-256 3.7 [0c 7q 0f 0s], Curve25519 3.6 [5139c 30q 0f 0s]

## Null pointer exception (6)

secp256k1 3.3 [0c 65q 0f 0s], P-384 2.8 [0c 0q 0f 0s], P-224 2.8 [0c 0q 0f 0s], P-192 2.6 [0c 0q 0f 0s], P-521 2.2 [0c 0q 0f 0s], Curve41417 2.1 [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (59)

BLS12-381 1.9 [0c 0q 0f 0s], secp224k1 1.9 [0c 0q 0f 0s], Curve448 1.9 [559c 0q 0f 0s], Curve383187 1.8 [0c 0q 0f 0s], SM2 1.8 [0c 0q 0f 0s], Ed448 1.8 [0c 0q 0f 0s], M-383 1.8 [0c 0q 0f 0s], Stark curve 1.8 [0c 0q 0f 0s], Pallas 1.7 [0c 0q 0f 0s], E-521 1.5 [0c 0q 0f 0s], sect409k1 1.4 [0c 0q 0f 0s], sect409r1 1.4 [0c 0q 0f 0s], BN254 1.3 [0c 2q 0f 0s], brainpoolP256r1 1.3 [0c 0q 0f 0s], brainpoolP256t1 1.3 [0c 0q 0f 0s], sect283k1 1.3 [0c 0q 0f 0s], brainpoolP384r1 1.2 [0c 0q 0f 0s], secp192k1 1.2 [0c 0q 0f 0s], sect283r1 1.2 [0c 0q 0f 0s], brainpoolP512t1 1.2 [0c 0q 0f 0s], sect233k1 1.1 [0c 0q 0f 0s], sect163k1 1.1 [0c 0q 0f 0s], brainpoolP512r1 1.1 [0c 0q 0f 0s], sect571k1 1.1 [0c 0q 0f 0s], Curve1174 1.1 [586c 0q 0f 0s], sect233r1 1.0 [0c 0q 0f 0s], sect239k1 1.0 [0c 0q 0f 0s], FRP256v1 1.0* [0c 0q 0f 0s], Grumpkin 1.0* [0c 0q 0f 0s], brainpoolP224r1 1.0 [0c 0q 0f 0s], c2pnb163v1 1.0 [0c 0q 0f 0s], Baby Jubjub 1.0 [0c 0q 0f 0s], Jubjub 0.9 [0c 0q 0f 0s], brainpoolP384t1 0.9 [0c 0q 0f 0s], brainpoolP320r1 0.9 [0c 0q 0f 0s], Vesta 0.9 [0c 0q 6f 0s], sect571r1 0.8 [0c 0q 0f 0s], brainpoolP160r1 0.8 [0c 0q 0f 0s], brainpoolP192r1 0.8 [0c 0q 0f 0s], BLS12-377 0.8 [0c 0q 0f 0s], c2tnb431r1 0.7 [0c 0q 0f 0s], BLS24-315 0.7 [0c 0q 0f 0s], sect163r2 0.7 [0c 0q 0f 0s], c2pnb272w1 0.6 [0c 0q 0f 0s], BLS24-317 0.6 [0c 0q 0f 0s], sect193r1 0.6 [0c 0q 0f 0s], sect131r1 0.6 [0c 0q 0f 0s], c2tnb191v1 0.6 [0c 0q 0f 0s], sect113r2 0.6 [0c 0q 0f 0s], sect193r2 0.6 [0c 0q 0f 0s], sect113r1 0.6 [0c 0q 0f 0s], BW6-761 0.6 [0c 0q 0f 0s], sect131r2 0.5 [0c 0q 0f 0s], c2pnb208w1 0.5 [0c 0q 0f 0s], MNT4-753 0.5 [0c 0q 0f 0s], BW6-633 0.4 [0c 0q 0f 0s], MNT6-753 0.3 [0c 0q 0f 0s], E-382 0.0* [0c 0q 0f 0s], M-221 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
