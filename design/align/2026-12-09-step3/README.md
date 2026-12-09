# Align, Phase 0 (2026-12-09-step3): does each definition match what the player sees?

Read-only (`scripts/bank/align.py`, `docs/category-card.md`). Per category: the probes the matcher rejects, classed by two J_text calls (prompt + subtitle) and two J_card calls (the scope spec). **gap**: the definition says in, the bank lacks it. **misaligned**: the player's text says in, the definition says out. **excluded**: both out (cost 2+ = both reader families named it unprompted, or a player missed it). **split**: a judge flipped or the views half-disagree.

Totals over 65 categories: 27 gap, 27 form, 43 misaligned, 506 excluded, 183 split, 4 junk.

| Category | Subtitle | Probes | Misaligned | Gap | Split | Excluded (cost 2+) |
|---|---|---|---|---|---|---|
| microprocessor | yes | 78 | 7 | 0 | 13 | 32 (3) |
| elliptic-curve | yes | 35 | 5 | 1 | 2 | 1 (1) |
| join-algorithm | yes | 38 | 3 | 1 | 2 | 10 (6) |
| consensus-protocol | yes | 37 | 3 | 0 | 4 | 12 (5) |
| bug | yes | 33 | 2 | 1 | 3 | 1 (0) |
| fuzzer | yes | 33 | 2 | 0 | 6 | 4 (2) |
| linux-kernel-thread | yes | 39 | 2 | 0 | 3 | 2 (0) |
| clustering-algorithm | no | 33 | 2 | 0 | 1 | 2 (0) |
| linux-device-node | yes | 36 | 2 | 0 | 1 | 4 (1) |
| software-failure | yes | 97 | 1 | 2 | 16 | 32 (0) |
| aapi-computing-pioneer | yes | 44 | 1 | 2 | 4 | 17 (0) |
| game-engine | yes | 60 | 1 | 2 | 2 | 6 (1) |
| cache-replacement-policy | yes | 47 | 1 | 2 | 1 | 4 (0) |
| cryptographic-hardness-assumption | yes | 46 | 1 | 1 | 2 | 10 (0) |
| exploit-mitigation | yes | 40 | 1 | 1 | 2 | 1 (0) |
| programming-contest | yes | 44 | 1 | 1 | 1 | 1 (1) |
| computational-geometry-algorithm | yes | 47 | 1 | 0 | 12 | 18 (0) |
| portable-media-player | yes | 42 | 1 | 0 | 6 | 6 (2) |
| complexity-class | yes | 43 | 1 | 0 | 3 | 18 (4) |
| gpu-microarchitecture | yes | 35 | 1 | 0 | 3 | 2 (0) |
| software-metric | yes | 47 | 1 | 0 | 3 | 3 (0) |
| physics-engine | yes | 38 | 1 | 0 | 2 | 2 (0) |
| media-player | yes | 37 | 1 | 0 | 1 | 3 (2) |
| tech-conference | yes | 39 | 1 | 0 | 1 | 1 (0) |
| keyboard-layout | yes | 40 | 0 | 3 | 1 | 12 (0) |
| collision-detection-algorithm | yes | 43 | 0 | 2 | 3 | 19 (1) |
| markup-language | yes | 28 | 0 | 2 | 0 | 4 (2) |
| linux-boot-parameter | yes | 48 | 0 | 1 | 5 | 5 (1) |
| disassembler | yes | 32 | 0 | 1 | 3 | 3 (1) |
| memory-technology | yes | 57 | 0 | 1 | 3 | 20 (1) |
| game-ai-technique | yes | 54 | 0 | 1 | 2 | 19 (1) |
| penetration-testing-tool | yes | 56 | 0 | 1 | 2 | 18 (1) |
| riscv-extension | yes | 36 | 0 | 1 | 2 | 3 (0) |
| computer-port | yes | 48 | 0 | 0 | 11 | 3 (2) |
| unix-command | yes | 70 | 0 | 0 | 7 | 9 (0) |
| code-smell | yes | 33 | 0 | 0 | 5 | 1 (0) |
| display-technology | yes | 40 | 0 | 0 | 4 | 10 (1) |
| domain-specific-language | yes | 56 | 0 | 0 | 3 | 14 (2) |
| memory-consistency-model | yes | 34 | 0 | 0 | 3 | 5 (1) |
| parsing-algorithm | yes | 41 | 0 | 0 | 3 | 11 (2) |
| post-quantum-signature-scheme | yes | 43 | 0 | 0 | 3 | 10 (1) |
| procedural-noise-function | yes | 34 | 0 | 0 | 3 | 5 (2) |
| string-matching-algorithm | yes | 38 | 0 | 0 | 3 | 11 (3) |
| texture-compression-format | yes | 37 | 0 | 0 | 3 | 3 (0) |
| chatbot | yes | 34 | 0 | 0 | 2 | 4 (0) |
| defunct-computer-company | yes | 40 | 0 | 0 | 2 | 7 (0) |
| proof-system | yes | 48 | 0 | 0 | 2 | 30 (4) |
| video-game-console-1990s | yes | 38 | 0 | 0 | 2 | 8 (1) |
| wiki | yes | 35 | 0 | 0 | 2 | 5 (0) |
| apple-macintosh-model | yes | 40 | 0 | 0 | 1 | 8 (0) |
| approximate-nearest-neighbor-index | yes | 33 | 0 | 0 | 1 | 5 (0) |
| cryptographic-attack | yes | 41 | 0 | 0 | 1 | 5 (0) |
| graphics-api | yes | 37 | 0 | 0 | 1 | 3 (0) |
| logging-library | yes | 31 | 0 | 0 | 1 | 2 (0) |
| memory-allocator | yes | 36 | 0 | 0 | 1 | 6 (1) |
| removable-storage | yes | 35 | 0 | 0 | 1 | 9 (6) |
| software-license | yes | 40 | 0 | 0 | 1 | 14 (5) |
| web-browser | yes | 29 | 0 | 0 | 1 | 0 (0) |
| xr-headset | yes | 43 | 0 | 0 | 1 | 2 (0) |
| arm-core | yes | 33 | 0 | 0 | 0 | 4 (1) |
| instruction-set-architecture | yes | 42 | 0 | 0 | 0 | 5 (0) |
| linux-system-call | yes | 41 | 0 | 0 | 0 | 4 (0) |
| programming-language | yes | 30 | 0 | 0 | 0 | 1 (0) |
| spreadsheet-function | yes | 31 | 0 | 0 | 0 | 2 (0) |
| terminal-emulator | yes | 35 | 0 | 0 | 0 | 5 (2) |

