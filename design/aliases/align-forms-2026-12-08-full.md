# Aliases from align's form rows (2026-12-08-full)

`scripts/bank/align-forms.py`: owner, 2026-12-08, "(1) yes". Each row was checked by Sonnet (same entry, or a level-shifted form pointing only to it) and by the alias pass's mechanical checks.
181 added, 82 dropped.


## 3d-model-file-format: Name a 3D model file format

- **added** FBX file → FBX
- **added** OBJ file → OBJ

## acpi-table: Name an ACPI table

- dropped APIC → MADT: Sonnet: APIC is the interrupt controller; also ambiguous with other tables like MADT only by expansion.

## architectural-pattern: Name an architectural pattern

- **added** Microkernel → microkernel architecture
- **added** N-tier → layered architecture
- dropped Onion → onion architecture: a single common English word
- **added** Space-based → space-based architecture

## assistive-technology: Name an assistive or accessibility technology

- dropped High contrast mode → Windows High Contrast: Sonnet: Generic feature across OSes (macOS Increase Contrast, Windows High Contrast); ambiguous between entries.
- dropped braille screen → refreshable braille display: Sonnet: Ambiguous; could mean braille display or screen reader; not a standard name.

## black-computing-pioneer: Name a Black pioneer in computing

- **added** Emeagwali → Philip Emeagwali
- **added** Skip Ellis → Clarence Ellis

## build-tool: Name a build tool

- **added** make.exe → make

## cache-replacement-policy: Name a cache replacement policy

- dropped FIFO with second chance → second chance: holds another entry's name (FIFO)
- dropped LRU approximation → tree-PLRU: Sonnet: Broad category; includes clock, second chance, PLRU variants, not only tree-PLRU.
- **added** MRU eviction → MRU
- dropped PLRU → tree-PLRU: Sonnet: Ambiguous: could mean bit-PLRU or tree-PLRU, both separate entries.

## chatbot: Name a chatbot or AI assistant

- dropped Alexa+ → Alexa: Sonnet: Alexa+ is Amazon's distinct generative-AI successor service with its own identity, not original Alexa.

## ci-service: Name a continuous integration service

- dropped Woodpecker → Woodpecker CI: a single common English word

## classic-ai-program: Name an AI program from before 2012

- **added** ALICE chatbot → ALICE
- **added** Deep Blue chess → Deep Blue

## code-smell: Name a code smell

- **added** Comments explaining bad code → comments as deodorant

## collision-detection-algorithm: Name a collision detection algorithm

- dropped Grid → uniform grid: Sonnet: Ambiguous: could mean spatial hash or uniform grid, both grid-based entries.

## column-encoding-scheme: Name a column encoding scheme

- **added** delta-of-delta → Delta-of-delta encoding

## computer-port: Name a computer port or connector

- **added** 3.5mm → 3.5mm TRS
- dropped 3.5mm audio jack → phone connector: Sonnet: Audio jack is already an alias of phone connector; 3.5mm TRS is a separate entry.

## concurrency-control-protocol: Name a concurrency control protocol

- **added** 2-phase locking → two-phase locking

## cpu-side-channel-attack: Name a CPU side-channel attack

- **added** Meltdown v3 → Meltdown

## cpu-socket: Name a CPU socket

- **added** AMD AM4 → AM4

## dec-computer: Name a Digital Equipment Corporation computer

- **added** DEC VAX → VAX

## defunct-computer-company: Name a computer hardware company that no longer exists

- dropped Amiga → Amiga Corporation: Sonnet: Amiga is also the computer platform/line (Commodore Amiga), not just the company; ambiguous.

## distributed-hash-table: Name a distributed hash table

- **added** Apache Cassandra → Cassandra token ring
- dropped Bamboo → Bamboo DHT: a single common English word
- dropped Cassandra → Cassandra token ring: a single common English word
- dropped Freenet → Freenet key routing: Sonnet: Freenet is the whole network; the entry is its key routing, so it's broader.

