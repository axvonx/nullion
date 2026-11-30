# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: network, protocol.

## network-protocol

397 candidates; 161 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| MAP ⚠ counts said off-by-one | 70 | 6250 | 25323 | 1.00 | leak | judge (override) | leak | — |
| Ident ⚠ counts said off-by-one | 13 | 1847 | 7127 | 0.96 | heisenbug | judge (override) | heisenbug | — |
| ForCES ⚠ counts said off-by-one | 24 | 903 | 4428 | 0.95 | heisenbug | judge (override) | heisenbug | — |
| TURN ⚠ counts said off-by-one | 23 | 348 | 5247 | 0.91 | race | judge (override) | race | — |
| Echo | 13 | 1431 | 937 | 0.87 | npe | counts | leak | — |
| AFS ⚠ counts said npe | 26 | 455 | 366 | 0.80 | race | judge (override) | race | — |
| AIM | 7 | 90 | 23348 | 0.78 | npe | counts | leak | — |
| Bluetooth | 5 | 601 | 332 | 0.73 | npe | counts | npe | — |
| ACME | 5 | 466 | 194 | 0.69 | npe | counts | leak | — |
| PPP | 16 | 104 | 205 | 0.67 | npe | counts | npe | — |
| Phonet ⚠ counts said npe | 11 | 96 | 207 | 0.65 | heisenbug | judge (override) | heisenbug | — |
| RADIUS | 0 | 146 | 868 | 0.58 | npe | counts | leak | — |
| OpenFlow | 0 | 499 | 132 | 0.56 | npe | counts | leak | — |
| DIS ⚠ counts said leak | 1 | 90 | 345 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| RPL | 0 | 451 | 88 | 0.54 | leak | counts | race | — |
| Tor | 0 | 183 | 246 | 0.54 | leak | counts | leak | — |
| PIM | 2 | 91 | 125 | 0.54 | leak | counts | leak | — |
| LEAP ⚠ counts said leak | 0 | 113 | 291 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| OLSR | 0 | 322 | 58 | 0.50 | leak | counts | race | — |
| IL ⚠ counts said leak | 0 | 120 | 178 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| SLIP | 1 | 59 | 127 | 0.49 | leak | counts | leak | — |
| Kerberos | 4 | 61 | 16 | 0.45 | leak | counts | leak | — |
| DREAM ⚠ counts said leak | 0 | 65 | 139 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| On Demand Routing ⚠ counts said leak | 0 | 198 | 26 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| SDES ⚠ counts said leak | 0 | 28 | 270 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| FLEX ⚠ counts said leak | 0 | 106 | 51 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| SRP ⚠ counts said leak | 4 | 22 | 34 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| NetFlow | 0 | 69 | 65 | 0.42 | leak | counts | leak | — |
| CBRP ⚠ counts said leak | 0 | 145 | 19 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| Gemini ⚠ counts said leak | 0 | 13 | 342 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| Modbus | 0 | 77 | 41 | 0.41 | leak | counts | leak | — |
| NDP | 0 | 69 | 40 | 0.40 | leak | counts | leak | — |
| ISDN | 2 | 169 | 2 | 0.40 | leak | counts | leak | — |
| Dynamic Source Routing ⚠ counts said leak | 0 | 71 | 37 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| Proxy Mobile IPv6 ⚠ counts said leak | 0 | 162 | 12 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| ACN ⚠ counts said leak | 0 | 67 | 36 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| IS-IS | 1 | 22 | 42 | 0.39 | leak | counts | npe | — |
| DSDV | 0 | 51 | 40 | 0.38 | leak | counts | race | — |
| J1939 ⚠ counts said leak | 24 | 10 | 2 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| Bolt ⚠ counts said leak | 0 | 39 | 51 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| RIP | 0 | 31 | 66 | 0.38 | leak | counts | npe | — |
| SPICE | 0 | 20 | 109 | 0.38 | leak | counts | race | — |
| AMT ⚠ counts said leak | 5 | 6 | 32 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| DCC | 1 | 17 | 39 | 0.37 | leak | counts | leak | — |
| X.25 | 3 | 40 | 4 | 0.36 | leak | counts | leak | — |
| VXLAN | 11 | 10 | 4 | 0.36 | leak | counts | race | — |
| Spanning Tree Protocol | 4 | 28 | 4 | 0.36 | leak | counts | leak | — |
| APRS ⚠ counts said leak | 1 | 12 | 45 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| S-MAC ⚠ counts said leak | 2 | 33 | 7 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| EMI ⚠ counts said leak | 0 | 32 | 36 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| Tsunami UDP Protocol ⚠ counts said leak | 0 | 27 | 44 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| GPSR ⚠ counts said leak | 0 | 55 | 18 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| IEEE 802.1X | 5 | 14 | 7 | 0.35 | leak | counts | leak | — |
| OAuth | 0 | 22 | 53 | 0.35 | leak | counts | npe | — |
| NETCONF ⚠ counts said leak | 1 | 43 | 8 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| SOCKS | 16 | 5 | 4 | 0.35 | leak | counts | leak | — |
| FSR ⚠ counts said leak | 0 | 18 | 51 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| ASAP ⚠ counts said leak | 0 | 31 | 25 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| LLDP | 9 | 4 | 9 | 0.34 | leak | judge | leak | — |
| ZRP ⚠ counts said leak | 0 | 55 | 10 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| Real-time Transport Protocol | 0 | 43 | 12 | 0.32 | leak | counts | leak | — |
| FIP | 1 | 6 | 39 | 0.32 | race | counts | heisenbug | — |
| DYMO | 0 | 27 | 18 | 0.32 | race | counts | heisenbug | — |
| SSI | 0 | 11 | 52 | 0.32 | race | counts | heisenbug | — |
| NLM | 0 | 21 | 22 | 0.31 | race | counts | heisenbug | — |
| DECT | 0 | 29 | 13 | 0.31 | race | counts | heisenbug | — |
| OpenID | 0 | 13 | 32 | 0.30 | race | counts | race | — |
| CCSDS | 0 | 21 | 18 | 0.30 | race | counts | heisenbug | — |
| Etch | 0 | 23 | 16 | 0.30 | race | counts | heisenbug | — |
| MOR | 0 | 8 | 47 | 0.30 | race | counts | heisenbug | — |
| Handle System | 0 | 12 | 25 | 0.29 | race | counts | heisenbug | — |
| Frame Relay ⚠ counts said race | 1 | 33 | 2 | 0.29 | npe | judge (override) | npe | — |
| WireGuard | 0 | 11 | 26 | 0.29 | race | counts | leak | — |
| RDM | 0 | 10 | 28 | 0.28 | race | counts | heisenbug | — |
| Directory Access Protocol | 0 | 69 | 2 | 0.28 | race | counts | heisenbug | — |
| DTM | 0 | 11 | 24 | 0.28 | race | counts | heisenbug | — |
| Resource Reservation Protocol | 0 | 65 | 2 | 0.28 | race | counts | leak | — |
| OCSP | 0 | 24 | 8 | 0.28 | race | counts | leak | — |
| DSI | 1 | 4 | 23 | 0.27 | race | counts | heisenbug | — |
| uTP | 3 | 7 | 4 | 0.27 | heisenbug | judge | heisenbug | — |
| SCION | 0 | 9 | 24 | 0.27 | race | counts | heisenbug | — |
| InterPlanetary File System | 0 | 7 | 31 | 0.27 | race | counts | leak | — |
| Multiprotocol Label Switching | 0 | 28 | 5 | 0.27 | race | counts | leak | — |
| Bootstrap Protocol | 0 | 18 | 9 | 0.27 | race | counts | leak | — |
| Layer 2 Tunneling Protocol | 5 | 15 | 0 | 0.26 | race | counts | leak | — |
| VRRP | 3 | 11 | 1 | 0.25 | race | counts | leak | — |
| TORA | 0 | 15 | 8 | 0.25 | race | counts | heisenbug | — |
| Password Authentication Protocol | 0 | 38 | 2 | 0.25 | race | counts | leak | — |
| RDA | 0 | 5 | 28 | 0.25 | race | counts | heisenbug | — |
| DNS over HTTPS | 0 | 5 | 27 | 0.25 | race | counts | leak | — |
| OAI-PMH | 0 | 11 | 11 | 0.25 | race | counts | heisenbug | — |
| Secure Neighbor Discovery | 0 | 27 | 3 | 0.25 | race | counts | heisenbug | — |
| Collection Tree Protocol | 0 | 22 | 4 | 0.25 | race | counts | heisenbug | — |
| Dante | 0 | 12 | 9 | 0.25 | race | counts | heisenbug | — |
| Alternating bit protocol | 0 | 12 | 9 | 0.25 | race | counts | race | — |
| CAMEL | 1 | 1 | 34 | 0.24 | race | counts | heisenbug | — |
| JXTA | 0 | 31 | 2 | 0.24 | race | counts | leak | — |
| Wireless Routing Protocol | 0 | 20 | 4 | 0.24 | race | counts | heisenbug | — |
| Universal Plug and Play | 0 | 10 | 10 | 0.24 | race | counts | leak | — |
| Syslog | 0 | 13 | 7 | 0.24 | race | counts | leak | — |
| Audio Video Bridging | 1 | 7 | 5 | 0.24 | heisenbug | judge | heisenbug | — |
| EGP | 1 | 6 | 6 | 0.24 | leak | judge | leak | — |
| EDHOC | 0 | 16 | 5 | 0.24 | race | counts | heisenbug | — |
| ControlNet | 0 | 1 | 80 | 0.24 | race | counts | heisenbug | — |
| HART | 0 | 11 | 8 | 0.24 | race | counts | leak | — |
| ODMRP | 0 | 17 | 4 | 0.23 | race | counts | heisenbug | — |
| DHCPv6 | 1 | 28 | 0 | 0.23 | race | counts | leak | — |
| Wireless Application Protocol | 0 | 23 | 2 | 0.22 | race | counts | leak | — |
| ACAP | 0 | 8 | 8 | 0.22 | heisenbug | judge | heisenbug | — |
| PNNI | 0 | 16 | 3 | 0.22 | heisenbug | counts | heisenbug | — |
| WHOIS ⚠ counts said heisenbug | 0 | 6 | 10 | 0.22 | leak | judge (override) | leak | — |
| WHOIS++ | 0 | 6 | 10 | 0.22 | heisenbug | counts | heisenbug | — |
| VPLS | 0 | 9 | 6 | 0.21 | heisenbug | judge | heisenbug | — |
| Label Distribution Protocol ⚠ counts said heisenbug | 0 | 25 | 1 | 0.21 | leak | judge (override) | leak | — |
| DCCA | 0 | 4 | 13 | 0.21 | heisenbug | counts | heisenbug | — |
| ExOR | 0 | 10 | 4 | 0.20 | heisenbug | counts | heisenbug | — |
| ICMPv6 | 1 | 5 | 3 | 0.20 | leak | judge | leak | — |
| RTP Control Protocol ⚠ counts said heisenbug | 0 | 39 | 0 | 0.20 | leak | judge (override) | leak | — |
| DECnet ⚠ counts said heisenbug | 0 | 15 | 2 | 0.20 | leak | judge (override) | leak | — |
| Z-Wave | 0 | 8 | 5 | 0.20 | leak | judge | leak | — |
| NNTP ⚠ counts said heisenbug | 0 | 11 | 3 | 0.20 | npe | judge (override) | npe | — |
| Multicast Listener Discovery | 1 | 13 | 0 | 0.19 | heisenbug | counts | heisenbug | — |
| Systems Network Architecture ⚠ counts said heisenbug | 0 | 16 | 1 | 0.19 | leak | judge (override) | leak | — |
| XNS | 0 | 7 | 4 | 0.19 | race | judge | race | — |
| MSDP | 0 | 11 | 2 | 0.19 | heisenbug | counts | heisenbug | — |
| WebDAV | 0 | 8 | 3 | 0.18 | leak | judge | leak | — |
| NetBIOS | 2 | 7 | 0 | 0.18 | leak | judge | leak | — |
| iWARP | 1 | 6 | 1 | 0.18 | heisenbug | judge | heisenbug | — |
| HSLS | 0 | 3 | 9 | 0.18 | heisenbug | judge | heisenbug | — |
| Service Location Protocol | 0 | 25 | 0 | 0.18 | heisenbug | counts | heisenbug | — |
| Generalized Multi-Protocol Label Switching | 0 | 24 | 0 | 0.18 | heisenbug | counts | heisenbug | — |
| Internet Printing Protocol ⚠ counts said heisenbug | 0 | 24 | 0 | 0.18 | leak | judge (override) | leak | — |
| SCHC | 0 | 7 | 3 | 0.18 | heisenbug | judge | heisenbug | — |
| MPLS-TP | 0 | 13 | 1 | 0.18 | heisenbug | counts | heisenbug | — |
| PFCP | 0 | 4 | 6 | 0.18 | heisenbug | judge | heisenbug | — |
| TIPC | 8 | 1 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| GUE | 0 | 1 | 18 | 0.17 | heisenbug | counts | heisenbug | — |
| Registration Data Access Protocol | 0 | 21 | 0 | 0.17 | heisenbug | counts | heisenbug | — |
| Needham–Schroeder protocol | 0 | 3 | 7 | 0.17 | heisenbug | judge | heisenbug | — |
| DICT | 0 | 2 | 10 | 0.17 | heisenbug | counts | heisenbug | — |
| Network Control Protocol | 0 | 11 | 1 | 0.17 | heisenbug | counts | race | — |
| PLIP | 8 | 0 | 1 | 0.17 | race | judge | race | — |
| APPN ⚠ counts said heisenbug | 0 | 10 | 1 | 0.16 | leak | judge (override) | leak | — |
| Trivial File Transfer Protocol | 0 | 5 | 3 | 0.16 | leak | judge | leak | — |
| EGD | 0 | 2 | 8 | 0.16 | heisenbug | judge | heisenbug | — |
| IGRP | 0 | 9 | 1 | 0.16 | race | judge | race | — |
| IEC 60870-5 | 0 | 9 | 1 | 0.16 | heisenbug | judge | heisenbug | — |
| Hybrid Wireless Mesh Protocol | 0 | 14 | 0 | 0.15 | heisenbug | counts | heisenbug | — |
| Port Control Protocol | 0 | 14 | 0 | 0.15 | heisenbug | counts | heisenbug | — |
| IGD | 0 | 1 | 10 | 0.15 | heisenbug | counts | heisenbug | — |
| Remote job entry | 0 | 7 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| Xcast | 0 | 7 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| X.32 | 0 | 1 | 9 | 0.14 | heisenbug | judge | heisenbug | — |
| Non-access stratum | 0 | 1 | 9 | 0.14 | race | judge | race | — |
| Multiple Spanning Tree Protocol | 1 | 5 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| Internet Open Trading Protocol | 0 | 12 | 0 | 0.14 | heisenbug | counts | heisenbug | — |
| LAPB | 4 | 1 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| Ethernet VPN | 0 | 4 | 2 | 0.14 | heisenbug | judge | heisenbug | — |
| X.400 | 0 | 4 | 2 | 0.14 | heisenbug | judge | heisenbug | — |
| DCOM | 0 | 4 | 2 | 0.14 | leak | judge | leak | — |
| Certificate Management Protocol | 0 | 11 | 0 | 0.14 | heisenbug | counts | heisenbug | — |
| SPDY | 0 | 2 | 4 | 0.13 | leak | judge | leak | — |
| DNS over TLS ⚠ counts said heisenbug | 0 | 0 | 18 | 0.13 | leak | judge (override) | leak | — |
| Identifier-Locator Network Protocol | 0 | 10 | 0 | 0.13 | heisenbug | counts | heisenbug | — |
| DLEP | 0 | 10 | 0 | 0.13 | heisenbug | counts | heisenbug | — |
| H.248 | 0 | 5 | 1 | 0.13 | race | judge | race | — |
| Signalling System No. 7 | 0 | 9 | 0 | 0.13 | leak | judge | leak | — |
| Sockets Direct Protocol | 0 | 9 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| VTP | 0 | 3 | 2 | 0.13 | leak | judge | leak | — |
| Web Services for Devices | 0 | 3 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| AWDL | 0 | 3 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| STOMP | 0 | 3 | 2 | 0.13 | race | judge | race | — |
| NHRP | 0 | 8 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| IP Flow Information Export | 0 | 8 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| G.hn | 0 | 8 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| KIP | 0 | 1 | 5 | 0.12 | heisenbug | judge | heisenbug | — |
| Constraint-based Routing Label Distribution Protocol | 0 | 7 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| HTTP Live Streaming | 0 | 2 | 2 | 0.11 | leak | judge | leak | — |
| XML-RPC | 0 | 2 | 2 | 0.11 | leak | judge | leak | — |
| DIXIE | 0 | 2 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| BFCP | 0 | 6 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| 3+Share | 0 | 1 | 3 | 0.10 | heisenbug | judge | heisenbug | — |
| Data-Link Switching | 0 | 5 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Asynchronous Layered Coding | 0 | 5 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Tymnet | 0 | 5 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| DCE/RPC | 1 | 0 | 2 | 0.09 | race | judge | race | — |
| L2F | 0 | 2 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Augmented tree-based routing | 0 | 2 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Next Steps in Signaling | 0 | 2 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Teredo | 0 | 2 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| DeviceNet | 0 | 2 | 1 | 0.09 | leak | judge | leak | — |
| DRDA | 0 | 2 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Internet Stream Protocol | 0 | 4 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| X.75 | 0 | 4 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| SILC | 0 | 1 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| LAN Manager | 3 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| XOT | 1 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Interlaken | 1 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Associativity-based routing | 0 | 3 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Media Resource Control Protocol | 0 | 3 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Server-based Certificate Validation Protocol | 0 | 3 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Simple Network Paging Protocol | 0 | 3 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| TACACS | 0 | 3 | 0 | 0.08 | leak | judge | leak | — |
| BICC | 0 | 3 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| RSIP | 0 | 3 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| ONVIF | 0 | 3 | 0 | 0.08 | race | judge | race | — |
| WCCP | 0 | 1 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| BGMP | 0 | 1 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| UDLD | 0 | 1 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| ANSI C12.22 | 0 | 1 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Certificate Management over CMS | 0 | 1 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Simple Certificate Enrollment Protocol | 0 | 1 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| F1AP | 0 | 1 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Real-Time Messaging Protocol | 0 | 0 | 3 | 0.06 | leak | judge | leak | — |
| CGMP | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Challenge-Handshake Authentication Protocol | 0 | 2 | 0 | 0.06 | leak | judge | leak | — |
| Internet Imaging Protocol | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Internet Protocol Control Protocol | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Link Layer Topology Discovery | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| LonTalk | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| NDMP | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| OFTP | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Point-to-Point Tunneling Protocol | 0 | 2 | 0 | 0.06 | leak | judge | leak | — |
| Proximity-1 Space Link Protocol | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Service Advertising Protocol | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Simple Gateway Monitoring Protocol | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Telenet | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| DXL | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Abiding Geocast | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| COSEM | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| ANCP | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| ENRP | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Endpoint Handlespace Redundancy Protocol | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| ONP | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| SCCP | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| CAIF | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| VRR | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| SMPP | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| IPOP | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| NTLM | 1 | 0 | 0 | 0.04 | leak | judge | leak | — |
| IEEE 1905.1 | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| H.245 | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| TBRPF | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| ATM Adaptation Layer 5 | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| ATM Adaptation Layer 2 | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Cyphal | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| DMX512 | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Digital Private Network Signalling System | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Host Monitoring Protocol | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| IBM LU6.2 | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| IPX/SPX | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Internet Storage Name Service | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Lightweight Access Point Protocol | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Line Printer Daemon protocol | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| NAT Port Mapping Protocol | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Network Virtualization using Generic Routing Encapsulation | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Network Voice Protocol | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Photuris | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Point-to-Point Protocol over Ethernet | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| QOTD | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Reverse Address Resolution Protocol | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| Session Announcement Protocol | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Simple Authentication and Security Layer | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| T.38 | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Tunnel Setup Protocol | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| CITP | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Banyan VINES | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Link Capacity Adjustment Scheme | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| File eXchange Protocol | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Tinc | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Backhaul Adaptation Protocol | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Scalable Source Routing | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| CMPP | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| CIMD | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Datakit | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| MacIP | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| TCAP | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| PAgP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cisco Inter-Switch Link ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AARP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IEEE 1722 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| H.225 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gearman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DSRFLOW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EraMobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HNAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Narada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZHLS-GF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VSRP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DTCP-IP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AES47 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AES50 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AES67 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMX192 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BatiBUS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Binkp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| C-Bus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CobraNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DNSCrypt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Audio Access Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Data Communications Message Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Distributed Universal Number Discovery ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dynamic Packet Transport ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EtherSound ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| European Home Systems Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Factory Interface Network Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fast and Secure Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICMP Router Discovery Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IF-MAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IP-HTTPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Independent Computing Architecture ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IndieAuth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Internet Protocol Device Control ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Link-Local Multicast Name Resolution ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Local Area Transport ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LocalTalk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| M3UA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MS-CHAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mapping of Airline Traffic over Internet Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Media Transfer Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microcom Networking Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft RPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Multi-Drop Bus / Internal Communication Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NISO Circulation Interchange Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NetWare Core Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NetWare Link Services Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nortel Discovery Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenWire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PARC Universal Packet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Packet Layer Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Peer Name Resolution Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Point-to-Point Protocol over ATM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Protected Extensible Authentication Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RANAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RNSAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reliable Event Logging Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reliable Internet Stream Transport ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reliable User Datagram Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Remote Audio Output Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Resilient Ethernet Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Subnetwork Dependent Convergence Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Secure Socket Tunneling Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simple Loop Prevention Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Space Communications Protocol Specifications ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Structured Stream Transport ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TCP Port Service Multiplexer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telehash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telocator Alphanumeric Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UDP-based Data Transfer Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UNIStim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UUCP ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UniPro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Universal 2nd Factor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Web Application Messaging Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WebFinger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WebNFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WebTorrent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wide Area Information Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wireless Session Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Auto-RP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cisco HDLC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gadu-Gadu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BSSAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BSSGP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HNBAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| E1AP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| E2AP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ALCAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CIGI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FastCGI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ELMI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GVCP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GVSP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Association Control Service Element ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CcTalk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Central Authentication Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cisco Compatible EXtensions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coloured Book protocols ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Content Vectoring Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Media Access Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ethernet in the first mile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FUDI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RadSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 6in4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 4in6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPNEGO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ravenna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TSIG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| T-MPLS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JetDirect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AirPrint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TZSP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pfsync ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ID-MM7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TransferJet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): LEAP (counts said leak, now heisenbug), Frame Relay (counts said race, now npe), DIS (counts said leak, now heisenbug), AFS (counts said npe, now race), Dynamic Source Routing (counts said leak, now heisenbug), DREAM (counts said leak, now heisenbug), CBRP (counts said leak, now heisenbug), FSR (counts said leak, now heisenbug), GPSR (counts said leak, now heisenbug), SRP (counts said leak, now heisenbug), ZRP (counts said leak, now heisenbug), Bolt (counts said leak, now heisenbug), DECnet (counts said heisenbug, now leak), DNS over TLS (counts said heisenbug, now leak), Gemini (counts said leak, now heisenbug), IL (counts said leak, now heisenbug), Ident (counts said off-by-one, now heisenbug), Internet Printing Protocol (counts said heisenbug, now leak), Label Distribution Protocol (counts said heisenbug, now leak), FLEX (counts said leak, now heisenbug), NETCONF (counts said leak, now heisenbug), On Demand Routing (counts said leak, now heisenbug), Proxy Mobile IPv6 (counts said leak, now heisenbug), RTP Control Protocol (counts said heisenbug, now leak), SDES (counts said leak, now heisenbug), Systems Network Architecture (counts said heisenbug, now leak), Tsunami UDP Protocol (counts said leak, now heisenbug), WHOIS (counts said heisenbug, now leak), Phonet (counts said npe, now heisenbug), J1939 (counts said leak, now heisenbug), MAP (counts said off-by-one, now leak), ForCES (counts said off-by-one, now heisenbug), APRS (counts said leak, now heisenbug), ACN (counts said leak, now heisenbug), AMT (counts said leak, now heisenbug), ASAP (counts said leak, now heisenbug), EMI (counts said leak, now heisenbug), APPN (counts said heisenbug, now leak), TURN (counts said off-by-one, now race), NNTP (counts said heisenbug, now npe), S-MAC (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: 6lowpan, 9p, afp, agentx, ajp, amqp, aodv, appletalk, arcnet, arp, art-net, asterix, ata over ethernet, atm, ax.25, ayiya, b.a.t.m.a.n., babel, bacnet, banana, beep, bfd, bgp, bier, bitcoin protocol, bittorrent, bjnp, bmp, bpsec, bundle protocol version 7, canopen, capwap, carp, ccsds file delivery protocol, cdp, chaosnet, chargen, clnp, cmip, coap, common industrial protocol, cops, data center bridging exchange, daytime, dccp, dhcp, diameter, discard, dnp3, dns, docsis, doip, dtls, dvmrp, dynamic trunking protocol, eap, eapol, ecpri, edonkey, eigrp, es-is, etherip, ethernet, ethernet powerlink, ethernet/ip, fcip, fcoe, fddi, fibre channel protocol, finger, fix, flexray, flip, fmtp, ftam, ftp, fuse protocol, garp multicast registration protocol, garp vlan registration protocol, gelf, generic framing procedure, geneve, giop, glbp, gnutella, goose, gopher, gquic, gre, grpc, gtp, h.323, hart-ip, high-availability seamless redundancy, high-speed secs message service, hip, hislip, hl7, hpfeeds, hsrp, http, http/2, http/3, hyperscsi, i2c, iax2, icap, icmp, iec 60870-5-104, ieee 802.11, ieee 802.15.4, ifcp, igmp, imap, inter-access point protocol, inter-domain routing protocol, internet cache protocol, ip, ipsec, ipv6, irc, isobus, l2cap, ldap, mqtt, mrp, nc-si, netlink, nfs, ntp, ospf, pop3, prp, ptp, quic, rdp, rfb, rxrpc, sctp, sip, smb, smbus, smtp, snmp, spi, ssh, tcp, telnet, tls, totem single ring protocol, udp, usb/ip, witness protocol, xmpp, xtp, zmodem

## Re-source report

2026-11-30 16:40 UTC, scripts/bank/resource.py (pipeline v1, 567a81a). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 156 -> 184 (28 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 56): 33 -> 42 playable. Still missed (no source names them; add by hand if they belong): SPX, NNTP, TFTP, Kerberos, RADIUS, WebSocket, PPPoE, SLIP, HDLC, Frame Relay, RIP, SNA, NetBEUI, VINES.
- Precision on added answers: 10/10 members; tier questionable: IPX/SPX.
- Sources added to the plan: Category:Routing protocols, refs/wikipedia-lists/Lists_of_network_protocols.links.txt. Note: owner fix after a failed precision gate: dropped Category:Network protocols (too broad) and the Main sources it anchored.
- Cost: 21 calls, 165,277 tokens in, 300,693 out; 863 s wall (scope 17s, memory 31s, sources 2s, pipeline 536s, promote 3s, names 251s, precision 23s).

### Added, by tier

- **Null pointer exception** (10): NetBIOS, RTP, SOCKS, IPX, PPP, Bluetooth, X.25, LocalTalk, MPLS, IPX/SPX
- **Memory leak** (11): NETCONF, IS-IS, L2TP, ISDN, CHAP, PAgP, VTP, WireGuard, VXLAN, NetWare Core Protocol, TCAP
- **Race condition** (5): TransferJet, L2F, VRRP, DECnet, Xerox Network Systems (XNS)
- **Heisenbug** (2): TIPC, IL
