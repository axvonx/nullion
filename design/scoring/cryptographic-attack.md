# Scoring: cryptographic-attack (Name a cryptographic attack)

197 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (2%) | 3 | 0 |
| npe | 37 (19%) | 34 | 0 |
| leak | 2 (1%) | 11 | 0 |
| race | 4 (2%) | 42 | 0 |
| heisenbug | 151 (77%) | 107 | 0 |

Same tier as today: 146/197 (74%).

## Off-by-one (3)

brute force 5.9 [5294c 1040q 1f 1844s 0p], man-in-the-middle 5.5 [12099c 305q 1f 46s 0p], dictionary attack 4.9 [1756c 27q 0f 0s 0p]

## Null pointer exception (37)

Spectre 4.0* [6079c 79q 1f 0s 6p], rainbow table 3.6 [9627c 56q 0f 0s 0p], replay attack 3.6 [2194c 0q 0f 0s 94p], Meltdown 3.6 [4326c 19q 2f 0s 1p], timing attack 3.3 [2144c 34q 0f 0s 0p], known-plaintext attack 3.2 [3482c 0q 0f 0s 9p], chosen-plaintext attack 3.0 [789c 0q 0f 0s 13p], frequency analysis 3.0* [2350c 400q 0f 0s 0p], collision attack 3.0* [0c 0q 0f 0s 0p], POODLE 2.9 [1312c 74q 0f 0s 0p], downgrade attack 2.9 [624c 0q 0f 0s 0p], meet-in-the-middle attack 2.9 [0c 0q 0f 0s 0p], ciphertext-only attack 2.8 [189c 0q 0f 0s 4p], KRACK 2.7 [0c 0q 1f 0s 0p], padding oracle attack 2.6 [2126c 19q 0f 0s 0p], chosen-ciphertext attack 2.6 [457c 0q 0f 0s 4p], bit-flipping attack 2.6 [244c 0q 0f 0s 1p], preimage attack 2.6 [0c 0q 0f 0s 0p], side-channel attack 2.6 [0c 0q 0f 0s 0p], length extension attack 2.5 [1325c 0q 0f 0s 0p], SSL stripping 2.5 [0c 0q 0f 0s 2p], differential cryptanalysis 2.5 [995c 0q 0f 0s 0p], BREACH 2.4 [0c 11q 0f 0s 0p], Traffic analysis 2.4 [608c 0q 0f 0s 0p], Rowhammer 2.3 [2848c 0q 0f 0s 143p], cold boot attack 2.3 [2409c 0q 0f 0s 0p], oracle attack 2.2 [0c 0q 0f 0s 2p], random number generator attack 2.2 [485c 0q 0f 0s 0p], BEAST 2.2 [0c 0q 5f 0s 0p], CRIME 2.2 [1369c 0q 0f 0s 0p], Logjam 2.2 [0c 9q 6f 0s 1p], DROWN attack 2.2 [136c 0q 0f 0s 0p], Cache timing attack 2.2 [497c 0q 0f 0s 5p], Nonce reuse attack 2.1 [0c 0q 0f 0s 0p], Shor's algorithm 2.1 [13508c 0q 0f 0s 178p], FREAK 2.0 [120c 0q 0f 0s 0p], birthday attack 2.0* [4933c 58q 0f 0s 0p]

## Memory leak (2)

Grover's algorithm 1.5 [6174c 0q 0f 0s 0p], HEIST 0.4 [0c 47q 0f 0s 0p]

## Race condition (4)

evil maid attack 2.0 [1925c 0q 1f 0s 0p], Pollard's rho 1.7 [1713c 0q 0f 0s 0p], General number field sieve 1.1 [0c 0q 0f 0s 32p], TIME 0.0* [0c 0q 41f 0s 0p]

## Heisenbug (151)

