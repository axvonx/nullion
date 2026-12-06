# Scoring: software-metric (Name a software metric)

78 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (4%) | 3 | 0 |
| npe | 39 (50%) | 39 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 3 (4%) | 2 | 0 |
| heisenbug | 33 (42%) | 34 | 0 |

Same tier as today: 77/78 (99%).

## Off-by-one (3)

lines of code 6.1 [1319c 172q 3f 971s 4297p], code coverage 5.0 [0c 5373q 0f 0s 0p], error rate 5.0* [0c 0q 0f 0s 0p]

## Null pointer exception (39)

cyclomatic complexity 4.0 [5798c 290q 0f 0s 155p], story points 4.0* [0c 2024q 0f 0s 232p], branch coverage 4.0* [0c 0q 0f 0s 0p], velocity 4.0 [0c 0q 11f 0s 0p], availability 3.9 [1635c 413q 1f 0s 0p], p99 latency 3.8 [0c 0q 0f 0s 69p], defect density 3.6 [0c 0q 0f 0s 0p], requests per second 3.6 [0c 18q 0f 0s 368p], throughput 3.5 [0c 0q 0f 0s 0p], MTTR 3.3 [505c 0q 0f 0s 81p], mean time between failures 3.3 [2868c 9q 0f 0s 86p], statement coverage 3.2 [0c 0q 0f 0s 0p], RFC 3.1 [0c 0q 0f 0s 0p], code churn 2.9 [0c 0q 0f 0s 0p], mean time to failure 2.9 [0c 0q 0f 0s 14p], deployment frequency 2.8 [0c 0q 0f 0s 0p], escaped defects 2.8 [0c 0q 0f 0s 0p], lead time 2.8 [0c 0q 0f 0s 0p], coupling factor 2.8 [0c 0q 0f 0s 0p], design complexity 2.7 [0c 0q 0f 0s 0p], function points 2.6 [353c 28q 0f 0s 8p], DORA metrics 2.6 [0c 0q 3f 0s 29p], Maintainability Index 2.6 [0c 0q 0f 0s 0p], burndown 2.6 [0c 0q 0f 0s 7p], duplication percentage 2.5 [0c 0q 0f 0s 0p], fan-in 2.5 [233c 0q 0f 0s 0p], technical debt ratio 2.4 [0c 0q 0f 0s 0p], defect removal efficiency 2.2 [0c 0q 0f 0s 0p], cognitive complexity 2.2 [359c 17q 1f 0s 0p], path coverage 2.2 [0c 0q 0f 0s 0p], mean time to detect 2.2 [0c 0q 0f 0s 4p], cohesion among methods of class 2.2 [0c 0q 0f 0s 0p], NPM 2.2 [0c 0q 0f 0s 0p], DIT 2.1 [0c 0q 0f 0s 0p], condition coverage 2.1 [0c 0q 0f 0s 0p], CBO 2.1 [0c 0q 0f 0s 1p], efferent coupling 2.0 [34c 0q 3f 0s 0p], NOM 2.0 [0c 0q 0f 0s 19p], function coverage 2.0* [0c 17q 0f 0s 0p]

## Memory leak (0)



## Race condition (3)

LCOM 1.9 [1084c 10q 0f 0s 2p], Apdex 1.9 [2162c 14q 0f 0s 3p], MC/DC coverage 1.3 [1338c 0q 0f 0s 22p]

## Heisenbug (33)

NOC 1.9 [37c 0q 0f 0s 0p], data abstraction coupling 1.8 [0c 0q 0f 0s 0p], message passing coupling 1.8 [0c 0q 0f 0s 0p], feature points 1.8 [0c 0q 0f 0s 0p], weighted methods per class 1.8 [0c 0q 0f 0s 0p], Halstead complexity measures 1.8 [0c 0q 0f 0s 1p], essential complexity 1.7 [212c 0q 0f 0s 0p], failure intensity 1.5 [0c 0q 0f 0s 0p], Halstead volume 1.5 [0c 0q 0f 0s 0p], mutation score 1.4 [0c 0q 0f 0s 0p], use case points 1.3 [191c 0q 0f 0s 0p], NPA 1.3 [0c 0q 0f 0s 0p], Halstead program length 1.2 [0c 0q 0f 0s 0p], Halstead difficulty 1.1 [0c 0q 0f 0s 0p], Simple Function Point 1.0 [0c 0q 0f 0s 0p], number of arguments 1.0* [0c 0q 0f 0s 0p], Martin's instability 1.0 [0c 0q 0f 0s 0p], ABC software metric 1.0 [0c 0q 0f 0s 0p], relational cohesion 1.0 [0c 0q 0f 0s 0p], Weighted Micro Function Points 0.9 [0c 0q 0f 0s 0p], SNAP points 0.9 [0c 0q 0f 0s 1p], Mark II function points 0.9 [0c 0q 0f 0s 0p], information flow complexity 0.8 [0c 0q 0f 0s 0p], LCSAJ 0.7 [33c 0q 0f 0s 0p], MK II FPA 0.7 [10c 0q 0f 0s 0p], COSMIC functional size measurement 0.7 [86c 0q 0f 0s 0p], attribute hiding factor 0.7 [0c 0q 0f 0s 0p], method hiding factor 0.6 [0c 0q 0f 0s 0p], specialization index 0.6 [0c 0q 0f 0s 0p], DSQI 0.6 [0c 0q 0f 0s 0p], polymorphism factor 0.6 [0c 0q 0f 0s 0p], Henry-Kafura information flow 0.5 [0c 0q 0f 0s 0p], domain-to-range ratio 0.4 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
