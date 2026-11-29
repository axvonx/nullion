# Name a Linux network interface type
id: linux-network-interface-type · domain: os-systems · status: draft
> Any link type accepted by iproute2's ip link add command or listed in its link-type documentation.

## Off-by-one
- Ethernet | eth | ether | IEEE 802.3 (auto)
- loopback | loopback interface | local loopback (auto)

## Works on my machine
- netdevsim
- amt
- plip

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
- ovpn (auto)

## Memory leak
- IPoIB | infiniband | IP over InfiniBand (auto)
- macvlan | MAC-based VLAN (auto)
- xfrm | xfrm interface (auto)

## Race condition
- ieee802154 | mac802154 (auto)
- atm (auto)
- L2TP Ethernet (auto)
- 6lowpan (auto)

## Heisenbug
- nlmon (auto)
- bareudp (auto)
- hsr (auto)
- ifb (auto)
- slip (auto)
- vcan (auto)
- vsockmon (auto)
- pfcp (auto)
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
- sit | sit tunnel (auto)
- gtp (auto)
- arcnet (auto)
- fddi (auto)
- Token Ring (auto)
- geneve (auto)
- macsec (auto)
- vrf | vrf interface | virtual routing and forwarding | VRF domain (auto)
- ipip | ipip tunnel (auto)
- ip6tnl | ip6_tunnel (auto)
- ip6gre (auto)
- netkit (auto)
- vxcan (auto)
- vti (auto)
- vti6 (auto)
- macvtap (auto)
- batadv | batman-adv | batman-adv interface (auto)
- mctp (auto)
- gretap (auto)
- rmnet (auto)
- x25 (auto)
- ERSPAN (auto)
- AX.25 (auto)
- Frame relay (auto)

## Bit Flip
- eql
