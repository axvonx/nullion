# Scope: Name an IEEE 802 standard
id: ieee-802-standard · by: claude (draft: the owner may veto any line)

A named IEEE 802 LAN/MAN standard or the working-group project behind it, identified by its number (802.3) or its common name (Ethernet, Wi-Fi, Bluetooth-adjacent specs where IEEE 802 is the parent). Counts whether it is cited as a formal standard, an amendment, or the family it defines, in any IEEE 802 document, textbook, RFC, vendor spec or paper.

## Sub-kinds
- Wired LAN: 802.3 (Ethernet and its amendments such as 802.3ab, 802.3ae), 802.3bz (multi-gig)
- Wireless LAN: 802.11 (Wi-Fi), 802.11ax (Wi-Fi 6), 802.11be (Wi-Fi 7)
- Bridging and switching: 802.1D (STP), 802.1Q (VLAN tagging), 802.1w (RSTP), 802.1AX (link aggregation, formerly 802.3ad)
- Access control and security: 802.1X (port-based NAC), 802.1AE (MACsec), 802.11i (WPA2 security amendment)
- Wireless personal area: 802.15.1 (Bluetooth base), 802.15.4 (Zigbee, Thread, 6LoWPAN base)
- Metropolitan and broadband: 802.16 (WiMAX), 802.17 (resilient packet ring), 802.20
- Logical link and framework: 802.2 (LLC), 802.1AB (LLDP), 802.1AR (device identity)
- Coexistence and emerging: 802.19, 802.21 (media-independent handover), 802.22 (white-space TV)

## In
- Any IEEE 802 standard by number, including amendments and task-group letter suffixes (802.11ac, 802.3bt).
- Common names when the standard is the usual reference: Ethernet, Wi-Fi, WiMAX, Bluetooth (802.15.1), Zigbee (802.15.4), STP, VLAN tagging.
- Historical or withdrawn IEEE 802 standards (802.4 token bus, 802.5 token ring, 802.12 demand priority).
- Working groups and technical advisory groups by number, even ones that publish no standard of their own (802.18 radio regulatory, 802.19 coexistence, 802.24 vertical applications; owner, 2026-12-06).

## Out
- Non-IEEE standards: TCP, IP, USB, HDMI, Thread's own spec, Zigbee Alliance profiles unless named as 802.15.4.
- Protocols layered on 802 without being IEEE 802 standards: DHCP, ARP, 802.1x supplicant software (wpa_supplicant), hostapd.
- Products, certifications and brands: Wi-Fi Alliance certificates, "Wi-Fi 6E" branding, Cisco or Juniper features, Ethernet cables or connectors (RJ45).
- Individual frame or header fields, EtherTypes, MAC addresses, OUIs, and 802.11 management frame subtypes.
- IEEE 1394 (FireWire), IEEE 1588 (PTP), IEEE 802-adjacent numbers outside the 802 family such as 1901 or 1905 unless the answer names an 802 standard.

## Examples
- off-by-one: 802.3, Ethernet, 802.11, Wi-Fi, 802.1Q
- npe: 802.1X, 802.15.4, Bluetooth, 802.1D, 802.11ax
- leak: 802.1AX, 802.11i, WiMAX, 802.2, 802.1AB
- race: 802.1w, 802.1AE, 802.21, 802.16, 802.3bz
- heisenbug: 802.4, 802.5, 802.12, 802.17, 802.22
