# Source audit: network-protocol (Name a network protocol)

Status approved, 156 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Industrial and automation fieldbus protocols · ~14 in bank · 10 verified missing

Missing: Modbus, PROFINET, EtherCAT, PROFIBUS, OPC UA, IEC 61850, KNX, Foundation Fieldbus, SERCOS III, Interbus

- ✗ wiki `Category:Fieldbuses`: no such category in the local index
- ✓ local `refs/wikipedia-lists/Lists_of_network_protocols.json`: a file (2233 bytes) naming 0 of the missing: needs an extract regex to harvest

## Telecom signalling and storage fabric protocols · ~16 in bank · 10 verified missing

Missing: SS7, SIGTRAN, H.248, iSCSI, NVMe over Fabrics, SRP, InfiniBand, SMPP, GSM MAP, Q.931

- ~ local `kernel/linux-src/drivers/target/iscsi`: 2 entries, 0 already in the bank, 2 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, cxgbit
- ~ local `kernel/linux-src/drivers/infiniband`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: sw, hw, Kconfig, ulp

## Historic and vendor-specific protocols · ~15 in bank · 9 verified missing

Missing: X.25, DECnet, SNA, NetBEUI, XNS, UUCP, Kermit, BISYNC, Vines IP

- ✗ local `kernel/linux-src/net/appletalk`: no such path under ~/nullion-corpora
- ~ local `kernel/linux-src/net/x25`: 13 entries, 0 already in the bank, 13 new (shares almost nothing with the bank: probably not a list of this category). New: sysctl net x25, facilities, out, route, Kconfig, link, af x25, subr, proc, timer
- ✗ wiki `Category:Obsolete network protocols`: no such category in the local index

## Routing and redundancy protocols · ~17 in bank · 8 verified missing

Missing: RIP, IS-IS, OLSR, RPL, PIM, VRRP, LISP, IGRP

- ✓ wiki `Category:Routing protocols`: 91 entries, 7 already in the bank, 84 new; lists 1 of the missing (IS-IS). New: Abiding Geocast / Stored Geocast, Acknowledgement, Ad hoc On Demand Distance Vector Routing, Ad hoc wireless distribution service, Associativity based routing, Augmented tree based routing, Backhaul Adaptation Protocol, Border Gateway Multicast Protocol, CBRP, Cisco Compatible EXtensions
- ✓ local `refs/wikipedia-lists/Lists_of_network_protocols.json`: a file (2233 bytes) naming 0 of the missing: needs an extract regex to harvest

## Application-layer protocols (web, mail, file, remote access, naming, management) · ~45 in bank · 8 verified missing

Missing: NNTP, TFTP, rlogin, WebDAV, RTSP, RTP, WHOIS, Syslog

- ✓ local `refs/iana-service-names-port-numbers.csv`: a file (1159159 bytes) naming 8 of the missing (NNTP, TFTP, rlogin, WebDAV, RTSP, RTP): needs an extract regex to harvest
- ✓ wiki `Category:Application layer protocols`: 1452 entries, 40 already in the bank, 1412 new; lists 1 of the missing (WebDAV). New: .brave, .local, 01 Communique, 2018 Bitcoin bomb threats, 2020 Twitter account hijacking, 2025 Czech government Bitcoin scandal, 2026 Binance hack, 3G 324M, 8tracks, AICCU
- ✓ local `refs/wikipedia-lists/List_of_TCP_and_UDP_port_numbers.json`: a file (363116 bytes) naming 8 of the missing (NNTP, TFTP, rlogin, WebDAV, RTSP, RTP): needs an extract regex to harvest

## Security, authentication and tunneling protocols · ~12 in bank · 7 verified missing

Missing: RADIUS, TACACS+, Kerberos, SSL, PPTP, L2TP, SOCKS

