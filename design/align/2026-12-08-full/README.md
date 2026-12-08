# Align, Phase 0 (2026-12-08-full): does each definition match what the player sees?

Read-only (`scripts/bank/align.py`, `docs/category-card.md`). Per category: the probes the matcher rejects, classed by two J_text calls (prompt + subtitle) and two J_card calls (the scope spec). **gap**: the definition says in, the bank lacks it. **misaligned**: the player's text says in, the definition says out. **excluded**: both out (cost 2+ = both reader families named it unprompted, or a player missed it). **split**: a judge flipped or the views half-disagree.

Totals over 222 categories: 196 gap, 263 form, 164 misaligned, 1384 excluded, 611 split, 41 junk.

| Category | Subtitle | Probes | Misaligned | Gap | Split | Excluded (cost 2+) |
|---|---|---|---|---|---|---|
| microprocessor | yes | 78 | 13 | 2 | 9 | 39 (3) |
| collision-detection-algorithm | yes | 43 | 10 | 2 | 9 | 3 (0) |
| linux-kernel-thread | yes | 39 | 9 | 1 | 3 | 3 (0) |
| linux-boot-parameter | yes | 48 | 8 | 3 | 6 | 4 (1) |
| unix-command | yes | 70 | 8 | 0 | 6 | 9 (0) |
| game-ai-technique | yes | 54 | 7 | 0 | 4 | 11 (1) |
| video-game-console-1990s | yes | 38 | 7 | 0 | 0 | 8 (1) |
| elliptic-curve | yes | 35 | 5 | 2 | 3 | 1 (1) |
| texture-compression-format | yes | 37 | 5 | 0 | 3 | 3 (0) |
| string-matching-algorithm | yes | 38 | 4 | 0 | 6 | 9 (3) |
| post-quantum-signature-scheme | yes | 43 | 4 | 0 | 3 | 10 (1) |
| linux-device-node | yes | 36 | 4 | 0 | 2 | 5 (1) |
| penetration-testing-tool | yes | 56 | 3 | 2 | 1 | 19 (1) |
| computer-port | yes | 48 | 3 | 1 | 8 | 3 (2) |
| bug | yes | 33 | 3 | 1 | 4 | 1 (0) |
| cache-replacement-policy | yes | 47 | 3 | 1 | 2 | 4 (0) |
| proof-system | yes | 48 | 3 | 0 | 4 | 25 (2) |
| apple-macintosh-model | yes | 40 | 3 | 0 | 1 | 5 (0) |
| software-failure | yes | 97 | 2 | 4 | 17 | 32 (0) |
| memory-consistency-model | yes | 34 | 2 | 2 | 3 | 5 (1) |
| fuzzer | yes | 33 | 2 | 1 | 8 | 2 (1) |
| join-algorithm | yes | 38 | 2 | 1 | 2 | 10 (6) |
| parsing-algorithm | yes | 41 | 2 | 0 | 6 | 6 (0) |
| code-smell | yes | 33 | 2 | 0 | 5 | 0 (0) |
| consensus-protocol | yes | 37 | 2 | 0 | 5 | 12 (5) |
| cryptographic-hardness-assumption | yes | 46 | 2 | 0 | 4 | 8 (0) |
| gpu-microarchitecture | yes | 35 | 2 | 0 | 3 | 2 (0) |
| portable-media-player | yes | 42 | 2 | 0 | 3 | 10 (2) |
| defunct-computer-company | yes | 40 | 2 | 0 | 2 | 6 (1) |
| riscv-extension | yes | 36 | 2 | 0 | 2 | 3 (0) |
| clustering-algorithm | no | 33 | 2 | 0 | 1 | 2 (0) |
| arm-core | yes | 33 | 2 | 0 | 0 | 2 (0) |
| spreadsheet-function | yes | 31 | 2 | 0 | 0 | 2 (0) |
| graphics-api | yes | 37 | 1 | 5 | 1 | 3 (0) |
| software-metric | yes | 47 | 1 | 3 | 6 | 0 (0) |
| keyboard-layout | yes | 40 | 1 | 3 | 1 | 11 (0) |
| display-technology | yes | 40 | 1 | 2 | 5 | 10 (1) |
| tech-conference | yes | 39 | 1 | 2 | 2 | 1 (0) |
| programming-contest | yes | 44 | 1 | 2 | 1 | 1 (1) |
| computational-geometry-algorithm | yes | 47 | 1 | 1 | 11 | 19 (1) |
| aapi-computing-pioneer | yes | 44 | 1 | 1 | 6 | 17 (0) |
| domain-specific-language | yes | 56 | 1 | 1 | 6 | 11 (1) |
| exploit-mitigation | yes | 40 | 1 | 1 | 3 | 1 (0) |
| memory-technology | yes | 57 | 1 | 1 | 3 | 19 (1) |
| disassembler | yes | 32 | 1 | 1 | 2 | 5 (2) |
| approximate-nearest-neighbor-index | yes | 33 | 1 | 1 | 1 | 5 (0) |
| logging-library | yes | 31 | 1 | 1 | 1 | 1 (0) |
| web-browser | yes | 29 | 1 | 1 | 1 | 0 (0) |
| linux-system-call | yes | 41 | 1 | 1 | 0 | 4 (0) |
| game-engine | yes | 60 | 1 | 0 | 6 | 4 (1) |
| complexity-class | yes | 43 | 1 | 0 | 4 | 18 (4) |
| procedural-noise-function | yes | 34 | 1 | 0 | 4 | 4 (2) |
| wiki | yes | 35 | 1 | 0 | 4 | 2 (0) |
| chatbot | no | 34 | 1 | 0 | 3 | 2 (0) |
| software-license | yes | 40 | 1 | 0 | 3 | 11 (4) |
| cryptographic-attack | yes | 41 | 1 | 0 | 2 | 4 (0) |
| memory-allocator | yes | 36 | 1 | 0 | 2 | 4 (1) |
| markup-language | yes | 28 | 1 | 0 | 1 | 4 (2) |
| media-player | yes | 37 | 1 | 0 | 1 | 5 (2) |
| physics-engine | yes | 38 | 1 | 0 | 1 | 2 (0) |
| removable-storage | yes | 35 | 1 | 0 | 1 | 9 (6) |
| xr-headset | yes | 43 | 1 | 0 | 1 | 1 (0) |
| instruction-set-architecture | yes | 42 | 1 | 0 | 0 | 4 (0) |
| programming-language | yes | 30 | 1 | 0 | 0 | 0 (0) |
| terminal-emulator | yes | 35 | 1 | 0 | 0 | 4 (2) |
| language-feature | yes | 64 | 0 | 7 | 7 | 2 (0) |
| win32-api-function | yes | 68 | 0 | 7 | 1 | 34 (0) |
| frontend-ui-library | yes | 54 | 0 | 7 | 0 | 15 (0) |
| timekeeping-bug | yes | 42 | 0 | 6 | 7 | 10 (2) |
| hispanic-latino-computing-pioneer | yes | 49 | 0 | 6 | 5 | 28 (1) |
| black-computing-pioneer | yes | 38 | 0 | 5 | 2 | 10 (0) |
| graphics-card | yes | 45 | 0 | 5 | 1 | 2 (0) |
| linux-kernel-config-option | yes | 40 | 0 | 5 | 1 | 9 (4) |
| lgbtq-person-in-computing | yes | 57 | 0 | 4 | 6 | 30 (0) |
| home-computer-1980s | yes | 42 | 0 | 4 | 3 | 2 (0) |
| monitoring-system | yes | 46 | 0 | 4 | 3 | 13 (1) |
| linux-sysctl-key | yes | 37 | 0 | 4 | 2 | 4 (0) |
| color-space | yes | 34 | 0 | 4 | 0 | 2 (0) |
| mcmc-sampling-algorithm | yes | 41 | 0 | 3 | 6 | 4 (1) |
| numerical-quadrature-rule | yes | 36 | 0 | 3 | 2 | 1 (1) |
| lossless-compression-algorithm | yes | 34 | 0 | 3 | 1 | 8 (4) |
| woman-in-computing | yes | 37 | 0 | 2 | 10 | 1 (0) |
| garbage-collection-algorithm | yes | 43 | 0 | 2 | 4 | 5 (0) |
| supercomputer-pre-2000 | yes | 37 | 0 | 2 | 4 | 4 (1) |
| debugger | yes | 36 | 0 | 2 | 3 | 15 (3) |
| dependency-injection-framework | yes | 32 | 0 | 2 | 3 | 0 (0) |
| version-control-system | yes | 33 | 0 | 2 | 3 | 5 (0) |
| matrix-factorization | yes | 37 | 0 | 2 | 2 | 5 (0) |
| state-management-library | yes | 37 | 0 | 2 | 2 | 3 (1) |
| x86-cpu-feature-flag | yes | 45 | 0 | 2 | 2 | 3 (0) |
| computing-benchmark | yes | 33 | 0 | 2 | 1 | 0 (0) |
| linux-perf-event | yes | 41 | 0 | 2 | 1 | 13 (0) |
| package-manager | yes | 35 | 0 | 2 | 1 | 2 (2) |
| routing-protocol | yes | 48 | 0 | 2 | 1 | 18 (2) |
| dns-record-type | yes | 51 | 0 | 2 | 0 | 16 (0) |
| named-graph | yes | 51 | 0 | 2 | 0 | 0 (0) |
| it-outage | yes | 90 | 0 | 1 | 25 | 30 (0) |
| assistive-technology | yes | 38 | 0 | 1 | 10 | 3 (0) |
| column-encoding-scheme | yes | 56 | 0 | 1 | 10 | 32 (0) |
| computational-model | yes | 39 | 0 | 1 | 9 | 3 (1) |
| distributed-hash-table | yes | 39 | 0 | 1 | 5 | 5 (0) |
| image-filter | yes | 41 | 0 | 1 | 5 | 17 (5) |
| javascript-engine | yes | 38 | 0 | 1 | 5 | 9 (3) |
| network-protocol | yes | 41 | 0 | 1 | 5 | 6 (0) |
| concurrency-control-protocol | yes | 37 | 0 | 1 | 4 | 15 (3) |
| emulator | yes | 34 | 0 | 1 | 4 | 2 (1) |
| programming-paradigm | yes | 42 | 0 | 1 | 4 | 5 (0) |
| combinatorial-optimization-heuristic | yes | 34 | 0 | 1 | 3 | 5 (1) |
| dec-computer | yes | 36 | 0 | 1 | 3 | 2 (0) |
| integer-sequence | yes | 40 | 0 | 1 | 3 | 1 (0) |
| profiler | yes | 31 | 0 | 1 | 3 | 1 (0) |
| unix-daemon | yes | 41 | 0 | 1 | 3 | 0 (0) |
| compiler | yes | 37 | 0 | 1 | 2 | 6 (1) |
| css-framework | yes | 39 | 0 | 1 | 2 | 10 (3) |
| floating-point-format | yes | 37 | 0 | 1 | 2 | 3 (1) |
| quantum-algorithm | yes | 36 | 0 | 1 | 2 | 5 (1) |
| serialization-format | no | 37 | 0 | 1 | 2 | 5 (0) |
| social-network | yes | 33 | 0 | 1 | 2 | 2 (1) |
| stream-cipher | yes | 39 | 0 | 1 | 2 | 7 (1) |
| time-series-database | yes | 50 | 0 | 1 | 2 | 9 (0) |
| architectural-pattern | yes | 34 | 0 | 1 | 1 | 5 (0) |
| build-tool | yes | 31 | 0 | 1 | 1 | 2 (1) |
| cms | yes | 30 | 0 | 1 | 1 | 2 (2) |
| cpu-socket | yes | 38 | 0 | 1 | 1 | 1 (0) |
| fft-algorithm | yes | 41 | 0 | 1 | 1 | 9 (1) |
| image-file-format | no | 34 | 0 | 1 | 1 | 4 (1) |
| non-cryptographic-hash-function | yes | 44 | 0 | 1 | 1 | 6 (0) |
| scheduling-algorithm | yes | 37 | 0 | 1 | 1 | 0 (0) |
| sorting-algorithm | no | 32 | 0 | 1 | 1 | 0 (0) |
| static-analysis-tool | yes | 32 | 0 | 1 | 1 | 4 (1) |
| template-engine | yes | 33 | 0 | 1 | 1 | 1 (0) |
| windows-version | yes | 33 | 0 | 1 | 1 | 0 (0) |
| cpu-side-channel-attack | yes | 37 | 0 | 1 | 0 | 1 (0) |
| testing-technique | yes | 36 | 0 | 1 | 0 | 1 (0) |
| unix-signal | yes | 30 | 0 | 1 | 0 | 3 (0) |
| test-framework | yes | 46 | 0 | 0 | 9 | 6 (1) |
| conflict-free-replicated-data-type | yes | 36 | 0 | 0 | 8 | 4 (2) |
| stream-processing-system | yes | 32 | 0 | 0 | 8 | 4 (2) |
| dynamic-programming-problem | yes | 36 | 0 | 0 | 7 | 4 (1) |
| file-sharing | yes | 41 | 0 | 0 | 6 | 12 (5) |
| web-attack | yes | 36 | 0 | 0 | 6 | 14 (8) |
| copy-protection | yes | 33 | 0 | 0 | 5 | 7 (2) |
| documentation-generator | yes | 32 | 0 | 0 | 5 | 3 (1) |
| ide | yes | 35 | 0 | 0 | 5 | 6 (2) |
| parser-generator | yes | 36 | 0 | 0 | 5 | 6 (3) |
| shading-technique | no | 37 | 0 | 0 | 5 | 1 (0) |
| bus-standard | yes | 41 | 0 | 0 | 4 | 1 (0) |
| code-formatter | yes | 33 | 0 | 0 | 4 | 2 (1) |
| cryptographic-hash-function | yes | 35 | 0 | 0 | 4 | 11 (5) |
| database | yes | 40 | 0 | 0 | 4 | 7 (0) |
| web-server | yes | 44 | 0 | 0 | 4 | 13 (2) |
| design-principle | yes | 49 | 0 | 0 | 3 | 12 (2) |
| error-code | yes | 40 | 0 | 0 | 3 | 8 (1) |
| graph-algorithm | yes | 64 | 0 | 0 | 3 | 26 (0) |
| hypervisor | yes | 35 | 0 | 0 | 3 | 5 (0) |
| instant-messenger | yes | 36 | 0 | 0 | 3 | 0 (0) |
| multiplication-algorithm | yes | 42 | 0 | 0 | 3 | 10 (0) |
| music-software | yes | 36 | 0 | 0 | 3 | 0 (0) |
| neural-network-architecture | yes | 32 | 0 | 0 | 3 | 2 (0) |
| process-vm | yes | 36 | 0 | 0 | 3 | 4 (0) |
| refactoring | yes | 38 | 0 | 0 | 3 | 8 (0) |
| simd-extension | yes | 32 | 0 | 0 | 3 | 1 (0) |
| string-similarity-measure | yes | 35 | 0 | 0 | 3 | 6 (3) |
| 3d-model-file-format | yes | 39 | 0 | 0 | 2 | 1 (0) |
| bluetooth-profile | yes | 35 | 0 | 0 | 2 | 9 (3) |
| bootloader | yes | 35 | 0 | 0 | 2 | 7 (1) |
| character-encoding | yes | 36 | 0 | 0 | 2 | 5 (1) |
| git-hosting-service | yes | 33 | 0 | 0 | 2 | 1 (0) |
| hardware-description-language | yes | 39 | 0 | 0 | 2 | 4 (0) |
| ieee-802-standard | yes | 42 | 0 | 0 | 2 | 1 (0) |
| linux-capability | yes | 54 | 0 | 0 | 2 | 26 (1) |
| lock | yes | 47 | 0 | 0 | 2 | 25 (4) |
| operating-system | yes | 43 | 0 | 0 | 2 | 3 (0) |
| orm | yes | 45 | 0 | 0 | 2 | 6 (2) |
| payment-system | yes | 34 | 0 | 0 | 2 | 5 (1) |
| pseudorandom-number-generator | yes | 38 | 0 | 0 | 2 | 5 (3) |
| search-engine | yes | 34 | 0 | 0 | 2 | 6 (0) |
| socket-address-family | yes | 35 | 0 | 0 | 2 | 2 (0) |
| system-on-chip | yes | 42 | 0 | 0 | 2 | 10 (0) |
| tcp-congestion-control-algorithm | yes | 36 | 0 | 0 | 2 | 0 (0) |
| acpi-table | yes | 34 | 0 | 0 | 1 | 2 (0) |
| bug-tracker | yes | 34 | 0 | 0 | 1 | 10 (3) |
| ci-service | yes | 33 | 0 | 0 | 1 | 4 (0) |
| classic-ai-program | yes | 38 | 0 | 0 | 1 | 6 (0) |
| compiler-optimization | yes | 32 | 0 | 0 | 1 | 3 (0) |
| data-structure | no | 35 | 0 | 0 | 1 | 0 (0) |
| design-pattern | yes | 32 | 0 | 0 | 1 | 3 (0) |
| filesystem | yes | 35 | 0 | 0 | 1 | 3 (0) |
| gradient-based-optimizer | yes | 35 | 0 | 0 | 1 | 4 (0) |
| http-status-code | yes | 32 | 0 | 0 | 1 | 1 (0) |
| linux-network-interface-type | yes | 32 | 0 | 0 | 1 | 11 (6) |
| linux-tracing-tool | yes | 34 | 0 | 0 | 1 | 6 (3) |
| malware-family | yes | 46 | 0 | 0 | 1 | 7 (0) |
| map-software | yes | 37 | 0 | 0 | 1 | 1 (0) |
| numerical-root-finding-method | yes | 37 | 0 | 0 | 1 | 4 (0) |
| sigint-codename | yes | 30 | 0 | 0 | 1 | 0 (0) |
| static-site-generator | yes | 34 | 0 | 0 | 1 | 0 (0) |
| text-editor | yes | 33 | 0 | 0 | 1 | 6 (0) |
| unix-shell | yes | 31 | 0 | 0 | 1 | 2 (0) |
| video-codec | yes | 32 | 0 | 0 | 1 | 1 (0) |
| x86-instruction | yes | 31 | 0 | 0 | 1 | 0 (0) |
| block-cipher | yes | 38 | 0 | 0 | 0 | 10 (0) |
| cad-software | yes | 32 | 0 | 0 | 0 | 5 (1) |
| elf-section | yes | 29 | 0 | 0 | 0 | 0 (0) |
| git-subcommand | yes | 33 | 0 | 0 | 0 | 0 (0) |
| historical-cipher | yes | 36 | 0 | 0 | 0 | 2 (0) |
| intel-microarchitecture | yes | 32 | 0 | 0 | 0 | 5 (1) |
| kubernetes-resource-kind | yes | 28 | 0 | 0 | 0 | 1 (0) |
| language-designer | yes | 43 | 0 | 0 | 0 | 8 (0) |
| linux-errno | yes | 29 | 0 | 0 | 0 | 0 (0) |
| mobile-operating-system | yes | 34 | 0 | 0 | 0 | 8 (1) |
| ode-solver | yes | 37 | 0 | 0 | 0 | 1 (0) |
| python-stdlib-module | yes | 78 | 0 | 0 | 0 | 3 (0) |
| rust-crate | yes | 30 | 0 | 0 | 0 | 1 (0) |
| storage-engine | yes | 43 | 0 | 0 | 0 | 24 (3) |
| systemd-directive | yes | 36 | 0 | 0 | 0 | 2 (0) |
| top-level-domain | yes | 51 | 0 | 0 | 0 | 0 (0) |
| turing-award-winner | no | 47 | 0 | 0 | 0 | 3 (1) |
| typeface | yes | 36 | 0 | 0 | 0 | 0 (0) |
| video-game-console | yes | 35 | 0 | 0 | 0 | 0 (0) |
| web-framework | yes | 36 | 0 | 0 | 0 | 2 (0) |
| window-manager | yes | 28 | 0 | 0 | 0 | 0 (0) |

