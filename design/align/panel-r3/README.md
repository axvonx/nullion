# Align, Phase 0 (panel-r3): does each definition match what the player sees?

Read-only (`scripts/bank/align.py`, `docs/category-card.md`). Per category: the probes the matcher rejects, classed by two J_text calls (prompt + subtitle) and two J_card calls (the scope spec). **gap**: the definition says in, the bank lacks it. **misaligned**: the player's text says in, the definition says out. **excluded**: both out (cost 2+ = both reader families named it unprompted, or a player missed it). **split**: a judge flipped or the views half-disagree.

Totals over 40 categories: 53 gap, 71 form, 64 misaligned, 368 excluded, 156 split, 14 junk.

| Category | Subtitle | Probes | Misaligned | Gap | Split | Excluded (cost 2+) |
|---|---|---|---|---|---|---|
| microprocessor | yes | 78 | 11 | 3 | 6 | 42 (4) |
| linux-kernel-thread | yes | 39 | 11 | 2 | 2 | 1 (0) |
| linux-boot-parameter | yes | 48 | 8 | 2 | 12 | 4 (1) |
| display-technology | yes | 49 | 6 | 0 | 7 | 13 (1) |
| video-game-console-1990s | yes | 38 | 6 | 0 | 2 | 7 (1) |
| elliptic-curve | yes | 37 | 4 | 0 | 2 | 5 (2) |
| consensus-protocol | yes | 37 | 4 | 0 | 0 | 15 (6) |
| software-failure | yes | 97 | 3 | 2 | 13 | 39 (2) |
| fuzzer | yes | 33 | 2 | 1 | 7 | 3 (2) |
| cryptographic-hardness-assumption | yes | 46 | 2 | 0 | 4 | 8 (0) |
| defunct-computer-company | yes | 42 | 2 | 0 | 2 | 9 (0) |
| it-outage | yes | 90 | 1 | 7 | 17 | 29 (0) |
| software-metric | yes | 47 | 1 | 3 | 6 | 0 (0) |
| computational-geometry-algorithm | yes | 47 | 1 | 0 | 15 | 14 (2) |
| bug | yes | 34 | 1 | 0 | 2 | 2 (0) |
| malware-family | yes | 52 | 1 | 0 | 1 | 9 (1) |
| linux-sysctl-key | yes | 36 | 0 | 6 | 2 | 2 (0) |
| black-computing-pioneer | yes | 37 | 0 | 5 | 3 | 8 (0) |
| home-computer-1980s | yes | 39 | 0 | 4 | 4 | 3 (0) |
| monitoring-system | yes | 46 | 0 | 4 | 4 | 12 (0) |
| memory-consistency-model | yes | 38 | 0 | 3 | 6 | 4 (1) |
| graphics-card | yes | 45 | 0 | 3 | 1 | 2 (0) |
| language-feature | yes | 38 | 0 | 3 | 1 | 1 (0) |
| lossless-compression-algorithm | yes | 34 | 0 | 3 | 1 | 8 (4) |
| routing-protocol | yes | 42 | 0 | 1 | 3 | 17 (2) |
| ci-service | yes | 33 | 0 | 1 | 1 | 1 (0) |
| web-attack | yes | 36 | 0 | 0 | 6 | 14 (8) |
| database | yes | 39 | 0 | 0 | 4 | 7 (0) |
| debugger | yes | 36 | 0 | 0 | 4 | 16 (4) |
| language-designer | yes | 40 | 0 | 0 | 4 | 1 (0) |
| process-vm | yes | 41 | 0 | 0 | 4 | 5 (1) |
| bootloader | yes | 35 | 0 | 0 | 2 | 7 (1) |
| image-file-format | no | 35 | 0 | 0 | 2 | 4 (0) |
| operating-system | yes | 38 | 0 | 0 | 2 | 4 (1) |
| unix-daemon | yes | 39 | 0 | 0 | 2 | 1 (0) |
| lock | yes | 49 | 0 | 0 | 1 | 25 (0) |
| sorting-algorithm | no | 33 | 0 | 0 | 1 | 0 (0) |
| frontend-ui-library | yes | 51 | 0 | 0 | 0 | 15 (0) |
| text-editor | yes | 33 | 0 | 0 | 0 | 8 (0) |
| turing-award-winner | no | 47 | 0 | 0 | 0 | 3 (1) |

