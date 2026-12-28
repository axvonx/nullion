# Scope: Name a Bluetooth profile
id: bluetooth-profile · by: claude (draft: the owner may veto any line)

A named Bluetooth SIG profile: a specification that defines how two devices use a set of protocols for one function, such as audio streaming, hands-free calls, or input. Covers Classic (BR/EDR) and Low Energy profiles, adopted and withdrawn, named by acronym or full name. Players name the profile, not the protocol, service or codec it relies on.

## Sub-kinds
- audio and video: A2DP (Advanced Audio Distribution), AVRCP (remote control), VDP (Video Distribution, withdrawn)
- headset and telephony: HSP (Headset), HFP (Hands-Free), CTP (Cordless Telephony), ICP (Intercom)
- human input: HID (Human Interface Device), HOGP (HID over GATT)
- file and object transfer: FTP (File Transfer), OPP (Object Push), BIP (Basic Imaging), BPP (Basic Printing)
- messaging and phonebook: MAP (Message Access), PBAP (Phonebook Access), SAP (SIM Access)
- networking: PAN (Personal Area Networking), DUN (Dial-up Networking)
- serial and cable replacement: SPP (Serial Port), HCRP (Hardcopy Cable Replacement)
- health and generic access: HDP (Health Device), GAP (Generic Access)
- LE Audio: BAP (Basic Audio), CAP (Common Audio), VCP (Volume Control), CCP (Call Control), PBP (Public Broadcast), TMAP (Telephony and Media Audio), HAP (Hearing Access)

## In
- Every profile in the Bluetooth SIG specifications, including withdrawn and legacy ones (ICP, VDP, CTP).
- Profiles named by acronym or by full name when that is how people say it ("Hands-Free Profile", "Advanced Audio Distribution Profile").
- Low Energy profiles as profiles (BAP, CAP, HOGP, HAP), not as the services they use.
- GATT, as the abbreviation of the Generic Attribute Profile. (owner, 2026-12-28)

## Out
- Protocols and layers: L2CAP, RFCOMM, SDP, AVDTP, AVCTP, ATT, BNEP, SMP, HCI.
- Services and characteristics: Battery Service, Heart Rate Service, Device Information Service.
- Codecs: SBC, AAC, aptX, LC3.
- Stacks, daemons and tools: BlueZ, bluetoothd, Bluetooth Mesh models.
- Feature and brand names: LE Audio, Auracast, Bluetooth 5.2, AirPods.
- Roles and device types: source, sink, central, peripheral, headset.

## Examples
- off-by-one: A2DP, HFP, HID, SPP, PAN
- npe: HSP, AVRCP, OPP, FTP, PBAP
- leak: MAP, HOGP, DUN, BIP, HDP
- race: GAP, BAP, VCP, CCP, CAP
- heisenbug: ICP, CTP, HCRP, VDP
