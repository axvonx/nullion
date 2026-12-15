# Name a Linux network interface type
id: linux-network-interface-type · domain: os-systems · status: approved
> Any link type accepted by iproute2's ip link add command or listed in its link-type documentation.

## Off-by-one
- Ethernet | eth | ether | IEEE 802.3 (auto)
- loopback | loopback interface | local loopback (auto)

## Null pointer exception
- bond | bonding | bonding interface | link aggregation (auto)
- veth | veth pair | virtual ethernet (auto)
- wireguard | wireguard interface | wireguard tunnel (auto)
- vxlan | vxlan tunnel | vxlan interface | virtual extensible lan (auto)
- tap | tap device | tap interface (auto)
- wlan | wifi | wifi interface | 802.11 | wireless (auto)
- ppp | ppp interface | point to point protocol | PPP link (auto)
- bridge | ethernet bridge | linux ethernet bridge | linux bridge | software bridge | network bridge (auto)
- VLAN | 8021q | vlan interface (auto)
- CAN | controller area network | CAN bus (auto)
- tun | tun device | tun interface (auto)
- ovpn | OpenVPN DCO (auto)

## Memory leak
- IPoIB | infiniband | IP over InfiniBand (auto)
- macvlan | MAC-based VLAN (auto)

## Race condition
- ieee802154 | mac802154 (auto)
- atm | Asynchronous Transfer Mode (auto)
- 6lowpan (auto)
- Token Ring (auto)
- geneve | Generic Network Virtualization Encapsulation (auto)
- AX.25 (auto)

## Heisenbug
- nlmon | netlink monitor (auto)
- bareudp (auto)
- hsr | High-availability Seamless Redundancy (auto)
- ifb | intermediate functional block (auto)
- slip | serial line IP (auto)
- vcan (auto)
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
- gre | gre tunnel | generic routing encapsulation (auto)
- sit | sit tunnel | 6in4 (auto)
- gtp | GPRS Tunnelling Protocol (auto)
- arcnet (auto)
- fddi | Fiber Distributed Data Interface (auto)
- macsec | 802.1AE (auto)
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
- Frame relay (auto)
- netdevsim (auto)
- amt | Automatic Multicast Tunneling (auto)
- plip (auto)
- xfrm | xfrm interface (auto)
- L2TP Ethernet | l2tpeth (auto)

## Bit Flip
- eql
  note: Linux's 1995 serial IP EQualizer bonded several dial-up SLIP/PPP modem lines into one load-balanced link, if the ISP's terminal server, such as a Livingston PortMaster, played along.

## Inbox
- ip6gre / ip6gretap | IP6GRE/IP6GRETAP Type Support (suggested: race)
- macvlan / macvtap | MACVLAN and MACVTAP Support (suggested: leak)
