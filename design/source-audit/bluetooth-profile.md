# Source audit: bluetooth-profile (Name a Bluetooth profile)

Status draft, 56 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## networking · ~3 in bank · 1 verified missing

Missing: Internet Protocol Support Profile

- ~ github `bluez/bluez profiles/network`: 8 entries, 0 already in the bank, 8 new (shares almost nothing with the bank: probably not a list of this category). New: bnep, bnep, connection, connection, manager, network, server, server
- ~ local `kernel/linux-src/net/bluetooth/bnep`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, core, sock, netdev
- ✓ url `https://en.wikipedia.org/wiki/List_of_Bluetooth_profiles`: HTTP 200, 254226 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## health and generic access · ~20 in bank · 1 verified missing

Missing: Cycling Power Profile

- ✗ github `bluez/bluez profiles/health`: gh api: gh: Not Found (HTTP 404)
- ✗ github `bluez/bluez profiles/heartrate`: gh api: gh: Not Found (HTTP 404)
- ✗ github `bluez/bluez profiles/thermometer`: gh api: gh: Not Found (HTTP 404)

## audio and video · ~4 in bank · 0 verified missing

- ✓ github `bluez/bluez profiles/audio`: 40 entries, 15 already in the bank, 25 new. New: a2dp codecs, asha, asha, avctp, avctp, avdtp, avdtp, avrcp parse, avrcp parse, avrcp player
- ✓ url `https://en.wikipedia.org/wiki/List_of_Bluetooth_profiles`: HTTP 200, 254226 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.bluetooth.com/specifications/specs/`: HTTP 200, 560427 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## headset and telephony · ~5 in bank · 0 verified missing

- ✓ github `bluez/bluez profiles/audio`: 40 entries, 15 already in the bank, 25 new. New: a2dp codecs, asha, asha, avctp, avctp, avdtp, avdtp, avrcp parse, avrcp parse, avrcp player
- ✓ url `https://en.wikipedia.org/wiki/List_of_Bluetooth_profiles`: HTTP 200, 254226 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.bluetooth.com/specifications/specs/`: HTTP 200, 560427 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## human input · ~2 in bank · 0 verified missing

- ~ github `bluez/bluez profiles/input`: 11 entries, 0 already in the bank, 11 new (shares almost nothing with the bank: probably not a list of this category). New: device, device, hidp defs, hog, input, manager, server, server, sixaxis, suspend none
- ~ local `kernel/linux-src/net/bluetooth/hidp`: 3 entries, 0 already in the bank, 3 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, core, sock
- ✓ url `https://en.wikipedia.org/wiki/List_of_Bluetooth_profiles`: HTTP 200, 254226 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## file and object transfer · ~4 in bank · 0 verified missing

- ✗ github `bluez/obexd plugins`: gh api: gh: Not Found (HTTP 404)
- ✓ url `https://en.wikipedia.org/wiki/List_of_Bluetooth_profiles`: HTTP 200, 254226 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.bluetooth.com/specifications/specs/`: HTTP 200, 560427 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## messaging and phonebook · ~4 in bank · 0 verified missing

- ✗ github `bluez/obexd plugins`: gh api: gh: Not Found (HTTP 404)
- ✗ github `bluez/bluez profiles/sap`: gh api: gh: Not Found (HTTP 404)
- ✓ url `https://en.wikipedia.org/wiki/List_of_Bluetooth_profiles`: HTTP 200, 254226 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## serial and cable replacement · ~3 in bank · 0 verified missing

- ~ local `kernel/linux-src/net/bluetooth/rfcomm`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, core, sock, tty
- ✓ url `https://en.wikipedia.org/wiki/List_of_Bluetooth_profiles`: HTTP 200, 254226 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.bluetooth.com/specifications/specs/`: HTTP 200, 560427 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## LE Audio · ~11 in bank · 0 verified missing

- ✓ github `bluez/bluez profiles/audio`: 40 entries, 15 already in the bank, 25 new. New: a2dp codecs, asha, asha, avctp, avctp, avdtp, avdtp, avrcp parse, avrcp parse, avrcp player
- ✓ url `https://en.wikipedia.org/wiki/List_of_Bluetooth_profiles`: HTTP 200, 254226 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.bluetooth.com/specifications/specs/`: HTTP 200, 560427 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
