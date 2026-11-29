# Scoring: routing-protocol (Name a routing protocol)

74 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 4 | 0 |
| npe | 4 (5%) | 12 | 0 |
| leak | 3 (4%) | 10 | 0 |
| race | 0 (0%) | 9 | 0 |
| heisenbug | 65 (88%) | 39 | 0 |

Same tier as today: 41/74 (55%).

## Off-by-one (2)

OSPF 3.3 [4268c 138q 0f 0s], RIP 3.1 [1815c 0q 0f 0s]

## Null pointer exception (4)

BGP 3.1 [11812c 0q 0f 0s], EIGRP 2.4 [1047c 19q 0f 0s], IS-IS 2.1 [1385c 107q 2f 0s], OSPFv3 2.0 [0c 0q 0f 0s]

## Memory leak (3)

Babel 1.0 [405c 9754q 0f 0s], DYMO 1.0 [0c 101q 0f 0s], RTMP 0.9 [0c 1864q 1f 0s]

## Race condition (0)



## Heisenbug (65)

On Demand Routing 1.7 [0c 0q 0f 0s], RIPng 1.6 [0c 0q 0f 0s], IPX RIP 1.5 [1038c 0q 1f 0s], SR-MPLS 1.5 [422c 0q 0f 0s], IGRP 1.4 [114c 0q 0f 0s], MP-BGP 1.4 [0c 0q 0f 0s], AODV 1.4 [222c 0q 1f 4s], DSR 1.4 [81c 0q 0f 0s], PIM 1.3 [0c 0q 0f 0s], MOSPF 1.3 [0c 0q 0f 0s], SRv6 1.2 [0c 0q 0f 0s], XNS RIP 1.1 [468c 0q 0f 0s], PIM-SM 1.1 [0c 0q 0f 0s], OLSR 0.9 [282c 0q 0f 0s], Multipath On-demand Routing 0.9 [0c 0q 0f 0s], PIM-DM 0.9 [0c 0q 0f 0s], DSDV 0.8 [116c 0q 0f 0s], EGP 0.8 [255c 0q 0f 0s], RPL 0.8 [0c 0q 0f 0s], GPSR 0.8 [0c 0q 0f 0s], AOMDV 0.7 [0c 0q 0f 0s], LEACH 0.7 [68c 0q 0f 0s], ISO-IGRP 0.7 [0c 0q 0f 0s], ZRP 0.7 [40c 0q 0f 0s], Directed Diffusion 0.7 [0c 0q 0f 0s], Fisheye State Routing 0.6 [0c 0q 0f 0s], Wireless Routing Protocol 0.6 [0c 0q 0f 0s], ZHLS 0.6 [0c 0q 0f 0s], DCN Hello 0.6 [0c 0q 0f 0s], MAODV 0.6 [0c 0q 0f 0s], DVMRP 0.5 [79c 0q 0f 0s], NLSP 0.5 [11c 0q 0f 0s], GEAR 0.5 [0c 0q 3f 0s], Etch 0.5 [13c 0q 1f 0s], MSDP 0.5 [96c 0q 0f 0s], Vehicular Reactive Routing 0.5 [0c 0q 0f 0s], DECnet Phase IV routing 0.5 [387c 0q 0f 0s], LAR 0.5 [0c 0q 0f 0s], OLSRv2 0.5 [0c 0q 0f 0s], CBT 0.5 [0c 0q 0f 0s], Narada 0.5 [0c 0q 0f 0s], BIDIR-PIM 0.5 [0c 0q 0f 0s], AODVv2 0.5 [0c 0q 0f 0s], Scalable Source Routing 0.5 [0c 0q 0f 0s], PNNI 0.4 [28c 0q 0f 0s], HSLS 0.4 [0c 0q 0f 0s], Associativity-based routing 0.4 [0c 0q 0f 0s], CBRP 0.4 [0c 0q 0f 0s], IDRP 0.4 [0c 0q 0f 0s], ZHLS-GF 0.4 [0c 0q 0f 0s], DREAM 0.4 [10c 0q 4f 0s], ODMRP 0.4 [0c 0q 0f 0s], ExOR 0.4 [0c 0q 0f 0s], Augmented tree-based routing 0.3 [0c 0q 0f 0s], BGMP 0.3 [0c 0q 0f 0s], TORA 0.3 [20c 0q 8f 0s], EraMobile 0.3 [0c 0q 0f 0s], DSRFLOW 0.3 [0c 0q 0f 0s], HWMP 0.3 [79c 0q 0f 0s], AURP 0.3 [1173c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