## Per category

### microprocessor: Name a microprocessor · *A specific CPU chip, not a brand, architecture, or microcontroller*
- **misaligned**: AMD Athlon («Brands, companies and product lines»); Apple M1 («SoC marketing names»); Apple M2 («SoC marketing names»); Athlon («Brands, companies and product lines»); Intel Pentium («Brands, companies and product lines»); M1 («SoC marketing names»); Pentium («Brands, companies and product lines»)
- excluded, cost 2+: PowerPC, RISC-V, x86

### elliptic-curve: Name an elliptic curve · *The curve itself, not signature or key-exchange schemes built on it*
- **misaligned**: Edwards curve («Edwards form»); Montgomery curve («Montgomery form»); Twisted Edwards («Edwards form»); Weierstrass curve («Weierstrass»); y^2 = x^3 + 7 («One-off or textbook instances»)
- **gap**: Bitcoin curve («including its common alias»)
- form of an existing line (alias pass): Goldilocks → Curve448
- excluded, cost 2+: Ed25519

### join-algorithm: Name a join algorithm · *How rows get matched, not join types like inner or left*
- **misaligned**: Hash («Building blocks: hash table»); In-memory hash join («not just "hash join with partitioning"»); Merge («pandas `merge()`»)
- **gap**: Broadcast join («broadcast hash join (Spark)»)
- excluded, cost 2+: Cross join, Equi-join, Inner join, Left join, Natural join, Theta join

### consensus-protocol: Name a consensus protocol · *A named protocol, not proof of work or two-phase commit*
- **misaligned**: PoS («Mechanisms and properties rather than protocols: proof of st»); Proof of Authority («Mechanisms and properties rather than protocols: proof of st»); Proof of Stake («Mechanisms and properties rather than protocols: proof of st»)
- excluded, cost 2+: 2PC, Byzantine Fault Tolerance, PoW, Proof of Work, Two-phase commit

### bug: Name a type of bug · *A kind of code defect, not a symptom like a crash or lag, nor a process like debugging*
- **misaligned**: goto fail («never one specific instance of a bug»); regression («Software engineering practices and process terms»)
- **gap**: concurrency bug («concurrency defects»)
- form of an existing line (alias pass): Floating point bug → Floating-point precision error

### fuzzer: Name a fuzzer · *Not web proxies or scanners like Burp Suite or OWASP ZAP*
- **misaligned**: ClusterFuzz («Fuzzing services and infrastructure (OSS-Fuzz, ClusterFuzz)»); OSS-Fuzz («Fuzzing services and infrastructure (OSS-Fuzz, ClusterFuzz)»)
- excluded, cost 2+: Burp Intruder, KLEE

