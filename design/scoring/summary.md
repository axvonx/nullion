# Scoring summary

Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}; tail by evidence: strong (5000, 30, None), some (1500, 10, 20).

| category | answers | routed | off-by-one | npe | leak | race | heisenbug | same as today | moved (auto) | confirmed disagree |
|---|---|---|---|---|---|---|---|---|---|---|
| arm-core | 85 | 1 | 2 | 22 | 1 | 1 | 59 | 100% | 0 | 0 |
| benchmarking-tool | 176 | 19 | 2 | 56 | 8 | 15 | 95 | 98% | 3 | 0 |
| column-encoding-scheme | 50 | 2 | 2 | 4 | 0 | 0 | 44 | 100% | 0 | 0 |
| texture-compression-format | 36 | 2 | 2 | 5 | 1 | 2 | 26 | 100% | 0 | 0 |
| code-smell | 107 | 35 | 11 | 32 | 0 | 0 | 64 | 95% | 5 | 0 |
| procedural-noise-function | 34 | 0 | 1 | 8 | 0 | 0 | 25 | 79% | 7 | 0 |
| scheduling-algorithm | 125 | 1 | 3 | 23 | 3 | 6 | 90 | 94% | 7 | 0 |

All: off-by-one 23 (4%), npe 150 (24%), leak 13 (2%), race 24 (4%), heisenbug 403 (66%)

