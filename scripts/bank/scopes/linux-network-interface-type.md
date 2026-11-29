# Scope: Name a Linux network interface type
id: linux-network-interface-type · by: claude (draft: the owner may veto any line)

A kind of network device the Linux kernel can create or present, named the way `ip link` and the kernel docs name it: the device type, not one device of that type. This covers physical link types, virtual devices, tunnels, and the link-layer protocols that get their own interface type. Counts for any Linux kernel version, whether the type is mainline or an out-of-tree driver that is commonly named.

## Sub-kinds
- physical and wireless: ethernet (eth0, enp3s0), wlan (802.11 wireless via mac80211), infiniband (ib0, IPoIB), can (CAN bus, vcan for the virtual one)
- loopback and dummy: loopback (lo), dummy (a placeholder device with no wire)
- virtual switching and bonding: bridge (br0, docker0), bond (bond0, the bonding driver), team (teamd's team0), vlan (802.1Q, eth0.100)
- virtual pairs and containers: veth (the pair used by containers), macvlan, ipvlan
- tunnels and encapsulation: vxlan, geneve, gre and gretap, ipip, sit (6in4), wireguard (wg0), bareudp
- user-space attached: tun (layer-3 tunnel, used by OpenVPN), tap (layer-2 frames, used by QEMU)
- security and filtering: macsec (802.1AE), ifb (intermediate functional block for traffic shaping), hsr (seamless redundancy)
- routing and monitoring: vrf (virtual routing and forwarding domain), nlmon (netlink monitor), ppp (ppp0 via pppd), slip

## In
- Any type the kernel's `ip link` or `rtnetlink` code names as a device type, mainline or out-of-tree and commonly used.
- The type named by its kernel or `iproute2` name when that is how people say it (vxlan, gretap, macsec), or by its common spoken name when that name is the standard one (VLAN, loopback, bridge).
- Link-layer protocols that have their own interface type (ppp, sit, slip), as the device they create.

## Out
- Interface names and instances: eth0, br0, bond0, wg0, docker0, enp3s0, wlan0. Name the type, not the instance.
- Network drivers and chips: e1000e, r8169, mlx5, ixgbe, iwlwifi. A driver is not a type.
- Buses and hardware standards: PCI, PCIe, USB, Thunderbolt, WWAN modems as hardware.
- Commands, APIs and config: `ip link`, `ethtool`, `ifconfig`, `netdev`, `struct net_device`, `IFF_TUN`, `/etc/network/interfaces`, `systemd-networkd` `.netdev` files.
- Routing, filtering and namespaces as features: netfilter, nftables, iptables chains, network namespaces, routing tables.
- Protocols that are not interface types: TCP, OSPF, VRRP, keepalived, BGP, DHCP.
- Open vSwitch objects (ovs-bridge, internal port) named by OVS, not by Linux's type list.
- Windows adapters and BSD-only devices (tun(4) on BSD, `if_bridge`).

## Examples
- off-by-one: ethernet, loopback, bridge, bond, vlan
- npe: tun, veth, wireguard, macvlan, vxlan
- leak: tap, ipvlan, geneve, dummy, team
- race: macsec, vrf, ipip, gretap, sit
- heisenbug: nlmon, bareudp, hsr, ifb, slip
