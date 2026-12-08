# Align, Phase 0 (2026-12-08): does each definition match what the player sees?

Read-only (`scripts/bank/align.py`, `docs/category-card.md`). Per category: the probes the matcher rejects, classed by two J_text calls (prompt + subtitle) and two J_card calls (the scope spec). **gap**: the definition says in, the bank lacks it. **misaligned**: the player's text says in, the definition says out. **excluded**: both out (cost 2+ = both reader families named it unprompted, or a player missed it). **split**: a judge flipped or the views half-disagree.

Totals over 222 categories: 391 gap, 132 misaligned, 1099 excluded, 1037 split.

| Category | Subtitle | Probes | Misaligned | Gap | Split | Excluded (cost 2+) |
|---|---|---|---|---|---|---|
| microprocessor | yes | 78 | 13 | 5 | 8 | 37 (4) |
| linux-kernel-thread | yes | 39 | 9 | 0 | 5 | 2 (0) |
| linux-boot-parameter | yes | 48 | 7 | 8 | 16 | 1 (0) |
| video-game-console-1990s | yes | 38 | 6 | 0 | 3 | 6 (1) |
| fuzzer | yes | 33 | 5 | 1 | 9 | 1 (0) |
| texture-compression-format | yes | 37 | 5 | 1 | 3 | 2 (0) |
| cache-replacement-policy | yes | 47 | 4 | 4 | 4 | 2 (0) |
| elliptic-curve | yes | 35 | 4 | 2 | 5 | 1 (1) |
| collision-detection-algorithm | yes | 43 | 4 | 1 | 17 | 3 (0) |
| game-ai-technique | yes | 54 | 4 | 1 | 15 | 3 (1) |
| consensus-protocol | yes | 37 | 4 | 0 | 8 | 7 (4) |
| string-matching-algorithm | yes | 38 | 4 | 0 | 8 | 7 (2) |
| system-on-chip | yes | 42 | 3 | 2 | 4 | 7 (0) |
| penetration-testing-tool | yes | 56 | 3 | 1 | 16 | 5 (1) |
| portable-media-player | yes | 42 | 3 | 1 | 7 | 5 (2) |
| game-engine | yes | 60 | 3 | 1 | 5 | 3 (1) |
| apple-macintosh-model | yes | 40 | 3 | 0 | 1 | 5 (0) |
| parsing-algorithm | yes | 41 | 2 | 5 | 6 | 6 (0) |
| computer-port | yes | 48 | 2 | 1 | 10 | 4 (2) |
| post-quantum-signature-scheme | yes | 43 | 2 | 1 | 5 | 10 (1) |
| defunct-computer-company | yes | 40 | 2 | 0 | 5 | 4 (0) |
| gpu-microarchitecture | yes | 35 | 2 | 0 | 4 | 1 (0) |
| riscv-extension | yes | 36 | 2 | 0 | 2 | 3 (0) |
| clustering-algorithm | no | 33 | 2 | 0 | 1 | 2 (0) |
| spreadsheet-function | yes | 31 | 2 | 0 | 1 | 1 (0) |
| software-failure | yes | 97 | 1 | 17 | 24 | 30 (0) |
| it-outage | yes | 90 | 1 | 9 | 40 | 19 (0) |
| graphics-api | yes | 37 | 1 | 6 | 2 | 2 (0) |
| join-algorithm | yes | 38 | 1 | 5 | 9 | 7 (4) |
| exploit-mitigation | yes | 40 | 1 | 5 | 4 | 1 (0) |
| physics-engine | yes | 38 | 1 | 5 | 2 | 2 (0) |
| software-metric | yes | 47 | 1 | 4 | 7 | 0 (0) |
| stream-processing-system | yes | 32 | 1 | 2 | 8 | 2 (0) |
| domain-specific-language | yes | 56 | 1 | 2 | 7 | 10 (2) |
| display-technology | yes | 40 | 1 | 2 | 5 | 10 (1) |
| process-vm | yes | 36 | 1 | 2 | 2 | 3 (0) |
| cryptographic-hardness-assumption | yes | 46 | 1 | 1 | 8 | 4 (0) |
| bug | yes | 33 | 1 | 1 | 6 | 1 (0) |
| chatbot | no | 34 | 1 | 1 | 4 | 1 (0) |
| socket-address-family | yes | 35 | 1 | 1 | 3 | 1 (0) |
| media-player | yes | 37 | 1 | 1 | 2 | 4 (2) |
| memory-allocator | yes | 36 | 1 | 1 | 2 | 4 (1) |
| computing-benchmark | yes | 33 | 1 | 1 | 1 | 0 (0) |
| unix-command | yes | 70 | 1 | 0 | 14 | 8 (0) |
| test-framework | yes | 46 | 1 | 0 | 10 | 4 (1) |
| software-license | yes | 40 | 1 | 0 | 9 | 6 (1) |
| design-principle | yes | 49 | 1 | 0 | 8 | 6 (2) |
| file-sharing | yes | 41 | 1 | 0 | 7 | 10 (5) |
| code-smell | yes | 33 | 1 | 0 | 6 | 1 (0) |
| linux-device-node | yes | 36 | 1 | 0 | 6 | 4 (1) |
| wiki | yes | 35 | 1 | 0 | 5 | 3 (0) |
| complexity-class | yes | 43 | 1 | 0 | 4 | 18 (4) |
| cryptographic-attack | yes | 41 | 1 | 0 | 4 | 2 (0) |
| unix-daemon | yes | 41 | 1 | 0 | 4 | 0 (0) |
| disassembler | yes | 32 | 1 | 0 | 3 | 5 (2) |
| arm-core | yes | 33 | 1 | 0 | 1 | 2 (0) |
| numerical-root-finding-method | yes | 37 | 1 | 0 | 1 | 3 (0) |
| linux-kernel-config-option | yes | 40 | 0 | 18 | 10 | 5 (2) |
| graphics-card | yes | 45 | 0 | 16 | 3 | 2 (0) |
| language-feature | yes | 64 | 0 | 12 | 5 | 2 (0) |
| timekeeping-bug | yes | 42 | 0 | 11 | 9 | 7 (2) |
| frontend-ui-library | yes | 54 | 0 | 8 | 0 | 15 (0) |
| lgbtq-person-in-computing | yes | 57 | 0 | 7 | 13 | 22 (0) |
| fft-algorithm | yes | 41 | 0 | 7 | 9 | 4 (1) |
| matrix-factorization | yes | 37 | 0 | 7 | 4 | 3 (0) |
| win32-api-function | yes | 68 | 0 | 6 | 8 | 28 (0) |
| mcmc-sampling-algorithm | yes | 41 | 0 | 6 | 6 | 4 (1) |
| turing-award-winner | no | 47 | 0 | 6 | 0 | 4 (1) |
| home-computer-1980s | yes | 42 | 0 | 5 | 4 | 1 (0) |
| architectural-pattern | yes | 34 | 0 | 5 | 3 | 3 (0) |
| linux-sysctl-key | yes | 37 | 0 | 5 | 2 | 5 (0) |
| monitoring-system | yes | 46 | 0 | 4 | 9 | 7 (0) |
| keyboard-layout | yes | 40 | 0 | 4 | 8 | 8 (0) |
| distributed-hash-table | yes | 39 | 0 | 4 | 7 | 4 (0) |
| routing-protocol | yes | 48 | 0 | 4 | 5 | 14 (2) |
| string-similarity-measure | yes | 35 | 0 | 4 | 5 | 4 (1) |
| programming-contest | yes | 44 | 0 | 4 | 4 | 1 (1) |
| numerical-quadrature-rule | yes | 36 | 0 | 4 | 3 | 1 (1) |
| tcp-congestion-control-algorithm | yes | 36 | 0 | 4 | 2 | 0 (0) |
| dec-computer | yes | 36 | 0 | 4 | 1 | 2 (0) |
| dns-record-type | yes | 51 | 0 | 4 | 1 | 15 (0) |
| assistive-technology | yes | 38 | 0 | 3 | 10 | 3 (0) |
| dynamic-programming-problem | yes | 36 | 0 | 3 | 10 | 1 (0) |
| memory-technology | yes | 57 | 0 | 3 | 9 | 15 (1) |
| memory-consistency-model | yes | 34 | 0 | 3 | 6 | 5 (1) |
| programming-paradigm | yes | 42 | 0 | 3 | 6 | 4 (0) |
| black-computing-pioneer | yes | 38 | 0 | 3 | 5 | 11 (0) |
| version-control-system | yes | 33 | 0 | 3 | 5 | 3 (0) |
| color-space | yes | 34 | 0 | 3 | 2 | 1 (0) |
| non-cryptographic-hash-function | yes | 44 | 0 | 3 | 2 | 5 (0) |
| state-management-library | yes | 37 | 0 | 3 | 2 | 3 (1) |
| package-manager | yes | 35 | 0 | 3 | 1 | 2 (2) |
| windows-version | yes | 33 | 0 | 3 | 1 | 0 (0) |
| filesystem | yes | 35 | 0 | 3 | 0 | 3 (0) |
| proof-system | yes | 48 | 0 | 2 | 18 | 14 (0) |
| column-encoding-scheme | yes | 56 | 0 | 2 | 16 | 26 (0) |
| garbage-collection-algorithm | yes | 43 | 0 | 2 | 11 | 0 (0) |
| computational-model | yes | 39 | 0 | 2 | 8 | 3 (1) |
| concurrency-control-protocol | yes | 37 | 0 | 2 | 6 | 13 (3) |
| javascript-engine | yes | 38 | 0 | 2 | 6 | 9 (3) |
| integer-sequence | yes | 40 | 0 | 2 | 5 | 2 (0) |
| linux-perf-event | yes | 41 | 0 | 2 | 4 | 12 (0) |
| serialization-format | no | 37 | 0 | 2 | 4 | 3 (0) |
| bootloader | yes | 35 | 0 | 2 | 3 | 6 (1) |
| classic-ai-program | yes | 38 | 0 | 2 | 3 | 4 (0) |
| dependency-injection-framework | yes | 32 | 0 | 2 | 3 | 0 (0) |
| profiler | yes | 31 | 0 | 2 | 3 | 1 (0) |
| tech-conference | yes | 39 | 0 | 2 | 3 | 1 (0) |
| x86-cpu-feature-flag | yes | 45 | 0 | 2 | 3 | 3 (0) |
| 3d-model-file-format | yes | 39 | 0 | 2 | 2 | 1 (0) |
| cpu-socket | yes | 38 | 0 | 2 | 2 | 0 (0) |
| xr-headset | yes | 43 | 0 | 2 | 2 | 1 (0) |
| gradient-based-optimizer | yes | 35 | 0 | 2 | 1 | 4 (0) |
| mobile-operating-system | yes | 34 | 0 | 2 | 1 | 7 (1) |
| named-graph | yes | 51 | 0 | 2 | 1 | 0 (0) |
| scheduling-algorithm | yes | 37 | 0 | 2 | 1 | 0 (0) |
| sorting-algorithm | no | 32 | 0 | 2 | 1 | 0 (0) |
| x86-instruction | yes | 31 | 0 | 2 | 0 | 0 (0) |
| graph-algorithm | yes | 64 | 0 | 1 | 15 | 15 (0) |
| computational-geometry-algorithm | yes | 47 | 0 | 1 | 14 | 17 (1) |
| image-filter | yes | 41 | 0 | 1 | 11 | 11 (3) |
| supercomputer-pre-2000 | yes | 37 | 0 | 1 | 9 | 1 (0) |
| aapi-computing-pioneer | yes | 44 | 0 | 1 | 8 | 16 (0) |
| compiler | yes | 37 | 0 | 1 | 7 | 1 (0) |
| network-protocol | yes | 41 | 0 | 1 | 7 | 4 (0) |
| hardware-description-language | yes | 39 | 0 | 1 | 6 | 2 (0) |
| procedural-noise-function | yes | 34 | 0 | 1 | 6 | 3 (1) |
| time-series-database | yes | 50 | 0 | 1 | 6 | 7 (0) |
| copy-protection | yes | 33 | 0 | 1 | 5 | 7 (2) |
| css-framework | yes | 39 | 0 | 1 | 5 | 7 (3) |
| documentation-generator | yes | 32 | 0 | 1 | 5 | 3 (1) |
| shading-technique | no | 37 | 0 | 1 | 5 | 1 (0) |
| ci-service | yes | 33 | 0 | 1 | 4 | 1 (0) |
| combinatorial-optimization-heuristic | yes | 34 | 0 | 1 | 4 | 4 (1) |
| hypervisor | yes | 35 | 0 | 1 | 4 | 4 (0) |
| language-designer | yes | 43 | 0 | 1 | 4 | 4 (0) |
| lossless-compression-algorithm | yes | 34 | 0 | 1 | 4 | 7 (4) |
| multiplication-algorithm | yes | 42 | 0 | 1 | 4 | 12 (0) |
| parser-generator | yes | 36 | 0 | 1 | 4 | 7 (4) |
| simd-extension | yes | 32 | 0 | 1 | 4 | 2 (0) |
| social-network | yes | 33 | 0 | 1 | 4 | 0 (0) |
| approximate-nearest-neighbor-index | yes | 33 | 0 | 1 | 3 | 4 (0) |
| emulator | yes | 34 | 0 | 1 | 3 | 3 (1) |
| floating-point-format | yes | 37 | 0 | 1 | 3 | 4 (2) |
| image-file-format | no | 34 | 0 | 1 | 3 | 3 (0) |
| instant-messenger | yes | 36 | 0 | 1 | 3 | 0 (0) |
| instruction-set-architecture | yes | 42 | 0 | 1 | 3 | 2 (0) |
| music-software | yes | 36 | 0 | 1 | 3 | 0 (0) |
| build-tool | yes | 31 | 0 | 1 | 2 | 2 (1) |
| logging-library | yes | 31 | 0 | 1 | 2 | 1 (0) |
| map-software | yes | 37 | 0 | 1 | 2 | 2 (0) |
| operating-system | yes | 43 | 0 | 1 | 2 | 3 (1) |
| removable-storage | yes | 35 | 0 | 1 | 2 | 9 (6) |
| web-framework | yes | 36 | 0 | 1 | 2 | 0 (0) |
| acpi-table | yes | 34 | 0 | 1 | 1 | 2 (0) |
| cms | yes | 30 | 0 | 1 | 1 | 2 (2) |
| cpu-side-channel-attack | yes | 37 | 0 | 1 | 1 | 1 (0) |
| sigint-codename | yes | 30 | 0 | 1 | 1 | 0 (0) |
| template-engine | yes | 33 | 0 | 1 | 1 | 1 (0) |
| unix-signal | yes | 30 | 0 | 1 | 1 | 2 (0) |
| testing-technique | yes | 36 | 0 | 1 | 0 | 1 (0) |
| video-game-console | yes | 35 | 0 | 1 | 0 | 0 (0) |
| hispanic-latino-computing-pioneer | yes | 49 | 0 | 0 | 16 | 23 (0) |
| woman-in-computing | yes | 37 | 0 | 0 | 13 | 0 (0) |
| debugger | yes | 36 | 0 | 0 | 10 | 10 (2) |
| conflict-free-replicated-data-type | yes | 36 | 0 | 0 | 9 | 3 (2) |
| web-attack | yes | 36 | 0 | 0 | 9 | 11 (7) |
| error-code | yes | 40 | 0 | 0 | 7 | 4 (0) |
| cryptographic-hash-function | yes | 35 | 0 | 0 | 6 | 9 (4) |
| ide | yes | 35 | 0 | 0 | 6 | 5 (2) |
| web-server | yes | 44 | 0 | 0 | 6 | 12 (2) |
| database | yes | 40 | 0 | 0 | 5 | 6 (0) |
| lock | yes | 47 | 0 | 0 | 5 | 22 (3) |
| orm | yes | 45 | 0 | 0 | 5 | 4 (2) |
| bus-standard | yes | 41 | 0 | 0 | 4 | 1 (0) |
| character-encoding | yes | 36 | 0 | 0 | 4 | 3 (0) |
| code-formatter | yes | 33 | 0 | 0 | 4 | 2 (1) |
| refactoring | yes | 38 | 0 | 0 | 4 | 8 (0) |
| static-analysis-tool | yes | 32 | 0 | 0 | 4 | 2 (1) |
| block-cipher | yes | 38 | 0 | 0 | 3 | 7 (0) |
| bug-tracker | yes | 34 | 0 | 0 | 3 | 9 (3) |
| markup-language | yes | 28 | 0 | 0 | 3 | 3 (2) |
| neural-network-architecture | yes | 32 | 0 | 0 | 3 | 2 (0) |
| payment-system | yes | 34 | 0 | 0 | 3 | 4 (1) |
| quantum-algorithm | yes | 36 | 0 | 0 | 3 | 5 (1) |
| stream-cipher | yes | 39 | 0 | 0 | 3 | 8 (1) |
| text-editor | yes | 33 | 0 | 0 | 3 | 4 (0) |
| unix-shell | yes | 31 | 0 | 0 | 3 | 0 (0) |
| web-browser | yes | 29 | 0 | 0 | 3 | 0 (0) |
| bluetooth-profile | yes | 35 | 0 | 0 | 2 | 9 (3) |
| cad-software | yes | 32 | 0 | 0 | 2 | 3 (1) |
| compiler-optimization | yes | 32 | 0 | 0 | 2 | 2 (0) |
| design-pattern | yes | 32 | 0 | 0 | 2 | 2 (0) |
| ieee-802-standard | yes | 42 | 0 | 0 | 2 | 1 (0) |
| linux-capability | yes | 54 | 0 | 0 | 2 | 26 (1) |
| linux-system-call | yes | 41 | 0 | 0 | 2 | 4 (0) |
| malware-family | yes | 46 | 0 | 0 | 2 | 7 (0) |
| pseudorandom-number-generator | yes | 38 | 0 | 0 | 2 | 5 (3) |
| search-engine | yes | 34 | 0 | 0 | 2 | 6 (0) |
| terminal-emulator | yes | 35 | 0 | 0 | 2 | 3 (1) |
| data-structure | no | 35 | 0 | 0 | 1 | 0 (0) |
| historical-cipher | yes | 36 | 0 | 0 | 1 | 1 (0) |
| http-status-code | yes | 32 | 0 | 0 | 1 | 1 (0) |
| intel-microarchitecture | yes | 32 | 0 | 0 | 1 | 4 (1) |
| kubernetes-resource-kind | yes | 28 | 0 | 0 | 1 | 1 (0) |
| linux-network-interface-type | yes | 32 | 0 | 0 | 1 | 11 (6) |
| linux-tracing-tool | yes | 34 | 0 | 0 | 1 | 6 (3) |
| programming-language | yes | 30 | 0 | 0 | 1 | 0 (0) |
| static-site-generator | yes | 34 | 0 | 0 | 1 | 0 (0) |
| storage-engine | yes | 43 | 0 | 0 | 1 | 23 (3) |
| video-codec | yes | 32 | 0 | 0 | 1 | 1 (0) |
| elf-section | yes | 29 | 0 | 0 | 0 | 0 (0) |
| git-hosting-service | yes | 33 | 0 | 0 | 0 | 3 (0) |
| git-subcommand | yes | 33 | 0 | 0 | 0 | 0 (0) |
| linux-errno | yes | 29 | 0 | 0 | 0 | 0 (0) |
| ode-solver | yes | 37 | 0 | 0 | 0 | 1 (0) |
| python-stdlib-module | yes | 78 | 0 | 0 | 0 | 3 (0) |
| rust-crate | yes | 30 | 0 | 0 | 0 | 1 (0) |
| systemd-directive | yes | 36 | 0 | 0 | 0 | 2 (0) |
| top-level-domain | yes | 51 | 0 | 0 | 0 | 0 (0) |
| typeface | yes | 36 | 0 | 0 | 0 | 0 (0) |
| window-manager | yes | 28 | 0 | 0 | 0 | 0 (0) |

