# Scoring: software-metric (Name a software metric)

78 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (4%) | 3 | 0 |
| npe | 39 (50%) | 39 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 2 (3%) | 2 | 0 |
| heisenbug | 34 (44%) | 34 | 0 |

Same tier as today: 78/78 (100%).

## Off-by-one (3)

lines of code 6.1 [1319c 172q 3f 971s], code coverage 5.0 [0c 5373q 0f 0s], error rate 5.0* [0c 0q 0f 0s]

## Null pointer exception (39)

cyclomatic complexity 4.0 [5798c 290q 0f 0s], story points 4.0* [0c 2024q 0f 0s], branch coverage 4.0* [0c 0q 0f 0s], velocity 4.0 [0c 0q 11f 0s], availability 3.9 [1635c 413q 1f 0s], p99 latency 3.8 [0c 0q 0f 0s], defect density 3.6 [0c 0q 0f 0s], requests per second 3.6 [0c 18q 0f 0s], throughput 3.5 [0c 0q 0f 0s], MTTR 3.3 [505c 0q 0f 0s], mean time between failures 3.3 [2868c 9q 0f 0s], statement coverage 3.2 [0c 0q 0f 0s], RFC 3.1 [0c 0q 0f 0s], code churn 2.9 [0c 0q 0f 0s], mean time to failure 2.9 [0c 0q 0f 0s], deployment frequency 2.8 [0c 0q 0f 0s], escaped defects 2.8 [0c 0q 0f 0s], lead time 2.8 [0c 0q 0f 0s], coupling factor 2.8 [0c 0q 0f 0s], design complexity 2.7 [0c 0q 0f 0s], function points 2.6 [353c 28q 0f 0s], DORA metrics 2.6 [0c 0q 3f 0s], Maintainability Index 2.6 [0c 0q 0f 0s], burndown 2.6 [0c 0q 0f 0s], duplication percentage 2.5 [0c 0q 0f 0s], fan-in 2.5 [233c 0q 0f 0s], technical debt ratio 2.4 [0c 0q 0f 0s], defect removal efficiency 2.2 [0c 0q 0f 0s], cognitive complexity 2.2 [359c 17q 1f 0s], path coverage 2.2 [0c 0q 0f 0s], mean time to detect 2.2 [0c 0q 0f 0s], cohesion among methods of class 2.2 [0c 0q 0f 0s], NPM 2.2 [0c 0q 0f 0s], DIT 2.1 [0c 0q 0f 0s], condition coverage 2.1 [0c 0q 0f 0s], CBO 2.1 [0c 0q 0f 0s], efferent coupling 2.0 [34c 0q 3f 0s], NOM 2.0 [0c 0q 0f 0s], function coverage 2.0* [0c 17q 0f 0s]

## Memory leak (0)



## Race condition (2)

LCOM 1.9 [1084c 10q 0f 0s], Apdex 1.9 [2162c 14q 0f 0s]

## Heisenbug (34)

NOC 1.9 [37c 0q 0f 0s], data abstraction coupling 1.8 [0c 0q 0f 0s], message passing coupling 1.8 [0c 0q 0f 0s], feature points 1.8 [0c 0q 0f 0s], weighted methods per class 1.8 [0c 0q 0f 0s], Halstead complexity measures 1.8 [0c 0q 0f 0s], essential complexity 1.7 [212c 0q 0f 0s], failure intensity 1.5 [0c 0q 0f 0s], Halstead volume 1.5 [0c 0q 0f 0s], mutation score 1.4 [0c 0q 0f 0s], MC/DC coverage 1.3 [1338c 0q 0f 0s], use case points 1.3 [191c 0q 0f 0s], NPA 1.3 [0c 0q 0f 0s], Halstead program length 1.2 [0c 0q 0f 0s], Halstead difficulty 1.1 [0c 0q 0f 0s], Simple Function Point 1.0 [0c 0q 0f 0s], number of arguments 1.0* [0c 0q 0f 0s], Martin's instability 1.0 [0c 0q 0f 0s], ABC software metric 1.0 [0c 0q 0f 0s], relational cohesion 1.0 [0c 0q 0f 0s], Weighted Micro Function Points 0.9 [0c 0q 0f 0s], SNAP points 0.9 [0c 0q 0f 0s], Mark II function points 0.9 [0c 0q 0f 0s], information flow complexity 0.8 [0c 0q 0f 0s], LCSAJ 0.7 [33c 0q 0f 0s], MK II FPA 0.7 [10c 0q 0f 0s], COSMIC functional size measurement 0.7 [86c 0q 0f 0s], attribute hiding factor 0.7 [0c 0q 0f 0s], method hiding factor 0.6 [0c 0q 0f 0s], specialization index 0.6 [0c 0q 0f 0s], DSQI 0.6 [0c 0q 0f 0s], polymorphism factor 0.6 [0c 0q 0f 0s], Henry-Kafura information flow 0.5 [0c 0q 0f 0s], domain-to-range ratio 0.4 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
