# Scoring summary

Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}; tail by evidence: strong (5000, 30, None), some (1500, 10, 20).

| category | answers | routed | off-by-one | npe | leak | race | heisenbug | same as today | moved (auto) | confirmed disagree |
|---|---|---|---|---|---|---|---|---|---|---|
| 3d-model-file-format | 65 | 3 | 2 | 7 | 16 | 3 | 37 | 89% | 7 | 0 |
| block-cipher | 110 | 7 | 2 | 3 | 3 | 3 | 99 | 100% | 0 | 0 |
| bug | 115 | 41 | 11 | 36 | 6 | 10 | 52 | 88% | 1 | 13 |
| clustering-algorithm | 66 | 0 | 1 | 7 | 3 | 1 | 54 | 97% | 2 | 0 |
| compiler | 201 | 7 | 2 | 24 | 27 | 25 | 123 | 60% | 80 | 0 |
| compiler-optimization | 107 | 1 | 1 | 28 | 2 | 1 | 75 | 98% | 2 | 0 |
| complexity-class | 189 | 9 | 2 | 3 | 16 | 7 | 161 | 75% | 47 | 0 |
| cpu-side-channel-attack | 68 | 4 | 3 | 7 | 2 | 2 | 54 | 91% | 6 | 0 |
| cryptographic-hash-function | 76 | 7 | 5 | 5 | 2 | 1 | 63 | 93% | 5 | 0 |
| data-structure | 328 | 10 | 10 | 36 | 42 | 20 | 220 | 74% | 5 | 79 |
| database | 243 | 3 | 6 | 40 | 66 | 19 | 112 | 98% | 6 | 0 |
| dns-record-type | 89 | 4 | 2 | 8 | 12 | 3 | 64 | 84% | 14 | 0 |
| game-engine | 166 | 4 | 2 | 12 | 29 | 32 | 91 | 92% | 13 | 0 |
| garbage-collection-algorithm | 42 | 1 | 1 | 12 | 1 | 1 | 27 | 100% | 0 | 0 |
| gradient-based-optimizer | 68 | 1 | 2 | 7 | 3 | 5 | 51 | 97% | 2 | 0 |
| graph-algorithm | 78 | 3 | 5 | 9 | 2 | 6 | 56 | 97% | 2 | 0 |
| historical-cipher | 77 | 2 | 2 | 12 | 3 | 6 | 54 | 96% | 3 | 0 |
| it-outage | 76 | 24 | 5 | 42 | 0 | 0 | 29 | 97% | 2 | 0 |
| kubernetes-resource-kind | 69 | 0 | 2 | 20 | 3 | 2 | 42 | 96% | 3 | 0 |
| linux-device-node | 110 | 0 | 1 | 27 | 7 | 2 | 73 | 97% | 3 | 0 |
| linux-tracing-tool | 205 | 11 | 2 | 22 | 3 | 9 | 169 | 96% | 1 | 7 |
| lossless-compression-algorithm | 105 | 3 | 1 | 16 | 5 | 9 | 74 | 96% | 4 | 0 |
| memory-allocator | 53 | 1 | 1 | 19 | 0 | 7 | 26 | 100% | 0 | 0 |
| network-protocol | 564 | 13 | 12 | 58 | 59 | 32 | 403 | 94% | 33 | 0 |
| non-cryptographic-hash-function | 82 | 5 | 2 | 12 | 1 | 6 | 61 | 98% | 2 | 0 |
| post-quantum-signature-scheme | 56 | 0 | 2 | 3 | 0 | 1 | 50 | 95% | 3 | 0 |
| riscv-extension | 77 | 2 | 2 | 6 | 1 | 0 | 68 | 100% | 0 | 0 |
| serialization-format | 59 | 5 | 3 | 19 | 7 | 3 | 27 | 90% | 6 | 0 |
| shading-technique | 96 | 1 | 2 | 14 | 0 | 9 | 71 | 89% | 1 | 10 |
| stream-cipher | 81 | 3 | 1 | 2 | 2 | 2 | 74 | 98% | 2 | 0 |
| tcp-congestion-control-algorithm | 40 | 1 | 2 | 4 | 0 | 0 | 34 | 88% | 5 | 0 |
| text-editor | 200 | 43 | 7 | 20 | 23 | 20 | 130 | 99% | 2 | 0 |
| unix-daemon | 1170 | 45 | 4 | 76 | 63 | 80 | 947 | 100% | 1 | 0 |
| build-tool | 78 | 7 | 2 | 19 | 16 | 11 | 30 | 99% | 1 | 0 |
| color-space | 72 | 6 | 4 | 7 | 3 | 4 | 54 | 99% | 1 | 0 |
| elliptic-curve | 67 | 4 | 2 | 6 | 1 | 0 | 58 | 99% | 1 | 0 |
| emulator | 82 | 1 | 2 | 23 | 2 | 15 | 40 | 99% | 1 | 0 |
| markup-language | 190 | 3 | 3 | 10 | 35 | 7 | 135 | 99% | 1 | 0 |
| media-player | 141 | 24 | 3 | 19 | 6 | 28 | 85 | 100% | 0 | 0 |
| package-manager | 67 | 3 | 2 | 31 | 9 | 6 | 19 | 100% | 0 | 0 |
| timekeeping-bug | 13 | 2 | 3 | 6 | 0 | 0 | 4 | 100% | 0 | 0 |
| it-outage | 76 | 24 | 5 | 42 | 0 | 0 | 29 | 100% | 0 | 0 |
| hispanic-latino-computing-pioneer | 36 | 7 | 2 | 3 | 0 | 0 | 31 | 92% | 3 | 0 |

All: off-by-one 136 (2%), npe 782 (13%), leak 481 (8%), race 398 (7%), heisenbug 4156 (70%)