Reflection attack 1.9 [0c 0q 0f 0s 0p], fault attack 1.8 [0c 0q 0f 0s 0p], Distinguishing attack 1.7 [93c 0q 0f 0s 0p], cache attack 1.7 [0c 0q 0f 0s 0p], second-preimage attack 1.7 [0c 0q 0f 0s 0p], Cross-protocol attack 1.7 [0c 0q 0f 0s 0p], linear cryptanalysis 1.7 [333c 0q 0f 0s 0p], related-key attack 1.6 [164c 0q 0f 0s 0p], power analysis 1.6 [632c 0q 0f 0s 0p], Adaptive chosen-ciphertext attack 1.5 [462c 0q 0f 0s 5p], glitch attack 1.5 [0c 0q 0f 0s 0p], Electromagnetic attack 1.5 [184c 0q 0f 0s 0p], baby-step giant-step 1.4 [0c 0q 0f 0s 0p], Power analysis attack 1.4 [0c 0q 0f 0s 2p], Sweet32 1.4 [0c 0q 0f 0s 6p], sandwich attack 1.4 [0c 0q 0f 0s 0p], EFAIL 1.4 [0c 0q 0f 0s 10p], Hellman time-memory tradeoff 1.4 [0c 0q 0f 0s 0p], Known-key attack 1.3 [0c 0q 0f 0s 0p], Algebraic attack 1.3 [0c 0q 0f 0s 0p], triple handshake attack 1.3 [0c 0q 0f 0s 0p], time/memory/data tradeoff attack 1.3 [0c 0q 0f 0s 0p], correlation attack 1.3 [155c 0q 0f 0s 0p], small subgroup confinement attack 1.3 [46c 0q 0f 0s 0p], common modulus attack 1.3 [0c 0q 0f 0s 0p], Lucky Thirteen attack 1.3 [448c 0q 0f 0s 0p], Bernstein's cache-timing attack 1.3 [0c 0q 0f 0s 0p], Kasiski examination 1.2 [1029c 0q 0f 0s 0p], Grill method 1.2 [0c 0q 0f 0s 0p], electromagnetic analysis 1.2 [0c 0q 0f 0s 0p], Lattice attack 1.2 [0c 0q 0f 0s 4p], Flush+Reload 1.2 [0c 0q 0f 0s 0p], Wiener's attack 1.1 [533c 0q 0f 0s 0p], index calculus 1.1 [246c 0q 0f 0s 0p], chosen-prefix collision attack 1.1 [0c 0q 0f 0s 0p], GoFetch 1.1 [0c 0q 1f 0s 5p], ROCA 1.1 [645c 0q 1f 0s 0p], boomerang attack 1.1 [102c 0q 0f 0s 0p], Fermat's factorization attack 1.1 [0c 0q 0f 0s 2p], chopchop attack 1.1 [0c 0q 0f 0s 0p], Pollard's p-1 algorithm 1.0 [0c 0q 0f 0s 1p], Identical-prefix collision attack 1.0 [0c 0q 0f 0s 0p], Hill climbing cryptanalysis 1.0 [0c 0q 0f 0s 0p], invalid curve attack 1.0 [0c 0q 0f 0s 0p], acoustic cryptanalysis 1.0 [325c 0q 0f 0s 0p], slide attack 1.0 [93c 0q 0f 0s 0p], VMSCAPE attack 1.0 [0c 0q 0f 0s 8p], Template attack 0.9 [0c 0q 0f 0s 0p], ROBOT attack 0.9 [0c 0q 0f 0s 0p], differential-linear attack 0.9 [24c 0q 0f 0s 0p], forbidden attack 0.9 [0c 0q 0f 0s 0p], Pohlig-Hellman attack 0.9 [841c 0q 0f 0s 1p], interpolation attack 0.9 [28c 0q 0f 0s 0p], pre-play attack 0.9 [24c 0q 0f 0s 0p], TLBleed 0.9 [14c 0q 0f 0s 0p], Zombie POODLE 0.9 [0c 0q 0f 0s 0p], Pohlig–Hellman algorithm 0.9 [0c 0q 0f 0s 1p], Pollard's kangaroo 0.9 [0c 0q 0f 0s 0p], crib dragging 0.9 [0c 0q 0f 0s 0p], fault sensitivity analysis 0.9 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
