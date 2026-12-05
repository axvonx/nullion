# Name a CPU side-channel attack
id: cpu-side-channel-attack · domain: hardware-security-history · status: approved
> a named attack that infers secret data from CPU microarchitectural behaviour such as timing, caches or power, as described in papers or disclosures.

## Off-by-one
- Spectre (auto)
- Meltdown | Rogue Data Cache Load (auto)
- Spectre-PHT (auto)

## Null pointer exception
- Flush+Reload | Flush and Reload (auto)
- Rowhammer (auto)
- timing attack | cache timing attack (auto)
- power analysis | DPA | differential power analysis | SPA (auto)
- ZombieLoad (auto)
- Spectre v1 (auto)
- Spectre v2 (auto)

## Race condition
- Speculative Return Stack Overflow | SRSO | Inception (auto)

## Heisenbug
- VMSCAPE (auto)
- Augury (auto)
- SWAPGS attack | SWAPGS (auto)
- SMoTherSpectre (auto)
- Branch Privilege Injection (auto)
- Training Solo (auto)
- Phantom (auto)
- Prime+Abort (auto)
- ret2spec (auto)
- MeltdownPrime (auto)
- SpectrePrime (auto)
- Prime+Probe | Prime and Probe (auto)
- Plundervolt (auto)
- acoustic cryptanalysis | acoustic side-channel (auto)
- electromagnetic attack | EM side-channel | TEMPEST (auto)
- GhostRace (auto)
- Gather Data Sampling | Downfall | GDS (auto)
- TSX Async Abort | TAA | TSX Asynchronous Abort (auto)
- Processor MMIO Stale Data | MMIO Stale Data (auto)
- Register File Data Sampling | RFDS | reg-file-data-sampling (auto)
- Indirect Target Selection | ITS (auto)
- RIDL | Rogue In-Flight Data Load (auto)
- Fallout | Microarchitectural Store Buffer Data Sampling | MSBDS (auto)
- CacheOut (auto)
- SGAxe (auto)
- Load Value Injection | LVI (auto)
- Branch History Injection (auto)
- Retbleed (auto)
- SpectreRSB (auto)
- BranchScope (auto)
- Flush+Flush | Flush and Flush (auto)
- Evict+Reload (auto)
- Evict+Time | Evict and Time (auto)
- Hertzbleed (auto)
- Zenbleed (auto)
- GoFetch (auto)
- TLBleed (auto)
- PLATYPUS (auto)
- Spectre v4 | Speculative store bypass | SSB (auto)
- Branch target injection | BTI (auto)
- bounds check bypass | BCB (auto)
- Microarchitectural Data Sampling | MDS (auto)
- Spoiler (auto)
- cross-thread-rsb | Cross-thread Return Address Predictions (auto)
- Lazy FP | Lazy FP state restore (auto)
- SQUIP (auto)
- Indirector (auto)
- Spectre-BHI (auto)
- L1 Terminal Fault | L1TF | Foreshadow | Foreshadow-NG (OS) | Foreshadow-OS | Foreshadow-NG (VMM) | Foreshadow-VMM (auto)
  note: Foreshadow — the first speculative-execution leak people name after Spectre and Meltdown.
- Transient Scheduler Attacks (auto)
- Meltdown-GP (auto)
- TikTag (auto)
- Meltdown-NM (auto)
- PortSmash (auto)
- PACMAN (auto)
- Special Register Buffer Data Sampling | SRBDS | CrossTalk (auto)
- Collide+Power (auto)
  note: Leaks secrets across cores by measuring power-draw differences when cache lines collide.

## Bit Flip
- NetSpectre
  note: NetSpectre (Schwarz et al., 2018) was a fully remote Spectre attack over the network, with no attacker code on the victim, leaking about 15 bits per hour through a cache channel and about 60 bits per hour through an AVX-timing channel.

## Inbox
- Meltdown-PK and Meltdown-BND (suggested: leak)
- Spectre-BTB-SA-IP and Spectre-BTB-SA-OP (suggested: heisenbug)
- SLAM (suggested: race)
- Spectre-LAM | Spectre based on Linear Address Masking (suggested: race)
- LoongLeak (suggested: heisenbug)
