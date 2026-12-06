# Scoring: cryptographic-attack (Name a cryptographic attack)

109 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (3%) | 3 | 0 |
| npe | 30 (28%) | 30 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 2 (2%) | 2 | 0 |
| heisenbug | 74 (68%) | 74 | 0 |

Same tier as today: 109/109 (100%).

## Off-by-one (3)

brute force 5.9 [5294c 1040q 1f 1844s 0p], man-in-the-middle 5.5 [12099c 305q 1f 46s 0p], dictionary attack 4.9 [1756c 27q 0f 0s 0p]

## Null pointer exception (30)

Spectre 4.0* [6079c 79q 1f 0s 6p], rainbow table 3.6 [9627c 56q 0f 0s 0p], Meltdown 3.6 [4326c 19q 0f 0s 1p], timing attack 3.3 [2144c 34q 0f 0s 0p], known-plaintext attack 3.2 [3482c 0q 0f 0s 9p], chosen-plaintext attack 3.0 [789c 0q 0f 0s 13p], frequency analysis 3.0* [2350c 400q 0f 0s 0p], collision attack 3.0* [0c 0q 0f 0s 0p], POODLE 2.9 [1312c 74q 0f 0s 0p], downgrade attack 2.9 [624c 0q 0f 0s 0p], meet-in-the-middle attack 2.9 [0c 0q 0f 0s 0p], ciphertext-only attack 2.8 [189c 0q 0f 0s 4p], padding oracle attack 2.6 [2126c 19q 0f 0s 0p], chosen-ciphertext attack 2.6 [457c 0q 0f 0s 4p], bit-flipping attack 2.6 [244c 0q 0f 0s 1p], preimage attack 2.6 [0c 0q 0f 0s 0p], side-channel attack 2.6 [0c 0q 0f 0s 0p], length extension attack 2.5 [1325c 0q 0f 0s 0p], differential cryptanalysis 2.5 [995c 0q 0f 0s 0p], BREACH 2.4 [0c 11q 0f 0s 0p], Rowhammer 2.3 [2848c 0q 0f 0s 143p], cold boot attack 2.3 [2409c 0q 0f 0s 0p], oracle attack 2.2 [0c 0q 0f 0s 2p], random number generator attack 2.2 [485c 0q 0f 0s 0p], BEAST 2.2 [0c 0q 5f 0s 0p], CRIME 2.2 [1369c 0q 0f 0s 0p], Logjam 2.2 [0c 9q 6f 0s 1p], DROWN attack 2.2 [136c 0q 0f 0s 0p], FREAK 2.0 [120c 0q 0f 0s 0p], birthday attack 2.0* [4933c 58q 0f 0s 0p]

## Memory leak (0)



## Race condition (2)

evil maid attack 2.0 [1925c 0q 1f 0s 0p], Pollard's rho 1.7 [1713c 0q 0f 0s 0p]

## Heisenbug (74)

fault attack 1.8 [0c 0q 0f 0s 0p], cache attack 1.7 [0c 0q 0f 0s 0p], second-preimage attack 1.7 [0c 0q 0f 0s 0p], linear cryptanalysis 1.7 [333c 0q 0f 0s 0p], related-key attack 1.6 [164c 0q 0f 0s 0p], power analysis 1.6 [632c 0q 0f 0s 0p], baby-step giant-step 1.4 [0c 0q 0f 0s 0p], Sweet32 1.4 [0c 0q 0f 0s 6p], sandwich attack 1.4 [0c 0q 0f 0s 0p], Hellman time-memory tradeoff 1.4 [0c 0q 0f 0s 0p], triple handshake attack 1.3 [0c 0q 0f 0s 0p], time/memory/data tradeoff attack 1.3 [0c 0q 0f 0s 0p], correlation attack 1.3 [155c 0q 0f 0s 0p], small subgroup confinement attack 1.3 [46c 0q 0f 0s 0p], common modulus attack 1.3 [0c 0q 0f 0s 0p], Lucky Thirteen attack 1.3 [448c 0q 0f 0s 0p], Kasiski examination 1.2 [1029c 0q 0f 0s 0p], electromagnetic analysis 1.2 [0c 0q 0f 0s 0p], Flush+Reload 1.2 [0c 0q 0f 0s 0p], Wiener's attack 1.1 [533c 0q 0f 0s 0p], index calculus 1.1 [246c 0q 0f 0s 0p], chosen-prefix collision attack 1.1 [0c 0q 0f 0s 0p], boomerang attack 1.1 [102c 0q 0f 0s 0p], Fermat's factorization attack 1.1 [0c 0q 0f 0s 2p], invalid curve attack 1.0 [0c 0q 0f 0s 0p], acoustic cryptanalysis 1.0 [325c 0q 0f 0s 0p], slide attack 1.0 [93c 0q 0f 0s 0p], VMSCAPE attack 1.0 [0c 0q 0f 0s 8p], ROBOT attack 0.9 [0c 0q 0f 0s 0p], differential-linear attack 0.9 [24c 0q 0f 0s 0p], Pohlig-Hellman attack 0.9 [841c 0q 0f 0s 1p], interpolation attack 0.9 [28c 0q 0f 0s 0p], pre-play attack 0.9 [24c 0q 0f 0s 0p], Pollard's kangaroo 0.9 [0c 0q 0f 0s 0p], Terrapin attack 0.9 [0c 0q 0f 0s 0p], Håstad's broadcast attack 0.8 [0c 0q 0f 0s 0p], TAA attack 0.8 [0c 0q 0f 0s 0p], Prime+Probe 0.8 [0c 0q 0f 0s 0p], differential fault analysis 0.8 [188c 0q 0f 0s 0p], Fluhrer, Mantin and Shamir attack 0.8 [191c 0q 0f 0s 0p], biclique attack 0.8 [479c 0q 0f 0s 0p], Bleichenbacher's attack 0.8 [0c 0q 0f 0s 1p], rebound attack 0.8 [40c 0q 0f 0s 0p], Bellcore attack 0.8 [0c 0q 0f 0s 0p], known-key distinguishing attack 0.7 [74c 0q 0f 0s 0p], Hertzbleed 0.7 [115c 0q 0f 0s 5p], mod n cryptanalysis 0.7 [49c 0q 0f 0s 0p], cube attack 0.7 [29c 0q 0f 0s 0p], Evict+Time 0.7 [0c 0q 0f 0s 0p], BHI attack 0.7 [0c 0q 0f 0s 0p], partial-matching meet-in-the-middle attack 0.7 [0c 0q 0f 0s 0p], unknown key-share attack 0.6 [31c 0q 0f 0s 0p], Davies attack 0.6 [34c 0q 0f 0s 0p], integral cryptanalysis 0.6 [65c 0q 0f 0s 0p], MDS attack 0.6 [0c 0q 0f 0s 1p], black-bag cryptanalysis 0.6 [98c 0q 0f 0s 0p], higher-order differential cryptanalysis 0.6 [35c 0q 0f 0s 0p], truncated differential cryptanalysis 0.6 [38c 0q 0f 0s 0p], Joux multicollision attack 0.6 [0c 0q 0f 0s 0p], Coppersmith's attack 0.5 [1249c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
