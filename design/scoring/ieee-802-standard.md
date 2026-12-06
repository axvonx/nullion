# Scoring: ieee-802-standard (Name an IEEE 802 standard)

104 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 22 (21%) | 22 | 0 |
| leak | 4 (4%) | 4 | 0 |
| race | 11 (11%) | 3 | 0 |
| heisenbug | 66 (63%) | 74 | 0 |

Same tier as today: 96/104 (92%).

## Off-by-one (1)

802.11 5.3 [0c 25151q 1f 0s 0p]

## Null pointer exception (22)

802.3 4.4 [5410c 5731q 0f 0s 2409p], 802.11g 4.2 [0c 27q 0f 0s 14p], Gigabit Ethernet 4.0* [5286c 443q 0f 0s 142p], Fast Ethernet 4.0* [3511c 0q 0f 0s 32p], 802.11ac 3.8 [0c 62q 0f 0s 27p], 802.11b 3.0* [0c 0q 0f 0s 30p], 802.11ax 3.0 [15565c 0q 0f 0s 34p], 802.1Q 3.0 [7307c 2055q 0f 0s 13p], 802.1X 2.8 [5033c 143q 0f 0s 40p], 802.1D 2.6 [0c 0q 0f 0s 10p], 10 Gigabit Ethernet 2.6 [5183c 0q 0f 0s 176p], Power over Ethernet 2.6 [0c 124q 0f 0s 31p], 802.11i 2.5 [0c 107q 0f 0s 77p], Token Ring 2.4 [0c 0q 0f 0s 0p], 802.3af 2.3 [0c 0q 0f 0s 14p], Bluetooth 2.2 [47980c 20206q 0f 0s 4248p], 802.15 2.0 [0c 0q 0f 0s 11p], Link Layer Discovery Protocol 2.0 [0c 0q 0f 0s 19p], 802.3at 2.0 [0c 0q 0f 0s 0p], 802.11a 2.0* [0c 0q 0f 0s 15p], 802.11n 2.0* [0c 135q 0f 0s 36p], 802.11be 1.6 [487548c 0q 0f 0s 64p]^

## Memory leak (4)

802.16 1.9 [0c 34q 1f 0s 31p], 802.15.4 1.8 [0c 294q 0f 0s 576p], 802.1AX 1.7 [3494c 400q 0f 0s 0p], 802.1 0.0* [0c 97q 0f 0s 1p]

## Race condition (11)

Terabit Ethernet 1.9 [1887c 0q 0f 0s 1p], 802.3ab 1.8 [0c 0q 0f 0s 26p], 802.3an 1.6 [0c 0q 0f 0s 43p], 802.1AB 1.3 [0c 7q 0f 0s 19p], 25 Gigabit Ethernet 1.2 [861c 0q 0f 0s 23p], 802.3bt 1.2 [0c 0q 0f 0s 21p], 802.11p 1.1 [0c 21q 0f 0s 7p], 100 Gigabit Ethernet 1.0* [2699c 0q 0f 0s 29p], 10BASE2 1.0* [1290c 0q 0f 0s 30p], 802.11r 0.9 [0c 0q 0f 0s 23p], 802.11ah 0.7 [0c 0q 0f 0s 23p]

## Heisenbug (66)

802.1w 1.8 [0c 8q 0f 0s 6p], 802.2 1.8 [1177c 0q 0f 0s 1p], Multiple Spanning Tree Protocol 1.7 [0c 0q 0f 0s 0p], 802.1p 1.7 [307c 0q 0f 0s 0p], 802.11c 1.6 [0c 0q 0f 0s 0p], Audio Video Bridging 1.2 [1049c 0q 0f 0s 0p], 802.11d 1.2 [0c 0q 0f 0s 0p], token bus network 1.2 [0c 0q 0f 0s 0p], 802.16e 1.2 [0c 0q 0f 0s 0p], 802.1ad 1.1 [1009c 0q 0f 0s 0p], Energy-Efficient Ethernet 1.1 [0c 0q 0f 0s 1p], 802.11ad 1.1 [1385c 0q 0f 0s 4p], 802.11v 1.1 [0c 0q 0f 0s 1p], 802.10 1.1 [0c 0q 0f 0s 0p], 802.11s 1.1 [0c 0q 0f 0s 12p], 10G-EPON 1.1 [0c 0q 0f 0s 0p], 802.11k 1.1 [0c 0q 0f 0s 10p], 802.11w 1.0 [0c 0q 0f 0s 7p], Time-Sensitive Networking 1.0 [0c 0q 0f 0s 2p], Inter-Access Point Protocol 1.0 [43c 0q 0f 0s 0p], Data center bridging 1.0 [0c 0q 0f 0s 0p], 802.11ay 0.9 [0c 0q 0f 0s 1p], 802.1AE 0.9 [0c 9q 0f 0s 16p], 802.11u 0.9 [0c 0q 0f 0s 0p], 2.5GBASE-T and 5GBASE-T 0.9 [0c 0q 0f 0s 14p], 802.16m 0.8 [0c 0q 0f 0s 0p], 802.11e 0.8 [0c 0q 0f 0s 1p], 802.4 0.8 [0c 0q 0f 0s 2p], 10BROAD36 0.8 [109c 0q 0f 0s 0p], 802.15.4a 0.8 [0c 0q 0f 0s 0p], 802.3bz 0.8 [0c 0q 0f 0s 10p], 802.11mc 0.7 [0c 0q 0f 0s 2p], 802.15.3 0.7 [0c 0q 0f 0s 0p], Stream Reservation Protocol 0.7 [110c 0q 0f 0s 0p], 100BaseVG 0.7 [0c 0q 0f 0s 0p], 802.1aq 0.7 [0c 0q 0f 0s 0p], 802.1ag 0.7 [0c 0q 0f 0s 0p], 802.11h 0.7 [0c 0q 0f 0s 0p], 802.12 0.6 [0c 0q 0f 0s 0p], 802.6 0.6 [0c 0q 0f 0s 0p], 802.11ai 0.6 [0c 0q 0f 0s 0p], 802.21 0.6 [29c 0q 0f 0s 0p], 802.1AR 0.6 [0c 0q 0f 0s 1p], 802.1ah 0.6 [0c 0q 0f 0s 0p], 802.20 0.6 [0c 0q 0f 0s 0p], 802.22 0.5 [141c 0q 0f 0s 0p], 802.3cg 0.5 [0c 0q 0f 0s 0p], 802.9 0.5 [0c 0q 0f 0s 0p], Resilient Packet Ring 0.5 [0c 0q 0f 0s 0p], 802.1AS 0.5 [0c 0q 0f 0s 5p], 802.11j 0.4 [0c 0q 0f 0s 0p], EPON Protocol over Coax 0.4 [31c 0q 0f 0s 0p], 802.11bb 0.4 [0c 0q 0f 0s 0p], 802.1CB 0.4 [0c 0q 0f 0s 0p], BroadR-Reach 0.3 [190c 0q 0f 0s 1p], 802.11y 0.3 [0c 0q 0f 0s 0p], 802.1Qaz 0.3 [0c 0q 0f 0s 0p], 802.11af 0.3 [0c 0q 0f 0s 4p], Provider Backbone Bridge Traffic Engineering 0.3 [0c 0q 0f 0s 0p], 802.19 0.3 [0c 0q 0f 0s 1p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
