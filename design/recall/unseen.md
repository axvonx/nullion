# Unseen answers per approved category (experiment, 2026-12-06)

Incidence estimators over captures already on disk (harvest sources + probe writers other than `claude-sonnet-5-5`); no model calls. Script: `scripts/research/coverage/unseen.py`. Method and caveats: `docs/research/proactive-coverage.md`.

## Does it predict real gaps?

- vs `claude-sonnet-5-5`'s well-known answers the bank lacked (held out), Chao2: n=193: unseen count ρ=-0.19; unseen share ρ=-0.20; Jack1: n=193: unseen count ρ=+0.05; unseen share ρ=-0.11
- vs real answers the Opus authority pages added, Chao2: n=22: unseen count ρ=-0.12; unseen share ρ=-0.24; Jack1: n=22: unseen count ρ=+0.43; unseen share ρ=-0.26

## Categories, least complete first (Chao2)

| category | observed | captures | found once | twice | Chao2 | complete | Jack1 | held-out gaps | authority finds |
|---|---|---|---|---|---|---|---|---|---|
| rust-crate | 879 | 7 | 879 | 0 | 331634 | 0% | 1632 | 0 |  |
| x86-instruction | 1045 | 2 | 1045 | 0 | 273790 | 0% | 1568 |  |  |
| unix-daemon | 1174 | 6 | 1170 | 4 | 143768 | 1% | 2149 | 4 |  |
| static-site-generator | 371 | 2 | 371 | 0 | 34688 | 1% | 556 | 1 |  |
| code-formatter | 150 | 5 | 150 | 0 | 9090 | 2% | 270 | 1 |  |
| spreadsheet-function | 170 | 3 | 170 | 0 | 9747 | 2% | 283 | 4 |  |
| linux-errno | 152 | 4 | 151 | 1 | 8702 | 2% | 265 | 0 |  |
| web-framework | 130 | 4 | 130 | 0 | 6419 | 2% | 228 |  |  |
| git-subcommand | 159 | 2 | 159 | 0 | 6440 | 2% | 238 | 0 |  |
| arm-core | 94 | 5 | 94 | 0 | 3591 | 3% | 169 | 2 |  |
| profiler | 80 | 10 | 80 | 0 | 2924 | 3% | 152 | 3 |  |
| test-framework | 79 | 11 | 79 | 0 | 2880 | 3% | 151 | 0 |  |
| kubernetes-resource-kind | 70 | 20 | 69 | 1 | 2331 | 3% | 136 | 0 |  |
| home-computer-1980s | 72 | 11 | 72 | 0 | 2396 | 3% | 137 | 15 |  |
| image-filter | 79 | 6 | 78 | 1 | 2614 | 3% | 144 | 25 |  |
| ode-solver | 73 | 9 | 72 | 1 | 2377 | 3% | 137 | 0 |  |
| bug | 120 | 2 | 120 | 0 | 3690 | 3% | 180 | 5 |  |
| graph-algorithm | 80 | 4 | 80 | 0 | 2450 | 3% | 140 | 4 |  |
| architectural-pattern | 70 | 7 | 70 | 0 | 2140 | 3% | 130 | 6 |  |
| linux-device-node | 112 | 2 | 112 | 0 | 3220 | 3% | 168 | 2 |  |
| orm | 63 | 16 | 61 | 0 | 1779 | 4% | 120 | 0 |  |
| elf-section | 72 | 4 | 72 | 0 | 1989 | 4% | 126 | 0 |  |
| stream-processing-system | 63 | 7 | 63 | 0 | 1737 | 4% | 117 | 0 |  |
| penetration-testing-tool | 67 | 5 | 67 | 0 | 1836 | 4% | 121 | 2 |  |
| windows-version | 62 | 7 | 62 | 0 | 1683 | 4% | 115 | 19 |  |
| bug-tracker | 61 | 7 | 61 | 0 | 1630 | 4% | 113 | 1 |  |
| linux-kernel-thread | 60 | 7 | 60 | 0 | 1577 | 4% | 111 | 0 |  |
| time-series-database | 58 | 9 | 57 | 1 | 1502 | 4% | 109 | 0 |  |
| elliptic-curve | 68 | 4 | 67 | 1 | 1751 | 4% | 118 | 0 |  |
| cryptographic-hardness-assumption | 63 | 9 | 59 | 1 | 1610 | 4% | 115 | 2 | 8 |
| color-space | 74 | 3 | 74 | 0 | 1875 | 4% | 123 |  | 2 |
| acpi-table | 61 | 5 | 61 | 0 | 1525 | 4% | 110 | 0 |  |
| approximate-nearest-neighbor-index | 61 | 5 | 61 | 0 | 1525 | 4% | 110 | 1 |  |
| distributed-hash-table | 60 | 5 | 60 | 0 | 1476 | 4% | 108 | 4 | 14 |
| bluetooth-profile | 56 | 6 | 56 | 0 | 1339 | 4% | 103 | 0 |  |
| linux-perf-event | 62 | 4 | 62 | 0 | 1480 | 4% | 108 | 0 |  |
| language-feature | 58 | 5 | 58 | 0 | 1380 | 4% | 104 |  |  |
| chatbot | 61 | 4 | 61 | 0 | 1434 | 4% | 107 | 6 |  |
| disassembler | 61 | 4 | 61 | 0 | 1434 | 4% | 107 | 1 |  |
| css-framework | 69 | 3 | 68 | 1 | 1610 | 4% | 114 | 1 |  |
| storage-engine | 66 | 9 | 58 | 0 | 1535 | 4% | 118 | 6 |  |
| dec-computer | 60 | 4 | 60 | 0 | 1388 | 4% | 105 | 2 |  |
| memory-allocator | 54 | 6 | 54 | 0 | 1246 | 4% | 99 | 1 |  |
| state-management-library | 61 | 5 | 57 | 1 | 1361 | 4% | 107 | 0 |  |
| numerical-quadrature-rule | 64 | 3 | 64 | 0 | 1408 | 5% | 107 | 1 |  |
| join-algorithm | 53 | 5 | 53 | 0 | 1155 | 5% | 95 | 1 |  |
| collision-detection-algorithm | 48 | 7 | 48 | 0 | 1015 | 5% | 89 | 3 |  |
| turing-award-winner | 81 | 2 | 81 | 0 | 1701 | 5% | 122 | 0 |  |
| frontend-ui-library | 78 | 2 | 78 | 0 | 1580 | 5% | 117 | 0 |  |
| riscv-extension | 78 | 2 | 78 | 0 | 1580 | 5% | 117 | 2 |  |
| memory-technology | 46 | 6 | 46 | 0 | 908 | 5% | 84 |  |  |
| 3d-model-file-format | 73 | 2 | 73 | 0 | 1387 | 5% | 110 | 4 | 4 |
| software-failure | 53 | 3 | 53 | 0 | 972 | 5% | 88 | 9 |  |
| linux-boot-parameter | 150 | 3 | 147 | 3 | 2551 | 6% | 248 | 0 |  |
| parser-generator | 63 | 2 | 63 | 0 | 1040 | 6% | 94 | 3 |  |
| http-status-code | 62 | 2 | 62 | 0 | 1008 | 6% | 93 | 0 |  |
| woman-in-computing | 85 | 4 | 83 | 2 | 1377 | 6% | 147 | 9 |  |
| linux-capability | 41 | 4 | 41 | 0 | 656 | 6% | 72 | 0 |  |
| multiplication-algorithm | 61 | 2 | 61 | 0 | 976 | 6% | 92 | 0 |  |
| it-outage | 77 | 6 | 74 | 2 | 1218 | 6% | 139 | 0 |  |
| package-manager | 73 | 7 | 71 | 2 | 1153 | 6% | 134 | 4 |  |
| quantum-algorithm | 60 | 2 | 60 | 0 | 945 | 6% | 90 | 0 |  |
| garbage-collection-algorithm | 44 | 3 | 44 | 0 | 675 | 7% | 73 | 1 |  |
| apple-macintosh-model | 67 | 6 | 65 | 2 | 947 | 7% | 121 | 3 |  |
| physics-engine | 62 | 9 | 60 | 2 | 862 | 7% | 115 | 0 |  |
| refactoring | 76 | 3 | 74 | 2 | 989 | 8% | 125 | 0 |  |
| texture-compression-format | 37 | 3 | 37 | 0 | 481 | 8% | 62 | 1 |  |
| hypervisor | 61 | 6 | 59 | 2 | 786 | 8% | 110 | 1 |  |
| conflict-free-replicated-data-type | 32 | 5 | 31 | 0 | 404 | 8% | 57 | 0 | 8 |
| cache-replacement-policy | 60 | 5 | 58 | 2 | 733 | 8% | 106 | 1 |  |
| hispanic-latino-computing-pioneer | 43 | 2 | 43 | 0 | 494 | 9% | 64 | 4 |  |
| black-computing-pioneer | 41 | 2 | 41 | 0 | 451 | 9% | 62 | 1 |  |
| exploit-mitigation | 65 | 9 | 62 | 3 | 634 | 10% | 120 | 2 |  |
| concurrency-control-protocol | 62 | 10 | 59 | 3 | 584 | 11% | 115 | 0 |  |
| linux-system-call | 499 | 3 | 480 | 19 | 4541 | 11% | 819 | 0 |  |
| computing-benchmark | 235 | 12 | 223 | 12 | 2134 | 11% | 439 | 4 |  |
| video-codec | 110 | 4 | 105 | 5 | 937 | 12% | 189 |  |  |
| assistive-technology | 102 | 9 | 92 | 5 | 854 | 12% | 184 | 4 |  |
| template-engine | 69 | 3 | 66 | 3 | 553 | 12% | 113 | 2 |  |
| web-attack | 86 | 7 | 81 | 5 | 648 | 13% | 155 | 13 |  |
| timekeeping-bug | 15 | 12 | 15 | 0 | 111 | 13% | 29 | 2 |  |
| game-ai-technique | 95 | 4 | 90 | 5 | 702 | 14% | 162 | 34 |  |
| copy-protection | 91 | 5 | 66 | 3 | 672 | 14% | 144 |  |  |
| malware-family | 727 | 13 | 661 | 46 | 5111 | 14% | 1337 | 0 |  |
| bootloader | 64 | 8 | 59 | 4 | 445 | 14% | 116 | 4 |  |
| post-quantum-signature-scheme | 57 | 3 | 54 | 3 | 381 | 15% | 93 | 2 |  |
| string-similarity-measure | 60 | 7 | 56 | 4 | 396 | 15% | 108 | 3 |  |
| debugger | 85 | 11 | 78 | 6 | 546 | 16% | 156 | 1 |  |
| programming-paradigm | 86 | 5 | 79 | 6 | 502 | 17% | 149 | 4 |  |
| ide | 71 | 18 | 65 | 6 | 404 | 18% | 132 | 1 |  |
| mcmc-sampling-algorithm | 67 | 7 | 59 | 5 | 365 | 18% | 118 | 1 |  |
| combinatorial-optimization-heuristic | 84 | 6 | 73 | 6 | 454 | 18% | 145 | 2 |  |
| microprocessor | 101 | 7 | 91 | 8 | 545 | 19% | 179 | 6 |  |
| wiki | 99 | 6 | 91 | 8 | 530 | 19% | 175 |  |  |
| operating-system | 2181 | 5 | 1991 | 167 | 11676 | 19% | 3774 | 0 |  |
| computational-geometry-algorithm | 78 | 13 | 71 | 7 | 410 | 19% | 144 | 0 | 1 |
| defunct-computer-company | 534 | 6 | 490 | 44 | 2808 | 19% | 942 | 5 |  |
| lgbtq-person-in-computing | 18 | 2 | 18 | 0 | 94 | 19% | 27 | 1 |  |
| lock | 117 | 4 | 106 | 9 | 585 | 20% | 196 | 0 |  |
| intel-microarchitecture | 66 | 3 | 61 | 5 | 314 | 21% | 107 | 5 |  |
| memory-consistency-model | 63 | 7 | 57 | 6 | 295 | 21% | 112 | 1 |  |
| hardware-description-language | 60 | 4 | 54 | 5 | 279 | 22% | 100 | 1 |  |
| consensus-protocol | 68 | 3 | 62 | 6 | 282 | 24% | 109 | 0 | 1 |
| unix-command | 461 | 8 | 352 | 38 | 1888 | 24% | 769 | 11 |  |
| numerical-root-finding-method | 57 | 5 | 51 | 6 | 230 | 25% | 98 | 2 |  |
| simd-extension | 77 | 20 | 66 | 9 | 307 | 25% | 140 | 5 |  |
| clustering-algorithm | 68 | 4 | 61 | 7 | 267 | 25% | 114 | 1 | 1 |
| programming-language | 1868 | 10 | 1550 | 201 | 7247 | 26% | 3263 | 0 |  |
| software-license | 502 | 3 | 454 | 48 | 1933 | 26% | 805 | 1 |  |
| procedural-noise-function | 38 | 6 | 32 | 4 | 145 | 26% | 65 | 1 |  |
| bus-standard | 83 | 6 | 73 | 10 | 305 | 27% | 144 |  |  |
| network-protocol | 576 | 9 | 492 | 73 | 2050 | 28% | 1013 | 5 |  |
| column-encoding-scheme | 51 | 11 | 44 | 7 | 177 | 29% | 91 | 1 | 1 |
| dependency-injection-framework | 151 | 4 | 133 | 18 | 520 | 29% | 251 | 1 |  |
| build-tool | 79 | 10 | 64 | 10 | 263 | 30% | 137 | 0 |  |
| fuzzer | 77 | 5 | 67 | 10 | 257 | 30% | 131 | 1 |  |
| graphics-api | 32 | 4 | 28 | 4 | 106 | 30% | 53 |  |  |
| compiler-optimization | 108 | 8 | 91 | 15 | 350 | 31% | 188 | 0 |  |
| cpu-side-channel-attack | 69 | 4 | 57 | 8 | 221 | 31% | 112 | 0 |  |
| monitoring-system | 67 | 5 | 54 | 8 | 213 | 31% | 110 | 2 |  |
| gradient-based-optimizer | 69 | 5 | 58 | 9 | 219 | 32% | 115 | 0 |  |
| fft-algorithm | 56 | 8 | 47 | 8 | 177 | 32% | 97 | 2 | 9 |
| design-pattern | 144 | 7 | 121 | 23 | 417 | 35% | 248 |  |  |
| unix-shell | 48 | 12 | 37 | 7 | 138 | 35% | 82 | 0 |  |
| error-code | 90 | 12 | 74 | 15 | 257 | 35% | 158 | 3 |  |
| pseudorandom-number-generator | 77 | 14 | 43 | 6 | 220 | 35% | 117 | 2 |  |
| dynamic-programming-problem | 61 | 10 | 43 | 8 | 165 | 37% | 100 | 4 |  |
| integer-sequence | 258 | 14 | 211 | 47 | 698 | 37% | 454 |  |  |
| complexity-class | 193 | 3 | 165 | 28 | 517 | 37% | 303 | 1 | 38 |
| non-cryptographic-hash-function | 87 | 5 | 66 | 12 | 232 | 37% | 140 | 3 |  |
| classic-ai-program | 175 | 14 | 141 | 32 | 463 | 38% | 306 |  |  |
| floating-point-format | 60 | 4 | 50 | 10 | 154 | 39% | 98 | 4 |  |
| linux-tracing-tool | 206 | 8 | 163 | 37 | 520 | 40% | 349 | 0 |  |
| string-matching-algorithm | 58 | 12 | 46 | 11 | 146 | 40% | 100 | 2 |  |
| sigint-codename | 101 | 16 | 57 | 10 | 253 | 40% | 154 |  |  |
| javascript-engine | 44 | 7 | 35 | 8 | 110 | 40% | 74 | 2 |  |
| aapi-computing-pioneer | 120 | 3 | 101 | 19 | 299 | 40% | 187 | 5 |  |
| proof-system | 83 | 5 | 68 | 15 | 206 | 40% | 137 | 3 |  |
| file-sharing | 74 | 9 | 58 | 14 | 181 | 41% | 126 | 4 |  |
| system-on-chip | 540 | 27 | 416 | 107 | 1319 | 41% | 941 |  |  |
| search-engine | 123 | 7 | 98 | 24 | 294 | 42% | 207 | 1 |  |
| instant-messenger | 86 | 8 | 68 | 17 | 205 | 42% | 146 | 4 |  |
| socket-address-family | 62 | 7 | 49 | 12 | 148 | 42% | 104 | 2 |  |
| design-principle | 75 | 12 | 57 | 15 | 174 | 43% | 127 | 11 |  |
| tcp-congestion-control-algorithm | 42 | 5 | 31 | 7 | 97 | 43% | 67 | 1 |  |
| git-hosting-service | 58 | 4 | 47 | 11 | 133 | 44% | 93 | 2 |  |
| dns-record-type | 91 | 4 | 73 | 18 | 202 | 45% | 146 | 0 |  |
| map-software | 317 | 16 | 206 | 53 | 692 | 46% | 510 |  |  |
| compiler | 213 | 7 | 154 | 45 | 439 | 49% | 345 | 5 |  |
| instruction-set-architecture | 130 | 7 | 78 | 19 | 267 | 49% | 197 | 11 |  |
| ieee-802-standard | 105 | 6 | 78 | 23 | 215 | 49% | 170 | 0 |  |
| unix-signal | 56 | 8 | 23 | 4 | 114 | 49% | 76 | 0 |  |
| computer-port | 113 | 9 | 81 | 27 | 221 | 51% | 185 | 8 |  |
| scheduling-algorithm | 130 | 15 | 85 | 28 | 250 | 52% | 209 | 1 |  |
| emulator | 91 | 15 | 60 | 23 | 164 | 55% | 147 | 4 |  |
| x86-cpu-feature-flag | 85 | 11 | 60 | 24 | 153 | 55% | 140 | 10 |  |
| text-editor | 204 | 7 | 106 | 30 | 365 | 56% | 295 | 1 |  |
| linux-kernel-config-option | 232 | 9 | 155 | 62 | 404 | 57% | 370 | 3 |  |
| terminal-emulator | 77 | 12 | 46 | 17 | 134 | 57% | 119 | 0 |  |
| cryptographic-attack | 111 | 6 | 79 | 32 | 192 | 58% | 177 | 9 |  |
| graphics-card | 238 | 20 | 120 | 41 | 405 | 59% | 352 |  |  |
| matrix-factorization | 56 | 9 | 38 | 17 | 94 | 60% | 90 | 1 |  |
| code-smell | 113 | 5 | 78 | 32 | 189 | 60% | 175 | 1 |  |
| domain-specific-language | 354 | 12 | 211 | 89 | 583 | 61% | 547 | 9 |  |
| tech-conference | 480 | 15 | 248 | 93 | 789 | 61% | 711 |  |  |
| web-server | 90 | 13 | 47 | 19 | 144 | 63% | 133 | 0 |  |
| testing-technique | 114 | 8 | 76 | 38 | 180 | 63% | 180 | 10 |  |
| music-software | 187 | 13 | 110 | 54 | 290 | 64% | 289 |  |  |
| gpu-microarchitecture | 73 | 9 | 47 | 25 | 112 | 65% | 115 | 7 |  |
| neural-network-architecture | 114 | 6 | 60 | 25 | 174 | 66% | 164 | 2 |  |
| data-structure | 334 | 7 | 212 | 111 | 508 | 66% | 516 | 5 | 83 |
| keyboard-layout | 58 | 6 | 38 | 20 | 88 | 66% | 90 | 4 |  |
| xr-headset | 51 | 12 | 24 | 10 | 77 | 66% | 73 |  |  |
| filesystem | 165 | 7 | 75 | 32 | 240 | 69% | 229 | 1 |  |
| linux-network-interface-type | 68 | 11 | 36 | 19 | 99 | 69% | 101 | 4 |  |
| supercomputer-pre-2000 | 88 | 8 | 48 | 26 | 127 | 69% | 130 | 2 |  |
| parsing-algorithm | 40 | 11 | 23 | 14 | 57 | 70% | 61 | 1 |  |
| win32-api-function | 122 | 6 | 76 | 46 | 174 | 70% | 185 | 3 | 373 |
| computational-model | 187 | 9 | 107 | 65 | 265 | 70% | 282 | 5 |  |
| social-network | 207 | 6 | 123 | 73 | 293 | 71% | 310 | 5 |  |
| media-player | 145 | 16 | 67 | 36 | 203 | 71% | 208 | 1 |  |
| web-browser | 131 | 11 | 55 | 29 | 178 | 73% | 181 | 11 |  |
| payment-system | 406 | 10 | 216 | 143 | 553 | 73% | 600 |  |  |
| markup-language | 192 | 11 | 99 | 67 | 258 | 74% | 282 | 2 |  |
| cryptographic-hash-function | 78 | 8 | 28 | 13 | 104 | 75% | 102 | 1 |  |
| serialization-format | 71 | 7 | 41 | 30 | 95 | 75% | 106 | 22 |  |
| window-manager | 82 | 11 | 37 | 23 | 109 | 75% | 116 | 2 |  |
| shading-technique | 102 | 7 | 44 | 26 | 134 | 76% | 140 | 3 |  |
| image-file-format | 80 | 5 | 46 | 34 | 105 | 76% | 117 | 1 |  |
| removable-storage | 91 | 7 | 50 | 38 | 119 | 76% | 134 | 7 |  |
| routing-protocol | 76 | 7 | 42 | 33 | 99 | 77% | 112 | 0 |  |
| stream-cipher | 86 | 5 | 47 | 37 | 110 | 78% | 124 | 3 |  |
| historical-cipher | 88 | 6 | 35 | 21 | 112 | 78% | 117 | 8 |  |
| static-analysis-tool | 116 | 7 | 61 | 52 | 147 | 79% | 168 | 4 |  |
| display-technology | 78 | 10 | 38 | 32 | 98 | 79% | 112 | 5 |  |
| version-control-system | 58 | 6 | 29 | 24 | 73 | 80% | 82 | 1 |  |
| python-stdlib-module | 321 | 4 | 165 | 128 | 401 | 80% | 445 | 1 |  |
| lossless-compression-algorithm | 107 | 5 | 52 | 42 | 133 | 81% | 149 | 1 |  |
| process-vm | 81 | 18 | 36 | 32 | 100 | 81% | 115 |  |  |
| mobile-operating-system | 77 | 3 | 43 | 34 | 95 | 81% | 106 | 5 |  |
| cms | 157 | 11 | 57 | 49 | 187 | 84% | 209 |  |  |
| database | 247 | 11 | 92 | 94 | 288 | 86% | 331 | 1 | 278 |
| systemd-directive | 505 | 14 | 200 | 243 | 581 | 87% | 691 | 0 |  |
| documentation-generator | 70 | 9 | 24 | 27 | 79 | 88% | 91 | 1 |  |
| logging-library | 73 | 15 | 28 | 38 | 83 | 88% | 99 | 1 |  |
| cad-software | 129 | 14 | 35 | 36 | 145 | 89% | 162 |  | 1 |
| linux-sysctl-key | 82 | 4 | 35 | 47 | 92 | 89% | 108 | 1 |  |
| game-engine | 171 | 4 | 66 | 97 | 188 | 91% | 220 | 7 |  |
| software-metric | 80 | 12 | 27 | 44 | 88 | 91% | 105 | 7 |  |
| named-graph | 377 | 16 | 118 | 183 | 413 | 91% | 488 |  |  |
| language-designer | 139 | 11 | 34 | 43 | 151 | 92% | 170 |  |  |
| character-encoding | 423 | 18 | 105 | 148 | 458 | 92% | 522 |  |  |
| programming-contest | 33 | 4 | 12 | 21 | 36 | 93% | 42 |  |  |
| portable-media-player | 47 | 12 | 8 | 9 | 50 | 94% | 54 |  |  |
| ci-service | 61 | 6 | 14 | 35 | 63 | 96% | 73 | 1 | 15 |
| typeface | 2731 | 27 | 570 | 1783 | 2819 | 97% | 3280 | 1 | 47 |
| sorting-algorithm | 66 | 4 | 10 | 29 | 67 | 98% | 74 | 3 |  |
| video-game-console-1990s | 36 | 6 | 5 | 25 | 36 | 99% | 40 | 4 | 4 |
| video-game-console | 202 | 8 | 22 | 108 | 204 | 99% | 221 | 1 |  |
| cpu-socket | 78 | 6 | 11 | 67 | 79 | 99% | 87 | 1 |  |
| block-cipher | 112 | 5 | 13 | 81 | 113 | 99% | 122 | 1 |  |
| top-level-domain | 381 | 8 | 35 | 335 | 383 | 100% | 412 | 4 |  |