## Per category

### microprocessor: Name a microprocessor · *A specific chip, not a brand like Ryzen or an architecture like x86*
- **misaligned**: Apple M1 («SoC marketing names»); Apple M2 («SoC marketing names»); Intel Core i5-11600K («Part numbers, SKUs and steppings»); Intel Core i5-13600K («Part numbers, SKUs and steppings»); Intel Core i5-7600K («Part numbers, SKUs and steppings»); Intel Core i7-11700K («Part numbers, SKUs and steppings»); Intel Core i7-12700K («Part numbers, SKUs and steppings»); Intel Core i7-13700K («Part numbers, SKUs and steppings»); Intel Core i7-7700K («Part numbers, SKUs and steppings»); Intel Core i9-11900K («Part numbers, SKUs and steppings»); Intel Core i9-13900K («Part numbers, SKUs and steppings»); M1 («SoC marketing names»); Raspberry Pi RP2040 («Microcontrollers, single-board computers and SoC marketing n»)
- **gap**: AMD Athlon («Named processor families and brands used as chip names»); AMD Athlon 64 («A chip or design by its model name»); ARM Cortex-A72 («Modern named designs and microarchitectures: Cortex-A53»); Athlon («Named processor families and brands used as chip names»); Duron («Named processor families and brands used as chip names»)
- excluded, cost 2+: Pentium, PowerPC, RISC-V, x86

