var e=`# Name a Linux network interface type
id: linux-network-interface-type · domain: os-systems · status: approved
> Any link type accepted by iproute2's ip link add command or listed in its link-type documentation.

## Off-by-one
- Ethernet | eth | ether | IEEE 802.3 | Ethernet network | Xerox Ethernet | Original Ethernet | 802.3 (auto)
- loopback | loopback interface | local loopback | Loopback network (auto)

## Null pointer exception
- bond | bonding | bonding interface | link aggregation | link aggregation group | LAG | port trunking | link bundling | port aggregation | NIC bonding | network bonding | channel bonding | Link aggregate group | Link aggregate | Interface bonding | Ethernet bonding | Link bonding | Port channel | Port trunk (auto)
- veth | veth pair | virtual ethernet (auto)
- wireguard | wireguard interface | wireguard tunnel (auto)
- vxlan | vxlan tunnel | vxlan interface | virtual extensible lan | Virtual Extensible Local Area Network (auto)
- tap | tap device | tap interface (auto)
- wlan | wifi | wifi interface | 802.11 | wireless | wireless LAN | wireless local area network | Wireless Local Area Networks | Wireless LAN Network | A wireless local area network (auto)
- ppp | ppp interface | point to point protocol | PPP link | PPP connection (auto)
- bridge | ethernet bridge | linux ethernet bridge | linux bridge | software bridge | network bridge | network bridging | Transparent bridge | Bridged network | MAC bridge (auto)
- VLAN | 8021q | vlan interface | virtual LAN | virtual local area network (auto)
- CAN | controller area network | CAN bus | ISO 11898 | Controller area network bus (auto)
- tun | tun device | tun interface (auto)
- ovpn | OpenVPN DCO | ovpn-dco (auto)

## Memory leak
- IPoIB | infiniband | IP over InfiniBand (auto)
- macvlan | MAC-based VLAN (auto)
- IEEE 1394 | FireWire | i.LINK (auto)

## Race condition
- ieee802154 | mac802154 | 802.15.4 (auto)
- atm | Asynchronous Transfer Mode (auto)
- 6lowpan | IPv6 over Low-Power Wireless Personal Area Networks (auto)
- Token Ring | IEEE 802.5 | Token ring network | 802.5 | 802.5 network (auto)
- geneve | Generic Network Virtualization Encapsulation | Generic Networking Virtualization Encapsulation (auto)
- AX.25 (auto)
- IrDA | Infrared Data Association (auto)

## Heisenbug
- nlmon | netlink monitor (auto)
- bareudp (auto)
- hsr | High-availability Seamless Redundancy | PRP (auto)
- ifb | intermediate functional block (auto)
- slip | serial line IP | CSLIP (auto)
- vcan | virtual CAN (auto)
- vsockmon (auto)
- pfcp | Packet Forwarding Control Protocol (auto)
- phonet (auto)
- lowpan | lowpan interface (auto)
- virt_wifi (auto)
- ipvtap (auto)
- IP6ERSPAN (auto)
- PIMREG (auto)
- IP6GRETAP (auto)
- team | team interface | teaming | team driver (auto)
- ipvlan | ipvlan interface (auto)
- dummy | dummy device | dummy interface (auto)
- gre | gre tunnel | generic routing encapsulation | GRE tunneling (auto)
- sit | sit tunnel | 6in4 (auto)
- gtp | GPRS Tunnelling Protocol | GPRS Tunneling Protocol (auto)
- arcnet | Attached Resource Computer NETwork (auto)
- fddi | Fiber Distributed Data Interface | Fibre Distributed Data Interface (auto)
- macsec | 802.1AE | IEEE Standard for Local and metropolitan area networks—Media Access Control (MAC) Security (auto)
- vrf | vrf interface | virtual routing and forwarding | VRF domain (auto)
- ipip | ipip tunnel | IP-in-IP (auto)
- ip6tnl | ip6_tunnel (auto)
- ip6gre (auto)
- netkit (auto)
- vxcan (auto)
- vti | Virtual Tunnel Interface (auto)
- vti6 (auto)
- macvtap (auto)
- batadv | batman-adv | batman-adv interface | B.A.T.M.A.N. Advanced (auto)
- mctp | Management Component Transport Protocol (auto)
- gretap (auto)
- rmnet (auto)
- x25 (auto)
- ERSPAN | encapsulated remote switched port analyzer (auto)
- Frame relay | Frame Relay Service (auto)
- netdevsim (auto)
- amt | Automatic Multicast Tunneling (auto)
- plip | Parallel Line Internet Protocol (auto)
- xfrm | xfrm interface (auto)
- L2TP Ethernet | l2tpeth (auto)
- bpqether | BPQ Ethernet (auto)
- HIPPI | High-Performance Parallel Interface (auto)
- 6pack (auto)
- AP/VLAN (auto)
- Cisco HDLC | cHDLC (auto)
- P2P-device (auto)
- bnep | Bluetooth Network Encapsulation Protocol (auto)

## Bit Flip
- eql
  note: Linux's 1995 serial IP EQualizer bonded several dial-up SLIP/PPP modem lines into one load-balanced link, if the ISP's terminal server, such as a Livingston PortMaster, played along.
`;export{e as default};