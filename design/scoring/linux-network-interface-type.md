# Scoring: linux-network-interface-type (Name a Linux network interface type)

67 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 12 (18%) | 13 | 0 |
| leak | 3 (4%) | 3 | 0 |
| race | 4 (6%) | 4 | 0 |
| heisenbug | 46 (69%) | 45 | 0 |

Same tier as today: 66/67 (99%).

## Off-by-one (2)

Ethernet 4.8 [16152c 5731q 0f 0s], loopback 4.5 [1428c 1605q 1f 0s]

## Null pointer exception (12)

wlan 4.0 [5329c 25151q 1f 0s], VLAN 3.0 [6546c 2055q 0f 0s], bridge 2.9 [1995c 0q 4f 0s], wireguard 2.8 [10568c 1109q 9f 0s], bond 2.7 [3494c 379q 2f 0s], veth 2.7 [0c 39q 0f 0s], tun 2.6 [0c 0q 0f 0s], tap 2.4 [0c 0q 0f 71s], ppp 2.3 [19151c 86q 0f 0s], ovpn 2.3 [0c 0q 1f 0s], vxlan 2.0 [0c 22q 1f 0s], CAN 1.2 [18838c 1235q 0f 0s]^

## Memory leak (3)

macvlan 1.6 [0c 93q 0f 0s], IPoIB 0.8 [0c 319q 0f 0s], xfrm 0.4 [5558c 0q 1f 0s]

## Race condition (4)

L2TP Ethernet 1.1 [1521c 0q 0f 0s], atm 1.1 [1936c 0q 0f 0s], 6lowpan 0.6 [0c 10q 0f 0s], ieee802154 0.4 [4035c 0q 0f 0s]

## Heisenbug (46)

dummy 1.7 [0c 0q 0f 0s], macvtap 1.7 [0c 0q 0f 0s], team 1.7 [0c 0q 2f 0s], gre 1.6 [0c 0q 0f 0s], ipip 1.4 [0c 0q 2f 0s], vrf 1.2 [0c 0q 0f 0s], geneve 1.1 [501c 0q 0f 0s], ipvlan 1.1 [0c 0q 0f 0s], slip 1.1 [924c 0q 1f 24s], ifb 1.0 [0c 0q 0f 0s], gretap 1.0 [0c 0q 0f 0s], fddi 0.9 [682c 0q 0f 0s], Token Ring 0.9 [0c 0q 0f 0s], sit 0.9 [0c 0q 1f 0s], Frame relay 0.8 [660c 0q 0f 0s], vti 0.8 [0c 0q 0f 0s], ipvtap 0.8 [0c 0q 0f 0s], netkit 0.8 [0c 0q 0f 0s], vxcan 0.8 [0c 0q 0f 0s], vcan 0.7 [0c 0q 0f 0s], gtp 0.7 [687c 0q 0f 0s], rmnet 0.7 [0c 0q 3f 0s], netdevsim 0.7 [0c 0q 0f 0s], virt_wifi 0.7 [0c 0q 0f 0s], nlmon 0.7 [0c 0q 0f 0s], macsec 0.7 [0c 9q 0f 0s], ip6tnl 0.6 [0c 0q 0f 0s], ip6gre 0.6 [0c 0q 0f 0s], vti6 0.6 [0c 0q 0f 0s], x25 0.5 [1454c 0q 0f 0s], ERSPAN 0.5 [468c 0q 0f 0s], plip 0.5 [179c 0q 2f 735s], lowpan 0.4 [0c 0q 0f 0s], amt 0.4 [0c 0q 0f 0s], arcnet 0.4 [0c 0q 0f 0s], AX.25 0.4 [870c 0q 0f 0s], hsr 0.4 [460c 0q 0f 0s], mctp 0.4 [0c 0q 0f 0s], bareudp 0.4 [0c 0q 0f 0s], IP6GRETAP 0.3 [0c 0q 0f 0s], batadv 0.3 [867c 0q 3f 0s], vsockmon 0.2 [0c 0q 0f 0s], phonet 0.2 [0c 0q 0f 0s], IP6ERSPAN 0.2 [0c 0q 0f 0s], PIMREG 0.2 [0c 0q 0f 0s], pfcp 0.2 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
