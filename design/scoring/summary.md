# Scoring summary

Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}; tail by evidence: strong (5000, 30, None), some (1500, 10, 20).

| category | answers | routed | off-by-one | npe | leak | race | heisenbug | same as today | moved (auto) | confirmed disagree |
|---|---|---|---|---|---|---|---|---|---|---|
| rust-crate | 872 | 67 | 5 | 199 | 57 | 32 | 579 | 46% | 470 | 0 |
| template-engine | 64 | 5 | 1 | 17 | 7 | 12 | 27 | 41% | 38 | 0 |
| computing-benchmark | 155 | 12 | 2 | 47 | 4 | 8 | 94 | 30% | 108 | 0 |
| cpu-socket | 73 | 1 | 2 | 14 | 1 | 2 | 54 | 42% | 42 | 0 |
| cryptographic-hardness-assumption | 58 | 0 | 1 | 6 | 0 | 1 | 50 | 41% | 34 | 0 |
| disassembler | 58 | 1 | 2 | 15 | 5 | 9 | 27 | 47% | 31 | 0 |
| elliptic-curve | 64 | 3 | 2 | 6 | 1 | 0 | 55 | 47% | 34 | 0 |
| ieee-802-standard | 101 | 9 | 1 | 20 | 4 | 3 | 73 | 43% | 58 | 0 |
| linux-capability | 37 | 0 | 2 | 10 | 0 | 0 | 25 | 14% | 32 | 0 |
| numerical-quadrature-rule | 60 | 2 | 1 | 5 | 0 | 1 | 53 | 52% | 29 | 0 |
| ode-solver | 69 | 0 | 2 | 12 | 1 | 0 | 54 | 43% | 39 | 0 |
| profiler | 74 | 9 | 2 | 29 | 9 | 8 | 26 | 50% | 37 | 0 |
| software-metric | 71 | 3 | 2 | 34 | 0 | 3 | 32 | 44% | 40 | 0 |
| stream-processing-system | 59 | 0 | 2 | 10 | 8 | 3 | 36 | 46% | 32 | 0 |
| floating-point-format | 55 | 1 | 1 | 2 | 1 | 1 | 50 | 51% | 27 | 0 |
| time-series-database | 54 | 0 | 2 | 9 | 7 | 2 | 34 | 67% | 18 | 0 |
| approximate-nearest-neighbor-index | 57 | 0 | 2 | 6 | 1 | 3 | 45 | 35% | 37 | 0 |
| distributed-hash-table | 56 | 3 | 2 | 6 | 1 | 3 | 44 | 32% | 38 | 0 |
| bluetooth-profile | 52 | 6 | 2 | 8 | 5 | 1 | 36 | 37% | 33 | 0 |
| dec-computer | 54 | 3 | 2 | 18 | 0 | 0 | 34 | 15% | 46 | 0 |
| acpi-table | 57 | 1 | 2 | 4 | 4 | 0 | 47 | 58% | 24 | 0 |

All: off-by-one 40 (2%), npe 477 (22%), leak 116 (5%), race 92 (4%), heisenbug 1475 (67%)

