# Scoring summary

Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}; tail by evidence: strong (5000, 30, None), some (1500, 10, 20).

| category | answers | routed | off-by-one | npe | leak | race | heisenbug | same as today | moved (auto) | confirmed disagree |
|---|---|---|---|---|---|---|---|---|---|---|
| serialization-format | 51 | 4 | 3 | 18 | 8 | 3 | 19 | 100% | 0 | 0 |
| tcp-congestion-control-algorithm | 32 | 0 | 2 | 4 | 0 | 0 | 26 | 100% | 0 | 0 |
| historical-cipher | 71 | 2 | 2 | 10 | 3 | 6 | 50 | 100% | 0 | 0 |
| post-quantum-signature-scheme | 46 | 0 | 2 | 1 | 0 | 1 | 42 | 98% | 1 | 0 |

All: off-by-one 9 (4%), npe 33 (16%), leak 11 (6%), race 10 (5%), heisenbug 137 (68%)

