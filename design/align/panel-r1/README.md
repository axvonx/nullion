# Align, Phase 0 (panel-r1): does each definition match what the player sees?

Read-only (`scripts/bank/align.py`, `docs/category-card.md`). Per category: the probes the matcher rejects, classed by two J_text calls (prompt + subtitle) and two J_card calls (the scope spec). **gap**: the definition says in, the bank lacks it. **misaligned**: the player's text says in, the definition says out. **excluded**: both out (cost 2+ = both reader families named it unprompted, or a player missed it). **split**: a judge flipped or the views half-disagree.

Totals over 16 categories: 83 gap, 50 misaligned, 193 excluded, 89 split, 7 junk.

| Category | Subtitle | Probes | Misaligned | Gap | Split | Excluded (cost 2+) |
|---|---|---|---|---|---|---|
| microprocessor | yes | 78 | 14 | 2 | 5 | 42 (4) |
| linux-kernel-thread | yes | 39 | 10 | 0 | 4 | 2 (0) |
| linux-boot-parameter | yes | 48 | 8 | 14 | 6 | 4 (1) |
| video-game-console-1990s | yes | 38 | 5 | 0 | 3 | 7 (1) |
| fuzzer | yes | 33 | 4 | 1 | 7 | 3 (2) |
| consensus-protocol | yes | 37 | 3 | 0 | 1 | 15 (6) |
| software-metric | yes | 47 | 2 | 5 | 5 | 0 (0) |
| cryptographic-hardness-assumption | yes | 46 | 2 | 0 | 6 | 6 (0) |
| software-failure | yes | 97 | 1 | 22 | 16 | 33 (0) |
| it-outage | yes | 90 | 1 | 17 | 22 | 29 (0) |
| graphics-card | yes | 45 | 0 | 18 | 1 | 2 (0) |
| lossless-compression-algorithm | yes | 34 | 0 | 2 | 2 | 8 (4) |
| bootloader | yes | 35 | 0 | 1 | 2 | 7 (1) |
| turing-award-winner | no | 47 | 0 | 1 | 0 | 4 (1) |
| web-attack | yes | 36 | 0 | 0 | 6 | 14 (8) |
| debugger | yes | 36 | 0 | 0 | 3 | 17 (4) |

## Per category

### microprocessor: Name a microprocessor · *A specific chip, not a brand like Ryzen or an architecture like x86*
- **misaligned**: ATmega328 («Microcontrollers, single-board computers and SoC marketing n»); Apple M1 («SoC marketing names»); Apple M2 («SoC marketing names»); Intel Core i5-11600K («Part numbers, SKUs and steppings»); Intel Core i5-13600K («Part numbers, SKUs and steppings»); Intel Core i5-7600K («Part numbers, SKUs and steppings»); Intel Core i7-11700K («Part numbers, SKUs and steppings»); Intel Core i7-12700K («Part numbers, SKUs and steppings»); Intel Core i7-13700K («Part numbers, SKUs and steppings»); Intel Core i7-7700K («Part numbers, SKUs and steppings»); Intel Core i9-11900K («Part numbers, SKUs and steppings»); Intel Core i9-13900K («Part numbers, SKUs and steppings»); M1 («SoC marketing names»); Raspberry Pi RP2040 («Microcontrollers, single-board computers and SoC marketing n»)
- **gap**: AMD Athlon 64 («A chip or design by its model name or family name»); ARM Cortex-A72 («Modern named designs and microarchitectures»)
- excluded, cost 2+: Pentium, PowerPC, RISC-V, x86

### linux-kernel-thread: Name a Linux kernel thread · *Kernel threads only, not user-space daemons like systemd*
- **misaligned**: acpi_thermal_pm («Mechanisms that do not name a thread»); cpuhp/0 («Per-instance names»); irq/9-acpi («Per-instance names: ... irq/9-acpi»); jbd2/sda1-8 («Per-instance names: ... jbd2/sda1-8»); kcompactd0 («Named by family, not by its per-CPU or per-node copy»); ksoftirqd/0 («Named by family, not by its per-CPU or per-node copy»); kswapd0 («Named by family, not by its per-CPU or per-node copy»); kworker/0:1 («Per-instance names: kworker/0:1»); migration/0 («Per-instance names: ... migration/0»); watchdog/0 («Per-instance names»)

