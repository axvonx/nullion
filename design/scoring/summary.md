# Scoring summary

Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}; tail by evidence: strong (5000, 30, None), some (1500, 10, 20).

| category | answers | routed | off-by-one | npe | leak | race | heisenbug | same as today | moved (auto) | confirmed disagree |
|---|---|---|---|---|---|---|---|---|---|---|
| database | 234 | 3 | 6 | 39 | 64 | 18 | 107 | 70% | 70 | 0 |
| compiler-optimization | 104 | 1 | 1 | 26 | 2 | 1 | 74 | 88% | 12 | 0 |
| complexity-class | 121 | 3 | 2 | 3 | 13 | 6 | 97 | 88% | 15 | 0 |
| linux-device-node | 107 | 0 | 1 | 27 | 7 | 2 | 70 | 100% | 0 | 0 |
| text-editor | 198 | 42 | 7 | 19 | 22 | 21 | 129 | 95% | 10 | 0 |
| git-subcommand | 157 | 8 | 15 | 18 | 30 | 9 | 85 | 100% | 0 | 0 |

All: off-by-one 32 (3%), npe 132 (14%), leak 138 (15%), race 57 (6%), heisenbug 562 (61%)

