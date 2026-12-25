# Scoring: audio-format (Name an audio file format or codec)

246 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 6 (2%) | 6 | 0 |
| npe | 10 (4%) | 10 | 0 |
| leak | 30 (12%) | 26 | 0 |
| race | 18 (7%) | 48 | 0 |
| heisenbug | 182 (74%) | 156 | 0 |

Same tier as today: 212/246 (86%).

## Off-by-one (6)

MP3 6.5 [39221c 5575q 0f 0s 0p], FLAC 6.0* [7815c 435q 60f 2495s 0p], WAV 5.8 [7772c 3153q 3f 0s 0p], MIDI 5.0* [13534c 2166q 2f 0s 0p], WMA 5.0* [0c 126q 0f 0s 0p], MP4 5.0 [532c 3595q 0f 0s 0p]

## Null pointer exception (10)

AAC 4.0 [6070c 749q 40f 228s 0p], Ogg 4.0* [3222c 591q 58f 596s 0p], Opus 3.1 [8297c 0q 58f 3405s 0p], PCM 2.8 [7776c 812q 0f 3362s 0p], AC-3 2.7 [3887c 27q 0f 0s 0p], ALAC 2.4 [2314c 14q 0f 0s 0p], AIFF 2.2 [1828c 99q 0f 0s 0p], Dolby Atmos 2.0 [7991c 0q 0f 0s 0p], WebM 2.0 [3670c 709q 1f 0s 0p], HE-AAC 2.0 [1056c 11q 0f 0s 0p]

## Memory leak (30)

µ-law 1.9 [1254c 35q 0f 0s 0p], DTS 1.7 [4233c 343q 0f 0s 0p], G.711 1.7 [1266c 35q 1f 0s 0p], ASF 1.7 [0c 53q 0f 0s 0p], AMR 1.6 [590c 148q 6f 0s 0p], IMA ADPCM 1.6 [985c 38q 0f 0s 0p], Speex 1.5 [449c 154q 54f 516s 0p], Matroska audio 1.3 [0c 352q 0f 0s 0p], DTS:X 1.1 [0c 21251q 0f 0s 0p], SoundFont 1.1 [2590c 49q 0f 0s 0p], Musepack 1.0 [186c 88q 39f 0s 0p], GSM-FR 0.9 [220c 1561q 0f 0s 0p], CAF 0.9 [293c 77q 0f 0s 0p], LC3 0.8 [1603c 374q 26f 0s 0p], FSB 0.8 [0c 31q 0f 0s 0p], ADX 0.8 [391c 98q 0f 0s 0p], MLP 0.8 [306c 271q 0f 0s 0p], RTTTL 0.8 [0c 48q 0f 0s 0p], SID 0.7 [0c 287q 2f 0s 0p], DST 0.7 [0c 1346q 0f 0s 0p], HDC 0.6 [48c 2173q 0f 0s 0p], STM 0.6 [0c 199q 0f 0s 0p], DBM 0.6 [0c 95q 0f 0s 0p], NIST SPHERE 0.5 [0c 30q 1f 0s 0p], Descript Audio Codec 0.5 [0c 183q 0f 0s 0p], AVR 0.5 [0c 2351q 0f 0s 0p], MTM 0.4 [0c 395q 0f 0s 0p], MPEG Surround 0.4 [37c 113q 0f 0s 0p], LTAC 0.3 [0c 73q 0f 0s 0p], HTK 0.2 [0c 91q 0f 0s 0p]

## Race condition (18)

MP2 2.0 [1826c 0q 42f 63s 0p], E-AC-3 1.9 [1804c 0q 0f 0s 0p], aptX 1.5 [1813c 0q 23f 35s 0p], DTS-HD 1.4 [1568c 0q 0f 0s 0p], CELT 1.4 [302c 0q 26f 0s 0p], SBC 1.3 [1753c 0q 0f 0s 0p], WavPack 1.2 [698c 0q 51f 467s 0p], MOD 1.2 [873c 27q 0f 0s 0p], LDAC 1.2 [3453c 0q 1f 0s 0p], G.729 1.1 [438c 15q 1f 29s 0p], iLBC 1.0 [124c 0q 27f 66s 0p], DSD 0.9 [3079c 22q 0f 0s 0p], SPC 0.6 [0c 26q 0f 0s 0p], Codec2 0.5 [659c 0q 26f 474s 0p], MPEG-4 ALS 0.5 [133c 20q 0f 0s 0p], OMA 0.4 [0c 26q 0f 0s 0p], KSS 0.3 [0c 18q 0f 0s 0p], PAF 0.1 [0c 12q 0f 0s 0p]

