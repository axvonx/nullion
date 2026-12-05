# Scoring: copy-protection (Name a DRM or copy-protection scheme)

89 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 5 | 0 |
| npe | 19 (21%) | 12 | 0 |
| leak | 0 (0%) | 16 | 0 |
| race | 1 (1%) | 30 | 0 |
| heisenbug | 68 (76%) | 26 | 0 |

Same tier as today: 33/89 (37%).

## Off-by-one (1)

Microsoft Product Activation 4.9 [574c 0q 0f 0s]

## Null pointer exception (19)

Denuvo 4.0 [8245c 0q 0f 0s], Content Scramble System 3.5 [1115c 0q 0f 0s], FairPlay 3.3 [1673c 106q 0f 0s], region lock 3.0* [2410c 0q 1f 0s], software protection dongle 3.0* [486c 209q 0f 0s], Widevine 3.0 [3493c 163q 7f 0s], Windows Media DRM 2.8 [104c 0q 0f 0s], Windows Activation Technologies 2.8 [0c 0q 0f 0s], High-bandwidth Digital Content Protection 2.6 [3855c 60q 0f 0s], Advanced Access Content System 2.4 [1318c 0q 0f 0s], SafeDisc 2.4 [362c 0q 0f 0s], PlayReady 2.4 [276c 84q 0f 0s], Encrypted Media Extensions 2.2 [556c 0q 0f 0s], Analog Protection System 2.2 [576c 0q 0f 0s], Steam CEG 2.1 [0c 0q 0f 0s], Kindle DRM 2.1 [0c 0q 0f 0s], StarForce 2.1 [628c 0q 0f 0s], SecuROM 2.0* [1449c 0q 0f 0s], Windows Genuine Advantage 2.0* [0c 28q 0f 0s]

## Memory leak (0)



## Race condition (1)

FlexNet Publisher 2.0 [608c 28q 1f 0s]

## Heisenbug (68)

Sentinel HASP 1.9 [0c 0q 0f 0s], FairPlay Streaming 1.9 [0c 0q 0f 0s], Office Genuine Advantage 1.9 [33c 0q 0f 0s], BD+ 1.8 [274c 0q 0f 0s], VMProtect 1.8 [0c 0q 0f 0s], MPEG Common Encryption 1.8 [96c 0q 0f 0s], Hardlock 1.8 [0c 0q 0f 0s], ARccOS protection 1.7 [157c 0q 0f 0s], Copyguard 1.7 [38c 0q 0f 0s], 10NES 1.7 [0c 0q 0f 0s], UltraViolet 1.7 [0c 0q 0f 0s], Copy Control 1.6 [300c 0q 0f 0s], CD-Cops 1.6 [44c 0q 0f 0s], Wibu CodeMeter 1.5 [0c 0q 0f 0s], Adobe Digital Editions 1.5 [876c 0q 2f 0s], Digimarc 1.5 [0c 0q 0f 0s], Themida 1.4 [0c 0q 0f 0s], Extended Copy Protection 1.4 [326c 0q 0f 0s], Serial Copy Management System 1.4 [126c 0q 0f 0s], PowerVu 1.4 [0c 0q 0f 0s], MediaMax 1.3 [175c 0q 0f 0s], code wheel 1.3 [170c 0q 0f 0s], broadcast flag 1.2 [77c 0q 0f 0s], Conax 1.2 [0c 0q 0f 0s], Digital Transmission Content Protection 1.2 [111c 0q 2f 0s], Mediaguard 1.2 [0c 0q 0f 0s], Coral Consortium 1.2 [0c 0q 0f 0s], Nagravision 1.2 [0c 0q 0f 0s], Viaccess 1.2 [0c 0q 0f 0s], CGMS-A 1.1 [34c 0q 0f 0s], CableCARD 1.1 [891c 0q 0f 0s], Cinavia 1.1 [382c 0q 0f 0s], Rob Northen copylock 1.1 [66c 0q 0f 0s], Cactus Data Shield 1.1 [124c 0q 0f 0s], Marlin (DRM) 1.1 [80c 0q 1f 0s], Protected Media Path 1.0 [89c 0q 0f 0s], MagicGate 1.0 [893c 0q 0f 0s], DigiCipher 2 1.0 [155c 0q 0f 0s], VideoCrypt 0.9 [148c 0q 0f 0s], VideoGuard 0.9 [0c 0q 1f 0s], Prolok 0.9 [0c 0q 0f 0s], Speedlock 0.9 [371c 0q 0f 0s], Adobe Content Server 0.9 [45c 0q 0f 0s], Project DReaM 0.9 [13c 0q 4f 0s], Cryptoworks 0.9 [0c 0q 0f 0s], Videocipher 0.9 [304c 0q 0f 0s], OpenMG 0.9 [180c 0q 0f 0s], Content Protection for Recordable Media 0.9 [183c 0q 0f 0s], Readium LCP 0.8 [246c 0q 0f 0s], ROM Mark 0.8 [55c 0q 0f 0s], LaserLock 0.8 [35c 0q 0f 0s], Qflix 0.7 [11c 0q 0f 0s], Flexplay 0.7 [1381c 0q 0f 0s], Key2Audio 0.7 [58c 0q 0f 0s], MV-Gard 0.7 [0c 0q 0f 0s], Microsoft Warbird 0.6 [0c 0q 0f 0s], DVB-CPCM 0.6 [17c 0q 0f 0s], Janus (DRM) 0.6 [32c 0q 6f 0s], Basic Interoperable Scrambling System 0.5 [158c 0q 0f 0s], data position measurement 0.5 [62c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