### linux-kernel-thread: Name a Linux kernel thread · *Kernel threads only, not user-space daemons like systemd*
- **misaligned**: irq/9-acpi («Per-instance names: kswapd0, kcompactd1, kworker/0:1, kworke»); swapper («Mechanisms that do not name a thread»)

### clustering-algorithm: Name a clustering algorithm
- **misaligned**: Leiden («Graph community detection (Louvain, Leiden, Infomap)»); Louvain («Graph community detection (Louvain, Leiden, Infomap)»)

### linux-device-node: Name a Linux device node · *A fixed path under /dev, not numbered instances like /dev/sda1*
- **misaligned**: /dev/fd («Sockets, FIFOs and symlinks under /dev»); /dev/shm («Directories under /dev»)
- excluded, cost 2+: /dev/sda1

### software-failure: Name a software failure · *A named incident or disaster, not outages or general bug types*
- **misaligned**: CrowdStrike («CrowdStrike 2024 update outage»)
- **gap**: Gangnam Style Excel bug («known by a nickname»); GitLab database deletion («with a documented story»)
- form of an existing line (alias pass): Knight Capital glitch → Knight Capital 2012 trading loss

### aapi-computing-pioneer: Name an Asian American or Pacific Islander computing pioneer · *Founders, executives and researchers all count*
- **misaligned**: Takeo Kanade («born in Asia who Wikipedia classifies only by nationality»)
- **gap**: C. L. Liu («born in Asia who Wikipedia classifies only by nationality»); Tsu-Jae King Liu («hardware and memory»)

### game-engine: Name a game engine · *An engine you can name, not a library, framework or API*
- **misaligned**: Ogre3D («Libraries and frameworks»)
- **gap**: Cocos («Public engines that anyone can license or download»); Corona («Libraries and frameworks»)
- excluded, cost 2+: Pygame

