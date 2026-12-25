# Rejected from the linux-network-interface-type Inbox

Lines inbox-triage.py judged not answers (Sonnet, then Opus on what Sonnet was unsure of). Move one back to the bank's Inbox to rescue it.

## 2026-12-18

- ip6gre / ip6gretap | IP6GRE/IP6GRETAP Type Support (suggested: race) — Man page heading joining two types; add ip6gre and ip6gretap separately.
- macvlan / macvtap | MACVLAN and MACVTAP Support (suggested: leak) — Heading joining two types; macvlan exists, add macvtap separately.

## 2026-12-22

- bond_slave (suggested: leak) — Slave-role options for bond ports; cannot create a device of this type.
- bridge_slave (suggested: leak) — Bridge port-role options, not a device type you can create.
- mctpserial (suggested: heisenbug) — Driver (mctp-serial line discipline) and instance prefix; the link type is mctp.

## 2026-12-23

- BayCom (suggested: heisenbug) — Hardware modem driver, not an interface type.

## 2026-12-25

- AP (suggested: npe) — the precision check: Wi-Fi access point is an nl80211 interface mode, not an ip link type; the source line 'ap interface' is just a mode. Not a kind of device type.
- AmneziaWG (suggested: race) — the precision check: A WireGuard fork/VPN project; its out-of-tree module uses the amneziawg link type but it is not a commonly named kernel type and no source confirms it.
- CIPE (suggested: heisenbug) — the precision check: CIPE (cipcb) was an out-of-tree VPN driver, obsolete and not commonly named as an interface type; no source and the Wikipedia hit is a namesake.
- Classical IP over ATM (suggested: heisenbug) — the precision check: A protocol/encapsulation (atmarp, clip0 device) from memory only, with no source; not an ip link type and not commonly named.
- DLCI (suggested: race) — the precision check: A Frame Relay connection identifier is an instance identifier, not an interface type. The interface type is the 'dlci' device in the old frame relay driver, but DLCI itself names an ID/field. Reject.
- Fibre Channel (suggested: race) — the precision check: Fibre Channel is a hardware/storage standard; IP over FC exists (fcnet) but it is not an ip link type; out of scope as bus/hardware standard.
- IBSS (suggested: race) — the precision check: IBSS (ad-hoc) is a wireless interface mode in nl80211, not a device type; the source line is a mode.
- IMQ (suggested: heisenbug) — the precision check: IMQ was an out-of-tree patch, not mainline, and is largely obsolete; from memory only. Not ip link type, so reject when unsure.
- KISS (suggested: race) — the precision check: KISS is a TNC framing protocol used via mkiss/line discipline, not a distinct ip link type; Wikipedia article is a namesake (algorithm).
- KLIPS (suggested: heisenbug) — the precision check: KLIPS is Openswan's IPsec stack (out-of-tree) that created ipsec0 devices; it's a stack/implementation, not a link type named by ip link. Unsure it counts and no source line.
- KNI (suggested: heisenbug) — the precision check: DPDK's Kernel NIC Interface is a DPDK out-of-tree module (rte_kni), deprecated and removed; not a commonly named Linux link type and no source.
- LANE (suggested: heisenbug) — the precision check: ATM LAN Emulation is a protocol layered on ATM; from memory only, no source, and not a named ip link type.
- LocalTalk (suggested: race) — the precision check: LocalTalk is a real link type (ltalk device, COPS driver) and a Wikipedia article exists, but it is a hardware standard, not a named ip link type in current kernel/iproute2. Under 'physical link types' it could count, but the evidence is weak.
- NAN (suggested: race) — the precision check: Wi-Fi Aware NAN is a wireless interface mode/nl80211 iftype, not an ip link type; source lines are just nan data interface fragments.
- OCB (suggested: heisenbug) — the precision check: OCB is a mac80211 wireless mode (Outside the Context of a BSS), an operating mode of a wlan interface rather than a distinct interface type; no source names it.
- WDS (suggested: race) — the precision check: Wireless Distribution System is a wireless operating mode (4-address mode), not a distinct interface type.
