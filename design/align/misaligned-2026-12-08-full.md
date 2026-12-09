# Misaligned rows from align's full run (2026-12-08-full)

`scripts/bank/align-misaligned.py` (owner, 2026-12-09: "yes" to step 3). Two Sonnet calls per category judged each guess (alias / widen / subtitle / redirect); only rows both calls agreed on changed anything. **Veto any line**: strike it or tell Claude the name.

62 alias, 4 alias dropped, 26 disagreed, 14 redirect, 33 subtitle, 3 widen dropped, 22 widened.

## aapi-computing-pioneer: Name an Asian American or Pacific Islander computing pioneer

- Yao Qizhi: **alias of Andrew Yao** — Chinese name of Andrew Yao, the Turing Award winner already listed.

## apple-macintosh-model: Name an Apple Macintosh model

Subtitle: ~~Any era, servers too; not Apple I, Apple II or Lisa~~ → **Any era, servers too; not Apple I/II, Lisa, or series names like Quadra, Performa, PowerBook**

- Macintosh Performa: **redirect (series)** — Performa is a line covering dozens of models, not one machine.
- Macintosh Quadra: **redirect (series)** — Quadra is a line covering many models, not one machine.
- PowerBook: **redirect (series)** — PowerBook is a line covering many models, not one machine.

## approximate-nearest-neighbor-index: Name an approximate nearest neighbor index

- HNSWFlat: **alias of HNSW** — FAISS's HNSW-with-flat-storage index class is just the HNSW graph index.

## arm-core: Name an ARM core

Subtitle: ~~CPU core designs, not chips like Snapdragon; licensee cores count~~ → **A specific CPU core design, not a chip or family (no Cortex-M, ARM11); licensee cores count**

- ARM Cortex-M: **redirect (family)** — Cortex-M is a family mapping to many core models
- ARM11 ★: **redirect (family)** — ARM11 is a family; maps to ARM1136, ARM1176 and others

## bug: Name a type of bug

Subtitle: ~~A kind of code defect, not a symptom like a crash or lag~~ → **A kind of code defect, not a symptom like a crash or lag, nor a process like debugging**

- Typo ★: **widened: new answer** (Off-by-one) — A typo is a common, nameable kind of code defect players readily name.
- goto fail: **disagreed: no change** — call 1: redirect (Specific incident (Apple SSL bug); not a kind, maps to no particular answer.); call 2: subtitle (Apple's goto fail is one specific incident; player can't infer that)
- regression: **subtitle** — Regression is a process term; subtitle must say such terms are excluded.

## cache-replacement-policy: Name a cache replacement policy

- Belady's ★: **widened: new answer** (Null pointer exception) — Famously called the optimal replacement policy; fair players count it, and no owner ruling blocks it.
- Bélády's algorithm: **alias of Belady's MIN (widened to an answer it already is)** — Same algorithm as Belady's; the out-rule is not inferable from the prompt.
- OPT: **widen dropped: already a name of Belady's MIN; as its alias: a single common English word** — OPT is the standard name for the same optimal replacement policy.

## chatbot: Name a chatbot or AI assistant

Subtitle: ~~(none)~~ → **Must be something you hold a conversation with; help mascots don't count**

- Microsoft Office Assistant: **subtitle** — Clippy-style help helper is rightly out, but players can't infer that from the prompt.

## clustering-algorithm: Name a clustering algorithm

- Leiden: **disagreed: no change** — call 1: widen (Widely used as clustering (e.g. single-cell); fair players count it as clustering.); call 2: subtitle (Same excluded graph community detection clause as Louvain; subtitle must state the rule.)
- Louvain: **disagreed: no change** — call 1: widen (Graph community detection is clustering of nodes; players would reasonably count it.); call 2: subtitle (Graph community detection is excluded by definition; players may reasonably think graph modularity clustering counts, so subtitle should say it.)

## code-smell: Name a code smell