## Per category

### microprocessor: Name a microprocessor · *A specific chip, not a brand like Ryzen or an architecture like x86*
- **misaligned**: ATmega328 («Microcontrollers, single-board computers and SoC marketing n»); Intel Core i5-11600K («Part numbers, SKUs and steppings»); Intel Core i5-13600K («Part numbers, SKUs and steppings»); Intel Core i5-7600K («Part numbers, SKUs and steppings»); Intel Core i7-11700K («Part numbers, SKUs and steppings»); Intel Core i7-12700K («Part numbers, SKUs and steppings»); Intel Core i7-13700K («Part numbers, SKUs and steppings»); Intel Core i7-7700K («Part numbers, SKUs and steppings»); Intel Core i9-11900K («Part numbers, SKUs and steppings»); Intel Core i9-13900K («Part numbers, SKUs and steppings»); Raspberry Pi RP2040 («SoC marketing names»)
- **gap**: AMD Athlon («Named processor families and brands used as chip names»); AMD Athlon 64 («Named processor families and brands used as chip names»); ARM Cortex-A72 («A chip or design by its model name or family name»)
- form of an existing line (alias pass): Athlon → Athlon (K7)
- excluded, cost 2+: Pentium, PowerPC, RISC-V, x86

### linux-kernel-thread: Name a Linux kernel thread · *Kernel threads only, not user-space daemons like systemd*
- **misaligned**: acpi_thermal_pm («Mechanisms that do not name a thread»); cpuhp/0 («Named by family, not by its per-CPU or per-node copy»); crypto («Mechanisms that do not name a thread»); irq/9-acpi («Per-instance names: ... irq/9-acpi»); jbd2/sda1-8 («Per-instance names: ... jbd2/sda1-8»); kcompactd0 («Per-instance names: kswapd0, kcompactd1»); ksoftirqd/0 («Named by family, not by its per-CPU or per-node copy»); kswapd0 («Per-instance names: kswapd0»); kworker/0:1 («Per-instance names: ... kworker/0:1»); migration/0 («Per-instance names: ... migration/0»); watchdog/0 («Named by family, not by its per-CPU or per-node copy»)
- **gap**: kdmflush («Thread names that are kthread-based workers by their family »); writeback («the writeback and audit queues»)

### linux-boot-parameter: Name a Linux kernel boot parameter · *Kernel's own options, not GRUB or bootloader settings like splash*
- **misaligned**: console=tty0 («Values and instances»); console=ttyS0 («Values and instances»); init=/bin/bash («Values and instances»); init=/sbin/init («Values and instances»); isolcpus=1-3 («Values and instances: isolcpus=2-5»); mem=2G («Values and instances»); nohz_full=1-7 («Values and instances: isolcpus=2-5»); root=/dev/sda1 («Values and instances: root=/dev/sda1»)
- **gap**: nosmp («Any parameter the kernel's own documentation names»); vga= («Any parameter the kernel's own documentation names»)
- form of an existing line (alias pass): apparmor=0 → apparmor; audit=0 → audit; intel_iommu=on → intel_iommu; pci=noacpi → pci; selinux=0 → selinux; transparent_hugepage=never → transparent_hugepage
- excluded, cost 2+: splash

### display-technology: Name a display technology · *How the image is made, not resolution, size or connector*
- **misaligned**: CRT monitor («not the products built with them»); LCD monitor («not the products built with them»); OLED TV («not the products built with them»); Video projector («Finished products: monitors, TVs, projectors»); plasma TV («not the products built with them»); projector («Finished products: monitors, TVs, projectors»)
- form of an existing line (alias pass): 7-segment display → 7-segment
- excluded, cost 2+: touchscreen