## Per category

### microprocessor: Name a microprocessor · *A specific chip, not a brand like Ryzen or an architecture like x86*
- **misaligned**: ATmega328 («Microcontrollers»); Intel 8051 («Microcontrollers»); Intel Core i5-11600K («Part numbers, SKUs and steppings»); Intel Core i5-13600K («Part numbers, SKUs and steppings»); Intel Core i5-7600K («Part numbers, SKUs and steppings»); Intel Core i7-11700K («Part numbers, SKUs and steppings»); Intel Core i7-12700K («Part numbers, SKUs and steppings»); Intel Core i7-13700K («Part numbers, SKUs and steppings»); Intel Core i7-7700K («Part numbers, SKUs and steppings»); Intel Core i9-11900K («Part numbers, SKUs and steppings»); Intel Core i9-13900K («Part numbers, SKUs and steppings»); MCS-51 («Microcontrollers, single-board computers»); Raspberry Pi RP2040 («SoC marketing names»)
- **gap**: AMD Athlon 64 («Named processor families and brands used as chip names»); ARM Cortex-A72 («Modern named designs and microarchitectures»)
- excluded, cost 2+: PowerPC, RISC-V, x86

### collision-detection-algorithm: Name a collision detection algorithm · *Geometry overlap methods, not networks, hitboxes or ray casts*
- **misaligned**: AABB («a bounding volume is a shape, not a method»); Axis-Aligned Bounding Box («a bounding volume is a shape, not a method»); Axis-aligned bounding box (AABB) overlap test («an AABB overlap check»); Bounding box («"bounding box" alone»); Bounding sphere («a bounding volume is a shape, not a method»); OBB («a bounding volume is a shape, not a method»); Oriented bounding box («a bounding volume is a shape, not a method»); capsule-capsule («a capsule or hitbox»); circle-circle («Single tests and bare shapes»); sphere-sphere («a sphere test»)
- **gap**: CCD («Continuous collision detection: swept AABB tests»); continuous collision detection («Continuous collision detection: swept AABB tests»)
- form of an existing line (alias pass): Grid → uniform grid

### linux-kernel-thread: Name a Linux kernel thread · *Kernel threads only, not user-space daemons like systemd*
- **misaligned**: cpuhp/0 («Per-instance names»); irq/9-acpi («Per-instance names»); jbd2/sda1-8 («Per-instance names»); kcompactd0 («Named by family, not by its per-CPU or per-node copy»); ksoftirqd/0 («Named by family, not by its per-CPU or per-node copy»); kswapd0 («Named by family, not by its per-CPU or per-node copy»); kworker/0:1 («Per-instance names»); migration/0 («Per-instance names»); watchdog/0 («Named by family, not by its per-CPU or per-node copy»)
- **gap**: kdmflush («kthread-based workers by their family name»)