## dns-record-type: Name a DNS record type

- **added** AAAA record → AAAA
- **added** PTR record → PTR

## documentation-generator: Name a documentation generator

- **added** Doxygen (C++) → Doxygen

## domain-specific-language: Name a domain-specific language

- **added** SQL query language → SQL

## dynamic-programming-problem: Name a dynamic programming problem

- dropped Partition equal subset sum → partition problem: Sonnet: Specific LeetCode variant of subset sum; distinct from partition problem entry, overlaps with subset sum.
- **added** Shortest path Floyd-Warshall → Floyd–Warshall
- **added** TSP bitmask DP → traveling salesman problem

## elliptic-curve: Name an elliptic curve

- dropped Goldilocks → Curve448: a single common English word

## exploit-mitigation: Name an exploit mitigation

- **added** ASLR randomization → ASLR
- dropped CET → Control-flow Enforcement Technology (CET): Sonnet: Could mean Shadow Stack (CET), Intel CET, or Windows CET entries; ambiguous with siblings.
- dropped Canary → stack canary: a single common English word
- dropped Non-executable stack → NX bit: Sonnet: Narrower than NX bit; refers to stack-only non-execution, not the general mitigation.
- **added** Stack smashing protector (SSP) → ProPolice

## fft-algorithm: Name an FFT algorithm

- **added** Bruun → Bruun's FFT algorithm
- **added** Pease → Pease FFT
- **added** Radix-2 DIT → Cooley-Tukey
- **added** decimation in frequency → decimation-in-frequency FFT
- **added** decimation in time → decimation-in-time FFT
- **added** mixed radix → mixed-radix FFT
- dropped mixed-radix → mixed-radix FFT: already a key of the entry
- **added** radix-2 DIF → Cooley-Tukey

## floating-point-format: Name a floating-point format

- dropped 80-bit extended → x87 extended: Sonnet: Also fits Intel 8087 80-bit extended, Apple SANE extended, and 68881 entries; ambiguous.

## frontend-ui-library: Name a front-end UI library

- dropped Radix → Radix UI: a single common English word

## game-ai-technique: Name a game AI technique

- dropped blackboard → blackboard architecture: a single common English word

## game-engine: Name a game engine

- dropped Cocos → Cocos2d: Sonnet: Ambiguous: could mean Cocos2d, Cocos2d-x, or Cocos Creator, which are distinct entries.

## garbage-collection-algorithm: Name a garbage collection algorithm

- **added** Boehm → Boehm GC
- dropped copying → copying garbage collection: Sonnet: Broader shorthand; could mean copying collection generally, Cheney's, Baker's, or Bartlett's mostly-copying.

## gradient-based-optimizer: Name a gradient-based optimizer

- **added** Nesterov → Nesterov accelerated gradient
- **added** mini-batch SGD → SGD

## graph-algorithm: Name a graph algorithm

- **added** Yen's k-shortest → Yen's k-shortest paths

## graphics-api: Name a graphics API

- **added** OpenGL 4.6 → OpenGL

## graphics-card: Name a graphics card

- **added** GT 710 → GeForce GT 710
- **added** GTX 1060 → GeForce 10
- **added** GTX 1660 → GeForce GTX 16
- **added** GTX 750 Ti → GeForce 700
- dropped GeForce 3080 → GeForce RTX 30: holds another entry's name (GeForce)
- dropped NVIDIA GeForce RTX 4090 → GeForce RTX 40: holds another entry's name (GeForce)
- **added** RTX 2060 → GeForce RTX 20
- **added** RTX 2080 Ti → GeForce RTX 20
- **added** RTX 3060 → GeForce RTX 30
- **added** RTX 3090 → GeForce RTX 30
- **added** RTX 4070 → GeForce RTX 40
- **added** RX 480 → Radeon 400
- dropped Radeon 7900 XTX → RX 7900 XTX: holds another entry's name (Radeon)

## hardware-description-language: Name a hardware description language

- **added** Altera HDL → AHDL