### linux-kernel-thread: Name a Linux kernel thread · *Kernel threads only, not user-space daemons like systemd*
- **misaligned**: cpuhp/0 («Per-instance names»); irq/9-acpi («Per-instance names»); jbd2/sda1-8 («Per-instance names»); kcompactd0 («Per-instance names»); ksoftirqd/0 («Named by family, not by its per-CPU or per-node copy»); kswapd0 («Per-instance names»); kworker/0:1 («Per-instance names»); migration/0 («Per-instance names»); watchdog/0 («Named by family, not by its per-CPU or per-node copy»)

### linux-boot-parameter: Name a Linux kernel boot parameter · *Kernel's own options, not GRUB or bootloader settings like splash*
- **misaligned**: console=tty0 («Values and instances»); console=ttyS0 («Values and instances»); init=/bin/bash («Values and instances»); init=/sbin/init («Values and instances»); isolcpus=1-3 («Values and instances»); nohz_full=1-7 («Values and instances»); root=/dev/sda1 («Values and instances»)
- **gap**: apparmor=0 («The bare keyword counts even when the docs give it only with»); audit=0 («The bare keyword counts even when the docs give it only with»); intel_iommu=on («The bare keyword counts even when the docs give it only with»); nosmp («Any parameter the kernel's own documentation names»); pci=noacpi («The bare keyword counts even when the docs give it only with»); selinux=0 («The bare keyword counts even when the docs give it only with»); transparent_hugepage=never («The bare keyword counts even when the docs give it only with»); vga= («Any parameter the kernel's own documentation names»)

### video-game-console-1990s: Name a video game console from the 1990s · *A specific console, handhelds included, not a brand or add-on*
- **misaligned**: Game Boy («first released (in any market) between 1990 and 1999»); Game Boy Pocket («Model revisions and hardware variants of one console: PSone,»); Genesis («Consoles from before 1990»); Mega Drive («Consoles from before 1990»); Sega Genesis («Consoles from before 1990»); TurboGrafx-16 («Consoles from before 1990»)
- excluded, cost 2+: Sega CD

### fuzzer: Name a fuzzer · *Not web proxies or scanners like Burp Suite or OWASP ZAP*
- **misaligned**: ClusterFuzz («these run fuzzers, they are not one»); OSS-Fuzz («Fuzzing services and infrastructure (OSS-Fuzz, ClusterFuzz)»); fuzz tester («A player may name a fuzzer by its tool name or its project n»); fuzzer («A player may name a fuzzer by its tool name or its project n»); fuzzing tool («A player may name a fuzzer by its tool name or its project n»)
- **gap**: Echidna («on any platform»)

### texture-compression-format: Name a texture compression format · *GPU block formats, not file types like PNG or DDS*
- **misaligned**: ASTC 4x4 («Per-block-size variants named by size alone: ASTC 6x6»); VK_FORMAT_BC1_RGBA_SRGB_BLOCK («Enum values, API constants and extension strings»); VK_FORMAT_BC1_RGBA_UNORM_BLOCK («Enum values, API constants and extension strings»); VK_FORMAT_BC1_RGB_SRGB_BLOCK («Enum values, API constants and extension strings»); VK_FORMAT_BC1_RGB_UNORM_BLOCK («Enum values, API constants and extension strings»)
- **gap**: BCn («ASTC for its family»)

### cache-replacement-policy: Name a cache replacement policy · *A named eviction rule, from CPUs to web caches; not expiry timers*
- **misaligned**: Belady's («Belady's MIN/OPT: an offline oracle used as a bound in paper»); Bélády's algorithm («Belady's MIN/OPT: an offline oracle used as a bound in paper»); OPT («Belady's MIN/OPT: an offline oracle used as a bound in paper»); Optimal («Belady's MIN/OPT: an offline oracle used as a bound in paper»)
- **gap**: FIFO with second chance («FIFO, second chance, and CLOCK»); LRU approximation («the approximations real systems ship»); MRU eviction («Recency: LRU, MRU, NRU»); PLRU («tree-PLRU in CPUs and bit-PLRU»)

### elliptic-curve: Name an elliptic curve · *The curve itself, not signature or key-exchange schemes built on it*
- **misaligned**: Edwards curve («Coordinate or model forms with no specific curve»); Montgomery curve («Coordinate or model forms with no specific curve»); Twisted Edwards («Coordinate or model forms with no specific curve»); Weierstrass curve («Weierstrass»)
- **gap**: B-283 («Any curve named in a standard, library, RFC or paper»); Goldilocks («Curve448 (Goldilocks)»)
- excluded, cost 2+: Ed25519

### collision-detection-algorithm: Name a collision detection algorithm · *Geometry overlap methods, not networks, hitboxes or ray casts*
- **misaligned**: Axis-aligned bounding box (AABB) overlap test («an AABB overlap check»); capsule-capsule («a capsule or hitbox»); circle-circle («a sphere test»); sphere-sphere («a sphere test»)
- **gap**: Grid («uniform grid»)

### game-ai-technique: Name a game AI technique · *A named technique; bare 'pathfinding' or 'state machine' won't do*
- **misaligned**: BFS («breadth-first search»); Breadth-first search («breadth-first search»); DFS («General machine-learning and search algorithms»); Depth-first search («General machine-learning and search algorithms»)
- **gap**: blackboard («blackboard architecture»)
- excluded, cost 2+: Pathfinding

### consensus-protocol: Name a consensus protocol · *A named protocol, not proof of work or two-phase commit*
- **misaligned**: Delegated Proof of Stake («Mechanisms and properties rather than protocols: proof of wo»); PoS («proof of stake»); Proof of Authority («Mechanisms and properties rather than protocols»); Proof of Stake («proof of stake»)
- excluded, cost 2+: 2PC, PoW, Proof of Work, Two-phase commit

### string-matching-algorithm: Name a string matching algorithm · *Named search methods, not regex, edit distance or grep*
- **misaligned**: Brute force algorithm («"brute force"»); Naive algorithm («"naive search"»); brute force («"brute force"»); naive search («"naive search"»)
- excluded, cost 2+: Levenshtein, regex

### system-on-chip: Name a system on a chip · *The chip itself, not a board or device like Raspberry Pi*
- **misaligned**: SoC («A named integrated circuit design or product line»); System on Chip («A named integrated circuit design or product line»); System on a Chip («A named integrated circuit design or product line»)
- **gap**: A14 Bionic («mobile application processors»); Tensor G3 («mobile application processors»)

### penetration-testing-tool: Name a penetration testing tool · *A named software tool, not a distro (Kali) or hardware gadget*
- **misaligned**: airodump-ng («not a single command or module inside a tool»); impacket-psexec («Modules, plugins, scripts and extensions of a tool»); impacket-secretsdump («Modules, plugins, scripts and extensions of a tool»)
- **gap**: kafl («A tool by its program name or project name»)
- excluded, cost 2+: Kali Linux

### portable-media-player: Name a portable media player · *Product lines or firmware, not single models, phones or consoles*
- **misaligned**: Minidisc player («Product lines and families by name ONLY»); Sony MZ-R («Model numbers (Sony MZ-R900, NW-A306, Zen Xtreme) are never »); Sony NW-A («Model numbers (Sony MZ-R900, NW-A306, Zen Xtreme) are never »)
- **gap**: Zen Stone («a sub-line counts when it is sold as its own line»)
- excluded, cost 2+: Game Boy, PSP

### game-engine: Name a game engine · *An engine you can name, not a library, framework or API*
- **misaligned**: Ogre («Libraries and frameworks: SDL, raylib, Pygame, LÖVE, Ogre»); Ogre3D («Libraries and frameworks: SDL, raylib, Pygame, LÖVE, Ogre»); Unreal 5 («Individual games, sequels and engine versions»)
- **gap**: Cocos («Public engines that anyone can license or download»)
- excluded, cost 2+: Pygame

