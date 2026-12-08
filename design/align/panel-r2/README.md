# Align, Phase 0 (panel-r2): does each definition match what the player sees?

Read-only (`scripts/bank/align.py`, `docs/category-card.md`). Per category: the probes the matcher rejects, classed by two J_text calls (prompt + subtitle) and two J_card calls (the scope spec). **gap**: the definition says in, the bank lacks it. **misaligned**: the player's text says in, the definition says out. **excluded**: both out (cost 2+ = both reader families named it unprompted, or a player missed it). **split**: a judge flipped or the views half-disagree.

Totals over 28 categories: 51 gap, 60 form, 66 misaligned, 299 excluded, 127 split, 7 junk.

| Category | Subtitle | Probes | Misaligned | Gap | Split | Excluded (cost 2+) |
|---|---|---|---|---|---|---|
| microprocessor | yes | 78 | 14 | 2 | 2 | 45 (4) |
| linux-boot-parameter | yes | 48 | 12 | 3 | 7 | 4 (1) |
| linux-kernel-thread | yes | 39 | 10 | 1 | 2 | 3 (0) |
| video-game-console-1990s | yes | 38 | 9 | 0 | 0 | 6 (1) |
| display-technology | yes | 49 | 6 | 0 | 7 | 13 (1) |
| fuzzer | yes | 33 | 4 | 1 | 8 | 2 (1) |
| consensus-protocol | yes | 37 | 4 | 0 | 1 | 14 (5) |
| software-metric | yes | 47 | 2 | 3 | 5 | 0 (0) |
| software-failure | yes | 97 | 1 | 5 | 16 | 33 (0) |
| cryptographic-hardness-assumption | yes | 46 | 1 | 1 | 3 | 9 (0) |
| bug | yes | 34 | 1 | 1 | 2 | 2 (0) |
| computational-geometry-algorithm | yes | 47 | 1 | 0 | 14 | 15 (2) |
| malware-family | yes | 52 | 1 | 0 | 1 | 10 (1) |
| it-outage | yes | 90 | 0 | 7 | 22 | 26 (0) |
| graphics-card | yes | 45 | 0 | 6 | 1 | 2 (0) |
| linux-sysctl-key | yes | 36 | 0 | 6 | 0 | 5 (0) |
| black-computing-pioneer | yes | 37 | 0 | 5 | 3 | 8 (0) |
| monitoring-system | yes | 46 | 0 | 4 | 4 | 12 (0) |
| memory-consistency-model | yes | 38 | 0 | 2 | 7 | 5 (1) |
| lossless-compression-algorithm | yes | 34 | 0 | 1 | 3 | 8 (4) |
| bootloader | yes | 35 | 0 | 1 | 2 | 7 (1) |
| ci-service | yes | 33 | 0 | 1 | 0 | 2 (0) |
| turing-award-winner | no | 47 | 0 | 1 | 0 | 4 (1) |
| web-attack | yes | 36 | 0 | 0 | 6 | 14 (8) |
| debugger | yes | 36 | 0 | 0 | 4 | 16 (3) |
| process-vm | yes | 41 | 0 | 0 | 4 | 5 (1) |
| operating-system | yes | 38 | 0 | 0 | 2 | 4 (1) |
| lock | yes | 49 | 0 | 0 | 1 | 25 (0) |

## Per category

### microprocessor: Name a microprocessor · *A specific chip, not a brand like Ryzen or an architecture like x86*
- **misaligned**: ATmega328 («Microcontrollers, single-board computers and SoC marketing n»); Apple M1 («SoC marketing names»); Apple M2 («SoC marketing names»); Intel Core i5-11600K («Part numbers, SKUs and steppings»); Intel Core i5-13600K («Part numbers, SKUs and steppings»); Intel Core i5-7600K («Part numbers, SKUs and steppings»); Intel Core i7-11700K («Part numbers, SKUs and steppings»); Intel Core i7-12700K («Part numbers, SKUs and steppings»); Intel Core i7-13700K («Part numbers, SKUs and steppings»); Intel Core i7-7700K («Part numbers, SKUs and steppings»); Intel Core i9-11900K («Part numbers, SKUs and steppings»); Intel Core i9-13900K («Part numbers, SKUs and steppings»); M1 («SoC marketing names»); Raspberry Pi RP2040 («Microcontrollers, single-board computers and SoC marketing n»)
- **gap**: AMD Athlon 64 («Named processor families and brands used as chip names»); ARM Cortex-A72 («Modern named designs and microarchitectures: Cortex-A53»)
- excluded, cost 2+: Pentium, PowerPC, RISC-V, x86

