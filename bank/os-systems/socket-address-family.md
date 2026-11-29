# Name a socket address family
id: socket-address-family · domain: os-systems · status: draft
> Any AF_ constant defined in the Linux or BSD socket headers for a socket domain.

## Off-by-one
- AF_UNIX | Unix domain | Unix domain socket | AF_LOCAL | PF_UNIX | unix (auto)
- AF_INET | IPv4 | PF_INET | inet | Internet (auto)
- AF_INET6 | IPv6 | PF_INET6 | inet6 (auto)

## Works on my machine
- AF_NETLINK | netlink | netlink family | PF_NETLINK | Linux netlink
- AF_ALG | PF_ALG
- AF_XDP | xdp | PF_XDP

## Null pointer exception
- AF_PACKET | packet family | PF_PACKET | Linux packet (auto)
- AF_BLUETOOTH | bluetooth | PF_BLUETOOTH (auto)
- AF_CAN | PF_CAN (auto)
- AF_VSOCK | vm_sockets | PF_VSOCK | vsock (auto)
- AF_KEY | pfkeyv2 | PF_KEY (auto)
- AF_ROUTE | PF_ROUTE | routing socket (auto)
- AF_IPX | PF_IPX | Novell IPX | IPX (auto)
- AF_LINK (auto)

## Memory leak
- AF_X25 | x25 | PF_X25 (auto)
- AF_APPLETALK | atalk | PF_APPLETALK (auto)
- AF_DECnet (auto)
- AF_ISDN (auto)
- AF_SNA (auto)

## Race condition
- AF_AX25 | ax25 | PF_AX25 (auto)
- AF_TIPC | tipc | PF_TIPC (auto)
- AF_RDS | rds | Reliable Datagram Sockets | PF_RDS (auto)
- AF_SMC | smc | PF_SMC (auto)
- AF_IEEE802154 | ieee802154 | PF_IEEE802154 (auto)
- AF_NFC | nfc | PF_NFC (auto)
- AF_IRDA (auto)
- AF_HYPERV (auto)
- AF_CCITT (auto)

## Heisenbug
- AF_RXRPC | rxrpc | PF_RXRPC (auto)
- AF_PHONET | phonet | PF_PHONET (auto)
- AF_MCTP | mctp | PF_MCTP (auto)
- AF_KCM | kcm | PF_KCM (auto)
- AF_IUCV | iucv | PF_IUCV (auto)
- AF_NETROM (auto)
- AF_ROSE (auto)
- AF_ECONET (auto)
- AF_PPPOX (auto)
- AF_CAIF (auto)
- AF_NETBEUI (auto)
- AF_WANPIPE (auto)
- AF_LLC (auto)
- AF_NDRV (auto)
- AF_SYSTEM (auto)
- AF_BTH (auto)
- AF_NETBIOS (auto)
- AF_ATMPVC (auto)
- AF_ATMSVC (auto)
- AF_ATM (auto)
- AF_NATM (auto)
- AF_ECMA (auto)
- AF_PUP (auto)
- AF_NS (auto)
- AF_OSI (auto)
- AF_HYLINK (auto)
- AF_IMPLINK (auto)
- AF_LAT (auto)
- AF_DLI (auto)
- AF_CHAOS (auto)
- AF_NETGRAPH (auto)
- AF_ASH (auto)

## Bit Flip
- AF_QIPCRTR | qrtr | PF_QIPCRTR
