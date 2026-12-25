# Scoring: dns-record-type (Name a DNS record type)

93 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 8 (9%) | 9 | 0 |
| leak | 6 (6%) | 5 | 0 |
| race | 4 (4%) | 4 | 0 |
| heisenbug | 73 (78%) | 73 | 0 |

Same tier as today: 92/93 (99%).

## Off-by-one (2)

A 5.4 [0c 269q 0f 0s 0p], CNAME 4.5 [3802c 1740q 0f 0s 249p]

## Null pointer exception (8)

MX 4.3 [1166c 1002q 0f 0s 121p], TXT 3.8 [1270c 1589q 0f 0s 109p], NS 3.3 [0c 1027q 0f 0s 41p], PTR 3.1 [0c 56873q 0f 0s 27p], AAAA 3.1 [0c 0q 1f 0s 210p], SPF 2.7 [16543c 1515q 0f 0s 31p], SOA 2.7 [1531c 1996q 0f 0s 13p], SRV 2.6 [1628c 489q 1f 0s 43p]

## Memory leak (6)

HTTPS 1.6 [36764c 28890q 0f 0s 29p], TLSA 0.9 [6729c 13q 0f 0s 35p], LOC 0.9 [128c 12647q 0f 0s 0p], URI 0.7 [0c 6238q 0f 0s 0p], IPN 0.7 [0c 2729q 0f 0s 0p], EUI48 0.2 [0c 2001q 0f 0s 2p]

## Race condition (4)

CAA 1.4 [1481c 11q 0f 0s 40p], SSHFP 0.9 [531c 0q 4f 0s 23p], SVCB 0.9 [0c 0q 0f 0s 22p], DS 0.7 [0c 0q 0f 0s 18p]

## Heisenbug (73)

DNSKEY 1.6 [0c 0q 0f 0s 13p], NAPTR 1.1 [340c 0q 0f 0s 3p], ATMA 1.1 [0c 0q 0f 0s 0p], RESINFO 1.1 [0c 0q 0f 0s 0p], DOA 1.0 [0c 0q 0f 0s 0p], HHIT 1.0 [0c 0q 0f 0s 0p], TALINK 1.0 [0c 0q 0f 0s 0p], DSYNC 0.9 [0c 0q 0f 0s 0p], RRSIG 0.9 [0c 0q 0f 0s 12p], HIP 0.9 [0c 0q 0f 0s 0p], KEY 0.9 [0c 0q 0f 0s 0p], DNAME 0.9 [0c 0q 0f 0s 0p], HINFO 0.8 [0c 0q 3f 0s 1p], TSIG 0.8 [329c 0q 0f 0s 9p], RP 0.8 [0c 0q 0f 0s 0p], NSEC 0.8 [0c 0q 0f 0s 0p], OPT 0.8 [0c 0q 0f 0s 0p], LP 0.8 [0c 0q 0f 0s 2p], L32 0.7 [0c 0q 0f 0s 0p], ISDN 0.7 [0c 6q 0f 0s 0p], KX 0.7 [0c 0q 0f 0s 0p], CSYNC 0.7 [0c 0q 0f 0s 0p], SINK 0.6 [0c 0q 4f 0s 0p], OPENPGPKEY 0.6 [0c 0q 0f 0s 1p], MINFO 0.6 [0c 0q 0f 0s 0p], UID 0.6 [0c 0q 0f 0s 0p], L64 0.6 [0c 0q 0f 0s 0p], RT 0.6 [0c 0q 0f 0s 0p], CDNSKEY 0.6 [0c 0q 0f 0s 1p], MB 0.6 [0c 0q 0f 0s 0p], A6 0.6 [0c 0q 0f 0s 1p], NIMLOC 0.5 [0c 0q 0f 0s 0p], CERT 0.5 [0c 0q 1f 0s 0p], MR 0.5 [0c 0q 0f 0s 0p], SIG 0.5 [0c 0q 0f 0s 0p], SMIMEA 0.5 [0c 0q 0f 0s 1p], NXT 0.5 [0c 0q 0f 0s 0p], IPSECKEY 0.5 [0c 0q 0f 0s 0p], DELEG 0.5 [0c 0q 0f 0s 0p], TKEY 0.5 [0c 0q 0f 0s 15p], NSEC3 0.5 [0c 0q 0f 0s 13p], EID 0.5 [0c 0q 0f 0s 0p], BRID 0.5 [0c 0q 0f 0s 0p], DHCID 0.5 [0c 0q 0f 0s 0p], GID 0.4 [0c 0q 0f 0s 0p], UINFO 0.4 [0c 0q 0f 0s 0p], WKS 0.4 [0c 0q 0f 0s 0p], MD 0.4 [0c 0q 0f 0s 1p], NSAP 0.4 [0c 0q 0f 0s 0p], AFSDB 0.4 [0c 0q 0f 0s 0p], UNSPEC 0.4 [0c 0q 0f 0s 0p], DLV 0.4 [0c 0q 0f 0s 0p], RKEY 0.3 [0c 0q 0f 0s 0p], NBSTAT 0.3 [0c 0q 0f 0s 0p], EUI64 0.3 [0c 0q 0f 0s 0p], ZONEMD 0.3 [0c 0q 0f 0s 2p], X25 0.3 [0c 0q 0f 0s 0p], NB 0.3 [0c 0q 0f 0s 0p], AMTRELAY 0.3 [0c 0q 0f 0s 0p], WALLET 0.3 [0c 0q 1f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
