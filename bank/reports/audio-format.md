# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: audio, codec, sound, music.

## audio-format

198 candidates; 90 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| MIDI | 19 | 168 | 389 | 1.00 | off-by-one | counts | off-by-one | — |
| LA ⚠ counts said off-by-one | 6 | 237 | 111 | 0.96 | heisenbug | judge (override) | heisenbug | — |
| MP3 | 7 | 96 | 50 | 0.90 | off-by-one | counts | off-by-one | — |
| AAC | 7 | 56 | 53 | 0.86 | npe | counts | off-by-one | — |
| ACT ⚠ counts said npe | 4 | 27 | 496 | 0.83 | heisenbug | judge (override) | heisenbug | — |
| PCM | 122 | 25 | 14 | 0.71 | npe | counts | npe | — |
| NIST SPHERE ⚠ counts said npe | 1 | 26 | 59 | 0.69 | heisenbug | judge (override) | heisenbug | — |
| AMR | 1 | 60 | 23 | 0.68 | npe | counts | leak | — |
| MLP | 0 | 19 | 115 | 0.66 | npe | counts | leak | — |
| AU | 2 | 14 | 39 | 0.64 | npe | counts | npe | — |
| EVS ⚠ counts said npe | 1 | 35 | 21 | 0.63 | heisenbug | judge (override) | heisenbug | — |
| Opus | 0 | 16 | 57 | 0.59 | npe | counts | npe | — |
| AMR-WB | 1 | 26 | 12 | 0.56 | npe | counts | leak | — |
| TTA ⚠ counts said leak | 0 | 7 | 88 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| DTS | 6 | 3 | 24 | 0.55 | leak | counts | leak | — |
| AMR-WB+ ⚠ counts said leak | 1 | 20 | 12 | 0.54 | heisenbug | judge (override) | heisenbug | — |
| GBS | 0 | 7 | 48 | 0.51 | leak | counts | race | — |
| WAV ⚠ counts said leak | 0 | 11 | 25 | 0.49 | off-by-one | judge (override) | off-by-one | — |
| MP4 | 4 | 3 | 11 | 0.46 | leak | counts | npe | — |
| Ogg | 3 | 3 | 10 | 0.44 | leak | counts | npe | — |
| iSAC ⚠ counts said leak | 0 | 7 | 19 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| Encodec ⚠ counts said leak | 0 | 2 | 45 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| SAP ⚠ counts said leak | 10 | 0 | 11 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| Shorten ⚠ counts said leak | 0 | 2 | 34 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| VGM | 0 | 10 | 7 | 0.38 | leak | counts | race | — |
| IRCAM ⚠ counts said leak | 0 | 20 | 3 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| FLAC | 1 | 3 | 9 | 0.37 | off-by-one | judge | off-by-one | — |
| REX2 ⚠ counts said leak | 0 | 6 | 10 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| AVR ⚠ counts said leak | 0 | 3 | 16 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| G.729 | 0 | 19 | 2 | 0.35 | leak | counts | leak | — |
| G.722 | 0 | 14 | 3 | 0.35 | leak | counts | leak | — |
| G.711 | 0 | 9 | 4 | 0.34 | leak | judge | leak | — |
| Sac | 0 | 4 | 9 | 0.33 | heisenbug | judge | heisenbug | — |
| SID | 0 | 2 | 16 | 0.33 | leak | counts | race | — |
| MP2 | 8 | 4 | 0 | 0.32 | leak | judge | leak | — |
| MELP | 0 | 5 | 5 | 0.31 | heisenbug | judge | heisenbug | — |
| DRA | 1 | 2 | 5 | 0.30 | heisenbug | judge | heisenbug | — |
| SBC | 0 | 13 | 1 | 0.29 | race | counts | leak | — |
| GSM-FR | 0 | 8 | 2 | 0.28 | leak | judge | leak | — |
| Lyra | 0 | 2 | 8 | 0.28 | heisenbug | judge | heisenbug | — |
| LPCNet | 0 | 1 | 12 | 0.28 | race | counts | heisenbug | — |
| AC-3 | 4 | 4 | 0 | 0.27 | leak | judge | leak | — |
| Speex | 0 | 5 | 3 | 0.27 | race | judge | race | — |
| SMV | 0 | 9 | 1 | 0.26 | heisenbug | judge | heisenbug | — |
| MOD | 0 | 0 | 20 | 0.26 | race | counts | leak | — |
| SPC | 2 | 0 | 6 | 0.26 | race | judge | race | — |
| NSF | 1 | 1 | 4 | 0.25 | race | judge | race | — |
| GSM-HR | 0 | 8 | 1 | 0.25 | heisenbug | judge | heisenbug | — |
| Perceptual Audio Coder | 0 | 8 | 1 | 0.25 | heisenbug | judge | heisenbug | — |
| GSM-EFR | 0 | 7 | 1 | 0.24 | heisenbug | judge | heisenbug | — |
| DSD | 1 | 1 | 3 | 0.24 | leak | judge | leak | — |
| MACE | 0 | 4 | 2 | 0.23 | heisenbug | judge | heisenbug | — |
| HE-AAC | 0 | 4 | 2 | 0.23 | leak | judge | leak | — |
| iLBC | 0 | 6 | 1 | 0.23 | heisenbug | judge | heisenbug | — |
| TwinVQ | 0 | 12 | 0 | 0.22 | race | counts | race | — |
| XI | 0 | 3 | 2 | 0.21 | heisenbug | judge | heisenbug | — |
| RIFF | 0 | 2 | 3 | 0.21 | leak | judge | leak | — |
| MBE | 0 | 2 | 3 | 0.21 | heisenbug | judge | heisenbug | — |
| DST | 0 | 1 | 5 | 0.21 | heisenbug | judge | heisenbug | — |
| General MIDI | 0 | 0 | 10 | 0.20 | heisenbug | counts | race | — |
| G.723.1 | 0 | 4 | 1 | 0.20 | race | judge | race | — |
| G.718 | 0 | 4 | 1 | 0.20 | heisenbug | judge | heisenbug | — |
| SILK | 0 | 1 | 4 | 0.20 | race | judge | race | — |
| IMC | 1 | 0 | 4 | 0.19 | heisenbug | judge | heisenbug | — |
| G.722.1 | 0 | 3 | 1 | 0.18 | heisenbug | judge | heisenbug | — |
| CAF | 0 | 1 | 3 | 0.18 | leak | judge | leak | — |
| ASF | 0 | 1 | 3 | 0.18 | leak | judge | leak | — |
| VOC | 0 | 0 | 7 | 0.17 | heisenbug | judge | heisenbug | — |
| EVRC | 0 | 6 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| MQA | 0 | 0 | 6 | 0.16 | race | judge | race | — |
| USAC | 0 | 5 | 0 | 0.16 | heisenbug | judge | heisenbug | — |
| MPEG-4 ALS | 0 | 5 | 0 | 0.16 | heisenbug | judge | heisenbug | — |
| FastAudio | 0 | 2 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| XM | 0 | 1 | 2 | 0.15 | race | judge | race | — |
| CELT | 0 | 1 | 2 | 0.15 | race | judge | race | — |
| SNAC | 0 | 1 | 2 | 0.15 | heisenbug | judge | heisenbug | — |
| SoundFont | 0 | 0 | 5 | 0.15 | leak | judge | leak | — |
| NICAM | 5 | 0 | 0 | 0.15 | race | judge | race | — |
| MPEG Surround | 0 | 4 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| VMR-WB | 0 | 4 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| G.711.1 | 0 | 4 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| A-law | 0 | 0 | 4 | 0.14 | leak | judge | leak | — |
| Impulse Tracker | 0 | 0 | 4 | 0.14 | race | judge | race | — |
| E-AC-3 | 0 | 3 | 0 | 0.12 | leak | judge | leak | — |
| G.719 | 0 | 3 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| MPEG-H 3D Audio | 0 | 3 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| G.726 | 0 | 1 | 1 | 0.12 | race | judge | race | — |
| IMA ADPCM | 0 | 1 | 1 | 0.12 | leak | judge | leak | — |
| Codec2 | 0 | 1 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| WavPack | 0 | 1 | 1 | 0.12 | race | judge | race | — |
| ULD | 0 | 1 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| PAF | 0 | 0 | 3 | 0.12 | heisenbug | judge | heisenbug | — |
| HCA | 0 | 0 | 3 | 0.12 | heisenbug | judge | heisenbug | — |
| LC3 | 0 | 0 | 3 | 0.12 | race | judge | race | — |
| S3M | 0 | 0 | 3 | 0.12 | race | judge | race | — |
| OMA | 0 | 2 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| HILN | 0 | 2 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Satin | 0 | 2 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| HDC | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| AMBE | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| µ-law | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Bonk | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| AC-4 | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| CVSD | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| mp3PRO | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| RealAudio | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Downloadable Sounds | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| MPEG-1 Audio Layer I | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| XMF | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| MPEG-4 SLS | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| BroadVoice | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| VAG | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| HTK | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| APAC | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| AAC-LD | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| G.711.0 | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| FSB | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| WSD | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| MusicDNA | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| ATRAC | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| WMA | 1 | 0 | 0 | 0.06 | npe | judge | npe | — |
| AIFF ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ALAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DWVW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OKI ADPCM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MPC2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MS ADPCM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NMS ADPCM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PVF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RF64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sound Designer II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MIDI Sample Dump Standard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 8SVX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TX16W ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| W64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WVE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ADX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AHX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monkey's Audio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| aptX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bink Audio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DFPWM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DSS SP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dolby E ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| G.728 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HCOM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Interplay ACM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DTS-HD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IAMF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMAF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Musepack ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OSQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| QCELP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QOA | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| TAK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xWMA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BRSTM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MP3HD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LHDC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 4GV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Truespeech ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LTAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LPAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ogg Squish ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nellymoser Asao ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IS-641 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HVXC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Broadcast Wave Format ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MP3 Surround ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Portable Sound Format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SVOPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| E-aptX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ATRAC Advanced Lossless ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| G.727 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| L2HC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TSAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WMA Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WMA Lossless ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WMA Voice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RealAudio Lossless ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QDesign Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BMV audio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DSICIN audio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Audible AA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Audible AAX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RKAU ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WavArc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Matroska audio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CD-ROM XA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FS-1016 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DXD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MPEG Multichannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HD-AAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Siren 22 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DV Audio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WebM ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SWF ADPCM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): AVR (counts said leak, now heisenbug), IRCAM (counts said leak, now heisenbug), NIST SPHERE (counts said npe, now heisenbug), REX2 (counts said leak, now heisenbug), WAV (counts said leak, now off-by-one), Shorten (counts said leak, now heisenbug), TTA (counts said leak, now heisenbug), iSAC (counts said leak, now heisenbug), EVS (counts said npe, now heisenbug), ACT (counts said npe, now heisenbug), AMR-WB+ (counts said leak, now heisenbug), SAP (counts said leak, now heisenbug), Encodec (counts said leak, now heisenbug), LA (counts said off-by-one, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-05 19:43 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/audio-format.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 7 aliases claimed by two candidates were kept on one only: A-law (of G.711, kept by A-law); μ-law (of G.711, kept by µ-law); Microsoft ADPCM (of MS ADPCM, kept by IMA ADPCM); mu-law (of µ-law, kept by G.711); μ-law PCM (of µ-law, kept by G.711); G.723 (of G.723.1, kept by G.726); G723 (of G.723.1, kept by G.726)
- Bit Flip / Works on my machine are PRELIMINARY (QOA; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/audio-format.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 450, pass B kept 452 of 4380 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted |
| head recall | PASS | head 31/32 well-known probe answers playable (97%, bar 80% for claude-sonnet-5-5); all depths 75/76 (99%); 0 Inbox-only, 1 added to the Inbox; misses: DFF (design/recall/audio-format-probe.md) |
| link coverage | PASS | 99/187 answers have an article (99 found now) (53%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 187 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 27 | 27 |
| Race condition | 30 | 30 |
| Heisenbug | 115 | 115 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 12.

Source gaps (report only, adopting a source is the owner's call): 1 listed answers the bank lacks; 35 proposed sources exist (design/source-audit/audio-format.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: QOA**: feat: QOA, created in 2023 by QOI author Dominic Szablewski, fits a complete lossy audio codec into a roughly 400-line single-header C implementation.
- **Works on my machine: none**: No candidate passes all three tests: Speex, ATRAC, aptX, Monkey's Audio and Musepack are sincere answers for tech-literate players or merely expert favourites, and none has a named in-joke reputation.

Contenders:

- Bit Flip: TSAC: other: TSAC is a neural, very-low-bitrate audio codec released in 2024 by Fabrice Bellard, creator of FFmpeg and QEMU.
- Bit Flip: DFPWM: oddity: DFPWM is a 1-bit-per-sample audio codec best known for playing sound on in-game computers and tapes in Minecraft mods such as ComputerCraft and Computronics.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## audio-format
_Name an audio file format or codec_

Works on my machine:
- [ ] Speex
- [ ] ATRAC
- [ ] Monkey's Audio
- [ ] aptX
- [ ] Musepack
- [ ] other: 

Bit Flip:
- [ ] DFPWM
- [ ] Bonk
- [ ] HCA
- [ ] QOA
- [ ] Codec2
- [ ] Codec 2
- [ ] Ogg Squish
- [ ] Sony Dynamic Digital Sound
- [ ] NICAM
- [ ] Truespeech
- [ ] Asao
- [ ] SVOPC
- [ ] Nellymoser Asao
- [ ] LPAC
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 25 |
| filter | done | 119 |
| compare | done | 0 |
| escalate | done | 40 |
| merge | done | 34 |
| aliases | done | 46 |
| recall | done | 131 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:08 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): FastAudio, BMV audio, DSICIN audio, Audible AA, Audible AAX, MusicDNA, LPCNet, DXD, MPEG Multichannel, DV Audio, DFF (DSDIFF).
- Folded into an existing answer as an alias (1): WSD -> DSD.
- Rejected to design/inbox-rejected/audio-format.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:40 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (49): 669, AY, Apple Loops, Audio Vivid, Auro-3D, BCSTM, BFSTM, DBM, DTS:X, Descript Audio Codec, Dolby Atmos, FAR, GUS patch, GYM, GigaStudio GIG, HES, HiFi-Codec, IMBE, IVAS, KSS, LC3plus, LLAC, LPC-10, MED, MPTM, MTM, Mimi, OKT, PTM, RMID, RTTTL, SNDH, SP-MIDI, STM, Samsung Scalable Codec, Sony 360 Reality Audio, SoundStream, SpeechTokenizer, TETRA ACELP, ULT, WEM, WavTokenizer, XMA, XWB, YM, aptX Adaptive, aptX Lossless, iMelody, mSBC.
- Folded into an existing answer as an alias (5): Acidized WAV -> WAV, M4R -> MP4, SF3 -> SoundFont, FS-1015 -> LPC-10, RTX -> RTTTL.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/audio-format.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