### video-game-console-1990s: Name a video game console from the 1990s · *A specific console, handhelds included, not a brand or add-on*
- **misaligned**: Game Boy («first released (in any market) between 1990 and 1999»); Game Boy Pocket («Model revisions and hardware variants of one console: PSone,»); Genesis («first released (in any market) between 1990 and 1999»); Mega Drive («first released (in any market) between 1990 and 1999»); Sega Genesis («first released (in any market) between 1990 and 1999»); TurboGrafx-16 («first released (in any market) between 1990 and 1999»)
- excluded, cost 2+: Sega CD

### elliptic-curve: Name an elliptic curve · *The curve itself, not signature or key-exchange schemes built on it*
- **misaligned**: Edwards curve («Edwards form»); Montgomery curve («Montgomery form»); Weierstrass curve («Weierstrass»); y^2 = x^3 + ax + b («Coordinate or model forms with no specific curve»)
- form of an existing line (alias pass): Curve P-256 → P-256
- excluded, cost 2+: Ed25519, Ristretto255

### consensus-protocol: Name a consensus protocol · *A named protocol, not proof of work or two-phase commit*
- **misaligned**: Delegated Proof of Stake («proof of stake»); PoS («proof of stake»); Proof of Authority («Mechanisms and properties rather than protocols»); Proof of Stake («proof of stake»)
- excluded, cost 2+: 2PC, Byzantine Fault Tolerance, PoW, Proof of Work, Three-phase commit, Two-phase commit

### software-failure: Name a software failure · *A named incident or disaster, not outages or general bug types*
- **misaligned**: CrowdStrike («CrowdStrike 2024 update outage»); Sasser («Security attacks and breaches as such»); WannaCry («Security attacks and breaches as such»)
- **gap**: AT&T 1990 («with a documented story»); Log4j («Named vulnerabilities that became a failure»)
- form of an existing line (alias pass): Ariane 5 explosion → Ariane 5 Flight 501; Denver airport baggage system → Denver International Airport baggage system; Denver baggage → Denver International Airport baggage system; Intel FDIV → Pentium FDIV bug; Knight Capital glitch → Knight Capital 2012 trading loss; NASA Mars Polar Lander → Mars Polar Lander; Northeast blackout → Northeast blackout of 2003; Patriot missile → Patriot missile Dhahran failure; Patriot missile failure → Patriot missile Dhahran failure; Pentium FDIV → Pentium FDIV bug; Post Office Horizon → Horizon Post Office scandal; Spectre bug → Spectre; Therac → Therac-25; Zune leap year → Zune 30GB leap year bug; left-pad → npm left-pad incident
- excluded, cost 2+: Morris worm, Stuxnet

### fuzzer: Name a fuzzer · *Not web proxies or scanners like Burp Suite or OWASP ZAP*
- **misaligned**: ClusterFuzz («Fuzzing services and infrastructure (OSS-Fuzz, ClusterFuzz)»); OSS-Fuzz («Fuzzing services and infrastructure (OSS-Fuzz, ClusterFuzz)»)
- **gap**: Echidna («Named fuzzers as tools, frameworks or research systems»)
- excluded, cost 2+: Burp Intruder, KLEE

### cryptographic-hardness-assumption: Name a cryptographic hardness assumption · *A hard problem a proof relies on, not P≠NP or one-way functions*
- **misaligned**: lattice problems («generic phrases with no name»); pairing-based assumptions («pairing-based: bilinear DH (BDH)»)

### defunct-computer-company: Name a computer hardware company that no longer exists · *Makers gone or absorbed; brands still sold today don't count*
- **misaligned**: Packard Bell («Brands a living owner still sells under»); eMachines («Brands a living owner still sells under»)
- form of an existing line (alias pass): Amiga → Amiga Corporation