- ~ wiki `Category:Tunneling protocols`: 42 entries, 1 already in the bank, 41 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (SOCKS). New: 4in6, 6in4, AICCU, Anti replay, Anything In Anything, Cisco Systems VPN Client, Data Link Switching, Distributed Overlay Virtual Ethernet, Ethernet VPN, GPRS Tunnelling Protocol
- ✓ wiki `Category:Cryptographic protocols`: 227 entries, 6 already in the bank, 221 new; lists 1 of the missing (Kerberos). New: ALTS, ANSI ASC X9.95 Standard, AS1, AS2, Algebraic Eraser, Anonymous veto network, Anshel–Anshel–Goldfeld key exchange, Anti replay, Application Layer Protocol Negotiation, AuthIP
- ~ local `kernel/linux-src/net/tls`: 8 entries, 0 already in the bank, 8 new (shares almost nothing with the bank: probably not a list of this category). New: sw, trace, device fallback, device, main, Kconfig, strp, proc

## Transport protocols · ~8 in bank · 6 verified missing

Missing: MPTCP, UDP-Lite, SPX, Reliable Datagram Protocol, TP4, NORM

- ✓ local `refs/iana-protocol-numbers.csv`: a file (9347 bytes) naming 2 of the missing (UDP-Lite, TP4): needs an extract regex to harvest
- ✓ wiki `Category:Network protocols`: 835 entries, 42 already in the bank, 793 new. New: 3+Share, 4in6, 6in4, AES47, AES50, AES51, AES67, AICCU, AMX192, ATM Adaptation Layer 2

## Link-layer and local-network protocols · ~24 in bank · 6 verified missing

Missing: PPP, PPPoE, HDLC, Frame Relay, LLDP, Token Ring

- ~ local `kernel/linux-src/net/bluetooth`: 32 entries, 1 already in the bank, 31 new (shares almost nothing with the bank: probably not a list of this category). New: aosp, mgmt, hci h4, mgmt config, lib, ecdh helper, hci core, coredump, hci codec, Kconfig
- ~ local `kernel/linux-src/net/ieee802154`: 13 entries, 2 already in the bank, 11 new (shares almost nothing with the bank: probably not a list of this category). New: nl mac, trace, sysfs, nl policy, Kconfig, nl802154, socket, core, pan, header ops
- ~ local `kernel/linux-src/net/can`: 8 entries, 0 already in the bank, 8 new (shares almost nothing with the bank: probably not a list of this category). New: raw, gw, Kconfig, bcm, af can, j1939, proc, isotp

## Internet and network-layer protocols · ~8 in bank · 5 verified missing

Missing: IPX, ICMPv6, MLD, Mobile IPv6, NHRP

- ✓ local `kernel/linux-src/net/ipv4`: 104 entries, 6 already in the bank, 98 new. New: udp tunnel nic, ipmr, tcp htcp, tcp fastopen, fou nl, fou core, ip sockglue, ip options, esp4 offload, tcp vegas
- ~ local `kernel/linux-src/net/ipv6`: 72 entries, 2 already in the bank, 70 new (shares almost nothing with the bank: probably not a list of this category). New: addrconf, ip6 udp tunnel, exthdrs core, xfrm6 protocol, udp offload, xfrm6 output, xfrm6 tunnel, ip6 fib, xfrm6 input, tcp ao
- ✓ local `refs/iana-protocol-numbers.csv`: a file (9347 bytes) naming 1 of the missing (IPX): needs an extract regex to harvest

## Messaging, RPC and IoT protocols · ~9 in bank · 5 verified missing

Missing: STOMP, WebSocket, SOAP, XML-RPC, ZMTP

- ✓ local `refs/iana-service-names-port-numbers.csv`: a file (1159159 bytes) naming 4 of the missing (STOMP, WebSocket, SOAP, XML-RPC): needs an extract regex to harvest
- ✓ wiki `Category:Network protocols`: 835 entries, 42 already in the bank, 793 new; lists 1 of the missing (XML-RPC). New: 3+Share, 4in6, 6in4, AES47, AES50, AES51, AES67, AICCU, AMX192, ATM Adaptation Layer 2
