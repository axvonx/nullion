# Scoring: file-sharing (Name a file-sharing network or program)

72 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (4%) | 3 | 0 |
| npe | 16 (22%) | 16 | 0 |
| leak | 3 (4%) | 3 | 0 |
| race | 5 (7%) | 5 | 0 |
| heisenbug | 45 (62%) | 45 | 0 |

Same tier as today: 72/72 (100%).

## Off-by-one (3)

BitTorrent 5.7 [1681c 1719q 4f 0s], Napster 5.0 [28146c 0q 0f 0s], µTorrent 5.0 [5565c 391q 2f 0s]

## Null pointer exception (16)

qBittorrent 4.1 [10608c 58q 41f 0s], LimeWire 4.0* [17188c 0q 0f 0s], Kazaa 4.0* [4258c 0q 0f 0s], Transmission 3.0 [0c 0q 51f 0s], Syncthing 2.9 [2683c 25q 38f 90962s], WebTorrent 2.8 [559c 64q 3f 0s], Gnutella 2.7 [2198c 0q 0f 0s], eMule 2.7 [1595c 17q 5f 0s], Deluge 2.6 [884c 0q 31f 0s], eDonkey 2.4 [1218c 0q 0f 0s], rtorrent 2.3 [562c 95q 36f 0s], Popcorn Time 2.3 [3336c 0q 8f 0s], ktorrent 2.2 [0c 9q 36f 0s], BitComet 2.2 [471c 0q 4f 0s], IPFS 2.1 [3992c 768q 0f 0s], BearShare 2.1 [1104c 0q 0f 0s]

## Memory leak (3)

Soulseek 1.9 [9019c 0q 2f 0s], Vuze 1.9 [1225c 32q 9f 0s], ZeroNet 0.9 [785c 0q 9f 18777s]

## Race condition (5)

aMule 1.8 [339c 0q 29f 0s], Warpinator 1.7 [0c 0q 12f 1605s], NitroShare 1.3 [0c 0q 10f 1661s], Nicotine+ 0.8 [0c 0q 33f 3274s], Perfect Dark 0.6 [865c 0q 3f 2126s]

## Heisenbug (45)

FrostWire 2.0 [1184c 0q 7f 0s], iMesh 1.9 [753c 5q 0f 0s], Grokster 1.9 [993c 0q 0f 0s], Resilio Sync 1.9 [694c 6q 4f 0s], Aimster 1.7 [0c 0q 0f 0s], Morpheus 1.7 [0c 0q 0f 0s], FastTrack 1.7 [461c 0q 1f 0s], BitTyrant 1.7 [0c 0q 0f 0s], Direct Connect 1.6 [546c 0q 0f 0s], DC++ 1.5 [1185c 7q 2f 0s], Kad 1.5 [333c 0q 0f 0s], WinMX 1.5 [712c 0q 0f 0s], Tribler 1.4 [620c 0q 9f 0s], Audiogalaxy 1.4 [405c 0q 0f 0s], Shareaza 1.3 [406c 0q 4f 0s], Gnucleus 1.3 [0c 0q 0f 0s], Ace Stream 1.2 [487c 0q 1f 0s], Hotline 1.2 [358c 0q 0f 0s], Phex 1.2 [223c 0q 2f 0s], RetroShare 1.2 [554c 0q 15f 0s], Ares Galaxy 1.1 [0c 0q 3f 0s], OpenNap 1.1 [84c 0q 2f 0s], Gnutella2 1.1 [198c 0q 0f 0s], Scour 1.1 [0c 0q 11f 0s], Wirehog 1.0 [367c 0q 0f 0s], Winny 1.0* [761c 0q 0f 0s], WASTE 1.0* [483c 0q 1f 0s], Blubster 1.0* [0c 0q 0f 0s], EarthStation 5 1.0 [40c 0q 0f 0s], EiskaltDC++ 1.0 [0c 0q 19f 422s], gtk-gnutella 0.9 [131c 0q 17f 165s], Foxy 0.9 [44c 0q 0f 0s], GiFT 0.8 [135c 0q 6f 0s], GNUnet 0.8 [890c 0q 19f 0s], GnucDNA 0.8 [40c 0q 0f 0s], Soribada 0.8 [51c 0q 0f 0s], Osiris 0.8 [372c 0q 1f 0s], StealthNet 0.8 [61c 0q 0f 0s], Overnet 0.7 [0c 0q 1f 0s], I2PSnark 0.6 [0c 0q 0f 0s], Mojo Nation 0.6 [0c 0q 0f 0s], Bitblinder 0.4 [30c 0q 0f 0s], StegoShare 0.2 [0c 0q 0f 0s], ctorrent 0.0* [0c 0q 2f 0s], Frost 0.0* [0c 0q 2f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