### it-outage: Name a famous IT outage · *One specific incident, not a data breach, blackout or shutdown*
- **misaligned**: Knight Capital glitch («Knight Capital»)
- **gap**: Microsoft 365 outage («where that company had several, the year»); Reddit outage («where that company had several, the year»); Spotify outage («where that company had several, the year»); Telstra outage («where that company had several, the year»); Twitch outage («where that company had several, the year»); Verizon outage («where that company had several, the year»); YouTube down («where that company had several, the year»)
- form of an existing line (alias pass): AT&T outage 1990 → AT&T long-distance crash; Atlassian outage → Atlassian outage (2022); Azure Front Door outage → Azure Front Door outage 2025; British Airways → British Airways outage 2017; Cloudflare down → Cloudflare outage (2019); Dyn DNS attack → Dyn DDoS; Facebook BGP → Facebook outage; Facebook down 2021 → Facebook outage; GitLab outage → GitLab database deletion; Google Gmail outage → Gmail outage 2020; Healthcare.gov crash → Healthcare.gov launch; OVHcloud fire → OVHcloud fire 2021; Sony PSN hack → PlayStation Network outage; Southwest Airlines → Southwest meltdown 2022; Ticketmaster Taylor Swift crash → Ticketmaster presale crash 2022

### software-metric: Name a software metric · *Software engineering measures, not game stats like FPS or ping*
- **misaligned**: complexity («Generic words that are not named metrics»)
- **gap**: CK metrics («Named metrics from standard literature (Halstead, McCabe, Ch»); FP («by its name or its established abbreviation»); change failure rate («DORA metrics»)
- form of an existing line (alias pass): bugs per KLOC → defect density; depth of inheritance → DIT

### computational-geometry-algorithm: Name a computational geometry algorithm · *Named methods, not formulas, data structures or shapes*
- **misaligned**: Delaunay triangulation («Delaunay triangulation»)
- excluded, cost 2+: Dijkstra, Kd-tree

### bug: Name a type of bug · *A kind of code defect, not a symptom like a crash or lag*
- **misaligned**: Regression («regression»)
- form of an existing line (alias pass): Heap corruption → Heap-based buffer overflow

### malware-family: Name a malware family · *A specific named malware, not a type like ransomware or a botnet*
- **misaligned**: Mimikatz («Mimikatz as a credential-theft tool»)
- form of an existing line (alias pass): Emotet botnet → Emotet
- excluded, cost 2+: ransomware

### linux-sysctl-key: Name a Linux sysctl key · *Any /proc/sys tunable, not only performance ones*
- **gap**: fs.protected_hardlinks («Any dotted key a kernel defines under `/proc/sys/`»); kernel.hostname («kernel: core behaviour»); net.ipv4.ping_group_range («net.ipv4: IPv4 stack keys»); net.ipv4.tcp_fin_timeout («net.ipv4: IPv4 stack keys»); net.ipv6.conf.all.disable_ipv6 («Per-instance paths: net.ipv4.conf.eth0.rp_filter»); net.ipv6.conf.all.forwarding («Per-instance paths: net.ipv4.conf.eth0.rp_filter»)
- form of an existing line (alias pass): vm.drop_caches → drop_caches

### black-computing-pioneer: Name a Black pioneer in computing · *Any computing field, from hardware to AI research*
- **gap**: Alan Emtage («Black computer scientists, engineers, mathematicians, progra»); Frank Greene («A real Black person notable in computing»); John Henry Thompson («Fictional characters»); Marc Hannah («A real Black person notable in computing»); Valerie Thomas («People notable for computing work even when they are also kn»)
- form of an existing line (alias pass): Emeagwali → Philip Emeagwali; Skip Ellis → Clarence Ellis

### home-computer-1980s: Name a home computer from the 1980s · *Home micros first sold 1980-89, not consoles or the IBM PC*
- **gap**: TRS-80 («TRS-80 Color Computer»); Timex Sinclair («Timex Sinclair 1000»); apple mac se («Apple Macintosh 128K»); mac se («Apple Macintosh 128K»)

### monitoring-system: Name a monitoring system · *Server and service monitoring with alerts, not PC or process viewers*
- **gap**: PRTG («Products under their product names, commercial or open sourc»); VictoriaMetrics («Storage engines on their own»); auvik («Counts open-source and commercial products»); scom («Products under their product names, commercial or open sourc»)

### memory-consistency-model: Name a memory consistency model · *How CPUs and languages order memory, not databases*
- **gap**: FIFO Consistency («PRAM, causal memory»); RC («release consistency (Gharachorloo et al. 1990)»); SC («sequential consistency (Lamport 1979)»)
- form of an existing line (alias pass): Relaxed consistency → SPARC RMO; Sequential → sequential consistency; TSO → x86-TSO
- excluded, cost 2+: Eventual consistency

### graphics-card: Name a graphics card · *Product or series name, not a chip design or a company*
- **gap**: GeForce 3080 («A product line, family or series by its common name (GeForce»); RX 7800 XT («A specific model when it is a named product people refer to»); RX 7900 XT («A specific model when it is a named product people refer to»)
- form of an existing line (alias pass): GT 710 → GeForce GT 710; GTX 1060 → GeForce 10; GTX 1660 → GeForce GTX 16; GTX 750 Ti → GeForce 700; HD 7970 → Radeon HD 7970 GHz Edition; NVIDIA GeForce RTX 4090 → GeForce RTX 40; Nvidia 1080 → GeForce 10; RTX 2060 → GeForce RTX 20; RTX 2080 Ti → GeForce RTX 20; RTX 3060 → GeForce RTX 30; RTX 3090 → GeForce RTX 30; RTX 4070 → GeForce RTX 40; RX 480 → Radeon 400; Radeon 7900 XTX → RX 7900 XTX; Radeon HD 7970 → Radeon HD 7970 GHz Edition

### language-feature: Name a programming language feature · *Language-level constructs, not everyday basics like if or for loops*
- **gap**: Index notation («named construct or capability»); algebraic data types («named construct or capability»); optional typing («named construct or capability»)
- form of an existing line (alias pass): null safety → Void safety

### lossless-compression-algorithm: Name a lossless compression algorithm · *The method itself, not a tool or file format like gzip or PNG*
- **gap**: LZ77 and LZ78 («dictionary coders: LZ77, LZ78»); LZ77/LZSS («dictionary coders: LZ77, LZ78, LZSS»); WebP lossless («lossless WebP»)
- excluded, cost 2+: 7z, PNG, gzip, zip

### routing-protocol: Name a routing protocol · *Protocols that share routes between routers, not TCP, IP or HTTP*
- **gap**: EIGRPv6 («Named variants that are protocols in their own right»)
- excluded, cost 2+: default route, static routing

### ci-service: Name a continuous integration service · *A named CI product, not the code host it runs on*
- **gap**: kernelCI («Any named CI service or server, current or historical, hoste»)

### web-attack: Name a web attack · *Specific to web apps or HTTP, not general ones like DDoS or phishing*
- excluded, cost 2+: DDoS, DNS spoofing, DoS, MITM, brute force, buffer overflow, man-in-the-middle, phishing

### database: Name a database · *A database system, not a debugger, query language or tool*

### debugger: Name a debugger · *A debugger by its own name; not IDEs, tracers or disassemblers*
- excluded, cost 2+: VS Code debugger, Valgrind, Visual Studio debugger, strace

### language-designer: Name a programming language designer · *Who designed the language, not who only implemented it*
- form of an existing line (alias pass): Guido van Rossum Python → Guido van Rossum

### process-vm: Name a bytecode virtual machine · *Bytecode runtimes by name, not VirtualBox-style VMs or languages*
- form of an existing line (alias pass): Pascal P-code → p-code machine; Ruby YARV → YARV
- excluded, cost 2+: LLVM

### bootloader: Name a bootloader · *Programs that load an OS, any platform; not firmware or USB tools*
- excluded, cost 2+: coreboot

### image-file-format: Name an image file format

### operating-system: Name an operating system · *The OS family or kernel, not a specific release*
- excluded, cost 2+: Red Hat

### unix-daemon: Name a Unix daemon · *Any Unix-like system, kernel threads too; not ssh or instances*
- form of an existing line (alias pass): journald → systemd-journald

### lock: Name a type of lock · *Software locking schemes, not Caps Lock or screen locks*

### sorting-algorithm: Name a sorting algorithm
- form of an existing line (alias pass): Bubble → bubble sort

### frontend-ui-library: Name a front-end UI library · *Browser JavaScript only; not desktop, mobile or game toolkits*

### text-editor: Name a text editor · *Plain-text editors, not word processors or file viewers*

### turing-award-winner: Name a Turing Award winner
- excluded, cost 2+: Alan Turing

## Changes since panel-r2

Probes whose class moved, on the same probes (`--probes-from`).
74 probes moved.


- **microprocessor**: AMD Athlon: excluded → gap; Apple M1: misaligned → split; Apple M2: misaligned → split; Athlon: excluded → form; M1: misaligned → split; MCS-51: excluded → split
- **linux-kernel-thread**: crypto: excluded → misaligned; idle: excluded → split; writeback: split → gap
- **linux-boot-parameter**: 1: split → excluded; 3: split → excluded; hugepages=512: misaligned → split; loglevel=7: misaligned → split; maxcpus=1: misaligned → split; panic=10: misaligned → split; rd.break: excluded → split; single: gap → split; systemd.unit=rescue.target: excluded → split
- **video-game-console-1990s**: GB: misaligned → split; NES: misaligned → excluded; PC Engine: misaligned → split
- **consensus-protocol**: Three-phase commit: split → excluded
- **software-failure**: Apollo 11 1202 alarm: form → split; Blaster worm: split → excluded; CrowdStrike outage: split → excluded; Excel 65536 rows: split → excluded; GitLab database deletion: gap → split; ILOVEYOU: split → excluded; Morris worm: split → excluded; Sasser: split → misaligned; Sony rootkit: excluded → split; Stuxnet: split → excluded; WannaCry: split → misaligned; Y2038: gap → split; Y2K38: gap → split; the 2038 problem: form → split; the Morris worm: split → excluded
- **fuzzer**: KLEE: split → excluded; fuzz tester: misaligned → junk; fuzzing tool: misaligned → junk
- **cryptographic-hardness-assumption**: hash preimage: excluded → split; knapsack problem: gap → split; pairing-based assumptions: split → misaligned
- **it-outage**: AT&T outage: gap → split; Ariane 5 Flight 501: split → excluded; Kaseya ransomware: split → excluded; Knight Capital glitch: split → misaligned; Okta: split → excluded; Sony PSN hack: split → form; YouTube down: split → gap
- **software-metric**: Size: misaligned → split
- **computational-geometry-algorithm**: Triangulation: excluded → split
- **bug**: Heap corruption: gap → form
- **malware-family**: malware: excluded → junk
- **linux-sysctl-key**: abi: excluded → split; crypto: excluded → split; sysctl: excluded → junk
- **memory-consistency-model**: RC: split → gap; Relaxed consistency: split → form; Strong consistency: excluded → split
- **graphics-card**: HD 7970: gap → form; NVIDIA RTX: gap → split; Nvidia 1080: split → form; Radeon HD 7970: gap → form
- **lossless-compression-algorithm**: LZ77 and LZ78: split → gap; LZ77/LZSS: split → gap
- **ci-service**: Gitlab: excluded → split
- **debugger**: DevTools: excluded → split; Valgrind: split → excluded
- **process-vm**: Pascal P-code: split → form; Smalltalk VM: form → split
- **bootloader**: boot loader: gap → junk
- **turing-award-winner**: Turing: excluded → junk; Vint Cerf and Bob Kahn: gap → junk