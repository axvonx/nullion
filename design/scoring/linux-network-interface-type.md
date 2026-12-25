# Scoring: linux-network-interface-type (Name a Linux network interface type)

76 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 12 (16%) | 12 | 0 |
| leak | 3 (4%) | 3 | 0 |
| race | 7 (9%) | 7 | 0 |
| heisenbug | 52 (68%) | 52 | 0 |

Same tier as today: 76/76 (100%).

## Off-by-one (2)

Ethernet 4.8 [16152c 5731q 0f 0s 62p], loopback 4.5 [1428c 1605q 1f 0s 20p]

## Null pointer exception (12)

wlan 4.0 [5329c 25151q 1f 0s 19p], VLAN 3.0 [6546c 2055q 0f 0s 3p], bridge 2.9 [1995c 0q 4f 0s 8p], wireguard 2.8 [10568c 1109q 9f 0s 1709p], bond 2.7 [3494c 379q 2f 0s 1p], veth 2.7 [0c 39q 0f 0s 28p], tun 2.6 [0c 0q 0f 0s 0p], tap 2.4 [0c 0q 0f 71s 0p], ppp 2.3 [19151c 86q 0f 0s 1p], ovpn 2.3 [0c 0q 2f 141s 1p], vxlan 2.0 [0c 22q 1f 0s 58p], CAN 1.2 [18838c 1235q 0f 0s 3p]^

## Memory leak (3)

macvlan 1.6 [0c 93q 0f 0s 11p], IEEE 1394 0.9 [0c 184q 0f 0s 0p], IPoIB 0.8 [0c 319q 0f 0s 3p]

## Race condition (7)

atm 1.1 [1936c 0q 0f 0s 0p], geneve 1.1 [501c 0q 0f 0s 31p], Token Ring 0.9 [0c 0q 0f 0s 98p], IrDA 0.7 [1817c 7q 1f 0s 0p], 6lowpan 0.6 [0c 10q 0f 0s 5p], ieee802154 0.4 [4035c 0q 0f 0s 0p], AX.25 0.4 [870c 0q 0f 0s 23p]

## Heisenbug (52)

dummy 1.7 [0c 0q 0f 0s 0p], macvtap 1.7 [0c 0q 0f 0s 1p], team 1.7 [0c 0q 2f 0s 0p], gre 1.6 [0c 0q 0f 0s 6p], AP/VLAN 1.5 [0c 0q 0f 0s 0p], ipip 1.4 [0c 0q 2f 0s 10p], vrf 1.2 [0c 0q 0f 0s 0p], L2TP Ethernet 1.1 [0c 0q 0f 0s 0p], P2P-device 1.1 [0c 0q 0f 0s 0p], ipvlan 1.1 [0c 0q 0f 0s 4p], slip 1.1 [924c 0q 1f 24s 0p], ifb 1.0 [0c 0q 0f 0s 1p], gretap 1.0 [0c 0q 0f 0s 1p], fddi 0.9 [682c 0q 0f 0s 0p], sit 0.9 [0c 0q 1f 0s 1p], Frame relay 0.8 [660c 0q 0f 0s 0p], vti 0.8 [0c 0q 0f 0s 0p], ipvtap 0.8 [0c 0q 0f 0s 0p], netkit 0.8 [0c 0q 0f 0s 0p], vxcan 0.8 [0c 0q 0f 0s 0p], vcan 0.7 [0c 0q 0f 0s 3p], gtp 0.7 [687c 0q 0f 0s 1p], rmnet 0.7 [0c 0q 3f 0s 1p], netdevsim 0.7 [0c 0q 0f 0s 0p], virt_wifi 0.7 [0c 0q 0f 0s 0p], nlmon 0.7 [0c 0q 0f 0s 0p], macsec 0.7 [0c 9q 0f 0s 16p], ip6tnl 0.6 [0c 0q 0f 0s 0p], ip6gre 0.6 [0c 0q 0f 0s 0p], vti6 0.6 [0c 0q 0f 0s 0p], x25 0.5 [1454c 0q 0f 0s 0p], ERSPAN 0.5 [468c 0q 0f 0s 0p], Cisco HDLC 0.5 [0c 0q 0f 0s 0p], bnep 0.5 [0c 0q 0f 0s 0p], plip 0.5 [179c 0q 2f 735s 1p], lowpan 0.4 [0c 0q 0f 0s 0p], xfrm 0.4 [0c 0q 1f 0s 0p], amt 0.4 [0c 0q 0f 0s 0p], arcnet 0.4 [0c 0q 0f 0s 9p], hsr 0.4 [460c 0q 0f 0s 0p], mctp 0.4 [0c 0q 0f 0s 0p], bareudp 0.4 [0c 0q 0f 0s 0p], IP6GRETAP 0.3 [0c 0q 0f 0s 0p], 6pack 0.3 [0c 0q 0f 0s 0p], batadv 0.3 [867c 0q 3f 0s 2p], HIPPI 0.3 [0c 0q 0f 0s 0p], vsockmon 0.2 [0c 0q 0f 0s 0p], phonet 0.2 [0c 0q 0f 0s 0p], IP6ERSPAN 0.2 [0c 0q 0f 0s 0p], PIMREG 0.2 [0c 0q 0f 0s 0p], pfcp 0.2 [0c 0q 0f 0s 0p], bpqether 0.1 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
