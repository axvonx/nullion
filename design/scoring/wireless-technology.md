# Scoring: wireless-technology (Name a wireless technology (not cellular))

56 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 4 | 0 |
| npe | 6 (11%) | 7 | 0 |
| leak | 5 (9%) | 9 | 0 |
| race | 7 (12%) | 10 | 0 |
| heisenbug | 36 (64%) | 26 | 0 |

Same tier as today: 32/56 (57%).

## Off-by-one (2)

Wi-Fi 6.5 [58710c 25151q 1f 0s 0p], Bluetooth 6.0 [47980c 20206q 0f 0s 0p]

## Null pointer exception (6)

NFC 3.6 [10938c 0q 0f 0s 0p], Bluetooth Low Energy 3.5 [6754c 9554q 0f 0s 0p], Wi-Fi Direct 2.7 [3359c 855q 0f 0s 0p], Qi 2.3 [0c 0q 0f 0s 0p], RFID 2.3 [11083c 1336q 0f 0s 0p], Zigbee 2.0 [9333c 294q 0f 0s 0p]

## Memory leak (5)

LoRa 1.8 [18932c 0q 1f 0s 0p], Thread 1.7 [6400c 125q 0f 0s 0p], Z-Wave 1.6 [2400c 35q 0f 0s 0p], WiMAX 1.4 [469c 34q 1f 0s 0p], LoRaWAN 1.4 [4279c 143q 0f 0s 0p]

## Race condition (7)

IrDA 1.9 [1817c 7q 1f 0s 0p], Ultra-wideband 1.7 [4677c 0q 0f 0s 0p], DECT 1.1 [2130c 0q 0f 0s 0p], Li-Fi 1.1 [3058c 0q 0f 0s 0p], ANT+ 1.1 [1055c 12q 0f 0s 0p], 6LoWPAN 0.8 [1018c 10q 0f 0s 0p], Free-space optical communication 0.7 [1749c 0q 0f 0s 0p]

## Heisenbug (36)

ONE-NET 1.1 [54c 0q 0f 0s 0p], WaveLAN 1.0 [234c 0q 0f 0s 0p], Wireless USB 1.0 [810c 0q 0f 0s 0p], Gi-Fi 0.9 [72c 0q 0f 0s 0p], WiGig 0.8 [1385c 0q 0f 0s 0p], FeliCa 0.8 [0c 0q 0f 0s 0p], Sigfox 0.6 [544c 0q 0f 0s 0p], NB-Fi 0.5 [26c 0q 0f 0s 0p], EnOcean 0.5 [414c 0q 0f 0s 0p], Rezence 0.5 [0c 0q 0f 0s 0p], WiSA 0.5 [290c 3q 0f 0s 0p], AX.25 0.5 [0c 0q 0f 0s 0p], HiperMAN 0.4 [30c 0q 0f 0s 0p], Insteon 0.4 [201c 0q 0f 0s 0p], NearLink 0.4 [724c 0q 0f 0s 0p], Wi-SUN 0.4 [0c 0q 0f 0s 0p], WirelessHART 0.4 [318c 0q 0f 0s 0p], Ambient backscatter 0.4 [153c 0q 0f 0s 0p], WirelessHD 0.4 [0c 0q 0f 0s 0p], Power Matters Alliance 0.4 [51c 0q 0f 0s 0p], HomeRF 0.3 [46c 0q 0f 0s 0p], Dedicated short-range communications 0.3 [323c 0q 1f 0s 0p], SAE J2954 0.3 [0c 0q 0f 0s 0p], Weightless 0.3 [69c 0q 0f 0s 0p], Near-field magnetic induction communication 0.3 [0c 0q 0f 0s 0p], MiWi 0.3 [116c 0q 0f 0s 0p], Wireless Home Digital Interface 0.3 [0c 0q 0f 0s 0p], AirFuel 0.3 [0c 0q 0f 0s 0p], CT2 0.3 [256c 0q 0f 0s 0p], Local multipoint distribution service 0.3 [128c 0q 0f 0s 0p], DASH7 0.2 [867c 0q 0f 0s 0p], IEEE 802.22 0.2 [141c 0q 0f 0s 0p], IQRF 0.2 [15c 0q 0f 0s 0p], Mioty 0.2 [215c 0q 0f 0s 0p], ISA100.11a 0.1 [82c 0q 0f 0s 0p], OCARI 0.1 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