### linux-boot-parameter: Name a Linux kernel boot parameter · *Kernel's own options, not GRUB or bootloader settings like splash*
- **misaligned**: console=tty0 («Values and instances»); console=ttyS0 («Values and instances»); init=/bin/bash («Values and instances»); init=/sbin/init («Values and instances»); isolcpus=1-3 («Values and instances»); nohz_full=1-7 («Values and instances»); root=/dev/sda1 («Values and instances»); root=UUID= («Values and instances»)
- **gap**: nosmp («Any parameter the kernel's own documentation names»); single («Any parameter the kernel's own documentation names»); vga= («Any parameter the kernel's own documentation names»)
- form of an existing line (alias pass): apparmor=0 → apparmor; audit=0 → audit; hugepages=512 → hugepages; intel_iommu=on → intel_iommu; loglevel=7 → loglevel; maxcpus=1 → maxcpus; mem=2G → mem; panic=10 → panic; pci=noacpi → pci; selinux=0 → selinux; transparent_hugepage=never → transparent_hugepage
- excluded, cost 2+: splash

### unix-command: Name a Unix command · *Standard Unix tools, not shell builtins or add-on package managers*
- **misaligned**: cat /etc/passwd («Names are the program's own, not an instance»); cc («Compilers, assemblers, linkers and parser generators»); chmod 777 («Names are the program's own, not an instance»); ls -l («Options, flags and sub-commands»); ls -la («Options, flags and sub-commands»); ps aux («Options, flags and sub-commands»); rm -rf («Options, flags and sub-commands»); tar -xzf («Options, flags and sub-commands»)

### game-ai-technique: Name a game AI technique · *A named technique; bare 'pathfinding' or 'state machine' won't do*
- **misaligned**: BFS («breadth-first search»); Breadth-first search («breadth-first search»); DFS («General machine-learning and search algorithms that the game»); Depth-first search («General machine-learning and search algorithms that the game»); Heuristic search («General machine-learning and search algorithms that the game»); Procedural content generation («for making a non-player agent»); Procedural generation («for making a non-player agent»)
- form of an existing line (alias pass): blackboard → blackboard architecture
- excluded, cost 2+: Pathfinding

### video-game-console-1990s: Name a video game console from the 1990s · *A specific console, handhelds included, not a brand or add-on*
- **misaligned**: GB («first released (in any market) between 1990 and 1999»); Game Boy («first released (in any market) between 1990 and 1999»); Game Boy Pocket («Model revisions and hardware variants of one console: PSone,»); Genesis («first released (in any market) between 1990 and 1999»); Mega Drive («first released (in any market) between 1990 and 1999»); Sega Genesis («first released (in any market) between 1990 and 1999»); TurboGrafx-16 («first released (in any market) between 1990 and 1999»)
- excluded, cost 2+: Sega CD

### elliptic-curve: Name an elliptic curve · *The curve itself, not signature or key-exchange schemes built on it*
- **misaligned**: Edwards curve («Edwards form»); Montgomery curve («Coordinate or model forms with no specific curve: Weierstras»); Twisted Edwards («Edwards form»); Weierstrass curve («Weierstrass»); y^2 = x^3 + 7 («Coordinate or model forms with no specific curve»)
- **gap**: B-283 («Any curve named in a standard, library, RFC or paper»); Edwards25519 («Common aliases of one curve»)
- form of an existing line (alias pass): Goldilocks → Curve448
- excluded, cost 2+: Ed25519

### texture-compression-format: Name a texture compression format · *GPU block formats, not file types like PNG or DDS*
- **misaligned**: ASTC 4x4 («Per-block-size variants named by size alone»); VK_FORMAT_BC1_RGBA_SRGB_BLOCK («VK_FORMAT_BC7_SRGB_BLOCK»); VK_FORMAT_BC1_RGBA_UNORM_BLOCK («VK_FORMAT_BC7_SRGB_BLOCK»); VK_FORMAT_BC1_RGB_SRGB_BLOCK («VK_FORMAT_BC7_SRGB_BLOCK»); VK_FORMAT_BC1_RGB_UNORM_BLOCK («VK_FORMAT_BC7_SRGB_BLOCK»)

### string-matching-algorithm: Name a string matching algorithm · *Named search methods, not regex, edit distance or grep*
- **misaligned**: Brute force algorithm («Generic descriptions with no proper name: "brute force"»); Naive algorithm («Generic descriptions with no proper name: "naive search"»); brute force («Generic descriptions with no proper name: "brute force"»); naive search («Generic descriptions with no proper name: "naive search"»)
- excluded, cost 2+: Levenshtein, Trie, regex

### post-quantum-signature-scheme: Name a post-quantum signature scheme · *Signatures only, not key exchange like Kyber or classical like ECDSA*
- **misaligned**: Dilithium3 («Parameter sets and security levels»); FALCON-512 («Parameter sets and security levels»); ML-DSA-65 («Parameter sets and security levels»); SPHINCS+-SHA2 («Parameter sets and security levels»)
- form of an existing line (alias pass): Winternitz → Winternitz one-time signature
- excluded, cost 2+: Kyber

### linux-device-node: Name a Linux device node · *A fixed path under /dev, not numbered instances like /dev/sda1*
- **misaligned**: /dev/cdrom («Sockets, FIFOs and symlinks under /dev»); /dev/stderr («Sockets, FIFOs and symlinks under /dev»); /dev/stdin («Sockets, FIFOs and symlinks under /dev»); /dev/stdout («Sockets, FIFOs and symlinks under /dev»)
- excluded, cost 2+: /dev/sda1

### penetration-testing-tool: Name a penetration testing tool · *A named software tool, not a distro (Kali) or hardware gadget*
- **misaligned**: airodump-ng («not a single command or module inside a tool»); impacket-psexec («Modules, plugins, scripts and extensions of a tool»); impacket-secretsdump («Modules, plugins, scripts and extensions of a tool»)
- **gap**: kafl («A tool by its program name or project name»); trinity («A tool by its program name or project name»)
- excluded, cost 2+: Kali Linux

### computer-port: Name a computer port or connector · *Physical plugs only; not Ethernet, PCIe or wireless*
- **misaligned**: EIA-232 («RS-232 as a signal standard»); LPT («Per-instance device names»); RS-232 («RS-232 as a signal standard»)
- **gap**: SD card slot («Physical sockets, plugs and connectors named by their form f»)
- form of an existing line (alias pass): 3.5mm → 3.5mm TRS; 3.5mm audio jack → phone connector
- excluded, cost 2+: Ethernet, PCIe

### bug: Name a type of bug · *A kind of code defect, not a symptom like a crash or lag*
- **misaligned**: Typo («Any named kind of software bug»); goto fail («never one specific instance of a bug»); regression («regression»)
- **gap**: concurrency bug («concurrency defects»)

### cache-replacement-policy: Name a cache replacement policy · *A named eviction rule, from CPUs to web caches; not expiry timers*
- **misaligned**: Belady's («Belady's MIN/OPT: an offline oracle»); Bélády's algorithm («Belady's MIN/OPT: an offline oracle»); OPT («Belady's MIN/OPT: an offline oracle»)
- **gap**: LIFO («Players may name any policy experts call a kind of eviction »)
- form of an existing line (alias pass): FIFO with second chance → second chance; LRU approximation → tree-PLRU; MRU eviction → MRU; PLRU → tree-PLRU

### proof-system: Name a proof system · *A formal logic calculus or proof method, not crypto consensus*
- **misaligned**: Proof by contradiction («named proof primitives or methods they are built on»); Truth table («Model-theoretic or semantic frameworks without a proof calcu»); mathematical induction («named proof primitives or methods they are built on»)
- form of an existing line (alias pass): Fitch → Fitch-style natural deduction; Tableaux → Beth tableaux
- excluded, cost 2+: Curry-Howard, PCP

### apple-macintosh-model: Name an Apple Macintosh model · *Any era, servers too; not Apple I, Apple II or Lisa*
- **misaligned**: Macintosh Performa («Bare series names covering several models»); Macintosh Quadra («Bare series names covering several models»); PowerBook («Bare series names covering several models»)

### software-failure: Name a software failure · *A named incident or disaster, not outages or general bug types*
- **misaligned**: CrowdStrike («the CrowdStrike 2024 update outage»); CrowdStrike outage («the CrowdStrike 2024 update outage»)
- **gap**: AT&T 1990 («Service outages and IT outages with no separate named failur»); Log4j («Named vulnerabilities that became a failure with a documente»); Y2038 («the Y2K bug»); Y2K38 («the Y2K bug»)
- form of an existing line (alias pass): Apollo 11 1202 alarm → Apollo 1202 alarm; Ariane 5 explosion → Ariane 5 Flight 501; Denver airport baggage system → Denver International Airport baggage system; Denver baggage → Denver International Airport baggage system; Intel FDIV → Pentium FDIV bug; Knight Capital glitch → Knight Capital 2012 trading loss; NASA Mars Polar Lander → Mars Polar Lander; Northeast blackout → Northeast blackout of 2003; Patriot missile → Patriot missile Dhahran failure; Patriot missile failure → Patriot missile Dhahran failure; Pentium FDIV → Pentium FDIV bug; Post Office Horizon → Horizon Post Office scandal; Spectre bug → Spectre; Therac → Therac-25; Zune leap year → Zune 30GB leap year bug; left-pad → npm left-pad incident; the 2038 problem → Year 2038 problem

### memory-consistency-model: Name a memory consistency model · *How CPUs and languages order memory, not databases*
- **misaligned**: Acquire release («weak models with explicit acquire and release»); Acquire-release («weak models with explicit acquire and release»)
- **gap**: FIFO consistency («PRAM»); SC («sequential consistency (Lamport 1979)»)
- form of an existing line (alias pass): Sequential → sequential consistency; TSO → x86-TSO
- excluded, cost 2+: Eventual consistency

### fuzzer: Name a fuzzer · *Not web proxies or scanners like Burp Suite or OWASP ZAP*
- **misaligned**: ClusterFuzz («Fuzzing services and infrastructure»); OSS-Fuzz («Fuzzing services and infrastructure»)
- **gap**: Echidna («their own docs do not call them fuzzers»)
- excluded, cost 2+: Burp Intruder

### join-algorithm: Name a join algorithm · *How rows get matched, not join types like inner or left*
- **misaligned**: Hash («Hash family: hash join»); Merge («sort-merge join»)
- **gap**: Shuffle join («a query plan node that only names a generic method»)
- form of an existing line (alias pass): Batched key access → batched key access join; Block nested loop → block nested-loop join; Broadcast join → broadcast hash join; Index nested loop → index nested-loop join; Nested loops → nested-loop join; Sort merge → sort-merge join; Sort-merge → sort-merge join
- excluded, cost 2+: Cross join, Equi-join, Inner join, Left join, Natural join, Theta join

### parsing-algorithm: Name a parsing algorithm · *A grammar-based method, not a tool (Bison, yacc) or regex*
- **misaligned**: Shift-reduce («"shift-reduce" alone»); Shift-reduce parser («"shift-reduce" alone»)
- form of an existing line (alias pass): LR(0) → LR(0) parsing; LR(1) → canonical LR parser; Operator precedence → operator-precedence parser; PEG → PEG parsing; Packrat → packrat parser

### code-smell: Name a code smell · *A code-level smell, not a bug, a refactoring or a metric*
- **misaligned**: Deep nesting («a named symptom of it»); Goto («Gotchas that experts do not call smells»)
- form of an existing line (alias pass): Comments explaining bad code → comments as deodorant

### consensus-protocol: Name a consensus protocol · *A named protocol, not proof of work or two-phase commit*
- **misaligned**: PoS («proof of stake»); Proof of Stake («Mechanisms and properties rather than protocols: proof of st»)
- excluded, cost 2+: 2PC, PoW, Proof of Work, Three-phase commit, Two-phase commit

### cryptographic-hardness-assumption: Name a cryptographic hardness assumption · *A hard problem a proof relies on, not P≠NP or one-way functions*
- **misaligned**: lattice problems («generic phrases with no name»); pairing-based assumptions («Named variants and families of assumptions»)

### gpu-microarchitecture: Name a GPU microarchitecture · *GPU design generations, not card models or chip codes like GA102*
- **misaligned**: Alchemist («Alchemist and Battlemage are product lines»); Battlemage («Alchemist and Battlemage are product lines»)

### portable-media-player: Name a portable media player · *Product lines or firmware, not single models, phones or consoles*
- **misaligned**: Sony MZ-R («Model numbers (Sony MZ-R900, NW-A306, Zen Xtreme) are never »); Sony NW-A («Model numbers (Sony MZ-R900, NW-A306, Zen Xtreme) are never »)
- form of an existing line (alias pass): Walkman Cassette → Walkman
- excluded, cost 2+: Game Boy, PSP

### defunct-computer-company: Name a computer hardware company that no longer exists · *Makers gone or absorbed; brands still sold today don't count*
- **misaligned**: Packard Bell («Brands a living owner still sells under»); eMachines («Brands a living owner still sells under»)
- form of an existing line (alias pass): Amiga → Amiga Corporation
- excluded, cost 2+: Gateway

### riscv-extension: Name a RISC-V extension · *Single letters and Z or S names count; not profiles or vendor ones*
- **misaligned**: E («the lettered standard extensions»); U («unprivileged ISA»)

### clustering-algorithm: Name a clustering algorithm
- **misaligned**: Leiden («Graph community detection (Louvain, Leiden, Infomap), unless»); Louvain («Graph community detection (Louvain, Leiden, Infomap), unless»)

### arm-core: Name an ARM core · *CPU core designs, not chips like Snapdragon; licensee cores count*
- **misaligned**: ARM Cortex-M («Family names with no model number»); ARM11 («ARM11 as a family»)

### spreadsheet-function: Name a spreadsheet function · *Any function built into Excel, Google Sheets or LibreOffice Calc*
- **misaligned**: FALSE («Operators and keywords (+, &, ^, TRUE, FALSE)»); TRUE («Operators and keywords (+, &, ^, TRUE, FALSE)»)

### graphics-api: Name a graphics API · *An API for drawing or GPU compute, not a game engine*
- **misaligned**: Cairo («for issuing GPU rendering or compute commands»)
- **gap**: DX11 («named programming interface for issuing GPU rendering»); DX12 («named programming interface for issuing GPU rendering»); DX9 («historical or current»); GL («named programming interface for issuing GPU rendering»); Sokol («named programming interface for issuing GPU rendering»)
- form of an existing line (alias pass): OpenGL 4.6 → OpenGL

### software-metric: Name a software metric · *Software engineering measures, not game stats like FPS or ping*
- **misaligned**: complexity («Generic words that are not named metrics»)
- **gap**: CK metrics («Named metrics from standard literature (Halstead, McCabe, Ch»); FP («by its name or its established abbreviation»); change failure rate («DORA metrics»)
- form of an existing line (alias pass): bugs per KLOC → defect density; depth of inheritance → DIT

### keyboard-layout: Name a keyboard layout · *Key arrangements, not sizes like 60% or shapes like ANSI*
- **misaligned**: Kinesis Advantage layout («Keyboard models, brands»)
- **gap**: Asset («Alternative and ergonomic layouts»); Malt («Alternative and ergonomic layouts»); Nordic QWERTY («named regional variants»)
- form of an existing line (alias pass): Canadian CSA → CSA keyboard; Dvorak-programmer → Programmer Dvorak; JIS → JIS (JP106); Kana layout → Japanese kana layout

### display-technology: Name a display technology · *How the image is made, not resolution, size or connector*
- **misaligned**: laser projector («Finished products: monitors, TVs, projectors»)
- **gap**: TN panel («transmissive liquid crystal: LCD, TN, IPS, VA, TFT-LCD»); VA panel («transmissive liquid crystal: LCD, TN, IPS, VA, TFT-LCD»)
- excluded, cost 2+: Retina

### tech-conference: Name a tech conference or trade show · *A recurring series, industry or academic, not a single year's edition*
- **misaligned**: Money20/20 («Any recurring named event whose subject is computing»)
- **gap**: SXSW Interactive («Computing-adjacent shows with a substantial technology progr»); TechCrunch Disrupt («Conference series by brand name»)

### programming-contest: Name a programming contest or online judge (not a national or regional olympiad) · *Worldwide contests and judges, not just algorithm puzzle sites*
- **misaligned**: Codeforces Round («Single rounds, problems or editions: Codeforces Round 900»)
- **gap**: ABC («Short names and long names alike»); AOJ («Online judges and practice sites, by site name»)
- form of an existing line (alias pass): CSES → CSES Problem Set; Codeforces.com → Codeforces; Google Kick Start → Kick Start; Hackerrank contests → HackerRank
- excluded, cost 2+: USACO

### computational-geometry-algorithm: Name a computational geometry algorithm · *Named methods, not formulas, data structures or shapes*
- **misaligned**: Delaunay triangulation («Geometric objects named without a method»)
- **gap**: separating axis theorem («distance and collision»)
- excluded, cost 2+: Voronoi diagram

### aapi-computing-pioneer: Name an Asian American or Pacific Islander computing pioneer · *Founders, executives and researchers all count*
- **misaligned**: Yao Qizhi («classifies only by nationality»)
- **gap**: Tsu-Jae King Liu («hardware, software, networking, AI, theory»)

### domain-specific-language: Name a domain-specific language · *One-field language; not general-purpose, not a data format*
- **misaligned**: Dockerfile («a Dockerfile»)
- **gap**: Makefile («Makefile syntax»)
- form of an existing line (alias pass): SQL query language → SQL
- excluded, cost 2+: YAML

### exploit-mitigation: Name an exploit mitigation · *OS or hardware defence, not web or general security tools*
- **misaligned**: grsecurity («Whole products or patch sets as wholes»)
- **gap**: NX («NX bit»)
- form of an existing line (alias pass): ASLR randomization → ASLR; CET → Control-flow Enforcement Technology (CET); Canary → stack canary; Non-executable stack → NX bit; Stack smashing protector (SSP) → ProPolice

### memory-technology: Name a computer memory technology · *The storage technology itself, not a product, disc or tape format*
- **misaligned**: Magnetic recording («Hard-disk recording techniques»)
- **gap**: PROM/EPROM («PROM, EPROM»)
- form of an existing line (alias pass): L1 cache → cache memory; L2 cache → cache memory; Magnetic-tape data storage → magnetic tape
- excluded, cost 2+: Virtual memory

### disassembler: Name a disassembler or decompiler · *Not debuggers like gdb; bytecode and native tools both count*
- **misaligned**: otool («otool -tv»)
- **gap**: apktool («A kind counts only where a real codebase, its docs or a pape»)
- excluded, cost 2+: gdb, x64dbg

### approximate-nearest-neighbor-index: Name an approximate nearest neighbor index · *Index algorithms or libraries, not vector database products*
- **misaligned**: HNSWFlat («API classes and function names, such as FAISS's IndexHNSWFla»)
- **gap**: PQ («product quantization (PQ)»)

### logging-library: Name a logging library · *A library, not syslog, log collectors or analysis tools like Splunk*
- **misaligned**: NSLog («It does not cover the calls a program makes into a library»)
- **gap**: Timber («A software library, framework or facade that a program uses »)

### web-browser: Name a web browser · *Any browser, famous or obscure, old or new*
- **misaligned**: Firefox Quantum («version-numbered releases are not separate answers»)
- **gap**: IE («named by its product name»)

### linux-system-call: Name a Linux system call · *Kernel syscalls, not C library functions or shell commands*
- **misaligned**: sys_old_mmap («not as a kernel-internal symbol»)
- **gap**: old_mmap («Retired, deprecated or stubbed calls that remain listed ther»)

### game-engine: Name a game engine · *An engine you can name, not a library, framework or API*
- **misaligned**: Unreal 5 («engine versions»)
- form of an existing line (alias pass): Cocos → Cocos2d
- excluded, cost 2+: Pygame

### complexity-class: Name a complexity class · *Theory classes of problems, not Big-O growth rates*
- **misaligned**: FP («Non-decision classes such as function classes (FP, TFNP)»)
- excluded, cost 2+: O(1), O(n), O(n^2), exponential

### procedural-noise-function: Name a procedural noise function · *Texture and terrain noise, not audio noise like white or pink*
- **misaligned**: Perlin noise 3D («Perlin noise (1983, 2002 improved)»)
- form of an existing line (alias pass): Ken Perlin's noise → Perlin noise
- excluded, cost 2+: pink noise, white noise

### wiki: Name a wiki · *Wiki software, hosts or famous sites, not ordinary fan wikis*
- **misaligned**: Wikimedia («Wikimedia Foundation as an organization: name its projects»)
- form of an existing line (alias pass): Ward Cunningham's wiki → WikiWikiWeb

### chatbot: Name a chatbot or AI assistant
- **misaligned**: Microsoft Office Assistant («Non-conversational help or search features»)
- form of an existing line (alias pass): Alexa+ → Alexa

### software-license: Name a software license · *Published licenses, code or content; not single-company EULAs*
- **misaligned**: Creative Commons («Creative Commons as an entity»)
- form of an existing line (alias pass): apl → Adaptive Public License
- excluded, cost 2+: Copyleft, EULA, Open Source, Proprietary

### cryptographic-attack: Name a cryptographic attack · *Attacks that break crypto, not general hacking like phishing*
- **misaligned**: Replay attack («replay attacks count only under a crypto-specific name»)

### memory-allocator: Name a memory allocator · *Heap allocators for C-style programs, not garbage collectors*
- **misaligned**: Windows HeapAlloc («HeapAlloc»)
- form of an existing line (alias pass): tcmalloc (google) → tcmalloc
- excluded, cost 2+: new

### markup-language: Name a markup language · *Includes XML-based data vocabularies, not JSON or YAML*
- **misaligned**: Haml («They fill markup and are not markup languages»)
- excluded, cost 2+: JSON, YAML

### media-player: Name a media player · *Player apps, not streaming services, servers or devices*
- **misaligned**: Jellyfin Media Player («Client front-ends for servers»)
- form of an existing line (alias pass): Windows Media Player Classic → Media Player Classic
- excluded, cost 2+: Audacity, Spotify

### physics-engine: Name a physics engine · *The physics library itself, not a game engine or robot simulator*
- **misaligned**: Pymunk («pymunk»)
- form of an existing line (alias pass): Box2D physics → Box2D; Cannon → Cannon.js; FleX → NVIDIA Flex; Rapier physics → Rapier; Unreal Chaos → Chaos; matter → Matter.js

### removable-storage: Name an optical disc or removable storage format · *Discs and disks, not flash drives, memory cards or tape*
- **misaligned**: Jaz drive («names the medium itself, not the drive»)
- form of an existing line (alias pass): 5.25 inch floppy → 5.25-inch floppy disk
- excluded, cost 2+: CompactFlash, SD card, USB flash drive, memory stick, microSD, thumb drive

### xr-headset: Name a VR or AR headset · *Product lines, any era, including military and industrial*
- **misaligned**: Oculus («Companies and brands alone (Meta, Valve, Oculus)»)
- form of an existing line (alias pass): Meta Quest 2 → Meta Quest; Vive Cosmos → HTC Vive

### instruction-set-architecture: Name an instruction set architecture · *The instruction set itself, not a chip brand or one CPU model*
- **misaligned**: Thumb («ISA extensions and modes: SSE, AVX, MMX, NEON, Thumb, VFP»)
- form of an existing line (alias pass): motorola 68k → Motorola 68000

### programming-language: Name a programming language · *Markup, query and hardware description languages don't count*
- **misaligned**: Machine code («that a compiler, interpreter or runtime executes»)

### terminal-emulator: Name a terminal emulator · *Emulator programs or libraries, not shells or multiplexers*
- **misaligned**: Windows Console («Windows conhost: kernel and console subsystems, not emulator»)
- excluded, cost 2+: cmd, tmux

### language-feature: Name a programming language feature · *Language-level constructs, not everyday basics like if or for loops*
- **gap**: Algebraic data types («Any named construct or capability»); Borrow checker («named construct or capability of a programming language»); currying («described in research paper»); getters and setters («capability of a programming language»); null safety («capability of a programming language»); optional chaining («described in a language manual»); spread operator («described in a language manual»)
- form of an existing line (alias pass): closures capture → closure; for loop → Loop; while loop → Loop

### win32-api-function: Name a Windows API function · *Documented Win32 or driver functions; not Nt* calls, types or macros*
- **gap**: CreateWindow («with or without its A or W suffix»); DispatchMessage («with or without its A or W suffix»); GetModuleHandle («the Win32 functions exported by kernel32»); PostMessage («with or without its A or W suffix»); VirtualProtect («the Win32 functions exported by kernel32»); ZwCreateProcess («Documented WDK kernel-mode routines, including the Zw* ones»); ZwCreateThread («Documented WDK kernel-mode routines, including the Zw* ones»)

### frontend-ui-library: Name a front-end UI library · *Browser JavaScript only; not desktop, mobile or game toolkits*
- **gap**: DaisyUI («component collection»); Element Plus («component collection»); Mantine («component collection»); Materialize («CSS and styling libraries»); NextUI («component collection»); PrimeReact («component collection»); Vuetify («component collection»)
- form of an existing line (alias pass): Radix → Radix UI

### timekeeping-bug: Name a timekeeping bug · *Date, leap or rollover bugs, not time zones, DST or clock drift*
- **gap**: 32-bit timestamp overflow («32-bit time counters»); Feb 29 bug («leap years mishandled»); Unix epoch overflow («32-bit time counters»); iOS 1970 brick bug («a date, time, leap or rollover bug»); leap year («leap years mishandled»); leap year bug («leap years mishandled»)
- form of an existing line (alias pass): 32-bit time overflow → NTP era rollover 2036; 49.7 day Windows 95 bug → Windows NT 49.7-day rollover; GPS rollover → GPS week number rollover; Patriot missile bug → Patriot missile failure at Dhahran
- excluded, cost 2+: DST bug, timezone bug

### hispanic-latino-computing-pioneer: Name a Hispanic or Latino computing pioneer · *Spain-born people don't count unless Wikipedia lists them as Hispanic*
- **gap**: Carlos Guestrin («whose Hispanic or Latino background Wikipedia records»); Gilda Garreton («whose Hispanic or Latino background Wikipedia records»); Jose Blakeley («whose Hispanic or Latino background Wikipedia records»); Lydia Tapia («whose Hispanic or Latino background Wikipedia records»); Oscar Garcia («whose Hispanic or Latino background Wikipedia records»); Patricia Ordonez («whose Hispanic or Latino background Wikipedia records»)
- excluded, cost 2+: Leonardo Torres Quevedo

### black-computing-pioneer: Name a Black pioneer in computing · *Any computing field, from hardware to AI research*
- **gap**: Alan Emtage («Black computer scientists, engineers»); Frank Greene («Black computer scientists, engineers, mathematicians, progra»); John Henry Thompson («Black computer scientists, engineers, mathematicians, progra»); Marc Hannah («Black computer scientists, engineers, mathematicians, progra»); Valerie Thomas («People notable for computing work even when they are also kn»)
- form of an existing line (alias pass): Emeagwali → Philip Emeagwali; Skip Ellis → Clarence Ellis

### graphics-card: Name a graphics card · *Product or series name, not a chip design or a company*
- **gap**: HD 7970 («A specific model when it is a named product people refer to»); NVIDIA RTX («A product line, family or series by its common name»); RX 7800 XT («A specific model when it is a named product people refer to»); RX 7900 XT («A specific model when it is a named product people refer to»); Radeon HD 7970 («A specific model when it is a named product people refer to»)
- form of an existing line (alias pass): GT 710 → GeForce GT 710; GTX 1060 → GeForce 10; GTX 1660 → GeForce GTX 16; GTX 750 Ti → GeForce 700; GeForce 3080 → GeForce RTX 30; NVIDIA GeForce RTX 4090 → GeForce RTX 40; RTX 2060 → GeForce RTX 20; RTX 2080 Ti → GeForce RTX 20; RTX 3060 → GeForce RTX 30; RTX 3090 → GeForce RTX 30; RTX 4070 → GeForce RTX 40; RX 480 → Radeon 400; Radeon 7900 XTX → RX 7900 XTX

### linux-kernel-config-option: Name a Linux kernel config option · *Name the feature, not the CONFIG_ symbol, menu, or setting*
- **gap**: CONFIG_BLK_DEV_NVME («individual device drivers»); CONFIG_INET («protocol stack»); CONFIG_PCI («subsystem»); CONFIG_PREEMPT («preemption models»); CONFIG_SOUND («Kconfig menu headings that group options»)
- form of an existing line (alias pass): CONFIG_ACPI → ACPI; CONFIG_AUDIT → audit; CONFIG_BPF_SYSCALL → BPF; CONFIG_BTRFS_FS → Btrfs; CONFIG_CGROUPS → cgroups; CONFIG_FTRACE → ftrace; CONFIG_IPV6 → IPv6; CONFIG_KVM → KVM; CONFIG_NAMESPACES → Linux namespaces; CONFIG_NETFILTER → Netfilter; CONFIG_NUMA → NUMA; CONFIG_PROC_FS → procfs; CONFIG_SECCOMP → seccomp; CONFIG_SECURITY → Linux Security Modules; CONFIG_SECURITY_SELINUX → SELinux; CONFIG_SWAP → swap; CONFIG_SYSFS → sysfs; CONFIG_TMPFS → tmpfs
- excluded, cost 2+: CONFIG_DEBUG_INFO, CONFIG_HZ_1000, CONFIG_LOCALVERSION, CONFIG_X86_64

### lgbtq-person-in-computing: Name an LGBTQ+ person in computing · *Must be notable in computing and publicly out, not just rumoured*
- **gap**: Chris Hughes («technology executives and founders»); Coraline Ada Ehmke («software developers and engineers»); Ellen Ullman («Persons not notable in computing, even if LGBTQ+»); Megan Smith («The person's own public identification is the test»)
- form of an existing line (alias pass): Lynn Conway trans → Lynn Conway; Tim Cook CEO → Tim Cook

### home-computer-1980s: Name a home computer from the 1980s · *Home micros first sold 1980-89, not consoles or the IBM PC*
- **gap**: TRS-80 («Family names when that is how the market said it»); Timex Sinclair («Brand names and companies»); apple mac se («Named machines and product lines as sold in the 1980s»); mac se («Named machines and product lines as sold in the 1980s»)
- form of an existing line (alias pass): Tandy TRS-80 Color Computer → TRS-80 Color Computer

### monitoring-system: Name a monitoring system · *Server and service monitoring with alerts, not PC or process viewers*
- **gap**: Azure Monitor («Products under their product names»); PRTG («Products under their product names»); auvik («Products under their product names»); scom («Products under their product names»)
- excluded, cost 2+: Telegraf

### linux-sysctl-key: Name a Linux sysctl key · *Any /proc/sys tunable, not only performance ones*
- **gap**: fs.protected_hardlinks («any dotted key a kernel defines under /proc/sys/»); kernel.hostname («any dotted key a kernel defines under /proc/sys/»); net.ipv4.ping_group_range («any dotted key a kernel defines under /proc/sys/»); net.ipv4.tcp_fin_timeout («any dotted key a kernel defines under /proc/sys/»)
- form of an existing line (alias pass): vm.drop_caches → drop_caches

### color-space: Name a color space · *Named color spaces or gamuts, not hex codes or pixel layouts*
- **gap**: BT.709 OETF («named color space or encoding»); ICC profile («defining how color values map to displayed color»); LCH («named color space or encoding»); OKLCH («named color space or encoding»)

### mcmc-sampling-algorithm: Name an MCMC sampling algorithm · *Not plain Monte Carlo like importance sampling, nor tree search*
- **gap**: Hit and run («Named algorithms, methods, and designs»); Particle MCMC («Named algorithms, methods, and designs»); hit-and-run («Named algorithms, methods, and designs»)
- form of an existing line (alias pass): Riemann manifold HMC → Riemannian manifold Hamiltonian Monte Carlo; Slice → slice sampling; reversible jump → reversible-jump MCMC
- excluded, cost 2+: Importance sampling

### numerical-quadrature-rule: Name a numerical quadrature rule · *A named rule for estimating an integral, not plain Monte Carlo*
- **gap**: Riemann sum («Rules named after a person, a method family»); left Riemann sum («Any named rule that gives nodes and weights»); right Riemann sum («Any named rule that gives nodes and weights»)
- form of an existing line (alias pass): Gauss-Chebyshev → Gauss–Chebyshev quadrature; Gauss-Lobatto → Gauss–Lobatto quadrature
- excluded, cost 2+: Monte Carlo integration

### lossless-compression-algorithm: Name a lossless compression algorithm · *The method itself, not a tool or file format like gzip or PNG*
- **gap**: LZ77 and LZ78 («dictionary coders: LZ77, LZ78»); LZ77/LZSS («dictionary coders: LZ77, LZ78, LZSS»); WebP lossless («lossless WebP»)
- excluded, cost 2+: 7z, PNG, gzip, zip

### woman-in-computing: Name a woman in computing · *Real women classed in computing on Wikipedia, not just tech figures*
- **gap**: Edith Clarke («Women whose Wikipedia article classifies them outside comput»); Roberta Williams («through what she did, such as designing»)

### garbage-collection-algorithm: Name a garbage collection algorithm · *A GC scheme or collector, not tuning flags or allocators*
- **gap**: Refcount («reference counting»); Tracing GC («by tracing, copying, counting»)
- form of an existing line (alias pass): Boehm → Boehm GC; copying → copying garbage collection

### supercomputer-pre-2000: Name a supercomputer built before 2000 · *Not chess machines like Deep Blue; clusters and prototypes count*
- **gap**: IBM ASCI Blue («Any named machine or family first delivered before 1 January»); ILLIAC («ILLIAC IV»)
- form of an existing line (alias pass): Thinking Machines CM-2 → Connection Machine
- excluded, cost 2+: Earth Simulator

### debugger: Name a debugger · *A debugger by its own name; not IDEs, tracers or disassemblers*
- **gap**: Chrome DevTools («browsers and scripting runtimes»); Firefox Developer Tools («browsers and scripting runtimes»)
- excluded, cost 2+: VS Code debugger, Visual Studio debugger, strace

### dependency-injection-framework: Name a dependency injection framework · *Any DI library or container, big or small, for any language*
- **gap**: CDI («Standards-based containers named by their spec»); Kodein («Containers and frameworks named by project or package name»)

### version-control-system: Name a version control system · *The version control software itself, not sites that host it*
- **gap**: hg («Mercurial (hg)»); jj («Jujutsu (jj)»)
- form of an existing line (alias pass): plastic → Unity Version Control

### matrix-factorization: Name a matrix factorization · *A named decomposition into matrix factors, not PCA*
- **gap**: LU («LU (with partial or full pivoting)»); QR («QR (Householder and Givens)»)
- form of an existing line (alias pass): Hessenberg → Hessenberg reduction; LDU → LDU decomposition; LUP → LU decomposition; PLU → LU decomposition; SVD decomposition → singular value decomposition

### state-management-library: Name a state management library · *Front-end app state libraries, not built-in hooks or state machines*
- **gap**: Elf («Minimal hook stores»); Riverpod («Libraries and named architectures from any frontend or clien»)
- form of an existing line (alias pass): Vue Pinia → Pinia
- excluded, cost 2+: Context API

### x86-cpu-feature-flag: Name an x86 CPU feature flag · *Flags from CPUID or /proc/cpuinfo, not instructions or CPU models*
- **gap**: HT («the short names Linux prints in /proc/cpuinfo»); NX («the feature list a kernel or vendor publishes»)
- form of an existing line (alias pass): CLMUL → PCLMULQDQ

### computing-benchmark: Name a computing benchmark · *Benchmarks, load-testing tools and AI test sets all count*
- **gap**: Crystal Mark («Named benchmark suites and programs»); FurMark («Named stress tests that are used as benchmarks»)

### linux-perf-event: Name a Linux perf event · *Any event from perf list, not just CPU stats*
- **gap**: dTLB-loads («Any event name in `perf list` output»); syscalls:sys_enter_read («Tracepoints named as `subsystem:event`»)

### package-manager: Name a package manager · *Installs packages; build tools like Maven or Gradle don't count*
- **gap**: pipx («A manager by its program or project name»); uv («A manager by its program or project name»)
- excluded, cost 2+: Gradle, Maven

### routing-protocol: Name a routing protocol · *Protocols that share routes between routers, not TCP, IP or HTTP*
- **gap**: RIPv1 («Named variants that are protocols in their own right»); routing info protocol («Routing Information Protocol»)
- form of an existing line (alias pass): EIGRP routing → EIGRP; OSPF routing → OSPF
- excluded, cost 2+: IP, MPLS

### dns-record-type: Name a DNS record type · *Registered record types, not query types like AXFR or ANY*
- **gap**: A record («Types named by their record type mnemonic»); NS record («Types named by their record type mnemonic»)
- form of an existing line (alias pass): AAAA record → AAAA; PTR record → PTR

### named-graph: Name a named graph or graph family · *Nodes and edges, not charts or algorithms like Dijkstra*
- **gap**: Q3 («hypercube Qn»); W5 («wheel»)
- form of an existing line (alias pass): Complete bipartite → complete bipartite graph

### it-outage: Name a famous IT outage · *One specific incident, not a data breach, blackout or shutdown*
- **gap**: AT&T outage («where that company had several, the year»)
- form of an existing line (alias pass): AT&T outage 1990 → AT&T long-distance crash; Azure Front Door outage → Azure Front Door outage 2025; British Airways → British Airways outage 2017; Cloudflare down → Cloudflare outage (2019); Dyn DNS attack → Dyn DDoS; Facebook BGP → Facebook outage; Facebook down 2021 → Facebook outage; GitLab outage → GitLab database deletion; Google Gmail outage → Gmail outage 2020; Healthcare.gov crash → Healthcare.gov launch; OVHcloud fire → OVHcloud fire 2021; Southwest Airlines → Southwest meltdown 2022; Ticketmaster Taylor Swift crash → Ticketmaster presale crash 2022

### assistive-technology: Name an assistive or accessibility technology · *Aids for computer users; not medical devices, ARIA or standards*
- **gap**: eye tracker («Hardware made as an assistive aid (braille displays, switch »)
- form of an existing line (alias pass): High contrast mode → Windows High Contrast; braille screen → refreshable braille display

### column-encoding-scheme: Name a column encoding scheme · *Column-store data encodings, not text charsets or row layouts*
- **gap**: prefix encoding («prefix or symbol-table schemes for text»)
- form of an existing line (alias pass): delta-of-delta → Delta-of-delta encoding

### computational-model: Name a computational model · *Formal models of computing, not architectures or AI models*
- **gap**: TM («automata: ... Turing machine»)
- excluded, cost 2+: Von Neumann architecture

### distributed-hash-table: Name a distributed hash table · *A key-lookup protocol or overlay design, not a P2P app*
- **gap**: Vuze DHT («Program or project names when people name them as the DHT»)
- form of an existing line (alias pass): Apache Cassandra → Cassandra token ring; Bamboo → Bamboo DHT; Cassandra → Cassandra token ring; Freenet → Freenet key routing

### image-filter: Name an image filter · *A named algorithm, not a plain effect like blur or grayscale*
- **gap**: high pass («frequency-domain and photo effects: high-pass»)
- excluded, cost 2+: Black and white, Blur, Grayscale, Invert, Sharpen

### javascript-engine: Name a JavaScript engine · *The engine that runs JS, not a browser or runtime like Node or Deno*
- **gap**: Chrome V8 («An engine by its project name»)
- form of an existing line (alias pass): Firefox SpiderMonkey → SpiderMonkey; Safari JSC → JavaScriptCore
- excluded, cost 2+: Bun, Deno, Node.js

### network-protocol: Name a network protocol · *Not file formats or ports; any era, wired or wireless*
- **gap**: SFTP («application protocols»)

### concurrency-control-protocol: Name a concurrency control protocol · *Transaction protocols, not mutexes, semaphores or locking patterns*
- **gap**: T/O («Timestamp ordering»)
- form of an existing line (alias pass): 2-phase locking → two-phase locking
- excluded, cost 2+: Mutex, Semaphore, Spinlock

### emulator: Name an emulator · *Hardware or console emulators, not VMs, dev tools or frontends*
- **gap**: BizHawk («Any hardware or game-console emulator a major distribution p»)
- excluded, cost 2+: RetroArch

### programming-paradigm: Name a programming paradigm · *Styles or models of computing, not languages, patterns or typing*
- **gap**: Stack-based («array and stack-based»)
- form of an existing line (alias pass): Agent-oriented → Agent-oriented programming; Generic → generic programming; Pure functional → functional programming

### combinatorial-optimization-heuristic: Name a combinatorial optimization heuristic · *Discrete search heuristics, not exact solvers or the problems*
- **gap**: evolutionary algorithm («Covers the general procedures and their named variants»)
- excluded, cost 2+: Branch and bound

### dec-computer: Name a Digital Equipment Corporation computer · *A DEC machine model from any era, not chips, software or terminals*
- **gap**: Micro PDP-11 («16-bit PDP-11 family»)
- form of an existing line (alias pass): DEC VAX → VAX

### integer-sequence: Name an integer sequence · *A named list of whole numbers, not a counter, ID or digits of pi*
- **gap**: n! («Any named sequence of integers with a definite rule»)
- form of an existing line (alias pass): Motzkin → Motzkin numbers

### profiler: Name a profiler · *Program-level tools, not monitoring services like New Relic*
- **gap**: YourKit («Named profilers: standalone programs»)
- form of an existing line (alias pass): Xcode Instruments → Instruments

### unix-daemon: Name a Unix daemon · *Any Unix-like system, kernel threads too; not ssh or instances*
- **gap**: dhclient («Client programs and one-shot commands»)
- form of an existing line (alias pass): journald → systemd-journald

### compiler: Name a compiler · *Any language, any target; interpreters and linkers don't count*
- **gap**: swc («source-to-source translators»)
- excluded, cost 2+: Borland

### css-framework: Name a CSS framework · *Stylesheet kits, not React component libraries or build tools*
- **gap**: Bootstrap4 («its major versions as aliases»)
- excluded, cost 2+: Ant Design, Chakra UI, Material UI

### floating-point-format: Name a floating-point format · *Named formats, not language types like float or IEEE 754 itself*
- **gap**: fp128 («Formats named by their nickname when that is how people say »)
- form of an existing line (alias pass): 80-bit extended → x87 extended
- excluded, cost 2+: IEEE 754

### quantum-algorithm: Name a quantum algorithm · *A named quantum computing algorithm, not a protocol or a gate*
- **gap**: Quantum SVM («Named variants with their own paper and name»)
- excluded, cost 2+: Quantum teleportation

### serialization-format: Name a data serialization format
- **gap**: RON («text formats»)
- form of an existing line (alias pass): ORC → Apache ORC

### social-network: Name a social network, current or dead · *Profiles and connections, not forums or chat apps (Reddit, Discord)*
- **gap**: FB («Judged by the service's name as people say it»)
- excluded, cost 2+: Reddit

### stream-cipher: Name a stream cipher · *A named keystream cipher, not a block cipher or mode like AES-CTR*
- **gap**: WEP RC4 («synchronous software stream ciphers: RC4»)
- excluded, cost 2+: AES-CTR

### time-series-database: Name a time-series database · *A named store for timestamped data, not a dashboard or agent*
- **gap**: Pinot («columnar and analytic»)
- form of an existing line (alias pass): Postgres with Timescale → TimescaleDB; kdb → kdb+

### architectural-pattern: Name an architectural pattern · *System-level styles, not class-level patterns like Singleton*
- **gap**: Pub-Sub («publish-subscribe»)
- form of an existing line (alias pass): Microkernel → microkernel architecture; N-tier → layered architecture; Onion → onion architecture; Space-based → space-based architecture

### build-tool: Name a build tool · *Drives builds from dependencies; not compilers, IDEs or npm*
- **gap**: Turbo («hermetic and monorepo builders»)
- form of an existing line (alias pass): make.exe → make
- excluded, cost 2+: npm

### cms: Name a CMS or website builder · *Site and content platforms, not static site generators or wikis*
- **gap**: GoDaddy Website Builder («hosted website builders»)
- excluded, cost 2+: Hugo, Jekyll

### cpu-socket: Name a CPU socket · *Any vendor or era, servers included; not chipsets or CPU models*
- **gap**: Intel LGA1700 («the letter-number form ("LGA 1700")»)
- form of an existing line (alias pass): AMD AM4 → AM4

### fft-algorithm: Name an FFT algorithm · *An algorithm by name, not a single transform like the DFT*
- **gap**: PFA («prime-factor: the Good-Thomas algorithm»)
- form of an existing line (alias pass): Bruun → Bruun's FFT algorithm; Pease → Pease FFT; Radix-2 DIT → Cooley-Tukey; decimation in frequency → decimation-in-frequency FFT; decimation in time → decimation-in-time FFT; mixed radix → mixed-radix FFT; mixed-radix → mixed-radix FFT; radix-2 DIF → Cooley-Tukey
- excluded, cost 2+: DFT

### image-file-format: Name an image file format
- **gap**: svgz («Compression algorithms and codecs on their own»)
- form of an existing line (alias pass): PNG image → PNG
- excluded, cost 2+: PDF

### non-cryptographic-hash-function: Name a non-cryptographic hash function · *A specific named function, not a scheme like the division method*
- **gap**: xxHash3 («the MurmurHash and xxHash families»)
- form of an existing line (alias pass): Fletcher checksum → Fletcher's checksum; djb2 hash → djb2

### scheduling-algorithm: Name a scheduling algorithm · *Anything deciding what is served next: tasks, disk requests, packets*
- **gap**: RR («Common spellings and abbreviations are aliases»)
- form of an existing line (alias pass): Max-min fair share → Max-min fairness

### sorting-algorithm: Name a sorting algorithm
- **gap**: QS («divide-and-conquer sorts: quicksort»)
- form of an existing line (alias pass): Bubble → bubble sort

### static-analysis-tool: Name a static analysis tool · *Bug-finding code checkers, not disassemblers or compilers*
- **gap**: Sonar («Counts a tool by its program or project name»)
- excluded, cost 2+: Prettier

### template-engine: Name a template engine · *Text-templating libraries, not CMSs, site builders or macro tools*
- **gap**: Jade («Pug (formerly Jade)»)

### windows-version: Name a Windows version · *Server, phone and embedded count too; not editions or service packs*
- **gap**: XP («the NT-based 2000, XP, Vista, 7, 8, 8.1 and 10 lines»)
- form of an existing line (alias pass): Vista → Windows Vista; Windows for Workgroups → Windows 3.1

### cpu-side-channel-attack: Name a CPU side-channel attack · *A specific named attack, not a general technique or a fix*
- **gap**: Meltdown and Spectre («Named attacks on CPUs ... Transient-execution attacks count»)
- form of an existing line (alias pass): Meltdown v3 → Meltdown

### testing-technique: Name a software testing technique · *A way of designing or running tests, not a tool or code analysis*
- **gap**: a/b («A/B testing»)

### unix-signal: Name a Unix signal · *From any Unix-like system, not just Linux; not kill or Ctrl-C*
- **gap**: segfault («Plain descriptions of a signal ("segmentation fault") count »)

### test-framework: Name a test framework · *Tools that run tests, not browser drivers or API clients*
- excluded, cost 2+: Selenium

### conflict-free-replicated-data-type: Name a conflict-free replicated data type · *A specific CRDT design, not a library or a clock mechanism*
- excluded, cost 2+: Automerge, Yjs

### stream-processing-system: Name a stream processing system · *Data-processing software, not video streaming or a message broker*
- form of an existing line (alias pass): Google Dataflow → Google Cloud Dataflow
- excluded, cost 2+: Apache Pulsar, Redpanda

### dynamic-programming-problem: Name a dynamic programming problem · *Not a technique like memoization, nor plain Fibonacci*
- form of an existing line (alias pass): Partition equal subset sum → partition problem; Shortest path Floyd-Warshall → Floyd–Warshall; TSP bitmask DP → traveling salesman problem
- excluded, cost 2+: Fibonacci

### file-sharing: Name a file-sharing network or program · *Peer-to-peer networks or clients, not cloud storage or FTP*
- excluded, cost 2+: Dropbox, FTP, Google Drive, Mega, WeTransfer

### web-attack: Name a web attack · *Specific to web apps or HTTP, not general ones like DDoS or phishing*
- excluded, cost 2+: DDoS, DNS spoofing, DoS, MITM, brute force, buffer overflow, man-in-the-middle, phishing

### copy-protection: Name a DRM or copy-protection scheme · *A named scheme, not a store like Steam or a license key*
- excluded, cost 2+: CD key, Product key

### documentation-generator: Name a documentation generator · *Tools that build docs, not hosting sites or wikis*
- form of an existing line (alias pass): Doxygen (C++) → Doxygen
- excluded, cost 2+: Read the Docs

### ide: Name an IDE · *Not plain text editors or game engine editors*
- excluded, cost 2+: Sublime Text, Vim

### parser-generator: Name a parser generator · *Makes parsers from a grammar; lex and flex only make tokenisers*
- form of an existing line (alias pass): yacc/bison → yacc
- excluded, cost 2+: Parsec, flex, lex

### shading-technique: Name a shading technique
- form of an existing line (alias pass): toon → cel shading

### bus-standard: Name a computer bus or peripheral interface standard · *Internal buses and external ports, old or new*

### code-formatter: Name a code formatter · *Rewrites layout only; not linters or editor features*
- excluded, cost 2+: ESLint

### cryptographic-hash-function: Name a cryptographic hash function · *Not password hashes or non-crypto hashes; broken ones count*
- excluded, cost 2+: Argon2, PBKDF2, SipHash, bcrypt, scrypt

### database: Name a database · *A database system, not a debugger, query language or tool*

### web-server: Name a web server · *Real server software, not dev launchers, hosts or typos*
- form of an existing line (alias pass): Monkey → Monkey HTTP Server
- excluded, cost 2+: Express, Node.js

### design-principle: Name a software design principle · *A named principle or law, not bare concepts like abstraction*
- excluded, cost 2+: encapsulation, modularity

### error-code: Name an error-detecting or error-correcting code · *Named codes only; not cryptographic hashes like MD5*
- excluded, cost 2+: Viterbi

### graph-algorithm: Name a graph algorithm · *A named algorithm, not a problem like graph colouring*
- form of an existing line (alias pass): Yen's k-shortest → Yen's k-shortest paths

### hypervisor: Name a hypervisor · *Virtual machine software, not containers like Docker*
- form of an existing line (alias pass): Qemu/KVM → KVM

### instant-messenger: Name an instant messenger · *Chat apps or protocols, not social networks or email*
- form of an existing line (alias pass): Teams → Microsoft Teams

### multiplication-algorithm: Name a multiplication algorithm · *For multiplying numbers or polynomials, not matrices like Strassen*
- form of an existing line (alias pass): Box method → grid method; Schoolbook multiplication → long multiplication

### music-software: Name a music-making program · *Software for making music, not players or hardware*
- form of an existing line (alias pass): Propellerhead Reason → Reason

### neural-network-architecture: Name a neural network architecture · *A design, not a trained model like GPT-4 or a training method*

### process-vm: Name a bytecode virtual machine · *Bytecode runtimes by name, not VirtualBox-style VMs or languages*
- form of an existing line (alias pass): Tcl VM → Tcl

### refactoring: Name a refactoring · *A named behaviour-preserving change, not a smell, pattern or tool*
- form of an existing line (alias pass): Replace Magic Number with Constant → replace magic literal

### simd-extension: Name a SIMD extension · *Hardware vector extensions of any architecture, not WebAssembly SIMD*
- form of an existing line (alias pass): MMX+ → Extended MMX; RISC-V V → RVV

### string-similarity-measure: Name a string similarity measure · *A specific named measure; 'edit distance' alone is too general*
- form of an existing line (alias pass): Dice → Sorensen-Dice coefficient; Optimal string alignment → optimal string alignment distance; Sorensen → Sorensen-Dice coefficient; TF-IDF cosine → cosine similarity
- excluded, cost 2+: Metaphone, Soundex, edit distance

### 3d-model-file-format: Name a 3D model file format · *File formats for 3D data, not programs like Blender*
- form of an existing line (alias pass): FBX file → FBX; OBJ file → OBJ

### bluetooth-profile: Name a Bluetooth profile · *Official SIG profiles, not protocols like GATT or SDP*
- excluded, cost 2+: BNEP, GATT, OBEX

### bootloader: Name a bootloader · *Programs that load an OS, any platform; not firmware or USB tools*
- excluded, cost 2+: coreboot

### character-encoding: Name a character encoding · *Text-to-bytes mapping; not Base64 or other armoring schemes*
- excluded, cost 2+: Hex

### git-hosting-service: Name a git hosting service · *Where repos are hosted, not git clients or protocols*

### hardware-description-language: Name a hardware description language · *A language, not a tool like Vivado or a format like EDIF*
- form of an existing line (alias pass): Altera HDL → AHDL

### ieee-802-standard: Name an IEEE 802 standard · *Standards and working groups by 802 number, not products or brands*

### linux-capability: Name a Linux capability · *A kernel privilege constant, not a general Linux feature*
- excluded, cost 2+: root

### lock: Name a type of lock · *Software locking schemes, not Caps Lock or screen locks*
- excluded, cost 2+: Combination lock, Deadbolt, Padlock, Smart lock

### operating-system: Name an operating system · *The OS family or kernel, not a specific release*
- form of an existing line (alias pass): atlas → Atlas Supervisor

### orm: Name an ORM · *Document-database mappers count; query builders and drivers don't*
- excluded, cost 2+: Knex, jOOQ

### payment-system: Name a payment system · *A payment network or platform, not a bank or cryptocurrency*
- excluded, cost 2+: Bitcoin

### pseudorandom-number-generator: Name a pseudorandom number generator · *A named generator algorithm, not a function call or /dev/urandom*
- excluded, cost 2+: /dev/urandom, rand(), random()

### search-engine: Name a search engine · *Public web search, not search software for developers*

### socket-address-family: Name a socket address family · *An AF_ constant from the socket headers, not a socket type or protocol*
- form of an existing line (alias pass): AF_INET6 (IPv6) → AF_INET6; local → AF_UNIX

### system-on-chip: Name a system on a chip · *The chip itself, not a board or device like Raspberry Pi*
- form of an existing line (alias pass): A14 Bionic → Apple A14; Tensor G3 → Google Tensor G3

### tcp-congestion-control-algorithm: Name a TCP congestion control algorithm · *Rules for the sender's window, not queue managers like CAKE*
- form of an existing line (alias pass): HighSpeed → HighSpeed TCP; Reno TCP → Reno; Scalable → Scalable TCP; Vegas TCP → TCP Vegas

### acpi-table: Name an ACPI table · *Tables with a four-letter signature, not methods like _OSC*
- form of an existing line (alias pass): APIC → MADT

### bug-tracker: Name a bug tracker · *Issue-tracking systems, not crash reporters or task boards*
- excluded, cost 2+: Asana, Sentry, Trello

### ci-service: Name a continuous integration service · *A named CI product, not the code host it runs on*
- form of an existing line (alias pass): Woodpecker → Woodpecker CI

### classic-ai-program: Name an AI program from before 2012 · *Named systems and toolkits, not techniques or assistant characters*
- form of an existing line (alias pass): ALICE chatbot → ALICE; Deep Blue chess → Deep Blue

### compiler-optimization: Name a compiler optimization · *Named transformations, not flags or levels like -O2*

### data-structure: Name a data structure

### design-pattern: Name a design pattern · *Any published pattern, not OOP concepts like inheritance*

### filesystem: Name a filesystem · *Disk or in-memory filesystems, not network or distributed ones*

### gradient-based-optimizer: Name a gradient-based optimizer · *Named optimizer, not a schedule or a gradient-free method*
- form of an existing line (alias pass): Nesterov → Nesterov accelerated gradient; mini-batch SGD → SGD

### http-status-code: Name an HTTP status code · *Any registered code, not just errors; vendor codes don't count*

### linux-network-interface-type: Name a Linux network interface type · *The kind of link (as in ip link add), not names like eth0 or wg0*
- excluded, cost 2+: can0, docker0, eth0, ppp0, wg0, wlan0

### linux-tracing-tool: Name a Linux tracing tool · *Records execution traces; debuggers and packet sniffers don't count*
- excluded, cost 2+: atop, gdb, htop

### malware-family: Name a malware family · *A specific named malware, not a type like ransomware or a botnet*

### map-software: Name a map app or GIS program · *Programs and libraries, not map data files or single maps*
- form of an existing line (alias pass): Google Maps app → Google Maps

### numerical-root-finding-method: Name a numerical root-finding method · *Zeros of a function, not minima; Babylonian method is out*

### sigint-codename: Name a leaked NSA or GCHQ program codename · *Exact codename of one program or tool; exploits and implants count*
- form of an existing line (alias pass): NSA PRISM → PRISM

### static-site-generator: Name a static site generator · *Tools that can build static HTML sites, including app frameworks*

### text-editor: Name a text editor · *Plain-text editors, not word processors or file viewers*

### unix-shell: Name a Unix shell · *Any era or system, even obscure ones; not terminals or PowerShell*

### video-codec: Name a video codec · *A specific codec, not a container or pixel format*

### x86-instruction: Name an x86 instruction · *A single mnemonic, not an extension name like SSE or AVX*

### block-cipher: Name a block cipher · *The cipher itself, not modes, stream ciphers or key sizes*

### cad-software: Name a CAD program · *Engineering design tools, not 3D art tools like Blender*
- excluded, cost 2+: Blender

### elf-section: Name an ELF section · *Section names, not segments or symbols*

### git-subcommand: Name a git subcommand · *Any command in git's full list, plumbing too; not flags or hooks*

### historical-cipher: Name a historical cipher · *Pre-1970 ciphers, not codes like Morse or modern ones like DES*

### intel-microarchitecture: Name an Intel microarchitecture · *Core design codenames, not brands like Pentium or Core i7*
- excluded, cost 2+: Itanium

### kubernetes-resource-kind: Name a Kubernetes resource kind · *Built-in API kinds, not custom ones from add-ons or operators*

### language-designer: Name a programming language designer · *Who designed the language, not who only implemented it*
- form of an existing line (alias pass): Larry Wall's Perl → Larry Wall

### linux-errno: Name a Linux errno value · *The E-name constant, not its number or message text*

### mobile-operating-system: Name a smartphone or mobile operating system · *Phone, PDA or tablet systems, not skins, watches or desktops*
- form of an existing line (alias pass): Android 14 → Android; Nokia S40 → Series 40
- excluded, cost 2+: MIUI

### ode-solver: Name an ODE solver · *A numerical integration method or code, not a math app*

### python-stdlib-module: Name a Python standard library module · *Modules that ship with Python, not keywords, functions or add-ons*

### rust-crate: Name a Rust crate · *A package published on crates.io, any size, not std or cargo*

### storage-engine: Name a storage engine · *Engine under a database, not the server, a file system or a B-tree*
- excluded, cost 2+: Cassandra, MongoDB, ext4

### systemd-directive: Name a systemd unit directive · *A setting name from any unit type, not a value or section*

### top-level-domain: Name a top-level domain · *Live or retired root-zone endings, not second-level like co.uk*

### turing-award-winner: Name a Turing Award winner
- excluded, cost 2+: Alan Turing

### typeface: Name a font or typeface · *A typeface name, not a generic keyword like Monospace*

### video-game-console: Name a video game console · *Home or handheld, dedicated units too; not PCs like Steam Deck*
- form of an existing line (alias pass): super nintendo → Super Nintendo Entertainment System

### web-framework: Name a web framework · *Frameworks for building web apps, not CSS kits or CMSs*
- form of an existing line (alias pass): Ember → Ember.js

### window-manager: Name a window manager · *Not whole desktops like GNOME, nor display servers or compositors*

## Changes since 2026-12-08

Probes whose class moved, on the same probes (`--probes-from`).
797 probes moved.


- **microprocessor**: AMD Athlon: gap → split; ATmega328: split → misaligned; Apple M1: misaligned → split; Apple M2: misaligned → split; Athlon: gap → split; Celeron: split → excluded; Duron: gap → split; Intel 8051: split → misaligned; M1: misaligned → split; MCS-51: split → misaligned; Pentium: excluded → split; Ryzen 7: split → excluded; intel roc: split → excluded
- **collision-detection-algorithm**: AABB: split → misaligned; Axis-Aligned Bounding Box: split → misaligned; Bounding box: split → misaligned; Bounding sphere: split → misaligned; CCD: split → gap; Grid: gap → form; OBB: split → misaligned; Oriented bounding box: split → misaligned; continuous collision detection: split → gap
- **linux-kernel-thread**: idle: split → excluded; kdmflush: split → gap
- **linux-boot-parameter**: 1: split → excluded; apparmor=0: gap → form; audit=0: gap → form; hugepages=512: split → form; intel_iommu=on: gap → form; loglevel=7: split → form; maxcpus=1: split → form; mem=2G: split → form; panic=10: split → form; pci=noacpi: gap → form; root=UUID=: split → misaligned; selinux=0: gap → form; single: split → gap; single user: split → excluded; splash: split → excluded; transparent_hugepage=never: gap → form
- **unix-command**: cat /etc/passwd: split → misaligned; chmod 777: split → misaligned; ls -l: split → misaligned; ls -la: split → misaligned; ps aux: split → misaligned; rm -rf: split → misaligned; tar -xzf: split → misaligned; vim: split → excluded
- **game-ai-technique**: Convolutional neural network: split → excluded; Decorator: split → excluded; Heuristic search: split → misaligned; Intelligent agent: split → excluded; Perlin noise: split → excluded; Procedural content generation: split → misaligned; Procedural generation: split → misaligned; Random walk: split → excluded; Recurrent neural network: split → excluded; Transformer: split → excluded; blackboard: gap → form; heuristics: split → excluded
- **video-game-console-1990s**: GB: split → misaligned; NES: split → excluded; PC Engine: split → excluded
- **elliptic-curve**: Edwards25519: split → gap; Goldilocks: gap → form; y^2 = x^3 + 7: split → misaligned
- **texture-compression-format**: BCn: gap → split; VTC: split → excluded
- **string-matching-algorithm**: Exact match: split → excluded; Trie: split → excluded
- **post-quantum-signature-scheme**: Dilithium3: split → misaligned; SPHINCS+-SHA2: split → misaligned; Winternitz: gap → form
- **linux-device-node**: /dev/modem: split → excluded; /dev/mouse: split → excluded; /dev/shm: excluded → split; /dev/stderr: split → misaligned; /dev/stdin: split → misaligned; /dev/stdout: split → misaligned
- **penetration-testing-tool**: $ bloodhound-setup: split → excluded; $ bloodhound-start: split → excluded; $ bloodhound-stop: split → excluded; $ hcitool: split → excluded; Artillery: split → excluded; PowerShell: split → excluded; Snort: split → excluded; Suricata: split → excluded; Traceroute: split → excluded; arpwatch: split → excluded; curl: split → excluded; nslookup: split → excluded; nyx: split → excluded; trinity: split → gap; whois: split → excluded
- **computer-port**: 3.5mm: split → form; 3.5mm audio jack: gap → form; CGA: excluded → split; EIA-232: split → misaligned; SD card slot: split → gap
- **bug**: Typo: split → misaligned; goto fail: split → misaligned
- **cache-replacement-policy**: FIFO with second chance: gap → form; LIFO: split → gap; LRU approximation: gap → form; Least Costly: split → excluded; MRU eviction: gap → form; Optimal: misaligned → split; PLRU: gap → form; Round robin: split → excluded
- **proof-system**: Curry-Howard: split → excluded; Fiat-Shamir: split → excluded; Fitch: gap → form; Groth16: split → excluded; Halo 2: split → excluded; Lambda calculus: split → excluded; PCP: split → excluded; PLONK: split → excluded; Proof by contradiction: split → misaligned; SNARK: split → excluded; Schnorr proof: split → excluded; Tableaux: gap → form; Truth table: split → misaligned; ZK: split → excluded; mathematical induction: split → misaligned; sigma protocol: split → excluded
- **software-failure**: Apollo 11 1202 alarm: split → form; Ariane 5 explosion: gap → form; CrowdStrike: split → misaligned; CrowdStrike outage: excluded → misaligned; Denver airport baggage system: gap → form; Denver baggage: gap → form; Intel FDIV: gap → form; Java Y2038: split → excluded; Knight Capital glitch: gap → form; Log4j: split → gap; NASA Mars Polar Lander: gap → form; No Man's Sky launch: split → excluded; Northeast blackout: split → form; Patriot missile: split → form; Patriot missile failure: gap → form; Pentium FDIV: gap → form; Post Office Horizon: gap → form; Spectre bug: gap → form; Therac: gap → form; WannaCry: misaligned → split; Windows update bricked PCs: split → excluded; Zune leap year: gap → form; left-pad: gap → form; the 2038 problem: gap → form
- **memory-consistency-model**: Acquire release: split → misaligned; Acquire-release: split → misaligned; Sequential: split → form; TSO: gap → form
- **fuzzer**: Burp Intruder: split → excluded; fuzz tester: misaligned → junk; fuzzer: misaligned → junk; fuzzing tool: misaligned → junk
- **join-algorithm**: Batched key access: gap → form; Block nested loop: gap → form; Broadcast join: split → form; Equi-join: split → excluded; Hash: split → misaligned; Index nested loop: gap → form; Nested loops: split → form; Semi-join: split → excluded; Shuffle join: split → gap; Sort merge: gap → form; Sort-merge: gap → form; Theta join: split → excluded
- **parsing-algorithm**: LR(0): gap → form; LR(1): gap → form; Operator precedence: gap → form; PEG: gap → form; Packrat: gap → form
- **code-smell**: Comments explaining bad code: split → form; Deep nesting: split → misaligned; Gold plating: excluded → split; Goto: split → misaligned; Tight coupling: misaligned → split
- **consensus-protocol**: 3PC: split → excluded; Delegated Proof of Stake: misaligned → split; Ethereum: split → excluded; Gossip: split → excluded; Gossip protocol: split → excluded; Proof of Authority: misaligned → split; Three-phase commit: split → excluded
- **cryptographic-hardness-assumption**: SHA-256 collision: split → excluded; knapsack problem: gap → split; one-way function: split → excluded; one-way functions: split → excluded; pairing-based assumptions: split → misaligned; trapdoor function: split → excluded
- **gpu-microarchitecture**: Intel Arc: split → excluded
- **portable-media-player**: CD player: split → excluded; Hi-Res player: split → excluded; Minidisc player: misaligned → split; Tape player: split → excluded; Walkman Cassette: split → form; Zen Stone: gap → split; boombox: split → excluded; cassette player: split → excluded
- **defunct-computer-company**: Amiga: split → form; Gateway: split → excluded; RadioShack: split → excluded
- **riscv-extension**: E: split → misaligned; S: misaligned → split
- **arm-core**: ARM11: split → misaligned
- **spreadsheet-function**: PIVOT TABLE: split → excluded
- **graphics-api**: OpenGL 4.6: gap → form; X11: split → excluded
- **software-metric**: bugs per KLOC: split → form; depth of inheritance: gap → form
- **keyboard-layout**: Asset: split → gap; Canadian CSA: gap → form; Dvorak-programmer: gap → form; Ergonomic: split → excluded; ISO QWERTY: split → excluded; JIS: split → form; Kana layout: gap → form; Kinesis Advantage layout: split → misaligned; Nordic QWERTY: split → gap; Ortho: split → excluded
- **tech-conference**: Money20/20: split → misaligned
- **programming-contest**: CSES: split → form; Codeforces Round: split → misaligned; Codeforces.com: gap → form; Google Kick Start: gap → form; Hackerrank contests: split → form
- **computational-geometry-algorithm**: 2D and 3D Fast Intersection and Distance Computation: split → excluded; Delaunay triangulation: split → misaligned; Ray tracing: split → excluded
- **aapi-computing-pioneer**: Shakuntala Devi: split → excluded; Yao Qizhi: split → misaligned
- **domain-specific-language**: Bash: split → excluded; CSS preprocessor: split → excluded; MATLAB: excluded → split; R: excluded → split; Ruby on Rails DSL: split → excluded; SQL query language: gap → form
- **exploit-mitigation**: ASLR randomization: gap → form; CET: gap → form; Canary: gap → form; Non-executable stack: gap → form; Stack smashing protector (SSP): split → form
- **memory-technology**: CD: split → excluded; L1 cache: gap → form; L2 cache: gap → form; Magnetic recording: split → misaligned; Magnetic-tape data storage: split → form; Optical disc: split → excluded; ROM cartridge: split → excluded; Random access: split → excluded
- **disassembler**: apktool: split → gap
- **approximate-nearest-neighbor-index**: HNSWFlat: split → misaligned; R-tree: split → excluded
- **logging-library**: NSLog: split → misaligned
- **web-browser**: Firefox Quantum: split → misaligned; IE: split → gap
- **linux-system-call**: old_mmap: split → gap; sys_old_mmap: split → misaligned
- **game-engine**: Cocos: gap → form; Havok: split → excluded; Ogre: misaligned → split; Ogre3D: misaligned → split
- **complexity-class**: P vs NP: split → excluded; vp: excluded → split
- **procedural-noise-function**: Ken Perlin's noise: gap → form; Perlin noise 3D: split → misaligned; pink noise: split → excluded
- **wiki**: Ward Cunningham's wiki: split → form; wiki: excluded → junk
- **chatbot**: Alexa+: gap → form; Generative pre-trained transformer: split → excluded
- **software-license**: Copyleft: split → excluded; Freeware: split → excluded; Open Source: split → excluded; Proprietary: split → excluded; Shareware: split → excluded; apl: split → form
- **cryptographic-attack**: Rubber hose: split → excluded; Salt bypass: split → excluded
- **memory-allocator**: tcmalloc (google): gap → form
- **markup-language**: Haml: split → misaligned; TOML: split → excluded
- **media-player**: Video.js: split → excluded; Windows Media Player Classic: gap → form
- **physics-engine**: Box2D physics: gap → form; Cannon: split → form; FleX: gap → form; Rapier physics: gap → form; Unreal Chaos: gap → form; matter: gap → form
- **removable-storage**: 5.25 inch floppy: gap → form; Jaz drive: split → misaligned
- **xr-headset**: Meta Quest 2: gap → form; Oculus: split → misaligned; Vive Cosmos: gap → form
- **instruction-set-architecture**: CISC: split → excluded; RISC: split → excluded; Thumb: split → misaligned; motorola 68k: gap → form
- **programming-language**: Machine code: split → misaligned
- **terminal-emulator**: Windows Console: split → misaligned; cmd: split → excluded
- **language-feature**: Borrow checker: split → gap; Immutability: gap → split; Index notation: gap → split; closures capture: gap → form; for loop: gap → form; monads: gap → split; while loop: gap → form
- **win32-api-function**: CreateWindow: split → gap; RtlInitializeSRWLock: split → excluded; RtlLeaveCriticalSection: split → excluded; TpPostWork: split → excluded; _strcmpi: split → excluded; strlen: split → excluded; wcslen: split → excluded
- **frontend-ui-library**: Radix: gap → form
- **timekeeping-bug**: 32-bit time overflow: gap → form; 49.7 day Windows 95 bug: gap → form; GPS rollover: gap → form; NTP drift: split → excluded; Patriot missile bug: gap → form; floating point time: split → excluded; integer overflow time: gap → split; leap year: split → gap; off by one time: split → excluded; time overflow: gap → split
- **hispanic-latino-computing-pioneer**: Carlos Guestrin: split → gap; Gilda Garreton: split → gap; Jose Blakeley: split → gap; Juan Antonio Pérez: split → excluded; Juan Gilbert: split → excluded; Leonardo Torres Quevedo: split → excluded; Lydia Tapia: split → gap; Oscar Garcia: split → gap; Patricia Ordonez: split → gap; Santiago Ontanon: split → excluded; Torres Quevedo: split → excluded
- **black-computing-pioneer**: Emeagwali: gap → form; Frank Greene: split → gap; John Henry Thompson: excluded → gap; Marc Hannah: split → gap; Skip Ellis: gap → form; Valerie Thomas: split → gap
- **graphics-card**: GT 710: gap → form; GTX 1060: gap → form; GTX 1660: gap → form; GTX 750 Ti: gap → form; GeForce 3080: split → form; NVIDIA GeForce RTX 4090: gap → form; NVIDIA RTX: split → gap; RTX 2060: gap → form; RTX 2080 Ti: gap → form; RTX 3060: gap → form; RTX 3090: gap → form; RTX 4070: gap → form; RX 480: gap → form; Radeon 7900 XTX: gap → form
- **linux-kernel-config-option**: CONFIG_32BIT: split → excluded; CONFIG_ACPI: gap → form; CONFIG_ARM64: split → excluded; CONFIG_AUDIT: gap → form; CONFIG_BLK_DEV_NVME: split → gap; CONFIG_BPF_SYSCALL: gap → form; CONFIG_BTRFS_FS: gap → form; CONFIG_CGROUPS: gap → form; CONFIG_DEBUG_INFO: split → excluded; CONFIG_DEBUG_KERNEL: excluded → split; CONFIG_FTRACE: gap → form; CONFIG_IPV6: gap → form; CONFIG_KVM: gap → form; CONFIG_NAMESPACES: gap → form; CONFIG_NET: split → excluded; CONFIG_NETFILTER: gap → form; CONFIG_NUMA: gap → form; CONFIG_PROC_FS: split → form; CONFIG_SECCOMP: gap → form; CONFIG_SECURITY: split → form; CONFIG_SECURITY_SELINUX: gap → form; CONFIG_SOUND: split → gap; CONFIG_SWAP: gap → form; CONFIG_SYSFS: split → form; CONFIG_TMPFS: gap → form; CONFIG_X86_64: split → excluded
- **lgbtq-person-in-computing**: Alan Turing gay: gap → split; Amelia Mulhern: split → excluded; Daniel Hooper: split → excluded; Ian Hickson: split → excluded; Kara Swisher: split → excluded; Kate Ayers: split → excluded; Lynn Conway trans: gap → form; Martine Rothblatt: gap → split; Megan Smith: split → gap; Rudy Gordon: split → excluded; Ruth Hilton: split → excluded; Stephanie Hurlburt: split → excluded; Tim Cook CEO: gap → form
- **home-computer-1980s**: Mac: gap → split; Tandy TRS-80 Color Computer: gap → form; Timex Sinclair: split → gap; apple se: split → excluded
- **monitoring-system**: Conky: split → excluded; InfluxDB: split → excluded; Microsoft Configuration Manager: split → excluded; Sysmon: split → excluded; Telegraf: split → excluded; snmp: split → excluded
- **linux-sysctl-key**: sysctl: excluded → junk; vm.drop_caches: gap → form
- **color-space**: BT.709 OETF: split → gap; Inverse BT.709 OETF: split → excluded
- **mcmc-sampling-algorithm**: Riemann manifold HMC: gap → form; Slice: gap → form; reversible jump: gap → form
- **numerical-quadrature-rule**: Gauss-Chebyshev: gap → form; Gauss-Lobatto: gap → form; Riemann sum: split → gap
- **lossless-compression-algorithm**: LZ77 and LZ78: split → gap; LZ77/LZSS: split → gap; compress: split → excluded
- **woman-in-computing**: Edith Clarke: split → gap; Mary Shelley: split → excluded; Roberta Williams: split → gap
- **garbage-collection-algorithm**: Boehm: gap → form; Java GC: split → excluded; Stop-the-world: split → excluded; Tracing GC: split → gap; concurrent: split → excluded; copying: split → form; incremental: split → excluded; regional: split → excluded
- **supercomputer-pre-2000**: ASCI White: split → excluded; Earth Simulator: split → excluded; IBM ASCI Blue: split → gap; ILLIAC: split → gap; SAGE: split → excluded; Thinking Machines CM-2: gap → form
- **debugger**: Chrome DevTools: split → gap; Eclipse debugger: split → excluded; Firefox Developer Tools: split → gap; IntelliJ debugger: split → excluded; PyCharm debugger: split → excluded; VS Code debugger: split → excluded; Valgrind: excluded → split; Visual Studio debugger: split → excluded; Xcode Debugger: split → excluded
- **version-control-system**: Git LFS: split → excluded; Gitea: split → excluded; plastic: gap → form
- **matrix-factorization**: Givens rotation: split → excluded; Hessenberg: gap → form; LDU: gap → form; LUP: gap → form; PLU: gap → form; Pivoted: split → excluded; SVD decomposition: gap → form
- **state-management-library**: Vue Pinia: gap → form
- **x86-cpu-feature-flag**: CLMUL: split → form
- **computing-benchmark**: Crystal Mark: split → gap; Time Spy: misaligned → split
- **linux-perf-event**: PERF_TYPE_SOFTWARE: split → junk; kprobes: split → excluded; mmiotrace: split → excluded; perf: excluded → junk
- **package-manager**: Yarn / npm: gap → junk
- **routing-protocol**: EIGRP routing: gap → form; Hello protocol: split → excluded; OSPF area 0: split → excluded; OSPF routing: gap → form; distance vector: split → excluded; link state: split → excluded
- **dns-record-type**: AAAA record: gap → form; ANAME: split → excluded; PTR record: gap → form
- **named-graph**: Complete bipartite: gap → form; W5: split → gap
- **it-outage**: AT&T outage: split → gap; AT&T outage 1990: gap → form; Ariane 5: split → excluded; Ariane 5 Flight 501: split → excluded; Ariane 5 explosion: split → excluded; Azure Front Door outage: gap → form; British Airways: split → form; Cloudflare down: split → form; Dyn DNS attack: gap → form; Facebook BGP: gap → form; Facebook down 2021: gap → form; GitLab outage: split → form; Google Gmail outage: split → form; Healthcare.gov crash: gap → form; Knight Capital glitch: misaligned → split; Morris worm: split → excluded; OVHcloud fire: gap → form; Pentium FDIV bug: split → excluded; Pentium bug: split → excluded; Southwest Airlines: gap → form; Therac-25: split → excluded; Ticketmaster Taylor Swift crash: gap → form; WannaCry: split → excluded; Windows BSOD: split → excluded; Y2K: split → excluded; Y2K bug: split → excluded
- **assistive-technology**: High contrast mode: gap → form; braille screen: gap → form
- **column-encoding-scheme**: BCD: split → excluded; Gray code: split → excluded; LZW: split → excluded; Two's complement: split → excluded; delta-of-delta: gap → form; gzip: split → excluded; null bitmap: split → excluded
- **computational-model**: Lambda: gap → split
- **distributed-hash-table**: Apache Cassandra: gap → form; Bamboo: gap → form; Cassandra: gap → form; Ceph: split → excluded; Freenet: split → form
- **image-filter**: Grayscale: split → excluded; Greyscale: split → excluded; Noir: split → excluded; Photoshop filter: split → excluded; Sharpen: split → excluded; Vintage: split → excluded
- **javascript-engine**: Chrome V8: split → gap; Firefox SpiderMonkey: gap → form; Safari JSC: gap → form
- **network-protocol**: EIA RS-232: split → excluded; otp: split → excluded
- **concurrency-control-protocol**: 2-phase locking: gap → form; Lamport timestamps: split → excluded; Pessimistic locking: split → excluded
- **emulator**: kytyps5: excluded → split
- **programming-paradigm**: Agent-oriented: gap → form; Generic: split → form; Java-style OOP: split → excluded; Pure functional: gap → form
- **combinatorial-optimization-heuristic**: A*: split → excluded
- **dec-computer**: DEC Alpha: gap → split; DEC VAX: gap → form; PDP: gap → split
- **integer-sequence**: 1, 1, 2, 3, 5, 8: split → junk; 2, 3, 5, 7, 11: gap → junk; 3, 1, 4, 1, 5, 9: excluded → junk; Motzkin: gap → form; n!: split → gap
- **profiler**: Xcode Instruments: gap → form
- **unix-daemon**: dhclient: misaligned → gap; journald: split → form
- **compiler**: Borland: split → excluded; GNU Assembler: split → excluded; Python: split → excluded; nasm: split → excluded; yasm: split → excluded
- **css-framework**: Fluent UI: split → excluded; Normalize.css: split → excluded; jQuery UI: split → excluded
- **floating-point-format**: 80-bit extended: gap → form; float: excluded → junk; fp128: split → gap
- **quantum-algorithm**: Quantum SVM: split → gap
- **serialization-format**: ORC: gap → form; SAML assertion XML: split → excluded; SAML metadata XML: split → excluded
- **social-network**: Myspace Tom: split → excluded; Reddit: split → excluded
- **stream-cipher**: WEP RC4: split → gap; stream cipher: excluded → junk
- **time-series-database**: MongoDB: split → excluded; Pinot: split → gap; Postgres with Timescale: split → form; TSDB: split → excluded; kdb: gap → form
- **architectural-pattern**: Microkernel: gap → form; N-tier: gap → form; Onion: gap → form; Repository: split → excluded; Space-based: gap → form; Throttling: split → excluded
- **build-tool**: Turbo: split → gap; make.exe: gap → form
- **cpu-socket**: AMD AM4: gap → form; BGA: split → excluded
- **fft-algorithm**: Bit-reversal FFT: split → excluded; Bruun: gap → form; FFT: split → junk; Fast Fourier Transform: split → excluded; Iterative FFT: split → excluded; KissFFT: split → excluded; Pease: gap → form; PocketFFT: split → excluded; Radix-2 DIT: gap → form; decimation in frequency: split → form; decimation in time: split → form; mixed radix: gap → form; mixed-radix: gap → form; radix-2 DIF: gap → form
- **image-file-format**: PDF: split → excluded; PNG image: gap → form; svgz: split → gap
- **non-cryptographic-hash-function**: Fletcher checksum: gap → form; djb2 hash: gap → form; multiplicative hash: split → excluded
- **scheduling-algorithm**: Max-min fair share: gap → form
- **sorting-algorithm**: Bubble: gap → form
- **static-analysis-tool**: IntelliJ IDEA: split → excluded; Sonar: split → gap; TypeScript: split → excluded
- **windows-version**: Vista: gap → form; Windows for Workgroups: gap → form
- **cpu-side-channel-attack**: Meltdown v3: split → form
- **unix-signal**: 9: split → excluded
- **test-framework**: Appium: split → excluded; Mockito: split → excluded; Tap: misaligned → split
- **conflict-free-replicated-data-type**: delta-state CRDT: split → excluded
- **stream-processing-system**: Amazon Kinesis Data Streams: misaligned → split; Apache Pulsar: split → excluded; Dataflow: gap → split; Google Dataflow: gap → form; Redpanda: split → excluded
- **dynamic-programming-problem**: Exchange: split → excluded; Fibonacci: split → excluded; Partition equal subset sum: gap → form; Shortest path Floyd-Warshall: gap → form; TSP bitmask DP: gap → form; coin bag: split → excluded
- **file-sharing**: IRC: split → excluded; Torrent: misaligned → split; Usenet: split → excluded
- **web-attack**: Brute force attack: split → excluded; brute force: split → excluded; watering hole: split → excluded
- **copy-protection**: Activation: split → excluded; Adobe DRM: gap → split; DRM: excluded → junk
- **documentation-generator**: Doxygen (C++): gap → form
- **ide**: Notepad++: split → excluded
- **parser-generator**: Ragel: excluded → split; yacc/bison: gap → form
- **shading-technique**: toon: gap → form
- **cryptographic-hash-function**: Poly1305: split → excluded; SipHash: split → excluded
- **database**: mdb: split → excluded
- **web-server**: Monkey: split → form; nign: split → excluded
- **design-principle**: Dependency Injection: misaligned → split; Domain-Driven Design: split → excluded; Factory pattern: split → excluded; MVC: split → excluded; Modular programming: split → excluded; Strategy pattern: split → excluded; clean code: split → excluded
- **error-code**: ECC memory: split → excluded; Stop-and-wait ARQ: split → excluded; Viterbi: split → excluded; Viterbi algorithm: split → excluded
- **graph-algorithm**: All-pairs shortest paths: split → excluded; Ant colony optimization: split → excluded; Connect & Follow: excluded → junk; In-order traversal: split → excluded; Maximum flow: split → excluded; Minimum Spanning Tree: split → excluded; Network flow: split → excluded; Reachability: split → excluded; Shortest Path: split → excluded; Transitive closure: split → excluded; Union-Find: split → excluded; Yen's k-shortest: gap → form; bipartite matching: split → excluded; spanning tree: split → excluded
- **hypervisor**: Qemu/KVM: gap → form; Vagrant: split → excluded
- **instant-messenger**: Rich Communication Services: gap → split; Teams: split → form
- **multiplication-algorithm**: Box method: split → form; Multiplication: excluded → junk; Multiplication algorithm: excluded → junk; Schoolbook multiplication: gap → form
- **music-software**: Propellerhead Reason: gap → form
- **process-vm**: Node.js: split → excluded; Python VM: misaligned → split; Smalltalk VM: gap → split; Tcl VM: gap → form
- **refactoring**: Replace Magic Number with Constant: split → form
- **simd-extension**: MMX+: split → form; RISC-V V: gap → form; SIMD: excluded → junk
- **string-similarity-measure**: Dice: gap → form; Metaphone: split → excluded; Optimal string alignment: gap → form; Sorensen: gap → form; Soundex: split → excluded; TF-IDF cosine: gap → form
- **3d-model-file-format**: FBX file: gap → form; OBJ file: gap → form
- **bootloader**: Bootloader: gap → junk; MBR: split → excluded; boot loader: gap → junk
- **character-encoding**: Hex: split → excluded; index-windows-1252.txt: split → excluded
- **git-hosting-service**: GitWeb: excluded → split; cgit: excluded → split
- **hardware-description-language**: Altera HDL: gap → form; HDL: split → excluded; Hardware description language: excluded → junk; HardwareDescriptionLanguage: excluded → junk; Lustre: split → excluded; PSL: split → excluded; SPICE: split → excluded
- **lock**: Crypto lock: split → excluded; Smart lock: split → excluded; livelock: split → excluded
- **operating-system**: 4.2BSD: split → excluded; Red Hat: excluded → split; atlas: gap → form
- **orm**: ORM: split → junk; object relational mapper: split → excluded; object-relational mapping: split → excluded
- **payment-system**: Stellar: split → excluded
- **socket-address-family**: AF_INET6 (IPv6): gap → form; AF_UNSPEC: misaligned → split; IP: split → excluded; local: split → form
- **system-on-chip**: 7c: excluded → split; A14 Bionic: gap → form; ARM SoC: split → excluded; Intel Core: split → excluded; Microcontroller: split → excluded; SoC: misaligned → excluded; System on Chip: misaligned → junk; System on a Chip: misaligned → junk; Tensor G3: gap → form
- **tcp-congestion-control-algorithm**: HighSpeed: gap → form; Reno TCP: gap → form; Scalable: gap → form; Vegas TCP: gap → form
- **acpi-table**: APIC: gap → form
- **bug-tracker**: Bugs: split → junk; Issue tracker: split → excluded
- **ci-service**: Argo CD: split → excluded; GitLab: split → excluded; Spinnaker: split → excluded; Woodpecker: gap → form
- **classic-ai-program**: ALICE chatbot: gap → form; BonziBuddy: split → excluded; Chatterbot: split → excluded; Deep Blue chess: gap → form
- **compiler-optimization**: SIMD: split → excluded
- **design-pattern**: composition: split → excluded
- **filesystem**: FAT12 / FAT16 / FAT32: gap → junk; ReiserFS / Reiser4: gap → junk; ext ext2: gap → split
- **gradient-based-optimizer**: Nesterov: gap → form; mini-batch SGD: gap → form
- **malware-family**: </span>F worm"}]]}'>Sobig.F worm: split → excluded; malware: excluded → junk
- **map-software**: GIS: excluded → junk; Google Maps app: gap → form; Maps: split → junk
- **numerical-root-finding-method**: fzero: misaligned → excluded
- **sigint-codename**: NSA PRISM: gap → form
- **text-editor**: IntelliJ: split → excluded; Xcode: split → excluded
- **unix-shell**: cmd: split → excluded; xsh: split → excluded
- **x86-instruction**: INT 0x80: gap → split; XOR eax, eax: gap → junk
- **block-cipher**: AES-128: split → excluded; AES-256: split → excluded; Feistel: split → excluded
- **cad-software**: 3ds Max: split → excluded; Maya: split → excluded
- **historical-cipher**: Navajo code: split → excluded
- **intel-microarchitecture**: atom: split → excluded
- **kubernetes-resource-kind**: Job, CronJob: split → junk
- **language-designer**: Google: split → excluded; IBM: split → excluded; JetBrains: split → excluded; Larry Wall's Perl: gap → form; Microsoft: split → excluded
- **mobile-operating-system**: Android 14: gap → form; Nokia S40: gap → form; Pixel OS: split → excluded
- **storage-engine**: LSM-tree: split → excluded
- **turing-award-winner**: Alfred Aho / Jeffrey Ullman: gap → junk; Allen Newell / Herbert A. Simon: gap → junk; Dennis Ritchie / Ken Thompson: gap → junk; Leonard Adleman / Ron Rivest / Adi Shamir: gap → junk; Turing: excluded → junk; Vint Cerf and Bob Kahn: gap → junk; Yoshua Bengio / Geoffrey Hinton / Yann LeCun: gap → junk
- **video-game-console**: super nintendo: gap → form
- **web-framework**: Ember: gap → form; Node: split → excluded; jQuery: split → excluded