### apple-macintosh-model: Name an Apple Macintosh model · *Any era, servers too; not Apple I, Apple II or Lisa*
- **misaligned**: Macintosh Performa («Bare series names covering several models»); Macintosh Quadra («Bare series names covering several models»); PowerBook («Bare series names covering several models»)

### parsing-algorithm: Name a parsing algorithm · *A grammar-based method, not a tool (Bison, yacc) or regex*
- **misaligned**: Shift-reduce («'shift-reduce' alone»); Shift-reduce parser («'shift-reduce' alone»)
- **gap**: LR(0) («LR(0)»); LR(1) («canonical LR(1)»); Operator precedence («operator-precedence parsing (Floyd)»); PEG («PEG (parsing expression grammars)»); Packrat («packrat parsing»)

### computer-port: Name a computer port or connector · *Physical plugs only; not Ethernet, PCIe or wireless*
- **misaligned**: LPT («Per-instance device names»); RS-232 («RS-232 as a signal standard»)
- **gap**: 3.5mm audio jack («3.5 mm TRS jack»)
- excluded, cost 2+: Ethernet, PCIe

### post-quantum-signature-scheme: Name a post-quantum signature scheme · *Signatures only, not key exchange like Kyber or classical like ECDSA*
- **misaligned**: FALCON-512 («Parameter sets and security levels (ML-DSA-65, Falcon-512)»); ML-DSA-65 («Parameter sets and security levels (ML-DSA-65»)
- **gap**: Winternitz («Any named post-quantum signature scheme»)
- excluded, cost 2+: Kyber

### defunct-computer-company: Name a computer hardware company that no longer exists · *Makers gone or absorbed; brands still sold today don't count*
- **misaligned**: Packard Bell («Brands a living owner still sells under: Gateway, Packard Be»); eMachines («Brands a living owner still sells under: Gateway, Packard Be»)

### gpu-microarchitecture: Name a GPU microarchitecture · *GPU design generations, not card models or chip codes like GA102*
- **misaligned**: Alchemist («Alchemist and Battlemage are product lines»); Battlemage («Alchemist and Battlemage are product lines»)

### riscv-extension: Name a RISC-V extension · *Single letters and Z or S names count; not profiles or vendor ones*
- **misaligned**: S («S-prefixed (privileged) extensions»); U («Sm, Ss, Sv, Sh and Su families»)

### clustering-algorithm: Name a clustering algorithm
- **misaligned**: Leiden («Graph community detection (Louvain, Leiden, Infomap)»); Louvain («Graph community detection (Louvain, Leiden, Infomap)»)

### spreadsheet-function: Name a spreadsheet function · *Any function built into Excel, Google Sheets or LibreOffice Calc*
- **misaligned**: FALSE («Operators and keywords (+, &, ^, TRUE, FALSE)»); TRUE («Operators and keywords (+, &, ^, TRUE, FALSE)»)

### software-failure: Name a software failure · *A named incident or disaster, not outages or general bug types*
- **misaligned**: WannaCry («Security attacks and breaches as such»)
- **gap**: AT&T 1990 («named incidents: software-caused accidents and losses with a»); Ariane 5 explosion («named incidents: software-caused accidents and losses»); Denver airport baggage system («named incidents: software-caused accidents and losses with a»); Denver baggage («named incidents: software-caused accidents and losses with a»); Intel FDIV («named defects»); Knight Capital glitch («Knight Capital's 2012 trading loss»); NASA Mars Polar Lander («named incidents: software-caused accidents and losses with a»); Patriot missile failure («named computing errors»); Pentium FDIV («named defects»); Post Office Horizon («Failures of historical or current systems, in any domain»); Spectre bug («a hardware flaw that software exposed»); Therac («a named accident»); Y2038 («a named defect»); Y2K38 («a named defect»); Zune leap year («has its own name or a well-known story»); left-pad («has its own name or a well-known story»); the 2038 problem («a named defect»)

### it-outage: Name a famous IT outage · *One specific incident, not a data breach, blackout or shutdown*
- **misaligned**: Knight Capital glitch («Software failures that did not take a service down: Knight C»)
- **gap**: AT&T outage 1990 («1990 AT&T long-distance crash»); Azure Front Door outage («a cloud, CDN or DNS provider failing»); Dyn DNS attack («Attacks count when the outage is what people remember»); Facebook BGP («2021 Facebook outage (BGP)»); Facebook down 2021 («2021 Facebook outage»); Healthcare.gov crash («Healthcare.gov launch (2013)»); OVHcloud fire («a cloud, CDN or DNS provider failing»); Southwest Airlines («2022 Southwest meltdown»); Ticketmaster Taylor Swift crash («a launch or sale melting under its own traffic»)

### graphics-api: Name a graphics API · *An API for drawing or GPU compute, not a game engine*
- **misaligned**: Cairo («for issuing GPU rendering or compute commands»)
- **gap**: DX11 («Any named programming interface»); DX12 («Any named programming interface»); DX9 («Any named programming interface»); GL («Any named programming interface»); OpenGL 4.6 («historical or current»); Sokol («Any named programming interface»)

### join-algorithm: Name a join algorithm · *How rows get matched, not join types like inner or left*
- **misaligned**: Merge («pandas `merge()`»)
- **gap**: Batched key access («MySQL's batched key access»); Block nested loop («block nested-loop join»); Index nested loop («index nested-loop join»); Sort merge («sort-merge join»); Sort-merge («sort-merge join»)
- excluded, cost 2+: Cross join, Inner join, Left join, Natural join

### exploit-mitigation: Name an exploit mitigation · *OS or hardware defence, not web or general security tools*
- **misaligned**: grsecurity («Whole products or patch sets as wholes: grsecurity»)
- **gap**: ASLR randomization («randomization: ASLR»); CET («shadow stacks (Intel CET, Windows CET)»); Canary («stack canaries (StackGuard, GS cookie)»); NX («NX bit»); Non-executable stack («marking memory non-executable»)

### physics-engine: Name a physics engine · *The physics library itself, not a game engine or robot simulator*
- **misaligned**: Pymunk («Language bindings named as language plus engine»)
- **gap**: Box2D physics («under its own project name»); FleX («particles, soft bodies and fluids: NVIDIA Flex»); Rapier physics («under its own project name»); Unreal Chaos («Chaos in Unreal»); matter («Matter.js»)

### software-metric: Name a software metric · *Software engineering measures, not game stats like FPS or ping*
- **misaligned**: complexity («a specific metric by its name»)
- **gap**: CK metrics («Chidamber–Kemerer»); FP («its established abbreviation»); change failure rate («DORA metrics»); depth of inheritance («DIT (depth of inheritance tree)»)

### stream-processing-system: Name a stream processing system · *Data-processing software, not video streaming or a message broker*
- **misaligned**: Amazon Kinesis Data Streams («Kinesis Data Streams»)
- **gap**: Dataflow («the Dataflow model»); Google Dataflow («Google Cloud Dataflow»)

### domain-specific-language: Name a domain-specific language · *One-field language; not general-purpose, not a data format*
- **misaligned**: Dockerfile («a Dockerfile»)
- **gap**: Makefile («Makefile syntax»); SQL query language («Named languages whose main purpose is one domain»)
- excluded, cost 2+: MATLAB, YAML

### display-technology: Name a display technology · *How the image is made, not resolution, size or connector*
- **misaligned**: laser projector («Finished products: monitors, TVs, projectors»)
- **gap**: TN panel («transmissive liquid crystal: LCD, TN»); VA panel («transmissive liquid crystal: LCD, TN, IPS, VA»)
- excluded, cost 2+: Retina

### process-vm: Name a bytecode virtual machine · *Bytecode runtimes by name, not VirtualBox-style VMs or languages*
- **misaligned**: Python VM («not the language alone»)
- **gap**: Smalltalk VM («Smalltalk-80»); Tcl VM («Tcl»)

### cryptographic-hardness-assumption: Name a cryptographic hardness assumption · *A hard problem a proof relies on, not P≠NP or one-way functions*
- **misaligned**: lattice problems («generic phrases with no name»)
- **gap**: knapsack problem («knapsack and subset-sum»)

### bug: Name a type of bug · *A kind of code defect, not a symptom like a crash or lag*
- **misaligned**: regression («regression»)
- **gap**: concurrency bug («concurrency defects»)

### chatbot: Name a chatbot or AI assistant
- **misaligned**: Microsoft Office Assistant («Non-conversational help or search features»)
- **gap**: Alexa+ («Products count by their product name»)

### socket-address-family: Name a socket address family · *An AF_ constant from the socket headers, not a socket type or protocol*
- **misaligned**: AF_UNSPEC («Sentinels that are not families: AF_UNSPEC, AF_MAX»)
- **gap**: AF_INET6 (IPv6) («AF_INET (IPv4) and AF_INET6 (IPv6)»)

### media-player: Name a media player · *Player apps, not streaming services, servers or devices*
- **misaligned**: Jellyfin Media Player («Client front-ends for servers»)
- **gap**: Windows Media Player Classic («An audio or video player application»)
- excluded, cost 2+: Audacity, Spotify

### memory-allocator: Name a memory allocator · *Heap allocators for C-style programs, not garbage collectors*
- **misaligned**: Windows HeapAlloc («HeapAlloc»)
- **gap**: tcmalloc (google) («general-purpose: dlmalloc (Doug Lea's), ptmalloc (glibc's), »)
- excluded, cost 2+: new

### computing-benchmark: Name a computing benchmark · *Benchmarks, load-testing tools and AI test sets all count*
- **misaligned**: Time Spy («not by one workload or one run inside it»)
- **gap**: FurMark («Named stress tests that are used as benchmarks»)

### unix-command: Name a Unix command · *Standard Unix tools, not shell builtins or add-on package managers*
- **misaligned**: cc («Compilers, assemblers, linkers»)

### test-framework: Name a test framework · *Tools that run tests, not browser drivers or API clients*
- **misaligned**: Tap («Test protocols and report formats: TAP»)
- excluded, cost 2+: Selenium

### software-license: Name a software license · *Published licenses, code or content; not single-company EULAs*
- **misaligned**: Creative Commons («Creative Commons as an entity»)
- excluded, cost 2+: EULA

### design-principle: Name a software design principle · *A named principle or law, not bare concepts like abstraction*
- **misaligned**: Dependency Injection («a specific technique, pattern or concept»)
- excluded, cost 2+: encapsulation, modularity

### file-sharing: Name a file-sharing network or program · *Peer-to-peer networks or clients, not cloud storage or FTP*
- **misaligned**: Torrent («Generic terms (torrent, seeder, peer, magnet link)»)
- excluded, cost 2+: Dropbox, FTP, Google Drive, Mega, WeTransfer

### code-smell: Name a code smell · *A code-level smell, not a bug, a refactoring or a metric*
- **misaligned**: Tight coupling («coupling counts»)

### linux-device-node: Name a Linux device node · *A fixed path under /dev, not numbered instances like /dev/sda1*
- **misaligned**: /dev/cdrom («Sockets, FIFOs and symlinks under /dev»)
- excluded, cost 2+: /dev/sda1

### wiki: Name a wiki · *Wiki software, hosts or famous sites, not ordinary fan wikis*
- **misaligned**: Wikimedia («Wikimedia Foundation as an organization»)

### complexity-class: Name a complexity class · *Theory classes of problems, not Big-O growth rates*
- **misaligned**: FP («function classes (FP, TFNP)»)
- excluded, cost 2+: O(1), O(n), O(n^2), exponential

### cryptographic-attack: Name a cryptographic attack · *Attacks that break crypto, not general hacking like phishing*
- **misaligned**: Replay attack («replay attacks count only under a crypto-specific name»)

### unix-daemon: Name a Unix daemon · *Any Unix-like system, kernel threads too; not ssh or instances*
- **misaligned**: dhclient («Client programs and one-shot commands»)

### disassembler: Name a disassembler or decompiler · *Not debuggers like gdb; bytecode and native tools both count*
- **misaligned**: otool («one-shot commands»)
- excluded, cost 2+: gdb, x64dbg

### arm-core: Name an ARM core · *CPU core designs, not chips like Snapdragon; licensee cores count*
- **misaligned**: ARM Cortex-M («Family names with no model number»)

### numerical-root-finding-method: Name a numerical root-finding method · *Zeros of a function, not minima; Babylonian method is out*
- **misaligned**: fzero («API calls and library functions: ... MATLAB fzero»)

### linux-kernel-config-option: Name a Linux kernel config option · *Name the feature, not the CONFIG_ symbol, menu, or setting*
- **gap**: CONFIG_ACPI («boot and power: ... ACPI»); CONFIG_AUDIT («A named feature, subsystem»); CONFIG_BPF_SYSCALL («A named feature, subsystem»); CONFIG_BTRFS_FS («ext4, Btrfs, XFS»); CONFIG_CGROUPS («containers: cgroups»); CONFIG_FTRACE («debugging and tracing: ftrace»); CONFIG_INET («A protocol stack»); CONFIG_IPV6 («networking: IPv6»); CONFIG_KVM («A named feature, subsystem»); CONFIG_NAMESPACES («containers: ... namespaces»); CONFIG_NETFILTER («networking: ... netfilter»); CONFIG_NUMA («memory: ... NUMA balancing»); CONFIG_PCI («A named feature, subsystem»); CONFIG_PREEMPT («preemption models»); CONFIG_SECCOMP («security: seccomp»); CONFIG_SECURITY_SELINUX («security: SELinux»); CONFIG_SWAP («memory: swap»); CONFIG_TMPFS («filesystems: each filesystem driver family is one option»)
- excluded, cost 2+: CONFIG_HZ_1000, CONFIG_LOCALVERSION

### graphics-card: Name a graphics card · *Product or series name, not a chip design or a company*
- **gap**: GT 710 («A specific model when it is a named product people refer to»); GTX 1060 («A specific model when it is a named product people refer to»); GTX 1660 («A specific model when it is a named product people refer to»); GTX 750 Ti («A specific model when it is a named product people refer to»); HD 7970 («A specific model when it is a named product people refer to»); NVIDIA GeForce RTX 4090 («A specific model when it is a named product people refer to»); RTX 2060 («A specific model when it is a named product people refer to»); RTX 2080 Ti («A specific model when it is a named product people refer to»); RTX 3060 («A specific model when it is a named product people refer to»); RTX 3090 («A specific model when it is a named product people refer to»); RTX 4070 («A specific model when it is a named product people refer to»); RX 480 («A specific model when it is a named product people refer to»); RX 7800 XT («A specific model when it is a named product people refer to»); RX 7900 XT («A specific model when it is a named product people refer to»); Radeon 7900 XTX («A product line, family or series by its common name (GeForce»); Radeon HD 7970 («A specific model when it is a named product people refer to»)

### language-feature: Name a programming language feature · *Language-level constructs, not everyday basics like if or for loops*
- **gap**: Algebraic data types («named construct or capability of a programming language»); Immutability («capability of a programming language»); Index notation («named construct»); closures capture («named construct or capability»); currying («capability of a programming language»); for loop («named construct»); getters and setters («named construct»); monads («described in ... research paper»); null safety («capability of a programming language»); optional chaining («named construct»); spread operator («named construct»); while loop («named construct»)

### timekeeping-bug: Name a timekeeping bug · *Date, leap or rollover bugs, not time zones, DST or clock drift*
- **gap**: 32-bit time overflow («Rollover and wraparound problems in counters that represent »); 32-bit timestamp overflow («Rollover and wraparound problems in counters that represent »); 49.7 day Windows 95 bug («the Windows NT 49.7-day tick counter»); Feb 29 bug («leap years mishandled»); GPS rollover («GPS week counters that wrap at 1024 weeks»); Patriot missile bug («the 1991 Patriot missile failure at Dhahran»); Unix epoch overflow («Y2038 (32-bit time_t)»); iOS 1970 brick bug («Named events and named bug families»); integer overflow time («Rollover and wraparound problems in counters that represent »); leap year bug («the Zune leap-year freeze of 2008»); time overflow («Rollover and wraparound problems in counters that represent »)
- excluded, cost 2+: DST bug, timezone bug

### frontend-ui-library: Name a front-end UI library · *Browser JavaScript only; not desktop, mobile or game toolkits*
- **gap**: DaisyUI («component collection»); Element Plus («component collection»); Mantine («component collection»); Materialize («styling system»); NextUI («component collection»); PrimeReact («component collection»); Radix («Radix UI»); Vuetify («component collection»)

### lgbtq-person-in-computing: Name an LGBTQ+ person in computing · *Must be notable in computing and publicly out, not just rumoured*
- **gap**: Alan Turing gay («computer scientists and mathematicians: Alan Turing»); Chris Hughes («Anyone Wikipedia classifies as LGBTQ+ on the basis of their »); Coraline Ada Ehmke («software developers and engineers»); Ellen Ullman («software developers and engineers»); Lynn Conway trans («computer scientists and mathematicians: Lynn Conway»); Martine Rothblatt («technology executives and founders»); Tim Cook CEO («on the basis of their own public statements»)

### fft-algorithm: Name an FFT algorithm · *An algorithm by name, not a single transform like the DFT*
- **gap**: Bruun («Bruun's polynomial-based FFT»); PFA («prime-factor: the Good-Thomas algorithm»); Pease («the Pease FFT»); Radix-2 DIT («radix-2 decimation-in-time»); mixed radix («mixed-radix generalisation»); mixed-radix («mixed-radix generalisation»); radix-2 DIF («decimation-in-frequency FFT»)
- excluded, cost 2+: DFT

### matrix-factorization: Name a matrix factorization · *A named decomposition into matrix factors, not PCA*
- **gap**: Hessenberg («Hessenberg reduction»); LDU («including its common variants and abbreviations»); LU («LU (with partial or full pivoting)»); LUP («including its common variants and abbreviations»); PLU («including its common variants and abbreviations»); QR («QR (Householder and Givens)»); SVD decomposition («including its common variants and abbreviations»)

### win32-api-function: Name a Windows API function · *Documented Win32 or driver functions; not Nt* calls, types or macros*
- **gap**: DispatchMessage («with or without its A or W suffix»); GetModuleHandle («with or without its A or W suffix»); PostMessage («with or without its A or W suffix»); VirtualProtect («the Win32 functions exported by kernel32»); ZwCreateProcess («Documented WDK kernel-mode routines, including the Zw* ones»); ZwCreateThread («Documented WDK kernel-mode routines, including the Zw* ones»)

### mcmc-sampling-algorithm: Name an MCMC sampling algorithm · *Not plain Monte Carlo like importance sampling, nor tree search*
- **gap**: Hit and run («Any named algorithm, family, or variant»); Particle MCMC («particle Gibbs»); Riemann manifold HMC («Riemannian HMC»); Slice («slice sampling»); hit-and-run («Any named algorithm, family, or variant»); reversible jump («reversible-jump MCMC (RJMCMC)»)
- excluded, cost 2+: Importance sampling

### turing-award-winner: Name a Turing Award winner
- **gap**: Alfred Aho / Jeffrey Ullman («Joint winners each count as a separate answer.»); Allen Newell / Herbert A. Simon («Joint winners each count as a separate answer.»); Dennis Ritchie / Ken Thompson («Joint winners each count as a separate answer.»); Leonard Adleman / Ron Rivest / Adi Shamir («Joint winners each count as a separate answer.»); Vint Cerf and Bob Kahn («Joint winners each count as a separate answer.»); Yoshua Bengio / Geoffrey Hinton / Yann LeCun («Any person on the ACM's list of Turing Award recipients»)
- excluded, cost 2+: Alan Turing

### home-computer-1980s: Name a home computer from the 1980s · *Home micros first sold 1980-89, not consoles or the IBM PC*
- **gap**: Mac («Apple Macintosh 128K»); TRS-80 («Tandy TRS-80 Color Computer»); Tandy TRS-80 Color Computer («TRS-80 Color Computer»); apple mac se («Named machines and product lines as sold in the 1980s»); mac se («Named machines and product lines as sold in the 1980s»)

### architectural-pattern: Name an architectural pattern · *System-level styles, not class-level patterns like Singleton*
- **gap**: Microkernel («microkernel (plug-in architecture)»); N-tier («layered (n-tier, three-tier)»); Onion («onion»); Pub-Sub («aliases for the same pattern»); Space-based («space-based architecture»)

### linux-sysctl-key: Name a Linux sysctl key · *Any /proc/sys tunable, not only performance ones*
- **gap**: fs.protected_hardlinks («Any dotted key a kernel defines under /proc/sys/»); kernel.hostname («Any dotted key a kernel defines under /proc/sys/»); net.ipv4.ping_group_range («Any dotted key a kernel defines under /proc/sys/»); net.ipv4.tcp_fin_timeout («Any dotted key a kernel defines under /proc/sys/»); vm.drop_caches («Any dotted key a kernel defines under /proc/sys/»)

### monitoring-system: Name a monitoring system · *Server and service monitoring with alerts, not PC or process viewers*
- **gap**: Azure Monitor («Products under their product names»); PRTG («Products under their product names»); auvik («Products under their product names»); scom («Products under their product names»)

### keyboard-layout: Name a keyboard layout · *Key arrangements, not sizes like 60% or shapes like ANSI*
- **gap**: Canadian CSA («Layouts named for their designer, language or standard body»); Dvorak-programmer («Alternative and ergonomic layouts: Dvorak»); Kana layout («Japanese kana layout»); Malt («Alternative and ergonomic layouts»)

### distributed-hash-table: Name a distributed hash table · *A key-lookup protocol or overlay design, not a P2P app*
- **gap**: Apache Cassandra («Cassandra's token ring»); Bamboo («Named DHT protocols, routing geometries»); Cassandra («Cassandra's token ring»); Vuze DHT («Program or project names when people name them as the DHT»)

### routing-protocol: Name a routing protocol · *Protocols that share routes between routers, not TCP, IP or HTTP*
- **gap**: EIGRP routing («Protocols known by an acronym or by their full name»); OSPF routing («Protocols known by an acronym or by their full name»); RIPv1 («Named variants that are protocols in their own right»); routing info protocol («Protocols known by an acronym or by their full name, such as»)
- excluded, cost 2+: IP, MPLS

### string-similarity-measure: Name a string similarity measure · *A specific named measure; 'edit distance' alone is too general*
- **gap**: Dice («Sorensen-Dice coefficient»); Optimal string alignment («published variants that carry their own name»); Sorensen («Sorensen-Dice coefficient»); TF-IDF cosine («cosine similarity over n-grams or TF-IDF»)
- excluded, cost 2+: edit distance

### programming-contest: Name a programming contest or online judge (not a national or regional olympiad) · *Worldwide contests and judges, not just algorithm puzzle sites*
- **gap**: ABC («Contests and series, current or defunct»); AOJ («online judge/practice platform»); Codeforces.com («Online judges and practice sites, by site name»); Google Kick Start («company-run contests: Google Code Jam»)
- excluded, cost 2+: USACO

### numerical-quadrature-rule: Name a numerical quadrature rule · *A named rule for estimating an integral, not plain Monte Carlo*
- **gap**: Gauss-Chebyshev («Gauss–Chebyshev»); Gauss-Lobatto («Gauss–Lobatto»); left Riemann sum («weighted sum of function values at chosen nodes»); right Riemann sum («weighted sum of function values at chosen nodes»)
- excluded, cost 2+: Monte Carlo integration

### tcp-congestion-control-algorithm: Name a TCP congestion control algorithm · *Rules for the sender's window, not queue managers like CAKE*
- **gap**: HighSpeed («HighSpeed TCP»); Reno TCP («Reno»); Scalable («Scalable TCP»); Vegas TCP («TCP Vegas»)

### dec-computer: Name a Digital Equipment Corporation computer · *A DEC machine model from any era, not chips, software or terminals*
- **gap**: DEC Alpha («Named families and product lines»); DEC VAX («Named families and product lines (PDP-11, VAX, DECstation)»); Micro PDP-11 («16-bit PDP-11 family»); PDP («Named families and product lines»)

### dns-record-type: Name a DNS record type · *Registered record types, not query types like AXFR or ANY*
- **gap**: A record («any resource record type with a registered TYPE number»); AAAA record («any resource record type with a registered TYPE number»); NS record («any resource record type with a registered TYPE number»); PTR record («any resource record type with a registered TYPE number»)

### assistive-technology: Name an assistive or accessibility technology · *Aids for computer users; not medical devices, ARIA or standards*
- **gap**: High contrast mode («OS built-in accessibility features ... including their named»); braille screen («refreshable braille displays»); eye tracker («Hardware made as an assistive aid (braille displays, switch »)

### dynamic-programming-problem: Name a dynamic programming problem · *Not a technique like memoization, nor plain Fibonacci*
- **gap**: Partition equal subset sum («partition problem»); Shortest path Floyd-Warshall («Floyd–Warshall»); TSP bitmask DP («Held–Karp (bitmask DP for the travelling salesman problem)»)

### memory-technology: Name a computer memory technology · *The storage technology itself, not a product, disc or tape format*
- **gap**: L1 cache («CPU cache»); L2 cache («CPU cache»); PROM/EPROM («PROM, EPROM»)
- excluded, cost 2+: Virtual memory

### memory-consistency-model: Name a memory consistency model · *How CPUs and languages order memory, not databases*
- **gap**: FIFO consistency («Classical models that exist only in the literature»); SC («sequential consistency (Lamport 1979)»); TSO («SPARC TSO/PSO/RMO»)
- excluded, cost 2+: Eventual consistency

### programming-paradigm: Name a programming paradigm · *Styles or models of computing, not languages, patterns or typing*
- **gap**: Agent-oriented («a paper or textbook names them»); Pure functional («functional»); Stack-based («array and stack-based»)

### black-computing-pioneer: Name a Black pioneer in computing · *Any computing field, from hardware to AI research*
- **gap**: Alan Emtage («Black computer scientists, engineers»); Emeagwali («Black computer scientists, engineers, mathematicians»); Skip Ellis («Black computer scientists, engineers»)

### version-control-system: Name a version control system · *The version control software itself, not sites that host it*
- **gap**: hg («named by its program name»); jj («named by its program name»); plastic («Plastic SCM»)

### color-space: Name a color space · *Named color spaces or gamuts, not hex codes or pixel layouts*
- **gap**: ICC profile («defining how color values map to»); LCH («named color space»); OKLCH («named color space»)

### non-cryptographic-hash-function: Name a non-cryptographic hash function · *A specific named function, not a scheme like the division method*
- **gap**: Fletcher checksum («the checksum codes (CRC, Adler, Fletcher)»); djb2 hash («byte-at-a-time table hashes: djb2»); xxHash3 («wide-word fast hashes: xxHash»)

### state-management-library: Name a state management library · *Front-end app state libraries, not built-in hooks or state machines*
- **gap**: Elf («A library by its package or project name»); Riverpod («from any frontend or client-side ecosystem»); Vue Pinia («Pinia»)
- excluded, cost 2+: Context API

### package-manager: Name a package manager · *Installs packages; build tools like Maven or Gradle don't count*
- **gap**: Yarn / npm («Language ecosystems: npm, Yarn»); pipx («installs, upgrades, removes and tracks software packages»); uv («Managers that resolve dependencies and install into a shared»)
- excluded, cost 2+: Gradle, Maven

### windows-version: Name a Windows version · *Server, phone and embedded count too; not editions or service packs*
- **gap**: Vista («Any released Microsoft Windows version by name»); Windows for Workgroups («Any released Microsoft Windows version by name»); XP («the NT-based 2000, XP, Vista»)

### filesystem: Name a filesystem · *Disk or in-memory filesystems, not network or distributed ones*
- **gap**: FAT12 / FAT16 / FAT32 («named file system implementation»); ReiserFS / Reiser4 («ReiserFS»); ext ext2 («Current and historic implementations»)

### proof-system: Name a proof system · *A formal logic calculus or proof method, not crypto consensus*
- **gap**: Fitch («the Fitch-style variant used in teaching»); Tableaux («analytic tableaux (Beth, Smullyan), and semantic tableaux»)

### column-encoding-scheme: Name a column encoding scheme · *Column-store data encodings, not text charsets or row layouts*
- **gap**: delta-of-delta («delta: each value stored as the difference from its predeces»); prefix encoding («prefix or symbol-table schemes for text»)

### garbage-collection-algorithm: Name a garbage collection algorithm · *A GC scheme or collector, not tuning flags or allocators*
- **gap**: Boehm («a named algorithm or collector design»); Refcount («reference counting»)

### computational-model: Name a computational model · *Formal models of computing, not architectures or AI models*
- **gap**: Lambda («lambda calculus»); TM («Turing machine»)
- excluded, cost 2+: Von Neumann architecture

### concurrency-control-protocol: Name a concurrency control protocol · *Transaction protocols, not mutexes, semaphores or locking patterns*
- **gap**: 2-phase locking («two-phase locking (2PL)»); T/O («basic timestamp ordering»)
- excluded, cost 2+: Mutex, Semaphore, Spinlock

### javascript-engine: Name a JavaScript engine · *The engine that runs JS, not a browser or runtime like Node or Deno*
- **gap**: Firefox SpiderMonkey («SpiderMonkey (Firefox)»); Safari JSC («JavaScriptCore (Safari, WebKit)»)
- excluded, cost 2+: Bun, Deno, Node.js

### integer-sequence: Name an integer sequence · *A named list of whole numbers, not a counter, ID or digits of pi*
- **gap**: 2, 3, 5, 7, 11 («the primes in increasing order are accepted»); Motzkin («combinatorial counting sequences»)

### linux-perf-event: Name a Linux perf event · *Any event from perf list, not just CPU stats*
- **gap**: dTLB-loads («hardware cache events»); syscalls:sys_enter_read («Tracepoints named as `subsystem:event`»)

### serialization-format: Name a data serialization format
- **gap**: ORC («encodes structured data for storage»); RON («text formats»)

### bootloader: Name a bootloader · *Programs that load an OS, any platform; not firmware or USB tools*
- **gap**: Bootloader («A program that runs after firmware and loads and starts an o»); boot loader («A program that runs after firmware and loads and starts an o»)
- excluded, cost 2+: coreboot

### classic-ai-program: Name an AI program from before 2012 · *Named systems and toolkits, not techniques or assistant characters*
- **gap**: ALICE chatbot («chatbots and dialogue: ELIZA, PARRY, ALICE»); Deep Blue chess («game players: Deep Blue»)

### dependency-injection-framework: Name a dependency injection framework · *Any DI library or container, big or small, for any language*
- **gap**: CDI («Standards-based containers named by their spec or implementa»); Kodein («in any language, current or historical»)

### profiler: Name a profiler · *Program-level tools, not monitoring services like New Relic*
- **gap**: Xcode Instruments («Instruments on macOS»); YourKit («Named profilers: standalone programs»)

### tech-conference: Name a tech conference or trade show · *A recurring series, industry or academic, not a single year's edition*
- **gap**: SXSW Interactive («Computing-adjacent shows with a substantial technology progr»); TechCrunch Disrupt («Any recurring named event whose subject is computing, softwa»)

### x86-cpu-feature-flag: Name an x86 CPU feature flag · *Flags from CPUID or /proc/cpuinfo, not instructions or CPU models*
- **gap**: HT («the short names Linux prints in /proc/cpuinfo»); NX («the short names Linux prints in /proc/cpuinfo»)

### 3d-model-file-format: Name a 3D model file format · *File formats for 3D data, not programs like Blender*
- **gap**: FBX file («proprietary exchange: FBX»); OBJ file («mesh and solid geometry: OBJ»)

### cpu-socket: Name a CPU socket · *Any vendor or era, servers included; not chipsets or CPU models*
- **gap**: AMD AM4 («platform name ("AM4")»); Intel LGA1700 («the letter-number form ("LGA 1700")»)

### xr-headset: Name a VR or AR headset · *Product lines, any era, including military and industrial*
- **gap**: Meta Quest 2 («A model or generation (Quest 3, Vive Pro 2, HP Reverb G2) is»); Vive Cosmos («A model or generation (Quest 3, Vive Pro 2, HP Reverb G2) is»)

### gradient-based-optimizer: Name a gradient-based optimizer · *Named optimizer, not a schedule or a gradient-free method*
- **gap**: Nesterov («Nesterov accelerated gradient»); mini-batch SGD («SGD family: SGD»)

### mobile-operating-system: Name a smartphone or mobile operating system · *Phone, PDA or tablet systems, not skins, watches or desktops*
- **gap**: Android 14 («Android»); Nokia S40 («Series 40 (Nokia's feature-phone platform)»)
- excluded, cost 2+: MIUI

### named-graph: Name a named graph or graph family · *Nodes and edges, not charts or algorithms like Dijkstra*
- **gap**: Complete bipartite («complete bipartite Kmn»); Q3 («hypercube Qn»)

### scheduling-algorithm: Name a scheduling algorithm · *Anything deciding what is served next: tasks, disk requests, packets*
- **gap**: Max-min fair share («fair-share and research algorithms»); RR («Common spellings and abbreviations are aliases»)

### sorting-algorithm: Name a sorting algorithm
- **gap**: Bubble («bubble sort»); QS («quicksort»)

### x86-instruction: Name an x86 instruction · *A single mnemonic, not an extension name like SSE or AVX*
- **gap**: INT 0x80 («a mnemonic for an x86 or x86-64 machine instruction»); XOR eax, eax («a mnemonic for an x86 or x86-64 machine instruction»)

### graph-algorithm: Name a graph algorithm · *A named algorithm, not a problem like graph colouring*
- **gap**: Yen's k-shortest («Algorithms named after a person»)

### computational-geometry-algorithm: Name a computational geometry algorithm · *Named methods, not formulas, data structures or shapes*
- **gap**: separating axis theorem («game physics»)
- excluded, cost 2+: Voronoi diagram

### image-filter: Name an image filter · *A named algorithm, not a plain effect like blur or grayscale*
- **gap**: high pass («frequency-domain and photo effects: high-pass»)
- excluded, cost 2+: Black and white, Blur, Invert

### supercomputer-pre-2000: Name a supercomputer built before 2000 · *Not chess machines like Deep Blue; clusters and prototypes count*
- **gap**: Thinking Machines CM-2 («Connection Machine (CM-1, CM-2, CM-5)»)

### aapi-computing-pioneer: Name an Asian American or Pacific Islander computing pioneer · *Founders, executives and researchers all count*
- **gap**: Tsu-Jae King Liu («notable for work in computing»)

### compiler: Name a compiler · *Any language, any target; interpreters and linkers don't count*
- **gap**: swc («source-to-source translators»)

### network-protocol: Name a network protocol · *Not file formats or ports; any era, wired or wireless*
- **gap**: SFTP («A protocol by its acronym or its full name»)

### hardware-description-language: Name a hardware description language · *A language, not a tool like Vivado or a format like EDIF*
- **gap**: Altera HDL («AHDL (Altera's)»)

### procedural-noise-function: Name a procedural noise function · *Texture and terrain noise, not audio noise like white or pink*
- **gap**: Ken Perlin's noise («Noise families known by their author or project name»)
- excluded, cost 2+: white noise

### time-series-database: Name a time-series database · *A named store for timestamped data, not a dashboard or agent*
- **gap**: kdb («columnar and analytic: kdb+»)

### copy-protection: Name a DRM or copy-protection scheme · *A named scheme, not a store like Steam or a license key*
- **gap**: Adobe DRM («Family or product names that people use as the scheme name»)
- excluded, cost 2+: CD key, Product key

### css-framework: Name a CSS framework · *Stylesheet kits, not React component libraries or build tools*
- **gap**: Bootstrap4 («its major versions as aliases of that name»)
- excluded, cost 2+: Ant Design, Chakra UI, Material UI

### documentation-generator: Name a documentation generator · *Tools that build docs, not hosting sites or wikis*
- **gap**: Doxygen (C++) («Doxygen»)
- excluded, cost 2+: Read the Docs

### shading-technique: Name a shading technique
- **gap**: toon («stylised and physically based models: cel shading»)

### ci-service: Name a continuous integration service · *A named CI product, not the code host it runs on*
- **gap**: Woodpecker («Woodpecker CI»)

### combinatorial-optimization-heuristic: Name a combinatorial optimization heuristic · *Discrete search heuristics, not exact solvers or the problems*
- **gap**: evolutionary algorithm («Covers the general procedures and their named variants»)
- excluded, cost 2+: Branch and bound

### hypervisor: Name a hypervisor · *Virtual machine software, not containers like Docker*
- **gap**: Qemu/KVM («A kernel module or subsystem that is itself the hypervisor, »)

### language-designer: Name a programming language designer · *Who designed the language, not who only implemented it*
- **gap**: Larry Wall's Perl («The answer is the designer by name»)

### lossless-compression-algorithm: Name a lossless compression algorithm · *The method itself, not a tool or file format like gzip or PNG*
- **gap**: WebP lossless («lossless WebP»)
- excluded, cost 2+: 7z, PNG, gzip, zip

### multiplication-algorithm: Name a multiplication algorithm · *For multiplying numbers or polynomials, not matrices like Strassen*
- **gap**: Schoolbook multiplication («from the schoolbook method taught in primary school»)

### parser-generator: Name a parser generator · *Makes parsers from a grammar; lex and flex only make tokenisers*
- **gap**: yacc/bison («LR and LALR generators: yacc, Bison»)
- excluded, cost 2+: Parsec, Ragel, flex, lex

### simd-extension: Name a SIMD extension · *Hardware vector extensions of any architecture, not WebAssembly SIMD*
- **gap**: RISC-V V («RVV (the V vector extension)»)

### social-network: Name a social network, current or dead · *Profiles and connections, not forums or chat apps (Reddit, Discord)*
- **gap**: FB («Judged by the service's name as people say it»)

### approximate-nearest-neighbor-index: Name an approximate nearest neighbor index · *Index algorithms or libraries, not vector database products*
- **gap**: PQ («product quantization (PQ)»)

### emulator: Name an emulator · *Hardware or console emulators, not VMs, dev tools or frontends*
- **gap**: BizHawk («Any hardware or game-console emulator a major distribution p»)
- excluded, cost 2+: RetroArch

### floating-point-format: Name a floating-point format · *Named formats, not language types like float or IEEE 754 itself*
- **gap**: 80-bit extended («binary80 (x87 extended)»)
- excluded, cost 2+: IEEE 754, float

### image-file-format: Name an image file format
- **gap**: PNG image («by its name or its common abbreviation»)

### instant-messenger: Name an instant messenger · *Chat apps or protocols, not social networks or email*
- **gap**: Rich Communication Services («the wire standards messengers spoke»)

### instruction-set-architecture: Name an instruction set architecture · *The instruction set itself, not a chip brand or one CPU model*
- **gap**: motorola 68k («An ISA known by its architecture name, family name»)

### music-software: Name a music-making program · *Software for making music, not players or hardware*
- **gap**: Propellerhead Reason («DAWs and recording suites: ... Reason»)

### build-tool: Name a build tool · *Drives builds from dependencies; not compilers, IDEs or npm*
- **gap**: make.exe («make family: make»)
- excluded, cost 2+: npm

### logging-library: Name a logging library · *A library, not syslog, log collectors or analysis tools like Splunk*
- **gap**: Timber («A library by its project name»)

### map-software: Name a map app or GIS program · *Programs and libraries, not map data files or single maps*
- **gap**: Google Maps app («consumer map and navigation apps: Google Maps»)

### operating-system: Name an operating system · *The OS family or kernel, not a specific release*
- **gap**: atlas («Atlas Supervisor»)
- excluded, cost 2+: Red Hat

### removable-storage: Name an optical disc or removable storage format · *Discs and disks, not flash drives, memory cards or tape*
- **gap**: 5.25 inch floppy («5.25-inch floppy disks»)
- excluded, cost 2+: CompactFlash, SD card, USB flash drive, memory stick, microSD, thumb drive

### web-framework: Name a web framework · *Frameworks for building web apps, not CSS kits or CMSs*
- **gap**: Ember («for building web applications»)

### acpi-table: Name an ACPI table · *Tables with a four-letter signature, not methods like _OSC*
- **gap**: APIC («MADT (APIC)»)

### cms: Name a CMS or website builder · *Site and content platforms, not static site generators or wikis*
- **gap**: GoDaddy Website Builder («hosted website builders»)
- excluded, cost 2+: Hugo, Jekyll

### cpu-side-channel-attack: Name a CPU side-channel attack · *A specific named attack, not a general technique or a fix*
- **gap**: Meltdown and Spectre («transient execution: Spectre, Meltdown»)

### sigint-codename: Name a leaked NSA or GCHQ program codename · *Exact codename of one program or tool; exploits and implants count*
- **gap**: NSA PRISM («bulk collection programs: PRISM»)

### template-engine: Name a template engine · *Text-templating libraries, not CMSs, site builders or macro tools*
- **gap**: Jade («Pug (formerly Jade)»)

### unix-signal: Name a Unix signal · *From any Unix-like system, not just Linux; not kill or Ctrl-C*
- **gap**: segfault («Plain descriptions of a signal ("segmentation fault")»)

### testing-technique: Name a software testing technique · *A way of designing or running tests, not a tool or code analysis*
- **gap**: a/b («A/B testing»)

### video-game-console: Name a video game console · *Home or handheld, dedicated units too; not PCs like Steam Deck*
- **gap**: super nintendo («Regional names of one console, counted once»)

### hispanic-latino-computing-pioneer: Name a Hispanic or Latino computing pioneer · *Spain-born people don't count unless Wikipedia lists them as Hispanic*

### woman-in-computing: Name a woman in computing · *Real women classed in computing on Wikipedia, not just tech figures*

### debugger: Name a debugger · *A debugger by its own name; not IDEs, tracers or disassemblers*
- excluded, cost 2+: Valgrind, strace

### conflict-free-replicated-data-type: Name a conflict-free replicated data type · *A specific CRDT design, not a library or a clock mechanism*
- excluded, cost 2+: Automerge, Yjs

### web-attack: Name a web attack · *Specific to web apps or HTTP, not general ones like DDoS or phishing*
- excluded, cost 2+: DDoS, DNS spoofing, DoS, MITM, buffer overflow, man-in-the-middle, phishing

### error-code: Name an error-detecting or error-correcting code · *Named codes only; not cryptographic hashes like MD5*

### cryptographic-hash-function: Name a cryptographic hash function · *Not password hashes or non-crypto hashes; broken ones count*
- excluded, cost 2+: Argon2, PBKDF2, bcrypt, scrypt

### ide: Name an IDE · *Not plain text editors or game engine editors*
- excluded, cost 2+: Sublime Text, Vim

### web-server: Name a web server · *Real server software, not dev launchers, hosts or typos*
- excluded, cost 2+: Express, Node.js

### database: Name a database · *A database system, not a debugger, query language or tool*

### lock: Name a type of lock · *Software locking schemes, not Caps Lock or screen locks*
- excluded, cost 2+: Combination lock, Deadbolt, Padlock

### orm: Name an ORM · *Document-database mappers count; query builders and drivers don't*
- excluded, cost 2+: Knex, jOOQ

### bus-standard: Name a computer bus or peripheral interface standard · *Internal buses and external ports, old or new*

### character-encoding: Name a character encoding · *Text-to-bytes mapping; not Base64 or other armoring schemes*

### code-formatter: Name a code formatter · *Rewrites layout only; not linters or editor features*
- excluded, cost 2+: ESLint

### refactoring: Name a refactoring · *A named behaviour-preserving change, not a smell, pattern or tool*

### static-analysis-tool: Name a static analysis tool · *Bug-finding code checkers, not disassemblers or compilers*
- excluded, cost 2+: Prettier

### block-cipher: Name a block cipher · *The cipher itself, not modes, stream ciphers or key sizes*

### bug-tracker: Name a bug tracker · *Issue-tracking systems, not crash reporters or task boards*
- excluded, cost 2+: Asana, Sentry, Trello

### markup-language: Name a markup language · *Includes XML-based data vocabularies, not JSON or YAML*
- excluded, cost 2+: JSON, YAML

### neural-network-architecture: Name a neural network architecture · *A design, not a trained model like GPT-4 or a training method*

### payment-system: Name a payment system · *A payment network or platform, not a bank or cryptocurrency*
- excluded, cost 2+: Bitcoin

### quantum-algorithm: Name a quantum algorithm · *A named quantum computing algorithm, not a protocol or a gate*
- excluded, cost 2+: Quantum teleportation

### stream-cipher: Name a stream cipher · *A named keystream cipher, not a block cipher or mode like AES-CTR*
- excluded, cost 2+: AES-CTR

### text-editor: Name a text editor · *Plain-text editors, not word processors or file viewers*

### unix-shell: Name a Unix shell · *Any era or system, even obscure ones; not terminals or PowerShell*

### web-browser: Name a web browser · *Any browser, famous or obscure, old or new*

### bluetooth-profile: Name a Bluetooth profile · *Official SIG profiles, not protocols like GATT or SDP*
- excluded, cost 2+: BNEP, GATT, OBEX

### cad-software: Name a CAD program · *Engineering design tools, not 3D art tools like Blender*
- excluded, cost 2+: Blender

### compiler-optimization: Name a compiler optimization · *Named transformations, not flags or levels like -O2*

### design-pattern: Name a design pattern · *Any published pattern, not OOP concepts like inheritance*

### ieee-802-standard: Name an IEEE 802 standard · *Standards and working groups by 802 number, not products or brands*

### linux-capability: Name a Linux capability · *A kernel privilege constant, not a general Linux feature*
- excluded, cost 2+: root

### linux-system-call: Name a Linux system call · *Kernel syscalls, not C library functions or shell commands*

### malware-family: Name a malware family · *A specific named malware, not a type like ransomware or a botnet*

### pseudorandom-number-generator: Name a pseudorandom number generator · *A named generator algorithm, not a function call or /dev/urandom*
- excluded, cost 2+: /dev/urandom, rand(), random()

### search-engine: Name a search engine · *Public web search, not search software for developers*

### terminal-emulator: Name a terminal emulator · *Emulator programs or libraries, not shells or multiplexers*
- excluded, cost 2+: tmux

### data-structure: Name a data structure

### historical-cipher: Name a historical cipher · *Pre-1970 ciphers, not codes like Morse or modern ones like DES*

### http-status-code: Name an HTTP status code · *Any registered code, not just errors; vendor codes don't count*

### intel-microarchitecture: Name an Intel microarchitecture · *Core design codenames, not brands like Pentium or Core i7*
- excluded, cost 2+: Itanium

### kubernetes-resource-kind: Name a Kubernetes resource kind · *Built-in API kinds, not custom ones from add-ons or operators*

### linux-network-interface-type: Name a Linux network interface type · *The kind of link (as in ip link add), not names like eth0 or wg0*
- excluded, cost 2+: can0, docker0, eth0, ppp0, wg0, wlan0

### linux-tracing-tool: Name a Linux tracing tool · *Records execution traces; debuggers and packet sniffers don't count*
- excluded, cost 2+: atop, gdb, htop

### programming-language: Name a programming language · *Markup, query and hardware description languages don't count*

### static-site-generator: Name a static site generator · *Tools that can build static HTML sites, including app frameworks*

### storage-engine: Name a storage engine · *Engine under a database, not the server, a file system or a B-tree*
- excluded, cost 2+: Cassandra, MongoDB, ext4

### video-codec: Name a video codec · *A specific codec, not a container or pixel format*

### elf-section: Name an ELF section · *Section names, not segments or symbols*

### git-hosting-service: Name a git hosting service · *Where repos are hosted, not git clients or protocols*

### git-subcommand: Name a git subcommand · *Any command in git's full list, plumbing too; not flags or hooks*

### linux-errno: Name a Linux errno value · *The E-name constant, not its number or message text*

### ode-solver: Name an ODE solver · *A numerical integration method or code, not a math app*

### python-stdlib-module: Name a Python standard library module · *Modules that ship with Python, not keywords, functions or add-ons*

### rust-crate: Name a Rust crate · *A package published on crates.io, any size, not std or cargo*

### systemd-directive: Name a systemd unit directive · *A setting name from any unit type, not a value or section*

### top-level-domain: Name a top-level domain · *Live or retired root-zone endings, not second-level like co.uk*

### typeface: Name a font or typeface · *A typeface name, not a generic keyword like Monospace*

### window-manager: Name a window manager · *Not whole desktops like GNOME, nor display servers or compositors*