### linux-boot-parameter: Name a Linux kernel boot parameter · *Kernel's own options, not GRUB or bootloader settings like splash*
- **misaligned**: console=tty0 («The bare keyword counts even when the docs give it only with»); console=ttyS0 («The bare keyword counts even when the docs give it only with»); init=/bin/bash («root and init: ... init»); init=/sbin/init («root and init: ... init»); isolcpus=1-3 («CPUs and scheduling: ... isolcpus»); nohz_full=1-7 («CPUs and scheduling: ... nohz_full»); root=/dev/sda1 («The bare keyword counts even when the docs give it only with»); root=UUID= («The bare keyword counts even when the docs give it only with»)
- **gap**: apparmor=0 («The bare keyword counts even when the docs give it only with»); audit=0 («security modules and audit: ... audit»); hugepages=512 («The bare keyword counts even when the docs give it only with»); intel_iommu=on («devices and buses: intel_iommu»); loglevel=7 («console and early output: ... loglevel»); maxcpus=1 («CPUs and scheduling: maxcpus»); mem=2G («memory: mem»); nosmp («Any parameter the kernel's own documentation names»); panic=10 («Any parameter the kernel's own documentation names»); pci=noacpi («devices and buses: ... pci»); selinux=0 («security modules and audit: selinux»); single («Any parameter the kernel's own documentation names»); transparent_hugepage=never («security modules ... transparent_hugepage»); vga= («Any parameter the kernel's own documentation names»)
- excluded, cost 2+: splash

### video-game-console-1990s: Name a video game console from the 1990s · *A specific console, handhelds included, not a brand or add-on*
- **misaligned**: Game Boy («first released (in any market) between 1990 and 1999»); Game Boy Pocket («Model revisions and hardware variants»); Genesis («first released (in any market) between 1990 and 1999»); Mega Drive («first released (in any market) between 1990 and 1999»); Sega Genesis («first released (in any market) between 1990 and 1999»)
- excluded, cost 2+: Sega CD

### fuzzer: Name a fuzzer · *Not web proxies or scanners like Burp Suite or OWASP ZAP*
- **misaligned**: ClusterFuzz («Fuzzing services and infrastructure (OSS-Fuzz, ClusterFuzz)»); OSS-Fuzz («Fuzzing services and infrastructure (OSS-Fuzz, ClusterFuzz)»); fuzz tester («A player may name a fuzzer by its tool name or its project n»); fuzzing tool («A player may name a fuzzer by its tool name or its project n»)
- **gap**: Echidna («Named fuzzers as tools, frameworks or research systems»)
- excluded, cost 2+: Burp Intruder, KLEE

### consensus-protocol: Name a consensus protocol · *A named protocol, not proof of work or two-phase commit*
- **misaligned**: PoS («proof of stake»); Proof of Authority («Mechanisms and properties rather than protocols»); Proof of Stake («proof of stake»)
- excluded, cost 2+: 2PC, Byzantine Fault Tolerance, PoW, Proof of Work, Three-phase commit, Two-phase commit

