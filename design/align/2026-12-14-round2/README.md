# Align, Phase 0 (2026-12-14-round2): does each definition match what the player sees?

Read-only (`scripts/bank/align.py`, `docs/category-card.md`). Per category: the probes the matcher rejects, classed by two J_text calls (prompt + subtitle) and two J_card calls (the scope spec). **gap**: the definition says in, the bank lacks it. **misaligned**: the player's text says in, the definition says out. **excluded**: both out (cost 2+ = both reader families named it unprompted, or a player missed it). **split**: a judge flipped or the views half-disagree.

Totals over 24 categories: 8 gap, 16 form, 6 misaligned, 230 excluded, 81 split, 3 junk.

| Category | Subtitle | Probes | Misaligned | Gap | Split | Excluded (cost 2+) |
|---|---|---|---|---|---|---|
| bug | yes | 33 | 1 | 1 | 4 | 2 (0) |
| game-engine | yes | 60 | 1 | 0 | 5 | 4 (1) |
| gpu-microarchitecture | yes | 35 | 1 | 0 | 4 | 1 (0) |
| cryptographic-hardness-assumption | yes | 46 | 1 | 0 | 3 | 9 (0) |
| linux-device-node | yes | 36 | 1 | 0 | 3 | 3 (1) |
| linux-kernel-thread | yes | 39 | 1 | 0 | 2 | 2 (0) |
| aapi-computing-pioneer | yes | 44 | 0 | 2 | 4 | 18 (0) |
| cache-replacement-policy | yes | 47 | 0 | 2 | 2 | 3 (0) |
| portable-media-player | yes | 42 | 0 | 2 | 2 | 6 (2) |
| join-algorithm | yes | 38 | 0 | 1 | 3 | 11 (6) |
| software-failure | yes | 97 | 0 | 0 | 16 | 33 (1) |
| fuzzer | yes | 33 | 0 | 0 | 7 | 5 (2) |
| computational-geometry-algorithm | yes | 47 | 0 | 0 | 6 | 25 (2) |
| clustering-algorithm | no | 33 | 0 | 0 | 3 | 0 (0) |
| elliptic-curve | yes | 35 | 0 | 0 | 3 | 5 (1) |
| exploit-mitigation | yes | 40 | 0 | 0 | 3 | 1 (0) |
| complexity-class | yes | 43 | 0 | 0 | 2 | 20 (5) |
| consensus-protocol | yes | 37 | 0 | 0 | 2 | 17 (7) |
| programming-contest | yes | 44 | 0 | 0 | 2 | 3 (1) |
| software-metric | yes | 47 | 0 | 0 | 2 | 5 (0) |
| media-player | yes | 37 | 0 | 0 | 1 | 4 (2) |
| physics-engine | yes | 38 | 0 | 0 | 1 | 3 (0) |
| tech-conference | yes | 39 | 0 | 0 | 1 | 1 (0) |
| microprocessor | yes | 78 | 0 | 0 | 0 | 49 (4) |

## Per category

### bug: Name a type of bug · *A code defect type, not a symptom (crash, lag), process (debugging), test term, incident*
- **misaligned**: goto fail («never one specific instance of a bug»)
- **gap**: concurrency bug («concurrency defects»)

### game-engine: Name a game engine · *An engine you can name, not a library, framework, API or rendering library*
- **misaligned**: Ogre3D («Libraries and frameworks»)
- form of an existing line (alias pass): Cocos → Cocos2d
- excluded, cost 2+: Pygame

### gpu-microarchitecture: Name a GPU microarchitecture · *GPU design generations, not card models or chip codes like GA102*
- **misaligned**: Alchemist («Alchemist and Battlemage are product lines on Xe-family desi»)

### cryptographic-hardness-assumption: Name a cryptographic hardness assumption · *A specific hard problem a proof relies on; P≠NP, one-way functions and goals don't count*
- **misaligned**: lattice problems («lattice problems is a family, not one answer»)
- form of an existing line (alias pass): knapsack problem → Merkle-Hellman knapsack problem

### linux-device-node: Name a Linux device node · *A fixed device file path under /dev, not numbered instances like /dev/sda1*
- **misaligned**: /dev/shm («Directories under /dev: /dev/shm»)
- excluded, cost 2+: /dev/sda1

