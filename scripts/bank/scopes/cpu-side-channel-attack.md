# Scope: Name a CPU side-channel attack
id: cpu-side-channel-attack · by: claude (draft: the owner may veto any line)
source kinds: papers

A named attack in which a process, VM or enclave recovers secret data by observing how the CPU behaves: how long an operation takes, which cache lines or predictor entries change, how execution units contend, or how much power and frequency the chip draws. It covers attacks on any CPU architecture (x86, ARM, POWER, RISC-V) as described in a paper, conference talk or vendor disclosure. Transient-execution attacks count because they leak through the same microarchitectural channels.

## Sub-kinds
- cache timing: Flush+Reload, Prime+Probe, Evict+Time, FLUSH+FLUSH, Bernstein's AES cache-timing attack
- transient execution: Spectre, Meltdown, Foreshadow (L1 Terminal Fault), ZombieLoad, RIDL, Fallout, Downfall (GDS)
- branch predictor: BranchScope, Spectre v2 (Branch Target Injection), Jump Over ASLR
- execution-unit contention: PortSmash, SMoTher Spectre
- TLB and DRAM timing: TLBleed, DRAMA
- power analysis: Collide+Power, differential power analysis (DPA) against CPUs and crypto cores
- power and frequency: Hertzbleed

## Main sources
- Side-channel attacks: enumerates side-channel attack articles (14 names new to the bank)
- torvalds/linux/Documentation/admin-guide/hw-vuln: kernel docs for named CPU vulnerabilities (7 names new to the bank)
- Transient execution CPU vulnerabilities: enumerates transient-execution attack articles (5 names new to the bank)

## In
- Named attacks on CPUs of any architecture, current or historical, described in papers, talks or vendor disclosures.
- Attacks that combine a microarchitectural channel with a transient-execution or speculation primitive, such as Spectre variants.
- Attacks named by the family name a paper or disclosure uses (for example, "Foreshadow" for the L1TF line of attacks).

## Out
- Rowhammer and voltage-fault attacks (Plundervolt, voltage glitching): they inject faults and do not infer secrets from observed behaviour.
- Defences and mitigations (retpoline, KPTI, constant-time coding, microcode updates).
- Detection, analysis and testing tools (spectre-meltdown-checker, ctgrind, Microwalk).
- CVE identifiers, microcode revision numbers and vendor advisory names without an attack name.
- Side channels outside the CPU: network traffic analysis, padding oracles, acoustic or electromagnetic leakage from keyboards, displays and other peripherals.
- Generic phrases such as "speculative execution vulnerability" with no named attack.

## Examples
- off-by-one: Flush+Reload
- npe: Prime+Probe
- leak: Spectre
- race: ZombieLoad
- heisenbug: Hertzbleed
