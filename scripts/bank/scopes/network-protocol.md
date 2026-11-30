# Scope: Name a network protocol
id: network-protocol · by: claude (draft: the owner may veto any line)

A named set of rules for communication between networked endpoints, specified in an RFC, IEEE, ITU or vendor standard, or documented as a historic protocol, at any layer from link to application. The answer is the protocol's own name, as its specification or its community uses it. It is not a program that implements the protocol, a message format it carries, or a field inside it.

## Sub-kinds
- transport protocols: TCP, UDP, SCTP, DCCP
- application protocols: HTTP, SMTP, FTP, IRC, NNTP, Gopher
- link and tunnelling protocols: Ethernet (IEEE 802.3), PPP, GRE, EtherIP
- routing protocols: BGP, OSPF, RIP, IS-IS
- historic and vendor protocols: Chaosnet, AppleTalk, IPX, SNA, XNS

## Main sources
- Network protocols: broad category of network protocol articles, for historic and vendor members (777 names new to the bank)
- Routing protocols: enumerates routing protocol articles (83 names new to the bank)
- Lists of network protocols: curated list of network protocols by layer (24 names new to the bank)

## In
- Any protocol named in an RFC, IEEE, ITU or vendor standard, current or historical.
- A protocol by its acronym or its full name, whichever is how people say it (Gopher, Chaosnet).

## Out
- Daemons and servers that speak a protocol: sshd, nginx, named.
- Client programs: the ftp command, curl, telnet.
- Message, file and encoding formats: JSON, PNG, base64.
- Fields, packet types, status codes and ports: SYN, ACK, 404, port 443.
- Algorithms and ciphers: TCP Reno, AES, RSA, TLS cipher suites.
- APIs and libraries: BSD sockets, WinSock, libcurl.
- Standards documents and their numbers: RFC 793.

## Examples
- off-by-one: FTP
- npe: NNTP
- leak: AppleTalk
- race: TCP
- heisenbug: IPX