## home-computer-1980s: Name a home computer from the 1980s

- **added** Tandy TRS-80 Color Computer → TRS-80 Color Computer

## hypervisor: Name a hypervisor

- dropped Qemu/KVM → KVM: Sonnet: Names two entries, QEMU and KVM; ambiguous, not exactly KVM.

## image-file-format: Name an image file format

- **added** PNG image → PNG

## instant-messenger: Name an instant messenger

- **added** Teams → Microsoft Teams

## instruction-set-architecture: Name an instruction set architecture

- **added** motorola 68k → Motorola 68000

## integer-sequence: Name an integer sequence

- dropped Motzkin → Motzkin numbers: Sonnet: Could mean Motzkin paths, Motzkin polynomials, or Theodore Motzkin the mathematician; ambiguous

## it-outage: Name a famous IT outage

- **added** AT&T outage 1990 → AT&T long-distance crash
- dropped Azure Front Door outage → Azure Front Door outage 2025: Sonnet: Multiple Azure Front Door outages exist; no year, ambiguous between incidents.
- dropped British Airways → British Airways outage 2017: Sonnet: Broader company name; could mean other BA incidents or things.
- dropped Cloudflare down → Cloudflare outage (2019): Sonnet: Cloudflare had several outages (2019, 2020, 2022); ambiguous.
- **added** Dyn DNS attack → Dyn DDoS
- **added** Facebook BGP → Facebook outage
- **added** Facebook down 2021 → Facebook outage
- dropped GitLab outage → GitLab database deletion: Sonnet: Generic; GitLab has had other outages besides the database deletion.
- dropped Google Gmail outage → Gmail outage 2020: Sonnet: No year; Gmail had multiple outages, not clearly the 2020 one.
- **added** Healthcare.gov crash → Healthcare.gov launch
- **added** OVHcloud fire → OVHcloud fire 2021
- dropped Southwest Airlines → Southwest meltdown 2022: Sonnet: Broader company name, not specifically the 2022 meltdown.
- **added** Ticketmaster Taylor Swift crash → Ticketmaster presale crash 2022

## javascript-engine: Name a JavaScript engine

- **added** Firefox SpiderMonkey → SpiderMonkey
- **added** Safari JSC → JavaScriptCore

## join-algorithm: Name a join algorithm

- **added** Batched key access → batched key access join
- **added** Block nested loop → block nested-loop join
- dropped Broadcast join → broadcast hash join: Sonnet: Could mean broadcast nested loop join or other broadcast variants; not specifically hash.
- **added** Index nested loop → index nested-loop join
- **added** Nested loops → nested-loop join
- **added** Sort merge → sort-merge join
- dropped Sort-merge → sort-merge join: already a key of the entry

## keyboard-layout: Name a keyboard layout

- **added** Canadian CSA → CSA keyboard
- **added** Dvorak-programmer → Programmer Dvorak
- **added** JIS → JIS (JP106)
- **added** Kana layout → Japanese kana layout

## language-designer: Name a programming language designer

- **added** Larry Wall's Perl → Larry Wall

## language-feature: Name a programming language feature

- **added** closures capture → closure
- dropped for loop → Loop: Sonnet: A specific loop kind, a sub-form of Loop with its own identity.
- dropped while loop → Loop: Sonnet: A specific loop kind, a sub-form of Loop with its own identity.

## lgbtq-person-in-computing: Name an LGBTQ+ person in computing

- **added** Lynn Conway trans → Lynn Conway
- **added** Tim Cook CEO → Tim Cook

## linux-boot-parameter: Name a Linux kernel boot parameter

- **added** apparmor=0 → apparmor
- dropped audit=0 → audit: Sonnet: audit=1 is a separate entry; audit=0 is ambiguous between them
- **added** hugepages=512 → hugepages
- **added** intel_iommu=on → intel_iommu
- **added** loglevel=7 → loglevel
- **added** maxcpus=1 → maxcpus
- **added** mem=2G → mem
- **added** panic=10 → panic
- **added** pci=noacpi → pci
- **added** selinux=0 → selinux
- **added** transparent_hugepage=never → transparent_hugepage

