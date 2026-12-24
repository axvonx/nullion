# Scoring: routing-protocol (Name a routing protocol)

139 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 4 (3%) | 4 | 0 |
| leak | 3 (2%) | 3 | 0 |
| race | 0 (0%) | 29 | 0 |
| heisenbug | 130 (94%) | 101 | 0 |

Same tier as today: 104/139 (75%).

## Off-by-one (2)

OSPF 3.3 [4268c 138q 0f 0s 48p], RIP 3.1 [1815c 0q 0f 0s 0p]

## Null pointer exception (4)

BGP 3.1 [11812c 0q 0f 0s 0p], EIGRP 2.4 [1047c 19q 0f 0s 3p], IS-IS 2.1 [1385c 107q 2f 0s 0p], OSPFv3 2.0 [0c 0q 0f 0s 1p]

## Memory leak (3)

cjdns 0.8 [0c 0q 10f 5430s 21p], Firepath 0.4 [0c 35q 0f 0s 3p], A-STAR 0.0* [0c 1194q 0f 0s 0p]

## Race condition (0)



## Heisenbug (130)

On Demand Routing 1.7 [14c 0q 0f 0s 0p], RIPng 1.6 [0c 0q 0f 0s 0p], IPX RIP 1.5 [1038c 0q 1f 0s 0p], SR-MPLS 1.5 [422c 0q 0f 0s 0p], IGRP 1.4 [114c 0q 0f 0s 0p], MP-BGP 1.4 [0c 0q 0f 0s 2p], AODV 1.4 [222c 0q 1f 4s 3p], DSR 1.4 [81c 0q 0f 0s 0p], PIM 1.3 [0c 0q 0f 0s 1p], MOSPF 1.3 [0c 0q 0f 0s 0p], DGP 1.2 [0c 0q 0f 0s 0p], SRv6 1.2 [0c 0q 0f 0s 7p], Open/R 1.2 [0c 0q 0f 0s 0p], XNS RIP 1.1 [468c 0q 0f 0s 0p], PIM-SM 1.1 [0c 0q 0f 0s 1p], Babel 1.0 [405c 0q 0f 0s 2p], DYMO 1.0 [10c 0q 0f 0s 0p], HELLO 1.0* [0c 0q 19f 0s 0p], SPEED 1.0 [0c 0q 0f 0s 0p], OLSR 0.9 [282c 0q 0f 0s 2p], Multipath On-demand Routing 0.9 [0c 0q 0f 0s 0p], RAPID 0.9 [0c 0q 1f 0s 0p], Epidemic routing 0.9 [0c 0q 0f 0s 0p], PIM-DM 0.9 [0c 0q 0f 0s 0p], PIM-SSM 0.9 [0c 0q 0f 0s 0p], RTMP 0.9 [0c 0q 1f 0s 0p], LISP 0.8 [163c 0q 1f 0s 0p], DSDV 0.8 [116c 0q 0f 0s 1p], EGP 0.8 [255c 0q 0f 0s 0p], RPL 0.8 [97c 0q 0f 0s 0p], GPSR 0.8 [12c 0q 0f 0s 11p], CTP 0.8 [0c 0q 0f 0s 0p], TEEN 0.7 [0c 0q 0f 0s 0p], AOMDV 0.7 [0c 0q 0f 0s 0p], LEACH 0.7 [68c 0q 0f 0s 0p], BGP-SPF 0.7 [0c 0q 0f 0s 0p], ISO-IGRP 0.7 [0c 0q 0f 0s 0p], FSPF 0.7 [0c 0q 0f 0s 0p], ZRP 0.7 [40c 0q 0f 0s 0p], Yggdrasil 0.7 [0c 0q 0f 0s 0p], directed diffusion 0.7 [0c 0q 0f 0s 0p], Hierarchical State Routing 0.6 [0c 0q 0f 0s 0p], SCION 0.6 [0c 0q 1f 0s 0p], Fisheye State Routing 0.6 [0c 0q 0f 0s 0p], Wireless Routing Protocol 0.6 [0c 0q 0f 0s 0p], ZHLS 0.6 [0c 0q 0f 0s 0p], MAODV 0.6 [0c 0q 0f 0s 0p], DVMRP 0.5 [79c 0q 0f 0s 0p], NLSP 0.5 [11c 0q 0f 0s 0p], RIFT 0.5 [0c 0q 2f 0s 0p], ES-IS 0.5 [0c 0q 0f 0s 0p], GEAR 0.5 [0c 0q 3f 0s 0p], BUBBLE Rap 0.5 [0c 0q 0f 0s 0p], Etch 0.5 [13c 0q 1f 0s 0p], MSDP 0.5 [96c 0q 0f 0s 1p], Vehicular Reactive Routing 0.5 [18c 0q 0f 0s 0p], DECnet Phase IV routing 0.5 [387c 0q 0f 0s 0p], LAR 0.5 [0c 0q 0f 0s 0p], IERP 0.5 [0c 0q 0f 0s 0p], Terminode Routing 0.5 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