## Heisenbug (182)

RIFF 1.6 [0c 0q 0f 0s 0p], SILK 1.6 [241c 0q 4f 0s 0p], A-law 1.6 [562c 0q 0f 0s 0p], WMA Pro 1.5 [0c 0q 0f 0s 0p], Monkey's Audio 1.4 [991c 0q 18f 81s 0p], WMA Lossless 1.4 [0c 0q 0f 0s 0p], LA 1.4 [0c 0q 0f 0s 0p], EVS 1.3 [389c 0q 0f 0s 0p], HD-AAC 1.3 [0c 0q 0f 0s 0p], RealAudio 1.3 [754c 0q 0f 0s 0p], xWMA 1.3 [0c 0q 0f 0s 0p], MPEG Multichannel 1.2 [21c 0q 0f 0s 0p], General MIDI 1.2 [0c 0q 0f 0s 0p], MS ADPCM 1.2 [0c 0q 0f 0s 0p], G.722 1.1 [417c 0q 0f 0s 0p], G.726 1.1 [188c 1q 0f 0s 0p], MP3 Surround 1.1 [172c 0q 0f 0s 0p], Shorten 1.1 [75c 0q 16f 0s 0p], Audible AA 1.1 [0c 0q 0f 0s 0p], Encodec 1.1 [0c 0q 0f 0s 0p], MQA 1.1 [1198c 0q 0f 0s 0p], AMR-WB 1.1 [447c 0q 6f 0s 0p], mp3PRO 1.1 [193c 0q 0f 0s 0p], Apple Loops 1.1 [0c 0q 0f 0s 0p], iSAC 1.1 [38c 0q 0f 0s 0p], E-aptX 1.1 [0c 0q 0f 0s 0p], AAC-LD 1.0 [127c 0q 0f 0s 0p], Broadcast Wave Format 1.0 [484c 0q 0f 0s 0p], AY 1.0* [0c 0q 0f 0s 0p], AU 1.0 [338c 0q 0f 0s 0p], aptX Adaptive 1.0 [0c 0q 0f 0s 0p], Audible AAX 0.9 [0c 0q 0f 0s 0p], HES 0.9 [0c 0q 0f 0s 0p], FAR 0.9 [0c 0q 0f 0s 0p], Lyra 0.9 [218c 0q 6f 0s 0p], YM 0.9 [0c 0q 0f 0s 0p], G.723.1 0.9 [68c 0q 0f 0s 0p], HiFi-Codec 0.9 [0c 0q 0f 0s 0p], VOC 0.9 [0c 9q 0f 0s 0p], aptX Lossless 0.9 [0c 0q 0f 0s 0p], ATRAC 0.8 [1162c 3q 1f 0s 0p], Audio Vivid 0.8 [0c 0q 0f 0s 0p], WMA Voice 0.8 [0c 0q 0f 0s 0p], GSM-EFR 0.8 [68c 0q 0f 0s 0p], 669 0.8 [0c 0q 0f 0s 0p], Auro-3D 0.8 [328c 0q 0f 0s 0p], XM 0.8 [512c 0q 0f 0s 0p], RKAU 0.8 [0c 0q 0f 0s 0p], G.711.0 0.8 [0c 0q 0f 0s 0p], AC-4 0.7 [591c 0q 0f 0s 0p], iMelody 0.7 [0c 0q 0f 0s 0p], TTA 0.7 [0c 0q 0f 0s 0p], Impulse Tracker 0.7 [0c 0q 0f 0s 0p], SNAC 0.7 [0c 0q 10f 0s 0p], REX2 0.7 [0c 0q 5f 0s 0p], LHDC 0.7 [1277c 0q 0f 0s 0p], Sac 0.7 [0c 0q 0f 0s 0p], MPTM 0.7 [0c 0q 0f 0s 0p], MPEG-H 3D Audio 0.7 [206c 0q 0f 0s 0p], QCELP 0.7 [38c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
