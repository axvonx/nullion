# Scoring: cryptographic-attack (Name a cryptographic attack)

100 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (3%) | 6 | 0 |
| npe | 30 (30%) | 16 | 0 |
| leak | 1 (1%) | 12 | 0 |
| race | 2 (2%) | 30 | 0 |
| heisenbug | 64 (64%) | 36 | 0 |

Same tier as today: 46/100 (46%).

## Off-by-one (3)

brute force 5.9 [5294c 1040q 1f 1844s], man-in-the-middle 5.5 [12099c 305q 1f 46s], dictionary attack 4.9 [1756c 27q 0f 0s]

## Null pointer exception (30)

Spectre 4.0* [6079c 79q 1f 0s], rainbow table 3.6 [9627c 56q 0f 0s], Meltdown 3.6 [4326c 19q 0f 0s], Timing attack 3.3 [2144c 34q 0f 0s], known-plaintext attack 3.2 [3482c 0q 0f 0s], chosen-plaintext attack 3.0 [789c 0q 0f 0s], frequency analysis 3.0* [2350c 400q 0f 0s], collision attack 3.0* [0c 0q 0f 0s], POODLE 2.9 [1312c 74q 0f 0s], downgrade attack 2.9 [624c 0q 0f 0s], meet-in-the-middle attack 2.9 [0c 0q 0f 0s], ciphertext-only attack 2.8 [189c 0q 0f 0s], padding oracle attack 2.6 [2126c 19q 0f 0s], chosen-ciphertext attack 2.6 [457c 0q 0f 0s], bit-flipping attack 2.6 [0c 0q 0f 0s], preimage attack 2.6 [0c 0q 0f 0s], side-channel attack 2.6 [0c 0q 0f 0s], length extension attack 2.5 [1325c 0q 0f 0s], differential cryptanalysis 2.5 [995c 0q 0f 0s], BREACH 2.4 [0c 11q 0f 0s], Rowhammer 2.3 [2848c 0q 0f 0s], cold boot attack 2.3 [2409c 0q 0f 0s], oracle attack 2.2 [0c 0q 0f 0s], random number generator attack 2.2 [0c 0q 0f 0s], BEAST 2.2 [0c 0q 5f 0s], CRIME 2.2 [1369c 0q 0f 0s], Logjam 2.2 [0c 9q 6f 0s], DROWN attack 2.2 [136c 0q 0f 0s], FREAK 2.0 [120c 0q 0f 0s], birthday attack 2.0* [4933c 58q 0f 0s]

## Memory leak (1)

power analysis 1.6 [632c 31q 0f 0s]

## Race condition (2)

evil maid attack 2.0 [1925c 0q 1f 0s], Pollard's rho 1.7 [1713c 0q 0f 0s]

## Heisenbug (64)

fault attack 1.8 [0c 0q 0f 0s], Cache attack 1.7 [0c 0q 0f 0s], linear cryptanalysis 1.7 [333c 0q 0f 0s], related-key attack 1.6 [164c 0q 0f 0s], Sweet32 1.4 [0c 0q 0f 0s], Hellman time-memory tradeoff 1.4 [0c 0q 0f 0s], Time/memory/data tradeoff attack 1.3 [0c 0q 0f 0s], correlation attack 1.3 [155c 0q 0f 0s], small subgroup confinement attack 1.3 [0c 0q 0f 0s], Common modulus attack 1.3 [0c 0q 0f 0s], Lucky Thirteen attack 1.3 [448c 0q 0f 0s], Kasiski examination 1.2 [1029c 0q 0f 0s], Electromagnetic analysis 1.2 [0c 0q 0f 0s], Flush+Reload 1.2 [0c 0q 0f 0s], Wiener's attack 1.1 [533c 0q 0f 0s], Index calculus 1.1 [246c 0q 0f 0s], Chosen-prefix collision attack 1.1 [0c 0q 0f 0s], boomerang attack 1.1 [102c 0q 0f 0s], Invalid curve attack 1.0 [0c 0q 0f 0s], acoustic cryptanalysis 1.0 [325c 0q 0f 0s], slide attack 1.0 [93c 0q 0f 0s], VMSCAPE attack 1.0 [0c 0q 0f 0s], differential-linear attack 0.9 [0c 0q 0f 0s], Pohlig-Hellman attack 0.9 [841c 0q 0f 0s], interpolation attack 0.9 [28c 0q 0f 0s], pre-play attack 0.9 [0c 0q 0f 0s], Pollard's kangaroo 0.9 [0c 0q 0f 0s], Terrapin attack 0.9 [0c 0q 0f 0s], Håstad's broadcast attack 0.8 [0c 0q 0f 0s], TAA attack 0.8 [0c 0q 0f 0s], Prime+Probe 0.8 [0c 0q 0f 0s], differential fault analysis 0.8 [188c 0q 0f 0s], Fluhrer, Mantin and Shamir attack 0.8 [191c 0q 0f 0s], biclique attack 0.8 [479c 0q 0f 0s], Bleichenbacher's attack 0.8 [0c 0q 0f 0s], rebound attack 0.8 [0c 0q 0f 0s], Bellcore attack 0.8 [0c 0q 0f 0s], known-key distinguishing attack 0.7 [74c 0q 0f 0s], mod n cryptanalysis 0.7 [49c 0q 0f 0s], cube attack 0.7 [29c 0q 0f 0s], Hertzbleed 0.7 [0c 0q 0f 0s], Evict+Time 0.7 [0c 0q 0f 0s], partial-matching meet-in-the-middle attack 0.7 [0c 0q 0f 0s], BHI attack 0.7 [0c 0q 0f 0s], Unknown key-share attack 0.6 [0c 0q 0f 0s], gardening (cryptanalysis) 0.6 [0c 0q 0f 0s], Davies attack 0.6 [0c 0q 0f 0s], integral cryptanalysis 0.6 [65c 0q 0f 0s], MDS attack 0.6 [0c 0q 0f 0s], black-bag cryptanalysis 0.6 [98c 0q 0f 0s], higher-order differential cryptanalysis 0.6 [35c 0q 0f 0s], Truncated differential cryptanalysis 0.6 [38c 0q 0f 0s], Joux multicollision attack 0.6 [0c 0q 0f 0s], Coppersmith's attack 0.5 [1249c 0q 0f 0s], Turingery 0.5 [312c 0q 0f 0s], 3-subset meet-in-the-middle attack 0.5 [0c 0q 0f 0s], Boneh-Durfee attack 0.5 [0c 0q 0f 0s], impossible differential cryptanalysis 0.5 [141c 0q 0f 0s], partitioning cryptanalysis 0.5 [0c 0q 0f 0s], Yoyo attack 0.4 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
