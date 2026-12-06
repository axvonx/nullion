# Scoring: cpu-side-channel-attack (Name a CPU side-channel attack)

68 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (4%) | 3 | 0 |
| npe | 7 (10%) | 7 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 1 (1%) | 1 | 0 |
| heisenbug | 57 (84%) | 57 | 0 |

Same tier as today: 68/68 (100%).

## Off-by-one (3)

Spectre 5.0 [0c 79q 1f 0s 0p], Spectre-PHT 5.0* [0c 0q 0f 0s 0p], Meltdown 4.8 [4326c 19q 0f 0s 0p]

## Null pointer exception (7)

Spectre v1 4.3 [0c 0q 0f 0s 7p], Spectre v2 3.9 [0c 0q 0f 0s 8p], timing attack 3.8 [2144c 34q 0f 0s 152p], Rowhammer 2.4 [2848c 0q 0f 0s 143p], Flush+Reload 2.3 [0c 0q 0f 0s 0p], ZombieLoad 2.1 [0c 0q 0f 0s 0p], power analysis 2.0 [632c 31q 0f 0s 0p]

## Memory leak (0)



## Race condition (1)

Speculative Return Stack Overflow 0.6 [0c 0q 4f 1605s 0p]

## Heisenbug (57)

L1 Terminal Fault 2.0 [0c 0q 0f 0s 7p], Retbleed 1.9 [327c 0q 0f 0s 5p], Evict+Reload 1.8 [0c 0q 0f 0s 0p], Spectre-BHI 1.7 [0c 0q 0f 0s 0p], Evict+Time 1.7 [0c 0q 0f 0s 0p], Prime+Probe 1.6 [0c 0q 0f 0s 0p], Branch target injection 1.6 [0c 0q 0f 0s 0p], bounds check bypass 1.6 [0c 0q 0f 0s 0p], Microarchitectural Data Sampling 1.5 [0c 0q 0f 0s 1p], electromagnetic attack 1.4 [184c 0q 4f 0s 0p], ret2spec 1.4 [0c 0q 0f 0s 0p], Spectre v4 1.3 [0c 0q 0f 0s 1p], acoustic cryptanalysis 1.3 [325c 0q 0f 0s 0p], SGAxe 1.2 [0c 0q 0f 0s 2p], RIDL 1.2 [0c 0q 2f 0s 0p], Zenbleed 1.2 [0c 0q 0f 0s 2p], TLBleed 1.2 [14c 0q 0f 0s 0p], TSX Async Abort 1.2 [0c 0q 0f 0s 1p], PACMAN 1.2 [0c 0q 0f 0s 0p], GhostRace 1.1 [0c 0q 0f 0s 0p], MeltdownPrime 1.1 [0c 0q 0f 0s 0p], SpectreRSB 1.0 [0c 0q 0f 0s 0p], SMoTherSpectre 1.0 [0c 0q 0f 0s 0p], Flush+Flush 1.0 [0c 0q 0f 0s 0p], Spoiler 1.0* [204c 0q 0f 0s 0p], Meltdown-GP 1.0* [0c 0q 0f 0s 0p], Hertzbleed 1.0 [115c 0q 0f 0s 5p], Indirector 0.9 [0c 0q 0f 0s 0p], CacheOut 0.9 [0c 0q 0f 0s 0p], Branch History Injection 0.9 [0c 0q 0f 0s 0p], Load Value Injection 0.9 [36c 0q 0f 0s 0p], SpectrePrime 0.9 [0c 0q 0f 0s 0p], Plundervolt 0.9 [0c 0q 0f 0s 4p], GoFetch 0.9 [0c 0q 1f 0s 5p], Indirect Target Selection 0.8 [0c 0q 0f 0s 0p], BranchScope 0.8 [0c 0q 0f 0s 0p], Gather Data Sampling 0.8 [301c 0q 0f 0s 0p], SQUIP 0.8 [0c 0q 0f 0s 0p], Collide+Power 0.8 [0c 0q 0f 0s 0p], TikTag 0.8 [0c 0q 0f 0s 2p], PortSmash 0.8 [0c 0q 0f 0s 0p], Lazy FP 0.7 [90c 0q 0f 0s 2p], Fallout 0.7 [0c 0q 1f 0s 0p], Special Register Buffer Data Sampling 0.7 [0c 0q 0f 0s 2p], Processor MMIO Stale Data 0.7 [0c 0q 0f 0s 1p], Phantom 0.6 [0c 0q 2f 0s 0p], SWAPGS attack 0.6 [136c 0q 0f 0s 0p], Prime+Abort 0.6 [0c 0q 0f 0s 0p], Transient Scheduler Attacks 0.5 [0c 0q 0f 0s 5p], VMSCAPE 0.5 [0c 0q 0f 0s 8p], Branch Privilege Injection 0.5 [0c 0q 0f 0s 0p], Register File Data Sampling 0.5 [0c 0q 6f 0s 0p], PLATYPUS 0.5 [0c 0q 4f 0s 0p], cross-thread-rsb 0.4 [0c 0q 0f 0s 0p], Training Solo 0.3 [0c 0q 0f 0s 0p], Augury 0.3 [0c 0q 0f 0s 0p], Meltdown-NM 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