## linux-kernel-config-option: Name a Linux kernel config option

- **added** CONFIG_ACPI → ACPI
- **added** CONFIG_AUDIT → audit
- **added** CONFIG_BPF_SYSCALL → BPF
- **added** CONFIG_BTRFS_FS → Btrfs
- **added** CONFIG_CGROUPS → cgroups
- **added** CONFIG_FTRACE → ftrace
- **added** CONFIG_IPV6 → IPv6
- dropped CONFIG_KVM → KVM: an Inbox line's key
- **added** CONFIG_NAMESPACES → Linux namespaces
- **added** CONFIG_NETFILTER → Netfilter
- **added** CONFIG_NUMA → NUMA
- **added** CONFIG_PROC_FS → procfs
- **added** CONFIG_SECCOMP → seccomp
- **added** CONFIG_SECURITY → Linux Security Modules
- **added** CONFIG_SECURITY_SELINUX → SELinux
- **added** CONFIG_SWAP → swap
- **added** CONFIG_SYSFS → sysfs
- **added** CONFIG_TMPFS → tmpfs

## linux-sysctl-key: Name a Linux sysctl key

- **added** vm.drop_caches → drop_caches

## map-software: Name a map app or GIS program

- **added** Google Maps app → Google Maps

## matrix-factorization: Name a matrix factorization

- dropped Hessenberg → Hessenberg reduction: Sonnet: Ambiguous: Hessenberg reduction vs Hessenberg-triangular reduction; also matrix form, not just a factorization.
- **added** LDU → LDU decomposition
- **added** LUP → LU decomposition
- **added** PLU → LU decomposition
- **added** SVD decomposition → singular value decomposition

## mcmc-sampling-algorithm: Name an MCMC sampling algorithm

- dropped Riemann manifold HMC → Riemannian manifold Hamiltonian Monte Carlo: holds another entry's name (Hamiltonian Monte Carlo)
- dropped Slice → slice sampling: Sonnet: Ambiguous; could mean slice sampling, elliptical slice, or other slice entries.
- **added** reversible jump → reversible-jump MCMC

## media-player: Name a media player

- dropped Windows Media Player Classic → Media Player Classic: Sonnet: Conflates Windows Media Player and Media Player Classic; ambiguous between two entries, not a real name.

## memory-allocator: Name a memory allocator

- **added** tcmalloc (google) → tcmalloc

## memory-consistency-model: Name a memory consistency model

- dropped Sequential → sequential consistency: a single common English word
- dropped TSO → x86-TSO: Sonnet: Ambiguous between x86-TSO and SPARC TSO; also the generic Total Store Order.

## memory-technology: Name a computer memory technology

- **added** L1 cache → cache memory
- **added** L2 cache → cache memory
- **added** Magnetic-tape data storage → magnetic tape

## mobile-operating-system: Name a smartphone or mobile operating system

- **added** Android 14 → Android
- **added** Nokia S40 → Series 40

## multiplication-algorithm: Name a multiplication algorithm

- **added** Box method → grid method
- **added** Schoolbook multiplication → long multiplication

## music-software: Name a music-making program

- **added** Propellerhead Reason → Reason

## named-graph: Name a named graph or graph family

- dropped Complete bipartite → complete bipartite graph: holds another entry's name (bipartite graph)

## non-cryptographic-hash-function: Name a non-cryptographic hash function

- dropped Fletcher checksum → Fletcher's checksum: Sonnet: Entry covers Fletcher-16/32 variants, but Fletcher-4 is a separate entry; the name is ambiguous between them.
- **added** djb2 hash → djb2

## numerical-quadrature-rule: Name a numerical quadrature rule

- dropped Gauss-Chebyshev → Gauss–Chebyshev quadrature: Sonnet: Ambiguous: could mean Gauss–Chebyshev quadrature or its second-kind variant, which is a separate entry.
- **added** Gauss-Lobatto → Gauss–Lobatto quadrature

