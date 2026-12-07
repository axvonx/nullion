# Scoring: audio-format (Name an audio file format or codec)

186 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 6 (3%) | 4 | 0 |
| npe | 9 (5%) | 10 | 0 |
| leak | 24 (13%) | 27 | 0 |
| race | 17 (9%) | 30 | 0 |
| heisenbug | 130 (70%) | 115 | 0 |

Same tier as today: 127/186 (68%).

## Off-by-one (6)

MP3 6.5 [39221c 5575q 0f 0s], FLAC 6.0* [7815c 435q 60f 2495s], WAV 5.8 [7772c 3153q 3f 0s], MIDI 5.0* [13534c 2166q 2f 0s], WMA 5.0* [0c 126q 0f 0s], MP4 5.0 [532c 3595q 0f 0s]

## Null pointer exception (9)

AAC 4.0 [6070c 749q 40f 228s], Ogg 4.0* [3222c 591q 58f 596s], Opus 3.1 [8297c 0q 58f 3405s], PCM 2.8 [7776c 812q 0f 3362s], AC-3 2.7 [3887c 27q 0f 0s], ALAC 2.4 [2314c 14q 0f 0s], AIFF 2.2 [1828c 99q 0f 0s], WebM 2.0 [3670c 709q 1f 0s], HE-AAC 2.0 [1056c 11q 0f 0s]

## Memory leak (24)

µ-law 1.9 [1254c 35q 0f 0s], DTS 1.7 [4233c 343q 0f 0s], G.711 1.7 [1266c 35q 1f 0s], ASF 1.7 [0c 53q 0f 0s], AMR 1.6 [590c 148q 6f 0s], IMA ADPCM 1.6 [985c 38q 0f 0s], Speex 1.5 [449c 154q 54f 516s], Matroska audio 1.3 [0c 352q 0f 0s], SoundFont 1.1 [2590c 49q 0f 0s], Musepack 1.0 [186c 88q 39f 0s], GSM-FR 0.9 [220c 1561q 0f 0s], CAF 0.9 [293c 77q 0f 0s], LC3 0.8 [1603c 374q 26f 0s], FSB 0.8 [0c 31q 0f 0s], ADX 0.8 [391c 98q 0f 0s], MLP 0.8 [306c 271q 0f 0s], SID 0.7 [0c 287q 2f 0s], DST 0.7 [0c 1346q 0f 0s], HDC 0.6 [48c 2173q 0f 0s], NIST SPHERE 0.5 [0c 30q 1f 0s], AVR 0.5 [0c 2351q 0f 0s], MPEG Surround 0.4 [37c 113q 0f 0s], LTAC 0.3 [0c 73q 0f 0s], HTK 0.2 [0c 91q 0f 0s]

## Race condition (17)

MP2 2.0 [1826c 0q 42f 63s], E-AC-3 1.9 [1804c 0q 0f 0s], aptX 1.5 [1813c 0q 23f 35s], DTS-HD 1.4 [1568c 0q 0f 0s], CELT 1.4 [302c 0q 26f 0s], SBC 1.3 [1753c 0q 0f 0s], WavPack 1.2 [698c 0q 51f 467s], MOD 1.2 [873c 27q 0f 0s], LDAC 1.2 [3453c 0q 1f 0s], G.729 1.1 [438c 15q 1f 29s], iLBC 1.0 [124c 0q 27f 66s], DSD 0.9 [3079c 2q 0f 0s], SPC 0.6 [0c 26q 0f 0s], Codec2 0.5 [659c 0q 26f 474s], MPEG-4 ALS 0.5 [133c 20q 0f 0s], OMA 0.4 [0c 26q 0f 0s], PAF 0.1 [0c 12q 0f 0s]

## Heisenbug (130)

RIFF 1.6 [0c 0q 0f 0s], SILK 1.6 [241c 0q 4f 0s], A-law 1.6 [562c 0q 0f 0s], WMA Pro 1.5 [0c 0q 0f 0s], Monkey's Audio 1.4 [991c 0q 18f 81s], WMA Lossless 1.4 [0c 0q 0f 0s], LA 1.4 [0c 0q 0f 0s], EVS 1.3 [389c 0q 0f 0s], HD-AAC 1.3 [0c 0q 0f 0s], RealAudio 1.3 [754c 0q 0f 0s], xWMA 1.3 [0c 0q 0f 0s], General MIDI 1.2 [0c 0q 0f 0s], MS ADPCM 1.2 [0c 0q 0f 0s], G.722 1.1 [417c 0q 0f 0s], G.726 1.1 [188c 1q 0f 0s], MP3 Surround 1.1 [172c 0q 0f 0s], Shorten 1.1 [75c 0q 16f 0s], Encodec 1.1 [0c 0q 0f 0s], MQA 1.1 [1198c 0q 0f 0s], AMR-WB 1.1 [447c 0q 6f 0s], mp3PRO 1.1 [193c 0q 0f 0s], iSAC 1.1 [38c 0q 0f 0s], E-aptX 1.1 [0c 0q 0f 0s], AAC-LD 1.0 [127c 0q 0f 0s], Broadcast Wave Format 1.0 [484c 0q 0f 0s], AU 1.0 [338c 0q 0f 0s], Lyra 0.9 [218c 0q 6f 0s], G.723.1 0.9 [68c 0q 0f 0s], VOC 0.9 [0c 9q 0f 0s], ATRAC 0.8 [1162c 3q 1f 0s], WMA Voice 0.8 [0c 0q 0f 0s], GSM-EFR 0.8 [68c 0q 0f 0s], XM 0.8 [512c 0q 0f 0s], RKAU 0.8 [0c 0q 0f 0s], G.711.0 0.8 [0c 0q 0f 0s], AC-4 0.7 [591c 0q 0f 0s], Impulse Tracker 0.7 [0c 0q 0f 0s], TTA 0.7 [0c 0q 0f 0s], SNAC 0.7 [0c 0q 10f 0s], REX2 0.7 [0c 0q 5f 0s], LHDC 0.7 [1277c 0q 0f 0s], Sac 0.7 [0c 0q 0f 0s], MPEG-H 3D Audio 0.7 [206c 0q 0f 0s], QCELP 0.7 [38c 0q 0f 0s], Bink Audio 0.7 [0c 0q 0f 0s], GSM-HR 0.7 [46c 0q 0f 0s], OKI ADPCM 0.7 [0c 0q 0f 0s], G.719 0.6 [19c 0q 0f 0s], S3M 0.6 [0c 0q 0f 0s], MPEG-1 Audio Layer I 0.6 [940c 0q 0f 0s], VGM 0.6 [363c 0q 0f 0s], AMR-WB+ 0.6 [133c 0q 0f 0s], NSF 0.6 [0c 0q 0f 0s], EVRC 0.6 [37c 0q 0f 0s], Ogg Squish 0.6 [25c 0q 5f 0s], SWF ADPCM 0.6 [0c 0q 0f 0s], MP3HD 0.6 [146c 0q 0f 0s], DSS SP 0.6 [39c 0q 0f 0s], G.728 0.6 [46c 0q 0f 0s], W64 0.6 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
