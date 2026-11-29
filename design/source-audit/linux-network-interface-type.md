# Source audit: linux-network-interface-type (Name a Linux network interface type)

Status draft, 68 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## physical and wireless · ~22 in bank · 8 verified missing

Missing: IrDA, FireWire, HIPPI, WWAN, ISDN, usbnet, Bluetooth PAN, mac80211_hwsim

- ~ local `kernel/linux-src/drivers/net/wireless`: 22 entries, 0 already in the bank, 22 new (shares almost nothing with the bank: probably not a list of this category). New: realtek, zydas, intel, quantenna, nxp, marvell, rsi, Kconfig, broadcom, mediatek
- ✓ wiki `Category:Wireless networking`: 611 entries, 4 already in the bank, 607 new. New: 2016 United States wireless spectrum auction, 5G NR, 802.11 frame types, 9600 port, ALOHAnet, AMPRNet, AMTOR, ANT, AOSS, APRS Calling
- ~ github `torvalds/linux drivers/net/ieee802154`: 14 entries, 0 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, adf7242, at86rf230, at86rf230, atusb, atusb, ca8210, cc2520, fakelb, mac802154 hwsim

## tunnels and encapsulation · ~21 in bank · 5 verified missing

Missing: FOU, GUE, L2TPv3, MPLS over UDP, ip6ip6

- ✓ local `kernel/linux-src/net/ipv4/ip_gre.c`: a file (48933 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ local `kernel/linux-src/net/ipv4/ip_tunnel.c`: a file (33553 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ wiki `Category:Tunneling protocols`: 42 entries, 6 already in the bank, 36 new; lists 1 of the missing (L2TPv3). New: 4in6, AICCU, Anti replay, Anything In Anything, Cisco Systems VPN Client, Data Link Switching, Distributed Overlay Virtual Ethernet, Ethernet VPN, HTTP tunnel, ICMP tunnel

## user-space attached · ~2 in bank · 4 verified missing

Missing: vhost-net, virtio-net, vhost-user, vsock

- ✗ local `kernel/linux-src/drivers/net/tun.c`: no such path under ~/nullion-corpora
- ✗ local `kernel/linux-src/drivers/net/tap.c`: no such path under ~/nullion-corpora
- ~ github `torvalds/linux drivers/vhost`: 11 entries, 0 already in the bank, 11 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (vsock). New: Kconfig, iotlb, net, scsi, test, test, vdpa, vhost, vhost, vringh

## virtual switching and bonding · ~9 in bank · 3 verified missing

Missing: openvswitch, DSA, bond_slave

- ✗ local `kernel/linux-src/drivers/net/bonding`: no such path under ~/nullion-corpora
- ~ local `kernel/linux-src/drivers/net/team`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig
- ~ local `kernel/linux-src/net/bridge`: 34 entries, 1 already in the bank, 33 new (shares almost nothing with the bank: probably not a list of this category). New: ioctl, fdb, stp bpdu, sysfs if, input, device, arp nd proxy, if, multicast eht, cfm

## security and filtering · ~3 in bank · 2 verified missing

Missing: IMQ, IPsec

- ~ local `kernel/linux-src/net/xfrm`: 20 entries, 0 already in the bank, 20 new (shares almost nothing with the bank: probably not a list of this category). New: interface core, input, user, iptfs, Kconfig, replay, sysctl, hash, compat, nat keepalive
- ✗ local `kernel/linux-src/drivers/net/macsec.c`: no such path under ~/nullion-corpora
- ✗ wiki `Category:Network security`: no such category in the local index

## routing and monitoring · ~4 in bank · 2 verified missing

Missing: mirred, MPLS

- ✗ local `kernel/linux-src/drivers/net/vrf.c`: no such path under ~/nullion-corpora
- ✗ local `kernel/linux-src/drivers/net/nlmon.c`: no such path under ~/nullion-corpora
- ~ local `kernel/linux-src/net/mpls`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: af mpls, iptunnel, Kconfig, gso

## virtual pairs and containers · ~3 in bank · 1 verified missing

Missing: tuntap pair

- ✗ local `kernel/linux-src/drivers/net/veth.c`: no such path under ~/nullion-corpora
- ✗ local `kernel/linux-src/drivers/net/netkit.c`: no such path under ~/nullion-corpora
- ~ github `iproute2/iproute2 ip`: 85 entries, 2 already in the bank, 83 new (shares almost nothing with the bank: probably not a list of this category). New: .gitignore, ila common, ip, ip common, ipaddress, ipaddrlabel, ipfou, ipila, ipioam6, ipl2tp

## loopback and dummy · ~4 in bank · 0 verified missing

- ✗ local `kernel/linux-src/drivers/net/loopback.c`: no such path under ~/nullion-corpora
- ✗ local `kernel/linux-src/drivers/net/dummy.c`: no such path under ~/nullion-corpora
- ✓ github `torvalds/linux drivers/net`: 63 entries, 36 already in the bank, 27 new. New: Kconfig, LICENSE, dsa, fjes, hyperv, ipa, mdio, mdio, mhi net, mii
