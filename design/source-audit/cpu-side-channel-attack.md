# Source audit: cpu-side-channel-attack (Name a CPU side-channel attack)

Status approved, 59 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Shared-cache timing (Flush/Evict/Prime+Probe family) · ~8 in bank · 5 verified missing

Missing: Flush+Prefetch, Prime+Scope, Reload+Refresh, Take A Way, CacheBleed

- ✓ wiki `Category:Side-channel attacks`: 31 entries, 17 already in the bank, 14 new. New: Cold boot attack, Cross site leaks, DMA attack, Differential fault analysis, Hardware security bug, Kernel page table isolation, Lazy FP state restore, Lucky Thirteen attack, Pass the hash, SWAPGS
- ✓ local `refs/wikipedia-lists/Transient_execution_CPU_vulnerability.json`: a file (90283 bytes) naming 0 of the missing: needs an extract regex to harvest

## Remote and browser-delivered microarchitectural attacks · ~1 in bank · 4 verified missing

Missing: NetCAT, Nethammer, Throwhammer, Rowhammer.js

- ✓ wiki `Category:Side-channel attacks`: 31 entries, 17 already in the bank, 14 new. New: Cold boot attack, Cross site leaks, DMA attack, Differential fault analysis, Hardware security bug, Kernel page table isolation, Lazy FP state restore, Lucky Thirteen attack, Pass the hash, SWAPGS
- ✓ local `refs/capec.xml`: a file (3849998 bytes) naming 1 of the missing (NetCAT): needs an extract regex to harvest

## Power, EM, acoustic and other physical-emanation analysis · ~6 in bank · 3 verified missing

Missing: Simple power analysis, Correlation power analysis, Template attack

- ✓ wiki `Category:Side-channel attacks`: 31 entries, 17 already in the bank, 14 new. New: Cold boot attack, Cross site leaks, DMA attack, Differential fault analysis, Hardware security bug, Kernel page table isolation, Lazy FP state restore, Lucky Thirteen attack, Pass the hash, SWAPGS
- ✓ wiki `Category:Cryptographic attacks`: 142 entries, 8 already in the bank, 134 new. New: 3 subset meet in the middle attack, Adaptive chosen ciphertext attack, Adversary, Aircrack ng, Attack model, BREACH, Banburismus, Biclique attack, Birthday attack, Bit flipping attack

## Fault injection and physical DRAM disturbance (Rowhammer, voltage/clock glitching) · ~2 in bank · 3 verified missing

Missing: RowPress, CLKSCREW, V0LTpwn

- ✓ local `refs/capec.xml`: a file (3849998 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ wiki `Category:Side-channel attacks`: 31 entries, 17 already in the bank, 14 new. New: Cold boot attack, Cross site leaks, DMA attack, Differential fault analysis, Hardware security bug, Kernel page table isolation, Lazy FP state restore, Lucky Thirteen attack, Pass the hash, SWAPGS

## Spectre-class speculative execution via branch predictor poisoning · ~20 in bank · 2 verified missing

Missing: Branch Type Confusion, Transient Scheduler Attacks

- ✓ local `refs/wikipedia-lists/Transient_execution_CPU_vulnerability.json`: a file (90283 bytes) naming 2 of the missing (Branch Type Confusion, Transient Scheduler Attacks): needs an extract regex to harvest
- ✓ wiki `Category:Transient execution CPU vulnerabilities`: 14 entries, 9 already in the bank, 5 new. New: Kernel page table isolation, Lazy FP state restore, SWAPGS, Spoiler, Transient execution CPU vulnerability
- ✓ github `torvalds/linux Documentation/admin-guide/hw-vuln`: 18 entries, 11 already in the bank, 7 new. New: attack vector controls, core scheduling, cross thread rsb, l1d flush, multihit, old microcode, rsb

## Meltdown-class out-of-order faulting loads (rogue data cache load) · ~3 in bank · 2 verified missing

Missing: Rogue System Register Read, Meltdown-BR

- ✓ local `refs/wikipedia-lists/Transient_execution_CPU_vulnerability.json`: a file (90283 bytes) naming 1 of the missing (Rogue System Register Read): needs an extract regex to harvest
- ✓ github `torvalds/linux Documentation/admin-guide/hw-vuln`: 18 entries, 11 already in the bank, 7 new. New: attack vector controls, core scheduling, cross thread rsb, l1d flush, multihit, old microcode, rsb

## Microarchitectural buffer sampling (MDS family and stale-data leaks) · ~12 in bank · 2 verified missing

Missing: Snoop-Assisted L1 Data Sampling, AEPIC Leak

- ✓ github `torvalds/linux Documentation/admin-guide/hw-vuln`: 18 entries, 11 already in the bank, 7 new. New: attack vector controls, core scheduling, cross thread rsb, l1d flush, multihit, old microcode, rsb
- ✓ local `refs/wikipedia-lists/Transient_execution_CPU_vulnerability.json`: a file (90283 bytes) naming 0 of the missing: needs an extract regex to harvest

## Timing and resource-contention side channels (ports, TLB, shared memory) · ~4 in bank · 2 verified missing

Missing: DRAMA, MemJam

- ✓ wiki `Category:Side-channel attacks`: 31 entries, 17 already in the bank, 14 new. New: Cold boot attack, Cross site leaks, DMA attack, Differential fault analysis, Hardware security bug, Kernel page table isolation, Lazy FP state restore, Lucky Thirteen attack, Pass the hash, SWAPGS
- ✓ local `refs/wikipedia-lists/Transient_execution_CPU_vulnerability.json`: a file (90283 bytes) naming 0 of the missing: needs an extract regex to harvest

## Non-speculative branch-predictor and prefetcher state side channels · ~3 in bank · 2 verified missing

Missing: Jump Over ASLR, Branch Shadowing

- ✓ wiki `Category:Side-channel attacks`: 31 entries, 17 already in the bank, 14 new. New: Cold boot attack, Cross site leaks, DMA attack, Differential fault analysis, Hardware security bug, Kernel page table isolation, Lazy FP state restore, Lucky Thirteen attack, Pass the hash, SWAPGS
- ✓ local `refs/wikipedia-lists/Transient_execution_CPU_vulnerability.json`: a file (90283 bytes) naming 0 of the missing: needs an extract regex to harvest