## operating-system: Name an operating system

- dropped atlas → Atlas Supervisor: a single common English word

## parser-generator: Name a parser generator

- dropped yacc/bison → yacc: Sonnet: Names two entries, yacc and Bison; ambiguous, not exactly the yacc entry.

## parsing-algorithm: Name a parsing algorithm

- **added** LR(0) → LR(0) parsing
- **added** LR(1) → canonical LR parser
- **added** Operator precedence → operator-precedence parser
- dropped PEG → PEG parsing: an Inbox line's key
- **added** Packrat → packrat parser

## physics-engine: Name a physics engine

- **added** Box2D physics → Box2D
- dropped Cannon → Cannon.js: Sonnet: Ambiguous: could mean Cannon.js or a different thing; also cannon-es is a fork.
- dropped FleX → NVIDIA Flex: a single common English word
- **added** Rapier physics → Rapier
- **added** Unreal Chaos → Chaos
- dropped matter → Matter.js: Sonnet: Too generic; lacks '.js' and could mean the word matter or Digital Molecular Matter.

## portable-media-player: Name a portable media player

- **added** Walkman Cassette → Walkman

## post-quantum-signature-scheme: Name a post-quantum signature scheme

- dropped Winternitz → Winternitz one-time signature: Sonnet: Ambiguous: could mean Winternitz one-time signature or W-OTS+ variants; also Winternitz is a name, not specific scheme.

## procedural-noise-function: Name a procedural noise function

- **added** Ken Perlin's noise → Perlin noise

## process-vm: Name a bytecode virtual machine

- **added** Tcl VM → Tcl

## profiler: Name a profiler

- **added** Xcode Instruments → Instruments

## programming-contest: Name a programming contest or online judge (not a national or regional olympiad)

- **added** CSES → CSES Problem Set
- **added** Codeforces.com → Codeforces
- **added** Google Kick Start → Kick Start
- dropped Hackerrank contests → HackerRank: Sonnet: Refers to contests on the platform, not the platform itself; ambiguous in scope.

## programming-paradigm: Name a programming paradigm

- **added** Agent-oriented → Agent-oriented programming
- dropped Generic → generic programming: a single common English word
- dropped Pure functional → functional programming: Sonnet: Maps to purely functional programming, a distinct entry from functional programming.

## proof-system: Name a proof system

- dropped Fitch → Fitch-style natural deduction: a single common English word
- dropped Tableaux → Beth tableaux: Sonnet: Generic term; matches several tableaux entries, not specifically Beth tableaux.

## refactoring: Name a refactoring

- **added** Replace Magic Number with Constant → replace magic literal

## removable-storage: Name an optical disc or removable storage format

- dropped 5.25 inch floppy → 5.25-inch floppy disk: holds another entry's name (floppy disk)

## routing-protocol: Name a routing protocol

- **added** EIGRP routing → EIGRP
- **added** OSPF routing → OSPF

## scheduling-algorithm: Name a scheduling algorithm

- dropped Max-min fair share → Max-min fairness: holds another entry's name (Proportional share scheduling)

## serialization-format: Name a data serialization format

- dropped ORC → Apache ORC: a single common English word

## shading-technique: Name a shading technique

- dropped toon → cel shading: a single common English word

## sigint-codename: Name a leaked NSA or GCHQ program codename

- **added** NSA PRISM → PRISM

## simd-extension: Name a SIMD extension

- **added** MMX+ → Extended MMX
- **added** RISC-V V → RVV

## socket-address-family: Name a socket address family

- **added** AF_INET6 (IPv6) → AF_INET6
- dropped local → AF_UNIX: a single common English word

## software-failure: Name a software failure

