# Name a CPU side-channel attack
id: cpu-side-channel-attack · domain: hardware-security-history · status: approved
> a named attack that infers secret data from CPU microarchitectural behaviour such as timing, caches or power, as described in papers or disclosures.

## Off-by-one
- Spectre | Spectre (CVE-2017-5753, variant 1) | CVE-2017-5753 | Spectre variant 1 | Spectre-PHT-CA-OP | Spectre vulnerability | GPZ V1 | GPZ Variant 1 | Google Project Zero Variant 1 | Spectre bug (auto)
- Meltdown | Rogue Data Cache Load | Meltdown (CVE-2017-5754) | CVE-2017-5754 | Meltdown v3 | Meltdown vulnerability | GPZ V3 | GPZ Variant 3 | Google Project Zero Variant 3 | Spectre3.0 | Meltdown bug | RDCL (auto)
- Spectre-PHT (auto)

## Null pointer exception
- Flush+Reload | Flush and Reload (auto)
- Rowhammer | Row hammering | Row hammer effect (auto)
- timing attack | cache timing attack | timing-channel attack (auto)
- power analysis | DPA | differential power analysis | SPA | Simple Power Analysis (auto)
- ZombieLoad | ZombieLoad (CVE-2018-12130) | CVE-2018-12130 (auto)
- Spectre v1 (auto)
- Spectre v2 (auto)

## Memory leak
- Speculative Store Bypass (CVE-2018-3639) | CVE-2018-3639 (auto)
- TSX Asynchronous Abort (TAA) | CVE-2019-11135 (auto)
- Kocher timing attack | Kocher (auto)
- Speculative buffer overflows | Kiriansky and Waldspurger (auto)
- MDS attacks (auto)

## Race condition
- Speculative Return Stack Overflow | SRSO | Inception (auto)
- SLAM (auto)
- Spectre-LAM | Spectre based on Linear Address Masking (auto)
- Software Grand Exposure | Brasser et al (auto)
- MDSUM (CVE-2019-11091) | CVE-2019-11091 (auto)
- Dedup Est Machina | Bosman et al (auto)

## Heisenbug
- VMSCAPE (auto)
- Augury (auto)
- SWAPGS attack | SWAPGS | CVE-2019-1125 (auto)
- SMoTherSpectre (auto)
- Branch Privilege Injection | CVE-2024-45332 (auto)
- Training Solo (auto)
- Phantom (auto)
- Prime+Abort (auto)
- ret2spec (auto)
- MeltdownPrime (auto)
- SpectrePrime (auto)
- Prime+Probe | Prime and Probe (auto)
- Plundervolt (auto)
- acoustic cryptanalysis | acoustic side-channel (auto)
- electromagnetic attack | EM side-channel | TEMPEST | EMA (auto)
- GhostRace (auto)
- Gather Data Sampling | Downfall | GDS | CVE-2022-40982 (auto)
- TSX Async Abort | TAA | TSX Asynchronous Abort (auto)
- Processor MMIO Stale Data | MMIO Stale Data (auto)
- Register File Data Sampling | RFDS | reg-file-data-sampling (auto)
- Indirect Target Selection | ITS | CVE-2024-28956 (auto)
- RIDL | Rogue In-Flight Data Load | RIDL (CVE-2018-12127) | CVE-2018-12127 (auto)
- Fallout | Microarchitectural Store Buffer Data Sampling | MSBDS | Fallout (CVE-2018-12126) | CVE-2018-12126 (auto)
- CacheOut | L1D Eviction Sampling | CVE-2020-0549 | L1DES (auto)
- SGAxe (auto)
- Load Value Injection | LVI | CVE-2020-0551 (auto)
- Branch History Injection (auto)
- Retbleed | CVE-2022-29901 | CVE-2022-29900 | CVE-2022-28693 (auto)
- SpectreRSB (auto)
- BranchScope | CVE-2018-9056 (auto)
- Flush+Flush | Flush and Flush (auto)
- Evict+Reload (auto)
- Evict+Time | Evict and Time (auto)
- Hertzbleed | CVE-2022-24436 (auto)
- Zenbleed | CVE-2023-20593 (auto)
- GoFetch (auto)
- TLBleed (auto)
- PLATYPUS (auto)
- Spectre v4 | Speculative store bypass | SSB (auto)
- Branch target injection | BTI (auto)
- bounds check bypass | BCB (auto)
- Microarchitectural Data Sampling | MDS (auto)
- Spoiler (auto)
- cross-thread-rsb | Cross-thread Return Address Predictions (auto)
- Lazy FP | Lazy FP state restore | Lazy FPU state leak (auto)
- SQUIP (auto)
- Indirector (auto)
- Spectre-BHI (auto)
- L1 Terminal Fault | L1TF | Foreshadow | Foreshadow-NG (OS) | Foreshadow-OS | Foreshadow-NG (VMM) | Foreshadow-VMM | L1 Terminal Fault (CVE-2018-3620) | CVE-2018-3620 | L1 Terminal Fault VMM (CVE-2018-3646) | CVE-2018-3646 | Foreshadow-NG (auto)
  note: Foreshadow — the first speculative-execution leak people name after Spectre and Meltdown.
- Transient Scheduler Attacks | TSA (auto)
- Meltdown-GP (auto)
- TikTag (auto)
- Meltdown-NM (auto)
- PortSmash | PortSmash (CVE-2018-5407) | CVE-2018-5407 (auto)
- PACMAN (auto)
- Special Register Buffer Data Sampling | SRBDS | CrossTalk (auto)
- Collide+Power (auto)
  note: Leaks secrets across cores by measuring power-draw differences when cache lines collide.
- SpectreRSB (CVE-2018-15572) | CVE-2018-15572 (auto)
- LazyFP (CVE-2018-3665) | CVE-2018-3665 (auto)
- Bounds Check Bypass Store (CVE-2018-3693) | CVE-2018-3693 (auto)
- Native BHI (auto)

## Bit Flip
- NetSpectre
  note: NetSpectre (Schwarz et al., 2018) was a fully remote Spectre attack over the network, with no attacker code on the victim, leaking about 15 bits per hour through a cache channel and about 60 bits per hour through an AVX-timing channel.

## Inbox
- LoongLeak (suggested: heisenbug)
- Spectre (CVE-2017-5715, variant 2) | CVE-2017-5715 (suggested: leak)
- Osvik-Shamir-Tromer attack | Osvik et al (suggested: leak)
- RSA-PAD (suggested: heisenbug)
- Spectre variant 2 (suggested: leak)
