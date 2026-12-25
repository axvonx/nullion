# Scoring: software-metric (Name a software metric)

185 answers (Bit Flip and Works on my machine left out); 13 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (2%) | 4 | 0 |
| npe | 78 (42%) | 79 | 0 |
| leak | 2 (1%) | 2 | 0 |
| race | 7 (4%) | 6 | 0 |
| heisenbug | 94 (51%) | 94 | 0 |

Same tier as today: 184/185 (99%).

## Off-by-one (4)

lines of code 6.1 [1319c 172q 3f 971s 4297p], Lines of code (LOC) 6.1 [0c 0q 0f 0s 4297p], code coverage 5.0 [0c 5373q 0f 0s 0p], error rate 5.0* [0c 0q 0f 0s 0p]

## Null pointer exception (78)

Coupling 4.4 [0c 0q 0f 0s 0p], cyclomatic complexity 4.0 [5798c 290q 0f 0s 155p], story points 4.0* [0c 2024q 0f 0s 232p], branch coverage 4.0* [0c 0q 0f 0s 0p], Technical debt 4.0* [0c 54q 0f 0s 0p], velocity 4.0 [0c 0q 11f 0s 0p], availability 3.9 [1635c 413q 1f 0s 0p], p99 latency 3.8 [0c 0q 0f 0s 69p], KLOC 3.7 [0c 0q 0f 0s 153p], defect density 3.6 [0c 0q 0f 0s 0p], requests per second 3.6 [0c 18q 0f 0s 368p], throughput 3.5 [0c 0q 0f 0s 0p], Line coverage 3.5 [0c 0q 0f 0s 0p], Cohesion 3.5 [0c 0q 1f 0s 0p], Queries per second 3.5 [0c 0q 0f 0s 56p], MTTR 3.3 [505c 0q 0f 0s 81p], mean time between failures 3.3 [2868c 9q 0f 0s 86p], statement coverage 3.2 [0c 0q 0f 0s 0p], CPU utilization 3.1 [0c 4732q 0f 0s 131p], RFC 3.1 [0c 0q 0f 0s 0p], Maintainability rating 3.0 [0c 0q 0f 0s 0p], Person-months 3.0* [0c 0q 0f 0s 35p], Cycle time 3.0* [0c 0q 0f 0s 0p], Nesting depth 3.0* [0c 0q 0f 0s 33p], Time to first byte (TTFB) 2.9 [0c 22q 2f 0s 57p], code churn 2.9 [0c 0q 0f 0s 0p], mean time to failure 2.9 [0c 0q 0f 0s 14p], deployment frequency 2.8 [0c 0q 0f 0s 0p], escaped defects 2.8 [0c 0q 0f 0s 0p], lead time 2.8 [0c 0q 0f 0s 0p], Reliability rating 2.8 [0c 0q 0f 0s 0p], coupling factor 2.8 [0c 0q 0f 0s 0p], Work in progress 2.7 [0c 0q 0f 0s 5p], Defect removal rate 2.7 [0c 0q 0f 0s 0p], design complexity 2.7 [0c 0q 0f 0s 0p], function points 2.6 [353c 28q 0f 0s 8p], DORA metrics 2.6 [0c 0q 3f 0s 29p], Maintainability Index 2.6 [0c 0q 0f 0s 0p], Flow velocity 2.6 [0c 0q 0f 0s 0p], burndown 2.6 [0c 0q 0f 0s 7p], Time to Interactive 2.6 [0c 0q 0f 0s 0p], duplication percentage 2.5 [0c 0q 0f 0s 0p], Bus factor 2.5 [0c 0q 0f 0s 0p], fan-in 2.5 [233c 0q 0f 0s 0p], Sum of coupling 2.4 [0c 0q 0f 0s 0p], technical debt ratio 2.4 [0c 0q 0f 0s 0p], Code age 2.4 [0c 0q 0f 0s 0p], Four golden signals 2.4 [0c 0q 0f 0s 4p], Requirements coverage 2.4 [0c 0q 0f 0s 0p], Executable Lines of Code (ELOC) 2.3 [0c 0q 0f 0s 1p], First Contentful Paint (FCP) 2.3 [0c 0q 0f 0s 0p], defect removal efficiency 2.2 [0c 0q 0f 0s 0p], Logical lines of code 2.2 [0c 0q 0f 0s 1p], Defect leakage 2.2 [0c 0q 0f 0s 0p], cognitive complexity 2.2 [359c 17q 1f 0s 0p], path coverage 2.2 [0c 0q 0f 0s 0p], mean time to detect 2.2 [0c 0q 0f 0s 4p], cohesion among methods of class 2.2 [0c 0q 0f 0s 0p], NPM 2.2 [0c 0q 0f 0s 0p], Service level indicator 2.2 [0c 0q 0f 0s 0p] ...

## Memory leak (2)