- **added** Apollo 11 1202 alarm → Apollo 1202 alarm
- **added** Ariane 5 explosion → Ariane 5 Flight 501
- **added** Denver airport baggage system → Denver International Airport baggage system
- **added** Denver baggage → Denver International Airport baggage system
- **added** Intel FDIV → Pentium FDIV bug
- dropped Knight Capital glitch → Knight Capital 2012 trading loss: holds another entry's name (Knight Capital)
- **added** NASA Mars Polar Lander → Mars Polar Lander
- **added** Northeast blackout → Northeast blackout of 2003
- **added** Patriot missile → Patriot missile Dhahran failure
- **added** Patriot missile failure → Patriot missile Dhahran failure
- **added** Pentium FDIV → Pentium FDIV bug
- **added** Post Office Horizon → Horizon Post Office scandal
- **added** Spectre bug → Spectre
- **added** Therac → Therac-25
- **added** Zune leap year → Zune 30GB leap year bug
- **added** left-pad → npm left-pad incident
- **added** the 2038 problem → Year 2038 problem

## software-license: Name a software license

- **added** apl → Adaptive Public License

## software-metric: Name a software metric

- **added** bugs per KLOC → defect density
- **added** depth of inheritance → DIT

## sorting-algorithm: Name a sorting algorithm

- dropped Bubble → bubble sort: a single common English word

## state-management-library: Name a state management library

- **added** Vue Pinia → Pinia

## stream-processing-system: Name a stream processing system

- **added** Google Dataflow → Google Cloud Dataflow

## string-similarity-measure: Name a string similarity measure

- dropped Dice → Sorensen-Dice coefficient: a single common English word
- **added** Optimal string alignment → optimal string alignment distance
- **added** Sorensen → Sorensen-Dice coefficient
- **added** TF-IDF cosine → cosine similarity

## supercomputer-pre-2000: Name a supercomputer built before 2000

- **added** Thinking Machines CM-2 → Connection Machine

## system-on-chip: Name a system on a chip

- **added** A14 Bionic → Apple A14
- dropped Tensor G3 → Google Tensor G3: holds another entry's name (Google Tensor)

## tcp-congestion-control-algorithm: Name a TCP congestion control algorithm

- **added** HighSpeed → HighSpeed TCP
- **added** Reno TCP → Reno
- dropped Scalable → Scalable TCP: a single common English word
- **added** Vegas TCP → TCP Vegas

## time-series-database: Name a time-series database

- **added** Postgres with Timescale → TimescaleDB
- **added** kdb → kdb+

## timekeeping-bug: Name a timekeeping bug

- dropped 32-bit time overflow → NTP era rollover 2036: Sonnet: Generic; more naturally Year 2038 problem, not NTP era rollover 2036.
- dropped 49.7 day Windows 95 bug → Windows NT 49.7-day rollover: Sonnet: Windows 95 49.7-day bug is a distinct bug from Windows NT rollover.
- **added** GPS rollover → GPS week number rollover
- **added** Patriot missile bug → Patriot missile failure at Dhahran

## unix-daemon: Name a Unix daemon

- **added** journald → systemd-journald

## version-control-system: Name a version control system

- dropped plastic → Unity Version Control: a single common English word

## video-game-console: Name a video game console

- **added** super nintendo → Super Nintendo Entertainment System

## web-framework: Name a web framework

- dropped Ember → Ember.js: a single common English word

## web-server: Name a web server

- dropped Monkey → Monkey HTTP Server: a single common English word

## wiki: Name a wiki

- **added** Ward Cunningham's wiki → WikiWikiWeb

## windows-version: Name a Windows version

- dropped Vista → Windows Vista: a single common English word
- dropped Windows for Workgroups → Windows 3.1: Sonnet: Separate product line spanning 3.1 and 3.11; not exactly Windows 3.1, also covers 3.0-era variants.

## x86-cpu-feature-flag: Name an x86 CPU feature flag

- **added** CLMUL → PCLMULQDQ

## xr-headset: Name a VR or AR headset

- **added** Meta Quest 2 → Meta Quest
- dropped Vive Cosmos → HTC Vive: Sonnet: Separate HTC Vive Cosmos entry exists with its own identity, not the original HTC Vive.