### software-metric: Name a software metric · *Software engineering measures, not game stats like FPS or ping*
- **misaligned**: complexity («Generic words that are not named metrics»); open issues («Generic words that are not named metrics: "test count", "com»)
- **gap**: CK metrics («Named metrics from standard literature (... Chidamber–Kemere»); FP («by its name or its established abbreviation»); bugs per KLOC («A quantitative or named measure»); change failure rate («DORA metrics»); depth of inheritance («a specific metric by its name»)

### cryptographic-hardness-assumption: Name a cryptographic hardness assumption · *A hard problem a proof relies on, not P≠NP or one-way functions*
- **misaligned**: lattice problems («generic phrases with no name»); pairing-based assumptions («pairing-based: bilinear DH (BDH)»)

### software-failure: Name a software failure · *A named incident or disaster, not outages or general bug types*
- **misaligned**: CrowdStrike («CrowdStrike 2024 update outage»)
- **gap**: AT&T 1990 («with a documented story»); Apollo 11 1202 alarm («known by a nickname or a single incident»); Ariane 5 explosion («a named accident»); Denver airport baggage system («Failures of historical or current systems, in any domain»); Denver baggage («Failures of historical or current systems, in any domain»); Healthcare.gov crash («with a documented story»); Intel FDIV («the Pentium FDIV bug»); Knight Capital glitch («Knight Capital's 2012 trading loss»); Log4j («Named vulnerabilities that became a failure»); NASA Mars Polar Lander («a named accident»); Northeast blackout («Failures of historical or current systems, in any domain»); Patriot missile («named computing errors»); Patriot missile failure («the Patriot missile Dhahran failure»); Pentium FDIV («the Pentium FDIV bug»); Post Office Horizon («Failures of historical or current systems, in any domain»); Spectre bug («a hardware flaw that software exposed»); Therac («named incidents»); Y2038 («named defects»); Y2K38 («named defects»); Zune leap year («a named defect»); left-pad («named incidents»); the 2038 problem («named defects»)

### it-outage: Name a famous IT outage · *One specific incident, not a data breach, blackout or shutdown*
- **misaligned**: Sun Microsystems outage («a specific, named incident»)
- **gap**: AT&T outage («only the most famous one also answers to the bare company na»); AT&T outage 1990 («1990 AT&T long-distance crash»); Azure Front Door outage («a cloud, CDN or DNS provider failing»); British Airways («only the most famous one also answers to the bare company na»); Cloudflare down («each is its own answer with its year»); Dyn DNS attack («2016 Dyn DDoS (Mirai)»); Facebook BGP («2021 Facebook outage (BGP)»); Facebook down 2021 («2021 Facebook outage (BGP)»); GitHub outage («each is its own answer with its year»); GitLab outage («2017 GitLab database deletion»); Google Gmail outage («platforms and apps»); Healthcare.gov crash («launch and sale overloads»); OVHcloud fire («a cloud, CDN or DNS provider failing»); Sony PSN hack («remembered for the theft»); Southwest Airlines («only the most famous one also answers to the bare company na»); Ticketmaster Taylor Swift crash («a launch or sale melting under its own traffic»); Verizon outage («a computer system or online service people rely on went down»)

### graphics-card: Name a graphics card · *Product or series name, not a chip design or a company*
- **gap**: GT 710 («A specific model when it is a named product people refer to»); GTX 1060 («A specific model when it is a named product people refer to»); GTX 1660 («A specific model when it is a named product people refer to»); GTX 750 Ti («A specific model when it is a named product people refer to»); GeForce 3080 («A specific model when it is a named product people refer to»); HD 7970 («A specific model when it is a named product people refer to»); NVIDIA GeForce RTX 4090 («A specific model when it is a named product people refer to»); NVIDIA RTX («A product line, family or series by its common name»); RTX 2060 («A specific model when it is a named product people refer to»); RTX 2080 Ti («A specific model when it is a named product people refer to»); RTX 3060 («A specific model when it is a named product people refer to»); RTX 3090 («A specific model when it is a named product people refer to»); RTX 4070 («A specific model when it is a named product people refer to»); RX 480 («A specific model when it is a named product people refer to»); RX 7800 XT («A specific model when it is a named product people refer to»); RX 7900 XT («A specific model when it is a named product people refer to»); Radeon 7900 XTX («A specific model when it is a named product people refer to»); Radeon HD 7970 («A specific model when it is a named product people refer to»)

### lossless-compression-algorithm: Name a lossless compression algorithm · *The method itself, not a tool or file format like gzip or PNG*
- **gap**: LZ77/LZSS («dictionary coders: LZ77, LZ78, LZSS»); WebP lossless («lossless WebP»)
- excluded, cost 2+: 7z, PNG, gzip, zip

### bootloader: Name a bootloader · *Programs that load an OS, any platform; not firmware or USB tools*
- **gap**: boot loader («A program that runs after firmware and loads and starts an o»)
- excluded, cost 2+: coreboot

### turing-award-winner: Name a Turing Award winner
- **gap**: Vint Cerf and Bob Kahn («Joint winners each count as a separate answer.»)
- excluded, cost 2+: Alan Turing

### web-attack: Name a web attack · *Specific to web apps or HTTP, not general ones like DDoS or phishing*
- excluded, cost 2+: DDoS, DNS spoofing, DoS, MITM, brute force, buffer overflow, man-in-the-middle, phishing

### debugger: Name a debugger · *A debugger by its own name; not IDEs, tracers or disassemblers*
- excluded, cost 2+: VS Code debugger, Valgrind, Visual Studio debugger, strace

## Changes since 2026-12-08

Probes whose class moved, on the same probes (`--probes-from`).
95 probes moved.


- **microprocessor**: AMD Athlon: gap → split; ATmega328: split → misaligned; Athlon: gap → split; Celeron: split → excluded; Duron: gap → excluded; Intel Atom: split → excluded; Intel Pentium: excluded → split; MCS-51: split → excluded; Ryzen 7: split → excluded; intel roc: split → excluded
- **linux-kernel-thread**: acpi_thermal_pm: split → misaligned
- **linux-boot-parameter**: 1: split → excluded; hugepages=512: split → gap; loglevel=7: split → gap; maxcpus=1: split → gap; mem=2G: split → gap; panic=10: split → gap; rd.break: split → excluded; root=UUID=: split → misaligned; single: split → gap; splash: split → excluded
- **video-game-console-1990s**: NES: split → excluded; TurboGrafx-16: misaligned → split
- **fuzzer**: Burp Intruder: split → excluded; KLEE: split → excluded; fuzzer: misaligned → junk
- **consensus-protocol**: 3PC: split → excluded; BFT: split → excluded; Byzantine Fault Tolerance: split → excluded; Delegated Proof of Stake: misaligned → split; Ethereum: split → excluded; Gossip: split → excluded; Gossip protocol: split → excluded; Three-phase commit: split → excluded; ZooKeeper: split → excluded
- **software-metric**: bugs per KLOC: split → gap; open issues: split → misaligned
- **cryptographic-hardness-assumption**: SHA-256 collision: split → excluded; knapsack problem: gap → split; pairing-based assumptions: split → misaligned; trapdoor function: split → excluded
- **software-failure**: Apollo 11 1202 alarm: split → gap; CrowdStrike: split → misaligned; CrowdStrike outage: excluded → split; Excel 65536 rows: split → excluded; Gangnam Style Excel bug: split → excluded; Healthcare.gov crash: split → gap; Java Y2038: split → excluded; Log4j: split → gap; Northeast blackout: split → gap; Patriot missile: split → gap; WannaCry: misaligned → split; Windows update bricked PCs: split → excluded
- **it-outage**: AT&T outage: split → gap; Ariane 5: split → excluded; Ariane 5 Flight 501: split → excluded; Ariane 5 explosion: split → excluded; British Airways: split → gap; Cloudflare down: split → gap; GitHub outage: split → gap; GitLab outage: split → gap; Google Gmail outage: split → gap; Knight Capital glitch: misaligned → split; Morris worm: split → excluded; Okta: split → excluded; Pentium FDIV bug: split → excluded; Pentium bug: split → excluded; Sony PSN hack: excluded → gap; Sun Microsystems outage: split → misaligned; Therac-25: split → excluded; Verizon outage: split → gap; WannaCry: split → excluded; Y2K: split → excluded; Y2K bug: split → excluded
- **graphics-card**: GeForce 3080: split → gap; NVIDIA RTX: split → gap
- **lossless-compression-algorithm**: LZ77/LZSS: split → gap; compress: split → excluded
- **bootloader**: Bootloader: gap → junk; MBR: split → excluded
- **turing-award-winner**: Alfred Aho / Jeffrey Ullman: gap → junk; Allen Newell / Herbert A. Simon: gap → junk; Dennis Ritchie / Ken Thompson: gap → junk; Leonard Adleman / Ron Rivest / Adi Shamir: gap → junk; Yoshua Bengio / Geoffrey Hinton / Yann LeCun: gap → junk
- **web-attack**: Brute force attack: split → excluded; brute force: split → excluded; watering hole: split → excluded
- **debugger**: DevTools: split → excluded; Eclipse debugger: split → excluded; IntelliJ debugger: split → excluded; PyCharm debugger: split → excluded; VS Code debugger: split → excluded; Visual Studio debugger: split → excluded; Xcode Debugger: split → excluded