### cache-replacement-policy: Name a cache replacement policy · *A named eviction rule, from CPUs to web caches; not expiry timers*
- **misaligned**: LIFO («A named rule for choosing which entry a full cache drops»)
- **gap**: OPT («Belady's MIN (align 2026-12-09: Famously called the optimal »); Optimal («Belady's MIN (align 2026-12-09: Famously called the optimal »)
- form of an existing line (alias pass): FIFO with second chance → second chance; LRU approximation → tree-PLRU; PLRU → tree-PLRU

### cryptographic-hardness-assumption: Name a cryptographic hardness assumption · *A specific hard problem a proof relies on, not a family, P≠NP or one-way functions*
- **misaligned**: SHA-256 collision («collision resistance as a goal»)
- **gap**: knapsack problem («knapsack and subset-sum: subset sum»)

### exploit-mitigation: Name an exploit mitigation · *OS or hardware defence, not web or general security tools*
- **misaligned**: Spectre mitigation («Spectre»)
- **gap**: Heap canaries («stack canaries (StackGuard, GS cookie)»)
- form of an existing line (alias pass): CET → Control-flow Enforcement Technology (CET); Canary → stack canary; Non-executable stack → NX bit

### programming-contest: Name a programming contest or online judge (not a national or regional olympiad) · *Worldwide contests and judges, not just algorithm puzzle sites*
- **misaligned**: Codeforces Round («Single rounds, problems or editions»)
- **gap**: ABC («a named competition, contest series»)
- form of an existing line (alias pass): Hackerrank contests → HackerRank
- excluded, cost 2+: USACO

### computational-geometry-algorithm: Name a computational geometry algorithm · *Named methods, not formulas, data structures or shapes*
- **misaligned**: Delaunay triangulation («Geometric objects named without a method: convex hull, Voron»)

### portable-media-player: Name a portable media player · *Product lines or firmware, not single models, phones or consoles*
- **misaligned**: MiniDisc («bare codecs or file formats»)
- excluded, cost 2+: Game Boy, PSP

### complexity-class: Name a complexity class · *Theory classes of problems, not Big-O growth rates*
- **misaligned**: exponential («Complexity measures and bounds themselves»)
- excluded, cost 2+: O(1), O(n), O(n^2), polynomial

### gpu-microarchitecture: Name a GPU microarchitecture · *GPU design generations, not card models or chip codes like GA102*
- **misaligned**: Alchemist («Alchemist and Battlemage are product lines»)

### software-metric: Name a software metric · *Name a specific software engineering measure, not a family like complexity, or FPS or ping*
- **misaligned**: open issues («Generic words that are not named metrics»)

### physics-engine: Name a physics engine · *The physics library itself, not a game engine or robot simulator*
- **misaligned**: Pymunk («Language bindings named as language plus engine (pymunk)»)
- form of an existing line (alias pass): FleX → NVIDIA Flex; matter → Matter.js

### media-player: Name a media player · *Player apps, not streaming services, servers or devices*
- **misaligned**: Video.js («Libraries and engines a player is built on»)
- form of an existing line (alias pass): Windows Media Player Classic → Media Player Classic
- excluded, cost 2+: Audacity, Spotify

### tech-conference: Name a tech conference or trade show · *A recurring series, industry or academic, not a single year's edition*
- **misaligned**: NAB Show («Non-computing trade shows (auto shows, NAB broadcast beyond »)

### keyboard-layout: Name a keyboard layout · *Key arrangements like QWERTY or Dvorak, not sizes like 60%, shapes like ANSI, or keyboard models*
- **gap**: Asset («Alternative and ergonomic layouts»); Malt («Alternative and ergonomic layouts»); Nordic QWERTY («QWERTY and its regional forms»)

### collision-detection-algorithm: Name a collision detection algorithm · *Overlap algorithms (e.g. SAT, GJK), not bounding shapes, single pair tests, networks or rays*
- **gap**: CCD («Continuous collision detection»); continuous collision detection («Continuous collision detection»)
- form of an existing line (alias pass): Grid → uniform grid
- excluded, cost 2+: AABB

### markup-language: Name a markup language · *Includes XML-based data vocabularies, not JSON, YAML, or templating languages*
- **gap**: Haml («Any markup language, current or historical»); Pug («Any markup language, current or historical»)
- excluded, cost 2+: JSON, YAML

### linux-boot-parameter: Name a Linux kernel boot parameter · *Kernel's own options, not GRUB or bootloader settings like splash*
- **gap**: single («what it runs first»)
- form of an existing line (alias pass): audit=0 → audit
- excluded, cost 2+: splash

### disassembler: Name a disassembler or decompiler · *Not debuggers like gdb; bytecode and native tools both count*
- **gap**: dumpbin («binary inspectors that do not disassemble»)
- excluded, cost 2+: gdb

### memory-technology: Name a computer memory technology · *A specific storage technology like DRAM or flash, not a broad family, product, disc or tape format*
- **gap**: PROM/EPROM («PROM, EPROM»)
- excluded, cost 2+: Virtual memory

### game-ai-technique: Name a game AI technique · *A named agent-behaviour technique; not generic pathfinding, state machines or families*
- **gap**: Pursuit («steering behaviours»)
- form of an existing line (alias pass): blackboard → blackboard architecture
- excluded, cost 2+: Pathfinding

### penetration-testing-tool: Name a penetration testing tool · *A named software tool, not a distro (Kali) or hardware gadget*
- **gap**: trinity («Named tools and frameworks, commercial or open source»)
- excluded, cost 2+: Kali Linux

### riscv-extension: Name a RISC-V extension · *Single letters and Z or S names count; not profiles or vendor ones*
- **gap**: p («the lettered standard extensions of the unprivileged ISA»)

### computer-port: Name a computer port or connector · *Physical plugs only; not Ethernet, PCIe or wireless*
- form of an existing line (alias pass): 3.5mm audio jack → phone connector
- excluded, cost 2+: Ethernet, PCIe

### unix-command: Name a Unix command · *Standard Unix tools, not shell builtins or add-on package managers*

### code-smell: Name a code smell · *A code-level smell, not a bug, a refactoring or a metric*

### display-technology: Name a display technology · *How the image is made, not resolution, size or connector*
- form of an existing line (alias pass): 7-segment display → 7-segment
- excluded, cost 2+: Retina

### domain-specific-language: Name a domain-specific language · *One-field language; not general-purpose, not a data format*
- excluded, cost 2+: MATLAB, YAML

### memory-consistency-model: Name a memory consistency model · *How CPUs and languages order memory, not databases*
- form of an existing line (alias pass): Sequential → sequential consistency; TSO → x86-TSO
- excluded, cost 2+: Eventual consistency

### parsing-algorithm: Name a parsing algorithm · *A specific parsing algorithm (e.g. CYK), not a family, a tool (Bison, yacc) or regex*
- form of an existing line (alias pass): PEG → PEG parsing
- excluded, cost 2+: Bottom-up, Top-down

### post-quantum-signature-scheme: Name a post-quantum signature scheme · *Signatures only, not key exchange like Kyber or classical like ECDSA*
- form of an existing line (alias pass): Winternitz → Winternitz one-time signature
- excluded, cost 2+: Kyber

### procedural-noise-function: Name a procedural noise function · *Texture and terrain noise, not audio noise like white or pink*
- excluded, cost 2+: pink noise, white noise

### string-matching-algorithm: Name a string matching algorithm · *Named search methods, not regex, edit distance or grep*
- excluded, cost 2+: Levenshtein, Trie, regex

### texture-compression-format: Name a texture compression format · *GPU block formats, not file types like PNG or DDS*

### chatbot: Name a chatbot or AI assistant · *Must be something you hold a conversation with; help mascots don't count*
- form of an existing line (alias pass): Alexa+ → Alexa

### defunct-computer-company: Name a computer hardware company that no longer exists · *Makers gone or absorbed; brands still sold today don't count*

### proof-system: Name a proof system · *A formal logic calculus with inference rules, not a proof technique or crypto consensus*
- form of an existing line (alias pass): Fitch → Fitch-style natural deduction; Tableaux → Beth tableaux
- excluded, cost 2+: Curry-Howard, PCP, interactive proof, zero-knowledge proof

### video-game-console-1990s: Name a video game console from the 1990s · *A specific console, handhelds included, not a brand, add-on, or model revision*
- excluded, cost 2+: Sega CD

### wiki: Name a wiki · *Wiki software, hosts or famous sites; name projects, not the Foundation or fan wikis*

### apple-macintosh-model: Name an Apple Macintosh model · *Any era, servers too; not Apple I/II, Lisa, or series names like Quadra, Performa, PowerBook*

### approximate-nearest-neighbor-index: Name an approximate nearest neighbor index · *Index algorithms or libraries, not vector database products*

### cryptographic-attack: Name a cryptographic attack · *Attacks that break crypto, not general hacking like phishing*

### graphics-api: Name a graphics API · *An API for drawing or GPU compute, not a game engine*

### logging-library: Name a logging library · *A whole library, not a single function, syslog, log collectors or tools like Splunk*

### memory-allocator: Name a memory allocator · *Named heap allocators for C-style programs, not GCs or malloc-style calls*
- excluded, cost 2+: new

### removable-storage: Name an optical disc or removable storage format · *Discs and disks, not flash drives, memory cards or tape*
- form of an existing line (alias pass): 5.25 inch floppy → 5.25-inch floppy disk
- excluded, cost 2+: CompactFlash, SD card, USB flash drive, memory stick, microSD, thumb drive

### software-license: Name a software license · *Published licenses, code or content; name a specific one, not a family or a company EULA*
- excluded, cost 2+: Copyleft, Creative Commons, EULA, Open Source, Proprietary

### web-browser: Name a web browser · *Any browser, famous or obscure, old or new*

### xr-headset: Name a VR or AR headset · *Specific product lines, any era, incl. military and industrial; brands like Oculus don't count*
- form of an existing line (alias pass): Vive Cosmos → HTC Vive

### arm-core: Name an ARM core · *A specific CPU core design, not a chip or family (no Cortex-M, ARM11); licensee cores count*
- excluded, cost 2+: ARM11

### instruction-set-architecture: Name an instruction set architecture · *The instruction set itself, not a chip brand, one CPU model, or an extension or mode*

### linux-system-call: Name a Linux system call · *Kernel syscalls, not C library functions or shell commands*

### programming-language: Name a programming language · *Markup, query and hardware description languages, machine code and binaries don't count*

### spreadsheet-function: Name a spreadsheet function · *Any function built into Excel, Google Sheets or LibreOffice Calc*

### terminal-emulator: Name a terminal emulator · *Terminal emulator programs or libraries, not shells, multiplexers, or OS consoles*
- excluded, cost 2+: cmd, tmux

## Changes since 2026-12-08-full

Probes whose class moved, on the same probes (`--probes-from`).
370 probes moved.


- **microprocessor**: AMD Athlon: split → misaligned; AMD Athlon 64: gap → accepted; ARM Cortex-A72: gap → accepted; ATmega328: misaligned → excluded; Apple M1: split → misaligned; Apple M2: split → misaligned; Athlon: split → misaligned; Celeron: excluded → split; Core i7: excluded → split; Core i9: excluded → split; EPYC: excluded → split; Intel 8051: misaligned → excluded; Intel Core i3: excluded → split; Intel Core i5: excluded → split; Intel Core i5-11600K: misaligned → accepted; Intel Core i5-13600K: misaligned → accepted; Intel Core i5-7600K: misaligned → accepted; Intel Core i7: excluded → split; Intel Core i7-11700K: misaligned → accepted; Intel Core i7-12700K: misaligned → accepted; Intel Core i7-13700K: misaligned → accepted; Intel Core i7-7700K: misaligned → accepted; Intel Core i9-11900K: misaligned → accepted; Intel Core i9-13900K: misaligned → accepted; Intel Pentium: excluded → misaligned; Intel i9: excluded → split; M1: split → misaligned; MCS-51: misaligned → excluded; Pentium: split → misaligned; Raspberry Pi RP2040: misaligned → excluded; Ryzen 7: excluded → split; Xeon: excluded → split
- **elliptic-curve**: B-283: gap → accepted; Bitcoin curve: split → gap; Edwards25519: gap → accepted
- **join-algorithm**: Batched key access: form → accepted; Block nested loop: form → accepted; Broadcast join: form → gap; In-memory hash join: split → misaligned; Index nested loop: form → accepted; Nested loops: form → accepted; Shuffle join: gap → split; Sort merge: form → accepted; Sort-merge: form → accepted
- **consensus-protocol**: 3PC: excluded → split; BFT: split → excluded; Bullying algorithm: excluded → split; Byzantine Fault Tolerance: split → excluded; Proof of Authority: split → misaligned; Three-phase commit: excluded → split; ZooKeeper: split → excluded
- **bug**: Floating point bug: split → form; Typo: misaligned → accepted
- **fuzzer**: Echidna: gap → accepted; KLEE: split → excluded; Medusa: split → excluded
- **linux-kernel-thread**: cpuhp/0: misaligned → accepted; idle: excluded → split; jbd2/sda1-8: misaligned → accepted; kcompactd0: misaligned → accepted; kdmflush: gap → accepted; ksoftirqd/0: misaligned → accepted; kswapd0: misaligned → accepted; kworker/0:1: misaligned → accepted; migration/0: misaligned → accepted; swapper: split → misaligned; watchdog/0: misaligned → accepted
- **linux-device-node**: /dev/cdrom: misaligned → accepted; /dev/fd: split → misaligned; /dev/mouse: excluded → split; /dev/shm: split → misaligned; /dev/stderr: misaligned → accepted; /dev/stdin: misaligned → accepted; /dev/stdout: misaligned → accepted
- **software-failure**: AT&T 1990: gap → accepted; Apollo 11 1202 alarm: form → accepted; Ariane 5 explosion: form → accepted; CrowdStrike outage: misaligned → excluded; Denver airport baggage system: form → accepted; Denver baggage: form → accepted; Gangnam Style Excel bug: split → gap; GitLab database deletion: split → gap; Intel FDIV: form → accepted; Log4j: gap → accepted; NASA Mars Polar Lander: form → accepted; No Man's Sky launch: excluded → split; Northeast blackout: form → accepted; Patriot missile: form → accepted; Patriot missile failure: form → accepted; Pentium FDIV: form → accepted; Post Office Horizon: form → accepted; Spectre bug: form → accepted; Therac: form → accepted; Y2038: gap → accepted; Y2K38: gap → accepted; Zune leap year: form → accepted; left-pad: form → accepted; the 2038 problem: form → accepted
- **aapi-computing-pioneer**: C. L. Liu: split → gap; Takeo Kanade: split → misaligned; Yao Qizhi: misaligned → accepted
- **game-engine**: Cocos: form → gap; Corona: split → gap; Ogre3D: split → misaligned; Unreal 5: misaligned → accepted; XNA: split → excluded; XNA Game Studio: split → excluded
- **cache-replacement-policy**: Belady's: misaligned → accepted; Bélády's algorithm: misaligned → accepted; LIFO: gap → misaligned; MRU eviction: form → accepted; OPT: misaligned → gap; Optimal: split → gap
- **cryptographic-hardness-assumption**: SHA-256 collision: excluded → misaligned; collision resistance: split → excluded; knapsack problem: split → gap; lattice problems: misaligned → excluded; pairing-based assumptions: misaligned → excluded
- **exploit-mitigation**: ASLR randomization: form → accepted; Heap canaries: split → gap; NX: gap → accepted; Spectre mitigation: split → misaligned; Stack smashing protector (SSP): form → accepted; grsecurity: misaligned → split
- **programming-contest**: AOJ: gap → accepted; CSES: form → accepted; Codeforces.com: form → accepted; Google Kick Start: form → accepted
- **computational-geometry-algorithm**: Voronoi diagram: excluded → split; separating axis theorem: gap → accepted
- **portable-media-player**: CD player: excluded → split; Hi-Res player: excluded → split; MiniDisc: split → misaligned; Sony MZ-R: misaligned → accepted; Sony NW-A: misaligned → accepted; Tape player: excluded → split; Walkman Cassette: form → accepted; cassette player: excluded → split
- **complexity-class**: FP: misaligned → accepted; exponential: excluded → misaligned; polynomial: split → excluded
- **gpu-microarchitecture**: Arc: split → excluded; Battlemage: misaligned → accepted; Intel Arc: excluded → split
- **software-metric**: Bugs: split → excluded; CK metrics: gap → accepted; FP: gap → accepted; Size: split → excluded; bugs per KLOC: form → accepted; change failure rate: gap → accepted; complexity: misaligned → excluded; depth of inheritance: form → accepted; open issues: split → misaligned
- **physics-engine**: Box2D physics: form → accepted; Cannon: form → split; Rapier physics: form → accepted; Unreal Chaos: form → accepted
- **media-player**: Jellyfin: excluded → accepted; Jellyfin Media Player: misaligned → accepted; Video.js: excluded → misaligned
- **tech-conference**: Money20/20: misaligned → accepted; NAB Show: split → misaligned; SXSW Interactive: gap → accepted; TechCrunch Disrupt: gap → accepted
- **keyboard-layout**: Canadian CSA: form → accepted; Dvorak-programmer: form → accepted; JIS: form → accepted; Kana layout: form → accepted; Kinesis Advantage layout: misaligned → excluded
- **collision-detection-algorithm**: AABB: misaligned → excluded; Axis-Aligned Bounding Box: misaligned → excluded; Axis-aligned bounding box (AABB) overlap test: misaligned → excluded; Bounding box: misaligned → excluded; Bounding sphere: misaligned → excluded; Brute force: split → excluded; O(n^2) check: split → excluded; OBB: misaligned → excluded; Oriented bounding box: misaligned → excluded; Point-in-polygon: split → excluded; broad phase: split → excluded; capsule-capsule: misaligned → excluded; circle-circle: misaligned → excluded; narrow phase: split → excluded; pixel-perfect: split → excluded; sphere-sphere: misaligned → excluded
- **markup-language**: Haml: misaligned → gap; Pug: split → gap
- **linux-boot-parameter**: 1: excluded → split; 3: excluded → split; apparmor=0: form → accepted; console=tty0: misaligned → accepted; console=ttyS0: misaligned → accepted; emergency: split → excluded; hugepages=512: form → accepted; init=/bin/bash: misaligned → accepted; init=/sbin/init: misaligned → accepted; intel_iommu=on: form → accepted; isolcpus=1-3: misaligned → accepted; loglevel=7: form → accepted; maxcpus=1: form → accepted; mem=2G: form → accepted; nohz_full=1-7: misaligned → accepted; nosmp: gap → accepted; panic=10: form → accepted; pci=noacpi: form → accepted; rd.break: split → excluded; rescue: split → excluded; root=/dev/sda1: misaligned → accepted; root=UUID=: misaligned → accepted; selinux=0: form → accepted; transparent_hugepage=never: form → accepted; vga=: gap → accepted
- **disassembler**: OllyDbg: excluded → split; apktool: gap → accepted; dumpbin: split → gap; otool: misaligned → accepted; x64dbg: excluded → split
- **memory-technology**: CD: excluded → split; L1 cache: form → accepted; L2 cache: form → accepted; Magnetic disk: split → excluded; Magnetic recording: misaligned → excluded; Magnetic-tape data storage: form → accepted
- **game-ai-technique**: BFS: misaligned → excluded; Breadth-first search: misaligned → excluded; DFS: misaligned → excluded; Depth-first search: misaligned → excluded; Heuristic search: misaligned → excluded; Procedural content generation: misaligned → excluded; Procedural generation: misaligned → excluded; Pursuit: split → gap; waypoints: split → excluded
- **penetration-testing-tool**: Artillery: excluded → split; airodump-ng: misaligned → accepted; impacket-psexec: misaligned → accepted; impacket-secretsdump: misaligned → accepted; kafl: gap → accepted
- **riscv-extension**: E: misaligned → accepted; U: misaligned → split; p: split → gap
- **computer-port**: 3.5mm: form → accepted; EIA-232: misaligned → split; LPT: misaligned → accepted; RS-232: misaligned → split; SD card slot: gap → split
- **unix-command**: bash: split → excluded; cat /etc/passwd: misaligned → split; cc: misaligned → accepted; chmod 777: misaligned → accepted; ls -l: misaligned → accepted; ls -la: misaligned → accepted; ps aux: misaligned → accepted; rm -rf: misaligned → accepted; tar -xzf: misaligned → accepted; tree: excluded → split; vim: excluded → split; zsh: split → excluded
- **code-smell**: Comments explaining bad code: form → accepted; Deep nesting: misaligned → accepted; Gold plating: split → excluded; Goto: misaligned → split
- **display-technology**: 7-segment display: split → form; TN panel: gap → accepted; VA panel: gap → accepted; laser projector: misaligned → accepted
- **domain-specific-language**: Coq: split → excluded; Dockerfile: misaligned → accepted; MATLAB: split → excluded; Makefile: gap → accepted; R: split → excluded; SQL query language: form → accepted
- **memory-consistency-model**: Acquire release: misaligned → accepted; Acquire-release: misaligned → accepted; FIFO consistency: gap → accepted; SC: gap → accepted
- **parsing-algorithm**: Bottom-up: split → excluded; Bottom-up parsing: split → excluded; LR(0): form → accepted; LR(1): form → accepted; Operator precedence: form → accepted; Packrat: form → accepted; Shift-reduce: misaligned → split; Shift-reduce parser: misaligned → split; Top-down: split → excluded; Top-down parsing: split → excluded; top down: split → excluded
- **post-quantum-signature-scheme**: Dilithium3: misaligned → accepted; FALCON-512: misaligned → accepted; ML-DSA-65: misaligned → accepted; SPHINCS+-SHA2: misaligned → accepted
- **procedural-noise-function**: Brownian noise: split → excluded; Ken Perlin's noise: form → accepted; Perlin noise 3D: misaligned → accepted
- **string-matching-algorithm**: Brute force algorithm: misaligned → accepted; Fuzzy match: split → excluded; Gusfield: split → excluded; Naive: split → accepted; Naive algorithm: misaligned → accepted; brute force: misaligned → accepted; naive search: misaligned → accepted
- **texture-compression-format**: ASTC 4x4: misaligned → accepted; VK_FORMAT_BC1_RGBA_SRGB_BLOCK: misaligned → accepted; VK_FORMAT_BC1_RGBA_UNORM_BLOCK: misaligned → accepted; VK_FORMAT_BC1_RGB_SRGB_BLOCK: misaligned → accepted; VK_FORMAT_BC1_RGB_UNORM_BLOCK: misaligned → accepted
- **chatbot**: Clippy: split → excluded; Microsoft Office Assistant: misaligned → excluded
- **defunct-computer-company**: Amiga: form → split; Gateway: excluded → split; Honeywell: split → excluded; IBM Personal Computer Company: split → excluded; Packard Bell: misaligned → accepted; eMachines: misaligned → accepted
- **proof-system**: Induction: split → excluded; Lambda calculus: excluded → split; Proof by contradiction: misaligned → excluded; Truth table: misaligned → excluded; interactive proof: split → excluded; mathematical induction: misaligned → excluded; zero-knowledge proof: split → excluded
- **video-game-console-1990s**: GB: misaligned → accepted; Game Boy: misaligned → accepted; Game Boy Pocket: misaligned → excluded; Genesis: misaligned → accepted; Mega Drive: misaligned → accepted; PC Engine: excluded → split; Sega Genesis: misaligned → accepted; TurboGrafx-16: misaligned → split
- **wiki**: Bulbapedia: split → excluded; Minecraft Wiki: split → excluded; Ward Cunningham's wiki: form → accepted; Wikimedia: misaligned → excluded
- **apple-macintosh-model**: Macintosh Performa: misaligned → excluded; Macintosh Quadra: misaligned → excluded; PowerBook: misaligned → excluded
- **approximate-nearest-neighbor-index**: HNSWFlat: misaligned → accepted; PQ: gap → accepted
- **cryptographic-attack**: Heartbleed: split → excluded; Replay attack: misaligned → accepted
- **graphics-api**: Cairo: misaligned → accepted; DX11: gap → accepted; DX12: gap → accepted; DX9: gap → accepted; GL: gap → accepted; OpenGL 4.6: form → accepted; Sokol: gap → accepted
- **logging-library**: NSLog: misaligned → excluded; Timber: gap → accepted
- **memory-allocator**: Windows HeapAlloc: misaligned → excluded; calloc: split → excluded; tcmalloc (google): form → accepted
- **removable-storage**: Jaz drive: misaligned → accepted
- **software-license**: Creative Commons: misaligned → excluded; Creative Commons license: split → excluded; Public Domain: split → excluded; apl: form → accepted
- **web-browser**: Firefox Quantum: misaligned → accepted; IE: gap → accepted
- **xr-headset**: Meta Quest 2: form → accepted; Oculus: misaligned → excluded
- **arm-core**: ARM Cortex-M: misaligned → excluded; ARM11: misaligned → excluded
- **instruction-set-architecture**: Thumb: misaligned → excluded; motorola 68k: form → accepted
- **linux-system-call**: old_mmap: gap → accepted; sys_old_mmap: misaligned → accepted
- **programming-language**: Machine code: misaligned → excluded
- **spreadsheet-function**: FALSE: misaligned → accepted; TRUE: misaligned → accepted
- **terminal-emulator**: Windows Console: misaligned → excluded