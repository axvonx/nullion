# Scoring: cpu-side-channel-attack (Name a CPU side-channel attack)

149 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (2%) | 3 | 0 |
| npe | 9 (6%) | 9 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 2 (1%) | 3 | 0 |
| heisenbug | 134 (90%) | 133 | 0 |

Same tier as today: 148/149 (99%).

## Off-by-one (3)

Spectre 5.0 [0c 79q 1f 0s 0p], Spectre-PHT 5.0* [0c 0q 0f 0s 0p], Meltdown 4.8 [4326c 19q 2f 0s 0p]

## Null pointer exception (9)

Spectre v1 4.3 [0c 0q 0f 0s 7p], Spectre v2 3.9 [0c 0q 0f 0s 8p], timing attack 3.8 [2144c 34q 0f 0s 152p], Kocher timing attack 2.7 [0c 0q 0f 0s 0p], Rowhammer 2.4 [2848c 0q 0f 0s 143p], Flush+Reload 2.3 [0c 0q 0f 0s 0p], ZombieLoad 2.1 [0c 0q 0f 0s 0p], MDS attacks 2.1 [0c 0q 0f 0s 1p], power analysis 2.0 [632c 31q 0f 0s 0p]

## Memory leak (1)

NetCAT 0.2 [0c 1613q 0f 0s 0p]

## Race condition (2)

Speculative Return Stack Overflow 0.6 [0c 0q 4f 1605s 0p], Medusa 0.3 [0c 13q 0f 0s 0p]

## Heisenbug (134)

Speculative Store Bypass (CVE-2018-3639) 2.0 [0c 0q 0f 0s 0p], L1 Terminal Fault 2.0 [0c 0q 0f 0s 7p], Retbleed 1.9 [327c 0q 0f 0s 5p], Evict+Reload 1.8 [0c 0q 0f 0s 0p], Bernstein's AES cache-timing attack 1.8 [0c 0q 0f 0s 0p], Spectre-BHI 1.7 [0c 0q 0f 0s 0p], Evict+Time 1.7 [0c 0q 0f 0s 0p], Spectre v3a 1.7 [0c 0q 0f 0s 0p], Prime+Probe 1.6 [0c 0q 0f 0s 0p], Branch target injection 1.6 [0c 0q 0f 0s 0p], bounds check bypass 1.6 [0c 0q 0f 0s 0p], ÆPIC Leak 1.6 [0c 0q 0f 0s 1p], Microarchitectural Data Sampling 1.5 [0c 0q 0f 0s 1p], Load+Reload 1.5 [0c 0q 0f 0s 0p], electromagnetic attack 1.4 [184c 0q 4f 0s 0p], Bounds Check Bypass Store (CVE-2018-3693) 1.4 [0c 0q 0f 0s 0p], ret2spec 1.4 [0c 0q 0f 0s 0p], Flush+Prefetch 1.4 [0c 0q 0f 0s 0p], Prefetch+Reload 1.4 [0c 0q 0f 0s 0p], Spectre v4 1.3 [0c 0q 0f 0s 1p], acoustic cryptanalysis 1.3 [325c 0q 0f 0s 0p], SGAxe 1.2 [0c 0q 0f 0s 2p], RIDL 1.2 [0c 0q 2f 0s 0p], SpectreRSB (CVE-2018-15572) 1.2 [0c 0q 0f 0s 0p], Template attack 1.2 [0c 0q 0f 0s 0p], Simple Branch Prediction Analysis 1.2 [0c 0q 0f 0s 0p], MDSUM (CVE-2019-11091) 1.2 [0c 0q 0f 0s 0p], Zenbleed 1.2 [0c 0q 0f 0s 2p], Cache Template Attacks 1.2 [0c 0q 0f 0s 0p], TLBleed 1.2 [14c 0q 0f 0s 0p], TSX Async Abort 1.2 [0c 0q 0f 0s 1p], PACMAN 1.2 [0c 0q 0f 0s 0p], CacheQuote 1.2 [0c 0q 0f 0s 0p], Correlation power analysis 1.2 [0c 0q 0f 0s 0p], DrK 1.1 [0c 0q 0f 0s 0p], CacheBleed 1.1 [0c 0q 0f 0s 0p], GhostRace 1.1 [0c 0q 0f 0s 0p], DRAMA 1.1 [0c 0q 0f 0s 0p], MeltdownPrime 1.1 [0c 0q 0f 0s 0p], CIPHERLEAKS 1.1 [0c 0q 0f 0s 0p], SpectreRSB 1.0 [0c 0q 0f 0s 0p], Software Grand Exposure 1.0 [0c 0q 0f 0s 0p], SMoTherSpectre 1.0 [0c 0q 0f 0s 0p], Flush+Flush 1.0 [0c 0q 0f 0s 0p], Speculative interference attack 1.0 [0c 0q 0f 0s 0p], Spoiler 1.0* [204c 0q 0f 0s 0p], Meltdown-GP 1.0* [0c 0q 0f 0s 0p], CacheZoom 1.0 [0c 0q 0f 0s 0p], Reload+Refresh 1.0* [0c 0q 0f 0s 0p], Hertzbleed 1.0 [115c 0q 0f 0s 5p], Indirector 0.9 [0c 0q 0f 0s 0p], Leaky Way 0.9 [0c 0q 0f 0s 0p], CacheOut 0.9 [0c 0q 0f 0s 0p], Branch History Injection 0.9 [0c 0q 0f 0s 0p], Collide+Probe 0.9 [0c 0q 0f 0s 0p], SgxPectre 0.9 [0c 0q 0f 0s 0p], TSX Asynchronous Abort (TAA) 0.9 [0c 0q 0f 0s 0p], Load Value Injection 0.9 [36c 0q 0f 0s 0p], SpectrePrime 0.9 [0c 0q 0f 0s 0p], Plundervolt 0.9 [0c 0q 0f 0s 4p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
