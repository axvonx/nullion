# Scoring summary

Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}; tail by evidence: strong (5000, 30, None), some (1500, 10, 20).

| category | answers | routed | off-by-one | npe | leak | race | heisenbug | same as today | moved (auto) | confirmed disagree |
|---|---|---|---|---|---|---|---|---|---|---|
| instruction-set-architecture | 84 | 3 | 2 | 12 | 9 | 13 | 48 | 86% | 12 | 0 |
| non-cryptographic-hash-function | 82 | 5 | 2 | 11 | 1 | 6 | 62 | 90% | 8 | 0 |
| kubernetes-resource-kind | 65 | 0 | 2 | 20 | 3 | 2 | 38 | 100% | 0 | 0 |

All: off-by-one 6 (3%), npe 43 (19%), leak 13 (6%), race 21 (9%), heisenbug 148 (64%)

