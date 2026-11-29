# Scoring: socket-address-family (Name a socket address family)

60 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 2 (3%) | 3 | 0 |
| leak | 5 (8%) | 5 | 0 |
| race | 5 (8%) | 5 | 0 |
| heisenbug | 46 (77%) | 45 | 0 |

Same tier as today: 59/60 (98%).

## Off-by-one (2)

AF_INET 4.1 [18887c 5734q 0f 0s], AF_UNIX 3.2 [2612c 53590q 0f 0s]

## Null pointer exception (2)

AF_INET6 3.0 [17513c 6334q 0f 0s], AF_OSI 0.4 [36078c 0q 0f 0s]^

## Memory leak (5)

AF_NETLINK 1.1 [564c 356q 1f 0s], AF_CAN 0.8 [0c 153q 0f 0s], AF_BLUETOOTH 0.8 [0c 20206q 0f 0s], AF_NETBIOS 0.8 [2249c 333q 0f 0s], AF_NFC 0.2 [10938c 0q 0f 0s]

## Race condition (5)

AF_ATM 0.4 [1936c 0q 0f 0s], AF_IRDA 0.3 [1817c 7q 1f 0s], AF_PPPOX 0.3 [3635c 0q 0f 0s], AF_NETGRAPH 0.2 [0c 17q 0f 0s], AF_IEEE802154 0.2 [4035c 0q 0f 0s]

## Heisenbug (46)

AF_PACKET 1.4 [0c 0q 0f 0s], AF_LINK 0.7 [0c 0q 0f 0s], AF_IPX 0.7 [1038c 0q 0f 0s], AF_BTH 0.7 [0c 0q 0f 0s], AF_NETBEUI 0.6 [0c 0q 0f 0s], AF_SYSTEM 0.6 [0c 0q 0f 0s], AF_VSOCK 0.5 [0c 0q 0f 0s], AF_APPLETALK 0.5 [1173c 0q 0f 0s], AF_ROUTE 0.4 [0c 0q 0f 0s], AF_DECnet 0.4 [387c 0q 0f 0s], AF_X25 0.3 [1454c 0q 0f 0s], AF_ALG 0.3 [0c 0q 0f 0s], AF_KEY 0.3 [0c 0q 0f 0s], AF_XDP 0.3 [0c 0q 0f 0s], AF_HYPERV 0.3 [0c 0q 0f 0s], AF_DLI 0.3 [0c 0q 0f 0s], AF_CCITT 0.3 [0c 2q 0f 0s], AF_AX25 0.3 [870c 0q 0f 0s], AF_ISDN 0.3 [0c 0q 0f 0s], AF_NDRV 0.3 [0c 0q 0f 0s], AF_ECMA 0.3 [0c 0q 0f 0s], AF_PUP 0.2 [93c 0q 0f 0s], AF_SNA 0.2 [0c 0q 0f 0s], AF_NS 0.2 [468c 0q 0f 0s], AF_LAT 0.2 [0c 0q 0f 0s], AF_TIPC 0.2 [76c 9q 0f 0s], AF_CHAOS 0.2 [0c 0q 0f 0s], AF_ATMPVC 0.2 [0c 0q 0f 0s], AF_RXRPC 0.2 [0c 0q 0f 0s], AF_ASH 0.2 [0c 0q 0f 0s], AF_RDS 0.2 [0c 0q 0f 0s], AF_SMC 0.2 [0c 0q 0f 0s], AF_LLC 0.2 [1177c 0q 0f 0s], AF_ECONET 0.2 [322c 0q 0f 0s], AF_PHONET 0.1 [0c 0q 0f 0s], AF_ROSE 0.1 [0c 0q 0f 0s], AF_ATMSVC 0.1 [0c 0q 0f 0s], AF_MCTP 0.1 [0c 0q 0f 0s], AF_NETROM 0.1 [0c 0q 0f 0s], AF_HYLINK 0.1 [0c 0q 0f 0s], AF_WANPIPE 0.1 [0c 0q 0f 0s], AF_KCM 0.1 [0c 0q 0f 0s], AF_IMPLINK 0.1 [0c 0q 0f 0s], AF_NATM 0.1 [0c 0q 0f 0s], AF_IUCV 0.1 [0c 0q 0f 0s], AF_CAIF 0.1 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