### linux-boot-parameter: Name a Linux kernel boot parameter · *Kernel's own options, not GRUB or bootloader settings like splash*
- **misaligned**: console=tty0 («Values and instances»); console=ttyS0 («Values and instances»); hugepages=512 («Any parameter the kernel's own documentation names»); init=/bin/bash («Values and instances»); init=/sbin/init («Values and instances»); isolcpus=1-3 («Values and instances»); loglevel=7 («console and early output: loglevel»); maxcpus=1 («Values and instances»); mem=2G («Values and instances»); nohz_full=1-7 («Values and instances»); panic=10 («Values and instances»); root=/dev/sda1 («root=/dev/sda1»)
- **gap**: nosmp («Any parameter the kernel's own documentation names»); single («Any parameter the kernel's own documentation names»); vga= («Any parameter the kernel's own documentation names»)
- form of an existing line (alias pass): apparmor=0 → apparmor; audit=0 → audit; intel_iommu=on → intel_iommu; pci=noacpi → pci; selinux=0 → selinux; transparent_hugepage=never → transparent_hugepage
- excluded, cost 2+: splash

### linux-kernel-thread: Name a Linux kernel thread · *Kernel threads only, not user-space daemons like systemd*
- **misaligned**: acpi_thermal_pm («Mechanisms that do not name a thread»); cpuhp/0 («Per-instance names»); irq/9-acpi («Per-instance names: ... irq/9-acpi»); jbd2/sda1-8 («Per-instance names: ... jbd2/sda1-8»); kcompactd0 («Per-instance names: kswapd0, kcompactd1»); ksoftirqd/0 («Named by family, not by its per-CPU or per-node copy»); kswapd0 («Per-instance names: kswapd0»); kworker/0:1 («Per-instance names: ... kworker/0:1»); migration/0 («Per-instance names: ... migration/0»); watchdog/0 («Per-instance names: ... watchdog/0»)
- **gap**: kdmflush («the historical 2.4/2.6 daemons»)

### video-game-console-1990s: Name a video game console from the 1990s · *A specific console, handhelds included, not a brand or add-on*
- **misaligned**: GB («first released (in any market) between 1990 and 1999»); Game Boy («first released (in any market) between 1990 and 1999»); Game Boy Pocket («Model revisions and hardware variants of one console»); Genesis («first released (in any market) between 1990 and 1999»); Mega Drive («first released (in any market) between 1990 and 1999»); NES («Consoles from before 1990 (NES»); PC Engine («first released (in any market) between 1990 and 1999»); Sega Genesis («first released (in any market) between 1990 and 1999»); TurboGrafx-16 («first released (in any market) between 1990 and 1999»)
- excluded, cost 2+: Sega CD

### display-technology: Name a display technology · *How the image is made, not resolution, size or connector*
- **misaligned**: CRT monitor («not the products built with them»); LCD monitor («not the products built with them»); OLED TV («not the products built with them»); Video projector («Finished products»); plasma TV («not the products built with them»); projector («Finished products»)
- form of an existing line (alias pass): 7-segment display → 7-segment
- excluded, cost 2+: touchscreen

### fuzzer: Name a fuzzer · *Not web proxies or scanners like Burp Suite or OWASP ZAP*
- **misaligned**: ClusterFuzz («Fuzzing services and infrastructure (OSS-Fuzz, ClusterFuzz)»); OSS-Fuzz («Fuzzing services and infrastructure (OSS-Fuzz, ClusterFuzz)»); fuzz tester («The technique of fuzzing is not a fuzzer»); fuzzing tool («may name a fuzzer by its tool name or its project name»)
- **gap**: Echidna («Named fuzzers as tools, frameworks or research systems»)
- excluded, cost 2+: Burp Intruder

### consensus-protocol: Name a consensus protocol · *A named protocol, not proof of work or two-phase commit*
- **misaligned**: Delegated Proof of Stake («proof of stake»); PoS («proof of stake»); Proof of Authority («Mechanisms and properties rather than protocols»); Proof of Stake («proof of stake»)
- excluded, cost 2+: 2PC, Byzantine Fault Tolerance, PoW, Proof of Work, Two-phase commit

### software-metric: Name a software metric · *Software engineering measures, not game stats like FPS or ping*
- **misaligned**: Size («Generic words that are not named metrics»); complexity («Generic words that are not named metrics»)
- **gap**: CK metrics («Chidamber–Kemerer»); FP («function points»); change failure rate («DORA metrics»)
- form of an existing line (alias pass): bugs per KLOC → defect density; depth of inheritance → DIT

### software-failure: Name a software failure · *A named incident or disaster, not outages or general bug types*
- **misaligned**: CrowdStrike («IT outages with no separate named failure»)
- **gap**: AT&T 1990 («with a documented story»); GitLab database deletion («named incidents»); Log4j («Named vulnerabilities that became a failure»); Y2038 («named defects»); Y2K38 («named defects»)
- form of an existing line (alias pass): Apollo 11 1202 alarm → Apollo 1202 alarm; Ariane 5 explosion → Ariane 5 Flight 501; Denver airport baggage system → Denver International Airport baggage system; Denver baggage → Denver International Airport baggage system; Intel FDIV → Pentium FDIV bug; Knight Capital glitch → Knight Capital 2012 trading loss; NASA Mars Polar Lander → Mars Polar Lander; Northeast blackout → Northeast blackout of 2003; Patriot missile → Patriot missile Dhahran failure; Patriot missile failure → Patriot missile Dhahran failure; Pentium FDIV → Pentium FDIV bug; Post Office Horizon → Horizon Post Office scandal; Spectre bug → Spectre; Therac → Therac-25; Zune leap year → Zune 30GB leap year bug; left-pad → npm left-pad incident; the 2038 problem → Year 2038 problem

### cryptographic-hardness-assumption: Name a cryptographic hardness assumption · *A hard problem a proof relies on, not P≠NP or one-way functions*
- **misaligned**: lattice problems («lattice: shortest vector problem (SVP)»)
- **gap**: knapsack problem («knapsack and subset-sum: subset sum»)

### bug: Name a type of bug · *A kind of code defect, not a symptom like a crash or lag*
- **misaligned**: Regression («regression»)
- **gap**: Heap corruption («memory errors»)

### computational-geometry-algorithm: Name a computational geometry algorithm · *Named methods, not formulas, data structures or shapes*
- **misaligned**: Delaunay triangulation («Geometric objects named without a method»)
- excluded, cost 2+: Dijkstra, Kd-tree

### malware-family: Name a malware family · *A specific named malware, not a type like ransomware or a botnet*
- **misaligned**: Mimikatz («Mimikatz as a credential-theft tool»)
- form of an existing line (alias pass): Emotet botnet → Emotet
- excluded, cost 2+: ransomware

### it-outage: Name a famous IT outage · *One specific incident, not a data breach, blackout or shutdown*
- **gap**: AT&T outage («where that company had several, the year»); Microsoft 365 outage («where that company had several, the year»); Reddit outage («where that company had several, the year»); Spotify outage («a specific, named incident»); Telstra outage («a specific, named incident»); Twitch outage («a specific, named incident»); Verizon outage («a specific, named incident»)
- form of an existing line (alias pass): AT&T outage 1990 → AT&T long-distance crash; Atlassian outage → Atlassian outage (2022); Azure Front Door outage → Azure Front Door outage 2025; British Airways → British Airways outage 2017; Cloudflare down → Cloudflare outage (2019); Dyn DNS attack → Dyn DDoS; Facebook BGP → Facebook outage; Facebook down 2021 → Facebook outage; GitLab outage → GitLab database deletion; Google Gmail outage → Gmail outage 2020; Healthcare.gov crash → Healthcare.gov launch; OVHcloud fire → OVHcloud fire 2021; Southwest Airlines → Southwest meltdown 2022; Ticketmaster Taylor Swift crash → Ticketmaster presale crash 2022

### graphics-card: Name a graphics card · *Product or series name, not a chip design or a company*
- **gap**: GeForce 3080 («A specific model when it is a named product people refer to»); HD 7970 («A specific model when it is a named product people refer to»); NVIDIA RTX («A product line, family or series by its common name»); RX 7800 XT («A specific model when it is a named product people refer to»); RX 7900 XT («A specific model when it is a named product people refer to»); Radeon HD 7970 («A specific model when it is a named product people refer to»)
- form of an existing line (alias pass): GT 710 → GeForce GT 710; GTX 1060 → GeForce 10; GTX 1660 → GeForce GTX 16; GTX 750 Ti → GeForce 700; NVIDIA GeForce RTX 4090 → GeForce RTX 40; RTX 2060 → GeForce RTX 20; RTX 2080 Ti → GeForce RTX 20; RTX 3060 → GeForce RTX 30; RTX 3090 → GeForce RTX 30; RTX 4070 → GeForce RTX 40; RX 480 → Radeon 400; Radeon 7900 XTX → RX 7900 XTX

### linux-sysctl-key: Name a Linux sysctl key · *Any /proc/sys tunable, not only performance ones*
- **gap**: fs.protected_hardlinks («Any dotted key a kernel defines under `/proc/sys/`»); kernel.hostname («Any dotted key a kernel defines under `/proc/sys/`»); net.ipv4.ping_group_range («Any dotted key a kernel defines under `/proc/sys/`»); net.ipv4.tcp_fin_timeout («Any dotted key a kernel defines under `/proc/sys/`»); net.ipv6.conf.all.disable_ipv6 («Per-instance paths: `net.ipv4.conf.eth0.rp_filter`»); net.ipv6.conf.all.forwarding («Per-instance paths: `net.ipv4.conf.eth0.rp_filter`»)
- form of an existing line (alias pass): vm.drop_caches → drop_caches

### black-computing-pioneer: Name a Black pioneer in computing · *Any computing field, from hardware to AI research*
- **gap**: Alan Emtage («Black computer scientists, engineers»); Frank Greene («Black computer scientists, engineers»); John Henry Thompson («Fictional characters»); Marc Hannah («Black computer scientists, engineers»); Valerie Thomas («Black people notable only outside computing»)
- form of an existing line (alias pass): Emeagwali → Philip Emeagwali; Skip Ellis → Clarence Ellis

### monitoring-system: Name a monitoring system · *Server and service monitoring with alerts, not PC or process viewers*
- **gap**: PRTG («Products under their product names»); VictoriaMetrics («metrics and time-series systems»); auvik («Products under their product names»); scom («Products under their product names»)

### memory-consistency-model: Name a memory consistency model · *How CPUs and languages order memory, not databases*
- **gap**: FIFO Consistency («classical models from the literature»); SC («sequential consistency (Lamport 1979)»)
- form of an existing line (alias pass): Sequential → sequential consistency; TSO → x86-TSO
- excluded, cost 2+: Eventual consistency

### lossless-compression-algorithm: Name a lossless compression algorithm · *The method itself, not a tool or file format like gzip or PNG*
- **gap**: WebP lossless («lossless WebP»)
- excluded, cost 2+: 7z, PNG, gzip, zip

### bootloader: Name a bootloader · *Programs that load an OS, any platform; not firmware or USB tools*
- **gap**: boot loader («A program that runs after firmware and loads and starts an o»)
- excluded, cost 2+: coreboot

### ci-service: Name a continuous integration service · *A named CI product, not the code host it runs on*
- **gap**: kernelCI («Any named CI service or server, current or historical»)

### turing-award-winner: Name a Turing Award winner
- **gap**: Vint Cerf and Bob Kahn («Joint winners each count as a separate answer»)
- excluded, cost 2+: Alan Turing

### web-attack: Name a web attack · *Specific to web apps or HTTP, not general ones like DDoS or phishing*
- excluded, cost 2+: DDoS, DNS spoofing, DoS, MITM, brute force, buffer overflow, man-in-the-middle, phishing

### debugger: Name a debugger · *A debugger by its own name; not IDEs, tracers or disassemblers*
- excluded, cost 2+: VS Code debugger, Visual Studio debugger, strace

### process-vm: Name a bytecode virtual machine · *Bytecode runtimes by name, not VirtualBox-style VMs or languages*
- form of an existing line (alias pass): Ruby YARV → YARV; Smalltalk VM → Smalltalk-80
- excluded, cost 2+: LLVM

### operating-system: Name an operating system · *The OS family or kernel, not a specific release*
- excluded, cost 2+: Red Hat

### lock: Name a type of lock · *Software locking schemes, not Caps Lock or screen locks*

## Changes since panel-r1

Probes whose class moved, on the same probes (`--probes-from`).
101 probes moved.


- **microprocessor**: AMD Athlon: split → excluded; Athlon: split → excluded; Intel Pentium Dual-Core: split → excluded
- **linux-boot-parameter**: 1: excluded → split; 3: excluded → split; apparmor=0: gap → form; audit=0: gap → form; hugepages=512: gap → misaligned; intel_iommu=on: gap → form; loglevel=7: gap → misaligned; maxcpus=1: gap → misaligned; mem=2G: gap → misaligned; panic=10: gap → misaligned; pci=noacpi: gap → form; root=UUID=: misaligned → split; selinux=0: gap → form; single user: split → excluded; systemd.unit=rescue.target: split → excluded; transparent_hugepage=never: gap → form
- **linux-kernel-thread**: idle: split → excluded; kdmflush: split → gap
- **video-game-console-1990s**: GB: split → misaligned; NES: excluded → misaligned; PC Engine: split → misaligned; TurboGrafx-16: split → misaligned
- **fuzzer**: KLEE: excluded → split
- **consensus-protocol**: Delegated Proof of Stake: split → misaligned; Three-phase commit: excluded → split
- **software-metric**: Size: split → misaligned; bugs per KLOC: gap → form; depth of inheritance: gap → form; open issues: misaligned → split
- **software-failure**: Apollo 11 1202 alarm: gap → form; Ariane 5 explosion: gap → form; Denver airport baggage system: gap → form; Denver baggage: gap → form; Excel 65536 rows: excluded → split; GitLab database deletion: split → gap; Healthcare.gov crash: gap → split; Intel FDIV: gap → form; Knight Capital glitch: gap → form; NASA Mars Polar Lander: gap → form; Northeast blackout: gap → form; Patriot missile: gap → form; Patriot missile failure: gap → form; Pentium FDIV: gap → form; Post Office Horizon: gap → form; Sony rootkit: split → excluded; Spectre bug: gap → form; Therac: gap → form; Zune leap year: gap → form; left-pad: gap → form; the 2038 problem: gap → form
- **cryptographic-hardness-assumption**: hash preimage: split → excluded; knapsack problem: split → gap; one-way function: split → excluded; one-way functions: split → excluded; pairing-based assumptions: misaligned → split
- **it-outage**: AT&T outage 1990: gap → form; Ariane 5 Flight 501: excluded → split; Atlassian outage: split → form; Azure Front Door outage: gap → form; British Airways: gap → form; Cloudflare down: gap → form; Dyn DNS attack: gap → form; Facebook BGP: gap → form; Facebook down 2021: gap → form; GitHub outage: gap → split; GitLab outage: gap → form; Google Gmail outage: gap → form; Healthcare.gov crash: gap → form; Kaseya ransomware: excluded → split; Microsoft 365 outage: split → gap; Mirai botnet: split → excluded; OVHcloud fire: gap → form; Okta: excluded → split; Reddit outage: split → gap; Sony PSN hack: gap → split; Southwest Airlines: gap → form; Spotify outage: split → gap; Sun Microsystems outage: misaligned → split; Telstra outage: split → gap; Ticketmaster Taylor Swift crash: gap → form; Twitch outage: split → gap; Windows BSOD: split → excluded; Y2K: excluded → split; Y2K bug: excluded → split
- **graphics-card**: GT 710: gap → form; GTX 1060: gap → form; GTX 1660: gap → form; GTX 750 Ti: gap → form; NVIDIA GeForce RTX 4090: gap → form; RTX 2060: gap → form; RTX 2080 Ti: gap → form; RTX 3060: gap → form; RTX 3090: gap → form; RTX 4070: gap → form; RX 480: gap → form; Radeon 7900 XTX: gap → form
- **lossless-compression-algorithm**: LZ77/LZSS: gap → split
- **debugger**: Valgrind: excluded → split