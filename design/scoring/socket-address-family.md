# Scoring: socket-address-family (Name a socket address family)

99 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 1 (1%) | 1 | 0 |
| leak | 7 (7%) | 7 | 0 |
| race | 1 (1%) | 1 | 0 |
| heisenbug | 88 (89%) | 88 | 0 |

Same tier as today: 99/99 (100%).

## Off-by-one (2)

AF_INET 4.1 [18887c 5734q 0f 0s 17p], AF_UNIX 3.2 [2612c 53590q 1f 58s 39p]

## Null pointer exception (1)

AF_INET6 3.0 [17513c 6334q 0f 0s 8p]

## Memory leak (7)

AF_NETLINK 1.1 [564c 356q 1f 0s 4p], AF_CAN 0.8 [0c 153q 0f 0s 3p], AF_BLUETOOTH 0.8 [0c 20206q 0f 0s 0p], AF_NETBIOS 0.8 [2249c 333q 0f 0s 0p], AF_VSOCK 0.5 [0c 0q 0f 0s 57p], AF_MPLS 0.4 [0c 68q 3f 0s 0p], AF_ALG 0.3 [0c 0q 0f 0s 63p]

## Race condition (1)

AF_XDP 0.3 [0c 0q 0f 0s 29p]

## Heisenbug (88)

AF_PACKET 1.4 [0c 0q 0f 0s 3p], AF_RAW 1.1 [0c 0q 0f 0s 0p], AF_INTF 0.8 [0c 0q 0f 0s 0p], AF_LINK 0.7 [0c 0q 0f 0s 0p], AF_BAN 0.7 [0c 0q 0f 0s 0p], AF_COIP 0.7 [0c 0q 0f 0s 0p], AF_NETDES 0.7 [0c 0q 0f 0s 0p], AF_IPX 0.7 [1038c 0q 0f 0s 0p], AF_BTH 0.7 [0c 0q 0f 0s 0p], AF_OSINET 0.7 [0c 0q 0f 0s 0p], AF_NETBEUI 0.6 [0c 0q 0f 0s 0p], AF_SIP 0.6 [0c 0q 0f 0s 0p], AF_12844 0.6 [0c 0q 0f 0s 0p], AF_ICLFXBM 0.6 [0c 0q 0f 0s 0p], AF_RIF 0.6 [0c 0q 0f 0s 0p], AF_SYSTEM 0.6 [0c 0q 0f 0s 1p], AF_TELEPHONY 0.6 [0c 0q 0f 0s 0p], AF_NDD 0.5 [0c 0q 0f 0s 0p], AF_NCA 0.5 [0c 0q 0f 0s 0p], AF_OROUTE 0.5 [0c 0q 0f 0s 0p], AF_APPLETALK 0.5 [1173c 0q 0f 0s 0p], AF_ROUTE 0.4 [0c 0q 0f 0s 0p], AF_POLICY 0.4 [0c 0q 0f 0s 0p], AF_ATM 0.4 [0c 0q 0f 0s 0p], AF_SLOW 0.4 [0c 0q 0f 0s 0p], AF_BRIDGE 0.4 [0c 0q 0f 0s 0p], AF_DECnet 0.4 [387c 0q 0f 0s 0p], AF_OSI 0.4 [0c 0q 0f 0s 0p], AF_INET_SDP 0.4 [0c 0q 0f 0s 0p], AF_X25 0.3 [1454c 0q 0f 0s 0p], AF_802 0.3 [0c 0q 0f 0s 0p], AF_CNT 0.3 [0c 0q 0f 0s 0p], AF_SCLUSTER 0.3 [0c 0q 0f 0s 0p], AF_KEY 0.3 [0c 0q 0f 0s 1p], AF_HYPERV 0.3 [0c 0q 0f 0s 0p], AF_CLUSTER 0.3 [0c 0q 0f 0s 0p], AF_TRILL 0.3 [0c 0q 0f 0s 0p], AF_DIVERT 0.3 [0c 0q 0f 0s 0p], AF_ENCAP 0.3 [0c 0q 0f 0s 0p], AF_IRDA 0.3 [0c 7q 1f 0s 0p], AF_TRUSTED 0.3 [0c 0q 0f 0s 0p], AF_DLI 0.3 [0c 0q 0f 0s 0p], AF_CCITT 0.3 [0c 2q 0f 0s 0p], AF_IB 0.3 [0c 0q 0f 0s 0p], AF_AX25 0.3 [870c 0q 0f 0s 0p], AF_ISDN 0.3 [0c 6q 2f 0s 0p], AF_SECURITY 0.3 [0c 0q 0f 0s 0p], AF_GOSIP 0.3 [0c 0q 0f 0s 0p], AF_PPPOX 0.3 [0c 0q 0f 0s 1p], AF_NDRV 0.3 [0c 0q 0f 0s 0p], AF_MULTIPATH 0.3 [0c 0q 0f 0s 0p], AF_TCNPROCESS 0.3 [0c 0q 0f 0s 0p], AF_PPP 0.3 [0c 0q 0f 0s 0p], AF_ECMA 0.3 [0c 0q 0f 0s 0p], AF_PUP 0.2 [93c 0q 0f 0s 0p], AF_SNA 0.2 [0c 0q 0f 0s 0p], AF_INET_OFFLOAD 0.2 [0c 0q 0f 0s 0p], AF_NS 0.2 [468c 0q 0f 0s 0p], AF_LAT 0.2 [0c 0q 0f 0s 0p], AF_TIPC 0.2 [76c 9q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- AF_VSOCK: Race condition -> Memory leak — hn "vsock": 18 in the two years to 2024-12, 68 since (47 of them in the last 12 months), by 17 people before and 57 since in 46 threads
- AF_ALG: Race condition -> Memory leak — hn "af_alg": 0 in the two years to 2024-12, 84 since (84 of them in the last 12 months), by 0 people before and 63 since in 30 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