### linux-kernel-thread: Name a Linux kernel thread · *Kernel threads only, not user-space daemons like systemd*
- **misaligned**: acpi_thermal_pm («Mechanisms that do not name a thread: softirq, tasklet, work»)

### aapi-computing-pioneer: Name an Asian American or Pacific Islander computing pioneer · *Founders, executives and researchers all count; Japanese-born only if Asian American*
- **gap**: C. L. Liu («Wikipedia must classify them as Asian American»); Tsu-Jae King Liu («notable for work in computing: hardware»)

### cache-replacement-policy: Name a cache replacement policy · *A named eviction rule, from CPUs to web caches; not expiry timers*
- **gap**: OPT («Belady's MIN (align 2026-12-09: Famously called the optimal »); Round robin («Players may name any policy experts call a kind of eviction »)
- form of an existing line (alias pass): FIFO with second chance → second chance; LRU approximation → tree-PLRU; PLRU → tree-PLRU

### portable-media-player: Name a portable media player · *Product lines or firmware, not single models, phones or consoles*
- **gap**: Hi-Res player («high-resolution audio players»); cassette player («cassette and minidisc players»)
- form of an existing line (alias pass): Zen Stone → Creative Zen
- excluded, cost 2+: Game Boy, PSP

### join-algorithm: Name a join algorithm · *How rows get matched, not join types like inner or left; a bare family like Hash won't do*
- **gap**: Broadcast join («Distributed and streaming join methods that have a name in t»)
- excluded, cost 2+: Cross join, Equi-join, Inner join, Left join, Natural join, Theta join

### software-failure: Name a software failure · *A named incident or disaster, not outages or general bug types*
- form of an existing line (alias pass): CrowdStrike outage → 2024 CrowdStrike incident; Knight Capital glitch → Knight Capital 2012 trading loss
- excluded, cost 2+: Stuxnet

### fuzzer: Name a fuzzer · *Not web proxies or scanners like Burp Suite or OWASP ZAP; not ClusterFuzz or OSS-Fuzz*
- excluded, cost 2+: ClusterFuzz, OSS-Fuzz

### computational-geometry-algorithm: Name a computational geometry algorithm · *Named algorithms, not problems, formulas, data structures or shapes*
- excluded, cost 2+: Convex hull, Voronoi diagram

### clustering-algorithm: Name a clustering algorithm

### elliptic-curve: Name an elliptic curve · *A specific named curve, not a general model or signature or key-exchange scheme built on it*
- form of an existing line (alias pass): Goldilocks → Curve448
- excluded, cost 2+: Ed25519

### exploit-mitigation: Name an exploit mitigation · *OS or hardware defence, not web or general security tools*
- form of an existing line (alias pass): CET → Control-flow Enforcement Technology (CET); Canary → stack canary; Non-executable stack → NX bit

### complexity-class: Name a complexity class · *Theory classes of problems, not Big-O growth rates*
- excluded, cost 2+: O(1), O(n), O(n^2), exponential, polynomial

### consensus-protocol: Name a consensus protocol · *A named protocol, not any proof-of-anything (like proof of work) or two-phase commit*
- excluded, cost 2+: 2PC, PoS, PoW, Proof of Stake, Proof of Work, Three-phase commit, Two-phase commit

### programming-contest: Name a programming contest or online judge (not a national or regional olympiad) · *Worldwide contests and judges, not just algorithm puzzle sites; no series like Codeforces Round*
- excluded, cost 2+: USACO

### software-metric: Name a software metric · *Name a specific software engineering metric, not a raw count, family like complexity, FPS or ping*

### media-player: Name a media player · *Player apps, not streaming services, servers, devices, libraries or engines*
- form of an existing line (alias pass): Windows Media Player Classic → Media Player Classic
- excluded, cost 2+: Audacity, Spotify

### physics-engine: Name a physics engine · *The physics library itself, not a game engine, robot simulator, or a binding/wrapper*
- form of an existing line (alias pass): Cannon → Cannon.js; FleX → NVIDIA Flex; matter → Matter.js

### tech-conference: Name a tech conference or trade show · *A recurring series, industry or academic, not a single year's edition*

### microprocessor: Name a microprocessor · *A specific CPU chip, not a brand (Pentium, Athlon), architecture, or microcontroller*
- excluded, cost 2+: Pentium, PowerPC, RISC-V, x86

## Changes since 2026-12-09-step3

Probes whose class moved, on the same probes (`--probes-from`).
103 probes moved.


- **bug**: Floating point bug: form → split; edge case: split → excluded; regression: misaligned → split
- **game-engine**: Cocos: gap → form; Corona: gap → split; XNA: excluded → split; XNA Game Studio: excluded → split
- **gpu-microarchitecture**: Arc: excluded → split
- **cryptographic-hardness-assumption**: SHA-256 collision: misaligned → excluded; knapsack problem: gap → form; lattice problems: excluded → misaligned; pairing-based assumptions: excluded → split
- **linux-device-node**: /dev/fd: misaligned → split; /dev/modem: excluded → split
- **linux-kernel-thread**: acpi_thermal_pm: split → misaligned; irq/9-acpi: misaligned → accepted; swapper: misaligned → accepted
- **aapi-computing-pioneer**: Chieko Asakawa: split → excluded; Takeo Kanade: misaligned → split
- **cache-replacement-policy**: LIFO: misaligned → accepted; Optimal: gap → split; Round robin: excluded → gap
- **portable-media-player**: Hi-Res player: split → gap; MiniDisc: misaligned → accepted; Minidisc player: split → accepted; Zen Stone: split → form; cassette player: split → gap
- **join-algorithm**: Hash: misaligned → excluded; In-memory hash join: misaligned → accepted; Merge: misaligned → split
- **software-failure**: CrowdStrike: misaligned → accepted; CrowdStrike outage: excluded → form; Excel 65536 rows: split → excluded; Gangnam Style Excel bug: gap → split; GitLab database deletion: gap → split; Stuxnet: split → excluded
- **fuzzer**: Burp Intruder: excluded → split; ClusterFuzz: misaligned → excluded; KLEE: excluded → split; OSS-Fuzz: misaligned → excluded; random input generator: split → excluded
- **computational-geometry-algorithm**: Convex hull: split → excluded; Convex hull algorithms: split → excluded; Delaunay triangulation: misaligned → split; Line segment intersection: split → excluded; Nearest neighbor search: split → excluded; Polygon triangulation: split → excluded; Polyline simplification: split → excluded; Ray tracing: excluded → split; Voronoi diagram: split → excluded; closest pair problem: split → excluded
- **clustering-algorithm**: KNN: excluded → split; Leiden: misaligned → accepted; Louvain: misaligned → accepted; k-nearest neighbors: excluded → split
- **elliptic-curve**: Bitcoin curve: gap → split; Edwards curve: misaligned → excluded; Montgomery curve: misaligned → excluded; Twisted Edwards: misaligned → excluded; Weierstrass curve: misaligned → excluded; y^2 = x^3 + 7: misaligned → accepted
- **exploit-mitigation**: Heap canaries: gap → split; Spectre mitigation: misaligned → accepted
- **complexity-class**: exponential: misaligned → excluded; vp: split → excluded
- **consensus-protocol**: 3PC: split → excluded; BFT: excluded → split; Bullying algorithm: split → excluded; Byzantine Fault Tolerance: excluded → split; Delegated Proof of Stake: split → excluded; PoS: misaligned → excluded; Proof of Authority: misaligned → excluded; Proof of Stake: misaligned → excluded; Three-phase commit: split → excluded
- **programming-contest**: ABC: gap → excluded; Codeforces Round: misaligned → excluded; Hackerrank contests: form → split
- **software-metric**: Code size: split → excluded; open issues: misaligned → excluded
- **media-player**: Video.js: misaligned → excluded
- **physics-engine**: Cannon: split → form; Pymunk: misaligned → excluded
- **tech-conference**: NAB Show: misaligned → accepted
- **microprocessor**: AMD Athlon: misaligned → excluded; Apple M1: misaligned → accepted; Apple M2: misaligned → accepted; Athlon: misaligned → excluded; Celeron: split → excluded; Core i7: split → excluded; Core i9: split → excluded; Duron: split → excluded; EPYC: split → excluded; Intel Atom: split → excluded; Intel Core i3: split → excluded; Intel Core i5: split → excluded; Intel Core i7: split → excluded; Intel Pentium: misaligned → excluded; Intel Pentium Dual-Core: split → excluded; Intel i9: split → excluded; M1: misaligned → accepted; Pentium: misaligned → excluded; Ryzen 7: split → excluded; Xeon: split → excluded