- Deep nesting ★: **widened: new answer** (Off-by-one) — Widely named smell (arrow code); a named symptom of poor design, fair to include.
- Goto: **disagreed: no change** — call 1: subtitle (Goto is a construct, not a named smell; player can't infer exclusion.); call 2: redirect (A language construct, not a named smell; maps to no particular answer.)

## collision-detection-algorithm: Name a collision detection algorithm

Subtitle: ~~Geometry overlap methods, not networks, hitboxes or ray casts~~ → **Overlap algorithms (e.g. SAT, GJK), not bounding shapes, single pair tests, networks or rays**

- AABB ★: **disagreed: no change** — call 1: subtitle (The definition rightly excludes bare bounding shapes, but players can't infer it.); call 2: redirect (A bare shape name spanning AABB tree and swept AABB, so it maps to several answers.)
- Axis-Aligned Bounding Box: **subtitle** — The definition rightly excludes bare bounding shapes, but players can't infer it.
- Axis-aligned bounding box (AABB) overlap test: **subtitle** — A lone overlap test is not an algorithm family; rule is not inferable.
- Bounding box: **subtitle** — The definition rightly excludes bare bounding shapes, but players can't infer it.
- Bounding sphere: **subtitle** — The definition rightly excludes bare bounding shapes, but players can't infer it.
- OBB: **subtitle** — The definition rightly excludes bare bounding shapes, but players can't infer it.
- Oriented bounding box: **subtitle** — The definition rightly excludes bare bounding shapes, but players can't infer it.
- capsule-capsule: **subtitle** — A shape-pair overlap test isn't a named method; rule is not inferable.
- circle-circle: **subtitle** — A shape-pair overlap test isn't a named method; rule is not inferable.
- sphere-sphere: **subtitle** — A shape-pair overlap test isn't a named method; rule is not inferable.

## complexity-class: Name a complexity class

- FP: **widened: new answer** (Heisenbug) — Well-known complexity class; bank already accepts #P and PPAD, so the function-class exclusion is unprincipled.

## computational-geometry-algorithm: Name a computational geometry algorithm

- Delaunay triangulation ★: **disagreed: no change** — call 1: subtitle (Object named alone; subtitle says methods but doesn't rule out outputs clearly.); call 2: redirect (An object that several algorithms build (Bowyer–Watson, Lawson flip, Guibas–Stolfi); not one method.)

## computer-port: Name a computer port or connector

- EIA-232: **disagreed: no change** — call 1: alias (Another name for the serial port's RS-232 standard.); call 2: subtitle (EIA-232 is the same signal standard as RS-232, so it gets the same rule.)
- LPT: **alias of parallel port** — LPT is the name used only for the parallel port.
- RS-232: **disagreed: no change** — call 1: alias (Names the serial port standard; typing it should score serial port.); call 2: subtitle (RS-232 is a signal standard; the subtitle should exclude it.)

## consensus-protocol: Name a consensus protocol

- PoS ★: **disagreed: no change** — call 1: subtitle (Proof of stake is a mechanism, not a named protocol; subtitle only excludes proof of work.); call 2: redirect (Abbreviation of proof of stake, a mechanism spanning several protocols, not one.)
- Proof of Stake ★: **disagreed: no change** — call 1: subtitle (Proof of stake is a mechanism, not a named protocol; subtitle only excludes proof of work.); call 2: redirect (A mechanism used by several answers (Ouroboros, Algorand, Casper FFG), not one protocol.)

## cryptographic-attack: Name a cryptographic attack

- Replay attack ★: **widened: new answer** (Null pointer exception) — Named unprompted; bank already accepts man-in-the-middle and reflection attack, so excluding it is unprincipled.

## cryptographic-hardness-assumption: Name a cryptographic hardness assumption

Subtitle: ~~A hard problem a proof relies on, not P≠NP or one-way functions~~ → **A specific hard problem a proof relies on, not a family, P≠NP or one-way functions**

- lattice problems: **redirect (family)** — Maps to several lattice answers (SVP, CVP, SIS, LWE), none in particular.
- pairing-based assumptions: **redirect (family)** — Names a family covering BDH, co-CDH, SXDH, q-SDH, not one answer.

## defunct-computer-company: Name a computer hardware company that no longer exists

- Packard Bell ★: **widened: new answer** (Null pointer exception) — Company absorbed by Acer, brand retired; same as Compaq, which is in.
- eMachines: **widened: new answer** (Null pointer exception) — Company absorbed by Gateway then Acer, brand retired; same as Compaq, which is in.

## disassembler: Name a disassembler or decompiler

- otool ★: **widened: new answer** (Null pointer exception) — Named unprompted; a fair player counts it as objdump's Mach-O counterpart, and -tv is its disassembly mode.

## display-technology: Name a display technology

- laser projector: **alias of Laser projection** — A laser projector is a device using laser projection; same technology, product-form name.

## domain-specific-language: Name a domain-specific language

- Dockerfile ★: **widened: new answer** (Null pointer exception) — Named notation like Makefile, which is already listed; players name it as a language.

## elliptic-curve: Name an elliptic curve

- Edwards curve: **disagreed: no change** — call 1: subtitle (Player can't infer that model forms are excluded; subtitle must say it.); call 2: redirect (Model form covering several named curves, not one specific curve.)
- Montgomery curve: **disagreed: no change** — call 1: subtitle (Player can't infer that model forms are excluded; subtitle must say it.); call 2: redirect (Model form covering Curve25519, Curve448 and others, so no single answer.)
- Twisted Edwards: **disagreed: no change** — call 1: subtitle (Player can't infer that model forms are excluded; subtitle must say it.); call 2: redirect (Model form covering many curves such as edwards25519 and Ed448.)
- Weierstrass curve: **disagreed: no change** — call 1: subtitle (Player can't infer that model forms are excluded; subtitle must say it.); call 2: redirect (Model form covering many named curves, not one specific curve.)
- y^2 = x^3 + 7: **disagreed: no change** — call 1: alias (Equation defining secp256k1's curve; used only for that one curve.); call 2: redirect (Equation shared by secp256k1, secp224k1, secp192k1 and secp160k1, so no single answer.)

## exploit-mitigation: Name an exploit mitigation

- grsecurity: **disagreed: no change** — call 1: redirect (A patch set bundling several mitigations (PaX, UDEREF, KERNEXEC), not one named defence.); call 2: subtitle (Subtitle says OS or hardware defence; a whole product isn't a named mitigation.)

## fuzzer: Name a fuzzer

- ClusterFuzz ★: **disagreed: no change** — call 1: redirect (Infrastructure that runs several fuzzers (libFuzzer, AFL++, honggfuzz), not one answer.); call 2: widen (Named unprompted; players fairly count Google's fuzzing platform as a fuzzer.)
- OSS-Fuzz ★: **disagreed: no change** — call 1: redirect (Service running several fuzzers (libFuzzer, AFL++, honggfuzz), so it maps to no single answer.); call 2: widen (Named unprompted; players fairly count Google's fuzzing project as a fuzzer.)

## game-ai-technique: Name a game AI technique

Subtitle: ~~A named technique; bare 'pathfinding' or 'state machine' won't do~~ → **A named agent-behaviour technique; not generic pathfinding, state machines or families**

- BFS: **subtitle** — Owner ruling excludes general search not named as game-AI technique; player can't infer it.
- Breadth-first search: **subtitle** — Owner ruling excludes general search not named as game-AI technique; player can't infer it.
- DFS: **subtitle** — General search not named as game-AI technique is out per owner ruling.
- Depth-first search: **subtitle** — General search not named as game-AI technique is out per owner ruling.
- Heuristic search: **redirect (family)** — Broad family covering A*, IDA*, and others, not one specific technique.
- Procedural content generation: **subtitle** — Line is sound: generates content, not agent decisions; subtitle must say so.
- Procedural generation: **subtitle** — Line is sound: generates content, not agent decisions; subtitle must say so.

## game-engine: Name a game engine

- Unreal 5: **alias of Unreal Engine** — Version of Unreal Engine; UE5 and Unreal Engine 5 already listed under it

## gpu-microarchitecture: Name a GPU microarchitecture

- Alchemist: **alias dropped: a single common English word** — Alchemist is the codename for the first-generation Xe-HPG design.
- Battlemage: **alias of Xe2** — Battlemage is the codename for the second-generation Xe2 design.

## graphics-api: Name a graphics API

- Cairo: **widened: new answer** (Null pointer exception) — A 2D vector graphics library for drawing, like Skia and Direct2D, fits the prompt.

## instruction-set-architecture: Name an instruction set architecture

Subtitle: ~~The instruction set itself, not a chip brand or one CPU model~~ → **The instruction set itself, not a chip brand, one CPU model, or an extension or mode**

- Thumb: **subtitle** — Thumb is an ARM instruction set mode; player can't infer exclusion

## join-algorithm: Name a join algorithm

- Hash: **disagreed: no change** — call 1: alias (Bare 'Hash' is shorthand for the hash join, the answer 'hash join'.); call 2: redirect (Names the hash family, which covers several answers, not one specific join.)
- Merge: **alias dropped: a single common English word** — Bare 'Merge' is shorthand for merge join, an alias of sort-merge join.

## keyboard-layout: Name a keyboard layout

Subtitle: ~~Key arrangements, not sizes like 60% or shapes like ANSI~~ → **Key arrangements like QWERTY or Dvorak, not sizes like 60%, shapes like ANSI, or keyboard models**

- Kinesis Advantage layout: **subtitle** — Kinesis Advantage is a keyboard model; its layout is generic QWERTY-based, so the model is out.

## linux-boot-parameter: Name a Linux kernel boot parameter

- console=tty0: **alias of console** — value of console parameter
- console=ttyS0 ★: **alias of console** — value of console parameter
- init=/bin/bash: **alias of init** — value of init parameter
- init=/sbin/init: **alias of init** — value of init parameter
- isolcpus=1-3: **alias of isolcpus** — instance of isolcpus with CPU list value
- nohz_full=1-7: **alias of nohz_full** — instance of nohz_full with CPU list value
- root=/dev/sda1: **alias of root** — value of root parameter
- root=UUID=: **alias of root** — value form of root parameter

## linux-device-node: Name a Linux device node

- /dev/cdrom: **alias of /dev/sr0** — Conventional symlink to the optical drive node /dev/sr0.
- /dev/stderr ★: **widened: new answer** (Null pointer exception) — Universally known /dev path; fair player counts it, no owner ruling excludes.
- /dev/stdin ★: **widened: new answer** (Null pointer exception) — Universally known /dev path; fair player counts it, no owner ruling excludes.
- /dev/stdout ★: **widened: new answer** (Null pointer exception) — Universally known /dev path; fair player counts it, no owner ruling excludes.

## linux-kernel-thread: Name a Linux kernel thread

- cpuhp/0: **alias of cpuhp** — Per-CPU instance of the cpuhp hotplug thread answer
- irq/9-acpi: **disagreed: no change** — call 1: subtitle (Per-IRQ threads have no family name; instance form not inferable); call 2: redirect (irq/N-name threads are per-IRQ handlers; no single answer)
- jbd2/sda1-8: **alias of jbd2** — Per-device instance of the jbd2 journal thread
- kcompactd0 ★: **alias of kcompactd** — Per-node instance of kcompactd
- ksoftirqd/0: **alias of ksoftirqd** — Per-CPU instance of ksoftirqd
- kswapd0 ★: **alias of kswapd** — Per-node instance of kswapd
- kworker/0:1: **alias of kworker** — Instance of generic kworker workers
- migration/0: **alias of migration** — Per-CPU instance of migration thread
- watchdog/0: **alias of watchdog** — Per-CPU instance of watchdog thread

## linux-system-call: Name a Linux system call

- sys_old_mmap ★: **alias of old_mmap** — sys_ prefix is the kernel symbol form of old_mmap, which is an answer

## logging-library: Name a logging library

Subtitle: ~~A library, not syslog, log collectors or analysis tools like Splunk~~ → **A whole library, not a single function, syslog, log collectors or tools like Splunk**

- NSLog: **subtitle** — NSLog is a single Foundation call; the subtitle never says calls are excluded.

## markup-language: Name a markup language

Subtitle: ~~Includes XML-based data vocabularies, not JSON or YAML~~ → **Includes XML-based data vocabularies, not JSON, YAML, or templating languages**

- Haml: **subtitle** — Haml is a templating language; a player would count it as markup, so the subtitle must say so.

## media-player: Name a media player

- Jellyfin Media Player: **widened: new answer** (Heisenbug) — It is a standalone desktop player app that plays media files and streams, like Plex Media Player.

## memory-allocator: Name a memory allocator

Subtitle: ~~Heap allocators for C-style programs, not garbage collectors~~ → **Named heap allocators for C-style programs, not GCs or malloc-style calls**

- Windows HeapAlloc: **subtitle** — HeapAlloc is an API call into the Windows heap, not a named allocator.

## memory-consistency-model: Name a memory consistency model

- Acquire release: **alias of release-acquire model** — Same release-acquire ordering, just worded differently.
- Acquire-release ★: **alias dropped: already a key of the entry** — Same release-acquire ordering, just worded differently.

## memory-technology: Name a computer memory technology

Subtitle: ~~The storage technology itself, not a product, disc or tape format~~ → **A specific storage technology like DRAM or flash, not a broad family, product, disc or tape format**

- Magnetic recording: **redirect (family)** — Broad principle spanning tape, drum, disk; maps to several answers, none in particular.

## microprocessor: Name a microprocessor

Subtitle: ~~A specific chip, not a brand like Ryzen or an architecture like x86~~ → **A specific CPU chip, not a brand, architecture, or microcontroller**

- ATmega328: **subtitle** — Microcontroller, not microprocessor; subtitle doesn't say so.
- Intel 8051: **subtitle** — 8051 is a microcontroller; players can't infer exclusion.
- Intel Core i5-11600K: **alias of Rocket Lake** — SKU of the Rocket Lake design.
- Intel Core i5-13600K: **alias of Raptor Lake** — SKU of the Raptor Lake design.
- Intel Core i5-7600K: **alias of Intel Kaby Lake** — SKU of the Kaby Lake design.
- Intel Core i7-11700K: **alias of Rocket Lake** — SKU of the Rocket Lake design.
- Intel Core i7-12700K: **alias of Alder Lake** — SKU of the Alder Lake design.
- Intel Core i7-13700K: **alias of Raptor Lake** — SKU of the Raptor Lake design.
- Intel Core i7-7700K: **alias of Intel Kaby Lake** — SKU of the Kaby Lake design.
- Intel Core i9-11900K: **alias of Rocket Lake** — SKU of the Rocket Lake design.
- Intel Core i9-13900K: **alias of Raptor Lake** — SKU of the Raptor Lake design.
- MCS-51: **subtitle** — MCS-51 is a microcontroller family; players can't infer exclusion.
- Raspberry Pi RP2040: **subtitle** — RP2040 is a microcontroller chip; subtitle silent on that.

## parsing-algorithm: Name a parsing algorithm

Subtitle: ~~A grammar-based method, not a tool (Bison, yacc) or regex~~ → **A specific parsing algorithm (e.g. CYK), not a family, a tool (Bison, yacc) or regex**

- Shift-reduce ★: **redirect (family)** — Technique family covering LR, SLR, LALR and others, not one algorithm.
- Shift-reduce parser: **redirect (family)** — Technique family covering LR, SLR, LALR and others, not one algorithm.

## penetration-testing-tool: Name a penetration testing tool

- airodump-ng: **alias of Aircrack-ng** — Part of the Aircrack-ng suite; answer lists suite's other tools as aliases.
- impacket-psexec: **alias of Impacket** — Example script shipped in Impacket; named only for that toolkit.
- impacket-secretsdump: **alias of Impacket** — Example script shipped in Impacket; named only for that toolkit.

## physics-engine: Name a physics engine

- Pymunk: **disagreed: no change** — call 1: alias (Python wrapper bundling Chipmunk2D; name refers only to it); call 2: subtitle (Pymunk is a Python wrapper over Chipmunk; a player cannot infer bindings are excluded.)

## portable-media-player: Name a portable media player

- Sony MZ-R: **alias of Walkman** — Series prefix already listed as 'Sony MZ-R series' under Walkman; MD Walkman line.
- Sony NW-A: **alias of Walkman** — Series prefix matches 'Sony Walkman NW-A series' under Walkman; used only for Walkman.

## post-quantum-signature-scheme: Name a post-quantum signature scheme

- Dilithium3: **alias of ML-DSA** — Parameter set of Dilithium, which is ML-DSA's original submission.
- FALCON-512: **alias of Falcon** — Security level instance of the Falcon scheme.
- ML-DSA-65: **alias of ML-DSA** — Parameter set of ML-DSA; typing it should score ML-DSA.
- SPHINCS+-SHA2: **alias of SLH-DSA** — Instantiation variant of SPHINCS+, which is SLH-DSA's original name.

## procedural-noise-function: Name a procedural noise function

- Perlin noise 3D: **alias of Perlin noise** — 3D is a dimensional form of Perlin noise, so it should score that answer.

## programming-contest: Name a programming contest or online judge (not a national or regional olympiad)

- Codeforces Round: **disagreed: no change** — call 1: redirect (Round is one of many rounds of Codeforces; maps to the site, not one answer); call 2: alias (A Codeforces Round is an instance of the Codeforces contest series on that site.)

## programming-language: Name a programming language

Subtitle: ~~Markup, query and hardware description languages don't count~~ → **Markup, query and hardware description languages, machine code and binaries don't count**

- Machine code: **subtitle** — Machine code is executed directly by hardware, not a compiler/interpreter; player can't infer exclusion.

## proof-system: Name a proof system

Subtitle: ~~A formal logic calculus or proof method, not crypto consensus~~ → **A formal logic calculus with inference rules, not a proof technique or crypto consensus**

- Proof by contradiction: **subtitle** — Generic proof technique, not a named formal system; player can't infer exclusion.
- Truth table: **subtitle** — Semantic evaluation method, not a proof calculus; subtitle should say so.
- mathematical induction: **subtitle** — Generic proof principle/rule, not a system; player can't infer exclusion.

## removable-storage: Name an optical disc or removable storage format

- Jaz drive: **alias of Jaz** — Drive name for the Jaz cartridge; typing it should score Jaz.

## riscv-extension: Name a RISC-V extension

- E: **widened: new answer** (Heisenbug) — I is already accepted, so excluding its reduced sibling E is unprincipled.
- U: **disagreed: no change** — call 1: redirect (U is a privilege mode (misa bit), not an extension; it maps to no answer.); call 2: subtitle (U is a privilege mode (misa bit), not a named extension; the player can't infer that.)

## software-failure: Name a software failure

- CrowdStrike ★: **disagreed: no change** — call 1: subtitle (Definition rightly excludes outages, but subtitle already says outages; player named company, not incident); call 2: widen (Named unprompted by both readers; no owner ruling excludes it, and it is not an alias or redirect.)
- CrowdStrike outage: **disagreed: no change** — call 1: subtitle (Subtitle says 'not outages' yet player typed it; wording must be clearer); call 2: widen (Famous named incident with documented faulty-update story; same event as CrowdStrike.)

## software-license: Name a software license

Subtitle: ~~Published licenses, code or content; not single-company EULAs~~ → **Published licenses, code or content; name a specific one, not a family or a company EULA**

- Creative Commons ★: **redirect (family)** — Names a family of licenses (CC BY, CC0, etc.), mapping to several answers.

## software-metric: Name a software metric

Subtitle: ~~Software engineering measures, not game stats like FPS or ping~~ → **Name a specific software engineering measure, not a family like complexity, or FPS or ping**

- complexity: **redirect (family)** — Names a family spanning cyclomatic, cognitive, Halstead, essential, and design complexity; no single answer.

## spreadsheet-function: Name a spreadsheet function

- FALSE: **widened: new answer** (Null pointer exception) — FALSE() is a documented built-in function in Excel, Sheets and Calc.
- TRUE: **widened: new answer** (Null pointer exception) — TRUE() is a documented built-in function in Excel, Sheets and Calc.

## string-matching-algorithm: Name a string matching algorithm

- Brute force algorithm: **widened: new answer** (Off-by-one) — Named in Charras-Lecroq's handbook beside Not So Naive; fair answer
- Naive algorithm: **alias of Brute Force algorithm (widened to an answer it already is)** — Same method as brute force; the baseline every textbook names
- brute force ★: **alias of Brute Force algorithm (widened to an answer it already is)** — Named unprompted; the standard baseline search, same as brute force algorithm
- naive search: **alias of Brute Force algorithm (widened to an answer it already is)** — Same baseline method; players name it unprompted as a search algorithm

## tech-conference: Name a tech conference or trade show

- Money20/20: **widened: new answer** (Heisenbug) — Recurring fintech conference with substantial technology program; similar to Singapore FinTech Festival, already included.

## terminal-emulator: Name a terminal emulator

Subtitle: ~~Emulator programs or libraries, not shells or multiplexers~~ → **Terminal emulator programs or libraries, not shells, multiplexers, or OS consoles**

- Windows Console: **subtitle** — Conhost is a Windows console subsystem; the out-rule is sound but not inferable from the subtitle.

## texture-compression-format: Name a texture compression format

- ASTC 4x4: **alias of ASTC** — Block-size variant of the ASTC family; typing it should score ASTC
- VK_FORMAT_BC1_RGBA_SRGB_BLOCK: **alias of DXT1** — Vulkan enum value for BC1; maps only to the BC1 answer
- VK_FORMAT_BC1_RGBA_UNORM_BLOCK: **alias of DXT1** — Vulkan enum value for BC1; maps only to the BC1 answer
- VK_FORMAT_BC1_RGB_SRGB_BLOCK: **alias of DXT1** — Vulkan enum value for BC1; maps only to the BC1 answer
- VK_FORMAT_BC1_RGB_UNORM_BLOCK: **alias of DXT1** — Vulkan enum value for BC1; maps only to the BC1 answer

## unix-command: Name a Unix command

- cat /etc/passwd: **alias dropped: holds another entry's name (passwd)** — Invocation of cat with an argument
- cc: **widened: new answer** (Off-by-one) — Standard POSIX-era compiler driver; bank already lists c99, clang, yacc, lex
- chmod 777: **alias of chmod** — chmod invoked with a specific mode
- ls -l: **alias of ls** — ls with a flag
- ls -la: **alias of ls** — ls with combined flags
- ps aux: **alias of ps** — ps with common options
- rm -rf: **alias of rm** — rm with flags
- tar -xzf: **alias of tar** — tar with extract flags

## video-game-console-1990s: Name a video game console from the 1990s

Subtitle: ~~A specific console, handhelds included, not a brand or add-on~~ → **A specific console, handhelds included, not a brand, add-on, or model revision**

- GB: **widened: new answer** (Off-by-one) — Game Boy launched in Europe in 1990, so the Ruling counts it; it needs adding.
- Game Boy ★: **widen dropped: already a name of Game Boy; as its alias: already a key of the entry** — Europe 1990 launch counts per Ruling; named unprompted, so add it.
- Game Boy Pocket: **subtitle** — A Pocket is a revision of the Game Boy, so the subtitle must exclude it.
- Genesis ★: **widened: new answer** (Off-by-one) — Europe 1990 launch counts per Ruling; named unprompted, so add it.
- Mega Drive ★: **alias of Sega Genesis (widened to an answer it already is)** — Same console as Genesis; Europe 1990 launch counts per Ruling.
- Sega Genesis ★: **widen dropped: already a name of Sega Genesis; as its alias: already a key of the entry** — Europe 1990 launch counts per Ruling; named unprompted, so add it.
- TurboGrafx-16 ★: **disagreed: no change** — call 1: subtitle (Launched 1989, so out by date; subtitle should state the date bound.); call 2: widen (Launched in Europe 1990 under owner ruling; named unprompted)

## web-browser: Name a web browser

- Firefox Quantum: **alias of Firefox** — Quantum is a Firefox release branding (v57+), a version of one answer.

## wiki: Name a wiki

Subtitle: ~~Wiki software, hosts or famous sites, not ordinary fan wikis~~ → **Wiki software, hosts or famous sites; name projects, not the Foundation or fan wikis**

- Wikimedia: **subtitle** — Player can't infer the organization is excluded; Wikimedia is not itself a wiki.

## xr-headset: Name a VR or AR headset

Subtitle: ~~Product lines, any era, including military and industrial~~ → **Specific product lines, any era, incl. military and industrial; brands like Oculus don't count**

- Oculus: **redirect (brand)** — Brand spanning Rift, Go, Quest; subtitle says product lines, so no single answer.

★ named by both reader families unprompted, or missed by a real player.