Core Web Vitals 1.9 [0c 170q 0f 0s 0p], Cumulative Layout Shift (CLS) 1.6 [0c 53q 0f 0s 0p]

## Race condition (7)

COCOMO 2.0 [0c 0q 0f 0s 19p], LCOM 1.9 [1084c 10q 0f 0s 2p], Interaction to Next Paint (INP) 1.9 [0c 16q 0f 0s 0p], Apdex 1.9 [2162c 14q 0f 0s 3p], Largest Contentful Paint (LCP) 1.7 [0c 13q 0f 0s 12p], MC/DC coverage 1.3 [1338c 0q 0f 0s 22p], Weissman score 0.5 [4215c 0q 0f 0s 0p]

## Heisenbug (94)

Ideal days 2.0 [0c 0q 0f 0s 0p], Failed deployment recovery time 1.9 [0c 0q 0f 0s 0p], Temporal coupling 1.9 [0c 0q 0f 0s 0p], Error budget burn rate 1.9 [0c 0q 0f 0s 0p], NOC 1.9 [37c 0q 0f 0s 0p], Security rating 1.9 [0c 0q 0f 0s 0p], data abstraction coupling 1.8 [0c 0q 0f 0s 0p], Speed Index 1.8 [0c 0q 0f 0s 0p], message passing coupling 1.8 [0c 0q 0f 0s 0p], feature points 1.8 [0c 0q 0f 0s 0p], First Meaningful Paint (FMP) 1.8 [0c 0q 0f 0s 0p], IFPUG function points 1.8 [0c 0q 0f 0s 1p], Region coverage 1.8 [0c 0q 0f 0s 0p], weighted methods per class 1.8 [0c 0q 0f 0s 0p], Class fan-out complexity 1.8 [0c 0q 0f 0s 0p], Halstead complexity measures 1.8 [0c 0q 0f 0s 1p], Boolean expression complexity 1.8 [0c 0q 0f 0s 0p], Rework ratio 1.8 [0c 0q 0f 0s 0p], essential complexity 1.7 [212c 0q 0f 0s 0p], Defect rejection ratio 1.7 [0c 0q 0f 0s 0p], NESMA function points 1.7 [0c 0q 0f 0s 0p], Schedule variance 1.7 [0c 0q 0f 0s 0p], Chidamber and Kemerer metrics 1.7 [0c 0q 0f 0s 0p], Flow efficiency 1.7 [0c 0q 0f 0s 0p], NPath complexity 1.7 [0c 0q 0f 0s 2p], CRAP score 1.7 [0c 0q 0f 0s 0p], Software package metrics 1.6 [138c 0q 0f 0s 0p], Unadjusted function points 1.6 [0c 0q 0f 0s 0p], Weight of Class 1.6 [0c 0q 0f 0s 0p], Cost per line of code 1.6 [0c 0q 0f 0s 0p], Defect detection percentage 1.6 [0c 0q 0f 0s 0p], Relative code churn 1.6 [0c 0q 0f 0s 0p], Remediation effort 1.6 [0c 0q 0f 0s 0p], All-uses coverage 1.5 [0c 0q 0f 0s 0p], Total Blocking Time 1.5 [0c 0q 0f 0s 0p], Parameter value coverage 1.5 [0c 0q 0f 0s 0p], Non-commenting source statements (NCSS) 1.5 [0c 0q 0f 0s 0p], failure intensity 1.5 [0c 0q 0f 0s 0p], Halstead volume 1.5 [0c 0q 0f 0s 0p], burnup chart 1.4 [0c 0q 0f 0s 0p], Tight Class Cohesion (TCC) 1.4 [0c 0q 0f 0s 0p], MOOD metrics 1.4 [0c 0q 0f 0s 0p], Clone coverage 1.4 [0c 0q 0f 0s 0p], mutation score 1.4 [0c 0q 0f 0s 0p], use case points 1.3 [191c 0q 0f 0s 0p], NPA 1.3 [0c 0q 0f 0s 0p], Defect injection rate 1.3 [0c 0q 0f 0s 0p], Schedule Performance Index 1.3 [0c 0q 0f 0s 0p], Cyclomatic complexity density 1.3 [0c 0q 0f 0s 0p], Cost Variance 1.3 [0c 0q 0f 0s 0p], Halstead length 1.2 [0c 0q 0f 0s 0p], Halstead program length 1.2 [0c 0q 0f 0s 0p], HIS Source Code Metrics 1.1 [0c 0q 0f 0s 0p], Access to Foreign Data (ATFD) 1.1 [0c 0q 0f 0s 0p], Object point 1.1 [0c 0q 0f 0s 0p], Halstead difficulty 1.1 [0c 0q 0f 0s 0p], Method Inheritance Factor (MIF) 1.1 [0c 0q 0f 0s 0p], Cost Performance Index 1.1 [0c 0q 0f 0s 0p], Loose Class Cohesion (LCC) 1.1 [0c 0q 0f 0s 0p], Simple Function Point 1.0 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
