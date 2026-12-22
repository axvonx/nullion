# Name a socket address family
id: socket-address-family · domain: os-systems · status: approved
> Any AF_ constant defined in the Linux or BSD socket headers for a socket domain.

## Off-by-one
- AF_UNIX | Unix domain | Unix domain socket | AF_LOCAL | PF_UNIX | unix | Unix socket | UDS | local socket | IPC socket (auto)
- AF_INET | IPv4 | PF_INET | inet | Internet | Internet Protocol version 4 | IP Version 4 | Internet protocol version four (auto)

## Works on my machine

## Null pointer exception
- AF_INET6 | IPv6 | PF_INET6 | inet6 | AF_INET6 (IPv6) | Internet Protocol version 6 | IP version 6 | IPng | IP Next Generation | IP Version Six | Internet protocol version six | Internet Protocol Next Generation (auto)

## Memory leak
- AF_BLUETOOTH | bluetooth | PF_BLUETOOTH (auto)
- AF_CAN | PF_CAN | SocketCAN (auto)
- AF_NETLINK | netlink | netlink family | PF_NETLINK | Linux netlink (auto)
- AF_NETBIOS | NetBIOS | Network Basic Input/Output System (auto)
- AF_VSOCK | vm_sockets | PF_VSOCK | vsock (auto)
- AF_ALG | PF_ALG (auto)
- AF_BRIDGE | PF_BRIDGE (auto)

## Race condition
- AF_XDP | xdp | PF_XDP (auto)
- AF_DATAKIT | PF_DATAKIT (auto)

## Heisenbug
- AF_RXRPC | rxrpc | PF_RXRPC (auto)
- AF_PHONET | phonet | PF_PHONET (auto)
- AF_MCTP | mctp | PF_MCTP | Management Component Transport Protocol (auto)
- AF_KCM | kcm | PF_KCM | Kernel Connection Multiplexor | Kernel Connection Multiplexer (auto)
- AF_IUCV | iucv | PF_IUCV | Inter-User Communication Vehicle (auto)
- AF_NETROM | NET/ROM | PF_NETROM (auto)
- AF_ROSE | PF_ROSE (auto)
- AF_ECONET | PF_ECONET | Econet (auto)
- AF_CAIF | PF_CAIF (auto)
- AF_NETBEUI | NetBEUI | NBF (auto)
- AF_WANPIPE | PF_WANPIPE (auto)
- AF_LLC | PF_LLC (auto)
- AF_NDRV | PF_NDRV (auto)
- AF_SYSTEM | PF_SYSTEM (auto)
- AF_BTH (auto)
- AF_ATMPVC | PF_ATMPVC | ATM PVC (auto)
- AF_ATMSVC | PF_ATMSVC | ATM SVC (auto)
- AF_NATM | PF_NATM | Native ATM (auto)
- AF_ECMA | PF_ECMA (auto)
- AF_PUP | PF_PUP (auto)
- AF_NS | PF_NS | XNS | Xerox Network Systems Architecture | Xerox XNS | Xerox Network Services (auto)
- AF_HYLINK | PF_HYLINK (auto)
- AF_IMPLINK | PF_IMPLINK (auto)
- AF_LAT | PF_LAT | Local Area Transport (auto)
- AF_DLI | PF_DLI (auto)
- AF_ASH | PF_ASH (auto)
- AF_PACKET | packet family | PF_PACKET | Linux packet (auto)
- AF_KEY | pfkeyv2 | PF_KEY (auto)
- AF_ROUTE | PF_ROUTE | routing socket (auto)
- AF_IPX | PF_IPX | Novell IPX | IPX (auto)
- AF_LINK | PF_LINK (auto)
- AF_X25 | x25 | PF_X25 (auto)
- AF_APPLETALK | atalk | PF_APPLETALK (auto)
- AF_DECnet | PF_DECnet | DECnet | DIGITAL Network Architecture (auto)
- AF_ISDN | PF_ISDN | ISDN | Integrated Services Digital Network | RDIS | RDSI (auto)
- AF_SNA | SNA | PF_SNA | IBM SNA | IBM Systems Network Architecture (auto)
- AF_AX25 | ax25 | PF_AX25 (auto)
- AF_TIPC | tipc | PF_TIPC | Transparent Inter-Process Communication (auto)
- AF_RDS | rds | Reliable Datagram Sockets | PF_RDS (auto)
- AF_SMC | smc | PF_SMC | Shared Memory Communications (auto)
- AF_HYPERV | Hyper-V sockets (auto)
- AF_CCITT | CCITT | PF_CCITT (auto)
- AF_IB | PF_IB (auto)
- AF_OSI | PF_OSI | OSI (auto)
- AF_NFC | nfc | PF_NFC | Near Field Communication (auto)
- AF_IEEE802154 | ieee802154 | PF_IEEE802154 | 802.15.4 (auto)
- AF_IRDA | IrDA | PF_IRDA (auto)
- AF_PPPOX | PF_PPPOX | PPPoX (auto)
- AF_ATM | PF_ATM (auto)
- AF_NETGRAPH | PF_NETGRAPH | Netgraph (auto)
- AF_QIPCRTR | qrtr | PF_QIPCRTR (auto)
- AF_MPLS | MPLS (auto)
- AF_SECURITY | PF_SECURITY (auto)
- AF_COIP | PF_COIP (auto)
- AF_SIP | PF_SIP (auto)
- AF_TRUSTED (auto)

## Bit Flip
- AF_CHAOS | PF_CHAOS | CHAOSnet
  note: AF_CHAOS is the 4.2BSD family for Chaosnet, MIT's Lisp Machine network, and Chaosnet still survives as the DNS 'CH' class used by queries such as 'dig CH TXT version.bind'.
