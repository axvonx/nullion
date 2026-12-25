# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: network, protocol.

## network-protocol

356 candidates; 164 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| WAIS ⚠ counts said off-by-one | 75 | 2304 | 19749 | 1.00 | leak | judge (override) | leak | — |
| AFS ⚠ counts said off-by-one | 26 | 455 | 366 | 0.95 | race | judge (override) | race | — |
| AIM | 7 | 90 | 23348 | 0.86 | npe | counts | leak | — |
| Phonet ⚠ counts said npe | 11 | 96 | 207 | 0.81 | heisenbug | judge (override) | heisenbug | — |
| RADIUS | 0 | 146 | 868 | 0.73 | npe | counts | leak | — |
| OpenFlow | 0 | 499 | 132 | 0.69 | npe | counts | leak | — |
| PIM | 2 | 91 | 125 | 0.67 | npe | counts | leak | — |
| RPL ⚠ counts said npe | 0 | 451 | 88 | 0.66 | race | judge (override) | race | — |
| LEAP ⚠ counts said npe | 0 | 113 | 291 | 0.64 | race | judge (override) | race | — |
| DSR ⚠ counts said npe | 0 | 183 | 145 | 0.64 | race | judge (override) | race | — |
| OLSR ⚠ counts said npe | 0 | 322 | 58 | 0.62 | race | judge (override) | race | — |
| ABR ⚠ counts said npe | 0 | 142 | 98 | 0.60 | heisenbug | judge (override) | heisenbug | — |
| DASH | 0 | 131 | 104 | 0.59 | npe | counts | leak | — |
| Kerberos | 4 | 61 | 16 | 0.57 | npe | counts | leak | — |
| DREAM ⚠ counts said npe | 0 | 65 | 139 | 0.57 | heisenbug | judge (override) | heisenbug | — |
| ATR ⚠ counts said leak | 1 | 42 | 65 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| SRP ⚠ counts said leak | 4 | 22 | 34 | 0.54 | heisenbug | judge (override) | heisenbug | — |
| NetFlow | 0 | 69 | 65 | 0.53 | leak | counts | leak | — |
| Gemini ⚠ counts said leak | 0 | 13 | 342 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| Modbus | 0 | 77 | 41 | 0.51 | leak | counts | leak | — |
| Ident protocol | 0 | 82 | 37 | 0.50 | leak | counts | race | — |
| CBRP ⚠ counts said leak | 0 | 145 | 19 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| SSR ⚠ counts said leak | 1 | 18 | 65 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| Proxy Mobile IPv6 ⚠ counts said leak | 0 | 162 | 12 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| IDP ⚠ counts said leak | 1 | 21 | 41 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| AMT ⚠ counts said leak | 5 | 6 | 32 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| DSDV | 0 | 51 | 40 | 0.48 | leak | counts | race | — |
| RIP | 0 | 31 | 66 | 0.47 | leak | counts | npe | — |
| Bolt ⚠ counts said leak | 0 | 39 | 51 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| APRS | 1 | 12 | 45 | 0.45 | leak | counts | race | — |
| CTP ⚠ counts said leak | 0 | 36 | 34 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| Spanning Tree Protocol | 4 | 28 | 4 | 0.44 | leak | counts | leak | — |
| IEEE 802.1X | 5 | 14 | 7 | 0.44 | leak | counts | leak | — |
| Tsunami UDP Protocol ⚠ counts said leak | 0 | 27 | 44 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| EMI ⚠ counts said leak | 0 | 32 | 36 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| OAuth | 0 | 22 | 53 | 0.44 | leak | counts | leak | — |
| AVB | 1 | 43 | 9 | 0.44 | leak | counts | leak | — |
| FSR ⚠ counts said leak | 0 | 18 | 51 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| GPSR ⚠ counts said leak | 0 | 46 | 16 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| ASAP ⚠ counts said leak | 0 | 31 | 25 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| LCAS ⚠ counts said leak | 0 | 13 | 59 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| ZRP ⚠ counts said leak | 0 | 55 | 10 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| FIP ⚠ counts said leak | 1 | 6 | 39 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| DYMO ⚠ counts said leak | 0 | 27 | 18 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| Neighbor Discovery Protocol | 0 | 64 | 6 | 0.39 | leak | counts | leak | — |
| NLM ⚠ counts said leak | 0 | 21 | 22 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| OpenID | 0 | 13 | 32 | 0.38 | leak | counts | leak | — |
| Etch ⚠ counts said leak | 0 | 23 | 16 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| MOR ⚠ counts said leak | 0 | 8 | 47 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| Handle System ⚠ counts said leak | 0 | 12 | 25 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| Fibre Channel | 2 | 33 | 1 | 0.36 | leak | counts | race | — |
| Frame Relay | 1 | 33 | 2 | 0.35 | leak | counts | leak | — |
| RDM ⚠ counts said leak | 0 | 9 | 28 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| uTP | 3 | 7 | 4 | 0.34 | race | judge | race | — |
| Directory Access Protocol ⚠ counts said leak | 0 | 69 | 2 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| InterPlanetary File System | 0 | 7 | 31 | 0.34 | leak | counts | race | — |
| Resource Reservation Protocol | 0 | 65 | 2 | 0.34 | leak | counts | leak | — |
| Bootstrap Protocol | 0 | 18 | 9 | 0.33 | leak | counts | leak | — |
| DNS over HTTPS | 0 | 5 | 27 | 0.31 | race | counts | leak | — |
| ALC | 0 | 8 | 16 | 0.31 | race | counts | heisenbug | — |
| TORA | 0 | 15 | 8 | 0.31 | race | counts | heisenbug | — |
| Open Archives Initiative Protocol for Metadata Harvesting | 0 | 11 | 11 | 0.31 | race | counts | heisenbug | — |
| ControlNet | 0 | 1 | 80 | 0.31 | race | counts | heisenbug | — |
| WRP | 0 | 20 | 5 | 0.30 | race | counts | heisenbug | — |
| Password Authentication Protocol | 0 | 38 | 2 | 0.30 | race | counts | leak | — |
| Online Certificate Status Protocol | 0 | 17 | 6 | 0.30 | race | counts | leak | — |
| Dante | 0 | 12 | 9 | 0.30 | race | counts | heisenbug | — |
| Alternating bit protocol | 0 | 12 | 9 | 0.30 | race | counts | heisenbug | — |
| Secure Neighbor Discovery | 0 | 27 | 3 | 0.30 | race | counts | heisenbug | — |
| Universal Plug and Play | 0 | 10 | 10 | 0.30 | race | counts | leak | — |
| EGP | 1 | 6 | 6 | 0.30 | leak | judge | leak | — |
| Syslog | 0 | 13 | 7 | 0.30 | race | counts | leak | — |
| JXTA | 0 | 31 | 2 | 0.29 | race | counts | heisenbug | — |
| EDHOC | 0 | 16 | 5 | 0.29 | race | counts | heisenbug | — |
| SAE J1939 | 3 | 7 | 1 | 0.29 | heisenbug | judge | heisenbug | — |
| ODMRP | 0 | 17 | 4 | 0.28 | race | counts | heisenbug | — |
| DHCPv6 ⚠ counts said race | 1 | 28 | 0 | 0.28 | npe | judge (override) | npe | — |
| ACAP | 0 | 8 | 8 | 0.27 | heisenbug | judge | heisenbug | — |
| Wireless Application Protocol | 0 | 23 | 2 | 0.27 | race | counts | leak | — |
| WHOIS | 0 | 6 | 10 | 0.27 | race | counts | leak | — |
| WHOIS++ | 0 | 6 | 10 | 0.27 | race | counts | heisenbug | — |
| PNNI | 0 | 16 | 3 | 0.27 | race | counts | race | — |
| VPLS | 0 | 9 | 6 | 0.27 | race | judge | race | — |
| L2TPv3 | 4 | 7 | 0 | 0.27 | heisenbug | judge | heisenbug | — |
| BAP | 0 | 5 | 11 | 0.26 | race | counts | heisenbug | — |
| ICMPv6 | 1 | 5 | 3 | 0.25 | leak | judge | leak | — |
| Label Distribution Protocol | 0 | 25 | 1 | 0.25 | race | counts | leak | — |
| ExOR | 0 | 10 | 4 | 0.25 | race | counts | heisenbug | — |
| Z-Wave | 0 | 8 | 5 | 0.25 | leak | judge | leak | — |
| VMPS | 0 | 6 | 6 | 0.24 | heisenbug | judge | heisenbug | — |
| RTP Control Protocol | 0 | 39 | 0 | 0.24 | race | counts | leak | — |
| Multicast Listener Discovery | 1 | 13 | 0 | 0.23 | race | counts | heisenbug | — |
| MSDP | 0 | 11 | 2 | 0.23 | race | counts | race | — |
| HSLS | 0 | 3 | 9 | 0.23 | heisenbug | judge | heisenbug | — |
| Systems Network Architecture | 0 | 16 | 1 | 0.23 | race | counts | leak | — |
| WebDAV | 0 | 8 | 3 | 0.23 | leak | judge | leak | — |
| IWARP | 1 | 6 | 1 | 0.22 | heisenbug | judge | heisenbug | — |
| PFCP | 0 | 4 | 6 | 0.22 | heisenbug | judge | heisenbug | — |
| Needham–Schroeder protocol | 0 | 3 | 7 | 0.21 | heisenbug | judge | heisenbug | — |
| MPLS-TP | 0 | 13 | 1 | 0.21 | heisenbug | counts | heisenbug | — |
| Service Location Protocol | 0 | 25 | 0 | 0.21 | heisenbug | counts | heisenbug | — |
| Generalized Multi-Protocol Label Switching | 0 | 24 | 0 | 0.21 | heisenbug | counts | heisenbug | — |
| Internet Printing Protocol ⚠ counts said heisenbug | 0 | 24 | 0 | 0.21 | leak | judge (override) | leak | — |
| ACSE | 0 | 6 | 3 | 0.21 | heisenbug | judge | heisenbug | — |
| Network Control Protocol | 0 | 11 | 1 | 0.20 | heisenbug | counts | heisenbug | — |
| Registration Data Access Protocol | 0 | 21 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| EGD | 0 | 2 | 8 | 0.20 | heisenbug | judge | heisenbug | — |
| Echo (communications protocol) | 0 | 5 | 3 | 0.20 | leak | judge | leak | — |
| Trivial File Transfer Protocol | 0 | 5 | 3 | 0.20 | leak | judge | leak | — |
| Yahalom | 0 | 6 | 2 | 0.19 | heisenbug | judge | heisenbug | — |
| IGRP | 0 | 9 | 1 | 0.19 | race | judge | race | — |
| IEC 60870-5 | 0 | 9 | 1 | 0.19 | heisenbug | judge | heisenbug | — |
| DICT | 0 | 1 | 10 | 0.19 | heisenbug | counts | heisenbug | — |
| SASL | 0 | 3 | 4 | 0.19 | heisenbug | judge | heisenbug | — |
| X.32 | 0 | 1 | 9 | 0.18 | heisenbug | judge | heisenbug | — |
| Hybrid Wireless Mesh Protocol | 0 | 14 | 0 | 0.18 | heisenbug | counts | heisenbug | — |
| Port Control Protocol | 0 | 14 | 0 | 0.18 | heisenbug | counts | heisenbug | — |
| Xcast | 0 | 7 | 1 | 0.18 | heisenbug | judge | heisenbug | — |
| Remote Job Entry | 0 | 7 | 1 | 0.18 | heisenbug | judge | heisenbug | — |
| LAPB | 4 | 1 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| DNS over TLS ⚠ counts said heisenbug | 0 | 0 | 18 | 0.17 | leak | judge (override) | leak | — |
| Multiple Spanning Tree Protocol | 1 | 5 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| Static Context Header Compression | 0 | 3 | 3 | 0.17 | heisenbug | judge | heisenbug | — |
| Ethernet VPN | 0 | 4 | 2 | 0.17 | heisenbug | judge | heisenbug | — |
| X.400 | 0 | 4 | 2 | 0.17 | heisenbug | judge | heisenbug | — |
| Internet Open Trading Protocol | 0 | 12 | 0 | 0.17 | heisenbug | counts | heisenbug | — |
| SPDY | 0 | 2 | 4 | 0.17 | leak | judge | leak | — |
| Certificate Management Protocol | 0 | 11 | 0 | 0.16 | heisenbug | counts | race | — |
| DLEP | 0 | 10 | 0 | 0.16 | heisenbug | counts | heisenbug | — |
| Identifier-Locator Network Protocol | 0 | 10 | 0 | 0.16 | heisenbug | counts | heisenbug | — |
| DCOM | 0 | 3 | 2 | 0.16 | leak | judge | leak | — |
| Devices Profile for Web Services | 0 | 3 | 2 | 0.16 | heisenbug | judge | heisenbug | — |
| AWDL | 0 | 3 | 2 | 0.16 | race | judge | race | — |
| KIP | 0 | 1 | 5 | 0.15 | heisenbug | judge | heisenbug | — |
| Signalling System No. 7 | 0 | 9 | 0 | 0.15 | leak | judge | leak | — |
| Sockets Direct Protocol | 0 | 9 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| NHRP | 0 | 8 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| IP Flow Information Export | 0 | 8 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| G.hn | 0 | 8 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| HTTP Live Streaming | 0 | 2 | 2 | 0.14 | leak | judge | leak | — |
| XML-RPC | 0 | 2 | 2 | 0.14 | leak | judge | leak | — |
| DIXIE | 0 | 2 | 2 | 0.14 | heisenbug | judge | heisenbug | — |
| Constraint-based Routing Label Distribution Protocol | 0 | 7 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| Otway–Rees protocol | 0 | 7 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| SCVP | 0 | 3 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| DCE/RPC | 1 | 0 | 2 | 0.12 | race | judge | race | — |
| DLSw | 0 | 5 | 0 | 0.12 | race | judge | race | — |
| Tymnet | 0 | 5 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| Next Steps in Signaling | 0 | 2 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| Teredo tunneling | 0 | 2 | 1 | 0.11 | race | judge | race | — |
| DRDA | 0 | 2 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| SILC | 0 | 1 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| Internet Stream Protocol | 0 | 4 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| X.75 | 0 | 4 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| XOT | 1 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| X11 | 1 | 0 | 1 | 0.10 | leak | judge | leak | — |
| TACACS | 0 | 3 | 0 | 0.09 | leak | judge | leak | — |
| Media Resource Control Protocol | 0 | 3 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Service Advertising Protocol | 0 | 3 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Simple Network Paging Protocol | 0 | 3 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| GDB remote serial protocol | 2 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| UDLD | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| WCCP | 0 | 1 | 1 | 0.09 | race | judge | race | — |
| BGMP | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| F1AP | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Certificate Management over CMS | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Remote Database Access | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Simple Certificate Enrollment Protocol | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| H.248 | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Real-Time Messaging Protocol | 0 | 0 | 3 | 0.08 | leak | judge | leak | — |
| Internet Imaging Protocol | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Internet Protocol Control Protocol | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Link Layer Topology Discovery | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| LonTalk | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| NDMP | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| OFTP | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Point-to-Point Tunneling Protocol | 0 | 2 | 0 | 0.07 | leak | judge | leak | — |
| Simple Gateway Monitoring Protocol | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| ANCP | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| ZHLS | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| CGMP | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Endpoint Handlespace Redundancy Protocol | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Message Send Protocol | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Provider Backbone Bridge Traffic Engineering | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| ONP | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| SCCP | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| IPOP | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| VRR | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| CAIF | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| NTLM | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| Parallel Line Internet Protocol | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| SNDCP | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| H.245 | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| IEEE 1905.1 | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| TBRPF | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| ATM Adaptation Layer 2 | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Bearer-Independent Call Control | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Cyphal | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| DMX512 | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Digital Private Network Signalling System | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Host Monitoring Protocol | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Internet Storage Name Service | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Lightweight Access Point Protocol | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Line Printer Daemon protocol | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Network Voice Protocol | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Network Virtualization using Generic Routing Encapsulation | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Photuris | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Point-to-Point Protocol over Ethernet | 0 | 1 | 0 | 0.05 | npe | judge | npe | — |
| QOTD | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Realm-Specific IP | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Reverse Address Resolution Protocol | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Tunnel Setup Protocol | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| CITP | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| AAL5 | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Banyan VINES | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| NAT Port Mapping Protocol | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Sensor Media Access Control | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| T.38 | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| X.PC | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| IGAP | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| tinc | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| CIMD | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Datakit | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| MacIP | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Reliable Datagram Sockets | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| CMPP | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| HICP | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| RFCOMM | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Web Services for Devices | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| AARP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cisco HDLC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ELMI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FastCGI ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gadu-Gadu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gearman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| H.225 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IEEE 1722 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cisco Inter-Switch Link ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Narada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VSRP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HNAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DSRFLOW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| E1AP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| E2AP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AES50 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AES67 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMX192 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Automatic Certificate Management Environment ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BSSGP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BatiBUS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CcTalk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Central Authentication Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CobraNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coloured Book protocols ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DNSCrypt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Audio Access Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Data Communications Message Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Discovery and Launch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dynamic Packet Transport ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dynamic synchronous transfer mode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EtherSound ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| European Home Systems Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Factory Interface Network Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fast and Secure Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Highway Addressable Remote Transducer Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IBM LU6.2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICMP Router Discovery Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Independent Computing Architecture ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IndieAuth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Internet Gateway Device Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Internet Protocol Device Control ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Local Area Transport ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| M3UA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MS-CHAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microcom Networking Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft RPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motorola FLEX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NISO Circulation Interchange Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NetWare Link Services Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nortel Discovery Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenWire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Packet Layer Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Peer Name Resolution Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Point-to-Point Protocol over ATM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Portmap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Protected Extensible Authentication Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Proximity-1 Space Link Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RANAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RNSAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RadSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reliable Event Logging Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reliable Internet Stream Transport ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reliable User Datagram Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Remote Audio Output Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Resilient Ethernet Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPNEGO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Secure Socket Tunneling Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Serial Line Internet Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Short Message Peer-to-Peer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Space Communications Protocol Specifications ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Streaming Text Oriented Messaging Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Structured Stream Transport ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Systat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| T-MPLS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TCP Port Service Multiplexer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telehash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telocator Alphanumeric Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UDP-based Data Transfer Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UUCP ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UniPro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Universal 2nd Factor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Virtual Interface Adapter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WebFinger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wide Mouth Frog protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wireless Session Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AppleMIDI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Auto-RP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CIGI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CredSSP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HiQnet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| HNBAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HSFZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DTCP-IP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 6in4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Binkp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| C-Bus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clearinghouse for Networked Information Discovery and Retrieval ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Content Vectoring Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| D54 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Distributed Overlay Virtual Ethernet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Distributed Universal Number Discovery ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FUDI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| High Efficiency Streaming Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Advanced Peer-to-Peer Networking ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Advanced Program-to-Program Communication ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IEC 61883 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IF-MAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JetDirect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Link-Local Multicast Name Resolution ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mapping of Airline Traffic over Internet Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Media Transfer Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NetBIOS over TCP/IP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Overlay transport virtualization ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PARC Universal Packet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Peer Distributed Transfer Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simple Loop Prevention Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simple Sensor Interface protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TZSP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UNIStim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Verse protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WebNFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IP-HTTPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSH File Transfer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WAMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VLACP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): DSR (counts said npe, now race), DYMO (counts said leak, now heisenbug), Etch (counts said leak, now heisenbug), LEAP (counts said npe, now race), OLSR (counts said npe, now race), SRP (counts said leak, now heisenbug), ZRP (counts said leak, now heisenbug), CBRP (counts said leak, now heisenbug), CTP (counts said leak, now heisenbug), DREAM (counts said npe, now heisenbug), FSR (counts said leak, now heisenbug), GPSR (counts said leak, now heisenbug), RPL (counts said npe, now race), Bolt (counts said leak, now heisenbug), DNS over TLS (counts said heisenbug, now leak), Directory Access Protocol (counts said leak, now heisenbug), Gemini (counts said leak, now heisenbug), Handle System (counts said leak, now heisenbug), Internet Printing Protocol (counts said heisenbug, now leak), RDM (counts said leak, now heisenbug), Tsunami UDP Protocol (counts said leak, now heisenbug), NLM (counts said leak, now heisenbug), AFS (counts said off-by-one, now race), AMT (counts said leak, now heisenbug), FIP (counts said leak, now heisenbug), IDP (counts said leak, now heisenbug), SSR (counts said leak, now heisenbug), ABR (counts said npe, now heisenbug), ATR (counts said leak, now heisenbug), MOR (counts said leak, now heisenbug), ASAP (counts said leak, now heisenbug), DHCPv6 (counts said race, now npe), EMI (counts said leak, now heisenbug), Proxy Mobile IPv6 (counts said leak, now heisenbug), WAIS (counts said off-by-one, now leak), Phonet (counts said npe, now heisenbug), LCAS (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: 6lowpan, 9p, afp, agentx, ajp, amqp, aodv, appletalk, arcnet, arp, art-net, asterix, ata over ethernet, atm, ax.25, ayiya, b.a.t.m.a.n., babel, bacnet, banana, beep, bfd, bgp, bier, bitcoin protocol, bittorrent, bjnp, bluetooth, bmp, bpsec, bundle protocol version 7, canopen, capwap, carp, ccsds file delivery protocol, cdp, chaosnet, chap, chargen, clnp, cmip, coap, common industrial protocol, cops, data center bridging exchange, daytime, dccp, decnet, dhcp, diameter, discard, dnp3, dns, docsis, doip, dtls, dvmrp, dynamic trunking protocol, eap, eapol, ecpri, edonkey, eigrp, es-is, etherip, ethernet, ethernet powerlink, ethernet/ip, fcip, fcoe, fddi, fibre channel protocol, finger, fix, flexray, flip, fmtp, ftam, ftp, fuse protocol, garp multicast registration protocol, garp vlan registration protocol, gelf, generic framing procedure, geneve, giop, glbp, gnutella, goose, gopher, gquic, gre, grpc, gtp, h.323, hart-ip, high-availability seamless redundancy, high-speed secs message service, hip, hislip, hl7, hpfeeds, hsrp, http, http/2, http/3, hyperscsi, i2c, iax2, icap, icmp, iec 60870-5-104, ieee 802.11, ieee 802.15.4, ifcp, igmp, il, imap, inter-access point protocol, inter-domain routing protocol, internet cache protocol, ip, ipsec, ipv6, ipx, ipx/spx, irc, is-is, isdn, isobus, l2cap, l2f, l2tp, ldap, localtalk, mpls, mqtt, mrp, nc-si, netbios, netconf, netlink, netware core protocol, nfs, ntp, ospf, pagp, pop3, ppp, prp, ptp, quic, rdp, rfb, rtp, rxrpc, sctp, sip, smb, smbus, smtp, snmp, socks, spi, ssh, tcap, tcp, telnet, tipc, tls, totem single ring protocol, transferjet, udp, usb/ip, vrrp, vtp, vxlan, wireguard, witness protocol, x.25, xerox network systems (xns), xmpp, xtp, zmodem

## Re-source report

2026-11-30 17:58 UTC, scripts/bank/resource.py (pipeline v1, 954dd0f+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 184 -> 524 (340 added). Scope: existing.
- Head recall (probe of 61): 35 -> 46 playable. Still missed (no source names them; add by hand if they belong): MPTCP, UDP-Lite, NETBLT, VMTP, TP4, NNTP, HDLC, SLIP, Token Ring, RIP, OSPFv3, HELLO, NetBEUI, Econet, MOP.
- Precision on added answers: 10/10 members.
- Sources added to the plan: Category:Tunneling protocols.
- Cost: 17 calls, 145,616 tokens in, 239,282 out; 576 s wall (memory 36s, sources 4s, pipeline 398s, promote 2s, names 125s, precision 11s).

### Added, by tier

- **Null pointer exception** (9): PPTP, AIM, PIM, Kerberos, OpenFlow, RADIUS, ICQ, DHCPv6, DASH
- **Memory leak** (42): SMPP, PPPoE, RTCP, DCOM, DSDV, NetFlow, TACACS, EGP, Automatic Certificate Management Environment, Bootstrap Protocol, DNS over TLS, Echo (communications protocol), Frame Relay, HTTP Live Streaming, Highway Addressable Remote Transducer Protocol, ICMPv6, Internet Printing Protocol, Line Printer Daemon protocol, Modbus, NTLM, OAuth, OpenID, Real-Time Messaging Protocol, Resource Reservation Protocol, Reverse Address Resolution Protocol, Signalling System No. 7, Streaming Text Oriented Messaging Protocol, Trivial File Transfer Protocol, UUCP, WebDAV, XML-RPC, Z-Wave, APRS, Fibre Channel, AAL5, AVB, Banyan VINES, IEEE 802.1X, Ident protocol, InterPlanetary File System, SPDY, WAIS
- **Race condition** (47): AARP, DCE/RPC, DLSw, DSR, FastCGI, H.225, H.245, IGRP, Cisco Inter-Switch Link, LEAP, MSDP, ODMRP, OLSR, PNNI, TORA, uTP, WCCP, WRP, BAP, ExOR, RPL, ControlNet, DNS over HTTPS, Dante, JXTA, Label Distribution Protocol, Multicast Listener Discovery, Online Certificate Status Protocol, Open Archives Initiative Protocol for Metadata Harvesting, Secure Neighbor Discovery, Systems Network Architecture, Teredo tunneling, Universal Plug and Play, WHOIS, WHOIS++, Wireless Application Protocol, AFS, AWDL, EDHOC, Alternating bit protocol, ALC, IBM Advanced Peer-to-Peer Networking, IBM Advanced Program-to-Program Communication, Link-Local Multicast Name Resolution, VPLS, Syslog, WAMP
- **Heisenbug** (242): PLIP, DLEP, DYMO, ELMI, Etch, Gadu-Gadu, Gearman, IEEE 1722, IGAP, Narada, NHRP, ONP, SRP, TBRPF, tinc, UDLD, VMPS, VSRP, ZRP, BGMP, CBRP, CTP, DREAM, FSR, GPSR, HSLS, HNAP, DSRFLOW, F1AP, E1AP, E2AP, AES50, AES67, ATM Adaptation Layer 2, AMX192, BSSGP, BatiBUS, Bearer-Independent Call Control, Bolt, CIMD, CcTalk, Central Authentication Service, Certificate Management Protocol, Certificate Management over CMS, CobraNet, Coloured Book protocols, Constraint-based Routing Label Distribution Protocol, Cyphal, DMX512, DNSCrypt, Datakit, Devices Profile for Web Services, Digital Audio Access Protocol, Digital Data Communications Message Protocol, Digital Private Network Signalling System, Directory Access Protocol, Discovery and Launch, Dynamic Packet Transport, Dynamic synchronous transfer mode, EtherSound, Ethernet VPN, European Home Systems Protocol, Factory Interface Network Service, Fast and Secure Protocol, Gemini, Generalized Multi-Protocol Label Switching, Handle System, Host Monitoring Protocol, Hybrid Wireless Mesh Protocol, IBM LU6.2, ICMP Router Discovery Protocol, IP Flow Information Export, IPOP, IWARP, Independent Computing Architecture, IndieAuth, Internet Gateway Device Protocol, Internet Imaging Protocol, Internet Open Trading Protocol, Internet Protocol Control Protocol, Internet Protocol Device Control, Internet Stream Protocol, L2TPv3, LAPB, Lightweight Access Point Protocol, Local Area Transport, LonTalk, M3UA, MPLS-TP, MS-CHAP, MacIP, Media Resource Control Protocol, Microcom Networking Protocol, Microsoft RPC, Motorola FLEX, Multiple Spanning Tree Protocol, NDMP, NISO Circulation Interchange Protocol, Needham–Schroeder protocol, NetWare Link Services Protocol, Network Voice Protocol, Network Virtualization using Generic Routing Encapsulation, Next Steps in Signaling, Nortel Discovery Protocol, OFTP, OpenWire, Otway–Rees protocol, PFCP, Packet Layer Protocol, Peer Name Resolution Protocol, Photuris, Point-to-Point Protocol over ATM, Port Control Protocol, Portmap, Protected Extensible Authentication Protocol, Proximity-1 Space Link Protocol, QOTD, RANAP, RDM, RNSAP, RadSec, Realm-Specific IP, Registration Data Access Protocol, Reliable Datagram Sockets, Reliable Event Logging Protocol, Reliable Internet Stream Transport, Reliable User Datagram Protocol, Remote Audio Output Protocol, Remote Database Access, Resilient Ethernet Protocol, SCVP, SILC, SNDCP, SPNEGO, Secure Socket Tunneling Protocol, Service Location Protocol, Simple Certificate Enrollment Protocol, Simple Gateway Monitoring Protocol, Simple Network Paging Protocol, Sockets Direct Protocol, Space Communications Protocol Specifications, Structured Stream Transport, Systat, T-MPLS, TCP Port Service Multiplexer, Telehash, Telocator Alphanumeric Protocol, Tsunami UDP Protocol, Tunnel Setup Protocol, Tymnet, UDP-based Data Transfer Protocol, UniPro, Universal 2nd Factor, Virtual Interface Adapter, WebFinger, Wide Mouth Frog protocol, Wireless Session Protocol, X.32, X.400, X.75, XOT, Xcast, Yahalom, NLM, SAE J1939, AMT, ANCP, AppleMIDI, Auto-RP, CIGI, CITP, CMPP, CredSSP, DRDA, FIP, HiQnet, HICP, IDP, SSR, ZHLS, ABR, ATR, MOR, VRR, HNBAP, ASAP, H.248, HSFZ, ACAP, CGMP, DTCP-IP, EGD, 6in4, ACSE, Binkp, C-Bus, Clearinghouse for Networked Information Discovery and Retrieval, Content Vectoring Protocol, D54, DICT, DIXIE, Distributed Overlay Virtual Ethernet, Distributed Universal Number Discovery, EMI, Endpoint Handlespace Redundancy Protocol, FUDI, G.hn, High Efficiency Streaming Protocol, IEC 60870-5, IEC 61883, IF-MAP, Identifier-Locator Network Protocol, JetDirect, Mapping of Airline Traffic over Internet Protocol, Message Send Protocol, NAT Port Mapping Protocol, NetBIOS over TCP/IP, Overlay transport virtualization, PARC Universal Packet, Peer Distributed Transfer Protocol, Provider Backbone Bridge Traffic Engineering, Proxy Mobile IPv6, Sensor Media Access Control, Simple Loop Prevention Protocol, Simple Sensor Interface protocol, Static Context Header Compression, T.38, TZSP, UNIStim, Verse protocol, Web Services for Devices, WebNFS, X.PC, Phonet, CAIF, IP-HTTPS, SASL, LCAS, KIP, GDB remote serial protocol, Remote Job Entry, VLACP

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (43): X.225, SPX, X.25 PLP, SDLC, HDLC, CSLIP, SLIP, X.25 LAPB, Q.922 LAPF, Etherloop, ARINC 818, G.hn (G.9960), DCAP, Econet, LACP, LattisNet, LLDP, NDP, PAP, RPR, STP, Split Multi-Link Trunking (SMLT), SPB, MTP, TRILL, RIP, AEP, AH, iSCSI, NBF, NBP, SINEC H1, ADSP, iSNS, NetBEUI, RPC, SSL, LPP, SOAP, Cisco HDLC, IEEE 1905.1, RFCOMM, X11.
- Folded into an existing answer as an alias (1): IEEE 802.11 (Wi-Fi) -> IEEE 802.11.
- Rejected to design/inbox-rejected/network-protocol.md: 4.
- Left for you in the Inbox: 19.

### 2026-12-01 03:15 UTC (Sonnet; precision check 6/7; flagged (stayed in the Inbox): IEEE 802.16 (This is the IEEE standard's document number, which the Out list excludes. The protocol's name is WiMAX, which already appears as an alias. Memory-tier fits domain people, but the entry itself is out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (6): SAP, LLC, SCCP, TUP, ASP, ZIP.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/network-protocol.md: 2.
- Left for you in the Inbox: 11 (11 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:13 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): WebSocket, RTSP, Token Ring.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/network-protocol.md: 0.
- Left for you in the Inbox: 13 (13 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:26 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Host Name Server (The IANA 'name' entry is the obsolete Host Name Server service on port 42 (IEN 116), not a name people use for a protocol, and the alias 'name' is a common English word. The Domain Name System lines are unrelated evidence. Not reliably a named protocol.))

- Accepted into their suggested tiers as (auto), no source names them (16): I.430, IEEE 1394, X.21, IEEE 802.16, NCP, MPTCP, DDP, CAN, ESP, IrDA, Message Transfer Part, NNTP, Routing Information Protocol (RIP), SSDP, RLP, Time Protocol.
- Folded into an existing answer as an alias (1): G.9960 -> G.hn.
- Rejected to design/inbox-rejected/network-protocol.md: 0.
- Left for you in the Inbox: 24 (24 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 10:32 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (60): CAN bus, LLDP-MED, HEMS, MPP, HAP, SNMP MUX, Rlogin, Inverse ARP, PPP Link Quality Monitoring, RMCP, Listserv Distribute Protocol (LDP), Z39.50, NARP, SNTP, IP Authentication Header, IP Encapsulating Security Payload, Ascend Tunnel Management Protocol (ATMP), Source Demand Routing Protocol (SDRP), DNSSEC, ATMP, BACP, ITOT, MAPOS, HTCPCP, iMIP, 6over4, S-HTTP, Time-Stamp Protocol, IPComp, PGM, RSVP-TE, TRIP, Mobile IP, SRTP, FLUTE, EAP-SIM, EAP-AKA, Link Management Protocol, ISATAP, Multicast Router Discovery, MOBIKE, OWAMP, CalDAV, Neighbor Discovery Protocol, MSRP, Atom Publishing Protocol, EAP-TLS, ICE, iTIP, RPC over RDMA, TURN, Mobile IPv6, DANE, DNS-Based Service Discovery (DNS-SD), Mail Transfer Protocol, Quote of the Day Protocol, Active Users Protocol, ISO Transport Protocol, Multi-LAN Address Resolution, Internet Reliable Transaction Protocol.
- Folded into an existing answer as an alias (14): IMAP2 -> IMAP, IMAP3 -> IMAP, RIP version 2 -> RIP, IMAP4 -> IMAP, BGP-4 -> BGP, NFS version 3 -> NFS, SOCKS Protocol Version 5 -> SOCKS, HTTP/1.0 -> HTTP, HTTP/1.1 -> HTTP, RIPv2 -> RIP, IGMPv3 -> IGMP, LDAPv3 -> LDAP, TLS 1.2 -> TLS, NFSv4.1 -> NFS.
- Rejected to design/inbox-rejected/network-protocol.md: 1242.
- Left for you in the Inbox: 104 (92 unsure, 12 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:23 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): EIA RS-232 (RS-232 is a serial-line electrical/physical interface standard (EIA/TIA), listed on the OSI protocol list as a physical-layer standard. Borderline, but the name is the standard's designation and the bank's usual name is RS-232; also 'EIA' prefix makes it a variant. Tier NPE is too common for this spelling.))

- Accepted into their suggested tiers as (auto), no source names them (538): RS-232, Host Name Server, SNMP-DPI, BBN 1822, Cabletron Y-Redundancy Protocol, sFlow, DTLS-SRTP, Multicast Mount Protocol, Procedure Call Protocol, OAuth 2.0, SONET/SDH, 100BaseVG, 10BROAD36, 10G-EPON, 10G-PON, 3-D Secure, 3G-324M, 4in6, 4over6, 6to4, 9-Pin Protocol, ACARS, ALTO, AMTOR, ANSI C12.22, ARINC 629, ARPA Host Name Server Protocol, ARQ-M, AS1, AS2, AS3, ATM25, AT Protocol, ActivityPub, ADCCP, Agent2Agent, Agent Extensibility Protocol, ALSP, AirPlay, Alert Standard Format, AppleTalk Remote Access, ACN, AMIS, Aurora, AuthIP, ARC, AKA, Automatic Link Establishment (ALE), AFDX, BLAST, BOSH, BiModem, Bitmessage, Bluetooth Low Energy (BLE), Bluetooth Mesh, BSDP, Bristol Standard Asynchronous Protocol, B-ISDN, Byteflight, CAMEL Application Part (CAP), CAN FD, CANaerospace, CC-Link, CCMP, CCSO Nameserver, CEBus, Cache Discovery Protocol, CardDAV, CSMA, CSMA/CD, CDPD, CTCP, CTAP, Commercial Internet Protocol Security Option, Common Data Link, CSAFE, CSTA, CONS, CBT, CSP, CAMEL, D-STAR, DASH7, DBGp, DECT, DF1, DICOM, DICOMweb, DNSCurve, DNS Long-Lived Queries, DSM-CC, DVB-RCS, DataTAC, Datagram Delivery Protocol, DeviceNet, DiSEqC, Diameter Credit-Control Application, DASS1, DASS2, DALI, DACP, Digital Media Access Protocol, Digital Packet Video Link, DSS2, Digital Selective Calling, DirectNET, DAFS, DCC, Direct Connect, Direct End to End Secure Chat Protocol, Discovery and Configuration Protocol, DQDB, DIS, Distributed Social Networking Protocol, DCF, DyNet, EDACS, EEBUS, EFTP, EPoC, ERMES, EBICS, EnOcean, Encoder receiver transmitter, Enhanced Messaging Service, EST, Enterprise Extender, EtherCAT, ECTP, Ethernet Ring Protection Switching, Exchange ActiveSync, Extensible Provisioning Protocol, FBus, FICON, FTPS, FSPF, Factory Instrumentation Protocol, FastTrack, FidoNet, FSP, FISH, FinTS, FlexE, Foundation Fieldbus, Foundry Discovery Protocol, G-PON encapsulation method, GE Marc V, Gateway-to-Gateway Protocol, GMLAN, Generic Advertisement Service, GSS-SKT, GSE, Gibson MaGIC, GigE Vision, Gigabit Ethernet, Gnutella2, Google Cast, Google Data Protocol, Google Wave Federation Protocol, GridFTP, GDOI, HP-IL, HTTP Speed+Mobility, Hessian, HDSL, HDSL2, HFDL, High Frequency Internet Protocol, HSPA, HiperMAN, HomeRF, HostLink, Human User Interface Protocol, HTCP, SDC, IEEE 1355, IEEE 802.11ad, IEEE 802.11af, IEEE 802.11ah, IEEE 802.11n, IEEE 802.1Q, IEEE 802.6 (DQDB), INAP, INTERBUS, IPFC, IPMX, IP-in-IP, IP over Avian Carriers, IPoE, NPTv6, IQRF, IRCX, IS-41, ISA100.11a, iSER, ISDN User Part, Improved Layer 2 Protocol, IndexNow, InfiniBand, Insteon, Integra Serial Control Protocol, IPMI, InterPlaNet, Interconnect User Part, Interlaken, IKE, ISAKMP, IMA, JMODEM, JREAP, JSON-RPC, JSON-WSP, JMAP, Java Debug Wire Protocol, JenNet-IP, Jingle, KISS, KNX, KINK, Kermit, KMIP, LAPDm, Language Server Protocol, LTP, LAPF, LAPM, Link Control Protocol, Link Layer Discovery Protocol, Link Layer Topology Discovery, Linked Data Notifications, Livewire, LoRaWAN, Local Mail Transfer Protocol, Local Management Interface, Locator/Identifier Separation Protocol, LonWorks, Long Reach Ethernet, Low Bandwidth X, MAVLink, MDC-1200, MECHATROLINK, MIME Object Security Services, MORE, MPEG Media Transport, MPT-1327, MTConnect, Mail-11, Maintenance Operations Protocol, Management Component Transport Protocol, Manufacturing Automation Protocol, Mapping of Address and Port, Matrix, Matter, Media Dispatch Protocol, Media Gateway Control Protocol, Media Object Server, Media Transfer Protocol, MelsecNet, MeshCore, Message Session Relay Protocol, Messaging Layer Security, MiWi, Micropub, Microsoft Notification Protocol, Minger, MLLP, Mioty, Miracast, Mobile Application Part, Mobitex, Model Context Protocol, Multi-Drop Bus, MADCAP, Multicast DNS, Multipath TCP, MACAW, Multiple Registration Protocol, Multiprotocol Encapsulation, Multiprotocol Encapsulation over ATM, Multipurpose Transaction Protocol, Myrinet, NABTS, NACK-Oriented Reliable Multicast, NAT64, NB-Fi, NIS+, NMEA 0183, NMEA 2000, NVMe over TCP, NTCIP, NearLink, Netgear Switch Discovery Protocol, Network-based Call Signaling, Network Computing System, Network Control Protocol, Network Device Control Protocol, NDI, NIS, NBD, Neuman–Stubblebine protocol, OBEX, OCARI, OMA DM, OMA IMPS, LwM2M, OPC UA, OPeNDAP, OSCAR, OStatus, Oakley, Obfuscated TCP, Oblivious HTTP, Off-the-Record Messaging, ODMR, On Demand Routing, ONE-NET, OpenMicroBlogging, openSAFETY, OpenTherm, OpenWebNet, OData, Open Settlement Protocol, Open Smart Grid Protocol, Open Sound Control, Open fiber control, Optomux, PAROLI, PCAP-over-IP, PKI Resource Query Protocol, PLCBUS, POCSAG, PPPoX, PRIME, PRNET, PROFIenergy, PXE, PacketCable, Packet Data Convergence Protocol, Packet over SONET/SDH, PeSIT, P2PSIP, pfsync, PLCP, Pingback, PoC, PCT, PROFIBUS, PROFINET, PANA, Punter, Push-IMAP, Q-LAN, Q.931, QSIG, RAPIEnet, RoCE, RMI-IIOP, RNDIS, RP-570, RPMsg, RSS Cloud, RSocket, RTP-MIDI, RVU protocol, Radio Link Control, Radio Link Protocol, Radio Resource Control, Rate Based Satellite Control Protocol, Ravenna, ReFLEX, Real Data Transport, Realtek Remote Control Protocol, Reference Broadcast Infrastructure Synchronization, Regenerative Satellite Mesh – A, Remote Operations Service Element, Rendezvous, Resilient Packet Ring, Rich Communication Services, Rights Object Acquisition Protocol, Robust Header Compression, RuBee, SCSI RDMA Protocol, SECIOP, SECS-I, SECS/GEM, SENT, SERCOS III, SERCOS interface, SIGTRAN, SIMNET, SIMPLE, SITOR, SMART Multicast, SMODEM, SNADS, SOAP-over-UDP, SSLIOP, STIR/SHAKEN, STUN, SWIM, Salmon, SCRAM, Sat-IP, SRM, Seamoby, SRU, SCIP, SET, Secure Network Programming, SRT, Secure Copy Protocol (SCP), Sender ID, Sequenced Packet Exchange (SPX), Serial Line Internet Protocol (SLIP), Serial over LAN (SOL), Server-Sent Events, Server Routing Protocol, Service Advertising Protocol (SAP), Service Interface for Real Time Information, Service Request Transport Protocol, Service Data Adaptation Protocol (SDAP), Session Announcement Protocol (SAP), Session Description Protocol (SDP), Short Message Peer-to-Peer (SMPP), Signal Protocol, Signaling System No. 5 (SS5), Signaling System No. 6 (SS6), Signalling Connection Control Part (SCCP), Signalling System R2 (R2), Simple Common Gateway Interface (SCGI), Simple Gateway Control Protocol (SGCP), Simple Key-Management for Internet Protocol (SKIP), Simple Mail Access Protocol, SPICE, Simple Symmetric Transport Protocol, SAE, SWP, Softwire, SpaceWire, Spanning Tree Protocol, Sun RPC, SwIPe, SMDS, Synchronous Ethernet, SONET, Synchronous transmit-receive, SynqNet, T.120, T/TCP, TALQ, TCN, TETRAPOL, TOC, TPEG, TR-069, TTEthernet, TTP/A, Tabular Data Stream, tcpcrypt, Telephone User Part, Teletex, TKIP, TARP, Text over IP, Third Party Control Protocol, Thread, TSCH, Token Binding, Token bus, Tox, Trackback, TAIP, UDP-Lite, ULE, UDS, Universal Powerline Bus, USSD, User Location Service, V5 interface, VHF Data Link (VDL), VISCA, VPIM, VQP, VRPN, VSCP, VDCP, Vouch by Reference, WISPr, WAPI, WS-Discovery, WS-Federation, WS-Management, WS-Reliability, WS-ReliableMessaging, WS-SecureConversation, WS-Security, WS-Transaction, WS-Trust, Wake-on-LAN, WebSub, Web Application Open Platform Interface, Web Calendar Access Protocol, Web Proxy Auto-Discovery Protocol, Web Services for Remote Portlets, Web Single Sign-On Metadata Exchange Protocol, Webmention, Weightless, Wf-XML, White Rabbit, Wi-Fi Direct, Wi-Fi Protected Access, Wi-Fi Protected Setup, WiGig, Wideband Networking Waveform, Wired Equivalent Privacy, WirelessHART, WCTP, WDP, WTLS, Wireless USB, Wireless Village, WTP, X.28, X10, xAP, XKMS, XCAP, XMLA, XMODEM, xPL, X11 protocol, YMODEM, Yggdrasil, ZHLS-GF, ZRTP, Zebra Media Access Control, Zephyr, Zigbee.
- Folded into an existing answer as an alias (3): RADIUS Accounting -> RADIUS, PIM-SM -> PIM, Multiprotocol BGP -> BGP.
- Rejected to design/inbox-rejected/network-protocol.md: 34.
- Left for you in the Inbox: 168 (151 unsure, 17 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 03:04 UTC (Sonnet; its 77 unsure to Opus, which answered 77; precision check 7/10, second sample 7/10; below 90%: every accepted line reviewed (86 more, 22 more flagged); flagged (stayed in the Inbox): OTN (No source line; OTN (Optical Transport Network, ITU-T G.709) is a transport network standard/hierarchy, not clearly a communication protocol; unsure. Tier label also not a valid tier.); Privacy-Enhanced Mail (PEM) (RFC 1421 specifies message encryption and authentication procedures and a format for email, not a communication protocol; it is also a message/encoding format.); Certificate Transparency (A system of public logs/framework (RFC 6962), not a communication protocol by name; out of scope.); ALTS (Google's Application Layer Transport Security is an authentication and encryption system, but it is a transport security handshake protocol used by Google; the Wikipedia description is 'Authentication and encryption system'. Borderline; rejected as not a clearly named network protocol.); One-Time Password System (OTP) (RFC 1938 (S/KEY-style OTP) is an authentication mechanism listed in the RFC index; it is a system for authentication, not clearly a communication protocol. Unsure; lean reject.); Cisco Compatible EXtensions (Listed in the Wikipedia network protocols and routing protocols categories, but CCX is a vendor certification program for Wi-Fi client features, not a protocol itself.); DSP (Only an IANA port-name entry and a Wireshark file name; the disambiguation page is mostly Digital Signal Processor. Not a clearly named protocol; too generic and ambiguous.); E-carrier (E-carrier is a physical/digital telecom transmission hierarchy (E1 etc.), listed on the OSI protocols page, but it is a carrier system standard (ITU G.703/G.704), not a communication protocol in the usual sense. Borderline; rejecting.); MPM (IANA port entry (Message Processing Module); the Wikipedia page is only a disambiguation. Names a module, not a clearly documented protocol.); NSP (Ambiguous: only a disambiguation page, no source line. Could be Network Service Part (an OSI concept) or XNS/DECnet NSP; unsure it is a distinct protocol name. Judged from memory, unsure.); Routing Policy System Replication (RFC 2769 describes a replication procedure for routing policy databases (RPSL/IRR), not a distinctly named protocol; a descriptive title.); SLAAC (Alias of IPv6 Stateless Address Autoconfiguration (RFC 4862), which is the same thing; duplicate entry, so SLAAC is the abbreviation form.); Bell 202 (Bell 202 is a modem modulation standard (FSK physical-layer signalling), not a communication protocol between networked endpoints.); DKIM (An email authentication method (signing scheme), not a communication protocol between endpoints; the evidence calls it a method.); Dedicated short-range communications (A general type of wireless communication, not a single named protocol; the protocol stack is WAVE/IEEE 802.11p.); H.235 (An ITU-T recommendation for security in H.323 systems; it is a standards document number, not a protocol name, and is listed only as a Recommendation.); GSM (A cellular network standard rather than a single protocol; the evidence describes it as a telephone network standard. Out of scope for a protocol answer.); H.241 (ITU-T recommendation number for extended video procedures and control signals; a standards document number, not a protocol name.); H.450 (A series of ITU-T supplementary service recommendations for H.323; it is a standards series number, not a protocol name.); H.460 (A series of ITU-T recommendations for H.323 extensions; it is a standards series number, not a protocol name.); GPRS (A mobile data service/network technology, not itself a named protocol; its protocols are GTP and LLC. Wikipedia describes it as a service, so it is out of scope.); H.239 (ITU-T recommendation number for role management and additional media channels in H.300 systems; a standards document number, not a protocol name.); MulteFire (An LTE-based wireless technology/networking standard for unlicensed spectrum, not a named communication protocol; source line is a description.); New IP (A proposed alternative internet architecture/protocol suite, never standardised; a proposal rather than an established named protocol. Borderline but excluded.); Military Message Handling System (MMHS is a messaging system/standard (STANAG 4406) rather than a clearly named protocol; the article describes a system, not a protocol per se.); Non-access stratum (A functional layer in 3GPP protocol stacks, not a named protocol itself; though listed under Category:Network protocols, it is a layer/concept.); WaveLAN (WaveLAN is a family of proprietary wireless networking hardware/products by NCR/AT&T, not a named protocol; it is a product line.); WebRTC (The source describes WebRTC as an API for browser-to-browser communication, and APIs are Out under the scope spec. It is a framework that bundles several protocols, not a protocol itself.))

- Accepted into their suggested tiers as (auto), no source names them (78): Simplified Message Transfer Part (Q.710), MSG-ICP, NSW-FE, RAP, BFTP, NSFNET IGP, TUBA, HTTP Digest Authentication, Router Renumbering for IPv6, RMON, STARTTLS, SigComp, IPv6 Stateless Address Autoconfiguration, M-ISIS, Media Control Channel Framework, ANT, AS4, Adaptive Internet Protocol, BroadR-Reach, CCKM, Cambridge Ring, Carrier-sense multiple access with collision avoidance and resolution using priorities, Cell Broadcast, C-V2X, CPRI, Communication Linking Protocol, Contract Net Protocol, DVB-RCT, Data Distribution Service, EV-DO, Extensible User Interface Protocol, FIXP, Fast Pair, Foundation Fieldbus H1, G.fast, GEO-Mobile Radio Interface, GPON, H.320, H.324, H.331, Higher Speed PON, VNET, IP over DVB, LTE-M, Lemonade Profile, Link 16, Link 22, Link Access Procedure, Local Interconnect Network, LEACH, MLAN, Message Handling System, Message Oriented Text Interchange Systems, Multimedia Messaging Service, NFC, Omni-Path, OPC, Opportunistic Wireless Encryption, Opportunity-Driven Multiple Access, Optical Transport Network, PACTOR, PENS, P4P, Radio Data System, RDMA, SDVoE, SQRL, SWORD, SyncML, T.37, TDLS, Time Independent Escape Sequence, VDSL, Weave, Web Map Service, Web Map Tile Service, X.445, XCP.
- Folded into an existing answer as an alias (18): SSH File Transfer -> SFTP, 10BASE2 -> Ethernet, 10BASE5 -> Ethernet, 1000BASE-SX -> Ethernet, 1000BASE-T -> Ethernet, 100BASE-FX -> Ethernet, 100BASE-TX -> Ethernet, 10BASE-T -> Ethernet, ONC RPC binding protocols -> Portmap, EDNS0 -> DNS, Anycast-RP using PIM -> PIM, IPv6 Node Information Queries -> ICMPv6, DHCPv6 Leasequery -> DHCPv6, Syslog over TLS -> syslog, Syslog over UDP -> syslog, OAuth 1.0 -> OAuth, SMTPS -> SMTP, X10 Wireless Technology -> X10.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/network-protocol.md: 20.
- Left for you in the Inbox: 51 (34 unsure, 0 proposed aliases, 17 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:42 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 4/9; flagged (stayed in the Inbox): HELLO (HELLO is a packet type or message in many protocols (OSPF Hello); the historic HELLO routing protocol exists, but this is an unsourced generic word, ambiguous and likely a packet type.); DKIM (DKIM is an email authentication method (signing mechanism, RFC 6376), not a communication protocol with endpoint message exchange; out of scope.); H.460 (H.460 is a series of extension recommendations to H.323, identified only by standards number; not a protocol name.); H.235 (H.235 is an ITU-T security recommendation framework for H.323 systems, not a protocol itself; a standards document number.); H.241 (H.241 is an ITU-T recommendation on extended video procedures and control signals; a standards document number, not a protocol name.))

- Accepted into their suggested tiers as (auto), no source names them (4): H.239, H.450, Non-access stratum, TP4.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/network-protocol.md: 3.
- Left for you in the Inbox: 46 (29 unsure, 0 proposed aliases, 17 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:40 UTC (Sonnet; its 49 unsure to Opus, which answered 46; precision check 5/10, second sample 9/10; flagged (stayed in the Inbox): MOST (MOST (Media Oriented Systems Transport) is a vehicle bus, not a network protocol under the scope; the source line is 'None'. Disambiguation page only.); DSP (Ambiguous; Wireshark dissector name for Directory System Protocol (X.500 DSP) is only inferred, and the evidence lists only a bare file/service name with a disambiguation page. Unsure it stands as a name; also the tier is far too deep for a bare acronym.); charging_ase (A Wireshark dissector file name (packet-charging_ase), with underscore; it is not the protocol's own name. The protocol is the Charging Application Service Element, and this is a file-name alias.); p772 (A Wireshark dissector file name for STANAG 4406/ITU-T P772 military messaging; it is a file-name alias, not the protocol's own name form.); HSE (Bare 'HSE' is a disambiguation page; the vehicle-bus list entry is unclear and likely refers to Foundation Fieldbus High Speed Ethernet, but the bare acronym is not reliably identified. Unsure, so reject.); H1 (Ambiguous bare name; the Vehicle_bus list entry refers to a fieldbus (Foundation Fieldbus H1) but 'H1' alone is not the protocol's name, and Wireshark packet-h1 is a Siemens H1 protocol; too ambiguous/generic as a name.))

- Accepted into their suggested tiers as (auto), no source names them (100): AOS Space Data Link Protocol, ATT, AVCTP, AVDTP, BNEP, DNS over QUIC, FT8, FX.25, GATT, HS/Link, KWP2000, MTP3, NET/ROM, NETBLT, NGAP, Network Time Security, Noise Protocol Framework, Nostr, OpenID Connect, S1AP, SCPS-TP, SEAlink, SOME/IP, Secure Scuttlebutt, Security Manager Protocol, Simple File Transfer Protocol, Space Packet Protocol, TC Space Data Link Protocol, VMTP, WHIP, WebTransport, X2AP, 1-Wire, ANSI C12.18, ARINC 429, AS-i, ActivityPump, Clique, D2B, DLMS/IEC 62056, DSI, Ethernet Consist Network, FMS, GE SRTP, Honeywell SDS, IDB-1394, IEBus, IEC 61107, IEC 61850, IO-Link, ISO 11783, ISO 9141, SAE J1587, SAE J1708, SAE J1850, Keyword Protocol 2000, M-Bus, MIL-STD-1553, MIL-STD-1773, MVB, SMARTwireX, Train Communication Network, ANSI MAP, ATN-CM, ATN/CPDLC, ATN/ULCS, disp, dop, GDT, GSM MAP, H.282, H.283, H.501, ILP, LCS-AP, LNPDQP, LPPa, LPPe, LTE RRC, M2AP, M3AP, NBAP, NR-RRC, NRPPa, oBIX, P1, p22, P7, PKINIT, Q.932, RRLP, RTSE, RUA, SABP, SBc-AP, smrse, T.124, T.125, ULP, XnAP.
- Folded into an existing answer as an alias (3): ARINC 664 -> AFDX, ANSI TCAP -> TCAP, ROS -> Remote Operations Service Element.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/network-protocol.md: 33.
- Left for you in the Inbox: 57 (39 unsure, 0 proposed aliases, 18 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:08 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (6): Q.710 -> Simplified Message Transfer Part (Q.710), Identification Protocol (ident) -> Ident protocol, ODMR (On-Demand Mail Relay) -> ODMR, COPS (Common Open Policy Service) -> COPS, Multicast DNS (mDNS) -> Multicast DNS, Q.932 ROS -> Q.932.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/network-protocol.md: 28.
- Left for you in the Inbox: 23 (9 unsure, 0 proposed aliases, 14 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
