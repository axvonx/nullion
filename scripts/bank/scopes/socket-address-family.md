# Scope: Name a socket address family
id: socket-address-family · by: claude (draft: the owner may veto any line)

A socket address family is the namespace a socket's addresses live in, named by its AF_ constant (AF_INET, AF_UNIX) or the name people use for it. The prompt accepts any family that a kernel's socket API has provided, on any operating system, current or historical, when experts name it as a kind of address family in real code, its docs, or a paper. It does not accept the socket types, protocols, or API calls that go with a family, and it does not accept individual interfaces or sockets.

## Sub-kinds
- internet: AF_INET (IPv4) and AF_INET6 (IPv6), the families under TCP/IP sockets.
- local: AF_UNIX (also AF_LOCAL), the Unix domain family for same-host IPC.
- link-layer: AF_PACKET (Linux raw frames) and AF_LINK (BSD and macOS link-level addresses).
- kernel-to-user: AF_NETLINK (Linux), AF_ROUTE (BSD and macOS routing sockets), AF_KEY (IPsec key management).
- radio and hardware: AF_BLUETOOTH, AF_CAN (automotive buses), AF_IEEE802154 (low-power radio), AF_IRDA (infrared).
- legacy protocol suites: AF_X25, AF_APPLETALK, AF_IPX (Novell), AF_DECnet, AF_ISDN, AF_NETROM, AF_ROSE, AF_SNA.
- virtualization and cluster: AF_VSOCK (host to guest), AF_TIPC (cluster IPC), AF_RDS (Oracle's reliable datagram sockets).
- kernel services: AF_ALG (the kernel crypto API), AF_XDP (the kernel's zero-copy packet path).

## In
- A family by its AF_ constant name or the name people say for it: "Unix domain" for AF_UNIX, "IPv4" and "IPv6" for AF_INET and AF_INET6, "netlink" for AF_NETLINK.
- PF_ spellings are aliases of their AF_ family (PF_INET counts as AF_INET), not separate entries.
- Historical and obscure families from any kernel's socket API (Linux, the BSDs, Solaris, AIX, Windows) when experts name them.

## Out
- Socket types and transport protocols: SOCK_STREAM, SOCK_DGRAM, IPPROTO_TCP, TCP, UDP, ICMP.
- API calls and structures: socket(), bind(), connect(), struct sockaddr_in, sa_family_t.
- Sentinels that are not families: AF_UNSPEC, AF_MAX.
- Generic address words: "socket", "IP address", "MAC address", "port", "Ethernet" (a link type, not a family).
- Instances and paths: eth0, can0, hci0, /var/run/app.sock.

## Examples
- off-by-one: AF_INET, AF_UNIX, AF_INET6, AF_PACKET, AF_NETLINK
- npe: AF_BLUETOOTH, AF_CAN, AF_VSOCK, AF_ROUTE, AF_KEY
- leak: AF_X25, AF_APPLETALK, AF_IPX, AF_ISDN, AF_NETROM
- race: AF_RDS, AF_TIPC, AF_SMC, AF_ALG, AF_IRDA
- heisenbug: AF_ECONET, AF_NETBEUI, AF_ROSE, AF_IUCV, AF_WANPIPE
